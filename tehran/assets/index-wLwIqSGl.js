const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./local-DuUDfiGb.js","./store-yQxFK2Nb.js"])))=>i.map(i=>d[i]);
import{S as e,_ as t,a as n,b as r,c as i,d as a,f as o,g as s,h as c,i as l,l as u,m as d,n as f,o as p,p as m,r as h,u as g,x as _,y as v}from"./store-yQxFK2Nb.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var y=1e3,b=1001,x=1002,S=1003,C=1004,w=1005,T=1006,E=1007,D=1008,O=1009,k=1010,A=1011,j=1012,M=1013,ee=1014,te=1015,ne=1016,re=1017,ie=1018,ae=1020,oe=35902,se=35899,N=1021,ce=1022,le=1023,ue=1026,de=1027,fe=1028,pe=1029,me=1030,he=1031,ge=1033,_e=33776,ve=33777,ye=33778,be=33779,xe=35840,Se=35841,Ce=35842,we=35843,Te=36196,Ee=37492,De=37496,Oe=37488,ke=37489,Ae=37490,je=37491,Me=37808,Ne=37809,Pe=37810,Fe=37811,P=37812,Ie=37813,Le=37814,Re=37815,F=37816,ze=37817,I=37818,L=37819,Be=37820,Ve=37821,He=36492,Ue=36494,We=36495,Ge=36283,Ke=36284,qe=36285,Je=36286,Ye=2300,Xe=2301,Ze=2302,Qe=2303,$e=2400,et=2401,tt=2402,nt=3200,rt=`srgb`,it=`srgb-linear`,at=`linear`,ot=`srgb`,st=7680,ct=35044,lt=35048,ut=2e3;function dt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ft(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function pt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function mt(){let e=pt(`canvas`);return e.style.display=`block`,e}var ht={};function gt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _t(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=_t(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=_t(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vt(...e){let t=e.join(` `);t in ht||(ht[t]=!0,R(...e))}function yt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var bt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},xt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},St=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ct=1234567,wt=Math.PI/180,Tt=180/Math.PI;function Et(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(St[e&255]+St[e>>8&255]+St[e>>16&255]+St[e>>24&255]+`-`+St[t&255]+St[t>>8&255]+`-`+St[t>>16&15|64]+St[t>>24&255]+`-`+St[n&63|128]+St[n>>8&255]+`-`+St[n>>16&255]+St[n>>24&255]+St[r&255]+St[r>>8&255]+St[r>>16&255]+St[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function Dt(e,t){return(e%t+t)%t}function Ot(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function kt(e,t,n){return e===t?0:(n-e)/(t-e)}function At(e,t,n){return(1-n)*e+n*t}function jt(e,t,n,r){return At(e,t,1-Math.exp(-n*r))}function Mt(e,t=1){return t-Math.abs(Dt(e,t*2)-t)}function Nt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ft(e,t){return e+Math.floor(Math.random()*(t-e+1))}function It(e,t){return e+Math.random()*(t-e)}function Lt(e){return e*(.5-Math.random())}function Rt(e){e!==void 0&&(Ct=e);let t=Ct+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zt(e){return e*wt}function Bt(e){return e*Tt}function Vt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ht(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ut(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Wt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Gt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kt(e,t){if(t.constructor===Float32Array)return e;let n=Gt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function qt(e,t){if(t.constructor===Float32Array)return e;let n=Gt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Jt={DEG2RAD:wt,RAD2DEG:Tt,generateUUID:Et,clamp:B,euclideanModulo:Dt,mapLinear:Ot,inverseLerp:kt,lerp:At,damp:jt,pingpong:Mt,smoothstep:Nt,smootherstep:Pt,randInt:Ft,randFloat:It,randFloatSpread:Lt,seededRandom:Rt,degToRad:zt,radToDeg:Bt,isPowerOfTwo:Vt,ceilPowerOfTwo:Ht,floorPowerOfTwo:Ut,setQuaternionFromProperEuler:Wt,normalize:qt,denormalize:Kt},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xt.copy(this).projectOnVector(e),this.sub(Xt)}reflect(e){return this.sub(Xt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xt=new H,Zt=new Yt,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return vt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Qt.makeScale(e,t)),this}rotate(e){return vt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Qt.makeRotation(-e)),this}translate(e,t){return vt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Qt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qt=new U,$t=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),en=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tn(){let e={enabled:!0,workingColorSpace:it,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=nn(e.r),e.g=nn(e.g),e.b=nn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=rn(e.r),e.g=rn(e.g),e.b=rn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?at:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[it]:{primaries:t,whitePoint:r,transfer:at,toXYZ:$t,fromXYZ:en,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rt},outputColorSpaceConfig:{drawingBufferColorSpace:rt}},[rt]:{primaries:t,whitePoint:r,transfer:ot,toXYZ:$t,fromXYZ:en,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rt}}}),e}var W=tn();function nn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function rn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var an,on=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{an===void 0&&(an=pt(`canvas`)),an.width=e.width,an.height=e.height;let t=an.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=an}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=pt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=nn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(nn(t[e]/255)*255):t[e]=nn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},sn=0,cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sn++}),this.uuid=Et(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ln(r[t].image)):e.push(ln(r[t]))}else e=ln(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ln(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?on.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var un=0,dn=new H,fn=class e extends xt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=b,i=b,a=T,o=D,s=le,c=O,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=Et(),this.name=``,this.source=new cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dn).x}get height(){return this.source.getSize(dn).y}get depth(){return this.source.getSize(dn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case y:e.x-=Math.floor(e.x);break;case b:e.x=e.x<0?0:1;break;case x:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case y:e.y-=Math.floor(e.y);break;case b:e.y=e.y<0?0:1;break;case x:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null,fn.DEFAULT_MAPPING=300,fn.DEFAULT_ANISOTROPY=1;var pn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mn=class extends xt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:T,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pn(0,0,e,t),this.scissorTest=!1,this.viewport=new pn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new fn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:T,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new cn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},hn=class extends mn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gn=class extends fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=S,this.minFilter=S,this.wrapR=b,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_n=class extends fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=S,this.minFilter=S,this.wrapR=b,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},vn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/yn.setFromMatrixColumn(e,0).length(),i=1/yn.setFromMatrixColumn(e,1).length(),a=1/yn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xn,e,Sn)}lookAt(e,t,n){let r=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Cn.crossVectors(n,Tn),Cn.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Cn.crossVectors(n,Tn)),Cn.normalize(),wn.crossVectors(Tn,Cn),r[0]=Cn.x,r[4]=wn.x,r[8]=Tn.x,r[1]=Cn.y,r[5]=wn.y,r[9]=Tn.y,r[2]=Cn.z,r[6]=wn.z,r[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*M+c*re,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*M+f*re,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*M+g*re,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*M+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=yn.set(r[0],r[1],r[2]).length(),o=yn.set(r[4],r[5],r[6]).length(),s=yn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),bn.copy(this);let c=1/a,l=1/o,u=1/s;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ut,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ut,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yn=new H,bn=new vn,xn=new H(0,0,0),Sn=new H(1,1,1),Cn=new H,wn=new H,Tn=new H,En=new vn,Dn=new Yt,On=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return En.makeRotationFromQuaternion(e),this.setFromRotationMatrix(En,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dn.setFromEuler(this),this.setFromQuaternion(Dn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER=`XYZ`;var kn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},An=0,jn=new H,Mn=new Yt,Nn=new vn,Pn=new H,Fn=new H,In=new H,Ln=new Yt,Rn=new H(1,0,0),zn=new H(0,1,0),Bn=new H(0,0,1),Vn={type:`added`},Hn={type:`removed`},Un={type:`childadded`,child:null},Wn={type:`childremoved`,child:null},Gn=class e extends xt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:An++}),this.uuid=Et(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new On,r=new Yt,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vn},normalMatrix:{value:new U}}),this.matrix=new vn,this.matrixWorld=new vn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.multiply(Mn),this}rotateOnWorldAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.premultiply(Mn),this}rotateX(e){return this.rotateOnAxis(Rn,e)}rotateY(e){return this.rotateOnAxis(zn,e)}rotateZ(e){return this.rotateOnAxis(Bn,e)}translateOnAxis(e,t){return jn.copy(e).applyQuaternion(this.quaternion),this.position.add(jn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rn,e)}translateY(e){return this.translateOnAxis(zn,e)}translateZ(e){return this.translateOnAxis(Bn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pn.copy(e):Pn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Fn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Fn,Pn,this.up):Nn.lookAt(Pn,Fn,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),Mn.setFromRotationMatrix(Nn),this.quaternion.premultiply(Mn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vn),Un.child=e,this.dispatchEvent(Un),Un.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hn),Wn.child=e,this.dispatchEvent(Wn),Wn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vn),Un.child=e,this.dispatchEvent(Un),Un.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,e,In),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,Ln,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Gn.DEFAULT_UP=new H(0,1,0),Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends Gn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},qn={type:`move`},Jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Xn={h:0,s:0,l:0},Zn={h:0,s:0,l:0};function Qn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,W.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=W.workingColorSpace){return this.r=e,this.g=t,this.b=n,W.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=W.workingColorSpace){if(e=Dt(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Qn(i,r,e+1/3),this.g=Qn(i,r,e),this.b=Qn(i,r,e-1/3)}return W.colorSpaceToWorking(this,r),this}setStyle(e,t=rt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){let n=Yn[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nn(e.r),this.g=nn(e.g),this.b=nn(e.b),this}copyLinearToSRGB(e){return this.r=rn(e.r),this.g=rn(e.g),this.b=rn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return W.workingToColorSpace($n.copy(this),e),Math.round(B($n.r*255,0,255))*65536+Math.round(B($n.g*255,0,255))*256+Math.round(B($n.b*255,0,255))}getHexString(e=rt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=W.workingColorSpace){W.workingToColorSpace($n.copy(this),t);let n=$n.r,r=$n.g,i=$n.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=W.workingColorSpace){return W.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=rt){W.workingToColorSpace($n.copy(this),e);let t=$n.r,n=$n.g,r=$n.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Zn);let n=At(Xn.h,Zn.h,t),r=At(Xn.s,Zn.s,t),i=At(Xn.l,Zn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new G;G.NAMES=Yn;var er=class extends Gn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},tr=new H,nr=new H,rr=new H,ir=new H,ar=new H,or=new H,sr=new H,cr=new H,lr=new H,ur=new H,dr=new pn,fr=new pn,pr=new pn,mr=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),tr.subVectors(e,t),r.cross(tr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){tr.subVectors(r,t),nr.subVectors(n,t),rr.subVectors(e,t);let a=tr.dot(tr),o=tr.dot(nr),s=tr.dot(rr),c=nr.dot(nr),l=nr.dot(rr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ir)!==null&&ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ir)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ir.x),s.addScaledVector(a,ir.y),s.addScaledVector(o,ir.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return dr.setScalar(0),fr.setScalar(0),pr.setScalar(0),dr.fromBufferAttribute(e,t),fr.fromBufferAttribute(e,n),pr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(dr,i.x),a.addScaledVector(fr,i.y),a.addScaledVector(pr,i.z),a}static isFrontFacing(e,t,n,r){return tr.subVectors(n,t),nr.subVectors(e,t),tr.cross(nr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tr.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),tr.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ar.subVectors(r,n),or.subVectors(i,n),cr.subVectors(e,n);let s=ar.dot(cr),c=or.dot(cr);if(s<=0&&c<=0)return t.copy(n);lr.subVectors(e,r);let l=ar.dot(lr),u=or.dot(lr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ar,a);ur.subVectors(e,i);let f=ar.dot(ur),p=or.dot(ur);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(or,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hr=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_r.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_r.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_r.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_r):_r.fromBufferAttribute(r,t),_r.applyMatrix4(e.matrixWorld),this.expandByPoint(_r);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_r),_r.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),Er.subVectors(this.max,Tr),yr.subVectors(e.a,Tr),br.subVectors(e.b,Tr),xr.subVectors(e.c,Tr),Sr.subVectors(br,yr),Cr.subVectors(xr,br),wr.subVectors(yr,xr);let t=[0,-Sr.z,Sr.y,0,-Cr.z,Cr.y,0,-wr.z,wr.y,Sr.z,0,-Sr.x,Cr.z,0,-Cr.x,wr.z,0,-wr.x,-Sr.y,Sr.x,0,-Cr.y,Cr.x,0,-wr.y,wr.x,0];return!kr(t,yr,br,xr,Er)||(t=[1,0,0,0,1,0,0,0,1],!kr(t,yr,br,xr,Er))?!1:(Dr.crossVectors(Sr,Cr),t=[Dr.x,Dr.y,Dr.z],kr(t,yr,br,xr,Er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_r).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_r).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gr=[new H,new H,new H,new H,new H,new H,new H,new H],_r=new H,vr=new hr,yr=new H,br=new H,xr=new H,Sr=new H,Cr=new H,wr=new H,Tr=new H,Er=new H,Dr=new H,Or=new H;function kr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Or.fromArray(e,a);let o=i.x*Math.abs(Or.x)+i.y*Math.abs(Or.y)+i.z*Math.abs(Or.z),s=t.dot(Or),c=n.dot(Or),l=r.dot(Or);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ar=jr();function jr(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function Mr(e){Math.abs(e)>65504&&R(`DataUtils.toHalfFloat(): Value out of range.`),e=B(e,-65504,65504),Ar.floatView[0]=e;let t=Ar.uint32View[0],n=t>>23&511;return Ar.baseTable[n]+((t&8388607)>>Ar.shiftTable[n])}function Nr(e){let t=e>>10;return Ar.uint32View[0]=Ar.mantissaTable[Ar.offsetTable[t]+(e&1023)]+Ar.exponentTable[t],Ar.floatView[0]}var Pr=class{static toHalfFloat(e){return Mr(e)}static fromHalfFloat(e){return Nr(e)}},Fr=new H,Ir=new V,Lr=0,Rr=class extends xt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ct,this.updateRanges=[],this.gpuType=te,this.version=0,this._normalizationScale=e===void 0?void 0:Gt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix3(e),this.setXYZ(t,Fr.x,Fr.y,Fr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix4(e),this.setXYZ(t,Fr.x,Fr.y,Fr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyNormalMatrix(e),this.setXYZ(t,Fr.x,Fr.y,Fr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.transformDirection(e),this.setXYZ(t,Fr.x,Fr.y,Fr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Kt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?qt(e,this.array):Math.round(e*t)}},zr=class extends Rr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Br=class extends Rr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends Rr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vr=new hr,Hr=new H,Ur=new H,Wr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Vr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Hr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ur.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Ur)),this.expandByPoint(Hr.copy(e.center).sub(Ur))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gr=0,Kr=new vn,qr=new Gn,Jr=new H,Yr=new hr,Xr=new hr,Zr=new H,Qr=class e extends xt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gr++}),this.uuid=Et(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(dt(e)?Br:zr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kr.makeRotationFromQuaternion(e),this.applyMatrix4(Kr),this}rotateX(e){return Kr.makeRotationX(e),this.applyMatrix4(Kr),this}rotateY(e){return Kr.makeRotationY(e),this.applyMatrix4(Kr),this}rotateZ(e){return Kr.makeRotationZ(e),this.applyMatrix4(Kr),this}translate(e,t,n){return Kr.makeTranslation(e,t,n),this.applyMatrix4(Kr),this}scale(e,t,n){return Kr.makeScale(e,t,n),this.applyMatrix4(Kr),this}lookAt(e){return qr.lookAt(e),qr.updateMatrix(),this.applyMatrix4(qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Yr.setFromBufferAttribute(n),this.morphTargetsRelative?(Zr.addVectors(this.boundingBox.min,Yr.min),this.boundingBox.expandByPoint(Zr),Zr.addVectors(this.boundingBox.max,Yr.max),this.boundingBox.expandByPoint(Zr)):(this.boundingBox.expandByPoint(Yr.min),this.boundingBox.expandByPoint(Yr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(Yr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Xr.setFromBufferAttribute(n),this.morphTargetsRelative?(Zr.addVectors(Yr.min,Xr.min),Yr.expandByPoint(Zr),Zr.addVectors(Yr.max,Xr.max),Yr.expandByPoint(Zr)):(Yr.expandByPoint(Xr.min),Yr.expandByPoint(Xr.max))}Yr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Zr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Zr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Zr.fromBufferAttribute(a,t),o&&(Jr.fromBufferAttribute(e,t),Zr.add(Jr)),r=Math.max(r,n.distanceToSquared(Zr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Rr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Rr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zr.fromBufferAttribute(e,t),Zr.normalize(),e.setXYZ(t,Zr.x,Zr.y,Zr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Rr(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},$r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ct,this.updateRanges=[],this.version=0,this.uuid=Et()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ei(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ei(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ei(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Et()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ti=new H,ni=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Gt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){gt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Rr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Kt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?qt(e,this.data.array):Math.round(e*t)}},ri=new H,ii=new H,ai=new U,oi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ri.subVectors(n,t).cross(ii.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ri),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ai.getNormalMatrix(e),r=this.coplanarPoint(ri).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},si=0,ci=class extends xt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:si++}),this.uuid=Et(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=st,this.stencilZFail=st,this.stencilZPass=st,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new oi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},li=new H,ui=new H,di=new H,fi=new H,pi=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ui.copy(e).add(t).multiplyScalar(.5),di.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(ui);let i=e.distanceTo(t)*.5,a=-this.direction.dot(di),o=fi.dot(this.direction),s=-fi.dot(di),c=fi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ui).addScaledVector(di,d),f}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);let n=li.dot(this.direction),r=li.dot(li)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,N=j-te*ee,ce=M-ne*ee,le=N*se-ce*oe,ue=ie*ce-ae*N,de=oe*ae-se*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*ee);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mi=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hi=new vn,gi=new pi,_i=new Wr,vi=new H,yi=new H,bi=new H,xi=new H,Si=new H,Ci=new H,wi=new H,Ti=new H,q=class extends Gn{constructor(e=new Qr,t=new mi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ci.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Si.fromBufferAttribute(s,e),a?Ci.addScaledVector(Si,r):Ci.addScaledVector(Si.sub(t),r))}t.add(Ci)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_i.copy(n.boundingSphere),_i.applyMatrix4(i),gi.copy(e.ray).recast(e.near),_i.containsPoint(gi.origin)===!1&&(gi.intersectSphere(_i,vi)===null||gi.origin.distanceToSquared(vi)>(e.far-e.near)**2)||(hi.copy(i).invert(),gi.copy(e.ray).applyMatrix4(hi),(n.boundingBox===null||gi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Di(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Di(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Di(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Di(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ei(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ti.copy(s),Ti.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ti);return l<n.near||l>n.far?null:{distance:l,point:Ti.clone(),object:e}}function Di(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,yi),e.getVertexPosition(c,bi),e.getVertexPosition(l,xi);let u=Ei(e,t,n,r,yi,bi,xi,wi);if(u){let e=new H;mr.getBarycoord(wi,yi,bi,xi,e),i&&(u.uv=mr.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=mr.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=mr.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};mr.getNormal(yi,bi,xi,t.normal),u.face=t,u.barycoord=e}return u}var Oi=class extends fn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=S,l=S,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ki=class extends Rr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ai=new vn,ji=new vn,Mi=[],Ni=new hr,Pi=new vn,Fi=new q,Ii=new Wr,Li=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Pi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ai),Ni.copy(e.boundingBox).applyMatrix4(Ai),this.boundingBox.union(Ni)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ai),Ii.copy(e.boundingSphere).applyMatrix4(Ai),this.boundingSphere.union(Ii)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Fi.geometry=this.geometry,Fi.material=this.material,Fi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ii.copy(this.boundingSphere),Ii.applyMatrix4(n),e.ray.intersectsSphere(Ii)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ai),ji.multiplyMatrices(n,Ai),Fi.matrixWorld=ji,Fi.raycast(e,Mi);for(let e=0,n=Mi.length;e<n;e++){let n=Mi[e];n.instanceId=i,n.object=this,t.push(n)}Mi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(r*this.count),r,this.count,fe,te));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ri=new Wr,zi=new V(.5,.5),Bi=new H,Vi=class{constructor(e=new oi,t=new oi,n=new oi,r=new oi,i=new oi,a=new oi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ut,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476+zi.distanceTo(e.center),Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Bi.x=r.normal.x>0?e.max.x:e.min.x,Bi.y=r.normal.y>0?e.max.y:e.min.y,Bi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hi=new vn,Ui=class e{constructor(){this.coordinateSystem=ut,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Hi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Vi),n[e].setFromProjectionMatrix(Hi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Vi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Wi=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gi=new H,Ki=new H,qi=new vn,Ji=new pi,Yi=new Wr,Xi=new H,Zi=new H,Qi=class extends Gn{constructor(e=new Qr,t=new Wi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Gi.fromBufferAttribute(t,e-1),Ki.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Gi.distanceTo(Ki);e.setAttribute(`lineDistance`,new K(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yi.copy(n.boundingSphere),Yi.applyMatrix4(r),Yi.radius+=i,e.ray.intersectsSphere(Yi)===!1)return;qi.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(qi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=$i(this,e,Ji,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=$i(this,e,Ji,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=$i(this,e,Ji,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=$i(this,e,Ji,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function $i(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Gi.fromBufferAttribute(s,i),Ki.fromBufferAttribute(s,a),n.distanceSqToSegment(Gi,Ki,Xi,Zi)>r)return;Xi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Xi);if(!(c<t.near||c>t.far))return{distance:c,point:Zi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ea=new H,ta=new H,na=class extends Qi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ea.fromBufferAttribute(t,e),ta.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ea.distanceTo(ta);e.setAttribute(`lineDistance`,new K(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ra=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ia=new vn,aa=new pi,oa=new Wr,sa=new H,ca=class extends Gn{constructor(e=new Qr,t=new ra){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),oa.radius+=i,e.ray.intersectsSphere(oa)===!1)return;ia.copy(r).invert(),aa.copy(e.ray).applyMatrix4(ia);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sa.fromBufferAttribute(l,n),la(sa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sa.fromBufferAttribute(l,a),la(sa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function la(e,t,n,r,i,a,o){let s=aa.distanceSqToPoint(e);if(s<n){let n=new H;aa.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ua=class extends fn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},da=class extends fn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fa=class extends fn{constructor(e,t,n=ee,r,i,a,o=S,s=S,c,l=ue,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends fa{constructor(e,t=ee,n=301,r,i,a=S,o=S,s,c=ue){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ha=class e extends Qr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ga=class e extends Qr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_a=class e extends Qr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},va=class e extends _a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ya=class e extends Qr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ba=class extends Qr{constructor(e=null){if(super(),this.type=`WireframeGeometry`,this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new H,i=new H;if(e.index!==null){let a=e.attributes.position,o=e.index,s=e.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let e=0,c=s.length;e<c;++e){let c=s[e],l=c.start,u=c.count;for(let e=l,s=l+u;e<s;e+=3)for(let s=0;s<3;s++){let c=o.getX(e+s),l=o.getX(e+(s+1)%3);r.fromBufferAttribute(a,c),i.fromBufferAttribute(a,l),xa(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{let a=e.attributes.position;for(let e=0,o=a.count/3;e<o;e++)for(let o=0;o<3;o++){let s=3*e+o,c=3*e+(o+1)%3;r.fromBufferAttribute(a,s),i.fromBufferAttribute(a,c),xa(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute(`position`,new K(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function xa(e,t,n){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(r)===!0||n.has(i)===!0?!1:(n.add(r),n.add(i),!0)}function Sa(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wa(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(wa(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ca(e){let t={};for(let n=0;n<e.length;n++){let r=Sa(e[n]);for(let e in r)t[e]=r[e]}return t}function wa(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ta(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ea(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:W.workingColorSpace}var Da={clone:Sa,merge:Ca},Oa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ka=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,J=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oa,this.fragmentShader=ka,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sa(e.uniforms),this.uniformsGroups=Ta(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new vn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Aa=class extends J{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ja=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=nt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ma=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Na(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Pa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Fa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ia=class extends Fa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$e,endingEnd:$e}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case et:i=e,o=2*t-n;break;case tt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case et:a=e,s=2*n-t;break;case tt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},La=class extends Fa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ra=class extends Fa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},za=class extends Fa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ha(n,t,g,y,r);i[p]=Ba(x,o,_,b,m)}return i}};function Ba(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Va(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ha(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ba(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Va(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ua=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Pa(e.settings)&&(n.settings={inTangents:Na(e.settings.inTangents,Array),outTangents:Na(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new za(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ye:t=this.InterpolantFactoryMethodDiscrete;break;case Xe:t=this.InterpolantFactoryMethodLinear;break;case Ze:t=this.InterpolantFactoryMethodSmooth;break;case Qe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ye;case this.InterpolantFactoryMethodLinear:return Xe;case this.InterpolantFactoryMethodSmooth:return Ze;case this.InterpolantFactoryMethodBezier:return Qe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Pa(this.settings)&&(Wa(this.settings.inTangents,e),Wa(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Pa(this.settings)&&(Ga(this.settings.inTangents,e),Ga(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ft(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ze,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Pa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Wa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ga(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ua.prototype.ValueTypeName=``,Ua.prototype.TimeBufferType=Float32Array,Ua.prototype.ValueBufferType=Float32Array,Ua.prototype.DefaultInterpolation=Xe;var Ka=class extends Ua{constructor(e,t,n){super(e,t,n)}};Ka.prototype.ValueTypeName=`bool`,Ka.prototype.ValueBufferType=Array,Ka.prototype.DefaultInterpolation=Ye,Ka.prototype.InterpolantFactoryMethodLinear=void 0,Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Ua{constructor(e,t,n,r){super(e,t,n,r)}};qa.prototype.ValueTypeName=`color`;var Ja=class extends Ua{constructor(e,t,n,r){super(e,t,n,r)}};Ja.prototype.ValueTypeName=`number`;var Ya=class extends Fa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Yt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Xa=class extends Ua{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}};Xa.prototype.ValueTypeName=`quaternion`,Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Ua{constructor(e,t,n){super(e,t,n)}};Za.prototype.ValueTypeName=`string`,Za.prototype.ValueBufferType=Array,Za.prototype.DefaultInterpolation=Ye,Za.prototype.InterpolantFactoryMethodLinear=void 0,Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Ua{constructor(e,t,n,r){super(e,t,n,r)}};Qa.prototype.ValueTypeName=`vector`;var $a={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(eo(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!eo(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function eo(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var to=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},no=class{constructor(e){this.manager=e===void 0?to:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};no.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ro=new WeakMap,io=class extends no{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=$a.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ro.get(a);e===void 0&&(e=[],ro.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=pt(`img`);function s(){l(),t&&t(this);let n=ro.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ro.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),$a.remove(`image:${e}`);let n=ro.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ro.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$a.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ao=class extends no{constructor(e){super(e)}load(e,t,n,r){let i=new fn,a=new io(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},oo=new H,so=new Yt,co=new H,lo=class extends Gn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new vn,this.projectionMatrix=new vn,this.projectionMatrixInverse=new vn,this.coordinateSystem=ut,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oo,so,co),co.x===1&&co.y===1&&co.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,so,co.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(oo,so,co),co.x===1&&co.y===1&&co.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,so,co.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},uo=new H,fo=new V,po=new V,mo=class extends lo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tt*2*Math.atan(Math.tan(wt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){uo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(uo.x,uo.y).multiplyScalar(-e/uo.z),uo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(uo.x,uo.y).multiplyScalar(-e/uo.z)}getViewSize(e,t){return this.getViewBounds(e,fo,po),t.subVectors(po,fo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ho=class extends lo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},go=class extends Qr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},_o=new WeakMap,vo=class extends no{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&R(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&R(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=$a.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{_o.has(a)===!0?(r&&r(_o.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return $a.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),_o.set(s,t),$a.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});$a.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},yo=-90,bo=1,xo=class extends Gn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mo(yo,bo,e,t);r.layers=this.layers,this.add(r);let i=new mo(yo,bo,e,t);i.layers=this.layers,this.add(i);let a=new mo(yo,bo,e,t);a.layers=this.layers,this.add(a);let o=new mo(yo,bo,e,t);o.layers=this.layers,this.add(o);let s=new mo(yo,bo,e,t);s.layers=this.layers,this.add(s);let c=new mo(yo,bo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},So=class extends mo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Co=`\\[\\]\\.:\\/`,wo=RegExp(`[\\[\\]\\.:\\/]`,`g`),To=`[^\\[\\]\\.:\\/]`,Eo=`[^`+Co.replace(`\\.`,``)+`]`,Do=`((?:WC+[\\/:])*)`.replace(`WC`,To),Oo=`(WCOD+)?`.replace(`WCOD`,Eo),ko=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,To),Ao=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,To),jo=RegExp(`^`+Do+Oo+ko+Ao+`$`),Mo=[`material`,`materials`,`bones`,`map`],No=class{constructor(e,t,n){let r=n||Po.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Po=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wo,``)}static parseTrackName(e){let t=jo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Mo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Po.Composite=No,Po.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Po.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Po.prototype.GetterByBindingType=[Po.prototype._getValue_direct,Po.prototype._getValue_array,Po.prototype._getValue_arrayElement,Po.prototype._getValue_toArray],Po.prototype.SetterByBindingTypeAndVersioning=[[Po.prototype._setValue_direct,Po.prototype._setValue_direct_setNeedsUpdate,Po.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Po.prototype._setValue_array,Po.prototype._setValue_array_setNeedsUpdate,Po.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Po.prototype._setValue_arrayElement,Po.prototype._setValue_arrayElement_setNeedsUpdate,Po.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Po.prototype._setValue_fromArray,Po.prototype._setValue_fromArray_setNeedsUpdate,Po.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fo=class extends $r{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Io=new vn,Lo=class{constructor(e,t,n=0,r=1/0){this.ray=new pi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new kn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Io.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Io),this}intersectObject(e,t=!0,n=[]){return zo(e,this,n,t),n.sort(Ro),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)zo(e[r],this,n,t);return n.sort(Ro),n}};function Ro(e,t){return e.distance-t.distance}function zo(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)zo(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Bo=new H,Vo=new H,Ho=new H,Uo=new H,Wo=new H,Go=new H,Ko=new H,qo=class{constructor(e=new H,t=new H){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Bo.subVectors(e,this.start),Vo.subVectors(this.end,this.start);let n=Vo.dot(Vo);if(n===0)return 0;let r=Vo.dot(Bo)/n;return t&&(r=B(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Go,n=Ko){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;Ho.subVectors(c,o),Uo.subVectors(l,s),Wo.subVectors(o,s);let u=Ho.dot(Ho),d=Uo.dot(Uo),f=Uo.dot(Wo);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=B(a,0,1);else{let e=Ho.dot(Wo);if(d<=r)a=0,i=B(-e/u,0,1);else{let t=Ho.dot(Uo),n=u*d-t*t;i=n===0?0:B((t*f-e*d)/n,0,1),a=(t*i+f)/d,a<0?(a=0,i=B(-e/u,0,1)):a>1&&(a=1,i=B((t-e)/u,0,1))}}return t.copy(o).addScaledVector(Ho,i),n.copy(s).addScaledVector(Uo,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Jo(e,t,n,r){let i=Yo(r);switch(n){case N:return e*t;case fe:case pe:return e*t/i.components*i.byteLength;case me:case he:return e*t*2/i.components*i.byteLength;case ce:return e*t*3/i.components*i.byteLength;case le:case ge:return e*t*4/i.components*i.byteLength;case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:case we:return Math.max(e,16)*Math.max(t,8)/4;case xe:case Ce:return Math.max(e,8)*Math.max(t,8)/2;case Te:case Ee:case Oe:case ke:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case De:case Ae:case je:case Me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ne:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case P:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ie:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Le:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Re:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case F:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ze:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case I:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case L:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Be:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ve:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case He:case Ue:case We:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ge:case Ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case qe:case Je:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Yo(e){switch(e){case O:case k:return{byteLength:1,components:1};case j:case A:case ne:return{byteLength:2,components:1};case re:case ie:return{byteLength:2,components:4};case ee:case M:case te:return{byteLength:4,components:1};case oe:case se:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Xo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Zo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},X={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Qo={basic:{uniforms:Ca([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:Ca([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:Ca([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:Ca([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:Ca([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new G(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:Ca([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:Ca([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:Ca([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:Ca([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:Ca([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:Ca([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:Ca([X.common,X.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:Ca([X.lights,X.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Qo.physical={uniforms:Ca([Qo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var $o={r:0,b:0,g:0},es=new vn,ts=new U;ts.set(-1,0,0,0,1,0,0,0,1);function ns(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new ha(1,1,1),new J({name:`BackgroundCubeMaterial`,uniforms:Sa(Qo.backgroundCube.uniforms),vertexShader:Qo.backgroundCube.vertexShader,fragmentShader:Qo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(es.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ts),l.material.toneMapped=W.getTransfer(i.colorSpace)!==ot,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new ya(2,2),new J({name:`BackgroundMaterial`,uniforms:Sa(Qo.background.uniforms),vertexShader:Qo.background.vertexShader,fragmentShader:Qo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=W.getTransfer(i.colorSpace)!==ot,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB($o,Ea(e)),n.buffers.color.setClear($o.r,$o.g,$o.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function rs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function is(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function as(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function os(e){let t=this,n=null,r=0,i=!1,a=!1,o=new oi,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ss=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ua(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ha(5,5,5),i=new J({name:`CubemapFromEquirect`,uniforms:Sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=T),new xo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},cs=256,ls=3,us=20,ds=256,fs=16,ps=3,ms=new H,hs=new G,gs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xo(1,10,null),this._boxMesh=new q(new ha(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ms}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hs));let h=new xo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ss(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cs,Ut(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cs:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_s(e,!1,!1),n=Math.log2(e)-ls;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_s(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cs()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ss()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ys(),this._integrationMaterial=bs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ps)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ds*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xs());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function _s(e,t,n){return new ss(e,{minFilter:D,generateMipmaps:t,type:ne,colorSpace:it,depthBuffer:n})}function vs(e,t,n){return new J({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ys(){return vs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ds}u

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
	`)}function bs(){return vs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fs}},`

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
	`)}function xs(){return vs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${us}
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
	`)}function Ss(){return vs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Cs(){return vs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ws(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ss(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new gs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new gs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ts(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&vt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Es(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Br:zr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ds(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Os(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ks(e,t,n){let r=new WeakMap,i=new pn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new gn(h,p,m,u);g.type=te,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function As(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var js={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ms(e,t,n,r,i,a){let o=new hn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Qr;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new Aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new ho(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new hn(t,n,{type:ne,depthBuffer:!1,stencilBuffer:!1}),c=new hn(t,n,{type:ne,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fa(t,n),a===!0&&(l.format=de,l.type=ae)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},W.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=js[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ns=new fn,Ps=new fa(1,1),Fs=new pa(1),Is=new gn,Ls=new _n,Rs=new ua,zs=[],Bs=[],Vs=new Float32Array(16),Hs=new Float32Array(9),Us=new Float32Array(4);function Ws(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=zs[i];if(a===void 0&&(a=new Float32Array(i),zs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Gs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ks(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function qs(e,t){let n=Bs[t];n===void 0&&(n=new Int32Array(t),Bs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Js(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Gs(n,t))return;e.uniform2fv(this.addr,t),Ks(n,t)}}function Xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Gs(n,t))return;e.uniform3fv(this.addr,t),Ks(n,t)}}function Zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Gs(n,t))return;e.uniform4fv(this.addr,t),Ks(n,t)}}function Qs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Gs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ks(n,t)}else{if(Gs(n,r))return;Us.set(r),e.uniformMatrix2fv(this.addr,!1,Us),Ks(n,r)}}function $s(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Gs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ks(n,t)}else{if(Gs(n,r))return;Hs.set(r),e.uniformMatrix3fv(this.addr,!1,Hs),Ks(n,r)}}function ec(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Gs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ks(n,t)}else{if(Gs(n,r))return;Vs.set(r),e.uniformMatrix4fv(this.addr,!1,Vs),Ks(n,r)}}function tc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Gs(n,t))return;e.uniform2iv(this.addr,t),Ks(n,t)}}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Gs(n,t))return;e.uniform3iv(this.addr,t),Ks(n,t)}}function ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Gs(n,t))return;e.uniform4iv(this.addr,t),Ks(n,t)}}function ac(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Gs(n,t))return;e.uniform2uiv(this.addr,t),Ks(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Gs(n,t))return;e.uniform3uiv(this.addr,t),Ks(n,t)}}function cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Gs(n,t))return;e.uniform4uiv(this.addr,t),Ks(n,t)}}function lc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function uc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?lc(Ps):Ns,n.setTexture2D(t||a,i)}function dc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ls,i)}function fc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?lc(Fs):Rs,n.setTextureCube(t||a,i)}function pc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Is,i)}function mc(e){switch(e){case 5126:return Js;case 35664:return Ys;case 35665:return Xs;case 35666:return Zs;case 35674:return Qs;case 35675:return $s;case 35676:return ec;case 5124:case 35670:return tc;case 35667:case 35671:return nc;case 35668:case 35672:return rc;case 35669:case 35673:return ic;case 5125:return ac;case 36294:return oc;case 36295:return sc;case 36296:return cc;case 35678:case 36198:case 36298:case 36306:case 35682:return uc;case 35679:case 36299:case 36307:return dc;case 35680:case 36300:case 36308:case 36293:return fc;case 36289:case 36303:case 36311:case 36292:return pc}}function hc(e,t){e.uniform1fv(this.addr,t)}function gc(e,t){let n=Ws(t,this.size,2);e.uniform2fv(this.addr,n)}function _c(e,t){let n=Ws(t,this.size,3);e.uniform3fv(this.addr,n)}function vc(e,t){let n=Ws(t,this.size,4);e.uniform4fv(this.addr,n)}function yc(e,t){let n=Ws(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bc(e,t){let n=Ws(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xc(e,t){let n=Ws(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sc(e,t){e.uniform1iv(this.addr,t)}function Cc(e,t){e.uniform2iv(this.addr,t)}function wc(e,t){e.uniform3iv(this.addr,t)}function Tc(e,t){e.uniform4iv(this.addr,t)}function Ec(e,t){e.uniform1uiv(this.addr,t)}function Dc(e,t){e.uniform2uiv(this.addr,t)}function Oc(e,t){e.uniform3uiv(this.addr,t)}function kc(e,t){e.uniform4uiv(this.addr,t)}function Ac(e,t,n){let r=this.cache,i=t.length,a=qs(n,i);Gs(r,a)||(e.uniform1iv(this.addr,a),Ks(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?lc(Ps):Ns;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function jc(e,t,n){let r=this.cache,i=t.length,a=qs(n,i);Gs(r,a)||(e.uniform1iv(this.addr,a),Ks(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ls,a[e])}function Mc(e,t,n){let r=this.cache,i=t.length,a=qs(n,i);Gs(r,a)||(e.uniform1iv(this.addr,a),Ks(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?lc(Fs):Rs;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Nc(e,t,n){let r=this.cache,i=t.length,a=qs(n,i);Gs(r,a)||(e.uniform1iv(this.addr,a),Ks(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Is,a[e])}function Pc(e){switch(e){case 5126:return hc;case 35664:return gc;case 35665:return _c;case 35666:return vc;case 35674:return yc;case 35675:return bc;case 35676:return xc;case 5124:case 35670:return Sc;case 35667:case 35671:return Cc;case 35668:case 35672:return wc;case 35669:case 35673:return Tc;case 5125:return Ec;case 36294:return Dc;case 36295:return Oc;case 36296:return kc;case 35678:case 36198:case 36298:case 36306:case 35682:return Ac;case 35679:case 36299:case 36307:return jc;case 35680:case 36300:case 36308:case 36293:return Mc;case 36289:case 36303:case 36311:case 36292:return Nc}}var Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mc(t.type)}},Ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pc(t.type)}},Lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function zc(e,t){e.seq.push(t),e.map[t.id]=t}function Bc(e,t,n){let r=e.name,i=r.length;for(Rc.lastIndex=0;;){let a=Rc.exec(r),o=Rc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){zc(n,l===void 0?new Fc(s,e,t):new Ic(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Lc(s),zc(n,e)),n=e}}}var Vc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Bc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Hc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Uc=37297,Wc=0;function Gc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Kc=new U;function qc(e){W._getMatrix(Kc,W.workingColorSpace,e);let t=`mat3( ${Kc.elements.map(e=>e.toFixed(4))} )`;switch(W.getTransfer(e)){case at:return[t,`LinearTransferOETF`];case ot:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Jc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Gc(e.getShaderSource(t),r)}return i}function Yc(e,t){let n=qc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Xc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Zc(e,t){let n=Xc[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Qc=new H;function $c(){return W.getLuminanceCoefficients(Qc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Qc.x.toFixed(4)}, ${Qc.y.toFixed(4)}, ${Qc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function el(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(rl).join(`
`)}function tl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function nl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function rl(e){return e!==``}function il(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function al(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ol=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(e){return e.replace(ol,cl)}function cl(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return sl(n)}var ll=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ul(e){return e.replace(ll,dl)}function dl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function fl(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var pl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ml(e){return pl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var hl={302:`ENVMAP_MODE_REFRACTION`};function gl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:hl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var _l={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:_l[e.combine]||`ENVMAP_BLENDING_NONE`}function yl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ml(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=gl(n),d=vl(n),f=el(n),p=tl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(rl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(rl).join(`
`),g.length>0&&(g+=`
`)):(h=[fl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(rl).join(`
`),g=[fl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:Zc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,Yc(`linearToOutputTexel`,n.outputColorSpace),$c(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(rl).join(`
`)),o=sl(o),o=il(o,n),o=al(o,n),s=sl(s),s=il(s,n),s=al(s,n),o=ul(o),s=ul(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Hc(i,i.VERTEX_SHADER,v),x=Hc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Jc(i,b,`vertex`),n=Jc(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Vc(i,m),w=nl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Uc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Wc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var bl=0,xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sl(e),t.set(e,n)),n}},Sl=class{constructor(e){this.id=bl++,this.code=e,this.usedTimes=0}};function Cl(e){return e===1030||e===37490||e===36285}function wl(e,t,n,r,i,a){let o=new kn,s=new xl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Qo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:W.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?F.length-1:null,envMapSize:ie?F[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:N,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&Cl(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(N||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&W.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&W.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Qo[t];n=Da.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new yl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Tl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function El(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Dl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ol(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||El),r.length>1&&r.sort(t||Dl),i.length>1&&i.sort(t||Dl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function kl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ol,e.set(t,[i])):n>=r.length?(i=new Ol,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Al(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function jl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ml=0;function Nl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Pl(e){let t=new Al,n=jl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new vn,o=new vn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Nl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ml++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Fl(e){let t=new Pl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Il(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Fl(e),t.set(n,[a])):r>=i.length?(a=new Fl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ll=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rl=`uniform sampler2D shadow_pass;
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
}`,zl=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Bl=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Vl=new vn,Hl=new H,Ul=new H;function Wl(e,t,n){let r=new Vi,i=new V,a=new V,o=new pn,s=new ja,c=new Ma,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new J({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Ll,fragmentShader:Rl}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Qr;m.setAttribute(`position`,new Rr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new hn(i.x,i.y,{format:me,type:ne,minFilter:T,magFilter:T,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new fa(i.x,i.y,te),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ue,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=S,d.map.depthTexture.magFilter=S}else l.isPointLight?(d.map=new ss(i.x),d.map.depthTexture=new pa(i.x,ee)):(d.map=new hn(i.x,i.y),d.map.depthTexture=new fa(i.x,i.y,ee)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ue,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=T,d.map.depthTexture.magFilter=T):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=S,d.map.depthTexture.magFilter=S);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Hl.setFromMatrixPosition(l.matrixWorld),e.position.copy(Hl),Ul.copy(e.position),Ul.add(zl[t]),e.up.copy(Bl[t]),e.lookAt(Ul),e.updateMatrixWorld(),n.makeTranslation(-Hl.x,-Hl.y,-Hl.z),Vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Vl,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new hn(i.x,i.y,{format:me,type:ne}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Gl(e,t){function n(){let t=!1,n=new pn,r=null,i=new pn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=bt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ee=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ee=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new pn().fromArray(ae),N=new pn().fromArray(oe);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(ee&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+M-1),re!==t&&(e.activeTexture(t),re=t)}function Te(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+M-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function F(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function I(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function L(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,se.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:I,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:L}}function Kl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):pt(`canvas`)}function v(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?at:W.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),ne(e),se(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),ne(e),ce(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ce(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let le=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&Ae(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[y]:e.REPEAT,[b]:e.CLAMP_TO_EDGE,[x]:e.MIRRORED_REPEAT},he={[S]:e.NEAREST,[C]:e.NEAREST_MIPMAP_NEAREST,[w]:e.NEAREST_MIPMAP_LINEAR,[T]:e.LINEAR,[E]:e.LINEAR_MIPMAP_NEAREST,[D]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ve(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=W.getPrimaries(W.workingColorSpace),r=o.colorSpace===``?null:W.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=je(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);_e(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=u.dataReady,x=ee(o,t);if(o.isDepthTexture)m=M(o.format===de,o.type),y&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height),b&&be(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(b){if(o.layerUpdates.size>0){let t=Jo(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,t.width,t.height,t.depth),b){if(o.layerUpdates.size>0){let i=Jo(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(y){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<x;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&y){let t=Me(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(y){let r=Me(t);n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,o,s){if(o.image.length!==6)return;let c=ve(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=W.getPrimaries(W.workingColorSpace),r=o.colorSpace===``?null:W.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=je(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),y=j(o.internalFormat,g,_,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,x=u.__version===void 0||c===!0,S=l.dataReady,C=ee(o,h);_e(e.TEXTURE_CUBE_MAP,o);let w;if(o.isDepthTexture){if(y=M(o.format===de,o.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,g,_,null)}}else if(f){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let t=0;t<6;t++){w=m[t].mipmaps;for(let r=0;r<w.length;r++){let i=w[r];o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(w=o.mipmaps,b&&x){w.length>0&&C++;let t=Me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<w.length;r++){let i=w[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,g,_,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g,_,m[t]);for(let r=0;r<w.length;r++){let i=w[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):fe(i.depthTexture,0);let u=c.__webglTexture,d=Oe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(i.maxSamples,e.samples)}function ke(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ae(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(W.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=le;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ke(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),_e(c,a),Ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),_e(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ke(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(De.length=0,De.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&De.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ke,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}m.clear(),d.clear()}}function ql(e,t){function n(n,r=``){let i,a=W.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Jl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yl=`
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

}`,Xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new J({vertexShader:Jl,fragmentShader:Yl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new ya(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends xt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Xl,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new mo;T.viewport=new pn;let E=new mo;E.viewport=new pn;let D=[T,E],k=new So,A=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Jn,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Jn,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Jn,b[e]=t),t.getHandSpace()};function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}A=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?de:ue,a=_.stencil?ae:ee);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new hn(d.textureWidth,d.textureHeight,{format:le,type:O,depthTexture:new fa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hn(f.framebufferWidth,f.framebufferHeight,{format:le,type:O,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=E.near=T.near=t,k.far=E.far=T.far=n,(A!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,j=k.far),k.layers.mask=e.layers.mask|6,T.layers.mask=k.layers.mask&-5,E.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;re(k,i);for(let e=0;e<a.length;e++)re(a[e],i);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,k,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let oe=null;function se(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new mo,o.layers.enable(n),o.viewport=new pn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ma,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let N=new Xo;N.setAnimationLoop(se),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},Ql=new vn,$l=new U;$l.set(-1,0,0,0,1,0,0,0,1);function eu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ea(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ql.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply($l),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function tu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var nu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ru=null;function iu(){return ru===null&&(ru=new Oi(nu,16,16,me,ne),ru.name=`DFG_LUT`,ru.minFilter=T,ru.magFilter=T,ru.wrapS=b,ru.wrapT=b,ru.generateMipmaps=!1,ru.needsUpdate=!0),ru}var au=class{constructor(e={}){let{canvas:t=mt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=O}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ge,he,pe]),g=new Set([O,ee,j,ae,re,ie]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,k=null,A=null,M=null,te=null;this._outputColorSpace=rt;let oe=0,se=0,N=null,ce=-1,le=null,ue=new pn,de=new pn,fe=null,me=new G(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new pn(0,0,ve,ye),we=new pn(0,0,ve,ye),Te=!1,Ee=new Vi,De=new Ui,Oe=!1,ke=!1,Ae=new vn,je=new H,Me=new pn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return N===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,I,L,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),z(`WebGLRenderer: `+e.message),e}function it(){Le=new Ts(P),Le.init(),et=new ql(P,Le),Re=new as(P,Le,e,et),F=new Gl(P,Le),Re.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),A=P.createFramebuffer(),M=P.createFramebuffer(),te=P.createFramebuffer(),ze=new Os(P),I=new Tl,L=new Kl(P,Le,F,I,Re,et,ze),Be=new ws(T),Ve=new Zo(P),tt=new rs(P,Ve),He=new Es(P,Ve,ze,tt),Ue=new As(P,He,Ve,tt,ze),Ze=new ks(P,Re,L),Je=new os(I),We=new wl(T,Be,Le,Re,tt,Je),Ge=new eu(T,I),Ke=new kl,qe=new Il(Le),Xe=new ns(T,Be,F,Ue,p,s),Ye=new Wl(T,Ue,Re),nt=new tu(P,ze,Re,F),Qe=new is(P,Le,ze),$e=new Ds(P,Le,ze),ze.programs=We.programs,T.capabilities=Re,T.extensions=Le,T.properties=I,T.renderLists=Ke,T.shadowMap=Ye,T.state=F,T.info=ze}m!==1009&&(w=new Ms(m,t.width,t.height,o,r,i));let at=new Zl(T,P);this.xr=at,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){at.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(ue.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(de.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),k=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),Xe.dispose(),Ke.dispose(),qe.dispose(),L.dispose(),I.dispose(),Be.dispose(),Ue.dispose(),He.dispose(),tt.dispose(),nt.dispose(),We.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,vt),at.removeEventListener(`sessionend`,bt),xt.stop()};function ot(e){e.preventDefault(),gt(`WebGLRenderer: Context Lost.`),E=!0}function st(){gt(`WebGLRenderer: Context Restored.`),E=!1;let e=ze.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;it(),ze.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function ct(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),dt(t)}function dt(e){ft(e),I.remove(e)}function ft(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Ve.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){k!==null&&e.isNodeMaterial&&k.setObject(r,e),Oe===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Dt(e,t,r),e.side=0,e.needsUpdate=!0,Dt(e,t,r),e.side=2):Dt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),k!==null&&k.renderStart(e,t,n),x=qe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),k!==null&&k.updateLights(x.state.lightsArray),ke=this.localClippingEnabled,Oe=Je.init(this.clippingPlanes,ke),Oe===!0&&Je.setGlobalState(this.clippingPlanes,t),k!==null&&Ye.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),x=C.pop(),k!==null&&k.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function _t(e){ht&&ht(e)}function vt(){xt.stop()}function bt(){xt.start()}let xt=new Xo;xt.setAnimationLoop(_t),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){ht=e,at.setAnimationLoop(e),e===null?xt.stop():xt.start()},at.addEventListener(`sessionstart`,vt),at.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;k!==null&&k.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=qe.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,ut,t.reversedDepth),ke=this.localClippingEnabled,Oe=Je.init(this.clippingPlanes,ke),b=Ke.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,T.sortObjects)}St(e,t,0,T.sortObjects),b.finish(),k!==null&&k.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(xe,Se),Pe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Pe&&Xe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Je.beginShadows();let i=x.state.shadowsArray;if(Ye.render(i,e,t),Oe===!0&&Je.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Pe&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(b,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Pe&&Xe.render(e),Ct(b,e,t)}N!==null&&se===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),tt.resetDefaultState(),ce=-1,le=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),Oe===!0&&Je.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,k!==null&&k.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Ue.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Me.z,s,t)}}else a.visible&&b.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Oe===!0&&Je.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ue.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new hn(1,1,{generateMipmaps:!0,type:e?ne:O,minFilter:D,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:W.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(me),_e=T.getClearAlpha(),_e<1&&T.setClearColor(0xffffff,.5),T.clear(),Pe&&Xe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Oe===!0&&Je.setGlobalState(T.clippingPlanes,r),Tt(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(me,_e),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){k!==null&&i.isNodeMaterial&&k.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function B(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Dt(e,t,n){t.isScene!==!0&&(t=Ne);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return At(e,s),d}else s.uniforms=We.getUniforms(e),k!==null&&e.isNodeMaterial&&k.build(e,n,s),e.onBeforeCompile(s,T),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),At(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=B(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ot(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Dt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function kt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Vc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function At(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function jt(e,t,n,r,i){t.isScene!==!0&&(t=Ne),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:W.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(Oe===!0&&(ke===!0||e!==le)){let t=e===le&&r.id===ce;Je.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===B(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Ot(r,t,i,s,h):Dt(r,t,i),k&&r.isNodeMaterial&&k.onUpdateProgram(r,w,v));let E=!1,D=!1,O=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(E=!0,D=!0,O=!0),r.id!==ce&&(ce=r.id,D=!0),E||le!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,D=!0,O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ze.update(i,n,w),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=iu()),D){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Mt(j,O),a&&r.fog===!0&&Ge.refreshFogUniforms(j,a),Ge.refreshMaterialUniforms(j,r,be,ye,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Vc.upload(P,kt(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Vc.upload(P,kt(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,w),nt.bind(n,w)}}return w}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,F.viewport(ue),F.scissor(de),F.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(Ce).multiplyScalar(be).floor(),de.copy(we).multiplyScalar(be).floor(),fe=Te;if(n!==0&&(r=A),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ue),F.scissor(de),F.setScissorTest(fe),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function Pt(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await yt(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,M),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){oe=0,se=0,N=null,F.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ut}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=W._getDrawingBufferColorSpace(e),t.unpackColorSpace=W._getUnpackColorSpace()}},ou=class{scene;height;tours=[];current=null;at=0;line=null;constructor(e,t){this.scene=e,this.height=t}async load(){try{let e=await fetch(`/city/tours/tours.json`,{priority:`low`});e.ok&&(this.tours=(await e.json()).tours)}catch{}return this.tours.length>0}audio(e,t){return e.stops[t]?.a?`/city/tours/audio/${e.id}/${t}.mp3`:null}image(e,t){return e.stops[t]?.i?`/city/tours/img/${e.id}/${t}.jpg`:null}start(e){this.line&&=(this.scene.remove(this.line),this.line.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose?.()}),null),this.current=this.tours.find(t=>t.id===e)??null,this.at=0;let t=this.current;if(!t)return;let n=[],r=[],i=t.stops;for(let e=0;e+1<i.length;e++){let t=Math.max(1,Math.ceil(Math.hypot(i[e+1].x-i[e].x,i[e+1].z-i[e].z)/30));for(let r=0;r<t;r++)for(let a of[r/t,(r+1)/t]){let t=i[e].x+(i[e+1].x-i[e].x)*a,r=i[e].z+(i[e+1].z-i[e].z)*a;n.push(t,this.height(t,r)+8,r)}}for(let e of i)r.push(e.x,this.height(e.x,e.z)+4,e.z);let a=new Kn,o=new G(`#f0c36a`),s=i.some(e=>e.z<-15e3),c=new na(new Qr().setAttribute(`position`,new K(n,3)),new Wi({color:o,transparent:!0,opacity:.95,depthTest:s}));c.renderOrder=46,c.frustumCulled=!1;let l=new ca(new Qr().setAttribute(`position`,new K(r,3)),new ra({color:o,size:9,sizeAttenuation:!1,transparent:!0,opacity:1,depthTest:!1}));l.renderOrder=47,l.frustumCulled=!1,a.add(c,l),this.line=a,this.scene.add(a)}},su=(e=0,t=0,n=0)=>({value:new H(e,t,n)}),cu=(e=0)=>({value:e}),Z={uSunDir:su(.4,.7,.3),uSunCol:su(2.6,2.4,2.1),uSkyCol:su(.5,.6,.75),uGndCol:su(.3,.28,.25),uHorizon:su(.8,.85,.9),uZenith:su(.3,.5,.8),uFogCol:su(.8,.85,.9),uFogDen:cu(2e-5),uHaze:cu(0),uFocusDist:cu(5e3),uYear:cu(9999),uNight:cu(0),uLamps:cu(0),uTime:cu(0),uHour:cu(12),uWet:cu(0),uSnow:cu(0),uLeaf:cu(1),uAutumn:cu(0),uSpring:cu(0),uGrass:cu(1),uShadowMap:{value:null},uShadowMat:{value:new vn},uShadowOn:cu(1),uShadowTexel:cu(1/4096),uShadowWorld:cu(1),uNoise:{value:null},uHeight:{value:null},uHeightBox:{value:new pn(0,0,1,1)},uCloudOff:{value:new V},uCloud:cu(.2),uWind:{value:new V(1,0)},uTide:cu(0),uWave:cu(.4),uRefl:cu(0),uReflOn:cu(0),uReflTex:{value:null},uRes:{value:new V(1,1)},uTraffic:cu(.5),uTrafficOn:cu(1),uXray:cu(0),uPx:cu(.001),uMoonDir:su(-.4,.5,.2),uMoon:cu(0),uFlash:cu(0),uPlain:cu(0),uDry:cu(0),uRamp:{value:new V},uSnowLine:cu(9999),uPhoto:{value:null},uPhotoBox:{value:new pn(0,0,1,1)},uPhotoK:cu(0),uFar:{value:null},uFarBox:{value:new pn(0,0,1,1)},uFarK:cu(0),uMap:{value:null},uMapBox:{value:new pn(0,0,1,1)},uMapK:cu(0),uMapCh:cu(0)},lu=`
precision highp float; precision highp sampler2D; precision highp sampler2DShadow;
uniform vec3 uSunDir,uSunCol,uSkyCol,uGndCol,uHorizon,uZenith,uFogCol,uMoonDir;
uniform float uFogDen,uHaze,uFocusDist,uNight,uLamps,uTime,uHour,uWet,uSnow,uLeaf,uAutumn,uSpring,uGrass,uShadowOn,uShadowTexel,uShadowWorld,uCloud,uXray,uPx,uMoon,uFlash,uPlain,uTraffic,uTrafficOn,uTide,uWave,uRefl,uReflOn;
uniform vec2 uCloudOff,uWind,uRamp; uniform vec4 uHeightBox; uniform float uDry;
uniform sampler2DShadow uShadowMap; uniform sampler2D uNoise,uHeight; uniform mat4 uShadowMat;
// true where a 4 km far tile must give way to a loaded 1 km tile. Integer maths, because floating-point powers of two are not exact on every GPU.
bool farMasked(vec2 L,float mask){ vec2 c=floor((vec2(L.x,-L.y)+2000.)/1000.); if(c.x<0.||c.x>3.||c.y<0.||c.y>3.) return false; int b=int(c.y)*4+int(c.x); return ((int(mask+.5)>>b)&1)==1; }
// the mirrored pass for water reflections keeps only what stands above the water
#define REFLCLIP if(uRefl>.5&&vW.y<uTide+.05) discard;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float noise(vec2 p){return texture(uNoise,p).r;}
float shadowAt(vec3 wp, vec3 N){
  if(uShadowOn<.5) return 1.;
  float ndl=clamp(dot(N,uSunDir),0.,1.);
  vec3 p=wp+N*uShadowWorld*(1.4-ndl)*1.6;
  vec4 c=uShadowMat*vec4(p,1.); vec3 s=c.xyz/c.w*.5+.5;
  if(s.z>1.||s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.;
  float e=min(min(s.x,1.-s.x),min(s.y,1.-s.y)); float fade=smoothstep(0.,.06,e);
  s.z-=.0006; float a=h21(gl_FragCoord.xy)*6.283; mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a)); float r=0.;
  for(int i=0;i<7;i++){float t=(float(i)+.5)/7.;vec2 o=R*(vec2(cos(float(i)*2.4),sin(float(i)*2.4))*sqrt(t)*2.1);r+=texture(uShadowMap,vec3(s.xy+o*uShadowTexel,s.z));}
  return mix(1.,r/7.,fade);
}
float cloudAt(vec2 xz){
  vec2 p=xz*.000055+uCloudOff; float n=noise(p)*.62+noise(p*2.7+.3)*.26+noise(p*7.1+.7)*.12;
  return smoothstep(.74-uCloud*.5,.98-uCloud*.42,n+.06);
}
float cloudShadow(vec3 wp){ return 1.-.5*cloudAt(wp.xz-uSunDir.xz/max(uSunDir.y,.25)*1400.)*smoothstep(0.,.15,uCloud)*(1.-smoothstep(.8,1.,uCloud)); }
vec3 sky(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHorizon,uZenith,1.-exp(-h*3.6)); float s=max(dot(d,uSunDir),0.); c+=uSunCol*(pow(s,350.)*1.2+pow(s,9.)*.055)*(1.-uCloud*.85); return c; }
vec3 lit(vec3 alb, vec3 N, vec3 wp, float ao){
  float ndl=max(dot(N,uSunDir),0.); float sh=ndl>0.?shadowAt(wp,N)*cloudShadow(wp):0.;
  vec3 amb=mix(uGndCol,uSkyCol,N.y*.5+.5);
  vec3 moon=vec3(.10,.14,.24)*uMoon*max(dot(N,uMoonDir),0.);
  return alb*(uSunCol*ndl*sh+(amb+moon)*ao+uFlash*vec3(1.6,1.7,2.1));
}
vec3 fog(vec3 c, vec3 wp, vec3 cam){
  float d=distance(wp,cam), k=1./(1.+uFocusDist/7000.); float x=max(0.,d-uFocusDist*.8);
  float f=1.-exp(-x*uFogDen*(.25+.75*k)); f=max(f,uHaze*(1.-exp(-d/uFocusDist*1.1))*(.35+.65*k)); f*=mix(1.,exp(-max(wp.y,0.)*.0016),.6);
  if(uDry>.5){ vec4 b=uHeightBox; float e=min(min(wp.x-b.x-900.,b.x+b.z-900.-wp.x),b.y+b.w-1500.-wp.z); e-=(noise(wp.xz*.00017)-.5)*2600.; return mix(c,uFogCol,clamp(max(f,1.-smoothstep(-200.,4200.,e)),0.,1.)); }
  vec4 b=uHeightBox; float e=min(wp.x-b.x-700.,min(wp.z-b.y-1200.,b.y+b.w-1700.-wp.z)); e-=(noise(wp.xz*.00017)-.5)*2600.; f=max(f,1.-smoothstep(-200.,3000.,e)); float east=b.x+b.z-wp.x; f=max(f,1.-smoothstep(-30000.,3000.,east));
  return mix(c,uFogCol,clamp(f,0.,1.));
}
vec3 terrainN(vec2 xz,float k){
  vec2 uv=(xz-uHeightBox.xy)/uHeightBox.zw, e=1./vec2(textureSize(uHeight,0));
  float l=texture(uHeight,uv-vec2(e.x,0.)).r,r=texture(uHeight,uv+vec2(e.x,0.)).r,d=texture(uHeight,uv-vec2(0.,e.y)).r,t=texture(uHeight,uv+vec2(0.,e.y)).r;
  vec2 g=vec2(l-r,d-t)-uRamp*2.*uHeightBox.z*e.x; return normalize(vec3(g.x*k,62.5,g.y*k));
}
`,uu=`precision highp float; uniform float uTime,uTide;`;function du(e=256){let t=new Uint8Array(e*e),n=[8,16,32,64],r=new Float32Array(e*e),i=1337,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff;n.forEach((t,n)=>{let i=Float32Array.from({length:t*t},a),o=.5**n;for(let n=0;n<e;n++)for(let a=0;a<e;a++){let s=a/e*t,c=n/e*t,l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u;d=d*d*(3-2*d),f=f*f*(3-2*f);let p=(e,n)=>i[n%t*t+e%t];r[n*e+a]+=o*((p(l,u)*(1-d)+p(l+1,u)*d)*(1-f)+(p(l,u+1)*(1-d)+p(l+1,u+1)*d)*f)}});let o=1/0,s=-1/0;for(let e of r)o=Math.min(o,e),s=Math.max(s,e);for(let e=0;e<r.length;e++)t[e]=(r[e]-o)/(s-o)*255;let c=new Oi(t,e,e,fe);return c.wrapS=c.wrapT=y,c.minFilter=D,c.magFilter=T,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,c}var fu=uu+`
attribute float st; varying vec3 vW; varying float vS;
void main(){ vW=position; vS=st; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,pu=lu+`
varying vec3 vW; varying float vS;
void main(){
  vec3 N=normalize(cross(dFdx(vW),dFdy(vW))); if(dot(N,cameraPosition-vW)<0.) N=-N;
  vec3 alb=mix(vec3(.42,.60,.88),vec3(.88,.62,.34),vS);
  // a line at every floor on the walls, none on roofs
  float wall=1.-smoothstep(.6,.9,abs(N.y)), line=smoothstep(.42,.5,abs(fract(vW.y/3.6)-.5));
  alb*=1.-.22*wall*line;
  gl_FragColor=vec4(fog(lit(alb,N,vW,1.),vW,cameraPosition),1.);
}`,mu=class{scene;on=!1;models=[];credit=``;meta=null;mesh=null;loading=null;constructor(e){this.scene=e}async load(){try{let e=await fetch(`/city/future/meta.json`,{priority:`low`});e.ok&&(this.meta=await e.json(),this.models=this.meta.models,this.credit=this.meta.credit??``)}catch{}return this.models.length>0}async show(e){this.on=e&&this.models.length>0,this.on&&!this.mesh&&await(this.loading??=this.build()),this.mesh&&(this.mesh.visible=this.on)}async build(){try{let e=await(await fetch(`/city/future/mesh.bin?v=${this.meta.v}`)).arrayBuffer(),t=new DataView(e);if(t.getUint32(0,!0)!==843465292)throw Error(`not a future mesh`);let n=t.getUint32(4,!0),r=t.getUint32(8,!0),i=new Qr;i.setAttribute(`position`,new Rr(new Float32Array(e,12,n*3),3)),i.setIndex(new Rr(new Uint32Array(e,12+n*12,r),1)),i.setAttribute(`st`,new Rr(new Float32Array(e,12+n*12+r*4,n),1)),this.mesh=new q(i,new J({uniforms:{...Z},vertexShader:fu,fragmentShader:pu,side:2})),this.mesh.frustumCulled=!1,this.mesh.visible=this.on,this.scene.add(this.mesh)}catch{this.on=!1}}pick(e){if(!this.on)return null;let t=null,n=1/0,r=e.origin,i=e.direction;for(let e of this.models){let[a,o,s,c,l,u]=e.b,d=0,f=n;for(let[e,t,n,p]of[[a,s,r.x,i.x],[l,u,r.y,i.y],[o,c,r.z,i.z]]){let r=(e-n)/p,i=(t-n)/p;d=Math.max(d,Math.min(r,i)),f=Math.min(f,Math.max(r,i))}d<=f&&d<n&&(n=d,t=e)}return t?{m:t,dist:n}:null}},hu=40,gu=6,_u=class{height;view;maps=[];current=null;group=new Kn;tiles=new Map;bitmaps=typeof createImageBitmap==`function`?new vo().setOptions({imageOrientation:`flipY`}):null;loader=new ao;constructor(e,t,n){this.height=t,this.view=n,this.group.renderOrder=1,e.add(this.group)}async load(){try{let e=await fetch(`/city/past/maps.json`,{priority:`low`});e.ok&&(this.maps=(await e.json()).maps)}catch{}return this.maps.length>0}at(e,t){let n=c(e),r=d(t);return this.maps.filter(e=>n>=e.b[0]&&n<=e.b[2]&&r>=e.b[1]&&r<=e.b[3])}show(e){this.current=this.maps.find(t=>t.id===e)??null,this.update()}sheets=new Map;async best(e,t,n){let r=c(e),i=d(t);for(let a of this.at(e,t).filter(e=>e.year<=n).reverse().slice(0,6)){let e=Math.min(a.z[1],Math.max(a.z[0],16)),t=2**e,n=`${a.id}/${e}/${Math.floor((r+180)/360*t)}/${Math.floor((1-Math.asinh(Math.tan(i*Math.PI/180))/Math.PI)/2*t)}`,o=this.sheets.get(n);if(o||this.sheets.set(n,o=fetch(`/city/past/${n}.${a.photo?`jpg`:`png`}`).then(e=>e.ok,()=>!1)),await o)return a}return null}update(){let e=this.current,t=new Set;if(e){let n=this.view(),r=d(n.z),i=c(n.x),a=Math.min(Math.max(n.mpp*1100,250),9e3),o=Math.min(e.z[1],Math.max(e.z[0],Math.floor(Math.log2(156543.03*Math.cos(r*Math.PI/180)/Math.max(n.mpp,.05))))),s=[0,0,0,0],l=a/111132,u=a/(111320*Math.cos(r*Math.PI/180));for(;;o--){let t=2**o,n=e=>Math.floor((e+180)/360*t),a=e=>Math.floor((1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)/2*t);if(s=[n(Math.max(i-u,e.b[0])),a(Math.min(r+l,e.b[3])),n(Math.min(i+u,e.b[2])),a(Math.max(r-l,e.b[1]))],(s[2]-s[0]+1)*(s[3]-s[1]+1)<=hu||o<=e.z[0])break}if((s[2]-s[0]+1)*(s[3]-s[1]+1)<=hu)for(let n=s[0];n<=s[2];n++)for(let r=s[1];r<=s[3];r++)t.add(`${e.id}/${o}/${n}/${r}`)}for(let[e,n]of this.tiles)if(!t.has(e)){this.group.remove(n),n.geometry.dispose();let t=n.material;(t.map?.image)?.close?.(),t.map?.dispose(),t.dispose(),this.tiles.delete(e)}for(let e of t)this.tiles.has(e)||this.add(e)}add(e){let[,n,r,i]=e.split(`/`),a=+n,o=+r,c=+i,l=2**a,u=[],d=[],f=[];for(let e=0;e<=gu;e++)for(let n=0;n<=gu;n++){let r=(o+n/gu)/l*360-180,i=Math.atan(Math.sinh(Math.PI*(1-2*(c+e/gu)/l)))*180/Math.PI,a=s(r),f=t(i);u.push(a,this.height(a,f)+.6,f),d.push(n/gu,1-e/gu)}for(let e=0;e<gu;e++)for(let t=0;t<gu;t++){let n=e*7+t,r=n+1,i=n+gu+1,a=i+1;f.push(n,i,r,r,i,a)}let p=new Qr;p.setAttribute(`position`,new K(u,3)),p.setAttribute(`uv`,new K(d,2)),p.setIndex(f);let m=new mi({transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40}),h=new q(p,m);h.renderOrder=1,h.frustumCulled=!1,this.tiles.set(e,h),this.group.add(h);let g=`/city/past/${e}.${this.current?.photo?`jpg`:`png`}`,_=t=>{this.tiles.get(e)===h?(t.colorSpace=rt,t.anisotropy=4,t.needsUpdate=!0,m.map=t,m.opacity=.95,m.needsUpdate=!0):(t.dispose(),t.image?.close?.())},v=()=>{};this.bitmaps?this.bitmaps.load(g,e=>{let t=new fn(e);t.flipY=!1,_(t)},void 0,v):this.loader.load(g,_,void 0,v)}},vu=new hr,yu=new H,bu=class extends go{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new K([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new K([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Fo(t,6,1);return this.setAttribute(`instanceStart`,new ni(n,3,0)),this.setAttribute(`instanceEnd`,new ni(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Fo(t,6,1);return this.setAttribute(`instanceColorStart`,new ni(n,3,0)),this.setAttribute(`instanceColorEnd`,new ni(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ba(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hr);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),vu.setFromBufferAttribute(t),this.boundingBox.union(vu))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wr),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)yu.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(yu)),yu.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(yu));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};X.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new V},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},Qo.line={uniforms:Da.merge([X.common,X.fog,X.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var xu=class extends J{constructor(e){super({type:`LineMaterial`,uniforms:Da.clone(Qo.line.uniforms),vertexShader:Qo.line.vertexShader,fragmentShader:Qo.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},Su=new pn,Cu=new H,wu=new H,Tu=new pn,Eu=new pn,Du=new pn,Ou=new H,ku=new vn,Au=new qo,ju=new H,Mu=new hr,Nu=new Wr,Pu=new pn,Fu,Iu;function Lu(e,t,n){return Pu.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Pu.multiplyScalar(1/Pu.w),Pu.x=Iu/n.width,Pu.y=Iu/n.height,Pu.applyMatrix4(e.projectionMatrixInverse),Pu.multiplyScalar(1/Pu.w),Math.abs(Math.max(Pu.x,Pu.y))}function Ru(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){Au.start.fromBufferAttribute(i,r),Au.end.fromBufferAttribute(a,r),Au.applyMatrix4(n);let o=new H,s=new H;Fu.distanceSqToSegment(Au.start,Au.end,s,o),s.distanceTo(o)<Iu*.5&&t.push({point:s,pointOnLine:o,distance:Fu.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function zu(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;Fu.at(1,Du),Du.w=1,Du.applyMatrix4(t.matrixWorldInverse),Du.applyMatrix4(r),Du.multiplyScalar(1/Du.w),Du.x*=i.x/2,Du.y*=i.y/2,Du.z=0,Ou.copy(Du),ku.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(Tu.fromBufferAttribute(s,t),Eu.fromBufferAttribute(c,t),Tu.w=1,Eu.w=1,Tu.applyMatrix4(ku),Eu.applyMatrix4(ku),Tu.z>u&&Eu.z>u)continue;if(Tu.z>u){let e=Tu.z-Eu.z,t=(Tu.z-u)/e;Tu.lerp(Eu,t)}else if(Eu.z>u){let e=Eu.z-Tu.z,t=(Eu.z-u)/e;Eu.lerp(Tu,t)}Tu.applyMatrix4(r),Eu.applyMatrix4(r),Tu.multiplyScalar(1/Tu.w),Eu.multiplyScalar(1/Eu.w),Tu.x*=i.x/2,Tu.y*=i.y/2,Eu.x*=i.x/2,Eu.y*=i.y/2,Au.start.copy(Tu),Au.start.z=0,Au.end.copy(Eu),Au.end.z=0;let o=Au.closestPointToPointParameter(Ou,!0);Au.at(o,ju);let l=Jt.lerp(Tu.z,Eu.z,o),d=l>=-1&&l<=1,f=Ou.distanceTo(ju)<Iu*.5;if(d&&f){Au.start.fromBufferAttribute(s,t),Au.end.fromBufferAttribute(c,t),Au.start.applyMatrix4(a),Au.end.applyMatrix4(a);let r=new H,i=new H;Fu.distanceSqToSegment(Au.start,Au.end,i,r),n.push({point:i,pointOnLine:r,distance:Fu.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var Bu=class extends q{constructor(e=new bu,t=new xu({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)Cu.fromBufferAttribute(t,e),wu.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+Cu.distanceTo(wu);let i=new Fo(r,2,1);return e.setAttribute(`instanceDistanceStart`,new ni(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new ni(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;Fu=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;Iu=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),Nu.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?Iu*.5:Lu(r,Math.max(r.near,Nu.distanceToPoint(Fu.origin)),s.resolution),Nu.radius+=c,Fu.intersectsSphere(Nu)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Mu.copy(o.boundingBox).applyMatrix4(a);let l;l=n?Iu*.5:Lu(r,Math.max(r.near,Mu.distanceToPoint(Fu.origin)),s.resolution),Mu.expandByScalar(l),Fu.intersectsBox(Mu)!==!1&&(n?Ru(this,t):zu(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Su),this.material.uniforms.resolution.value.set(Su.z,Su.w))}},Vu=[{id:`rail`,name:`Subway & trolleys`,group:`Moving`,on:!0,kinds:[`subway`,`lightrail`],icon:`train`,color:`#c9574d`,far:99},{id:`commuter`,name:`Commuter rail & Amtrak`,group:`Moving`,on:!0,kinds:[`commuter`,`amtrak`],icon:`train`,color:`#80276C`,far:99},{id:`bus`,name:`Buses & shuttles`,group:`Moving`,on:!0,kinds:[`bus`,`silverline`,`shuttle`],icon:`bus`,color:`#e0a526`,far:99},{id:`air`,name:`Aircraft`,group:`Moving`,on:!0,kinds:[`aircraft`,`helicopter`],icon:`plane`,color:`#7d9db5`,far:99},{id:`sea`,name:`Ferries & vessels`,group:`Moving`,on:!0,kinds:[`ferry`,`vessel`],icon:`boat`,color:`#2f86a6`,far:99},{id:`traffic`,name:`Ambient traffic`,group:`Moving`,on:!0,icon:`car`,color:`#8d8a86`,far:99,note:`simulated`},{id:`stations`,name:`Stations`,group:`Moving`,on:!0,kinds:[`station`],icon:`T`,color:`#3a3f45`,far:5.5},{id:`transitalerts`,name:`Transit alerts`,group:`Moving`,on:!0,events:[`transit-alert`,`elevator-outage`],icon:`alert`,color:`#d98a2b`,far:4},{id:`groundwater`,name:`Groundwater wells`,group:`Under the city`,on:!1,kinds:[`gauge`],icon:`drop`,color:`#4d86a8`,far:3,sources:/^groundwater/},{id:`buoys`,name:`Buoys, tides & currents`,group:`Harbor & sky`,on:!0,kinds:[`buoy`,`gauge`],icon:`wave`,color:`#3f8fa8`,far:14},{id:`marine`,name:`Notices to mariners`,group:`Harbor & sky`,on:!0,events:[`marine`,`port-call`,`bridge`],icon:`anchor`,color:`#4d6f8f`,far:7},{id:`sky`,name:`Sky & satellites`,group:`Harbor & sky`,on:!0,events:[`astronomy`,`satellite-pass`,`launch`],icon:`star`,color:`#8f86c9`,far:99},{id:`weatheralerts`,name:`Weather alerts`,group:`Harbor & sky`,on:!0,events:[`weather-alert`,`flood`,`lightning`,`emergency-alert`],icon:`alert`,color:`#c9574d`,far:99},{id:`clouds`,name:`Clouds`,group:`Harbor & sky`,on:!0,icon:`cloud`,color:`#9aa7b3`,far:99},{id:`radar`,name:`Precipitation radar`,group:`Harbor & sky`,on:!1,icon:`cloud`,color:`#5b93c9`,far:99},{id:`cameras`,name:`Public webcams`,group:`Harbor & sky`,on:!0,kinds:[`camera`],icon:`camera`,color:`#4f5a63`,far:5},{id:`roads`,name:`Closures & incidents`,group:`Streets`,on:!0,events:[`traffic`,`road-closure`,`snow-emergency`,`flight-delay`],icon:`cone`,color:`#d9772b`,far:6},{id:`speed`,name:`Observed road speeds`,group:`Streets`,on:!0,kinds:[`roadsegment`,`sign`],icon:`car`,color:`#9a9a4d`,far:99},{id:`construction`,name:`Street work & construction`,group:`Streets`,on:!1,events:[`construction`,`public-works`],icon:`cone`,color:`#c9a23f`,far:3.2},{id:`bikes`,name:`Bike share docks`,group:`Streets`,on:!0,kinds:[`bikeshare`],icon:`bike`,color:`#2f7fc1`,far:1.4},{id:`ev`,name:`EV charging & parking`,group:`Streets`,on:!1,kinds:[`ev`,`parking`],events:[`parking`,`street-cleaning`],icon:`bolt`,color:`#4a9a6a`,far:3.5},{id:`crashes`,name:`Past crashes`,group:`Streets`,on:!1,events:[`crash`],icon:`dot`,color:`#a35b4d`,far:5,note:`historical`},{id:`counters`,name:`Bike & traffic counters`,group:`Streets`,on:!1,kinds:[`sensor`],icon:`dot`,color:`#7f8a5d`,far:5,sources:/count/},{id:`sports`,name:`Games & matches`,group:`City life`,on:!0,events:[`sports`],icon:`ball`,color:`#c9574d`,far:16},{id:`stage`,name:`Concerts, theater & film`,group:`City life`,on:!0,events:[`concert`,`theater`,`film`,`fireworks`,`parade`,`festival`],icon:`note`,color:`#b0568f`,far:6},{id:`culture`,name:`Museums, talks & campus`,group:`City life`,on:!1,events:[`museum`,`lecture`,`university`],icon:`book`,color:`#6f7fb8`,far:4},{id:`community`,name:`Neighborhood events & markets`,group:`City life`,on:!1,events:[`community`,`market`,`demonstration`,`news`,`other`],icon:`flag`,color:`#5f9a7a`,far:4,notSources:/osm/},{id:`venues`,name:`Venues`,group:`City life`,on:!0,kinds:[`venue`],icon:`venue`,color:`#8a6f5a`,far:1.5},{id:`art`,name:`Public art`,group:`City life`,on:!1,kinds:[`art`],icon:`art`,color:`#b88a4d`,far:3},{id:`311`,name:`311 requests`,group:`City life`,on:!1,events:[`311`],icon:`dot`,color:`#4f8fb8`,far:5},{id:`dev`,name:`Development & permits`,group:`City life`,on:!1,events:[`development`,`permit`,`business`],icon:`crane`,color:`#b8864d`,far:5},{id:`meetings`,name:`Public meetings`,group:`City life`,on:!1,events:[`public-meeting`],icon:`gavel`,color:`#6d6f7a`,far:8},{id:`outages`,name:`Outages & water mains`,group:`City life`,on:!0,events:[`power-outage`,`water-main`,`internet-outage`],icon:`bolt`,color:`#d98a2b`,far:14},{id:`safety`,name:`Published safety reports`,group:`City life`,on:!1,events:[`crime-report`,`fire-report`],icon:`dot`,color:`#7a7f88`,far:30,note:`historical`},{id:`wildlife`,name:`Wildlife sightings`,group:`Nature`,on:!1,kinds:[`wildlife`],events:[`wildlife`],icon:`bird`,color:`#5f8f4d`,far:12},{id:`air-sensors`,name:`Weather & environment sensors`,group:`Nature`,on:!1,kinds:[`sensor`],events:[`water-quality`,`air-quality`,`earthquake`],icon:`sensor`,color:`#5f9a9a`,far:24,notSources:/count/},{id:`infra`,name:`Internet & radio`,group:`World`,on:!1,kinds:[`radio`,`satellite`,`place`,`other`],events:[`other`],icon:`sensor`,color:`#7a6fb0`,far:24,sources:/./}];for(let e of Vu){let t=_.text?.layers?.[e.id];t&&(e.name=t)}for(let e=Vu.length-1;e>=0;e--)_.hide?.includes(Vu[e].id)&&Vu.splice(e,1);if(_.inland)for(let e of Vu)e.group===`Harbor & sky`&&(e.group=`Sky & weather`);var Hu=new Map,Uu=new Map;for(let e of Vu){for(let t of e.kinds??[])Hu.set(t,[...Hu.get(t)??[],e]);for(let t of e.events??[])Uu.set(t,[...Uu.get(t)??[],e])}var Wu=(e,t)=>e?.find(e=>(!e.sources||e.sources.test(t))&&(!e.notSources||!e.notSources.test(t))),Gu=e=>Wu(Hu.get(e.kind),e.source),Ku=e=>Wu(Uu.get(e.kind),e.source),qu=`lb.layers`;try{let e=JSON.parse(localStorage.getItem(qu)??`{}`);for(let t of Vu)t.id in e&&(t.on=!!e[t.id])}catch{}var Ju=e=>Vu.find(t=>t.id===e);function Yu(e){if(Vu.some(t=>t.id===e.id))return;try{let t=JSON.parse(localStorage.getItem(qu)??`{}`);e.id in t&&(e.on=!!t[e.id])}catch{}let t=Vu.findIndex(e=>e.group===`World`);Vu.splice(t<0?Vu.length:t,0,e)}var Xu=()=>{try{localStorage.setItem(qu,JSON.stringify(Object.fromEntries(Vu.map(e=>[e.id,e.on]))))}catch{}},Zu=class{scene;height;objs=new Map;v=``;constructor(e,t){this.scene=e,this.height=t}async load(){try{let e=await fetch(`/city/o/meta.json`,{priority:`low`});if(!e.ok)return!1;let t=await e.json();this.v=t.v;for(let e of t.overlays)Yu({id:`o:`+e.id,name:e.name,group:e.group??`Under the city`,on:!1,icon:`dot`,color:/^#[0-9a-f]{6}$/i.test(e.color)?e.color:`#c9a23f`,far:99,note:e.note,overlay:e.id});return t.overlays.length>0}catch{return!1}}sync(){for(let e of Vu){if(!e.overlay)continue;let t=this.objs.get(e.overlay);t&&t!==`loading`?t.visible=e.on:!t&&e.on&&(this.objs.set(e.overlay,`loading`),this.build(e).then(t=>{t?(t.visible=e.on,this.objs.set(e.overlay,t),this.scene.add(t)):this.objs.delete(e.overlay)}))}}async build(e){try{let t=await fetch(`/city/o/${e.overlay}.json?v=${this.v}`);if(!t.ok)return null;let n=await t.json(),r=new Kn,i=new G(e.color),a=[],o=(e,t,n)=>{a.push(e,this.height(e,-t)+n,-t)};for(let e of n.lines??[])for(let t=0;t+3<e.length;t+=2){let n=Math.max(1,Math.ceil(Math.hypot(e[t+2]-e[t],e[t+3]-e[t+1])/40));for(let r=0;r<n;r++)for(let i of[r/n,(r+1)/n])o(e[t]+(e[t+2]-e[t])*i,e[t+1]+(e[t+3]-e[t+1])*i,2.5)}if(a.length){let e=new bu().setPositions(a);for(let[t,n]of[[7,.22],[2.6,.96]]){let a=new Bu(e,new xu({color:i,linewidth:t,transparent:!0,opacity:n,depthTest:!1,depthWrite:!1}));a.renderOrder=45,a.frustumCulled=!1,r.add(a)}}let s=[];for(let e=0;e+1<(n.points?.length??0);e+=2){let t=n.points[e],r=n.points[e+1];s.push(t,this.height(t,-r)+3,-r)}if(s.length){let e=new ca(new Qr().setAttribute(`position`,new K(s,3)),new ra({color:i,size:8,sizeAttenuation:!1,transparent:!0,opacity:.95,depthTest:!1}));e.renderOrder=45,e.frustumCulled=!1,r.add(e)}return r}catch{return null}}},Qu=_.look===`tehran`,$u=[[`land`,`#cdc5b3`],[`park`,`#a3b57c`],[`wood`,`#869b68`],[`grass`,`#adbb85`],[`pitch`,`#93b070`],[`cemetery`,`#a9b68c`],[`golf`,`#a6ba7d`],[`beach`,`#e6d8b4`],[`wetland`,`#a5ad84`],[`rock`,`#b3ada2`],[`residential`,`#c9c4ae`],[`commercial`,`#d4cabb`],[`industrial`,`#c9c3b8`],[`campus`,`#d2cfb4`],[`railyard`,`#b8b0a3`],[`construction`,`#cdb997`],[`parking`,`#b9b4aa`],[`plaza`,`#d9cbb3`],[`aerodrome`,`#b9bd96`],[`apron`,`#bdb9b0`],[`pier`,`#b39f84`],[`seawall`,`#a1988a`],[`track`,`#b56a50`],[`playground`,`#cdb58b`],[`scrub`,`#9ba878`],[`reserve`,`#9fb07c`],[`pool`,`#6fb7c4`],[`sidewalk`,`#c3bbac`],[`footpath`,`#d6cbb4`],[`service`,`#a19b90`],[`street`,`#86837f`],[`avenue`,`#7a7774`],[`highway`,`#6f6d6b`],[`runway`,`#6e6f72`],[`taxiway`,`#8a8987`],[`rail`,`#8d8274`],[`breakwater`,`#9c948a`],[`water`,`#4f7f8e`],[`deckside`,`#b2aca2`],[`busway`,`#a0685a`],[`concourse`,`#c8c0b0`]],ed=Qu?{land:`#b9b0a0`,residential:`#a9a294`,commercial:`#aea79a`,industrial:`#aea695`,campus:`#b4ae99`,parking:`#8f8c86`,plaza:`#c4b9a4`,park:`#8fa36a`,wood:`#7b8f5c`,grass:`#9cab74`,scrub:`#a39f78`,sidewalk:`#b3aca0`,footpath:`#cbbfa8`,service:`#85817b`,street:`#6b6966`,avenue:`#5e5d5c`,highway:`#535354`,construction:`#bfa982`}:{},td=$u.map(([e,t])=>{let n=new G(ed[e]??t);return new H(n.r,n.g,n.b)});Object.fromEntries($u.map(([e],t)=>[e,t]));var nd=uu+`
attribute vec4 pos4; attribute vec4 attr; varying vec3 vW; varying float vAlong; varying float vMat; varying float vW8; varying float vInfo; varying float vAcross; varying vec2 vL;
void main(){ vec4 A=floor(attr*255.+.5); vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vL=pos4.xz*2047.9375; vMat=A.x; vAcross=A.y/127.5-1.; vW8=A.z*.25; vInfo=A.w; vAlong=pos4.w*8191.75; gl_Position=projectionMatrix*viewMatrix*w; }`,rd=lu+`
varying vec3 vW; varying float vAlong; varying float vMat; varying float vW8; varying float vInfo; varying float vAcross; varying vec2 vL;
uniform vec3 uPal[41]; ${Qu?`uniform sampler2D uPhoto; uniform vec4 uPhotoBox; uniform float uPhotoK,uMapK;`:``} uniform float uMode; uniform vec2 uFarO; uniform float uMaskLo;
float band(float x,float c,float w,float aa){return 1.-smoothstep(w,w+aa,abs(x-c));}
void main(){
  int m=int(vMat+.5);
  
  REFLCLIP
  if(uMode>1.5&&farMasked(vL,uMaskLo)) discard;
  float px=max(length(dFdx(vW)),length(dFdy(vW)));
  vec3 alb=uPal[m]; vec3 N=terrainN(vW.xz,2.1); float rough=noise(vW.xz*.011)*.6+noise(vW.xz*.0017)*.4; vec3 emit=vec3(0.); float road=0.;
  bool veg=(m>=1&&m<=6)||m==8||m==18||m==24||m==25;
  if(m==21||m==38||m==20&&abs(normalize(cross(dFdx(vW),dFdy(vW))).y)<.4){ N=normalize(cross(dFdx(vW),dFdy(vW))); if(m==21) alb*=.82+.18*step(.12,fract(vW.y*.8)); }
  if(veg||m==10||m==13){
    float g=veg?1.:.35; float s=noise(vW.xz*.05);
    vec3 dorm=mix(vec3(.47,.45,.29),vec3(.40,.41,.27),s); alb=mix(alb,dorm,(1.-uGrass)*.5*g);
    if(m==2||m==24||m==25) alb=mix(alb,mix(vec3(.44,.25,.09),vec3(.50,.36,.12),s),uAutumn*uLeaf*.4);
    alb*=.86+.26*rough; if(m==4&&px<2.) alb*=.97+.06*step(.5,fract(dot(vW.xz,vec2(.7,.7))*.1));
  } else if(m==0||m==11||m==12||m==15||m==16) alb*=.93+.13*rough;
  if(m==20){ alb*=.9+.14*step(.5,fract(vW.x*.35+vW.z*.2))*smoothstep(1.5,.2,px); }
  if(m==7) alb*=.95+.1*rough;
  ${Qu?`if(uPhotoK>0.&&(m<=20&&m!=4&&m!=6||m==24||m==25||m==27||m==28)&&m!=17){ 
    vec3 ph=texture2D(uPhoto,(vW.xz-uPhotoBox.xy)/uPhotoBox.zw).rgb; ph*=ph; float k=(m==27||m==28)?.35:m==16||m==19||m==20?.6:veg?.72:.88; if(veg) ph=mix(ph,ph*vec3(1.05,1.12,.95),.6);
    alb=mix(alb,ph*(.90+.20*rough),k*uPhotoK);
    if(px<.5&&(m==0||m==10||m==11||m==12)){  vec2 y=vW.xz; float cell=h21(floor(y/7.3)); float gr=smoothstep(.06+px,.06-px,abs(fract(y.x*1.25)-.5)*.8)+smoothstep(.06+px,.06-px,abs(fract(y.y*1.25)-.5)*.8); float nr=smoothstep(.42,.08,px); alb*=mix(1.,(.93+.14*cell)*(1.-.10*min(gr,1.)*step(.3,cell)),nr*(1.-smoothstep(.12,.3,max(N.x*N.x+N.z*N.z,0.)*8.))); } }
  if(uMapK>0.){ float lm=dot(alb,vec3(.3,.58,.12)); alb=mix(alb,vec3(lm)*vec3(.62,.64,.68),uMapK*.8); }`:``}
  if(m>=28&&m<=34||m==39){
    road=1.; float ax=abs(vAcross), hw=vW8*.5, d=vAcross*hw, aa=px*.9; float n=floor(mod(floor(vInfo+.5),16.)+.5), one=step(15.5,mod(floor(vInfo+.5),32.));
    alb*=.94+.1*noise(vW.xz*.021);
    if(m>=30&&m<=32){
      float vis=smoothstep(1.3,.25,px), dash=step(.6,fract(vAlong/12.)); vec3 wl=vec3(.93,.91,.86), yl=vec3(.86,.66,.2);
      float lw=(hw*2.-(m==32?2.4:m==31?1.6:2.))/max(n,1.);
      if(n>1.5){ for(float k=1.;k<n;k++){ float c=-lw*n*.5+lw*k; bool ctr=one<.5&&abs(k-floor(n*.5))<.1; if(ctr) alb=mix(alb,yl,(band(d,c-.16,.05,aa)+band(d,c+.16,.05,aa))*.8*vis*step(30.5,float(m)+.6)); else alb=mix(alb,wl,band(d,c,.07,aa)*dash*.75*vis); } }
      if(m>=31) alb=mix(alb,wl,band(abs(d),hw-.55,.07,aa)*.5*vis);
    } else if(m==33){ float c=band(d,0.,.45,aa)*step(.45,fract(vAlong/60.)); alb=mix(alb,vec3(.95),max(c,band(abs(d),hw-1.2,.4,aa))*.8*smoothstep(6.,1.,px)); float el=step(.93,fract(vAlong/60.))*step(.96,ax); emit+=vec3(1.,.95,.7)*el*uLamps*6.; }
    else if(m==34){ alb=mix(alb,vec3(.8,.62,.15),band(d,0.,.18,aa)*.8*smoothstep(2.5,.5,px)); float el=step(.9,fract(vAlong/30.))*step(.93,ax); emit+=vec3(.15,.35,1.)*el*uLamps*3.; }
    if(m==39) alb=mix(vec3(.52,.36,.31),vec3(.45),.35);
    ${Qu?`if(m==30||m==31){ 
      float ed=hw-abs(d), vis=smoothstep(1.1,.25,px); alb=mix(alb,vec3(.66,.64,.60),band(ed,.12,.10,aa)*.75*vis); alb*=1.-.30*band(ed,.42,.12,aa)*vis;
      float cell=5.7, ci=floor(vAlong/cell), sd=d>0.?1.:-1., h1=h21(vec2(ci,sd*7.+floor(vInfo+.5)*3.)), dens=(m==30?.62:.40)*smoothstep(.18,.55,noise(vW.xz*.006+3.)); float pv=smoothstep(2.0,.7,px);
      if(h1<dens&&pv>.01&&vAlong>7.&&hw>2.7){ float h2=fract(h1*37.7), h3=fract(h1*91.3); vec2 q=vec2(fract(vAlong/cell)*cell-cell*.5+(h2-.5)*.7,ed-1.02); vec2 hs=vec2(2.05+.2*h3,.83);
        float sh=smoothstep(.35+px,-px,max(abs(q.x+.12)-hs.x,abs(q.y-.12)-hs.y)), body=smoothstep(px*.6,-px*.6,max(abs(q.x)-hs.x,abs(q.y)-hs.y)); alb*=1.-.55*sh*pv*(1.-body);
        vec3 cc=h2<.46?vec3(.86,.86,.85):h2<.62?vec3(.56,.57,.58):h2<.78?vec3(.10,.10,.11):h2<.88?vec3(.36,.37,.39):h2<.94?vec3(.42,.08,.07):vec3(.12,.20,.36); float fwd=h3<.5?1.:-1.; q.x*=fwd;
        float glass=smoothstep(px*.6,-px*.6,max(abs(q.x+.15)-1.18,abs(q.y)-.70)), top_=smoothstep(px*.6,-px*.6,max(abs(q.x+.25)-.72,abs(q.y)-.60)); cc=mix(cc,vec3(.07,.09,.11),glass*.88); cc=mix(cc,(h2<.46?vec3(.88):h2<.62?vec3(.60):h2<.78?vec3(.13):vec3(.34)),top_); alb=mix(alb,cc,body*pv); } }`:``}
  }
  if(m==35){ road=.3; float vis=smoothstep(1.4,.3,px); float tie=step(.55,fract(vAlong/1.6)); float ra=band(abs(vAcross*1.5),.72,.06,px*.6); alb=mix(mix(alb,vec3(.50,.46,.40),.5),mix(vec3(.52,.47,.41)*(.75+.35*tie),vec3(.40,.38,.37),ra),vis); }
  
  float plow=road>.5?mix(.55,.12,smoothstep(28.5,31.5,float(m))):1.; float sn=uSnow*plow*smoothstep(.2,.75,N.y)*(.72+.28*smoothstep(.2,.7,rough)); if(m==26||m==37) sn*=.15;
  alb=mix(alb,vec3(.86,.88,.92),clamp(sn,0.,1.)); alb*=1.-.34*uWet*(1.-sn)*(road>.5||!veg?1.:.45);
  vec3 c=lit(alb,N,vW,1.);
  if(uWet>.02&&!veg&&sn<.5){ vec3 V=normalize(cameraPosition-vW); vec3 R=reflect(-V,normalize(N+vec3(noise(vW.xz*.09)-.5,0.,noise(vW.zx*.09+.4)-.5)*.05)); float fr=.03+.6*pow(1.-max(V.y,0.),5.); c+=sky(R)*fr*uWet*(road>.5?1.:.35); }
  
  if(road>.5&&m!=33&&m!=34&&uLamps>.01){
    float sp=m==32?46.:m==31?36.:44.; float a=fract(vAlong/sp)-.5; float sd=m==32?vAcross*.4:vAcross*vW8*.5; float q=exp(-(a*a*sp*sp+sd*sd)/(m==32?260.:120.));
    
    float far=smoothstep(1.,6.,px), lum=mix(q,.24,far), k=m==28?0.:m==29?.13:m==30?.56:m==31?.98:m==39?.6:1.;
    vec3 lc=m==32?vec3(1.,.70,.40):mix(vec3(1.,.62,.30),vec3(1.,.83,.60),smoothstep(.35,.65,noise(vW.xz*.0006+.37)));
    emit+=lc*lum*k*uLamps*.8*(alb+.12);
  } else if(uLamps>.01&&(m==27||m==16||m==17||m==19||m==20||m==11)) emit+=vec3(1.,.75,.5)*alb*uLamps*(m==19?.22:m==27?.09:.045);
  
  if(uTrafficOn>.5&&m>=30&&m<=32&&vInfo<250.){
    float n=max(1.,floor(mod(floor(vInfo+.5),16.)+.5)), one=step(15.5,mod(floor(vInfo+.5),32.)), hw=vW8*.5, lw=(hw*2.-(m==32?2.4:m==31?1.6:2.))/n, d=vAcross*hw+lw*n*.5, ln=floor(d/lw);
    if(ln>=0.&&ln<n){
      float dir=one>.5?1.:(ln>=n*.5?1.:-1.); float spd=(m==32?24.:m==31?10.:7.5)*(.9+.2*h11(ln+3.)); float gap=m==32?42.:m==31?38.:74.;
      float s=dir*vAlong-uTime*spd; float cell=floor(s/gap); float r=h21(vec2(cell+ln*17.,floor(vInfo+.5)+7.)); float den=uTraffic*(m==32?.95:m==31?.7:.42);
      if(r<den){
        float o=fract(s/gap)*gap-gap*.5+(h11(cell*3.7+ln)-.5)*gap*.4, x=${Qu?`m==30&&n<2.5&&n>1.5?vAcross*hw-(ln<.5?-.92:.92):`:``}d-(ln+.5)*lw, big=step(.93,h11(cell+9.)); float L=2.2+big*2.4, W=.92+big*.25;
        float vis=smoothstep(2.6,.9,px); float body=(1.-smoothstep(L-.1,L+px*.6,abs(o)))*(1.-smoothstep(W-.1,W+px*.6,abs(x)));
        float sh=(1.-smoothstep(L,L+.6+px,abs(o+.3)))*(1.-smoothstep(W,W+.6+px,abs(x-.3))); c*=1.-sh*.4*vis;
        vec3 cc=h11(cell*7.3)<.24?vec3(.82):h11(cell*5.1)<.35?vec3(.12,.13,.15):h11(cell*2.9)<.4?vec3(.42,.44,.47):mix(vec3(.36,.07,.06),vec3(.10,.17,.32),step(.5,h11(cell*1.7)));
        float cab=(1.-smoothstep(1.1,1.2,abs(o+.2)))*(1.-smoothstep(.7,.8,abs(x))); cc=mix(cc,vec3(.05,.06,.08),cab*.55); c=mix(c,lit(cc,vec3(0.,1.,0.),vW,1.),body*vis);
        
        float hl=exp(-pow(max(0.,o-L)/7.,2.)-x*x*.5)*step(L-.3,o); float tl=exp(-pow((o+L)/1.1,2.)-x*x*.9); float gl=max(uLamps,uWet*.35); float k=mix(1.,2.1,smoothstep(1.,5.,px));
        emit+=(vec3(1.,.92,.76)*hl*.8+vec3(1.,.06,.03)*tl*.9)*gl*k;
      }
    }
  }
  c+=emit;
  if(uXray>.01){ float g=max(0.,1.-abs(fract(vW.x/200.)-.5)*200./max(px*1.2,.6))*0.; c=mix(c,c*.32+vec3(.012,.018,.026),uXray); }
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.);
}`;function id(e){let t=e.startsWith(`far`),n=e===`overlay`||e===`faroverlay`,r=new J({uniforms:{...Z,uPal:{value:td},uMode:{value:t?2:0},uMaskLo:{value:0},uFarO:{value:new V}},vertexShader:nd,fragmentShader:rd,side:e===`structure`||e===`base`||e===`far`?2:0});return n?(r.depthWrite=!1,r.polygonOffset=!0,r.polygonOffsetFactor=-1.5,r.polygonOffsetUnits=-6):e===`structure`?(r.polygonOffset=!0,r.polygonOffsetFactor=-1,r.polygonOffsetUnits=-1600):(r.polygonOffset=!0,r.polygonOffsetFactor=1,r.polygonOffsetUnits=4),r}var ad=_.look===`tehran`,od=uu+`
attribute vec4 pos4; attribute vec4 attr; attribute vec4 yr4; attribute vec4 wall4; uniform float uYear; varying vec4 vC; varying vec3 vW; varying vec3 vP; varying float vH; varying vec4 vA; varying vec2 vL;
// wall4 is a place on a wall, from walls.ts: along it, a number of its own, the height of its top, its code. WebGL gives (0,0,0,1) where a tile has none
// yr4 holds the year a building was built, low byte then high; a tile without it reads as zero, which always shows
void main(){ vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vP=pos4.xyz*2047.9375; vL=vP.xz; vH=pos4.w*4095.875; vA=floor(attr*255.+.5); vC=wall4.w>.5?vec4(0.):wall4*32767.*vec4(.0625,1.,.125,1.); gl_Position=projectionMatrix*viewMatrix*w;
  if(floor(yr4.x*255.+.5)+floor(yr4.y*255.+.5)*256.>uYear) gl_Position=vec4(2.,2.,2.,1.); }`,sd=lu+`
${ad?`uniform sampler2D uMap; uniform vec4 uMapBox; uniform float uMapK,uMapCh; vec3 mapRamp(float v,float ch){ vec3 p=v<.25?mix(vec3(.05,.13,.36),vec3(.06,.36,.50),v*4.):v<.5?mix(vec3(.06,.36,.50),vec3(.42,.62,.36),v*4.-1.):v<.75?mix(vec3(.42,.62,.36),vec3(.93,.60,.10),v*4.-2.):mix(vec3(.93,.60,.10),vec3(.72,.05,.06),v*4.-3.); vec3 a=v<.5?mix(vec3(.34,.12,.05),vec3(.72,.50,.22),v*2.):mix(vec3(.72,.50,.22),vec3(.10,.55,.62),v*2.-1.); return ch<.5?p:a; }`:``}
varying vec4 vC; varying vec3 vW; varying vec3 vP; varying float vH; varying vec4 vA; varying vec2 vL; uniform float uMode,uMaskLo;

float panel(vec2 p,vec2 c,vec2 h,float px){ vec2 d=abs(p-c)-h, s=smoothstep(vec2(px),vec2(-px),d); return s.x*s.y; }
vec3 pick(vec3 a,vec3 b,vec3 c,vec3 d,float r){return r<.25?a:r<.5?b:r<.75?c:d;}
void main(){
  REFLCLIP
  if(uMode>1.5&&farMasked(vL,uMaskLo)) discard;
  vec3 N=normalize(cross(dFdx(vP),dFdy(vP))); vec3 V=normalize(cameraPosition-vW); if(dot(N,V)<0.) N=-N;
  int st=int(vA.x+.5); float r=floor(vA.y+.5)/255., H=floor(vA.z+.5); int tint=int(vA.w+.5); float r2=fract(r*7.31+.13), r3=fract(r*17.7+.41), r4=fract(r*53.7+.23), r5=fract(r*97.3+.61); float px=max(length(dFdx(vP)),length(dFdy(vP)));
  vec3 wall,roof; float fh=3.3, ww=2.6, wf=.46, wfh=.5; float glass=0.;
  if(st==0){ wall=pick(vec3(.72,.69,.60),vec3(.62,.64,.60),vec3(.76,.72,.65),vec3(.50,.55,.57),r); wall=mix(wall,pick(vec3(.62,.47,.36),vec3(.66,.60,.42),vec3(.44,.50,.43),vec3(.80,.79,.75),r2),step(.55,r3)); roof=pick(vec3(.30,.28,.27),vec3(.37,.33,.30),vec3(.34,.35,.36),vec3(.42,.34,.29),r2); fh=2.9; ww=2.9; wf=.3; wfh=.42; }
  else if(st==1){ wall=pick(vec3(.43,.235,.18),vec3(.50,.295,.225),vec3(.39,.225,.18),vec3(.54,.37,.29),r); roof=pick(vec3(.34,.32,.31),vec3(.46,.44,.42),vec3(.28,.27,.27),vec3(.52,.50,.47),r2); fh=3.2; ww=2.3; wf=.38; wfh=.52; }
  else if(st==2){ wall=pick(vec3(.40,.25,.20),vec3(.46,.30,.23),vec3(.52,.36,.28),vec3(.42,.22,.17),r); roof=pick(vec3(.30,.29,.29),vec3(.36,.36,.38),vec3(.41,.38,.35),vec3(.27,.26,.27),r2); fh=3.4; ww=2.2; wf=.42; wfh=.56; }
  else if(st==3){ wall=pick(vec3(.72,.67,.58),vec3(.66,.61,.53),vec3(.76,.72,.65),vec3(.60,.56,.50),r); roof=vec3(.48,.47,.45); fh=3.6; ww=2.4; wf=.42; wfh=.55; }
  else if(st==4){ wall=pick(vec3(.60,.58,.54),vec3(.66,.63,.57),vec3(.54,.53,.51),vec3(.58,.52,.46),r); roof=vec3(.50,.49,.47); fh=3.5; ww=2.2; wf=.62; wfh=.5; }
  else if(st==5){ wall=pick(vec3(.22,.30,.36),vec3(.28,.36,.40),vec3(.18,.24,.30),vec3(.34,.38,.40),r); roof=vec3(.42,.43,.44); fh=3.9; ww=1.6; wf=.88; wfh=.84; glass=1.; }
  else if(st==6){ wall=pick(vec3(.60,.59,.56),vec3(.52,.42,.35),vec3(.66,.64,.60),vec3(.48,.50,.52),r); roof=pick(vec3(.60,.60,.59),vec3(.70,.70,.69),vec3(.50,.50,.50),vec3(.44,.43,.42),r2); fh=4.6; ww=5.5; wf=.4; wfh=.28; }
  else if(st==7){ wall=pick(vec3(.70,.66,.58),vec3(.55,.31,.24),vec3(.64,.62,.58),vec3(.73,.70,.64),r); roof=pick(vec3(.40,.39,.38),vec3(.38,.46,.42),vec3(.45,.43,.41),vec3(.32,.33,.35),r2); fh=3.9; ww=3.; wf=.4; wfh=.56; }
  else if(st==8){ wall=vec3(.62,.60,.57); roof=vec3(.60,.585,.56); wf=0.; }
  else { wall=pick(vec3(.56,.55,.53),vec3(.64,.60,.55),vec3(.40,.38,.37),vec3(.58,.40,.31),r); roof=vec3(.52,.51,.49); fh=3.4; ww=2.1; wf=.6; wfh=.62; glass=.35; }
  ${ad?`
  if(st==0){ wall=pick(vec3(.55,.465,.355),vec3(.62,.565,.475),vec3(.49,.43,.35),vec3(.66,.625,.55),r); fh=3.2; ww=3.1; wf=.42; wfh=.46; }
  else if(st==1){ wall=pick(vec3(.57,.455,.325),vec3(.63,.53,.405),vec3(.49,.365,.265),vec3(.66,.585,.47),r); fh=3.2; ww=2.8; wf=.50; wfh=.54; }
  else if(st==2){ wall=pick(vec3(.34,.33,.33),vec3(.45,.42,.39),vec3(.28,.28,.30),vec3(.50,.46,.42),r); fh=3.3; ww=2.6; wf=.55; wfh=.58; }
  else if(st==3){ wall=pick(vec3(.69,.645,.565),vec3(.62,.59,.535),vec3(.75,.72,.665),vec3(.58,.535,.465),r); fh=3.25; ww=2.9; wf=.54; wfh=.56; }
  else if(st==9){ wall=pick(vec3(.78,.775,.755),vec3(.56,.555,.545),vec3(.68,.655,.615),vec3(.42,.405,.39),r); fh=3.3; ww=2.7; wf=.62; wfh=.62; }
  else if(st==7){ wall=pick(vec3(.74,.67,.55),vec3(.66,.57,.44),vec3(.80,.77,.71),vec3(.70,.64,.55),r); }
  else if(st==5){ wall=pick(vec3(.17,.27,.36),vec3(.19,.31,.30),vec3(.30,.25,.20),vec3(.36,.40,.43),r); }
  if(st!=5&&st!=8){  float k5=fract(r*139.7+.27); wall*=.72+.36*r4; wall*=mix(vec3(1.05,.985,.90),vec3(.95,1.,1.07),k5); if(st==1&&k5>.72) wall=vec3(.50,.31,.21)*(.8+.4*r4); }
  if(st<=4||st==7||st==9) roof=pick(vec3(.60,.60,.595),vec3(.47,.455,.435),vec3(.68,.67,.65),vec3(.39,.375,.36),r2);
  if(tint==12){ vec2 q=vec2(atan(vP.z,vP.x)*9.,vH*.9); float k=step(.5,fract(q.x+q.y))*step(.5,fract(q.x-q.y)); wall=roof=mix(vec3(.035,.30,.36),mix(vec3(.05,.16,.38),vec3(.72,.66,.46),.35*k),.35*k+.12*smoothstep(.2,1.,noise(vP.xz*.3))); }
  if(tint==13){ wall=roof=vec3(.90,.60,.13); }
  if(tint==14){ wall=roof=vec3(.83,.82,.78); }
  if(tint==16){ wall=roof=vec3(.63,.62,.60); }
  if(tint==15){ wall=roof=vec3(.70,.70,.69); fh=4.; ww=1.8; if(st==5){ wall=vec3(.16,.22,.27); wf=.92; wfh=.80; } }
  if(tint==17){ wall=roof=vec3(.76,.70,.58); }`:``}
  if(tint==2){ wall=vec3(.13,.21,.30); fh=3.8; ww=1.5; wf=.97; wfh=.9; glass=1.; }
  if(tint==9){ wall=vec3(.84,.84,.82); roof=vec3(.80,.80,.78); }
  wall=mix(vec3(dot(wall,vec3(.333))),wall,.92); wall*=.92+.18*r3;
  float up=N.y, spec=0.; vec3 alb; vec3 emit=vec3(0.); float ao=1.;
  int wc=int(vC.w+.5); bool known=wc>0&&st!=8;
  if(up>.32){ alb=roof*(.9+.2*r3); float pitched=1.-smoothstep(.93,.985,up); alb*=.94+.1*noise(vP.xz*.07+r);
    if(pitched>.5&&px<.5) alb*=.93+.09*step(.5,fract(vP.y*3.2));
    if(pitched<.5&&st!=0&&st!=8){ float g=h21(floor(vP.xz/5.)+r*91.); alb=mix(alb,alb*.72,step(.94,g)*smoothstep(3.,.8,px)); } ao=1.;
    ${ad?`if(st!=8&&tint!=2){ 
      float rk=floor(r5*8.); vec3 rf=rk<.5?vec3(.46,.485,.51):rk<1.5?vec3(.63,.605,.555):rk<2.5?vec3(.49,.425,.34):rk<3.5?vec3(.36,.35,.335):rk<4.5?vec3(.195,.19,.19):rk<5.5?vec3(.50,.22,.14):rk<6.5?vec3(.19,.33,.54):vec3(.24,.43,.38); bool metal=rk>5.5||rk>4.5&&st==6;
      alb=rf*(.80+.36*r3)*(metal?1.:.86+.26*noise(vP.xz*.16+r*31.)); float q=vP.x*.984+vP.z*.178;
      alb*=1.-.16*smoothstep(.09+px*.5,.09-px*.5,abs(fract(q)-.5))*smoothstep(.45,.15,px)*(rk<.5||metal?1.:.35); if(!metal) alb*=1.-.18*step(.86,h21(floor(vP.xz/2.7)+r*91.))*smoothstep(1.6,.5,px); spec=rk<.5?.12:metal?.10:0.; }`:``}
  } else if(known&&${ad}){
    ${ad?`
    bool street=wc>=128, lit_=mod(vC.w+.5,128.)>=64.; float hw2=floor(mod(vC.w+.5,64.)), W=hw2*.5, u=vC.x, v=vH, top=vC.z, id=0., win=0., seed=r*311.+floor(vC.y+.5); bool wide=hw2>62.5;
    float nr=smoothstep(.62,.20,px), n=max(1.,floor((H-.5)/3.25+.4)), f0=n>1.5?3.55:3.2, fhn=n>1.5?(H-f0)/(n-1.):3.2; bool ground=v<f0; float fl=ground?0.:1.+floor((v-f0)/fhn), fy=ground?v:mod(v-f0,fhn), fhh=ground?f0:fhn;
    alb=wall; float hr=uHour, home=smoothstep(16.,19.5,hr)*(1.-smoothstep(21.8,25.,hr))+(1.-smoothstep(0.,1.2,hr))*.30+smoothstep(5.2,7.,hr)*(1.-smoothstep(7.5,9.5,hr))*.6, off=smoothstep(6.,8.5,hr)*(1.-smoothstep(17.5,21.5,hr))+.11;
    if(v>H+.02){  alb=lit_?wall*1.02:mix(wall,vec3(.58,.52,.45),.7); alb=mix(alb,vec3(.80,.78,.74),.55*smoothstep(.20+px,.20-px,top-v)); }
    else if(!lit_){
      
      vec3 br=r4<.38?vec3(.545,.435,.325):r4<.62?vec3(.50,.485,.465):r4<.80?vec3(.66,.635,.585):vec3(.43,.335,.265); alb=mix(wall*.92,br,.9)*(.86+.22*noise(vec2(u*.42+seed,v*.38))+.08*noise(vec2(u*1.6+seed,v*.12)));
      float slab=smoothstep(.17+px,.17-px,abs(fy-(ground?f0:0.)))*step(1.,v); alb=mix(alb,vec3(.60,.585,.56),slab*.45*nr); float col_=smoothstep(.19+px,.19-px,abs(mod(u+1.8,4.6)-2.3))*step(1.,W-u); alb=mix(alb,vec3(.60,.585,.56),col_*.30*nr*step(r2,.55));
      if(px<.05) alb*=.95+.09*step(.16,fract(v*13.))*step(.12,fract(u*4.6+.5*mod(floor(v*13.),2.)));
      if(r5<.34&&W>8.&&!wide&&!ground){ float g=panel(vec2(u,fy),vec2(W*.5+(r3-.5)*2.,1.75),vec2(.45,.42),px*.5); alb=mix(alb,vec3(.16,.18,.20),g); win=g; id=h21(vec2(fl,3.)+seed); }
      alb*=1.-.22*smoothstep(1.4,0.,v)*nr;
    } else {
      float m=wide?0.:min(.45,W*.06), room=W-2.*m, bw=r4<.30?3.9:r4<.55?4.6:r4<.78?3.2:3.0; if(st==5) bw=1.5; float nb=max(1.,floor(room/bw+.35)), B=wide?bw:room/nb, uu=wide?u:clamp(u-m,0.,room-.001), bi=floor(uu/B), x=uu-(bi+.5)*B, hb=B*.5; float ends=wide?1.:smoothstep(m-px*.5,m+px*.5,u)*smoothstep(W-m+px*.5,W-m-px*.5,u);
      vec3 stone2=pick(vec3(.48,.40,.31),vec3(.36,.35,.35),vec3(.78,.73,.64),vec3(.56,.36,.25),r2), gl=st==5?mix(wall*.55,wall*.95,r3):mix(vec3(.105,.125,.145),vec3(.20,.245,.285),r3), frame=r3<.5?vec3(.80,.79,.76):vec3(.24,.23,.23); id=h21(vec2(bi,fl)+seed); float lodx=smoothstep(.95,.34,max(px/B*2.2,px/fhh*1.6)), lodf=smoothstep(1.25,.5,px/fhh), cov=.36, bandY=0., shop=0.;
      vec2 q=vec2(x,fy); float w1=0., fr=0.; vec3 base=alb;
      if(ground&&street){
        if(tint==20){ 
          float sw=wide?4.4:room/max(1.,floor(room/4.4+.4)), si=floor(uu/sw), sx=uu-(si+.5)*sw, h1=h21(vec2(si,7.)+seed), shut=step(h1,mix(.16,.92,1.-smoothstep(7.5,10.,hr)*(1.-smoothstep(20.5,22.5,hr)))); float g=panel(vec2(sx,v),vec2(0.,1.32),vec2(sw*.5-.22,1.22),px*.5), sg=panel(vec2(sx,v),vec2(0.,3.02),vec2(sw*.5-.10,.34),px*.5);
          vec3 sc=pick(vec3(.62,.10,.08),vec3(.08,.24,.42),vec3(.88,.86,.80),vec3(.07,.34,.24),fract(h1*7.7)); if(fract(h1*3.3)>.8) sc=vec3(.86,.58,.10); vec3 rs=vec3(.56,.57,.58)*(.86+.14*step(.5,fract(v*7.))); alb=mix(alb*.8,mix(gl*.9,rs,shut),g); alb=mix(alb,sc,sg); shop=g*(1.-shut); spec=shop*.4; emit+=(shop*vec3(1.,.86,.62)*(.55+.7*fract(h1*9.1))+sg*sc*1.5*step(shut,.5))*uLamps*step(.18,fract(h1*5.1)); }
        else { 
          alb=mix(alb,stone2,.55); float gw=min(3.0,max(W*.42,1.2))*.5, sd=r2<.5?1.:-1., gx=sd>0.?m+gw+.35:W-m-gw-.35, dx=gx+sd*(gw+1.05); if(wide){ gx=mod(gx,9.)+floor(u/18.)*18.; dx=gx+gw+1.05; }
          float g=panel(vec2(u,v),vec2(gx,1.25),vec2(gw,1.25),px*.5), d=panel(vec2(u,v),vec2(dx,1.12),vec2(.55,1.12),px*.5)*step(4.2,W), fg=panel(vec2(u,v),vec2(gx,1.30),vec2(gw+.14,1.36),px*.5); vec3 gc=pick(vec3(.36,.33,.30),vec3(.52,.50,.47),vec3(.33,.22,.15),vec3(.22,.23,.25),fract(r*71.3)); gc*=.88+.14*step(.5,fract(u*1.6)); alb=mix(alb,base*.72,fg); alb=mix(alb,gc,g); alb=mix(alb,pick(vec3(.24,.15,.10),vec3(.15,.16,.17),vec3(.33,.24,.15),vec3(.12,.18,.16),r4),d); emit+=vec3(1.,.80,.52)*uLamps*.35*exp(-dot(vec2(u-dx,(v-2.5)*1.3),vec2(u-dx,(v-2.5)*1.3))*.9)*step(4.2,W); }
        cov=0.;
      } else if(st==5){  w1=panel(q,vec2(0.,fhh*.5),vec2(hb-.04,fhh*.5-.34),px*.5); cov=.72; bandY=1.; alb=mix(stone2,vec3(.30,.34,.37),.8); }
      else if(r4<.30){ 
        bool bal=wide?mod(bi,3.)<.5:nb<1.5?false:nb<2.5?bi==floor(r2*2.):nb<3.5?bi==1.:mod(bi+floor(r2*2.),2.)<.5; if(ground) bal=false; cov=.42;
        if(bal){ float rec=panel(q,vec2(0.,fhh*.5-.04),vec2(hb-.10,fhh*.5-.20),px*.5), dr=panel(q,vec2(hb*.12,1.18),vec2(hb*.52,1.12),px*.5), depth=smoothstep(fhh-.2,.9,fy); alb=mix(alb,mix(wall,stone2,.35)*(.34+.30*depth),rec); w1=dr*rec; float rail=panel(q,vec2(0.,.62),vec2(hb-.06,.44),px*.5); vec3 rc=r3<.55?mix(wall,stone2,.75):vec3(.17,.17,.18); float solid=r3<.55?1.:mix(.45,step(.55,fract(x*7.)),smoothstep(.10,.04,px)); alb=mix(alb,rc,rail*solid); w1*=1.-rail*solid; }
        else { w1=panel(q,vec2(0.,1.62),vec2(min(hb-.42,1.35),.80),px*.5); fr=panel(q,vec2(0.,1.62),vec2(min(hb-.42,1.35)+.13,.94),px*.5); } }
      else if(r4<.55){ 
        w1=panel(q,vec2(0.,1.70),vec2(9.,.78),px*.5)*(1.-.75*smoothstep(.07+px,.07-px,abs(abs(x)-hb)))*(1.-.6*smoothstep(.04+px*.7,.04-px*.7,abs(mod(x+hb,B/3.)-B/6.))*nr); cov=.46; bandY=1.; alb=mix(alb,stone2,.8*smoothstep(.92+px,.92-px,fy)+.8*smoothstep(fhh-.42-px,fhh-.42+px,fy)); }
      else if(r4<.78){ 
        float pier=smoothstep(hb-.42-px*.5,hb-.42+px*.5,abs(x)); w1=panel(q,vec2(0.,1.62),vec2(hb-.46,1.0),px*.5); cov=.44; alb=mix(mix(wall,stone2,.85)*.62,alb,pier); }
      else { 
        float wx=min(hb-.62,.72), hh=1.02, cy=1.60; bool arch=fl>n-1.5&&n>2.5; w1=panel(q,vec2(0.,cy),vec2(wx,hh),px*.5); fr=panel(q,vec2(0.,cy),vec2(wx+.17,hh+.18),px*.5); if(arch){ float a=length(vec2(x,max(fy-cy-hh+wx,0.))); w1*=smoothstep(wx+px*.5,wx-px*.5,a); fr*=smoothstep(wx+.18+px*.5,wx+.18-px*.5,a); } cov=.25; alb=mix(alb,vec3(.83,.79,.71),.55); alb*=1.+.14*smoothstep(.16+px,.16-px,abs(fy-.10))*nr-.16*smoothstep(.12+px,.12-px,abs(fy+.12-fhh))*nr; frame=vec3(.88,.85,.78); }
      if(cov>0.){ fr*=ends*nr*(1.-w1); w1*=ends; alb=mix(alb,frame,fr*.85); float by=smoothstep(.85-px,.85+px,fy)*smoothstep(2.5+px,2.5-px,fy); win=mix(mix(cov,mix(cov,by*.8,.7),lodf),w1,lodx);  if(nr>.01&&st!=5) win*=1.-.55*nr*smoothstep(.035+px*.4,.035-px*.4,abs(mod(x+hb*2.,1.05)-.52)); alb=mix(alb,gl,win*.92); }
       alb*=.94+.10*noise(vec2(u*.6+seed,v*.7)); if(px<.09&&!ground) alb*=.965+.05*step(.06,fract(v*1.6))*step(.04,fract(u*1.1)); alb*=1.-.20*smoothstep(.9,0.,v)*nr;
      
      bool office=st==5||st==7||(tint==20&&fl<2.5&&r5<.5); float occ=office?off*.56+.05:home*.50+.03; occ*=mix(.25,1.15,smoothstep(.10,.5,fract(r*29.3))); float flick=h21(vec2(bi,fl)+r*13.), on=step(id,occ*(.55+r3*.9)); vec3 lc=office?vec3(.90,.92,1.):mix(vec3(1.,.58,.26),vec3(1.,.80,.55),flick); if(flick>.93&&!office) lc=vec3(.80,.90,1.);
      float L=mix(occ*(.30+.9*h21(vec2(floor(u/9.),floor(fl/2.))+seed)),on*(.35+1.0*flick*flick),lodx); emit+=lc*win*L*uLamps*1.05; spec=max(spec,win*(st==5?.85:.40));
    }
    if(!lit_&&win>.01) emit+=vec3(1.,.74,.45)*win*step(id,home*.3)*uLamps*.6;
    ao=mix(.50,1.,smoothstep(-1.,10.,v)); if(st==5) ao=mix(ao,1.,.3);`:``}
  } else {
    
    float th=floor(atan(N.x,-N.z)*162.97466+.5)/162.97466; vec2 tq=vec2(cos(th),sin(th)); float u=dot(vP.xz,tq); float v=vH; alb=wall;
    float win=0., lum=0., id=0.; float top=step(v,H-.5);
    if(wf>.01&&v>0.){
      float fu=u/ww, fv=v/fh; vec2 ce=floor(vec2(fu,fv)); vec2 fr=fract(vec2(fu,fv))-.5; float ax=px/ww, ay=px/fh; float lod=smoothstep(.95,.34,max(ax,ay*.8)), lodF=smoothstep(1.25,.5,ay);
      float wx=smoothstep(wf*.5+ax*.5,wf*.5-ax*.5,abs(fr.x)), wy=smoothstep(wfh*.5+ay*.5,wfh*.5-ay*.5,abs(fr.y-.04)); if(st==5&&r2<.4) wx=1.; if(st==4&&r2>.6) wx=1.;
      
      win=mix(mix(wf*wfh*.92,wy*wf*.96,lodF),wx*wy,lod)*top; id=h21(ce+vec2(r*311.,floor(th*20.)));
      vec3 gl=mix(vec3(.13,.15,.17),vec3(.26,.31,.35),r3); alb=mix(alb,mix(gl,wall*.55,glass*.35),win*(.86));
      if(st!=5&&px<.45&&lod>.5) alb*=1.-.18*smoothstep(wf*.5+.06,wf*.5,abs(fr.x))*smoothstep(wfh*.5+.02,wfh*.5+.10,-(fr.y-.04)+.02)*(1.-win);
      
      float hr=uHour, home=smoothstep(16.,19.5,hr)*(1.-smoothstep(21.8,25.,hr))+(1.-smoothstep(0.,1.2,hr))*.28+smoothstep(5.2,7.,hr)*(1.-smoothstep(7.5,9.5,hr))*.6, off=smoothstep(6.,8.5,hr)*(1.-smoothstep(17.5,21.5,hr))+.11;
      bool office=${ad?`st==5||st==7||st==6`:`H>42.||st==5||st==4||st==7||st==6`}; float occ=office?off*.56+.06:home*.42+.03; if(st==6) occ*=.35; if(st==3) occ*=.8;
      occ*=mix(.12,1.15,smoothstep(.12,.55,fract(r*29.3))); 
      float fl=h21(vec2(ce.y,r*97.)); float oc=office?occ*(.25+1.15*step(.45,fl)*fl)*(.45+.75*r3):occ*(.5+r3); float on=step(id,oc); float flick=h21(ce+r*13.);
      vec3 lc=office?mix(vec3(1.,.83,.60),vec3(.80,.89,1.),step(.62,h21(vec2(ce.y*.37,r*71.)))*.85):mix(vec3(1.,.58,.26),vec3(1.,.77,.50),flick); if(flick>.965&&!office) lc=vec3(.45,.6,1.);
      float blk=h21(floor(vec2(u/11.,v/(fh*3.)))+r*53.); float Lf=office?step(h21(vec2(ce.y,r*191.)),oc*1.15)*(.3+.6*blk):oc*(.3+1.2*blk*blk);
      float L=mix(mix(oc*(.25+1.3*blk*blk),Lf,lodF),on*(.35+1.1*flick*flick),lod); lum=win*L*uLamps*(tint==2?.4:1.); emit+=lc*lum*(office?.95:1.05);
      float floorLine=smoothstep(.06,.0,abs(fract(fv)-.02))*lod; if(st==4||st==3||st==9) alb*=1.-.1*floorLine;
      
      if((st==1||st==3||st==9||st==5)&&v<4.&&r3>.45) emit+=vec3(1.,.78,.5)*uLamps*.3*smoothstep(.2,1.,v)*(h21(vec2(floor(u/7.),r*31.))>.45?1.:.1)*(1.-smoothstep(1.5,6.,px)*.6);
      spec=win*(.35+glass*.5);
    }
    if(st==0&&px<.25) alb*=.95+.07*step(.5,fract(v*4.));
    if(st==2&&v<1.4) alb*=.85; if(v>H-.7&&st!=0&&st!=8&&H>6.) alb*=1.1;
    ao=mix(.52,1.,smoothstep(-1.,9.,v)); if(glass>.5) ao=mix(ao,1.,.3);
  }
  if(tint==1&&H>40.&&up>.12&&up<.93&&vH>H*.72){ alb=vec3(.93,.66,.17); spec=.6; emit+=vec3(1.,.72,.28)*uLamps*.3; } 
  if(tint==3&&vH>H*.6){ alb=vec3(.88,.87,.83); emit*=0.; spec=0.; }
  if(tint==5&&up<=.32) alb=mix(alb,vec3(.09,.23,.16),.85);
  if(tint==6){ alb=vec3(.92,.92,.94); emit=mix(vec3(1.,.96,.92),vec3(1.,.12,.08),smoothstep(.22,.3,abs(vH/max(H,1.)-.55)))*uLamps*1.4; }
  if(st==8){ ao=.95; if(up>.93){ alb=mix(alb,vec3(.235,.235,.24),.72); emit+=vec3(1.,.72,.42)*uLamps*.12*(.6+.8*noise(vP.xz*.02)); } else emit+=vec3(1.,.8,.55)*uLamps*(tint==9?.09:.03); }
  ${ad?`
  if(st==8&&tint>=12){ emit*=0.; spec=tint==13?.75:tint==12?.35:.08; alb=wall; ao=1.;
    
    float fl=tint==14?.62:tint==16?.42:tint==17?.10:.62; vec3 fc=tint==13?vec3(1.,.70,.30):tint==12?vec3(.55,.85,1.):tint==16?vec3(.62,.72,1.):vec3(1.,.86,.66); if(up<.9||tint!=17) emit+=alb*fc*fl*uLamps*(.35+.9*exp(-max(vH,0.)/(tint==16?190.:26.))); }
  if(tint==15&&uLamps>.01) emit+=vec3(.75,.86,1.)*uLamps*(st==5?.16:.05);`:``}
  if(uPlain>0.){ vec3 pc=up>.32?vec3(.80,.78,.73):vec3(.72,.70,.65); alb=mix(alb,pc,uPlain); spec*=1.-uPlain; }
  float sn=uSnow*smoothstep(.45,.8,up)*(st==8?.3:.94); alb=mix(alb,vec3(.88,.90,.94),sn); alb*=1.-.2*uWet*(1.-sn);
  ${ad?`vec3 mapC=vec3(0.); if(uMapK>0.){ vec4 mp=texture2D(uMap,(vW.xz-uMapBox.xy)/uMapBox.zw); mapC=mapRamp(mix(mp.r,mp.g,uMapCh),uMapCh); float lm=dot(alb,vec3(.3,.58,.12)); float w=uMapK*(mp.a>.02?1.:0.); alb=mix(alb,mix(vec3(lm)*.55,mapC*(.50+1.05*lm),w>0.?1.:0.),uMapK*.90); mapC*=w; }`:``}
  vec3 c=lit(alb,N,vW,ao);
  if(spec>.01){ vec3 R=reflect(-V,N); float fr=.06+.82*pow(1.-max(dot(N,V),0.),4.); vec3 s=sky(vec3(R.x,max(R.y,.02),R.z)); float skyK=mix(.55,1.,smoothstep(-.1,.4,R.y)); s=mix(uGndCol*1.2,s,skyK);
    c=mix(c,s*(.75+.25*r3),spec*fr*(st==5?.95:.6)); c+=uSunCol*pow(max(dot(R,uSunDir),0.),90.)*spec*.55*(1.-uCloud); }
  c+=emit*1.15;
  
  if(H>120.&&vH>H-3.5&&up<.5) c+=vec3(1.,.05,.02)*uLamps*.22*(.35+.65*smoothstep(-.2,.8,sin(uTime*1.6+r*20.)));
  if(uXray>.01){ c=mix(c,c*.28+vec3(.012,.018,.026),uXray); }
  ${ad?`if(uMapK>0.) c+=mapC*uLamps*.16;`:``}
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.);
}`;function cd(e){return new J({uniforms:{...Z,uMode:{value:e?2:0},uMaskLo:{value:0}},vertexShader:od,fragmentShader:sd,side:2})}var ld=new J({uniforms:{uYear:Z.uYear},vertexShader:`attribute vec4 pos4; attribute vec4 yr4; uniform float uYear; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(pos4.xyz,1.); if(floor(yr4.x*255.+.5)+floor(yr4.y*255.+.5)*256.>uYear) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`void main(){}`,side:2,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:2}),ud=lu+`
varying vec3 vW; varying vec2 vL;
uniform float uMode,uMaskLo,uInland; uniform sampler2D uShore,uReflTex; uniform vec4 uShoreBox; uniform vec2 uRes;

// Surface slope from three drifting octaves of the shared noise.
vec2 slope(vec2 p,float t){
  const float e=1./256.; vec2 w=uWind, s=vec2(0.);
  vec2 a=p*.011+w*t*1.1;        float a0=noise(a); s+=vec2(noise(a+vec2(e,0.))-a0,noise(a+vec2(0.,e))-a0)*.9;
  vec2 b=p*.027-w.yx*t*.7+.37;  float b0=noise(b); s+=vec2(noise(b+vec2(e,0.))-b0,noise(b+vec2(0.,e))-b0)*.6;
  vec2 c=p*.0041+w*t*.5;        float c0=noise(c); s+=vec2(noise(c+vec2(e,0.))-c0,noise(c+vec2(0.,e))-c0)*1.4;
  return s*2.;
}
void main(){
  if(uMode>1.5&&farMasked(vL,uMaskLo)) discard;
  vec3 V=normalize(cameraPosition-vW); float dist=distance(cameraPosition,vW), px=max(length(dFdx(vW)),length(dFdy(vW)));
  float calm=uInland>.5?.55:1., chop=mix(.5,1.7,uWave)*calm, fade=1./(1.+px*.09);
  vec2 sl=slope(vW.xz,uTime*.012)*chop*(.25+.75*fade)*1.7; vec3 N=normalize(vec3(-sl.x,1.,-sl.y));
  float sd=uInland>.5?.12:texture(uShore,(vW.xz-uShoreBox.xy)/uShoreBox.zw).r;

  // body: green-grey in the shallows, deepening to a cold Atlantic blue
  vec3 wc=mix(vec3(.100,.200,.205),vec3(.040,.118,.150),smoothstep(0.,.13,sd)); wc=mix(wc,vec3(.020,.066,.104),smoothstep(.2,1.,sd));
  wc*=.94+.12*noise(vW.xz*.0006+uCloudOff*.3);
  float sh=shadowAt(vW,vec3(0.,1.,0.)); sh=mix(1.,sh,clamp(dot(uSunCol,vec3(.333))*.75-.1,0.,1.))*cloudShadow(vW); /* tower shadows leave the water as the sun does */
  vec3 c=wc*(uSunCol*(.22+.5*max(uSunDir.y,0.))*(.35+.65*sh)+uSkyCol*1.05);

  // sky, then the city itself: the scene mirrored about the waterline, broken by the waves and drawn out toward the viewer
  float fr=.02+.98*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); R.y=abs(R.y);
  vec3 env=sky(R)*(.8+.2*sh); float k=clamp(fr*1.25+.06,0.,1.);
  float rk=uReflOn*(1.-smoothstep(2.5,5.,abs(vW.y-uTide))); vec3 tail=vec3(0.);
  if(rk>.01){
    vec2 q=gl_FragCoord.xy/uRes; q.y=1.-q.y; float amp=(.010+.022*uWave)*calm/(1.+dist*.00022); vec2 d0=sl*amp*7.; vec4 acc=vec4(0.);
    for(int i=0;i<3;i++){ float t=float(i)*.5-.5; acc+=texture(uReflTex,q+d0*(1.+t*.8)+vec2(0.,t*amp*(1.2+abs(sl.y)*14.))); }
    acc/=3.; float w=acc.a*rk; env=mix(env,acc.rgb,w); k=mix(k,clamp(fr*1.6+.16+.14*uLamps,0.,1.),w);
    // Waves tilt toward the viewer and catch lights from far up the shore: each lamp and window becomes a broken column across the water.
    // Only true light sources carry; sunlit walls do not.
    float thr=.2+1.9*dot(uSunCol,vec3(.333)), len=(.09+.15*uWave)*calm*(1.-.55*smoothstep(.45,.95,V.y)), tw=0.;
    for(int i=1;i<=7;i++){ float f=float(i)/7., wt=exp(-f*2.4); vec4 s=texture(uReflTex,q+d0*(1.+f*2.)+vec2(sl.x*amp*9.*f,-f*f*len)); tail+=max(s.rgb-thr,0.)*s.a*wt; tw+=wt; }
    tail*=rk/tw*(.3+1.5*smoothstep(.34,.72,noise(vW.xz*.05+uWind*uTime*.02)+sl.y*3.));
  }
  c=mix(c,env,k)+tail*1.9;

  // sun: a broad glint and a field of sparkle; moon: a soft path
  vec3 Hv=normalize(V+uSunDir); float nh=max(dot(N,Hv),0.), day=smoothstep(-.02,.1,uSunDir.y)*(1.-uCloud*.8)*sh;
  float spark=smoothstep(.56,.9,noise(vW.xz*.23+uWind*uTime*.045))*fade;
  c+=uSunCol*(pow(nh,mix(90.,420.,fade))*.5+pow(nh,700.)*spark*5.)*day;
  c+=vec3(.5,.6,.85)*uMoon*pow(max(dot(N,normalize(V+uMoonDir)),0.),160.)*.4;

  if(uInland<.5){
    float foam=smoothstep(.035,0.,sd)*smoothstep(.42,.75,noise(vW.xz*.02+vec2(uTime*.01,sin(uTime*.4)*.02)))*smoothstep(14.,2.,px);
    float cap=smoothstep(.80-uWave*.16,.94-uWave*.1,noise(vW.xz*.016+uWind*uTime*.006)*.6+noise(vW.xz*.06-uWind*uTime*.02)*.4)*smoothstep(8.,1.,px)*uWave;
    c+=(vec3(.8)*foam*.22+vec3(.75)*cap)*(uSunCol*.19+uSkyCol*.6);
  }
  if(uXray>.01) c=mix(c,c*.3+vec3(.008,.016,.026),uXray);
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.);
}`,dd=uu+`attribute vec4 pos4; varying vec3 vW; varying vec2 vL; void main(){ vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vL=pos4.xz*2047.9375; gl_Position=projectionMatrix*viewMatrix*w; }`,fd={uShore:{value:null},uShoreBox:{value:new pn(0,0,1,1)}};function pd(e){let t=new J({uniforms:{...Z,...fd,uInland:{value:e===`sea`?0:1},uMode:{value:e===`far`?2:0},uMaskLo:{value:0}},vertexShader:dd,fragmentShader:ud});return e===`sea`?(t.polygonOffset=!0,t.polygonOffsetFactor=2.5,t.polygonOffsetUnits=16):t.side=2,t}var md=(e,t,n,r)=>{let i=new Int16Array(n*r);for(let a=0;a<r;a++){let o=t+a*2*n,s=o+n,c=0;for(let t=0,l=a;t<n;t++,l+=r){let n=e[o+t]|e[s+t]<<8;c=c+(n>>>1^-(n&1))|0,i[l]=c}}return i};function hd(e,t,n){let r=new Uint8Array(e);if(new DataView(e).getUint32(0)!==0x4c424832)return new Int16Array(e);let i=md(r,4,t*n,1);for(let e=0;e<n;e++){let n=0;for(let r=e*t,a=r+t;r<a;r++)n=n+i[r]|0,i[r]=n}return i}var gd=.14,_d=_.evergreen??gd,vd=Math.min(1,Math.max(0,(_d-gd)/.86)),yd=`uniform float uKeep,uClearN; uniform vec4 uClear[16];
float hh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}

bool cleared(vec3 at){ for(int i=0;i<16;i++){ if(float(i)>=uClearN) break; vec4 b=uClear[i]; if(at.x>b.x&&at.x<b.z&&-at.z<b.y&&-at.z>b.w) return true; } return false; }`,bd=uu+`${yd}
attribute vec4 inst; attribute float kind; attribute vec3 nrm; attribute vec3 leaf; uniform float uLeaf; varying vec3 vW; varying vec3 vN; varying vec4 vT; varying vec3 vS; varying float vIn,vLeaves;
void main(){
  vec4 I=inst*32767.; float r=hh(I.xyz*.01), H=I.w*.1, k=mod(kind,8.), falls=step(7.5,kind), rad=min(H*(.30+.14*r),6.4+max(H-20.,0.)*.12); vec3 p=position; vS=leaf;
  vIn=length(vec3(p.x,(p.y-.58)/.42,p.z)); if(leaf.z>1.5&&leaf.z<2.5) vIn=mix(.60,vIn*.90,leaf.y); 
  if(k>6.5) rad=min(H*.40,3.9);
  else {
    float ang=atan(p.z,p.x); p.xz*=1.+.13*sin(ang*2.+r*51.)+.09*sin(ang*3.+r*93.); p.y+=(.05*sin(ang+r*37.)+.03*sin(ang*2.+r*71.))*smoothstep(.2,.5,p.y)*min(1.,length(p.xz)*2.);
    float foot=k==1.?.27:k==4.?.24:.13+.10*fract(r*9.7), top=k==1.?1.02:1.; p.y=p.y<.16?p.y*foot/.16:foot+(p.y-.16)*(top-foot)/.84;
    rad*=k==1.?1.1:k==3.?.72:k==4.?1.12:1.;
  }
  vLeaves=clamp(rad*.44,1.6,4.2); 
  float a=r*40.; mat2 R=mat2(cos(a),-sin(a),sin(a),cos(a)); p.xz=R*p.xz; vN=nrm; vN.xz=R*vN.xz; vec3 q=vec3(p.x*rad,p.y*H,p.z*rad); q.x+=sin(uTime*1.3+I.x*.02+I.z*.013)*.02*H*p.y*p.y;
  if(hh(I.zyx*.017)>uKeep||cleared((modelMatrix*vec4(I.xyz*.0625,1.)).xyz)) q*=0.;
  vT=vec4(r,k,falls,p.y); vec4 w=modelMatrix*vec4(I.xyz*.0625+q,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,xd=`
float hs(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float spray(vec3 s,float r,float on,float px,float m){
  if(s.z<.5) return 1.;
  if(s.z<1.5){ vec2 g=s.xy*m+r*17.; g.x+=.5*mod(floor(g.y),2.); vec2 id=floor(g), f=fract(g)-.5; float h=hs(id), t=h*6.283; vec2 c=(id+.5-r*17.); c.x-=.5*mod(id.y,2.); c/=m;
    f+=(vec2(h,fract(h*5.7))-.5)*.5; f*=.86+.5*fract(h*9.1); f=mat2(cos(t),-sin(t),sin(t),cos(t))*f; float e=px*m, lf=smoothstep(.5+e,.5-e,length(f*vec2(1.0,1.45))), there=step(length(c)+.34*fract(h*7.3),1.02)*step(fract(h*13.1),on);
    float an=atan(s.y,s.x), blob=smoothstep(.86,.70,length(s.xy)+.13*sin(an*5.+r*40.)+.08*sin(an*9.+r*70.))*step(.25,on); return mix(lf*there,blob,smoothstep(.34,.75,e)); }
  if(s.z<2.5) return step(.3,on); 
  if(s.z<3.5){ float y=s.y*.5+.5, x=abs(s.x), w=max(px*.9,.022*(1.3-y)), a=smoothstep(w*1.7,w*.5,abs(s.x+.10*sin(y*5.+r*9.)*y));
    for(int i=0;i<4;i++){ float fi=float(i), y0=.10+.19*fi, sd=mod(fi,2.)*2.-1., l=.92-.14*fi, u=(y-y0)/.62; if(u>0.&&u<1.){ float cx=sd*l*pow(u,.8); a=max(a,smoothstep(w*1.5,w*.4,abs(s.x-cx)*.75)); float v=(u-.42)/.58; if(v>0.) a=max(a,smoothstep(w*1.2,w*.3,abs(s.x-(sd*l*.5+sd*v*l*.02))*.75)); } }
    return a*mix(1.,.62,smoothstep(.02,.10,px)); }
  float y=s.y*.5+.5, x=abs(s.x), wide=sqrt(max(0.,sin(3.1416*min(1.,.10+y*.92)))), k=abs(fract((y-x*.22)*17.)-.5); return max(smoothstep(.10,.05,x),smoothstep(wide,wide-.12,x)*mix(smoothstep(.40,.26,k*(1.+.35*x)),.8,smoothstep(.02,.06,px)));
}
float dith(){ return fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); }`,Sd=`
float leafShadow(vec3 wp,vec3 N){ if(uShadowOn<.5) return 1.; vec4 c=uShadowMat*vec4(wp+N*uShadowWorld*2.,1.); vec3 s=c.xyz/c.w*.5+.5; if(s.z>1.||s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.;
  float e=min(min(s.x,1.-s.x),min(s.y,1.-s.y)), a=h21(gl_FragCoord.xy)*6.283; s.z-=.0006; vec2 o=vec2(cos(a),sin(a))*uShadowTexel*1.4; return mix(1.,.5*(texture(uShadowMap,vec3(s.xy+o,s.z))+texture(uShadowMap,vec3(s.xy-o,s.z))),smoothstep(0.,.06,e)); }
vec3 litLeaf(vec3 alb,vec3 N,vec3 wp,float ao){ float ndl=max(dot(N,uSunDir),0.), sh=ndl>0.?leafShadow(wp,N)*cloudShadow(wp):0.;
  return alb*(uSunCol*ndl*sh+(mix(uGndCol,uSkyCol,N.y*.5+.5)+vec3(.10,.14,.24)*uMoon*max(dot(N,uMoonDir),0.))*ao+uFlash*vec3(1.6,1.7,2.1)); }`,Cd=lu+xd+Sd+`
uniform float uA2C; varying vec3 vW; varying vec3 vN; varying vec4 vT; varying vec3 vS; varying float vIn,vLeaves;
void main(){
  float r=vT.x, k=vT.y, on=vT.z>.5?uLeaf:1.; float a=spray(vS,r,on,max(length(dFdx(vS.xy)),length(dFdy(vS.xy))),vLeaves); if(a<.3||(uA2C<.5&&a<dith()*.8+.2)) discard;
  float r2=fract(r*13.7), r3=fract(r*31.3); if(k==1.) r3=.56+.33*r3; else if(k==4.) r3=.95; bool wood=vS.z<.5||(vS.z>2.5&&vS.z<3.5); vec3 N=normalize(vN); if(vS.z>1.5&&vS.z<2.5&&vS.y>.5&&abs(dot(N,normalize(cameraPosition-vW)))<.55*h21(floor(vN.xy*4.+vN.z*9.)+r*31.)) discard;
  
  if(vS.z>.5&&vS.z<1.5&&abs(dot(normalize(cross(dFdx(vW),dFdy(vW))),normalize(cameraPosition-vW)))<.26) discard;
  vec3 g=mix(vec3(.100,.150,.062),vec3(.180,.215,.092),r2);
  if(k==1.) g=mix(vec3(.140,.190,.075),vec3(.190,.230,.095),r2); else if(k==2.) g=mix(vec3(.070,.115,.052),vec3(.120,.160,.075),r2); else if(k==3.) g=mix(vec3(.105,.150,.080),vec3(.150,.180,.105),r2); else if(k==7.) g=mix(vec3(.105,.140,.060),vec3(.150,.175,.080),r2);
  vec3 fall=r3<.28?vec3(.62,.20,.07):r3<.55?vec3(.70,.40,.08):r3<.78?vec3(.66,.52,.12):vec3(.42,.30,.12); vec3 spr=mix(vec3(.42,.50,.20),vec3(.82,.55,.60),step(.9,r3));
  if(vT.z>.5){ g=mix(g,fall,uAutumn*smoothstep(0.,.35,uAutumn+.35-r2*.5)); g=mix(g,spr,uSpring*.6); }
  
  vec2 id=vS.xy*vLeaves+r*17.; id.x+=.5*mod(floor(id.y),2.); float px=length(dFdx(vW)); float tone=vS.z<1.5?hs(floor(id)+3.):h21(floor(vN.xz*5.+vN.y*7.)+r*77.); g*=mix(.92+.16*tone,.70+.60*tone,smoothstep(.7,.2,px)); g*=mix(.55,1.22,smoothstep(.55,1.10,vIn));
  if(wood) g=k==7.?vec3(.20,.165,.125):mix(vec3(.150,.120,.095),vec3(.215,.185,.155),r2);
  float ao=wood?.7:mix(.34,1.,smoothstep(.50,1.05,vIn))*mix(.62,1.,smoothstep(-.7,.5,N.y)); vec3 alb=mix(g,vec3(.86,.89,.93),uSnow*smoothstep(.1,.8,N.y)*.5);
  vec3 c=litLeaf(alb,N,vW,ao); if(!wood){ float back=pow(max(dot(normalize(vW-cameraPosition),uSunDir),0.),3.); c+=g*uSunCol*back*.35; }
  c+=vec3(1.,.72,.42)*alb*uLamps*.10*(1.-vT.w);
  if(uXray>.01) c=mix(c,c*.25,uXray);
  gl_FragColor=vec4(fog(c,vW,cameraPosition),a);
}`,wd=_.noTrees??[],Td={uKeep:{value:1},uA2C:{value:1},uClear:{value:Array.from({length:16},(e,t)=>new pn(...wd[t]??[0,0,0,0]))},uClearN:{value:wd.length}},Ed=new J({uniforms:{...Z,...Td},vertexShader:bd,fragmentShader:Cd,alphaToCoverage:!0,side:2}),Dd=new J({uniforms:{...Z,...Td},vertexShader:bd,colorWrite:!1,side:2,fragmentShader:`precision highp float; uniform float uLeaf; varying vec4 vT; varying vec3 vS; varying float vLeaves; ${xd} void main(){ if(spray(vS,vT.x,vT.z>.5?uLeaf:1.,.12,vLeaves)<.5) discard; }`}),Od=class{pos=[];nrm=[];leaf=[];seed;constructor(e){this.seed=e}rnd=()=>(this.seed=this.seed*16807%0x7fffffff)/0x7fffffff;tri(e,t,n){for(let r=0;r<3;r++)this.pos.push(...e[r]),this.nrm.push(...t[r]),this.leaf.push(...n[r])}quad(e,t,n){for(let r of[[0,1,2],[0,2,3]])this.tri(r.map(t=>e[t]),r.map(e=>t[e]),r.map(e=>n[e]))}limb(e,t,n,r,i){let a=new H(...e),o=new H(...t).sub(a).normalize(),s=new H(+(Math.abs(o.y)>.9),Math.abs(o.y)>.9?0:1,0).cross(o).normalize(),c=o.clone().cross(s),l=[0,0,0],u=e=>{let t=e/i*Math.PI*2;return s.clone().multiplyScalar(Math.cos(t)).addScaledVector(c,Math.sin(t))};for(let a=0;a<i;a++){let i=u(a),o=u(a+1),s=(e,t,n)=>[e[0]+t.x*n,e[1]+t.y*n,e[2]+t.z*n];this.quad([s(e,i,n),s(e,o,n),s(t,o,r),s(t,i,r)],[i.toArray(),o.toArray(),o.toArray(),i.toArray()],[l,l,l,l])}}card(e,t,n,r,i){let a=(r,i)=>[e[0]+t.x*r+n.x*i,e[1]+t.y*r+n.y*i,e[2]+t.z*r+n.z*i];this.quad([a(-1,-1),a(1,-1),a(1,1),a(-1,1)],[r,r,r,r],[[-1,-1,i],[1,-1,i],[1,1,i],[-1,1,i]])}done(){let e=new Qr;for(let[t,n]of[[`position`,this.pos],[`nrm`,this.nrm],[`leaf`,this.leaf]])e.setAttribute(t,new Rr(new Float32Array(n),3));return e}},kd=[[.05,.56,-.04,.46],[.54,.14,.1,.45],[.08,.08,.57,.44],[-.52,.2,.22,.46],[-.26,-.06,-.54,.45],[.36,-.12,-.45,.43],[-.02,-.38,.04,.5]],Ad=(e,t,n)=>[e,.58+.42*t,n];function jd(e){let t=.72,n=e.clone();for(let[r,i,a,o]of kd){let s=new H(r,i,a),c=s.dot(e),l=c*c-s.lengthSq()+o*o;l>0&&c+Math.sqrt(l)>t&&(t=c+Math.sqrt(l),n=e.clone().multiplyScalar(t).sub(s).normalize())}return{r:t,n:n.lerp(e,.35).normalize().toArray()}}function Md(e,t,n=0){let r=new va(1,0).getAttribute(`position`);for(let i=0;i<r.count;i+=3){let a=[0,1,2].map(e=>{let n=new H().fromBufferAttribute(r,i+e).normalize(),{r:a,n:o}=jd(n);return{p:Ad(n.x*a*t,n.y*a*t,n.z*a*t),n:o}});e.tri(a.map(e=>e.p),a.map(e=>e.n),[[0,n,2],[0,n,2],[0,n,2]])}}function Nd(e){let t=new Od(97);if(!e)return Md(t,1,1),t.done();Md(t,e>1?.68:.8),t.limb([0,-.04,0],[0,.3,0],.085,.055,e+2);let n=e>1?12:4,r=e>1?.29:.44,i=new H(0,1,0);return kd.forEach(([e,a,o,s],c)=>{for(let l=0;l<n;l++){let u=1-2*(l+.5)/n,d=l*2.39996+c*1.7,f=Math.sqrt(1-u*u),p=new H(Math.cos(d)*f,u,Math.sin(d)*f),m=new H(e,a,o).addScaledVector(p,s*.86);if(kd.some(([e,t,n,r],i)=>i!==c&&m.distanceTo(new H(e,t,n))<r*.8))continue;let h=p.clone().add(new H(t.rnd()-.5,t.rnd()-.5,t.rnd()-.5).multiplyScalar(1.3)).normalize(),g=h.clone().cross(i);g.lengthSq()<.01&&g.set(1,0,0),g.normalize();let _=g.clone().cross(h),v=r+.09*t.rnd(),y=p.clone().lerp(m.clone().normalize(),.4).normalize().toArray();t.card(Ad(m.x,m.y,m.z),g.multiplyScalar(v),_.multiply(new H(1,.42,1)).multiplyScalar(v),y,1)}}),t.done()}function Pd(e){let t=new Od(41),n=[0,4,6][e],r=[0,2,3][e],i=new H(0,1,0);if(t.limb([0,-.04,0],[0,e?.34:.6,0],.085,e?.05:.02,e>1?5:3),!e)for(let e=0;e<4;e++){let n=e/4*Math.PI*2;t.card([Math.cos(n)*.3,.62,Math.sin(n)*.3],new H(-Math.sin(n)*.55,0,Math.cos(n)*.55),new H(Math.cos(n)*.35,.34,Math.sin(n)*.35),[Math.cos(n)*.7,.7,Math.sin(n)*.7],3)}for(let a=0;a<n;a++){let o=a*2.39996+.4,s=a===n-1?.12:.42+.16*t.rnd(),c=.2+a/n*.13,l=.56+.16*t.rnd()+(s<.2?.1:0),u=[0,c,0],d=[Math.cos(o)*s,l,Math.sin(o)*s];t.limb(u,d,.042,.02,3);for(let n=0;n<r;n++){let a=.55+.45*((n+1)/r),s=[d[0]*a,c+(l-c)*a,d[2]*a],u=o+(n-(r-1)/2)*1.15+(t.rnd()-.5)*.5,f=.26+.12*t.rnd(),p=.12+.07*t.rnd(),m=new H(Math.cos(u)*f,p,Math.sin(u)*f),h=m.clone().cross(i).normalize().multiplyScalar(e>1?.27:.32),g=new H(Math.cos(u)*.6,.8,Math.sin(u)*.6).normalize().toArray(),_=[s[0]+m.x,s[1]+m.y,s[2]+m.z];if(t.card(_,h,m,g,3),e>1){let e=new H(0,.12,0);t.card(_,e,m,g,3)}}}return t.done()}function Fd(e){let t=new Od(23),n=[7,11,18][e],r=[1,2,3][e],i=e?5:3;t.limb([0,-.03,0],[0,.84,0],.115,.085,i),e&&t.limb([0,.8,0],[0,.875,0],.15,.1,i);for(let i=0;i<n;i++){let a=i*2.39996,o=i/(n-1),s=.17*(1-o)+.015,c=.1+.17*o,l=.86+.14*t.rnd()-.2*(1-o),u=Math.cos(a),d=Math.sin(a),f=e?.17:.24,p=(e,t)=>[u*l*e-d*f*t,.85+s*e*1.7-c*e*e*1.75-Math.abs(t)*.012,d*l*e+u*f*t],m=[u*.5,.8,d*.5];for(let e=0;e<r;e++){let n=e/r,i=(e+1)/r;t.quad([p(n,-1),p(n,1),p(i,1),p(i,-1)],[m,m,m,m],[[-1,n*2-1,4],[1,n*2-1,4],[1,i*2-1,4],[-1,i*2-1,4]])}}return t.done()}function Id(e,t){let n=e.length/4,r={fir:[],palm:[],ever:[],fall:[]},i=new Uint8Array(n);for(let a=0;a<n;a++){let n=t?.[a]??0,o=a*4,s=(Math.imul(e[o],73856093)^Math.imul(e[o+2],19349663))>>>0,c=e[o+3]>120;!n&&c&&s%997<997*gd&&(n=5);let l=n?n===1||n===4:(Math.imul(s^s>>>15,739982445)>>>0)%1e3/1e3>=(c?vd:_d),u=n===5||n===6?`fir`:n===7?`palm`:l?`fall`:`ever`;i[a]=u===`fall`?n+8:n,r[u].push(a)}let a={};for(let[t,n]of Object.entries(r)){if(!n.length)continue;let r={inst:new Int16Array(n.length*4),kind:new Uint8Array(n.length)};n.forEach((t,n)=>{r.inst.set(e.subarray(t*4,t*4+4),n*4),r.kind[n]=i[t]}),a[t]=r}return a}function Ld(e){let t=[],n=[],r=(e,r,i,a,o,s)=>{t.push(...e,...r,...i),n.push(...a,...o,...s)},i=(e,t)=>{r(e[0],e[1],e[2],t[0],t[1],t[2]),r(e[0],e[2],e[3],t[0],t[2],t[3])},a=(e,t,n)=>[Math.cos(n)*e,t,Math.sin(n)*e],o=Math.PI*2;if(e){for(let e=0;e<5;e++){let t=e/5*o,n=(e+1)/5*o,r=[0,-1];i([a(.09,-.04,t),a(.09,-.04,n),a(.012,.95,n),a(.012,.95,t)],[r,r,r,r])}for(let e=0;e<46;e++){let t=e/45,n=.13+.82*t**.92,r=Math.sin(e*12.9898)*.5,a=(1-t)**.85*(.94+.12*r)+.09,o=e*2.39996+r*.5,s=Math.cos(o),c=Math.sin(o),l=a*.5+.03,u=.1*a+.012,d=.055*a+.02,f=(e,t,r)=>[s*a*e-c*t*l,n-u*e*e+r,c*a*e+s*t*l];i([f(0,-1,-d),f(0,1,-d),f(1,1,-d),f(1,-1,-d)],[[-1,0],[1,0],[1,1],[-1,1]]),i([f(0,0,-d*1.1),f(0,0,d*2),f(1,0,d*2),f(1,0,-d*1.1)],[[-1,0],[1,0],[1,1],[-1,1]])}for(let e of[0,Math.PI/2]){let t=Math.cos(e)*.075,n=Math.sin(e)*.075;i([[-t,.86,-n],[t,.86,n],[t,1.03,n],[-t,1.03,-n]],[[-1,0],[1,0],[1,1],[-1,1]])}}else{let e=[0,2];for(let[t,n,i]of[[.1,.52,.98],[.36,.78,.68],[.62,1.02,.4]])for(let s=0;s<7;s++){let c=s/7*o+t*9,l=c+o/7/2,u=c+o/7;r(a(i*.8,t+.05,c),a(i*1.06,t,l),[0,n,0],e,e,e),r(a(i*1.06,t,l),a(i*.8,t+.05,u),[0,n,0],e,e,e)}}return new Qr().setAttribute(`position`,new Rr(new Float32Array(t),3)).setAttribute(`spray`,new Rr(new Float32Array(n),2))}var Rd=uu+`${yd}
attribute vec4 inst; attribute float kind; attribute vec2 spray; varying vec3 vW; varying vec3 vN; varying float vR; varying float vY; varying float vOut; varying vec2 vS;
void main(){
  vec4 I=inst*32767.; float r=hh(I.xyz*.01), H=I.w*.1, rad=min(H*(.20+.09*r),6.); vec3 p=position; vR=r; vS=spray; vOut=length(p.xz)/(1.06-min(p.y,1.));
  if(kind>5.5){ 
    rad=min(H*(.32+.12*r),8.5); float y=clamp((p.y-.1)/.9,0.,1.); if(spray.y>-.5){ p.xz*=(.42+.58*sqrt(max(1.-pow((y-.4)/.66,2.),0.)))/(1.08-y); p.y=.40+.60*y; } }
  float a=r*40.; p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz; vec3 q=vec3(p.x*rad,p.y*H,p.z*rad); q.x+=sin(uTime*1.3+I.x*.02+I.z*.013)*.014*H*p.y*p.y; vY=p.y;
  if(hh(I.zyx*.017)>uKeep||cleared((modelMatrix*vec4(I.xyz*.0625,1.)).xyz)) q*=0.;
  vec4 w=modelMatrix*vec4(I.xyz*.0625+q,1.); vW=w.xyz; float l=length(p.xz); vN=normalize(vec3(l>.001?p.xz/l:vec2(0.),.5).xzy);
  gl_Position=projectionMatrix*viewMatrix*w; }`,zd=`
float needles(vec2 s,float px){ if(s.y<-.5||s.y>1.5) return 1.; float u=abs(s.x), wide=.98*(1.-.72*s.y); float k=fract((s.y-u*.42)*7.5+step(0.,s.x)*.5), shoot=smoothstep(.50,.36,abs(k-.5)*(1.+.25*u));
  float comb=.72+.28*sin((s.y*1.6+u)*70.); float a=max(shoot*mix(comb,1.,smoothstep(.02,.08,px)),smoothstep(.16,.08,u)); return a*smoothstep(wide,wide-.10,u)*smoothstep(1.,.95,s.y); }
float dither(){ return fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); }`,Bd=lu+Sd+zd+`
uniform float uA2C; varying vec3 vW; varying vec3 vN; varying float vR; varying float vY; varying float vOut; varying vec2 vS;
void main(){
  float a=needles(vS,fwidth(vS.y)); if(a<.35||(uA2C<.5&&a<dither())) discard; float r2=fract(vR*13.7); bool wood=vS.y<-.5; vec3 N=normalize(vN);
  vec3 g=mix(vec3(.050,.112,.062),vec3(.090,.150,.072),r2)*mix(.62,1.28,smoothstep(.35,1.05,vOut)); if(wood) g=vec3(.115,.082,.058);
  vec3 alb=mix(g,vec3(.86,.89,.93),uSnow*smoothstep(.45,.95,vOut)*(wood?0.:.75)); float ao=mix(.45,1.,smoothstep(.25,1.,vOut))*mix(.75,1.,vY);
  vec3 c=litLeaf(alb,N,vW,ao); float back=pow(max(dot(normalize(vW-cameraPosition),uSunDir),0.),3.); c+=g*uSunCol*back*.3; c+=vec3(1.,.72,.42)*alb*uLamps*.10*(1.-vY);
  if(uXray>.01) c=mix(c,c*.25,uXray);
  gl_FragColor=vec4(fog(c,vW,cameraPosition),a);
}`,Vd=new J({uniforms:{...Z,...Td},vertexShader:Rd,fragmentShader:Bd,alphaToCoverage:!0,side:2}),Hd=new J({uniforms:{...Z,...Td},vertexShader:Rd,fragmentShader:`precision highp float; varying vec2 vS; ${zd} void main(){ if(needles(vS,1.)<.5) discard; }`,colorWrite:!1,side:2}),Ud=new J({uniforms:{...Z},transparent:!0,depthWrite:!1,blending:2,vertexShader:uu+`uniform float uPx; varying float vA; void main(){ vec4 w=modelMatrix*vec4(position.xyz,1.); w.y+=7.5; vec4 mv=viewMatrix*w; gl_Position=projectionMatrix*mv; float s=2.4/(uPx*-mv.z); gl_PointSize=clamp(s,1.6,22.); vA=min(1.,s/1.6); }`,fragmentShader:`precision highp float; uniform float uLamps; varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=dot(p,p); if(d>1.) discard; gl_FragColor=vec4(vec3(1.,.70,.40)*(exp(-d*5.)*1.2+exp(-d*28.)*3.2)*uLamps*vA,1.); }`}),Wd=uu+`
attribute vec4 inst; varying vec3 vW; varying vec3 vN; varying vec3 vQ; varying vec2 vK;
void main(){
  vec4 I=floor(inst*32767.+.5); float k=floor(I.w/4096.), rest=I.w-k*4096., b=floor(rest/64.), r=fract((rest-b*64.)*.618+k*.37);
  vec3 s=k<.5?vec3(.52,1.12+.12*r,.52):k<1.5?vec3(.62+.18*r,1.45+.5*r,.62+.18*r):vec3(.46,.72,.19), p=position, n=normal;
  
  if(k<.5||k>1.5){ float a=atan(p.z,p.x), q=1./max(abs(cos(a)),abs(sin(a))); p.xz*=q; if(abs(n.y)<.5) n=abs(p.x)>abs(p.z)?vec3(sign(p.x),0.,0.):vec3(0.,0.,sign(p.z)); }
  vQ=p; float t=b*.0490874; mat2 R=mat2(cos(t),-sin(t),sin(t),cos(t)); p*=s; p.xz=R*p.xz; n.xz=R*n.xz; vN=n; vK=vec2(k,r); vec4 w=modelMatrix*vec4(I.xyz*.0625+p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,Gd=lu+`
varying vec3 vW; varying vec3 vN; varying vec3 vQ; varying vec2 vK;
void main(){
  float k=vK.x, r=vK.y, px=length(fwidth(vW)); vec3 N=normalize(vN), alb;
  if(k<.5){ alb=r<.6?vec3(.70,.68,.60):r<.85?vec3(.55,.60,.62):vec3(.62,.55,.42); if(abs(N.y)<.5) alb*=mix(1.,.62+.38*step(.45,fract(vQ.y*7.)),step(.14,vQ.y)*step(vQ.y,.86)*smoothstep(.16,.05,px)); else alb*=.92; alb*=mix(1.,.82,step(.55,fract(r*17.))); }
  else if(k<1.5) alb=r<.45?vec3(.80,.81,.82):r<.75?vec3(.16,.33,.55):vec3(.62,.64,.65);
  else { alb=vec3(.84,.84,.82); if(abs(N.y)<.5) alb*=mix(1.,.5,smoothstep(.36,.30,length((vQ.xy-vec2(0.,.5))*vec2(.5,.72)))*smoothstep(.12,.04,px)); }
  alb=mix(alb,vec3(.88,.90,.94),uSnow*max(N.y,0.)*.9); vec3 c=lit(alb,N,vW,mix(.55,1.,smoothstep(0.,.8,vQ.y)));
  if(uXray>.01) c=mix(c,c*.28,uXray); gl_FragColor=vec4(fog(c,vW,cameraPosition),1.); }`,Kd=new J({uniforms:{...Z},vertexShader:Wd,fragmentShader:Gd}),qd=new J({uniforms:{...Z},vertexShader:Wd,fragmentShader:`void main(){}`,colorWrite:!1}),Jd=(()=>{let e=new ga(1,1,1,8,1,!1).toNonIndexed();return e.translate(0,.5,0),e.deleteAttribute(`uv`),e})(),Yd=32767/16;function Xd(e){return e.onUpload(function(){this.array=null}),e}function Zd(e,t,n,r,i,a=40){let o=new Qr;return o.setAttribute(`pos4`,Xd(new Rr(e,4,!0))),i&&o.setAttribute(`wall4`,Xd(new Rr(i,4,!0))),o.setAttribute(`attr`,Xd(new Rr(t,4,!0))),o.setIndex(Xd(new Rr(n,1))),o.boundingSphere=new Wr(new H(0,a/Yd,0),r/Yd),o}var Qd=class{group=new Kn;heightData;meta;version=``;have={};tiles=new Map;queue=[];inflight=0;ready=[];mats={base:id(`base`),overlay:id(`overlay`),structure:id(`structure`),far:id(`far`),farov:id(`faroverlay`),bld:cd(!1),bldFar:cd(!0),water:pd(`inland`),waterFar:pd(`far`),sea:pd(`sea`)};treeGeo={ever:[2,1,0].map(Nd),bare:[2,1,0].map(Pd),palm:[2,1,0].map(Fd),fir:[1,1,0].map(Ld)};quality=1;showTrees=!0;frame=0;built=0;sea;loadedOnce=!1;pending=0;casters=[];lights=[];budget=26e7;workers=[];jobs=new Map;jid=0;decode(e){if(!this.workers.length)for(let e=0;e<Math.min(3,Math.max(1,(navigator.hardwareConcurrency||4)-1));e++){let e=new Worker(new URL(new URL(`tile.worker-BEvG0Z7U.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=e=>{let t=this.jobs.get(e.data.id);this.jobs.delete(e.data.id),e.data.error?t?.no(e.data.error):t?.ok(e.data)},this.workers.push(e)}return new Promise((t,n)=>{let r=++this.jid;this.jobs.set(r,{ok:t,no:n});let a=this.workers[r%this.workers.length];i(e).then(e=>a.postMessage({id:r,gz:e},[e])).catch(e=>{this.jobs.delete(r),n(e)})})}async init(e){this.meta=await(await fetch(`/city/meta.json`,{cache:`no-cache`})).json(),this.version=this.meta.v??this.meta.built;for(let[e,t]of Object.entries(this.meta.tiles))this.have[e]=new Set(t.map(([e,t])=>`${e}_${t}`));for(let e of this.meta.hoods)e.n=o(e.n);e(`terrain`);let t=this.meta,n=hd(await(await fetch(`/city/height.bin?v=`+this.version)).arrayBuffer(),t.gw,t.gh);this.heightData=new Float32Array(n.length);let r=new Uint16Array(t.gw*t.gh);for(let e=0;e<n.length;e++)this.heightData[e]=n[e]/16;let i=0,a=0,s=0;if(t.inland){let e=this.heightData,n=(n,r)=>e[Math.round(n*(t.gh-1))*t.gw+Math.round(r*(t.gw-1))],r=t.gw*t.cell,o=t.gh*t.cell;i=(n(.4,.75)-n(.4,.3))/(.45*r),a=(n(.1,.5)-n(.7,.5))/(.6*o),s=n(.4,.5),Z.uDry.value=1}Z.uRamp.value.set(i,a);let c=t.gw/2,l=(t.gh-1)*.4;for(let e=0;e<t.gh;e++)for(let n=0;n<t.gw;n++)r[(t.gh-1-e)*t.gw+n]=Pr.toHalfFloat(this.heightData[e*t.gw+n]-(i*(n-c)*t.cell-a*(e-l)*t.cell+s));let u=new Oi(r,t.gw,t.gh,fe,ne);u.minFilter=u.magFilter=T,u.needsUpdate=!0,Z.uHeight.value=u;let d=-(t.gn0+(t.gh-1)*t.cell);Z.uHeightBox.value.set(t.gx0-t.cell/2,d-t.cell/2,t.gw*t.cell,t.gh*t.cell);try{let e=await(await fetch(`/city/shore.bin?v=`+this.version)).arrayBuffer(),[t,n,r,i,a,o]=new Float32Array(e,0,6);this.shoreData=new Uint8Array(e,24),this.shoreBox=[t,n,r,i,a,o];let s=new Oi(new Uint8Array(e,24),a,o,fe);s.minFilter=s.magFilter=T,s.wrapS=s.wrapT=b,s.needsUpdate=!0,fd.uShore.value=s,fd.uShoreBox.value.set(t,n,r,i)}catch{}let f=new ya(26e4,26e4,1,1);f.rotateX(-Math.PI/2);{let e=f.getAttribute(`position`),t=new Float32Array(e.count*4);for(let n=0;n<e.count;n++)t.set([e.getX(n),e.getY(n),e.getZ(n),0],n*4);f.setAttribute(`pos4`,new Rr(t,4))}this.sea=new q(f,this.mats.sea),this.sea.frustumCulled=!1,this.sea.renderOrder=9,t.inland||this.group.add(this.sea)}beyond=null;edge=1e9;height(e,t){if(this.beyond&&-t>this.edge)return this.beyond(e,t);let n=this.meta,r=Math.min(Math.max((e-n.gx0)/n.cell,0),n.gw-1.001),i=Math.min(Math.max((-t-n.gn0)/n.cell,0),n.gh-1.001),a=r|0,o=i|0,s=r-a,c=i-o,l=this.heightData,u=o*n.gw+a;return(l[u]*(1-s)+l[u+1]*s)*(1-c)+(l[u+n.gw]*(1-s)+l[u+n.gw+1]*s)*c}lifts=new Map;lift(e,t,n){let r=e===`f`||e===`l`?4e3:1e3,i=`${r}:${t}_${n}`,a=this.lifts.get(i);if(a)return a;let o=1e9,s=0,c=r===4e3?12:5;for(let e=0;e<=c;e++)for(let i=0;i<=c;i++){let a=Math.max(0,this.height((t+e/c)*r,-(n+i/c)*r));a<o&&(o=a),a>s&&(s=a)}return a=[(o+s)/2,(s-o)/2],this.lifts.set(i,a),a}blocked(e,t,n,r){if(!this.beyond||Math.min(e.z,r)>-11500)return!1;let i=Math.min(48,Math.max(12,Math.ceil(Math.hypot(t-e.x,r-e.z)/260)));for(let a=1;a<i;a++){let o=a/i;if(o>.97)break;if(this.height(e.x+(t-e.x)*o,e.z+(r-e.z)*o)>e.y+(n-e.y)*o+6)return!0}return!1}waterInView=!0;shoreData=null;shoreBox=[0,0,1,1,1,1];ray=new Lo;seaInView(e){if(this.meta.inland)return!1;let t=this.shoreData;if(!t)return!0;let[n,r,i,a,o,s]=this.shoreBox,c=new V,l=new H;for(let u=0;u<4;u++)for(let d=0;d<6;d++){this.ray.setFromCamera(c.set((d+.5)/3-1,(u+.5)/2-1),e);let f=this.ray.ray;if(f.direction.y>-.02)continue;l.copy(f.origin).addScaledVector(f.direction,-f.origin.y/f.direction.y);let p=Math.floor((l.x-n)/i*o),m=Math.floor((l.z-r)/a*s);if(p<0||m<0||p>=o||m>=s||t[m*o+p]>0)return!0}return!1}build(e,t){let{head:n,s:r}=t;e.bytes=t.bytes;let i=(t,n,r=!1)=>{t.position.set(e.cx,0,e.cz),t.scale.setScalar(Yd),t.renderOrder=n,t.matrixAutoUpdate=!1,t.updateMatrix(),t.visible=!1,r&&(t.userData.cast=!0,t.userData.depth=ld),this.group.add(t),e.objs.push(t),t.updateMatrixWorld(!0)},a=(t,n)=>{t.onBeforeRender=(t,r,i,a,o)=>{o.uniforms?.uMaskLo&&(o.uniforms.uMaskLo.value=e[n]??0,o.uniformsNeedUpdate=!0)}},[s,c]=this.lift(e.kind,e.tx,e.ty),l=s+40,u=Math.hypot(e.kind===`f`||e.kind===`l`?2900:740,c);if(e.kind===`g`)r.bp&&i(new q(Zd(r.bp,r.ba,r.bi,u,void 0,l),this.mats.base),0),r.wp&&(i(new q(Zd(r.wp,r.wa,r.wi,u,void 0,l),this.mats.water),4),e.wet=Math.abs(this.height(e.cx,e.cz)-2)<6),r.op&&i(new q(Zd(r.op,r.oa,r.oi,u,void 0,l),this.mats.overlay),1),r.sp&&i(new q(Zd(r.sp,r.sa,r.si,u+500,void 0,l),this.mats.structure),6,!0);else if(e.kind===`f`){if(r.bp){let e=new q(Zd(r.bp,r.ba,r.bi,u,void 0,l),this.mats.far);a(e,`gmask`),i(e,0)}if(r.wp){let e=new q(Zd(r.wp,r.wa,r.wi,u,void 0,l),this.mats.waterFar);a(e,`gmask`),i(e,4)}if(r.op){let e=new q(Zd(r.op,r.oa,r.oi,u,void 0,l),this.mats.farov);a(e,`gmask`),i(e,1)}}else if(e.kind===`b`||e.kind===`m`){let t=new q(Zd(r.p,r.a,r.i,u+200,r.w,l),this.mats.bld);i(t,7,!0),e.kind===`b`&&r.k&&this.roofs(e,r.k,u,l),e.kind===`b`&&(e.info=r.info.slice(),e.names=n.names.map(o)),e.bmesh=t,e.dated=!1,this.yearOn&&this.dated(e)}else if(e.kind===`l`){let t=new q(Zd(r.p,r.a,r.i,u,void 0,l),this.mats.bldFar);a(t,`bmask`),i(t,7,!0),e.bmesh=t,e.dated=!1,this.yearOn&&this.dated(e)}else if(e.kind===`t`){if(r.t)for(let[t,n]of Object.entries(Id(r.t,r.k))){let[r,i]=t===`fir`?[Vd,Hd]:[Ed,Dd],a=this.treeGeo[t===`fall`?`ever`:t],o=new go,s=n.kind.length;for(let[e,t]of Object.entries(a[0].attributes))o.setAttribute(e,t);o.setAttribute(`inst`,Xd(new ki(n.inst,4,!0))),o.setAttribute(`kind`,Xd(new ki(n.kind,1))),o.instanceCount=s,o.boundingSphere=new Wr(new H(0,l-20,0),u);let c=new q(o,r);c.position.set(e.cx,0,e.cz),c.renderOrder=8,c.visible=!1,c.matrixAutoUpdate=!1,c.updateMatrix(),c.userData.cast=!0,c.userData.depth=i,c.userData.n=s,c.userData.shape=t,this.group.add(c),e.objs.push(c),c.updateMatrixWorld(!0)}if(r.l){let t=new Qr;t.setAttribute(`position`,Xd(new Rr(r.l,4,!0))),t.boundingSphere=new Wr(new H(0,(l-20)/Yd,0),u/Yd);let n=new ca(t,Ud);n.position.set(e.cx,0,e.cz),n.scale.setScalar(Yd),n.renderOrder=30,n.visible=!1,n.matrixAutoUpdate=!1,n.updateMatrix(),n.userData.lamp=!0,this.group.add(n),e.objs.push(n),n.updateMatrixWorld(!0)}}}get(e,t,n){let r=`${t}_${n}`;if(!this.have[e]?.has(r))return null;let i=e+r,a=this.tiles.get(i);if(!a){let r=e===`f`||e===`l`?4e3:1e3;a={key:i,kind:e,tx:t,ty:n,cx:t*r+r/2,cz:-(n*r+r/2),state:0,objs:[],used:0,bytes:0,wantT:0,fails:0},this.tiles.set(i,a)}return a}want(e,t){e&&(e.used=this.frame,e.wantT=t,e.state===0&&(e.state=1,this.queue.push(e)))}pump(){for(this.queue.length>1&&this.queue.sort((e,t)=>e.wantT-t.wantT);this.inflight<10&&this.queue.length;){let e=this.queue.shift();this.frame-e.used>90?e.state=0:(this.inflight++,this.decode(`/city/${e.kind}/${e.tx}_${e.ty}.bin?v=${this.version}`).then(t=>this.ready.push(()=>{this.build(e,t),e.state=2,this.built++})).catch(()=>{e.fails++,setTimeout(()=>{e.state=0},Math.min(3e4,1e3*2**e.fails))}).finally(()=>{this.inflight--}))}}show(e,t){if(e&&e.state===2)for(let n of e.objs)n.visible=t}roofs(e,t,n,r){let i=t.length/4;for(let e=i-1,n=7;e>0;e--){n=n*16807%0x7fffffff;let r=n%(e+1);for(let n=0;n<4;n++){let i=t[e*4+n];t[e*4+n]=t[r*4+n],t[r*4+n]=i}}let a=new go;for(let[e,t]of Object.entries(Jd.attributes))a.setAttribute(e,t);a.setAttribute(`inst`,Xd(new ki(t,4,!0))),a.instanceCount=i,a.boundingSphere=new Wr(new H(0,r,0),n+200);let o=new q(a,Kd);o.position.set(e.cx,0,e.cz),o.renderOrder=7,o.visible=!1,o.matrixAutoUpdate=!1,o.updateMatrix(),o.userData={cast:!0,depth:qd,n:i,kit:!0},this.group.add(o),e.objs.push(o),o.updateMatrixWorld(!0)}update(e,t,n,r=5){this.frame++;let i=performance.now()+r;for(;this.ready.length&&performance.now()<i;)this.ready.shift()();let a=Math.tan(e.fov*Math.PI/360)*2,o=this.quality,s=new Wr,c=3300*o/a,l=2100*o/a,u=6400*o/a,d=(o>=1?3500:2700)*o/a,f=850*o/a,p=110*o/a,m=900*o/a,h=!1;for(let e of this.tiles.values())if(e.state===2)for(let t of e.objs)t.visible=!1;let g=new Map,_=new Map;this.casters.length=0,this.lights.length=0;let v=e.position,y=0,b=this.meta.gx0/1e3,x=b+(this.meta.gw-1)/32,S=this.meta.gn0/1e3,C=S+(this.meta.gh-1)/32,w=Math.ceil(Math.min(u,v.distanceTo(n)*2.2)/1e3)+1,T=Math.floor(n.x/1e3),E=Math.floor(-n.z/1e3),D=Math.min(w,20);for(let e=Math.max(S,E-D);e<=Math.min(C-1,E+D);e++)for(let n=Math.max(b,T-D);n<=Math.min(x-1,T+D);n++){let r=n*1e3+500,i=-(e*1e3+500),[a,b]=this.lift(`g`,n,e),x=Math.max(1,Math.hypot(v.x-r,Math.max(0,v.y-a),v.z-i)-500);if(x>u)continue;s.center.set(r,a+60,i),s.radius=Math.hypot(800,b);let S=t.intersectsSphere(s);if(s.radius=Math.hypot(1500,b),!(S||t.intersectsSphere(s)))continue;let C=`${Math.floor(n/4)}_${Math.floor(e/4)}`,w=2**((e%4+4)%4*4+(n%4+4)%4),T=x+(S?0:1e5);if(x<c){let t=this.get(`g`,n,e);t&&(this.want(t,T),t.state===2?(S&&(this.show(t,!0),t.wet&&(h=!0)),g.set(C,(g.get(C)??0)+w)):S&&y++)}let E=x<l,D=E?this.get(`b`,n,e):null,O=this.get(`m`,n,e);this.want(D,T+50);let k=null;if(D&&D.state===2)k=D;else{if(this.want(O,T+20),O&&O.state===2)k=O;else if(E===!1){let t=this.tiles.get(`b${n}_${e}`);t?.state===2&&(k=t)}S&&(E?D:O&&!k)&&y++}if(k){k.used=this.frame,_.set(C,(_.get(C)??0)+w);for(let e of k.objs)e.userData.kit?x<m&&(e.visible=S,e.geometry.instanceCount=Math.round(e.userData.n*Math.min(1,1.5-x/m)),x<m*.45&&this.casters.push(e)):(e.visible=S,this.casters.push(e))}let A=this.tiles.get(`g${n}_${e}`);if(A?.state===2&&x<c)for(let e of A.objs)e.userData.cast&&this.casters.push(e);if(x<d&&this.showTrees){let t=this.get(`t`,n,e);if(this.want(t,T+400),t?.state===2)for(let e of t.objs)if(e.userData.lamp)e.visible=S&&Z.uLamps.value>.02,Z.uLamps.value>.02&&this.lights.push(e);else{e.visible=S;let t=e.geometry,n=e.userData.shape,r=this.treeGeo[n===`fall`?Z.uLeaf.value<.45?`bare`:`ever`:n][x<p?0:x<f*(n===`fir`?.55:1)?1:2].attributes;if(t.getAttribute(`position`)!==r.position)for(let e in r)t.setAttribute(e,r[e]);let i=Math.min(1,Math.max(.22,1.25-x/d));t.instanceCount=Math.round(e.userData.n*i*(.4+.6*Math.min(1,o))),x<d*.6&&this.casters.push(e)}}}for(let e of[`f`,`l`])for(let n of this.have[e]??[]){let[r,i]=n.split(`_`).map(Number),a=r*4e3+2e3,o=-(i*4e3+2e3),[c,l]=this.lift(e,r,i);s.center.set(a,c+60,o),s.radius=Math.hypot(3e3,l);let d=(e===`f`?g:_).get(n)??0;if(!t.intersectsSphere(s))continue;let f=Math.hypot(v.x-a,Math.max(0,v.y-c),v.z-o),p=this.get(e,r,i);if(this.want(p,f*.5+(e===`l`?3e3:0)),p.gmask=p.bmask=d,p.state===2&&d<65535)for(let t of p.objs)t.visible=!0,e===`l`&&f<u*1.6&&this.casters.push(t);else p.state!==2&&y++}if(this.loadedOnce&&o>=.7&&this.queue.length===0&&this.inflight<3)for(let e of[`f`,`l`]){let t=0;for(let n of this.have[e]){let[r,i]=n.split(`_`).map(Number),a=this.get(e,r,i);a.state===0&&t++<2?this.want(a,9e5):a.state!==0&&(a.used=this.frame)}}this.waterInView=h||this.seaInView(e),this.pending=y+this.ready.length,!this.loadedOnce&&y===0&&this.frame>5&&(this.loadedOnce=!0),this.pump(),this.frame%120==0&&this.evict(),this.sea.position.set(0,Z.uTide.value,0),Td.uKeep.value=1}evict(){let e=[...this.tiles.values()].filter(e=>e.state===2&&e.kind!==`f`&&e.kind!==`l`).sort((e,t)=>e.used-t.used),t=e.reduce((e,t)=>e+t.bytes,0),n=this.budget*Math.min(1,this.quality);for(let r of e){if(t<n||this.frame-r.used<240)break;t-=r.bytes;for(let e of r.objs)this.group.remove(e),e.geometry.dispose();r.objs=[],r.state=0,r.info=void 0}}yearOn=!1;yearMeta;yearHas=new Set;async yearSpan(){if(this.yearMeta===void 0){try{let e=await fetch(`/city/years/meta.json`,{priority:`low`});this.yearMeta=e.ok?await e.json():null}catch{this.yearMeta=null}for(let[e,t]of Object.entries(this.yearMeta?.tiles??{}))for(let n of t)this.yearHas.add(e+n)}return this.yearMeta?{from:this.yearMeta.from,to:this.yearMeta.to}:null}async showYear(e){if((e==null||await this.yearSpan())&&(Z.uYear.value=e??9999,!(e==null||this.yearOn))){this.yearOn=!0;for(let e of this.tiles.values())e.bmesh&&this.dated(e)}}async dated(e){let t=e.bmesh,n=`${e.tx}_${e.ty}`;if(t&&!e.dated&&this.yearHas.has(e.kind+n)){e.dated=!0;try{let r=await fetch(`/city/years/${e.kind}/${n}.bin?v=${this.yearMeta.v}`);if(!r.ok)return;let i=new Uint16Array(await r.arrayBuffer()),a=t.geometry.getAttribute(`pos4`)?.count??0,o=new Uint8Array(a*4),s=0;for(let e=0;e+1<i.length&&s<a;e+=2){let t=i[e+1],n=Math.min(a,s+i[e]);if(t)for(;s<n;s++)o[s*4]=t&255,o[s*4+1]=t>>8;else s=n}e.bmesh===t&&t.geometry.setAttribute(`yr4`,Xd(new Rr(o,4,!0)))}catch{e.dated=!1}}}pick(e){let t=null,n=1/0,r=null,i=1/0,a=e.origin,o=e.direction;for(let s of this.tiles.values()){if(!s.info||s.state!==2||this.frame-s.used>5)continue;let[c,l]=this.lift(s.kind,s.tx,s.ty),u=new Wr(new H(s.cx,c+60,s.cz),Math.hypot(820,l));if(!e.intersectsSphere(u))continue;let d=s.info;for(let e=0;e<d.length;e+=7){let c=s.cx+d[e]/4,l=s.cz-d[e+1]/4,u=s.cx+d[e+2]/4,f=s.cz-d[e+3]/4,p=d[e+4]/4,m=d[e+5]/4,h=u-c>250||f-l>250||l-f>250,g=0,_=h?i:n,v=(c-a.x)/o.x,y=(u-a.x)/o.x;g=Math.max(g,Math.min(v,y)),_=Math.min(_,Math.max(v,y)),v=(f-a.z)/o.z,y=(l-a.z)/o.z,g=Math.max(g,Math.min(v,y)),_=Math.min(_,Math.max(v,y)),v=(p-a.y)/o.y,y=(m-a.y)/o.y,g=Math.max(g,Math.min(v,y)),_=Math.min(_,Math.max(v,y)),h?g<=_&&g<i&&(i=g,r={id:`${s.key}:${e/7}`,name:s.names?.[d[e+6]]??``,x:(c+u)/2,z:(f+l)/2,base:p,top:m,box:[c,f,u,l],point:a.clone().addScaledVector(o,g)}):g<=_&&g<n&&(n=g,t={id:`${s.key}:${e/7}`,name:s.names?.[d[e+6]]??``,x:(c+u)/2,z:(f+l)/2,base:p,top:m,box:[c,f,u,l],point:a.clone().addScaledVector(o,g)})}}return t??r}ground(e,t=new H){if(e.direction.y>-.01)return null;let n=10;for(let r=0;r<5;r++){let r=(n-e.origin.y)/e.direction.y;t.copy(e.origin).addScaledVector(e.direction,r),n=Math.max(0,this.height(t.x,t.z))}return t}stats(){let e=0,t=0;for(let n of this.tiles.values())n.state===2&&(e++,t+=n.bytes);return{tiles:e,mb:Math.round(t/1e6),queue:this.queue.length,pending:this.pending}}},$d=_.inland?3:12,ef=_.inland?[s(_.bounds.west)+2e3,s(_.bounds.east)-2e3,t(_.bounds.north)-(_.look===`tehran`?25500:6e3),t(_.bounds.south)-2e3]:[-26e3,29e3,-27e3,25e3],tf=(e,t,n)=>Math.min(n,Math.max(t,e)),nf=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,rf=class{el;groundAt;h;cam=new mo(20,1,10,2e5);pose={x:900,z:-300,dist:6400,az:318,tilt:42};goal={...this.pose};focus=new H;focusY=10;follow=null;onUser=null;onFollowLost=null;fly=null;ptr=new Map;mode=null;grab=null;pinch=0;pinchAng=0;vel={x:0,z:0};moved=0;keys=new Set;drift=0;followBlend=0;constructor(e,t,n){this.el=e,this.groundAt=t,this.h=n,e.addEventListener(`pointerdown`,t=>{if(e.setPointerCapture(t.pointerId),this.ptr.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.moved=0,this.vel.x=this.vel.z=0,this.ptr.size===1)this.mode=t.button===2||t.ctrlKey||t.metaKey||t.altKey||t.shiftKey||t.button===1?`rot`:`pan`,this.grab=this.rayGround(t.clientX,t.clientY);else{this.mode=null;let[e,t]=[...this.ptr.values()];this.pinch=Math.hypot(e.x-t.x,e.y-t.y),this.pinchAng=Math.atan2(t.y-e.y,t.x-e.x)}}),e.addEventListener(`pointermove`,e=>{let t=this.ptr.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(this.moved+=Math.abs(n)+Math.abs(r),this.ptr.size===2){t.x=e.clientX,t.y=e.clientY;let[n,i]=[...this.ptr.values()],a=Math.hypot(n.x-i.x,n.y-i.y),o=Math.atan2(i.y-n.y,i.x-n.x);this.user(),this.pinch>0&&(this.goal.dist=tf(this.goal.dist*(this.pinch/Math.max(a,1)),220,13e4));let s=o-this.pinchAng;s>Math.PI&&(s-=2*Math.PI),s<-Math.PI&&(s+=2*Math.PI),this.goal.az-=s*180/Math.PI,this.goal.tilt=tf(this.goal.tilt+r*.06,$d,89),this.pinch=a,this.pinchAng=o}else if(!(this.moved<4)){if(t.x=e.clientX,t.y=e.clientY,this.mode===`rot`)this.user(!0),this.goal.az-=n*.28,this.goal.tilt=tf(this.goal.tilt+r*.2,$d,89);else if(this.mode===`pan`){this.user();let t=this.rayGround(e.clientX,e.clientY);if(t&&this.grab){let e=this.grab.x-t.x,n=this.grab.z-t.z;this.goal.x+=e,this.goal.z+=n,this.pose.x+=e,this.pose.z+=n,this.vel.x=this.vel.x*.6+e*.4,this.vel.z=this.vel.z*.6+n*.4,this.place()}else this.grab=t}}});let r=e=>{if(this.ptr.delete(e.pointerId)&&this.mode===`pan`&&this.moved>4&&(this.goal.x+=this.vel.x*7,this.goal.z+=this.vel.z*7),this.mode=null,this.ptr.size===1){let[e]=this.ptr.values();this.mode=`pan`,this.grab=this.rayGround(e.x,e.y)}};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.user(!0);let t=Math.exp(tf(e.deltaY*(e.deltaMode?18:1),-240,240)*(e.ctrlKey?.006:.0016)),n=tf(this.goal.dist*t,220,13e4),r=n/this.goal.dist;if(!this.follow){let t=this.rayGround(e.clientX,e.clientY);t&&t.distanceTo(this.focus)<this.goal.dist*1.5&&(this.goal.x+=(t.x-this.goal.x)*(1-r),this.goal.z+=(t.z-this.goal.z)*(1-r))}this.goal.dist=n},{passive:!1}),addEventListener(`keydown`,e=>{e.target.closest?.(`input,textarea`)||!e.metaKey&&!e.ctrlKey&&this.keys.add(e.key.toLowerCase())}),addEventListener(`keyup`,e=>this.keys.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>this.keys.clear())}get wasDrag(){return this.moved>6}user(e=!1){this.fly=null,this.drift=0,!e&&this.follow&&(this.follow=null,this.onFollowLost?.()),this.onUser?.()}ray(e,t){let n=this.el.getBoundingClientRect(),r=new V((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),i=new Lo;return i.setFromCamera(r,this.cam),i.ray}rayGround(e,t){return this.groundAt(this.ray(e,t),new H)}flyTo(e,t){let n={...this.pose},r={...this.goal,...e};r.az=n.az+((r.az-n.az)%360+540)%360-180;let i=Math.hypot(r.x-n.x,r.z-n.z),a=Math.max(0,i*1.1-Math.max(n.dist,r.dist))*.8;this.follow=null,this.fly={a:n,b:r,t:0,T:t??tf(.9+Math.log10(1+i/400)*.9,.9,4),hop:a},this.goal={...r}}startFollow(e){this.follow=e,this.fly=null,this.followBlend=0}snap(e){Object.assign(this.pose,e),Object.assign(this.goal,e),this.fly=null}place(){let e=this.pose,t=e.tilt*Math.PI/180,n=e.az*Math.PI/180;if(this.focus.set(e.x,this.focusY,e.z),this.cam.position.set(e.x-Math.sin(n)*Math.cos(t)*e.dist,this.focusY+Math.sin(t)*e.dist,e.z+Math.cos(n)*Math.cos(t)*e.dist),this.cam.up.set(0,1,0),_.inland){let t=this.cam.position,n=this.h(t.x,t.z)+25+e.dist*.01;t.y<n&&(t.y=n)}this.cam.lookAt(this.focus),this.cam.near=Math.max(8,e.dist*.12),this.cam.far=Math.max(16e3,e.dist*(e.tilt<25?9:5)+12e3,_.inland&&e.tilt<25?e.dist*3+75e3:0),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(!0)}update(e){let t=this.goal,n=this.pose;if(this.keys.size){let n=e=>this.keys.has(e),r=t.dist*.42*e,i=t.az*Math.PI/180,a=(n(`arrowup`)||n(`w`)?1:0)-(n(`arrowdown`)||n(`s`)?1:0),o=(n(`arrowright`)||n(`d`)?1:0)-(n(`arrowleft`)||n(`a`)?1:0);(a||o)&&(this.user(),t.x+=(Math.sin(i)*a+Math.cos(i)*o)*r,t.z+=(-Math.cos(i)*a+Math.sin(i)*o)*r);let s=+!!n(`q`)-!!n(`e`);s&&(this.user(!0),t.az+=s*55*e);let c=+!!n(`r`)-!!n(`f`);c&&(this.user(!0),t.tilt=tf(t.tilt+c*34*e,$d,89));let l=(n(`-`)||n(`_`)?1:0)-(n(`=`)||n(`+`)?1:0);l&&(this.user(!0),t.dist=tf(t.dist*Math.exp(l*e*1.4),220,13e4))}if(this.drift&&(t.az+=this.drift*e),this.fly){let r=this.fly;r.t=Math.min(1,r.t+e/r.T);let i=nf(r.t),a=(e,t)=>e+(t-e)*i;n.x=a(r.a.x,r.b.x),n.z=a(r.a.z,r.b.z),n.az=a(r.a.az,r.b.az),n.tilt=a(r.a.tilt,r.b.tilt),n.dist=Math.exp(a(Math.log(r.a.dist),Math.log(r.b.dist)))+Math.sin(r.t*Math.PI)**2*r.hop,r.t>=1?this.fly=null:Object.assign(t,r.b)}else{if(this.follow){let n=this.follow();n?(t.x=n.x,t.z=n.z,this.followBlend=Math.min(1,this.followBlend+e*.7)):(this.follow=null,this.onFollowLost?.())}t.x=tf(t.x,ef[0],ef[1]),t.z=tf(t.z,ef[2],ef[3]);let r=1-Math.exp(-e*9),i=this.follow?1-Math.exp(-e*(2+10*this.followBlend)):this.mode===`pan`?1:1-Math.exp(-e*6);n.x+=(t.x-n.x)*i,n.z+=(t.z-n.z)*i,n.dist*=Math.exp((Math.log(t.dist)-Math.log(n.dist))*r),n.az+=(t.az-n.az)*r,n.tilt+=(t.tilt-n.tilt)*r}let r=this.follow?.()?.y??Math.max(0,this.h(n.x,n.z));this.focusY+=(r-this.focusY)*(1-Math.exp(-e*4)),this.place()}resize(e,t){this.cam.aspect=e/t,this.place()}},af=_.look===`tehran`?`vec3(1.004,1.,.985)`:`vec3(1.025,1.,.965)`,of=_.look===`tehran`?`1.10`:`1.`,sf=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,cf=class{r;quad=new q(new ya(2,2));scene=new er;cam=new ho(-1,1,1,-1,0,1);rt;refl;ao;ao2;ldr;mips=[];ups=[];edges=null;edgeK=0;edgeFailed=!1;mEdge=null;ldr2=null;aoOn=!0;bloomOn=!0;reflOn=!0;dof=1;dofMax=1;samples=4;sharp=.5;w=1;h=1;ow=1;oh=1;mDown=this.mat(`uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 vUv;
    void main(){ vec3 c=vec3(0.); float w=0.;
      for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ vec3 s=texture2D(t,vUv+vec2(x,y)*px).rgb; float k=(x==0?2.:1.)*(y==0?2.:1.);
        if(first>.5){ s=min(s,vec3(16.)); k/=1.+dot(s,vec3(.3)); } c+=s*k; w+=k; }
      gl_FragColor=vec4(c/w,1.); }`,{t:null,px:new V,first:0});mUp=this.mat(`uniform sampler2D t,b; uniform vec2 px; varying vec2 vUv;
    void main(){ vec3 c=vec3(0.); float w=0.; for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ float k=(x==0?2.:1.)*(y==0?2.:1.); c+=texture2D(t,vUv+vec2(x,y)*px).rgb*k; w+=k; }
      gl_FragColor=vec4(texture2D(b,vUv).rgb+c/w,1.); }`,{t:null,b:null,px:new V});mAo=this.mat(`precision highp float; uniform highp sampler2D d; uniform vec2 px; uniform mat4 ip; uniform float rad; varying vec2 vUv;
    vec3 vp(vec2 u){ u=(floor(u/px+.25)+.5)*px; float z=texture2D(d,u).r; vec4 p=ip*vec4(vec3(u,z)*2.-1.,1.); return p.xyz/p.w; }
    void main(){ float z=texture2D(d,vUv).r; if(z>=.99999){ gl_FragColor=vec4(1.); return; }
      vec3 P=vp(vUv), r=vp(vUv+vec2(px.x,0.))-P, l=P-vp(vUv-vec2(px.x,0.)), u=vp(vUv+vec2(0.,px.y))-P, b=P-vp(vUv-vec2(0.,px.y));
      vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l, abs(u.z)<abs(b.z)?u:b));
      float a=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283, occ=0., sr=clamp(rad/(-P.z)*.9/px.y,3.,64.);
      for(int i=0;i<10;i++){ float t=(float(i)+.5)/10., an=a+float(i)*2.39996; vec3 v=vp(vUv+vec2(cos(an),sin(an))*sr*sqrt(t)*px)-P; float L=length(v);
        occ+=max(0.,dot(N,v/max(L,1e-3))-.07)*smoothstep(1.,0.,L/(rad*2.4)); }
      gl_FragColor=vec4(vec3(clamp(1.-occ/10.*2.6,0.,1.)),1.); }`,{d:null,px:new V,ip:new vn,rad:20});mBlur=this.mat(`uniform sampler2D t; uniform highp sampler2D d; uniform vec2 px; uniform float near,far; varying vec2 vUv;
    float lz(float z){ return near*far/(far-z*(far-near)); }
    void main(){ float c=0.,w=0.,z0=lz(texture2D(d,vUv+px*.12).r);
      for(int x=-2;x<=1;x++) for(int y=-2;y<=1;y++){ vec2 u=vUv+(vec2(x,y)+.5)*px; float k=exp(-abs(lz(texture2D(d,u+px*.12).r)-z0)/(z0*.006)); c+=texture2D(t,u).r*k; w+=k; }
      gl_FragColor=vec4(vec3(c/max(w,1e-4)),1.); }`,{t:null,d:null,px:new V,near:1,far:2});mGrade=this.mat(`precision highp float; uniform sampler2D t,a,b,m1,m2; uniform highp sampler2D d; uniform float bloom,aoK,night,soft,dof,time,expo,near,far,foc,flash; varying vec2 vUv;
    float lz(float z){ return near*far/(far-z*(far-near)); }
    vec3 agx(vec3 v){
      const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
      const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
      v=M*v; v=clamp((log2(max(v,1e-10))+12.47393)/16.5,0.,1.); vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
      // look: a firmer toe by day for clarity, a gentler one at night so the dark keeps its colour
      float l=dot(v,vec3(.2126,.7152,.0722)); v=pow(max(v,0.),vec3(mix(1.44,1.27,soft))); v=l+(v-l)*mix(1.34*${of},1.42,night); return I*clamp(v,0.,1.); }
    void main(){ vec2 p=vUv-.5; float z=lz(texture2D(d,vUv).r); vec3 c=texture2D(t,vUv).rgb;
      float ao=mix(1.,texture2D(a,vUv).r,aoK); c*=vec3(ao,ao*.985+.015,ao*.96+.04);
      float df=dof*.8*smoothstep(.22,.74,abs(z-foc)/foc*1.6+abs(p.y)*.3-.10);
      if(df>.01){ vec3 bl=mix(c,texture2D(m1,vUv).rgb,smoothstep(0.,.55,df)); c=mix(bl,texture2D(m2,vUv).rgb,smoothstep(.55,1.2,df)); }
      c+=texture2D(b,vUv).rgb*bloom; c*=expo; c+=flash*vec3(.05,.055,.07);
      c*=1.-dot(p*vec2(.9,1.),p*vec2(.9,1.))*.36; c=agx(c); c=mix(c,c*${af}+vec3(0.,.002,.005),1.-night*.6);
      float n=fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453); gl_FragColor=vec4(clamp(c,0.,1.)+(n-.5)*.009,1.); }`,{t:null,a:null,b:null,m1:null,m2:null,d:null,bloom:.05,aoK:1,night:0,soft:0,dof:1,time:0,expo:1,near:1,far:2,foc:1,flash:0});mFinal=this.mat(`precision highp float; uniform sampler2D t; uniform vec2 px; uniform float sharp; varying vec2 vUv;
    void main(){ vec3 c=texture2D(t,vUv).rgb, n=texture2D(t,vUv+vec2(0.,px.y)).rgb, s=texture2D(t,vUv-vec2(0.,px.y)).rgb, e=texture2D(t,vUv+vec2(px.x,0.)).rgb, w=texture2D(t,vUv-vec2(px.x,0.)).rgb;
      vec3 mn=min(c,min(min(n,s),min(e,w))), mx=max(c,max(max(n,s),max(e,w)));
      vec3 k=sqrt(clamp(min(mn,1.-mx)/max(mx,vec3(1e-4)),0.,1.))*(-1./mix(8.,5.,sharp));
      gl_FragColor=vec4((c+(n+s+e+w)*k)/(1.+4.*k),1.); }`,{t:null,px:new V,sharp:.5});constructor(e){this.r=e,this.quad.frustumCulled=!1,this.scene.add(this.quad)}mat(e,t){return new J({vertexShader:sf,fragmentShader:e,uniforms:Object.fromEntries(Object.entries(t).map(([e,t])=>[e,{value:t}])),depthTest:!1,depthWrite:!1,toneMapped:!1})}size(e,t,n,r){this.w=e,this.h=t,this.ow=n,this.oh=r;for(let e of[this.rt,this.refl,this.ao,this.ao2,this.ldr,this.ldr2,...this.mips,...this.ups])e?.dispose();this.ldr2=null;let i=(e,t,n={})=>new hn(Math.max(1,e|0),Math.max(1,t|0),{type:ne,depthBuffer:!1,...n});this.rt=i(e,t,{depthBuffer:!0,samples:this.samples}),this.rt.depthTexture=new fa(e,t,ee),this.refl=i(e/2,t/2,{depthBuffer:!0}),this.refl.texture.minFilter=this.refl.texture.magFilter=T,this.ao=i(e/2,t/2,{type:O}),this.ao2=i(e/2,t/2,{type:O}),this.ldr=i(e,t,{type:O}),this.mips=[],this.ups=[];let a=e/2,o=t/2;for(let e=0;e<6&&a>8&&o>8;e++,a/=2,o/=2)this.mips.push(i(a,o)),this.ups.push(i(a,o))}dropEdges(){this.ldr2?.dispose(),this.ldr2=null}drawEdges(e,t,n,r){let i=!this.mEdge;this.mEdge??=this.mat(`precision highp float; uniform sampler2D t; uniform highp sampler2D d; uniform vec2 px,tf; uniform vec3 line,back; uniform float near,far,foc,k,keep,time; varying vec2 vUv;
      float lz(float z){ return near*far/(far-z*(far-near)); }
      vec3 vp(vec2 u){ float z=lz(texture2D(d,u).r); return vec3((u*2.-1.)*tf*z,-z); }
      float bend(vec3 a,vec3 b){ return 1.-abs(dot(normalize(a),normalize(b))); }
      
      float edge(vec2 u,vec2 o){ vec3 P=vp(u); float m=-P.z*tf.y*2.*o.y; vec3 r=vp(u+vec2(o.x,0.))-P, l=P-vp(u-vec2(o.x,0.)), a=vp(u+vec2(0.,o.y))-P, b=P-vp(u-vec2(0.,o.y));
        float weak=mix(.7,.07,smoothstep(.4,2.4,m)); return smoothstep(.012,.09,max(bend(r,l),bend(a,b)))*mix(weak,1.,smoothstep(1.5,9.,max(length(r-l),length(a-b))/m)); }
      void main(){ vec3 c=texture2D(t,vUv).rgb; float z=lz(texture2D(d,vUv).r);
        float e=edge(vUv,px), halo=edge(vUv,px*2.6);
        
        float reach=1.-.93*smoothstep(foc*1.05,foc*2.6,z), close=1.-smoothstep(foc*.7,foc*1.5,z), lum=dot(c,vec3(.2126,.7152,.0722));
        vec3 w=back+line*((e+halo*.3*close)*reach+pow(lum,2.)*keep); w+=vec3(.5,.18,.45)*e*reach*close*.5;
        
        float n=fract(sin(dot(vec2(floor(vUv.y*140.),floor(time*26.)),vec2(12.9898,78.233)))*43758.5453);
        gl_FragColor=vec4(mix(c,min(w,vec3(1.)),clamp(k*1.7-n*.7,0.,1.)),1.); }`,{t:null,d:null,px:new V,tf:new V,line:new H,back:new H,near:1,far:2,foc:1,k:0,keep:0,time:0}),this.ldr2??=new hn(this.w,this.h,{type:O,depthBuffer:!1});let a=this.mEdge.uniforms,o=Math.tan(e.fov*Math.PI/360);if(a.t.value=this.ldr.texture,a.d.value=this.rt.depthTexture,a.px.value.set(1/this.w,1/this.h),a.tf.value.set(o*e.aspect,o),a.line.value.fromArray(t.line),a.back.value.fromArray(t.back),a.keep.value=t.keep,a.near.value=e.near,a.far.value=e.far,a.foc.value=r,a.k.value=this.edgeK,a.time.value=n%1e3,this.pass(this.mEdge,this.ldr2),i){let e=this.r.properties.get(this.mEdge)?.currentProgram?.diagnostics;if(e&&!e.runnable)throw Error(`shader did not compile`)}return this.ldr2}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}render(e,t,n){let r=this.r;r.setRenderTarget(this.rt),r.clear(),r.render(e,t);let i=this.rt.depthTexture;if(this.aoOn){let e=this.mAo.uniforms;e.d.value=i,e.px.value.set(1/this.w,1/this.h),e.ip.value.copy(t.projectionMatrixInverse),e.rad.value=Math.min(90,10+n.dist*.0035),this.pass(this.mAo,this.ao),e=this.mBlur.uniforms,e.t.value=this.ao.texture,e.d.value=i,e.px.value.set(2/this.w,2/this.h),e.near.value=t.near,e.far.value=t.far,this.pass(this.mBlur,this.ao2)}let a=this.rt;this.mips.forEach((e,t)=>{let n=this.mDown.uniforms;n.t.value=a.texture,n.px.value.set(1/a.width,1/a.height),n.first.value=+(t===0),this.pass(this.mDown,e),a=e});let o=this.mips[this.mips.length-1];for(let e=this.mips.length-2;e>=0;e--){let t=this.mUp.uniforms;t.t.value=o.texture,t.b.value=this.mips[e].texture,t.px.value.set(1/o.width,1/o.height),this.pass(this.mUp,this.ups[e]),o=this.ups[e]}let s=this.mGrade.uniforms;s.t.value=this.rt.texture,s.d.value=i,s.a.value=this.ao2.texture,s.b.value=o.texture,s.m1.value=this.mips[0].texture,s.m2.value=(this.mips[1]??this.mips[0]).texture,s.bloom.value=this.bloomOn?.012+.03*n.night:0,s.aoK.value=this.aoOn?1-.4*n.night:0,s.night.value=n.night,s.soft.value=Math.max(n.night,n.soft),s.dof.value=this.dof*this.dofMax,s.time.value=n.time,s.expo.value=n.expo,s.near.value=t.near,s.far.value=t.far,s.foc.value=n.dist,s.flash.value=n.flash,this.pass(this.mGrade,this.ldr);let c=this.ldr;if(this.edgeK>0&&this.edges)try{c=this.drawEdges(t,this.edges,n.time,n.dist)}catch(e){console.warn(`edge stage off:`,e),this.edges=null,this.edgeK=0,this.edgeFailed=!0}let l=this.mFinal.uniforms;l.t.value=c.texture,l.px.value.set(1/this.w,1/this.h),l.sharp.value=this.sharp,this.pass(this.mFinal,null)}},lf={default:{id:`default`,edges:null,overlay:!1,mono:!1},wireframe:{id:`wireframe`,edges:{line:[.2,1,.42],back:[0,.016,.006],keep:.22},overlay:!0,mono:!0}},uf={in:.7,out:.45},df=class extends Error{},ff=class{canvas;r;scene=new er;city=new Qd;rig;post;sCam=new ho(-1,1,1,-1,1,2);sRT;sScene=new er;onFrame=[];casters=[];fps=60;frameMs=16;night=0;soft=0;exposure=1;time=0;tier=`high`;gpu=``;scale=1;auto=!0;slow=0;fast=0;ceiling=3;settle=0;rCam=new mo;get quality(){return this.tier}flash=0;paused=!1;frustum=new Vi;mode=`default`;onMode=[];modeK=0;modeTick=this.onFrame.push(e=>this.fadeMode(e));setMode(e){try{let t=lf[e];if(!t)throw Error(`unknown mode `+e);t.edges&&(this.post.edges=t.edges,this.post.edgeFailed=!1),this.mode=e}catch(e){console.warn(`display mode:`,e),this.mode=`default`}let t=lf[this.mode];for(let e of this.onMode)try{e(t)}catch{}return t}fadeMode(e){if(this.post.edgeFailed){this.post.edgeFailed=!1,this.modeK=0,this.mode!=="default"&&this.setMode(`default`);return}let t=+!!lf[this.mode].edges;this.modeK!==t&&(this.modeK=t?Math.min(1,this.modeK+e/uf.in):Math.max(0,this.modeK-e/uf.out),this.post.edgeK=this.modeK,this.modeK===0&&this.post.dropEdges())}constructor(e,t=!1){this.canvas=e,this.r=new au({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1,depth:!1}),this.r.autoClear=!1,this.r.outputColorSpace=it,this.r.toneMapping=0,this.r.info.autoReset=!1,this.r.sortObjects=!0;let n=this.r.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`);if(this.gpu=String(n.getParameter(r?r.UNMASKED_RENDERER_WEBGL:n.RENDERER)??``),l(this.gpu)===`software`&&!t)throw this.r.dispose(),new df(this.gpu);this.post=new cf(this.r),Z.uNoise.value=du(),this.rig=new rf(e,(e,t)=>this.city.ground(e,t),(e,t)=>this.city.heightData?this.city.height(e,t):5),this.scene.add(this.city.group),this.scene.matrixAutoUpdate=!1;let i=new q(new ya(2,2),new J({uniforms:{...Z,ip:{value:new vn}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec3 vD; uniform mat4 ip; void main(){ vec4 a=ip*vec4(position.xy,1.,1.); vD=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }`,fragmentShader:`precision highp float; varying vec3 vD; uniform vec3 uHorizon,uZenith,uFogCol,uSunDir,uSunCol,uMoonDir; uniform float uNight,uMoon,uCloud; float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);} void main(){ vec3 d=normalize(vD); vec3 c=mix(uFogCol,mix(uHorizon,uZenith,1.-exp(-max(d.y,0.)*4.)),smoothstep(-.02,.10,d.y)); float s=max(dot(d,uSunDir),0.); c+=uSunCol*(pow(s,1800.)*8.+pow(s,24.)*.12)*(1.-uCloud*.8); vec3 q=floor(d*420.); float st=step(.9975,h(q)); c+=st*uNight*(1.-uCloud)*.5*smoothstep(0.,.2,d.y); c+=vec3(.8,.85,1.)*smoothstep(.99985,.9999,dot(d,uMoonDir))*uNight*2.*uMoon; gl_FragColor=vec4(c,1.); }`}));i.frustumCulled=!1,i.renderOrder=-100,i.onBeforeRender=(e,t,n)=>{i.material.uniforms.ip.value.multiplyMatrices(n.matrixWorld,n.projectionMatrixInverse)},this.scene.add(i),addEventListener(`resize`,()=>this.resize()),new ResizeObserver(()=>this.resize()).observe(e.parentElement)}setShadow(e){this.sRT?.dispose(),this.sRT=new hn(e,e,{depthBuffer:!0});let t=new fa(e,e,ee);t.compareFunction=515,t.minFilter=t.magFilter=T,this.sRT.depthTexture=t,Z.uShadowMap.value=t,Z.uShadowTexel.value=1/e,this.r.setRenderTarget(this.sRT),this.r.clear(),this.r.setRenderTarget(null)}setQuality(e){this.auto=e===`auto`;let t=e===`auto`?l(this.gpu):e;this.ceiling=3,this.apply(t===`software`?`mini`:t)}apply(e){let t=f[e];this.tier=e,this.post.aoOn=t.ao,this.post.reflOn=t.refl,this.post.dofMax=t.dof,this.city.quality=t.city,this.city.budget=t.budget,Td.uA2C.value=+!!t.samples,this.sRT?.width!==t.shadow&&this.setShadow(t.shadow),this.scale=1,this.slow=this.fast=0,this.settle=performance.now()+2500,this.sDirty=!0,this.resize()}pxBudget=null;resize(){let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight),r=f[this.tier],i=Math.min(devicePixelRatio,r.dpr),a=Math.round(t*i),o=Math.round(n*i),s=Math.min(1,Math.sqrt((this.pxBudget??r.maxPx)/(a*o)))*this.scale,c=Math.max(2,Math.round(a*s)),l=Math.max(2,Math.round(o*s));this.post.samples=r.samples>2&&c*l>33e5?2:r.samples,this.r.setPixelRatio(i),this.r.setSize(t,n,!1),this.post.sharp=s<.99?.75:.4,this.post.size(c,l,a,o),this.rig.resize(t,n),Z.uPx.value=2*Math.tan(this.rig.cam.fov*Math.PI/360)/l,Z.uRes.value.set(c,l),Z.uReflTex.value=this.post.refl.texture}diag(){return`${this.gpu.replace(/^ANGLE \((.*)\)$/,`$1`).replace(/ \(0x[0-9A-Fa-f]+\)/g,``).replace(/Direct3D11 vs_\S+ ps_\S+,?\s*/,`D3D11 `).slice(0,90)} · ${this.tier}${this.auto?` (auto)`:``} · ${this.post.w}×${this.post.h} → ${this.post.ow}×${this.post.oh} · ${Math.round(this.fps)} fps`}get mpp(){return this.rig.pose.dist*2*Math.tan(this.rig.cam.fov*Math.PI/360)/this.canvas.clientHeight}sDirty=!0;sKey=``;sAge=0;rTick=0;shadow(){let e=(Z.uSunCol.value.x+Z.uSunCol.value.y)*.5>.06;if(Z.uShadowOn.value=+!!e,!e)return;let t=this.rig.pose,n=Z.uSunDir.value,r=`${Math.round(t.x/(t.dist*.02))},${Math.round(t.z/(t.dist*.02))},${Math.round(Math.log(t.dist)*30)},${Math.round(t.az/3)},${Math.round(t.tilt/3)},${n.x.toFixed(3)},${n.y.toFixed(3)},${this.city.casters.length},${this.city.built}`;if(r===this.sKey&&!this.sDirty&&++this.sAge<24)return;this.sKey=r,this.sDirty=!1,this.sAge=0;let i=Math.min(Math.max(420,t.dist*.44),14e3)*Math.max(1,this.rig.cam.aspect*.62),a=this.sCam,o=this.rig.focus,s=t.az*Math.PI/180,c=Math.cos(t.tilt*Math.PI/180)*i*.3,l=o.x+Math.sin(s)*c,u=o.z-Math.cos(s)*c;a.left=a.bottom=-i,a.right=a.top=i,a.near=10,a.far=i*6+4e3;let d=Math.round(Math.max(0,this.city.height(o.x,o.z))/20)*20;a.position.set(l+n.x*(i*3+1e3),d+n.y*(i*3+1e3),u+n.z*(i*3+1e3)),a.up.set(0,1,0),a.lookAt(l,d,u),a.updateMatrixWorld(!0),a.updateProjectionMatrix();let f=2*i/this.sRT.width,p=new H(0,0,0).applyMatrix4(a.matrixWorldInverse),m=p.x-Math.round(p.x/f)*f,h=p.y-Math.round(p.y/f)*f,g=new H().setFromMatrixColumn(a.matrixWorld,0),_=new H().setFromMatrixColumn(a.matrixWorld,1);a.position.addScaledVector(g,m).addScaledVector(_,h),a.updateMatrixWorld(!0),Z.uShadowMat.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Z.uShadowWorld.value=f,this.drawList([...this.city.casters,...this.casters.filter(e=>e.visible)],a,this.sRT,!0)}drawList(e,t,n,r){let i=[];for(let t of e)i.push([t,t.material,t.visible]),r&&(t.material=t.userData.depth??ld),t.visible=!0;this.sScene.children=e,this.sScene.matrixWorldAutoUpdate=!1,this.r.setRenderTarget(n),this.r.clear(),this.r.render(this.sScene,t),this.sScene.children=[];for(let[e,t,n]of i)e.material=t,e.visible=n}reflect(){let e=this.post.reflOn&&this.rig.pose.dist<3e4&&this.city.waterInView;if(Z.uReflOn.value=+!!e,!e||++this.rTick%2)return;let t=this.rig.cam,n=this.rCam,r=Z.uTide.value;n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld.set(1,0,0,0,0,-1,0,2*r,0,0,1,0,0,0,0,1).multiply(t.matrixWorld),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrix.set(1,0,0,0,0,-1,0,0,0,0,1,0,0,0,0,1).multiply(t.projectionMatrix),n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let i=new Set,a=[...this.city.casters,...this.city.lights,...this.casters.filter(e=>e.visible)].filter(e=>!e.userData.n&&!i.has(e)&&i.add(e)),o=this.r.getClearColor(new G),s=this.r.getClearAlpha();this.r.setClearColor(0,0),Z.uRefl.value=1,this.drawList(a,n,this.post.refl,!1),Z.uRefl.value=0,this.r.setClearColor(o,s)}frame(e,t){this.time+=e,Z.uTime.value=this.time%3600,this.r.info.reset(),this.rig.update(e);let n=this.rig.cam;this.frustum.setFromProjectionMatrix(new vn().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),Z.uFocusDist.value=this.rig.pose.dist,this.city.update(n,this.frustum,this.rig.focus);for(let n of this.onFrame)n(e,t);this.shadow(),this.reflect(),this.post.render(this.scene,n,{night:this.night,soft:this.soft,dist:this.rig.pose.dist,time:t/1e3,expo:this.exposure,flash:this.flash})}manual=!1;start(){let e=performance.now(),t=0,n=0,r=()=>{if(requestAnimationFrame(r),document.hidden||this.manual){e=performance.now(),t=n=0;return}let i=performance.now(),a=i-e;e=i;let o=Math.min(.1,a/1e3);t+=a,n++,t>500&&(this.fps=n*1e3/t,this.frameMs=t/n,t=0,n=0,this.adapt(i)),this.frame(o,i)};r()}cap=1;capUntil=0;raisedAt=0;dire=0;adapt(e){if(!this.auto||e<this.settle||this.city.pending>6)return;let t=f[this.tier],n=h.indexOf(this.tier);this.frameMs>20?(this.slow+=this.frameMs>45?2:1,this.fast=0):this.frameMs<17.6?(this.fast++,this.slow=Math.max(0,this.slow-1)):(this.slow=Math.max(0,this.slow-1),this.fast=0),e>this.capUntil&&(this.cap=1),this.slow>=5?(this.slow=0,e-this.raisedAt<9e3&&(this.cap=this.scale-.1,this.capUntil=e+18e4),this.scale>t.minScale+.01?(this.scale=Math.max(t.minScale,this.scale-.1),this.settle=e+1500,this.resize()):n>0&&this.frameMs>36&&++this.dire>=3&&(this.dire=0,this.ceiling=n-1,this.apply(h[n-1]))):this.fast>=24&&(this.fast=0,this.dire=0,this.scale<Math.min(1,this.cap)-.01?(this.scale=Math.min(1,this.scale+.1),this.raisedAt=e,this.settle=e+1500,this.resize()):this.scale>=.99&&n<this.ceiling&&this.apply(h[n+1]))}},pf=Math.PI/180;function mf(e,t=v.lat,n=v.lon){let r=e/864e5-10957.5,i=(357.529+.98560028*r)*pf,a=(280.459+.98564736*r+1.915*Math.sin(i)+.02*Math.sin(2*i))*pf,o=(23.439-36e-8*r)*pf,s=((18.697374558+24.06570982441908*r)*15+n)*pf,c=(e,n)=>{let r=s-e,i=t*pf,a=Math.asin(Math.sin(i)*Math.sin(n)+Math.cos(i)*Math.cos(n)*Math.cos(r)),o=Math.atan2(-Math.sin(r),Math.tan(n)*Math.cos(i)-Math.sin(i)*Math.cos(r));return{alt:a/pf,az:(o/pf%360+360)%360}},l=(e,t)=>[Math.atan2(Math.sin(e)*Math.cos(o)-Math.tan(t)*Math.sin(o),Math.cos(e)),Math.asin(Math.sin(t)*Math.cos(o)+Math.cos(t)*Math.sin(o)*Math.sin(e))],u=218.316+13.176396*r,d=(134.963+13.064993*r)*pf,f=(93.272+13.22935*r)*pf,p=(u+6.289*Math.sin(d))*pf,m=5.128*Math.sin(f)*pf,h=(p-a)/(2*Math.PI)%1;return h<0&&(h+=1),{sun:c(...l(a,0)),moon:c(...l(p,m)),phase:h,illum:(1-Math.cos(h*2*Math.PI))/2}}var hf=(e,t,n)=>n.set(Math.cos(e*pf)*Math.sin(t*pf),Math.sin(e*pf),-Math.cos(e*pf)*Math.cos(t*pf)),gf=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},_f=[{a:-20,sun:[0,0,0],sky:[.014,.021,.042],gnd:[.016,.014,.016],hor:[.02,.026,.046],zen:[.004,.008,.02]},{a:-11,sun:[0,0,0],sky:[.024,.035,.07],gnd:[.024,.023,.032],hor:[.06,.064,.115],zen:[.012,.022,.058]},{a:-5,sun:[.1,.055,.07],sky:[.085,.115,.215],gnd:[.05,.043,.055],hor:[.46,.27,.25],zen:[.05,.09,.22]},{a:-.5,sun:[2.1,.86,.36],sky:[.12,.165,.3],gnd:[.12,.085,.075],hor:[.95,.5,.3],zen:[.11,.2,.44]},{a:4,sun:[4.2,2.05,.92],sky:[.185,.235,.295],gnd:[.185,.135,.1],hor:[.98,.7,.49],zen:[.22,.36,.58]},{a:12,sun:[3.5,2.45,1.55],sky:[.31,.37,.46],gnd:[.22,.19,.17],hor:[.9,.8,.68],zen:[.28,.47,.7]},{a:28,sun:[2.95,2.48,1.92],sky:[.38,.46,.56],gnd:[.27,.245,.215],hor:[.8,.85,.88],zen:[.28,.51,.77]},{a:60,sun:[2.7,2.46,2.1],sky:[.45,.55,.66],gnd:[.3,.28,.25],hor:[.78,.86,.92],zen:[.26,.5,.78]}];function vf(e,t,n){let{sun:r,moon:i,illum:a,phase:o}=mf(e),s=r.alt,c=0;for(;c<_f.length-2&&_f[c+1].a<s;)c++;let l=_f[c],u=_f[c+1],d=Math.min(1,Math.max(0,(s-l.a)/(u.a-l.a))),f=e=>l[e].map((t,n)=>t+(u[e][n]-t)*d),p=Math.min(1,t.cloud??.25),m=gf(.55,1,p),h=Math.max(m,Math.min(1,(t.precipMmH??0)*.35)),g=f(`sun`),_=f(`sky`),v=f(`gnd`),y=f(`hor`),b=f(`zen`),x=gf(-4,10,s),S=e=>e[0]*.3+e[1]*.59+e[2]*.11,C=(e,t,n=1)=>{let r=S(e);return e.map((e,i)=>(e+(r*[.96,1,1.05][i]-e)*t)*n)};hf(Math.max(s,3.2),r.az,Z.uSunDir.value);let w=1-h*.86;Z.uSunCol.value.fromArray(C(g,h*.8,w));let T=1+h*.5*x;Z.uSkyCol.value.fromArray(C(_,h*.75,T)),Z.uGndCol.value.fromArray(C(v,h*.6,1+h*.25)),Z.uHorizon.value.fromArray(C(y,h*.85,1-h*.2)),Z.uZenith.value.fromArray(C(b,h*.85,1+h*.2*x));let E=.34*gf(9,1,s)*gf(-12,-4,s),D=C(y,h*.8+.1,.92-h*.12).map((e,t)=>e*(.72-E)+b[t]*(.28+E));Z.uFogCol.value.fromArray(D);let O=t.visibilityM??16e3;Z.uHaze.value=Math.min(.9,gf(9e3,400,O)*.85+(t.wx===`fog`?.15:0)),Z.uFogDen.value=16e-6+gf(12e3,500,O)*22e-5+h*8e-6,hf(i.alt,i.az,Z.uMoonDir.value),Z.uMoon.value=gf(-2,12,i.alt)*a*(1-h*.9)*(1-x);let k=gf(3.5,-3.5,s+(h>.6?-2.5:0));Z.uLamps.value=k,Z.uNight.value=gf(0,-10,s),Z.uCloud.value=p,Z.uLeaf.value=n.leaf,Z.uAutumn.value=n.autumn,Z.uSpring.value=n.spring,Z.uGrass.value=n.grass,Z.uSnow.value=n.snow,Z.uWet.value=n.wet,Z.uWave.value=Math.min(1,(t.windMps??3)/13);let A=((t.windDir??230)+180)*pf;return Z.uWind.value.set(Math.sin(A),-Math.cos(A)),{alt:s,night:Z.uNight.value,sunAlt:s,phase:o}}function yf(e,t=_.seasons??`north`){if(t===`evergreen`)return{leaf:1,autumn:0,spring:0,grass:1};let n=new Date(e),r=(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())-Date.UTC(n.getUTCFullYear(),0,1))/864e5+1;t===`south`&&(r=(r+182)%365+1);let i=gf(108,140,r),a=1-gf(298,332,r);return{leaf:Math.max(0,Math.min(i,a)),autumn:gf(262,292,r),spring:gf(104,118,r)*(1-gf(125,148,r)),grass:Math.min(gf(88,122,r),1-gf(305,345,r)*.85)}}var bf=class{en;fall;clouds=[];radar;rain=0;snow=0;fm;lightning=0;next=0;cloudsOn=!0;constructor(e){this.en=e;let t=9e3,n=new go,r=new ya(1,1);n.index=r.index,n.setAttribute(`position`,r.getAttribute(`position`));let i=new Float32Array(t*4);for(let e=0;e<i.length;e++)i[e]=Math.random();n.setAttribute(`seed`,new ki(i,4)),n.instanceCount=t,this.fm=new J({transparent:!0,depthWrite:!1,uniforms:{...Z,uRain:{value:0},uSnowF:{value:0},uC:{value:new H},uR:{value:1e3},uRt:{value:new H},uUp:{value:new H}},vertexShader:uu+`attribute vec4 seed; uniform float uRain,uSnowF,uR; uniform vec2 uWind; uniform vec3 uC,uRt,uUp; varying vec2 vU; varying float vA; varying float vS; void main(){ float isS=step(seed.w,uSnowF/max(uSnowF+uRain,.001)); float amt=max(uRain,uSnowF); vS=isS; float sp=mix(.55,.11,isS); float t=fract(seed.y-uTime*sp*(.85+.3*seed.w)); vec3 p=vec3(seed.x-.5,t,seed.z-.5); p.xz+=uWind*(1.-t)*mix(.10,.16,isS); p.x+=isS*sin(uTime*.9+seed.w*40.)*.012; vec3 base=floor(uC/(2.*uR))*0.; p.xz=fract(p.xz+.5-uC.xz/(2.*uR))-.5; p*=vec3(2.*uR,uR*.9,2.*uR); vec3 w=p+vec3(uC.x,0.,uC.z); vec3 dir=normalize(mix(vec3(uWind.x*.18,-1.,uWind.y*.18),uUp*-1.,isS)); vec3 side=normalize(cross(dir,normalize(cameraPosition-w))); float L=mix(uR*.030,uR*.0034,isS),W=mix(uR*.0007,uR*.0034,isS); vec3 v=w+dir*position.y*L+side*position.x*W; vU=position.xy*2.; vA=step(seed.x*.999+.0005,amt)*smoothstep(0.,.08,t)*smoothstep(1.,.85,t); gl_Position=projectionMatrix*viewMatrix*vec4(v,1.); }`,fragmentShader:lu+`varying vec2 vU; varying float vA,vS; void main(){ float a=mix(1.-abs(vU.x),smoothstep(1.,.1,length(vU)),vS)*vA; vec3 c=mix(vec3(.72,.78,.86),vec3(.96,.97,1.),vS)*(uSkyCol*1.5+uSunCol*.12+vec3(1.,.8,.6)*uLamps*.10); gl_FragColor=vec4(c,a*mix(.34,.85,vS)); }`}),this.fall=new q(n,this.fm),this.fall.frustumCulled=!1,this.fall.renderOrder=70,e.scene.add(this.fall);for(let t=0;t<5;t++){let n=new q(new ya(16e4,16e4).rotateX(-Math.PI/2),new J({transparent:!0,depthWrite:!1,side:2,uniforms:{...Z,uK:{value:t/4},uVis:{value:0}},vertexShader:`varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:lu+`varying vec3 vW; uniform float uK,uVis; void main(){ float c=cloudAt(vW.xz); float d=noise(vW.xz*.00042+uCloudOff*5.)*.5+noise(vW.xz*.0011+uCloudOff*8.)*.3; float a=smoothstep(uK*.55+.12,uK*.55+.62,c*.95+d*.42-.22); float l=mix(.62,1.05,uK); vec3 col=(uSunCol*.30*max(uSunDir.y+.12,0.)+uSkyCol*.85+vec3(1.,.7,.45)*uLamps*.015)*l; float ctr=smoothstep(uFocusDist*.12,uFocusDist*.42,distance(vW.xz,cameraPosition.xz+normalize(vW.xz-cameraPosition.xz+1e-3)*0.)); gl_FragColor=vec4(col,a*uVis*.34); }`}));n.position.y=1500+t*130,n.frustumCulled=!1,n.renderOrder=55+t,e.scene.add(n),this.clouds.push(n)}this.radar=new q(new ya(1,1).rotateX(-Math.PI/2),new J({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{t:{value:null}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D t; varying vec2 vUv; void main(){ vec4 c=texture2D(t,vUv); gl_FragColor=vec4(c.rgb*.9,c.a*.5); }`})),this.radar.visible=!1,this.radar.renderOrder=48,this.radar.frustumCulled=!1,e.scene.add(this.radar)}update(e,t){let n=this.en.rig.pose,r=this.en.rig.focus,i=this.fm.uniforms,a=Math.min(Math.max(n.dist*.3,180),2600),o=1-Math.min(1,Math.max(0,(n.dist-14e3)/22e3)),s=1-Math.exp(-e);i.uRain.value+=(this.rain*o-i.uRain.value)*s,i.uSnowF.value+=(this.snow*o-i.uSnowF.value)*s,this.fall.visible=i.uRain.value+i.uSnowF.value>.01,i.uR.value=a,i.uC.value.copy(r),i.uUp.value.setFromMatrixColumn(this.en.rig.cam.matrixWorld,1),this.fall.geometry.instanceCount=f[this.en.tier].drops;let c=Math.min(18,t.windMps??4)*55e-6*2.2;Z.uCloudOff.value.x-=Z.uWind.value.x*c*e,Z.uCloudOff.value.y-=Z.uWind.value.y*c*e;let l=this.cloudsOn?Math.min(1,Math.max(0,(n.dist-12e3)/26e3)):0;for(let e of this.clouds)e.visible=l>.01&&Z.uCloud.value>.04,e.material.uniforms.uVis.value=l;this.lightning>0&&performance.now()>this.next&&(this.next=performance.now()+(3e3+Math.random()*14e3)/this.lightning,this.en.flash=1),this.en.flash*=Math.exp(-e*9),Z.uFlash.value=this.en.flash*.35}},xf=class{p=[];n=[];c=[];g=[];tri(e,t,n,r,i,a){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]],l=Math.hypot(c[0],c[1],c[2])||1;for(let o of[e,t,n])this.p.push(...o),this.n.push(c[0]/l,c[1]/l,c[2]/l),this.c.push(...r,i),this.g.push(a)}quad(e,t,n,r,i,a=0,o=0){return this.tri(e,t,n,i,a,o),this.tri(e,n,r,i,a,o),this}box(e,t,n,r,i,a,o,s={}){let c=new G(o),l=[c.r,c.g,c.b],{tint:u=0,glow:d=0,tx:f=0,tz:p=0,dz:m=0}=s,h=r/2,g=a/2,_=[e-h,t,n-g],v=[e+h,t,n-g],y=[e+h,t,n+g],b=[e-h,t,n+g],x=[e-h+f,t+i,n-g+p+m],S=[e+h-f,t+i,n-g+p+m],C=[e+h-f,t+i,n+g-p+m],w=[e-h+f,t+i,n+g-p+m];return this.quad(x,w,C,S,l,u,d),this.quad(_,x,S,v,l,u,d),this.quad(v,S,C,y,l,u,d),this.quad(y,C,w,b,l,u,d),this.quad(b,w,x,_,l,u,d),this}tube(e,t,n,r,i={}){for(let a=0;a<t.length-1;a++)for(let o=0;o<n;o++){let s=(t,r)=>{let i=r/n*Math.PI*2;return[e+Math.sin(i)*t[1],t[2]+Math.cos(i)*t[1]*(t[3]??1),t[0]]},c=new G(typeof r==`string`?r:r(a,o));this.quad(s(t[a],o),s(t[a+1],o),s(t[a+1],o+1),s(t[a],o+1),[c.r,c.g,c.b],typeof i.tint==`function`?i.tint(a,o):i.tint??0,i.glow?.(a,o)??0)}return this}flat(e,t,n,r=0){let i=new G(n),a=[i.r,i.g,i.b];for(let n=1;n<e.length-1;n++){this.tri(e[0],e[n+1],e[n],a,r,0);let i=e=>[e[0],e[1]-t,e[2]];this.tri(i(e[0]),i(e[n]),i(e[n+1]),a,r,0)}return this}fin(e,t,n=0){let r=new G(t),i=[r.r,r.g,r.b];for(let t=1;t<e.length-1;t++)this.tri(e[0],e[t],e[t+1],i,n,0),this.tri(e[0],e[t+1],e[t],i,n,0);return this}build(){let e=new Qr;return e.setAttribute(`position`,new K(this.p,3)),e.setAttribute(`normal`,new K(this.n,3)),e.setAttribute(`col`,new K(this.c,4)),e.setAttribute(`glow`,new K(this.g,1)),e.computeBoundingBox(),e}},Sf=`#20262c`,Cf=`#2b2d30`,wf=`#f1efe9`;function Tf(e,t,n,r,i,a=`#8d9194`){let o=new xf;o.box(0,.3,0,t*.8,.8,e*.94,Cf),o.box(0,1,0,t,n-1.25,e,r,{tint:i===`full`?.85:0}),o.box(0,n-.25,0,t,.45,e,a,{tx:.45,tz:.2}),o.box(0,n*.5,0,t+.06,n*.24,e*.95,Sf,{glow:1}),i===`stripe`&&o.box(0,1.15,0,t+.08,.5,e*.995,`#ffffff`,{tint:1}),o.box(0,n*.46,-e/2-.04,t*.8,n*.3,.1,Sf),o.box(-t*.3,1.2,-e/2-.06,.4,.3,.14,`#fff`,{glow:2}).box(t*.3,1.2,-e/2-.06,.4,.3,.14,`#fff`,{glow:2}),o.box(-t*.3,1.2,e/2+.06,.4,.3,.14,`#a00`,{glow:3}).box(t*.3,1.2,e/2+.06,.4,.3,.14,`#a00`,{glow:3});for(let r of[-.28,0,.28])o.box(0,n+.12,r*e,t*.5,.28,e*.12,`#73777a`);return o}function Ef(e,t,n){let r=new xf,i=t?[[-e*.21,e*.56],[e*.295,e*.39]]:[[0,e]];t&&r.box(0,.6,e*.085,2.3,2.4,1.2,`#333`);for(let[e,t]of i)r.box(0,.25,e,2.45,.75,t*.98,Cf),r.box(0,.7,e,2.55,2.25,t,wf,{tint:0}),r.box(0,.75,e,2.6,.62,t*1.002,`#ffffff`,{tint:n}),r.box(0,1.55,e,2.6,.95,t*.96,Sf,{glow:1}),r.box(0,2.95,e,2.4,.22,t*.94,`#ffffff`,{tint:n*.8,tx:.15}),r.box(0,3.15,e+t*.12,1.5,.28,t*.2,`#8a8d8f`);r.box(0,1.35,-e/2-.03,2.3,1.35,.08,Sf),r.box(0,2.6,-e/2-.05,1.7,.28,.08,`#f5a623`,{glow:1});for(let t of[-.9,.9])r.box(t,.75,-e/2-.05,.35,.25,.1,`#fff`,{glow:2}).box(t,.9,e/2+.05,.3,.35,.1,`#a00`,{glow:3});return r}function Df(e,t,n,r,i={}){let a=new xf,o=n+1.2;a.tube(0,[[-e/2,n*.08,o-n*.18],[-e*.47,n*.55,o-n*.08],[-e*.42,n*.88,o],[-e*.36,n,o],[e*.22,n,o],[e*.38,n*.62,o+n*.25],[e/2,n*.12,o+n*.55]],10,(e,t)=>e===1&&(t===0||t===9)?Sf:t>=4&&t<=5?`#c9cdd0`:wf,{tint:e=>e>=5?.9:0,glow:(e,t)=>+((t===2||t===7)&&e>=2&&e<=4)});let s=e*.17,c=s*.3,l=t*.23,u=-e*.1;for(let d of[-1,1]){a.flat(d>0?[[0,o-n*.5,u],[0,o-n*.5,u+s],[d*t/2,o+n*.15,u+l+c],[d*t/2,o+n*.15,u+l]]:[[0,o-n*.5,u],[d*t/2,o+n*.15,u+l],[d*t/2,o+n*.15,u+l+c],[0,o-n*.5,u+s]],n*.14,`#cdd1d4`),a.box(d*t/2,o+n*.1,u+l+c*.4,.5,.5,.8,`#fff`,{glow:d<0?4:5});let f=i.tTail?o+n*3.1:o+n*.5,p=t*.17,m=e*.37;if(a.flat(d>0?[[0,f,m],[0,f,m+s*.5],[d*p,f,m+s*.7],[d*p,f,m+s*.45]]:[[0,f,m],[d*p,f,m+s*.45],[d*p,f,m+s*.7],[0,f,m+s*.5]],n*.1,`#cdd1d4`),i.tProp)a.tube(d*t*.2,[[u-2.2,.15,o+n*.2],[u-1.6,n*.42,o+n*.2],[u+s*.5,n*.36,o+n*.2]],8,`#d9dcde`),a.tube(d*t*.2,[[u-1.9,1.9,o+n*.2],[u-1.85,.1,o+n*.2]],10,`#7c8084`);else if(i.tTail)a.tube(d*n*1.5,[[e*.2,n*.4,o+n*.5],[e*.26,n*.48,o+n*.5],[e*.36,n*.3,o+n*.5]],8,`#d4d7d9`,{tint:.4});else for(let i=0;i<r/2;i++){let r=d*t*(.17+i*.13),s=u+l*(.36+i*.26)-e*.03;a.tube(r,[[s-n*.95,n*.5,o-n*.85],[s-n*.5,n*.58,o-n*.85],[s+n*.6,n*.46,o-n*.85],[s+n*1.1,n*.2,o-n*.85]],9,`#d9dcdf`,{tint:.35})}}return a.fin([[0,o+n*.5,e*.28],[0,o+n*3.3,e*.44],[0,o+n*3.3,e*.5],[0,o+n*.6,e*.45]],wf,1),a.box(0,o-n-.15,0,.5,.3,.8,`#f33`,{glow:6}).box(0,o+n,-e*.05,.4,.3,.6,`#fff`,{glow:6}),a.box(0,o-n*.3,-e*.49,n*.5,.3,.4,`#fff`,{glow:2}),i.hump&&a.box(0,o+n*.55,-e*.3,n*1.2,n*.75,e*.26,wf,{tx:n*.3,tz:2.5}),a}function Of(e,t,n,r,i,a=0,o=.28){let s=new G(i),c=[s.r,s.g,s.b],l=t/2,u=[];for(let e=0;e<=6;e++){let i=e/6;u.push([n/2*Math.sqrt(1-(1-i)**2),r*(1+.28*(1-i)**2),-t/2+i*t*o])}u.push([n/2,r,l]);for(let n=0;n<u.length-1;n++){let[r,i]=[u[n],u[n+1]],s=e=>[e[0]*.8,-1.5,e[2]+(e[2]<-t/2+t*o?t*.02:0)];e.quad(r,i,s(i),s(r),c,a);let l=e=>[-e[0],e[1],e[2]];e.quad(l(i),l(r),l(s(r)),l(s(i)),c,a),e.quad(r,l(r),l(i),i,[.42,.38,.33],0)}e.quad([n/2,r,l],[-n/2,r,l],[-n*.4,-1.5,l],[n*.4,-1.5,l],c,a)}function kf(){let e=new xf;for(let t of[-2.9,2.9])e.box(t,-1,0,2,2.6,30,`#1f3d63`,{tz:.6});return e.box(0,1.2,.5,8.6,.7,29,`#e9e7e0`,{tz:-.4}),e.box(0,1.9,1.5,7.8,2.5,22,`#f3f1ea`,{tint:0}),e.box(0,2.5,1.5,7.9,1.1,20.5,Sf,{glow:1}),e.box(0,4.4,3,6.8,.3,18,`#ffffff`,{tint:1}),e.box(0,4.7,-3.2,5.2,2.1,6,`#f3f1ea`,{tz:.5,tx:.2}),e.box(0,5.3,-3.4,5.3,1,5.6,Sf,{glow:1}),e.box(0,6.8,-2.5,.25,3,.25,`#ddd`).box(0,9.6,-2.5,.5,.4,.5,`#fff`,{glow:6}),e.box(-4.2,2.6,-10,.4,.4,.6,`#f00`,{glow:4}).box(4.2,2.6,-10,.4,.4,.6,`#0f0`,{glow:5}),e}function Af(){let e=new xf;Of(e,100,15,5,`#27374a`,.5);let t=[`#9a4434`,`#35627f`,`#c08a3a`,`#4b7256`,`#7d8387`,`#a8a294`,`#5d3f55`],n=0;for(let r=-34;r<34;r+=6.2)for(let i=-5.2;i<=5.3;i+=2.6){let a=2+n*7%4;for(let o=0;o<a;o++)e.box(i,5+o*1.35,r,2.4,1.25,5.6,t[(n*5+o*3)%t.length]);n++}return e.box(0,5,40,13,12,5,`#efeadf`).box(0,14,39.6,14.5,1.6,5,Sf,{glow:7}),e.box(0,17,41,2.6,4,2.6,`#27374a`,{tint:1}),e.box(0,8,-46,.4,4,.4,`#ddd`).box(0,12,-46,.8,.8,.8,`#fff`,{glow:6}),e}function jf(){let e=new xf;Of(e,100,16,5,`#5c2b26`,.4),e.box(0,5.3,-6,13,.6,72,`#7c4a3d`),e.box(0,5.9,-6,1.2,1,70,`#8d8d86`);for(let t=-38;t<28;t+=11)e.box(0,5.8,t,11,.5,.7,`#8d8d86`);return e.box(0,5,38,13.5,10,8,`#efeadf`).box(0,12.6,37.4,15,1.6,8,Sf,{glow:7}),e.box(0,15,41,2.6,3.4,2.6,`#333`,{tint:.7}),e.box(0,6,-44,.4,5,.4,`#ddd`).box(0,11,-44,.8,.8,.8,`#fff`,{glow:6}),e}function Mf(){let e=new xf;Of(e,100,13,5,`#f4f3ee`);for(let t=0;t<6;t++)e.box(0,5+t*1.9,2+t*.6,12.2-t*.25,1.9,80-t*3.5,`#f7f5ef`),e.box(0,5.6+t*1.9,2+t*.6,12.4-t*.25,.75,78-t*3.5,Sf,{glow:7});return e.box(0,16.4,18,4,4.6,7,`#2f5d8c`,{tint:1,tz:1}),e.box(0,16.4,-20,8,.4,26,`#5fb2c2`),e}function Nf(){let e=new xf;return Of(e,28,10,3.2,`#23262b`,.2),e.box(0,3.2,0,7,3,12,`#a33f2c`,{tint:.5}).box(0,6.2,-2,5,2.8,5.5,`#efe9dc`).box(0,7,-2,5.1,1.1,5.2,Sf,{glow:1}).box(0,6,4,2,4,2,`#23262b`),e.box(0,9,-1,.3,4,.3,`#ddd`).box(0,13,-1,.6,.6,.6,`#fff`,{glow:6}),e}function Pf(){let e=new xf;return Of(e,14,4,1.3,`#f2efe6`),e.box(0,1.3,1,2.4,.8,5,`#d8c9a8`),e.box(0,1.3,-.6,.25,17,.25,`#ddd`),e.fin([[.05,2.6,0],[.05,17.5,-.4],[.5,2.6,6.2]],`#f7f4ea`,0),e.fin([[-.05,16,-.8],[-.4,1.8,-6.4],[-.1,2.2,-.8]],`#f1ede0`,.25),e}function Ff(){let e=new xf;return Of(e,20,6,2,`#f0ede4`,.35),e.box(0,2,1,4.2,2.2,8,`#f4f1e9`).box(0,2.7,.8,4.3,.9,7.6,Sf,{glow:1}).box(0,4.2,1.6,3,1.2,4,`#e6e2d6`),e.box(0,5.4,1,.2,2.2,.2,`#ddd`).box(0,7.5,1,.5,.5,.5,`#fff`,{glow:6}),e}function If(){let e=new xf;Of(e,24,7,2.6,`#2d5f6e`,.3),e.box(0,2.6,-4,4.6,3.4,6,`#efe9dc`).box(0,4.2,-4.2,4.7,1.1,5.7,Sf,{glow:1});for(let t of[-2.4,2.4])e.box(t,2.6,6,.3,8,.3,`#c9b27a`);return e.box(0,10.2,6,5.2,.3,.3,`#c9b27a`),e.box(0,6,-4,.25,6,.25,`#ddd`).box(0,12,-4,.6,.6,.6,`#fff`,{glow:6}),e}function Lf(){let e=new xf;e.tube(0,[[-5,.2,2],[-4,1.1,2.1],[-1.5,1.5,2.4],[1.5,1.3,2.5],[3,.5,2.9],[8,.18,3.2]],8,e=>e===1?Sf:`#e7e4dc`,{tint:e=>e>2?.8:.2}),e.fin([[0,3.1,6.8],[0,4.8,8],[0,4.8,8.6],[0,2.8,8.2]],`#ddd`,1),e.box(0,3.8,0,.4,.8,.4,Cf),e.box(0,4.5,0,.35,.1,13.5,`#50555a`).box(0,4.5,0,13.5,.1,.35,`#50555a`);for(let t of[-1.1,1.1])e.box(t,.2,-.5,.2,.2,5.5,Cf).box(t,.3,-1.5,.15,.9,.15,Cf).box(t,.3,1,.15,.9,.15,Cf);return e.box(0,1.1,0,.5,.3,.5,`#f33`,{glow:6}),e}function Rf(){let e=new xf;e.tube(0,[[-4,.25,1.4],[-3.6,.6,1.5],[-1,.75,1.8],[1,.55,1.8],[4.2,.14,1.9]],7,wf,{tint:e=>e>1?.5:0});for(let t of[-1,1])e.flat(t>0?[[0,2.5,-1.3],[0,2.5,.3],[5.4,2.7,.2],[5.4,2.7,-1]]:[[0,2.5,-1.3],[-5.4,2.7,-1],[-5.4,2.7,.2],[0,2.5,.3]],.15,`#e8e6df`);return e.flat([[-1.7,2,3.4],[-1.7,2,4.2],[1.7,2,4.2],[1.7,2,3.4]],.1,`#e8e6df`),e.fin([[0,1.9,3],[0,3.4,4],[0,3.4,4.4],[0,1.9,4.3]],wf,1),e.box(0,1.35,-4.1,1.9,.1,.1,Cf),e.box(0,2.8,0,.3,.2,.3,`#f33`,{glow:6}),e}var zf=Object.fromEntries(Object.entries({subway:[Tf(20,3,3.7,`#c9cccd`,`stripe`),20],trolley:[Tf(21,2.65,3.6,`#ffffff`,`full`,`#dfe0dc`),21],coach:[Tf(25.5,3.1,4.7,`#b4b8ba`,`stripe`),25.5],loco:[(()=>{let e=new xf;e.box(0,.4,0,2.7,1,17.5,Cf),e.box(0,1.3,.8,3.05,3.1,16,`#b9b6c2`,{tint:.55}),e.box(0,1.3,-8.2,3.05,2.4,2.4,`#80276C`,{tint:.6,tz:.5,dz:.5}),e.box(0,3,-7.2,2.8,.9,1.2,Sf),e.box(0,4.4,2,1.8,.4,8,`#6f6f73`);for(let t of[-.9,.9])e.box(t,1.6,-9.4,.4,.3,.2,`#fff`,{glow:2});return e})(),18.5],bus:[Ef(12.2,!1,1),12.2],artic:[Ef(18.3,!0,1),18.3],shuttle:[Ef(8,!1,.9),8],ferry:[kf(),30],narrow:[Df(39,35,1.95,2),39],wide:[Df(64,60,3,2),64],quad:[Df(71,66,3.1,4,{hump:!0}),71],regional:[Df(32,27,1.4,2,{tTail:!0}),32],prop:[Df(22,27,1.2,2,{tProp:!0}),22],bizjet:[Df(20,19,1.05,2,{tTail:!0}),20],ga:[Rf(),9],heli:[Lf(),13],container:[Af(),100],tanker:[jf(),100],cruise:[Mf(),100],tug:[Nf(),28],sail:[Pf(),14],boat:[Ff(),20],fishing:[If(),24]}).map(([e,[t,n]])=>[e,{geo:t.build(),len:n}])),Bf=uu+`attribute vec4 col; attribute float glow; attribute vec3 iTint; attribute vec2 iState; varying vec3 vW; varying vec3 vN; varying vec4 vC; varying float vG; varying vec3 vT; varying vec2 vS;
void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(instanceMatrix)*normal); vC=col; vG=glow; vT=iTint; vS=iState; gl_Position=projectionMatrix*viewMatrix*w; }`,Vf=lu+`varying vec3 vW; varying vec3 vN; varying vec4 vC; varying float vG; varying vec3 vT; varying vec2 vS; uniform float uGhost;
void main(){ vec3 N=normalize(vN); vec3 alb=mix(vC.rgb,vC.rgb*vT,vC.a); float g=floor(vG+.5); vec3 c=lit(alb,N,vW,mix(.7,1.,N.y*.5+.5)); vec3 V=normalize(cameraPosition-vW); vec3 R=reflect(-V,N); c+=sky(vec3(R.x,abs(R.y),R.z))*(g==1.?.28:.05)*pow(1.-max(dot(N,V),0.),2.)+uSunCol*pow(max(dot(R,uSunDir),0.),40.)*.12;
  c+=vT*vC.a*.10*(uSkyCol+.05); float L=uLamps; if(g==1.) c+=vec3(1.,.80,.50)*L*1.35; else if(g==7.) c+=vec3(1.,.78,.48)*L*1.5; else if(g==2.) c+=vec3(1.,.95,.82)*(L*7.+.25); else if(g==3.) c+=vec3(1.,.05,.02)*(L*3.+.1); else if(g==4.) c+=vec3(1.,.05,.04)*(L*6.+.3); else if(g==5.) c+=vec3(.1,1.,.3)*(L*5.+.3); else if(g==6.){ float s=smoothstep(.9,1.,sin(uTime*5.+vS.x*40.)); c+=vec3(1.,.9,.85)*s*(L*14.+2.); }
  c+=alb*L*.10*vC.a*vT; c+=(vec3(1.,.90,.62)*.9+c*.25)*vS.y*pow(1.-max(dot(N,V),0.),2.2);
  if(uGhost>.5){ float f=pow(1.-max(dot(N,V),0.),1.4); gl_FragColor=vec4(vT*(.40+.7*f)*(1.+uLamps*.35+uXray*1.4),(.26+.4*f)*(1.+uXray)); return; }
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.); }`,Hf=new J({uniforms:{...Z,uGhost:{value:0}},vertexShader:Bf,fragmentShader:Vf}),Uf=new J({uniforms:{...Z,uGhost:{value:1}},vertexShader:Bf,fragmentShader:Vf,transparent:!0,depthTest:!1,depthWrite:!1,blending:1}),Wf=new J({vertexShader:`void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`void main(){}`,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:2}),Gf=class{geo;ghost;parent;reg;mesh;n=0;tint;state;cap;constructor(e,t,n,r,i=32){this.geo=e,this.ghost=t,this.parent=n,this.reg=r,this.cap=i,this.mesh=null,this.tint=null,this.state=null,this.make()}make(){let e=new Qr;for(let t of[`position`,`normal`,`col`,`glow`])e.setAttribute(t,this.geo.getAttribute(t));this.tint=new ki(new Float32Array(this.cap*3),3),this.state=new ki(new Float32Array(this.cap*2),2),e.setAttribute(`iTint`,this.tint),e.setAttribute(`iState`,this.state);let t=new Li(e,this.ghost?Uf:Hf,this.cap);t.frustumCulled=!1,t.renderOrder=this.ghost?40:10,t.instanceMatrix.setUsage(lt),t.userData.depth=Wf,t.matrixAutoUpdate=!1,this.mesh&&(t.instanceMatrix.array.set(this.mesh.instanceMatrix.array),this.parent.remove(this.mesh),this.mesh.dispose()),this.mesh=t,this.parent.add(t),this.ghost||this.reg(t)}add(e,t,n,r){if(this.n>=this.cap){let e=this.tint.array.slice(0),t=this.state.array.slice(0);this.cap*=2,this.make(),this.tint.array.set(e),this.state.array.set(t)}e.toArray(this.mesh.instanceMatrix.array,this.n*16);let i=this.n++;this.tint.setXYZ(i,t.r,t.g,t.b),this.state.setXY(i,n,r)}flush(){let e=this.mesh;if(e.count=this.n,e.visible=this.n>0,this.n)for(let t of[e.instanceMatrix,this.tint,this.state])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0;this.n=0}},Kf=class{p;dir;closed;s;len;n;constructor(e,t=-1,n=!1){this.p=e,this.dir=t,this.closed=n,this.n=e.length/4,this.s=new Float32Array(this.n);for(let t=1;t<this.n;t++)this.s[t]=this.s[t-1]+Math.hypot(e[t*4]-e[t*4-4],e[t*4+1]-e[t*4-3]);this.len=this.s[this.n-1]}at(e,t){e=Math.min(this.len,Math.max(0,e));let n=0,r=this.n-1;for(;r-n>1;){let t=n+r>>1;this.s[t]<=e?n=t:r=t}let i=this.s[r]-this.s[n]||1,a=(e-this.s[n])/i,o=this.p,s=n*4,c=r*4;return t.x=o[s]+(o[c]-o[s])*a,t.z=o[s+1]+(o[c+1]-o[s+1])*a,t.y=o[s+2]<0&&o[s+2]===-1||o[c+2]===-1?-1:o[s+2]+(o[c+2]-o[s+2])*a,t.tx=(o[c]-o[s])/i,t.tz=(o[c+1]-o[s+1])/i,t.u=a<.5?o[s+3]:o[c+3],t}project(e,t,n=-1){let r=1/0,i=0,a=this.p;for(let o=0;o<this.n-1;o++){let s=a[o*4],c=a[o*4+1],l=a[o*4+4]-s,u=a[o*4+5]-c,d=l*l+u*u||1,f=Math.min(1,Math.max(0,((e-s)*l+(t-c)*u)/d)),p=s+l*f-e,m=c+u*f-t,h=this.s[o]+Math.sqrt(d)*f,g=p*p+m*m;n>=0&&(g+=Math.min(400,Math.abs(h-n))*4),g<r&&(r=g,i=h)}return[i,Math.sqrt(r)]}},qf=new Set([`aircraft`,`helicopter`,`vessel`]),Jf=/^(B76|B77|B78|A33|A34|A35|A30|A31[0]|MD11|DC10|B74|A38|IL96)/,Yf=/^(E1[0-9]|E7|E9[0]|CRJ|E45|E135|E145|E170|E75)/,Xf=/^(DH8|AT[4-7]|DHC|SF34|C402|TECN|P212|PC12|C208|B190|BE[129]|SW4|JS|E120)/,Zf=/^(GL|CL[36]|C25|C5[0-9]|C6[0-9]|C7[0-9]|LJ|F2T|F9|FA|E5|H25|G[A1-9]|GA|ASTR|BE40|HDJT|PRM|PC24|SF50|EA50)/;function Qf(e=``,t=``){return/^B74|A38|A34/.test(e)?`quad`:Jf.test(e)||t===`A5`?`wide`:Yf.test(e)?`regional`:Xf.test(e)?`prop`:Zf.test(e)?`bizjet`:t===`A7`||/^(H60|EC|AS3|B40|B06|R44|R22|S76|A109|A139|B429)/.test(e)?`heli`:t===`A1`||/^(C1|P28|SR2|DA|BE3|M20|PA|C82)/.test(e)?`ga`:t===`A2`?`bizjet`:`narrow`}var $f=_.datumM==null?0:(_.airport?.groundM??_.datumM)-_.datumM,ep=(_.datumM??0)+$f,tp=e=>{let t=e-ep;return $f+(t<250?t:250+(t-250)*.22)},np=[[/^JBU/,`#1b4f9c`],[/^DAL|^EDV/,`#a3132f`],[/^AAL|^RPA|^ENY|^JIA|^PDT/,`#2f66a8`],[/^UAL/,`#12418c`],[/^SWA/,`#e0a526`],[/^NKS/,`#e5c419`],[/^FFT/,`#2c7a4b`],[/^KAP/,`#2a6ca0`],[/^BAW/,`#1f3c7d`],[/^DLH/,`#1b2f5f`],[/^AFR/,`#2a3f8f`],[/^EIN/,`#1d8a6b`],[/^ICE/,`#173a72`],[/^UAE/,`#b4232c`],[/^QTR/,`#6b2140`],[/^THY/,`#b3202b`],[/^FDX/,`#5b2c86`],[/^UPS/,`#5c3b1e`],[/^ACA|^JZA/,`#b3202b`],[/^VIR/,`#a8182f`],[/^KLM/,`#2f9fd0`],[/^TAP/,`#2e8a4e`],[/^SAS/,`#23357a`],[/^IBE/,`#c8872a`],[/^HAL/,`#5b2a7a`],[/^ASA/,`#1d4f72`]],rp=class{en;tracks=new Map;rail={};bus={};group=new Kn;batch=new Map;hidden=new Set;selected=null;hover=null;trails=!0;xray=0;playback=1;lines=new Kn;dots;dotN=0;trailMesh;wake;wakeN=0;visible=[];show=()=>!0;stationsY=new Map;M=new vn;Q=new Yt;E=new On(0,0,0,`YXZ`);V=new H;S=new H;o={x:0,y:0,z:0,tx:0,tz:0,u:0};constructor(e){this.en=e,this.group.matrixAutoUpdate=!1,e.scene.add(this.group);let t=new Qr;for(let[e,n]of[[`position`,3],[`col`,4]]){let r=new Rr(new Float32Array(3e3*n),n);r.setUsage(lt),t.setAttribute(e,r)}this.dots=new ca(t,new J({transparent:!0,depthWrite:!1,depthTest:!0,uniforms:{...Z},vertexShader:`attribute vec4 col; varying vec4 vC; void main(){ vC=col; vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_Position.z-=.0006*gl_Position.w; gl_PointSize=8.; }`,fragmentShader:`precision highp float; uniform float uLamps; varying vec4 vC; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=length(p); if(d>1.) discard; float a=smoothstep(1.,.6,d); float r=smoothstep(.62,.5,d); vec3 c=mix(vec3(.98,.97,.94),vC.rgb,r); gl_FragColor=vec4(c*(1.+uLamps*1.6*r),a*vC.a); }`})),this.dots.frustumCulled=!1,this.dots.renderOrder=45,this.group.add(this.dots);let n=new Qr;for(let[e,t]of[[`position`,3],[`col`,4]]){let r=new Rr(new Float32Array(4e4*t),t);r.setUsage(lt),n.setAttribute(e,r)}this.trailMesh=new na(n,new J({transparent:!0,depthWrite:!1,uniforms:{...Z},vertexShader:`attribute vec4 col; varying vec4 vC; void main(){ vC=col; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`precision highp float; uniform float uLamps; varying vec4 vC; void main(){ gl_FragColor=vec4(vC.rgb*(1.+uLamps*.8),vC.a); }`})),this.trailMesh.frustumCulled=!1,this.trailMesh.renderOrder=44,this.group.add(this.trailMesh);let r=new ya(1,1);r.rotateX(-Math.PI/2),r.translate(0,0,.5),this.wake=new Li(r,new J({transparent:!0,depthWrite:!1,uniforms:{...Z},vertexShader:`varying vec2 vU; varying vec3 vW; void main(){ vU=vec2(position.x*2.,position.z); vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z-=.0002*gl_Position.w; }`,fragmentShader:lu+`varying vec2 vU; varying vec3 vW; void main(){ float x=abs(vU.x),t=vU.y; float arm=exp(-pow((x-.12-t*.8)/(.05+t*.12),2.))*(1.-t); float core=exp(-pow(x/(.16+t*.2),2.))*exp(-t*3.); float n=.45+.8*noise(vW.xz*.05); float a=(arm*.5+core*.65)*n*smoothstep(0.,.03,t); gl_FragColor=vec4(vec3(.85,.9,.92)*(uSunCol*.28+uSkyCol*.9+uLamps*.02),a*.62); }`}),128),this.wake.frustumCulled=!1,this.wake.renderOrder=6,this.group.add(this.wake),e.scene.add(this.lines)}async load(){let e=await(await fetch(`/city/shapes.json?v=`+this.en.city.version)).json();for(let[t,n]of Object.entries(e.rail))this.rail[t]={...n,name:o(n.name),lines:n.lines.map(e=>new Kf(Float32Array.from(e)))};for(let[t,n]of Object.entries(e.bus))this.bus[t]=n.map(e=>{let t=(e.length-1)/3,n=new Float32Array(t*4);for(let r=0;r<t;r++)n[r*4]=e[1+r*3],n[r*4+1]=e[2+r*3],n[r*4+2]=e[3+r*3];return new Kf(n,e[0])});this.buildLines();for(let e of this.tracks.values())this.snap(e,e.x1,e.z1)}buildLines(){let e=[],t=[],n=[],r=[],i=[],a=[];for(let o of Object.values(this.rail)){let s=new G(o.color),c=o.type===`ferry`;for(let l of o.lines){let u=l.p;for(let d=0;d<l.n-1;d++){let f=d*4,p=f+4,m=u[p]-u[f],h=u[p+1]-u[f+1],g=Math.hypot(m,h)||1,_=-h/g,v=m/g,y=u[f+3]===1||u[p+3]===1,b=y?r:e,x=y?i:t,S=y?a:n,C=(e,t,n)=>{b.push(u[e],u[e+2]+(c?.8:1.2),u[e+1]),x.push(s.r,s.g,s.b),S.push(_*t*1,v*t*1,n,c?1:o.type===`commuter`?2:o.type===`silverline`?3:0)};C(f,1,l.s[d]),C(f,-1,l.s[d]),C(p,1,l.s[d+1]),C(p,1,l.s[d+1]),C(f,-1,l.s[d]),C(p,-1,l.s[d+1])}}}let o=(e,t,n,r)=>{let i=new Qr;i.setAttribute(`position`,new K(e,3)),i.setAttribute(`col`,new K(t,3)),i.setAttribute(`ex`,new K(n,4));let a=new q(i,new J({side:2,transparent:!0,depthWrite:!1,depthTest:!r,uniforms:{...Z,uMpp:{value:1},uUnder:{value:+!!r}},vertexShader:`attribute vec3 col; attribute vec4 ex; uniform float uMpp; varying vec3 vC; varying float vS,vK; void main(){ float w=max(ex.w==1.?1.:1.6,uMpp*(ex.w==1.?.5:ex.w==2.?.9:ex.w==3.?.8:${_.look===`tehran`?1.7:1.25})); vC=${_.look===`tehran`?`mix(col*1.25,vec3(1.),.10)`:`col`}; vS=ex.z; vK=ex.w; vec3 p=position; p.xz+=ex.xy*w; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_Position.z-=.0007*gl_Position.w; }`,fragmentShader:`precision highp float; uniform float uMpp,uUnder,uLamps,uXray; varying vec3 vC; varying float vS,vK; void main(){ float a=smoothstep(.35,2.6,uMpp)*.55; if(uUnder>.5){ float d=step(.45,fract(vS/(uMpp*9.))); a=mix(a*${_.look===`tehran`?`1.55*mix(.55,1.,d)`:`.30*mix(.12,1.,d)`},.95,uXray); } else a=max(a,uXray*.9); if(vK==1.){ float d=step(.5,fract(vS/(uMpp*10.))); a*=.1*d*(1.-.6*uLamps); } if(vK==2.) a*=.75; vec3 col=vK==1.?mix(vC,vec3(.72,.86,.92),.55):vC; gl_FragColor=vec4(col*(1.+uLamps*(vK==1.?-.5:.12)+uXray*.6),a); }`}));a.frustumCulled=!1,a.renderOrder=r?38:20,this.lines.add(a)};o(e,t,n,!1),o(r,i,a,!0)}set(e,n){if(!r.has(e.kind))return;let i=performance.now(),a=s(e.lon),o=t(e.lat),c=e.kind===`aircraft`||e.kind===`helicopter`,l=this.tracks.get(e.id),u=c&&e.props.onGround===!0,d=c?u?-2:Math.max(0,e.alt??0):-1;if(!l){l={e,kind:e.kind,x:a,y:0,z:o,hd:e.heading??0,path:null,s:0,s0:0,s1:0,x0:a,z0:o,y0:d,x1:a,z1:o,y1:d,t0:i,T:1,sgn:1,lastFix:e.t,gap:8e3,u:0,vx:0,vz:0,vy:0,seed:Math.random(),color:new G,model:``,born:i,trail:new Float32Array,tn:0,ti:0,tt:0,fade:0,speed:e.speed??0,fixes:1},this.tracks.set(e.id,l),this.style(l),this.snap(l,a,o),l.s=l.s0=l.s1,c&&d>=0&&(l.y=Math.max(tp(d),this.en.city.heightData?this.en.city.height(a,o)+.1:0));return}if(l.e=e,this.style(l),l.speed=e.speed??l.speed,e.t===l.lastFix&&a===l.x1&&o===l.z1)return;let f=Math.max(800,e.t-l.lastFix);if(l.gap=l.gap*.6+Math.min(f,3e4)*.4,l.lastFix=e.t,l.fixes++,qf.has(e.kind)){let t=e.speed??0,r=(e.heading??l.hd)*Math.PI/180;l.vx=Math.sin(r)*t,l.vz=-Math.cos(r)*t,l.vy=Number(e.props.vr??0)||0,l.x1=a,l.z1=o,l.y1=d,l.t0=i,l.T=n??Math.min(2500,l.gap),l.x0=l.x,l.z0=l.z,l.y0=l.y;return}let p=l.x,m=l.z;l.x0=p,l.z0=m,l.x1=a,l.z1=o,l.t0=i,l.T=n??Math.min(22e3,Math.max(3e3,l.gap*1.08));let h=l.path;if(this.snap(l,a,o),l.path&&l.path===h){l.s0=l.s;let e=l.s1-l.s0;Math.abs(e)>2500?l.s0=l.s1:Math.abs(e)>12&&(l.sgn=Math.sign(e))}else if(l.path){let[e,t]=l.path.project(p,m);l.s0=t<260?e:l.s1,l.s=l.s0;let n=l.s1-l.s0;Math.abs(n)>2500?l.s0=l.s1:Math.abs(n)>6&&(l.sgn=Math.sign(n))}Math.hypot(a-p,o-m)>4e3&&(l.x=l.x0=a,l.z=l.z0=o)}snap(e,t,n){let r=String(e.e.props.route??``),i=this.rail[r],a=i?i.lines:this.bus[r];if(!a||e.kind===`shuttle`){e.path=null;return}let o=i?i.type===`ferry`?500:130:42,s=e.e.props.dir,c=null,l=1/0,u=0;for(let r of a){let[i,a]=r.project(t,n,r===e.path?e.s:-1),o=a+(r===e.path?-14:0)+(r.dir>=0&&r.dir!==s?9:0);o<l&&(l=o,c=r,u=i)}if(!c||l>o){e.path=null;return}let d=e.path!==c;if(e.path=c,e.s1=u,d){let t=c.at(u,this.o);if(e.fixes<=1||!e.sgn){if(c.dir>=0)e.sgn=c.dir===s?1:-1;else{let n=(e.e.heading??e.hd)*Math.PI/180;e.sgn=t.tx*Math.sin(n)-t.tz*Math.cos(n)>=0?1:-1}}}}style(e){let t=e.e,n=t.props,r=String(n.callsign??``),i=String(n.color??``);switch(t.kind){case`subway`:e.model=`subway`;break;case`lightrail`:e.model=`trolley`;break;case`commuter`:e.model=`coach`,i||=`#80276C`;break;case`amtrak`:e.model=`coach`,i||=`#1c5c8c`;break;case`bus`:e.model=`bus`,i||=`#FFC72C`;break;case`silverline`:e.model=`artic`,i=`#8a959c`;break;case`shuttle`:e.model=`shuttle`,i||=`#b5653a`;break;case`ferry`:e.model=`ferry`,i=`#2f86a6`;break;case`helicopter`:e.model=`heli`,i||=`#c25b3a`;break;case`aircraft`:e.model=Qf(String(n.type??``),String(n.category??``)),i=np.find(([e])=>e.test(r))?.[1]??i,i||=`#7d8a94`;break;case`vessel`:e.model={cargo:`container`,container:`container`,tanker:`tanker`,tug:`tug`,pilot:`boat`,passenger:`ferry`,ferry:`ferry`,cruise:`cruise`,sailing:`sail`,fishing:`fishing`,research:`fishing`}[String(n.class)]??`boat`,i||={cargo:`#3a5a7a`,container:`#3a5a7a`,tanker:`#9a4a38`,tug:`#c98a2b`,cruise:`#2f6da8`,sailing:`#e8dcc0`,fishing:`#3d7d78`}[String(n.class)]??`#56707f`}i&&e.color.set(i)}drop(e){this.tracks.delete(e),this.selected===e&&(this.selected=null)}clear(){this.tracks.clear()}pos(e){let t=this.tracks.get(e);return t?new H(t.x,t.y,t.z):null}b(e,t){let n=e+(t?`!`:``),r=this.batch.get(n);return r||this.batch.set(n,r=new Gf(zf[e].geo,t,this.group,e=>this.en.casters.push(e))),r}pads=new Map;padTop(e,t){let n=t.join(),r=performance.now(),i=this.pads.get(n);if(i&&r<i.next)return i.h;if(!t[2]){let i=Math.max(0,e.height(t[0],t[1])),a=0;for(let n=0;n<8;n++)a=Math.max(a,e.height(t[0]+9*Math.cos(n*.7854),t[1]+9*Math.sin(n*.7854))-i);return this.pads.set(n,{h:a+.35,next:r+5e3}),a+.35}let a=e.pick(new pi(new H(t[0],3e3,t[1]),new H(1e-4,-1,1e-4).normalize())),o=a?Math.max(0,a.top-Math.max(0,e.height(t[0],t[1]))):0,s=a?o+(o>30?5.9:.9):i?.h??0;return this.pads.set(n,{h:s,next:r+(a?6e4:2500)}),s}scaleOf(e,t){let n=e.kind===`vessel`?Math.max(8,Number(e.e.props.length)||20):zf[e.model].len,r=e.kind===`aircraft`||e.kind===`helicopter`,i=r?e.model===`ga`||e.model===`heli`?14:22:e.kind===`ferry`?20:e.kind===`vessel`?15:e.kind===`bus`||e.kind===`shuttle`?9.5:e.kind===`commuter`||e.kind===`amtrak`?11:10;return Math.max(1,Math.min(i*t/n,r?46:16))}update(e,t,n){let r=this.en.mpp,i=this.en.city,a=this.o,o=this.en.frustum,s=new Wr;this.visible.length=0,this.dotN=0,this.wakeN=0;let c=this.dots.geometry.getAttribute(`position`),l=this.dots.geometry.getAttribute(`col`),u=Math.min(1,Math.max(0,(r-4.5)/6)),d=Date.now()+n,f=Z.uTide.value,p=this.trailMesh.geometry.getAttribute(`position`),m=this.trailMesh.geometry.getAttribute(`col`),h=0;for(let e of this.lines.children)e.material.uniforms.uMpp.value=r;for(let n of this.tracks.values()){let g=Math.min(1,(e-n.t0)/n.T),_=n.x,v=n.z,y=0,b=0;if(qf.has(n.kind)){let r=Math.min(25,Math.max(0,this.playback===1?(d-n.lastFix)/1e3:0)),a=n.x1+n.vx*r,o=n.z1+n.vz*r,s=1-Math.exp(-t*(this.playback===1?1.6:5));Math.hypot(a-n.x,o-n.z)>6e3&&(n.x=a,n.z=o),this.playback===1?(n.x+=n.vx*t,n.z+=n.vz*t,n.x+=(a-n.x)*s,n.z+=(o-n.z)*s):(n.x=n.x0+(n.x1-n.x0)*g,n.z=n.z0+(n.z1-n.z0)*g);let c=(((n.e.heading??n.hd)-n.hd)%360+540)%360-180;if(n.hd+=c*(1-Math.exp(-t*2)),b=Math.max(-.4,Math.min(.4,c*.03)),n.kind===`vessel`)n.y=f+Math.sin(e*.001+n.seed*9)*.12;else{let e=n.y1===-2?-2:n.y1+n.vy*r,a=Math.max(0,i.height(n.x,n.z)),o=n.e.props.agl,s=o==null?e===-2?a+.1:Math.max(a+.1,tp(e)):a+.3+o+this.padTop(i,n.e.props.pad);n.y+=(s-n.y)*(1-Math.exp(-t*(o==null?1.2:5))),y=e===-2?0:Math.max(-.12,Math.min(.25,n.vy*.016)),e===-2&&(b=0)}}else if(n.path){n.s=n.s0+(n.s1-n.s0)*g,n.path.at(n.s,a),n.x=a.x,n.z=a.z,n.y=a.y===-1?i.height(a.x,a.z)+.25:n.kind===`ferry`?f:a.y,n.u=a.u;let e=((Math.atan2(a.tx*n.sgn,-a.tz*n.sgn)*57.2958-n.hd)%360+540)%360-180;n.hd+=e*(1-Math.exp(-t*7))}else{n.x=n.x0+(n.x1-n.x0)*g,n.z=n.z0+(n.z1-n.z0)*g,n.u=0,n.y=n.kind===`ferry`?f:Math.max(i.height(n.x,n.z),0)+.25;let e=(((Math.hypot(n.x1-n.x0,n.z1-n.z0)>8?Math.atan2(n.x1-n.x0,-(n.z1-n.z0))*57.2958:n.e.heading??n.hd)-n.hd)%360+540)%360-180;n.hd+=e*(1-Math.exp(-t*3))}if(!this.show(n))continue;n.fade=Math.min(1,n.fade+t*1.5);let x=this.scaleOf(n,r),S=zf[n.model],C=n.kind===`aircraft`||n.kind===`helicopter`;if(this.trails&&(C||n.kind===`ferry`||n.kind===`vessel`)){let t=C?700:2500,r=C?110:90;e-n.tt>t/Math.max(1,this.playback)&&(n.tt=e,Math.hypot(_-n.x,v-n.z)<3e3&&(n.tn===0||Math.hypot(n.trail[(n.ti+r-1)%r*3]-n.x,n.trail[(n.ti+r-1)%r*3+2]-n.z)>(C?18:5))&&(n.trail.length||(n.trail=new Float32Array(r*3)),n.trail.set([n.x,n.y+(C?2*x:.8),n.z],n.ti*3),n.ti=(n.ti+1)%r,n.tn=Math.min(r,n.tn+1)));let i=n.tn;if(i>1&&(!n.e.props.onGround||!C)){let e=n.x,t=n.y+(C?2*x:.8),a=n.z;for(let o=1;o<=i&&h<39990;o++){let s=(n.ti-o+r)%r*3,c=(1-o/(i+1))**1.5*(n.e.id===this.selected?.95:.42)*n.fade;Math.hypot(e-n.trail[s],a-n.trail[s+2])<2500&&(p.setXYZ(h,e,t,a),p.setXYZ(h+1,n.trail[s],n.trail[s+1],n.trail[s+2]),m.setXYZW(h,.95,.95,.92,c),m.setXYZW(h+1,.95,.95,.92,c*.95),h+=2),e=n.trail[s],t=n.trail[s+1],a=n.trail[s+2]}}}if(s.center.set(n.x,n.y,n.z),s.radius=S.len*x*6,!o.intersectsSphere(s))continue;this.visible.push(n);let w=n.e.id===this.selected?1:n.e.id===this.hover?.6:0,T=n.u===1;if(u>.01&&!C&&this.dotN<3e3&&(c.setXYZ(this.dotN,n.x,n.y+4*x,n.z),l.setXYZW(this.dotN++,n.color.r,n.color.g,n.color.b,u*n.fade*(n.kind===`bus`?.75:1)*(T?.6:1))),n.path&&this.rail[String(n.e.props.route)]&&n.kind!==`ferry`&&n.kind!==`silverline`)this.consist(n,x,w,T);else{let e=n.kind===`vessel`?Math.max(8,Number(n.e.props.length)||20)/S.len*x:x;this.E.set(y,-n.hd*Math.PI/180,-b),this.Q.setFromEuler(this.E),this.V.set(n.x,n.y,n.z),this.S.setScalar(e*n.fade),this.M.compose(this.V,this.Q,this.S),this.b(n.model,T).add(this.M,n.color,n.seed,w)}if((n.kind===`vessel`||n.kind===`ferry`)&&this.wakeN<128){let e=n.kind===`ferry`?n.path?Math.abs(n.s1-n.s0)/(n.T/1e3):Math.hypot(n.x1-n.x0,n.z1-n.z0)/(n.T/1e3):n.speed;if(e>1&&g<1.01){let t=S.len*x*(n.kind===`vessel`?Math.max(8,Number(n.e.props.length)||20)/S.len:1);this.E.set(0,-n.hd*Math.PI/180,0),this.Q.setFromEuler(this.E),this.V.set(n.x,f+.25,n.z),this.S.set(t*1.5,1,t*Math.min(6,1.5+e*.45)),this.M.compose(this.V,this.Q,this.S),this.wake.setMatrixAt(this.wakeN++,this.M)}}}for(let e of this.batch.values())e.flush();for(let e of[c,l])e.clearUpdateRanges(),e.addUpdateRange(0,this.dotN*e.itemSize),e.needsUpdate=this.dotN>0;this.dots.geometry.setDrawRange(0,this.dotN),this.dots.visible=this.dotN>0;for(let e of[p,m])e.clearUpdateRanges(),e.addUpdateRange(0,h*e.itemSize),e.needsUpdate=h>0;this.trailMesh.geometry.setDrawRange(0,h),this.trailMesh.visible=h>0,this.wake.count=this.wakeN,this.wake.visible=this.wakeN>0,this.wake.instanceMatrix.needsUpdate=this.wakeN>0}consist(e,t,n,r){let i=e.path,a=this.o,o=Number(e.e.props.cars)||1,s=e.kind===`subway`?Math.max(o,e.e.props.route===`Blue`||e.e.props.route===`Red`||e.e.props.route===`Orange`?6:1):e.kind===`lightrail`?Math.min(2,Math.max(1,o)):6,c=t>3?Math.min(s,e.kind===`lightrail`?2:4):s,l=e.kind===`commuter`||e.kind===`amtrak`?`coach`:e.model,u=(zf[l].len+.8)*t;for(let o=0;o<c;o++){let s=e.s-e.sgn*u*(o-(t>3?(c-1)/2:0));i.at(s,a);let{x:d,y:f,z:p}=a,m=s<0?s:s>i.len?s-i.len:0;d+=a.tx*m,p+=a.tz*m;let h=e.sgn;this.E.set(0,Math.atan2(-a.tx*h,-a.tz*h)+0,0),this.Q.setFromEuler(this.E),this.V.set(d,f,p),this.S.setScalar(t*e.fade),this.M.compose(this.V,this.Q,this.S),this.b(o===0&&l===`coach`?`loco`:l,r||a.u===1).add(this.M,e.color,e.seed,n)}}pick(e,t,n,r,i,a=18){let o=null,s=a*a,c=this.V,l=this.en.mpp;for(let a of this.visible){c.set(a.x,a.y+1.5*this.scaleOf(a,l),a.z).project(n);let u=(c.x+1)/2*r-e,d=(1-c.y)/2*i-t,f=u*u+d*d;f<s&&c.z<1&&(s=f,o=a)}return o}},ip={train:`M8 5h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM6 11h12M9 13.6v.1M15 13.6v.1M9 16l-2 3M15 16l2 3`,bus:`M6 6h12v10H6zM6 11h12M8.5 16v2M15.5 16v2`,plane:`M12 4v16M4 13l8-4 8 4M9 20l3-2 3 2`,boat:`M4 14h16l-3 5H7zM8 14V9h8v5M12 9V5`,car:`M5 15v-3l2-4h10l2 4v3zM5 15v2M19 15v2`,T:`M12 8.200a3.800 3.800 0 1 0 0 7.600a3.800 3.800 0 1 0 0-7.600`,alert:`M12 5l8 14H4zM12 10v4M12 16.4v.2`,wave:`M4 10c2.7-3 5.3 3 8 0s5.3 3 8 0M4 15c2.7-3 5.3 3 8 0s5.3 3 8 0`,anchor:`M12 8v11M8 11h8M5 14c0 3 3 5 7 5s7-2 7-5M12 8a1.6 1.6 0 1 0 0-3.2A1.6 1.6 0 0 0 12 8`,star:`M12 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z`,cloud:`M7 16a3.5 3.5 0 0 1 0-7 5 5 0 0 1 9.5 1A3 3 0 0 1 17 16z`,camera:`M5 8h9v8H5zM14 11l5-2.5v7L14 13`,cone:`M10.5 5h3l4 13h-11zM9 13h6M4.5 18.5h15`,bike:`M7.5 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16.500 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM7.500 15l3-6h4l2 6M10.500 9l2.500 6`,bolt:`M13 4l-6 9h5l-1 7 6-9h-5z`,dot:`M12 10.200a1.800 1.800 0 1 0 0 3.600a1.800 1.800 0 1 0 0-3.600`,ball:`M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM8 6.500c3 3 3 8 0 11M16 6.500c-3 3-3 8 0 11`,note:`M9 17V6l8-1.500V15M9 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM17 15a2 2 0 1 1-4 0 2 2 0 0 1 4 0`,book:`M12 7c-2-1.500-5-1.500-7-1v11c2-.5 5-.5 7 1 2-1.500 5-1.500 7-1V6c-2-.5-5-.5-7 1zM12 7v11`,flag:`M7 19V5l10 3-10 4`,venue:`M5 18V10l7-5 7 5v8M9 18v-6M15 18v-6M4 18.500h16`,art:`M12 5l6 7-6 7-6-7z`,crane:`M8 19V5M5 8h14M8 5l8 3M16 8v5M5.500 19h5`,gavel:`M7 18h10M9 15l6-6M12 6l5 5`,bird:`M4 13c4 0 4-5 8-5 2 0 3 1 4 2l4 0-3 2c0 4-4 6-8 5`,sensor:`M12 19v-8M8.500 11.500a5 5 0 1 1 7 0M12 8.200v.2`,drop:`M12 4.500c3 3.800 5 6.500 5 9.200a5 5 0 0 1-10 0c0-2.700 2-5.400 5-9.200z`,film:`M5 7h14v10H5zM5 10h14M5 14h14M9 7v3M9 14v3M12 7v3M12 14v3M15 7v3M15 14v3`,mask:`M5 6h14v5a7 7 0 0 1-14 0zM8.5 10h2M13.500 10h2M9.500 13.500c1.600 1.200 3.400 1.200 5 0`,museum:`M5 9.500l7-4 7 4zM7 11.500v5M10.500 11.500v5M13.500 11.500v5M17 11.500v5M5 18.500h14`,snow:`M12 4v16M5.100 8l13.800 8M18.900 8L5.100 16M10 5.500l2 2 2-2M10 18.500l2-2 2 2`},ap=Object.keys(ip),op=8,sp=64;function cp(){let e=document.createElement(`canvas`);e.width=512,e.height=Math.ceil(ap.length/op)*sp;let t=e.getContext(`2d`);t.strokeStyle=`#fff`,t.lineWidth=2,t.lineCap=t.lineJoin=`round`,ap.forEach((e,n)=>{t.save(),t.translate(n%op*sp,Math.floor(n/op)*sp),t.scale(sp/24,sp/24),t.stroke(new Path2D(ip[e])),t.restore()});let n=new da(e);return n.flipY=!1,n.generateMipmaps=!0,n.minFilter=D,n.colorSpace=``,{t:n,w:op,h:Math.ceil(ap.length/op)}}var lp=e=>ip[e]??ip.dot,up=6e3,dp=class{en;live;fleet;marks=new Map;geo=new go;mat;stem;order=[];dirty=!0;selected=null;hover=null;group=new Kn;beams;beamList=[];activeVenues=new Map;venues=new Map;paths;shown=[];playback=!1;time=()=>this.live.now();constructor(e,t,n){this.en=e,this.live=t,this.fleet=n,e.scene.add(this.group);let r=cp(),i=new ya(2,2);this.geo.index=i.index,this.geo.setAttribute(`position`,i.getAttribute(`position`));for(let[e,t]of[[`iPos`,4],[`iCol`,4],[`iInf`,4]]){let n=new ki(new Float32Array(up*t),t);n.setUsage(lt),this.geo.setAttribute(e,n)}this.mat=new J({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{...Z,uAtlas:{value:r.t},uGrid:{value:new V(r.w,r.h)},uRes:{value:new V(1,1)}},vertexShader:`attribute vec4 iPos,iCol,iInf; uniform vec2 uRes; varying vec2 vU; varying vec4 vC,vI; void main(){ vU=position.xy; vC=iCol; vI=iInf; vec4 p=projectionMatrix*viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*iPos.w*2./uRes*p.w; p.z-=.0012*p.w; gl_Position=p; }`,fragmentShader:`precision highp float; uniform sampler2D uAtlas; uniform vec2 uGrid; uniform float uNight,uLamps,uTime; varying vec2 vU; varying vec4 vC,vI; void main(){ float d=length(vU); float aa=fwidth(d); float disc=1.-smoothstep(.80-aa,.80,d); float rim=1.-smoothstep(.93-aa,.93,d); float halo=0.; if(vI.w>.5){ halo=(1.-smoothstep(.75,1.,d))*(.5+.5*sin(uTime*3.)); } if(rim<.01&&halo<.01) discard; vec2 uv=(vU*vec2(1.,-1.)*.82*.5+.5); vec2 cell=vec2(mod(vI.x,uGrid.x),floor(vI.x/uGrid.x)); float ic=texture2D(uAtlas,(cell+clamp(uv,.02,.98))/uGrid).r; vec3 paper=mix(vec3(.93,.91,.86),vec3(.16,.17,.19),uNight*.0); float sel=vI.z; vec3 base=mix(paper,vC.rgb,max(sel,step(.5,vI.w))); vec3 ink=mix(vC.rgb*.8,vec3(1.),max(sel,step(.5,vI.w))); float ang=atan(vU.x,vU.y)/6.2832+.5; ang=fract(ang+.5); float arc=vI.y>=0.?step(ang,vI.y):1.; vec3 ringc=mix(vec3(.72,.70,.66),vC.rgb,arc); vec3 c=mix(ringc,base,disc); c=mix(c,ink,ic*disc); c*=mix(.8,.5,uNight)*mix(1.,1.5,sel); gl_FragColor=vec4(c,max(rim,halo*.5)*vC.a); }`});let a=new q(this.geo,this.mat);a.frustumCulled=!1,a.renderOrder=60,this.group.add(a);let o=new Qr;for(let[e,t]of[[`position`,3],[`col`,4]]){let n=new Rr(new Float32Array(up*2*t),t);n.setUsage(lt),o.setAttribute(e,n)}let s=new J({transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 col; varying vec4 vC; void main(){ vC=col; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z-=.0008*gl_Position.w; }`,fragmentShader:`precision highp float; varying vec4 vC; void main(){ gl_FragColor=vC; }`});this.stem=new na(o,s),this.stem.frustumCulled=!1,this.stem.renderOrder=59,this.group.add(this.stem);let c=new Qr;this.paths=new na(c,s.clone()),this.paths.frustumCulled=!1,this.paths.renderOrder=42,this.group.add(this.paths);let l=new ga(1,.55,1,28,1,!0);l.translate(0,.5,0),this.beams=new Li(l,new J({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{...Z},vertexShader:uu+`varying vec3 vP; varying vec3 vC; varying vec3 vW; void main(){ vP=position; vC=instanceColor; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:lu+`varying vec3 vP; varying vec3 vC; varying vec3 vW; void main(){ float a=atan(vP.x,vP.z); float s=.55+.45*sin(a*3.+uTime*.35+vW.x*.01)*sin(a*5.-uTime*.22); float f=pow(clamp(1.-vP.y,0.,1.),1.7); gl_FragColor=vec4(vC*f*f*s*(.02+.2*uLamps),1.); }`}),160),this.beams.frustumCulled=!1,this.beams.renderOrder=50,this.beams.setColorAt(0,new G),this.group.add(this.beams),t.onStatic.push(()=>this.dirty=!0),t.onEvents.push(()=>this.dirty=!0),setInterval(()=>this.dirty=!0,3e4)}invalidate(){this.dirty=!0}cols=new Map;col(e){let t=this.cols.get(e);return t||this.cols.set(e,t=new G(e)),t}isLive(e,t){if(e.props.state===`live`)return!0;if(!e.start)return!1;let n=e.end&&e.end>e.start?e.end:e.start+(e.kind===`sports`?3:2.5)*36e5;return t>e.start-27e5&&t<n&&n-e.start<936e5}rebuild(){this.dirty=!1;let e=this.time(),n=this.marks;this.marks=new Map,this.activeVenues.clear(),this.venues.clear();let i=[],a=[],o=(e,n,r)=>{if(Array.isArray(e))for(let o=0;o+1<e.length;o++){let[c,l]=e[o],[u,d]=e[o+1],f=s(l),p=t(c),m=s(d),h=t(u),g=Math.min(12,Math.max(1,Math.ceil(Math.hypot(m-f,h-p)/60)));for(let e=0;e<g;e++)for(let t of[e/g,(e+1)/g]){let e=f+(m-f)*t,o=p+(h-p)*t;i.push(e,this.en.city.height(e,o)+2.5,o),a.push(n.r,n.g,n.b,r)}}};for(let e of this.live.entities.values())e.kind===`venue`&&this.venues.set(String(e.props.venue),e);let c=new Map,l=(e,r,i,a,o)=>{let l=s(i),u=t(r),d=`${Math.round(l/6)},${Math.round(u/6)}`,f=d+a.id,p=c.get(d)??0;if(p&&e!==this.selected&&c.has(f))return;c.set(f,1),c.set(d,p+1);let m=Math.max(this.en.city.height(l,u),0);this.marks.set(e,{id:e,x:l,y:m,z:u,lift:1+p*.9,size:9.5,color:this.col(a.color),icon:ap.indexOf(a.icon),layer:a,state:0,fill:-1,n:1,a:n.get(e)?.a??0,...o})};for(let e of this.live.entities.values()){if(r.has(e.kind))continue;let t=Gu(e);if(!t||!t.on&&e.id!==this.selected)continue;let n=e.props;if(e.kind===`roadsegment`){o(n.path,this.col(n.ratio>.85?`#5f9a5d`:n.ratio>.6?`#d9b02b`:n.ratio>.35?`#d9772b`:`#b8322b`),.8);continue}let i={e};if(e.kind===`bikeshare`&&(i.fill=n.capacity?Math.min(1,(n.bikes??0)/n.capacity):0,i.size=7.5),e.kind===`station`){let e=this.col(/^#[0-9a-f]{6}$/i.test(n.color??``)?n.color:`#3a3f45`);i.color=Math.min(e.r,e.g,e.b)>.6?this.col(`#3a3f45`):e,i.size=n.lines?.length>1?9.5:8.5}e.kind===`venue`&&(i.size=8.5),(e.kind===`ev`||e.kind===`art`)&&(i.size=8),l(e.id,e.lat,e.lon,t,i)}this.beamList=[];for(let n of this.live.events.values()){if(!this.playback&&n.end&&n.end<e-36e5&&n.basis===`scheduled`)continue;let r=Ku(n);if(!r)continue;let i=this.isLive(n,e),a=n.props.venue?this.venues.get(String(n.props.venue)):void 0,c=n.lat??a?.lat,u=n.lon??a?.lon;if(i&&a){let e=this.activeVenues.get(String(n.props.venue))??[];if(e.push(n),this.activeVenues.set(String(n.props.venue),e),r.on&&[`sports`,`concert`,`theater`,`festival`,`fireworks`].includes(n.kind)&&e.length===1){let e=s(a.lon),r=t(a.lat),i=Number(a.props.capacity)||1500;this.beamList.push({x:e,z:r,y:this.en.city.height(e,r),c:this.col(n.kind===`sports`?`#ffe2b0`:n.kind===`concert`?`#e07ac0`:`#f0b070`),r:22+Math.sqrt(i)*.55,h:110+Math.sqrt(i)*2.2})}}if(!r.on&&n.id!==this.selected)continue;let d=n.props.path??n.props.polygon;d&&r.id!==`weatheralerts`&&(n.id===this.selected||![`marine`,`fireworks`,`community`,`port-call`].includes(n.kind)&&(!n.start||n.start<e+108e5))&&o(d,this.col(r.color),.75),c!=null&&u!=null&&([`sports`,`concert`,`theater`,`film`,`museum`,`lecture`,`university`,`community`,`market`,`festival`].includes(n.kind)&&n.start&&n.start>e+72e6||l(n.id,c,u,r,{ev:n,state:i||n.severity>=2?1:0,size:i?11.5:n.severity>=2?11:r.icon===`dot`?6.5:9,far:n.kind===`elevator-outage`?1.5:n.kind===`transit-alert`&&n.severity<2?2.4:void 0}))}this.paths.geometry.dispose();let u=new Qr;u.setAttribute(`position`,new K(i,3)),u.setAttribute(`col`,new K(a,4)),this.paths.geometry=u,this.paths.visible=i.length>0;let d=new vn;this.beamList.slice(0,160).forEach((e,t)=>{d.makeScale(e.r,e.h,e.r).setPosition(e.x,e.y,e.z),this.beams.setMatrixAt(t,d),this.beams.setColorAt(t,e.c)}),this.beams.count=Math.min(160,this.beamList.length),this.beams.instanceMatrix.needsUpdate=!0,this.beams.instanceColor&&(this.beams.instanceColor.needsUpdate=!0),this.order=[...this.marks.values()].sort((e,t)=>t.state-e.state)}tick=0;update(e){this.tick++,this.dirty&&this.rebuild();let t=this.en.mpp,n=this.en.frustum,r=new H,i=this.en.rig.cam,a=this.en.canvas.clientWidth,o=this.en.canvas.clientHeight;this.mat.uniforms.uRes.value.set(a,o);let s=this.geo.getAttribute(`iPos`),c=this.geo.getAttribute(`iCol`),l=this.geo.getAttribute(`iInf`),u=this.stem.geometry.getAttribute(`position`),d=this.stem.geometry.getAttribute(`col`),f=0;this.shown.length=0;let p=new Map;for(let m of this.order){let h=(m.far??m.layer.far)*(m.state?2.6:1),g=+(m.id===this.selected||t<h);if(r.set(m.x,m.y,m.z),!g&&m.a<=.01)continue;if(!n.containsPoint(r)){m.a=g;continue}let _=m;(_.look===void 0||(this.tick+_.look)%15==0)&&(_.look??=Math.floor(Math.random()*15),_.behind=this.en.city.blocked(i.position,m.x,m.y+12,m.z));let v=m.id===this.selected||m.id===this.hover,y=m.size*(v?1.35:1)*(t>h*.6?.8:1),b=(y*1.1+5)*t*m.lift;r.y+=b;let x=r.clone().project(i),S=(x.x+1)/2*a,C=(1-x.y)/2*o,w=Math.round(S/(y*1.9))*4096+Math.round(C/(y*1.9)),T=_.behind?0:g,E=p.get(w);_.behind||(E&&!v?(T=0,E.n++):(p.set(w,m),m.n=1)),m.a+=(T-m.a)*Math.min(1,e*8),m.a<.02||f>=up||(s.setXYZW(f,r.x,r.y,r.z,y),c.setXYZW(f,m.color.r,m.color.g,m.color.b,m.a),l.setXYZW(f,m.icon,m.fill,+!!v,m.state),u.setXYZ(f*2,m.x,m.y,m.z),u.setXYZ(f*2+1,r.x,r.y,r.z),d.setXYZW(f*2,m.color.r,m.color.g,m.color.b,0),d.setXYZW(f*2+1,.9,.88,.84,m.a*.6),f++,m.sx=S,m.sy=C,m.a>.4&&this.shown.push(m))}this.geo.instanceCount=f;for(let e of[s,c,l])e.clearUpdateRanges(),e.addUpdateRange(0,f*4),e.needsUpdate=f>0;u.clearUpdateRanges(),u.addUpdateRange(0,f*6),d.clearUpdateRanges(),d.addUpdateRange(0,f*8),u.needsUpdate=d.needsUpdate=f>0,this.stem.geometry.setDrawRange(0,f*2),this.beams.visible=this.beams.count>0}pick(e,t){let n=null,r=1e9;for(let i of this.shown){let a=Math.hypot(i.sx-e,i.sy-t);a<i.size*1.35&&a<r&&(r=a,n=i)}return n}},fp=_.units===`metric`,pp=fp?`en-GB`:`en-US`,mp=fp?{hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`}:{hour:`numeric`,minute:`2-digit`},hp=e=>{if(_.calendar!==`persian`)return``;let t=Object.fromEntries(new Intl.DateTimeFormat(`en-u-ca-persian-nu-latn`,{timeZone:_.tz,year:`numeric`,month:`long`,day:`numeric`}).formatToParts(e).map(e=>[e.type,e.value]));return`${t.day} ${t.month} ${parseInt(t.year)}`},gp=Math.round,_p=e=>`${gp(fp?e:e*1.8+32)}°`,vp=e=>fp?`${gp(e*3.6)} km/h`:`${gp(e*2.237)} mph`,yp=e=>fp?`${gp(e)} m`:`${gp(e*3.281)} ft`,bp=e=>fp?`${(gp(e/10)*10).toLocaleString(pp)} m`:`${(gp(e/.3048/100)*100).toLocaleString(pp)} ft`,xp=e=>fp?`${gp(e*3.6)} km/h`:`${gp(e/.5144)} kt`,Sp=e=>fp?`${(e*3.6).toFixed(1)} km/h`:`${(e/.5144).toFixed(1)} kt`,Cp=e=>fp?`${gp(e*.0929).toLocaleString(pp)} m²`:`${gp(e).toLocaleString(pp)} sq ft`;function Q(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e.startsWith(`on`)?r.addEventListener(e.slice(2).toLowerCase(),n):e===`class`?r.className=n:e===`style`?r.style.cssText=n:e in r&&e!==`list`?r[e]=n:r.setAttribute(e,n===!0?``:String(n)));for(let e of n.flat())e!=null&&e!==!1&&r.append(e instanceof Node?e:String(e));return r}function wp(e,t=18,n=``){let r=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);r.setAttribute(`viewBox`,`0 0 24 24`),r.setAttribute(`width`,String(t)),r.setAttribute(`height`,String(t)),r.setAttribute(`aria-hidden`,`true`),n&&r.setAttribute(`class`,n);let i=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return i.setAttribute(`d`,e),r.append(i),r}var Tp=_.tz,Ep=e=>new Date(e).toLocaleTimeString(pp,{timeZone:Tp,...mp}),Dp=e=>new Date(e).toLocaleDateString(pp,{timeZone:Tp,weekday:`short`,month:`short`,day:`numeric`}),Op=e=>new Date(e).toLocaleDateString(`en-CA`,{timeZone:Tp}),kp=(e,t=Date.now())=>Op(e)===Op(t)?Ep(e):`${Dp(e)}, ${Ep(e)}`;function Ap(e){let t=Math.max(0,Math.round(e/1e3));return t<60?`${t}s`:t<5400?`${Math.round(t/60)} min`:t<129600?`${Math.round(t/3600)} h`:`${Math.round(t/86400)} d`}var jp=e=>{let t=new Date(e).toLocaleTimeString(`en-GB`,{timeZone:Tp,hour:`2-digit`,minute:`2-digit`}).split(`:`);return t[0]%24+t[1]/60},Mp=e=>typeof e==`string`&&/^https?:\/\//i.test(e)?e:void 0,Np=`584997619da0929759304de3ebf02ad5196dd67d71cfc6d23e1884998e7e7dcd`,Pp=[74,33,100,245,230,242,239,127,32,18,199,135,51,196,210],Fp=async e=>new Uint8Array(await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(e))),Ip=e=>[...e].map(e=>e.toString(16).padStart(2,`0`)).join(``),Lp=class{en;panel;last=[``,!1];run=0;timer=0;skip=null;down=null;watch=null;shown=!1;constructor(e,t){this.en=e,this.panel=t,e.onMode.push(e=>{let t=document.body.classList;t.toggle(`rm-overlay`,e.overlay),t.toggle(`rm-mono`,e.mono),e.id==="default"&&this.reset()})}offer(e,t){e&&globalThis.crypto?.subtle&&setTimeout(()=>void this.check(e,t),0)}async check(e,t){try{if(this.last[0]!==e&&(this.last=[e,Ip(await Fp(e))===Np]),!this.last[1]||!t()||this.panel.querySelector(`.pm`))return;this.panel.append(Q(`button`,{class:`pm`,type:`button`,"aria-label":`Display options`,onclick:()=>void this.flip(e)},String.fromCodePoint(128007)))}catch{}}async flip(e){try{let t=this.en.mode!==`wireframe`,n=this.en.setMode(t?`wireframe`:`default`);t&&n.id===`wireframe`&&await this.print(e)}catch(e){console.warn(`display options:`,e),this.en.setMode(`default`)}}back(){return this.skip?(this.skip(),!0):this.en.mode!=="default"&&(this.en.setMode(`default`),!0)}reset(){this.shown&&(this.shown=!1,this.run++,clearTimeout(this.timer),this.unhook(),this.watch?.disconnect(),this.watch=null,this.panel.classList.remove(`typing`,`typed`),this.panel.querySelector(`.tl`)?.remove())}unhook(){this.down&&removeEventListener(`pointerdown`,this.down,!0),this.down=this.skip=null}async print(e){this.reset();let t=await Fp(`note:`+e),n=new TextDecoder().decode(new Uint8Array(Pp.map((e,n)=>e^t[n])));if(this.en.mode!==`wireframe`)return;let r=++this.run,i=this.panel,a=Q(`span`),o=Q(`p`,{class:`tl`},a,Q(`i`));(i.querySelector(`.x`)??i.firstElementChild)?.after(o),i.classList.add(`typing`),this.shown=!0;let s=0;this.watch=new MutationObserver(()=>{o.isConnected||this.reset()}),this.watch.observe(i,{childList:!0});let c=e=>{r===this.run&&(this.unhook(),clearTimeout(this.timer),a.textContent=n,this.timer=window.setTimeout(()=>{r===this.run&&(i.classList.remove(`typing`),i.classList.add(`typed`))},e))},l=()=>{r===this.run&&(a.textContent=n.slice(0,++s),s>=n.length?c(900):this.timer=window.setTimeout(l,80+Math.random()*40))};if(matchMedia(`(prefers-reduced-motion: reduce)`).matches)return c(250);let u=e=>{e.stopPropagation(),e.preventDefault()};this.skip=()=>c(150),this.down=e=>{e.target?.closest?.(`.x`)||(addEventListener(`click`,u,{capture:!0,once:!0}),setTimeout(()=>removeEventListener(`click`,u,!0),700)),c(150)},addEventListener(`pointerdown`,this.down,!0),this.timer=window.setTimeout(l,500)}},Rp,zp=new Map,Bp=async e=>{try{let t=await fetch(e);return t.ok?await t.json():null}catch{return null}};async function Vp(e){let t=/(-?\d+_-?\d+):(\d+)$/.exec(e);if(!t)return null;let n=await(Rp??=Bp(`/city/r/meta.json`));if(!n)return null;let r=zp.get(t[1]);r||(zp.size>24&&zp.delete(zp.keys().next().value),zp.set(t[1],r=Bp(`/city/r/${t[1]}.json?v=${n.v}`)));let i=await r,a=i?.b[+t[2]]??-1,o=a>=0?i.p[a]:void 0;return o?{rec:o,meta:n}:null}function Hp(e){let t=t=>mf(e+(t-jp(e))*36e5).sun.alt+.83,n=(e,n)=>{let r=t(e)<0;for(let i=0;i<24;i++){let i=(e+n)/2;t(i)<0===r?e=i:n=i}return e};return{rise:n(3,12),set:n(12,22)}}var Up=_.text??{},Wp=(()=>{if(!_.home)return!0;try{return[new URL(_.home).hostname,`localhost`,`127.0.0.1`].includes(location.hostname)}catch{return!1}})(),Gp={search:`M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4.500 4.500`,layers:`M12 4l8 4.500-8 4.500-8-4.500zM4 13l8 4.500 8-4.500`,places:`M12 21c-4-5-6-8-6-11a6 6 0 1 1 12 0c0 3-2 6-6 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4`,film:`M4 6h16v12H4zM8 6v12M16 6v12M4 12h16`,pulse:`M3 12h4l3-7 4 14 3-7h4`,x:`M6 6l12 12M18 6L6 18`,play:`M8 5l11 7-11 7z`,pause:`M8 5v14M16 5v14`,follow:`M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M12 3v4M12 17v4M3 12h4M17 12h4`,feed:`M4 6h16M4 12h16M4 18h10`,moon:`M19 14a8 8 0 1 1-9-9 6.500 6.500 0 0 0 9 9z`,bell:`M6 16V11a6 6 0 1 1 12 0v5l1.500 2h-15zM10 20.500h4`,info:`M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 11v5M12 8v.1`,cog:`M4 7h10M18 7h2M4 17h2M10 17h10M16 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5`},Kp={observed:`Observed`,estimated:`Estimated`,scheduled:`Scheduled, not confirmed`,historical:`Historical record`,simulated:`Simulated`},qp={IN_TRANSIT_TO:`Next stop`,STOPPED_AT:`Stopped at`,INCOMING_AT:`Arriving at`},Jp={EMPTY:`empty`,MANY_SEATS_AVAILABLE:`many seats`,FEW_SEATS_AVAILABLE:`few seats`,STANDING_ROOM_ONLY:`standing room`,CRUSHED_STANDING_ROOM_ONLY:`packed`,FULL:`full`,NOT_ACCEPTING_PASSENGERS:`not boarding`},Yp=e=>[`north`,`northeast`,`east`,`southeast`,`south`,`southwest`,`west`,`northwest`][Math.round((e%360+360)%360/45)%8],Xp=(e,t)=>{try{return JSON.parse(localStorage.getItem(`lb.`+e)??`null`)??t}catch{return t}},Zp=(e,t)=>{try{localStorage.setItem(`lb.`+e,JSON.stringify(t))}catch{}},Qp=class{en;live;fleet;world;clock;hooks;root=document.getElementById(`ui`);sel=null;panel=Q(`aside`,{class:`panel`,hidden:!0,"aria-label":`Details`});drawer=Q(`section`,{class:`drawer`,hidden:!0});open=``;feedEl=Q(`ol`,{class:`feed`});clockEl=Q(`span`,{class:`clock`});dateEl=Q(`span`,{class:`date`});wxEl=Q(`span`,{class:`wx`});status=Q(`button`,{class:`status`,title:`Data sources`,onclick:()=>this.toggle(`sources`)});bar=Q(`div`,{class:`tbar`});toast=Q(`div`,{class:`toast`,role:`status`});poi=[];streets=[];hoods=[];ambient=!1;feedOpen=Xp(`feed`,innerWidth>760&&innerHeight>520);panelT=0;lastPanel=``;notify=Xp(`notify`,!1);hood=null;constructor(e,t,n,r,i,a){this.en=e,this.live=t,this.fleet=n,this.world=r,this.clock=i,this.hooks=a,this.opts=new Lp(e,this.panel);let o=(e,t,n,r)=>Q(`button`,{class:`ib`,id:`b-`+e,title:n,"aria-label":n,onclick:r??(()=>this.toggle(e))},wp(t));this.root.append(Q(`header`,{class:`mast`},Q(`h1`,{},_.title),this.byline(),Q(`p`,{},this.clockEl,this.dateEl),Q(`p`,{},this.wxEl)),Q(`nav`,{class:`rail`,"aria-label":`Tools`},o(`search`,Gp.search,`Search  /`),o(`layers`,Gp.layers,`Layers  L`),o(`places`,Gp.places,`Places & saved views  P`),o(`time`,Gp.moon,`Time of day & playback  T`),o(`ambient`,Gp.film,`Ambient mode  M`,()=>this.setAmbient(!this.ambient)),o(`settings`,Gp.cog,`Settings`),o(`about`,Gp.info,`About  ?`),document.createElement(`claude-share`)),Q(`section`,{class:`feedbox`,"aria-label":`City activity`},Q(`button`,{class:`feedhead`,"aria-expanded":String(this.feedOpen),onclick:e=>{this.feedOpen=!this.feedOpen,Zp(`feed`,this.feedOpen),e.currentTarget.setAttribute(`aria-expanded`,String(this.feedOpen)),this.feedEl.hidden=!this.feedOpen}},`City activity`,Q(`i`)),this.feedEl),this.drawer,this.panel,this.bar,this.status,this.toast),this.feedEl.hidden=!this.feedOpen,t.onObs.push(()=>this.renderFeed()),t.onEvents.push((e,t)=>{this.renderFeed(),!t&&this.notify&&this.pushNotes(e)}),t.onState.push(()=>this.renderStatus()),setInterval(()=>{this.renderStatus(),this.renderFeed(),this.open!==`sources`&&this.open},15e3),setInterval(()=>this.renderMast(),1e3),i.onChange.push(()=>{this.renderMast(),this.renderBar(),this.open===`time`&&this.renderTime()}),t.onEnv.push(()=>this.renderMast()),e.rig.onFollowLost=()=>this.refreshPanel(!0),addEventListener(`keydown`,e=>this.key(e));let s,c=()=>{document.body.classList.remove(`idle`),clearTimeout(s),this.ambient&&(s=setTimeout(()=>document.body.classList.add(`idle`),3500))};addEventListener(`pointermove`,c),addEventListener(`keydown`,c),addEventListener(`pointerdown`,c),document.addEventListener(`fullscreenchange`,()=>{!document.fullscreenElement&&this.ambient&&this.setAmbient(!1)}),e.rig.onUser=()=>{this.ambient&&(this.cineHold=performance.now()+25e3)},this.renderMast(),this.renderBar(),this.renderStatus()}cineHold=0;opts;say(e){this.toast.textContent=e,this.toast.classList.add(`on`),clearTimeout(this.toast.t),this.toast.t=setTimeout(()=>this.toast.classList.remove(`on`),2800)}key(e){if(e.target.closest(`input,textarea`)){e.key===`Escape`&&this.close();return}if(e.metaKey||e.ctrlKey||e.altKey||e.key===`Escape`&&this.opts.back())return;let t=e.key.toLowerCase();t===`/`?(e.preventDefault(),this.toggle(`search`)):t===`?`?this.toggle(`about`):t===`l`?this.toggle(`layers`):t===`p`?this.toggle(`places`):t===`t`?this.toggle(`time`):t===`m`?this.setAmbient(!this.ambient):t===`h`?document.body.classList.toggle(`bare`):t===`u`?this.underground(!this.fleet.xray):t===`n`?this.en.rig.flyTo({az:0},.8):t===`escape`&&(this.ambient?this.setAmbient(!1):this.open?this.close():this.select(null))}underground(e){this.fleet.xray=+!!e,this.say(e?`Underground view`:`Surface view`)}renderMast(){let e=this.clock.now();this.clockEl.textContent=Ep(e),this.dateEl.textContent=new Date(e).toLocaleDateString(pp,{timeZone:_.tz,weekday:`long`,month:`long`,day:`numeric`})+(hp(e)?` · ${hp(e)}`:``);let t=this.clock.weather(),n=this.live.get(`tide`),r=[];t?.tempC!=null&&r.push(_p(t.tempC)),t?.text?r.push(String(t.text)):t?.wx&&r.push(t.wx),t?.windMps>5&&r.push(`${Yp(t.windDir??0)} wind ${vp(t.windMps)}`),n?.trend&&this.clock.isLive&&r.push(`tide ${n.trend}`),this.wxEl.textContent=r.join(` · `).replace(/^(-?\d+°) · (.)/,(e,t,n)=>`${t} · ${n.toUpperCase()}`)}renderStatus(){let e=[...this.live.health.values()].filter(e=>e.state!==`dormant`),t=e.filter(e=>e.state===`error`||e.state===`stale`).length,n=this.status;n.className=`status `+(this.live.connected?t>e.length*.25?`warn`:`ok`:`off`);let r=[...this.fleet.tracks.values()].length;n.replaceChildren(Q(`i`),this.live.connected?`${r.toLocaleString()} moving · metro by timetable; buses, planes and cars simulated`:`Reconnecting…`)}feedItems(){let e=this.clock.now(),t=[],n=this.clock.isLive?[...this.live.obs.values()]:this.clock.pastObs;for(let e of n)(!this.hood||e.lat!=null&&this.inHood(e.lon,e.lat))&&t.push({t:e.t,id:e.id,text:e.text,sub:e.certainty===`observed`?``:e.certainty===`correlation`?`Coincidence in the data`:`Inferred`,w:e.weight,act:()=>this.select({t:`obs`,id:e.id},!0),c:`o-`+e.certainty,icon:e.kind});for(let n of this.live.events.values()){if(n.t>e+6e4||n.severity<1&&!(this.world.isLive(n,e)&&(!n.end||!n.start||n.end-n.start<18e6)&&[`sports`,`concert`,`theater`,`festival`,`fireworks`,`parade`,`market`,`satellite-pass`].includes(n.kind))||n.basis===`historical`||n.start&&n.start>e+108e5||n.end&&n.end<e||e-Math.max(n.t,n.start??0)>1296e5&&n.severity<2)continue;let r=Ku(n);!r||!r.on&&n.severity<2||(!this.hood||n.lat!=null&&this.inHood(n.lon,n.lat))&&t.push({t:Math.min(e,Math.max(n.t,n.start&&n.start<=e?n.start:0)),id:n.id,text:n.title,sub:n.place&&!n.title.includes(n.place)?n.place:``,w:.3+n.severity*.18+(this.world.isLive(n,e)?.1:0),act:()=>this.select({t:`event`,id:n.id},!0),c:`sev`+n.severity,icon:r.icon})}let r=new Set;return t.sort((t,n)=>n.w*2.4-(e-n.t)/72e5-(t.w*2.4-(e-t.t)/72e5)).filter(e=>{let t=e.text.slice(0,46);return!r.has(t)&&(r.add(t),!0)}).slice(0,24).sort((e,t)=>t.t-e.t)}feedKey=``;renderFeed(){if(this.feedEl.hidden)return;let e=this.feedItems(),t=this.clock.now(),n=e.map(e=>e.id+e.text).join(`|`)+this.hood;if(n!==this.feedKey){let r=new Set([...this.feedEl.children].map(e=>e.k));this.feedKey=n,this.feedEl.replaceChildren(...e.map(e=>{let n=Q(`li`,{class:e.c+(r.size&&!r.has(e.id)?` new`:``)},Q(`button`,{onclick:e.act},Q(`time`,{},Ap(t-e.t)),Q(`span`,{},e.text,e.sub?Q(`em`,{},e.sub):null)));return n.k=e.id,n.ts=e.t,n})),e.length||this.feedEl.append(Q(`li`,{class:`quiet`},`Nothing notable right now.`))}else for(let e of this.feedEl.children){let n=e.querySelector(`time`);n&&(n.textContent=Ap(t-e.ts))}}select(e,t=!1){if(this.hooks.street&&(this.hooks.street.selected=-1),this.sel=e,this.fleet.selected=e?.t===`entity`?e.id:null,this.world.selected=e&&(e.t===`entity`||e.t===`event`)?e.id:null,this.world.invalidate(),this.lastPanel=``,!e){this.panel.hidden=!0,this.en.rig.follow&&(this.en.rig.follow=null);return}let n=this.where(e);if(t&&n){let t=this.en.rig.goal.dist;this.en.rig.flyTo({x:n[0],z:n[1],dist:Math.min(t,e.t===`entity`&&r.has(this.live.entities.get(e.id)?.kind??`other`)?1800:2600)}),e.t===`entity`&&this.fleet.tracks.has(e.id)&&setTimeout(()=>this.follow(),60)}this.refreshPanel(!0)}where(e){if(e.t===`entity`){let n=this.fleet.tracks.get(e.id);if(n)return[n.x,n.z];let r=this.live.entities.get(e.id);return r?[s(r.lon),t(r.lat)]:null}if(e.t===`event`){let n=this.live.events.get(e.id);if(!n)return null;let r=n.props.venue?this.world.venues.get(String(n.props.venue)):null;return n.lat==null?r?[s(r.lon),t(r.lat)]:null:[s(n.lon),t(n.lat)]}if(e.t===`obs`){let n=this.live.obs.get(e.id)??this.clock.pastObs.find(t=>t.id===e.id);return n?.lat==null?null:[s(n.lon),t(n.lat)]}return[e.x,e.z]}riding=null;rideTimer=null;rideOpened=!1;ride(){if(this.sel?.t!==`entity`)return;let e=this.sel.id,t=this.en.rig,n=this.fleet.tracks.get(e);if(!n)return;let r=n.kind===`aircraft`||n.kind===`helicopter`,i=n.kind===`ferry`||n.kind===`vessel`;t.startFollow(()=>this.fleet.pos(e)),t.goal.dist=r?420:i?260:240,t.goal.tilt=r?18:i?24:38,this.riding=e,this.rideTimer||=(this.en.r.domElement.addEventListener(`pointerdown`,()=>{this.riding=null}),setInterval(()=>{let e=this.riding?this.fleet.tracks.get(this.riding):null;if(!e||!t.follow){this.riding&&(this.riding=null,this.refreshPanel(!0)),this.rideOpened&&(this.rideOpened=!1,this.underground(!1));return}t.goal.az=t.pose.az+((e.hd-t.pose.az)%360+540)%360-180;let n=e.u===1;n&&!this.fleet.xray?(this.underground(!0),this.rideOpened=!0):!n&&this.rideOpened&&(this.rideOpened=!1,this.underground(!1))},120)),this.refreshPanel(!0)}follow(){if(this.sel?.t!==`entity`)return;let e=this.sel.id;this.en.rig.startFollow(()=>this.fleet.pos(e)),this.en.rig.goal.dist>5200&&(this.en.rig.goal.dist=1900),this.refreshPanel(!0)}tick(e){e-this.panelT>900&&(this.panelT=e,this.refreshPanel(!1)),this.ambient&&e>this.cineHold&&e>this.cineNext&&this.cinematic(e)}row(e,t){return t==null||t===``?null:Q(`div`,{class:`row`},Q(`dt`,{},e),Q(`dd`,{},t))}refreshPanel(e){let t=this.sel;if(!t)return;let n=[];if(t.t===`entity`){let e=this.live.entities.get(t.id)??this.fleet.tracks.get(t.id)?.e;if(!e){this.panel.replaceChildren(this.xbtn(),Q(`p`,{class:`gone`},`No longer reporting.`));return}n=this.entity(e)}else if(t.t===`event`){let e=this.live.events.get(t.id);if(!e){this.select(null);return}n=this.event(e)}else if(t.t===`obs`){let e=this.live.obs.get(t.id)??this.clock.pastObs.find(e=>e.id===t.id);if(!e){this.select(null);return}n=this.obs(e)}else n=this.place(t);let r=this.panel.querySelector(`.async`),i=n.map(e=>e?.textContent??``).join(`¦`)+ +!!this.en.rig.follow;if(!e&&i===this.lastPanel)return;this.lastPanel=i,this.panel.hidden=!1;let a=this.panel.scrollTop;this.panel.replaceChildren(this.xbtn(),...n.filter(Boolean)),r&&!e?this.panel.append(r):(t.t===`entity`||t.t===`event`||t.t===`place`||t.t===`building`)&&this.extra(t),this.panel.scrollTop=e?0:a,t.t===`building`&&this.opts.offer(t.id,()=>this.sel===t)}xbtn(){return Q(`button`,{class:`x`,"aria-label":`Close`,onclick:()=>this.select(null)},wp(Gp.x,14))}prov(e,t,n){let r=this.clock.now()-t,i=this.live.health.get(e);return Q(`p`,{class:`prov`+(n===`observed`?``:` soft`)},Q(`b`,{},Kp[n]??n),r>-6e4&&r<3456e7?` · ${Ap(r)} ago`:``,` · ${this.srcName(e)}`,i?.state===`stale`||i?.state===`error`?Q(`em`,{},` · source not responding`):``)}names=new Map;srcName(e){return this.names.get(e)??e}setNames(e){for(let t of e)this.names.set(t.id,t.name)}entity(e){let t=e.props,n=e.kind===`aircraft`||e.kind===`helicopter`,i=r.has(e.kind),a=[],o=e.label,s=Gu(e)?.name??e.kind,c=this.fleet.tracks.get(e.id);if(n)s=t.typeName??t.type??(e.kind===`helicopter`?`Helicopter`:`Aircraft`),a.push(t.agl==null?t.from||t.to?this.row(`Route`,[t.from,t.to].filter(Boolean).join(` → `)):null:this.row(`Hospital`,t.hospital||null),t.agl==null?this.row(`Altitude`,t.onGround?`On the ground`:e.alt==null?null:`${bp(e.alt)}${t.vr>1.5?`, climbing`:t.vr<-1.5?`, descending`:``}`):this.row(`Above the ground`,t.onGround?`Landed`:yp(t.agl)),this.row(`Speed`,e.speed?xp(e.speed):null),this.row(`Heading`,e.heading==null?null:Yp(e.heading)),this.row(`Callsign`,t.callsign===o?null:t.callsign));else if(e.kind===`vessel`)s=t.class?`${t.class[0].toUpperCase()}${t.class.slice(1)} vessel`:`Vessel`,a.push(this.row(`Status`,t.status),this.row(`Destination`,t.dest),this.row(`Speed`,e.speed==null?null:Sp(e.speed)),this.row(`Length`,t.length?`${Math.round(t.length)} m`:null));else if(i)s={subway:Up.layers?.rail?`Metro`:`Subway`,lightrail:`Trolley`,commuter:Up.layers?.commuter?`Suburban metro`:`Commuter rail`,bus:`Bus`,silverline:`Silver Line`,ferry:`Ferry`,shuttle:`Shuttle`,amtrak:`Amtrak`}[e.kind],o=[`Red`,`Orange`,`Blue`].includes(t.route)?`${t.route} Line`:/^Green/.test(t.route)?`Green Line ${t.route.slice(-1)}`:t.route===`Mattapan`?`Mattapan trolley`:e.label,a.push(this.row(`Toward`,t.to),this.row(qp[t.status]??`Stop`,t.stop),this.row(`Crowding`,Jp[t.occupancy]),this.row(`Car`,t.vehicle),this.row(`Train`,t.train),this.row(`Line`,t.line),this.row(`Left its first station`,t.leftAt),this.row(`Speed`,e.speed?vp(e.speed):null),c?.u===1?this.row(`Position`,`Underground`):null);else if(e.kind===`bikeshare`)s=Up.bikeshare??`Bike share`,a.push(this.row(`Bikes`,`${t.bikes??0}${t.ebikes?`, ${t.ebikes} electric`:``}`),this.row(`Open docks`,t.docks),this.row(`Status`,t.status));else if(e.kind===`station`)s=`Station`,a.push(Q(`div`,{class:`lines`},...(t.names??t.lines??[]).map((e,n)=>Q(`span`,{style:`--c:${/^#[0-9a-f]{3,8}$/i.test(t.colors?.[n]??``)?t.colors[n]:`#777`}`},e))),this.row(`Accessible`,t.accessible==null?null:t.accessible?`Yes`:`No`),this.row(`Entrances`,t.entrances),this.row(`Facilities`,t.facilities));else{for(let e of(t.readings??[]).slice(0,10))a.push(this.row(e.name,`${e.value}${e.unit?` `+e.unit:``}`));for(let[e,n]of Object.entries(t))![`readings`,`color`,`image`,`url`,`layer`,`venue`,`colors`,`lines`,`names`,`modes`,`stopId`,`path`,`attribution`,`lat`,`lon`].includes(e)&&(typeof n==`string`||typeof n==`number`)&&a.length<10&&a.push(this.row(e.replace(/([A-Z])/g,` $1`).replace(/^./,e=>e.toUpperCase()),String(n)));e.kind===`venue`&&(s=`Venue`)}let l=Mp(t.image),u=Mp(t.url);return[Q(`p`,{class:`kick`},s),Q(`h2`,{},o),l?Q(`figure`,{},Q(`img`,{src:`/api/img?u=`+encodeURIComponent(l)+`&t=`+Math.floor(Date.now()/6e4),alt:e.label,loading:`lazy`}),t.attribution?Q(`figcaption`,{},t.attribution):null):null,Q(`dl`,{},...a.filter(Boolean)),i?Q(`div`,{class:`acts`},this.en.rig.follow?Q(`button`,{onclick:()=>{this.en.rig.follow=null,this.refreshPanel(!0)}},`Stop following`):Q(`button`,{class:`pri`,onclick:()=>this.follow()},`Follow`),Q(`button`,{onclick:()=>this.ride(),title:`Follow from just behind, turning as it turns`},this.riding===e.id?`Riding`:`Ride along`),u?Q(`a`,{href:u,target:`_blank`,rel:`noopener noreferrer`},`More`):null):Q(`div`,{class:`acts`},Q(`button`,{onclick:()=>this.fly(e.lon,e.lat)},`Go there`),u?Q(`a`,{href:u,target:`_blank`,rel:`noopener noreferrer`},`More`):null),this.prov(e.source,e.t,e.basis),n&&t.agl!=null?Q(`p`,{class:`note`},`The hospital and its helipad are real. The flight is made up.`):n?Q(`p`,{class:`note`},(fp?`Altitude is compressed in the scene above 250 m.`:`Altitude is compressed in the scene above 800 ft.`)+(e.basis===`simulated`?` This is a stand-in on the real runway and approach, not a real flight.`:` Routes are community schedules and can be wrong.`)):null]}event(e){let t=e.props,n=this.clock.now(),r=Mp(e.url),i=e.start?(t.allDay?Dp(e.start):kp(e.start,n))+(e.end&&e.end>e.start+6e4&&e.end-e.start<3456e6&&!t.allDay?` – ${Op(e.end)===Op(e.start)?Ep(e.end):kp(e.end,n)}`:``):null,a=[`venue`,`path`,`polygon`,`state`,`color`,`layer`,`home`,`away`,`score`,`allDay`,`league`,`period`,`url`,`image`,`approx`],o=e.kind===`311`?`311 request`:(e.kind[0].toUpperCase()+e.kind.slice(1)).replace(/-/g,` `);return[Q(`p`,{class:`kick`},t.league??o,this.world.isLive(e,n)?Q(`b`,{class:`live`},`now`):null),Q(`h2`,{},e.title),t.home&&t.away&&t.score?Q(`p`,{class:`score`},String(t.score),t.period?Q(`em`,{},String(t.period)):null):null,e.detail?Q(`p`,{class:`detail`},e.detail):null,Q(`dl`,{},...[this.row(`When`,i),this.row(`Where`,e.place),...Object.entries(t).filter(([e,t])=>!a.includes(e)&&(typeof t==`string`||typeof t==`number`)).slice(0,5).map(([e,t])=>this.row(e.replace(/([A-Z])/g,` $1`).replace(/^./,e=>e.toUpperCase()),String(t))),t.approx?this.row(`Location`,`Approximate by design`):null].filter(Boolean)),Q(`div`,{class:`acts`},this.where({t:`event`,id:e.id})?Q(`button`,{onclick:()=>this.select({t:`event`,id:e.id},!0)},`Go there`):null,r?Q(`a`,{href:r,target:`_blank`,rel:`noopener noreferrer`},`Source`):null),this.prov(e.source,e.t,e.basis),e.kind===`crime-report`||e.kind===`fire-report`||e.kind===`crash`?Q(`p`,{class:`note`},`A published record of the past, delayed and generalized. It is not an active emergency.`):null]}obs(e){let t={observed:`Observed fact`,correlation:`Correlation: these happened together. One may not have caused the other`,inferred:`Inferred explanation: a plausible guess, not a reported fact`},n=e.evidence.map(e=>this.live.events.get(e)??this.live.entities.get(e)).filter(Boolean);return[Q(`p`,{class:`kick`},`City activity`),Q(`h2`,{class:`obs`},e.text),Q(`p`,{class:`cert `+e.certainty},t[e.certainty]),n.length?Q(`div`,{class:`ev`},Q(`h3`,{},`Based on`),...n.slice(0,8).map(e=>Q(`button`,{onclick:()=>this.select(`title`in e?{t:`event`,id:e.id}:{t:`entity`,id:e.id},!0)},`title`in e?e.title:e.label))):null,Q(`p`,{class:`prov`},`${kp(e.t,this.clock.now())} · ${e.sources.map(e=>this.srcName(e)).join(`, `)}`)]}place(e){if(e.t===`place`)return[Q(`p`,{class:`kick`},e.kind),Q(`h2`,{},e.name),e.act?Q(`button`,{class:`act`,onclick:e.act[1]},e.act[0]):null,e.rows?Q(`dl`,{},...e.rows.map(([e,t])=>this.row(e,t)).filter(Boolean)):null,e.prov?Q(`p`,{class:`prov soft`},e.prov,...e.link?[` `,Q(`a`,{href:e.link,target:`_blank`,rel:`noopener`},`Website`)]:[]):null,e.img?Q(`img`,{class:`stopimg`,src:e.img[0],alt:e.img[1]||``,loading:`lazy`,onerror:e=>e.target.remove()}):null,...e.text?e.text.split(/\n\n+/).map(e=>Q(`p`,{class:`stoptext`},e)):[],e.next?Q(`p`,{class:`prov soft`},`On to the next stop: `,e.next):null,e.more&&Mp(e.more)?Q(`p`,{class:`credits`},Q(`a`,{href:e.more,target:`_blank`,rel:`noopener noreferrer`},`More about this place`)):null,e.credit?Q(`p`,{class:`prov soft`},`Text${e.img?`, picture`:``}: ${e.credit}${e.img?.[2]?` (picture: ${e.img[2]})`:``}`):null,...e.end?this.tourEnd():[]];let t=e.rec,n=this.hoodAt(e.x,e.z),r=(/^\d/.test(e.name)&&e.name===e.name.toUpperCase()?``:e.name)||t?.l?.[0]||t?.h?.[0]||t?.a||e.name||`Building`,i=e=>Math.round(e).toLocaleString(pp),a=(e,t)=>t&&Mp(t)?Q(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`},e):e,o=[this.row(`Height`,yp(e.top-e.base)),e.base>-2?this.row(`Ground`,`${yp(e.base+(_.datumM??0))} above sea level`):null],s=[];if(t){let n=t.h?.[4],c=n&&e.recMeta?.links?.h?e.recMeta.links.h.replace(`{id}`,encodeURIComponent(n)):null,l=t.e,u=t.d,d=e.recMeta?.year?` (${e.recMeta.year})`:``;o.unshift(t.a&&t.a!==r?this.row(`Address`,t.a):null,this.row(`Built`,t.y?`${t.c?`c. `:``}${t.y}${t.m?`, remodelled ${t.m}`:``}`:t.h?.[1]?`${t.h[1]}`:null),this.row(`Use`,t.u?`${t.u}${t.n?`, ${i(t.n)} home${t.n===1?``:`s`}`:``}`:null),this.row(`Type`,t.t),this.row(`Floors`,t.f&&t.hb?.startsWith(`Est`)?`about ${t.f}`:t.f),this.row(`Outline`,t.os),this.row(`Height source`,t.hb),this.row(`Floor area`,t.s?Cp(t.s):null),t.r?this.row(`Rooms`,[t.r[0]?`${t.r[0]} bedroom${t.r[0]===1?``:`s`}`:null,t.r[1]||t.r[2]?`${t.r[1]+t.r[2]/2} bath${t.r[1]+t.r[2]/2===1?``:`s`}`:null].filter(Boolean).join(`, `)):null,this.row(`Walls`,t.w),this.row(`Heating`,t.q)),s.push([`Ownership`,[this.row(`Owner`,t.o),t.v?this.row(`Assessed${d}`,`$${i(t.v[0])}${t.v[1]&&t.v[2]?` · land $${i(t.v[1])}, building $${i(t.v[2])}`:``}`):null,t.x?this.row(`Tax${d}`,`$${i(t.x)}`):null]]),s.push([`History`,[t.l?this.row(`Landmark`,Q(`span`,{},a(t.l[0],t.l[3]),`${/pending/i.test(t.l[1])?`, pending`:``}${t.l[2]?`, designated ${t.l[2]}`:``}`)):null,t.h&&(t.h[0]||t.h[2]||t.h[3])?this.row(`Inventory`,Q(`span`,{},a([t.h[0]&&t.h[0]!==r?t.h[0]:null,t.h[2],t.h[1]&&t.h[1]!==t.y?`built ${t.h[1]}`:null].filter(Boolean).join(` · `)||`Inventory record`,c))):null,t.h?.[3]?this.row(`By`,t.h[3]):null,t.h?.[5]?this.row(`Listed`,t.h[5]):null]]),s.push([l?`Energy and plans`:`Plans`,[l&&(l[3]!=null||l[2]!=null)?this.row(`Energy`,[l[3]==null?null:`${i(l[3])} t CO₂e${l[0]?` in ${l[0]}`:``}`,l[2]==null?null:`${l[2]} kBtu per sq ft`,l[4]?`Energy Star ${l[4]}`:null].filter(Boolean).join(` · `)):null,u?this.row(/complete/i.test(u[1])?`Project`:`Planned`,Q(`span`,{},a(u[0],u[2]),[u[1]?`, ${u[1].toLowerCase()}`:``,u[3]?`, ${i(u[3])} homes`:``,u[4]?`, ${Cp(u[4])}`:``].join(``))):null]])}let c=this.hooks.market?.around(e.x,e.z)??[];c.length&&s.push([`Homes around here`,c.map(([e,t])=>this.row(e,t))]);let l=t&&e.recMeta?.sources?[...new Set([`y`,`e`,`l`,`d`,`h`].filter(e=>e===`y`||t[e]).map(t=>e.recMeta.sources[t]).filter(Boolean))]:[];return[Q(`p`,{class:`kick`},e.kick??n??`Building`),Q(`h2`,{},r),Q(`dl`,{},...o.filter(Boolean)),...s.filter(([,e])=>e.some(Boolean)).flatMap(([e,t])=>[Q(`h3`,{class:`part`},e),Q(`dl`,{},...t.filter(Boolean))]),l.length?Q(`p`,{class:`prov soft`},`Record: ${l.join(`; `)}.${e.recMeta?.by===`parcel`?` Kept by lot, so every building on the lot shows the same record.`:``}`):null,c.length?Q(`p`,{class:`prov soft`},this.hooks.market.note):null,e.prov?Q(`p`,{class:`prov soft`},e.prov):Up.buildingCore&&n?Q(`p`,{class:`prov soft`},Up.buildingCore):Q(`p`,{class:`prov soft`},Up.buildingRest??`Footprint: OpenStreetMap and Overture. Height: recorded where known, otherwise estimated from the kind of building`)]}async wiki(e,t,n){try{let r=await fetch(`/city/wiki/${e[0]}.json`);if(!r.ok||!n()||!t.isConnected)return;let i=await r.json(),a=(e,t)=>t&&Mp(t)?Q(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`},e):e;t.prepend(Q(`div`,{class:`wiki`},Q(`h3`,{},i.text?`From Wikipedia`:`On Wikimedia Commons`),i.picture?Q(`figure`,{},Q(`img`,{src:`/city/wiki/${e[0]}.jpg`,alt:i.name??e[1],loading:`lazy`,onerror:e=>e.target.closest(`figure`)?.remove()}),Q(`figcaption`,{},a([`Picture`,i.by?`: ${i.by}`:``,i.licence?`, ${i.licence}`:``].join(``),i.page))):null,i.text?Q(`p`,{class:`stoptext`},i.text):null,i.url?Q(`p`,{class:`credits`},a(`Read “${i.name??e[1]}” on Wikipedia`,i.url),` · text under CC BY-SA 4.0`):null))}catch{}}async extra(e){let t=this.where(e);if(!t||e.t===`obs`)return;let n=Q(`div`,{class:`async`});this.panel.append(n),e.t===`building`&&e.id&&!e.rec&&Vp(e.id).then(t=>{t&&this.sel===e&&(e.rec=t.rec,e.recMeta=t.meta,this.refreshPanel(!1),t.rec.wk&&this.wiki(t.rec.wk,n,()=>this.sel===e))});let i=e.t===`entity`?this.live.entities.get(e.id):null;if(i?.kind===`station`&&i.props.stopId){let e=async()=>{if(n.isConnected){try{let e=await fetch(`/api/predictions?stop=`+encodeURIComponent(String(i.props.stopId)));if(e.ok){let t=await e.json();n.replaceChildren(Q(`h3`,{},`Departures`),...t.length?t.slice(0,9).map(e=>Q(`div`,{class:`dep`},Q(`i`,{style:`--c:${/^#[0-9a-f]{3,8}$/i.test(e.color??``)?e.color:`#888`}`}),Q(`span`,{},e.headsign??e.route),Q(`b`,{class:e.basis===`scheduled`?`sch`:``,title:e.basis===`scheduled`?`Timetable only`:`Predicted`},e.status?Q(`em`,{},e.status):null,e.minutes==null?``:e.minutes<=0?`now`:e.minutes<60?`${e.minutes} min`:Ep(e.t??Date.now()+e.minutes*6e4)))):[Q(`p`,{class:`quiet`},`No departures predicted.`)])}}catch{}setTimeout(e,3e4)}};e();return}if(i&&r.has(i.kind))return;let a=i?.kind===`venue`?String(i.props.venue):null,o=this.clock.now(),s=[...this.live.events.values()].filter(e=>a?e.props.venue===a:!1).sort((e,t)=>(e.start??e.t)-(t.start??t.t)).slice(0,8);if(s.length&&n.append(Q(`h3`,{},`On here`),...s.map(e=>Q(`button`,{class:`near`,onclick:()=>this.select({t:`event`,id:e.id})},Q(`span`,{},e.title),Q(`em`,{},e.start?e.props.allDay?Dp(e.start):kp(e.start,o):``)))),!a&&this.clock.isLive)try{let i=await(await fetch(`/api/near?lat=${d(t[1]).toFixed(5)}&lon=${c(t[0]).toFixed(5)}&r=320`)).json(),a=`id`in e?e.id:``,s=[...i.entities.filter(e=>!r.has(e.kind)&&e.id!==a&&[`station`,`venue`,`camera`,`gauge`,`bikeshare`,`art`].includes(e.kind)).slice(0,4),...i.events.filter(e=>e.id!==a&&![`311`,`permit`,`construction`,`crash`].includes(e.kind)&&(!e.end||e.end>o)).slice(0,5)];s.length&&n.isConnected&&n.append(Q(`h3`,{},`Nearby`),...s.map(e=>Q(`button`,{class:`near`,onclick:()=>this.select({t:e.title?`event`:`entity`,id:e.id},!0)},Q(`span`,{},e.title??e.label),Q(`em`,{},`${e.d} m`))))}catch{}}fly(e,n,r=1500){this.en.rig.flyTo({x:s(e),z:t(n),dist:Math.min(this.en.rig.goal.dist,r)})}toggle(e){this.open===e?this.close():(this.close(),this.open=e,this.drawer.hidden=!1,this.drawer.className=`drawer d-`+e,document.getElementById(`b-`+e)?.classList.add(`on`),{search:()=>this.renderSearch(),layers:()=>this.renderLayers(),places:()=>this.renderPlaces(),time:()=>this.renderTime(),sources:()=>void this.renderSources(),settings:()=>this.renderSettings(),about:()=>this.renderAbout()}[e]?.())}close(){this.open=``,this.drawer.hidden=!0,this.drawer.replaceChildren(),document.querySelectorAll(`.ib.on`).forEach(e=>e.classList.remove(`on`)),document.activeElement?.blur?.()}renderLayers(){let e=[...new Set(Vu.map(e=>e.group))],t=new Map;for(let e of this.live.entities.values()){let n=Gu(e);n&&t.set(n.id,(t.get(n.id)??0)+1)}for(let e of this.live.events.values()){let n=Ku(e);n&&t.set(n.id,(t.get(n.id)??0)+1)}this.drawer.replaceChildren(Q(`div`,{class:`dh`},Q(`h2`,{},`Layers`),Q(`button`,{onclick:()=>{let e=Vu.some(e=>e.on);for(let t of Vu)t.on=!e;this.layerChange(),this.renderLayers()}},Vu.some(e=>e.on)?`Clear`:`All`)),...[this.mapBy()].filter(e=>e!==null),...e.map(e=>Q(`fieldset`,{},Q(`legend`,{},e),...Vu.filter(t=>t.group===e).map(e=>{let n=t.get(e.id)??Math.max(0,e.own??0);return Q(`label`,{class:`ly`+(!n&&!e.own&&![`traffic`,`clouds`,`radar`].includes(e.id)?` none`:``)},Q(`input`,{type:`checkbox`,checked:e.on,onchange:t=>{e.on=t.target.checked,this.layerChange()}}),e.overlay?Q(`i`,{class:`sw`,style:`--c:${e.color}`}):wp(lp(e.icon),17),Q(`span`,{},e.name,e.note?Q(`em`,{},e.note):null),Q(`b`,{},n?n.toLocaleString():``))}))),Q(`fieldset`,{},Q(`legend`,{},`View`),this.sw(`Underground`,!!this.fleet.xray,e=>this.underground(e)),this.sw(`Names`,this.labelsOn(),e=>this.setLabels(e)),this.sw(`Trails`,this.fleet.trails,e=>this.fleet.trails=e),this.sw(`Plain model`,!!Xp(`plain`,!1),e=>{Zp(`plain`,e),this.hooks.plain(e)})))}mapBy(){let e=this.hooks.market;if(!e?.d)return null;let t=(t,n)=>Q(`button`,{class:e.mode===t?`on`:``,"aria-pressed":e.mode===t,onclick:()=>{e.show(t),this.renderLayers()}},n),[n,r,i]=e.legend();return Q(`fieldset`,{},Q(`legend`,{},`Colour the buildings by`),Q(`div`,{class:`seg`},t(`none`,`Themselves`),t(`prices`,`Home prices`),t(`age`,`Age`)),e.mode===`none`?null:Q(`div`,{class:`ramp `+i},Q(`i`),Q(`span`,{},n),Q(`span`,{},r)),Q(`div`,{class:`seg`},Q(`button`,{class:e.usd?``:`on`,onclick:()=>{e.setUsd(!1),this.renderLayers()}},`Toman`),Q(`button`,{class:e.usd?`on`:``,onclick:()=>{e.setUsd(!0),this.renderLayers()}},`US dollars`)))}labelsOn=()=>!0;setLabels=()=>{};layerChange(){Xu(),this.world.invalidate(),this.hooks.radar(),this.hooks.overlays?.(),this.renderFeed()}sw(e,t,n){return Q(`label`,{class:`ly`},Q(`input`,{type:`checkbox`,checked:t,onchange:e=>n(e.target.checked)}),Q(`i`),Q(`span`,{},e),Q(`b`))}renderSearch(){let e=Q(`input`,{type:`search`,placeholder:`A place, route, flight, vessel or event`,"aria-label":`Search`,autocomplete:`off`,spellcheck:!1}),t=Q(`ul`,{class:`res`}),n=null,i=()=>{let i=e.value.trim().toLowerCase(),o=[];if(i.length<1){t.replaceChildren(Q(`li`,{class:`hint`},Up.searchHint??`Try a street, a place, a flight or a route.`)),n=null;return}let s=e=>{let t=a(e).toLowerCase();return t===i||t.split(` · `).includes(i)?5:t.startsWith(i)?3:t.includes(` `+i)?2:+!!t.includes(i)};for(let e of this.live.entities.values()){let t=e.props,n=r.has(e.kind),i=n&&e.kind!==`aircraft`&&e.kind!==`vessel`?`${[`Red`,`Orange`,`Blue`].includes(t.route)?t.route+` Line`:/^Green/.test(t.route??``)?`Green Line `+t.route.slice(-1):e.label}${t.to?` to `+t.to:``}`:e.label,a=Math.max(s(i),s(String(t.callsign??``)),s(String(t.typeName??``))*.7,e.kind===`station`?s(e.label)*1.3:0,e.kind===`venue`?s(e.label)*1.5:0);a>0&&o.push({n:i,s:t.typeName??(n?t.stop?`near ${t.stop}`:e.kind:Gu(e)?.name??e.kind),w:a*(n?.95:1),f:()=>this.select({t:`entity`,id:e.id},!0)})}for(let e of this.live.events.values()){let t=Math.max(s(e.title),s(e.place??``)*.6);t>0&&o.push({n:e.title,s:[e.place,e.start?kp(e.start):``].filter(Boolean).join(` · `),w:t*.85,f:()=>this.select({t:`event`,id:e.id},!0)})}if(i.length>1){for(let e of this.hooks.culture?.search(i)??[])o.push({n:e.n,s:e.s,w:(e.kind?2.2:Math.max(.8,s(e.n)))*(e.r?1.3:1.9),f:()=>this.venue(e.i,!0)});for(let e of this.hooks.ski?.search(i)??[])o.push({n:e.n,s:e.s,w:Math.max(1,s(e.n))*2,f:()=>this.resort(e.i,!0)})}if(i.length>1)for(let e of this.hooks.street?.search(i)??[]){let t=s(e.n);t>0&&o.push({n:e.n,s:e.s,w:t*.9,f:()=>this.shop(e.i,!0)})}for(let e of this.poi){let t=s(e.n);t>0&&o.push({n:e.n,s:e.k,w:t*(1+e.w*.4),f:()=>{this.select({t:`place`,name:e.n,kind:e.k,x:e.x,z:e.z},!0)}})}for(let e of this.streets){let t=s(e[0]);t>0&&o.push({n:e[0],s:this.hoodAt(e[1],e[2])??`Street`,w:t*.8,f:()=>{this.select({t:`place`,name:e[0],kind:`Street`,x:e[1],z:e[2]},!0)}})}for(let e of this.hoods){let t=s(e.n);t>0&&o.push({n:e.n,s:_.units===`metric`?`Neighbourhood`:`Neighborhood`,w:t*1.8,f:()=>this.explore(e.n)})}let c=new Map;o.sort((e,t)=>t.w-e.w);let l=o.filter(e=>{let t=e.n+e.s,n=c.get(e.n)??0;return c.set(e.n,n+1),n<2&&!c.has(`#`+t)&&c.set(`#`+t,1)}).slice(0,14);n=l[0]?.f??null,t.replaceChildren(...l.map(e=>Q(`li`,{},Q(`button`,{onclick:()=>{this.close(),e.f()}},Q(`span`,{},e.n),Q(`em`,{},e.s))))),l.length||t.append(Q(`li`,{class:`hint`},`No match.`))};e.addEventListener(`input`,i),e.addEventListener(`keydown`,e=>{if(e.key===`Enter`&&n){let e=n;this.close(),e()}e.key===`ArrowDown`&&(e.preventDefault(),t.querySelector(`button`)?.focus())}),this.drawer.replaceChildren(e,t),i(),e.focus()}venue(e,t=!1){let n=this.hooks.culture.card(e);this.select({t:`place`,...n}),t&&this.en.rig.flyTo({x:n.x,z:n.z,dist:Math.min(this.en.rig.goal.dist,520),tilt:34})}resort(e,t=!1){let n=this.hooks.ski.card(e);this.select({t:`place`,...n,ski:e}),(t||Math.hypot(n.x-this.en.rig.goal.x,n.z-this.en.rig.goal.z)>9e3)&&this.en.rig.flyTo({x:n.x,z:n.z,dist:5200,tilt:27})}refreshResort(){this.sel?.t===`place`&&this.sel.ski!=null&&this.resort(this.sel.ski)}shop(e,t=!1){let n=this.hooks.street,r=n.card(e,this.hooks.market?.shops(n.d.x[e],n.d.z[e])??[]);this.select({t:`place`,...r}),n.selected=e,t&&this.en.rig.flyTo({x:r.x,z:r.z,dist:Math.min(this.en.rig.goal.dist,240),tilt:38})}renderPlaces(){this.renderViews();let e=this.drawer,t=e.children.length;if(this.renderTours(),this.hoods.length>60){let n=e.children[2];for(let r of[...e.children].slice(t))e.insertBefore(r,n)}}renderTours(){let e=this.hooks.tours;e?.tours.length&&this.drawer.append(Q(`div`,{class:`dh`},Q(`h2`,{},`Tours`)),...e.tours.map(t=>Q(`button`,{class:`near tour`+(e.current===t?` on`:``),onclick:()=>{this.close(),this.tour(t.id,0)}},Q(`span`,{},t.title),Q(`em`,{},`${t.stops.length} stops${t.stops.some(e=>e.a)?` · narrated`:``}`))),Q(`p`,{class:`quiet`},[...new Set(e.tours.map(e=>e.credit))].join(`, `)+`.`))}tour(e,t){let n=this.hooks.tours;if(!n)return;let r=document.getElementById(`tourbar`);if(e==null){n.current?.stops.some(e=>e.m)&&this.hooks.market?.show(`none`),n.start(null),r&&document.body.removeChild(r),this.sel?.t===`place`&&this.sel.text&&this.select(null);return}n.current?.id!==e&&n.start(e);let i=n.current;if(!i)return;t=Math.max(0,Math.min(i.stops.length-1,t)),n.at=t;let a=i.stops[t];i.stops.some(e=>e.m)&&this.hooks.market?.show(a.m??`none`),this.en.rig.flyTo(a.v?{x:a.x,z:a.z,dist:a.v[0]*(innerWidth<innerHeight?1.25:1),az:a.v[1],tilt:a.v[2]}:{x:a.x,z:a.z,dist:520,tilt:52}),this.select({t:`place`,name:a.n,kind:`${i.title} · stop ${t+1} of ${i.stops.length}`,x:a.x,z:a.z,text:a.t,next:t+1<i.stops.length?a.d:null,img:a.i?[n.image(i,t),a.i[1],a.i[2]]:null,more:a.u,credit:i.credit,end:t+1>=i.stops.length},!a.v);let o=r??Q(`div`,{id:`tourbar`,role:`region`,"aria-label":`Tour`});r||document.body.append(o);let s=n.audio(i,t),c=s?Q(`audio`,{src:s,controls:!0,autoplay:!0,preload:`auto`}):null;c&&c.addEventListener(`ended`,()=>{n.current===i&&n.at===t&&t+1<i.stops.length&&this.tourAuto&&setTimeout(()=>{n.current===i&&n.at===t&&this.tour(e,t+1)},2500)}),o.replaceChildren(...[Q(`div`,{class:`tt`},Q(`b`,{},i.title),Q(`span`,{},`${t+1} of ${i.stops.length} · ${a.n}`)),Q(`button`,{disabled:t===0,onclick:()=>this.tour(e,t-1)},`Back`),c??Q(`span`,{class:`quiet`},``),Q(`button`,{disabled:t+1>=i.stops.length,onclick:()=>this.tour(e,t+1)},`Next`),s?Q(`label`,{class:`auto`,title:`Move on when the narration ends`},Q(`input`,{type:`checkbox`,checked:this.tourAuto,onchange:e=>{this.tourAuto=e.target.checked}}),`Auto`):null,Q(`button`,{onclick:()=>this.tour(null,0)},`End`)].filter(Boolean))}tourAuto=!0;tourEnd(){let e=_.by,t=this.signup(`bd-email-tour`);return e&&t?[Q(`p`,{class:`credits end`},`That was the last stop. `,_.title,` is by `,e.url?this.a(e.name,e.url):e.name,`.`),t]:[]}renderViews(){let e=Xp(`views`,[]),t=e=>{innerWidth<640&&this.close(),this.en.rig.flyTo(e)};this.drawer.replaceChildren(Q(`div`,{class:`dh`},Q(`h2`,{},`Views`)),Q(`div`,{class:`chips`},...$p.map(([e,n])=>Q(`button`,{onclick:()=>t(n)},e))),Q(`div`,{class:`dh`},Q(`h2`,{},`Saved`),Q(`button`,{onclick:()=>{let t=this.nearName();e.push({n:t,p:{...this.en.rig.goal}}),Zp(`views`,e.slice(-24)),this.renderPlaces()}},`Save this view`)),e.length?Q(`ul`,{class:`res`},...e.map((n,r)=>Q(`li`,{class:`sv`},Q(`button`,{onclick:()=>t(n.p)},Q(`span`,{},n.n)),Q(`button`,{class:`del`,"aria-label":`Remove `+n.n,onclick:()=>{e.splice(r,1),Zp(`views`,e),this.renderPlaces()}},wp(Gp.x,12))))):Q(`p`,{class:`quiet`},`None yet.`),Q(`div`,{class:`dh`},Q(`h2`,{},_.units===`metric`?`Neighbourhoods`:`Neighborhoods`),this.hood?Q(`button`,{onclick:()=>this.explore(null)},`Leave `+this.hood):null),Q(`div`,{class:`chips`},...this.hoods.map(e=>e.n).sort().map(e=>Q(`button`,{class:this.hood===e?`on`:``,onclick:()=>this.explore(e)},e))))}explore(e){let t=this.hoods.find(t=>t.n===e);this.hood=t?t.n:null,this.hooks.drawHood(t?t.r:null),t&&(this.en.rig.flyTo({x:t.x,z:-t.y,dist:Math.min(14e3,Math.max(2200,Math.sqrt(t.a)*2.6)),tilt:44}),this.say(t.n)),this.renderFeed(),this.open===`places`&&this.renderPlaces(),this.feedKey=``}poly(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++)e[i][1]>n!=e[a][1]>n&&t<(e[a][0]-e[i][0])*(n-e[i][1])/(e[a][1]-e[i][1])+e[i][0]&&(r=!r);return r}hoodAt(e,t){return this.hoods.find(n=>this.poly(n.r,e,-t))?.n??null}inHood(e,n){let r=this.hoods.find(e=>e.n===this.hood);return!!r&&this.poly(r.r,s(e),-t(n))}nearName(){let e=this.en.rig.goal,t=`View`,n=1e9;for(let r of this.poi)if(r.w){let i=Math.hypot(r.x-e.x,r.z-e.z);i<n&&(n=i,t=r.n)}return this.hoodAt(e.x,e.z)&&n>500?this.hoodAt(e.x,e.z):t}renderTime(){this.renderClock(),this.renderYear(),this.renderPast(),this.renderFuture()}year=null;span=null;playing=null;yearEls=null;yearText(e){return e==null?`Today`:e===1/0?`To come`:String(e)}renderYear(){let e=this.span;if(!e)return;let t=1800,n=e.to,r=this.year==null?n:this.year===1/0?n+1:this.year,i=Q(`b`,{},this.yearText(this.year)),a=Q(`input`,{type:`range`,min:`1800`,max:String(n+1),step:`1`,value:String(r),"aria-label":`Year`,oninput:e=>this.setYear(+e.target.value,!1),onchange:e=>this.setYear(+e.target.value,!0)});this.yearEls={inp:a,label:i},this.drawer.append(Q(`div`,{class:`dh`},Q(`h2`,{},`The city in a year`),Q(`button`,{onclick:()=>{this.playYears(t),this.renderTime()}},this.playing?`Stop`:`Play from ${t}`)),Q(`div`,{class:`yearrow`},a,i),Q(`p`,{class:`quiet`},`Buildings appear in the year they were built, on the map of that time. Buildings whose age is not recorded always show. One step past today shows what is approved or rising.`))}setYear(e,t){let n=this.span;if(!n)return;this.year=e>n.to?1/0:e>=n.to?null:e;let r=this.year,i=r!=null&&r!==1/0;if(this.en.city.showYear(i?r:null),this.yearEls?.label.isConnected&&(this.yearEls.label.textContent=this.yearText(r),+this.yearEls.inp.value!==e&&(this.yearEls.inp.value=String(e))),!t)return;let a=this.hooks.past;a&&!i?a.show(null):a&&a.best(this.en.rig.pose.x,this.en.rig.pose.z,r).then(e=>{this.year===r&&(a.show(e?.id??null),this.pastNote())}),this.hooks.future?.show(r===1/0||r==null&&this.wantsFuture()),this.pastNote()}playYears(e){if(this.playing){clearInterval(this.playing),this.playing=null;return}let t=this.span;if(!t)return;let n=e;this.setYear(n,!0),this.playing=setInterval(()=>{n++,n>=t.to?(clearInterval(this.playing),this.playing=null,this.setYear(t.to,!0),this.open===`time`&&this.renderTime()):this.setYear(n,n%5==0)},110)}wantsFuture(){return Xp(`future`,!1)===!0}learnYears(){this.en.city.yearSpan().then(e=>{this.span=e})}renderFuture(){let e=this.hooks.future;if(!e?.models.length)return;let t=e.models.filter(e=>e.s).length;this.drawer.append(Q(`div`,{class:`dh`},Q(`h2`,{},`The city to come`)),this.sw(`Show buildings that are approved or rising`,e.on,t=>{Zp(`future`,t),e.show(t)}),Q(`p`,{class:`quiet`},`${e.models.length} buildings: ${e.models.length-t} approved in blue, ${t} under construction in amber. They stand among today's buildings, including any they will replace. ${e.credit}.`))}pastNote(){let e=this.hooks.past,t=e?.current,n=this.year,r=document.getElementById(`pastnote`);if(!t&&n==null){r&&document.body.removeChild(r);return}let i=r??Q(`div`,{id:`pastnote`,role:`status`});r||document.body.append(i);let a=n===1/0?` Buildings approved or rising · ${this.hooks.future?.credit??``}`:t?` ${t.photo?`Air photograph`:t.name.replace(/\s*\([^)]*\)\s*$/,``)}${n!=null&&t.year!==n?` (${t.year})`:``} · ${t.credit}`:` No map of that time for the place in view`;i.replaceChildren(Q(`b`,{},n==null?String(t.year):this.yearText(n)),Q(`span`,{},a),Q(`button`,{title:`Back to today`,"aria-label":`Back to today`,onclick:()=>{this.playing&&=(clearInterval(this.playing),null),this.year=null,this.en.city.showYear(null),e?.show(null),this.hooks.future?.show(this.wantsFuture()),this.pastNote(),this.open===`time`&&this.renderTime()}},`Today`))}renderPast(){let e=this.hooks.past;if(!e?.maps.length)return;let t=e.at(this.en.rig.pose.x,this.en.rig.pose.z),n=e.current,r=n&&!t.includes(n)?[...t,n]:t,i=Q(`select`,{"aria-label":`A map of an earlier year`,onchange:t=>{e.show(t.target.value||null),this.pastNote(),this.renderTime()}},Q(`option`,{value:``},`Today`),...r.map(e=>Q(`option`,{value:e.id,selected:e===n},`${e.year} · ${e.photo?`Air photograph`:e.name.replace(/\s*\([^)]*\)\s*$/,``)}`.slice(0,70))));this.drawer.append(Q(`div`,{class:`dh`},Q(`h2`,{},`The ground in the past`)),Q(`div`,{class:`past`},i),Q(`p`,{class:`quiet`},n?`${n.name}. ${n.credit}.`:t.length?`${t.length} maps and air photographs cover the place in view, from ${t[0].year}. Move the view for other places.`:`No earlier maps cover the place in view.`))}renderClock(){this.renderLocalClock()}renderLocalClock(){let e=this.clock,t=jp(e.now()),n=Hp(Date.now()),r=(e,t,n)=>Q(`button`,{class:t?`on`:``,onclick:n},e),i=t=>{e.setLight(t),this.renderTime()};this.drawer.replaceChildren(Q(`div`,{class:`dh`},Q(`h2`,{},`Time of day`),Q(`button`,{class:e.shifted?``:`on`,onclick:()=>i(null)},`Now`)),Q(`input`,{type:`range`,min:0,max:23.95,step:.05,value:String(t),"aria-label":`Time of day`,oninput:t=>{e.setLight(+t.target.value)}}),Q(`p`,{class:`quiet lt`},`The sun, the metro timetable and the traffic all move to the hour you choose.`),Q(`div`,{class:`chips`},r(`Dawn`,!1,()=>i(n.rise-.1)),r(`Rush hour`,!1,()=>i(8)),r(`Noon`,!1,()=>i(12.2)),r(`Golden hour`,!1,()=>i(n.set-.45)),r(`Dusk`,!1,()=>i(n.set+.35)),r(`Evening`,!1,()=>i(n.set+2)),r(`Last trains`,!1,()=>i(22.4)),r(`Night`,!1,()=>i(1.5))),Q(`div`,{class:`dh`},Q(`h2`,{},`Season & weather preview`)),Q(`div`,{class:`chips`},...[[`Actual`,null],[`Spring`,`spring`],[`Summer`,`summer`],[`Autumn`,`autumn`],[`Snow`,`snow`],[`Rain`,`rain`],[`Smog`,`fog`]].map(([t,n])=>r(t,e.preview===n,()=>{e.preview=n,e.fire(),this.renderTime()}))))}renderBar(){let e=this.clock;if(this.bar.hidden=e.isLive&&!e.preview&&!e.shifted,this.bar.hidden)return;if(e.isLive){this.bar.className=`tbar mini`,this.bar.replaceChildren(Q(`span`,{},`Previewing `+[e.preview,e.shifted?``+Ep(e.lightTime()):``].filter(Boolean).join(`, `)),Q(`button`,{onclick:()=>{e.preview=null,e.setLight(null),e.fire()}},`Back to now`));return}if(this.bar.dataset.m!==`pb`||!this.bar.querySelector(`input`)){this.bar.dataset.m=`pb`,this.bar.className=`tbar`;let t=Q(`input`,{type:`range`,min:String(e.range.from),max:String(e.range.to),step:`1000`,"aria-label":`Playback position`,oninput:t=>e.seek(+t.target.value)});this.bar.replaceChildren(Q(`button`,{class:`pp`,"aria-label":`Play or pause`,onclick:()=>{e.paused=!e.paused,e.fire()}}),t,Q(`span`,{class:`pt`}),...[1,10,60].map(t=>Q(`button`,{class:`sp`,"data-s":String(t),onclick:()=>{e.speed=t,e.fire()}},t+`×`)),Q(`button`,{class:`pri`,onclick:()=>e.goLive()},`Live`))}let t=e=>this.bar.querySelector(e);t(`.pp`).replaceChildren(wp(e.paused?Gp.play:Gp.pause,16)),t(`input`).value=String(e.now()),t(`.pt`).textContent=kp(e.now(),Date.now()),this.bar.querySelectorAll(`.sp`).forEach(t=>t.classList.toggle(`on`,t.dataset.s===String(e.speed)))}srcQ=``;async renderSources(){this.drawer.replaceChildren(Q(`div`,{class:`dh`},Q(`h2`,{},`Data sources`)));let e;try{e=await(await fetch(`/api/sources`)).json()}catch{this.drawer.append(Q(`p`,{class:`quiet`},`The source registry could not be loaded.`));return}if(this.open!==`sources`)return;let t=Date.now(),n=e=>e.health?.state??(e.status===`baked`?`baked`:`none`),r={error:0,stale:1,starting:2,ok:3,dormant:4,baked:5,none:6};e.sort((e,t)=>r[n(e)]-r[n(t)]||e.name.localeCompare(t.name));let i=t=>e.filter(t).length,a=Q(`div`,{class:`src`}),o=()=>a.replaceChildren(...e.filter(e=>!this.srcQ||`${e.name} ${e.provider} ${e.category} ${e.status} ${e.class}`.toLowerCase().includes(this.srcQ)).slice(0,400).map(e=>Q(`details`,{class:`s-`+n(e)},Q(`summary`,{},Q(`i`),Q(`span`,{},e.name),Q(`em`,{},e.health?.lastSuccess?Ap(t-e.health.lastSuccess):n(e)===`dormant`?`needs key`:e.status===`integrated`?`–`:e.status)),Q(`dl`,{},...[this.row(`Provider`,e.provider),this.row(`Class`,e.class),this.row(`Status`,e.health?.error?`${n(e)}: ${e.health.error}`:n(e)===`none`?e.status:n(e)),this.row(`Newest data`,e.health?.newestObservation?`${Ap(t-e.health.newestObservation)} old`:null),this.row(`Response`,e.health?.latencyMs?`${e.health.latencyMs} ms`:e.observedLatency),this.row(`Reliability`,e.reliability==null?null:`${(e.reliability*100).toFixed(0)}% of polls`),this.row(`Updates`,e.updateFrequency),this.row(`Access`,[e.auth,e.pricing].filter(Boolean).join(`; `)),this.row(`Limits`,e.rateLimit),this.row(`License`,e.license),this.row(`Tested`,e.tested?`${e.tested.at}: ${e.tested.result}`:null),this.row(`Caveats`,e.limitations),this.row(`To activate`,e.activation)].filter(Boolean)),Mp(e.docs)?Q(`a`,{href:Mp(e.docs),target:`_blank`,rel:`noopener noreferrer`},`Documentation`):null)));this.drawer.append(Q(`p`,{class:`quiet`},`${i(e=>n(e)===`ok`)} live, ${i(e=>n(e)===`stale`||n(e)===`error`)} failing, ${i(e=>n(e)===`dormant`)} waiting for a key, ${i(e=>e.status===`baked`)} baked into the city. ${e.length} investigated in all.`),Q(`input`,{type:`search`,placeholder:`Filter sources`,"aria-label":`Filter sources`,value:this.srcQ,oninput:e=>{this.srcQ=e.target.value.toLowerCase(),o()}}),a),o()}renderSettings(){let e=Xp(`quality`,`auto`),t=Q(`div`,{},Q(`div`,{class:`dh`},Q(`h2`,{},`Names on the map`)),Q(`div`,{class:`chips`},...[[`both`,`English + فارسی`],[`en`,`English`],[`fa`,`فارسی`]].map(([e,t])=>Q(`button`,{class:u===e?`on`:``,onclick:()=>{Zp(`names`,e),location.reload()}},t))));this.drawer.replaceChildren(...[Q(`div`,{class:`dh`},Q(`h2`,{},`Rendering`)),Q(`div`,{class:`chips`},...[`auto`,`high`,`medium`,`low`,`mini`].map(t=>Q(`button`,{class:e===t?`on`:``,onclick:()=>{Zp(`quality`,t),this.en.setQuality(t),this.renderSettings()}},t===`mini`?`Lightest`:t[0].toUpperCase()+t.slice(1)+(t===`auto`?` (${this.en.tier})`:``)))),this.sw(`Miniature focus`,!!Xp(`dof`,!0),e=>{this.en.post.dof=+!!e,Zp(`dof`,e)}),this.sw(`Notifications`,this.notify,async e=>{e&&`Notification`in window&&Notification.permission!==`granted`&&(e=await Notification.requestPermission()===`granted`),this.notify=e,Zp(`notify`,e),this.open===`settings`&&this.renderSettings()}),_.look===`tehran`?t:null,Q(`p`,{class:`quiet diag`,title:`Graphics in use`},this.en.diag()),null,Q(`div`,{class:`dh`},Q(`h2`,{},`Controls`)),Q(`dl`,{class:`keys`},...[[`Drag`,`Pan`],[`Right-drag`,`Rotate and tilt`],[`Scroll, pinch`,`Zoom`],[`W A S D`,`Move`],[`Q E, R F`,`Turn, tilt`],[`N`,`Face north`],[`U`,`Underground`],[`M`,`Ambient mode`],[`H`,`Hide interface`],[`/`,`Search`]].map(([e,t])=>this.row(e,t)))].filter(Boolean))}legend(){return Q(`ul`,{class:`legend`},...[[`observed`,`Observed`,`reported by a vehicle, sensor or agency`],[`estimated`,`Estimated`,`worked out from observations`],[`scheduled`,`Scheduled`,`published, not confirmed`],[`historical`,`Historical`,`a record of something over`],[`simulated`,`Simulated`,`buses, planes, street cars, lit windows`]].map(([e,t,n])=>Q(`li`,{class:`lg-`+e},Q(`i`),Q(`b`,{},t),Q(`span`,{},n))))}renderAbout(){this.drawer.replaceChildren(Q(`div`,{class:`dh`},Q(`h2`,{},`About`)),Q(`p`,{},Up.about?Up.about:`${_.description} The trains, buses, ferries and planes are real and moving where they were last reported, a few seconds behind. The sun, tide and weather follow the real ones.`),Q(`div`,{class:`dh`},Q(`h2`,{},`How it knows`)),this.legend(),Q(`p`,{class:`quiet`},`Click anything to see its source and age. ${Up.form??`City form is from open map data; colors, windows and trees are stylized.`}`),...Up.more?.length?[Q(`div`,{class:`dh`},Q(`h2`,{},`More to find`)),...Up.more.map(e=>Q(`p`,{class:`credits`},e))]:[],Q(`div`,{class:`dh`},Q(`h2`,{},`Getting around`)),Q(`p`,{class:`credits`},matchMedia(`(pointer: coarse)`).matches?`Drag to move, pinch to zoom, twist to turn, drag two fingers up or down to tilt. Tap anything. Double-tap a vehicle to ride along.`:`Drag to move, right-drag to turn and tilt, scroll to zoom. Click anything. Double-click a vehicle to ride along. Press / to search, U for underground, M for ambient mode.`),Q(`div`,{class:`dh`},Q(`h2`,{},`Sources`)),Q(`p`,{class:`credits`},...(Up.credits??[`Map: © `,[`OpenStreetMap contributors`,`https://www.openstreetmap.org/copyright`],` and Overture Maps Foundation. `]).map(e=>typeof e==`string`?e:this.a(e[0],e[1]))),Q(`p`,{class:`credits`},Q(`button`,{class:`lk`,onclick:()=>{this.close(),this.toggle(`sources`)}},`All sources and their status`)),Q(`div`,{class:`dh`},Q(`h2`,{},`Independent experiment`)),Q(`p`,{class:`credits`},Up.standing??`An independent experiment. Not affiliated with or endorsed by any data provider. Not for navigation, safety or travel decisions.`),...this.made())}byline(){let t=_.by,n=[t?[`by `,t.url?this.a(t.name,t.url):t.name]:null,_.credit===!1?null:[`Part of `,this.a(...e.world)]].filter(Boolean);return n.length?Q(`p`,{class:`by`},...n.flatMap((e,t)=>t?[` · `,...e]:e)):null}made(){let t=_.by,n=_.credit!==!1,r=[t?[`By `,t.url?this.a(t.name,t.url):t.name,`. `]:null,n&&_.repo!==e.repo?[`Built on `,this.a(e.title,e.repo),`. `]:null,n?[`Part of `,this.a(...e.world),`. `]:null,_.repo?[`The code is open: `,this.a(`source on GitHub`,_.repo),`. Found something wrong? `,this.a(`Report it`,_.repo+`/issues`),`.`]:null].filter(Boolean);return r.length?[Q(`div`,{class:`dh`},Q(`h2`,{},`Who made this`)),Q(`p`,{class:`credits`},...r.flat()),this.signup(`bd-email`)].filter(Boolean):[]}signup(e){let t=_.newsletter;return!t||!Wp?null:Q(`form`,{class:`nl`,action:t.action,method:`post`,target:`_blank`},Q(`label`,{for:e},t.label),Q(`div`,{},Q(`input`,{type:`email`,name:`email`,id:e,required:!0,autocomplete:`email`}),t.tag?Q(`input`,{type:`hidden`,name:`tag`,value:t.tag}):null,Q(`input`,{type:`submit`,value:`Subscribe`})),t.note||t.credit?Q(`p`,{class:`quiet`},t.note?t.note+` `:null,t.credit?this.a(t.credit[0],t.credit[1]):null):null)}welcome(){if(Xp(`met`,!1)||this.ambient)return;let e=()=>{Zp(`met`,!0),t.remove()},t=Q(`section`,{class:`card`,"aria-label":`Welcome`},Q(`p`,{},Up.welcome?Up.welcome+` `:`Every train, bus, ferry and plane here is real and moving now. `,(matchMedia(`(pointer: coarse)`).matches?`Tap`:`Click`)+` anything to see what it is, or a train to ride along.`),Q(`p`,{class:`quiet`},matchMedia(`(pointer: coarse)`).matches?`Drag to move, pinch to zoom, two fingers to turn and tilt.`:`Drag to move, right-drag to turn and tilt, scroll to zoom.`,``),Q(`p`,{class:`acts`},Q(`button`,{class:`pri`,onclick:e},`Explore`),Q(`button`,{onclick:()=>{e(),this.toggle(`about`)}},`About`)));this.root.append(t),setTimeout(()=>{t.isConnected&&(t.classList.add(`bye`),setTimeout(e,900))},26e3)}a(e,t){return Q(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`},e)}pushNotes(e){if(`Notification`in window&&Notification.permission===`granted`)for(let t of e.filter(e=>e.severity>=3||e.severity===2&&[`weather-alert`,`emergency-alert`,`transit-alert`,`flood`].includes(e.kind)).slice(0,3)){let e=new Notification(t.title,{body:t.detail?.slice(0,160),tag:t.id});e.onclick=()=>{focus(),this.select({t:`event`,id:t.id},!0)}}}cineNext=0;cineLast=``;setAmbient(e){this.ambient=e,document.body.classList.toggle(`ambient`,e),document.body.classList.remove(`idle`),this.close(),e?(this.select(null),document.documentElement.requestFullscreen?.().catch(()=>{}),this.cineNext=0,this.cineHold=0):(this.en.rig.drift=0,this.en.rig.follow=null,document.fullscreenElement&&document.exitFullscreen(),this.capt.classList.remove(`on`))}capt=this.root.appendChild(Q(`p`,{class:`caption`}));caption(e){this.capt.classList.remove(`on`),setTimeout(()=>{this.capt.textContent=e,this.ambient&&this.capt.classList.add(`on`)},700)}cinematic(e){let n=Math.random,r=this.en.rig,i=[[`view`,3],[`train`,2],[`plane`,2],[`boat`,2],[`obs`,2],[`venue`,this.world.activeVenues.size?2:0]],a=`view`,o=i.reduce((e,t)=>e+(t[0]===this.cineLast?0:t[1]),0),c=n()*o;for(let[e,t]of i)if(e!==this.cineLast&&(c-=t,c<=0)){a=e;break}this.cineLast=a,r.follow=null,this.cineNext=e+22e3+n()*12e3;let l=e=>e[Math.floor(n()*e.length)],u=(e,t,i)=>{let o=l([...this.fleet.tracks.values()].filter(e));if(!o)return!1;r.flyTo({x:o.x,z:o.z,dist:t,tilt:i,az:o.hd+(n()<.5?35:-35)},5),setTimeout(()=>{this.ambient&&this.cineLast===a&&performance.now()>this.cineHold&&(r.startFollow(()=>this.fleet.pos(o.e.id)),r.drift=1.2)},5100);let s=o.e.props;return this.caption(o.kind===`aircraft`?`${o.e.label}${s.typeName?`, `+s.typeName:``}${s.from&&s.to?`, ${s.from} to ${s.to}`:``}`:`${s.route&&[`Red`,`Orange`,`Blue`].includes(s.route)?s.route+` Line`:o.e.label}${s.to?` to `+s.to:``}`),!0};if(a===`train`&&u(e=>(e.kind===`subway`||e.kind===`lightrail`||e.kind===`commuter`)&&e.u!==1&&Math.hypot(e.x,e.z)<11e3,900+n()*900,28)||a===`plane`&&u(e=>e.kind===`aircraft`&&e.y>8&&e.y<900&&Math.hypot(e.x,e.z)<18e3,1500+n()*1200,22)||a===`boat`&&u(e=>(e.kind===`ferry`||e.kind===`vessel`)&&Math.hypot(e.x,e.z)<16e3,900+n()*700,24))return;if(a===`obs`){let e=l([...this.live.obs.values()].filter(e=>e.lat!=null));if(e){r.flyTo({x:s(e.lon),z:t(e.lat),dist:2400,tilt:36,az:n()*360},6),this.caption(e.text),r.drift=1;return}}if(a===`venue`){let[e,i]=l([...this.world.activeVenues])??[],a=e?this.world.venues.get(e):null;if(a&&i){r.flyTo({x:s(a.lon),z:t(a.lat),dist:1500,tilt:32,az:n()*360},6),this.caption(`${i[0].title}, ${a.label}`),r.drift=1.4;return}}let[d,f]=l($p);r.flyTo({...f,az:f.az+(n()-.5)*30},7),this.caption(d),setTimeout(()=>{this.ambient&&(r.drift=n()<.5?.9:-.9)},7200)}},$p=_.places??[],em=class{live;fleet;world;onChange=[];isLive=!0;paused=!1;speed=10;pt=0;frames=[];loading=!1;loadedTo=0;idx=0;range={from:0,to:0,frames:0};lightOffset=null;preview=null;pastEnv=new Map;pastObs=[];ctxT=0;fired=0;constructor(e,t,n){this.live=e,this.fleet=t,this.world=n,this.refreshRange()}fire(){this.onChange.forEach(e=>e())}now(){return this.isLive?this.live.now():this.pt}env(e){return this.isLive?this.live.get(e):this.pastEnv.get(e)??void 0}weather(){return this.env(`weather`)}lightTime(){let e=this.now();return this.lightOffset==null?e:e+(this.lightOffset-jp(e))*36e5}get shifted(){return!!this.live.shift}lightHour(){return this.lightOffset??jp(this.now())}setLight(e){{let t=this.live,n=864e5;t.setShift(e==null?0:((e-jp(Date.now()))*36e5+n/2+n)%n-n/2),this.fire();return}}async refreshRange(){try{this.range=await(await fetch(`/api/history/range`)).json()}catch{}}async seek(e){this.isLive&&(this.isLive=!1,this.world.playback=!0,await this.refreshRange()),this.pt=Math.min(Math.max(e,this.range.from),this.range.to-3e4),this.frames=[],this.idx=0,this.loadedTo=this.pt-4e4,this.ctxT=0,this.fleet.clear(),this.fleet.playback=this.speed,await this.more(),this.loadedTo<this.pt+6e4&&await this.more(),this.fire()}goLive(){this.isLive=!0,this.paused=!1,this.world.playback=!1,this.fleet.playback=1,this.frames=[],this.fleet.clear();for(let e of this.live.entities.values())this.fleet.set(e);this.world.invalidate(),this.fire()}async more(){if(this.loading||this.loadedTo>=this.range.to)return;this.loading=!0;let e=Math.floor(this.loadedTo/3e5),t=(e+1)*3e5;try{let n=await fetch(`/api/history/block?b=${e}`);if(!n.ok)throw Error(String(n.status));let r=await n.json();if(!this.isLive){let e=this.frames.at(-1)?.t??this.pt-4e4;this.frames.push(...r.filter(t=>t.t>e)),this.loadedTo=t}}catch{await new Promise(e=>setTimeout(e,1500))}this.loading=!1}tick(e){if(this.isLive)return;if(this.paused||(this.pt+=e*1e3*this.speed),this.fleet.playback=this.speed,this.pt>this.range.to-2e4){this.goLive();return}for(this.loadedTo-this.pt<Math.max(12e4,this.speed*2e4)&&this.more();this.idx<this.frames.length&&this.frames[this.idx].t<=this.pt+1e3*this.speed*.2;){let e=this.frames[this.idx],t=this.frames[this.idx+1],n=t||e,r=Math.max(120,(t?t.t-e.t:15e3)/this.speed),i=new Set;for(let[e,t,a,o,s,c,l,u,d]of n.rows){i.add(e);let f=this.live.entities.get(e);this.fleet.set({id:e,kind:t,source:e.split(`:`)[0],label:u,lat:a,lon:o,alt:s,heading:c<0?void 0:c,speed:l,t:n.t,basis:`historical`,props:{...f?.props??{},color:d,route:t===`bus`?/Route (\S+)/.exec(u)?.[1]:f?.props.route??this.routeOf(t,u),onGround:s<=8&&t===`aircraft`&&l<60||void 0,vr:0}},r)}for(let e of[...this.fleet.tracks.keys()])i.has(e)||this.fleet.drop(e);this.idx++}this.idx>200&&(this.frames.splice(0,this.idx-2),this.idx=2),Math.abs(this.pt-this.ctxT)>3e5&&(this.ctxT=this.pt,this.context(this.pt));let t=performance.now();t-this.fired>250&&(this.fired=t,this.fire())}routeOf(e,t){return e===`lightrail`?/^[BCDE]$/.test(t)?`Green-`+t:`Mattapan`:t.replace(/ Line$/,``)}async context(e){try{let t=await(await fetch(`/api/history/context?t=`+Math.round(e))).json();this.pastEnv=new Map(t.env.map(e=>[e.key,e.value])),this.pastObs=t.obs,this.world.invalidate()}catch{}}},tm=e=>{if(e.tag)return[Q(`b`,{},e.tag[0]),Q(`i`,{},e.tag[1])];if(e.pin){let t=document.createElement(`span`);t.className=`disc`,t.innerHTML=`<svg viewBox="0 0 24 24"><path d="${e.pin[0]}"/></svg>`;let n=u===`both`?g.get(e.n):void 0,[r,i]=n?m(n):[e.n,``];return[t,Q(`span`,{class:`nm`},r,...i?[Q(`small`,{},i)]:[],...e.sub?[Q(`em`,{},e.sub)]:[])]}let t=u===`both`?g.get(e.n):void 0;if(!t)return[e.n];let[n,r]=m(t);return e.cls===`st`?[r]:[n,Q(`small`,{},r),...e.sub?[Q(`em`,{},e.sub)]:[]]},nm=class{en;el=Q(`div`,{class:`labels`,"aria-hidden":`true`});pool=[];list=[];on=!0;more=[];chip=()=>null;tick=0;cur=new Map;widths=new Map;constructor(e){this.en=e}get places(){return this.list}set(e){this.list=e.sort((e,t)=>e.rank-t.rank)}update(){let e=(this.tick+1)%6==0,t=this.en.canvas.clientWidth,n=this.en.canvas.clientHeight,r=this.en.rig.cam,i=new H,a=this.en.mpp;this.el.classList.toggle(`off`,!this.on);let o=++this.tick%6==0,s=new Set,c=[[0,0,330,100],[t-250,0,t,66]];if(!document.body.classList.contains(`ambient`))for(let t of[`.feedbox`,`.panel`,`.drawer`]){let n=document.querySelector(t);if(n&&!n.hidden&&e){let e=n.getBoundingClientRect();c.push([e.left,e.top,e.right,e.bottom])}}let l=e=>(i.set(e.x,Math.max(0,this.en.city.height(e.x,e.z))+(e.pad??0),e.z),i.distanceTo(r.position)>this.en.rig.pose.dist*(e.away?14:2.1)?null:(i.project(r),i.z>1||Math.abs(i.x)>1.05||Math.abs(i.y)>1.05?null:[(i.x+1)/2*t,(1-i.y)/2*n]));if(o){let e=0,t=this.more.flatMap(e=>e()).filter(e=>a>=e.lo&&a<=e.hi).sort((e,t)=>e.rank-t.rank),n=this.on?this.list:[];for(let i=0,o=0;i<n.length||o<t.length;){let d=o<t.length&&(i>=n.length||t[o].rank<n[i].rank)?t[o++]:n[i++];if(e>(t.length?58:44))break;if(a<d.lo||a>d.hi)continue;let f=l(d);if(!f||this.en.city.blocked(r.position,d.x,Math.max(0,this.en.city.height(d.x,d.z))+(d.pad??0)+8,d.z))continue;let p=d.cls===`hood`||d.cls===`sub`?this.chip(d):null,m=d.n+d.cls+d.x+(d.sub??``)+(p?.tag[0]??``),h=(this.widths.get(m)??d.n.length*7)/2+12,g=(u===`both`&&d.cls!==`st`&&!d.tag?17:d.tag?15:11)+(p?11:0),_=[f[0]-h,f[1]-g,f[0]+h,f[1]+g];if(c.some(e=>_[0]<e[2]&&_[2]>e[0]&&_[1]<e[3]&&_[3]>e[1]))continue;c.push(_),s.add(m),e++;let v=this.cur.get(m);v?v.classList.add(`in`):(v=Q(`div`,{class:`lb `+d.cls,...d.tag||d.pin?{style:`--c:${d.tag?.[2]??d.pin[1]}`}:{},...d.click?{onclick:d.click}:{}},...tm(d),...p?[Q(`div`,{class:`tag`,style:`--c:${p.tag[2]}`,onclick:p.click},Q(`b`,{},p.tag[0]),Q(`i`,{},p.tag[1]))]:[]),v.p=d,this.cur.set(m,v),this.el.append(v),this.widths.set(m,v.offsetWidth),requestAnimationFrame(()=>v.classList.add(`in`)))}for(let[e,t]of this.cur)s.has(e)||(t.classList.remove(`in`),t.dead||(t.dead=1,setTimeout(()=>{t.dead=0,t.classList.contains(`in`)||(t.remove(),this.cur.delete(e))},450)))}for(let e of this.cur.values()){let t=l(e.p);t?e.style.transform=`translate(${t[0].toFixed(1)}px,${t[1].toFixed(1)}px) translate(-50%,-50%)`:e.classList.remove(`in`)}}},rm=uu+`attribute float ed; varying vec3 vW,vN; varying float vE; void main(){ vW=position; vN=normal; vE=ed; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,im=lu+`
varying vec3 vW,vN; varying float vE; uniform float uSnowLine,uDatum,uFarK; uniform sampler2D uFar; uniform vec4 uFarBox;
void main(){
  vec3 N=normalize(vN); float n1=noise(vW.xz*.00033),n2=noise(vW.xz*.0021),n3=noise(vW.xz*.011); float el=vW.y+uDatum, steep=1.-N.y;
  N=normalize(N+vec3(noise(vW.xz*.0047)-.5,0.,noise(vW.zx*.0047+.3)-.5)*.30+vec3(n3-.5,0.,noise(vW.zx*.011+.6)-.5)*.16); vec3 rock=mix(vec3(.40,.345,.285),vec3(.30,.275,.255),n1); rock=mix(rock,vec3(.47,.36,.27),smoothstep(.55,.8,noise(vW.xz*.00017+.4))*.6); rock*=.80+.40*n2;
  vec3 scrub=mix(vec3(.36,.335,.23),vec3(.33,.34,.21),uGrass); vec3 alb=mix(scrub,rock,smoothstep(.05,.24,steep+n2*.10)); alb=mix(alb,rock,smoothstep(2200.,2900.,el));
  if(uFarK>0.){ vec2 q=(vW.xz-uFarBox.xy)/uFarBox.zw, e=smoothstep(vec2(0.),vec2(.05),q)*smoothstep(vec2(1.),vec2(.95),q); vec3 ph=texture2D(uFar,q).rgb; ph*=ph; alb=mix(alb,ph*(.86+.28*n2),uFarK*e.x*e.y*.92); }
  float north=clamp(-N.z*.5+.5,0.,1.); float line=uSnowLine+(n1-.5)*520.+(n2-.5)*260.-north*380.; float sn=smoothstep(line-170.,line+190.,el)*(1.-smoothstep(.40,.66,steep+(n3-.5)*.18)*.85); float d0=distance(vW,cameraPosition), nr=1.-smoothstep(900.,4200.,d0); if(nr>0.){ vec2 q=vW.xz; vec3 dn=vec3(noise(q*.045)-.5,0.,noise(q.yx*.045+.3)-.5)*.20+vec3(noise(q*.16+.7)-.5,0.,noise(q.yx*.16+.1)-.5)*.13; N=normalize(N+dn*nr); alb*=1.+(noise(q*.09)-.5)*.5*nr; sn*=1.-smoothstep(.60,.72,noise(q*.013)*.6+noise(q*.06)*.4)*nr*.55; }
  alb=mix(alb,vec3(1.02,1.06,1.13)*(.95+.10*n3),sn);
  vec3 c=lit(alb,N,vW,mix(.8,1.,N.y)); if(uXray>.01) c=mix(c,c*.32+vec3(.012,.018,.026),uXray);
  float d=distance(vW,cameraPosition),x=max(0.,d-uFocusDist*.8); float f=1.-exp(-x*uFogDen*.62); f=max(f,uHaze*(1.-exp(-d/uFocusDist*1.1))); f*=mix(1.,exp(-max(vW.y,0.)*.0010),.62); f=max(f,vE);
  gl_FragColor=vec4(mix(c,uFogCol,clamp(f,0.,1.)),1.);
}`,am=class{group=new Kn;g=[];get edge(){return this.g[0]?.n0??1e9}height(e,t){for(let n of[this.g[0],this.g[2],this.g[1]]){if(!n)continue;let r=(e-n.x0)/n.step,i=(-t-n.n0)/n.step,a=Math.floor(r),o=Math.floor(i);if(a<0||o<0||a>=n.w-1||o>=n.h-1)continue;let s=r-a,c=i-o,l=o*n.w+a,u=n.z[l],d=n.z[l+1],f=n.z[l+n.w],p=n.z[l+n.w+1];return n.y+(s+c<=1?u+(d-u)*s+(f-u)*c:p+(f-p)*(1-s)+(d-p)*(1-c))}return 0}async load(e){try{let t=await fetch(`/city/range.bin`,{priority:`low`});if(!t.ok)return!1;let n=await t.arrayBuffer(),r=new DataView(n);if(r.getUint32(0)!==0x4c425231)return!1;let i=r.getUint32(4,!0),a=new Uint8Array(n),o=JSON.parse(new TextDecoder().decode(a.subarray(8,8+i))),s=8+i,c=new J({uniforms:{...Z,uDatum:{value:e}},vertexShader:rm,fragmentShader:im,side:2});return o.forEach((e,t)=>{let n=e.w*e.h,r=new Float32Array(n),i=0;for(let e=0;e<n;e++){let t=a[s+e]|a[s+n+e]<<8;i=i+(t>>>1^-(t&1))|0,r[e]=i}s+=2*n;for(let t=0;t<e.h;t++){let n=0;for(let i=0;i<e.w;i++)n+=r[t*e.w+i],r[t*e.w+i]=n/4}let o=new Float32Array(n*3),l=new Float32Array(n*3),u=new Float32Array(n),d=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};for(let n=0;n<e.h;n++)for(let i=0;i<e.w;i++){let a=n*e.w+i,s=r[a-+!!i],c=r[a+ +(i<e.w-1)],f=r[a-(n?e.w:0)],p=r[a+(n<e.h-1?e.w:0)],m=(s-c)/(2*e.step),h=(p-f)/(2*e.step),g=Math.hypot(m,1,h);o[a*3]=e.x0+i*e.step,o[a*3+1]=r[a],o[a*3+2]=-(e.n0+n*e.step),l[a*3]=m/g,l[a*3+1]=1/g,l[a*3+2]=h/g,u[a]=t===2?0:t?1-d(0,14,Math.min(i,e.w-1-i)):1-d(0,38,Math.min(i,e.w-1-i))}let f=new Uint32Array((e.w-1)*(e.h-1)*6),p=0;for(let t=0;t<e.h-1;t++)for(let n=0;n<e.w-1;n++){let r=t*e.w+n,i=r+1,a=r+e.w,o=a+1;f.set([r,i,a,i,o,a],p),p+=6}let m=new Qr;m.setAttribute(`position`,new Rr(o,3)),m.setAttribute(`normal`,new Rr(l,3)),m.setAttribute(`ed`,new Rr(u,1)),m.setIndex(new Rr(f,1));let h=new q(m,c);h.frustumCulled=!1,h.renderOrder=t===1?-2:-1,t===1&&(h.position.y=-40),this.group.add(h),this.g.push({...e,z:r,y:t===1?-40:0})}),!0}catch{return!1}}},om=[2150,2150,2450,2950,3450,4100,4600,4600,4500,3900,3e3,2350];function sm(e){let t=new Date(e),n=t.getUTCMonth()+(t.getUTCDate()-15)/30,r=Math.floor(n),i=n-r;return om[(r+12)%12]*(1-i)+om[(r+13)%12]*i}function cm(e){let t=_.photo;if(!t)return;let n=(e,t,n,r,i)=>new ao().load(p(`media/`+e),e=>{e.colorSpace=``,e.flipY=!1,e.wrapS=e.wrapT=b,e.minFilter=D,e.magFilter=T,e.anisotropy=8,e.needsUpdate=!0,t.value=e,n.value.set(r[0],r[1],r[2],r[3]);let a=performance.now(),o=()=>{i.value=Math.min(1,(performance.now()-a)/900),i.value<1&&requestAnimationFrame(o)};o()},void 0,()=>{});n(e()?`ground-s.jpg`:`ground.jpg`,Z.uPhoto,Z.uPhotoBox,t.box,Z.uPhotoK),n(`far.jpg`,Z.uFar,Z.uFarBox,t.far,Z.uFarK)}var lm=e=>{let t=10**Math.max(0,Math.floor(Math.log10(e))-1);return Math.round(e/t)*t},um=(e,t)=>{try{return localStorage.getItem(`lb.`+e)??t}catch{return t}},dm=(e,t)=>{try{localStorage.setItem(`lb.`+e,t)}catch{}},fm=28,pm=250,mm=1384,hm=class{d=null;at=new Map;mode=`none`;usd=um(`usd`,`0`)===`1`;tags=[];chips=new Map;named=new Map;onTag=()=>{};changed=()=>{};places=()=>[];async load(e){let t=await fetch(`/city/market.json?v=`+e);if(!t.ok)return!1;let n=this.d=await t.json();n.cells.i.forEach((e,t)=>this.at.set(e,t)),Yu({id:`prices`,name:`Home price tags`,group:`City life`,on:!0,icon:`dot`,color:`#c98a2b`,far:99,own:n.hoods.length,note:`estimated`}),this.texture(),this.retag();let r=new URLSearchParams(location.search).get(`map`);return(r===`prices`||r===`age`)&&this.show(r),!0}money(e,t=!0){let n=t?e*this.d.factor:e;return this.usd?`$${Math.round(lm(n*1e6/this.d.usd)).toLocaleString(`en-US`)}`:n>=1e3?`${lm(n)/1e3}B`:`${lm(n)}M`}both(e){let t=e*this.d.factor;return`≈ ${t>=1e3?`${(lm(t)/1e3).toLocaleString(`en-US`)} billion`:`${lm(t)} million`} toman ($${Math.round(lm(t*1e6/this.d.usd)).toLocaleString(`en-US`)})`}setUsd(e){this.usd=e,dm(`usd`,e?`1`:`0`),this.retag(),this.changed()}price(e){return[this.money(e),this.usd?`/m²`:`toman/m²`,`hsl(${Math.round(205-195*this.norm(e))} 62% 38%)`]}link(e){let t=this.d;if(t){this.chips.clear(),this.named.clear();for(let n of e){if(n.cls!==`hood`&&n.cls!==`sub`)continue;let e=-1,r=1;t.hoods.forEach((t,i)=>{let a=Math.hypot(t[2]-n.x,-t[3]-n.z)/(t[1]&&n.n.includes(t[1])?1800:520);a<r&&(r=a,e=i)});let i=e<0?this.cell(n.x,n.z):null;if(e>=0){let r=t.hoods[e];this.named.set(e,Math.max(this.named.get(e)??0,n.hi)),this.chips.set(n,{tag:this.price(r[5]),click:()=>this.onTag(this.hood(e))})}else i?.p&&i.n>24&&this.chips.set(n,{tag:this.price(i.p),click:()=>this.onTag({name:n.n,x:n.x,z:n.z,rows:this.around(n.x,n.z)})})}this.tags.forEach((e,t)=>{e.lo=this.named.get(t)??.55})}}chip(e){return this.on?this.chips.get(e)??null:null}retag(){let e=this.d;this.tags=e.hoods.map((e,t)=>({n:`tag`+t+(this.usd?`$`:``),x:e[2],z:-e[3],rank:21.5+Math.min(12,t/14),cls:`tag`,lo:.55,hi:t<60?60:t<150?16:7,pad:62,tag:this.price(e[5]),click:()=>this.onTag(this.hood(t))})),this.link(this.places())}norm(e){return Math.min(1,Math.max(0,Math.log(e/fm)/Math.log(pm/fm)))}cell(e,t){let n=this.d;if(!n)return null;let r=Math.floor((-t-n.n0)/n.step),i=Math.floor((e-n.x0)/n.step),a=r<0||i<0||r>=n.h||i>=n.w?void 0:this.at.get(r*n.w+i);if(a===void 0)return null;let o=n.cells;return{p:o.p[a],r:o.r[a],s:o.s[a],t:o.t[a],y:o.y[a],f:o.f[a],n:o.c[a]}}hood(e){let t=this.d.hoods[e];return{name:o(`${t[0]}|${t[1]}`),x:t[2],z:-t[3],rows:[...this.homes(t[5],t[6]),...this.stock(t[7],t[8]),[`Ads counted`,t[4].toLocaleString(`en-US`)]]}}homes(e,t){return[[`A square metre today`,this.both(e)],[`An 80 m² flat`,this.both(e*80)],[`In 2024 ads`,`${Math.round(e)} million toman/m²`],...t?[[`Rent, 2024 ads`,`${t<1e3?t+` thousand`:(t/1e3).toFixed(1)+` million`} toman/m² a month, deposit counted`]]:[]]}stock(e,t){return e?[[`Typical building`,`${t?`${t} floors, `:``}${e<=1370?`built in ${e} (${e+621}) or before`:`built about ${e} (${e+621})`}`]]:[]}around(e,t){let n=this.cell(e,t);return n?[...n.p?this.homes(n.p,n.r):[],...this.stock(n.y,n.f),...n.p?[[`Ads within 500 m`,String(n.n)]]:[]]:[]}shops(e,t){let n=this.cell(e,t);return n?[...n.s?[[`Shop space for sale, 2024`,`about ${n.s>=1e3?lm(n.s)/1e3+` billion`:lm(n.s)+` million`} toman/m²`]]:[],...n.t?[[`Shop rent, 2024`,`about ${n.t<1e3?lm(n.t)+` thousand`:lm(n.t)/1e3+` million`} toman/m² a month`]]:[]]:[]}get note(){let e=this.d;return`Asking prices, not sales. Medians of 2024 ads on Divar for the area, not for this address, raised by one city-wide factor (×${e.factor.toFixed(1)}) to the city's median asking price published on ${new Date(e.at+`T12:00:00Z`).toLocaleDateString(`en-GB`,{day:`numeric`,month:`long`,year:`numeric`})}. Neighbourhoods have not all risen alike. Dollars at ${e.usd.toLocaleString(`en-US`)} toman.`}show(e){this.mode=e,Z.uMapCh.value=+(e===`age`);let t=e===`none`?0:1,n=Z.uMapK.value,r=performance.now(),i=()=>{let a=Math.min(1,(performance.now()-r)/700);Z.uMapK.value=n+(t-n)*a,a<1&&this.mode===e&&requestAnimationFrame(i)};i(),this.changed()}legend(){return this.mode===`age`?[`Built before 2005`,`since 2022`,`age`]:[`${this.money(fm)}${this.usd?``:` toman`}/m²`,`${this.money(pm)}${this.usd?``:` toman`}/m²`,`prices`]}texture(){let e=this.d,t=e.w,n=e.h,r=new Float32Array(t*n*3).fill(-1);e.cells.i.forEach((t,n)=>{let i=e.cells.p[n],a=e.cells.y[n];i&&(r[t*3]=this.norm(i)),a&&(r[t*3+1]=Math.min(1,Math.max(0,(a-mm)/18))),r[t*3+2]=1});for(let e=0;e<4;e++){let e=r.slice();for(let i=0;i<n;i++)for(let a=0;a<t;a++)for(let o=0;o<2;o++){let s=(i*t+a)*3+o;if(e[s]>=0)continue;let c=0,l=0;for(let r=-1;r<=1;r++)for(let s=-1;s<=1;s++){let u=i+r,d=a+s;if(u<0||d<0||u>=n||d>=t)continue;let f=e[(u*t+d)*3+o];f>=0&&(c+=f,l++)}l&&(r[s]=c/l)}}let i=new Uint8Array(t*n*4);for(let e=0;e<t*n;e++)i[e*4]=Math.max(0,r[e*3])*255,i[e*4+1]=Math.max(0,r[e*3+1])*255,i[e*4+3]=r[e*3+2]>0?255:0;let a=new Oi(i,t,n,le);a.magFilter=a.minFilter=T,a.colorSpace=``,a.needsUpdate=!0,Z.uMap.value=a,Z.uMapBox.value.set(e.x0,-e.n0,t*e.step,-n*e.step)}get on(){return!!this.d&&Ju(`prices`)?.on}},gm=[[`cinema`,`Cinemas`,`Cinema`,`#e0a526`],[`theatre`,`Theatres and concert halls`,`Theatre`,`#c0453f`],[`museum`,`Museums`,`Museum`,`#3f8fb0`],[`gallery`,`Galleries and arts centres`,`Gallery or arts centre`,`#a45fa8`]],_m=[`M3.5 6h17v12h-17zM10 9.200l4.800 2.800-4.800 2.800z`,`M4 5h16v6a8 8 0 0 1-16 0zM8 9.5h2M14 9.5h2M9 13.5c2 1.5 4 1.5 6 0`,`M4 9l8-5 8 5zM6 11v6M10 11v6M14 11v6M18 11v6M4 19.5h16`,`M4 5h16v14H4zM6 16l4-5 3 3.5 2-2 3 3.5`],vm=[`Sat`,`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`],ym=e=>{if(e===127)return`Every day`;let t=[...Array(7).keys()].filter(t=>e>>t&1);return t.length>2&&t[t.length-1]-t[0]===t.length-1?`${vm[t[0]]} to ${vm[t[t.length-1]]}`:t.map(e=>vm[e]).join(`, `)},bm=e=>`${String(Math.floor(e/60)%24).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`,xm=(e,t,n)=>e.some(([e,r,i])=>e>>t&1&&n>=r&&n<i||e>>(t+6)%7&1&&n+1440>=r&&n+1440<i),Sm=class{d=[];pins=[];note=``;onPick=()=>{};time=()=>({day:0,minute:0});async load(e){let t=await fetch(`/city/culture.json?v=`+e);if(!t.ok)return;let n=await t.json();this.d=n.list,this.note=n.note,gm.forEach(([e,t,,n],r)=>Yu({id:e,name:t,group:`Culture`,on:!0,icon:[`film`,`mask`,`museum`,`art`][r],color:n,far:99,own:this.d.filter(e=>e.k===r).length})),this.pins=this.d.map((e,t)=>({n:o(e.n),x:e.x,z:e.z,rank:e.r?34+(e.k===3?6:0):20.5,cls:`pin`,lo:0,hi:e.r?e.k===3?2.6:5:24,pad:16,pin:[_m[e.k],gm[e.k][3]],click:()=>this.onPick(t)}))}labels(){let e=gm.map(([e])=>Ju(e)?.on);return this.pins.filter((t,n)=>e[this.d[n].k])}card(e){let t=this.d[e],{day:n,minute:r}=this.time(),i=[];if(t.now?i.push([`Status`,t.now]):t.h?i.push([`Now`,xm(t.h,n,r)?`Open, by its mapped hours`:`Closed, by its mapped hours`]):t.k===0?i.push([`Hours`,`Not mapped. Cinemas usually show films from late morning to about midnight`]):i.push([`Hours`,`Not mapped`]),t.h&&!t.now)for(let[e,n,r]of t.h)i.push([ym(e),n===0&&r===1440?`All day`:`${bm(n)} to ${bm(r)}`]);return t.y&&i.push([`Opened`,t.y]),t.fee&&i.push([`Admission`,t.fee]),{name:o(t.n),kind:gm[t.k][2],x:t.x,z:t.z,rows:i,prov:`${t.note?t.note+` `:``}${t.a?`Placed from published coordinates, to within a few hundred metres. `:`Mapped by OpenStreetMap contributors. `}${t.k===2&&!t.now?this.note:``}`.trim(),link:t.w}}search(e){let t=[];return this.d.forEach((n,r)=>{let[,i,a]=gm[n.k],s=e.length>3&&(a.toLowerCase().startsWith(e.replace(/s$/,``).replace(`theater`,`theatre`))||i.toLowerCase().startsWith(e));(s||n.n.toLowerCase().includes(e))&&t.push({n:o(n.n),s:a,i:r,r:n.r,kind:s})}),t}},Cm=[`M8 4v7M6 4v4a2 2 0 0 0 4 0V4M8 11v9M16 4c-2 1-2 6-2 8h2v8M16 4v8`,`M5 9h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 5h-2M8 4v2M12 4v2`,`M5 11a7 5 0 0 1 14 0zM4 14h16M6 17h12a1 1 0 0 1-1 2H7a1 1 0 0 1-1-2z`,`M6 6c4-3 10-1 12 4s-1 9-6 9-9-9-6-13zM9 9l1 1M13 9l1 1M10 13l1 1M14 14l1 1`,`M4 10h16l-2 9H6zM8 10l3-6M16 10l-3-6M10 13v3M14 13v3`,`M12 8c-6-4-9 3-6 8 2 4 4 4 6 3 2 1 4 1 6-3 3-5 0-12-6-8zM12 8c0-2 1-4 3-5`,`M6 14c-2-5 3-10 8-9s6 6 3 9-7 3-8 3l-3 3-2-2zM14 9v.3`,`M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M8 12L3 9v6zM16 12l5-3v6z`,`M9 4h6v5h5v6h-5v5H9v-5H4V9h5z`,`M12 7v10M7 12h10M4 4h16v16H4z`,`M4 9l8-5 8 5zM6 11v6M10 11v6M14 11v6M18 11v6M4 19h16`,`M6 20V5h8v15M5 20h10M8 8h4v3H8zM14 10h3v7a1.500 1.500 0 0 0 3 0V9l-3-3`,`M8 4l-5 4 2 3 2-1v10h10V10l2 1 2-3-5-4c-1 2-7 2-8 0z`,`M7 5h10l4 5-9 10L3 10zM3 10h18M9 10l3 10 3-10`,`M8 3h8v18H8zM11 18h2`,`M12 6c-2-2-6-2-8-1v13c2-1 6-1 8 1 2-2 6-2 8-1V5c-2-1-6-1-8 1zM12 6v13`,`M5 15v-3l2-4h10l2 4v3zM7 15v2M17 15v2M5 12h14`,`M7 7l12 11M7 17L19 6M5 5a2 2 0 1 0 .1 0M5 15a2 2 0 1 0 .1 0`,`M4 11l8-7 8 7v9H4zM10 20v-5h4v5`,`M6 8h12l1 12H5zM9 8a3 3 0 0 1 6 0`,`M4 9l2-5h12l2 5v2H4zM5 11v9h14v-9M10 20v-5h4v5`,..._m],wm=[`#b8322b`,`#6b4a35`,`#d9772b`,`#c9912f`,`#2f7a4b`,`#4f9a3f`,`#9c2f3a`,`#c2578f`,`#1f8a5b`,`#2f7fa8`,`#22477a`,`#d9a02b`,`#3f3a6b`,`#8a6f2f`,`#1f5fa8`,`#7a5a3f`,`#4a5058`,`#a8487a`,`#5f6f4a`,`#8a3f6b`,`#5a5f66`,`#a3271f`,`#5c1f2c`,`#1f4a63`,`#5a3f63`],Tm=[`Restaurant`,`Café`,`Fast food`,`Bakery`,`Grocery`,`Greengrocer`,`Butcher`,`Sweets`,`Pharmacy and care`,`Clinic`,`Bank`,`Fuel`,`Clothes and shoes`,`Jewellery`,`Phones and electronics`,`Books and paper`,`Cars`,`Beauty`,`Home and gifts`,`Shopping centre`,`Shop`,`Cinema`,`Theatre`,`Museum`,`Gallery or arts centre`],Em=21,Dm=[[[12,16,19,23.5],[12,16,19,23.5]],[[9,23.5],[10,23.5]],[[11,24],[12,24]],[[6,13,16,21],[7,13]],[[8,23],[9,23]],[[8,22],[9,21]],[[8,21],[9,14]],[[9,22.5],[10,22.5]],[[8,22],[9,21]],[[8,20],[]],[[7.5,13.5],[]],[[0,24],[0,24]],[[10,21.5],[16,21.5]],[[10,21],[]],[[10,21.5],[16,21]],[[9,20],[]],[[8.5,19],[]],[[9.5,20],[]],[[9.5,21],[]],[[10,22],[10,22]],[[9,21],[]],[[10,24],[10,24]],[[16,22.5],[16,22.5]],[[9,17],[9,17]],[[10,19],[16,20]]],Om=250,km=(e,t)=>Math.floor(e/Om)*4096+Math.floor(t/Om),Am=[.1,.05,.03,.02,.02,.06,.2,.42,.58,.62,.68,.74,.78,.72,.62,.66,.8,.95,1,.96,.84,.62,.4,.22],jm=`float px=length(fwidth(vW)); if(uXray>.01) c=mix(c,c*.28,uXray); gl_FragColor=vec4(fog(c,vW,cameraPosition),1.);`;function Mm(e,t){return new J({uniforms:{...Z,uIcons:{value:e},uText:{value:t},uSel:{value:-1}},vertexShader:uu+`
attribute vec4 iA,iB; attribute float iId; uniform float uSel; varying vec3 vW,vN,vL; varying vec4 vI; varying float vS;
void main(){ float b=iA.w, w=iB.y, h=iB.x>20.5?1.90:1.02; vec3 p=position*vec3(w,h,iB.x>20.5?.34:.20); vS=abs(iId-uSel)<.5?1.:0.; p*=1.+.18*vS; vec2 o=vec2(sin(b),-cos(b)), r=vec2(-cos(b),-sin(b)); vL=vec3(position.x+.5,position.y,position.z); vN=vec3(r.x*normal.x+o.x*normal.z,normal.y,r.y*normal.x+o.y*normal.z); vI=vec4(iB.x,w/h,iB.z,iB.w);
  vec4 q=vec4(iA.x+r.x*p.x+o.x*p.z,iA.y+p.y,iA.z+r.y*p.x+o.y*p.z,1.); vW=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }`,fragmentShader:lu+`
uniform sampler2D uIcons,uText; varying vec3 vW,vN,vL; varying vec4 vI; varying float vS;
const vec3 P[25]=vec3[25](${wm.map(e=>{let t=new G(e);return`vec3(${t.r.toFixed(3)},${t.g.toFixed(3)},${t.b.toFixed(3)})`}).join(`,`)});
void main(){ vec3 N=normalize(vN); int k=int(vI.x+.5); vec3 base=P[k], alb=base*.55; float glow=0.;
  if(vL.z>.99){ float a=vI.y, u=vL.x*a, v=vL.y; 
    float ink=0.; vec2 q=vec2(u-(a-1.),v); if(q.x>0.){ ink=texture2D(uIcons,(vec2(mod(float(k),5.),floor(float(k)/5.))+vec2(q.x,1.-q.y))/5.).r; }
    else { vec2 s=vec2(vL.x*a/(a-1.),v); if(vI.w>=0.){ float n=vI.w; ink=texture2D(uText,vec2((mod(n,4.)+s.x)/4.,(floor(n/4.)+1.-s.y)/32.)).r; } else { float n=h21(vec2(floor(u*5.)+vW.x*0.,float(k)+floor(a*37.))); ink=.55*step(.18,s.x)*step(abs(v-.48),.13+.10*n)*step(.16,n); } }
    float edge=min(min(u,a-u),min(v,1.-v)); alb=mix(base,vec3(.93,.92,.88),ink); alb=mix(vec3(.88,.87,.83),alb,smoothstep(.02,.05,edge)); glow=1.;
    // a cinema's running bulbs, round the edge of its sign
    if(k==21){ float along=(v<.10||v>.90)?u*9.:v*9., b=smoothstep(.42,.20,length(vec2(fract(along)-.5,(edge-.052)*9.))), run=.45+.55*step(.5,fract((floor(along)+floor(uTime*4.))*.3334)); if(edge<.105){ alb=mix(vec3(.10,.03,.02),vec3(1.,.74,.32),b); glow=mix(.4,3.2*run,b); } } }
  float open=vI.z; alb*=mix(.72,1.,open); vec3 c=lit(alb,N,vW,.85)+alb*glow*open*(uLamps*1.25+.05)+vS*alb*.5; ${jm} }`})}var Nm=(()=>{let e=[],t=[],n=[],r=(r,i)=>{let a=r.index?r.toNonIndexed():r,o=a.getAttribute(`position`),s=a.getAttribute(`normal`);for(let r=0;r<o.count;r++)e.push(o.getX(r),o.getY(r),o.getZ(r)),t.push(s.getX(r),s.getY(r),s.getZ(r)),n.push(i)},i=(e,t,n,r,i,a)=>{let o=new ha(e,t,n);return o.translate(r,i,a),o};r(i(.14,.82,.17,-.1,.41,0),1),r(i(.14,.82,.17,.1,.41,0),2);let a=new ga(.19,.26,.74,7,1);a.scale(1,1,.72),a.translate(0,1.1,0),r(a,0),r(i(.1,.62,.12,-.27,1.1,0),3),r(i(.1,.62,.12,.27,1.1,0),4);let o=new va(.135,0);o.scale(.92,1.15,1),o.translate(0,1.62,0),r(o,5);let s=n.length;for(let r=0;r<s;r++)e.push(e[r*3],e[r*3+1],e[r*3+2]),t.push(0,1,0),n.push(n[r]+10);let c=new go;return c.setAttribute(`position`,new K(e,3)),c.setAttribute(`normal`,new K(t,3)),c.setAttribute(`part`,new K(n,1)),c})(),Pm=new J({uniforms:{...Z,uWalk:{value:0}},vertexShader:uu+`
attribute float part; attribute vec4 iA,iB,iC; uniform float uWalk; uniform vec3 uSunDir; varying vec3 vW,vN; varying vec3 vP; varying float vR;
void main(){ vec3 a=iA.xyz, b=iB.xyz; float len=max(distance(a.xz,b.xz),1.), v=iA.w, s=mod(iC.x+uWalk*v,len), k=s/len; vec2 d=(b.xz-a.xz)/len, r=vec2(-d.y,d.x); float sh=step(9.5,part), pt=part-10.*sh, ph=s*3.6+iC.x; vR=iC.z; vP=vec3(pt,sh,iC.w);
  vec3 p=position; float sw=pt<.5||pt>4.5?0.:(mod(pt,2.)<.5?1.:-1.)*(pt>2.5?-1.:1.); float pv=pt>2.5?1.38:.82; p.z+=sin(ph)*sw*.30*max(pv-p.y,0.); p.y+=abs(cos(ph))*.035; p*=iB.w*smoothstep(0.,1.2,s)*smoothstep(0.,1.2,len-s);
  vec3 q=mix(a,b,k); q.xz+=r*(p.x+iC.y)+d*p.z; if(sh>.5){ vec2 l=uSunDir.xz/max(uSunDir.y,.22); q.xz-=l*p.y; q.y+=.05; } else q.y+=p.y+.03; vN=vec3(r.x*normal.x+d.x*normal.z,normal.y,r.y*normal.x+d.y*normal.z); vW=q; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`,fragmentShader:lu+`
varying vec3 vW,vN; varying vec3 vP; varying float vR;
vec3 coat(float r){ return r<.26?vec3(.035,.035,.04):r<.40?vec3(.07,.085,.13):r<.52?vec3(.16,.16,.165):r<.62?vec3(.20,.13,.085):r<.72?vec3(.42,.35,.26):r<.79?vec3(.24,.05,.06):r<.86?vec3(.10,.15,.10):r<.93?vec3(.55,.54,.52):vec3(.12,.24,.36); }
void main(){ float pt=vP.x; if(vP.y>.5){ if(uSunDir.y<.03||mod(gl_FragCoord.x+gl_FragCoord.y,2.)<.5) discard; gl_FragColor=vec4(fog(vec3(.02,.022,.03),vW,cameraPosition),1.); return; }
  vec3 N=normalize(vN), c1=coat(vR), c2=coat(fract(vR*7.3+.2)), alb=pt<.5||pt>2.5&&pt<4.5?c1:pt<2.5?c2*.7+.015:mix(vec3(.05,.04,.035),coat(fract(vR*3.1+.45)),step(.45,vP.z)); if(pt>4.5&&vP.z<.45&&N.y<.2) alb=vec3(.42,.27,.19);
  vec3 c=lit(alb,N,vW,.8)+alb*uLamps*vec3(.55,.42,.26); ${jm} }`}),Fm=new J({uniforms:Z,vertexShader:uu+`varying vec3 vW,vN,vL; void main(){ vL=position; vN=normal; vec4 q=modelMatrix*vec4(position,1.); vW=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }`,fragmentShader:lu+`varying vec3 vW,vN,vL; void main(){ vec3 N=normalize(vN), alb=vec3(.30,.31,.32); if(vL.y>-.01&&N.y>.5){ float r=length(vL.xz); vec2 a=abs(vL.xz); float w=(1.-smoothstep(.22,.34,abs(r-7.6)))+step(abs(a.x-1.5),.42)*step(a.y,2.6)+step(a.x,1.5)*step(a.y,.42); alb=mix(vec3(.13,.22,.17),vec3(.86),min(w,1.)); } vec3 c=lit(alb,N,vW,1.)+alb*uLamps*.35; ${jm} }`}),Im=(()=>{let e=[],t=[],n=n=>{let r=n.index?n.toNonIndexed():n;e.push(...r.getAttribute(`position`).array),t.push(...r.getAttribute(`normal`).array)},r=new ga(9,9,.5,24);r.translate(0,-.25,0),n(r);for(let e=0;e<6;e++){let t=new ha(.45,5.6,.45);t.translate(Math.cos(e*Math.PI/3)*7,-3.2,Math.sin(e*Math.PI/3)*7),n(t)}let i=new Qr;return i.setAttribute(`position`,new K(e,3)),i.setAttribute(`normal`,new K(t,3)),i})(),Lm=class{en;decks=[];deck=()=>0;d=null;bins=new Map;seg=null;sbins=new Map;signs;walkers;mat;cx=1e9;cz=1e9;wx=1e9;wz=1e9;near=[];tx=1e9;tz=1e9;canvas;text;slots=new Map;minute=-1;day=0;asked=0;t=0;textAt=0;selected=-1;now=()=>Date.now();N=n()?420:1500;rand=Float32Array.from({length:6e3},()=>Math.random());want=0;time=0;constructor(e){this.en=e;let t=document.createElement(`canvas`);t.width=t.height=480;let n=t.getContext(`2d`);n.strokeStyle=`#fff`,n.lineWidth=2,n.lineCap=n.lineJoin=`round`,Cm.forEach((e,t)=>{n.save(),n.translate(t%5*96+14,Math.floor(t/5)*96+14),n.scale(68/24,68/24),n.stroke(new Path2D(e)),n.restore()});let r=new da(t);r.flipY=!1,r.colorSpace=``,r.minFilter=D,r.anisotropy=4,this.canvas=document.createElement(`canvas`),this.canvas.width=1024,this.canvas.height=2048,this.text=new da(this.canvas),this.text.flipY=!1,this.text.colorSpace=``,this.text.minFilter=T,this.text.generateMipmaps=!1;let i=new ha(1,1,1);i.translate(0,.5,.5);let a=new go;a.index=i.index,a.setAttribute(`position`,i.getAttribute(`position`)),a.setAttribute(`normal`,i.getAttribute(`normal`)),this.mat=Mm(r,this.text),this.signs=new q(a,this.mat),this.walkers=new q(Nm,Pm);for(let t of[this.signs,this.walkers])t.frustumCulled=!1,t.visible=!1,e.scene.add(t)}offer(){Yu({id:`shops`,name:`Shops, food and services`,group:`City life`,on:!0,icon:`flag`,color:`#2f7a4b`,far:1.1,own:-1}),Yu({id:`people`,name:`People on the streets`,group:`Moving`,on:!0,icon:`dot`,color:`#6b4a35`,far:.6,own:-1,note:`simulated`})}async load(){if(this.asked)return;this.asked=1;let e=this.en.city.version;try{let t=await(await fetch(`/city/shops.json?v=`+e)).json();t.x.forEach((e,n)=>{t.x[n]/=10,t.z[n]/=10;let r=km(t.x[n],t.z[n]);(this.bins.get(r)??this.bins.set(r,[]).get(r)).push(n)}),this.d=t,Ju(`shops`).own=t.k.reduce((e,t)=>e+ +(t<Em),0)}catch{}try{let t=await(await fetch(`/city/people.json?v=`+e)).json(),n=this.seg=Int32Array.from(t.s);for(let e=0;e<n.length;e+=5){let t=km((n[e]+n[e+2])/20,(n[e+1]+n[e+3])/20);(this.sbins.get(t)??this.sbins.set(t,[]).get(t)).push(e)}for(let[e,n,,r]of t.pads??[]){let t=new q(Im,Fm);t.position.set(e,-500,n),t.visible=!1,this.en.scene.add(t),this.decks.push({m:t,p:[e,n,r]})}}catch{}}gather(e,t,n,r){let i=[],a=Math.ceil(r/Om);for(let r=-a;r<=a;r++)for(let o=-a;o<=a;o++)i.push(...e.get(km(t+r*Om,n+o*Om))??[]);return i}last=0;tick(){let e=this.now();if(Math.abs(e-this.last)<2e3)return!1;this.last=e;let t=jp(e),n=Math.floor(t*60);if(n===this.minute)return!1;this.minute=n;let r=[`Sat`,`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`].indexOf(new Date(e).toLocaleDateString(`en-US`,{timeZone:_.tz,weekday:`short`}));return this.day=r,this.time=t,!0}open(e){let t=this.d,n=t.h[e],r=this.minute;if(n){let e=(this.day+6)%7;return{open:t.hours[n-1].some(([t,n,i])=>t>>this.day&1&&r>=n&&r<i||t>>e&1&&r+1440>=n&&r+1440<i),known:!0}}let i=Dm[t.k[e]][+(this.day===6)],a=r/60+(e*.618%1-.5)*.8,o=!1;for(let e=0;e<i.length;e+=2)(i[e]===0&&i[e+1]===24||a>=i[e]&&a<i[e+1])&&(o=!0);return{open:o,known:!1}}name(e){let t=this.d;return t.n[e]?o(t.n[e]):Tm[t.k[e]]}update(e){let t=this.en.mpp,n=this.en.rig.pose,r=Ju(`shops`)?.on&&t<1.1,i=Ju(`people`)?.on&&t<.62;if(!Ju(`shops`))return;this.t+=e;let a=this.tick();(r||i)&&!this.asked&&this.load(),this.signs.visible=!!(r&&this.d),this.walkers.visible=!!(i&&this.seg);for(let e of this.decks){if(e.m.visible=t<2&&Math.hypot(n.x-e.p[0],n.z-e.p[1])<2500,!e.m.visible)continue;let r=this.deck(e.p);r||(e.m.visible=!1),e.m.position.y=Math.max(0,this.en.city.height(e.p[0],e.p[1]))+r+.2}if(this.signs.visible&&((Math.hypot(n.x-this.cx,n.z-this.cz)>120||a||this.mat.uniforms.uSel.value!==this.selected)&&this.place(n.x,n.z),t<.42&&this.t-this.textAt>.6&&Math.hypot(n.x-this.tx,n.z-this.tz)>22&&this.write(n.x,n.z)),this.walkers.visible){Math.hypot(n.x-this.wx,n.z-this.wz)>90&&this.walk(n.x,n.z);let t=this.time,r=Math.floor(t),i=(Am[r%24]+(Am[(r+1)%24]-Am[r%24])*(t-r))*(this.day===6?.7:1)*(1-.6*Z.uWet.value)*(1-.4*Z.uSnow.value);Pm.uniforms.uWalk.value+=e,this.walkers.geometry.instanceCount=Math.round(this.want*i)}}attr(e,t,n,r,i){let a=e.getAttribute(t);a||(a=new ki(new Float32Array(i*r),r),a.setUsage(lt),e.setAttribute(t,a)),a.array.set(n),a.clearUpdateRanges(),a.addUpdateRange(0,n.length),a.needsUpdate=!0}place(e,t){this.cx=e,this.cz=t;let r=this.d,i=n()?520:1e3,a=this.gather(this.bins,e,t,i).filter(n=>Math.hypot(r.x[n]-e,r.z[n]-t)<i).slice(0,7e3),o=a.length,s=new Float32Array(o*4),c=new Float32Array(o*4),l=new Float32Array(o);this.near=a,a.forEach((e,t)=>{let n=!r.w[e];s.set([r.x[e],Math.max(0,this.en.city.height(r.x[e],r.z[e]))+(n?2.3:r.k[e]>=Em?3.4:3.15),r.z[e],r.b[e]*2*Math.PI/180],t*4),c.set([r.k[e],(n?2.6:Math.max(2,r.w[e]/10))*(r.k[e]>=Em?1.9:1),+!!this.open(e).open,this.slots.get(e)??-1],t*4),l[t]=e});let u=this.signs.geometry;this.attr(u,`iA`,s,4,7e3),this.attr(u,`iB`,c,4,7e3),this.attr(u,`iId`,l,1,7e3),u.instanceCount=o,this.mat.uniforms.uSel.value=this.selected}write(e,t){this.tx=e,this.tz=t,this.textAt=this.t;let n=this.d,r=this.near.filter(e=>n.n[e]).map(r=>[Math.hypot(n.x[r]-e,n.z[r]-t),r]).sort((e,t)=>e[0]-t[0]).slice(0,128).map(e=>e[1]),i=this.canvas.getContext(`2d`);this.slots.clear(),i.fillStyle=`#000`,i.fillRect(0,0,1024,2048),i.fillStyle=`#fff`,i.textAlign=`center`,i.textBaseline=`middle`,r.forEach((e,t)=>{let[r,a]=n.n[e].split(`|`),o=a||r;i.direction=a?`rtl`:`ltr`;let s=40;i.font=`700 ${s}px 'Vazirmatn Variable',Vazirmatn,system-ui,sans-serif`;let c=i.measureText(o).width;c>236&&(s=Math.max(17,s*236/c),i.font=`700 ${s}px 'Vazirmatn Variable',Vazirmatn,system-ui,sans-serif`),i.save(),i.beginPath(),i.rect(t%4*256,Math.floor(t/4)*64,256,64),i.clip(),i.fillText(o,t%4*256+128,Math.floor(t/4)*64+34),i.restore(),this.slots.set(e,t)}),this.text.needsUpdate=!0,this.place(this.cx,this.cz)}walk(e,t){this.wx=e,this.wz=t;let r=this.seg,i=n()?260:420,a=this.gather(this.sbins,e,t,i).filter(n=>Math.hypot((r[n]+r[n+2])/20-e,(r[n+1]+r[n+3])/20-t)<i),o=e=>Math.hypot(r[e+2]-r[e],r[e+3]-r[e+1])/10,s=[],c=0;for(let e of a)c+=r[e+4]*o(e),s.push(c);let l=Math.min(this.N,Math.round(c/620)),u=new Float32Array(l*4),d=new Float32Array(l*4),f=new Float32Array(l*4),p=this.rand,m=(e,t)=>Math.max(0,this.en.city.height(e,t));this.want=l;for(let e=0;e<l;e++){let t=t=>p[(e*5+t)%p.length],n=t(0)*c,i=0,l=s.length-1;for(;i<l;){let e=i+l>>1;s[e]<n?i=e+1:l=e}let h=a[i],g=t(1)<.5,_=r[h+(g?0:2)]/10,v=r[h+(g?1:3)]/10,y=r[h+(g?2:0)]/10,b=r[h+(g?3:1)]/10;u.set([_,m(_,v),v,.85+t(2)*.65],e*4),d.set([y,m(y,b),b,.9+t(3)*.18],e*4),f.set([t(4)*o(h),(t(2)-.5)*1.5,t(3)*13.7%1,t(1)*7.9%1],e*4)}let h=this.walkers.geometry;this.attr(h,`iA`,u,4,this.N),this.attr(h,`iB`,d,4,this.N),this.attr(h,`iC`,f,4,this.N)}labels(){if(!this.signs.visible||this.en.mpp>.3)return[];let e=this.d,t=this.en.rig.pose;return this.near.filter(n=>e.n[n]&&e.k[n]<Em&&Math.abs(e.x[n]-t.x)<260&&Math.abs(e.z[n]-t.z)<260).map(t=>({n:this.name(t),x:e.x[t],z:e.z[t],rank:90,cls:`shop`,lo:.05,hi:.3,pad:5.4}))}pick(e,t,n,r){if(!this.signs.visible||this.en.mpp>.8)return-1;let i=this.d,a=new H,o=this.en.rig.cam,s=-1,c=1;for(let l of this.near){if(a.set(i.x[l],Math.max(0,this.en.city.height(i.x[l],i.z[l]))+3.6,i.z[l]).project(o),a.z>1)continue;let u=Math.max(9,(i.w[l]||26)/20/this.en.mpp),d=Math.max(8,.7/this.en.mpp),f=(((a.x+1)/2*n-e)/u)**2+(((1-a.y)/2*r-t)/d)**2;f<c&&(c=f,s=l)}return s}card(e,t){let n=this.d,r=this.open(e),i=e=>`${String(Math.floor(e/60)%24).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`,a=[`Sat`,`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`],o=e=>{if(e===127)return`Every day`;let t=a.filter((t,n)=>e>>n&1),n=[...Array(7).keys()].filter(t=>e>>t&1);return n.length>2&&n[n.length-1]-n[0]===n.length-1?`${t[0]} to ${t[t.length-1]}`:t.join(`, `)};return{name:this.name(e),kind:Tm[n.k[e]],x:n.x[e],z:n.z[e],rows:[[`Now`,r.known?r.open?`Open`:`Closed`:r.open?`Probably open`:`Probably closed`],...n.h[e]?n.hours[n.h[e]-1].map(([e,t,n])=>[o(e),t===0&&n===1440?`All day`:`${i(t)} to ${i(n)}`]):[],...n.c[e]?[[`Food`,n.c[e][0].toUpperCase()+n.c[e].slice(1)]]:[],...t],prov:`Mapped by OpenStreetMap contributors.${r.known?``:` Its hours are not mapped: the sign follows the hours such places usually keep.`} The sign's design is made up; the name is real.${t.length?` Shop prices are medians of 2024 ads on Divar for the area, not for this shop.`:``}`}}cult(e){return this.d.k[e]>=Em?this.d.m?.[e]??-1:-1}get when(){return this.tick(),{day:this.day,minute:Math.max(0,this.minute)}}search(e){let t=this.d;if(!t)return this.load(),[];let n=[];for(let r=0;r<t.n.length&&n.length<40;r++)t.n[r]&&t.k[r]<Em&&t.n[r].toLowerCase().includes(e)&&n.push({n:this.name(r),s:Tm[t.k[r]],i:r});return n}},Rm=`M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5`,zm=[`clear`,`mostly clear`,`partly cloudy`,`overcast`],Bm=e=>e<4?zm[e]:e<50?`fog`:e<60?`drizzle`:e<70?`rain`:e<78?`snow`:e<83?`showers`:e<87?`snow showers`:`thunderstorm`,Vm=`if(uXray>.01) c=mix(c,c*.28,uXray); gl_FragColor=vec4(fog(c,vW,cameraPosition),1.);`,Hm=e=>{if(e.length<6)return e;let t=[e[0],e[1]];for(let n=0;n+3<e.length;n+=2){let[r,i,a,o]=[e[n],e[n+1],e[n+2],e[n+3]];n&&t.push(r*.75+a*.25,i*.75+o*.25),n+5<e.length&&t.push(r*.25+a*.75,i*.25+o*.75)}return t.push(e[e.length-2],e[e.length-1]),t},Um=e=>new J({uniforms:{...Z,uRes:{value:new V(1,1)},uMpp:{value:1}},side:2,polygonOffset:e,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:uu+`
attribute vec3 other; attribute vec4 look; uniform vec2 uRes; uniform float uMpp; varying vec3 vW; varying vec2 vS; varying float vK;
void main(){ float w=max(look.x,uMpp*look.y); vS=vec2(look.z,w); vK=look.w; ${e?`vec2 d=normalize(other.xz-position.xz+1e-5); vec3 p=position+vec3(-d.y,0.,d.x)*look.z*w*.5; p.y+=uMpp*.5;`:`vec3 d=normalize(other-position+1e-5), e=normalize(cameraPosition-position); vec3 p=position+normalize(cross(d,e))*look.z*w*.5;`} vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:lu+`
varying vec3 vW; varying vec2 vS; varying float vK;
void main(){ vec3 c; ${e?`float k=floor(vK+.5); vec3 e=k<.5?vec3(.10,.42,.20):k<1.5?vec3(.08,.25,.62):k<2.5?vec3(.60,.07,.07):vec3(.05); float r=abs(vS.x); vec3 alb=mix(vec3(.90,.93,.97)*(.93+.07*step(.5,fract(vS.x*vS.y*.22))),e,smoothstep(.72,.80,r)); vec3 N=normalize(cross(dFdx(vW),dFdy(vW))); if(N.y<0.) N=-N; c=lit(alb*1.12,N,vW,1.);`:`c=lit(vec3(.075,.08,.09),vec3(0.,.8,.6),vW,1.);`} ${Vm} }`}),Wm=new J({uniforms:Z,vertexShader:uu+`
attribute vec4 iA,iB; varying vec3 vW,vN,vL; varying float vK; void main(){ float s=iA.w; vec3 p=position*iB.xyz*s; float yaw=fract(iB.w)*6.2832; vec2 cs=vec2(cos(yaw),sin(yaw)); p.xz=vec2(p.x*cs.x-p.z*cs.y,p.x*cs.y+p.z*cs.x); vec3 n=normal; n.xz=vec2(n.x*cs.x-n.z*cs.y,n.x*cs.y+n.z*cs.x); vN=n; vL=position; vK=floor(iB.w); vW=iA.xyz+p; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:lu+`
varying vec3 vW,vN,vL; varying float vK;
vec3 paint(float k){ return k<.5?vec3(.62,.05,.05):k<1.5?vec3(.80,.52,.05):k<2.5?vec3(.05,.22,.55):k<3.5?vec3(.06,.36,.20):k<4.5?vec3(.75,.24,.05):k<5.5?vec3(.62,.63,.62):k<6.5?vec3(.50,.10,.36):vec3(.34,.31,.27); }
void main(){ vec3 N=normalize(vN), alb=paint(vK>7.5?vK-8.:vK); float glow=0.; if(vK>7.5){ /* a skier: helmet, jacket, trousers */ alb=vL.y>.26?vec3(.10,.11,.13):vL.y<-.08?alb*.30+vec3(.05,.055,.07):alb*1.5+.03; } if(vK<6.5&&abs(N.y)<.5&&vL.y>.05&&vL.y<.34){ alb=vec3(.05,.07,.09); glow=1.; } if(vK>6.5&&vK<7.5){ if(N.y>.5) alb=vec3(.82,.85,.90); else if(fract(vL.y*3.+.5)>.45&&fract((vL.x+vL.z)*7.)>.35){ alb=vec3(.07,.09,.11); glow=1.; } } vec3 c=lit(alb,N,vW,1.)+vec3(1.,.72,.36)*glow*uLamps*.55; ${Vm} }`}),Gm=class{en;d=null;live=new Map;paths=[];runs=[];group=new Kn;cars;A;B;car=[];skier=[];runMesh;lines=[];pins=[];askedAt=0;ready=!1;rideS=-1;t=0;onPick=()=>{};onLift=()=>{};time=()=>({day:0,minute:720});month=()=>new Date().getMonth();changed=()=>{};constructor(e){this.en=e,this.group.visible=!1,e.scene.add(this.group)}async load(e){let t=await fetch(`/city/ski.json?v=`+e);t.ok&&(this.d=await t.json(),Yu({id:`ski`,name:`Ski areas and lifts`,group:`Mountains`,on:!0,icon:`snow`,color:`#5b9bd0`,far:99,own:this.d.resorts.length,note:`cabins and skiers simulated`}),this.pin())}pin(){let e=this.d;this.pins=e.resorts.map((e,t)=>{let n=this.live.get(e.id);return{n:o(e.n),x:e.x,z:e.z,rank:12,cls:`pin`,lo:1.2,hi:260,pad:160,away:!0,pin:[Rm,`#3f86c4`],sub:n?`${Math.round(n.t)}°${n.snow==null?``:` · ${Math.round(n.snow*100)} cm of snow`}`:void 0,click:()=>this.onPick(t)}});for(let t of e.stations)this.pins.push({n:o(t.n),x:t.x,z:t.z,rank:26,cls:`mark`,lo:.05,hi:7.5,pad:24,sub:`${t.e.toLocaleString(`en-US`)} m`})}labels(){return Ju(`ski`)?.on?this.pins:[]}open(e){let{day:t,minute:n}=this.time(),r=this.month()+1,[i,a]=e.season;return(i<=a?r>=i&&r<=a:r>=i||r<=a)&&xm(e.h,t,n)}H(e,t){return this.en.city.height(e,t)}path(e,t,n){let r=[];for(let n=0;n+3<e.length;n+=2){let i=Math.hypot(e[n+2]-e[n],e[n+3]-e[n+1]),a=Math.max(1,Math.round(i/t));for(let t=0;t<a;t++)r.push(e[n]+(e[n+2]-e[n])*t/a,e[n+1]+(e[n+3]-e[n+1])*t/a)}r.push(e[e.length-2],e[e.length-1]);let i=r.length/2,a=new Float32Array(i*3),o=new Float32Array(i);for(let e=0;e<i;e++)a[e*3]=r[e*2],a[e*3+1]=this.H(r[e*2],r[e*2+1])+n,a[e*3+2]=r[e*2+1];if(n>3)for(let e=0;e<6;e++)for(let e=1;e<i-1;e++)a[e*3+1]=Math.max(a[e*3+1],(a[e*3-2]+a[e*3+4])/2);for(let e=1;e<i;e++)o[e]=o[e-1]+Math.hypot(a[e*3]-a[e*3-3],a[e*3+1]-a[e*3-2],a[e*3+2]-a[e*3-1]);return{P:a,L:o,len:o[i-1]}}at(e,t,n){let r=0,i=e.L.length-1;for(;i-r>1;){let n=r+i>>1;e.L[n]<=t?r=n:i=n}let a=Math.min(1,Math.max(0,(t-e.L[r])/Math.max(.001,e.L[i]-e.L[r]))),o=e.P;return n.x=o[r*3]+(o[i*3]-o[r*3])*a,n.y=o[r*3+1]+(o[i*3+1]-o[r*3+1])*a,n.z=o[r*3+2]+(o[i*3+2]-o[r*3+2])*a,n.a=Math.atan2(o[i*3+2]-o[r*3+2],o[i*3]-o[r*3]),n}strips(e,t){let n=t.length,r=new Float32Array(n*12),i=new Float32Array(n*12),a=new Float32Array(n*16),o=new Uint32Array(n*6);t.forEach((e,t)=>{for(let n=0;n<4;n++){let o=n>1,s=o?e.b:e.a,c=o?[2*e.b[0]-e.a[0],2*e.b[1]-e.a[1],2*e.b[2]-e.a[2]]:e.b;if(r.set(s,(t*4+n)*3),i.set(c,(t*4+n)*3),a.set([e.w,e.px,n%2?1:-1,e.k],(t*4+n)*4),e.e){let c=e.e[+!!o];i.set([s[0]+c[0],s[1],s[2]+c[1]],(t*4+n)*3),r[(t*4+n)*3+1]=n%2?c[4]:c[3],a[(t*4+n)*4]=e.w*c[2],a[(t*4+n)*4+1]=e.px*c[2]}}let n=t*4;o.set([n,n+1,n+2,n+1,n+3,n+2],t*6)});let s=new Qr;s.setAttribute(`position`,new Rr(r,3)),s.setAttribute(`other`,new Rr(i,3)),s.setAttribute(`look`,new Rr(a,4)),s.setIndex(new Rr(o,1));let c=Um(e);this.lines.push(c);let l=new q(s,c);return l.frustumCulled=!1,l.renderOrder=e?1:2,this.group.add(l),l}build(){this.ready=!0;let e=this.d,t=[],r=(e,t,n=0,r=0,i=0)=>[e.P[t*3]+n,e.P[t*3+1]+i,e.P[t*3+2]+r];for(let n of e.lifts){let e=n.k===`gondola`?15:n.k===`chair`?10:7,i=n.k===`gondola`?3:2.2,a=this.path(n.p,n.k===`gondola`?140:90,e);a.lift=n,this.paths.push(a);let o=a.L.length;for(let e=0;e<o;e++){let n=Math.min(o-2,e),s=Math.hypot(a.P[n*3+3]-a.P[n*3],a.P[n*3+5]-a.P[n*3+2])||1,c=-(a.P[n*3+5]-a.P[n*3+2])/s*i,l=(a.P[n*3+3]-a.P[n*3])/s*i;if(e<o-1)for(let n of[1,-1])t.push({a:r(a,e,c*n,l*n),b:r(a,e+1,c*n,l*n),w:.12,px:1.1,k:0});let u=a.P[e*3],d=a.P[e*3+2];t.push({a:[u,this.H(u,d)-2,d],b:r(a,e),w:1,px:1.2,k:0},{a:r(a,e,c*1.15,l*1.15),b:r(a,e,-c*1.15,-l*1.15),w:.7,px:1,k:0})}}this.strips(!1,t);let i=[];for(let t of e.runs){t.p=Hm(Hm(t.p));let e=this.path(t.p,22,1.6);if(e.P[1]<e.P[e.P.length-2]){let n=[];for(let e=t.p.length-2;e>=0;e-=2)n.push(t.p[e],t.p[e+1]);Object.assign(e,this.path(n,22,1.6))}e.run=t,this.runs.push(e);let n=/novice|easy/.test(t.d)?0:/inter/.test(t.d)?1:/adv/.test(t.d)?2:/expert|free/.test(t.d)?3:1,a=e.L.length,o=t=>{let n=Math.max(0,t-1),r=Math.min(a-1,t+1),i=e.P,o=Math.hypot(i[r*3]-i[n*3],i[r*3+2]-i[n*3+2])||1,s=(i[r*3]-i[n*3])/o,c=(i[r*3+2]-i[n*3+2])/o,l=Math.hypot(i[r*3]-i[t*3],i[r*3+2]-i[t*3+2])||1,u=t<a-1&&t?Math.max(.7,((i[r*3]-i[t*3])*s+(i[r*3+2]-i[t*3+2])*c)/l):1,d=e=>this.H(i[t*3]-c*e,i[t*3+2]+s*e)+1.6;return[s,c,1/u,d(-15),d(15)]},s=o(0);for(let t=0;t<a-1;t++){let a=o(t+1);i.push({a:r(e,t),b:r(e,t+1),w:30,px:2.2,k:n,e:[s,a]}),s=a}}if(i.length&&(this.runMesh=this.strips(!0,i)),this.paths.forEach((e,t)=>{if(e.lift.k===`drag`)return;let n=e.lift.k===`gondola`?95:32,r=Math.floor(e.len/n);for(let n of[!1,!0])for(let i=0;i<r;i++)this.car.push({p:t,s:(i+(n?.5:0))*e.len/r,back:n,k:e.lift.k===`gondola`?(i*7+t)%5:5})}),this.runs.length){let e=this.runs.reduce((e,t)=>e+t.len,0),t=n()?500:1800;for(let n=0;n<t;n++){let t=Math.random()*e,n=0;for(;t>this.runs[n].len&&n<this.runs.length-1;)t-=this.runs[n++].len;this.skier.push({p:n,s:Math.random()*this.runs[n].len,v:5+Math.random()*8,a:4+Math.random()*8,f:Math.random()*6.28,k:Math.floor(Math.random()*7)})}}let a=e.stations,o=this.car.length+this.skier.length+a.length,s=new ha(1,1,1),c=new go;c.index=s.index,c.setAttribute(`position`,s.getAttribute(`position`)),c.setAttribute(`normal`,s.getAttribute(`normal`)),this.A=new Float32Array(o*4),this.B=new Float32Array(o*4);for(let[e,t]of[[`iA`,this.A],[`iB`,this.B]]){let n=new ki(t,4);n.setUsage(lt),c.setAttribute(e,n)}this.cars=new q(c,Wm),this.cars.frustumCulled=!1,this.group.add(this.cars)}update(e){if(!this.d)return;let t=this.en.rig.pose,n=this.en.mpp,r=!!Ju(`ski`)?.on,i=r&&n<60&&this.d.resorts.some(e=>Math.hypot(t.x-e.x,t.z-e.z)<9e3+t.dist*1.2);if(this.group.visible=i&&!!this.en.city.beyond,r&&Date.now()-this.askedAt>18e5&&(i||t.z<-9e3)&&this.weather(),!this.group.visible)return;this.ready||this.build(),this.t+=e;let a=this.en.canvas;for(let e of this.lines)e.uniforms.uRes.value.set(a.clientWidth,a.clientHeight),e.uniforms.uMpp.value=n;let o=this.d.resorts.map(e=>this.open(e)),s=this.d.resorts.map(e=>{let t=this.live.get(e.id),n=this.month()+1;return t?.snow==null?n>=12||n<=4:t.snow>.04});this.runMesh&&(this.runMesh.visible=s.some(Boolean));let c={x:0,y:0,z:0,a:0},l=this.A,u=this.B,d=0,f=(e,t,n,r,i,a,o,s,c)=>{l[d*4]=e,l[d*4+1]=t,l[d*4+2]=n,l[d*4+3]=r,u[d*4]=i,u[d*4+1]=a,u[d*4+2]=o,u[d*4+3]=s+(c/6.28319%1+1)%.9999,d++};for(let e of this.d.stations)f(e.x,this.H(e.x,e.z)+4,e.z,Math.max(1,n/3),30,11,18,7,.4);let p=n<3?1:n<6?2:4;if(n<14)for(let t=0;t<this.car.length;t++){let r=this.car[t],i=this.paths[r.p],a=i.lift;if(o[a.r]&&(r.s+=e*(a.k===`gondola`?4.5:2.4),r.s>i.len&&(r.s-=i.len)),t%p)continue;this.at(i,r.back?i.len-r.s:r.s,c);let s=a.k===`gondola`,l=(s?3:2.2)*(r.back?-1:1),u=Math.max(1,n*(a.k===`gondola`?2.6-Math.min(1,n/12):1.4)/2.3);f(c.x-Math.sin(c.a)*l,c.y-2.6*u,c.z+Math.cos(c.a)*l,u,s?2.1:.7,s?2.3:1.1,s?2.3:1.9,r.k,c.a)}if(n<5){let t=this.time().day>=5?1:.55,r=Math.round(this.skier.length*t);for(let t=0;t<r;t++){let r=this.skier[t],i=this.runs[r.p];if(!o[i.run.r]||!s[i.run.r])continue;r.s+=e*r.v,r.s>i.len&&(r.s=0),this.at(i,r.s,c);let a=Math.sin(r.s/14+r.f)*r.a,l=Math.max(1,n*3.2/1.7);f(c.x-Math.sin(c.a)*a,c.y-.6+.85*l,c.z+Math.cos(c.a)*a,l,l>1.2?.9:.55,1.7,l>1.2?.9:.5,8+r.k,c.a)}}let m=this.cars.geometry;m.instanceCount=d;for(let e of[`iA`,`iB`]){let t=m.getAttribute(e);t.clearUpdateRanges(),t.addUpdateRange(0,d*4),t.needsUpdate=!0}}async weather(){this.askedAt=Date.now();let e=this.d.resorts;try{let t=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${e.map(e=>e.lat)}&longitude=${e.map(e=>e.lon)}&elevation=${e.map(e=>Math.round((e.base+e.top)/2))}&current=temperature_2m,snow_depth,weather_code,wind_speed_10m,wind_gusts_10m&daily=snowfall_sum&past_days=3&forecast_days=3&timezone=Asia%2FTehran`,{signal:AbortSignal.timeout(12e3)});if(!t.ok)return;let n=await t.json();(Array.isArray(n)?n:[n]).forEach((t,n)=>{let r=t.daily?.snowfall_sum??[],i=e=>e.reduce((e,t)=>e+(t??0),0);this.live.set(e[n].id,{t:t.current.temperature_2m,snow:t.current.snow_depth??null,wind:t.current.wind_speed_10m,gust:t.current.wind_gusts_10m,fell:i(r.slice(0,3)),coming:i(r.slice(3)),text:Bm(t.current.weather_code)})}),this.pin(),this.changed()}catch{}}card(e){let t=this.d.resorts[e],n=this.live.get(t.id),r=[];n||Date.now()-this.askedAt>2e4&&this.weather(),r.push([`Lifts now`,this.open(t)?`Running, by the usual hours`:`Stopped, by the usual hours`]),t.now&&r.push([`Status`,t.now]),n?(n.snow!=null&&r.push([`Snow on the ground`,`about ${Math.round(n.snow*100)} cm (model)`]),r.push([`Weather halfway up`,`${Math.round(n.t)}°, ${n.text}, wind ${Math.round(n.wind)} km/h, gusts ${Math.round(n.gust)}`],[`New snow`,`${Math.round(n.fell)} cm in the last 3 days, ${Math.round(n.coming)} cm forecast for the next 3`])):r.push([`Snow`,`Not reachable from here just now`]),r.push([`Height`,`${t.base.toLocaleString(`en-US`)} to ${t.top.toLocaleString(`en-US`)} m`],[`Lifts`,t.lifts],...t.h.map(([e,t,n])=>[ym(e),`${bm(t)} to ${bm(n)}`]),[`Season`,t.seasonText],[`From the city centre`,`${Math.round(Math.hypot(t.x,t.z)/1e3)} km as the crow flies`]);let i=this.d.lifts.some(t=>t.r===e&&t.k===`gondola`);return{name:o(t.n),kind:`Ski resort`,x:t.x,z:t.z,rows:r,prov:`${t.note?t.note+` `:``}Hours are the usual published ones; check before you go. Snow and weather: Open-Meteo, a computer model for the area, not a reading from the piste. Cabins and skiers are made up.`,...i?{act:[`Ride the gondola up, sped up 10 times`,()=>this.ride(e)]}:{}}}liftCard(e){let t=this.paths[e],n=t.lift,r=this.d.resorts[n.r],i=t.P[1],a=t.P[t.P.length-2];return{name:n.n?o(n.n):o(r.n),kind:n.k===`gondola`?`Gondola`:n.k===`chair`?`Chairlift`:`Drag lift`,x:t.P[0],z:t.P[2],rows:[[`Resort`,o(r.n)],[`Length`,`${(t.len/1e3).toFixed(1)} km`],[`Climb`,`${Math.round(Math.abs(a-i))} m`],[`Now`,this.open(r)?`Running, by the usual hours`:`Stopped, by the usual hours`]],prov:`The line is mapped by OpenStreetMap contributors. Its towers and cabins are made up.`}}ride(e){this.ready||this.build();let t=this.paths.filter(t=>t.lift.r===e&&t.lift.k===`gondola`).map(e=>{let t=e.P[1]<=e.P[e.P.length-2];return{p:e,up:t,lo:t?e.P[1]:e.P[e.P.length-2]}}).sort((e,t)=>e.lo-t.lo);if(!t.length)return;this.rideS=0;let n=performance.now(),r=0,i={x:0,y:0,z:0,a:0},a=new H,o=()=>{let e=performance.now();if(e>n&&(this.rideS+=Math.min(.1,(e-n)/1e3)*45,n=e),this.rideS>t[r].p.len){if(r<t.length-1)r++,this.rideS=0;else return a}let o=t[r];return this.at(o.p,o.up?this.rideS:o.p.len-this.rideS,i),a.set(i.x,i.y-4,i.z)};o();let s=t[0],c=t[t.length-1].p.P,l=Math.atan2(c[c.length-3]-s.p.P[0],-(c[c.length-1]-s.p.P[2]))*180/Math.PI;this.en.rig.flyTo({x:a.x,z:a.z,dist:620,tilt:16,az:l+205},3),setTimeout(()=>{this.rideS=0,r=0,n=performance.now(),this.en.rig.follow=o,this.en.rig.drift=-1.1,setTimeout(()=>{this.en.rig.drift=0},6e4)},3100)}pick(e,t,n,r){if(!this.group.visible||!this.ready||this.en.mpp>14)return-1;let i=new H,a=this.en.rig.cam,o=-1,s=10;return this.paths.forEach((c,l)=>{let u=0,d=0,f=!1;for(let p=0;p<c.L.length;p++){i.set(c.P[p*3],c.P[p*3+1],c.P[p*3+2]).project(a);let m=(i.x+1)/2*n,h=(1-i.y)/2*r;if(i.z<1&&f){let n=m-u,r=h-d,i=Math.min(1,Math.max(0,((e-u)*n+(t-d)*r)/(n*n+r*r||1))),a=Math.hypot(e-u-n*i,t-d-r*i);a<s&&(s=a,o=l)}u=m,d=h,f=i.z<1}}),o}search(e){let t=[];return this.d?.resorts.forEach((n,r)=>{(n.n.toLowerCase().includes(e)||`ski اسکی`.includes(e))&&t.push({n:o(n.n),s:`Ski resort`,i:r})}),t}},Km=`modulepreload`,qm=function(e,t){return new URL(e,t).href},Jm={},Ym={},Xm=function(e){return e.pathname.endsWith(`.css`)},Zm=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Qm=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=qm(t,n);let r=s(t),i=Xm(r);return Zm(Jm,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Ym[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Km,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Ym[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Ym[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},$m=_.labels?.squares?new RegExp(_.labels.squares):null,eh=document.querySelector(`.boot`),th=eh.querySelector(`.ink`),nh=(e,t)=>{eh.querySelector(`p`).textContent=e,th.style.strokeDashoffset=String(1-Math.min(1,t))};nh(`Laying out the streets`,.06);function rh(e,t){let n=Q(`div`,{class:`fall`},Q(`img`,{src:p(`media/poster.jpg`),alt:``}),Q(`div`,{},Q(`h1`,{},_.title),Q(`p`,{},e.replace(/a short film/g,`a picture`)),t?Q(`button`,{onclick:()=>{try{t!==`again`&&sessionStorage.setItem(`lb.force`,`1`),sessionStorage.removeItem(`lb.lost`)}catch{}location.reload()}},t===`again`?`Try again`:`Try it anyway`):null)),r=n.querySelector(`video`);throw r&&(r.muted=!0),document.body.append(n),eh.remove(),window.lb={fallback:e},Error(e)}var ih=e=>{try{return sessionStorage.getItem(`lb.`+e)}catch{return null}};+(ih(`lost`)??0)>=2&&!ih(`force`)&&rh(`This device ran out of graphics memory. Here is a short film of the city instead.`,!0);var ah=(e,t)=>{try{return JSON.parse(localStorage.getItem(`lb.`+e)??`null`)??t}catch{return t}},oh=document.getElementById(`city`),$,sh=`This browser’s 3D graphics are switched off right now. Quit the browser completely and open it again: that usually brings them back. If it does not, open the browser’s settings, go to System, turn on graphics acceleration and relaunch. Until then, here is a short film of the city.`;try{$=new ff(oh,!!ih(`force`));try{sessionStorage.removeItem(`lb.again`)}catch{}}catch(e){if(ih(`lost`)&&!ih(`again`)&&!(e instanceof df)){try{sessionStorage.setItem(`lb.again`,`1`)}catch{}nh(`Waking the graphics`,.06),await new Promise(e=>setTimeout(e,3e3)),location.reload(),await new Promise(()=>{})}e instanceof df&&rh(`This browser is drawing without a graphics card, so the live city would crawl. Here is a short film of it.`,!0),rh(typeof WebGL2RenderingContext>`u`?`The live city needs WebGL 2, which this browser does not have. A current Chrome, Edge, Firefox or Safari will run it. Here is a short film of it.`:sh,`again`)}$.setQuality(ih(`lost`)?`mini`:ah(`quality`,`auto`)),$.post.dof=+!!ah(`dof`,!0),Z.uPlain.value=+!!ah(`plain`,!1);var ch=new(await(Qm(async()=>{let{LocalLive:e}=await import(`./local-DuUDfiGb.js`);return{LocalLive:e}},__vite__mapDeps([0,1]),import.meta.url))).LocalLive,lh=n()?_.view.openPhone??_.view.open:_.view.open,uh={dist:lh.dist*1.22,az:lh.az-16,tilt:lh.tilt+5},dh=/^#([-\d.]+),([-\d.]+),([\d.]+),([-\d.]+),([\d.]+)/.exec(location.hash);$.rig.snap(dh?{x:+dh[1],z:+dh[2],dist:+dh[3],az:+dh[4],tilt:+dh[5]}:{...lh,...uh});try{await $.city.init(e=>nh(e===`terrain`?`Raising the land`:e,.3))}catch(e){throw nh(`The city files could not be loaded. Retrying shortly.`,.06),setTimeout(()=>location.reload(),12e3),e}nh(`Finding everyone`,.5),cm(()=>$.quality===`mini`||$.quality===`low`);var fh=new am;_.inland&&($.scene.add(fh.group),fh.load(_.datumM??0).then(e=>{e&&($.city.edge=fh.edge,$.city.beyond=(e,t)=>fh.height(e,t))}));var ph=new rp($),mh=new dp($,ch,ph),hh=new bf($),gh=new nm($),_h=new em(ch,ph,mh);mh.time=()=>_h.now(),document.body.insertBefore(gh.el,document.getElementById(`ui`)),gh.on=ah(`labels`,!0),hh.cloudsOn=Ju(`clouds`).on;var vh=()=>{hh.cloudsOn=Ju(`clouds`).on;let e=Ju(`radar`).on,n=ch.get(`radar`),r=hh.radar,i=n?.url,a=n?.bounds;if(r.visible=!1,!e||!i||!a||i.includes(`{`))return;let[o,c,l,u]=Array.isArray(a)?a:[a.west,a.south,a.east,a.north];new ao().load(`/api/img?u=`+encodeURIComponent(i),e=>{r.material.uniforms.t.value?.dispose?.(),r.material.uniforms.t.value=e;let n=s(o),i=s(l),a=t(u),d=t(c);r.position.set((n+i)/2,900,(a+d)/2),r.scale.set(i-n,1,d-a),r.visible=Ju(`radar`).on})},yh=new na(new Qr,new Wi({color:0xe9c98c,transparent:!0,opacity:.9,depthTest:!1}));yh.renderOrder=46,yh.frustumCulled=!1,yh.visible=!1,$.scene.add(yh);var bh=e=>{if(yh.visible=!!e,!e)return;let t=[];for(let n=0;n+1<e.length;n++){let r=Math.max(1,Math.ceil(Math.hypot(e[n+1][0]-e[n][0],e[n+1][1]-e[n][1])/40));for(let i=0;i<r;i++)for(let a of[i/r,(i+1)/r]){let r=e[n][0]+(e[n+1][0]-e[n][0])*a,i=-(e[n][1]+(e[n+1][1]-e[n][1])*a);t.push(r,$.city.height(r,i)+3,i)}}yh.geometry.dispose(),yh.geometry=new Qr().setAttribute(`position`,new K(t,3))},xh=new mu($.scene);xh.load().then(e=>{e&&kh.wantsFuture()&&xh.show(!0)});var Sh=new ou($.scene,(e,t)=>$.city.height(e,t));Sh.load();var Ch=new _u($.scene,(e,t)=>$.city.height(e,t),()=>({x:$.rig.pose.x,z:$.rig.pose.z,mpp:$.mpp}));Ch.load(),setInterval(()=>{Ch.current&&Ch.update()},400);var wh=new Zu($.scene,(e,t)=>$.city.height(e,t));wh.load().then(e=>{e&&wh.sync()});var Th=_.look===`tehran`?new hm:void 0,Eh=_.look===`tehran`?new Lm($):void 0,Dh=_.look===`tehran`?new Sm:void 0,Oh=_.look===`tehran`?new Gm($):void 0,kh=new Qp($,ch,ph,mh,_h,{market:Th,street:Eh,culture:Dh,ski:Oh,radar:vh,drawHood:bh,plain:e=>Z.uPlain.value=+!!e,overlays:()=>wh.sync(),past:Ch,future:xh,tours:Sh});kh.learnYears(),kh.hoods=$.city.meta.hoods,kh.labelsOn=()=>gh.on,kh.setLabels=e=>{gh.on=e;try{localStorage.setItem(`lb.labels`,JSON.stringify(e))}catch{}},Eh&&(Eh.now=()=>_h.now(),Eh.deck=e=>ph.padTop($.city,e),Eh.offer(),gh.more.push(()=>Eh.labels())),Dh&&Eh&&(Dh.time=()=>Eh.when,Dh.onPick=e=>kh.venue(e),gh.more.push(()=>Dh.labels()),Dh.load($.city.version).catch(()=>{})),Oh&&Eh&&(Oh.time=()=>Eh.when,Oh.month=()=>new Date(_h.now()).getMonth(),Oh.onPick=e=>kh.resort(e),Oh.changed=()=>kh.refreshResort(),gh.more.push(()=>Oh.labels()),Oh.load($.city.version).catch(()=>{})),Th&&(Th.places=()=>gh.places,gh.chip=e=>Th.chip(e),Th.onTag=e=>{kh.select({t:`place`,kind:`Home prices`,name:e.name,x:e.x,z:e.z,rows:e.rows,prov:Th.note})},gh.more.push(()=>Th.on?Th.tags:[]),Th.load($.city.version).catch(()=>{})),fetch(`/api/sources`,{priority:`low`}).then(e=>e.json()).then(e=>kh.setNames(e)).catch(()=>{}),fetch(`/city/places.json?v=`+$.city.version,{priority:`low`}).then(e=>e.json()).then(e=>{let t=[],n={museum:`Museum`,attraction:`Attraction`,theatre:`Theater`,library:`Library`,university:`University`,college:`College`,hospital:`Hospital`,stadium:`Stadium`,park:`Park`,station:`Station`,lighthouse:`Lighthouse`,peak:`Hill`,bay:`Water`,monument:`Monument`,memorial:`Memorial`,fort:`Fort`,aerodrome:`Airport`,terminal:`Airport terminal`,place_of_worship:`Place of worship`,hotel:`Hotel`,artwork:`Public art`,townhall:`City or town hall`,courthouse:`Courthouse`};Dh&&(e.poi=e.poi.filter(e=>!/=(museum|cinema|theatre|gallery|arts_centre|concert_hall)$/.test(e.k)));for(let t of[e.poi,e.places])for(let e of t)e.n=o(e.n);for(let t of e.streets)t[0]=o(t[0]);kh.poi=e.poi.map(e=>({n:e.n,k:n[e.k.split(`=`)[1]]??e.k.split(`=`)[1].replace(/_/g,` `).replace(/^./,e=>e.toUpperCase()),x:e.x,z:-e.y,w:e.w}));for(let t of e.places)kh.poi.push({n:t.n,k:t.k[0].toUpperCase()+t.k.slice(1),x:t.x,z:-t.y,w:t.k===`city`||t.k===`town`?2:1});kh.streets=e.streets.map(e=>[e[0],e[1],-e[2]]);for(let e of $.city.meta.hoods)t.push({n:e.n,x:e.x,z:-e.y,rank:20-Math.min(9,e.a/12e5),cls:`hood`,lo:.9,hi:13,pad:20});let r=new Set($.city.meta.hoods.map(e=>e.n));for(let n of e.places)n.n===_.name||n.n.startsWith(_.name+` ·`)?t.push({n:_.name,x:n.x,z:-n.y,rank:0,cls:`city`,lo:13,hi:400}):n.k===`city`||n.k===`town`?t.push({n:n.n,x:n.x,z:-n.y,rank:n.k===`city`?4:8,cls:n.k===`city`?`city`:`town`,lo:3,hi:n.k===`city`?90:46}):n.k===`island`||n.k===`islet`?t.push({n:n.n,x:n.x,z:-n.y,rank:26,cls:`isl`,lo:.6,hi:11}):!r.has(n.n)&&(n.k!==`square`||$m?.test(n.n))&&[`suburb`,`neighbourhood`,`village`,`quarter`,`square`].includes(n.k)&&t.push({n:n.n,x:n.x,z:-n.y,rank:n.k===`suburb`?24:34,cls:`sub`,lo:.6,hi:n.k===`suburb`?9:4.2});for(let[e,n,r,i]of _.labels?.water??[])t.push({n:e,x:n,z:r,rank:12,cls:`water`,lo:.8,hi:i});let i=e.poi.filter(e=>e.w&&/museum|attraction|stadium|university|library|monument|lighthouse|theatre|park|fort|ship|castle|terminal|zoo|aquarium|college/.test(e.k)).sort((e,t)=>t.a-e.a),a=new Set,s=0;for(let e of i)if(!(a.has(e.n)||e.n.length>64)&&(a.add(e.n),t.push({n:e.n,x:e.x,z:-e.y,rank:40+s++*.01,cls:`mark`,lo:0,hi:e.a>6e4?4:e.a>6e3?2.2:1.1,pad:14}),s>1400))break;for(let n of e.streets)n[0].length<52&&t.push({n:n[0],x:n[1],z:-n[2],rank:70,cls:`st`,lo:0,hi:.75});gh.set(t),Th?.link(t)}).catch(()=>{}),ch.onEntity.push(e=>{_h.isLive&&ph.set(e)}),ch.onDrop.push(e=>{_h.isLive&&ph.drop(e)}),ch.onEnv.push(e=>{e===`radar`&&vh()}),ph.show=e=>{let t=Gu(e.e);return!t||t.on||e.e.id===ph.selected},ch.start(),ph.load().catch(()=>{});var Ah=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},jh={snow:0,wet:0,cloud:.3,precip:0,snowf:0,vis:16e3},Mh={snow:{wx:`snow`,snowMmH:3,precipMmH:2,cloud:.72,visibilityM:11e3,snowDepthM:.15,tempC:-3,windMps:5},rain:{wx:`rain`,precipMmH:5,rainMmH:5,cloud:1,visibilityM:8e3,tempC:11,windMps:7},fog:{wx:`fog`,visibilityM:700,cloud:1,tempC:8,windMps:1},spring:{cloud:.25},summer:{cloud:.2},autumn:{cloud:.2}},Nh=.5,Ph=[.1,.06,.05,.05,.08,.2,.46,.78,.84,.66,.58,.6,.64,.64,.7,.8,.9,.92,.76,.58,.46,.38,.28,.18],Fh=0;function Ih(e){let t={..._h.weather()??{},..._h.preview?Mh[_h.preview]:{}},n=_h.env(`forecast`),r=_h.lightTime(),i=1-Math.exp(-e*1.2),a=yf(r),o=(n?.historyDays??[]).slice(-5).reduce((e,t)=>e+(t.snowMm??t.snow??0),0),s=t.snowDepthM??0,c=(t.snowMmH??0)>0||t.wx===`snow`,l=_h.preview&&_h.preview!==`snow`?0:Math.max(Ah(0,.07,s),c&&(t.tempC??5)<1?.35:0,s>0?Math.min(.5,o/80):0),u=t.precipMmH??0,d=c?.25:Math.min(1,u>0?.55+u*.15:t.wx===`rain`||t.wx===`thunder`?.5:0);jh.snow+=(l-jh.snow)*i,jh.wet+=(d-jh.wet)*(d>jh.wet?i:i*.15),jh.cloud+=((t.cloud??.3)-jh.cloud)*i,jh.vis+=((t.visibilityM??16e3)-jh.vis)*i;let f=_h.preview===`spring`?{leaf:.7,autumn:0,spring:1,grass:.9}:_h.preview===`summer`?{leaf:1,autumn:0,spring:0,grass:1}:_h.preview===`autumn`?{leaf:.95,autumn:1,spring:0,grass:.8}:_h.preview===`snow`?{leaf:0,autumn:1,spring:0,grass:.2}:a,p=vf(r,{...t,cloud:jh.cloud,visibilityM:jh.vis},{...f,snow:jh.snow,wet:jh.wet});$.night=p.night,$.soft=1-Ah(-1,9,p.alt),$.exposure=(_.look===`tehran`?1.06:1.16)+.55*(1-Ah(2,30,p.alt))+.2*Ah(0,-10,p.alt)+.3*Ah(-6,1,p.alt)*(1-Ah(6,18,p.alt))+(_.look===`tehran`?.3*Ah(.55,1,jh.cloud)*Ah(0,12,p.alt):0),Z.uHour.value=jp(r),Z.uSnowLine.value=_h.preview===`summer`?4600:_h.preview===`spring`?2950:_h.preview===`autumn`?3900:_h.preview===`snow`?1500:sm(r),hh.rain=c?0:Math.min(1,u>0?.25+u*.11:t.wx===`rain`||t.wx===`thunder`?.22:0),hh.snow=c?Math.min(1,.25+(t.snowMmH??.5)*.2):0;let m=_h.env(`lightning`);hh.lightning=_h.preview?0:t.wx===`thunder`||m?.active?1:0;let h=_h.env(`tide`);Z.uTide.value+=((h?.levelMsl??0)-Z.uTide.value)*i;let g=_h.env(`sea`);g?.waveM!=null&&!_h.preview&&(Z.uWave.value=Math.min(1,Z.uWave.value*.5+g.waveM*.2));let v=jp(_h.now()),y=Math.floor(v),b=Ph[y%24]+(Ph[(y+1)%24]-Ph[y%24])*(v-y),x=[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`].indexOf(new Date(_h.now()).toLocaleDateString(`en-US`,{timeZone:_.tz,weekday:`short`})),S=(_.rest??[0,6]).includes(x);Nh+=(b*(S?.62:1)-Nh)*i;let C=0,w=0;for(let e of ch.entities.values())e.kind===`roadsegment`&&typeof e.props.ratio==`number`&&(C+=e.props.ratio,w++);Z.uTraffic.value=w>5?Nh*.5+(1.15-C/w)*.6:Nh,Z.uTrafficOn.value=+!!Ju(`traffic`).on,Z.uXray.value+=(ph.xray-Z.uXray.value)*(1-Math.exp(-e*4)),hh.update(e,t)}var Lh=()=>{let e=Math.min(1,Math.max(0,($.rig.pose.tilt-5)/25));return ah(`dof`,!0)?.05+.33*e*e*(3-2*e):0},Rh=0;$.onFrame.push((e,t)=>{if(_.inland&&t-Rh>200&&(Rh=t,$.post.dof=Lh()),_h.tick(e),Ih(e),ph.update(t,e,ch.skew),mh.update(e),Eh?.update(e),Oh?.update(e),gh.update(),kh.tick(t),($.city.loadedOnce||t>6500&&$.city.stats().tiles>=45)&&!eh.classList.contains(`out`)?zh(7):eh.classList.contains(`out`)||nh(ch.connected?`Building the city`:`Finding everyone`,.5+.5*Math.min(1,$.city.stats().tiles/70)),t-Fh>1500){Fh=t;let e=$.rig.goal,n=`#${e.x.toFixed(0)},${e.z.toFixed(0)},${e.dist.toFixed(0)},${((e.az%360+360)%360).toFixed(0)},${e.tilt.toFixed(0)}`;if(n!==location.hash&&!kh.ambient&&eh.classList.contains(`out`))try{history.replaceState(null,``,n)}catch{}}});function zh(e){eh.classList.add(`out`),setTimeout(()=>eh.remove(),1400),dh||$.rig.flyTo(lh,e),setTimeout(()=>kh.welcome(),dh?2500:5200)}setTimeout(()=>{eh.classList.contains(`out`)||zh(2.5)},15e3);var Bh=e=>{let t=oh.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]},Vh=0;oh.addEventListener(`pointermove`,e=>{if(e.buttons||performance.now()-Vh<40)return;Vh=performance.now();let[t,n]=Bh(e),r=mh.pick(t,n),i=r?null:ph.pick(t,n,$.rig.cam,oh.clientWidth,oh.clientHeight);mh.hover=r?.id??null,ph.hover=i?.e.id??null,oh.classList.toggle(`hit`,!!(r||i)),oh.title=r?r.ev?.title??r.e?.label??``:i?i.e.label:``}),oh.addEventListener(`click`,e=>{if($.rig.wasDrag)return;let[t,n]=Bh(e),r=mh.pick(t,n);if(r){kh.select({t:r.ev?`event`:`entity`,id:r.id});return}let i=ph.pick(t,n,$.rig.cam,oh.clientWidth,oh.clientHeight);if(i){kh.select({t:`entity`,id:i.e.id});return}let a=Eh?.pick(t,n,oh.clientWidth,oh.clientHeight)??-1;if(a>=0){let e=Eh.cult(a);e>=0?kh.venue(e):kh.shop(a);return}let o=Oh?.pick(t,n,oh.clientWidth,oh.clientHeight)??-1;if(o>=0){kh.select({t:`place`,...Oh.liftCard(o)});return}let s=$.mpp<5?$.rig.ray(e.clientX,e.clientY):null,c=s?$.city.pick(s):null,l=s?xh.pick(s):null;l&&(!c||l.dist<=s.origin.distanceTo(c.point))?kh.select({t:`building`,name:l.m.n,x:(l.m.b[0]+l.m.b[2])/2,z:(l.m.b[1]+l.m.b[3])/2,top:l.m.b[5],base:l.m.b[4],kick:l.m.s?`Under construction`:`Approved, not yet built`,prov:xh.credit?`Form: ${xh.credit}`:void 0,rec:{d:l.m.p}}):c?kh.select({t:`building`,id:c.id,name:c.name,x:c.x,z:c.z,top:c.top,base:c.base}):kh.select(null)}),oh.addEventListener(`dblclick`,e=>{let t=$.city.ground($.rig.ray(e.clientX,e.clientY)),[n,r]=Bh(e),i=ph.pick(n,r,$.rig.cam,oh.clientWidth,oh.clientHeight);i?(kh.select({t:`entity`,id:i.e.id}),kh.follow()):t&&$.rig.flyTo({x:t.x,z:t.z,dist:Math.max(400,$.rig.goal.dist*.5)})}),oh.addEventListener(`webglcontextlost`,e=>{e.preventDefault();try{sessionStorage.setItem(`lb.lost`,String(+(ih(`lost`)??0)+1)),sessionStorage.removeItem(`lb.force`)}catch{}setTimeout(()=>location.reload(),1200)}),$.start(),window.lb={e:$,U:Z,live:ch,fleet:ph,world:mh,app:kh,clock:_h,labels:gh,weather:hh,market:Th,street:Eh,culture:Dh,ski:Oh};