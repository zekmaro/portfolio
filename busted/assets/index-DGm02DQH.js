(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ur=`attached`,Si=1e3,ru=1001,ed=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,ne=33776,j=33777,re=33778,ie=33779,ae=35840,M=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2300,ut=2301,dt=2302,N=2303,ft=2400,pt=2401,mt=2402,P=3200,ht=`srgb`,gt=`srgb-linear`,F=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=2e3;function St(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,I(...e))}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=1234567,an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function cn(e,t,n){return Math.max(t,Math.min(n,e))}function ln(e,t){return(e%t+t)%t}function un(e,t,n){return(1-n)*e+n*t}function dn(e){return 2**Math.floor(Math.log2(e))}function fn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var hn={DEG2RAD:an,RAD2DEG:on,generateUUID:sn,clamp:cn,euclideanModulo:ln,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:un,damp:function(e,t,n,r){return un(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ln(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(rn=e);let t=rn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*an},radToDeg:function(e){return e*on},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:dn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:mn,denormalize:pn},R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _n.copy(this).projectOnVector(e),this.sub(_n)}reflect(e){return this.sub(_n.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_n=new z,vn=new gn,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yn.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yn.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yn=new B,bn=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xn=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sn=function(){let e={enabled:!0,workingColorSpace:gt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?F:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gt]:{primaries:t,whitePoint:r,transfer:F,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function Cn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Tn,En=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tn===void 0&&(Tn=St(`canvas`)),Tn.width=e.width,Tn.height=e.height;let t=Tn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Tn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=St(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Cn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Cn(t[e]/255)*255):t[e]=Cn(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},er=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nr(r[t].image)):e.push(nr(r[t]))}else e=nr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?En.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var rr=0,ir=new z,ar=class e extends tn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ru,i=ru,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=sn(),this.name=``,this.source=new tr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x-=Math.floor(e.x);break;case ru:e.x=e.x<0?0:1;break;case ed:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y-=Math.floor(e.y);break;case ru:e.y=e.y<0?0:1;break;case ed:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ar.DEFAULT_IMAGE=null,ar.DEFAULT_MAPPING=300,ar.DEFAULT_ANISOTROPY=1;var or=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=cn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this.w=cn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this.w=cn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new or(0,0,e,t),this.scissorTest=!1,this.viewport=new or(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ar({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cr=class extends sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ru,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ru,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},V=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),i=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pr,e,mr)}lookAt(e,t,n){let r=this.elements;return _r.subVectors(e,t),_r.lengthSq()===0&&(_r.z=1),_r.normalize(),hr.crossVectors(n,_r),hr.lengthSq()===0&&(Math.abs(n.z)===1?_r.x+=1e-4:_r.z+=1e-4,_r.normalize(),hr.crossVectors(n,_r)),hr.normalize(),gr.crossVectors(_r,hr),r[0]=hr.x,r[4]=gr.x,r[8]=_r.x,r[1]=hr.y,r[5]=gr.y,r[9]=_r.y,r[2]=hr.z,r[6]=gr.z,r[10]=_r.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*O+c*ne,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*ee+s*te+c*ie,i[1]=l*x+u*T+d*O+f*ne,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*ee+d*te+f*ie,i[2]=p*x+m*T+h*O+g*ne,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*ee+h*te+g*ie,i[3]=_*x+v*T+y*O+b*ne,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*ee+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(r[0],r[1],r[2]).length(),o=dr.set(r[4],r[5],r[6]).length(),s=dr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fr.copy(this);let c=1/a,l=1/o,u=1/s;return fr.elements[0]*=c,fr.elements[1]*=c,fr.elements[2]*=c,fr.elements[4]*=l,fr.elements[5]*=l,fr.elements[6]*=l,fr.elements[8]*=u,fr.elements[9]*=u,fr.elements[10]*=u,t.setFromRotationMatrix(fr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new z,fr=new V,pr=new z(0,0,0),mr=new z(1,1,1),hr=new z,gr=new z,_r=new z,vr=new V,yr=new gn,br=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-cn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(cn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yr.setFromEuler(this),this.setFromQuaternion(yr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};br.DEFAULT_ORDER=`XYZ`;var xr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sr=0,Cr=new z,wr=new gn,Tr=new V,Er=new z,ei=new z,ti=new z,ni=new gn,ri=new z(1,0,0),ii=new z(0,1,0),ai=new z(0,0,1),oi={type:`added`},si={type:`removed`},ci={type:`childadded`,child:null},li={type:`childremoved`,child:null},ui=!0,di=!0,fi=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new br,r=new gn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new B}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=ui,this.matrixWorldAutoUpdate=di,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(ri,e)}rotateY(e){return this.rotateOnAxis(ii,e)}rotateZ(e){return this.rotateOnAxis(ai,e)}translateOnAxis(e,t){return Cr.copy(e).applyQuaternion(this.quaternion),this.position.add(Cr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ri,e)}translateY(e){return this.translateOnAxis(ii,e)}translateZ(e){return this.translateOnAxis(ai,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(ei,Er,this.up):Tr.lookAt(Er,ei,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(Tr),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?L(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,e,ti),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,ni,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di=e}};fi.DEFAULT_UP=new z(0,1,0);var pi=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Sn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Sn.workingColorSpace){if(e=ln(e,1),t=cn(t,0,1),n=cn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return Sn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=gi[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return Sn.workingToColorSpace(bi.copy(this),e),Math.round(cn(bi.r*255,0,255))*65536+Math.round(cn(bi.g*255,0,255))*256+Math.round(cn(bi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Sn.workingColorSpace){Sn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Sn.workingColorSpace){return Sn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=ht){Sn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi),_i.s===0&&(_i.h=vi.h),vi.s===0&&(vi.h=_i.h);let n=un(_i.h,vi.h,t),r=un(_i.s,vi.s,t),i=un(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new H;H.NAMES=gi;var xi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},t=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new z,wi=new z,Ti=new z,Ei=new z,ea=new z,ta=new z,na=new z,ra=new z,ia=new z,aa=new z,oa=new or,sa=new or,ca=new or,la=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),!Ta(wa,ma,ha,ga,xa)))return!1;_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return Ta(t,ma,ha,ga,xa)?(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],Ta(t,ma,ha,ga,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new z,new z,new z,new z,new z,new z,new z,new z],fa=new z,pa=new ua,ma=new z,ha=new z,ga=new z,_a=new z,va=new z,ya=new z,ba=new z,xa=new z,Sa=new z,Ca=new z,wa=[1,0,0,0,1,0,0,0,1];function Ta(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ea=new z,eo=new R,to=0,no=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:to++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:fn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix4(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyNormalMatrix(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.transformDirection(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.round(e*t)}},ro=class extends no{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends no{constructor(e,t,n){super(new Uint32Array(e),t,n)}},U=class extends no{constructor(e,t,n){super(new Float32Array(e),t,n)}},ao=new ua,oo=new z,so=new z,co=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lo=0,uo=new V,fo=new fi,po=new z,mo=new ua,ho=new ua,go=new z,_o=new z,vo=new z,yo=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?io:ro)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new U(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,mo.min),vo.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(mo.min,ho.min),vo.addVectors(mo.max,ho.max),mo.expandByPoint(_o),mo.expandByPoint(vo)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new no(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new no(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new no(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=new z,xo=new z,So=new B,Co=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bo.subVectors(n,t).cross(xo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||So.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wo=0,To=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Eo=new z,es=new z,ts=new z,ns=new z,rs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Eo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Eo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Eo.copy(this.origin).addScaledVector(this.direction,t),Eo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){es.copy(e).add(t).multiplyScalar(.5),ts.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(es);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ts),o=ns.dot(this.direction),s=-ns.dot(ts),c=ns.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(es).addScaledVector(ts,d),f}intersectSphere(e,t){if(e.radius<0)return null;Eo.subVectors(e.center,this.origin);let n=Eo.dot(this.direction),r=Eo.dot(Eo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Eo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=ee-j*k,se=O-re*k,ce=A-j*ne,le=te-re*ne,ue=ce*se-le*oe,de=ae*le-M*ce,fe=oe*M-se*ae;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ie*(ue*D+de*k+fe*ne);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},is=class extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},as=new V,os=new rs,ss=new co,cs=new z,ls=new z,us=new z,ds=new z,fs=new z,ps=new z,ms=new z,hs=new R,gs=new R,_s=new R,vs=new or,ys=new or,bs=new z,xs=new z,Ss=class extends fi{constructor(e=new yo,t=new is){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ys.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(vs.fromBufferAttribute(a[e],t),o?ys.addScaledVector(vs,r):ys.addScaledVector(vs.sub(n),r))}n.add(ys)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(i),os.copy(e.ray).recast(e.near),ss.containsPoint(os.origin)===!1&&(os.intersectSphere(ss,cs)===null||os.origin.distanceToSquared(cs)>(e.far-e.near)**2)||(as.copy(i).invert(),os.copy(e.ray).applyMatrix4(as),(n.boundingBox===null||os.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Cs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Cs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Cs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Cs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Cs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ls),e.getVertexAttribute(`position`,c,us),e.getVertexAttribute(`position`,l,ds);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;xs.copy(s),xs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(xs);return c<n.near||c>n.far?null:{distance:c,point:xs.clone(),object:e}}(e,t,n,r,ls,us,ds,bs);if(u){let t=new z;la.getBarycoord(bs,ls,us,ds,t),i&&(e.getVertexAttribute(`uv`,s,hs),e.getVertexAttribute(`uv`,c,gs),e.getVertexAttribute(`uv`,l,_s),u.uv=new R().addScaledVector(hs,t.x).addScaledVector(gs,t.y).addScaledVector(_s,t.z)),a&&(e.getVertexAttribute(`uv1`,s,hs),e.getVertexAttribute(`uv1`,c,gs),e.getVertexAttribute(`uv1`,l,_s),u.uv1=new R().addScaledVector(hs,t.x).addScaledVector(gs,t.y).addScaledVector(_s,t.z)),o&&(e.getVertexAttribute(`normal`,s,fs),e.getVertexAttribute(`normal`,c,ps),e.getVertexAttribute(`normal`,l,ms),u.normal=new z().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};la.getNormal(ls,us,ds,n.normal),u.face=n,u.barycoord=t}return u}var ws=new or,Ts=new or,Es=new or,ec=new or,tc=new or,nc=new z,rc=new co,ic=new V,ac=new rs,oc=class extends Ss{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ur,this.bindMatrix=new V,this.bindMatrixInverse=new V,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ua),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,nc),this.boundingBox.expandByPoint(nc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new co),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,nc),this.boundingSphere.expandByPoint(nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(r),e.ray.intersectsSphere(rc)!==!1&&(ic.copy(r).invert(),ac.copy(e.ray).applyMatrix4(ic),this.boundingBox===null||ac.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ac))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(tc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,tc),n.x=tc.x,n.y=tc.y,n.z=tc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new or,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():I(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ts.fromBufferAttribute(r.attributes.skinIndex,e),Es.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ws.copy(t),t.set(0,0,0,0)):(ws.set(t.x,t.y,t.z,1),t.set(0,0,0)),ws.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Es.getComponent(e);if(r!==0){let i=Ts.getComponent(e);ec.copy(ws).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ec,r)}}return t.isVector4&&(t.w=ws.w),t.applyMatrix4(this.bindMatrixInverse)}},sc=class extends fi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},cc=class extends ar{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lc=new V,uc=new V,dc=class e{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){I(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new V)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new V;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:uc;lc.multiplyMatrices(i,t[r]),lc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new cc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(I(`Skeleton: No bone found with UUID:`,r),i=new sc),this.bones.push(i),this.boneInverses.push(new V().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},fc=class extends no{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pc=new V,mc=new V,hc=[],gc=new ua,_c=new V,vc=new Ss,yc=new co,bc=class extends Ss{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,_c)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ua),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pc),gc.copy(e.boundingBox).applyMatrix4(pc),this.boundingBox.union(gc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pc),yc.copy(e.boundingSphere).applyMatrix4(pc),this.boundingSphere.union(yc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vc.geometry=this.geometry,vc.material=this.material,vc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(n),e.ray.intersectsSphere(yc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,pc),mc.multiplyMatrices(n,pc),vc.matrixWorld=mc,vc.raycast(e,hc);for(let e=0,n=hc.length;e<n;e++){let n=hc[e];n.instanceId=i,n.object=this,t.push(n)}hc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cc(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xc=new co,Sc=new R(.5,.5),Cc=new z,wc=class{constructor(e=new Co,t=new Co,n=new Co,r=new Co,i=new Co,a=new Co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xc)}intersectsSprite(e){return xc.center.set(0,0,0),xc.radius=.7071067811865476+Sc.distanceTo(e.center),xc.applyMatrix4(e.matrixWorld),this.intersectsSphere(xc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cc.x=r.normal.x>0?e.max.x:e.min.x,Cc.y=r.normal.y>0?e.max.y:e.min.y,Cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tc=new V,Ec=class e{constructor(){this.coordinateSystem=xt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new wc),n[e].setFromProjectionMatrix(Tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},el=class extends To{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new z,nl=new z,rl=new V,il=new rs,al=new co,ol=new z,sl=new z,cl=class extends fi{constructor(e=new yo,t=new el){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)tl.fromBufferAttribute(t,e-1),nl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=tl.distanceTo(nl);e.setAttribute(`lineDistance`,new U(n,1))}else I(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),al.radius+=i,e.ray.intersectsSphere(al)===!1)return;rl.copy(r).invert(),il.copy(e.ray).applyMatrix4(rl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ll(this,e,il,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ll(this,e,il,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ll(this,e,il,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ll(this,e,il,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ll(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(tl.fromBufferAttribute(s,i),nl.fromBufferAttribute(s,a),n.distanceSqToSegment(tl,nl,ol,sl)>r)return;ol.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ol);if(!(c<t.near||c>t.far))return{distance:c,point:sl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ul=new z,dl=new z,fl=class extends cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ul.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ul.distanceTo(dl);e.setAttribute(`lineDistance`,new U(n,1))}else I(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},pl=class extends ar{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends ar{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hl=class extends ar{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gl=class extends hl{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_l=class extends ar{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vl=class e extends yo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yl=class e extends yo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new z,g=new z;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new U(o,3)),this.setAttribute(`normal`,new U(s,3)),this.setAttribute(`uv`,new U(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bl=class e extends yo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new U(u,3)),this.setAttribute(`normal`,new U(d,3)),this.setAttribute(`uv`,new U(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xl=class e extends bl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sl=class e extends yo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new U(i,3)),this.setAttribute(`normal`,new U(i.slice(),3)),this.setAttribute(`uv`,new U(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Cl=class e extends yo{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=cn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new z,d=new R,f=new z,p=new z,m=new z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new U(a,3)),this.setAttribute(`uv`,new U(o,2)),this.setAttribute(`normal`,new U(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},wl=class e extends Sl{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tl=class e extends yo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},El=class e extends yo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new U(s,3)),this.setAttribute(`normal`,new U(c,3)),this.setAttribute(`uv`,new U(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},eu=class e extends yo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},tu=class e extends yo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function nu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(iu(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(iu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=nu(e[n]);for(let e in r)t[e]=r[e]}return t}function iu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function au(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var ou={clone:nu,merge:n},su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lu=class extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new or().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new V().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uu=class extends lu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},du=class extends To{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fu=class extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=P,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pu=class extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var gu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_u=class extends gu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ft,endingEnd:ft}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pt:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pt:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bu=class extends gu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cu(n,t,g,y,r);i[p]=xu(x,o,_,b,m)}return i}};function xu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Su(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Su(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mu(t,this.TimeBufferType),this.values=mu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mu(e.times,Array),values:mu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hu(e.settings)&&(n.settings={inTangents:mu(e.settings.inTangents,Array),outTangents:mu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case N:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return N}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hu(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hu(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Eu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wu.prototype.ValueTypeName=``,wu.prototype.TimeBufferType=Float32Array,wu.prototype.ValueBufferType=Float32Array,wu.prototype.DefaultInterpolation=ut;var r=class extends wu{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=lt,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var td=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}};td.prototype.ValueTypeName=`color`;var nd=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}};nd.prototype.ValueTypeName=`number`;var rd=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gn.slerpFlat(i,0,a,c-o,a,c,s);return i}},id=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rd(this.times,this.values,this.getValueSize(),e)}};id.prototype.ValueTypeName=`quaternion`,id.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends wu{constructor(e,t,n){super(e,t,n)}};ad.prototype.ValueTypeName=`string`,ad.prototype.ValueBufferType=Array,ad.prototype.DefaultInterpolation=lt,ad.prototype.InterpolantFactoryMethodLinear=void 0,ad.prototype.InterpolantFactoryMethodSmooth=void 0;var od=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}};od.prototype.ValueTypeName=`vector`;var sd=class extends fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cd=class extends sd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ld=new V,ud=new z,dd=new z,fd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new V,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new or(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(ud),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ld,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pd=new z,md=new gn,hd=new z,gd=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pd,md,hd),hd.x===1&&hd.y===1&&hd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pd,md,hd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pd,md,hd),hd.x===1&&hd.y===1&&hd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pd,md,hd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},_d=new z,vd=new R,yd=new R,bd=class extends gd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_d.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_d.x,_d.y).multiplyScalar(-e/_d.z),_d.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_d.x,_d.y).multiplyScalar(-e/_d.z)}getViewSize(e,t){return this.getViewBounds(e,vd,yd),t.subVectors(yd,vd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xd=class extends gd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sd=class extends fd{constructor(){super(new xd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cd=class extends sd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new Sd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},wd=class extends yo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Td=-90,Ed=1,ef=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bd(Td,Ed,e,t);r.layers=this.layers,this.add(r);let i=new bd(Td,Ed,e,t);i.layers=this.layers,this.add(i);let a=new bd(Td,Ed,e,t);a.layers=this.layers,this.add(a);let o=new bd(Td,Ed,e,t);o.layers=this.layers,this.add(o);let s=new bd(Td,Ed,e,t);s.layers=this.layers,this.add(s);let c=new bd(Td,Ed,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tf=class extends bd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nf=RegExp(`[\\[\\]\\.:\\/]`,`g`),rf=`[^\\[\\]\\.:\\/]`,af=`((?:WC+[\\/:])*)`.replace(`WC`,rf),of=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rf),sf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rf),cf=RegExp(`^`+af+`([^\\[\\]:\\/]+)?`+of+sf+`$`),lf=[`material`,`materials`,`bones`,`map`],uf=[`__proto__`,`constructor`,`prototype`],df=class{constructor(e,t,n){let r=n||ff.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ff=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(nf,``)}static parseTrackName(e){let t=cf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(uf.includes(r)||uf.includes(n.objectIndex)||uf.includes(i)||uf.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ff.Composite=df,ff.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ff.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ff.prototype.GetterByBindingType=[ff.prototype._getValue_direct,ff.prototype._getValue_array,ff.prototype._getValue_arrayElement,ff.prototype._getValue_toArray],ff.prototype.SetterByBindingTypeAndVersioning=[[ff.prototype._setValue_direct,ff.prototype._setValue_direct_setNeedsUpdate,ff.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ff.prototype._setValue_array,ff.prototype._setValue_array_setNeedsUpdate,ff.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ff.prototype._setValue_arrayElement,ff.prototype._setValue_arrayElement_setNeedsUpdate,ff.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ff.prototype._setValue_fromArray,ff.prototype._setValue_fromArray_setNeedsUpdate,ff.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pf=new V,mf=class{constructor(e,t,n=0,r=1/0){this.ray=new rs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return pf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pf),this}intersectObject(e,t=!0,n=[]){return gf(e,this,n,t),n.sort(hf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)gf(e[r],this,n,t);return n.sort(hf),n}};function hf(e,t){return e.distance-t.distance}function gf(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)gf(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var _f=class extends fl{constructor(e=10,t=10,n=4473924,r=8947848){n=new H(n),r=new H(r);let i=t/2,a=e/t,o=e/2,s=[],c=[];for(let e=0,l=0,u=-o;e<=t;e++,u+=a){s.push(-o,0,u,o,0,u),s.push(u,0,-o,u,0,o);let t=e===i?n:r;t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3}let l=new yo;l.setAttribute(`position`,new U(s,3)),l.setAttribute(`color`,new U(c,3));let u=new el({vertexColors:!0,toneMapped:!1});super(l,u),this.type=`GridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function vf(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case ne:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case M:case se:return Math.max(e,16)*Math.max(t,8)/4;case ae:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function yf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var xf={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Sf=class extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vl(5,5,5),i=new lu({name:`CubemapFromEquirect`,uniforms:nu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ss(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new ef(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ef(1,10,null),this._boxMesh=new Ss(new vl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ef(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wf(e,t,n){return new Sf(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:gt,depthBuffer:n})}function Tf(e,t,n){return new lu({name:e,uniforms:t,vertexShader:xf.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ef(e){return Tf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ep(e){return Tf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tp=256,np=256,rp=512,ip=class{constructor(e){this._cubeMapGenerator=new Cf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(dn(6/i),16),tp),o=Math.min(2*a,np),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wf(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dn(n),np),rp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},ap={basic:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:xf.meshbasic_vert,fragmentShader:xf.meshbasic_frag},lambert:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:xf.meshlambert_vert,fragmentShader:xf.meshlambert_frag},phong:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xf.meshphong_vert,fragmentShader:xf.meshphong_frag},standard:{uniforms:n([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xf.meshphysical_vert,fragmentShader:xf.meshphysical_frag},toon:{uniforms:n([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new H(0)}}]),vertexShader:xf.meshtoon_vert,fragmentShader:xf.meshtoon_frag},matcap:{uniforms:n([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:xf.meshmatcap_vert,fragmentShader:xf.meshmatcap_frag},points:{uniforms:n([W.points,W.fog]),vertexShader:xf.points_vert,fragmentShader:xf.points_frag},dashed:{uniforms:n([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xf.linedashed_vert,fragmentShader:xf.linedashed_frag},depth:{uniforms:n([W.common,W.displacementmap]),vertexShader:xf.depth_vert,fragmentShader:xf.depth_frag},normal:{uniforms:n([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:xf.meshnormal_vert,fragmentShader:xf.meshnormal_frag},sprite:{uniforms:n([W.sprite,W.fog]),vertexShader:xf.sprite_vert,fragmentShader:xf.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xf.background_vert,fragmentShader:xf.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:xf.backgroundCube_vert,fragmentShader:xf.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xf.cube_vert,fragmentShader:xf.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xf.equirect_vert,fragmentShader:xf.equirect_frag},distance:{uniforms:n([W.common,W.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xf.distance_vert,fragmentShader:xf.distance_frag},shadow:{uniforms:n([W.lights,W.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:xf.shadow_vert,fragmentShader:xf.shadow_frag}};ap.physical={uniforms:n([ap.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:xf.meshphysical_vert,fragmentShader:xf.meshphysical_frag};var op={r:0,b:0,g:0},sp=new V,cp=new B;cp.set(-1,0,0,0,1,0,0,0,1);function lp(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ip(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(op,au(e)),n.buffers.color.setClear(op.r,op.g,op.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ss(new vl(1,1,1),new lu({name:`BackgroundCubeMaterial`,uniforms:nu(ap.backgroundCube.uniforms),vertexShader:ap.backgroundCube.vertexShader,fragmentShader:ap.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cp),l.material.toneMapped=Sn.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ss(new Tl(2,2),new lu({name:`BackgroundMaterial`,uniforms:nu(ap.background.uniforms),vertexShader:ap.background.vertexShader,fragmentShader:ap.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Sn.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function up(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function dp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function fp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function pp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Co,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var mp=256,hp=3,gp=20,_p=256,vp=16,yp=3,bp=new z,xp=new H,Sp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xp));let h=new ef(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mp,dn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wf(e,!1,!1),n=Math.log2(e)-hp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_p}u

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
	`),this._integrationMaterial=Tf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vp}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-yp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_p*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gp}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Cp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Sp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Sp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Sf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function wp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Tp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?io:ro)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Ep(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function em(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function tm(e,t,n){let r=new WeakMap,i=new or;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new lr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new R(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function nm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var rm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function im(e,t,n,r,i,a){let o=new cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yo;u.setAttribute(`position`,new U([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new U([0,2,0,0,2,0],2));let d=new uu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ss(u,d),p=new xd(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new cr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new cr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hl(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Sn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=rm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var am=new ar,om=new hl(1,1),sm=new gl(1),cm=new lr,lm=new e,um=new pl,dm=[],fm=[],pm=new Float32Array(16),mm=new Float32Array(9),hm=new Float32Array(4);function gm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dm[i];if(a===void 0&&(a=new Float32Array(i),dm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _m(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ym(e,t){let n=fm[t];n===void 0&&(n=new Int32Array(t),fm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_m(n,t))return;e.uniform2fv(this.addr,t),vm(n,t)}}function Sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_m(n,t))return;e.uniform3fv(this.addr,t),vm(n,t)}}function Cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_m(n,t))return;e.uniform4fv(this.addr,t),vm(n,t)}}function wm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_m(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vm(n,t)}else{if(_m(n,r))return;hm.set(r),e.uniformMatrix2fv(this.addr,!1,hm),vm(n,r)}}function Tm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_m(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vm(n,t)}else{if(_m(n,r))return;mm.set(r),e.uniformMatrix3fv(this.addr,!1,mm),vm(n,r)}}function Em(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_m(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vm(n,t)}else{if(_m(n,r))return;pm.set(r),e.uniformMatrix4fv(this.addr,!1,pm),vm(n,r)}}function eh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_m(n,t))return;e.uniform2iv(this.addr,t),vm(n,t)}}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_m(n,t))return;e.uniform3iv(this.addr,t),vm(n,t)}}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_m(n,t))return;e.uniform4iv(this.addr,t),vm(n,t)}}function ih(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_m(n,t))return;e.uniform2uiv(this.addr,t),vm(n,t)}}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_m(n,t))return;e.uniform3uiv(this.addr,t),vm(n,t)}}function sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_m(n,t))return;e.uniform4uiv(this.addr,t),vm(n,t)}}function ch(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ch(om):am,n.setTexture2D(t||a,i)}function uh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lm,i)}function dh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ch(sm):um,n.setTextureCube(t||a,i)}function fh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cm,i)}function ph(e,t){e.uniform1fv(this.addr,t)}function mh(e,t){let n=gm(t,this.size,2);e.uniform2fv(this.addr,n)}function hh(e,t){let n=gm(t,this.size,3);e.uniform3fv(this.addr,n)}function gh(e,t){let n=gm(t,this.size,4);e.uniform4fv(this.addr,n)}function _h(e,t){let n=gm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vh(e,t){let n=gm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yh(e,t){let n=gm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bh(e,t){e.uniform1iv(this.addr,t)}function xh(e,t){e.uniform2iv(this.addr,t)}function Sh(e,t){e.uniform3iv(this.addr,t)}function Ch(e,t){e.uniform4iv(this.addr,t)}function wh(e,t){e.uniform1uiv(this.addr,t)}function Th(e,t){e.uniform2uiv(this.addr,t)}function Eh(e,t){e.uniform3uiv(this.addr,t)}function eg(e,t){e.uniform4uiv(this.addr,t)}function tg(e,t,n){let r=this.cache,i=t.length,a=ym(n,i),o;_m(r,a)||(e.uniform1iv(this.addr,a),vm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ch(om):am;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ng(e,t,n){let r=this.cache,i=t.length,a=ym(n,i);_m(r,a)||(e.uniform1iv(this.addr,a),vm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lm,a[e])}function rg(e,t,n){let r=this.cache,i=t.length,a=ym(n,i),o;_m(r,a)||(e.uniform1iv(this.addr,a),vm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ch(sm):um;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ig(e,t,n){let r=this.cache,i=t.length,a=ym(n,i);_m(r,a)||(e.uniform1iv(this.addr,a),vm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cm,a[e])}var ag=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return bm;case 35664:return xm;case 35665:return Sm;case 35666:return Cm;case 35674:return wm;case 35675:return Tm;case 35676:return Em;case 5124:case 35670:return eh;case 35667:case 35671:return th;case 35668:case 35672:return nh;case 35669:case 35673:return rh;case 5125:return ih;case 36294:return ah;case 36295:return oh;case 36296:return sh;case 35678:case 36198:case 36298:case 36306:case 35682:return lh;case 35679:case 36299:case 36307:return uh;case 35680:case 36300:case 36308:case 36293:return dh;case 36289:case 36303:case 36311:case 36292:return fh}}(t.type)}},og=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ph;case 35664:return mh;case 35665:return hh;case 35666:return gh;case 35674:return _h;case 35675:return vh;case 35676:return yh;case 5124:case 35670:return bh;case 35667:case 35671:return xh;case 35668:case 35672:return Sh;case 35669:case 35673:return Ch;case 5125:return wh;case 36294:return Th;case 36295:return Eh;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ig}}(t.type)}},sg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cg=/(\w+)(\])?(\[|\.)?/g;function lg(e,t){e.seq.push(t),e.map[t.id]=t}function ug(e,t,n){let r=e.name,i=r.length;for(cg.lastIndex=0;;){let a=cg.exec(r),o=cg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lg(n,l===void 0?new ag(s,e,t):new og(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sg(s),lg(n,e)),n=e}}}var dg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ug(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var pg=37297,mg=0,hg=new B;function gg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var _g={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},vg=new z;function yg(e){return e!==``}function bg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cg(e){return e.replace(Sg,wg)}function wg(e,t){let n=xf[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Cg(n)}var Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eg(e){return e.replace(Tg,e_)}function e_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function t_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var n_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},r_={302:`ENVMAP_MODE_REFRACTION`},i_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function a_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return n_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:r_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:i_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yg).join(`
`)).length>0&&(g+=`
`)):(h=[t_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yg).join(`
`),g=[t_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:xf.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_g[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,xf.colorspace_pars_fragment,function(e,t){let n=function(e){Sn._getMatrix(hg,Sn.workingColorSpace,e);let t=`mat3( ${hg.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(e)){case F:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Sn.getLuminanceCoefficients(vg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${vg.x.toFixed(4)}, ${vg.y.toFixed(4)}, ${vg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yg).join(`
`)),o=Cg(o),o=bg(o,n),o=xg(o,n),s=Cg(s),s=bg(s,n),s=xg(s,n),o=Eg(o),s=Eg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=fg(i,i.VERTEX_SHADER,v),x=fg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=gg(i,b,`vertex`),n=gg(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new dg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,pg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var o_=0,s_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new c_(e),t.set(e,n)),n}},c_=class{constructor(e){this.id=o_++,this.code=e,this.usedTimes=0}};function l_(e,t,n,r,i,a){let o=new xr,s=new s_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ap[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,N=!!i.alphaHash,ft=!!i.extensions,pt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,P={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?mt.length-1:null,envMapSize:M?mt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:N,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&Sn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return P.vertexUv1s=c.has(1),P.vertexUv2s=c.has(2),P.vertexUv3s=c.has(3),c.clear(),P},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ap[t];n=ou.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new a_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function u_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function d_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function p_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||d_),r.length>1&&r.sort(t||f_),i.length>1&&i.sort(t||f_)}}}function m_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new p_,e.set(t,[i])):n>=r.length?(i=new p_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function h_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new H};break;case`SpotLight`:n={position:new z,direction:new z,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var g_=0;function __(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function v_(e){let t=new h_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new V,o=new V;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(__);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=g_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function y_(e){let t=new v_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function b_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new y_(e),t.set(n,[a])):r>=i.length?(a=new y_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`,C_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],w_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],T_=new V,E_=new z,e1=new z;function t1(e,t,n){let r=new wc,a=new R,o=new R,c=new or,l=new fu,u=new pu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new lu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:x_,fragmentShader:S_}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new yo;y.setAttribute(`position`,new no(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ss(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new cr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new hl(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Sf(a.x),p.map.depthTexture=new gl(a.x,h)):(p.map=new cr(a.x,a.y),p.map.depthTexture=new hl(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),E_.setFromMatrixPosition(d.matrixWorld),e.position.copy(E_),e1.copy(e.position),e1.add(C_[t]),e.up.copy(w_[t]),e.lookAt(e1),e.updateMatrixWorld(),n.makeTranslation(-E_.x,-E_.y,-E_.z),T_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(T_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new cr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function n1(e,t){let n=new function(){let t=!1,n=new or,r=null,i=new or(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let ne=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new or().fromArray(re),M=new or().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+O-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function r1(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new R,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):St(`canvas`)}function w(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?F:Sn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function j(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,j),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ae(t){t.removeEventListener(`dispose`,re),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let oe=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=pe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ce(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(fe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[Si]:e.REPEAT,[ru]:e.CLAMP_TO_EDGE,[ed]:e.MIRRORED_REPEAT},ue={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Et(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,le[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=pe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=Ce(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);fe(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=vf(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=vf(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=we(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=we(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,xe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);Se(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=xe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Se(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(u.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Sn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=oe;return e>=u.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,re),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&Se(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),fe(l,o),ge(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}b.clear(),_.clear()}}function i1(e,t){return{convert:function(n,r=``){let i,a=Sn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var a1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o1=`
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

}`,s1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _l(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lu({vertexShader:a1,fragmentShader:o1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ss(new Tl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},c1=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new s1,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new R,O=null,k=null,A=new bd;A.viewport=new or;let te=new bd;te.viewport=new or;let ne=[A,te],j=new tf,re=null,ie=null;function ae(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new hl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=te.near=A.near=t,j.far=te.far=A.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,A.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(A.projectionMatrix),j.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new yf;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new bd,o.layers.enable(n),o.viewport=new or,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new _l,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},l1=new V,u1=new B;u1.set(-1,0,0,0,1,0,0,0,1);function d1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(l1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(u1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,au(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function f1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var p1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),m1=null,h1=class{constructor(e={}){let{canvas:t=function(){let e=St(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},ne=null,j=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=ht;let de=0,fe=0,pe=null,me=-1,he=null,ge=new or,_e=new or,ve=null,ye=new H(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new or(0,0,xe,Se),et=new or(0,0,xe,Se),tt=!1,nt=new wc,rt=new Ec,it=!1,at=!1,ot=new V,st=new z,ct=new or,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return pe===null?Ce:1}let N=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,P,gt,F,_t,vt,yt,bt,Ct,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un,dn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,hn,!1),t.addEventListener(`webglcontextcreationerror`,R,!1),N===null){let t=`webgl2`;if((N=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}fn()}catch(e){throw t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,R,!1),L(`WebGLRenderer: `+e.message),e}function fn(){pt=new wp(N),pt.init(),ln=new i1(N,pt),mt=new fp(N,pt,e,ln),P=new n1(N,pt),mt.reversedDepthBuffer&&g&&P.buffers.depth.setReversed(!0),ce=N.createFramebuffer(),le=N.createFramebuffer(),ue=N.createFramebuffer(),gt=new em(N),F=new u_,_t=new r1(N,pt,P,F,mt,ln,gt),vt=new Cp(M),yt=new bf(N),un=new up(N,yt),bt=new Tp(N,yt,gt,un),Ct=new nm(N,bt,yt,un,gt),on=new tm(N,mt,_t),nn=new pp(F),Tt=new l_(M,vt,pt,mt,un,nn),Et=new d1(M,F),en=new m_,tn=new b_(pt),an=new lp(M,vt,P,Ct,S,c),rn=new t1(M,Ct,mt),dn=new f1(N,gt,mt,P),sn=new dp(N,pt,gt),cn=new Ep(N,pt,gt),gt.programs=Tt.programs,M.capabilities=mt,M.extensions=pt,M.properties=F,M.renderLists=en,M.shadowMap=rn,M.state=P,M.info=gt}C!==1009&&(ae=new im(C,t.width,t.height,o,r,i));let pn=new c1(M,N);function mn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),oe=!0}function hn(){wt(`WebGLRenderer: Context Restored.`),oe=!1;let e=gt.autoReset,t=rn.enabled,n=rn.autoUpdate,r=rn.needsUpdate,i=rn.type;fn(),gt.autoReset=e,rn.enabled=t,rn.autoUpdate=n,rn.needsUpdate=r,rn.type=i}function R(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Tt.releaseShaderCache(e)})(e),F.remove(e)}(t)}function _n(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),it===!0&&nn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tr(e,t,r),e.side=0,e.needsUpdate=!0,tr(e,t,r),e.side=2):tr(e,t,r)}this.xr=pn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){pn.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),P.viewport(ge.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.scissor(_e.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){P.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(an.getClearColor())},this.setClearColor=function(){an.setClearColor(...arguments)},this.getClearAlpha=function(){return an.getClearAlpha()},this.setClearAlpha=function(){an.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=w.has(t)}if(e){let e=pe.texture.type,t=T.has(e),n=an.getClearColor(),r=an.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,N.clearBufferiv(N.COLOR,0,D))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,R,!1),ae!==null&&ae.dispose(),an.dispose(),en.dispose(),tn.dispose(),_t.dispose(),F.dispose(),vt.dispose(),Ct.dispose(),bt.dispose(),un.dispose(),dn.dispose(),Tt.dispose(),pn.dispose(),pn.removeEventListener(`sessionstart`,B),pn.removeEventListener(`sessionend`,yn),bn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),_t.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=pe===null?M.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Sn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=vt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(g=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=F.get(r),x=j.state.lights;if(it===!0&&(at===!0||e!==he)){let t=e===he&&r.id===me;nn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==nn.numPlanes||b.numIntersection!==nn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===er(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):tr(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(P.useProgram(w.program)&&(D=E=T=!0),r.id!==me&&(me=r.id,E=!0),T||he!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,x.state.sunShadowMap,_t),x.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,x.state.directionalShadowMap,_t),x.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,x.state.spotShadowMap,_t),x.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,x.state.pointShadowMap,_t)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,_t))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,_t),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,_t),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,_t));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&on.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(m1===null&&(m1=new cc(p1,16,16,k,_),m1.name=`DFG_LUT`,m1.minFilter=s,m1.magFilter=s,m1.wrapS=ru,m1.wrapT=ru,m1.generateMipmaps=!1,m1.needsUpdate=!0),m1)),E){if(O.setValue(N,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Et.refreshFogUniforms(A,a),Et.refreshMaterialUniforms(A,r,Ce,Se,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}dg.upload(N,nr(b),A,_t)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(dg.upload(N,nr(b),A,_t),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dn.update(n,w),dn.bind(n,w)}}return w}(e,t,n,r,i);P.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=bt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;un.setup(i,r,c,n,l);let g,v=sn;if(l!==null&&(g=yt.get(l),(v=cn).setIndex(g)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*dt()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*dt()),i.isLineSegments?v.setMode(N.LINES):i.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else i.isPoints?v.setMode(N.POINTS):i.isSprite&&v.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?yt.get(l).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),j=tn.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),se!==null&&se.updateLights(j.state.lightsArray),at=this.localClippingEnabled,(it=nn.init(this.clippingPlanes,at))===!0&&nn.setGlobalState(this.clippingPlanes,t),se!==null&&rn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),j=ie.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function B(){bn.stop()}function yn(){bn.start()}let bn=new yf;function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=Ct.update(e),a=e.material;a.visible&&ne.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&ne.push(e,i,c,n,ct.z,s,t)}}else a.visible&&ne.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),it===!0&&nn.setGlobalState(M.clippingPlanes,n),r&&P.viewport(ge.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new cr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ye),(be=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ut&&an.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),it===!0&&nn.setGlobalState(M.clippingPlanes,r),Tn(e,n,r),_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,d),M.setClearColor(ye,be),p!==void 0&&(r.viewport=p),M.toneMapping=f}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function er(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tr(e,t,n){t.isScene!==!0&&(t=lt);let r=F.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Tt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=vt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=Tt.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,M),d=Tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nn.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=er(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}bn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){vn=e,pn.setAnimationLoop(e),e===null?bn.stop():bn.start()},pn.addEventListener(`sessionstart`,B),pn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=pn.enabled===!0&&pn.isPresenting===!0,r=ae!==null&&(pe===null||n)&&ae.begin(M,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pn.enabled===!0&&pn.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(pn.cameraAutoUpdate===!0&&pn.updateCamera(t),t=pn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,pe),j=tn.get(e,ie.length),j.init(t),j.state.textureUnits=_t.getTextureUnits(),ie.push(j),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,xt,t.reversedDepth),at=this.localClippingEnabled,it=nn.init(this.clippingPlanes,at),ne=en.get(e,re.length),ne.init(),re.push(ne),this.info.render.frame++,pn.enabled===!0&&pn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,M.sortObjects)}xn(e,t,0,M.sortObjects),ne.finish(),se!==null&&se.updateLights(j.state.lightsArray),M.sortObjects===!0&&ne.sort(we,Te),(ut=pn.enabled===!1||pn.isPresenting===!1||pn.hasDepthSensing()===!1)&&an.addToRenderList(ne,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&nn.beginShadows();let i=j.state.shadowsArray;if(rn.render(i,e,t),it===!0&&nn.endShadows(),(r&&ae.hasRenderPass())===!1){let n=ne.opaque,r=ne.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);ut&&an.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(ne,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),ut&&an.render(e),Cn(ne,e,t)}pe!==null&&fe===0&&(_t.updateMultisampleRenderTarget(pe),_t.updateRenderTargetMipmap(pe)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),un.resetDefaultState(),me=-1,he=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],_t.setTextureUnits(j.state.textureUnits),it===!0&&nn.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,re.pop(),ne=re.length>0?re[re.length-1]:null,se!==null&&se.renderEnd()},this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)_t.setupRenderTarget(e);else if(o.__hasExternalTextures)_t.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);_t.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&_t.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).round(),_e.copy(et).multiplyScalar(Ce).round(),ve=tt;if(n!==0&&(r=ce),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=F.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}me=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,ln.convert(u),ln.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;_t.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(_t.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(_t.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(_t.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,le),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&_t.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?_t.setTextureCube(e,0):e.isData3DTexture?_t.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?_t.setTexture2DArray(e,0):_t.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,P.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Sn._getUnpackColorSpace()}},g1=Math.PI/2,_1=Math.PI,v1=-Math.PI/2,y1=(e,t,n,r,i,a={})=>({id:e,kind:t,x:n+.5,z:r+.5,name:i,...a}),b1=(e,t,n,r,i)=>y1(e,`loot`,t,n,r,{value:i}),x1=(e,t,n,r,i,a,o,s=!1)=>({id:e,x:t,z:n,dir:r,sweep:i,period:a,range:o,fov:.9,...s?{intel:s}:{}}),S1=(e,t,n=!1)=>({id:e,route:t.map(([e,t,n,r])=>({x:e+.5,z:t+.5,...n?{wait:n}:{},...r===void 0?{}:{look:r}})),...n?{intel:n}:{}}),C1=[{id:`jeweller`,name:`Corner Jewellers`,brief:`A small shop with one guard on the floor. The uncut stones are in the workshop, by the back door. Take $22,000 and get back to the van.`,grid:[`,,,,,,,,,,,,,,,,,,,,`,`,,,,,,,,,,,,,,,,,,,,`,`,,,,,,,,,,,,,,,,,,,,`,`,,,,#######.#####,,,`,`,,,,#+..#.......#,,,`,`,,,,#...........#,,,`,`,,,,#.+.#......+#,,,`,`,,,,######.######,,,`,`,,,,#...........#,,,`,`,,,,#.++..++..+.#,,,`,`,,,,#...........#,,,`,`,,,,#.++..++..+.#,,,`,`,,,,#...........#,,,`,`,,,,#GGGG.GGGGGG#,,,`,`,,,,,,,,,,,,,,,,,,,,`,`,,,,,,,,,,,,,,,,,,,,`],items:[y1(`back`,`door`,11,3,`Back door`,{locked:!0}),y1(`front`,`door`,9,13,`Front door`,{locked:!0}),y1(`office`,`door`,8,5,`Office door`),y1(`staff`,`door`,10,7,`Staff door`),y1(`power`,`power`,17,10,`Power box`),y1(`pc`,`computer`,5,4,`Camera computer`),b1(`stones`,15,6,`Uncut stones`,12e3),b1(`cashbox`,6,6,`Cash box`,5e3),b1(`rings`,6,9,`Diamond rings`,6e3),b1(`watches`,10,9,`Gold watches`,6e3),b1(`pearls`,14,11,`Pearls`,6e3),b1(`emeralds`,7,11,`Emeralds`,6e3)],guards:[S1(`g1`,[[5,12,3,g1],[15,12,2,g1],[15,8,2,g1],[5,8,3,g1]]),S1(`g2`,[[6,5,14,v1],[12,5,6,0]],!0)],cameras:[x1(`c1`,15.7,8.3,Math.PI*.8,.45,10,9),x1(`c2`,9.3,4.3,.5,.6,9,6.5,!0)],spawns:[{x:2.5,z:5.5},{x:2.5,z:6.7},{x:2.5,z:7.9},{x:2.5,z:9.1}],van:{x:2,z:7.3,r:2.2},policeSpawns:[{x:18.5,z:14.5},{x:.8,z:14.8},{x:18.5,z:1}],policeDelay:40,timeLimit:240,target:22e3,rooms:[{name:`Office`,x:6.5,z:5.5},{name:`Workshop`,x:12.5,z:5.5},{name:`Shop floor`,x:10.5,z:10.5},{name:`Alley`,x:11,z:1.5},{name:`Street`,x:10,z:15}]},{id:`bank`,name:`Union City Bank`,brief:`The vault is at the back behind steel: bring a drill, and keep the guards away from the noise. Or leave it shut and empty the rest of the bank. Take $50,000.`,grid:[`,,,,,,,,,,,,,,,,,,,,,,,,,,,,`,`,,,,,,,,,,,,,,,,,,,,,,,,,,,,`,`,,,,,,,,,,,,,,,,,,,,,,,,,,,,`,`,,,,#########.##########,,,,`,`,,,,#+...#.......#..+..#,,,,`,`,,,,#....#.......#.....#,,,,`,`,,,,#.................+#,,,,`,`,,,,#....#.......#..+..#,,,,`,`,,,,########.###########,,,,`,`,,,,#+...#.............#,,,,`,`,,,,.....#.............#,,,,`,`,,,,#..................#,,,,`,`,,,,#....#..++++++++...#,,,,`,`,,,,######.............#,,,,`,`,,,,#+...#.............#,,,,`,`,,,,#..................#,,,,`,`,,,,#+...#..+...+...+..#,,,,`,`,,,,#....#.............#,,,,`,`,,,,#GGGG#GGGGG.GGGGGGG#,,,,`,`,,,,,,,,,,,,,,,,,,,,,,,,,,,,`,`,,,,,,,,,,,,,,,,,,,,,,,,,,,,`,`,,,,,,,,,,,,,,,,,,,,,,,,,,,,`],items:[y1(`back`,`door`,13,3,`Back door`,{locked:!0,card:!0}),y1(`side`,`door`,4,10,`Side door`,{locked:!0}),y1(`front`,`door`,15,18,`Front door`,{locked:!0}),y1(`secdoor`,`door`,9,6,`Security room door`),y1(`hall`,`door`,12,8,`Hall door`,{locked:!0,card:!0,intel:!0}),y1(`staff`,`door`,9,11,`Staff room door`),y1(`manager`,`door`,9,15,`Manager's door`,{locked:!0}),y1(`vault`,`vault`,17,6,`Vault`),y1(`card`,`keycard`,5,9,`Keycard`),y1(`pc`,`computer`,5,4,`Security computer`),y1(`power`,`power`,24,12,`Power box`),b1(`gold1`,20,4,`Gold bars`,25e3),b1(`gold2`,22,6,`Gold bars`,25e3),b1(`bonds`,20,7,`Bearer bonds`,2e4),b1(`till1`,13,12,`Teller cash`,1e4),b1(`till2`,16,12,`Teller cash`,1e4),b1(`till3`,19,12,`Teller cash`,1e4),b1(`watch`,5,14,`Manager's safe box`,18e3),b1(`coins`,5,16,`Rare coins`,14e3)],guards:[S1(`g1`,[[11,10,2,g1],[21,10,2,g1],[21,17,2,_1],[11,17,3,v1]]),S1(`g2`,[[11,5,6,0],[15,5,6,g1],[15,7,3,_1]]),S1(`g3`,[[7,5,20,_1],[7,11,12,v1]],!0)],cameras:[x1(`c1`,22.7,9.3,Math.PI*.8,.5,12,11),x1(`c2`,16.7,2.7,Math.PI*1.05,.5,10,8),x1(`c3`,10.3,7.7,-.35,.3,9,8,!0)],spawns:[{x:2,z:6.2},{x:2,z:7.4},{x:2,z:8.6},{x:2,z:9.8}],van:{x:1.8,z:8,r:2.3},policeSpawns:[{x:26.5,z:20.5},{x:1,z:20.5},{x:26.5,z:1},{x:14,z:20.5}],policeDelay:45,timeLimit:330,target:5e4,rooms:[{name:`Security room`,x:7,z:5.5},{name:`Back hall`,x:13.5,z:5.5},{name:`Vault`,x:20.5,z:5.5},{name:`Staff room`,x:7,z:10.8},{name:`Manager's office`,x:7,z:15.8},{name:`Lobby`,x:16.5,z:14.5},{name:`Loading alley`,x:13,z:1.2},{name:`High Street`,x:14,z:20}]},{id:`auction`,name:`Vesper Auction House`,brief:`Glass everywhere, so everybody sees everybody. The Vesper diamond is in the glass room behind a card lock. The card is in one wing and the cameras in the other. Take $90,000 before the short police response lands.`,grid:[`,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,`,`,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,`,`,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,`,`,,,,,##.###############.###,,,`,`,,,,,#....#..........#...+#,,,`,`,,,,,#....#..........#....#,,,`,`,,,,,#+...................#,,,`,`,,,,,###.##..GGGGGG..##.###,,,`,`,,,,,#.......G....G.......#,,,`,`,,,,,#.......G.++.G.......#,,,`,`,,,,,#+...........G......+#,,,`,`,,,,,#.......G....G.......#,,,`,`,,,,,#.......GGGGGG.......#,,,`,`,,,,,#+..................+#,,,`,`,,,,,#.....+........+.....#,,,`,`,,,,,#....................#,,,`,`,,,,,#GGGGGGGGG.GGGGGGGGGG#,,,`,`,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,`,`,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,`,`,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,`],items:[y1(`dock`,`door`,7,3,`Dock door`,{locked:!0}),y1(`officeout`,`door`,23,3,`Fire door`,{locked:!0}),y1(`front`,`door`,15,16,`Front door`,{locked:!0}),y1(`storein`,`door`,10,6,`Store door`),y1(`storesouth`,`door`,8,7,`West wing door`),y1(`officein`,`door`,21,6,`Office door`),y1(`officesouth`,`door`,23,7,`East wing door`,{locked:!0,intel:!0}),y1(`glass`,`door`,13,10,`Glass room door`,{locked:!0,card:!0}),y1(`card`,`keycard`,25,4,`Curator keycard`),y1(`pc`,`computer`,6,6,`Camera computer`),y1(`power`,`power`,27,8,`Power box`),b1(`diamond`,15,9,`Vesper diamond`,4e4),b1(`crown`,16,9,`Silver crown`,2e4),b1(`bust`,6,10,`Bronze bust`,12e3),b1(`vase`,6,13,`Ming vase`,12e3),b1(`oil`,25,10,`Oil painting`,12e3),b1(`sketch`,25,13,`Old sketch`,12e3),b1(`clock`,11,14,`Gold clock`,8e3),b1(`violin`,20,14,`Violin`,8e3)],guards:[S1(`g1`,[[11,8,0],[11,5,2,0],[19,5,2,_1],[19,8,0],[19,12,3,g1]]),S1(`g2`,[[7,15,3,v1],[15,14,2,g1],[24,15,3,v1],[15,14,1,v1]]),S1(`g3`,[[24,11,8,g1],[24,6,22,_1]],!0)],cameras:[x1(`c1`,6.3,8.3,.7,.4,11,9),x1(`c2`,25.7,8.3,Math.PI-.7,.4,11,9),x1(`c3`,17.7,11.7,Math.PI*1.15,.25,8,6,!0)],spawns:[{x:2,z:4.2},{x:2,z:5.4},{x:2,z:6.6},{x:2,z:7.8}],van:{x:2,z:6,r:2.3},policeSpawns:[{x:28.5,z:18.5},{x:1,z:18.5},{x:28.5,z:1},{x:15,z:18.5}],policeDelay:30,timeLimit:330,target:9e4,rooms:[{name:`Store`,x:8,z:5},{name:`North gallery`,x:16,z:5.5},{name:`Curator's office`,x:24,z:5.5},{name:`Glass room`,x:16,z:11},{name:`West wing`,x:9,z:10.5},{name:`East wing`,x:22,z:10.5},{name:`Sale room`,x:15.5,z:14},{name:`Dock`,x:8,z:1.5},{name:`Gardens`,x:15,z:18.5}]}];function w1(e){let t=C1.find(t=>t.id===e);if(!t)throw Error(`Unknown level: ${e}`);return t}var T1=e=>1,E1=e=>({levelId:e.id,crew:Array.from({length:4},()=>({gear:[],steps:[]}))});function e0(e){let t=t0[e.id];return t?function(e,t){return{levelId:e.id,crew:t.map(({gear:t,steps:n},r)=>{let i=e.spawns[r].x,a=e.spawns[r].z;return{gear:t,steps:n.trim().split(/\s+/).filter(Boolean).map((t,n)=>{let o=/^(\w+)(?:\(([^)]*)\))?$/.exec(t);if(!o)throw Error(`Bad step: ${t}`);let s=o[1],c=o[2]??``,l=`s${r}-${n}`;if(s===`go`)return[i,a]=c.split(`,`).map(Number),{id:l,x:i,z:a,act:s};if(s===`use`){let t=e.items.find(e=>e.id===c);if(!t)throw Error(`No item ${c}`);return i=t.x,a=t.z,{id:l,x:i,z:a,act:s,targetId:c}}if(s===`takedown`){let[e,t,n]=c.split(`,`);return n&&(i=Number(t),a=Number(n)),{id:l,x:i,z:a,act:s,targetId:e}}return s===`wait`?{id:l,x:i,z:a,act:s,secs:Number(c)}:s===`escape`?{id:l,x:e.van.x,z:e.van.z,act:s}:{id:l,x:i,z:a,act:s,signal:c}})}})}}(e,t):E1(e)}var t0={jeweller:[{gear:[`lockpick`,`bigbag`],steps:`use(back) signal(A) use(stones) use(cashbox) escape`},{gear:[`bigbag`],steps:`go(10.5,2) hold(A) wait(2) use(watches) escape`},{gear:[],steps:``},{gear:[],steps:``}],bank:[{gear:[`lockpick`],steps:`use(side) go(6.5,11.5) hold(A) wait(4) use(manager) use(watch) use(coins) escape`},{gear:[],steps:`go(3,11) wait(6) go(7.5,11) hold(A) wait(5) use(till1) use(till2) escape`},{gear:[],steps:`go(7,0.6) wait(3) go(24.5,1) go(25.5,11) wait(14) use(power) signal(A) go(24.5,0.6) go(5,0.6) escape`},{gear:[],steps:``}],auction:[{gear:[`lockpick`],steps:`use(dock) go(12,1) hold(A) use(officeout) use(card) go(23.5,2) go(8,2) go(8.5,5) hold(B) wait(9.5) use(glass) use(diamond) use(crown) escape`},{gear:[`laptop`,`zapper`],steps:`go(7,1.5) wait(4) use(pc) signal(A) go(9,6) wait(51) takedown(g1,10.2,6.5) signal(B) wait(9) go(8.5,8.5) use(bust) use(vase) escape`},{gear:[],steps:`go(6,1.5) hold(A) go(7.5,5) hold(B) wait(12) use(clock) escape`},{gear:[],steps:``}]},G=[`Red`,`Blue`,`Green`,`Yellow`],K={walk:2.6,crouch:1.3,lootSlow:.06,reach:1.3,zapReach:1.5,contact:.9,cuffTime:1.2,guardPatrol:1.2,guardCheck:1.7,guardAlarmed:2.5,guardChase:3,cop:2.8,guardRange:9,guardFov:1.9,darkRange:.6,crouchRange:.7,crouchRate:.6,stepNoise:2.5,forceNoise:8,drillNoise:9,radioCheck:45,jammer:25,powerFix:8,intelRange:9,bag:2,bigBag:4,charges:2,blockedWait:4,giveUp:5,vanStay:1.5},n0=e=>e.includes(`bigbag`)?K.bigBag:K.bag,r0=(e,t)=>(t?K.crouch:K.walk)*(1-K.lootSlow*e);function i0(e,t,n){switch(e.kind){case`door`:return e.locked?e.card&&n?{secs:1,noise:0}:!e.card&&t.includes(`lockpick`)?{secs:4,noise:0}:{secs:12,noise:K.forceNoise}:{secs:0,noise:0};case`vault`:return t.includes(`drill`)?{secs:15,noise:K.drillNoise}:{secs:0,noise:0,reason:`it needs a drill`};case`computer`:return t.includes(`laptop`)?{secs:6,noise:0}:{secs:0,noise:0,reason:`it needs a laptop`};case`power`:return{secs:2,noise:0};case`keycard`:return{secs:1,noise:0};case`loot`:return{secs:2,noise:0}}}var a0=`none`,o0=()=>{let e=new URL(`/ws`,a0);return e.protocol=e.protocol===`https:`?`wss:`:`ws:`,e},s0=class{input=null;pose=null;take(e){if(e.k===`pose`)return this.pose=e.pose,!0;if(e.k!==`input`)return!1;let t=this.input,n=e.input;return this.input={...n,signal:n.signal??t?.signal,takedown:n.takedown??t?.takedown},!0}flush(e){let{input:t,pose:n}=this;this.clear(),t&&e({k:`input`,input:t}),n&&e({k:`pose`,pose:n})}clear(){this.input=this.pose=null}},c0=null;function l0(e){let t=e.createGain(),n=e.createDynamicsCompressor(),r=e.createGain(),i=e.createWaveShaper();n.threshold.value=-10,n.knee.value=6,n.ratio.value=20,n.attack.value=.002,n.release.value=.2,r.gain.value=.6;let a=new Float32Array(1025);for(let e=0;e<a.length;e++){let t=e/512-1,n=Math.abs(t);a[e]=Math.sign(t)*(n<.6?n:.6+.35*Math.tanh((n-.6)/.35))}return i.curve=a,t.connect(n).connect(r).connect(i).connect(e.destination),t}function u0(){if(!c0)try{let e=new AudioContext({latencyHint:`interactive`});c0={ctx:e,input:l0(e)}}catch{return null}return c0}function d0(){let e=u0()?.ctx;e&&e.state!==`running`&&e.resume().catch(()=>{})}function f0(e,t){let n=e.listener;n.positionX?(n.positionX.value=t[12],n.positionY.value=t[13],n.positionZ.value=t[14],n.forwardX.value=-t[8],n.forwardY.value=-t[9],n.forwardZ.value=-t[10],n.upX.value=t[4],n.upY.value=t[5],n.upZ.value=t[6]):(n.setPosition(t[12],t[13],t[14]),n.setOrientation(-t[8],-t[9],-t[10],t[4],t[5],t[6]))}var p0={iceServers:[{urls:[`stun:stun.l.google.com:19302`,`stun:stun.cloudflare.com:3478`]}]},m0=null,h0=class{send;problem;on=!1;me=``;instance=Math.random().toString(36).slice(2);mates=new Set;seen=new Map;peers=new Map;queues=new Map;track=null;request=0;constructor(e,t){this.send=e,this.problem=t}welcome(e){if(m0=this,e!==this.me)this.dropAll(),this.me=e;else for(let[,e]of this.peers)e.pc.connectionState!==`connected`&&e.pc.restartIce()}members(e){let t=new Set(e.filter(e=>e!==this.me));for(let e of this.mates)t.has(e)||(this.drop(e),this.seen.delete(e),this.queues.delete(e));for(let e of t)this.mates.has(e)||this.send(e,{from:this.instance,hello:!0});if(this.mates=t,this.on)for(let e of t)this.peer(e)}async setMic(e){let t=++this.request;if(!e)this.on=!1,this.track?.stop(),this.track=null,this.attach();else if(!this.on){if(d0(),!navigator.mediaDevices?.getUserMedia||typeof RTCPeerConnection>`u`)return this.problem(`Voice chat needs a secure page (https) and a browser with microphone support.`);try{let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=e.getAudioTracks()[0];if(t!==this.request||!n){e.getTracks().forEach(e=>e.stop());return}this.track=n,this.on=!0,n.onended=()=>{this.track===n&&(this.setMic(!1),this.problem(`The microphone was disconnected.`))};for(let e of this.mates)this.peer(e);this.attach()}catch(e){let n=e?.name;t===this.request&&this.problem(n===`NotAllowedError`?`Microphone access was not allowed. You can still play without it.`:n===`NotFoundError`?`No microphone was found. You can still play without it.`:`The microphone could not be started. You can still play without it.`)}}}close(){this.setMic(!1),this.dropAll(),this.me=``,m0===this&&(m0=null)}signal(e,t){let n=(this.queues.get(e)??Promise.resolve()).then(()=>this.handle(e,t)).catch(e=>console.warn(`voice`,e));return this.queues.set(e,n),n}async handle(e,t){if(!this.me||typeof RTCPeerConnection>`u`||typeof t?.from!=`string`)return;let n=this.seen.get(e);if(this.seen.set(e,t.from),n&&n!==t.from&&this.drop(e),t.hello)this.on&&this.peer(e);else if(t.description)try{await this.describe(e,t.description)}catch(n){if(t.description.type!==`offer`)throw n;this.drop(e),await this.describe(e,t.description)}else if(t.candidate!==void 0){let n=this.peers.get(e);if(n)try{await n.pc.addIceCandidate(t.candidate??void 0)}catch(e){if(!n.ignoreOffer)throw e}}}async describe(e,t){if(t.type!==`offer`&&!this.peers.has(e))return;let n=this.peer(e),{pc:r}=n;n.ignoreOffer=t.type===`offer`&&!n.polite&&(n.makingOffer||r.signalingState!==`stable`),n.ignoreOffer||(await r.setRemoteDescription(t),t.type===`offer`&&(await r.setLocalDescription(),this.send(e,{from:this.instance,description:r.localDescription.toJSON()})))}peer(e){let t=this.peers.get(e);if(t)return t;let n=new RTCPeerConnection(p0),r={pc:n,polite:this.me<e,makingOffer:!1,ignoreOffer:!1,nodes:[]};return this.peers.set(e,r),n.onnegotiationneeded=async()=>{try{r.makingOffer=!0,await n.setLocalDescription(),this.peers.get(e)===r&&this.send(e,{from:this.instance,description:n.localDescription.toJSON()})}catch(e){n.signalingState!==`closed`&&console.warn(`voice`,e)}finally{r.makingOffer=!1}},n.onicecandidate=t=>this.send(e,{from:this.instance,candidate:t.candidate?.toJSON()??null}),n.onconnectionstatechange=()=>{n.connectionState===`failed`&&n.restartIce()},n.ontrack=e=>this.play(r,e.track),this.attach(),r}attach(){for(let e of this.peers.values())e.sender?e.sender.replaceTrack(this.track).catch(()=>{}):this.track&&(e.sender=e.pc.addTrack(this.track))}play(e,t){let n=u0();if(!n)return;this.silence(e);let r=new MediaStream([t]),i=e.element=new Audio;i.muted=!0,i.srcObject=r,i.play().catch(()=>{});let a=n.ctx.createMediaStreamSource(r),o=e.panner=new PannerNode(n.ctx,{panningModel:`HRTF`,distanceModel:`linear`,refDistance:2,maxDistance:25,rolloffFactor:.7});a.connect(o).connect(n.input),e.nodes=[a,o]}silence(e){e.nodes.forEach(e=>e.disconnect()),e.nodes=[],e.element&&(e.element.srcObject=null),e.element=e.panner=void 0}drop(e){let t=this.peers.get(e);t&&(this.peers.delete(e),this.silence(t),t.pc.close())}dropAll(){for(let e of[...this.peers.keys()])this.drop(e);this.mates.clear(),this.seen.clear(),this.queues.clear()}position(e,t){if(!this.peers.size)return;let n=u0();n&&f0(n.ctx,t.matrixWorld.elements);for(let[t,{panner:n}]of this.peers){let r=e.get(t)?.head;n&&r&&(n.positionX.value=r[0],n.positionY.value=r[1],n.positionZ.value=r[2])}}},g0=45e3,_0=16e3,v0=class{onMessage=()=>{};ws=null;token=function(){let e=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``);try{let t=sessionStorage.getItem(`busted-seat`);if(t)return t;let n=e();return sessionStorage.setItem(`busted-seat`,n),n}catch{return e()}}();code=``;name=``;joined=!1;closed=!0;lostAt=0;tries=0;retry;pump;lastHeard=0;gate=new s0;waiting=null;voice=new h0((e,t)=>this.raw({k:`rtc`,to:e,data:t}),e=>this.onMessage({k:`error`,text:e}));get micOn(){return this.voice.on}setMic(e){return this.voice.setMic(e)}connect(e,t){this.close(),this.code=(e??``).trim().toUpperCase(),this.name=t,this.closed=!1;let n=performance.now();return this.pump=setInterval(()=>{let e=performance.now();e-n>5e3&&(this.lastHeard=e),n=e,this.ws?.readyState===WebSocket.OPEN&&(this.gate.flush(e=>this.raw(e)),e-this.lastHeard>_0&&this.dropped(this.ws))},y0),window.addEventListener(`online`,this.retryNow),new Promise((e,t)=>{this.waiting={ok:e,no:t},this.open()})}send(e){this.joined&&(this.gate.take(e)||this.raw(e))}close(){this.waiting?.no(Error(`Cancelled`)),this.waiting=null,this.stop(),this.voice.close()}stop(){this.closed=!0,this.joined=!1,this.tries=this.lostAt=0,clearTimeout(this.retry),clearInterval(this.pump),this.gate.clear(),window.removeEventListener(`online`,this.retryNow);let e=this.ws;this.ws=null,e&&(this.mute(e),e.close(1e3))}mute(e){e.onopen=e.onmessage=e.onclose=null}raw(e){this.ws?.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}open(){clearTimeout(this.retry);let e=o0();e.searchParams.set(`token`,this.token);let t=this.ws=new WebSocket(e),n=setTimeout(()=>{t===this.ws&&!this.joined&&this.dropped(t)},8e3);t.onopen=()=>{this.lastHeard=performance.now(),this.raw({k:`join`,code:this.code,name:this.name})},t.onmessage=e=>{this.lastHeard=performance.now();let t;try{t=JSON.parse(e.data)}catch{return}t.k!==`hb`&&this.receive(t)},t.onclose=e=>{clearTimeout(n),this.dropped(t,e.code)}}receive(e){if(e.k===`rtc`)return void this.voice.signal(e.from,e.data);if(e.k===`error`&&!this.joined)return this.fail(e.text);e.k===`welcome`&&(this.joined=!0,this.tries=this.lostAt=0,this.voice.welcome(e.you)),e.k===`room`&&(this.code=e.room.code,this.voice.members(e.room.players.map(e=>e.id))),this.onMessage(e),e.k===`welcome`&&(this.waiting?.ok(),this.waiting=null)}fail(e){let t=this.waiting;this.waiting=null,this.stop(),this.voice.close(),this.onMessage({k:`error`,text:e}),t?.no(Error(e))}dropped(e,t=0){if(this.closed||e!==this.ws)return;this.mute(e),e.close(4002),this.ws=null;let n=this.joined;if(this.joined=!1,this.gate.clear(),t===4e3||t===4001){this.stop(),this.voice.close(),this.waiting?.no(Error(`The server closed the connection.`)),this.waiting=null;return}let r=performance.now();if(this.lostAt||=r,this.waiting){if(this.tries>=2)return this.fail(`Could not reach the game server. Check your connection and that the server is running.`)}else if(r-this.lostAt>g0)return this.fail(`The connection was lost and could not be restored. Please join again with the crew code.`);n&&this.onMessage({k:`error`,text:`Connection lost. Reconnecting...`});let i=Math.min(5e3,400*2**this.tries++)*(.75+Math.random()/2);this.retry=setTimeout(()=>this.open(),i)}retryNow=()=>{!this.closed&&!this.ws&&this.open()}},y0=50,b0=.05,x0={lockpick:{name:`Lockpicks`,blurb:`Open locked doors in 4s instead of forcing them for 12s with noise`},drill:{name:`Drill`,blurb:`Opens the vault. Loud while it runs`},laptop:{name:`Laptop`,blurb:`Loops the cameras from a security computer`},bigbag:{name:`Big bag`,blurb:`Carry 4 loot instead of 2`},zapper:{name:`Zapper`,blurb:`Take down a guard from behind. 2 charges`},jammer:{name:`Jammer`,blurb:`Police arrive 25s later`}},S0=.25,C0=new WeakMap;function w0(e){let t=C0.get(e);if(!t){let n=e.grid.length,r=e.grid[0]?.length??0;t={w:r,h:n,cells:[],doorAt:new Map,index:new Map};for(let i=0;i<n;i++)for(let n=0;n<r;n++)t.cells.push(e.grid[i][n]??` `);for(let n of e.items)(n.kind===`door`||n.kind===`vault`)&&t.doorAt.set(Math.floor(n.z)*r+Math.floor(n.x),n);C0.set(e,t)}return t}function T0(e,t,n){if(!t)return;let{index:r}=w0(e),i=r.get(n.id);return(i===void 0||t.items[i]?.id!==n.id)&&(i=t.items.findIndex(e=>e.id===n.id),r.set(n.id,i)),t.items[i]}function E0(e,t,n){let r=w0(e),i=Math.floor(t),a=Math.floor(n);return i<0||a<0||i>=r.w||a>=r.h?` `:r.cells[a*r.w+i]}function ev(e,t,n){let r=w0(e),i=Math.floor(t),a=Math.floor(n);return i<0||a<0||i>=r.w||a>=r.h?void 0:r.doorAt.get(a*r.w+i)}function tv(e,t,n,r,i=!1){let a=E0(e,n,r);if(a!==`.`&&a!==`,`)return!0;let o=ev(e,n,r);if(!o||!t)return!1;let s=T0(e,t,o);return!s||s.open||s.done?!1:o.kind===`vault`||!!o.locked&&!i}function nv(e,t,n,r){let i=E0(e,n,r);if(i===`#`||i===` `)return!0;let a=ev(e,n,r);if(!a)return!1;if(!t)return!0;let o=T0(e,t,a);return!!o&&!o.open}function rv(e,t,n,r){let i=Math.floor(n.x),a=Math.floor(n.z),o=Math.floor(r.x),s=Math.floor(r.z),c=r.x-n.x,l=r.z-n.z,u=c>0?1:-1,d=l>0?1:-1,f=c?Math.abs(1/c):1/0,p=l?Math.abs(1/l):1/0,m=c?(c>0?i+1-n.x:n.x-i)*f:1/0,h=l?(l>0?a+1-n.z:n.z-a)*p:1/0;for(let n=Math.abs(o-i)+Math.abs(s-a);n>0;n--){if(m<h?(i+=u,m+=f):(a+=d,h+=p),i===o&&a===s)return!0;if(nv(e,t,i+.5,a+.5))return!1}return!0}function iv(e,t,n,r,i=S0,a=!1){if(tv(e,t,n,r,a))return!1;for(let o=Math.floor(r-i);o<=Math.floor(r+i);o++)for(let s=Math.floor(n-i);s<=Math.floor(n+i);s++){if(!tv(e,t,s+.5,o+.5,a))continue;let c=Math.max(s,Math.min(n,s+1))-n,l=Math.max(o,Math.min(r,o+1))-r;if(c*c+l*l<i*i-1e-6)return!1}return!0}function av(e,t,n,r,i=S0,a=!1){let o=Math.hypot(r.x-n.x,r.z-n.z),s=Math.max(1,Math.ceil(o/.1));for(let o=1;o<=s;o++)if(!iv(e,t,n.x+(r.x-n.x)*o/s,n.z+(r.z-n.z)*o/s,i,a))return!1;return!0}function ov(e,t,n,r,i,a=S0,o=!1){let s=Math.max(1,Math.ceil(Math.hypot(r,i)/.12)),{x:c,z:l}=n;for(let n=0;n<s;n++){let n=c+r/s,u=l+i/s;for(let r=0;r<3;r++){let r=!1;for(let i=Math.floor(u-a);i<=Math.floor(u+a);i++)for(let s=Math.floor(n-a);s<=Math.floor(n+a);s++){if(!tv(e,t,s+.5,i+.5,o))continue;let c=n-Math.max(s,Math.min(n,s+1)),l=u-Math.max(i,Math.min(u,i+1)),d=Math.hypot(c,l);d>=a||d<1e-9||(n+=c/d*(a-d+1e-4),u+=l/d*(a-d+1e-4),r=!0)}if(!r)break}if(iv(e,t,n,u,a-.01,o))c=n,l=u;else if(iv(e,t,n,l,a-.01,o))c=n;else if(iv(e,t,c,u,a-.01,o))l=u;else break}return{x:c,z:l}}function sv(e,t,n,r=1.3,i=!1){if(!Number.isFinite(n.x)||!Number.isFinite(n.z))return null;if(iv(e,t,n.x,n.z,.28,i))return{x:n.x,z:n.z};let a=null,o=r;for(let r=Math.floor(n.z)-2;r<=Math.floor(n.z)+2;r++)for(let s=Math.floor(n.x)-2;s<=Math.floor(n.x)+2;s++)if(!tv(e,t,s+.5,r+.5,i))for(let c of[{x:Math.max(s+.3,Math.min(n.x,s+.7)),z:Math.max(r+.3,Math.min(n.z,r+.7))},{x:s+.5,z:r+.5}]){let r=Math.hypot(c.x-n.x,c.z-n.z);r<o&&iv(e,t,c.x,c.z,.28,i)&&(o=r,a=c)}return a}function cv(e,t,n,r,i={}){let{w:a,h:o}=w0(e),s=!!i.keys,c=i.radius??.25,l=sv(e,t,r,1.5,s),u=sv(e,t,n,1,s);if(!l||!u)return[];if(av(e,t,n,l,c,s))return[l];let d=a*o,f=Math.floor(u.z)*a+Math.floor(u.x),p=Math.floor(l.z)*a+Math.floor(l.x),m=new Uint8Array(d);for(let n=0;n<d;n++)m[n]=+!tv(e,t,n%a+.5,Math.floor(n/a)+.5,s);let h=new Float64Array(d).fill(1/0),g=new Int32Array(d).fill(-1),_=new Uint8Array(d),v=p%a,y=Math.floor(p/a),b=e=>{let t=Math.abs(e%a-v),n=Math.abs(Math.floor(e/a)-y);return Math.max(t,n)+.4142*Math.min(t,n)},x=[],S=(e,t)=>e[0]<t[0]||e[0]===t[0]&&e[1]<t[1],C=e=>{let t=x.push(e)-1;for(;t;){let e=t-1>>1;if(!S(x[t],x[e]))break;[x[t],x[e]]=[x[e],x[t]],t=e}},w=()=>{let e=x[0],t=x.pop();if(x.length){x[0]=t;let e=0;for(;;){let t=e,n=2*e+1,r=n+1;if(n<x.length&&S(x[n],x[t])&&(t=n),r<x.length&&S(x[r],x[t])&&(t=r),t===e)break;[x[e],x[t]]=[x[t],x[e]],e=t}}return e};for(h[f]=0,C([b(f),f]);x.length;){let e=w()[1];if(_[e])continue;if(e===p)break;_[e]=1;let t=e%a,n=Math.floor(e/a);for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){if(!r&&!i)continue;let s=t+i,c=n+r;if(s<0||c<0||s>=a||c>=o)continue;let l=c*a+s;if(!m[l]||_[l]||r&&i&&(!m[n*a+s]||!m[c*a+t]))continue;let u=h[e]+(r&&i?1.4142:1);u<h[l]-1e-9&&(h[l]=u,g[l]=e,C([u+b(l),l]))}}if(f!==p&&g[p]<0)return[];let T=[l];for(let e=p;e!==f&&e>=0;e=g[e])T.push({x:e%a+.5,z:Math.floor(e/a)+.5});T.push({x:f%a+.5,z:Math.floor(f/a)+.5},{x:n.x,z:n.z}),T.reverse();let E=[];for(let n=0;n<T.length-1;){let r=T.length-1;for(;r>n+1&&!av(e,t,T[n],T[r],c+.02,s);)r--;E.push(T[r]),n=r}return E}function lv(e,t){let n=0,r=e;for(let e of t)n+=Math.hypot(e.x-r.x,e.z-r.z),r=e;return n}var q=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function uv(e,t){let n=(e-t)%(Math.PI*2);return n>Math.PI?n-=Math.PI*2:n<-Math.PI&&(n+=Math.PI*2),n}var dv=e=>e.text.replace(/\.$/,``),fv=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,pv=e=>`$`+String(Math.round(e)).replace(/\B(?=(\d{3})+$)/g,`,`),mv=e=>e.startsWith(`cop`)?`Police`:`Guard ${e.replace(/\D/g,``)}`;function hv(e,t){let n=Math.imul(e,7)^0x9e3779b9;for(let e=0;e<t.length;e++)n=Math.imul(n^t.charCodeAt(e),16777619);return n=Math.imul(n^n>>>15,0x85ebca6b),(((n=Math.imul(n^n>>>13,0xc2b2ae35))^n>>>16)>>>0)/4294967296}var gv=class{level;plan;opts;state;events=[];frames=[];cause=null;aborted=!1;found=new Set;items;cams;crew;gx;out=[];byId=new Map;doorVersion=0;looped=!1;copsOut=!1;powerJob=-1;powerFix=0;powerEvent;powerRetry=0;lastNoise=new Map;constructor(e,t,n){this.level=e,this.plan=t,this.opts=n;let r=e=>!e.intel||!n.known||n.known.includes(e.id);this.items=e.items.filter(r),this.cams=e.cameras.filter(r);let i=e.guards.filter(r);this.items.forEach((e,t)=>this.byId.set(e.id,t)),this.crew=Array.from({length:4},(e,r)=>({human:n.humans.includes(r),plan:{gear:[...t.crew[r]?.gear??[]],steps:(t.crew[r]?.steps??[]).map(e=>({...e}))},step:0,path:null,goal:null,ver:-1,pathAt:-9,waited:0,blockedAt:-1,warned:!1,arrived:!1,idle:0,leftVan:!1,vanTime:0,bolt:!1,contact:!1,zapFrom:-1})),this.gx=i.map(e=>({def:e,leg:0,wait:this.waitAt(e,0,0),waits:0,path:null,goal:null,repath:0,look:0,face:0,lureAt:-99,target:-1,lost:0,downAt:-1,found:!1,task:null,busy:0,pause:0})),this.state={t:0,tick:0,alarm:null,policeAt:null,power:!0,signals:[],take:0,over:!1,crew:e.spawns.slice(0,4).map((e,t)=>({x:e.x,z:e.z,dir:0,status:n.ghost?`busted`:`active`,crouch:!1,loot:[],value:0,card:!1,charges:this.crew[t].plan.gear.includes(`zapper`)?K.charges:0,stepIndex:0,seen:0,cuff:0,bot:!this.crew[t].human,moving:!1})),items:this.items.map(e=>({id:e.id,progress:0,done:!1,open:!1})),guards:i.map(e=>({id:e.id,x:e.route[0].x,z:e.route[0].z,dir:e.route[0].look??0,mode:`patrol`,cop:!1,alert:0})),cameras:this.cams.map(e=>({id:e.id,dir:this.camDir(e,0),on:!0,alert:0}))},this.frame()}setHuman(e,t){let n=this.crew[e];n&&n.human!==t&&(n.human=t,this.state.crew[e].bot=!t,this.state.crew[e].crouch=!1,this.state.crew[e].using=void 0,this.resetStep(n),n.step=this.state.crew[e].stepIndex,n.vanTime=0)}step(e){let t=this.state;if(this.out=[],t.over)return this.out;if(t.tick++,t.t=t.tick*b0,this.doors(),!this.opts.ghost)for(let n=0;n<4;n++){let r=t.crew[n],i=this.crew[n];r.moving=!1,r.seen=0,r.using=void 0,(r.status===`active`||r.status===`cuffing`)&&(i.human?this.human(n,e[n]):this.bot(n),q(r,this.level.van)>this.level.van.r&&(i.leftVan=!0))}for(let e=0;e<t.guards.length;e++)this.guard(e);return this.cameras(),this.opts.ghost||(this.contacts(),this.timers(),t.tick%4==1&&this.intel()),t.tick%4==0&&!this.opts.ghost&&this.frame(),this.opts.ghost||this.finish(),this.out}abort(){let e=this.state;return this.out=[],e.over||(this.aborted=!0,e.crew.forEach((e,t)=>{this.running(t)&&(e.status=`busted`,e.using=void 0,e.moving=!1)}),e.over=!0,this.emit(`end`,`The crew called it off.`),this.frame()),this.out}debrief(e){return function(e,t){let{state:n,level:r,events:i,cause:a}=e,o=n.crew.filter(e=>e.status===`escaped`).length,s=n.crew.filter(e=>e.status===`busted`).length,c=n.take>=r.target&&!e.aborted,l=n.take,u=i.filter(e=>e.kind===`blocked`&&!(/waiting for signal/.test(e.text)&&((e,t)=>i.some(n=>n.kind===`signal`&&n.id===e&&n.t<=t))(e.id,a?.t??n.t))),d=a?u.filter(e=>e.t<=a.t):u,f=[],p=null,m=``,h=t=>{let n=G[t.crew??0],r=e.item(t.id)?.def;return/has no steps left/.test(t.text)?`Give ${n} an escape step at the end.`:/waiting for signal/.test(t.text)?`Nobody sent the signal ${n} was waiting for. Check that it is sent, and sent in time.`:/is locked/.test(t.text)&&r?r.card?`Get the keycard to ${n} before ${e.itemName(r)}, or go round it.`:`Add a step to open ${e.itemName(r)} first. Lockpicks take 4s and are quiet.`:/drill|laptop/.test(t.text)?`Give ${n} the ${/drill/.test(t.text)?`drill`:`laptop`}.`:/zapper/.test(t.text)?`Give ${n} a zapper with a charge left, or plan round that guard.`:/no room/.test(t.text)?`Give ${n} the big bag, or send somebody else for it.`:/already/.test(t.text)?`Two people went for the same thing. Give ${n} another target.`:/turned his back/.test(t.text)?`Put ${n} where that guard stops and turns his back.`:`Move that step for ${n} to a spot they can reach.`};if(a){let t=a.crew>=0?G[a.crew]:`Nobody`,r=fv(a.t),o=d.filter(e=>e.crew===a.crew&&a.t-e.t<25).pop();if(a.type===`radio`||a.type===`body`)p=a.event,m=`${dv(a.event)} at ${r}`,a.type===`radio`?f.push(`${t} put ${mv(a.by)} down at ${fv(a.takedown?.t??0)}. You get 45s before the radio check: take him later, or be out sooner.`):f.push(`${mv(a.by)} walks past that spot. Take ${mv(a.event.id??``)} down somewhere ${mv(a.by)} cannot see, or take both.`);else if(o)p=o,m=`${dv(o)} (${fv(o.t)}), then got caught`,f.push(h(o));else if(a.lure&&a.lure.kind===`noise`){if(p=a.lure,a.lure.id===`steps`)m=`${dv(a.lure)} at ${fv(a.lure.t)}`,f.push(`Keep ${t} more than 3m from ${mv(a.by)}, or crouch.`);else{let n=e.item(a.lure.id)?.def,i=n?.kind===`vault`;m=`${i?`The drill`:`Forcing ${n?e.itemName(n):`the door`}`} brought ${mv(a.by)} to ${t} at ${r}`,f.push(i?`Take ${mv(a.by)} down before you drill, or drill while he is more than 9m away. Cutting the power draws a guard off.`:n?.card?`Use the keycard on that door. Forcing it can be heard 8m away.`:`Bring lockpicks for that door. Forcing it can be heard 8m away.`)}}else{p=a.event,m=`${dv(a.event)} at ${r}`,a.lure?.kind===`power`&&f.push(`${mv(a.by)} was on his way to the power box. Keep ${t} off that route after the lights go out.`);let n=function(e){let t=e.cause,n=new gv(e.level,E1(e.level),{...e.opts,humans:[],ghost:!0}),r=t.type===`camera`,i=(r?n.cams:n.state.guards).findIndex(e=>e.id===t.by);if(i<0)return null;let a=[!1],o=Math.round(t.t/b0),s=o+30/b0;for(let c=1;c<=s;c++){if(n.step({}),c===o&&!r){let r=e.frames.find(e=>Math.abs(e.t-t.t)<.11)?.guards.find(e=>e.id===t.by),a=n.state.guards[i];if(!r||q(r,a)>1.5||Math.abs(uv(r.dir,a.dir))>2)return null}a.push(n.notice(t.type===`camera`?`camera`:`guard`,i,t,!1)>0)}let c=Math.round(3/b0),l=e=>{for(let t=e;t<e+c;t++)if(t<0||t>=a.length||a[t])return!1;return!0},u=G[t.crew],d=e.near(t),f=r?`the camera`:mv(t.by),p=-1,m=-1;for(let e=o+1;e+c<=a.length;e++)if(l(e)){p=(e-o)*b0;break}for(let e=o;e>=c;e--)if(l(e-c)){m=(o-e)*b0;break}let h=e=>`${Math.max(1,Math.ceil(e))}s`;return p<0&&m<0?`${f[0].toUpperCase()+f.slice(1)} always covers that spot. Send ${u} another way, or deal with ${r?`the cameras`:f} first.`:p>=0&&(m<0||p<=m+3)?`${u} was about ${h(p)} too early ${d}. Add a wait or a signal so ${f} is looking away.`:`${u} was about ${h(m)} too late ${d}. Start sooner or drop a wait so ${f} is still looking away.`}(e);n&&f.push(n),a.type===`camera`?f.push(`Loop the cameras with a laptop at the computer, or cut the power just before you cross.`):f.length<2&&f.push(`A zapper from behind takes ${mv(a.by)} out for 45s.`)}let s=i.find(e=>e.kind===`busted`);f.length<3&&s&&!c&&f.push(`${G[s.crew??0]} did not make it to the van. ${n.policeAt!==null&&s.t>n.policeAt?`A jammer gives you 25s more before the police.`:`Leave a clear way out, and drop the last piece of loot.`}`)}else if(!c){let t=i.find(e=>e.kind===`busted`);d.length?(p=d[0],m=`${dv(d[0])} (${fv(d[0].t)})`,f.push(h(d[0]))):e.aborted?(p=i[i.length-1],m=`You called it off at ${fv(n.t)}`):t?(p=t,m=`Out of time at ${fv(n.t)}`,f.push(`Do more things at the same time, and give everybody an escape step.`)):(p=i[i.length-1]??null,m=`Nobody saw you, but ${pv(l)} is not ${pv(r.target)}`);let a=r.items.filter(e=>e.kind===`loot`&&!n.items.find(t=>t.id===e.id)?.done).sort((e,t)=>(t.value??0)-(e.value??0))[0];a&&f.push(`You left ${e.itemName(a)} behind, worth ${pv(a.value??0)}.`)}if(c&&!a){m=`Clean job: ${pv(l)} and nobody saw a thing`,d.length&&f.push(h(d[0]));let e=r.items.reduce((e,t)=>e+(t.value??0),0);l<e?f.push(`There was ${pv(e)} in the building. Can you get more of it?`):n.t>r.timeLimit*.4&&f.push(`It took ${fv(n.t)}. Run more steps at the same time for a better grade.`)}else c&&(m=`You got away with ${pv(l)}, but ${/^The /.test(m)?`t`+m.slice(1):m}`);let g=r.items.reduce((e,t)=>e+(t.value??0),0),_=65+20*Math.min(1,(l-r.target)/Math.max(1,g*.85-r.target))+20*Math.max(0,Math.min(1,1.25-n.t/(r.timeLimit*.6)))-(a?25:0)-15*s;return{won:c,grade:c?a?_>=40&&!s?`B`:`C`:_>=92?`S`:_>=65?`A`:_>=50?`B`:`C`:`BUSTED`,take:l,target:r.target,time:n.t,escaped:o,busted:s,headline:m,breakEvent:p,tips:[...new Set(f)].slice(0,3),newIntel:[...e.found].filter(e=>!t.includes(e)),events:i,frames:e.frames}}(this,e)}emit(e,t,n={}){let r={t:Math.round(this.state.t*100)/100,kind:e,text:t,...n};return r.x!==void 0&&(r.x=Math.round(r.x*100)/100),r.z!==void 0&&(r.z=Math.round(r.z*100)/100),this.events.push(r),this.out.push(r),r}frame(){let e=e=>Math.round(e*100)/100,t=this.state;this.frames.push({t:e(t.t),alarm:t.alarm!==null,crew:t.crew.map(t=>({x:e(t.x),z:e(t.z),dir:e(t.dir),s:t.status})),guards:t.guards.map(t=>({id:t.id,x:e(t.x),z:e(t.z),dir:e(t.dir),m:t.mode}))})}item(e){let t=e===void 0?void 0:this.byId.get(e);return t===void 0?null:{def:this.items[t],st:this.state.items[t]}}itemName(e){let t=e.name.split(` `)[0];return`the `+(this.level.name.startsWith(t)?e.name:e.name[0].toLowerCase()+e.name.slice(1))}camDir(e,t){return e.dir+e.sweep*Math.sin((t/e.period+hv(this.opts.seed,e.id))*Math.PI*2)}waitAt(e,t,n){let r=e.route[t].wait??0;return r?r+hv(this.opts.seed,`${e.id}:${n%e.route.length}`)-.5:0}doors(){let e=this.state;for(let t=0;t<this.items.length;t++){let n=this.items[t],r=e.items[t];if(n.kind===`vault`){r.open=r.done;continue}if(n.kind!==`door`)continue;let i=!n.locked||r.done,a=r.open?1.2:1,o=!1;if(i){for(let t of e.crew)if((t.status===`active`||t.status===`cuffing`)&&q(t,n)<a){o=!0;break}}if(!o)for(let t=0;t<e.guards.length;t++){let r=e.guards[t],i=q(r,n);if(i<.75){o=!0;break}if(r.mode===`down`||i>a)continue;let s=this.gx[t].path;if(s?.length&&(this.crosses(r,s[0],n)||s.length>1&&this.crosses(s[0],s[1],n))){o=!0;break}}r.open=o}}crosses(e,t,n){let r=(t.x-e.x)**2+(t.z-e.z)**2,i=r?Math.max(0,Math.min(1,((n.x-e.x)*(t.x-e.x)+(n.z-e.z)*(t.z-e.z))/r)):0;return Math.hypot(e.x+(t.x-e.x)*i-n.x,e.z+(t.z-e.z)*i-n.z)<.5}moveCrew(e,t,n){let r=this.state.crew[e],i=t.x-r.x,a=t.z-r.z,o=Math.hypot(i,a);if(r.crouch=n,o<.001)return;let s=Math.min(o,r0(r.loot.length,n)*(r.cuff>0?.4:1)*b0),c=ov(this.level,this.state,r,i/o*s,a/o*s),l=Math.hypot(c.x-r.x,c.z-r.z);r.x=c.x,r.z=c.z,r.moving=l>.02}walkTo(e,t,n=!1){let r=this.state.crew[e],i=this.crew[e];if(q(r,t)<.06)return!0;if(!i.goal||q(i.goal,t)>.05||i.ver!==this.doorVersion||!i.path&&this.state.t-i.pathAt>.5){let e=cv(this.level,this.state,r,t);i.goal={x:t.x,z:t.z},i.ver=this.doorVersion,i.pathAt=this.state.t,i.path=e.length?e:null}if(!i.path)return null;for(;i.path.length>1&&q(r,i.path[0])<.06;)i.path.shift();let a=i.path[0],o=r.x,s=r.z;return this.moveCrew(e,a,n),r.moving?r.dir=Math.atan2(r.z-s,r.x-o):i.goal=null,i.path.length===1&&q(r,a)<.06}resetStep(e){e.waited=0,e.blockedAt=-1,e.warned=!1,e.arrived=!1,e.path=null,e.goal=null,e.zapFrom=-1}next(e){let t=this.crew[e];t.step++,this.state.crew[e].stepIndex=t.step,this.resetStep(t)}blocked(e,t,n){let r=this.crew[e],i=this.state.crew[e];r.blockedAt<0&&(r.blockedAt=this.state.t,this.emit(`blocked`,`${G[e]} is stuck: ${t}.`,{crew:e,id:n,x:i.x,z:i.z})),this.state.t-r.blockedAt>=K.blockedWait&&this.next(e)}whyNoPath(e,t){let n=e;for(let r of cv(this.level,null,e,t)){let e=Math.max(1,Math.ceil(q(n,r)/.2));for(let t=0;t<=e;t++){let i=n.x+(r.x-n.x)*t/e,a=n.z+(r.z-n.z)*t/e,o=ev(this.level,i,a);if(o&&this.byId.has(o.id)&&tv(this.level,this.state,i,a))return{why:`${this.itemName(o)} is locked`,id:o.id}}n=r}return{why:`there is no way to that spot`}}approach(e,t,n){if(q(e,t)<=K.reach-.1&&(t.kind!==`loot`||rv(this.level,this.state,e,t)))return{x:e.x,z:e.z};let r=sv(this.level,this.state,n,.3);if(r&&q(r,t)<=K.reach-.1&&q(r,t)>.3&&cv(this.level,this.state,e,r).length)return r;let i=null,a=1/0;for(let[n,r]of[[0,1],[0,-1],[1,0],[-1,0]]){let o={x:t.x+n,z:t.z+r};if(!iv(this.level,this.state,o.x,o.z))continue;let s=cv(this.level,this.state,e,o),c=s.length?lv(e,s):1/0;c<a&&(a=c,i=o)}return i}bot(e){let t=this.state,n=t.crew[e],r=this.crew[e],i=this.level.van;if(r.step>=r.plan.steps.length&&q(n,i)<=i.r)return;if(t.alarm!==null&&t.t-t.alarm>.5){r.bolt||(r.bolt=!0,r.goal=null),this.escape(e,!1);return}let a=r.plan.steps[r.step];if(n.crouch=!1,!a){if((r.idle+=.05)<6)return;r.warned||(r.warned=!0,this.emit(`blocked`,`${G[e]} has no steps left and heads for the van.`,{crew:e,x:n.x,z:n.z})),this.escape(e,!1)}else if(a.act===`escape`)this.escape(e,!0);else if(a.act===`use`)this.botUse(e,a);else{if(!r.arrived){let i=sv(this.level,null,a),o=!1;if(a.act===`takedown`){let e=t.guards.findIndex(e=>e.id===a.targetId),i=t.guards[e];if((o=!!i&&i.mode!==`down`&&q(n,i)<5.5&&rv(this.level,t,n,i))&&n.charges>0&&this.behind(n,i)){r.arrived=!0;return}}let s=i&&this.walkTo(e,i,o);if(s===null){let t=this.whyNoPath(n,a);this.blocked(e,t.why,t.id);return}if(r.blockedAt=-1,!s)return;r.arrived=!0}switch(a.act){case`go`:this.next(e);break;case`wait`:(r.waited+=.05)>=(a.secs??0)-1e-9&&this.next(e);break;case`signal`:this.signal(e,a.signal),this.next(e);break;case`hold`:if(!a.signal||t.signals.includes(a.signal)){this.next(e);break}r.waited+=b0,r.waited>60&&!r.warned&&(r.warned=!0,this.emit(`blocked`,`${G[e]} is still waiting for signal ${a.signal}.`,{crew:e,id:a.signal,x:n.x,z:n.z}));break;case`takedown`:this.botTakedown(e,a)}}}escape(e,t){let n=this.state.crew[e],r=this.level.van,i=this.walkTo(e,r);if(q(n,r)<r.r*.75)this.getOut(e);else if(i===null){let i=this.whyNoPath(n,r);t&&this.blocked(e,i.why,i.id)}}getOut(e){let t=this.state.crew[e];t.status=`escaped`,t.cuff=0,t.using=void 0,t.moving=!1,this.state.take+=t.value,this.emit(`escaped`,t.value?`${G[e]} is in the van with ${pv(t.value)}.`:`${G[e]} is in the van with nothing.`,{crew:e,x:t.x,z:t.z})}signal(e,t){let n=this.state;t!==`A`&&t!==`B`&&t!==`C`||n.signals.includes(t)||(n.signals.push(t),this.emit(`signal`,`${G[e]} sends signal ${t}.`,{crew:e,id:t,x:n.crew[e].x,z:n.crew[e].z}))}botUse(e,t){let n=this.state.crew[e],r=this.crew[e],i=this.item(t.targetId);if(!i){this.blocked(e,`the thing to use is not there`);return}let a=this.cannot(e,i.def,i.st);if(a===``)this.next(e);else if(a)this.blocked(e,a,i.def.id);else{if(!r.arrived){let a=r.goal??this.approach(n,i.def,t),o=a&&this.walkTo(e,a);if(o===null){r.goal=null;let t=i.def.kind===`door`||i.def.kind===`vault`?{why:`there is no way to ${this.itemName(i.def)}`,id:i.def.id}:this.whyNoPath(n,i.def);this.state.t-r.pathAt>.5||r.blockedAt<0?this.blocked(e,t.why,t.id):this.state.t-r.blockedAt>=K.blockedWait&&this.next(e);return}if(r.blockedAt=-1,!o)return;r.arrived=!0}n.dir=Math.atan2(i.def.z-n.z,i.def.x-n.x),this.use(e,i.def,i.st)&&this.next(e)}}cannot(e,t,n){let r=this.state.crew[e],i=this.crew[e].plan.gear;if(t.kind===`door`&&!t.locked)return``;if(t.kind===`loot`&&n.done)return r.loot.includes(t.id)?``:`${this.itemName(t)} is already gone`;if(t.kind===`keycard`&&n.done)return r.card?``:`the keycard is already taken`;if(n.done)return``;if(t.kind===`loot`&&r.loot.length>=n0(i))return`no room in the bag for ${this.itemName(t)}`;let{reason:a}=i0(t,i,r.card);return a?`${this.itemName(t)}: ${a}`:null}use(e,t,n){let r=this.state,i=r.crew[e],{secs:a,noise:o}=i0(t,this.crew[e].plan.gear,i.card);for(let n=0;n<e;n++)if(r.crew[n].using===t.id)return!1;i.using=t.id;let s=this.itemName(t),c={crew:e,id:t.id,x:t.x,z:t.z};if(n.progress===0&&this.emit(`use`,t.kind===`vault`?`${G[e]} starts the drill.`:t.kind===`door`?`${G[e]} ${o?`forces`:i.card&&t.card?`swipes the card at`:`picks`} ${s}.`:t.kind===`computer`?`${G[e]} plugs into ${s}.`:`${G[e]} reaches for ${s}.`,c),o&&this.noise(i,o,e,t.kind===`vault`?`The drill`:`Forcing ${s}`,t.id),n.progress=Math.min(1,n.progress+b0/Math.max(a,b0)),n.progress<1-1e-9)return!1;switch(n.progress=1,n.done=!0,i.using=void 0,t.kind){case`door`:case`vault`:this.doorVersion++,this.emit(`done`,`${G[e]} opened ${s}.`,c);break;case`keycard`:i.card=!0,this.emit(`done`,`${G[e]} has the keycard.`,c);break;case`loot`:i.loot.push(t.id),i.value+=t.value??0,this.emit(`loot`,`${G[e]} took ${s}, ${pv(t.value??0)}.`,c);break;case`computer`:this.looped=!0,this.emit(`cameras`,`${G[e]} looped the cameras. They are blind now.`,c);break;case`power`:r.power=!1,this.powerJob=-1,this.powerFix=0,this.powerRetry=0,this.powerEvent=this.emit(`power`,`${G[e]} cut the power. A guard will come to check.`,c)}return!0}human(e,t){let n=this.state,r=n.crew[e],i=this.crew[e];if(r.crouch=!!t?.crouch,t&&Number.isFinite(t.x)&&Number.isFinite(t.z)){let a=q(r,t),o={x:t.x,z:t.z},s=a>.8&&iv(this.level,n,o.x,o.z,.2)&&!av(this.level,n,r,o,.2)?sv(this.level,n,o):null,c=s&&(i.goal&&i.path&&q(i.goal,s)<.05?i.path:cv(this.level,n,r,s));s&&c?.length&&lv(r,c)<a*2.5+1?this.walkTo(e,s,!!t.crouch):(i.goal=null,this.moveCrew(e,o,!!t.crouch)),Number.isFinite(t.dir)&&(r.dir=t.dir)}if(t?.signal&&this.signal(e,t.signal),t?.takedown){let r=n.guards.findIndex(e=>e.id===t.takedown);r>=0&&this.canZap(e,r)&&this.zap(e,r)}if(t?.use){let n=this.item(t.use);n&&q(r,n.def)<=K.reach&&this.cannot(e,n.def,n.st)===null&&this.use(e,n.def,n.st)}let a=i.plan.steps;for(let t=a.length-1;t>=i.step;t--){let n=a[t];if(n.act===`use`?this.out.some(t=>t.crew===e&&t.id===n.targetId&&[`done`,`loot`,`power`,`cameras`].includes(t.kind)):n.act===`takedown`?this.out.some(t=>t.crew===e&&t.id===n.targetId&&t.kind===`takedown`):n.act===`signal`&&this.out.some(t=>t.crew===e&&t.id===n.signal&&t.kind===`signal`)){i.step=t+1,i.waited=0;break}}let o=a[i.step];if(o){let e=q(r,o),t=!1;if(o.act===`go`)t=e<1;else if(o.act===`wait`)(e<1.5||i.waited>0)&&(i.waited+=b0),t=i.waited>=(o.secs??0);else if(o.act===`hold`)t=!o.signal||n.signals.includes(o.signal);else if(o.act===`signal`)t=!!o.signal&&n.signals.includes(o.signal);else if(o.act===`use`){let n=this.item(o.targetId);t=!n||n.st.done||n.def.kind===`door`&&!n.def.locked&&e<1.3}else if(o.act===`takedown`){let e=n.guards.find(e=>e.id===o.targetId);t=!e||e.mode===`down`}t&&(i.step++,i.waited=0)}r.stepIndex=i.step;let s=!n.crew.some((t,n)=>n!==e&&this.outstanding(n))&&(i.leftVan||this.crew.some((t,n)=>n!==e&&t.leftVan)),c=r.loot.length>0||n.alarm!==null||a[i.step]?.act===`escape`||i.leftVan&&i.step>=a.length||s||t?.use===`van`;(!r.moving||t?.use===`van`)&&q(r,this.level.van)<=this.level.van.r&&c&&(i.leftVan||s||t?.use===`van`)?(i.vanTime+=.05)>=K.vanStay&&this.getOut(e):i.vanTime=0}canZap(e,t){let n=this.state.crew[e],r=this.state.guards[t];return n.charges<1||r.cop||r.mode===`down`||q(n,r)>K.zapReach?!1:Math.abs(uv(Math.atan2(n.z-r.z,n.x-r.x),r.dir))>1.75&&rv(this.level,this.state,n,r)}behind(e,t){return Math.abs(uv(Math.atan2(e.z-t.z,e.x-t.x),t.dir))>1.5}zap(e,t){let n=this.state,r=n.crew[e],i=n.guards[t],a=this.gx[t];r.charges--,i.mode=`down`,i.alert=0,a.path=null,a.downAt=n.t,a.task=null,this.powerJob===t&&(this.powerJob=-1),a.downEvent=this.emit(`takedown`,`${G[e]} put ${mv(i.id)} down. The radio check is in ${K.radioCheck}s.`,{crew:e,id:i.id,x:i.x,z:i.z})}botTakedown(e,t){let n=this.state,r=n.crew[e],i=this.crew[e],a=n.guards.findIndex(e=>e.id===t.targetId);if(a<0){this.blocked(e,`that guard is not there`);return}let o=n.guards[a],s=mv(o.id);if(o.mode===`down`){this.next(e);return}if(r.charges<1){this.blocked(e,i.plan.gear.includes(`zapper`)?`the zapper is empty`:`no zapper to take ${s} down`,o.id);return}if(r.crouch=!0,this.canZap(e,a)){r.dir=Math.atan2(o.z-r.z,o.x-r.x),this.zap(e,a),this.next(e);return}if(i.waited+=b0,i.waited>25){this.blocked(e,`${s} never turned his back within reach`,o.id);return}let c=q(r,o),l=this.behind(r,o);if(c<6&&l&&rv(this.level,n,r,o)){let t=sv(this.level,n,{x:o.x-Math.cos(o.dir),z:o.z-Math.sin(o.dir)},1);t&&this.walkTo(e,t,!0)}}notice(e,t,n,r){let i=this.state;if(e===`camera`){let e=this.cams[t],a=i.cameras[t],o=q(e,n);return!a.on||o>e.range||Math.abs(uv(Math.atan2(n.z-e.z,n.x-e.x),a.dir))>e.fov/2||!rv(this.level,i,e,n)?0:(.6+1.2*(1-o/e.range))*(r?K.crouchRate:1)}let a=i.guards[t];if(a.mode===`down`)return 0;let o=K.guardRange*(i.power||a.cop?1:K.darkRange)*(r?K.crouchRange:1),s=q(a,n);return s>o||s>.3&&Math.abs(uv(Math.atan2(n.z-a.z,n.x-a.x),a.dir))>K.guardFov/2||!rv(this.level,i,a,n)?0:(s<2?3:.5+1.9*(1-s/o))*(r?K.crouchRate:1)*(i.alarm===null?1:2)}noise(e,t,n,r,i){let a=this.state,o=a.guards.map((e,t)=>({g:e,i:t})).filter(({g:n})=>(n.mode===`patrol`||n.mode===`suspicious`)&&!n.cop&&q(n,e)<=t),s=this.lastNoise.get(i)??-99,c=this.events.find(e=>e.kind===`noise`&&e.id===i&&e.crew===n);if(a.t-s>=3){this.lastNoise.set(i,a.t);let t=this.emit(`noise`,o.length?`${r} is loud. ${o.map(({g:e})=>mv(e.id)).join(` and `)} heard it.`:`${r} is loud. Nobody is close enough to hear.`,{crew:n,id:i,by:o[0]?.g.id,x:e.x,z:e.z});c&&c.by||(c=t)}for(let{g:t,i:n}of o)this.lure(n,e,c)}lure(e,t,n,r=!1){let i=this.state.guards[e],a=this.gx[e];i.mode===`patrol`&&(i.mode=`suspicious`,a.pause=.6,a.goal=null,r||this.emit(`suspicious`,`${mv(i.id)} heard something and goes to look.`,{id:i.id,by:i.id,crew:n?.crew,x:i.x,z:i.z})),a.task===`power`&&(a.task=null,this.powerJob===e&&(this.powerJob=-1)),(!a.goal||q(a.goal,t)>.5)&&(a.goal={x:t.x,z:t.z},a.path=null,a.look=0),a.lure=n,a.lureAt=this.state.t}walkGuard(e,t,n){let r=this.state.guards[e],i=this.gx[e];if(q(r,t)<.08||!i.path&&(i.path=cv(this.level,this.state,r,t,{keys:!0}),!i.path.length))return i.path=null,!0;let a=n*b0;for(;i.path.length&&a>1e-6;){let e=i.path[0],t=q(r,e);t>1e-4&&this.turn(r,Math.atan2(e.z-r.z,e.x-r.x),5),t<=a?(r.x=e.x,r.z=e.z,a-=t,i.path.shift()):(r.x+=(e.x-r.x)/t*a,r.z+=(e.z-r.z)/t*a,a=0)}return!i.path.length&&(i.path=null,!0)}turn(e,t,n){let r=uv(t,e.dir);e.dir=uv(e.dir+Math.sign(r)*Math.min(Math.abs(r),n*b0),0)}patrol(e){let t=this.state.guards[e],n=this.gx[e];if(!n.def)return;let r=n.def.route[n.leg];this.walkGuard(e,r,K.guardPatrol)&&(r.look!==void 0&&this.turn(t,r.look,3),(n.wait-=.05)>0||(n.leg=(n.leg+1)%n.def.route.length,n.waits++,n.wait=this.waitAt(n.def,n.leg,n.waits),n.path=null))}guard(e){let t=this.state,n=t.guards[e],r=this.gx[e];if(n.mode===`down`)return;let i=-1,a=0;for(let r=0;r<4;r++){let o=t.crew[r];if(!this.exposed(r))continue;let s=this.notice(`guard`,e,o,o.crouch);s>a&&(a=s,i=r),s===0&&n.mode===`patrol`&&o.moving&&!o.crouch&&q(o,n)<K.stepNoise&&rv(this.level,t,o,n)&&av(this.level,t,o,n,.05,!0)&&this.lure(e,o,{t:t.t,kind:`noise`,crew:r,x:o.x,z:o.z,id:`steps`,text:`${G[r]} walked too close to ${mv(n.id)}, who heard the footsteps.`})}if(n.mode===`chase`)n.cop?this.cop(e,i):this.chase(e,i),i>=0&&(t.crew[i].seen=1),n.alert=1;else{if(n.alert=Math.max(0,Math.min(1,n.alert+(a>0?a:-.35)*b0)),i>=0){let e=t.crew[i];if(e.seen=Math.max(e.seen,n.alert),n.alert>=1){let a=this.emit(`spotted`,`${mv(n.id)} spotted ${G[i]} ${this.near(e)}.`,{crew:i,by:n.id,id:n.id,x:e.x,z:e.z});this.reveal(n.id),n.mode=`chase`,r.target=i,r.lost=0,r.path=null,r.repath=0;let o=r.lure&&t.t-r.lureAt<15?r.lure:void 0;this.alarm({type:`guard`,event:a,by:n.id,crew:i,x:e.x,z:e.z,t:t.t,lure:o});return}n.alert>.35&&(n.mode===`patrol`&&(n.mode=`suspicious`,r.pause=.7,this.emit(`suspicious`,`${mv(n.id)} thinks he saw ${G[i]}.`,{crew:i,by:n.id,id:n.id,x:n.x,z:n.z})),r.goal={x:e.x,z:e.z},r.path=null,r.look=0,r.pause>0&&this.turn(n,Math.atan2(e.z-n.z,e.x-n.x),4))}if(t.alarm===null)for(let r=0;r<t.guards.length;r++){let i=t.guards[r];if(i.mode!==`down`||this.gx[r].found||this.notice(`guard`,e,i,!1)===0)continue;this.gx[r].found=!0;let a=this.emit(`bodyfound`,`${mv(n.id)} found ${mv(i.id)} on the floor ${this.near(i)}.`,{by:n.id,id:i.id,crew:this.gx[r].downEvent?.crew,x:i.x,z:i.z});this.alarm({type:`body`,event:a,by:n.id,crew:this.gx[r].downEvent?.crew??-1,x:i.x,z:i.z,t:t.t,takedown:this.gx[r].downEvent});return}n.mode===`patrol`?this.patrol(e):r.pause>0?(r.pause-=b0,r.goal&&i<0&&this.turn(n,Math.atan2(r.goal.z-n.z,r.goal.x-n.x),3)):r.goal&&r.look===0?this.walkGuard(e,r.goal,t.alarm===null?K.guardCheck:K.guardAlarmed)&&(r.look=1e-6,r.face=n.dir):(r.look+=b0,r.task===`power`?r.look>=K.powerFix&&this.restorePower(e):(this.turn(n,r.face+Math.sin(r.look*1.6)*1.9,3),r.look>4&&this.backToWork(e)))}}backToWork(e){let t=this.state.guards[e],n=this.gx[e];t.mode=`patrol`,n.goal=null,n.path=null,n.look=0,n.task=null,n.target=-1,n.lost=0}chase(e,t){let n=this.state,r=n.guards[e],i=this.gx[e];if(i.busy>0){i.busy-=b0;return}t>=0&&(i.target<0||t===i.target||!this.running(i.target)||q(r,n.crew[t])<q(r,n.crew[i.target])-2)&&(i.target=t,i.lost=0);let a=i.target>=0&&this.running(i.target)?n.crew[i.target]:null;a?((t===i.target||i.lost<.8)&&(i.goal={x:a.x,z:a.z}),i.lost+=b0,(i.repath-=.05)<=0&&(i.path=null,i.repath=.25),q(r,a)<.5&&t>=0?this.turn(r,Math.atan2(a.z-r.z,a.x-r.x),6):(i.goal&&this.walkGuard(e,i.goal,K.guardChase)&&this.turn(r,r.dir+1,2),i.lost>K.giveUp&&(this.backToWork(e),r.alert=.3))):(this.backToWork(e),r.alert=0)}running(e){let t=this.state.crew[e]?.status;return t===`active`||t===`cuffing`}exposed(e){return this.running(e)&&this.outstanding(e)}cop(e,t){let n=this.state,r=n.guards[e],i=this.gx[e];if(i.busy>0){i.busy-=b0;return}if((i.repath-=.05)<=0||!this.running(i.target)){let e=1/0;i.target=-1;for(let t=0;t<4;t++)if(this.exposed(t)){let a=q(r,n.crew[t]);a<e&&(e=a,i.target=t)}i.repath=t>=0?.25:2,i.path=null,i.target>=0&&(i.goal={x:n.crew[i.target].x,z:n.crew[i.target].z})}else t>=0&&i.repath>.25&&(i.repath=.25);if(i.target<0||!i.goal)return;let a=n.crew[i.target];q(r,a)<.5?this.turn(r,Math.atan2(a.z-r.z,a.x-r.x),6):this.walkGuard(e,i.goal,K.cop)}cameras(){let e=this.state;for(let t=0;t<this.cams.length;t++){let n=this.cams[t],r=e.cameras[t];if(r.on=e.power&&!this.looped,r.on)r.dir=this.camDir(n,e.t);else{r.alert=0;continue}if(e.alarm!==null)continue;let i=-1,a=0;for(let n=0;n<4;n++){let r=e.crew[n];if(!this.exposed(n))continue;let o=this.notice(`camera`,t,r,r.crouch);o>a&&(a=o,i=n)}if(r.alert=Math.max(0,Math.min(1,r.alert+(a||-.5)*b0)),i<0)continue;let o=e.crew[i];if(o.seen=Math.max(o.seen,r.alert),r.alert<1)continue;this.reveal(n.id);let s=this.emit(`spotted`,`The camera ${this.near(n,!0)} caught ${G[i]}.`,{crew:i,by:n.id,id:n.id,x:o.x,z:o.z});this.alarm({type:`camera`,event:s,by:n.id,crew:i,x:o.x,z:o.z,t:e.t})}}alarm(e){let t=this.state;if(t.alarm!==null)return;this.cause=e,t.alarm=t.t;let n=this.level.policeDelay+(this.crew.some(e=>e.plan.gear.includes(`jammer`))?K.jammer:0);t.policeAt=t.t+n,this.emit(`alarm`,`Alarm! Police in ${n}s. Get to the van.`,{crew:e.crew<0?void 0:e.crew,by:e.by,x:e.x,z:e.z});for(let n=0;n<t.guards.length;n++)if(t.guards[n].mode===`patrol`||t.guards[n].mode===`suspicious`){let r=this.gx[n];t.guards[n].mode=`suspicious`,r.goal={x:e.x,z:e.z},r.path=null,r.look=0,r.pause=.5,r.task=null,r.lure=void 0}this.powerJob=-1}restorePower(e){let t=this.state,n=this.items.findIndex(e=>e.kind===`power`);t.power=!0,this.powerJob=-1,n>=0&&(t.items[n].done=!1,t.items[n].progress=0),this.emit(`power`,`${mv(t.guards[e].id)} put the power back on.`,{by:t.guards[e].id,x:t.guards[e].x,z:t.guards[e].z}),this.backToWork(e)}contacts(){let e=this.state;for(let t=0;t<4;t++){let n=e.crew[t],r=this.crew[t];if(!this.exposed(t))continue;let i=e.guards.findIndex((t,r)=>t.mode===`chase`&&this.gx[r].busy<=0&&q(t,n)<K.contact&&rv(this.level,e,t,n));i<0?(n.cuff=Math.max(0,n.cuff-b0/K.cuffTime),n.status=`active`,n.cuff===0&&(r.contact=!1)):(r.contact||(r.contact=!0,this.emit(`cuffing`,`${mv(e.guards[i].id)} has a hand on ${G[t]}.`,{crew:t,by:e.guards[i].id,x:n.x,z:n.z})),n.cuff=Math.min(1,n.cuff+b0/K.cuffTime),n.status=`cuffing`,n.cuff<1-1e-9||(n.status=`busted`,n.using=void 0,n.moving=!1,this.gx[i].busy=3,this.gx[i].target=-1,this.gx[i].repath=0,this.reveal(e.guards[i].id),this.emit(`busted`,`${G[t]} is busted${n.value?` and loses ${pv(n.value)}`:``}.`,{crew:t,by:e.guards[i].id,x:n.x,z:n.z})))}}timers(){let e=this.state;if(e.alarm===null)for(let t=0;t<e.guards.length;t++){let n=this.gx[t],r=e.guards[t];if(r.mode!==`down`||e.t-n.downAt<K.radioCheck)continue;let i=this.emit(`radio`,`${mv(r.id)} did not answer the radio check.`,{id:r.id,crew:n.downEvent?.crew,x:r.x,z:r.z});this.alarm({type:`radio`,event:i,by:r.id,crew:n.downEvent?.crew??-1,x:r.x,z:r.z,t:e.t,takedown:n.downEvent});break}if(!e.power&&e.alarm===null&&this.powerJob<0&&(this.powerRetry-=.05)<=0){let t=this.items.find(e=>e.kind===`power`),n=-1,r=1/0;if(t)for(let i=0;i<e.guards.length;i++){if(e.guards[i].mode!==`patrol`)continue;let a=cv(this.level,e,e.guards[i],t,{keys:!0}),o=a.length?lv(e.guards[i],a):1/0;o<r&&(r=o,n=i)}this.powerRetry=3,n>=0&&t&&(this.lure(n,t,this.powerEvent,!0),this.powerJob=n,this.gx[n].task=`power`,this.emit(`suspicious`,`${mv(e.guards[n].id)} goes to check the power box.`,{by:e.guards[n].id,id:e.guards[n].id,crew:this.powerEvent?.crew,x:e.guards[n].x,z:e.guards[n].z}))}e.policeAt!==null&&e.t>=e.policeAt&&!this.copsOut&&(this.copsOut=!0,this.level.policeSpawns.forEach((t,n)=>{e.guards.push({id:`cop${n+1}`,x:t.x,z:t.z,dir:0,mode:`chase`,cop:!0,alert:1}),this.gx.push({def:null,leg:0,wait:0,waits:0,path:null,goal:null,repath:0,look:0,face:0,lureAt:-99,target:-1,lost:0,downAt:-1,found:!1,task:null,busy:0,pause:0})}),this.emit(`police`,`The police are here.`,{x:this.level.policeSpawns[0]?.x,z:this.level.policeSpawns[0]?.z}))}reveal(e){if(this.found.has(e))return;let t=this.level,n=[...t.items,...t.guards,...t.cameras].find(t=>t.id===e);if(!n?.intel||(this.found.add(e),this.opts.known||this.opts.alreadyKnown?.includes(e)))return;let r=this.state.guards.findIndex(t=>t.id===e),i=r>=0?this.state.guards[r]:n;this.emit(`intel`,r>=0?`New intel: there is another guard, ${this.near(i)}.`:`fov`in n?`New intel: a hidden camera ${this.near(i,!0)}.`:`New intel: ${this.itemName(n)} is locked${n.card?` and needs a keycard`:``}.`,{id:e,x:i.x,z:i.z})}intel(){let e=this.state,t=this.level,n=(n,r)=>{!this.found.has(n)&&e.crew.some((n,i)=>this.running(i)&&q(n,r)<=K.intelRange&&rv(t,e,n,r))&&this.reveal(n)};for(let e of this.items)e.intel&&n(e.id,e);for(let e of this.cams)e.intel&&n(e.id,e);t.guards.forEach(t=>{if(t.intel){let r=e.guards.find(e=>e.id===t.id);r&&n(t.id,r)}})}near(e,t=!1){if(t){let t=this.items.filter(e=>e.kind===`door`||e.kind===`vault`).map(t=>({d:t,r:q(t,e)})).sort((e,t)=>e.r-t.r)[0];if(t&&t.r<2.6)return`by ${this.itemName(t.d)}`}let n=vv(this.level,e);return n?`${/floor|street/i.test(n)?`on`:`in`} the ${n[0].toLowerCase()+n.slice(1)}`:`outside`}outstanding(e){let t=this.crew[e];return this.running(e)&&(t.human||t.step<t.plan.steps.length||q(this.state.crew[e],this.level.van)>this.level.van.r)}finish(){let e=this.state;if(e.t>=this.level.timeLimit)for(let t=0;t<4;t++)this.outstanding(t)&&(e.crew[t].status=`busted`,e.crew[t].using=void 0,this.emit(`busted`,`Out of time. The morning shift caught ${G[t]}.`,{crew:t,x:e.crew[t].x,z:e.crew[t].z}));if(!e.crew.some((e,t)=>this.outstanding(t))){for(let t=0;t<4;t++)this.running(t)&&(e.crew[t].status=`escaped`,e.take+=e.crew[t].value);e.over=!0,this.emit(`end`,e.take>=this.level.target?`Got away with ${pv(e.take)}.`:`Only ${pv(e.take)} of ${pv(this.level.target)}. Busted.`),this.frame()}}},_v=new WeakMap;function vv(e,t){let n=e.grid[0].length,r=e.grid.length,i=_v.get(e);if(!i){i=Array(n*r).fill(null);let t=[];for(let r of e.rooms){let e=Math.floor(r.z)*n+Math.floor(r.x);i[e]=r.name,t.push(e)}for(let a=0;a<t.length;a++){let o=t[a],s=o%n,c=Math.floor(o/n),l=e.grid[c][s];for(let[a,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=s+a,f=c+u,p=f*n+d;d<0||f<0||d>=n||f>=r||i[p]||`#G `.includes(e.grid[f][d])||l===`,`!=(e.grid[f][d]===`,`)||(i[p]=i[o],ev(e,d+.5,f+.5)||t.push(p))}}_v.set(e,i)}let a=Math.floor(t.x),o=Math.floor(t.z);return a<0||o<0||a>=n||o>=r?null:i[o*n+a]}var yv=40,bv=[`BUSTED`,`C`,`B`,`A`,`S`],xv=[`go`,`wait`,`hold`,`signal`,`use`,`takedown`,`escape`],Sv=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Cv=e=>typeof e==`number`&&Number.isFinite(e),wv=e=>e===`A`||e===`B`||e===`C`,Tv=e=>Number.isInteger(e)&&e>=0&&e<4,Ev=e=>typeof e==`string`&&e.length>0&&e.length<=40?e:void 0,ey=e=>(typeof e==`string`?e.replace(/[\p{C}<>]/gu,``).trim().slice(0,16):``)||`Player`;function ty(e,t){if(!Sv(t)||!Array.isArray(t.gear)||!Array.isArray(t.steps))return`That plan could not be read.`;let n=[...new Set(t.gear.filter(e=>typeof e==`string`&&Object.hasOwn(x0,e)))].slice(0,2),r=e.grid[0].length,i=e.grid.length,a=[],o=new Set;for(let n of t.steps.slice(0,40)){if(!Sv(n)||!Cv(n.x)||!Cv(n.z)||!xv.includes(n.act))return`A step in that plan could not be read.`;let t=n.act,s=Ev(n.id)??`n${a.length}`;for(;o.has(s);)s=`${s.slice(0,30)}_${a.length}`;o.add(s);let c={id:s,x:Math.max(0,Math.min(r,n.x)),z:Math.max(0,Math.min(i,n.z)),act:t};if(t===`use`||t===`takedown`){let r=Ev(n.targetId);if(!r||!(t===`use`?e.items:e.guards).some(e=>e.id===r))return`A step points at something that is not in this building.`;c.targetId=r}if(t===`wait`&&(c.secs=Cv(n.secs)?Math.max(0,Math.min(120,n.secs)):5),t===`hold`||t===`signal`){if(!wv(n.signal))return`A signal step needs A, B or C.`;c.signal=n.signal}a.push(c)}return{gear:n,steps:a}}function ny(e){if(!Sv(e)||!Cv(e.x)||!Cv(e.z))return null;let t={x:e.x,z:e.z,dir:Cv(e.dir)?Math.atan2(Math.sin(e.dir),Math.cos(e.dir)):0,crouch:e.crouch===!0},n=Ev(e.use),r=Ev(e.takedown);return n&&(t.use=n),r&&(t.takedown=r),wv(e.signal)&&(t.signal=e.signal),t}var ry=e=>Array.isArray(e)&&e.length===7&&e.every(e=>Cv(e)&&Math.abs(e)<1e4)?e.map(e=>Math.round(e*1e4)/1e4):void 0;function iy(e){if(!Sv(e))return null;let t=ry(e.head),n=ry(e.left),r=ry(e.right);return t?{head:t,...n?{left:n}:{},...r?{right:r}:{}}:null}var ay=e=>Math.round(e*1e3)/1e3,oy=e=>({...e,t:ay(e.t),signals:[...e.signals],crew:e.crew.map(e=>({...e,x:ay(e.x),z:ay(e.z),dir:ay(e.dir),seen:ay(e.seen),cuff:ay(e.cuff),loot:[...e.loot]})),items:e.items.map(e=>({...e,progress:ay(e.progress)})),guards:e.guards.map(e=>({...e,x:ay(e.x),z:ay(e.z),dir:ay(e.dir),alert:ay(e.alert)})),cameras:e.cameras.map(e=>({...e,dir:ay(e.dir),alert:ay(e.alert)}))}),sy=class{code;send;players=[];late=new Set;host=``;phase=`plan`;level=C1[0];notes=new Map;best={};sim=null;last=null;inputs={};pause=0;constructor(e,t){this.code=e,this.send=t}get size(){return this.players.length}join(e,t){let n=this.players.find(t=>t.id===e);if(!n&&this.players.length>=8)this.send(e,{k:`error`,text:`That room is full.`});else{if(n)n.name=ey(t);else{let n={id:e,name:ey(t),seat:null,ready:!1};this.players.push(n),this.phase===`heist`?this.late.add(e):n.seat=this.freeSeat(),this.host||=e}this.send(e,{k:`welcome`,you:e}),this.sendRoom(),this.phase===`heist`&&this.sim&&this.send(e,{k:`snap`,state:oy(this.sim.state)}),this.phase===`debrief`&&this.last&&this.send(e,{k:`debrief`,debrief:this.last})}}leave(e){let t=this.players.findIndex(t=>t.id===e);if(t<0)return;let[n]=this.players.splice(t,1);this.late.delete(e),n.seat!==null&&(delete this.inputs[n.seat],this.sim?.setHuman(n.seat,!1)),this.host===e&&(this.host=this.players[0]?.id??``),this.players.length&&this.sendRoom()}handle(e,t){let n=this.players.find(t=>t.id===e),r=t;if(!n||!Sv(r))return;let i=t=>this.send(e,{k:`error`,text:t}),a=e===this.host,o=this.phase===`plan`;switch(r.k){case`join`:n.name=ey(r.name),this.sendRoom();break;case`seat`:if(this.phase===`heist`)return i(`Seats are locked during the heist.`);if(r.seat!==null&&!Tv(r.seat))return i(`That seat does not exist.`);if(r.seat!==null&&this.players.some(e=>e!==n&&e.seat===r.seat))return i(`That seat is taken.`);n.seat=r.seat,n.ready=!1,this.sendRoom();break;case`level`:{if(!a)return i(`Only the host picks the job.`);if(!o)return i(`Go back to the table to pick a job.`);let e=C1.find(e=>e.id===r.levelId);if(!e)return i(`That job does not exist.`);this.level=e;for(let e of this.players)e.ready=!1;this.sendRoom();break}case`crewplan`:{if(!o)return i(`The plan can only be changed at the table.`);if(!Tv(r.crew))return i(`That crew member does not exist.`);let e=ty(this.level,r.plan);if(typeof e==`string`)return i(e);let t=this.note();t.plan={levelId:this.level.id,crew:t.plan.crew.map((t,n)=>n===r.crew?e:t)},this.sendRoom();break}case`ready`:o&&(n.ready=r.ready===!0,this.sendRoom());break;case`start`:if(!a)return i(`Only the host can start.`);o&&this.start();break;case`input`:{if(this.phase!==`heist`||n.seat===null)return;let e=ny(r.input);if(!e)return;let t=this.inputs[n.seat];t?.signal&&!e.signal&&(e.signal=t.signal),t?.takedown&&!e.takedown&&(e.takedown=t.takedown),this.inputs[n.seat]=e;break}case`abort`:if(this.phase!==`heist`||!this.sim)return;if(!a)return i(`Only the host can call it off.`);if(this.sim.state.over)return;this.events(this.sim.abort()),this.finish();break;case`again`:this.phase===`debrief`&&this.toPlan();break;case`pose`:{let t=iy(r.pose);if(t)for(let r of this.players)r!==n&&this.send(r.id,{k:`pose`,from:e,pose:t});break}case`rtc`:{if(typeof r.to!=`string`||r.to===e||!this.players.some(e=>e.id===r.to))return;let t=1/0;try{t=JSON.stringify(r.data)?.length??1/0}catch{}t<=2e4&&this.send(r.to,{k:`rtc`,from:e,data:r.data})}}}tick(){if(this.phase!==`heist`||!this.sim)return;let{sim:e}=this;if(e.state.over)--this.pause<=0&&this.finish();else{this.events(e.step(this.inputs));for(let e of Object.values(this.inputs))delete e.signal,delete e.takedown;e.state.over&&(this.pause=yv),(e.state.tick%2==0||e.state.over)&&this.all({k:`snap`,state:oy(e.state)})}}all(e){for(let t of[...this.players])this.send(t.id,e)}events(e){e.length&&this.all({k:`events`,events:e.map(e=>({...e}))})}note(){let e=this.notes.get(this.level.id);return e||this.notes.set(this.level.id,e={plan:E1(this.level),intel:[],attempt:0}),e}freeSeat(){for(let e=0;e<4;e++)if(!this.players.some(t=>t.seat===e))return e;return null}room(){let e=this.note();return structuredClone({code:this.code,phase:this.phase,levelId:this.level.id,players:this.players,host:this.host,plan:e.plan,intel:e.intel,attempt:e.attempt,best:this.best})}sendRoom(){for(let e of[...this.players])this.send(e.id,{k:`room`,room:this.room()})}start(){let e=this.note();e.attempt++,this.inputs={},this.last=null,this.phase=`heist`,this.sim=new gv(w1(this.level.id),e.plan,{seed:T1(this.level.id),humans:this.players.flatMap(e=>e.seat===null?[]:[e.seat]),alreadyKnown:[...e.intel]}),this.sendRoom(),this.all({k:`snap`,state:oy(this.sim.state)})}finish(){if(!this.sim)return;let e=this.note(),t=this.sim.debrief(e.intel);e.intel=[...e.intel,...t.newIntel];let n=this.best[this.level.id];(n===void 0||bv.indexOf(t.grade)>bv.indexOf(n))&&(this.best[this.level.id]=t.grade),this.sim=null,this.last=t,this.phase=`debrief`,this.sendRoom(),this.all({k:`debrief`,debrief:t})}toPlan(){this.phase=`plan`,this.last=null;for(let e of this.players)e.ready=!1,this.late.delete(e.id)&&e.seat===null&&(e.seat=this.freeSeat());this.sendRoom()}},cy=50,ly=class{onMessage=()=>{};micOn=!1;session=null;timer;gate=new s0;queue=[];draining=!1;async connect(e,t){this.close();let n=this.session=new sy(`SOLO`,(e,t)=>{this.session===n&&this.queue.push(structuredClone(t))});n.join(`me`,t);let r=performance.now(),i=0;this.timer=setInterval(()=>{let e=performance.now();for(i+=Math.min(250,e-r),r=e;i>=cy&&this.session===n;i-=cy)this.gate.flush(e=>n.handle(`me`,e)),n.tick(),this.drain()},16),this.drain()}send(e){this.session&&e.k!==`join`&&e.k!==`rtc`&&!this.gate.take(e)&&(this.session.handle(`me`,structuredClone(e)),this.drain())}close(){clearInterval(this.timer),this.session=null,this.queue=[],this.gate.clear()}async setMic(e){e&&this.onMessage({k:`error`,text:`Voice chat needs a crew. Play online to talk to someone.`})}drain(){if(!this.draining){this.draining=!0;try{for(let e;e=this.queue.shift();)this.onMessage(e)}finally{this.draining=!1}}}},uy=32e3,dy=.05,fy=null;function py(e){if(!fy){fy=new Float32Array(uy*2);for(let e=0,t=1234567;e<fy.length;e++)t=Math.imul(t,1664525)+0x3c6ef35f|0,fy[e]=t/0x80000000}let t=e.createBuffer(1,fy.length,uy),n=e.createBufferSource();return t.copyToChannel(fy,0),n.buffer=t,n.loop=!0,n}function my(e,t,n,r,i,a){let o=e.createGain();return o.gain.setValueAtTime(0,0),o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(r,n+i),o.gain.exponentialRampToValueAtTime(r/1e3,n+i+a),o.gain.linearRampToValueAtTime(0,n+i+a+.01),o.connect(t),o}function J(e,t,{t:n=0,f:r,to:i,type:a=`sine`,peak:o=.5,attack:s=.004,decay:c=.2,lp:l}){let u=e.createOscillator();u.type=a,u.frequency.setValueAtTime(r,n),i&&u.frequency.exponentialRampToValueAtTime(i,n+s+c);let d=my(e,t,n,o,s,c);if(l){let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=l,t.connect(d),d=t}u.connect(d),u.start(n),u.stop(n+s+c+.02)}function hy(e,t,{t:n=0,f:r,to:i,q:a=1,type:o=`bandpass`,peak:s=.5,attack:c=.003,decay:l=.1}){let u=py(e),d=e.createBiquadFilter();d.type=o,d.Q.value=a,d.frequency.setValueAtTime(r,n),i&&d.frequency.exponentialRampToValueAtTime(i,n+c+l),u.connect(d).connect(my(e,t,n,s,c,l)),u.start(n,n%1.3),u.stop(n+c+l+.02)}function gy(e,t,n,r,i,a=2e4,o=0,s=1){let c=e.createOscillator(),l=e.createBiquadFilter(),u=e.createGain();if(c.type=r,c.frequency.value=n,l.type=`lowpass`,l.frequency.value=a,u.gain.value=i,o){let t=e.createOscillator(),n=e.createGain();t.frequency.value=s,n.gain.value=o,t.connect(n).connect(c.frequency),t.start()}c.connect(l).connect(u).connect(t),c.start()}var _y={click:{dur:.06,build:(e,t)=>{J(e,t,{f:1500,to:900,peak:.35,attack:.002,decay:.035})}},tick:{dur:.05,build:(e,t)=>{J(e,t,{f:2300,peak:.22,attack:.001,decay:.025}),hy(e,t,{f:5e3,peak:.12,decay:.012})}},place:{dur:.2,build:(e,t)=>{J(e,t,{f:260,to:150,peak:.6,decay:.09}),hy(e,t,{f:1800,peak:.35,decay:.03}),J(e,t,{t:.03,f:660,peak:.16,decay:.12})}},remove:{dur:.2,build:(e,t)=>{J(e,t,{f:480,to:190,peak:.4,decay:.13}),hy(e,t,{f:2600,to:700,peak:.25,attack:.02,decay:.09})}},step:{dur:.16,build:(e,t)=>{J(e,t,{f:95,to:55,peak:.32,attack:.008,decay:.07}),hy(e,t,{f:420,to:220,q:.7,peak:.3,attack:.01,decay:.07})}},door:{dur:.6,build:(e,t)=>{hy(e,t,{f:2400,q:3,peak:.6,decay:.03}),J(e,t,{t:.06,f:190,to:260,type:`sawtooth`,lp:700,peak:.1,attack:.1,decay:.2}),J(e,t,{t:.36,f:110,to:60,peak:.6,decay:.16}),hy(e,t,{t:.36,f:500,peak:.4,decay:.08})}},lockpick:{dur:.3,build:(e,t)=>{for(let[n,r]of[[0,3100],[.07,2600],[.19,3600]])hy(e,t,{t:n,f:r,q:9,peak:1.1,decay:.03}),J(e,t,{t:n,f:r*1.31,peak:.1,attack:.001,decay:.05})}},hack:{dur:.3,build:(e,t)=>{[880,1320,1100,1760].forEach((n,r)=>J(e,t,{t:r*.06,f:n,type:`triangle`,peak:.28,attack:.002,decay:.04}))}},cash:{dur:.7,build:(e,t)=>{for(let n=0;n<4;n++)hy(e,t,{t:n*.05,f:3200+n*300,q:1.2,peak:.22,attack:.012,decay:.035});for(let[n,r]of[[.2,1568],[.28,2093]])J(e,t,{t:n,f:r,peak:.3,decay:.32}),J(e,t,{t:n,f:r*2.76,peak:.07,decay:.14})}},suspicious:{dur:.7,build:(e,t)=>{J(e,t,{f:311,to:330,type:`triangle`,peak:.4,attack:.03,decay:.24}),J(e,t,{t:.18,f:440,to:466,type:`triangle`,peak:.45,attack:.04,decay:.4})}},spotted:{dur:.9,build:(e,t)=>{for(let n of[466,554,740,988])J(e,t,{f:n,type:`sawtooth`,lp:2600,peak:.17,attack:.006,decay:.6});J(e,t,{f:120,to:50,peak:.6,decay:.3})}},alarm:{dur:1,loop:!0,build:(e,t)=>{let n=e.createGain();n.connect(t);for(let t=0;t<3;t++)J(e,n,{t,f:784,type:`triangle`,peak:.45,attack:.01,decay:.55}),J(e,n,{t,f:1568,peak:.1,attack:.01,decay:.4}),J(e,n,{t:t+.5,f:587,type:`triangle`,peak:.45,attack:.01,decay:.55})}},siren:{dur:4,loop:!0,build:(e,t)=>{gy(e,t,850,`sawtooth`,.2,1700,330,.25),gy(e,t,850,`sine`,.25,5e3,330,.25)}},drill:{dur:1,loop:!0,build:(e,t)=>{gy(e,t,118,`sawtooth`,.28,1300,5,7),gy(e,t,236,`square`,.08,2200,9,7);let n=py(e),r=e.createBiquadFilter(),i=e.createGain(),a=e.createOscillator(),o=e.createGain();r.type=`bandpass`,r.frequency.value=2900,r.Q.value=2.5,i.gain.value=.3,a.frequency.value=23,o.gain.value=.12,a.connect(o).connect(i.gain),n.connect(r).connect(i).connect(t),n.start(),a.start()}},zap:{dur:.5,build:(e,t)=>{for(let n=0;n<9;n++)hy(e,t,{t:n*.035+n%3*.008,f:2200+n*1700%3e3,q:1.5,peak:.65,attack:.001,decay:.02});J(e,t,{f:90,type:`sawtooth`,lp:1500,peak:.35,decay:.34})}},cuff:{dur:.4,build:(e,t)=>{for(let n=0;n<6;n++)hy(e,t,{t:n*.028,f:3600,q:5,peak:.6,attack:.001,decay:.012});for(let n of[2100,3350])J(e,t,{t:.2,f:n,peak:.22,attack:.001,decay:.14});hy(e,t,{t:.2,f:1500,peak:.6,decay:.04})}},busted:{dur:1.4,build:(e,t)=>{[392,370,349,262].forEach((n,r)=>{for(let i of[1,1.005])J(e,t,{t:r*.2,f:n*i,to:r===3?n*.92:n,type:`sawtooth`,lp:1300,peak:.24,attack:.02,decay:r===3?.65:.17})})}},escaped:{dur:1,build:(e,t)=>{[523,659,784,1047].forEach((n,r)=>J(e,t,{t:r*.08,f:n,type:`triangle`,peak:.36,attack:.006,decay:r===3?.6:.2}))}},signal:{dur:.45,build:(e,t)=>{hy(e,t,{f:1800,q:.8,peak:.25,attack:.005,decay:.05}),J(e,t,{t:.05,f:988,peak:.36,decay:.09}),J(e,t,{t:.16,f:1319,peak:.36,decay:.18})}},power:{dur:1.3,build:(e,t)=>{hy(e,t,{f:900,peak:.9,decay:.05}),J(e,t,{f:70,to:45,peak:.6,decay:.2}),J(e,t,{t:.04,f:320,to:32,type:`sawtooth`,lp:900,peak:.36,attack:.02,decay:1.05})}},win:{dur:2.2,build:(e,t)=>{[[392,0],[523,.13],[659,.26],[784,.39]].forEach(([n,r])=>J(e,t,{t:r,f:n,type:`triangle`,peak:.3,decay:.3}));for(let n of[523,659,784,988,1175])J(e,t,{t:.55,f:n,type:`triangle`,peak:.17,attack:.015,decay:1.4});J(e,t,{t:.55,f:131,peak:.35,decay:1})}},lose:{dur:2.2,build:(e,t)=>{[[330,0],[294,.28],[262,.56]].forEach(([n,r])=>J(e,t,{t:r,f:n,type:`triangle`,peak:.33,attack:.012,decay:.32}));for(let n of[110,220,262,330])J(e,t,{t:.86,f:n,type:`triangle`,peak:.2,attack:.03,decay:1.2})}}},vy={bass:40,keys:60,vibes:72,pad:50,stab:55},yy=e=>440*2**((e-69)/12),by={bass:{dur:1,build:(e,t)=>{let n=yy(40);J(e,t,{f:n,peak:.55,attack:.006,decay:.85}),J(e,t,{f:n*2,type:`triangle`,peak:.3,attack:.004,decay:.4}),J(e,t,{f:n*3.01,peak:.12,decay:.16}),hy(e,t,{f:900,peak:.12,decay:.03})}},keys:{dur:1.9,build:(e,t)=>{let n=yy(60);J(e,t,{f:n,peak:.42,attack:.008,decay:1.7}),J(e,t,{f:n*1.003,type:`triangle`,peak:.12,attack:.01,decay:1.2}),J(e,t,{f:n*4,peak:.05,decay:.25})}},vibes:{dur:1.3,build:(e,t)=>{let n=yy(72);J(e,t,{f:n,peak:.45,decay:1.1}),J(e,t,{f:n*4,peak:.1,decay:.3})}},swish:{dur:.3,build:(e,t)=>hy(e,t,{f:3800,to:5200,q:.6,peak:.4,attack:.09,decay:.16})},tap:{dur:.16,build:(e,t)=>{hy(e,t,{f:2400,q:.6,peak:.6,decay:.09}),J(e,t,{f:210,peak:.18,decay:.05})}},hat:{dur:.07,build:(e,t)=>hy(e,t,{f:7500,type:`highpass`,peak:.4,attack:.001,decay:.035})},kick:{dur:.3,build:(e,t)=>J(e,t,{f:115,to:46,peak:.85,attack:.004,decay:.22})},snare:{dur:.24,build:(e,t)=>{hy(e,t,{f:1900,q:.5,peak:.8,decay:.14}),J(e,t,{f:200,to:150,peak:.35,decay:.08})}},pad:{dur:3.4,build:(e,t)=>{let n=yy(50);for(let r of[1,1.006,1.5])J(e,t,{f:n*r,type:`sawtooth`,lp:480,peak:.24,attack:1,decay:2.3})}},stab:{dur:.4,build:(e,t)=>{let n=yy(55);for(let r of[1,1.004,2])J(e,t,{f:n*r,type:`sawtooth`,lp:1900,peak:.2,attack:.008,decay:.28})}}};async function xy(e){let t=e.loop?dy:0,n=new OfflineAudioContext(1,Math.ceil((e.dur+t)*uy),uy);e.build(n,n.destination);let r=await n.startRendering(),i=Math.round(e.dur*uy),a=n.createBuffer(1,i,uy),o=r.getChannelData(0),s=a.getChannelData(0);s.set(o.subarray(0,i));let c=Math.round(dy*uy);if(e.loop)for(let e=0;e<c;e++)s[e]=o[e]*(e/c)+o[i+e]*(1-e/c);else for(let e=0;e<160;e++)s[i-1-e]*=e/160;return a}async function Sy(e){let t={};for(let n of Object.keys(e))t[n]=await xy(e[n]);return t}var Cy=[`base`,`pulse`,`dread`,`chase`],wy={bass:.62,keys:.16,vibes:.2,swish:.14,tap:.2,hat:.16,kick:.6,snare:.3,pad:.3,stab:.22},Ty=[[38,0,0,38,0,41,0,43,44,43,0,41,0,38,36,0],[38,0,0,38,0,41,0,45,46,45,0,43,0,41,37,0]],Ey=[[38,38,50,38,41,38,43,44],[46,46,58,46,45,45,43,41]],e2=[62,0,65,0,68,0,65,74,0,73,0,68,0,65,0,61],t2=[[38,41,45,48],[43,47,50,49],[48,52,55,52],[45,49,52,40]],n2=[[53,57,60,64],[53,57,59,64],[52,55,59,62],[55,58,61,64]],r2=[0,0,0,76,0,74,72,0,0,0,0,0,0,0,0,0,0,71,0,74,0,67,0,0,0,0,0,0,0,0,0,0],i2=class{ctx;kit=null;bus=new Map;out;mood=`lounge`;wanted=`lounge`;heat=0;step=0;at=0;live=new Set;constructor(e,t){this.ctx=e,this.out=e.createGain(),this.out.gain.value=.55,this.out.connect(t);for(let t of Cy){let n=e.createGain();n.gain.value=+(t===`base`),n.connect(this.out),this.bus.set(t,n)}}async load(){this.kit=await Sy(by)}setMood(e){if(e===this.wanted)return;this.wanted=e;let t=this.ctx.currentTime,n=this.out.gain;n.cancelScheduledValues(t),n.setValueAtTime(n.value,t),n.linearRampToValueAtTime(0,t+.5),n.setValueAtTime(.55,t+.55);for(let e of this.live)try{e.stop(t+.52)}catch{}this.mood=e,this.step=0,this.at=t+.6,this.setHeat(e===`lounge`?0:this.heat)}setHeat(e){if(e=Math.min(1,Math.max(0,e||0)),Math.abs(e-this.heat)<.01&&e!==0&&e!==1)return;this.heat=e;let t=this.ctx.currentTime;for(let e of Cy)this.bus.get(e).gain.setTargetAtTime(this.level(e),t,e===`chase`?.15:.6)}level(e){if(e===`base`)return 1;if(this.mood===`lounge`)return 0;let t=(e,t)=>Math.min(1,Math.max(0,(this.heat-e)/(t-e)));return e===`pulse`?t(.1,.45):e===`dread`?t(.4,.75):t(.86,.97)}schedule(e){if(!this.kit)return;let t=this.ctx.currentTime;for(this.at<t&&(this.at=t+.06);this.at<e;){let e=this.mood===`heist`&&this.level(`chase`)>0,t=30/(this.mood===`lounge`?88:e?152:108),n=e?0:this.mood===`lounge`?.3:.16,r=this.at+(this.step%2?t*n:0);this.mood===`lounge`?this.lounge(this.step,r):this.heist(this.step,r,t,e),this.at+=t,this.step++}}note(e,t,n,r=0,i=1){if(!this.level(e))return;let a=this.ctx.createBufferSource(),o=this.ctx.createGain(),s=vy[t];a.buffer=this.kit[t],s&&r&&(a.playbackRate.value=2**((r-s)/12)),o.gain.value=wy[t]*i,a.connect(o).connect(this.bus.get(e)),a.start(n),this.live.add(a),a.onended=()=>{this.live.delete(a),o.disconnect()}}lounge(e,t){let n=Math.floor(e/8)%4,r=e%8;if(r%2==0&&this.note(`base`,`bass`,t,t2[n][r/2],.75),r===0||r===5)for(let e of n2[n])this.note(`base`,`keys`,t,e,r?.5:.9);(r===2||r===6)&&this.note(`base`,`tap`,t,0,.7),(r%2==0||r===3||r===7)&&this.note(`base`,`swish`,t,0,r%2?.6:.9);let i=e%64>=32?r2[e%32]:0;i&&this.note(`base`,`vibes`,t,i,.7)}heist(e,t,n,r){let i=e%16,a=e%8,o=Math.floor(e/16)%2;if(r){if(this.note(`chase`,`bass`,t,Ey[+(Math.floor(e/8)%4==3)][a],.9),(a===0||a===3||a===4)&&this.note(`chase`,`kick`,t),(a===2||a===6)&&this.note(`chase`,`snare`,t),this.note(`chase`,`hat`,t,0,.9),this.note(`chase`,`hat`,t+n/2,0,.5),i===0||i===3||i===11)for(let e of[62,65,68])this.note(`chase`,`stab`,t,e)}else{let e=Ty[o][i];e&&this.note(`base`,`bass`,t,e,i%4?.85:1),(a===2||a===6)&&this.note(`base`,`tap`,t,0,.8),a%2==0&&this.note(`base`,`swish`,t,0,.8),a===0&&this.note(`pulse`,`kick`,t,0,.6),this.note(`pulse`,`hat`,t,0,a%2?.5:.8)}let s=e2[i];if(s&&this.note(`pulse`,`vibes`,t,s,.6),i===0)for(let e of o?[49,55]:[50,56])this.note(`dread`,`pad`,t,e)}},a2={drill:1.2,alarm:5,siren:15},o2={step:.05,lockpick:.42,hack:.36,tick:.04,click:.03,suspicious:.5,spotted:.5},s2={step:.45,siren:.4,alarm:.45,drill:.55,spotted:.9},c2=e=>{};function l2(e){c2(Math.min(1,Math.max(0,e)))}var u2=`system-ui, sans-serif`,d2=class{widthM;heightM;pxPerM;mesh;canvas=document.createElement(`canvas`);tex;buttons=[];draw=()=>{};hover=null;ray=new mf;constructor(e,t,n=700){this.widthM=e,this.heightM=t,this.pxPerM=n,this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(t*n),this.tex=new ml(this.canvas),this.tex.colorSpace=ht,this.tex.anisotropy=4,this.mesh=new Ss(new Tl(e,t),new is({map:this.tex,transparent:!0,side:2,toneMapped:!1}))}get w(){return this.canvas.width}get h(){return this.canvas.height}set(e,t=[]){this.draw=e,this.buttons=t,this.paint()}paint(){let e=this.canvas.getContext(`2d`);e.clearRect(0,0,this.w,this.h),e.fillStyle=`rgba(12,16,26,0.94)`,e.beginPath(),e.roundRect(0,0,this.w,this.h,22),e.fill(),e.textBaseline=`alphabetic`,e.textAlign=`left`,this.draw(e,this.w,this.h);for(let t of this.buttons){let n=t.id===this.hover&&!t.disabled;e.globalAlpha=t.disabled?.35:1,e.fillStyle=t.on?`#f2b84b`:n?`#3c4a68`:t.color??`#232c42`,e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,12),e.fill(),n&&(e.strokeStyle=`#fff`,e.lineWidth=3,e.stroke()),e.fillStyle=t.on?`#14100a`:`#f3f0e8`,e.font=`600 ${t.size??26}px ${u2}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t.label,t.x+t.w/2,t.y+t.h/2+1,t.w-12),e.globalAlpha=1}this.tex.needsUpdate=!0}update(e){if(!this.visible())return null;let t=null,n=null;for(let r of e){if(!r.active||r.captured)continue;this.ray.set(r.origin,r.direction);let e=this.ray.intersectObject(this.mesh,!1)[0];if(!e?.uv||e.distance>r.hitDistance)continue;r.captured=!0,r.hitDistance=e.distance;let i=e.uv.x*this.w,a=(1-e.uv.y)*this.h,o=this.buttons.find(e=>i>=e.x&&i<=e.x+e.w&&a>=e.y&&a<=e.y+e.h);o&&(t=o.id,o.id!==this.hover&&r.pulse(.15,10),r.triggerDown&&!o.disabled&&(n=o.id,r.pulse(.5,25)))}return t!==this.hover&&(this.hover=t,this.paint()),n}visible(){for(let e=this.mesh;e;e=e.parent)if(!e.visible)return!1;return!0}dispose(){this.tex.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function Y(e,t,n,r,i={}){let a=i.size??26;e.font=`${i.weight??400} ${a}px ${u2}`,e.fillStyle=i.color??`#e9e6dc`,e.textAlign=`left`,e.textBaseline=`alphabetic`;let o=``,s=i.line??a*1.3;for(let a of t.split(` `)){let t=o?o+` `+a:a;i.max&&e.measureText(t).width>i.max&&o?(e.fillText(o,n,r),r+=s,o=a):o=t}return e.fillText(o,n,r),r+s}var f2=`system-ui, -apple-system, Roboto, sans-serif`,X={paper:`#f1ece0`,dim:`#a9b0c2`,amber:`#f2b84b`,red:`#ff6b57`,green:`#6fd68f`,blue:`#7db4ff`,bg:`#10141f`,key:`#28324a`},p2=new mf,m2=class{widthM;heightM;res;accent;mesh;w;h;canvas=document.createElement(`canvas`);tex;keys=[];draw=()=>{};hover=null;stamp=``;drags=new Map;dragId=null;dragAt=0;constructor(e,t,n,r=2,i=X.amber){this.widthM=e,this.heightM=t,this.res=r,this.accent=i,this.w=Math.round(e*n),this.h=Math.round(t*n),this.canvas.width=Math.round(this.w*r),this.canvas.height=Math.round(this.h*r),this.tex=new ml(this.canvas),this.tex.colorSpace=ht,this.tex.anisotropy=8,this.mesh=new Ss(new Tl(e,t),new is({map:this.tex,transparent:!0,toneMapped:!1,side:2}))}set(e,t,n=[],r=this.accent){(e!==this.stamp||r!==this.accent)&&(this.stamp=e,this.draw=t,this.keys=n,this.accent=r,this.hover&&!n.some(e=>e.id===this.hover)&&(this.hover=null),this.paint())}paint(){let e=this.canvas.getContext(`2d`);e.setTransform(this.res,0,0,this.res,0,0),e.clearRect(0,0,this.w,this.h),e.globalAlpha=1,e.fillStyle=`#0d111b`,e.beginPath(),e.roundRect(0,0,this.w,this.h,16),e.fill(),e.fillStyle=this.accent,e.beginPath(),e.roundRect(18,0,this.w-36,5,2),e.fill(),this.draw(e);for(let t of this.keys){let n=t.id===this.hover&&!t.off,r=t.size??28;e.globalAlpha=t.off?.38:1,t.bare||(e.fillStyle=t.on?X.amber:n?`#41507a`:t.color??X.key,e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,10),e.fill()),n&&(e.strokeStyle=`#fff`,e.lineWidth=3,e.beginPath(),e.roundRect(t.x+1,t.y+1,t.w-2,t.h-2,10),e.stroke());let i=t.on?`#17120a`:t.ink??X.paper,a=t.x+14;if(t.dot&&(e.fillStyle=t.dot,e.beginPath(),e.arc(a+9,t.y+t.h/2,9,0,7),e.fill(),a+=28),t.sub)Y(e,t.label??``,a,t.y+r+6,{size:r,weight:700,color:i}),Y(e,t.sub,a,t.y+r*2+8,{size:26,color:t.on?`#3a2c10`:X.dim,max:t.w-24,line:29});else if(t.label){e.fillStyle=i,e.textBaseline=`middle`;let n=t.right?(e.font=`600 ${r-1}px ${f2}`,e.measureText(t.right).width+14):0;e.font=`600 ${r}px ${f2}`,t.left?(e.textAlign=`left`,e.fillText(h2(e,t.label,t.x+t.w-a-12-n),a,t.y+t.h/2+1)):(e.textAlign=`center`,e.fillText(t.label,t.x+t.w/2,t.y+t.h/2+1,t.w-12)),t.right&&(e.textAlign=`right`,e.font=`600 ${r-1}px ${f2}`,e.fillText(t.right,t.x+t.w-12,t.y+t.h/2+1))}e.globalAlpha=1,e.textBaseline=`alphabetic`,e.textAlign=`left`}this.tex.needsUpdate=!0}at(e){p2.set(e.origin,e.direction);let t=p2.intersectObject(this.mesh,!1)[0];return t?.uv?{x:t.uv.x*this.w,y:(1-t.uv.y)*this.h,d:t.distance}:null}update(e){for(let e=this.mesh;e;e=e.parent)if(!e.visible)return this.drags.clear(),this.dragId=null,null;let t=null,n=null;this.dragId=null;for(let r of e){let e=this.drags.get(r);if(e){if(!r.active||!r.trigger)this.drags.delete(r);else{let t=this.at(r);r.captured=!0,t&&(r.hitDistance=t.d,this.dragAt=hn.clamp((t.x-e.x)/e.w,0,1)),this.dragId=e.id;continue}}if(!r.active||r.captured)continue;let i=this.at(r);if(!i||i.d>r.hitDistance)continue;r.captured=!0,r.hitDistance=i.d;let a=this.keys.find(e=>i.x>=e.x&&i.x<=e.x+e.w&&i.y>=e.y&&i.y<=e.y+e.h);a&&!a.off&&(t=a.id,a.id!==this.hover&&r.pulse(.15,10),r.triggerDown&&(r.pulse(.5,25),a.drag?(this.drags.set(r,a),this.dragId=a.id,this.dragAt=hn.clamp((i.x-a.x)/a.w,0,1)):n=a.id))}return t!==this.hover&&(this.hover=t,this.paint()),n}dispose(){this.tex.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}};function h2(e,t,n){if(e.measureText(t).width<=n)return t;for(;t.length>1&&e.measureText(t+`…`).width>n;)t=t.slice(0,-1);return t.trimEnd()+`…`}var g2=e=>Number.isFinite(e)?`${Math.floor(Math.max(0,e)/60)}:${String(Math.floor(Math.max(0,e)%60)).padStart(2,`0`)}`:`--:--`,_2=e=>`$`+Math.round(e).toLocaleString(`en-US`),v2=(e,t)=>!e.intel||t.includes(e.id),y2=(e,t)=>[...e.items,...e.guards,...e.cameras].filter(e=>!v2(e,t)).length,b2=e=>e===1?`1 thing is`:`${e} things are`,x2=(e,t)=>vv(e,t)??`Outside`,S2=e=>/^[A-Z][a-z]/.test(e)?e[0].toLowerCase()+e.slice(1):e;function C2(e){if(!e)return`Use ?`;let t=S2(e.name);switch(e.kind){case`door`:return`Open ${t}`;case`vault`:return`Drill ${t}`;case`power`:return`Cut the power`;case`computer`:return`Loop the cameras`;default:return`Take ${t}`}}function w2(e,t){switch(t.act){case`go`:return`Walk: ${x2(e,t)}`;case`wait`:return`Wait ${t.secs??5}s`;case`hold`:return`Hold for ${t.signal??`A`}`;case`signal`:return`Send signal ${t.signal??`A`}`;case`use`:return C2(e.items.find(e=>e.id===t.targetId));case`takedown`:return`Zap guard ${T2(e,t.targetId)}`;case`escape`:return`Escape to the van`}}var T2=(e,t)=>{let n=e.guards.findIndex(e=>e.id===t);return n<0?`?`:n+1},E2=new WeakMap;function e4(e,t,n,r){let i=E2.get(e);i||E2.set(e,i=new Map),i.size>4e3&&i.clear();let a=`${t.x.toFixed(2)},${t.z.toFixed(2)},${n.x.toFixed(2)},${n.z.toFixed(2)},${r?.join()??`*`}`,o=i.get(a);return o||i.set(a,o=cv(e,r&&{items:e.items.map(e=>({id:e.id,progress:0,done:!r.includes(e.id),open:!1}))},t,n)),o}var t4=(e,t)=>sv(e,null,t,1.5);function n4(e,t,n){let r=[e,...t];for(;r.length>1;){let e=r.pop(),t=r.at(-1),i=Math.hypot(e.x-t.x,e.z-t.z);if(i>n){r.push({x:e.x+(t.x-e.x)*n/i,z:e.z+(t.z-e.z)*n/i});break}n-=i}return r.slice(1)}function r4(e,t,n){let r=[],i=t;for(let t of n){let n=Math.max(1,Math.ceil(Math.hypot(t.x-i.x,t.z-i.z)/.2));for(let a=0;a<=n;a++){let o=ev(e,i.x+(t.x-i.x)*a/n,i.z+(t.z-i.z)*a/n);o&&!r.includes(o)&&r.push(o)}i=t}return r}function i4(e,t,n,r){let i=[],a=(e,t,n,r)=>{i.push({crew:e,step:t,bad:n,text:r})},o=new Map(e.items.map(e=>[e.id,e])),s=new Map,c=[],l=t.crew.map(e=>e.steps.findIndex(e=>e.act===`use`&&o.get(e.targetId??``)?.kind===`keycard`)),u=e.items.filter(e=>v2(e,n)&&(e.kind===`vault`||e.kind===`door`&&e.locked)),d=new Map;for(let n=0;n<7;n++){let n=JSON.stringify([[...s],[...d]]),r=new Map(s),i=new Map(d);if(s.clear(),d.clear(),c=t.crew.map((t,n)=>{let a=e.spawns[n],c=0,f=0;return t.steps.map((p,m)=>{let h=e=>u.filter(t=>t.id!==p.targetId&&!(i.has(t.id)&&i.get(t.id)<=e)).map(e=>e.id),g=e4(e,a,p,h(c));g.length||(g=e4(e,a,p,h(1e9))),g.length||(g=e4(e,a,p,null));let _=o.get(p.targetId??``);p.act===`use`&&(_?.kind===`door`||_?.kind===`vault`)&&(g=n4(a,g,1));let v=a,y=g.at(-1)??a,b=c+lv(v,g)/r0(f,!1),x=b;if(p.act===`wait`)x+=p.secs??5;else if(p.act===`hold`)x=Math.max(x,r.get(p.signal??`A`)??1/0);else if(p.act===`takedown`)x+=2;else if(p.act===`use`&&_){let{secs:e,reason:r}=i0(_,t.gear,l[n]>=0&&l[n]<m);x+=e,_.kind===`loot`&&f++,r||_.kind!==`door`&&_.kind!==`vault`||d.set(_.id,Math.min(x,d.get(_.id)??1/0))}return p.act===`signal`&&s.set(p.signal??`A`,Math.min(x,s.get(p.signal??`A`)??1/0)),a=y,c=x,{from:v,to:y,path:g,arrive:b,end:x}})}),JSON.stringify([[...s],[...d]])===n)break}let f=new Map,p=0;return t.crew.forEach((i,u)=>{if(!i.steps.length)return;let m=0,h=0,g=!1,_=n0(i.gear),v=new Set;i.steps.forEach((y,b)=>{let x=o.get(y.targetId??``),S=c[u][b];if(g)a(u,b,!1,`This comes after the escape, so it never happens.`);else{!S.path.length&&Math.hypot(y.x-S.from.x,y.z-S.from.z)>1.6&&a(u,b,!0,`Cannot be reached on foot.`);for(let t of r4(e,S.from,S.path)){if(t.id===y.targetId||v.has(t.id)||!(t.locked||t.kind===`vault`)||!v2(t,n))continue;v.add(t.id);let e=d.get(t.id);e===void 0?a(u,b,!0,`The ${S2(t.name)} is ${t.kind===`vault`?`shut`:`locked`} and nobody opens it.`):e>S.arrive+1&&Number.isFinite(e)&&a(u,b,!1,`Gets to the ${S2(t.name)} before it is open.`)}y.act===`hold`&&!((s.get(y.signal??`A`)??1/0)<1/0)&&a(u,b,!0,t.crew.some(e=>e.steps.some(e=>e.act===`signal`&&e.signal===y.signal))?`Signal ${y.signal} waits on this step. Deadlock.`:`Waits for signal ${y.signal}, but nobody sends it.`),y.act===`takedown`&&(h++,i.gear.includes(`zapper`)?h>K.charges&&a(u,b,!0,`The zapper has only ${K.charges} charges.`):a(u,b,!0,`A takedown needs the zapper.`)),y.act===`use`&&x&&(x.kind===`vault`&&!i.gear.includes(`drill`)&&a(u,b,!0,`The vault needs a drill.`),x.kind===`computer`&&!i.gear.includes(`laptop`)&&a(u,b,!0,`The computer needs a laptop.`),x.kind===`door`&&i0(x,i.gear,l[u]>=0&&l[u]<b).noise&&a(u,b,!1,x.card?`Without the keycard, forcing the ${S2(x.name)} is slow and loud.`:`Without lockpicks, forcing the ${S2(x.name)} is slow and loud.`),x.kind===`loot`&&(++m===_+1&&a(u,b,!0,`Carries too much: ${_} pieces is the limit${_===K.bag?` without a big bag`:``}.`),m<=_&&!f.has(x.id)&&(p+=x.value??0)),f.has(x.id)?a(u,b,!1,f.get(x.id)===u?`Does the same thing twice.`:`${r[f.get(x.id)]} already does this.`):f.set(x.id,u)),y.act===`escape`&&(g=!0)}}),g||a(u,-1,!0,`Has no escape step.`);let y=c[u].at(-1)?.end??0;Number.isFinite(y)&&y>e.timeLimit&&a(u,-1,!0,`Needs more time than you have.`)}),t.crew.some(e=>e.steps.length)&&p<e.target&&a(-1,-1,!1,`The plan takes $${(p/1e3).toLocaleString(`en-US`)}k. The job needs $${(e.target/1e3).toLocaleString(`en-US`)}k.`),i.sort((e,t)=>Number(t.bad)-Number(e.bad)),{steps:c,issues:i,total:c.map(e=>e.at(-1)?.end??0),value:p}}var a4=0,o4={loot:X.amber,done:X.blue,signal:`#c9a1ff`,power:X.blue,cameras:X.blue,takedown:`#c9a1ff`,suspicious:`#ffa24d`,spotted:X.red,alarm:X.red,police:X.red,bodyfound:X.red,radio:X.red,cuffing:X.red,busted:X.red,blocked:`#ffa24d`,escaped:X.green},s4=(e,t,n)=>{let r=(t-e)%(Math.PI*2);return r>Math.PI&&(r-=Math.PI*2),r<-Math.PI&&(r+=Math.PI*2),e+r*n},c4=class{result;t=0;playing=!0;speed=1;dur;marks;shown=0;constructor(e,t=0){this.result=e,this.dur=Math.max(.1,e.frames.at(-1)?.t??e.time),this.marks=e.events.filter(e=>o4[e.kind]),this.seek(t)}seek(e){this.t=Math.min(this.dur,Math.max(0,e)),this.shown=this.marks.filter(e=>e.t<=this.t).length}toggle(){!this.playing&&this.t>=this.dur&&this.seek(0),this.playing=!this.playing}update(e){if(!this.playing)return[];this.t+=e*this.speed,this.t>=this.dur&&(this.t=this.dur,this.playing=!1);let t=this.shown;for(;this.shown<this.marks.length&&this.marks[this.shown].t<=this.t;)this.shown++;return this.marks.slice(t,this.shown)}get last(){return this.marks[this.shown-1]??null}sample(e){let t=this.result.frames;if(!t.length)return{crew:[],guards:[],items:[],cameras:[]};let n=0,r=t.length-1;for(;n<r;){let e=n+r+1>>1;t[e].t<=this.t?n=e:r=e-1}let i=t[n],a=t[Math.min(n+1,t.length-1)],o=a.t>i.t?Math.min(1,(this.t-i.t)/(a.t-i.t)):0,s=this.result.events.filter(e=>e.t<=this.t),c=new Set(s.filter(e=>e.kind===`done`||e.kind===`loot`).map(e=>e.id)),l=s.some(e=>e.kind===`cameras`)||s.filter(e=>e.kind===`power`).at(-1)?.by===void 0&&s.some(e=>e.kind===`power`),u=T1(e.id),d=[...i.crew.filter(e=>e.s===`active`||e.s===`cuffing`),...i.guards.filter(e=>e.m!==`down`)];return{items:e.items.map(e=>({id:e.id,progress:0,done:c.has(e.id),open:e.kind===`vault`?c.has(e.id):e.kind===`door`&&d.some(t=>q(t,e)<1)})),cameras:e.cameras.map(e=>({id:e.id,on:!l,alert:0,dir:e.dir+e.sweep*Math.sin((this.t/e.period+hv(u,e.id))*Math.PI*2)})),crew:i.crew.map((e,t)=>{let n=a.crew[t]??e;return{x:e.x+(n.x-e.x)*o,z:e.z+(n.z-e.z)*o,dir:s4(e.dir,n.dir,o),status:e.s,crouch:!1,loot:[],value:0,card:!1,charges:0,stepIndex:0,seen:0,cuff:0,bot:!0,moving:Math.hypot(n.x-e.x,n.z-e.z)>.02&&this.playing}}),guards:i.guards.map(e=>{let t=a.guards.find(t=>t.id===e.id)??e;return{id:e.id,x:e.x+(t.x-e.x)*o,z:e.z+(t.z-e.z)*o,dir:s4(e.dir,t.dir,o),mode:e.m,cop:/cop|police/i.test(e.id),alert:e.m===`chase`?1:e.m===`suspicious`?.5:0}})}}},l4=new Map;function u4(e,t,n){let r=t-210-190,i=n.length?Math.min(...n.map(e=>e.x)):t,a=e.result.breakEvent,o=e.last;return{key:`tl|${Math.round(e.t/e.dur*r)}|${Math.floor(e.t)}|${e.playing}|${e.speed}|${e.dur}|${e.marks.length}|${n.map(e=>(e.label??``)+e.on+e.color).join()}`,keys:[{id:`play`,x:24,y:110,w:160,h:104,label:e.playing?`Pause`:e.t>=e.dur?`Again`:`Play`,size:38,color:`#35507e`},{id:`scrub`,x:210,y:110,w:r,h:104,bare:!0,drag:!0},{id:`speed`,x:t-164,y:110,w:140,h:104,label:`${e.speed}x`,size:40},...n],draw:t=>{t.font=`700 40px ${f2}`,t.fillStyle=X.paper,t.fillText(g2(e.t),30,72),t.font=`600 34px ${f2}`,t.fillStyle=o?o4[o.kind]??X.paper:X.dim,t.fillText(h2(t,o?o.text:`The van doors open...`,i-160),135,71),t.fillStyle=`#28324a`,t.beginPath(),t.roundRect(210,150,r,24,12),t.fill(),t.fillStyle=`#5d79b8`,t.beginPath(),t.roundRect(210,150,Math.max(12,r*e.t/e.dur),24,12),t.fill();for(let n of e.marks){let i=210+r*n.t/e.dur;t.fillStyle=o4[n.kind],t.fillRect(i-2.5,136,5,52)}if(a){let n=210+r*Math.min(1,a.t/e.dur);t.fillStyle=X.red,t.beginPath(),t.moveTo(n-15,114),t.lineTo(n+15,114),t.lineTo(n,136),t.fill(),t.font=`700 30px ${f2}`,t.textAlign=n>210+r-90?`right`:`center`,t.fillText(`broke here`,Math.max(280,n),208),t.textAlign=`left`}let n=210+r*e.t/e.dur;t.fillStyle=`#fff`,t.beginPath(),t.roundRect(n-7,128,14,68,7),t.fill()}}}var d4=class{level;intel;sim;done=null;constructor(e,t,n,r){this.level=e,this.intel=n,this.sim=new gv(e,structuredClone(t),{seed:r,humans:[],known:[...n]})}get progress(){return Math.min(1,this.sim.state.t/this.level.timeLimit)}update(e=4){if(this.done)return;let t=performance.now()+e,n=(this.level.timeLimit+60)*20;do for(let e=0;e<10&&!this.sim.state.over;e++)this.sim.step({});while(!this.sim.state.over&&this.sim.state.tick<n&&performance.now()<t);(this.sim.state.over||this.sim.state.tick>=n)&&(this.done=this.sim.debrief([...this.intel]))}},f4=8,p4=512,m4=56,h4=57,g4=null,_4=class{geo=new yo;pos=new Float32Array(p4*12);col=new Float32Array(p4*16);uv=new Float32Array(p4*8);n=0;constructor(){let e=new Uint16Array(p4*6);for(let t=0;t<p4;t++)e.set([0,1,2,0,2,3].map(e=>t*4+e),t*6);this.geo.setAttribute(`position`,new no(this.pos,3)),this.geo.setAttribute(`color`,new no(this.col,4)),this.geo.setAttribute(`uv`,new no(this.uv,2)),this.geo.setIndex(new no(e,1))}quad(e,t,n,r,i,a,o=-1){if(this.n>=p4)return;let s=this.n++;[e,t,n,r].forEach((e,t)=>{this.pos.set([e.x,e.y,e.z],s*12+t*3),this.col.set([i.r,i.g,i.b,a],s*16+t*4)});let c=o%f4/f4,l=1-Math.floor(o/f4)/f4,u=1/f4;this.uv.set(o<0?[0,0,0,0,0,0,0,0]:[c,l-u,c+u,l-u,c+u,l,c,l],s*8)}done(){this.geo.setDrawRange(0,this.n*6);for(let e of[`position`,`color`,`uv`])this.geo.attributes[e].needsUpdate=!0}},v4=new z,y4=new z,b4=new z,x4=new z,S4=new z,C4=new z,w4=new z,T4=new H(`#fff`),E4=new H(`#ffe14a`),e3=class{toTable;lift;root=new pi;markers=[];lines=new _4;discs=new _4;colors;mats;constructor(e,t,n){this.toTable=t,this.lift=n,this.colors=e.map(e=>new H(e));let r=new is({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),i=new is({map:function(){if(g4)return g4;let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`);t.textAlign=`center`,t.textBaseline=`middle`;for(let e=0;e<58;e++){let n=e%f4*128+64,r=Math.floor(e/f4)*128+64;t.fillStyle=`#0b0e16`,t.beginPath(),t.arc(n,r,61,0,7),t.fill(),t.fillStyle=`#fff`,t.beginPath(),t.arc(n,r,54,0,7),t.fill(),e!==m4&&(t.fillStyle=`#0b0e16`,t.font=`800 ${e>8&&e<m4?70:88}px ${f2}`,t.fillText(e===h4?`!`:String(e+1),n,r+5))}return g4=new ml(e),g4.colorSpace=ht,g4.anisotropy=4,g4}(),vertexColors:!0,transparent:!0,alphaTest:.3,depthTest:!1,depthWrite:!1,side:2,toneMapped:!1}),a=r.clone();a.depthTest=!1,a.opacity=.28,this.mats=[r,i,a];let o=new Ss(this.lines.geo,r),s=new Ss(this.discs.geo,i);o.frustumCulled=s.frustumCulled=!1,o.renderOrder=3,s.renderOrder=5;let c=new Ss(this.lines.geo,a);c.frustumCulled=!1,c.renderOrder=2,this.root.add(c,o,s)}build(e,t,n,r){this.markers=[],this.lines.n=0;for(let e of[0,1,2,3].filter(e=>e!==r).concat(r)){let i=e===r,a=this.colors[e],o=i?.0055:.0022,s=i?.007:.004+e*5e-4,c=[];t.crew[e]?.steps.forEach((t,r)=>{let l=n.steps[e][r],u=l.from;for(let e of l.path)this.segment(this.toTable(u.x,u.z,0),this.toTable(e.x,e.z,0),o,s,a,i?.95:.4,i),u=e;let d=t.act===`use`||t.act===`takedown`?t:l.to,f=this.toTable(d.x,d.z,0),p=c.find(e=>Math.hypot(e.x-f.x,e.z-f.z)<.035),m=p?p.n++:0;p||c.push({x:f.x,z:f.z,n:1});let h=i?.057:.022,g=f.clone();g.y+=i?this.lift+m*.056:.02+m*.018,this.markers.push({crew:e,step:t,index:r,pos:g,foot:f,size:h,bad:n.issues.some(t=>t.crew===e&&t.step===r&&t.bad)})})}this.lines.done()}segment(e,t,n,r,i,a,o){let s=t.x-e.x,c=t.z-e.z,l=Math.hypot(s,c);if(l<1e-4)return;let u=-c/l*n,d=s/l*n,f=e.y+r,p=s/l*n,m=c/l*n;if(this.lines.quad(v4.set(e.x+u-p,f,e.z+d-m),y4.set(e.x-u-p,f,e.z-d-m),b4.set(t.x-u+p,f,t.z-d+m),x4.set(t.x+u+p,f,t.z+d+m),i,a),!o||l<.07)return;let h=(e.x+t.x)/2,g=(e.z+t.z)/2,_=.016/l,v=.013/l;this.lines.quad(v4.set(h+s*_,f+.001,g+c*_),y4.set(h-s*_-c*v,f+.001,g-c*_+s*v),b4.set(h-s*_*.4,f+.001,g-c*_*.4),x4.set(h-s*_+c*v,f+.001,g-c*_-s*v),T4,.95)}face(e,t,n){let r=this.discs;r.n=0;for(let i of[...this.markers].sort((t,n)=>n.pos.distanceToSquared(e)-t.pos.distanceToSquared(e))){let a=i.size>.03,o=this.colors[i.crew],s=i.size/2*(i.step.id===t?1.3:i.step.id===n?1.18:1);w4.copy(i.pos),C4.subVectors(e,w4).normalize(),S4.set(C4.z,0,-C4.x).normalize();let c=C4.cross(S4).normalize();a&&(v4.copy(S4).multiplyScalar(.0014),r.quad(y4.copy(i.foot).sub(v4),b4.copy(i.foot).add(v4),x4.copy(w4).add(v4),new z().copy(w4).sub(v4),this.colors[i.crew],1,m4),this.solid(r));let l=(e,t,n,r=s)=>n.copy(w4).addScaledVector(S4,e*r).addScaledVector(c,t*r);if(i.step.id===t&&r.quad(l(-1,-1,v4,s*1.16),l(1,-1,y4,s*1.16),l(1,1,b4,s*1.16),l(-1,1,x4,s*1.16),T4,1,m4),r.quad(l(-1,-1,v4),l(1,-1,y4),l(1,1,b4),l(-1,1,x4),o,a?1:.75,a?Math.min(i.index,55):m4),i.bad&&a){let e=s*.62,t=s*.95;r.quad(l(-1,-1,v4,e).addScaledVector(S4,t).addScaledVector(c,t*.8),l(1,-1,y4,e).addScaledVector(S4,t).addScaledVector(c,t*.8),l(1,1,b4,e).addScaledVector(S4,t).addScaledVector(c,t*.8),l(-1,1,x4,e).addScaledVector(S4,t).addScaledVector(c,t*.8),E4,1,h4)}}r.done()}solid(e){let t=.5/f4,n=1-(Math.floor(m4/f4)+.5)/f4;e.uv.set([t,n,t,n,t,n,t,n],(e.n-1)*8)}pick(e,t){let n=null,r=1;for(let i of this.markers){let a=w4.subVectors(i.pos,e).dot(t);if(a<0)continue;let o=w4.copy(e).addScaledVector(t,a).distanceTo(i.pos)/(i.size*.62);o<r&&(r=o,n={m:i,dist:a})}return n}dispose(){this.lines.geo.dispose(),this.discs.geo.dispose();for(let e of this.mats)e.dispose();this.root.removeFromParent()}},t3={flat:0,tile:1,wood:2,carpet:3,asphalt:4,brick:5,concrete:6,ceiling:7,boxes:8,marble:9},Z=(e,t,n=0)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},n3=new H,r3=new z,i3=new z,a3=new B,o3=class{pos=[];nor=[];col=[];uv=[];fx=[];mid=[];idx=[];bones=[];bone=0;outdoor=0;powered=1;get count(){return this.pos.length/3}vert(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.pos.push(e,t,n),this.nor.push(r,i,a),this.col.push(o,s,c),this.uv.push(l,u,d),this.fx.push(f,this.powered,this.outdoor),this.mid.push(p,m,h),this.bones.push(this.bone)}patch(e,t,n,r,i,a,o={}){let[s,c,l]=e,[u,d,f]=t,[p,m,h]=n,g=d*h-f*m,_=f*p-u*h,v=u*m-d*p,y=Math.hypot(g,_,v)||1;g/=y,_/=y,v/=y;let b=n3.setHex(a),x=b.r,S=b.g,C=b.b,w=x,T=S,E=C;if(o.low!==void 0){let e=n3.setHex(o.low);w=e.r,T=e.g,E=e.b}let D=s+(u+p)/2,ee=c+(d+m)/2,O=l+(f+h)/2,k=this.count,A=o.uv??1;for(let e=0;e<=i;e++)for(let t=0;t<=r;t++){let n=t/r,a=e/i,y=s+u*n+p*a,b=c+d*n+m*a,k=l+f*n+h*a,te=o.shade?o.shade(y,b,k):1,ne=Math.abs(_)>.5?y:Math.abs(g)>.5?k:y,j=Math.abs(_)>.5?k:b;this.vert(y,b,k,g,_,v,(w+(x-w)*a)*te,(T+(S-T)*a)*te,(E+(C-E)*a)*te,ne*A,j*A,o.tex??0,o.glow??0,D,ee,O)}for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=k+e*(r+1)+t,i=n+r+1;this.idx.push(n,n+1,i+1,n,i+1,i)}}box(e,t,n,r,i,a,o,s={}){let c=s.faces??`tnsew`,l=r/2,u=a/2,d=this.count,f={...s,faces:void 0,rot:void 0};c.includes(`s`)&&this.patch([-l,0,u],[r,0,0],[0,i,0],1,1,o,f),c.includes(`n`)&&this.patch([l,0,-u],[-r,0,0],[0,i,0],1,1,o,f),c.includes(`e`)&&this.patch([l,0,u],[0,0,-a],[0,i,0],1,1,o,f),c.includes(`w`)&&this.patch([-l,0,-u],[0,0,a],[0,i,0],1,1,o,f),c.includes(`t`)&&this.patch([-l,i,u],[r,0,0],[0,0,-a],1,1,o,{...f,low:void 0}),c.includes(`b`)&&this.patch([-l,0,-u],[r,0,0],[0,0,a],1,1,s.low??o,{...f,low:void 0}),this.moveFrom(d,e,t,n,s.rot??0)}moveFrom(e,t,n,r,i=0){let a=Math.cos(i),o=Math.sin(i);for(let i=e*3;i<this.pos.length;i+=3)for(let e of[this.pos,this.mid,this.nor]){let s=e[i],c=e[i+2],l=e===this.nor;e[i]=s*a+c*o+(l?0:t),e[i+1]+=l?0:n,e[i+2]=-s*o+c*a+(l?0:r)}}add(e,t,n,r={}){let i=e.attributes.position,a=e.attributes.normal,o=this.count;n3.setHex(n);let{r:s,g:c,b:l}=n3;t&&a3.getNormalMatrix(t),e.computeBoundingSphere();let u=e.boundingSphere.center.clone();t&&u.applyMatrix4(t);for(let e=0;e<i.count;e++)r3.fromBufferAttribute(i,e),i3.fromBufferAttribute(a,e),t&&(r3.applyMatrix4(t),i3.applyMatrix3(a3).normalize()),this.vert(r3.x,r3.y,r3.z,i3.x,i3.y,i3.z,s,c,l,0,0,0,r.glow??0,u.x,u.y,u.z);if(e.index)for(let t=0;t<e.index.count;t++)this.idx.push(o+e.index.getX(t));else for(let e=0;e<i.count;e++)this.idx.push(o+e);e.dispose()}cyl(e,t,n,r,i,a,o,s={}){this.add(new bl(i,r,a,s.seg??8),new V().makeTranslation(e,t+a/2,n),o,s)}ball(e,t,n,r,i,a={}){this.add(new eu(r,a.seg??8,Math.max(4,Math.round((a.seg??8)*.7))),new V().makeScale(1,a.sy??1,1).setPosition(e,t,n),i,a)}build(e){let t=new yo;return t.setAttribute(`position`,new U(this.pos,3)),t.setAttribute(`normal`,new U(this.nor,3)),t.setAttribute(`color`,new U(this.col,3)),t.setAttribute(`aFx`,new U(this.fx,3)),e&&(t.setAttribute(`aUv`,new U(this.uv,3)),t.setAttribute(`aLight`,new no(e,3))),t.setIndex(this.count>65535?new io(this.idx,1):new ro(this.idx,1)),t.computeBoundingSphere(),t}buildSkinned(){let e=this.build(),t=new Uint16Array(this.count*4),n=new Float32Array(this.count*4);for(let e=0;e<this.count;e++)t[e*4]=this.bones[e],n[e*4]=1;return e.setAttribute(`skinIndex`,new no(t,4)),e.setAttribute(`skinWeight`,new no(n,4)),e}},s3=null;function c3(e=7375040,t=.35){let n={uRim:{value:new H(e).multiplyScalar(t)},uDim:{value:1}},r=new du({vertexColors:!0});return r.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aFx; varying float vGlow; varying vec3 vRn; varying vec3 vRv;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vGlow = aFx.x; vRn = transformedNormal; vRv = -mvPosition.xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vGlow; varying vec3 vRn; varying vec3 vRv; uniform vec3 uRim; uniform float uDim;`).replace(`#include <opaque_fragment>`,`{ float f = 1. - abs(dot(normalize(vRn), normalize(vRv)));
        outgoingLight = outgoingLight * uDim + diffuseColor.rgb * vGlow + uRim * f * f * f * f; }
      #include <opaque_fragment>`)},r.customProgramCacheKey=()=>`busted-figure`,{material:r,u:n}}function l3(e){e.traverse(e=>{if(e.geometry&&!e.geometry.userData.shared&&e.geometry.dispose(),e.material)for(let t of Array.isArray(e.material)?e.material:[e.material])t.userData.shared||t.dispose();e.isInstancedMesh&&e.dispose(),e.isSkinnedMesh&&e.skeleton.dispose()}),e.clear()}var u3=1.2,d3=2.2,f3=(e,t,n,r,i,a,o,s,c=0xb9bccb)=>({kind:e,floor:t,tex:n,wall:r,wains:i,trim:a,skirt:o,ceil:c,lamp:s}),p3=[1,.72,.42],m3=[1,.82,.58],h3=[.62,.85,1],g3={lobby:f3(`lobby`,0xc2b49c,t3.marble,0xa8977e,6112822,0xd0a452,3352095,p3),shop:f3(`shop`,7296360,t3.carpet,9199476,4599882,0xd6ae62,2759724,p3),gallery:f3(`gallery`,0x9c7450,t3.wood,0xb3aca4,0xa39b94,4866376,4866376,m3),vault:f3(`vault`,8226708,t3.concrete,8754084,8754084,0xc9a24e,4015955,h3,9345448),security:f3(`security`,3951198,t3.carpet,5269628,3623004,2831942,2305082,h3),office:f3(`office`,9067068,t3.wood,7309940,5190951,3811101,2891030,p3),store:f3(`store`,9078400,t3.concrete,8817036,8817036,0xd0a030,5593180,[.92,.93,.9],9277332),workshop:f3(`workshop`,9144966,t3.concrete,6259336,4086884,0xc88a3a,3097932,m3),staff:f3(`staff`,0xa8b0a0,t3.tile,0xc0a66e,6064768,0xe0d6c0,3954768,m3),hall:f3(`hall`,9278628,t3.tile,8358564,4871536,3555418,2765382,m3),outside:f3(`outside`,7172995,t3.concrete,9067084,5592670,3816518,3816518,p3)};function _3(e){let t=e.toLowerCase();return/alley|street|dock|garden|yard|roof|outside|parking/.test(t)?`outside`:/vault|strong/.test(t)?`vault`:/security|server|control|monitor/.test(t)?`security`:/workshop|lab|garage/.test(t)?`workshop`:/office|manager|curator|study/.test(t)?`office`:/staff|kitchen|break|toilet|rest/.test(t)?`staff`:/store|storage|warehouse|loading|stock/.test(t)?`store`:/shop|showroom|boutique/.test(t)?`shop`:/gallery|wing|sale|glass|museum|exhibit/.test(t)?`gallery`:/lobby|foyer|reception|teller/.test(t)?`lobby`:`hall`}var v3=[[0,1],[1,0],[0,-1],[-1,0]],y3=class{level;w;h;doors=new Map;items=new Map;theme_;room;mounts=new Map;constructor(e){this.level=e,this.h=e.grid.length,this.w=Math.max(...e.grid.map(e=>e.length));for(let t of e.items){let e=this.key(Math.floor(t.x),Math.floor(t.z));t.kind===`door`||t.kind===`vault`?this.doors.set(e,{item:t,cx:Math.floor(t.x)+.5,cz:Math.floor(t.z)+.5,alongX:!0,glass:!1,off:0,outer:0}):this.items.set(e,t)}for(let[e,t]of this.doors){let n=e%this.w,r=Math.floor(e/this.w),i=(e,t)=>`# G+`.includes(this.ch(e,t))||this.isDoor(e,t);t.alongX=Number(i(n-1,r))+Number(i(n+1,r))>=Number(i(n,r-1))+Number(i(n,r+1));let[a,o]=t.alongX?[1,0]:[0,1];t.glass=this.ch(n-a,r-o)===`G`&&this.ch(n+a,r+o)===`G`,t.outer=this.outdoor(n+o,r+a)?1:this.outdoor(n-o,r-a)?-1:0,t.off=t.glass?0:(t.outer||1)*.4}let t=this.w*this.h;this.room=new Int16Array(t).fill(-1),this.theme_=Array(t).fill(null);let n=[];e.rooms.forEach((e,t)=>{let r=Math.floor(e.x),i=Math.floor(e.z);this.inside(r,i)&&this.room[this.key(r,i)]<0&&(this.room[this.key(r,i)]=t,n.push(this.key(r,i)))});for(let e=0;e<2;e++){for(;n.length;){let t=[];for(let r of n)for(let[n,i]of v3){let a=r%this.w+n,o=Math.floor(r/this.w)+i,s=this.ch(a,o),c=this.ch(r%this.w,Math.floor(r/this.w));!this.inside(a,o)||this.room[this.key(a,o)]>=0||s===`#`||s===` `||s===`,`!=(c===`,`)||(e||s!==`G`&&!this.isDoor(a,o))&&(this.room[this.key(a,o)]=this.room[r],t.push(this.key(a,o)))}n=t}if(!e)for(let e=0;e<t;e++)this.room[e]>=0&&n.push(e)}for(let n=0;n<t;n++){let t=this.room[n];this.theme_[n]=t>=0?g3[_3(e.rooms[t].name)]:null}for(let e of this.doors.values())if(e.item.kind===`vault`){let[t,n]=e.alongX?[0,1]:[1,0];e.off=this.theme(Math.floor(e.cx+t),Math.floor(e.cz+n)).kind===`vault`?-.4:.4}}key(e,t){return t*this.w+e}inside(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h}ch(e,t){return this.inside(e,t)?this.level.grid[t][e]??` `:` `}isDoor(e,t){return this.inside(e,t)&&this.doors.has(this.key(e,t))}mass(e,t){let n=this.ch(e,t);return n===`#`||n===` `}outdoor(e,t){let n=this.ch(e,t);return n===`,`||n===` `}theme(e,t){return this.inside(e,t)&&this.theme_[this.key(e,t)]||(this.outdoor(e,t)?g3.outside:g3.hall)}facing(e,t){let n=0,r=-1;return v3.forEach(([i,a],o)=>{let s=0;for(let n=1;n<5;n++){let r=this.ch(e+i*n,t+a*n);if(r!==`.`&&r!==`,`)break;s++}s>0&&this.mass(e-i,t-a)&&(s+=10),s>r&&(r=s,n=o)}),Math.atan2(v3[n][0],v3[n][1])}alone(e,t){return!v3.some(([n,r])=>this.ch(e+n,t+r)===`+`)}topOf(e,t){switch(this.theme(e,t).kind){case`office`:case`security`:return .76;case`gallery`:return 1;case`store`:case`workshop`:case`staff`:case`vault`:return .92;case`outside`:return .6;case`lobby`:return this.alone(e,t)?.95:1.08;default:return 1.04}}mount(e){let t=this.mounts.get(e.id);if(t)return t;let n=Math.floor(e.x),r=Math.floor(e.z),i=this.doors.get(this.key(n,r));if(i&&i.item===e){let e=i.off;t={pos:new z(i.cx+(i.alongX?0:e),1.1,i.cz+(i.alongX?e:0)),rot:i.alongX?0:Math.PI/2,on:`floor`}}else if(this.ch(n,r)===`+`)t={pos:new z(n+.5,this.topOf(n,r),r+.5),rot:this.facing(n,r),on:`counter`};else{let i=null,a=9;for(let[t,o]of v3)if(this.mass(n+t,r+o)&&this.inside(n+t,r+o)){let s=t?n+(t+1)/2:e.x,c=o?r+(o+1)/2:e.z,l=Math.hypot(s-e.x,c-e.z);l<a-1e-6&&(a=l,i={pos:new z(s,e.kind===`power`?1.4:.95,c),rot:Math.atan2(-t,-o),on:`wall`})}t=i??{pos:new z(e.x,.55,e.z),rot:0,on:`floor`}}return this.mounts.set(e.id,t),t}busy(e,t,n){let r=this.level,i=r=>Math.hypot(r.x-e,r.z-t)<n;return r.spawns.some(i)||r.items.some(i)||r.policeSpawns.some(i)?!0:r.guards.some(r=>r.route.some((i,a)=>{let o=r.route[(a+1)%r.route.length],s=Math.hypot(o.x-i.x,o.z-i.z),c=Math.ceil(s/.3)||1;for(let r=0;r<=c;r++)if(Math.hypot(i.x+(o.x-i.x)*r/c-e,i.z+(o.z-i.z)*r/c-t)<n)return!0;return!1}))}},b3=new WeakMap;function x3(e){let t=b3.get(e);return t||b3.set(e,t=new y3(e)),t}var S3={computer:.22,loot:.12,keycard:.03,power:0};function C3(e,t){let n=e.items.find(e=>e.id===t);if(!n)return new z;let r=x3(e).mount(n),i=r.pos.clone();if(i.y+=S3[n.kind]??0,r.on===`wall`){let e=n.kind===`power`?.1:.17;i.x+=Math.sin(r.rot)*e,i.z+=Math.cos(r.rot)*e}return i}var w3=(e,t)=>e[Math.min(e.length-1,Math.floor(t*e.length))],T3=0xd0a452,E3=2303277,e6=9214118;function t6(e,t,n,r,i,a){let o=n.theme(r,i),s=n.facing(r,i),c=n.topOf(r,i),l=n.items.get(n.key(r,i)),u=n.alone(r,i),d=Math.round(Math.cos(s)),f=Math.round(Math.sin(s)),p=(e,t)=>{let a=r+e*d+t*f,o=i-e*f+t*d;return n.ch(a,o)===`+`||n.mass(a,o)?.5:.42},m=p(-1,0),h=p(1,0),g=p(0,1),_=p(0,-1),v=(t,n,r,i,a={})=>{let o=m===.5?m:m-r,s=h===.5?h:h-r,c=g-r,l=_===.5?_:_-r;e.box((s-o)/2,t,(c-l)/2,o+s,n,c+l,i,a)};e.outdoor=+(o.kind===`outside`),e.powered=1;let y=e.count,b=t.count,x=Z(r,i,5),S=(t,n,a,o=.46,s=7325928)=>{e.box(t,n,a,.16,.02,.14,E3),e.box(t,n,a,.04,.14,.03,E3),e.box(t,n+.12,a,o,o*.62,.035,E3),e.box(t,n+.135,a+.005,o-.04,o*.62-.03,.035,s,{faces:`s`,glow:1,low:2911376});for(let s=0;s<4;s++)e.box(t-o*.2,n+.17+s*.05,a+.008,o*(.25+.25*Z(r+s,i,8)),.014,.035,0xe8fbff,{faces:`s`,glow:.7});e.box(t,n,a+.22,o*.8,.018,.13,3816776)};switch(o.kind){case`shop`:{v(0,.08,.05,2365476),v(.08,.5,0,5978672,{low:3875871}),v(.58,.04,-.015,T3),v(.62,.05,.03,0xf4e6cc,{glow:.55}),v(c-.035,.025,-.01,T3);let n=m-.02,a=h-.02,o=g-.02,s=_-.02;for(let[t,r]of[[-n,o],[a,o],[-n,-s],[a,-s]])e.box(t,.62,r,.025,c-.65,.025,T3);for(let t=0;t<6;t++){let n=-.28+t%3*.28,a=t<3?.18:-.14,o=w3([0xffe08a,0xa8f0ff,0xff9ab0,0xb8ffc8,0xffffff],Z(r+t,i,9));e.cyl(n,.67,a,.045,.03,.09,2760752,{seg:6}),e.ball(n,.785,a,.03,o,{glow:.8,seg:5})}t.box((a-n)/2,.66,(o-s)/2,n+a,c-.7,o+s,0xffffff);break}case`lobby`:if(u)e.cyl(0,0,0,.3,.26,.06,2892060,{seg:14}),e.cyl(0,.06,0,.09,.07,.8,T3,{seg:10}),e.cyl(0,.86,0,.4,.42,.06,6112822,{seg:16}),e.cyl(0,.92,0,.36,.36,.03,3103304,{seg:16}),e.box(.1,.95,.05,.14,.012,.2,0xe8e2d0,{rot:.4}),e.box(-.14,.95,-.04,.2,.05,.08,2892060,{rot:-.5});else{if(v(0,.1,.05,2759959),v(.1,.84,0,8016440,{low:4993570}),v(.5,.03,-.012,T3),v(.94,.05,-.02,T3),v(.99,c-.99,-.05,0xd8cdb8,{tex:t3.marble}),e.box(0,.18,g+.005,.7,.26,.02,9397318,{faces:`stew`}),e.box(0,.58,g+.005,.7,.3,.02,9397318,{faces:`stew`}),!a){for(let t of[-.49,.49])e.box(t,c,.3,.03,.75,.03,T3);e.box(0,c+.72,.3,1,.03,.04,T3,{faces:`tnsb`}),t.box(0,c+.16,.3,.96,.56,.012,0xffffff,{faces:`s`})}l||(x<.45?(e.cyl(.1,c,-.1,.07,.05,.02,T3),e.cyl(.1,c,-.1,.012,.012,.26,T3,{seg:5}),e.box(.1,c+.25,-.1,.26,.08,.13,4169840,{glow:.9})):(e.box(0,c,-.12,.22,.05,.3,0xeae4d4),e.box(.24,c,-.05,.1,.12,.1,E3)))}break;case`office`:case`security`:{let t=o.kind===`security`,n=t?4871786:8014384;if(v(0,c-.05,.1,t?3555407:5911586,{low:E3}),v(c-.05,.05,0,n),!t)for(let t of[-.22,.22])for(let n=0;n<3;n++)e.box(t,.1+n*.2,g-.1,.36,.17,.02,8211763,{faces:`stbew`}),e.box(t,.17+n*.2,g-.085,.1,.02,.02,T3);if(l?.kind===`computer`){if(S(.02,c,-.12,.54),!a)for(let t=0;t<4;t++){let n=-.23+t%2*.46,i=1.45+(t>>1)*.34;e.box(n,i,-_+.04,.44,.32,.06,E3),e.box(n,i+.02,-_+.045,.4,.28,.06,w3([6269112,5082272,7977128],Z(t,r)),{faces:`s`,glow:.75,low:1981516}),e.box(n+.05,i+.04,-_+.05,.12,.14,.06,12577e3,{faces:`s`,glow:.5})}}else l||S(-.12,c,-.12,.4,8829144),e.box(.3,c,-.15,.1,.02,.1,T3),e.box(.3,c,-.15,.02,.3,.02,T3),e.box(.3,c+.28,-.12,.2,.07,.12,4169840,{glow:.9}),e.box(-.28,c,.2,.18,.03,.24,0xe8e2d0,{rot:.2});break}case`vault`:v(c-.06,.06,0,0xa8b2be),v(.3,.04,.04,6977156);for(let t of[-.4,.4])for(let n of[-.4,.4])e.box(t,0,n,.05,c-.05,.05,5924467);for(let t=0;t<4;t++)e.box(-.22+t%2*.44,.34,-.2+(t>>1)*.4,.34,.18+.12*Z(r,i,t),.3,w3([5007960,6969916,3753562],Z(t,r,i)));break;case`gallery`:e.box(0,0,0,.66,.06,.66,3814200),e.box(0,.06,0,.56,c-.1,.56,0xe2dcd4,{low:0xb4aca6}),e.box(0,c-.04,0,.62,.04,.62,0xf0ebe2),e.box(0,.62,.285,.16,.09,.01,T3,{faces:`s`}),l||(e.cyl(0,c,0,.13,.08,.08,4010036,{seg:8}),e.ball(0,c+.26,0,.17,w3([0xb06a48,5933708,0xc9b48a],x),{sy:1.2,seg:7}));break;case`store`:{let t=w3([0x9a7448,9071176,6978176],x);e.box(0,0,0,.9,.1,.9,7230520),e.box(-.04,.1,-.02,.76,c-.1,.74,t,{low:6047280});for(let t of[.16,c-.16])e.box(-.04,t,-.02,.8,.09,.78,0xb08c5c);for(let t of[-1,1])e.box(-.04+t*.35,.1,-.02,.09,c-.1,.78,0xb08c5c);l?.kind===`computer`?S(0,c,-.1,.44):l||e.box(.08,c,0,.4,.3,.36,0xa88858,{rot:.3});break}case`workshop`:v(c-.08,.08,0,0xa87a4a);for(let t of[-.38,.38])for(let n of[-.36,.36])e.box(t,0,n,.08,c-.06,.08,8017460);v(.25,.04,.06,9069888),e.box(-.18,.29,0,.36,.28,.4,0xb84a3a),e.box(.24,.29,.05,.28,.2,.3,4152424),e.box(.36,c,-.3,.1,.03,.1,E3),e.box(.36,c,-.3,.025,.42,.025,e6),e.box(.26,c+.4,-.22,.24,.06,.12,0xffd9a0,{glow:1.2}),l||e.box(-.2,c,.1,.24,.16,.14,4876928);break;case`staff`:v(0,.08,.06,E3),v(.08,c-.12,.02,0xd8d0b8,{low:0xa8a088}),v(c-.04,.04,-.01,4870232);for(let t of[-.21,.21])e.box(t,.14,g-.01,.37,.66,.02,6068876,{faces:`stbew`}),e.box(t*.35,.62,g+.01,.02,.12,.02,e6);e.box(-.24,c,-.12,.28,.36,.3,2895672),e.box(-.24,c+.22,.035,.18,.06,.01,0xff9a50,{faces:`s`,glow:1}),e.cyl(-.24,c+.01,.08,.05,.05,.1,9062960),e.cyl(.3,c,-.2,.045,.05,.1,0xe8e2d0),l&&!a&&e.box(.12,c,.05,.2,.015,.16,2902634);break;case`outside`:v(0,.5,0,5922672,{tex:t3.concrete}),e.ball(0,.72,0,.44,4024904,{sy:.8,seg:7});break;default:v(0,.95,.02,5923968,{low:3818072}),v(.95,c-.95,-.02,0xa8b0c0)}e.moveFrom(y,r+.5,0,i+.5,s),t.moveFrom(b,r+.5,0,i+.5,s)}function n6(e,t,n,r){let i=t.mass(n-1,r)?-1:+!!t.mass(n+1,r),a=t.mass(n,r-1)?-1:+!!t.mass(n,r+1);if(!i||!a)return;for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++)if(t.isDoor(n+e,r+i))return;let o=n+.5+i*.24,s=r+.5+a*.24;if(t.busy(o,s,.62))return;let c=t.theme(n,r),l=Z(n,r,31),u=e.count;if(e.outdoor=0,e.powered=1,c.kind===`store`||c.kind===`workshop`)for(let t=0;t<3;t++)e.box((Z(t,n)-.5)*.08,t*.34,0,.42-t*.05,.33,.42-t*.05,w3([0xa88858,9400392,0xb39a6a],Z(n,t)),{rot:(Z(t,r)-.5)*.5});else if(c.kind===`security`){e.box(0,0,0,.46,1.9,.44,2765118);for(let t=0;t<9;t++){e.box(0,.15+t*.19,0,.4,.14,.47,4015959,{faces:`ns`}),e.box(0,.15+t*.19,0,.47,.14,.38,4015959,{faces:`ew`});for(let r=0;r<3;r++){let i=w3([5308304,5294335,0xffb040],Z(t,r,n));e.box(-.12+r*.06,.2+t*.19,0,.022,.022,.478,i,{faces:`ns`,glow:1.4}),e.box(0,.2+t*.19,-.12+r*.06,.478,.022,.022,i,{faces:`ew`,glow:1.4})}}}else if(c.kind===`vault`)e.box(0,0,0,.44,.9,.44,5003366,{low:3423818});else if(l<.72){e.cyl(0,0,0,.15,.2,.36,w3([0xb8694a,0xd8d0c0,3949648],l*1.3),{seg:10}),e.cyl(0,.33,0,.17,.17,.03,3351580,{seg:10}),e.cyl(0,.36,0,.02,.015,.4,5914672,{seg:4});for(let t=0;t<11;t++){let r=t*2.4,i=.55+t%4*.2,a=new V().makeRotationFromEuler(new br(.75-i*.35,r,0,`YXZ`)).setPosition(Math.sin(r)*.1,i,Math.cos(r)*.1);e.add(new eu(.15,5,4).scale(.42,1.25,.16),a,w3([4885076,3962952,6463582],Z(t,n)),{glow:.04})}}else e.cyl(0,0,0,.14,.12,.03,T3,{seg:10}),e.cyl(0,0,0,.014,.014,1.5,T3,{seg:5}),e.cyl(0,1.42,0,.19,.12,.26,0xffd49a,{glow:1.1,seg:12});e.moveFrom(u,o,0,s)}function r6(e,t,n,r,i){let a=w3([[2574952,0xe0a050,0xc85a40,0xf0e2c0],[5909564,0xd87a5a,0xf0c890,3955290],[3103304,0xd8c070,0x9ac0a0,2634812],[0xd8cdb8,3820152,0xb84a4a,0xe0b050]],Z(i,1));e.box(0,t,.02,n,r,.05,w3([0xb08a48,3352095,2303277],Z(i,2))),e.box(0,t+.05,.025,n-.1,r-.1,.05,a[0],{faces:`s`,glow:.12});for(let o=0;o<5;o++){let s=(.12+.4*Z(i,o,3))*n,c=(.12+.4*Z(i,o,4))*r;e.box((Z(i,o,5)-.5)*(n-.14-s),t+.06+Z(i,o,6)*(r-.12-c),.026+o*.002,s,c,.05,a[1+o%3],{faces:`s`,glow:.12})}}function i6(e,t,n,r,i,a){if(t.isDoor(n,r))return;let o=t.items.get(t.key(n,r)),s=t.ch(n,r)===`+`;if(o&&(!s||o.kind===`computer`))return;let c=t.theme(n,r),l=Z(n*3+i,r*3+a,41),u=n*13+r*7+i*3+a,d=e.count;if(t.level.cameras.some(e=>Math.hypot(e.x-(n+.5),e.z-(r+.5))<.8))return;let f=n+.5+i*.5,p=r+.5+a*.5,m=!s&&!t.busy(f-i*.2,p-a*.2,.55);e.outdoor=0,e.powered=1;let h=()=>{e.box(0,1.72,.04,.1,.18,.06,T3),e.cyl(0,1.82,.13,.05,.09,.18,0xffcf90,{glow:1.3,seg:8})},g=()=>{let t=new V().makeRotationX(Math.PI/2).setPosition(0,2.2,.04);e.add(new bl(.2,.2,.05,16),t,E3),e.add(new bl(.17,.17,.06,16),t,0xf4efe2,{glow:.15}),e.box(0,2.2,.075,.015,.13,.01,E3,{faces:`s`}),e.box(.04,2.19,.076,.09,.015,.01,E3,{faces:`s`})},_=()=>{e.box(0,1.25,.02,.85,.6,.04,6965810),e.box(0,1.29,.025,.77,.52,.04,0xb08a5c,{faces:`s`});for(let t=0;t<6;t++)e.box(-.27+t%3*.26,1.33+(t>>1)*.15,.03,.15,.13,.04,w3([0xf2ecd8,15782e3,0x9ad0e0,0xf0a0a0],Z(t,u)),{faces:`s`,glow:.1})},v=(t,n)=>{e.box(0,t,.12,.92,.035,.22,n?6964272:7370880);for(let r=0;r<(n?12:3);r++)n?e.box(-.4+r*.073,t+.035,.12,.055,.2+.09*Z(r,u),.16,w3([0xa84a3a,3828346,0xc8a050,4880976,6965872,0xd8d0b8],Z(r,u,2))):e.box(-.28+r*.28,t+.035,.12,.22,.16+.12*Z(r,u),.2,w3([0xa88858,4876928,0xb39a6a],Z(r,u,2)))};switch(c.kind){case`gallery`:if(!s&&(n+r)%2==0){let t=.72+.16*l,n=.7+.45*Z(u,9);r6(e,1.62-n/2,t,n,u),e.box(0,1.72+n/2,.12,.4,.035,.05,T3),e.box(0,1.712+n/2,.12,.36,.01,.04,0xffe0b0,{faces:`bs`,glow:1.4})}break;case`office`:if(l<.3&&m){e.box(0,0,.13,.96,2.15,.24,4861728,{faces:`tew`}),e.box(0,0,.02,.96,2.15,.02,3810328);for(let e=0;e<5;e++)v(.12+e*.42,!0)}else l<.6?r6(e,1.3,.8,.6,u):l<.7&&g();break;case`lobby`:s||((n+r)%3==0?h():l<.4?r6(e,1.25,.8,.95,u):l<.5&&g());break;case`shop`:if((n+r)%2)h();else if(!s&&(e.box(0,1.15,.03,.8,1.2,.05,T3),e.box(0,1.19,.035,.72,1.12,.05,l<.5?0x9ab0c8:0xf0d8c0,{faces:`s`,glow:.18,low:6978200}),l>=.5)){e.ball(0,1.75,.08,.13,4862008,{seg:8}),e.box(0,1.35,.08,.3,.3,.03,4862008);for(let t=0;t<5;t++)e.ball(-.1+t*.05,1.6-Math.sin(t*Math.PI/4)*.07,.12,.02,0xffe8a0,{glow:1,seg:4})}break;case`security`:if(l<.35)for(let t=0;t<4;t++)e.box(-.23+t%2*.46,1.35+(t>>1)*.36,.04,.43,.33,.06,E3),e.box(-.23+t%2*.46,1.37+(t>>1)*.36,.045,.39,.29,.06,5215400,{faces:`s`,glow:.6,low:1849928});else if(l<.6)_();else if(l<.75){e.box(0,1.2,.06,.5,.6,.12,5924472);for(let t=0;t<8;t++)e.box(-.16+t%4*.105,1.3+(t>>2)*.22,.13,.03,.1,.02,T3)}break;case`store`:if(l<.55&&!s)v(1.35,!1),l<.35&&v(1.85,!1);else if(l<.75)for(let t of[-.12,.05])e.cyl(t,0,.08,.05,.05,3,6975608,{seg:6});break;case`workshop`:if(l<.5){e.box(0,1.2,.02,.92,.75,.03,0xb89868);for(let t=0;t<6;t++)e.box(-.36+t*.145,1.3+.1*Z(t,u),.05,.04,.32,.03,w3([0x9aa4b0,0xb84a3a,4152424],Z(t,u,3))),e.box(-.36+t*.145,1.58,.05,.09,.09,.03,0x9aa4b0)}else l<.72&&v(1.5,!1);break;case`staff`:s?(e.box(0,1.5,.16,.98,.65,.32,6068876,{faces:`tbnsew`}),e.box(0,1.52,.17,.02,.6,.32,3959392,{faces:`s`})):l<.35?_():l<.45?g():l<.65&&r6(e,1.2,.55,.75,u);break;case`hall`:if(l<.2)e.cyl(0,.75,.1,.07,.07,.42,0xc83a34,{seg:8}),e.cyl(0,1.17,.1,.03,.03,.08,E3,{seg:6}),e.box(0,1.4,.02,.18,.18,.02,0xd84a40,{glow:.2});else if(l<.4)_();else if(l<.55){e.box(0,2.35,.02,.6,.3,.04,0x9aa4b4);for(let t=0;t<4;t++)e.box(0,2.39+t*.06,.025,.52,.025,.04,4871272,{faces:`s`})}else l<.7&&r6(e,1.3,.6,.7,u)}e.moveFrom(d,f,0,p,Math.atan2(-i,-a))}function a6(e,t,n,r,i,a){let o=t.items.get(t.key(n,r)),s=Z(n*5+i,r*5+a,61),c=n*17+r*5+i,l=e.count;if(!o&&t.inside(n,r)){if(e.outdoor=1,e.powered=0,s<.16){e.cyl(0,0,.1,.055,.055,6.4,4870754,{seg:7});for(let t of[.6,2.4,4.4])e.box(0,t,.06,.17,.05,.12,3817808,{faces:`tbsew`})}else if(s<.42)for(let t=0;t<2;t++){let n=-.23+t*.47,r=w3([0xd8584a,0xe8b848,4889256,0xe8dcc0,6970016],Z(c,t,2));e.box(n,1.12+.1*Z(c,t),.01,.42,.6,.012,r,{faces:`tbsew`,glow:.12}),e.box(n,1.5,.012,.3,.09,.014,1843248,{faces:`s`}),e.ball(n,1.36,.02,.09,t?1843248:0xf4ead0,{seg:8,sy:1})}else if(s<.54){e.box(0,2.3,.04,.62,.36,.08,5923442,{faces:`tbnsew`});for(let t=0;t<5;t++)e.box(0,2.34+t*.06,.045,.54,.028,.08,2896446,{faces:`s`})}else s<.66&&(e.powered=1,e.box(0,2.4,.09,.12,.05,.18,2896446,{faces:`tbnsew`}),e.cyl(0,2.2,.16,.12,.06,.2,2896446,{seg:10}),e.cyl(0,2.19,.16,.1,.1,.02,0xffc27a,{glow:1.6,seg:10}));e.moveFrom(l,n+.5+i*.5,0,r+.5+a*.5,Math.atan2(-i,-a))}}function o6(e,t,n,r,i){let a=e.count;for(let[t,n]of[[-.78,1.35],[.78,1.35],[-.78,-1.35],[.78,-1.35]])e.add(new bl(.33,.33,.24,10),new V().makeRotationZ(Math.PI/2).setPosition(t,.33,n),1382173);e.box(0,.28,0,1.78,.52,4.3,i,{low:new H(i).multiplyScalar(.55).getHex()}),e.box(0,.8,.15,1.5,.5,2.1,1844534,{glow:.12}),e.box(0,1.28,.15,1.42,.06,1.9,i);for(let t of[-.6,.6])e.box(t,.5,-2.15,.34,.14,.03,0xd8dce8,{faces:`n`,glow:.25}),e.box(t,.52,2.15,.34,.12,.03,0xa82a2a,{faces:`s`,glow:.35});e.moveFrom(a,t,0,n,r)}var s6=[[0,1],[1,0],[0,-1],[-1,0]],c6={jeweller:{wall:0x9a5f4c,tex:t3.brick,base:5000792,trim:0xc9b38a,window:0xffc070},bank:{wall:0xa39d92,tex:t3.concrete,base:5921378,trim:0xcfc6b2,window:0xffd08a},auction:{wall:6255736,tex:t3.brick,base:3949900,trim:0xd8cdb0,window:0xffc88a}};function l6(e,t){let n=x3(e),r=new o3,i=new o3,a=t?u3:3,o=c6[e.id]??c6.bank,c=function(e){let t=[],n=e.w*e.h,r=new Float32Array(n);for(let t=0;t<e.h;t++)for(let n=0;n<e.w;n++){if(`# G,`.includes(e.ch(n,t))||e.isDoor(n,t))continue;let i=9;for(let r=-4;r<=4;r++)for(let a=-4;a<=4;a++){let o=e.ch(n+a,t+r);o!==`.`&&o!==`+`&&(i=Math.min(i,Math.hypot(a,r)))}r[e.key(n,t)]=i}let i=[...r.keys()].filter(e=>r[e]>0).sort((e,t)=>r[t]-r[e]||e-t),a=[];for(let n of i){let i=n%e.w+.5,o=Math.floor(n/e.w)+.5,s=e.room[n];if(a.some(e=>e.r===s?Math.hypot(e.x-i,e.z-o)<4.6:Math.hypot(e.x-i,e.z-o)<3))continue;let c=r[n];r[n+1]===c&&e.room[n+1]===s&&r[n-1]!==c&&(i+=.5),r[n+e.w]===c&&e.room[n+e.w]===s&&r[n-e.w]!==c&&(o+=.5),a.push({x:i,z:o,r:s});let l=e.theme(Math.floor(i),Math.floor(o)),u=l.kind===`lobby`||l.kind===`shop`||l.kind===`office`;t.push({x:i,y:u?2.72:2.85,z:o,r:l.lamp[0],g:l.lamp[1],b:l.lamp[2],k:l.kind===`vault`||l.kind===`store`?1.4:1.15,range:7.5,powered:!0})}for(let n of e.doors.values())n.outer&&t.push({x:n.cx+(n.alongX?0:n.outer*.75),y:2.45,z:n.cz+(n.alongX?n.outer*.75:0),r:1,g:.7,b:.38,k:.95,range:5,powered:!0});for(let n=0;n<e.h;n++)for(let r=0;r<e.w;r++)for(let[i,a]of s6)e.ch(r,n)===`,`&&e.ch(r+i,n+a)===`#`&&y6(e,r,n,i,a)&&t.push({x:r+.5+i*.3,y:2.15,z:n+.5+a*.3,r:1,g:.68,b:.36,k:.8,range:4.5,powered:!0});let o=[];for(let t=4;t<e.w;t+=9)o.push([t+.5,-.7],[t+.5,e.h+.7]);for(let t=3;t<e.h-2;t+=9)o.push([-.7,t+.5],[e.w+.7,t+.5]);for(let[e,n]of o)t.push({x:e,y:4.4,z:n,r:1,g:.58,b:.24,k:1.7,range:11,powered:!1});return t}(n),d=function(e,t){let{x:n,z:r}=e.van,i=[n,t.w-n,r,t.h-r],[a,o]=[[-1,0],[1,0],[0,-1],[0,1]][i.indexOf(Math.min(...i))];return{x:a<0?-.15:a>0?t.w+.15:n,z:o<0?-.15:o>0?t.h+.15:r,dx:a,dz:o,rot:Math.atan2(-a,-o)}}(e,n),f=(e,t)=>n.mass(Math.floor(e),Math.floor(t))||n.ch(Math.floor(e),Math.floor(t))===`+`,p=(e,t,n)=>{let r=0;for(let[t,i]of[[-.02,-.02],[.02,-.02],[-.02,.02],[.02,.02]])f(e+t,n+i)&&r++;return 1-r*.13};for(let e=0;e<n.h;e++)for(let s=0;s<n.w;s++){let c=n.ch(s,e);if(c===` `)continue;let l=n.doors.get(n.key(s,e));if(c===`#`){t&&(r.outdoor=0,r.powered=0,r.patch([s,a,e+1],[1,0,0],[0,0,-1],1,1,6714524,{glow:.3}),r.powered=1);for(let[i,c]of s6)if(!n.mass(s+i,e+c)||!n.inside(s+i,e+c)||n.ch(s+i,e+c)===` `){let l=n.outdoor(s+i,e+c);d6(r,n,s,e,i,c,l,a,t,o,n.theme(s+i,e+c)),t||(l?a6:i6)(r,n,s+i,e+c,-i,-c)}continue}let u=n.theme(s,e),f=c===`,`||c===`+`&&u.kind===`outside`;if(r.outdoor=+!!f,f){let t=u6(n,s,e,1);r.patch([s,t?0:-0,e+1],[1,0,0],[0,0,-1],2,2,t?8357012:5659760,{tex:t?t3.tile:t3.asphalt,uv:.5,shade:p})}else r.patch([s,0,e+1],[1,0,0],[0,0,-1],2,2,u.floor,{tex:u.tex,uv:u.tex===t3.wood||u.tex===t3.marble?.5:1,shade:p});if(f||t||l||r.patch([s,a,e],[1,0,0],[0,0,1],1,1,u.ceil,{tex:t3.ceiling}),c===`G`||l?.glass&&l.outer)for(let[t,i]of s6)n.outdoor(s+t,e+i)&&(r.outdoor=1,r.patch([t>0?s+.5:s,.004,i>0?e+1:i<0?e+.5:e+1],[t?.5:1,0,0],[0,0,i?-.5:-1],2,1,8357012,{tex:t3.tile,uv:.5}),r.outdoor=0);l&&h6(r,i,n,s,e,t,o),c===`G`&&g6(r,i,n,s,e,a,t,o),c===`+`?t6(r,i,n,s,e,t):c===`.`&&!l&&!t&&n6(r,n,s,e),c===`,`&&!t&&v6(r,n,s,e,d)}if(!t){for(let e of c)if(e.powered&&e.y>2.7&&e.y<3){let t=n.theme(Math.floor(e.x),Math.floor(e.z)).kind,i=new H(e.r,e.g,e.b).getHex();if(r.outdoor=0,r.powered=1,t===`lobby`||t===`shop`||t===`office`)r.cyl(e.x,2.62,e.z,.012,.012,.38,2761760,{seg:4}),r.cyl(e.x,2.42,e.z,.26,.09,.2,3878182,{seg:12}),r.cyl(e.x,2.405,e.z,.22,.22,.03,i,{glow:1.5,seg:12});else if(t===`gallery`){r.box(e.x,2.9,e.z,1.5,.05,.06,2763312,{faces:`tnsewb`});for(let t of[-.55,0,.55])r.cyl(e.x+t,2.76,e.z,.06,.045,.14,2763312),r.cyl(e.x+t,2.75,e.z,.05,.05,.015,i,{glow:1.7})}else r.box(e.x,2.95,e.z,1.2,.05,.34,0x9aa0aa,{faces:`nsew`}),r.box(e.x,2.94,e.z,1.12,.01,.26,i,{faces:`b`,glow:1.35})}}if(!t)for(let t of e.cameras){let e=Math.floor(t.x),i=Math.floor(t.z),a=s6.map(([r,a])=>({a:r,b:a,d:n.mass(e+r,i+a)?Math.abs(r?e+(r+1)/2-t.x:i+(a+1)/2-t.z):9})).sort((e,t)=>e.d-t.d)[0];r.outdoor=+!!n.outdoor(e,i),r.powered=1,a.d<2&&r.box(t.x+a.a*a.d/2,2.8,t.z+a.b*a.d/2,a.a?a.d:.05,.05,a.b?a.d:.05,5857914,{faces:`tbnsew`})}if(t){for(let t of e.items)if(t.kind===`power`){let e=n.mount(t),i=r.count;r.outdoor=1,r.powered=0,r.box(0,.15,.2,.75,1.15,.4,0xf2c230,{glow:.3}),r.box(.06,.75,.405,.12,.34,.01,1447964,{faces:`s`}),r.box(-.06,.45,.405,.12,.34,.01,1447964,{faces:`s`}),r.box(.06,1.302,.2,.14,.004,.2,1447964,{faces:`t`}),r.box(-.08,1.302,.26,.14,.004,.2,1447964,{faces:`t`}),r.moveFrom(i,e.pos.x,0,e.pos.z,e.rot)}}r.outdoor=1,r.powered=0,t?r.box(n.w/2,-.09,n.h/2,n.w+.5,.08,n.h+.5,2831184,{low:1448748}):function(e,t,n,r){e.outdoor=1,e.powered=0,e.patch([-46,-.08,t.h+46],[t.w+92,0,0],[0,0,-(t.h+92)],40,38,4870244,{tex:t3.asphalt,uv:.5});for(let n of[t.h+5,-5])for(let r=-20;r<t.w+20;r+=4)e.patch([r,-.05,n+.07],[2,0,0],[0,0,-.14],1,1,0xb8b8a8);for(let r of n)if(!r.powered){let n=r.x<0?-1:+(r.x>t.w),i=r.z<0?-1:+(r.z>t.h);e.cyl(r.x+n*.9,0,r.z+i*.9,.09,.05,4.6,3028294,{seg:6}),e.box(r.x+n*.45,4.52,r.z+i*.45,n?1:.07,.07,i?1:.07,3028294,{faces:`tbnsew`}),e.box(r.x,4.46,r.z,.4,.12,.4,3028294),e.box(r.x,4.44,r.z,.32,.03,.32,0xffc070,{faces:`bnsew`,glow:1.8})}let i=[9059388,3955322,6975096,4876888,0xb0a890],a=(e,n)=>t.level.policeSpawns.some(r=>Math.abs(r.x-e)<6&&(n?r.z>t.h/2:r.z<t.h/2));for(let n=0;n*7<t.w+6;n++){let o=-3+n*7+2*Z(n,3);!a(o,!0)&&!(r.dz>0&&Math.abs(o-r.x)<5)&&o6(e,o,t.h+2.7,Math.PI/2,w3(i,Z(n,1))),Z(n,8)<.7&&!a(o,!1)&&!(r.dz<0&&Math.abs(o-r.x)<5)&&o6(e,o,-2.7,-Math.PI/2,w3(i,Z(n,2)))}let o=(t,n,r,i,a,o)=>{let s=e.count,c=w3([2897488,3422806,2502730,3816018],Z(o,4));e.box(0,0,-3,i,a,6,c,{faces:`sew`,low:1844024}),e.box(0,a,.1,i+.3,.25,.4,4871282,{faces:`sb`});let l=Math.floor(i/1.7),u=Math.floor((a-3)/2.3);for(let t=0;t<u;t++)for(let n=0;n<l;n++){let r=Z(o*31+t,n,6),i=r<.26;e.box((n-(l-1)/2)*1.6,3+t*2.3,.02,.8,1.25,.04,i?w3([0xffc478,0xffd9a0,0xa8c8ff],r*3.8):2239558,{faces:`s`,glow:i?.6:.3})}Z(o,9)<.6&&e.box(0,.4,.03,i*.6,1.8,.04,w3([0xffb060,6338768,0xd070a0],Z(o,12)),{faces:`s`,glow:.35,low:3813440}),e.moveFrom(s,t,-.08,n,r)},s=0;for(let e=-14;e<t.w+14;){let n=7+4*Z(s,1);o(e+n/2,t.h+11+2*Z(s,2),Math.PI,n-.3,8+9*Z(s,3),s++),o(e+n/2,-10-2*Z(s,2),0,n-.3,7+9*Z(s,3),s++),e+=n}for(let e=-8;e<t.h+9;){let n=7+4*Z(s,1);o(-12-2*Z(s,2),e+n/2,Math.PI/2,n-.3,8+8*Z(s,3),s++),o(t.w+11+2*Z(s,2),e+n/2,-Math.PI/2,n-.3,8+8*Z(s,3),s++),e+=n}}(r,n,c,d),function(e,t,n){let r=e.count,i=4871792,a=3358036;e.outdoor=1,e.powered=0;let o=(t,n)=>{e.add(new bl(.37,.37,.26,14),new V().makeRotationZ(Math.PI/2).setPosition(t,.37,n),1316380),e.add(new bl(.18,.18,.28,8),new V().makeRotationZ(Math.PI/2).setPosition(t,.37,n),9081504)};for(let e of[-.95,-3.9])o(-.9,e),o(.9,e);e.box(0,.4,-2.5,2,.1,5,a,{faces:`tnsewb`});for(let t of[-1,1])e.box(t*.99,.45,-1.7,.06,1.85,3.4,i,{low:a}),e.box(t*1.03,1.05,-1.7,.015,.09,3.4,0xd8a040,{glow:.2});e.box(0,2.3,-1.7,2.04,.07,3.4,i,{faces:`tnsewb`,low:9082024}),e.box(0,.45,-3.4,1.96,1.85,.06,7371408,{faces:`ns`}),e.box(0,.45,-4,2.02,.75,1.2,i,{low:a}),e.box(0,.45,-4.85,1.96,.62,.6,i,{low:a}),e.add(new vl(1.86,.85,1),new V().makeTranslation(0,1.6,-3.9),1581102,{glow:.12}),e.box(0,2.02,-3.85,1.96,.3,.95,i);for(let t of[-.95,.95])e.box(t,1.2,-4.35,.07,.95,.07,i);for(let t of[-.68,.68])e.box(t,.68,-5.16,.36,.2,.03,0xffeec8,{faces:`n`,glow:1.1}),e.box(t*1.34,.95,.02,.12,.4,.04,0xe03830,{faces:`s`,glow:1});e.box(0,.34,.06,2,.12,.2,2106414);for(let t of[-1,1])e.box(t*1.12,.47,-.52,.05,1.8,.96,i,{faces:`tnsew`}),e.box(t*1.15,1.5,-.52,.02,.45,.6,1581102,{faces:`ew`,glow:.12});e.box(0,.5,-1.7,1.9,.02,3.35,6969928,{faces:`t`,glow:.35});for(let t of[-1,1])e.box(t*.93,.52,-1.7,.03,1.72,3.3,0xa08460,{glow:.42,low:6048314}),e.box(t*.74,.52,-1.9,.36,.42,2.6,5916214,{glow:.25}),e.box(t*.74,.94,-1.9,.38,.07,2.6,0xa84a3c,{glow:.3});if(e.box(0,.52,-3.33,1.86,1.72,.03,9072720,{faces:`s`,glow:.45}),e.box(0,2.21,-1.4,.24,.03,1.8,0xffd8a0,{faces:`bnsew`,glow:1.6}),e.box(0,2.24,-1.7,1.9,.02,3.3,9073752,{faces:`b`,glow:.35}),n){for(let t=r*3;t<e.pos.length;t++)e.pos[t]*=.42,e.mid[t]*=.42;e.moveFrom(r,t.x-t.dx*2,0,t.z-t.dz*2,t.rot)}else e.moveFrom(r,t.x,0,t.z,t.rot)}(r,d,t);let{material:m,u:h}=function(){let e={uPower:{value:1},uLamp:{value:new H(1,1,1)},uFlash:{value:new H(0,0,0)},uTex:{value:function(){if(s3)return s3;let e=new Uint8Array(655360),t=(e,t,n,r)=>{let i=e/256*n,a=t/256*n,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=(e,t)=>Z(e%n,t%n,r),d=c*c*(3-2*c),f=l*l*(3-2*l);return(u(o,s)*(1-d)+u(o+1,s)*d)*(1-f)+(u(o,s+1)*(1-d)+u(o+1,s+1)*d)*f};for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=Z(r,n,3),a=t(r,n,8,1),o=t(r,n,32,2),s=r/256,c=n/256,l=(e,t)=>Math.min(e*t%1,1-e*t%1)/t*256,u=(e,t)=>Math.min(1,Math.max(0,e/t)),d=(t,i)=>{e[t*256*256+n*256+r]=Math.max(0,Math.min(255,i*255))};d(0,1),d(1,(.86+.14*Z(Math.floor(s*2),Math.floor(c*2),5)-.05*o)*(.62+.38*u(Math.min(l(s,2),l(c,2)),3)));{let e=Math.floor(c*6),i=(s+Z(e,1,9))%1,a=Z(e,Math.floor(+i),4),o=t(r,Math.floor(+n),4,12+e)*.12+t(r%256,n*6%256,16,6)*.14;d(2,(.7+.3*a-o)*(.6+.4*u(Math.min(l(c,6),l(i,1)),2.2)))}d(3,.82+.18*i*o+.05*a-.05*(((r>>2)+(n>>2))%2)),d(4,.74+.2*a+.12*(i-.5)-(Z(r>>1,n>>1,8)>.97?.14:0));{let e=Math.floor(c*10),t=(s*4+e%2*.5)%1,n=Math.floor(s*4+e%2*.5)%4;d(5,Math.min(l(c,10),Math.min(t,1-t)/4*256)<2.2?.55:.78+.22*Z(n,e,2)-.08*o)}d(6,(.82+.14*a+.05*i)*(.8+.2*u(Math.min(l(s,1),l(c,1)),2))),d(7,(.92+.08*i)*(.68+.32*u(Math.min(l(s,1),l(c,2)),3)));{let e=Math.floor(s*4),t=Math.floor(c*6),n=Math.min(l(s,4),l(c,6)),r=s*4%1-.75,i=(c*6%1-.5)*.67;d(8,n<2.5?.42:Math.hypot(r,i)<.075?.35:n<5?1:.76+.12*Z(e,t,6))}{let e=Math.abs(t(r,n,4,21)+t(r,n,16,22)*.35-.68);d(9,(.9+.08*Z(Math.floor(s),Math.floor(c),1)-.2*Math.max(0,1-e*14))*(.72+.28*u(Math.min(l(s,1),l(c,1)),2.5)))}}let n=new lr(e,256,256,10);return n.format=ee,n.type=u,n.wrapS=n.wrapT=Si,n.minFilter=l,n.magFilter=s,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,s3=n}()},uTorch:{value:new z},uTorchDir:{value:new z(0,0,-1)},uTorchOn:{value:0},uIn:{value:new H(.42,.46,.62)},uInLow:{value:new H(.3,.31,.42)},uOut:{value:new H(.34,.42,.7)},uOutLow:{value:new H(.2,.22,.38)}},t=new is({vertexColors:!0});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec3 aLight; attribute vec3 aFx; attribute vec3 aUv;
      uniform float uPower; uniform vec3 uLamp, uFlash, uIn, uInLow, uOut, uOutLow;
      varying vec3 vLit; varying vec3 vTuv; varying vec3 vWp; varying float vGlow;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      { float up = normal.y * .5 + .5, p = mix(1., uPower, aFx.y);
        vec3 amb = mix(mix(uInLow, uIn, up), mix(uOutLow, uOut, up), aFx.z);
        vLit = amb + aLight * p * mix(vec3(1.), uLamp, aFx.y) + uFlash * mix(.12, .55 + .45 * normal.z, aFx.z);
        vGlow = aFx.x * mix(.06, 1., p); vTuv = aUv; vWp = (modelMatrix * vec4(position, 1.)).xyz; }`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      precision mediump sampler2DArray;
      uniform sampler2DArray uTex; uniform vec3 uTorch, uTorchDir; uniform float uTorchOn;
      varying vec3 vLit; varying vec3 vTuv; varying vec3 vWp; varying float vGlow;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      { vec3 lit = vLit;
        if (uTorchOn > 0.) { vec3 d = vWp - uTorch; float l = length(d);
          lit += uTorchOn * smoothstep(.84, .97, dot(d / l, uTorchDir)) * 1.5 / (1. + .05 * l * l) * vec3(1., .95, .82); }
        float tx = texture(uTex, vec3(vTuv.xy, floor(vTuv.z + .5))).r;
        diffuseColor.rgb *= tx * lit + vGlow; }`)},t.customProgramCacheKey=()=>`busted-static`,{material:t,u:e}}();t&&(h.uIn.value.setRGB(.62,.64,.76),h.uInLow.value.setRGB(.42,.43,.55),h.uOut.value.setRGB(.5,.58,.85),h.uOutLow.value.setRGB(.3,.33,.5));let g=function(e,t,n){let r=e.count,i=new Float32Array(r*3),a=new Float32Array(n.w*n.h);for(let e=0;e<n.h;e++)for(let t=0;t<n.w;t++)a[n.key(t,e)]=n.isDoor(t,e)?.35:n.mass(t,e)?0:n.ch(t,e)===`G`?.85:1;for(let o=0;o<r;o++){let r=o*3,s=e.nor[r],c=e.nor[r+1],l=e.nor[r+2],u=e.pos[r],d=e.pos[r+2],f=e.pos[r+1],p=e.mid[r]-u,m=e.mid[r+2]-d,h=Math.hypot(p,m)||1,g=u,_=d;u+=s*.08+p/h*.06,d+=l*.08+m/h*.06;let v=0,y=0,b=0,x=0,S=0;for(let e of t){let t=e.x-u,r=e.z-d,i=e.y-f,o=Math.hypot(t,i,r);if(o>e.range)continue;let p=((e.x-g)*s+i*c+(e.z-_)*l)/o;if(p<-.15&&c<.5&&(c>-.5||f<2.9))continue;let m=1,h=Math.ceil(Math.hypot(t,r)/.24),C=Math.floor(u),w=Math.floor(d),T=-1;for(let e=1;e<=h&&m>0;e++){let i=Math.floor(u+t*e/h),o=Math.floor(d+r*e/h);if(i===C&&o===w||!n.inside(i,o))continue;let s=o*n.w+i;s!==T&&(T=s,m*=a[s])}if(m<=0)continue;let E=1-(o/e.range)**2,D=e.k*m*(Math.max(0,p)*.85+.15)*E*E/(1+o*o/(e.powered?9:22));v+=e.r*D,y+=e.g*D,b+=e.b*D,S+=D,e.powered&&(x+=D)}let C=Math.max(1,Math.max(v,y,b)/1.15);i[r]=v/C,i[r+1]=y/C,i[r+2]=b/C,e.fx[r]===0&&(e.fx[r+1]=S?x/S:0)}return i}(r,c,n),_=new Ss(r.build(g),m);_.name=`building`,_.matrixAutoUpdate=!1;let v=null;return i.count&&(v=new Ss(i.build(),new is({color:0x9fd8e8,transparent:!0,opacity:.17,depthWrite:!1,side:2})),v.name=`glass`,v.renderOrder=3,v.matrixAutoUpdate=!1),{mesh:_,glass:v,u:h,grid:n,lamps:c,van:d}}var u6=(e,t,n,r)=>{for(let i=-r;i<=r;i++)for(let a=-r;a<=r;a++){let r=e.ch(t+i,n+a);if(r!==`,`&&r!==` `)return!0}return!1};function d6(e,t,n,r,i,a,o,s,c,l,u){e.outdoor=+!!o,e.powered=+!o;let d=a,f=-i,p=n+.5+i/2-d/2,m=r+.5+a/2-f/2,h=p6(t,n+i-d,r+a-f),g=p6(t,n+i+d,r+a+f),_=!t.mass(n-d,r-f)&&!t.isDoor(n-d,r-f),v=!t.mass(n+d,r+f)&&!t.isDoor(n+d,r+f),y=(e,t,n)=>{let r=(e-p)*d+(n-m)*f;return r<.05&&h||r>.95&&g?.78:1},b=(t,n,r,o={})=>{let s=o.out??0;if(s){let c=_?s:0,l=v?s:0,u=1+c+l,h=p-d*c,g=m-f*c;e.patch([h+i*s,t,g+a*s],[d*u,0,f*u],[0,n-t,0],o.na??2,o.nb??1,r,{low:o.low,tex:o.tex,shade:y,uv:o.uv}),e.patch([h+i*s,n,g+a*s],[d*u,0,f*u],[-i*s,0,-a*s],1,1,r),t>.5&&e.patch([h,t,g],[d*u,0,f*u],[i*s,0,a*s],1,1,r)}else e.patch([p+i*s,t,m+a*s],[d,0,f],[0,n-t,0],o.na??2,o.nb??1,r,{low:o.low,tex:o.tex,shade:y,uv:o.uv})};if(o){if(c){b(0,s,l.wall,{low:5916224,tex:l.tex});return}b(0,.5,l.base,{out:.05,tex:t3.concrete}),b(.5,2.95,l.wall,{tex:l.tex,nb:2}),b(2.95,3.15,l.trim,{out:.08,na:1}),m6(e,n,r,p,m,d,f,i,a,l);return}let x=(e,t)=>new H(e).multiplyScalar(t).getHex();c?(b(0,.1,u.skirt,{na:1}),b(.1,s,u.wall,{low:x(u.wains,.85)})):(b(0,.14,u.skirt,{out:.025,na:1}),u.kind===`vault`?(b(.14,2.7,u.wall,{low:x(u.wall,.7),tex:t3.boxes,nb:2,uv:.62}),b(2.7,3,u.skirt,{out:.03,na:1})):u.kind===`store`?(b(.14,1.1,u.wall,{low:x(u.wall,.7),tex:t3.concrete}),b(1.1,1.22,u.trim),b(1.22,3,u.wall,{low:x(u.wall,.95),tex:t3.concrete})):(b(.14,.98,u.wains,{low:x(u.wains,.68)}),b(.98,1.04,u.trim,{out:.022,na:1}),b(1.04,2.84,u.wall,{low:x(u.wall,.86),nb:2}),b(2.84,3,u.kind===`gallery`?u.wall:u.trim,{out:.045,na:1})))}var f6=(e,t)=>new H(e).multiplyScalar(t).getHex(),p6=(e,t,n)=>e.mass(t,n);function m6(e,t,n,r,i,a,o,s,c,l){if(e.outdoor=1,e.powered=0,e.patch([r,3.15,i],[a,0,o],[0,3.25,0],1,2,l.wall,{tex:l.tex,low:l.wall}),e.patch([r+s*.18,6.4,i+c*.18],[a,0,o],[0,.3,0],1,1,l.trim),e.patch([r,6.4,i],[a,0,o],[s*.18,0,c*.18],1,1,l.trim),(t+n)%2)return;let u=r+a/2,d=i+o/2,f=Math.atan2(s,c),p=e.count,m=Z(t,n,77)<.3;e.box(0,3.95,0,.82,1.6,.05,l.trim),e.box(0,3.86,0,.95,.09,.14,l.trim,{faces:`tnsewb`}),e.box(0,4.05,.012,.66,1.4,.05,m?f6(l.window,.8):1976900,{faces:`s`,glow:m?.55:.35}),e.box(0,4.7,.03,.66,.05,.05,l.trim,{faces:`stb`}),e.box(0,4.05,.03,.05,1.4,.05,l.trim,{faces:`sew`}),e.moveFrom(p,u,0,d,f)}function h6(e,t,n,r,i,a,o){let s=n.doors.get(n.key(r,i)),c=n.theme(r,i),l=s.alongX?0:Math.PI/2,u=s.item.kind===`vault`,[d,f]=s.alongX?[0,1]:[1,0];e.outdoor=0,e.powered=1;let p=e.count;if(s.glass){if(a)for(let t of[-.48,.48])e.box(t,0,0,.06,u3,.1,6978192);else{for(let t of[-.48,.48])e.box(t,0,0,.05,3,.08,2896960);e.box(0,2.15,0,.96,.08,.08,2896960,{faces:`nstb`}),e.box(0,2.92,0,1,.08,.08,2896960,{faces:`nsb`})}e.moveFrom(p,s.cx,0,s.cz,l),a||(p=t.count,t.box(0,2.23,0,.92,.69,.02,0xffffff,{faces:`s`}),t.moveFrom(p,s.cx,0,s.cz,l),e.patch([r,3,i],[1,0,0],[0,0,1],1,1,c.ceil,{tex:t3.ceiling}),_6(e,n,r,i,o));return}let m=u?0x9aa6b4:4863016;if(a)e.box(0,0,0,1,.03,1,u?0xd0a040:0xb07840,{faces:`t`,glow:.35}),e.moveFrom(p,s.cx,0,s.cz,l);else{e.patch([-.5,d3,-.5],[1,0,0],[0,0,1],1,1,6973024);for(let t of[1,-1]){let a=Math.floor(s.cx+d*t),c=Math.floor(s.cz+f*t),l=n.outdoor(a,c),p=n.theme(a,c),h=u?.22:.09,g=e.count;e.outdoor=+!!l,e.powered=+!l,e.patch([-.5,d3,.5],[1,0,0],[0,(l?2.95:3)-d3,0],2,1,l?o.wall:p.wall,{tex:l?o.tex:0}),l||e.box(0,2.84,.5,1,.16,p.kind===`store`||p.kind===`vault`?.02:.09,p.kind===`gallery`||p.kind===`store`?p.wall:p.kind===`vault`?p.skirt:p.trim,{faces:`bs`});for(let t of[-1,1])e.box(t*(.5+h/2-.02),0,.5,h,d3+h-.02,.09,m);if(e.box(0,d3-.02,.5,1+h*2-.04,h,.1,m,{faces:`tbnsew`}),u)for(let t=0;t<7;t++)for(let n of[-1,1])e.cyl(n*.59,.15+t*.33,.55,.028,.02,.03,5990003,{seg:6});l&&(e.box(0,2.95,.5,1,.2,.16,o.trim,{faces:`tbnsew`}),e.powered=1,e.box(0,2.52,.55,.34,.12,.14,3356222,{faces:`tnsew`}),e.box(0,2.5,.55,.28,.02,.1,0xffc27a,{faces:`bnsew`,glow:1.6}),e.powered=0,e.count,m6(e,r,i,-.5,.5,1,0,0,1,o)),t<0&&e.moveFrom(g,0,0,0,Math.PI)}e.moveFrom(p,s.cx,0,s.cz,l)}}function g6(e,t,n,r,i,a,o,s){let c=(e,t)=>n.ch(e,t)===`G`||n.isDoor(e,t),l=(e,t)=>n.mass(e,t),u=s6.filter(([e,t])=>n.outdoor(r+e,i+t)),d=Number(c(r-1,i))+Number(c(r+1,i)),f=Number(c(r,i-1))+Number(c(r,i+1)),p=d+Number(l(r-1,i))+Number(l(r+1,i)),m=f+Number(l(r,i-1))+Number(l(r,i+1)),h=d===1&&f===1,g=o?.95:a,_=o?8360876:2896960;e.outdoor=0,e.powered=1;let v=(n,r,i,c,l)=>{let u=e.count;l?e.box(0,0,0,i,l,.2,s.base):e.box(0,0,0,i,.07,.07,_,{faces:`tns`}),o?e.box(0,g-.05,0,i,.05,.05,_,{faces:`tns`,glow:.2}):(e.box(0,a-.1,0,i,.1,.09,_,{faces:`bns`}),l&&e.box(0,2.1,0,i,.05,.07,_,{faces:`tbns`})),e.box(i/2-.02,l,0,.05,g-l,.07,_),e.moveFrom(u,n,0,r,c),u=t.count,t.box(0,l,0,i,g-l,.02,0xffffff,{faces:`s`}),t.moveFrom(u,n,0,r,c)},y=u.length&&!o?.35:0;if(h){let t=c(r+1,i)?1:-1,n=c(r,i+1)?1:-1;v(r+.5+t*.25,i+.5,.5,0,y),v(r+.5,i+.5+n*.25,.5,Math.PI/2,y),e.box(r+.5,0,i+.5,.08,g,.08,_)}else v(r+.5,i+.5,1,p>=m?0:Math.PI/2,y);o||_6(e,n,r,i,s)}function _6(e,t,n,r,i){for(let[a,o]of s6)if(t.outdoor(n+a,r+o)){let t=o,s=-a,c=n+.5+a/2-t/2,l=r+.5+o/2-s/2;e.outdoor=1,e.powered=0,e.patch([c+a*.08,2.75,l+o*.08],[t,0,s],[0,.4,0],1,1,i.trim),e.patch([c+a*.08,3.15,l+o*.08],[t,0,s],[-a*.08,0,-o*.08],1,1,i.trim),e.patch([c-a*.5,2.75,l-o*.5],[t,0,s],[a*.58,0,o*.58],1,1,6973024),m6(e,n,r,c,l,t,s,a,o,i)}}function v6(e,t,n,r,i){e.outdoor=1,e.powered=0;for(let[a,o]of s6)if(!t.inside(n+a,r+o)){let t=n+.5+a*.55,s=r+.5+o*.55;if(a===i.dx&&o===i.dz&&Math.abs(a?s-i.z:t-i.x)<1.6)continue;let c=e.count;e.box(0,.5,0,1,.05,.05,5857914,{faces:`tnsb`}),e.box(0,.88,0,1,.06,.06,5857914,{faces:`tnsb`}),e.box(-.5,0,0,.07,.98,.07,4870760),e.box(0,0,.1,1,.12,.3,8423066,{faces:`tns`}),e.moveFrom(c,t,0,s,Math.atan2(a,o))}}var y6=(e,t,n,r,i)=>{let a=Z(t*5+r,n*5+i,61);return a>=.54&&a<.66&&!e.items.has(e.key(t,n))},b6=[0xe5484d,4164863,4177770,0xf5c242];[...G];var x6=e=>-e-Math.PI/2,Q={hips:0,chest:1,head:2,uaL:3,faL:4,uaR:5,faR:6,thL:7,shL:8,thR:9,shR:10,bag:11},S6=.92,C6=.49,w6=.41000000000000003,T6=C6,E6=[[-1,0,S6,0],[0,0,1.04,0],[1,0,1.5,0],[1,-.215,1.4,0],[3,-.235,1.12,0],[1,.215,1.4,0],[5,.235,1.12,0],[0,-.1,.9,0],[7,-.1,C6,0],[0,.1,.9,0],[9,.1,C6,0],[1,0,1.2,.2]],eb=.28,tb=.27,nb=new Map,rb=()=>new V;function ib(e,t,n,r,i,a,o={}){e.add(new Cl(t.map(([e,t])=>new R(Math.max(e,1e-4),t)),o.seg??10),rb().makeScale(1,1,i).setPosition(n,0,r),a,o)}function ab(e,t,n,r,i,a,o,s=0){ib(e,[[0,r-a*.6],[a*.8,r-a*.35],[a,r],[i,n],[i*.8,n+i*.5],[0,n+i*.75]],t,s,1,o,{seg:8})}function ob(e,t){let n=e+t,r=nb.get(n);if(r)return r;let i=new o3;i.powered=0;let a=e===`crew`,o=e===`police`,s=b6[t%4],c=a?{jacket:s,dark:new H(s).multiplyScalar(.42).getHex(),legs:[2501694,2107450,3751983,2894388][t%4],boots:1382174,glove:1382174,bulk:[1,1.22,.98,.88][t%4],skin:[0xc98e6b,8015416,0xe0b090,0x9a6648][t%4]}:o?{jacket:1911372,dark:1186352,legs:1317940,boots:790296,glove:790296,bulk:1.15,skin:0xc49474}:{jacket:0xe4e6ea,dark:2501172,legs:2764346,boots:1316380,glove:0xc49474,bulk:1.06,skin:t%2?9067072:0xd0a080},l=c.bulk;for(let[e,t,n]of[[Q.thL,Q.shL,-.1],[Q.thR,Q.shR,.1]])i.bone=e,ab(i,n,.9,C6,.098*l,.068*l,c.legs),i.bone=t,ab(i,n,C6,.12,.069*l,.05*l,c.legs),(a||o)&&ab(i,n,.3,.12,.068*l,.062,c.boots),i.box(n,0,-.045,.1,.085,.27,c.boots,{faces:`tnsewb`}),i.box(n,.08,-0,.092,.05,.16,c.boots);i.bone=Q.hips,ib(i,[[0,.8],[.12*l,.83],[.165*l,.93],[.155*l,1.06]],0,0,.72,c.legs),i.bone=Q.chest;let u=.17*l,d=.225*(l*.5+.5);ib(i,[[u*.97,.96],[u,1.02],[u*1.02,1.1],[d*.98,1.3],[d*.94,1.4],[d*.62,1.475],[.07,1.5]],0,0,.64,c.jacket,{seg:12}),ib(i,[[u*1.01,.965],[u*1.03,.99],[u*1.03,1.03],[+u,1.05]],0,0,.67,a?c.dark:1316380,{seg:12});for(let[e,t,n,r]of[[Q.uaL,Q.faL,-.215,-.235],[Q.uaR,Q.faR,.215,.235]])i.bone=e,ab(i,(n+r)/2,1.4,1.12,.07*l,.052*l,c.jacket),i.bone=t,ab(i,r,1.12,.9,.053*l,.04*l,c.jacket),i.ball(r,.845,0,.05,c.glove,{sy:1.25,seg:7}),i.box(r+(n<0?.035:-.035),.83,-.035,.03,.06,.04,c.glove),a&&i.cyl(r,.9,0,.047*l,.05*l,.035,c.dark,{seg:8});i.bone=Q.head,i.cyl(0,1.45,0,.055,.052,.1,a?1382174:c.skin),i.ball(0,1.645,0,.125,a?1711142:c.skin,{sy:1.16,seg:12});let f=(e,t,n,r,a,o=-.125,s={})=>i.box(e,t,o,n,r,s.d??.03,a,{faces:`tbnew`,glow:s.glow});if(a){let e=new eu(.137,10,8,Math.PI*1.16,Math.PI*.68,Math.PI*.26,Math.PI*[.5,.46,.34,.5][t%4]);i.add(e,rb().makeScale(1,1.16,1).setPosition(0,1.645,0),0xf3efe6,{glow:.16});let n=790036;if(t===0){for(let e of[-.045,.045])f(e,1.645,.042,.026,n,-.129);f(0,1.57,.07,.013,s,-.117)}if(t===1&&(f(0,1.645,.16,.034,n,-.123),f(0,1.565,.012,.055,s,-.117),f(.03,1.565,.012,.055,s,-.115),f(-.03,1.565,.012,.055,s,-.115)),t===2)for(let e of[-.045,.045])f(e,1.641,.05,.05,n,-.127),f(e,1.659,.016,.016,0xf3efe6,-.133,{glow:.5});if(t===3){for(let e of[-.045,.045])f(e,1.643,.05,.018,n,-.129),f(e*1.35,1.653,.022,.018,n,-.11900000000000001);f(0,1.56,.034,.022,0xd04858,-.117)}if(t===0){i.add(new eu(.168,12,9,Math.PI*1.86,Math.PI*1.28,0,Math.PI*.8),rb().makeScale(1,1.14,1.08).setPosition(0,1.657,.025),s),i.add(new tu(.137,.022,6,14),rb().makeScale(1,1.16,1).setPosition(0,1.655,-.045),c.dark),i.bone=Q.chest,i.add(new tu(.115,.04,6,12),rb().makeRotationX(Math.PI/2-.25).setPosition(0,1.475,.02),s),i.box(0,1.06,-.125,.22,.13,.03,c.dark,{faces:`tnew`});for(let e of[-.03,.03])i.box(e,1.27,-.148,.01,.16,.012,0xf0ece0,{faces:`new`})}else if(t===1){i.ball(0,1.7,.008,.14,s,{sy:.9,seg:12}),i.cyl(0,1.68,0,.143,.143,.055,c.dark,{seg:12}),i.ball(0,1.84,.01,.035,0xf3efe6,{seg:6}),i.bone=Q.chest,ib(i,[[u*1.08,1.05],[d*1.06,1.3],[d*.98,1.41],[d*.7,1.45]],0,0,.72,2238520,{seg:12});for(let e of[-.09,.09])for(let t of[1.1,1.25])i.box(e,t,-.17,.12,.1,.05,3291986,{faces:`tbnew`})}else if(t===2){i.ball(0,1.69,.004,.137,s,{sy:.92,seg:12}),i.cyl(0,1.69,.14,.09,.09,.016,c.dark,{seg:10}),i.cyl(0,1.695,0,.14,.139,.026,1382174,{seg:12}),f(0,1.685,.062,.046,0xe8f6ff,-.15,{glow:1,d:.04}),i.bone=Q.chest,ib(i,[[.03,1.02],[.155,1.06],[.16,1.32],[.09,1.44],[.02,1.45]],0,.19,.62,5925436,{seg:10}),i.box(0,1.08,.285,.18,.14,.05,4608815,{faces:`tbsew`});for(let e of[-.11,.11])i.box(e,1.1,-.128,.035,.34,.035,4608815,{faces:`tbnew`})}else i.ball(0,1.68,.025,.137,2890272,{sy:1.08,seg:12}),i.ball(0,1.745,.165,.055,2890272,{seg:7}),i.add(new xl(.05,.34,7),rb().makeRotationX(Math.PI-.35).setPosition(0,1.565,.215),2890272),i.cyl(0,1.715,.15,.04,.04,.03,s,{seg:7}),i.bone=Q.chest,i.add(new bl(.1,.075,.09,10,1,!0,Math.PI*1.15,Math.PI*1.7),rb().setPosition(0,1.5,.005),s),i.box(0,1,-.115,.012,.42,.012,c.dark,{faces:`new`}),i.bone=Q.hips,ib(i,[[.255,.56],[.26,.575],[.228,.8],[.205,.92],[u*1.1,1.05]],0,.012,.74,s,{seg:12}),ib(i,[[u*1.08,1.05],[.2,.92],[.222,.8],[.25,.56]],0,.012,.74,c.dark,{seg:12});i.bone=Q.chest,t!==2&&i.box(0,1.25,t===1?.186:.142,.24,.05,.012,0xffffff,{faces:`s`,glow:.35}),i.bone=Q.bag,i.add(new yl(.14,.26,4,9),rb().makeRotationZ(Math.PI/2-.35).setPosition(.02,1.14,.27),3814440),i.box(0,1,.405,.12,.2,.014,0xf5d060,{faces:`s`,glow:.35})}else if(o){f(0,1.645,.2,.085,8042720,-.115,{glow:.3,d:.06}),i.add(new eu(.158,12,7,0,Math.PI*2,0,Math.PI*.56),rb().makeScale(1,1.05,1.08).setPosition(0,1.68,.012),1450044),i.cyl(0,1.69,.004,.163,.161,.035,0xf0f4ff,{glow:.25,seg:12}),i.bone=Q.chest,ib(i,[[u*1.1,1.03],[d*1.08,1.3],[d*.98,1.42],[d*.65,1.46]],0,0,.76,1120304,{seg:12});for(let e of[1.1,1.22])ib(i,[[u*1.13+(e-1.1)*.24,e],[u*1.16+(e-1.1)*.24,e+.04]],0,0,.79,e<1.2?0xd8f04a:0xeef4ff,{glow:.5,seg:12});i.box(0,1.32,.17,.26,.07,.012,0xffffff,{faces:`s`,glow:.5}),i.box(.09,1.34,-.175,.05,.06,.01,0xf0d060,{faces:`n`,glow:.4})}else{f(0,1.61,.075,.02,3811874,-.125),f(0,1.623,.026,.045,c.skin,-.137);for(let e of[-.045,.045])f(e,1.657,.022,.024,1053210,-.119),f(e,1.689,.045,.01,3811874,-.119);i.cyl(0,1.7,0,.134,.136,.05,1843504,{seg:12}),i.cyl(0,1.75,-.012,.14,.175,.045,2897488,{seg:12}),i.cyl(0,1.795,-.012,.175,.13,.025,2897488,{seg:12}),i.add(new bl(.15,.15,.014,12),rb().makeRotationX(.2).setPosition(0,1.695,-.06),1053210),f(0,1.735,.04,.045,0xf0c850,-.158,{glow:.4}),i.bone=Q.chest,i.box(0,1.12,-.142,.045,.3,.014,1843504,{faces:`tbnew`}),i.box(0,1.41,-.115,.06,.05,.05,1843504,{faces:`tbnew`}),i.box(.1,1.3,-.14,.05,.055,.012,0xf0c850,{faces:`tbnew`,glow:.4});for(let e of[-1,1])i.box(e*.17,1.425,0,.09,.02,.12,2897488,{faces:`tnsew`});i.box(-.16,.93,.02,.05,.12,.08,1053210),i.box(0,1.27,.143,.17,.055,.01,2897488,{faces:`s`})}a||(i.bone=Q.faR,i.cyl(.235,.72,0,.022,.022,.18,1711138),i.cyl(.235,.66,0,.042,.024,.07,1711138),i.cyl(.235,.652,0,.036,.036,.012,0xfff4d0,{glow:2}));let p=i.buildSkinned();return p.boundingSphere=new co(new z(0,.9,0),1.5),p.userData.shared=!0,nb.set(n,p),p}var sb=[1,1.07,.93,1.02],cb=new z(0,.15,-.12),lb=new z,ub=new z,db=new z,fb=new gn,pb=new gn,mb=new br,hb=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),gb=class{role;seat;root=new pi;mesh;bones=[];u;cur=new Float32Array(20);want=new Float32Array(20);phase=Math.random()*6;t=Math.random()*10;first=!0;armW=0;bagW=0;scale;stepped=!1;constructor(e,t=0){this.role=e,this.seat=t;let n=ob(e,e===`crew`?t%4:t%2),{material:r,u:i}=c3(e===`crew`?b6[t%4]:9480408,e===`crew`?.55:.4);this.u=i,this.mesh=new oc(n,r),this.mesh.name=e+t,E6.forEach(([e,t,n,r])=>{let i=new sc;if(e>=0){let a=E6[e];i.position.set(t-a[1],n-a[2],r-a[3]),this.bones[e].add(i)}else i.position.set(t,n,r),this.mesh.add(i);this.bones.push(i)}),this.mesh.updateMatrixWorld(!0),this.mesh.bind(new dc(this.bones)),this.mesh.boundingSphere=n.boundingSphere.clone(),this.scale=e===`crew`?sb[t%4]:e===`police`?1.05:1.02,this.root.scale.setScalar(this.scale),this.root.add(this.mesh)}rim(e,t){this.u.uRim.value.setHex(e).multiplyScalar(t)}dim(e){this.u.uDim.value=e}get top(){return(this.bones[0].position.y+.95)*this.scale}animate(e,t,n,r=!1,i=0){this.t+=e;let a=this.want;a.fill(0);let o=this.t,s=Math.min(1,Math.max(0,(n-1.9)/1.6)),c=Math.min(1,n/1.3),l=Math.floor(this.phase/Math.PI);this.phase+=e*(n/(.72+.4*s))*Math.PI*(n>.05),this.stepped=n>.2&&Math.floor(this.phase/Math.PI)!==l;let u=Math.sin(this.phase),d=Math.cos(this.phase),f=(.42+.3*s)*c;a[5]=-u*f*.9,a[7]=u*f*.9;let p=this.role===`crew`&&this.seat%4==3?.17:.09;switch(a[6]=-p,a[8]=p,a[9]=.18+s*1.2+.1*c,a[10]=a[9],a[11]=u*f,a[12]=-u*f,a[13]=-(.08+Math.max(0,d)*(.75+s*.6))*c,a[14]=-(.08+Math.max(0,-d)*(.75+s*.6))*c,a[0]=c*.018*(1-Math.cos(this.phase*2)),a[2]=-.04*c-.22*s+Math.sin(o*1.6)*.012,a[15]=-u*.12*c,a[3]=.02*Math.sin(o*.9),t===`idle`&&n<.1&&(a[4]=Math.sin(o*.45)*.35),r&&(a[0]+=.3,a[2]-=.5,a[3]=.42,a[11]+=.95,a[12]+=.95,a[13]-=1.45,a[14]-=1.45,a[9]+=.6,a[10]+=.6),this.role!==`crew`&&t!==`down`&&(a[7]=.42+.05*u*c,a[8]=.12,a[10]=.92),t){case`using`:a[2]=-.16+(r?-.3:0),a[3]=-.22,a[5]=1+Math.sin(o*7)*.07,a[7]=1.05+Math.sin(o*7+2)*.09,a[6]=.12,a[8]=-.12,a[9]=.55+Math.sin(o*9)*.08,a[10]=.5+Math.sin(o*8)*.1;break;case`handsup`:a[5]=2.75+.05*Math.sin(o*5),a[7]=2.75+.05*Math.sin(o*5+1),a[6]=-.35,a[8]=.35,a[9]=.35,a[10]=.35,a[3]=-.15,a[4]=0;break;case`cuffed`:a[0]=.43,a[11]=0,a[12]=0,a[13]=-1.55,a[14]=-1.55,a[2]=-.22,a[3]=-.45+.03*Math.sin(o),a[4]=0,a[5]=-.55,a[7]=-.55,a[6]=.22,a[8]=-.22,a[9]=.25,a[10]=.25;break;case`down`:a[0]=.79,a[1]=-1.5,a[2]=0,a[3]=.05,a[4]=1,a[5]=2.4,a[6]=-.5,a[7]=.25,a[8]=.5,a[9]=.6,a[10]=.4,a[11]=.1,a[12]=.35,a[13]=-.1,a[14]=-.7;break;case`alert`:a[4]=Math.sin(o*1.9)*.55,a[7]=1.05,a[10]=.4,a[2]=-.08;break;case`chase`:a[7]=1.25,a[10]=.25,a[5]=-u*f*1.2;break;case`seated`:a[0]=.4,a[11]=1.5,a[12]=1.5,a[13]=-1.5,a[14]=-1.5,a[5]=.5,a[7]=.5,a[9]=.6,a[10]=.6}let m=this.cur,h=t===`down`?6:14;for(let t=0;t<20;t++)m[t]=this.first?a[t]:hb(m[t],a[t],h,e);this.first=!1,this.bagW=hb(this.bagW,i>0?.75+.13*i:1e-4,8,e),this.armW=0,this.mesh.position.set(0,0,0),this.mesh.rotation.set(0,0,0),this.applyCurrent()}applyCurrent(){let e=this.cur,t=this.bones;t[Q.hips].position.set(0,S6-e[0],0),t[Q.hips].rotation.set(e[1],0,0),t[Q.chest].rotation.set(e[2],e[15],0),t[Q.head].rotation.set(e[3],e[4],0,`YXZ`),t[Q.uaL].rotation.set(e[5],0,e[6]),t[Q.uaR].rotation.set(e[7],0,e[8]),t[Q.faL].rotation.set(e[9],0,0),t[Q.faR].rotation.set(e[10],0,0),t[Q.thL].rotation.set(e[11],0,0),t[Q.thR].rotation.set(e[12],0,0),t[Q.shL].rotation.set(e[13],0,0),t[Q.shR].rotation.set(e[14],0,0),t[Q.bag].scale.setScalar(Math.max(1e-4,this.bagW))}applyPose(e,t,n=0,r=0){let i=e.head,a=this.bones;if(i.length<7)return;let o=(i[1]-r)/1.65;o>this.scale&&o<1.35&&(this.scale=o,this.root.scale.setScalar(o));let s=this.scale;fb.set(i[3],i[4],i[5],i[6]),fb.lengthSq()<.1&&fb.identity(),fb.normalize(),mb.setFromQuaternion(fb,`YXZ`);let c=mb.y,l=lb.copy(cb).multiplyScalar(-s).applyQuaternion(fb).add(ub.set(i[0],i[1],i[2])),u=this.root,d=this.first||u.position.distanceToSquared(db.set(l.x,r,l.z))>1.5,f=c-u.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f)),u.rotation.y=d?c:u.rotation.y+Math.sign(f)*Math.max(Math.abs(f)-.85,0)+(f-Math.sign(f)*Math.max(Math.abs(f)-.85,0))*(1-Math.exp(-3*t));let p=u.position.x,m=u.position.z;u.position.set(l.x,r,l.z);let h=d||t<=0?0:Math.min(3.5,Math.hypot(l.x-p,l.z-m)/t);this.cur[17]=hb(this.cur[17],h,6,t),this.first=!1;let g=this.cur[17],_=hn.clamp((1.5*s+r-l.y)/s,-.12,.85),v=hn.clamp(_*.9,0,.75),y=Math.max(.3,S6-_*.8);this.phase+=g/.72*t*Math.PI;let b=Math.min(1,g/1.3)*.42,x=Math.sin(this.phase),S=Math.cos(this.phase),C=-Math.sin(v)*.46;a[Q.hips].position.set(0,l.y/s-r/s-Math.cos(v)*.46-.12,-C),a[Q.hips].rotation.set(0,0,0),a[Q.chest].rotation.set(-v,0,0);let w=Math.min(.898,Math.max(.25,Math.min(y,a[Q.hips].position.y)-.02)),T=Math.PI-Math.acos(hn.clamp((.4082-w*w)/(2*w6*T6),-1,1)),E=Math.acos(hn.clamp((w6*w6+w*w-T6*T6)/(2*w6*w),-1,1));a[Q.thL].rotation.set(E+x*b,0,0),a[Q.thR].rotation.set(E-x*b,0,0),a[Q.shL].rotation.set(-T-Math.max(0,S)*b*1.6,0,0),a[Q.shR].rotation.set(-T-Math.max(0,-S)*b*1.6,0,0),pb.setFromEuler(mb.set(v,0,0)),a[Q.head].quaternion.copy(pb).multiply(pb.setFromAxisAngle(db.set(0,1,0),-u.rotation.y)).multiply(fb),a[Q.bag].scale.setScalar(Math.max(1e-4,this.bagW=hb(this.bagW,n>0?.75+.13*n:1e-4,8,t))),this.arm(Q.uaL,Q.faL,-1,e.left,v,x*b),this.arm(Q.uaR,Q.faR,1,e.right,v,-x*b)}arm(e,t,n,r,i,a){let o=this.bones[e],s=this.bones[t];if(!r||r.length<3){o.rotation.set(-a,0,n*.1),s.rotation.set(.25,0,0);return}let c=this.root,l=this.bones[0],u=this.bones[1];lb.set(r[0],r[1],r[2]).sub(c.position).applyAxisAngle(db.set(0,1,0),-c.rotation.y).divideScalar(this.scale).sub(l.position).sub(u.position).applyAxisAngle(db.set(1,0,0),i).sub(o.position);let d=Math.min(.546,Math.max(.12,lb.length()));lb.normalize();let f=Math.acos(hn.clamp((eb*eb+d*d-tb*tb)/(2*eb*d),-1,1)),p=Math.PI-Math.acos(hn.clamp((.15130000000000002-d*d)/(2*eb*tb),-1,1));ub.set(n*.5,-1,.45),ub.addScaledVector(lb,-ub.dot(lb)).normalize(),db.copy(lb).multiplyScalar(Math.cos(f)).addScaledVector(ub,Math.sin(f));let m=db.negate(),h=ub.crossVectors(m,lb).normalize(),g=lb.crossVectors(h,m).normalize();_b.makeBasis(h,m,g),o.quaternion.setFromRotationMatrix(_b),s.rotation.set(-p,0,0)}dispose(){this.root.removeFromParent(),this.mesh.material.dispose(),this.mesh.skeleton.dispose()}},_b=new V,vb=class extends gb{constructor(e){super(`crew`,e??0)}setPose(e,t,n=0){this.applyPose(e,t,0,n)}},yb=new z(0,1,0),bb=new z(1,1,1);function xb(){let e=new o3,t=d3-.03;e.powered=0,e.box(.485,.01,0,.97,t,.05,0xb08058,{faces:`tnsew`,low:9068352});for(let t of[1,-1]){for(let[n,r]of[[.18,.62],[1.2,.8]])e.box(.485,n,t*.03,.6699999999999999,r,.014,0x9a6c48,{faces:`tbnsew`});e.box(.88,.98,t*.032,.05,.2,.012,0xd8b060,{faces:`tbnsew`}),e.box(.84,1.06,t*.075,.13,.025,.025,0xe8c070,{faces:`tbnsew`,glow:.1}),e.box(.485,.03,t*.03,.9099999999999999,.12,.012,0xc8a050,{faces:`tbnsew`})}return e.build()}function Sb(){let e=new o3,t=d3-.06;e.powered=0;for(let n of[.03,.87])e.box(n,.01,0,.07,t,.05,0xc4ccd8);for(let n of[.01,t-.09,1])e.box(.45,n,0,.8,n===1?.06:.1,.045,0xc4ccd8,{faces:`tbns`});e.box(.45,.1,0,.8,t-.18,.025,9417924,{faces:`ns`,low:6061200,glow:.08});for(let t of[1,-1])e.box(.85,.85,t*.06,.03,.4,.03,0xe8c070,{faces:`tbnsew`,glow:.1});return e.build()}function Cb(){let e=new o3,t=d3-.03,n=1.12;e.powered=0,e.box(.49,.01,-.08,.98,t,.2,0x9aa6b6,{faces:`tbnsew`,low:7108744}),e.box(.49,.08,.03,.84,t-.14,.03,0xaeb9c8,{faces:`tbsew`,low:8227482});let r=(t,r,i,a,o=24)=>e.add(new bl(t,t,r,o),new V().makeRotationX(Math.PI/2).setPosition(.49,n,i),a);r(.42,.05,.06,8227482),r(.36,.05,.08,0xc2ccd8),r(.07,.16,.14,0xd0a452,10),e.add(new tu(.22,.02,6,20),new V().makeTranslation(.49,n,.19),0xe0b860);for(let t=0;t<5;t++)e.add(new bl(.013,.013,.22,5),new V().makeRotationZ(t*Math.PI*.4).multiply(new V().makeTranslation(0,.11,0)).premultiply(new V().makeTranslation(.49,n,.19)),0xe0b860);for(let t=0;t<12;t++){let r=t/12*Math.PI*2;e.add(new eu(.022,6,4),new V().makeTranslation(.49+Math.cos(r)*.39,n+Math.sin(r)*.39,.085),5990003)}for(let t=0;t<4;t++)for(let n of[0,1])e.add(new bl(.035,.035,.06,8),new V().makeRotationZ(Math.PI/2).setPosition(.98*n+0,.35+t*.5,-.08),0xd8dee8);return e.build()}var wb=class{root=new pi;sets=[];open=new Map;m=new V;a=new V;q=new gn;p=new z;hidden=new Set;constructor(e){let t=[...e.doors.values()],{material:n}=c3(9480408,.12),r=(e,t)=>{if(!e.length)return;let r=new bc(t(),n,e.length);r.frustumCulled=!1,r.name=`doors`;let i=new H;e.forEach((e,t)=>r.setColorAt(t,e.item.kind===`vault`||e.glass?i.setHex(0xffffff):e.item.card?i.setRGB(.4,1,2.6):e.outer?i.setRGB(.3,1.25,2.3):i.setHex(0xffffff))),this.sets.push({mesh:r,list:e}),this.root.add(r)};r(t.filter(e=>e.item.kind===`vault`),Cb),r(t.filter(e=>e.glass&&e.item.kind!==`vault`),Sb),r(t.filter(e=>!e.glass&&e.item.kind!==`vault`),xb);for(let e of this.sets)e.list.forEach((t,n)=>this.place(e.mesh,n,t,0))}place(e,t,n,r){let i=(n.alongX?0:Math.PI/2)+(n.off<0?Math.PI:0),a=n.glass?.45:.485;this.m.compose(this.p.set(n.cx,0,n.cz),this.q.setFromAxisAngle(yb,i),bb),this.a.compose(this.p.set(-a,0,Math.abs(n.off)),this.q.setFromAxisAngle(yb,(n.item.kind===`vault`?1.42:1.5)*r),bb),this.hidden.has(n.item.id)&&this.a.makeScale(0,0,0),e.setMatrixAt(t,this.m.multiply(this.a)),e.instanceMatrix.needsUpdate=!0}refresh(){for(let e of this.sets)e.list.forEach((t,n)=>{let r=this.open.get(t.item.id)??0;this.place(e.mesh,n,t,r)})}update(e,t){for(let n of this.sets)for(let r=0;r<n.list.length;r++){let i=n.list[r],a=+!!t(i.item.id),o=this.open.get(i.item.id)??0;if(o===a)continue;let s=i.item.kind===`vault`?.7:3,c=Math.abs(a-o)<e*s?a:o+Math.sign(a-o)*e*s;this.open.set(i.item.id,c),this.place(n.mesh,r,i,c*c*(3-2*c))}}};function Tb(){let e=new o3;e.powered=0;let t=new V().makeRotationX(-.32);return e.add(new vl(.13,.13,.32),t.clone().multiply(new V().makeTranslation(0,0,-.08)),0xd8dde8),e.add(new vl(.16,.02,.38),t.clone().multiply(new V().makeTranslation(0,.075,-.1)),0xf0f2f8),e.add(new bl(.05,.055,.06,12),t.clone().multiply(new V().makeRotationX(Math.PI/2)).multiply(new V().makeTranslation(0,-.26,0)),1316380),e.add(new bl(.034,.034,.01,12),t.clone().multiply(new V().makeRotationX(Math.PI/2)).multiply(new V().makeTranslation(0,-.295,0)),6328512,{glow:.7}),e.cyl(0,.05,0,.025,.025,.16,5857914),e.ball(0,.02,0,.05,5857914,{seg:7}),e.build()}var Eb=class{mesh=null;range=new Map;gone=new Set;orig=null;constructor(e,t){let n=x3(e),r=new o3;r.powered=0;for(let i of e.items)if(i.kind===`loot`||i.kind===`keycard`){let e=n.mount(i),a=r.count,o=t?1.35:1;if(this.shape(r,i),o!==1)for(let e=a*3;e<r.pos.length;e++)r.pos[e]*=o;let s=e.pos.y,c=e.pos.x,l=e.pos.z;e.on===`wall`&&(c+=Math.sin(e.rot)*.17,l+=Math.cos(e.rot)*.17),r.moveFrom(a,c,s,l,e.rot),this.range.set(i.id,[a,r.count])}r.count&&(this.mesh=new Ss(r.build(),c3(0xffe0a0,.5).material),this.mesh.name=`loot`,this.orig=this.mesh.geometry.attributes.position.array.slice())}shape(e,t){let n=(t.id+` `+t.name).toLowerCase(),r=0xffc840;if(t.kind===`keycard`){e.box(0,.012,0,.2,.012,.13,5298431,{glow:.7}),e.box(0,.025,.03,.2,.002,.025,1318956,{faces:`t`}),e.box(-.05,.025,-.02,.05,.002,.04,0xffffff,{faces:`t`,glow:.5});return}let i=(t=.05)=>{e.box(0,0,0,.34,t,.26,3809334),e.box(0,t,0,.3,.012,.22,6957642)};if(/gold bar|bullion/.test(n))for(let[t,n,i]of[[-.12,0,0],[.02,0,0],[.16,0,0],[-.05,.07,0],[.09,.07,0],[.02,.14,0]])e.box(t,n,i,.12,.066,.3,r,{glow:.28,low:0xc88a20});else if(/diamond ring|ring/.test(n)){i();for(let t of[-.1,0,.1])e.add(new tu(.032,.008,5,12),new V().makeTranslation(t,.1,0),r,{glow:.3}),e.add(new wl(.026),new V().makeTranslation(t,.15,0),0xd8f6ff,{glow:.8})}else if(/watch/.test(n)){i();for(let t of[-.1,0,.1])e.cyl(t,.06,0,.034,.034,.075,2759200),e.add(new bl(.036,.036,.02,12),new V().makeRotationX(Math.PI/2).setPosition(t,.1,.045),r,{glow:.35}),e.add(new bl(.026,.026,.02,12),new V().makeRotationX(Math.PI/2).setPosition(t,.1,.049),0xfaf6ea,{glow:.4})}else if(/pearl|necklace/.test(n)){i(),e.cyl(0,.06,-.03,.09,.05,.2,3809334);for(let t=0;t<14;t++){let n=t/14*Math.PI*2;e.ball(Math.sin(n)*.075,.14-Math.cos(n)*.05,.045+Math.cos(n)*.035,.017,0xfff4e8,{glow:.45,seg:5})}}else if(/emerald|stone|diamond|gem|jewel/.test(n)){let t=/vesper|diamond/.test(n),r=/emerald/.test(n)?5304464:0xc8f4ff;if(i(),t)e.add(new bl(.09,.055,.045,8),new V().makeTranslation(0,.24,0),r,{glow:.75}),e.add(new bl(0,.09,.11,8).rotateX(Math.PI),new V().makeTranslation(0,.163,0),8442111,{glow:.55});else for(let t=0;t<7;t++)e.add(new wl(.036),new V().makeRotationY(t).setPosition((t%4-1.5)*.07,.1,(t>>2)*.09-.045),t%3?r:0xffffff,{glow:.65})}else if(/bond|paper/.test(n)){for(let t=0;t<3;t++)e.box(-.1+t*.1,0,t%2*.06,.2,.05+t*.02,.28,0xf0e8cc,{rot:t*.25,glow:.1});e.box(.1,.09,0,.21,.012,.05,3840608,{rot:.5,glow:.3})}else if(/coin/.test(n))for(let t=0;t<7;t++)e.cyl(-.12+t%4*.08,0,(t>>2)*.09-.03,.036,.036,.04+.02*(t*3%5),r,{glow:.3,seg:10});else if(/crown/.test(n)){i(),e.add(new bl(.1,.085,.07,12,1,!1),new V().makeTranslation(0,.1,0),0xe0e8f4,{glow:.3});for(let t=0;t<7;t++){let n=t/7*Math.PI*2;e.add(new xl(.026,.1,4),new V().makeTranslation(Math.sin(n)*.092,.18,Math.cos(n)*.092),0xe0e8f4,{glow:.3}),e.ball(Math.sin(n)*.096,.24,Math.cos(n)*.096,.013,0xff6a80,{glow:.8,seg:5})}}else if(/bust|statue/.test(n)){let t=0xc88a50;e.box(0,0,0,.2,.05,.16,3352095),e.cyl(0,.05,0,.05,.05,.07,t),e.ball(0,.17,0,.13,t,{sy:.6}),e.cyl(0,.2,0,.05,.045,.1,t),e.ball(0,.37,0,.085,t,{sy:1.25,glow:.08}),e.box(0,.34,.08,.025,.045,.03,t)}else if(/vase/.test(n))e.add(new Cl([[.05,0],[.07,.02],[.13,.17],[.12,.27],[.05,.37],[.045,.42],[.075,.46]].map(([e,t])=>new R(e,t)),14),null,6990056,{glow:.15}),e.add(new tu(.128,.012,5,16),new V().makeRotationX(Math.PI/2).setPosition(0,.2,0),0xffffff,{glow:.2});else if(/painting|sketch|oil|art/.test(n)){let t=/sketch/.test(n),i=e.count;e.box(0,.02,0,.56,.46,.05,r,{faces:`tbnsew`,glow:.12}),e.box(0,.07,.006,.46,.36,.05,t?0xeadfc4:2775160,{faces:`s`,glow:.25,low:t?0xeadfc4:0xe08a50}),e.box(.07,.25,.01,.1,.1,.05,t?6969928:0xffe0a0,{faces:`s`,glow:.3}),e.box(-.1,.1,.01,.12,.18,.05,t?9075300:1585212,{faces:`s`,glow:.1}),e.moveFrom(i,0,0,-.04)}else if(/clock/.test(n))e.box(0,0,0,.28,.05,.16,r,{glow:.15}),e.box(0,.05,0,.2,.26,.12,r,{glow:.2,low:0xb07820}),e.add(new bl(.075,.075,.02,14),new V().makeRotationX(Math.PI/2).setPosition(0,.2,.065),0xfaf6ea,{glow:.4}),e.ball(0,.35,0,.05,r,{glow:.2});else if(/violin/.test(n)){let t=e.count;e.ball(0,.1,0,.11,0xb8602c,{sy:.9}),e.ball(0,.25,0,.085,0xb8602c,{sy:.9}),e.box(0,.28,0,.035,.28,.03,2890260);for(let n=t*3;n<e.pos.length;n+=3)e.pos[n+1]<.36&&(e.pos[n+2]*=.35);e.box(0,0,.045,.012,.5,.01,0xf0e8d0,{faces:`nsew`})}else{/box|safe/.test(n)&&(e.box(0,0,0,.36,.13,.26,5929576,{low:3824200}),e.box(0,.13,-.13,.36,.2,.02,4876888));let t=/box|safe/.test(n)?.1:0;for(let n=0;n<6;n++){let r=(n%3-1)*.11,i=n<3?-.06:.07,a=.05+.02*(n*7%3);e.box(r,t,i,.095,a,.11,9099408,{glow:.18,low:5941352}),e.box(r,t,i,.097,a+.002,.03,0xf4efd8,{glow:.2})}}}setGone(e,t){let n=this.range.get(e);if(!n||!this.mesh||!this.orig||t===this.gone.has(e))return;t?this.gone.add(e):this.gone.delete(e);let r=this.mesh.geometry.attributes.position,i=r.array;t?i.fill(0,n[0]*3,n[1]*3):i.set(this.orig.subarray(n[0]*3,n[1]*3),n[0]*3),r.needsUpdate=!0}};function e8(e,t,n,r,i,a,o){let s=Math.floor(n),c=Math.floor(r),l=i>0?1:-1,u=a>0?1:-1,d=i?Math.abs(1/i):1/0,f=a?Math.abs(1/a):1/0,p=i?(i>0?s+1-n:n-s)*d:1/0,m=a?(a>0?c+1-r:r-c)*f:1/0,h=0;for(;h<o;){if(p<m?(h=p,s+=l,p+=d):(h=m,c+=u,m+=f),h>=o)return o;if(e.mass(s,c)||e.doors.size&&e.inside(s,c)&&e.doors.has(e.key(s,c))&&t(e.key(s,c)))return h}return o}var t8=26,n8=class{grid;max;mesh;pos;col;inf;n=0;g;constructor(e,t,n=.035,r=1){this.grid=e,this.max=t;let i=t*27*2;this.pos=new Float32Array(i*3),this.col=new Float32Array(i*3),this.inf=new Float32Array(i*4),this.g=new yo;for(let[e,t,n]of[[`position`,this.pos,3],[`aCol`,this.col,3],[`aInf`,this.inf,4]]){let r=new no(t,n);r.setUsage(bt),this.g.setAttribute(e,r)}let a=[];for(let e=0;e<t;e++)for(let t=0;t<t8;t++){let n=(e*27+t)*2;a.push(n,n+1,n+2,n+1,n+3,n+2)}this.g.setIndex(a),this.mesh=new Ss(this.g,new lu({transparent:!0,depthWrite:!1,side:2,uniforms:{uS:{value:r}},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`attribute vec3 aCol; attribute vec4 aInf; varying vec3 vC; varying vec4 vI; void main(){ vC=aCol; vI=aInf; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uS; varying vec3 vC; varying vec4 vI; // metres from the eye, side -1..1, length of this ray, half angle
        void main(){ float side=abs(vI.y); float edge=1.-smoothstep(.04,.09,(1.-side)*vI.w*vI.x); float far=vI.z-vI.x; float rim=1.-smoothstep(.05,.13,far);
        float a=.17+.26*exp(-vI.x*.32); a=max(a,max(edge,rim)*.6); a*=smoothstep(.1,.5,vI.x);
        gl_FragColor=vec4(vC,min(a*uS,.85)); 
        #include <colorspace_fragment>
        }`})),this.mesh.position.y=n,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.name=`cones`}begin(){this.n=0}add(e,t,n,r,i,a,o,s,c){if(this.n>=this.max)return;let l=this.n*27*2*3,u=this.n++*27*2*4,{pos:d,col:f,inf:p}=this;for(let m=0;m<=t8;m++){let h=m/t8*2-1,g=n+h*r/2,_=Math.cos(g),v=Math.sin(g),y=e8(this.grid,c,e,t,_,v,i);d[l]=e+_*.05,d[l+2]=t+v*.05,d[l+3]=e+_*y,d[l+5]=t+v*y;for(let e of[l,l+3])f[e]=a,f[e+1]=o,f[e+2]=s;p[u]=.05,p[u+4]=y,p[u+1]=p[u+5]=h,p[u+2]=p[u+6]=y,p[u+3]=p[u+7]=r/2,l+=6,u+=8}}end(){this.g.setDrawRange(0,this.n*t8*6),this.mesh.visible=this.n>0;for(let e in this.g.attributes)this.g.attributes[e].needsUpdate=!0}},r8={none:63,q:40,bang:41,use:42,wait:43,signal:44,escape:45,zap:46,eye:47,camera:48,hold:49,loot:50,down:51},i8=null,a8=class{max;mesh;a;b;c;n=0;g;tmp=new H;constructor(e,t){this.max=e;let n=this.g=new wd;n.setAttribute(`position`,new U([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.a=new Float32Array(e*4),this.b=new Float32Array(e*4),this.c=new Float32Array(e*4);for(let[e,t]of[[`iPos`,this.a],[`iCol`,this.b],[`iDat`,this.c]]){let r=new fc(t,4);r.setUsage(bt),n.setAttribute(e,r)}this.mesh=new Ss(n,new lu({transparent:!0,depthWrite:!1,depthTest:!t,uniforms:{uMap:{value:function(){if(i8)return i8;let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`);t.fillStyle=t.strokeStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineCap=t.lineJoin=`round`;let n=(e,n)=>{t.save(),t.translate(e%8*128+64,Math.floor(e/8)*128+64),n(),t.restore()},r=(e,r,i)=>n(e,()=>{t.font=`800 ${i}px system-ui, sans-serif`,t.fillText(r,0,5)});for(let e=1;e<40;e++)r(e,String(e),e<10?86:66);return r(40,`?`,94),r(41,`!`,98),n(42,()=>{t.lineWidth=11,t.beginPath(),t.arc(-14,0,17,0,7),t.moveTo(4,0),t.lineTo(40,0),t.moveTo(38,0),t.lineTo(38,18),t.moveTo(22,0),t.lineTo(22,13),t.stroke()}),n(43,()=>{t.lineWidth=9,t.beginPath(),t.arc(0,0,30,0,7),t.moveTo(0,-17),t.lineTo(0,0),t.lineTo(13,9),t.stroke()}),n(44,()=>{t.lineWidth=9,t.beginPath(),t.arc(0,18,6,0,7),t.fill();for(let e of[22,40])t.beginPath(),t.arc(0,18,e,-2.35,-.8),t.stroke()}),n(45,()=>{t.lineWidth=11,t.beginPath(),t.moveTo(-32,0),t.lineTo(26,0),t.moveTo(6,-22),t.lineTo(30,0),t.lineTo(6,22),t.stroke()}),n(46,()=>{t.beginPath(),t.moveTo(10,-38),t.lineTo(-22,6),t.lineTo(-2,6),t.lineTo(-10,38),t.lineTo(24,-8),t.lineTo(4,-8),t.closePath(),t.fill()}),n(47,()=>{t.lineWidth=8,t.beginPath(),t.moveTo(-40,0),t.quadraticCurveTo(0,-38,40,0),t.quadraticCurveTo(0,38,-40,0),t.stroke(),t.beginPath(),t.arc(0,0,11,0,7),t.fill()}),n(48,()=>{t.fillRect(-32,-18,42,34),t.beginPath(),t.moveTo(14,-4),t.lineTo(34,-18),t.lineTo(34,16),t.lineTo(14,4),t.fill()}),n(49,()=>{t.fillRect(-20,-26,14,52),t.fillRect(8,-26,14,52)}),n(50,()=>{t.font=`800 88px system-ui, sans-serif`,t.fillText(`$`,0,5)}),n(51,()=>{t.lineWidth=13,t.beginPath(),t.moveTo(-22,-22),t.lineTo(22,22),t.moveTo(22,-22),t.lineTo(-22,22),t.stroke()}),i8=new ml(e),i8.anisotropy=4,i8.flipY=!1,i8}()}},side:2,vertexShader:`attribute vec4 iPos, iCol, iDat; varying vec2 vP; varying vec4 vC; varying vec4 vD;
        void main(){ vP=position.xy; vC=iCol; vD=iDat; vec4 w=modelMatrix*vec4(iPos.xyz,1.); float k=length(modelMatrix[0].xyz)*iPos.w;
          vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
          if(iDat.z>.5){ vec3 up=normalize(modelMatrix[1].xyz); right=normalize(right-up*dot(right,up)); vec3 f=cross(up,right); w.xyz+=(right*position.x+f*position.y)*k; gl_Position=projectionMatrix*viewMatrix*w; }
          else { vec4 v=viewMatrix*w; v.xy+=position.xy*k; gl_Position=projectionMatrix*v; } }`,fragmentShader:`uniform sampler2D uMap; varying vec2 vP; varying vec4 vC; varying vec4 vD; // vD: glyph, fill, flat, filled disc
        void main(){ float r=length(vP); if(r>1.) discard; float aa=fwidth(r)+.001;
          float ang=atan(vP.x,vP.y)/6.2831853; ang=ang<0.?ang+1.:ang;
          float ring=smoothstep(.74-aa,.74,r)*(1.-smoothstep(.97-aa,.97,r)), on=step(ang,vD.y);
          float cell=floor(vD.x+.5); vec2 uv=(vec2(mod(cell,8.),floor(cell/8.))+vec2(vP.x*.5+.5,.5-vP.y*.5)*1.)/8.;
          float gl=texture2D(uMap,uv).a*step(r,.72);
          vec3 disc=mix(vec3(.015,.02,.04),vC.rgb,vD.w), ink=mix(vec3(1.),vec3(.02,.02,.04),vD.w);
          vec3 c=mix(disc,mix(vec3(.09,.1,.14),vC.rgb,on),ring); c=mix(c,ink,gl);
          float a=mix(.72,.98,max(max(ring*max(on,.55),gl),vD.w*.95))*(1.-smoothstep(1.-aa*1.5,1.,r));
          gl_FragColor=vec4(c,a*vC.a);
          #include <colorspace_fragment>
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t?20:8,this.mesh.name=`badges`,n.instanceCount=0}begin(){this.n=0}add(e,t,n,r,i,a,o=1,s=1,c=!1,l=!1){if(this.n>=this.max)return;let u=this.n++*4;this.tmp.setHex(i),this.a[u]=e,this.a[u+1]=t,this.a[u+2]=n,this.a[u+3]=r,this.b[u]=this.tmp.r,this.b[u+1]=this.tmp.g,this.b[u+2]=this.tmp.b,this.b[u+3]=s,this.c[u]=a,this.c[u+1]=o,this.c[u+2]=+!!c,this.c[u+3]=+!!l}end(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of[`iPos`,`iCol`,`iDat`])this.g.attributes[e].needsUpdate=!0}},o8=class{max;mesh;pos;inf;col;n=0;g=new yo;time={value:0};c=new H;constructor(e,t,n){this.max=e,this.pos=new Float32Array(e*12),this.inf=new Float32Array(e*12),this.col=new Float32Array(e*12);for(let[e,t]of[[`position`,this.pos],[`aInf`,this.inf],[`aCol`,this.col]])this.g.setAttribute(e,new no(t,3).setUsage(bt));let r=[];for(let t=0;t<e;t++)r.push(t*4,t*4+1,t*4+2,t*4+1,t*4+3,t*4+2);this.g.setIndex(r),this.g.setDrawRange(0,0),this.mesh=new Ss(this.g,new lu({transparent:!0,depthWrite:!1,side:2,uniforms:{uT:this.time},polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:`attribute vec3 aInf, aCol; varying vec3 vI, vC; void main(){ vI=aInf; vC=aCol; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:n?`varying vec3 vI, vC; void main(){ vec2 q=vec2((fract(vI.x/(vI.z*4.))-.5)*4.,vI.y); float a=1.-smoothstep(.75,1.,length(q)); if(a<.02) discard; gl_FragColor=vec4(vC,a); 
          #include <colorspace_fragment>
          }`:`uniform float uT; varying vec3 vI, vC; void main(){ float u=fract((vI.x-abs(vI.y)*-.16)*1.6-uT*.9); float a=smoothstep(0.,.08,u)*(1.-smoothstep(.52,.6,u))*(1.-smoothstep(.8,1.,abs(vI.y))); if(a<.02) discard; gl_FragColor=vec4(vC,a*.9*smoothstep(.2,1.,vI.x)); 
          #include <colorspace_fragment>
          }`})),this.mesh.position.y=t,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.name=`ribbon`}clear(){this.n=0,this.g.setDrawRange(0,0),this.mesh.visible=!1}add(e,t,n,r=!1){this.c.setHex(n);let i=0,a=r?e.length:e.length-1;for(let n=0;n<a&&this.n<this.max;n++){let r=e[n],a=e[(n+1)%e.length],o=a.x-r.x,s=a.z-r.z,c=Math.hypot(o,s);if(c<.02)continue;let l=-s/c*t,u=o/c*t,d=this.n++*12;this.pos.set([r.x+l,0,r.z+u,r.x-l,0,r.z-u,a.x+l,0,a.z+u,a.x-l,0,a.z-u],d),this.inf.set([i,1,t,i,-1,t,i+c,1,t,i+c,-1,t],d);for(let e=0;e<4;e++)this.col.set([this.c.r,this.c.g,this.c.b],d+e*3);i+=c}this.g.setDrawRange(0,this.n*6),this.mesh.visible=this.n>0;for(let e in this.g.attributes)this.g.attributes[e].needsUpdate=!0}},s8=class{mesh;n=0;m=new V;constructor(e){let t=new Tl(1,1).rotateX(-Math.PI/2);this.mesh=new bc(t,new lu({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vU; void main(){ float r=length(vU); gl_FragColor=vec4(0.,0.,.02,.55*smoothstep(1.,.15,r)); }`}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,this.mesh.name=`shadows`}begin(){this.n=0}add(e,t,n){this.n<this.mesh.instanceMatrix.count&&this.mesh.setMatrixAt(this.n++,this.m.makeScale(n*2,1,n*2).setPosition(e,.02,t))}end(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.mesh.instanceMatrix.needsUpdate=!0}},c8=class{mesh;m=new V;c=new H;q=new gn;up=new z(0,1,0);p=new z;s=new z;constructor(e){this.mesh=new bc(new vl(1,1,1),new is({fog:!1}),e),this.mesh.frustumCulled=!1,this.mesh.name=`leds`,this.mesh.count=0;for(let t=0;t<e;t++)this.mesh.setColorAt(t,this.c.setHex(0xffffff))}set(e,t,n,r,i,a,o,s,c,l=1){this.mesh.setMatrixAt(e,this.m.compose(this.p.set(t,n,r),this.q.setFromAxisAngle(this.up,s),this.s.set(i,a,o))),this.mesh.setColorAt(e,this.c.setHex(c).multiplyScalar(l)),this.mesh.count=Math.max(this.mesh.count,e+1)}flush(){this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},l8=[0xffb050,0xff7a9a,0xffe070,0xff8a50,0xe0a0ff],u8=0xffd27a,d8=0xff4a40,f8=6080767,p8=7312895;function m8(e){let t=new o3;t.powered=0;let n=0xffffff;return t.cyl(0,0,0,.42,.42,.1,n,{seg:18,glow:.35}),t.add(new Cl([[0,.1],[.25,.1],[.19,.5],[.3,1.05],[.26,1.25],[.1,1.36],[0,1.37]].map(([e,t])=>new R(e,t)),14),null,n,{glow:.12}),t.ball(0,1.6,0,.27,e?0xffe8d8:0xf6f2ea,{seg:12,glow:.12}),t.box(0,1.56,-.24,.32,.1,.08,1711660),e?(t.cyl(0,1.74,0,.29,.34,.12,n,{seg:14,glow:.15}),t.cyl(0,1.72,-.14,.24,.24,.04,1711660,{seg:12})):t.add(new eu(.31,12,6,0,Math.PI*2,0,Math.PI*.45),new V().makeRotationX(.45).setPosition(0,1.62,.03),n,{glow:.15}),t.add(new xl(.13,.24,3),new V().makeRotationX(-Math.PI/2).setPosition(0,.06,-.52),n,{glow:.5}),t.build()}function h8(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new yo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=g8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=g8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function g8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new no(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var _8=.85,v8=1.7,y8=1.3,b8=3.2,x8=3.2,S8=new z(0,2.45,0);function C8(e,t,n=.13,r=2){let i=e.attributes.position,a=e.attributes.normal,o=new Float32Array(i.count*3),s=new H(t),c=new H(`#ffc27a`),l=new H(`#5f7fc4`),u=new z(3.1,1.6,-.6),d=new z,f=new z,p=new z;for(let e=0;e<i.count;e++){d.fromBufferAttribute(i,e),f.fromBufferAttribute(a,e),p.copy(S8).sub(d);let t=p.length();p.divideScalar(t||1);let m=hn.smoothstep(S8.y+.05-d.y,-.25,.75),h=r*(.25+.75*Math.max(0,f.dot(p)))*m/(1+t*t*.42);p.copy(u).sub(d);let g=p.length();p.divideScalar(g||1);let _=.5*Math.max(0,f.dot(p))/(1+g*g*.5)+n;o[e*3]=s.r*(c.r*h+l.r*_),o[e*3+1]=s.g*(c.g*h+l.g*_),o[e*3+2]=s.b*(c.b*h+l.b*_)}return e.setAttribute(`color`,new no(o,3)),e}function w8(e,t,n,r){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`));let a=new ml(i);return a.colorSpace=ht,a.anisotropy=4,r&&(a.wrapS=a.wrapT=Si,a.repeat.set(...r)),a}var T8=7,E8=()=>(T8=T8*16807%0x7fffffff)/0x7fffffff;function ex(e){e.fillStyle=`#4a4540`,e.fillRect(0,0,512,512);for(let t=0;t<16;t++)for(let n=-1;n<8;n++){let r=E8();e.fillStyle=`hsl(${12+r*10} ${34+r*14}% ${36+E8()*15}%)`,e.fillRect(n*64+t%2*32+2,t*32+2,60,28),e.fillStyle=`rgba(0,0,0,.16)`,e.fillRect(n*64+t%2*32+2,t*32+25,60,5)}}function tx(e){for(let t=0;t<8;t++){e.fillStyle=`hsl(26 ${22+E8()*8}% ${32+E8()*12}%)`,e.fillRect(t*64,0,62,512),e.fillStyle=`rgba(0,0,0,.6)`,e.fillRect(t*64+62,0,2,512),e.fillRect(t*64,E8()*500,62,3);for(let n=0;n<9;n++)e.fillStyle=`rgba(0,0,0,.09)`,e.fillRect(t*64+E8()*58,0,1.5,512)}}function nx(e){e.fillStyle=`#a5794a`,e.fillRect(0,0,1024,512);for(let t=0;t<2600;t++)e.fillStyle=E8()>.5?`rgba(70,40,15,.25)`:`rgba(255,220,160,.16)`,e.fillRect(E8()*1024,E8()*512,4,3);e.strokeStyle=`#4d321c`,e.lineWidth=22,e.strokeRect(0,0,1024,512);let t=[],n=(n,r,i,a,o,s,c)=>{e.save(),e.translate(n,r),e.rotate(o),e.fillStyle=`rgba(0,0,0,.35)`,e.fillRect(-i/2+5,-a/2+7,i,a),e.fillStyle=s,e.fillRect(-i/2,-a/2,i,a),c(),e.restore(),t.push([n,r-a/2+12])},r=t=>()=>{e.fillStyle=`#5a6270`,e.fillRect(-52,-62,104,96),e.fillStyle=`#20242e`,e.beginPath(),e.arc(0,-22,24,0,7),e.fill(),e.beginPath(),e.ellipse(0,34,42,30,0,Math.PI,0),e.fill(),e.fillStyle=`#222`,e.font=`700 20px Georgia, serif`,e.textAlign=`center`,e.fillText(t,0,60)};n(140,150,130,160,-.07,`#ece6d4`,r(`NIGHT GUARD`)),n(330,330,130,160,.05,`#ece6d4`,r(`MANAGER`)),n(140,370,130,160,.04,`#ece6d4`,r(`WHO?`)),n(560,190,260,200,-.02,`#dfe7ee`,()=>{e.strokeStyle=`#31557e`,e.lineWidth=5,e.strokeRect(-100,-70,200,140),e.beginPath(),e.moveTo(-20,-70),e.lineTo(-20,10),e.moveTo(-100,10),e.lineTo(40,10),e.moveTo(40,70),e.lineTo(40,-20),e.stroke(),e.strokeStyle=`#c22`,e.lineWidth=7,e.beginPath(),e.arc(70,38,24,0,7),e.stroke()}),n(560,400,200,120,.06,`#f3df79`,()=>{e.fillStyle=`#26221a`,e.font=`700 27px Georgia, serif`,e.textAlign=`center`,e.fillText(`radio check`,0,-8),e.fillText(`every 45 s!`,0,26)}),n(850,150,200,150,.05,`#e9e4d6`,()=>{e.fillStyle=`#26221a`,e.font=`700 26px Georgia, serif`,e.textAlign=`center`,e.fillText(`van leaves`,0,-14),e.fillText(`with or without`,0,18),e.fillText(`you`,0,48)}),n(840,360,190,170,-.05,`#d6dcd0`,()=>{e.fillStyle=`#3a4a3c`;for(let t=0;t<5;t++)for(let n=0;n<4;n++)(t*3+n)%4&&e.fillRect(-80+t*33,-60+n*33,26,26)}),e.strokeStyle=`#d8342b`,e.lineWidth=4,e.beginPath();for(let[n,r]of[[0,3],[3,1],[1,4],[3,5],[5,6],[2,0]])e.moveTo(...t[n]),e.lineTo(...t[r]);e.stroke();for(let n of t)e.fillStyle=`#e8463c`,e.beginPath(),e.arc(n[0],n[1],9,0,7),e.fill();let i=(t,n,r,i,a)=>{e.fillStyle=n,e.fillRect(t,512,256,512),e.strokeStyle=r,e.lineWidth=6,e.strokeRect(t+14,526,228,484),e.fillStyle=r,e.textAlign=`center`,i.forEach((n,r)=>{e.font=`900 60px Impact, system-ui`,e.fillText(n,t+128,640+r*92,210)}),e.font=`600 24px system-ui`,e.fillText(a,t+128,980,210)};i(0,`#d8a53c`,`#1a1410`,[`PLAN.`,`FAIL.`,`REPEAT.`],`a word from management`),i(256,`#7c2320`,`#f2e3c6`,[`QUIET`,`IS`,`QUICK`],`noise costs money`),i(512,`#1e3b46`,`#e8d9b0`,[`NO`,`PHONES`,`NO`,`NAMES`],`house rules`);let a=e.createLinearGradient(0,512,0,1024);a.addColorStop(0,`#101a3a`),a.addColorStop(.7,`#2a3a68`),a.addColorStop(1,`#a4673a`),e.fillStyle=a,e.fillRect(768,512,256,512);for(let t=0;t<9;t++){let n=100+E8()*190;e.fillStyle=`#0a1020`,e.fillRect(768+t*30,1024-n,28,n);for(let r=0;r<7;r++)E8()>.5&&(e.fillStyle=`#ffcf7a`,e.fillRect(772+t*30+E8()*16,1024-n+12+r*20,5,7))}e.fillStyle=`rgba(12,14,22,.9)`;for(let t=0;t<17;t++)e.fillRect(768,512+t*31,256,10);e.strokeStyle=`#1c1f2a`,e.lineWidth=18,e.strokeRect(768,512,256,512)}var rx=class{root=new pi;junk=[];constructor(){let e=(e,t,n={})=>{let r=new is({vertexColors:!0,map:t??null,...n}),i=new Ss(e,r);return i.matrixAutoUpdate=!1,i.updateMatrix(),this.root.add(i),this.junk.push(e,r),t&&this.junk.push(t),i},t=e=>{let t=new Tl(b8*2,x8,18,12);return t.translate(0,x8/2,-3.2),t.rotateY(e),C8(t,`#ffffff`,.12,3)};e(h8([0,1,2,3].map(e=>t(e*Math.PI/2))),w8(512,512,ex,[3.2,1.6]));let n=new Tl(b8*2,b8*2,24,24);n.rotateX(-Math.PI/2),e(C8(n,`#ffffff`,.12,2.7),w8(512,512,tx,[3,2]));let r=[],i=(e,t,n,i,a,o,s,c=0,l=1)=>{let u=new vl(e,t,n,l,1,l);u.rotateY(c),u.translate(i,a,o),r.push(C8(u,s))},a=(e,t,n,i,a,o,s,c=!1)=>{let l=new bl(e,t,n,14,1,c);l.translate(i,a,o),r.push(C8(l,s))};i(b8*2,.04,b8*2,0,x8,0,`#3a3f4c`);for(let e of[-2,0,2])i(.16,.2,b8*2,e,3.1,0,`#4b3a2c`);i(1.8199999999999998,.07,1.42,0,.8049999999999999,0,`#7a5433`,0,8),i(v8,.012,y8,0,.844,0,`#33483f`,0,12);for(let e of[-1,1])for(let t of[-1,1])i(.09,.77,.09,e*.76,.385,t*.56,`#5e4129`);for(let e=0;e<4;e++){let t=new vl(b8*2,.14,.04);t.translate(0,.07,-3.18),t.rotateY(e*Math.PI/2),r.push(C8(t,`#3a3230`))}i(1,2.1,.06,1.5,1.05,3.1700000000000004,`#4f6a63`),i(.06,.06,.1,1.12,1,3.1,`#d8b45c`);for(let e of[.5,1,1.5,2])i(.4,.04,1.7,-3,e,1.9,`#6d5238`);let o=[`#b5493d`,`#3f6f8f`,`#c9a24a`,`#5a7d55`,`#8a8f9c`,`#6b4c7a`];for(let e=0;e<17;e++){let t=.14+E8()*.22;i(.2+E8()*.12,t,.1+E8()*.16,-3,[.52,1.02,1.52][e%3]+t/2,1.2+Math.floor(e/3)*.27,o[e%6])}i(.7,.55,.6,2.6,.275,2,`#8a6b45`,.2),i(.5,.42,.5,2.62,.76,2.05,`#7d6040`,-.25),i(.62,.3,.3,2.3,.15,-2.7,`#2f3d35`,.35),i(.5,.26,.28,2.5,.13,-2.3,`#4a3327`,-.5);for(let[e,t]of[[-1.9,-1.6],[2,-1.4],[-1.8,1.3]])a(.19,.19,.06,e,.6,t,`#8a3b30`),a(.03,.03,.56,e,.3,t,`#777c88`),a(.2,.22,.03,e,.02,t,`#50545e`);a(.012,.012,x8-S8.y-.1,0,(x8+S8.y+.1)/2,0,`#30343c`),e(h8(r.map(e=>e.index?e.toNonIndexed():e)));let s=new xl(.34,.22,24,1,!0);s.translate(0,S8.y+.05,0);let c=new H(`#1d4a43`);s.setAttribute(`color`,new no(new Float32Array(s.attributes.position.count*3).map((e,t)=>[c.r,c.g,c.b][t%3]),3)),e(s,void 0,{side:2});let l=new eu(.055,12,8);l.translate(0,S8.y-.03,0),l.setAttribute(`color`,new no(new Float32Array(l.attributes.position.count*3).map((e,t)=>[1,.86,.56][t%3]),3)),e(l,void 0,{toneMapped:!1});let u=new bl(.33,1.1,S8.y-_8,32,1,!0);u.translate(0,(S8.y+_8)/2,0);let d=new Float32Array(u.attributes.position.count*4);for(let e=0;e<d.length/4;e++)d.set([1,.72,.38,u.attributes.position.getY(e)>1.5?.05:0],e*4);u.setAttribute(`color`,new no(d,4)),e(u,void 0,{transparent:!0,blending:2,depthWrite:!1,side:1});let f=[],p=(e,t,n,r,i,a,o,s,c,l,u=!1)=>{let d=new Tl(i,a,6,6),p=d.attributes.uv;for(let i=0;i<p.count;i++)p.setXY(i,e+p.getX(i)*n,t+p.getY(i)*r);d.rotateY(l),d.translate(o,s,c),u?d.setAttribute(`color`,new no(new Float32Array(p.count*3).fill(.9),3)):C8(d,`#ffffff`,.16,3.7),f.push(d)},m=3.1750000000000003;p(0,.5,1,.5,2.2,1.1,-3.1750000000000003,1.6,-.6,Math.PI/2),p(.75,0,.25,.5,.75,1.3,m,1.6,-.6,-Math.PI/2,!0),p(.75,0,.25,.5,.75,1.3,m,1.6,.5,-Math.PI/2,!0),p(0,0,.25,.5,.6,1.1,-2.3,1.55,-3.1750000000000003,0),p(.25,0,.25,.5,.6,1.1,2.3,1.55,-3.1750000000000003,0),p(.5,0,.25,.5,.6,1.1,.2,1.5,m,Math.PI),p(0,0,.25,.5,.6,1.1,-.9,1.5,m,Math.PI),e(h8(f),w8(1024,1024,nx));let h=new cd(`#9db4e6`,`#4a3a2c`,1.5),g=new Cd(`#ffd9a0`,2.1);g.position.set(.5,3,.8),this.root.add(h,g,g.target)}dispose(){for(let e of this.junk)e.dispose();this.root.clear()}},ix=b6.map(e=>`#`+e.toString(16).padStart(6,`0`)),ax=new z,ox=new z,sx=new z,cx=new gn,lx=null,ux=class{root=new pi;rig=new pi;table=new pi;level=null;scale=1;mini=null;intel=``;main;left;right;console;tilt=0;tipped=0;side=0;turn=0;pulse;peers=new dx;constructor(){this.table.position.y=_8+.004,this.root.add(this.rig,this.table,this.peers.root),this.main=this.place(new m2(2.3,1,480,2),0,1.66,-1.02,0,0),this.left=this.place(new m2(1.05,1.2,650),-1.34,1.24,.2,.86,0),this.right=this.place(new m2(1.05,1.2,650),1.34,1.24,.2,-.86,0),this.console=this.place(new m2(1.5,.23,1e3,1),0,.8,.82,0,-.96),this.pulse=function(){let e=new pi,t=()=>new is({color:`#ff4a3a`,transparent:!0,depthWrite:!1,depthTest:!1,side:2,toneMapped:!1});for(let n=0;n<3;n++){let n=new Ss(new El(.052,.062,40).rotateX(-Math.PI/2),t());n.position.y=.012,n.renderOrder=6,e.add(n)}let n=new Ss(new bl(.002,.002,.22,6).translate(0,.11,0),t());n.renderOrder=6;let r=new Ss(new xl(.018,.035,4).rotateX(Math.PI).translate(0,.2,0),t());return r.renderOrder=6,e.add(n,r),e}(),this.pulse.visible=!1,this.table.add(this.pulse)}place(e,t,n,r,i,a){return e.mesh.position.set(t,n,r),e.mesh.rotation.set(a,i,0,`YXZ`),this.rig.add(e.mesh),e}arrange(e,t,n){let r=hn.clamp((n-1.5)/.28,0,1),i=e?[1.34,1.32,.2,.86,1.04]:[1.12+.12*r,1.4,-.45-t,.55,.79+.07*r];for(let[e,t]of[[this.left,-1],[this.right,1]])e.mesh.position.set(i[0]*t,i[1],i[2]),e.mesh.rotation.y=-i[3]*t,e.mesh.scale.setScalar(i[4]);this.main.mesh.position.set(0,e?2.15:1.58,e?-2.3:-1.02-t),this.main.mesh.rotation.x=e?.1:0,this.main.mesh.scale.setScalar(e?1.46:.76+.07*r),this.console.mesh.position.set(0,e?.81:.85,(e?.79:.77)+t),this.console.mesh.scale.setScalar(e?.78:.84)}tip(e,t){t<1.36?this.tipped=.24:t>1.46&&(this.tipped=0),this.tilt+=(this.tipped-this.tilt)*Math.min(1,e*3);let n=this.rig.rotation.y,r=Math.abs(Math.sin(n))*v8/2+Math.abs(Math.cos(n))*y8/2;this.table.quaternion.setFromAxisAngle(ax.set(Math.cos(n),0,-Math.sin(n)),this.tilt),this.table.position.y=_8+.004+Math.sin(this.tilt)*r}seeThrough(e,t,n){t.camera.getWorldDirection(sx);for(let t of[this.left,this.right]){let r=t.mesh.getWorldPosition(new z).sub(n).normalize(),i=1;if(r.dot(sx)<.93)for(let e of this.peers.heads())ax.set(e.x-n.x,0,e.z-n.z).normalize().dot(ox.set(r.x,0,r.z).normalize())>.94&&(i=.25);let a=t.mesh.material;a.opacity+=(i-a.opacity)*Math.min(1,e*6)}}enter(){lx??=new rx,this.root.add(lx.root),this.side=NaN}setLevel(e){if(this.level===e)return!1;this.mini?.dispose(),this.level=e;let t=e.grid[0].length,n=e.grid.length;this.scale=Math.min((v8-.06)/t,(y8-.06)/n),this.mini=function(e){let t=new pi;t.name=`miniature`;let n=l6(e,!0),r=n.grid;t.add(n.mesh),n.glass&&(n.glass.material.opacity=.3,t.add(n.glass));let i=new wb(r);i.root.scale.y=.5,t.add(i.root);let a=new Eb(e,!0);a.mesh&&t.add(a.mesh);let o=new bc(m8(!1),c3(0xffffff,.25).material,4),s=new bc(m8(!0),c3(0xffffff,.25).material,16),c=new bc(Tb(),c3(0xa0c8ff,.5).material,Math.max(1,e.cameras.length));for(let e of[o,s,c])e.frustumCulled=!1,e.count=0,t.add(e);o.name=`crew pawns`,s.name=`guard pawns`,c.name=`cameras`;let l=new n8(r,20,.05,.85),u=new a8(32,!0),d=new o8(260,.06,!0),f=new o8(48,.05,!0);t.add(l.mesh,u.mesh,d.mesh,f.mesh);let p=e.van,m=[];for(let e=0;e<40;e++)m.push({x:p.x+Math.cos(e/20*Math.PI)*p.r,z:p.z+Math.sin(e/20*Math.PI)*p.r});f.add(m,.08,0xffd060,!0);let h=new V,g=new gn,_=new z,v=new z,y=new z(0,1,0),b=new H,x=new br,S=new Set,C=null,w=new Map,T=e=>!e.intel||S.has(e.id),E=e=>{let t=r.doors.get(e);return!!t&&!i.hidden.has(t.item.id)&&!(w.get(t.item.id)??!1)},D=e=>w.get(e)??!1,ee=(e,t,n,r,i,a,o=!1)=>{g.setFromEuler(x.set(o?-Math.PI/2:0,x6(i),0,`YXZ`)),e.setMatrixAt(t,h.compose(_.set(n,o?.3:.02,r),g,v.setScalar(1.25))),e.setColorAt(t,b.setHex(a))},O=(e,t,n,r,i,a)=>{b.setHex(a),l.add(e,t,n,r,i,b.r,b.g,b.b,E)};function k(t){C=t;let n=0;if(t.items){for(let e of t.items)w.set(e.id,e.open);for(let n of e.items)(n.kind===`loot`||n.kind===`keycard`)&&a.setGone(n.id,!T(n)||!!t.items.find(e=>e.id===n.id)?.done);i.update(1,D)}l.begin(),u.begin(),t.crew.forEach((e,t)=>{let r=e.status??e.s;if(r===`escaped`)return;let i=r===`busted`||r===`cuffing`;ee(o,n,e.x,e.z,e.dir,b6[t]),n++,i&&u.add(e.x,2.5,e.z,.42,d8,r===`busted`?r8.down:r8.bang,1,1,!1,!0)}),o.count=n,n=0;for(let r of t.guards){let t=e.guards.find(e=>e.id===r.id);if(t&&!T(t)||n>=16)continue;let i=r.mode??r.m??`patrol`,a=r.cop??r.id.startsWith(`cop`),o=i===`down`?7370888:a?p8:i===`chase`?d8:i===`suspicious`?0xff9a3c:0xe8ecf4;ee(s,n++,r.x,r.z,r.dir,o,i===`down`),i!==`down`&&O(r.x,r.z,r.dir,K.guardFov,K.guardRange,i===`patrol`?a?p8:u8:o),(i===`chase`||i===`suspicious`)&&u.add(r.x,2.5,r.z,.42,i===`chase`?d8:0xff9a3c,i===`chase`?r8.bang:r8.q,1,1,!1,i===`chase`)}s.count=n,n=0;for(let r of e.cameras)if(T(r)){let e=t.cameras?.find(e=>e.id===r.id),i=e?.dir??r.dir;h.compose(_.set(r.x,1.3,r.z),g.setFromAxisAngle(y,x6(i)),v.setScalar(2)),c.setMatrixAt(n++,h),e?.on!==!1&&O(r.x,r.z,i,r.fov,r.range,(e?.alert??0)>.05?d8:f8)}c.count=n;for(let e of A)u.add(e.x,1.9,e.z,.62,0xffb03c,r8.q,1,1,!1,!0);for(let e of[o,s,c])e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);l.end(),u.end()}let A=[];function te(t){S=new Set(t),i.hidden.clear(),A=[];let n=new Map,o=(t,i)=>{let a=e.rooms.length?e.rooms.reduce((n,r,a)=>Math.hypot(r.x-t,r.z-i)<Math.hypot(e.rooms[n].x-t,e.rooms[n].z-i)?a:n,0):-1,o=r.inside(Math.floor(t),Math.floor(i))?r.room[r.key(Math.floor(t),Math.floor(i))]:-1,s=o>=0?o:a;if(s<0)return;let c=n.get(s)??0;n.set(s,c+1);let l=e.rooms[s];A.push({x:l.x+c%3*1.3,z:l.z+Math.floor(c/3)*1.3})};for(let t of e.items)T(t)||((t.kind===`door`||t.kind===`vault`)&&i.hidden.add(t.id),o(t.x,t.z));for(let t of e.guards)T(t)||o(t.route[0].x,t.route[0].z);for(let t of e.cameras)T(t)||o(t.x,t.z);for(let t of e.items)(t.kind===`loot`||t.kind===`keycard`)&&a.setGone(t.id,!T(t));i.refresh(),d.clear(),e.guards.forEach((t,n)=>{if(!T(t)||t.route.length<2)return;let r=new Set;t.route.forEach((i,a)=>{let o=t.route[(a+1)%t.route.length],s=[`${i.x},${i.z}`,`${o.x},${o.z}`].sort().join(`|`);r.has(s)||(r.add(s),d.add([i,...cv(e,null,i,o,{keys:!0})],.085,l8[n%l8.length]))})}),k(C??{crew:e.spawns.map(e=>({x:e.x,z:e.z,dir:0})),guards:e.guards.map(e=>({id:e.id,x:e.route[0].x,z:e.route[0].z,dir:e.route[0].look??0}))})}return te([]),{root:t,setState:k,setIntel:te,dispose:()=>{l3(t),t.removeFromParent()}}}(e);let r=this.mini.root;return r.scale.setScalar(this.scale),r.position.set(-t/2*this.scale,0,-n/2*this.scale),this.table.add(r),this.intel=`-`,!0}setIntel(e){let t=e.join();t!==this.intel&&(this.intel=t,this.mini?.setIntel(e))}toTable=(e,t,n=0)=>{let r=this.level;return new z((e-r.grid[0].length/2)*this.scale,n*this.scale,(t-r.grid.length/2)*this.scale)};toLevel(e){let t=this.level;return{x:e.x/this.scale+t.grid[0].length/2,z:e.z/this.scale+t.grid.length/2}}update(e,t){let n=t.camera.getWorldPosition(new z),r=Math.atan2(n.x/v8,n.z/y8)/(Math.PI/2);Number.isNaN(this.side)&&(this.side=Math.round(r),this.turn=this.side);let i=r-this.side;i-=Math.round(i/4)*4,Math.abs(i)>.68&&Math.hypot(n.x,n.z)>.7&&(this.side+=Math.round(i)),this.turn+=(this.side-this.turn)*Math.min(1,e*7),this.rig.rotation.y=this.turn*Math.PI/2,this.arrange(t.vr,Math.abs(Math.sin(this.rig.rotation.y))*.2,t.camera.aspect),this.tip(e,n.y),this.seeThrough(e,t,n),this.pulse.children.forEach((e,n)=>{let r=(t.time*.8+n/3)%1;n<3&&(e.scale.setScalar(.25+r*1.1),e.material.opacity=(1-r)*.95)}),this.peers.update(e,t)}mark(e){this.pulse.visible=!!e&&e.x!==void 0,e?.x!==void 0&&this.pulse.position.copy(this.toTable(e.x,e.z??0))}show(e){this.mini?.setState(e.sample(this.level))}rays(e){this.table.updateWorldMatrix(!0,!1);let t=[];for(let n of e){if(!n.active)continue;let e=this.table.worldToLocal(n.tip.clone()),r=n.hand!==`mouse`&&Math.abs(e.x)<.88&&Math.abs(e.z)<.68&&e.y>-.03&&e.y<.22;t.push({p:n,reach:r,o:r?e.setY(e.y+.05):this.table.worldToLocal(n.origin.clone()),d:r?new z(0,-1,0):n.direction.clone().applyQuaternion(this.table.getWorldQuaternion(cx).invert())})}return t}floor(e){if(e.d.y>-.02)return null;let t=-e.o.y/e.d.y,n=e.o.clone().addScaledVector(e.d,t);return Math.abs(n.x)<.85&&Math.abs(n.z)<.65?n:null}float(e,t,n,r){let i=this.table.localToWorld(t.clone()),a=i.distanceTo(n);e.mesh.scale.setScalar(a),i.y+=r*a+e.heightM*a/2,e.mesh.position.copy(i),e.mesh.rotation.set(0,Math.atan2(n.x-i.x,n.z-i.z),0),e.mesh.rotateX(-Math.atan2(n.y-i.y,Math.hypot(n.x-i.x,n.z-i.z))*.8)}leave(){this.peers.clear()}dispose(){this.peers.clear(),this.mini?.dispose();for(let e of[this.main,this.left,this.right,this.console])e.dispose()}},dx=class{root=new pi;all=new Map;update(e,t){for(let[n,r]of t.poses){let i=n===t.me?void 0:t.room.players.find(e=>e.id===n);if(!i)continue;let a=this.all.get(n);a&&a.seat!==i.seat&&(a.a.dispose(),a=void 0),a||(a={a:new vb(i.seat),seat:i.seat},this.all.set(n,a),this.root.add(a.a.root)),a.a.setPose(r,e)}for(let[e,n]of this.all)t.poses.has(e)&&t.room.players.some(t=>t.id===e)||(n.a.dispose(),this.all.delete(e))}heads(){return[...this.all.values()].map(e=>e.a.root.position)}clear(){for(let e of this.all.values())e.a.dispose();this.all.clear()}},fx=40,px=8,mx=Object.keys(x0),hx=[`A`,`B`,`C`],gx=e=>Math.round(e*100)/100,_x=class{root;stage=new ux;routes;popup=new m2(.58,.45,1e3,1.5);tip=new m2(.6,.062,1e3,1.5);sel=0;active=null;after=null;page=0;pageFor=``;plan=null;info=null;built=``;serverKey=``;local=new Map;undo=[];drag=null;reh=null;replay=null;rehKey=``;rehearsed=!1;armed=0;idle=null;owed=0;lastLevel=``;eye=new z;inTable=new z;constructor(){this.root=this.stage.root,this.routes=new e3(ix,this.stage.toTable,.085),this.stage.table.add(this.routes.root),this.root.add(this.popup.mesh,this.tip.mesh),this.popup.mesh.visible=this.tip.mesh.visible=!1;for(let[e,t]of[[this.popup,20],[this.tip,21]])e.mesh.renderOrder=t,e.mesh.material.depthTest=!1}enter(e){this.stage.enter(),this.sel=(e.room.players.length===1?l4.get(e.level.id)?.event?.crew:void 0)??e.mySeat??this.sel,this.closeReplay(),this.active=this.after=null,this.drag=null,this.local.clear(),this.undo=[],this.serverKey=``,this.armed=0,this.rehearsed=!1,e.audio.phase(`plan`),e.audio.intensity(.1)}exit(){this.stage.leave(),this.closeReplay(),this.drag=null}closeReplay(){this.reh=null,this.replay=null,this.stage.mark(null)}sync(e){let{room:t,level:n}=e;if(t.plan.levelId!==n.id)return;n.id!==this.lastLevel&&(this.lastLevel=n.id,this.local.clear(),this.undo=[],this.active=this.after=null,this.drag=null,this.closeReplay(),this.idle=null,this.rehearsed=!1),this.stage.setLevel(n)&&(this.built=``),this.stage.setIntel(t.intel);for(let[n,r]of this.local)this.drag?.crew!==n&&(e.time>r.until||JSON.stringify(t.plan.crew[n])===JSON.stringify(r.plan))&&this.local.delete(n);let r=t.plan.crew.map((e,t)=>this.local.get(t)?.plan??e),i=JSON.stringify(r);i!==this.serverKey&&(this.serverKey=i,this.plan={levelId:n.id,crew:structuredClone(r)},this.info=null),this.info||=i4(n,this.plan,t.intel,[...G]),this.active&&!this.plan.crew[this.sel].steps.some(e=>e.id===this.active)&&(this.active=null),this.after&&!this.plan.crew[this.sel].steps.some(e=>e.id===this.after)&&(this.after=null);let a=`${i}|${this.sel}|${t.intel.join()}`;a!==this.built&&(this.built=a,this.info=i4(n,this.plan,t.intel,[...G]),this.routes.build(n,this.plan,this.info,this.sel))}get mine(){return this.plan.crew[this.sel]}put(e,t,n,r={}){r.undo!==!1&&(this.undo.push({crew:t,plan:structuredClone(r.undo??this.plan.crew[t])}),this.undo.length>60&&this.undo.shift()),this.local.set(t,{plan:n,until:e.time+1.5}),r.send!==!1&&e.send({k:`crewplan`,crew:t,plan:structuredClone(n)}),this.armed=0,this.sync(e)}add(e,t,n=`place`){if(this.mine.steps.length>=fx)return;let r={id:`p${Date.now().toString(36)}${(a4++).toString(36)}${Math.floor(Math.random()*1296).toString(36)}`,...t};this.closeReplay(),this.put(e,this.sel,function(e,t,n){let r=[...e.steps],i=n?r.findIndex(e=>e.id===n)+1:0;return i||=r.at(-1)?.act===`escape`&&t.act!==`escape`?r.length-1:r.length,r.splice(i,0,t),{gear:e.gear,steps:r}}(this.mine,r,this.after??this.active)),this.after=null,this.active=null,this.page=99,this.sound(e,n,r)}sound(e,t,n){let r=n&&this.stage.table.localToWorld(this.stage.toTable(n.x,n.z));e.audio.play(t,r?{x:r.x,y:r.y,z:r.z}:void 0,.6)}standing(){let e=this.info.steps[this.sel];return e[this.after??this.active?this.mine.steps.findIndex(e=>e.id===(this.after??this.active)):this.mine.steps.at(-1)?.act===`escape`?e.length-2:e.length-1]?.to??this.stage.level.spawns[this.sel]}change(e,t,n){let r=structuredClone(this.mine),i=r.steps.findIndex(e=>e.id===t);i<0||(n(r.steps[i],i,r.steps),this.closeReplay(),this.put(e,this.sel,r),this.sound(e,`click`))}update(e,t){if(this.sync(t),!this.plan||!this.info||!this.stage.level)return;t.camera.getWorldPosition(this.eye),this.stage.update(e,t),this.stage.table.updateWorldMatrix(!0,!1),this.rehearse(e,t),this.miniature(e,t),this.boards(t),this.drag&&this.dragging(t);let n=this.stage,r=[];for(let e of[this.popup,n.console,n.left,n.right,n.main])r.push([e,e.update(t.pointers)]);this.table(t),n.console.dragId===`scrub`&&this.replay&&(this.replay.playing=!1,this.replay.seek(n.console.dragAt*this.replay.dur));for(let[,e]of r)e&&this.click(t,e);this.routes.face(n.table.worldToLocal(this.inTable.copy(this.eye)),this.active,this.hover),this.routes.root.visible=!0,this.placePopup()}hover=null;miniature(e,t){if(this.replay){this.stage.show(this.replay);return}let n=t.room.intel,r=n.join();for((!this.idle||this.idleKey!==r||this.idle.state.t>400)&&(this.idle=new gv(t.level,E1(t.level),{seed:T1(t.level.id),humans:[],known:[...n],ghost:!0}),this.idleKey=r),this.owed=Math.min(.2,this.owed+e);this.owed>=b0;)this.owed-=b0,this.idle.step({});let i=this.idle.state;this.stage.mini.setState({...i,crew:i.crew.map(e=>({...e,status:`active`}))})}idleKey=``;rehearse(e,t){this.reh&&(this.reh.update(4),this.reh.done&&(this.replay=new c4(this.reh.done),this.reh=null,this.rehearsed=!0,t.audio.play(this.replay.result.won?`signal`:`suspicious`,void 0,.5)));let n=this.replay;if(!n){this.stage.mark(l4.get(t.level.id)?.event??null);return}for(let r of n.update(e))(n.speed<4||r.kind!==`signal`)&&this.sound(t,r.kind===`alarm`||r.kind===`busted`||r.kind===`loot`?r.kind===`loot`?`cash`:`cuff`:`tick`,r.x===void 0?void 0:{x:r.x,z:r.z??0});let r=n.result.breakEvent;this.stage.mark(r&&!n.result.won&&n.t>=r.t-1.5?r:null)}targets(e){let t=((e,t)=>e.items.filter(e=>v2(e,t)))(e.level,e.room.intel).filter(e=>e.kind!==`door`||e.locked).map(e=>({kind:`item`,id:e.id,at:e,label:C2(e)+(e.value?`  ${_2(e.value)}`:``)}));for(let e of this.idle?.state.guards??[])t.push({kind:`guard`,id:e.id,at:{x:e.x,z:e.z},label:`Take down ${mv(e.id)} from behind`});return t.push({kind:`van`,id:`van`,at:e.level.van,label:`Escape to the van`}),t}pickTarget(e,t){let n=null,r=1,i=this.stage.scale,a=new z,o=this.stage.floor(t);for(let s of this.targets(e)){if(s.kind===`van`){o&&!n&&o.distanceTo(this.stage.toTable(s.at.x,s.at.z))<e.level.van.r*i*.8&&(n=s);continue}let c=this.stage.toTable(s.at.x,s.at.z,.7),l=Math.max(0,a.subVectors(c,t.o).dot(t.d)),u=a.copy(t.o).addScaledVector(t.d,l).distanceTo(c)/Math.max(.026,.62*i);u<r&&(r=u,n=s)}return n}table(e){this.hover=null;let t=``,n=null,r=!1;for(let i of this.stage.rays(e.pointers)){let{p:a}=i;if(a.captured)continue;let o=this.stage.floor(i),s=this.replay?null:this.routes.pick(i.o,i.d);if(!o&&!s)continue;let c=s?s.m.pos:o,l=i.reach?.02:i.o.distanceTo(c);if(l>a.hitDistance)continue;if(a.captured=!0,a.hitDistance=l,n=c,this.replay||this.reh){t=`Pull the trigger to go back to editing`,a.triggerDown&&(this.closeReplay(),this.sound(e,`click`));continue}if(s){let n=s.m.step;t=`${s.m.crew===this.sel?``:G[s.m.crew]+` `}${s.m.index+1}: ${w2(e.level,n)}`,this.lastHover!==n.id&&a.pulse(.2,12),this.hover=n.id,a.triggerDown&&(s.m.crew!==this.sel&&(this.select(s.m.crew),this.sync(e),this.sound(e,`click`)),this.drag={p:a,crew:s.m.crew,id:n.id,from:(o??c).clone(),base:{x:n.x,z:n.z},moved:!1,sent:0,before:structuredClone(this.plan.crew[s.m.crew])});continue}let u=this.pickTarget(e,i),d=this.mine.gear;if(u){let i=e.level.items.find(e=>e.id===u.id);t=u.label,u.id!==this.lastHover&&a.pulse(.25,14),this.hover=u.id,n=this.stage.toTable(u.at.x,u.at.z,1);let o=u.kind===`guard`&&!d.includes(`zapper`)?`zapper`:i?.kind===`vault`&&!d.includes(`drill`)?`drill`:i?.kind===`computer`&&!d.includes(`laptop`)?`laptop`:``;if(o&&(t+=` (needs the ${o})`,r=!0),a.triggerDown){a.pulse(.6,30);let t=this.mine.steps.find(e=>u.kind===`van`?e.act===`escape`:e.targetId===u.id);if(t){this.active=t.id,this.sound(e,`click`);continue}u.kind===`van`?this.add(e,{x:gx(u.at.x),z:gx(u.at.z),act:`escape`}):this.add(e,{x:gx(u.at.x),z:gx(u.at.z),act:u.kind===`guard`?`takedown`:`use`,targetId:u.id})}continue}if(!o)continue;let f=this.stage.toLevel(o),p=t4(e.level,f);if(!p){t=`Nobody can stand there`,r=!0;continue}let m=e.level.items.find(e=>e.kind===`door`&&!e.locked&&Math.hypot(e.x-f.x,e.z-f.z)<.6);t=m?`${m.name}: not locked, just walk through`:`${G[this.sel]} walks here`,n=this.stage.toTable(p.x,p.z),a.triggerDown&&(a.pulse(.6,30),this.add(e,{x:gx(p.x),z:gx(p.z),act:`go`}))}this.lastHover=this.hover;let i=!!t&&!!n&&!this.drag&&!(this.active&&this.hover===this.active);if(this.tip.mesh.visible=i||!!this.drag,this.drag){let r=this.routes.markers.find(e=>e.step.id===this.drag.id);this.tip.mesh.visible=!!r&&this.drag.moved,r&&(t=`${r.index+1}: ${w2(e.level,r.step)}`,n=r.pos)}if(this.tip.mesh.visible&&n){let e=t;this.tip.set(e+r,t=>{t.font=`600 30px ${f2}`,t.fillStyle=r?X.red:X.paper,t.textAlign=`center`,t.fillText(h2(t,e,570),300,42),t.textAlign=`left`},[],ix[this.sel]),this.stage.float(this.tip,n,this.eye,.05)}}lastHover=null;dragging(e){let t=this.drag,n=t.p,r=this.plan.crew[t.crew],i=r.steps.findIndex(e=>e.id===t.id);if(i<0||!n.active){this.drag=null;return}let a=this.stage.rays([n])[0],o=a&&this.stage.floor(a);if(a&&(n.captured=!0,o&&(n.hitDistance=a.reach?.02:a.o.distanceTo(o))),o&&!t.moved&&o.distanceTo(t.from)>.018&&(t.moved=r.steps[i].act!==`escape`),t.moved&&o){let s=r.steps[i],c=structuredClone(r),l=c.steps[i],u=this.stage.toLevel(o),d=this.stage.toLevel(t.from);if(s.act===`use`||s.act===`takedown`){let t=this.pickTarget(e,a);t&&t.kind===(s.act===`use`?`item`:`guard`)&&t.id!==s.targetId&&(l.targetId=t.id,l.x=gx(t.at.x),l.z=gx(t.at.z),n.pulse(.3,15))}else{let n=t4(e.level,{x:t.base.x+u.x-d.x,z:t.base.z+u.z-d.z});n&&(l.x=gx(n.x),l.z=gx(n.z))}if(l.x!==s.x||l.z!==s.z||l.targetId!==s.targetId){let n=e.time-t.sent>.1;n&&(t.sent=e.time),this.put(e,t.crew,c,{undo:!1,send:n})}}if(n.triggerUp||!n.trigger){if(this.drag=null,t.moved)this.undo.push({crew:t.crew,plan:t.before}),this.put(e,t.crew,this.plan.crew[t.crew],{undo:!1}),this.sound(e,`place`,r.steps[i]);else{this.active=this.active===t.id?null:t.id,this.after=null,this.sound(e,`click`);let n=this.mine.steps.findIndex(e=>e.id===t.id);this.page=Math.floor(n/px)}}}select(e){this.sel=e,this.active=this.after=null,this.page=0}click(e,t){let[n,r]=t.split(`:`),i=this.active?this.mine.steps.find(e=>e.id===this.active):void 0;n!==`start`&&(this.armed=0);let a=`click`;switch(n){case`level`:r!==e.level.id&&e.send({k:`level`,levelId:r});break;case`crew`:this.select(+r);break;case`sit`:e.send({k:`seat`,seat:e.mySeat===this.sel?null:this.sel});break;case`gear`:{let t=r,n=structuredClone(this.mine);n.gear=n.gear.includes(t)?n.gear.filter(e=>e!==t):[...n.gear,t],n.gear.length<=2&&(this.closeReplay(),this.put(e,this.sel,n));break}case`step`:this.active=this.active===r?null:r,this.after=null;break;case`page`:this.page+=+r;break;case`undo`:{let t=this.undo.pop();t&&(this.closeReplay(),this.sel=t.crew,this.active=null,this.put(e,t.crew,t.plan,{undo:!1}),a=`remove`);break}case`clear`:this.active=null,this.closeReplay(),this.put(e,this.sel,{gear:this.mine.gear,steps:[]}),a=`remove`;break;case`sample`:this.closeReplay(),this.active=null,e0(e.level).crew.forEach((t,n)=>{JSON.stringify(t)!==JSON.stringify(this.plan.crew[n])&&this.put(e,n,t)}),a=`place`;break;case`more`:{let t=this.standing();a=null;let n={x:gx(t.x),z:gx(t.z)};if(r===`escape`){let t=e.level.van;this.add(e,{x:t.x,z:t.z,act:`escape`})}else r===`wait`?this.addOpen(e,{...n,act:`wait`,secs:5}):this.addOpen(e,{...n,act:r,signal:this.nextSignal(r===`hold`)});break}case`rehearse`:this.active=this.after=null,this.closeReplay(),this.reh=new d4(e.level,this.plan,e.room.intel,T1(e.level.id)),this.rehKey=this.serverKey;break;case`play`:this.replay?.toggle();break;case`speed`:this.replay&&(this.replay.speed=this.replay.speed===1?4:1);break;case`close`:this.closeReplay();break;case`ready`:e.send({k:`ready`,ready:!e.room.players.find(t=>t.id===e.me)?.ready});break;case`start`:(this.info.issues.filter(e=>e.bad).length||+!!this.plan.crew.every(e=>!e.steps.length))&&!this.armed?(this.armed=1,e.audio.play(`suspicious`,void 0,.4),a=null):e.send({k:`start`});break;case`x`:this.active=null;break;case`wait`:i&&this.timing(e,i,{act:`wait`,d:+r});break;case`hold`:case`signal`:i&&this.timing(e,i,{act:n,signal:r});break;case`up`:case`down`:i&&this.change(e,i.id,(e,t,r)=>{let i=t+(n===`up`?-1:1);i>=0&&i<r.length&&([r[t],r[i]]=[r[i],r[t]])});break;case`after`:this.after=this.active,this.active=null;break;case`delete`:i&&(this.change(e,i.id,(e,t,n)=>n.splice(t,1)),this.active=null,a=`remove`)}a&&e.audio.play(a,void 0,.5)}addOpen(e,t){let n=new Set(this.mine.steps.map(e=>e.id));this.add(e,t),this.active=this.mine.steps.find(e=>!n.has(e.id))?.id??null}nextSignal(e){let t=this.plan.crew.flatMap(e=>e.steps),n=new Set(t.filter(t=>t.act===(e?`signal`:`hold`)).map(e=>e.signal)),r=new Set(t.filter(t=>t.act===(e?`hold`:`signal`)).map(e=>e.signal));return hx.find(e=>n.has(e)&&!r.has(e))??hx.find(t=>e?n.has(t):!r.has(t))??`A`}timing(e,t,n){if(t.act===`use`||t.act===`takedown`||t.act===`escape`){if(n.act===`wait`&&n.d<0)return;let r=this.info.steps[this.sel][this.mine.steps.indexOf(t)].to;this.addOpen(e,{x:gx(r.x),z:gx(r.z),...n.act===`wait`?{act:`wait`,secs:n.d}:n})}else this.change(e,t.id,e=>{if(n.act===`wait`){let t=Math.min(120,(e.act===`wait`?e.secs??0:0)+n.d);delete e.signal,t>0?(e.act=`wait`,e.secs=t):(e.act=`go`,delete e.secs)}else e.act===n.act&&e.signal===n.signal?(e.act=`go`,delete e.signal):(e.act=n.act,e.signal=n.signal,delete e.secs)})}boards(e){let{room:t,level:n}=e,r=this.stage,i=this.plan,a=this.info,o=this.mine,s=ix[this.sel],c=e=>t.players.find(t=>t.seat===e),l=t.host===e.me,u=i.crew.reduce((e,t)=>e+t.steps.length,0),d=a.issues.filter(e=>e.bad).length,f=y2(n,t.intel),p=`${this.built}|${JSON.stringify(t.players)}|${t.host}|${JSON.stringify(t.best)}`,m=l4.get(n.id),h=[e.mySeat!==null,u>=3,this.rehearsed,!1],g=h.indexOf(!1),_=this.replay?.result,v=this.rehKey!==this.serverKey,y=[`Pick a crew member on the left board and press SIT HERE. Empty seats are played by bots.`,`Point at the table and pull the trigger. Floor: walk there. Door, loot, guard or van: deal with it. Or load the starter plan on the right.`,m&&u?`The plan is kept. Change it where it broke (the blinking spot), then press REHEARSE.`:`Press REHEARSE in front of you and watch your plan run. Move or change what does not work.`,`${l?`Press READY, then START.`:`Press READY. The host starts.`} Bots do exactly what the plan says, nothing else.`][g];r.main.set(`${p}|${h}|${m?.headline}|${u}|${!!_}|${_?.headline}|${v}|${t.attempt}`,e=>{Y(e,n.brief,28,126,{size:28,max:520,line:32});let t=(t,n,r,i,a=X.paper)=>{Y(e,r,t,n,{size:27,color:X.dim}),Y(e,i,t,n+34,{size:32,weight:700,color:a})};t(28,322,`Target`,_2(n.target),X.amber),t(178,322,`Police after`,`${n.policeDelay}s`),t(350,322,`Time`,g2(n.timeLimit)),t(450,322,`Unknown`,f?`? ${f}`:`none`,f?`#c9a1ff`:X.green),e.fillStyle=`#2a3348`,e.fillRect(564,104,2,262);let i=134;if(_){let t=_.won,n=t&&!_.events.some(e=>e.kind===`alarm`);Y(e,`Rehearsal`,590,i,{size:27,color:X.dim}),i+=44,i=Y(e,n?`Works on paper.`:t?`Messy, but works on paper.`:`Breaks on paper.`,590,i,{size:40,weight:800,color:n?X.green:t?X.amber:X.red}),i=!t||!n?Y(e,_.headline+`.`,590,i,{size:28,max:490,line:34}):Y(e,`${_2(_.take)} in ${g2(_.time)}.`,590,i,{size:28}),!t&&_.tips[0]&&i<270&&(i=Y(e,_.tips[0],590,i+4,{size:28,max:490,line:34,color:X.amber})),i<345&&Y(e,f?`${b2(f)} still unknown.`:`No unknowns left. This is how it goes.`,590,i+8,{size:28,max:490,weight:700,color:f?`#c9a1ff`:X.green})}else if(!u)Y(e,`No plan yet`,590,i+6,{size:38,weight:800}),Y(e,`Every crew member needs steps, in order. The bots follow them to the letter.`,590,i+54,{size:28,max:490,line:36,color:X.dim});else if(m&&!d)i=Y(e,`Last time it broke`,590,i+4,{size:34,weight:800,color:X.red})+4,i=Y(e,m.headline+`.`,590,i,{size:28,max:490,line:34})+6,m.tip&&Y(e,m.tip,590,i,{size:28,max:490,line:34,color:X.amber});else if(!a.issues.length)Y(e,`No obvious problems`,590,i+6,{size:38,weight:800,color:X.green}),Y(e,`The plan takes ${_2(a.value)}. Rehearse it to see the guards react.`,590,i+54,{size:28,max:490,line:36,color:X.dim});else{Y(e,d?`${d} ${d===1?`thing`:`things`} will not work`:`Worth a look`,590,i+4,{size:34,weight:800,color:d?X.red:X.amber}),i+=48;let t=0;for(let n of a.issues){if(i>335)break;let r=`${n.crew<0?``:G[n.crew]+(n.step>=0?` ${n.step+1}`:``)+`: `}${n.text}`;e.fillStyle=n.crew<0?X.amber:ix[n.crew],e.beginPath(),e.arc(598,i-9,8,0,7),e.fill(),i=Y(e,r,618,i,{size:28,max:462,line:33})+7,t++}t<a.issues.length&&(e.textAlign=`right`,e.fillStyle=X.dim,e.font=`600 27px ${f2}`,e.fillText(`+${a.issues.length-t}`,1080,138),e.textAlign=`left`)}e.fillStyle=`#2b2413`,e.beginPath(),e.roundRect(18,380,r.main.w-36,84,12),e.fill(),h.forEach((t,n)=>{let r=52+n*42;e.fillStyle=t?X.green:n===g?X.amber:`#57503c`,e.beginPath(),e.arc(r,422,17,0,7),e.fill(),e.fillStyle=`#17120a`,e.font=`800 24px ${f2}`,e.textAlign=`center`,e.fillText(t?`✓`:String(n+1),r,431),e.textAlign=`left`}),Y(e,y,220,415,{size:28,max:850,line:34,color:`#ffe6b3`,weight:600})},C1.map((e,r)=>({id:`level:${e.id}`,x:18+r*358,y:20,w:350,h:64,label:e.name,right:t.best[e.id]===`BUSTED`?``:t.best[e.id]??``,left:!0,on:e.id===n.id,off:!l&&e.id!==n.id,size:29})));let b=c(this.sel),x=e.mySeat===this.sel;r.left.set(p+e.mySeat,t=>{for(let n=0;n<4;n++){let r=16+n*164,i=n===this.sel,a=c(n);t.fillStyle=i?ix[n]:`#1d2434`,t.beginPath(),t.roundRect(r,18,156,96,10),t.fill(),t.fillStyle=ix[n],i||t.fillRect(r+10,104,136,5),t.textAlign=`center`,t.fillStyle=i?`#0c0f17`:X.paper,t.font=`800 32px ${f2}`,t.fillText(G[n],r+78,58),t.font=`600 26px ${f2}`,t.fillStyle=i?`#0c0f17`:a?X.green:X.dim,t.fillText(h2(t,a?(a.id===e.me?`You`:a.name)+(a.ready?` ✓`:``):`Bot`,144),r+78,92),t.textAlign=`left`}Y(t,`${G[this.sel]}'s gear`,20,246,{size:32,weight:800,color:s}),t.textAlign=`right`,t.font=`600 28px ${f2}`,t.fillStyle=X.dim,t.fillText(`${o.gear.length} of 2`,662,246),t.textAlign=`left`},[...[0,1,2,3].map(e=>({id:`crew:${e}`,x:16+e*164,y:18,w:156,h:96,bare:!0})),{id:`sit`,x:16,y:126,w:650,h:74,label:x?`LEAVE ${G[this.sel].toUpperCase()}`:b?`Taken by ${b.name}`:`SIT HERE: PLAY AS ${G[this.sel].toUpperCase()}`,off:!x&&!!b,color:x?X.key:`#2f6b48`,size:30},...mx.map((e,t)=>({id:`gear:${e}`,x:16+t%2*329,y:262+Math.floor(t/2)*170,w:321,h:162,label:x0[e].name,sub:x0[e].blurb,on:o.gear.includes(e),off:o.gear.length>=2&&!o.gear.includes(e),size:30}))],s);let S=o.steps.length,C=Math.max(1,Math.ceil(S/px));this.pageFor!==`${this.sel}`&&(this.pageFor=`${this.sel}`,this.page=0),this.page=Math.min(C-1,Math.max(0,this.page));let w=o.steps.slice(this.page*px,(this.page+1)*px).map((e,t)=>{let r=this.page*px+t,i=a.issues.find(e=>e.crew===this.sel&&e.step===r);return{id:`step:${e.id}`,x:16,y:74+t*54,w:650,h:50,left:!0,label:`${r+1}  ${w2(n,e)}`,right:g2(a.steps[this.sel][r].end),on:e.id===this.active,color:e.id===this.after?`#4a3a72`:`#1d2434`,ink:i?i.bad?X.red:X.amber:X.paper,size:28}}),T=S?[...w,...[`wait`,`hold`,`signal`,`escape`].map((e,t)=>({id:`more:${e}`,x:16+t*164,y:560,w:156,h:70,label:{wait:`+ Wait`,hold:`+ Hold`,signal:`+ Signal`,escape:`+ Escape`}[e],size:28,off:e===`escape`&&o.steps.some(e=>e.act===`escape`)}))]:[{id:`sample`,x:60,y:300,w:562,h:110,label:`LOAD A STARTER PLAN`,size:38,color:`#8a5f14`}];if(T.push({id:`undo`,x:16,y:690,w:210,h:74,label:`Undo`,off:!this.undo.length,size:30},{id:`clear`,x:236,y:690,w:210,h:74,label:`Clear`,off:!S,size:30},...S?[{id:`sample`,x:456,y:690,w:210,h:74,label:`Starter`,size:30}]:[]),C>1&&T.push({id:`page:-1`,x:440,y:10,w:70,h:54,label:`<`,off:!this.page,size:34},{id:`page:1`,x:596,y:10,w:70,h:54,label:`>`,off:this.page===C-1,size:34}),r.right.set(`${this.built}|${this.active}|${this.after}|${this.page}|${this.undo.length>0}`,e=>{Y(e,`${G[this.sel]}'s steps`,20,50,{size:34,weight:800,color:s}),e.font=`600 28px ${f2}`,e.fillStyle=X.dim,e.textAlign=`right`,C>1?(e.textAlign=`center`,e.fillText(`${this.page+1}/${C}`,553,48)):S&&e.fillText(`about ${g2(a.total[this.sel])}`,662,50),e.textAlign=`left`,S?Y(e,this.after?`The next thing you point at goes after step ${o.steps.findIndex(e=>e.id===this.after)+1}.`:`Pick a step to change its timing or order.`,20,666,{size:27,color:this.after?`#c9a1ff`:X.dim,max:650}):(Y(e,`${G[this.sel]} has nothing to do and stays in the van.`,24,130,{size:30,max:630}),Y(e,`Point at the table to give the first step, or start from a plan that almost works:`,24,210,{size:30,max:630,color:X.dim}))},T,s),this.replay){let e=u4(this.replay,r.console.w,[{id:`close`,x:r.console.w-284,y:20,w:260,h:78,label:`Back to plan`,size:34}]);r.console.set(e.key,e.draw,e.keys)}else{let n=t.players.find(t=>t.id===e.me),i=t.players.filter(e=>e.seat!==null),a=i.filter(e=>e.ready).length,o=this.reh?Math.round(this.reh.progress*100):-1;r.console.set(`c|${o}|${n?.ready}|${l}|${a}|${i.length}|${d}|${u}|${this.armed}|${e.mySeat}|${t.host}`,()=>{},[{id:`rehearse`,x:24,y:28,w:440,h:178,label:this.reh?`Running ${o}%`:`REHEARSE`,size:52,color:`#35507e`,off:!u||!!this.reh},{id:`ready`,x:484,y:28,w:380,h:178,label:n?.ready?`READY ✓`:`READY`,size:52,on:n?.ready,off:e.mySeat===null},{id:`start`,x:884,y:28,w:592,h:178,label:l?this.armed?u?`${d} broken. START ANYWAY?`:`NO PLAN. START ANYWAY?`:i.length>1?`START  (${a}/${i.length} ready)`:`START THE JOB`:`${t.players.find(e=>e.id===t.host)?.name??`The host`} starts the job`,size:this.armed||!l?40:52,color:this.armed?`#9c2f24`:`#2f6b48`,off:!l}])}}placePopup(){let e=this.active&&!this.replay?this.routes.markers.find(e=>e.step.id===this.active):void 0;if(this.popup.mesh.visible=!!e&&!this.drag?.moved,!e||this.drag?.moved)return;let t=e.step,n=this.stage.level,r=t.act===`go`||t.act===`wait`||t.act===`hold`||t.act===`signal`,i=this.mine.steps.length,a=this.info.issues.find(t=>t.crew===e.crew&&t.step===e.index),o=(e,n)=>hx.map((r,i)=>({id:`${n}:${r}`,x:230+i*112,y:e,w:104,h:66,label:r,on:t.act===n&&t.signal===r,size:34}));this.popup.set(`${JSON.stringify(t)}|${e.index}|${i}|${a?.text}`,i=>{i.font=`800 32px ${f2}`,i.fillStyle=ix[e.crew],i.fillText(h2(i,`${e.index+1}  ${w2(n,t)}`,450),20,48),a&&(i.font=`600 25px ${f2}`,i.fillStyle=a.bad?X.red:X.amber,i.fillText(h2(i,a.text,460),20,82));for(let[e,n]of[[t.act===`wait`?`Wait ${t.secs??0}s`:r?`Wait here`:`Then wait`,142],[r?`Hold for`:`Then hold for`,218],[r?`Send signal`:`Then send`,294]])Y(i,e,20,n,{size:29,color:X.paper})},[{id:`x`,x:494,y:14,w:72,h:64,label:`×`,size:44},...[-5,-1,1,5].map((e,n)=>({id:`wait:${e}`,x:230+n*84,y:98,w:78,h:66,label:e>0?`+${e}`:`−${-e}`,off:e<0&&(t.act!==`wait`||(t.secs??0)<-e),size:32})),...o(174,`hold`),...o(250,`signal`),{id:`up`,x:18,y:346,w:122,h:84,label:`Earlier`,off:e.index===0,size:28},{id:`down`,x:148,y:346,w:110,h:84,label:`Later`,off:e.index===i-1,size:28},{id:`after`,x:266,y:346,w:164,h:84,label:`Insert after`,size:28},{id:`delete`,x:438,y:346,w:124,h:84,label:`Delete`,color:`#7a2a22`,size:28}],ix[e.crew]),this.stage.float(this.popup,e.pos,this.eye,.04)}},vx=6,yx={S:`#ffd76a`,A:X.green,B:X.blue,C:X.amber,BUSTED:X.red};function bx(e,t){let n=t=>{let n=vv(e,t);return n?`in the ${n.toLowerCase()}`:`outside`},r=e.guards.find(e=>e.id===t);if(r){let n=vv(e,r.route[0]);return`${mv(t)} walks the ${(n??`street`).toLowerCase()}`}let i=e.cameras.find(e=>e.id===t);if(i)return`A hidden camera ${n({x:i.x+Math.cos(i.dir),z:i.z+Math.sin(i.dir)})}`;let a=e.items.find(e=>e.id===t);return a?`${a.name}${a.locked?a.card?`: locked, takes a keycard`:`: locked`:``}`:t}var xx=class{root;stage=new ux;routes;replay=null;of=null;info=null;plan=null;held=0;focus=0;eye=new z;constructor(){this.root=this.stage.root,this.routes=new e3(ix,this.stage.toTable,.085),this.stage.table.add(this.routes.root)}enter(e){this.stage.enter(),this.of=null,e.audio.phase(`debrief`),e.audio.intensity(0),e.debrief&&e.audio.play(e.debrief.won?`win`:`lose`,void 0,.7)}exit(){this.stage.leave(),this.stage.mark(null),this.replay=null,this.of=null}start(e,t){this.of=t;let n=t.breakEvent;t.won?l4.delete(e.level.id):l4.set(e.level.id,{headline:t.headline,tip:t.tips[0]??``,event:n}),this.replay=new c4(t,n&&!(t.won&&t.grade===`S`)?n.t-vx:0),this.held=.8,this.focus=n?.crew??e.mySeat??0,this.stage.setLevel(e.level),this.stage.setIntel(e.room.intel),this.plan=structuredClone(e.room.plan),this.info=i4(e.level,this.plan,e.room.intel,[...G]),this.routes.build(e.level,this.plan,this.info,this.focus)}update(e,t){let n=t.debrief;if(!n||t.room.plan.levelId!==t.level.id)return;this.of!==n&&this.start(t,n),this.stage.setIntel(t.room.intel);let r=this.replay,i=this.stage;if(i.update(e,t),(this.held-=e)<=0)for(let n of r.update(e))t.audio.play(n.kind===`alarm`?`alarm`:n.kind===`busted`?`busted`:n.kind===`loot`?`cash`:`tick`,void 0,.3);i.show(r),i.mark(n.breakEvent&&!(n.won&&n.grade===`S`)&&r.t>=n.breakEvent.t-2.5?n.breakEvent:null),this.boards(t,n,r);let a=null;for(let e of[i.console,i.left,i.right,i.main])a=e.update(t.pointers)??a;i.console.dragId===`scrub`&&(r.playing=!1,r.seek(i.console.dragAt*r.dur));let o=null;for(let e of i.rays(t.pointers)){if(e.p.captured)continue;let n=i.floor(e),r=this.routes.pick(e.o,e.d);(n||r)&&(e.p.captured=!0,e.p.hitDistance=e.reach?.02:e.o.distanceTo(r?r.m.pos:n),r&&(o=r.m.step.id,e.p.triggerDown&&r.m.crew!==this.focus&&this.show(t,r.m.crew)))}if(this.routes.face(i.table.worldToLocal(t.camera.getWorldPosition(this.eye)),null,o),!a)return;t.audio.play(`click`,void 0,.5);let[s,c]=a.split(`:`);s===`again`?t.send({k:`again`}):s===`play`?(this.held=0,r.toggle()):s===`speed`?r.speed=r.speed===1?4:1:s===`break`&&n.breakEvent?(r.seek(n.breakEvent.t-vx),r.playing=!0):s===`crew`&&this.show(t,+c)}show(e,t){this.focus=t,this.routes.build(e.level,this.plan,this.info,t)}boards(e,t,n){let r=this.stage,{room:i,level:a}=e,o=`${i.attempt}|${i.intel.join()}|${JSON.stringify(i.best)}|${t.headline}`,s=y2(a,i.intel);r.main.set(o,e=>{let n=yx[t.grade],r=t.grade===`BUSTED`;e.save(),e.translate(170,150),e.rotate(-.09),e.strokeStyle=n,e.lineWidth=9,e.strokeRect(-135,-80,270,160),e.fillStyle=n,e.font=`900 ${r?62:150}px ${f2}`,e.textAlign=`center`,e.fillText(t.grade,0,r?22:54),e.restore(),Y(e,t.headline+`.`,350,88,{size:44,weight:800,max:720,line:52});let o=(t,n,r,i=X.paper)=>{Y(e,n,t,350,{size:28,color:X.dim}),Y(e,r,t,396,{size:38,weight:800,color:i})};o(40,`Take`,_2(t.take),t.take>=t.target?X.green:X.red),o(250,`Target`,_2(t.target),X.amber),o(460,`Time`,g2(t.time)),o(600,`Escaped`,`${t.escaped} of ${t.escaped+t.busted}`,t.busted?X.red:X.green),o(790,`Attempt`,`${Math.max(1,i.attempt)}`),o(940,`Best`,i.best[a.id]??`none`,yx[i.best[a.id]]??X.dim),Y(e,a.name,40,450,{size:28,color:X.dim})},[],yx[t.grade]),r.left.set(o,e=>{let n=Y(e,t.won?`Do it better`:`What to change`,24,62,{size:38,weight:800,color:X.amber})+22;(t.tips.length?t.tips:[`Nothing to add. That was clean.`]).forEach((t,r)=>{e.fillStyle=X.amber,e.beginPath(),e.arc(44,n-2,21,0,7),e.fill(),e.fillStyle=`#17120a`,e.font=`800 28px ${f2}`,e.textAlign=`center`,e.fillText(String(r+1),44,n+8),e.textAlign=`left`,n=Y(e,t,82,n+8,{size:31,max:575,line:40})+24})},[],X.amber),r.right.set(`${o}|${this.focus}`,e=>{let n=Y(e,`Now on your board`,24,62,{size:38,weight:800,color:`#c9a1ff`})+14;for(let r of t.newIntel)n=Y(e,bx(a,r),24,n+6,{size:31,max:630,line:39,weight:600})+12;t.newIntel.length||(n=Y(e,`Nothing new this time.`,24,n+6,{size:31,color:X.dim})+12),Y(e,s?`${b2(s)} still unknown.`:`You know everything about this place.`,24,n+8,{size:29,color:s?`#c9a1ff`:X.green,max:630});let r=this.plan.crew[this.focus].steps,i=t.breakEvent?.crew===this.focus?r.findIndex((e,n)=>this.info.steps[this.focus][n].end>=t.breakEvent.t):-1;Y(e,`${G[this.focus]}'s plan: ${r.length?`${r.length} steps`:`none`}`,24,560,{size:31,weight:700,color:ix[this.focus]}),i>=0&&Y(e,`It broke around step ${i+1}: ${w2(a,r[i])}.`,24,602,{size:29,max:630,line:36})},G.map((e,t)=>({id:`crew:${t}`,x:16+t*164,y:684,w:156,h:78,label:e,size:30,color:`#1d2434`,ink:ix[t],on:t===this.focus})),`#c9a1ff`);let c=r.console.w,l=u4(n,c,[...t.breakEvent&&!t.won?[{id:`break`,x:c-664,y:18,w:260,h:82,label:`Show the slip`,size:34}]:[],{id:`again`,x:c-392,y:18,w:368,h:82,label:t.won?`PLAN AGAIN`:`FIX THE PLAN`,size:42,color:`#a4540f`}]);r.console.set(l.key,l.draw,l.keys)}},Sx={patrol:0xffd27a,suspicious:0xff9a3c,chase:0xff4a40,camera:6080767,cop:7312895},Cx={go:r8.none,use:r8.use,wait:r8.wait,hold:r8.hold,signal:r8.signal,takedown:r8.zap,escape:r8.escape},wx=new z(0,1,0),Tx=new z(1,1,1),Ex=(e,t,n)=>{let r=t-e;return e+Math.atan2(Math.sin(r),Math.cos(r))*n},e5=()=>({fx:0,fz:0,fd:0,tx:0,tz:0,td:0,x:0,z:0,dir:0,speed:0,seen:!1}),t5=class{root=new pi;level=null;b=null;doors=null;loot=null;crew=[];crewT=[];guards=new Map;camDir=new Float32Array;camAlert=new Float32Array;cams=null;cars=null;beams=null;cones;ghosts;signs;line;shadows;lights;hemi=new cd(0xc4d2ff,4866136,1.9);sun=new Cd(0xffdcb0,1.5);old=null;scene=null;snap=null;lastTick=-1;since=0;gap=.1;time=0;power=1;flash=0;open=new Map;itemIx=new Map;carAt=[];pathIn=0;pathKey=``;stops=[];stopsFor=null;sound=new Map;siren=0;ledCam=0;ledPc=0;ledPower=0;ledCar=0;pos=new Map;m=new V;q=new gn;p=new z;cam=new z;look=new z;c=new H;closed=e=>{let t=this.b.grid.doors.get(e);return!!t&&!(this.open.get(t.item.id)??!1)};isOpen=e=>this.open.get(e)??!1;enter(e){this.exit();let t=this.level=e.level,n=this.root;n.name=`heist`,this.scene=e.scene,this.old={fog:e.scene.fog,bg:e.scene.background},e.scene.fog=new xi(1317944,16,70),e.scene.background=new H(1054510);let r=this.b=l6(t,!1);n.add(r.mesh),r.glass&&n.add(r.glass);let i=r.grid;n.add(this.skyDome(i.w/2,i.h/2)),this.sun.position.set(6,12,4),n.add(this.hemi,this.sun,this.sun.target),this.hemi.intensity=1.9,this.doors=new wb(i),n.add(this.doors.root),this.loot=new Eb(t,!1),this.loot.mesh&&n.add(this.loot.mesh),function(){for(let e=0;e<4;e++)ob(`crew`,e);for(let e=0;e<2;e++)ob(`guard`,e),ob(`police`,e)}();for(let e=0;e<4;e++){let r=new gb(`crew`,e),i=t.spawns[e];r.root.position.set(i.x,0,i.z),this.crew.push(r),this.crewT.push(e5()),n.add(r.root)}let a=t.cameras.length;this.camDir=new Float32Array(a),this.camAlert=new Float32Array(a),this.cams=new bc(Tb(),c3(0xa0b8e0,.4).material,Math.max(1,a)),this.cams.count=a,this.cams.frustumCulled=!1,this.cams.name=`cameras`,n.add(this.cams),t.cameras.forEach((e,t)=>{this.camDir[t]=e.dir}),this.cones=new n8(i,20),this.ghosts=new a8(24,!0),this.signs=new a8(48,!1),this.line=new o8(90,.03,!1),this.shadows=new s8(20),n.add(this.cones.mesh,this.ghosts.mesh,this.signs.mesh,this.line.mesh,this.shadows.mesh);let o=new bl(.045,.62,3.2,14,1,!0).translate(0,-1.6,0).rotateX(-Math.PI/2+.16+Math.PI);this.beams=new bc(o,new lu({transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying float vT; varying vec3 vN; varying vec3 vV; void main(){ vT=uv.y; mat4 m=modelViewMatrix*instanceMatrix; vec4 p=m*vec4(position,1.); vN=normalize(mat3(m)*normal); vV=normalize(-p.xyz); gl_Position=projectionMatrix*p; }`,fragmentShader:`varying float vT; varying vec3 vN; varying vec3 vV; void main(){ float f=abs(dot(normalize(vN),normalize(vV))); gl_FragColor=vec4(vec3(1.,.86,.6)*vT*vT*f*f*.34,1.); }`}),16),this.beams.count=0,this.beams.frustumCulled=!1,this.beams.renderOrder=6,this.beams.name=`beams`,n.add(this.beams);for(let e of t.policeSpawns.slice(0,3)){let t=[e.x,i.w-e.x,e.z,i.h-e.z],n=Math.abs(t[2])<3?2:Math.abs(t[3])<6?3:t.indexOf(Math.min(...t));this.carAt.push(n===2?{x:e.x,z:-2.2,rot:e.x>i.w/2?Math.PI/2:-Math.PI/2}:n===3?{x:e.x,z:i.h+2.2,rot:e.x>i.w/2?Math.PI/2:-Math.PI/2}:{x:n===0?-2.2:i.w+2.2,z:e.z,rot:0})}this.cars=new bc(function(){let e=new o3;e.powered=0;let t=0xe8ecf4;for(let[t,n]of[[-.8,1.4],[.8,1.4],[-.8,-1.4],[.8,-1.4]])e.add(new bl(.34,.34,.24,12),new V().makeRotationZ(Math.PI/2).setPosition(t,.34,n),1316380),e.add(new bl(.17,.17,.26,8),new V().makeRotationZ(Math.PI/2).setPosition(t,.34,n),0xa0a8b8);e.box(0,.28,0,1.84,.54,4.5,1713736,{faces:`tnsewb`}),e.box(0,.4,.15,1.86,.3,1.9,t,{glow:.1}),e.box(0,.82,-1.65,1.7,.03,1.1,1713736);for(let t of[-1,1])for(let n=0;n<6;n++)e.box(t*.935,.5+n%2*.09,-1.9+n*.7,.01,.09,.7,n%2?0xf0e050:4882687,{faces:`ew`,glow:.5});e.box(0,.82,.2,1.6,.5,2.2,1317932,{glow:.15}),e.box(0,1.32,.2,1.5,.06,1.95,t);for(let n of[-.78,.78])for(let r of[-.88,.2,1.25])e.box(n,.82,r,.06,.5,.08,t);e.box(0,1.38,.1,1.2,.05,.3,2106414);for(let t of[-.62,.62])e.box(t,.52,-2.26,.38,.16,.03,0xfff4dc,{faces:`n`,glow:1.4}),e.box(t,.54,2.26,.38,.14,.03,0xe03030,{faces:`s`,glow:.9});return e.box(0,.3,-2.3,1.7,.18,.1,2106414),e.build()}(),c3(9482495,.4).material,Math.max(1,this.carAt.length)),this.cars.frustumCulled=!1,this.cars.visible=!1,this.cars.name=`police cars`,n.add(this.cars);let s=t.items.filter(e=>e.locked||e.kind===`vault`).length,c=t.items.filter(e=>e.kind===`computer`||e.kind===`power`).length;this.ledCam=s*2,this.ledPc=this.ledCam+a,this.ledPower=this.ledPc+c,this.ledCar=this.ledPower,this.lights=new c8(this.ledCar+this.carAt.length*2+1),n.add(this.lights.mesh),n.add(this.powerBox(t)),n.add(this.sign(t)),t.items.forEach(e=>{this.pos.set(e.id,C3(t,e.id)),this.open.set(e.id,!1)}),this.lastTick=-1,this.snap=null,this.time=0,this.power=1,this.flash=0,this.pathIn=0,this.pathKey=``,this.stopsFor=null,this.siren=0,this.sound.clear(),e.snap&&this.receive(e.snap),this.update(0,e),e.renderer.compile(n,e.camera,e.scene)}exit(){if(this.level){for(let e of this.crew)e.dispose();for(let e of this.guards.values())e.fig.dispose();l3(this.root),this.sun.dispose(),this.hemi.dispose(),this.scene&&this.old&&(this.scene.fog=this.old.fog,this.scene.background=this.old.bg),this.crew=[],this.crewT=[],this.guards.clear(),this.itemIx.clear(),this.open.clear(),this.pos.clear(),this.carAt=[],this.stops=[],this.level=null,this.b=null,this.doors=null,this.loot=null,this.cams=this.cars=this.beams=null,this.snap=null,this.old=null,this.scene=null}}skyDome(e,t){let n=new eu(82,20,12),r=n.attributes.position,i=new Float32Array(r.count*3),a=new H(3814744),o=new H(1317944),s=new H(461596);for(let e=0;e<r.count;e++){let t=r.getY(e)/82;this.c.copy(t<.18?a:o).lerp(t<.18?o:s,t<.18?Math.max(0,t/.18):Math.min(1,(t-.18)*1.6)),this.c.toArray(i,e*3)}n.setAttribute(`color`,new no(i,3));let c=new Ss(n,new is({vertexColors:!0,side:1,fog:!1,depthWrite:!1}));return c.position.set(e,0,t),c.renderOrder=-10,c.name=`sky`,c}powerBox(e){let t=new pi,n=c3(0xffc060,.3).material;for(let r of e.items)if(r.kind===`power`){let e=this.b.grid.mount(r),i=new vl(.55,.8,.18),a=i.attributes.position.count,o=new Float32Array(a*3),s=new Float32Array(a*3);this.c.setHex(0xa8b0a0);for(let e=0;e<a;e++)this.c.toArray(o,e*3);i.setAttribute(`color`,new no(o,3)),i.setAttribute(`aFx`,new no(s,3)),i.translate(0,0,.09);let c=new Ss(i,n);c.position.copy(e.pos),c.rotation.y=e.rot,c.name=`power box`,t.add(c);let l=document.createElement(`canvas`);l.width=128,l.height=192;let u=l.getContext(`2d`);u.fillStyle=`#8f988a`,u.fillRect(0,0,128,192),u.strokeStyle=`#4c534c`,u.lineWidth=5,u.strokeRect(6,6,116,180),u.fillStyle=`#f2c230`,u.beginPath(),u.moveTo(64,26),u.lineTo(108,102),u.lineTo(20,102),u.fill(),u.fillStyle=`#16181c`,u.beginPath(),u.moveTo(70,44),u.lineTo(50,78),u.lineTo(62,78),u.lineTo(56,96),u.lineTo(78,68),u.lineTo(66,68),u.fill(),u.font=`700 24px system-ui`,u.textAlign=`center`,u.fillText(`POWER`,64,134),u.fillStyle=`#3a403c`,u.fillRect(96,146,14,28);let d=new ml(l);d.colorSpace=ht;let f=new Ss(new Tl(.53,.78).translate(0,0,.185),new is({map:d,color:0xd0d0d0}));f.material.addEventListener(`dispose`,()=>d.dispose()),c.add(f)}return t}sign(e){let t=new pi,n=this.b.grid,r=[...n.doors.values()].find(e=>e.item.id===`front`)??[...n.doors.values()].find(e=>e.outer);if(!r||!r.outer)return t;let i=document.createElement(`canvas`);i.width=1024,i.height=128;let a=i.getContext(`2d`);a.fillStyle=`#10141f`,a.fillRect(0,0,1024,128),a.strokeStyle=`#c9a050`,a.lineWidth=6,a.strokeRect(6,6,1012,116),a.font=`700 72px Georgia, serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#ffd890`,a.shadowColor=`#ff9a30`,a.shadowBlur=22,a.fillText(e.name.toUpperCase(),512,68,960);let o=new ml(i);o.colorSpace=ht,o.anisotropy=4;let s=new Ss(new Tl(4.8,.6),new is({map:o,fog:!1}));return s.material.addEventListener(`dispose`,()=>o.dispose()),s.position.set(r.cx+(r.alongX?0:r.outer*.72),3.48,r.cz+(r.alongX?r.outer*.72:0)),s.rotation.y=r.alongX?r.outer>0?0:Math.PI:r.outer*Math.PI/2,s.name=`sign`,t.add(s),t}receive(e){let t=this.lastTick<0||e.tick<this.lastTick||e.tick-this.lastTick>20;this.gap=t?.1:hn.clamp(this.gap*.7+this.since*.3,.05,.25),this.since=0,this.lastTick=e.tick,this.snap=e;let n=(e,n,r,i)=>{let a=t||!e.seen||Math.hypot(n-e.x,r-e.z)>3;e.fx=a?n:e.x,e.fz=a?r:e.z,e.fd=a?i:e.dir,a&&(e.x=n,e.z=r,e.dir=i),e.tx=n,e.tz=r,e.td=i,e.seen=!0};e.crew.forEach((e,t)=>{let r=this.crewT[t];r&&n(r,e.x,e.z,e.dir)});for(let t of e.guards){let e=this.guards.get(t.id);if(!e){let n=new gb(t.cop?`police`:`guard`,this.guards.size);this.root.add(n.root),this.guards.set(t.id,e={fig:n,tr:e5()})}n(e.tr,t.x,t.z,t.dir)}for(let t of e.items)this.open.set(t.id,t.open);for(let e of this.level.items)(e.kind===`loot`||e.kind===`keycard`)&&this.loot.setGone(e.id,!!this.item(e.id)?.done)}item(e){let t=this.snap,n=this.itemIx.get(e);return(n===void 0||t.items[n]?.id!==e)&&(n=t.items.findIndex(t=>t.id===e),this.itemIx.set(e,n)),t.items[n]}move(e,t){let n=Math.min(1.15,this.since/this.gap),r=e.x,i=e.z;e.x=e.fx+(e.tx-e.fx)*n,e.z=e.fz+(e.tz-e.fz)*n,e.dir=Ex(e.fd,e.td,Math.min(1,n));let a=t>0?Math.hypot(e.x-r,e.z-i)/t:0;e.speed+=(Math.min(a,4)-e.speed)*Math.min(1,t*10)}update(e,t){let n=this.b,r=this.level;if(!n||!r)return;this.time+=e,this.since+=e,t.snap&&t.snap!==this.snap&&t.snap.tick!==this.lastTick?this.receive(t.snap):t.snap&&(this.snap=t.snap);let i=this.snap;t.camera.getWorldPosition(this.cam),t.camera.getWorldDirection(this.look),this.lighting(e,i,n),this.doors.update(e,this.isOpen),this.shadows.begin(),this.ghosts.begin(),this.signs.begin(),this.cones.begin(),i&&(this.people(e,t,i),this.watchers(e,i,r),this.things(e,t,i,r),this.plan(e,t,i,r),this.police(e,t,i)),this.shadows.end(),this.ghosts.end(),this.signs.end(),this.cones.end(),this.lights.flush(),this.line.time.value=this.time}lighting(e,t,n){let r=!t||t.power;this.power+=(+!!r-this.power)*Math.min(1,e*(r?5:9)),this.power<.004&&(this.power=0);let i=n.u,a=!!t&&t.alarm!==null,o=!!t&&t.policeAt!==null&&t.t>=t.policeAt;i.uPower.value=this.power;let s=a?.5+.5*Math.sin(this.time*Math.PI*.8):0;i.uLamp.value.setRGB(1.05,1-.38*s*!!a-(a?.08:0),1-.45*s-(a?.1:0)),this.flash+=(+!!o-this.flash)*Math.min(1,e*1.2);let c=Math.sin(this.time*Math.PI*1.25),l=this.smooth(c),u=this.smooth(-c);i.uFlash.value.setRGB(.95*l+.05*u,.06,1.2*u+.1*l).multiplyScalar(this.flash*1.15);let d=.58+.42*this.power;i.uIn.value.setRGB(.42,.46,.62).multiplyScalar(d),i.uInLow.value.setRGB(.3,.31,.42).multiplyScalar(d),i.uTorchOn.value=1-this.power,i.uTorch.value.copy(this.cam),i.uTorch.value.y-=.12,i.uTorchDir.value.copy(this.look),this.hemi.intensity=1+.9*this.power,this.sun.intensity=.35+1.15*this.power+this.flash*.6,this.sun.color.setHex(0xffdcb0),this.flash>.01&&this.sun.color.lerp(this.c.setRGB(l+.15,.25,u+.2),this.flash*.55)}smooth(e){let t=Math.min(1,Math.max(0,e*1.4));return t*t*(3-2*t)}people(e,t,n){let r=this.b.van,i=0;for(let a=0;a<4;a++){let o=n.crew[a],s=this.crew[a],c=this.crewT[a];if(!o){s.root.visible=!1;continue}this.move(c,e);let l=a===t.mySeat&&(o.status===`active`||o.status===`cuffing`);s.root.visible=!l;let u=o.status===`escaped`,d=u?i++:0;if(l){this.sounds(e,t,a,o,c,s,!0);continue}if(u){let t=d%2?1:-1,n=.95+(d>>1)*.75;this.p.set(t*.72,0,-n).applyAxisAngle(wx,r.rot),s.root.position.set(r.x+this.p.x,.5,r.z+this.p.z),s.root.rotation.y=r.rot+t*Math.PI/2,s.animate(e,`seated`,0,!1,o.loot.length);continue}let f=o.bot||o.status!==`active`?void 0:this.poseOf(t,a);if(f&&Math.hypot(f.head[0]-c.x,f.head[2]-c.z)<1.6)s.applyPose(f,e,o.loot.length);else{let t=o.status===`busted`?`cuffed`:o.status===`cuffing`?`handsup`:o.using?`using`:`idle`;s.root.position.set(c.x,0,c.z),s.root.rotation.y=x6(c.dir),s.animate(e,t,t===`idle`?c.speed:0,o.crouch,o.loot.length)}this.shadows.add(s.root.position.x,s.root.position.z,.42);let p=s.root.position.x,m=s.root.position.z,h=Math.hypot(p-this.cam.x,m-this.cam.z),g=t.room?.plan?.crew[a]?.steps[o.stepIndex];if(h>1.2&&!(o.using&&(this.item(o.using)?.progress??0)>0)){let e=s.top+.22,t=o.status!==`active`;this.ghosts.add(p,e,m,.075+h*.0085,t?0xff4a40:b6[a],o.status===`busted`?r8.down:t?r8.bang:o.using?r8.use:o.seen>.1?r8.eye:g&&o.bot&&!o.moving?Cx[g.act]??r8.none:r8.none,1,h>14?.75:.95,!1,!0)}this.sounds(e,t,a,o,c,s,!1)}}poseOf(e,t){for(let n of e.room.players)if(n.seat===t&&n.id!==e.me)return e.poses.get(n.id)}sounds(e,t,n,r,i,a,o){!o&&a.stepped&&Math.hypot(i.x-this.cam.x,i.z-this.cam.z)<11&&t.audio.play(`step`,{x:i.x,y:.1,z:i.z},r.crouch?.25:.6);let s=`use`+n;if(!r.using){this.sound.delete(s);return}let c=(this.sound.get(s)??0)-e;if(c>0){this.sound.set(s,c);return}let l=this.level.items.find(e=>e.id===r.using),u=l&&this.pos.get(l.id);l&&u&&(l.kind===`vault`?(t.audio.play(`drill`,u,.9),this.sound.set(s,1.1)):l.kind===`door`&&l.locked?(t.audio.play(`lockpick`,u,.7),this.sound.set(s,.9)):l.kind===`computer`?(t.audio.play(`hack`,u,.7),this.sound.set(s,1.2)):this.sound.set(s,1))}watchers(e,t,n){let r=0;for(let n of t.guards){let i=this.guards.get(n.id);if(!i)continue;let a=i.tr,o=i.fig;this.move(a,e);let s=n.mode===`down`,c=s?`down`:n.mode===`chase`?`chase`:n.mode===`suspicious`&&a.speed<.3?`alert`:`idle`;o.root.position.set(a.x,0,a.z),o.root.rotation.y=x6(a.dir),o.animate(e,c,s?0:a.speed),this.shadows.add(a.x,a.z,s?.7:.44);let l=n.mode===`chase`?Sx.chase:n.mode===`suspicious`?Sx.suspicious:n.cop?Sx.cop:Sx.patrol;if(o.rim(s?5267584:l,n.mode===`patrol`?.35:.6),s)continue;let u=Math.hypot(a.x-this.cam.x,a.z-this.cam.z);if(u<26&&(this.c.setHex(l),n.mode!==`chase`&&n.alert>0&&this.c.lerp(n5,Math.min(1,n.alert)*.85),this.cones.add(a.x,a.z,a.dir,K.guardFov,K.guardRange*(t.power||n.cop?1:K.darkRange),this.c.r,this.c.g,this.c.b,this.closed)),r<16){let e=o.root.rotation.y,t=c===`chase`||c===`alert`?1.33:1.05;this.p.set(.27,t,-.42).applyAxisAngle(wx,e),this.m.compose(this.p.set(a.x+this.p.x,t,a.z+this.p.z),this.q.setFromAxisAngle(wx,e),Tx),this.beams.setMatrixAt(r++,this.m)}if(n.alert>.02||n.mode!==`patrol`){this.c.setHex(0xffd24a).lerp(n5,Math.min(1,n.alert));let e=n.mode===`chase`;this.ghosts.add(a.x,o.top+.34,a.z,.15+u*.012,e?Sx.chase:this.c.getHex(),e?r8.bang:n.mode===`suspicious`?r8.q:r8.eye,e?1:Math.max(.04,n.alert),1,!1,e)}}this.beams.count=r,this.beams.instanceMatrix.needsUpdate=!0,n.cameras.forEach((n,r)=>{let i=t.cameras.find(e=>e.id===n.id),a=Math.min(1,e*12);i&&(this.camDir[r]=Ex(this.camDir[r],i.dir,a),this.camAlert[r]+=(i.alert-this.camAlert[r])*a);let o=this.camAlert[r],s=!!i?.on,c=this.camDir[r];this.cams.setMatrixAt(r,this.m.compose(this.p.set(n.x,2.62,n.z),this.q.setFromAxisAngle(wx,x6(c)),Tx));let l=s?o>.05?1.6:.9:.1;if(this.lights.set(this.ledCam+r,n.x+Math.cos(c)*.1,2.72,n.z+Math.sin(c)*.1,.045,.03,.045,0,s?o>.05?16724e3:4247807:4210752,l),!s)return;let u=Math.hypot(n.x-this.cam.x,n.z-this.cam.z);u<26&&(this.c.setHex(Sx.camera).lerp(n5,Math.min(1,o*1.1)),this.cones.add(n.x,n.z,c,n.fov,n.range,this.c.r,this.c.g,this.c.b,this.closed)),o>.02&&(this.c.setHex(0xffd24a).lerp(n5,Math.min(1,o)),this.ghosts.add(n.x,2.35,n.z,.14+u*.012,this.c.getHex(),r8.camera,o))}),this.cams.instanceMatrix.needsUpdate=!0}things(e,t,n,r){let i=0,a=this.ledPc,o=t.mySeat===null?void 0:n.crew[t.mySeat]?.using;for(let e of r.items){let t=this.item(e.id),r=this.pos.get(e.id);if(e.locked||e.kind===`vault`){let n=this.b.grid.doors.get(this.b.grid.key(Math.floor(e.x),Math.floor(e.z))),r=!t||t.done||t.open?4259712:e.card?5290239:0xff4030,a=n.alongX?0:Math.PI/2,o=n.glass?.48:e.kind===`vault`?.62:.56,s=n.glass?.06:.555;for(let t of[-1,1])this.lights.set(i++,n.cx+(n.alongX?o*(n.off<0?-1:1):t*s),1.22,n.cz+(n.alongX?t*s:-o*(n.off<0?-1:1)),.06,e.card?.15:.09,.04,a,r,1)}if(e.kind===`computer`||e.kind===`power`){let r=this.b.grid.mount(e),i=!!t?.done,o=e.kind===`power`,s=o?n.power:!i,c=Math.sin(r.rot),l=Math.cos(r.rot),u=o?.2:.36,d=o?.2:.1;this.lights.set(a++,r.pos.x+c*d+l*u,r.pos.y+(o?.32:.03),r.pos.z+l*d-c*u,.05,.05,.05,r.rot,o?s?4259712:16724e3:i?4259712:0xff9a30,1)}if(t&&t.progress>.001&&t.progress<1&&!t.done&&e.id!==o){let i=n.crew.findIndex(t=>t.using===e.id),a=this.cam.distanceTo(r);this.ghosts.add(r.x,r.y+.42,r.z,.12+a*.01,i>=0?b6[i]:9081768,e.kind===`loot`?r8.loot:r8.use,t.progress,i>=0?1:.6)}}}plan(e,t,n,r){let i=t.mySeat,a=i===null?null:n.crew[i];if(i===null||!a||a.status!==`active`&&a.status!==`cuffing`){this.pathKey&&=(this.line.clear(),``);return}let o=t.room.plan.crew[i]?.steps??[],s=b6[i];if(this.stopsFor!==o){this.stopsFor=o,this.pathKey=``;let e=new Map;this.stops=o.map((t,n)=>{let i=sv(r,null,t,1.5)??t,a=`${Math.round(i.x*2)},${Math.round(i.z*2)}`,o=e.get(a)??0;e.set(a,o+1);let s=o*1.05;return{x:i.x+(o?Math.cos(s)*.42:0),z:i.z+(o?Math.sin(s)*.42:0),n:n+1,act:t.act}})}for(let e=this.stops.length-1;e>=0;e--){let t=this.stops[e],n=e===a.stepIndex,r=e<a.stepIndex;r&&e<a.stepIndex-1||this.signs.add(t.x,.045+(n?.006:0),t.z,n?.31+.02*Math.sin(this.time*4):.2,r?8423576:s,t.n<40?t.n:r8.none,1,r?.35:n?1:.7,!0,n)}let c=this.stops[a.stepIndex],l=c&&c.act!==`escape`?c:r.van;if(c){let e=Math.hypot(l.x-this.cam.x,l.z-this.cam.z);e>1.6&&this.ghosts.add(l.x,2+Math.sin(this.time*2)*.05,l.z,.1+e*.011,s,c.act===`go`?c.n<40?c.n:r8.none:Cx[c.act],1,.95)}if(this.pathIn-=e,this.pathIn>0)return;this.pathIn=.45;let u={x:this.cam.x,z:this.cam.z},d=Math.hypot(u.x-a.x,u.z-a.z)<1?u:a,f=`${Math.round(d.x*4)},${Math.round(d.z*4)},${a.stepIndex},${a.loot.length}`;if(f===this.pathKey)return;this.pathKey=f,this.line.clear();let p=r.van,m=[];for(let e=0;e<40;e++)m.push({x:p.x+Math.cos(e/20*Math.PI)*p.r,z:p.z+Math.sin(e/20*Math.PI)*p.r});this.line.add(m,.06,a.loot.length?6356888:0xffd060,!0);let h=cv(r,n,d,l);h.length||(h=cv(r,null,d,l)),h.length&&this.line.add([d,...h],.07,s)}police(e,t,n){let r=n.policeAt===null?99:n.policeAt-n.t,i=r<4;this.cars.visible=i;let a=Math.sin(this.time*Math.PI*1.25);if(i)this.carAt.forEach((e,t)=>{let n=Math.max(0,Math.min(1,(r+.4+t*.35)/4)),i=n*n*38;this.p.set(0,0,i).applyAxisAngle(wx,e.rot);let o=e.x+this.p.x,s=e.z+this.p.z;this.cars.setMatrixAt(t,this.m.compose(this.p.set(o,-.06,s),this.q.setFromAxisAngle(wx,e.rot),Tx));let c=t%2?-a:a,l=Math.cos(e.rot),u=-Math.sin(e.rot),d=Math.sin(e.rot)*.1,f=Math.cos(e.rot)*.1;this.lights.set(this.ledCar+t*2,o+l*-.32+d,1.46,s+u*-.32+f,.5,.13,.22,e.rot,0xff2828,.22+1.3*this.smooth(c)),this.lights.set(this.ledCar+t*2+1,o+l*.32+d,1.46,s+u*.32+f,.5,.13,.22,e.rot,3170559,.22+1.5*this.smooth(-c))}),this.cars.instanceMatrix.needsUpdate=!0,this.siren-=e,this.siren<=0&&this.carAt[0]&&(t.audio.play(`siren`,{x:this.carAt[0].x,y:1.4,z:this.carAt[0].z},.8),this.siren=14);else for(let e=0;e<this.carAt.length*2;e++)this.lights.set(this.ledCar+e,0,-5,0,.001,.001,.001,0,0)}onEvents(e,t){for(let n of e){let e=n.crew===void 0?void 0:this.crewT[n.crew],r=(n.id?this.pos.get(n.id):void 0)??(n.x!==void 0&&n.z!==void 0?{x:n.x,y:1.3,z:n.z}:e?{x:e.x,y:1.3,z:e.z}:void 0),i=t.audio,a=this.level?.items.find(e=>e.id===n.id)?.kind;switch(n.kind){case`done`:i.play(a===`door`||a===`vault`?`door`:`click`,r,.9);break;case`loot`:i.play(`cash`,r,.8);break;case`suspicious`:i.play(`suspicious`,r,.9);break;case`spotted`:i.play(`spotted`,r,1);break;case`alarm`:i.play(`alarm`,void 0,.8);break;case`takedown`:i.play(`zap`,r,1);break;case`bodyfound`:case`radio`:i.play(`spotted`,r,.8);break;case`power`:i.play(`power`,r,1);break;case`cameras`:i.play(`hack`,r,.9);break;case`cuffing`:i.play(`cuff`,r,.9);break;case`busted`:i.play(`busted`,r,.8);break;case`escaped`:i.play(`escaped`,r,.8);break;case`signal`:i.play(`signal`,void 0,.8)}}}},n5=new H(Sx.chase),r5=`#4a5164`,i5=`#e0a03c`,a5=`#6d768e`;function o5(e,t,n,r,i,a=0,o=0){e.rotateX(a),e.rotateZ(o),e.translate(n,r,i);let s=new H(t),c=e.attributes.position.count,l=new Float32Array(c*3),u=e.attributes.normal;for(let e=0;e<c;e++){let t=.42+.58*Math.max(0,.5+.42*u.getY(e)+.22*u.getX(e)+.2*u.getZ(e));l.set([s.r*t,s.g*t,s.b*t],e*3)}return e.setAttribute(`color`,new no(l,3)),e}var s5=(e,t)=>o5(new yl(.0095,t,3,8),r5,e,0,-t/2-.004,Math.PI/2),c5=new is({vertexColors:!0}),l5=class{root=new pi;tip=new fi;body=new pi;index;rest;hand=null;t=0;g=0;s;constructor(e){let t=this.s=e===`left`?1:-1,n=h8([o5(new eu(.044,12,8).scale(.95,.42,1.05),r5,0,0,0),o5(new vl(.062,.006,.05),a5,0,.017,-.008),o5(new bl(.031,.036,.055,12,1,!0),r5,0,0,.062,Math.PI/2),o5(new tu(.035,.005,6,14),i5,0,0,.086),o5(new yl(.011,.036,3,8),r5,t*.046,-.004,-.018,Math.PI/2,0).rotateY(-t*.25)].map(e=>e.index?e.toNonIndexed():e));this.index=new Ss(s5(0,.052),c5),this.index.position.set(t*.027,0,-.038),this.rest=new Ss(h8([s5(t*.008,.056),s5(-t*.011,.05),s5(-t*.029,.04)]),c5),this.rest.position.set(0,0,-.038),this.tip.position.set(t*.02,0,-.08),this.body.add(new Ss(n,c5),this.index,this.rest,this.tip),this.root.add(this.body),this.tracked(null)}tracked(e){this.hand=e,this.body.position.set(0,0,e?0:.02),this.body.rotation.set(0,0,e?0:this.s*.8),this.root.position.set(0,0,0),this.root.quaternion.identity()}align(e,t){this.hand||this.root.quaternion.copy(e.quaternion).invert().multiply(t.quaternion)}curl(e,t){if(this.hand){let e=this.hand.joints?.[`middle-finger-metacarpal`]??this.hand.joints?.wrist;e&&(this.root.position.copy(e.position),this.root.quaternion.copy(e.quaternion))}this.t+=(e-this.t)*.4,this.g+=(t-this.g)*.4,this.index.rotation.x=-.15-this.t*1.25,this.rest.rotation.x=-.3-this.g*1.35}},u5={stick:3,a:4,b:5},d5=class{hand;active=!1;origin=new z;direction=new z(0,0,-1);tip=new z;quat=new gn;trigger=!1;triggerDown=!1;triggerUp=!1;grip=!1;gripDown=!1;gripUp=!1;captured=!1;hitDistance=6;source=null;stick={x:0,y:0};held=[!1,!1,!1];was=[!1,!1,!1];quietUntil=0;glove;beam;dot;constructor(e){this.hand=e,this.glove=new l5(e),this.beam=function(){let e=new bl(.0012,.0025,1,6,1,!0);e.rotateX(-Math.PI/2),e.translate(0,0,-.5);let t=new Ss(e,new is({color:`#ffd68a`,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1}));return t.frustumCulled=!1,t.renderOrder=50,t}(),this.dot=function(){let e=new Ss(new eu(.008,10,8),new is({color:`#fff1cf`,depthTest:!1,transparent:!0,toneMapped:!1}));return e.renderOrder=60,e}()}pulse(e,t){let n=performance.now();if(n<this.quietUntil&&e<.4)return;this.quietUntil=n+t;let r=(this.source?.gamepad)?.hapticActuators?.[0];try{r?.pulse?.(Math.min(1,e),t)?.catch?.(()=>{})}catch{}}pressed(e){let t=u5[e]-3;return this.held[t]&&!this.was[t]}buttons(e){let t=e?this.source?.gamepad?.buttons:void 0,n=e?this.source?.gamepad?.axes:void 0;this.edge(!!t?.[0]?.pressed||(t?.[0]?.value??0)>.6,!!t?.[1]?.pressed||(t?.[1]?.value??0)>.6);for(let e=0;e<3;e++)this.was[e]=this.held[e],this.held[e]=!!t?.[e+3]?.pressed;let r=e=>Math.abs(e)<.15?0:(e-Math.sign(e)*.15)/.85;this.stick.x=r(n?.[2]??0),this.stick.y=r(n?.[3]??0)}edge(e,t){this.triggerDown=e&&!this.trigger,this.triggerUp=!e&&this.trigger,this.trigger=e,this.gripDown=t&&!this.grip,this.gripUp=!t&&this.grip,this.grip=t}},f5=class{hand=`mouse`;active=!0;origin=new z;direction=new z(0,0,-1);tip=new z;trigger=!1;triggerDown=!1;triggerUp=!1;grip=!1;gripDown=!1;gripUp=!1;captured=!1;hitDistance=30;pulse(){}},p5=class{renderer;wantsLock;left=new d5(`left`);right=new d5(`right`);mouse=new f5;pointers=[this.left,this.right,this.mouse];keys=new Set;hits=new Set;hitsNext=new Set;look={x:0,y:0};locked=!1;dragging=!1;cursor=new R;btn={l:!1,m:!1};ray=new mf;wasL={t:!1,g:!1};tmp=new z;q=new gn;lastClick=0;constructor(e,t,n){this.renderer=e,this.wantsLock=n;for(let n of[0,1]){let r=e.xr.getController(n),i=e.xr.getControllerGrip(n),a=e.xr.getHand(n);t.add(r,i,a),r.addEventListener(`connected`,e=>{let t=e.data.handedness;if(t!==`left`&&t!==`right`)return;let n=this[t];n.source=e.data;let o=!!e.data.hand;(o?a:i).add(n.glove.root),r.add(n.beam,n.dot),n.glove.tracked(o?a:null),n.active=!0}),r.addEventListener(`disconnected`,e=>{for(let t of[this.left,this.right])t.source===e.data&&(t.source=null,t.active=!1,t.buttons(!1),t.glove.root.removeFromParent(),t.beam.removeFromParent(),t.dot.removeFromParent())})}let r=e.domElement;r.addEventListener(`contextmenu`,e=>e.preventDefault()),r.addEventListener(`pointerdown`,e=>{if(this.place(e),this.lastClick=performance.now(),e.button===2){this.dragging=!0;try{r.setPointerCapture(e.pointerId)}catch{}}e.button===0&&(this.wantsLock()&&!this.locked?this.lock():this.btn.l=!0),e.button===1&&(this.btn.m=!0,e.preventDefault())}),addEventListener(`pointerup`,e=>{e.button===2&&(this.dragging=!1),e.button===0&&(this.btn.l=!1),e.button===1&&(this.btn.m=!1)}),addEventListener(`pointermove`,e=>{this.place(e),(this.locked||this.dragging)&&(this.look.x+=m5(e.movementX),this.look.y+=m5(e.movementY))}),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===r,this.locked||(this.btn.l=!1,this.onUnlock())}),addEventListener(`keydown`,e=>{h5(e)||(([`Space`,`Tab`].includes(e.code)||e.code.startsWith(`Arrow`))&&e.preventDefault(),e.repeat||this.hitsNext.add(e.code),this.keys.add(e.code))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.release())}onUnlock=()=>{};lock(){try{this.renderer.domElement.requestPointerLock()?.catch?.(()=>{})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}release(){this.keys.clear(),this.hitsNext.clear(),this.btn.l=this.btn.m=!1,this.dragging=!1}hit(e){return this.hits.has(e)}place(e){let t=this.renderer.domElement.getBoundingClientRect();this.cursor.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2)}update(e,t,n){[this.hits,this.hitsNext]=[this.hitsNext,this.hits],this.hitsNext.clear();for(let e of[this.left,this.right]){e.captured=!1,e.hitDistance=6;let r=e.beam.parent;e.active=t&&n&&!!e.source&&!!r?.visible,e.buttons(e.active),e.active&&r&&(r.updateWorldMatrix(!0,!1),r.matrixWorld.decompose(e.origin,e.quat,this.tmp),e.direction.set(0,0,-1).applyQuaternion(e.quat).normalize(),e.glove.root.parent&&e.glove.align(e.glove.root.parent,r),e.glove.root.updateWorldMatrix(!0,!0),e.glove.tip.getWorldPosition(e.tip),e.glove.curl(+!!e.trigger,+!!e.grip))}let r=this.mouse;r.active=!t,r.captured=!1,r.hitDistance=30,this.ray.setFromCamera(this.locked?new R(0,0):this.cursor,e),r.origin.copy(this.ray.ray.origin),r.direction.copy(this.ray.ray.direction),r.tip.copy(r.origin).addScaledVector(r.direction,.35);let i=this.btn.l&&!t,a=this.btn.m&&!t;r.trigger=i,r.triggerDown=i&&!this.wasL.t,r.triggerUp=!i&&this.wasL.t,r.grip=a,r.gripDown=a&&!this.wasL.g,r.gripUp=!a&&this.wasL.g,this.wasL={t:i,g:a}}drawRays(e){for(let t of[this.left,this.right]){let n=t.captured||t.hitDistance<6,r=t.active&&(e||n);if(t.beam.visible=r,t.dot.visible=r&&n,!r)continue;let i=n?t.hitDistance:1.2;t.beam.scale.set(1,1,i),t.beam.material.opacity=n?.6:.25,t.dot.position.set(0,0,-i),t.dot.scale.setScalar(Math.max(.6,i*.8))}}},m5=e=>Math.max(-120,Math.min(120,e||0)),h5=e=>e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement,g5=`busted.settings`,_5={name:``,move:`smooth`,turn:`45`,vignette:!0,height:0,volume:.8},v5=[`smooth`,`teleport`],y5=[`30`,`45`,`90`,`smooth`],b5=[0,.2,.4,.6],x5=[1,.8,.5,.25,0],S5=function(){try{let e={..._5,...JSON.parse(localStorage.getItem(g5)??`{}`)};return v5.includes(e.move)||(e.move=_5.move),y5.includes(e.turn)||(e.turn=_5.turn),e.height=b5.includes(Number(e.height))?Number(e.height):0,e.name=String(e.name).slice(0,16),e.vignette=!!e.vignette,e.volume=Math.min(1,Math.max(0,Number(e.volume)||0)),e}catch{return{..._5}}}();function C5(e){Object.assign(S5,e);try{localStorage.setItem(g5,JSON.stringify(S5))}catch{}}var w5=(e,t)=>e[(e.indexOf(t)+1)%e.length],T5={volume:()=>S5.volume?`Volume: ${Math.round(S5.volume*100)}%`:`Sound off`,move:()=>S5.move===`smooth`?`Move: smooth`:`Move: teleport`,turn:()=>S5.turn===`smooth`?`Turn: smooth`:`Turn: ${S5.turn}°`,vignette:()=>`Vignette: ${S5.vignette?`on`:`off`}`,height:()=>S5.height?`Seated: +${Math.round(S5.height*100)} cm`:`Standing height`},E5=1.65,e7=.55,t7=class{camera;root=new pi;body=new R(0,1.35);head=new z;pitch=0;crouch=!1;moving=!1;teleported=0;toggled=!1;physical=!1;stand=0;drop=0;turnArmed=!0;speedNow=0;vig=0;wall=0;fade=0;fadeTarget=0;onFaded=null;veil;arc;ring;aim=null;q=new gn;v=new z;constructor(e,t){this.camera=e,this.root.name=`rig`,this.root.add(e),t.add(this.root),e.position.set(0,E5,0),e.rotation.order=`YXZ`,this.veil=new Ss(new eu(.25,24,16),new lu({uniforms:{fade:{value:0},vig:{value:0}},side:1,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 p; uniform float fade, vig; void main(){ float c = -normalize(p).z; float edge = mix(-1.0, 0.86, vig); float a = vig > 0.01 ? 1.0 - smoothstep(edge - 0.16, edge + 0.04, c) : 0.0; gl_FragColor = vec4(0.004, 0.006, 0.012, max(a, fade)); }`})),this.veil.renderOrder=900,this.veil.frustumCulled=!1,this.veil.visible=!1,e.add(this.veil),this.arc=new cl(new yo().setAttribute(`position`,new no(new Float32Array(75),3)),new el({color:`#7fd4ff`,toneMapped:!1})),this.ring=new Ss(new El(.2,.28,32).rotateX(-Math.PI/2),new is({color:`#7fd4ff`,toneMapped:!1,transparent:!0,depthWrite:!1,side:2}));for(let e of[this.arc,this.ring])e.frustumCulled=!1,e.visible=!1,e.renderOrder=55,t.add(e)}get dir(){return this.camera.getWorldDirection(this.v),Math.atan2(this.v.z,this.v.x)}blink(e){return!this.onFaded&&(this.fadeTarget=1,this.onFaded=()=>{e(),this.fadeTarget=0},!0)}exitVR(){let e=this.dir,{x:t,y:n}=this.body;this.camera.position.set(0,E5,0),this.camera.rotation.set(0,0,0),this.camera.scale.set(1,1,1),this.pitch=0,this.resetHeight(),this.place(t,n,e)}resetHeight(){this.stand=0,this.toggled=!1,this.physical=!1}readHead(){return this.root.updateMatrixWorld(!0),this.camera.getWorldPosition(this.head),this.head}place(e,t,n,r=0){this.readHead(),this.turn(this.dir-n),this.root.position.y=r,this.shift(e-this.head.x,t-this.head.z),this.body.set(e,t)}shift(e,t){this.root.position.x+=e,this.root.position.z+=t,this.readHead()}turn(e){this.readHead();let t=this.root.position,n=this.head,r=t.x-n.x,i=t.z-n.z,a=Math.cos(e),o=Math.sin(e);t.x=n.x+r*a+i*o,t.z=n.z-r*o+i*a,this.root.rotation.y+=e,this.readHead()}correct(e,t,n){let r=(e-this.body.x)*n,i=(t-this.body.y)*n;this.body.x+=r,this.body.y+=i,this.shift(r,i)}toggleCrouch(){this.toggled=!this.toggled}slide(e,t,n){let r=this.body,i=r.x,a=r.y,o=n.move({x:i,z:a},e,t);return r.set(o.x,o.z),{x:o.x-i,z:o.z-a}}update(e,t,n,r,i){if(t){let t=n.right.stick.x;S5.turn===`smooth`?t&&this.turn(-t*2.2*e):Math.abs(t)<.3?this.turnArmed=!0:this.turnArmed&&Math.abs(t)>.6&&(this.turnArmed=!1,this.turn(-Math.sign(t)*hn.degToRad(Number(S5.turn))),n.right.pulse(.2,12))}else n.look.x&&this.turn(-n.look.x*.0023),this.pitch=hn.clamp(this.pitch-n.look.y*.0023,-1.45,1.35),this.camera.rotation.set(this.pitch,0,0),n.hit(`KeyC`)&&this.toggleCrouch();n.look.x=n.look.y=0;let a=this.camera.position.y;if(t){if(a>.5){this.stand=this.stand?Math.max(this.stand,a):a;let e=a/this.stand;this.physical=this.physical?e<.82:e<.74}}else this.physical=!1;this.crouch=this.toggled||this.physical;let o=this.toggled&&!this.physical&&!i?e7:0;this.drop+=(o-this.drop)*Math.min(1,e*12),t?i||(this.root.position.y=S5.height-this.drop):(this.camera.position.set(0,E5-this.drop,0),i||(this.root.position.y=0)),this.readHead();let s=0,c=0;if(t)S5.move===`smooth`&&(s=n.left.stick.x,c=n.left.stick.y);else{let e=n.keys,t=(t,n)=>e.has(t)||e.has(n)?1:0;s=t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`),c=t(`KeyS`,`ArrowDown`)-t(`KeyW`,`ArrowUp`)}let l=Math.hypot(s,c);l>1&&(s/=l,c/=l),r.frozen&&(s=c=0);let u=this.body.x,d=this.body.y,f=s!==0||c!==0;if(!r.frozen&&(this.slide(this.head.x-this.body.x,this.head.z-this.body.y,r),f)){let t=this.dir,n=-c,i=s,a=Math.cos(t)*n-Math.sin(t)*i,o=Math.sin(t)*n+Math.cos(t)*i,l=this.slide(a*r.speed*e,o*r.speed*e,r);this.shift(l.x,l.z);let u=this.head.x-this.body.x,d=this.head.z-this.body.y;Math.hypot(u,d)>.02&&this.shift(-u*Math.min(1,e*6),-d*Math.min(1,e*6))}t&&S5.move===`teleport`&&!r.frozen?this.teleport(n,r):(this.aim=null,this.arc.visible=this.ring.visible=!1),this.speedNow+=(Math.hypot(this.body.x-u,this.body.y-d)/Math.max(e,.001)-this.speedNow)*Math.min(1,e*10),this.moving=this.speedNow>.25;let p=i||r.frozen||r.soft?0:Math.hypot(this.head.x-this.body.x,this.head.z-this.body.y);this.wall+=(hn.smoothstep(p,.12,.28)-this.wall)*Math.min(1,e*14),this.vig+=((t&&S5.vignette&&(f||S5.turn===`smooth`&&n.right.stick.x!==0)?1:0)-this.vig)*Math.min(1,e*9);let m=e/.22;if(this.fade=this.fade<this.fadeTarget?Math.min(this.fadeTarget,this.fade+m):Math.max(this.fadeTarget,this.fade-m),this.onFaded&&this.fade>=1){let e=this.onFaded;this.onFaded=null,e()}let h=this.veil.material.uniforms;h.fade.value=Math.max(this.fade,this.wall),h.vig.value=this.vig,this.veil.visible=h.fade.value>.004||this.vig>.01}get inWall(){return this.wall>.5}teleport(e,t){let n=e.left;if(!(n.active&&n.stick.y<-.5)){this.aim?.ok&&(this.shift(this.aim.x-this.head.x,this.aim.z-this.head.z),this.body.set(this.aim.x,this.aim.z),this.teleported=performance.now(),n.pulse(.4,25)),this.aim=null,this.arc.visible=this.ring.visible=!1;return}let r=n.origin.clone(),i=n.direction.clone().multiplyScalar(6.5),a=this.arc.geometry.attributes.position,o=0;for(;o<25;o++){if(a.setXYZ(o,r.x,r.y,r.z),r.y<=.02){o++;break}r.addScaledVector(i,.045),i.y-=.441,r.y<.02&&(r.y=.02)}let s=r.x-this.body.x,c=r.z-this.body.y,l=Math.hypot(s,c)||1,u=Math.min(l,t.reach);s/=l,c/=l;let d=t.straight({x:this.body.x,z:this.body.y},s,c,u),f=d>.3&&t.ready;this.aim={x:this.body.x+s*d,z:this.body.y+c*d,ok:f};let p=n.origin,m=a.getX(o-1)-p.x,h=a.getZ(o-1)-p.z,g=m*m+h*h||1,_=this.aim.x-p.x,v=this.aim.z-p.z;for(let e=0;e<o;e++){let t=((a.getX(e)-p.x)*m+(a.getZ(e)-p.z)*h)/g;a.setX(e,p.x+_*t),a.setZ(e,p.z+v*t)}a.needsUpdate=!0,this.arc.geometry.setDrawRange(0,o),this.arc.visible=this.ring.visible=!0,this.ring.position.set(this.aim.x,this.root.position.y-S5.height+this.drop+.03,this.aim.z);let y=f?`#7fd4ff`:`#ff6a5a`;this.ring.material.color.set(y),this.arc.material.color.set(y)}},n7=e=>document.getElementById(e),r7=e=>`$`+Math.round(e).toLocaleString(`en-US`),i7=e=>{let t=Math.max(0,Math.ceil(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`},a7=`#f2b84b`,o7=`#9aa6c0`,s7=`#ff7a6e`,c7=class{scene;camera;input;act;radio=!1;paused=!1;hint=null;wrist=new d2(.23,.2,1700);toastP=new d2(.62,.11,1100);radioP=new d2(.46,.2,1100);pauseP=new d2(.56,.69,1e3);hintP=new d2(.34,.052,1300);hintKey=``;arrow;wristKey=``;wristShow=0;msgs=[];toastKey=``;htmlKey=``;pauseKey=``;radioKey=``;f=new z;head=new z;to=new z;seenTick=0;radioIdle=0;arming=!1;constructor(e,t,n,r){this.scene=e,this.camera=t,this.input=n,this.act=r;for(let[t,n]of[[this.wrist,0],[this.toastP,910],[this.radioP,720],[this.hintP,710],[this.pauseP,920]])t.mesh.visible=!1,t.mesh.renderOrder=n,n&&(t.mesh.material.depthTest=!1),e.add(t.mesh);let i=new tu(.2,.006,6,24,.7);i.rotateZ(Math.PI/2-.35),this.arrow=new Ss(i,new is({color:`#fff`,transparent:!0,depthTest:!1,toneMapped:!1})),this.arrow.position.z=-.9,this.arrow.renderOrder=905,this.arrow.visible=!1,t.add(this.arrow),n7(`pause`).addEventListener(`click`,e=>{let t=e.target.closest(`button`);t?.dataset.id&&this.press(t.dataset.id)})}toast(e,t=`info`,n=3.2){if(e&&!this.msgs.some(t=>t.text===e)){if(t===`bad`){this.msgs=this.msgs.filter(e=>e.tone===`bad`);for(let e of this.msgs)e.left=Math.min(e.left,.9)}this.msgs.length>2&&this.msgs.splice(1,this.msgs.length-2),this.msgs.push({text:e,tone:t,left:n})}}clear(){this.msgs=[],this.radio=!1,this.hint=null}openRadio(){this.radio||(this.radio=!0,this.radioIdle=0,this.radioKey=``,this.front(this.radioP.mesh,.62,-.12))}setPaused(e){this.paused!==e&&(this.paused=e,this.arming=!1,this.pauseKey=``,e&&this.front(this.pauseP.mesh,.85,-.05),n7(`pause`).hidden=!0,e||this.act.closed())}front(e,t,n){this.camera.getWorldPosition(this.head),this.camera.getWorldDirection(this.f),this.f.y=0,this.f.normalize(),e.position.copy(this.head).addScaledVector(this.f,t),e.position.y+=n,this.to.copy(this.head),this.to.y+=n*.5,e.lookAt(this.to)}press(e){e===`resume`?this.setPaused(!1):e===`mic`?this.act.mic():e===`leave`?(this.setPaused(!1),this.act.leave()):e===`abort`?this.arming?(this.setPaused(!1),this.act.abort()):this.arming=!0:(function(e){C5(e===`move`?{move:w5(v5,S5.move)}:e===`turn`?{turn:w5(y5,S5.turn)}:e===`vignette`?{vignette:!S5.vignette}:e===`volume`?{volume:x5.find(e=>e<S5.volume-.01)??1}:{height:w5(b5,S5.height)})}(e),this.act.setting()),this.pauseKey=``}menus(e,t,n){let r=t.room?.phase===`heist`;if(this.pauseP.mesh.visible=this.paused&&n,this.radioP.mesh.visible=this.radio&&n,this.paused){let e=[n,r,this.arming,this.act.micOn(),T5.move(),T5.turn(),T5.vignette(),T5.height(),T5.volume(),t.room?.host===t.me].join();if(e!==this.pauseKey){this.pauseKey=e;let i=[[`resume`,`Keep going`,`#3a6b4d`],[`mic`,this.act.micOn()?`Microphone: on`:`Microphone: off`],[`move`,T5.move()],[`turn`,T5.turn()],[`vignette`,T5.vignette()],[`height`,T5.height()],[`volume`,T5.volume()]],a=t.room.host===t.me;if(r&&i.push([`abort`,a?this.arming?`Sure? The job ends for everyone`:`I'm out: abort the job`:`Only the host can call off the job`,`#6b2b30`]),i.push([`leave`,`Leave crew`,`#4a1d22`]),n){let e=this.pauseP,t=i.map(([t,n,r],i)=>({id:t,x:30,y:84+i*65,w:e.w-60,h:58,label:n,color:r,size:25,disabled:t===`abort`&&!a}));e.set(e=>{Y(e,`Menu`,32,58,{size:38,weight:800,color:a7})},t)}else{let e=n7(`pause`),t=document.activeElement?.dataset?.id;e.replaceChildren();let n=document.createElement(`div`);n.className=`card`,n.setAttribute(`role`,`dialog`),n.setAttribute(`aria-label`,`Menu`);let r=document.createElement(`h2`);r.textContent=`Menu`,n.append(r);for(let[e,t]of i){if([`move`,`turn`,`vignette`,`height`].includes(e))continue;let r=document.createElement(`button`);r.className=`btn`+(e===`resume`?` main`:e===`abort`||e===`leave`?` bad`:``),r.dataset.id=e,r.textContent=t,r.disabled=e===`abort`&&!a,n.append(r)}e.append(n),e.hidden=!1,n.querySelector(`[data-id="${t??`resume`}"]`)?.focus()}}if(n){n7(`pause`).hidden=!0;let e=this.pauseP.update(t.pointers);e&&this.press(e)}}if(this.radio&&n){if(!this.radioKey){this.radioKey=`x`;let e=this.radioP,t=(e.w-80)/3;e.set(e=>{Y(e,`Radio: tell the crew`,28,46,{size:27,weight:700,color:a7})},[`A`,`B`,`C`].map((n,r)=>({id:n,x:25+r*(t+15),y:70,w:t,h:e.h-95,label:n,size:64})))}let n=this.radioP.update(t.pointers);n&&(this.act.signal(n),this.radio=!1),(this.radioIdle+=e)>6&&(this.radio=!1)}}update(e,t,n,r,i,a){let o=t.room?.phase===`heist`&&!!t.snap,s=t.snap,c=t.mySeat,l=o&&c!==null?s.crew[c]:null;this.camera.getWorldPosition(this.head),this.camera.getWorldDirection(this.f);let u=this.msgs[0];u&&(u.left-=e)<=0&&this.msgs.shift();let d=this.msgs[0],f=d?d.text+d.tone+n:``;if(f!==this.toastKey){this.toastKey=f;let e=n7(`toast`);e.hidden=!d||n,this.toastP.mesh.visible=!!d&&n,d&&!n&&(e.textContent=d.text,e.className=d.tone),d&&n&&(this.toastP.set((e,t,n)=>{e.fillStyle=d.tone===`bad`?s7:d.tone===`good`?`#7fe0a8`:`#7fc6ff`,e.fillRect(0,n*.2,7,n*.6);let r=d.text.length>34;Y(e,d.text,30,r?50:73,{size:r?29:35,weight:600,max:t-50,line:38})}),this.lowInView(this.toastP.mesh,1))}this.toastP.mesh.visible&&this.lowInView(this.toastP.mesh,Math.min(1,e*4));let p=0,m=0;if(l?.status===`active`&&s){p=l.seen;let a=0,o=0,c=0;for(let e of s.guards)if(e.mode!==`down`){let t=Math.max(e.alert,+(e.mode===`chase`))+.3/(1+Math.hypot(e.x-i.x,e.z-i.z));(e.alert>.02||e.mode===`chase`)&&t>a&&(a=t,o=e.x,c=e.z)}for(let e of s.cameras){let n=t.level.cameras.find(t=>t.id===e.id);if(n&&e.on&&e.alert>.02){let t=e.alert+.3/(1+Math.hypot(n.x-i.x,n.z-i.z));t>a&&(a=t,o=n.x,c=n.z)}}if(a?m=Math.atan2(c-i.z,o-i.x)-r:p=0,p>.05){if(this.seenTick-=e,this.seenTick<=0&&(this.seenTick=.5-p*.38,t.audio.play(`tick`,void 0,.35+p*.6),n))for(let e of[this.input.left,this.input.right])e.pulse(.1+p*.35,20)}else this.seenTick=0}let h=p>.75?`#ff4a3d`:p>.35?`#ffb13d`:`#ffffff`,g=p>.02?.35+p*.65:0;if(this.arrow.visible=n&&g>0,this.arrow.visible&&(this.arrow.rotation.z=-m,this.arrow.material.opacity=g,this.arrow.material.color.set(h),this.arrow.scale.setScalar(1.15-p*.15)),!n){let e=n7(`seen`);if(e.style.opacity=String(g),g){e.style.transform=`rotate(${m}rad)`;for(let t of e.children)t.setAttribute(t.getAttribute(`fill`)===`none`?`stroke`:`fill`,h)}}let _=c!==null&&t.room?t.room.plan.crew[c]?.steps??[]:[],v=l?.stepIndex??0,y=s?.policeAt==null?null:s.policeAt-s.t,b=s?t.level.timeLimit-s.t:0,x=s&&s.alarm!==null?y!==null&&y>0?`ALARM  police in ${i7(y)}`:`POLICE ARE HERE`:``,S=l?l.value:0;if(n){let n=o&&!this.paused&&!this.radio?this.hint:null,r=this.hintP;if(r.mesh.visible=!!n?.at,n?.at){n.text!==this.hintKey&&(this.hintKey=n.text,r.set((e,t)=>{e.font=`600 31px system-ui, sans-serif`,e.fillStyle=`#f3f0e8`,e.textAlign=`center`,e.fillText(n.text,t/2,45,t-24)}));let e=n.at.distanceTo(this.head),t=Math.max(.55,e);r.mesh.scale.setScalar(t),r.mesh.position.copy(n.at),r.mesh.position.y+=.115*t,r.mesh.lookAt(this.head)}n7(`hud`).hidden=!0;let i=this.input.left,c=i.tip.y-this.head.y;this.to.copy(i.tip).sub(this.head);let l=this.to.length(),u=this.to.normalize().dot(this.f),d=o&&i.active&&!this.paused&&!this.radio&&!this.hint&&l<.62&&c>-.42&&u>.8;this.wristShow+=(+!!d-this.wristShow)*Math.min(1,e*12);let f=this.wrist.mesh;if(f.visible=this.wristShow>.05,f.visible){f.scale.setScalar(this.wristShow),f.position.copy(i.tip),f.position.y+=.1,f.position.addScaledVector(this.to,-.03),f.lookAt(this.head);let e=[Math.ceil(b),x,s?.take,S,v,_.length,a].join(`|`);e!==this.wristKey&&(this.wristKey=e,this.wrist.set((e,n)=>{Y(e,i7(b),18,50,{size:44,weight:800}),e.textAlign=`right`,e.font=`700 25px system-ui, sans-serif`,e.fillStyle=a7,e.fillText(`${r7(s?.take??0)} / ${r7(t.level.target)}`,n-18,32),e.fillStyle=o7,e.font=`500 20px system-ui, sans-serif`,e.fillText(S?`you carry ${r7(S)}`:`in the van`,n-18,58);let r=92;for(let t of[x,a])t&&(r=Y(e,t,18,r,{size:26,weight:800,color:s7})+2);for(let[i,o]of l7(_,v).slice(0,6-!!x-!!a)){let a=i===v;a&&(e.fillStyle=`rgba(242,184,75,.17)`,e.fillRect(8,r-25,n-16,35)),r=Y(e,`${i<v?`✓`:i+1+`.`} ${w2(t.level,o)}`.slice(0,32),18,r,{size:23,weight:a?700:400,color:a?a7:i<v?`#66718a`:`#dcd9cf`,line:38})}_.length||Y(e,`No plan. Improvise.`,18,r,{size:23,color:o7})}))}}else{n7(`hud`).hidden=!t.room,n7(`stats`).hidden=!o,n7(`cross`).hidden=!o||!!a;let e=n7(`hint`),n=o&&this.hint;if(e.hidden=!n,n){let t=(n.key??``)+n.text;if(e.dataset.k!==t){if(e.dataset.k=t,e.replaceChildren(),n.key){let t=document.createElement(`b`);t.textContent=n.key,e.append(t)}e.append(n.text);let r=document.createElement(`div`);r.id=`bar`,r.append(document.createElement(`i`)),e.append(r)}let r=e.querySelector(`#bar`);r.hidden=n.progress===void 0,r.firstChild.style.width=`${(n.progress??0)*100}%`}if(o){let e=[Math.ceil(b),x,s.take,S,v,_.length,a,this.act.micOn(),this.input.locked].join(`|`);if(e!==this.htmlKey){this.htmlKey=e;let n=n7(`stats`);n.replaceChildren();let r=(e,t=``)=>{let r=document.createElement(`div`);r.textContent=e,r.className=t,n.append(r)};r(i7(b),`big`),x&&r(x,`alarm`),r(`In the van ${r7(s.take)} of ${r7(t.level.target)}`),S&&r(`You carry ${r7(S)}`),a&&r(a,`alarm`);let i=document.createElement(`ol`);for(let[e,n]of l7(_,v)){let r=document.createElement(`li`);r.textContent=`${e+1}. ${w2(t.level,n)}`,r.className=e<v?`done`:e===v?`now`:``,i.append(r)}n.append(i),n7(`foot`).textContent=`${this.input.locked?``:`Click to look around
`}1 2 3: radio
C: crouch
M: mic ${this.act.micOn()?`on`:`off`}
Esc: menu`}}else this.htmlKey!==`plan`+this.act.micOn()&&(this.htmlKey=`plan`+this.act.micOn(),n7(`foot`).textContent=`Right-drag: look
W A S D: walk
M: mic ${this.act.micOn()?`on`:`off`}
Esc: menu`)}}lowInView(e,t){let n=this.to.copy(this.f);n.y=0,n.normalize();let r=this.radio||this.paused||this.wristShow>.3,i=this.head.x+n.x*1.15,a=this.head.z+n.z*1.15,o=this.head.y+(r?.3:-.34);e.position.x+=(i-e.position.x)*t,e.position.y+=(o-e.position.y)*t,e.position.z+=(a-e.position.z)*t,e.lookAt(this.head)}leaveVR(){for(let e of[this.wrist,this.toastP,this.radioP,this.pauseP,this.hintP])e.mesh.visible=!1;this.arrow.visible=!1,this.toastKey=this.htmlKey=this.pauseKey=``}};function l7(e,t){let n=Math.max(0,Math.min(t-1,e.length-6));return e.slice(n,n+6).map((e,t)=>[n+t,e])}var u7=.05,d7=.6,f7=0,p7={door:`Opening`,vault:`Drilling`,power:`Cutting the power`,computer:`Looping the cameras`,keycard:`Taking`,loot:`Taking`},m7=class{rig;input;hud;target=null;using=null;spectating=null;hand=null;sendIn=0;signalOut;zapOut;ctx=null;ring;track;tools=new Map;p=new z;f=new z;lastQ=new gn;lastTip=new z;energy=0;buzz=0;pin=0;stride=0;last=new R;vanWait=0;leftVan=!1;earFor=0;earArmed=!0;watch=-1;watchAt=new R;pos=new Map;refused=0;outFor=0;lostFor=0;lastProgress=0;constructor(e,t,n,r){this.rig=t,this.input=n,this.hud=r;let i=(t,n,r)=>{let i=new Ss(new El(.052,.068,48,1,Math.PI/2,-Math.PI*2),new is({color:t,transparent:!0,opacity:n,depthTest:!1,side:2,toneMapped:!1}));return i.renderOrder=r,i.visible=!1,i.frustumCulled=!1,e.add(i),i};this.track=i(`#ffffff`,.4,700),this.ring=i(`#f2b84b`,1,701)}me(e){return e.snap&&e.mySeat!==null?e.snap.crew[e.mySeat]??null:null}start(e){this.ctx=e,this.pos.clear();for(let t of e.level.items)this.pos.set(t.id,C3(e.level,t.id));this.using=null,this.target=null,this.spectating=null,this.watch=-1,this.vanWait=0,this.leftVan=!1,this.signalOut=this.zapOut=void 0;let t=this.me(e)??e.level.spawns[0],n=e.mySeat===null?void 0:e.room.plan.crew[e.mySeat]?.steps[0],r={x:e.level.grid[0].length/2,z:e.level.grid.length/2},i=cv(e.level,e.snap,t,n??r)[0]??r,a=Math.atan2(i.z-t.z,i.x-t.x);this.rig.crouch=!1,this.rig.resetHeight(),this.rig.pitch=0,this.rig.place(t.x,t.z,a),this.last.copy(this.rig.body)}stop(){this.ring.visible=this.track.visible=!1,this.tool(null),this.using=null,this.target=null,this.hand=null}signal(e){this.signalOut=e,this.sendIn=0}get active(){let e=this.ctx,t=e&&this.me(e);return!!t&&(t.status===`active`||t.status===`cuffing`)}ground(e){let t=this.me(e),n=e.level,r=e.snap,i=t?.status===`cuffing`;return{move:(e,t,i)=>ov(n,r,e,t,i),soft:!1,reach:3.5,straight:(e,t,i,a)=>{let o=0;for(let s=.15;s<=a+1e-6&&av(n,r,{x:e.x+t*o,z:e.z+i*o},{x:e.x+t*s,z:e.z+i*s});s+=.15)o=s;return o},speed:r0(t?.loot.length??0,this.rig.crouch)*(i?f7:1),frozen:!this.active||i&&!0||this.hud.paused,ready:!!t&&q(t,{x:this.rig.body.x,z:this.rig.body.y})<.5}}update(e,t,n){this.ctx=t;let r=this.me(t),i=t.snap;if(!i)return;if(!r||!this.active){this.stop(),this.hud.hint=null,this.hud.radio=!1,this.outFor+=e,this.spectate(e,t,i);return}this.outFor=0,this.spectating=null;let a=q({x:this.rig.body.x,z:this.rig.body.y},r),o=r0(r.loot.length,r.crouch);!(performance.now()-this.rig.teleported<a/o*1e3+450)&&a>d7+(this.rig.moving?o*.1:0)&&(a>3?this.rig.blink(()=>this.rig.correct(r.x,r.z,1)):this.rig.correct(r.x,r.z,Math.min(1,e*5)));let s=Math.hypot(this.rig.body.x-this.last.x,this.rig.body.y-this.last.y);this.last.copy(this.rig.body),this.stride+=Math.min(s,.3),this.stride>(r.crouch?.6:.78)&&(this.stride=0,t.audio.play(`step`,void 0,r.crouch?.25:.7)),q(r,t.level.van)>t.level.van.r?(this.leftVan=!0,this.vanWait=0):this.leftVan&&(this.vanWait+=e),this.hud.paused?(this.using=null,this.hand=null):(this.radio(e,n),this.find(t,r,i,n),this.hold(e,t,r,i,n),this.zap(t,r,i,n)),this.show(t,i),this.sendIn-=e,this.sendIn<=0&&(this.sendIn=u7,t.send({k:`input`,input:{x:this.rig.body.x,z:this.rig.body.y,dir:this.rig.dir,crouch:this.rig.crouch,use:this.using??void 0,takedown:this.zapOut,signal:this.signalOut}}),this.zapOut=this.signalOut=void 0)}radio(e,t){let n=this.input;if(!t){for(let[e,t]of[[`Digit1`,`A`],[`Digit2`,`B`],[`Digit3`,`C`]])n.hit(e)&&this.signal(t);return}(n.right.pressed(`b`)||n.left.pressed(`a`))&&(this.hud.radio?this.hud.radio=!1:this.hud.openRadio());let r=!1;this.rig.camera.getWorldDirection(this.f);for(let e of[n.left,n.right])e.active&&!e.trigger&&!e.grip&&(this.p.copy(e.tip).sub(this.rig.head),this.p.length()<.24&&this.p.normalize().dot(this.f)<.55&&(r=!0));r?this.earArmed&&(this.earFor+=e)>.3&&(this.earArmed=!1,this.hud.openRadio(),n.left.pulse(.3,30),n.right.pulse(.3,30)):(this.earFor=0,this.earArmed=!0)}options(e,t,n){let r=e.room.plan.crew[e.mySeat]?.gear??[],i=[],a={x:this.rig.body.x,z:this.rig.body.y};for(let o of n.items){let s=e.level.items.find(e=>e.id===o.id);if(!s||o.done||s.kind===`door`&&!s.locked||q(t,s)>K.reach||q(a,s)>K.reach+.25||!rv(e.level,n,t,s))continue;let c=this.pos.get(s.id);if(!c)continue;let l=s.kind===`loot`&&t.loot.length>=n0(r)?`your bag is full`:i0(s,r,t.card).reason;i.push({id:s.id,item:s,guard:!1,pos:c,why:l})}return i}zappable(e,t,n){if(t.charges<1)return[];let r=e.level;return n.guards.filter(e=>!e.cop&&e.mode!==`down`&&q(t,e)<=K.zapReach&&Math.abs(uv(Math.atan2(t.z-e.z,t.x-e.x),e.dir))>1.75&&rv(r,n,t,e))}find(e,t,n,r){if(this.using)return;let i=this.options(e,t,n),a=null,o=1/0,s=null;if(r){for(let e of[this.input.left,this.input.right])if(!(!e.active||e.captured||this.hud.radio))for(let t of i){this.p.copy(t.pos).sub(e.tip);let n=Math.max(0,Math.min(.7,this.p.dot(e.direction))),r=this.p.addScaledVector(e.direction,-n).length()+n*.25;r<.42&&r<o&&(o=r,a=t,s=e)}s&&s!==this.hand&&a?.id!==this.target?.id&&s.pulse(.25,15)}else{this.rig.camera.getWorldDirection(this.f);for(let e of i){this.p.copy(e.pos).sub(this.rig.head);let t=Math.abs(uv(Math.atan2(this.p.z,this.p.x),Math.atan2(this.f.z,this.f.x))),n=t+.4*Math.abs(Math.atan2(this.p.y,Math.hypot(this.p.x,this.p.z))-Math.asin(this.f.y));t<.85&&n<o&&(o=n,a=e)}}!a&&this.vanWait>2.2&&(a={id:`van`,item:null,guard:!1,pos:new z(e.level.van.x,1.1,e.level.van.z)}),this.target=a,this.hand=s}hold(e,t,n,r,i){let a=this.input,o=this.target,s=o?.id===`van`,c=[a.left,a.right].find(e=>e.active&&!e.captured&&(e.trigger||e.grip))??null,l=i?s?!!c:!!this.hand&&!this.hand.captured&&(this.hand.trigger||this.hand.grip):a.keys.has(`KeyE`)||a.mouse.trigger&&a.locked,u=o?.item?r.items.find(e=>e.id===o.id):void 0;this.refused-=e,!o||!l||u?.done||o.item&&q(n,o.item)>K.reach+.1?(this.using&&u?.done&&this.hand?.pulse(1,90),this.using&&(this.using=null,this.tool(null),this.target=null)):o.why?this.refused<=0&&(this.refused=1.5,this.hud.toast(`${o.item.name}: ${o.why}`,`bad`,2),this.hand?.pulse(.6,60)):(this.using!==o.id&&(this.using=o.id,this.sendIn=0,this.energy=0,this.pin=Math.floor((u?.progress??0)*5),this.lastProgress=u?.progress??0,this.hand&&(this.lastQ.copy(this.hand.quat),this.lastTip.copy(this.hand.tip)),o.item&&this.tool(o.item)),o.item&&this.feel(e,t,o.item,u?.progress??0));let d=o?.item&&!o.why?i0(o.item,t.room.plan.crew[t.mySeat].gear,n.card).secs:0;this.hud.hint=o?s?{key:i?void 0:`E`,text:`Hold to drive off now`,at:this.ahead()}:o.why?{text:`${o.item.name}: ${o.why}`,at:o.pos}:this.using?{text:`${p7[o.item.kind]}…`,progress:u?.progress??0,at:o.pos}:{key:i?void 0:`E`,text:`${C2(o.item)}${d>=4?`, ${d}s`:``}`,progress:u?.progress||void 0,at:o.pos}:null}ahead(){return this.rig.camera.getWorldDirection(this.f),this.rig.head.clone().addScaledVector(this.f.setY(0).normalize(),.9).setY(this.rig.head.y-.3)}feel(e,t,n,r){let i=this.hand,a=.35;if(i){let t=2*Math.acos(Math.min(1,Math.abs(this.lastQ.dot(i.quat))))/Math.max(e,.001),r=this.p.copy(i.tip).sub(this.lastTip).divideScalar(Math.max(e,.001));a=n.kind===`door`?t*.35:n.kind===`vault`?Math.max(0,1-i.tip.distanceTo(this.pos.get(n.id))/.4):n.kind===`power`?Math.max(0,-r.y):r.length()*.8,this.lastQ.copy(i.quat),this.lastTip.copy(i.tip)}this.energy+=(Math.min(1,a)-this.energy)*Math.min(1,e*8);let o=Math.floor(r*5);if(o>this.pin&&(this.pin=o,i?.pulse(.9,45),n.kind===`door`&&t.audio.play(`click`,this.pos.get(n.id),.8)),(this.buzz-=e)<=0){let e=n.kind===`vault`;this.buzz=e?.05:.3-r*.17-this.energy*.08,i?.pulse(e?.35+this.energy*.4+r*.2:.12+r*.25+this.energy*.35,e?50:16)}let s=this.tools.get(n.kind);s&&(n.kind===`vault`?(s.position.x=(Math.random()-.5)*.004,s.position.y=(Math.random()-.5)*.004):n.kind===`door`&&!i&&(s.rotation.z=Math.sin(performance.now()/90)*.12))}tool(e){for(let e of this.tools.values())e.removeFromParent();if(!e)return;let t=this.tools.get(e.kind);if(!t){if(!(t=function(e){let t=(e,t,n,r,i,a,o)=>[new vl(e,t,n).translate(r,i,a),o],n=e===`door`?[t(.003,.003,.12,0,0,-.06,`#c9d2dd`),t(.003,.014,.003,0,.006,-.12,`#c9d2dd`),t(.003,.003,.1,.02,-.015,-.05,`#9aa6b5`)]:e===`vault`?[t(.055,.07,.17,0,0,-.06,`#e0a02e`),t(.04,.12,.045,0,-.08,-.01,`#23262f`),t(.03,.03,.05,0,0,-.165,`#59606e`),t(.01,.01,.11,0,0,-.23,`#cfd6e0`)]:e===`computer`?[t(.15,.008,.1,0,-.03,-.02,`#2a303d`),t(.15,.1,.006,0,.02,-.07,`#2a303d`),t(.135,.085,.002,0,.02,-.066,`#5cf0b0`)]:null;if(!n)return;let r=[],i=[];for(let[e,t]of n){let n=e.toNonIndexed(),a=n.attributes.position,o=n.attributes.normal,s=new H(t);for(let e=0;e<a.count;e++){r.push(a.getX(e),a.getY(e),a.getZ(e));let t=.7+.3*o.getY(e);i.push(s.r*t,s.g*t,s.b*t)}}let a=new yo;return a.setAttribute(`position`,new U(r,3)),a.setAttribute(`color`,new U(i,3)),new Ss(a,new is({vertexColors:!0}))}(e.kind)))return;this.tools.set(e.kind,t)}t.position.set(0,0,0),t.rotation.set(0,0,0),this.hand?this.hand.glove.tip.add(t):(this.rig.camera.add(t),t.position.set(.16,-.17,-.42))}zap(e,t,n,r){let i=this.zappable(e,t,n),a=i[0];if(r){let t=[this.input.right,this.input.left].find(e=>e.active&&!e.captured&&i.some(t=>{let n=Math.hypot(e.tip.x-t.x,e.tip.z-t.z)<.55&&e.tip.y>.5&&e.tip.y<2;return n&&(a=t),n}));t?.triggerDown&&!this.using?this.fire(e,a,t):t&&!this.using&&(this.hud.hint={text:`Trigger: zap`,at:new z(a.x,1.5,a.z)})}else a?this.input.hit(`KeyF`)?this.fire(e,a,null):!this.using&&!this.target&&(this.hud.hint={key:`F`,text:`Zap the guard`}):this.input.hit(`KeyF`)&&this.hud.toast(e.room.plan.crew[e.mySeat].gear.includes(`zapper`)?t.charges<1?`The zapper is empty`:`Get close, behind a guard`:`You did not pack a zapper`,`info`,1.6)}fire(e,t,n){this.zapOut=t.id,this.sendIn=0,n?.pulse(1,160)}show(e,t){let n=this.target,r=!!n&&n.id!==`van`&&!this.hud.paused;this.track.visible=r;let i=r?t.items.find(e=>e.id===n.id):void 0;if(this.ring.visible=r&&!!i&&(this.using===n.id||i.progress>0),!r)return;let a=Math.max(.8,n.pos.distanceTo(this.rig.head)*.9);for(let e of[this.track,this.ring])e.position.copy(n.pos),e.quaternion.copy(this.rig.camera.getWorldQuaternion(new gn)),e.scale.setScalar(a*(this.using?1+this.energy*.15:1));this.track.material.color.set(n.why?`#ff6a5a`:`#ffffff`);let o=this.ring.geometry.index.count;this.lastProgress+=((i?.progress??0)-this.lastProgress)*.35,this.ring.geometry.setDrawRange(0,Math.round(this.lastProgress*o/6)*6)}spectate(e,t,n){let r=e=>n.crew[e]?.status===`active`||n.crew[e]?.status===`cuffing`,i=n.crew.findIndex((e,n)=>n!==t.mySeat&&r(n)),a=this.me(t),o=a?.status===`busted`?`BUSTED`:a?.status===`escaped`?`You got away`:`Watching`;if(i<0){this.spectating=o;return}r(this.watch)||(this.watch=i,this.watchAt.set(NaN,NaN));let s=n.crew[this.watch];this.spectating=`${o}. Watching ${G[this.watch]}`;let c=Math.hypot(s.x-this.watchAt.x,s.z-this.watchAt.y),l=Number.isNaN(c)||c>5||!rv(t.level,n,{x:this.rig.head.x,z:this.rig.head.z},s);this.lostFor=l?this.lostFor+e:0,this.outFor>2&&(this.lostFor>1.2||Number.isNaN(c))&&this.rig.blink(()=>{let e={x:s.x,z:s.z},r=0,i=s.dir+Math.PI;for(let a=0;a<16;a++){let o=i+(a%2?-1:1)*Math.ceil(a/2)*Math.PI/8,c=0;for(;c<2.6&&av(t.level,n,s,{x:s.x+Math.cos(o)*(c+.2),z:s.z+Math.sin(o)*(c+.2)},.15);)c+=.2;c>r+.3&&(r=c,e={x:s.x+Math.cos(o)*c,z:s.z+Math.sin(o)*c})}this.watchAt.set(s.x,s.z),this.lostFor=0,this.rig.pitch=-.5,this.rig.place(e.x,e.z,r?Math.atan2(s.z-e.z,s.x-e.x):s.dir,2.55-(this.rig.head.y-this.rig.root.position.y))})}},h7=`BCDFGHJKMNPRSTVWXZ`,g7=class{go;root=new pi;p=new d2(1.1,.9,900);code=null;status=``;constructor(e){this.go=e,this.p.mesh.position.set(0,1.45,-.35),this.root.add(this.p.mesh);let t=new _f(24,24,`#3b5286`,`#1d2a48`);this.root.add(t),this.draw()}say(e){e!==this.status&&(this.status=e,this.draw())}draw(){let e=this.p.w,t=[],n=this.code;n===null?[`solo:Play solo with bots`,`create:Create crew`,`join:Join with code`].slice(0,1).forEach((n,r)=>{let[i,a]=n.split(`:`);t.push({id:i,label:a,x:60,y:320+r*130,w:e-120,h:108,size:42,color:r?void 0:`#8a5a16`})}):([...h7].forEach((e,r)=>t.push({id:`k`+e,label:e,x:60+r%6*146,y:300+Math.floor(r/6)*112,w:132,h:98,size:46,disabled:n.length>=4})),t.push({id:`back`,label:n?`Delete`:`Back`,x:60,y:660,w:340,h:98,size:36},{id:`ok`,label:`Join`,x:420,y:660,w:e-480,h:98,size:40,disabled:n.length<4,color:`#3a6b4d`})),this.p.set(t=>{Y(t,`BUSTED`,58,138,{size:116,weight:900}),n===null?Y(t,`Plan the robbery with your crew. Then do it.`,62,205,{size:34,color:`#c9cfdd`}):Y(t,(n+`____`).slice(0,4).split(``).join(` `),62,240,{size:76,weight:800,color:`#f2b84b`}),this.status&&Y(t,this.status,62,n===null?270:278,{size:26,color:`#ff9a8e`,max:e-120,line:30})},t)}update(e){let t=this.p.update(e);t&&(t===`solo`||t===`create`?this.go({mode:t}):t===`join`?this.code=``:t===`back`?this.code=this.code?this.code.slice(0,-1):null:t===`ok`?this.go({mode:`join`,code:this.code}):this.code+=t.slice(1),this.draw())}},_7=e=>document.getElementById(e),v7=new URLSearchParams(location.search),y7=function(){let e=u0();if(!e)return{unlock(){},play(){},intensity(){},listener(){},phase(){}};let{ctx:t}=e,n=t.createGain();n.gain.value=.8,n.connect(e.input),c2=e=>{n.gain.setTargetAtTime(e,t.currentTime,.03)};let r=new i2(t,n),i={};Sy(_y).then(e=>{i=e}).catch(e=>console.warn(`audio`,e)),r.load().catch(e=>console.warn(`audio`,e));let a=new Map,o=new Map,s=0;function c(e,r){let i=new PannerNode(t,{panningModel:r?`HRTF`:`equalpower`,distanceModel:`inverse`,refDistance:1.6,rolloffFactor:1.1,positionX:e.x,positionY:e.y,positionZ:e.z});return i.connect(n),i}function l(e,n){a.delete(e),n.gain.gain.setTargetAtTime(0,t.currentTime,.08),n.source.stop(t.currentTime+.6),n.source.onended=()=>{n.gain.disconnect(),n.panner?.disconnect()}}return setInterval(()=>{if(t.state!==`running`)return;let e=t.currentTime;for(let[t,n]of a)e>n.until&&l(t,n);r.schedule(e+(document.hidden?1.3:.35))},100),{unlock:d0,play(e,r,u=1){let d=i[e];if(!d||t.state!==`running`)return;let f=Math.min(2,Math.max(0,u))*(s2[e]??.7),p=a2[e];if(p)return function(e,r,i,o,s){let u=t.currentTime,d=a.get(e);if(d&&!d.panner!=!i&&(l(e,d),d=void 0),!d){let o=t.createBufferSource(),s=t.createGain(),l=i?c(i,!0):null;o.buffer=r,o.loop=!0,s.gain.value=0,o.connect(s).connect(l??n),o.start(),d={source:o,gain:s,panner:l,until:0,volume:-1},a.set(e,d)}d.volume!==o&&(d.volume=o,d.gain.gain.setTargetAtTime(o,u,.06)),d.panner&&i&&(d.panner.positionX.value=i.x,d.panner.positionY.value=i.y,d.panner.positionZ.value=i.z),d.until=u+s}(e,d,r,f,p);let m=t.currentTime;if(m-(o.get(e)??-9)<(o2[e]??.02)||s>=20)return;o.set(e,m);let h=t.createBufferSource(),g=t.createGain(),_=r?c(r,s<5):null;h.buffer=d,e===`step`&&(h.playbackRate.value=.9+Math.random()*.2),g.gain.value=f,h.connect(g).connect(_??n),s++,h.onended=()=>{s--,g.disconnect(),_?.disconnect()},h.start()},intensity(e){r.setHeat(e)},listener(e){f0(t,e.matrixWorld.elements)},phase(e){if(r.setMood(e===`heist`?`heist`:`lounge`),e!==`heist`)for(let[e,t]of a)l(e,t)}}}();l2(S5.volume);var b7=null,x7=0,S7=new h1({canvas:_7(`view`),antialias:!0,powerPreference:`high-performance`});S7.setPixelRatio(Math.min(devicePixelRatio,1.75)),S7.xr.enabled=!0,S7.xr.setReferenceSpaceType(`local-floor`),S7.xr.setFramebufferScaleFactor(1.1);var C7=new t;C7.background=new H(`#070b16`);var w7=new bd(72,1,.04,120),T7=()=>{S7.xr.isPresenting||(S7.setSize(innerWidth,innerHeight,!1),w7.aspect=innerWidth/Math.max(1,innerHeight),w7.fov=b7===`heist`?72:80,w7.updateProjectionMatrix())};addEventListener(`resize`,T7),T7();var E7=new t7(w7,C7),e9=new p5(S7,E7.root,()=>b7===`heist`&&!s9.paused&&!S7.xr.isPresenting),t9=null,n9=`solo`,r9=!1,i9=!0,a9=!1,o9=!1,$={scene:C7,camera:w7,renderer:S7,vr:!1,me:``,room:null,level:null,snap:null,debrief:null,mySeat:null,pointers:e9.pointers,time:0,send:e=>t9?.send(e),audio:y7,poses:new Map},s9=new c7(C7,w7,e9,{signal:e=>c9.signal(e),abort:()=>$.send({k:`abort`}),leave:()=>_9(``),mic:v9,micOn:()=>!!t9?.micOn,setting:()=>{l2(S5.volume),b9()},closed:()=>{b7===`heist`&&!r9&&e9.lock()}}),c9=new m7(C7,E7,e9,s9),l9=new g7(g9);l9.root.visible=!1,C7.add(l9.root);var u9={},d9=e=>u9[e]??=e===`plan`?new _x:e===`heist`?new t5:new xx,f9=[];function p9(e){switch(e.k){case`welcome`:$.me=e.you,h9(``);break;case`room`:{let t=$.room;$.room=e.room,$.mySeat=e.room.players.find(e=>e.id===$.me)?.seat??null,$.level?.id!==e.room.levelId&&($.level=w1(e.room.levelId)),t?.phase!==e.room.phase&&(e.room.phase===`plan`&&($.snap=$.debrief=null),e.room.phase===`heist`&&t&&($.debrief=null),x7=performance.now());for(let t of $.poses.keys())e.room.players.some(e=>e.id===t)||$.poses.delete(t);h9(``);break}case`snap`:$.snap=e.state;break;case`events`:f9.push(...e.events);break;case`debrief`:$.debrief=e.debrief;break;case`pose`:$.poses.set(e.from,e.pose);break;case`error`:e.text.startsWith(`Connection lost`)?h9(e.text):a9&&m9.test(e.text)?_9(e.text):a9?s9.toast(e.text,`bad`,4):y9(e.text,!0)}}var m9=/could not be restored|another tab|Something broke|server closed|There is no crew|is full|Could not reach|no free rooms|Too many attempts/i;function h9(e){let t=_7(`lost`);t.textContent=e,t.hidden=!e,e&&r9&&s9.toast(e,`bad`,6)}async function g9(e){if(o9)return;o9=!0,y7.unlock(),_7(`start`).inert=!0,S5.name||C5({name:[`Ghost`,`Smokes`,`Ledger`,`Velvet`,`Switch`,`Domino`][Math.floor(Math.random()*6)]}),_7(`name`).value=S5.name;let t=e.mode===`solo`?`solo`:`online`;t9?.close(),n9=t,t9=t===`solo`?new ly:new v0,t9.onMessage=p9,y9(t===`solo`?`Opening the safehouse…`:`Calling the crew…`),$.room=null,$.snap=$.debrief=null,$.poses.clear(),f9=[];try{await t9.connect(e.mode===`join`?e.code.toUpperCase():null,S5.name),a9=!0,_7(`start`).hidden=!0,_7(`top`).hidden=!1,y9(``),S7.domElement.focus()}catch(e){t9?.close(),t9=null,y9(e instanceof Error?e.message:`Could not connect.`,!0)}finally{o9=!1,_7(`start`).inert=!1}}function _9(e){if(t9?.close(),t9=null,a9=!1,e9.unlock(),c9.stop(),s9.clear(),s9.setPaused(!1),b7){let e=u9[b7];e.exit(),C7.remove(e.root)}b7=null,$.room=null,$.snap=$.debrief=null,y7.intensity(0),y7.phase(`plan`),_7(`start`).hidden=!1,_7(`top`).hidden=!0,_7(`hud`).hidden=!0,h9(``),y9(e,!!e),E7.place(0,1.35,-Math.PI/2)}async function v9(){t9&&(n9===`solo`?s9.toast(`The microphone is for playing with a crew`,`info`,2):(await t9.setMic(!t9.micOn),s9.toast(t9.micOn?`Microphone on`:`Microphone off`,`info`,1.6)))}function y9(e,t=!1){let n=_7(`status`);n.textContent=e,n.className=t?`bad`:``,l9.say(e)}function b9(){_7(`name`).value=S5.name,_7(`move`).value=S5.move,_7(`turn`).value=S5.turn,_7(`height`).value=String(S5.height),_7(`vignette`).checked=S5.vignette,_7(`volume`).value=String(S5.volume)}b9(),_7(`volume`).addEventListener(`input`,()=>{C5({volume:Number(_7(`volume`).value)}),l2(S5.volume)}),_7(`name`).addEventListener(`input`,()=>C5({name:_7(`name`).value.trim()}));for(let e of[`move`,`turn`,`height`,`vignette`])_7(e).addEventListener(`change`,t=>{let n=t.target;C5({[e]:e===`vignette`?n.checked:e===`height`?Number(n.value):n.value})});function x9(){let e=_7(`code`).value.trim().toUpperCase();e.length===4?g9({mode:`join`,code:e}):(y9(`A crew code has 4 letters.`,!0),_7(`code`).focus())}_7(`form`).addEventListener(`submit`,e=>{e.preventDefault(),document.activeElement===_7(`code`)&&_7(`code`).value?x9():g9({mode:`solo`})}),_7(`create`).addEventListener(`click`,()=>void g9({mode:`create`})),_7(`join`).addEventListener(`click`,x9),_7(`create`).hidden=_7(`joinrow`).hidden=!0,_7(`offline`).hidden=!1,_7(`menuBtn`).addEventListener(`click`,()=>{e9.unlock(),s9.setPaused(!s9.paused)});var S9=navigator.xr,C9=async()=>{let e=!!S9&&await S9.isSessionSupported(`immersive-vr`).catch(()=>!1);_7(`vr`).hidden=!e,_7(`vrBtn`).hidden=!e};C9(),S9?.addEventListener(`devicechange`,()=>void C9());var w9=!1;async function T9(){if(!(!S9||r9||w9)){w9=!0,y7.unlock();try{let e=await S9.requestSession(`immersive-vr`,{requiredFeatures:[`local-floor`],optionalFeatures:[`bounded-floor`,`hand-tracking`]});e.addEventListener(`visibilitychange`,()=>{i9=e.visibilityState===`visible`}),await S7.xr.setSession(e),S7.xr.setFoveation(.6);let t=Array.from(e.supportedFrameRates??[]),n=t.includes(90)?90:t.includes(72)?72:0;n&&await e.updateTargetFrameRate(n).catch(()=>{}),e9.unlock(),r9=$.vr=!0,i9=e.visibilityState!==`hidden`,E9=3,eS=0}catch(e){let t=`Could not enter VR: `+(e instanceof Error?e.message:`unknown reason`);a9?s9.toast(t,`bad`):y9(t,!0)}finally{w9=!1}}}S7.xr.addEventListener(`sessionend`,()=>{r9=$.vr=!1,i9=!0,s9.leaveVR(),s9.setPaused(!1),e9.release(),l9.root.visible=!1,E7.exitVR(),T7(),a9&&b7===`heist`&&s9.toast(`Click to look around with the mouse`,`info`,4)}),_7(`vr`).addEventListener(`click`,()=>void T9()),_7(`vrBtn`).addEventListener(`click`,()=>void T9());var E9=0,eS=0;function tS(){if(b7===`heist`){let e=E7.body.clone(),t=c9.active&&$.snap&&$.mySeat!==null?$.snap.crew[$.mySeat]:null;t?E7.place(t.x,t.z,E7.dir):E7.place(e.x,e.y,E7.dir,E7.root.position.y)}else E7.resetHeight(),E7.pitch=-.36,E7.place(0,1.35,-Math.PI/2)}var nS=2.75,rS={x:1.08,z:.88},iS=(e,t)=>Math.abs(e)>nS||Math.abs(t)>nS||Math.abs(e)<rS.x&&Math.abs(t)<rS.z,aS={move:(e,t,n)=>{let r=e.x+t,i=e.z+n;return iS(r,i)?iS(r,e.z)?iS(e.x,i)?e:{x:e.x,z:i}:{x:r,z:e.z}:{x:r,z:i}},straight:(e,t,n,r)=>{let i=0;for(let a=.15;a<=r&&!iS(e.x+t*a,e.z+n*a);a+=.15)i=a;return i},soft:!0,speed:1.8,frozen:!1,reach:5,ready:!0},oS={alarm:[`bad`,`all`],police:[`bad`,`all`],bodyfound:[`bad`,`all`],radio:[`bad`,`all`],busted:[`bad`,`all`],cuffing:[`bad`,`all`],blocked:[`info`,`all`],signal:[`info`,`all`],power:[`good`,`all`],cameras:[`good`,`all`],escaped:[`good`,`all`],takedown:[`good`,`all`],spotted:[`bad`,`me`],loot:[`good`,`me`],done:[`good`,`me`],noise:[`info`,`me`]},sS=performance.now(),cS=0,lS=0,uS={ms:0,worst:0,calls:0,tris:0,cpu:0};e9.onUnlock=()=>{b7===`heist`&&!r9&&a9&&!s9.paused&&s9.setPaused(!0)};var dS=new gn,fS=new z,pS=new z,mS=e=>(e.matrixWorld.decompose(fS,dS,pS),[fS.x,fS.y,fS.z,dS.x,dS.y,dS.z,dS.w].map(e=>Math.round(e*1e3)/1e3));document.addEventListener(`visibilitychange`,()=>{document.hidden&&(e9.release(),b7===`heist`&&!r9&&s9.setPaused(!0)),sS=performance.now()}),E7.place(0,1.35,-Math.PI/2),S7.setAnimationLoop(function(e){let t=performance.now(),n=e-sS;sS=e;let r=Math.min(.1,Math.max(0,n/1e3));$.time+=r,$.vr=r9,E9>0&&r9&&--E9===0&&(E7.resetHeight(),a9?tS():E7.place(0,1.35,-Math.PI/2));let i=$.room;if(a9&&i){let t=i.phase===`plan`||i.phase===`heist`&&!!$.snap||i.phase===`debrief`&&(!!$.debrief||e-x7>4e3);i.phase!==b7&&t&&E7.blink(()=>{a9&&$.room&&$.room.phase!==b7&&function(e){if(b7){let e=u9[b7];e.exit(),e.root.parent&&C7.remove(e.root),b7===`heist`&&c9.stop()}b7=e,T7(),s9.clear(),s9.setPaused(!1),f9=[];let t=d9(e);if(t.root.parent||C7.add(t.root),t.enter($),y7.phase(e),y7.intensity(e===`heist`?.15:0),e===`heist`){c9.start($);let e=$.mySeat;s9.toast(e===null?`You have no seat, so you watch this one`:`You are ${G[e]}. Follow your plan${$.room.players.length>1?` and talk to each other`:`, the bots follow theirs`}`,`info`,4.5)}else e9.unlock(),tS()}($.room.phase)})}a9&&e9.hit(`Escape`)&&(s9.paused?s9.setPaused(!1):e9.locked||s9.setPaused(!0)),r9&&a9&&e9.left.pressed(`b`)&&s9.setPaused(!s9.paused),r9&&e9.right.pressed(`a`)&&E7.toggleCrouch(),r9&&e9.left.pressed(`stick`)&&a9&&v9(),e9.hit(`KeyM`)&&a9&&v9();let a=b7===`heist`,o=a&&!c9.active,s=a?c9.ground($):{...aS,frozen:s9.paused||!a9};if(E7.update(r,r9,e9,s,o),e9.update(w7,r9,i9),r9&&!a9?(l9.root.visible=!0,l9.update(e9.pointers)):l9.root.visible=!1,a9&&i&&b7){if(s9.menus(r,$,r9),s9.paused)for(let e of e9.pointers)e.captured=!0;if(a&&i.phase===`heist`&&c9.update(r,$,r9),f9.length){let e=f9;f9=[],a&&function(e){for(let t of e){let e=oS[t.kind];if(!(!e||e[1]===`me`&&t.crew!==$.mySeat)){if(s9.toast(t.text,e[0],e[0]===`bad`?4:2.8),t.crew===$.mySeat&&(t.kind===`busted`||t.kind===`cuffing`||t.kind===`spotted`))for(let e of[e9.left,e9.right])e.pulse(1,t.kind===`busted`?500:180);if(t.kind===`signal`&&t.crew!==$.mySeat)for(let e of[e9.left,e9.right])e.pulse(.6,80)}}}(e),d9(b7).onEvents?.(e,$)}if((b7!==`debrief`||$.debrief)&&d9(b7).update(r,$),s9.update(r,$,r9,E7.dir,{x:E7.body.x,z:E7.body.y},a?c9.spectating:null),a&&$.snap){let e=$.mySeat===null?null:$.snap.crew[$.mySeat],t=$.snap.alarm===null?Math.min(.85,.15+(e?.seen??0)*.7):1;lS+=(t-lS)*Math.min(1,r*2),y7.intensity(lS)}else lS=0;n9===`online`&&(cS-=r)<=0&&(cS=.066,function(){let e={head:mS(w7)};r9&&(e9.left.active&&(e.left=mS(e9.left.glove.root)),e9.right.active&&(e.right=mS(e9.right.glove.root))),$.send({k:`pose`,pose:e})}())}e9.drawRays(!a||s9.paused||s9.radio),y7.listener(w7),function(e,t){m0?.position(e,t)}($.poses,w7),S7.render(C7,w7),uS.cpu+=(performance.now()-t-uS.cpu)*.05,uS.ms+=(n-uS.ms)*.05,uS.worst=Math.max(uS.worst*.995,n),uS.calls=S7.info.render.calls,uS.tris=S7.info.render.triangles,r9&&eS>=0&&n<200&&(eS=n>13?eS+n:Math.max(0,eS-n*.5))>3e3&&(eS=-1,S7.xr.getSession()?.updateTargetFrameRate?.(72).catch(()=>{}))}),v7.has(`debug`)&&(window.__busted={state:()=>({phase:$.room?.phase??null,shown:b7,vr:r9,playing:a9,paused:s9.paused,radio:s9.radio,seat:$.mySeat,body:{x:E7.body.x,z:E7.body.y},dir:E7.dir,pitch:E7.pitch,head:E7.head.toArray(),crouch:E7.crouch,fade:E7.fade,inWall:E7.inWall,target:c9.target?.id??null,using:c9.using,hint:s9.hint,spectating:c9.spectating,locked:e9.locked,room:$.room,snap:$.snap,debrief:$.debrief&&{...$.debrief,frames:$.debrief.frames.length},stats:{...uS}}),send:e=>$.send(e),scene:C7,rig:E7,input:e9,ctx:$,view:()=>b7&&u9[b7],hud:s9,lobby:l9});