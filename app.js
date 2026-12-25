/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Lu=0,Ec=1,Du=2;var ds=1,ku=2,Ys=3,Ni=0,oi=1,Ue=2,ps=0,qn=1,ms=2,Ac=3,Rc=4,co=5;var gs=100,Nu=101,Uu=102,Fu=103,Ou=104,Bu=200,ho=201,zu=202,Hu=203,Cc=204,Nr=205,Gu=206,Vu=207,Wu=208,Xu=209,qu=210,Ku=211,Yu=212,$u=213,Zu=214,Pa=0,Ia=1,La=2,Bs=3,Da=4,ka=5,Na=6,Ua=7,Pc=0,Ju=1,ju=2,Vi=0,Ic=1,Lc=2,Dc=3,kc=4,Nc=5,Uc=6,Fc=7,xc="attached",Qu="detached",Oc=300,vs=301,$s=302,Zs=303,uo=304,Di=1e3,Ei=1001,Fa=1002,ni=1003,tf=1004;var Ur=1005;var Ce=1006,fo=1007;var si=1008;var mi=1009,Bc=1010,zc=1011,Js=1012,po=1013,Ui=1014,gi=1015,vi=1016,mo=1017,go=1018,xs=1020,Hc=35902,Gc=35899,Vc=1021,Wc=1022,He=1023,Sn=1026,En=1027,Xc=1028,vo=1029,Kn=1030,xo=1031;var yo=1033,Fr=33776,Or=33777,Br=33778,zr=33779,_o=35840,bo=35841,Mo=35842,So=35843,wo=36196,To=37492,Eo=37496,Ao=37488,Ro=37489,Hr=37490,Co=37491,Po=37808,Io=37809,Lo=37810,Do=37811,ko=37812,No=37813,Uo=37814,Fo=37815,Oo=37816,Bo=37817,zo=37818,Ho=37819,Go=37820,Vo=37821,Wo=36492,Xo=36494,qo=36495,Ko=36283,Yo=36284,Gr=36285,$o=36286;var mr=2300,Oa=2301,Ra=2302,yc=2303,_c=2400,bc=2401,Mc=2402;var ef=3200,Zo=3201;var Jo=0,nf=1,Ri="",Mi="srgb",cs="srgb-linear",gr="linear",Se="srgb";var Ca=7680;var sf=519,rf=512,af=513,of=514,qc=515,lf=516,cf=517,Kc=518,Yc=519,$c=35044,js=35048;var Zc="300 es",Hi=2e3,zs=2001;function dp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function pp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hf(){let n=vr("canvas");return n.style.display="block",n}var nu={},Hs=null;function xr(...n){let t="THREE."+n.shift();Hs?Hs("log",t,...n):console.log(t,...n)}function uf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=uf(n);let t="THREE."+n.shift();if(Hs)Hs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function jt(...n){n=uf(n);let t="THREE."+n.shift();if(Hs)Hs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function pr(...n){let t=n.join(" ");t in nu||(nu[t]=!0,$t(...n))}function ff(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var df={[Pa]:Pa,[La]:Na,[Da]:Da,[Bs]:ka,[Ia]:Ia,[Na]:La,[Ua]:Ua,[ka]:Bs},on=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yl=Math.PI/180,Ba=180/Math.PI;function Yn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fi[n&255]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[e&63|128]+fi[e>>8&255]+"-"+fi[e>>16&255]+fi[e>>24&255]+fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function mp(n,t){return(n%t+t)%t}function $l(n,t,e){return(1-e)*n+e*t}function pf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jo(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mf(n,t){if(t.constructor===Float32Array)return n;let e=jo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function gf(n,t){if(t.constructor===Float32Array)return n;let e=jo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var eh=class eh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eh.prototype.isVector2=!0;var Qt=eh,ln=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*_;p<0&&(f=-f,d=-d,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);g=Math.sin(g*v)/b,o=Math.sin(o*v)/b,l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+_*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ih=class ih{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zl.copy(this).projectOnVector(t),this.sub(Zl)}reflect(t){return this.sub(Zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ih.prototype.isVector3=!0;var W=ih,Zl=new W,su=new ln,nh=class nh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],_=s[0],p=s[3],g=s[6],v=s[1],b=s[4],y=s[7],w=s[2],M=s[5],x=s[8];return r[0]=a*_+o*v+l*w,r[3]=a*p+o*b+l*M,r[6]=a*g+o*y+l*x,r[1]=c*_+h*v+u*w,r[4]=c*p+h*b+u*M,r[7]=c*g+h*y+u*x,r[2]=f*_+d*v+m*w,r[5]=f*p+d*b+m*M,r[8]=f*g+d*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jl.makeScale(t,e)),this}rotate(t){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jl.makeRotation(-t)),this}translate(t,e){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};nh.prototype.isMatrix3=!0;var te=nh,Jl=new te,ru=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gp(){let n={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Mn(s.r),s.g=Mn(s.g),s.b=Mn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cs]:{primaries:t,whitePoint:i,transfer:gr,toXYZ:ru,fromXYZ:au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:ru,fromXYZ:au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),n}var fe=gp();function Mn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ts,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ts===void 0&&(Ts=vr("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ts}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mn(e[i]/255)*255):e[i]=Mn(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vp=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jl(s[a].image)):r.push(jl(s[a]))}else r=jl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?za.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var xp=0,Ql=new W,Ze=class n extends on{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ei,s=Ei,r=Ce,a=si,o=He,l=mi,c=n.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Yn(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Di:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Di:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Oc;Ze.DEFAULT_ANISOTROPY=1;var sh=class sh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(d+1)/2,w=(g+1)/2,M=(h+f)/4,x=(u+_)/4,T=(m+p)/4;return b>y&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=x/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=T/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=T/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sh.prototype.isVector4=!0;var ce=sh,Ha=class extends on{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends Ha{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yr=class extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var lo=class lo{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,m,_,p)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f+_*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yp,t,_p)}lookAt(t,e,i){let s=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),Nn.crossVectors(i,Ii),Nn.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),Nn.crossVectors(i,Ii)),Nn.normalize(),oa.crossVectors(Ii,Nn),s[0]=Nn.x,s[4]=oa.x,s[8]=Ii.x,s[1]=Nn.y,s[5]=oa.y,s[9]=Ii.y,s[2]=Nn.z,s[6]=oa.z,s[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],_=i[6],p=i[10],g=i[14],v=i[3],b=i[7],y=i[11],w=i[15],M=s[0],x=s[4],T=s[8],C=s[12],R=s[1],L=s[5],k=s[9],O=s[13],D=s[2],V=s[6],Y=s[10],G=s[14],ot=s[3],X=s[7],it=s[11],rt=s[15];return r[0]=a*M+o*R+l*D+c*ot,r[4]=a*x+o*L+l*V+c*X,r[8]=a*T+o*k+l*Y+c*it,r[12]=a*C+o*O+l*G+c*rt,r[1]=h*M+u*R+f*D+d*ot,r[5]=h*x+u*L+f*V+d*X,r[9]=h*T+u*k+f*Y+d*it,r[13]=h*C+u*O+f*G+d*rt,r[2]=m*M+_*R+p*D+g*ot,r[6]=m*x+_*L+p*V+g*X,r[10]=m*T+_*k+p*Y+g*it,r[14]=m*C+_*O+p*G+g*rt,r[3]=v*M+b*R+y*D+w*ot,r[7]=v*x+b*L+y*V+w*X,r[11]=v*T+b*k+y*Y+w*it,r[15]=v*C+b*O+y*G+w*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],p=t[11],g=t[15],v=l*d-c*f,b=o*d-c*u,y=o*f-l*u,w=a*d-c*h,M=a*f-l*h,x=a*u-o*h;return e*(_*v-p*b+g*y)-i*(m*v-p*w+g*M)+s*(m*b-_*w+g*x)-r*(m*y-_*M+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],p=t[14],g=t[15],v=e*o-i*a,b=e*l-s*a,y=e*c-r*a,w=i*l-s*o,M=i*c-r*o,x=s*c-r*l,T=h*_-u*m,C=h*p-f*m,R=h*g-d*m,L=u*p-f*_,k=u*g-d*_,O=f*g-d*p,D=v*O-b*k+y*L+w*R-M*C+x*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/D;return t[0]=(o*O-l*k+c*L)*V,t[1]=(s*k-i*O-r*L)*V,t[2]=(_*x-p*M+g*w)*V,t[3]=(f*M-u*x-d*w)*V,t[4]=(l*R-a*O-c*C)*V,t[5]=(e*O-s*R+r*C)*V,t[6]=(p*y-m*x-g*b)*V,t[7]=(h*x-f*y+d*b)*V,t[8]=(a*k-o*R+c*T)*V,t[9]=(i*R-e*k-r*T)*V,t[10]=(m*M-_*y+g*v)*V,t[11]=(u*y-h*M-d*v)*V,t[12]=(o*C-a*L-l*T)*V,t[13]=(e*L-i*C+s*T)*V,t[14]=(_*b-m*w-p*v)*V,t[15]=(h*w-u*b+f*v)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,_=a*h,p=a*u,g=o*u,v=l*c,b=l*h,y=l*u,w=i.x,M=i.y,x=i.z;return s[0]=(1-(_+g))*w,s[1]=(d+y)*w,s[2]=(m-b)*w,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+g))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(m+b)*x,s[9]=(p-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yi.copy(this);let c=1/a,h=1/o,u=1/l;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=h,Yi.elements[5]*=h,Yi.elements[6]*=h,Yi.elements[8]*=u,Yi.elements[9]*=u,Yi.elements[10]*=u,e.setFromRotationMatrix(Yi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Hi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Hi)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===zs)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Hi)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===zs)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};lo.prototype.isMatrix4=!0;var se=lo,Es=new W,Yi=new se,yp=new W(0,0,0),_p=new W(1,1,1),Nn=new W,oa=new W,Ii=new W,ou=new se,lu=new ln,wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bp=0,cu=new W,As=new ln,gn=new se,la=new W,cr=new W,Mp=new W,Sp=new ln,hu=new W(1,0,0),uu=new W(0,1,0),fu=new W(0,0,1),du={type:"added"},wp={type:"removed"},Rs={type:"childadded",child:null},tc={type:"childremoved",child:null},pi=class n extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new wn,i=new ln,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new te}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?la.copy(t):la.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(cr,la,this.up):gn.lookAt(la,cr,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),As.setFromRotationMatrix(gn),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wp),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pi.DEFAULT_UP=new W(0,1,0);pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ji=class extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ji;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},ca={h:0,s:0,l:0};function ec(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=mp(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ec(a,r,t+1/3),this.g=ec(a,r,t),this.b=ec(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Mi){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mi){let i=vf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mi){return fe.workingToColorSpace(di.copy(this),t),Math.round(de(di.r*255,0,255))*65536+Math.round(de(di.g*255,0,255))*256+Math.round(de(di.b*255,0,255))}getHexString(t=Mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(di.copy(this),e);let i=di.r,s=di.g,r=di.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=Mi){fe.workingToColorSpace(di.copy(this),t);let e=di.r,i=di.g,s=di.b;return t!==Mi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(ca);let i=$l(Un.h,ca.h,e),s=$l(Un.s,ca.s,e),r=$l(Un.l,ca.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new ee;ee.NAMES=vf;var Ws=class extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new W,vn=new W,ic=new W,xn=new W,Cs=new W,Ps=new W,pu=new W,nc=new W,sc=new W,rc=new W,ac=new ce,oc=new ce,lc=new ce,zn=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$i.subVectors(s,e),vn.subVectors(i,e),ic.subVectors(t,e);let a=$i.dot($i),o=$i.dot(vn),l=$i.dot(ic),c=vn.dot(vn),h=vn.dot(ic),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xn.x),l.addScaledVector(a,xn.y),l.addScaledVector(o,xn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ac.setScalar(0),oc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,i),lc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ac,r.x),a.addScaledVector(oc,r.y),a.addScaledVector(lc,r.z),a}static isFrontFacing(t,e,i,s){return $i.subVectors(i,e),vn.subVectors(t,e),$i.cross(vn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),$i.cross(vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,i),Ps.subVectors(r,i),nc.subVectors(t,i);let l=Cs.dot(nc),c=Ps.dot(nc);if(l<=0&&c<=0)return e.copy(i);sc.subVectors(t,s);let h=Cs.dot(sc),u=Ps.dot(sc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Cs,a);rc.subVectors(t,r);let d=Cs.dot(rc),m=Ps.dot(rc);if(m>=0&&d<=m)return e.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Ps,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return pu.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(pu,o);let g=1/(p+_+f);return a=_*g,o=f*g,e.copy(i).addScaledVector(Cs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zi):Zi.fromBufferAttribute(r,a),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ha.copy(i.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),ua.subVectors(this.max,hr),Is.subVectors(t.a,hr),Ls.subVectors(t.b,hr),Ds.subVectors(t.c,hr),Fn.subVectors(Ls,Is),On.subVectors(Ds,Ls),rs.subVectors(Is,Ds);let e=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-rs.z,rs.y,Fn.z,0,-Fn.x,On.z,0,-On.x,rs.z,0,-rs.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-rs.y,rs.x,0];return!cc(e,Is,Ls,Ds,ua)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,Is,Ls,Ds,ua))?!1:(fa.crossVectors(Fn,On),e=[fa.x,fa.y,fa.z],cc(e,Is,Ls,Ds,ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yn=[new W,new W,new W,new W,new W,new W,new W,new W],Zi=new W,ha=new Qi,Is=new W,Ls=new W,Ds=new W,Fn=new W,On=new W,rs=new W,hr=new W,ua=new W,fa=new W,as=new W;function cc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){as.fromArray(n,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=i.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bn=Ep();function Ep(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ap(n){Math.abs(n)>65504&&$t("DataUtils.toHalfFloat(): Value out of range."),n=de(n,-65504,65504),bn.floatView[0]=n;let t=bn.uint32View[0],e=t>>23&511;return bn.baseTable[e]+((t&8388607)>>bn.shiftTable[e])}function Rp(n){let t=n>>10;return bn.uint32View[0]=bn.mantissaTable[bn.offsetTable[t]+(n&1023)]+bn.exponentTable[t],bn.floatView[0]}var br=class{static toHalfFloat(t){return Ap(t)}static fromHalfFloat(t){return Rp(t)}},Xe=new W,da=new Qt,Cp=0,le=class extends on{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$c,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?jo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gf(t,this.array)}};var Mr=class extends le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sr=class extends le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ie=class extends le{constructor(t,e,i){super(new Float32Array(t),e,i)}},Pp=new Qi,ur=new W,hc=new W,tn=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Pp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ur,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(hc)),this.expandByPoint(ur.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ip=0,zi=new se,uc=new pi,ks=new W,Li=new Qi,fr=new Qi,ei=new W,qe=class n extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dp(t)?Sr:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,i){return zi.makeTranslation(t,e,i),this.applyMatrix4(zi),this}scale(t,e,i){return zi.makeScale(t,e,i),this.applyMatrix4(zi),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(ei.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(ei),ei.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(ei)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(ei.addVectors(Li.min,fr.min),Li.expandByPoint(ei),ei.addVectors(Li.max,fr.max),Li.expandByPoint(ei)):(Li.expandByPoint(fr.min),Li.expandByPoint(fr.max))}Li.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(t,c),ei.add(ks)),s=Math.max(s,i.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new W,l[C]=new W;let h=new W,u=new W,f=new W,d=new Qt,m=new Qt,_=new Qt,p=new W,g=new W;function v(C,R,L){c[C]=c[R]=c[L]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,L),u.sub(h),f.sub(h),m.sub(d),_.sub(d);let k=1/(m.x*_.y-_.x*m.y);isFinite(k)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(k),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(k),o[C].add(p),o[R].add(p),o[L].add(p),l[C].add(g),l[R].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,R=b.length;C<R;++C){let L=b[C],k=L.start,O=L.count;for(let D=k,V=k+O;D<V;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new W,w=new W,M=new W,x=new W;function T(C){M.fromBufferAttribute(s,C),x.copy(M);let R=o[C];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),w.crossVectors(x,R);let k=w.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,k)}for(let C=0,R=i.count;C<R;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new le(f,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function mu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Yn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var bi=new W,Gi=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?jo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyMatrix4(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyNormalMatrix(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.transformDirection(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gf(t,this.data.array)}},fc=new W,Lp=new W,Dp=new te,Ji=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=fc.subVectors(i,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dp.getNormalMatrix(t),s=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kp=0,Hn=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=qn,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Nr,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ji().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _n=new W,dc=new W,pa=new W,ma=new W,wr=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_n.copy(this.origin).addScaledVector(this.direction,e),_n.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){dc.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),ma.copy(this.origin).sub(dc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(pa),o=ma.dot(this.direction),l=-ma.dot(pa),c=ma.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dc).addScaledVector(pa,f),d}intersectSphere(t,e){if(t.radius<0)return null;_n.subVectors(t.center,this.origin);let i=_n.dot(this.direction),s=_n.dot(_n)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,_n)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=i.x-a.x,v=i.y-a.y,b=i.z-a.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(h),x,T,C,R,L,k,O,D,V,Y,G,ot;if(y>=w&&y>=M?(C=l,k=u,V=m,ot=g,l>=0?(x=c,T=h,R=f,L=d,O=_,D=p,Y=v,G=b):(x=h,T=c,R=d,L=f,O=p,D=_,Y=b,G=v)):w>=M?(C=c,k=f,V=_,ot=v,c>=0?(x=h,T=l,R=d,L=u,O=p,D=m,Y=b,G=g):(x=l,T=h,R=u,L=d,O=m,D=p,Y=g,G=b)):(C=h,k=d,V=p,ot=b,h>=0?(x=l,T=c,R=u,L=f,O=m,D=_,Y=g,G=v):(x=c,T=l,R=f,L=u,O=_,D=m,Y=v,G=g)),C===0)return null;let X=x/C,it=T/C,rt=1/C,Nt=R-X*k,Xt=L-it*k,tt=O-X*V,bt=D-it*V,yt=Y-X*ot,Bt=G-it*ot,St=yt*bt-Bt*tt,N=Nt*Bt-Xt*yt,ht=tt*Xt-bt*Nt;if(s){if(St<0||N<0||ht<0)return null}else if((St<0||N<0||ht<0)&&(St>0||N>0||ht>0))return null;let $=St+N+ht;if($===0)return null;let vt=rt*(St*k+N*V+ht*ot);return($>0?vt<0:vt>0)?null:this.at(vt/$,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wa=class extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gu=new se,os=new wr,ga=new tn,vu=new W,va=new W,xa=new W,ya=new W,pc=new W,_a=new W,xu=new W,ba=new W,ze=class extends pi{constructor(t=new qe,e=new Wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(pc.fromBufferAttribute(u,t),a?_a.addScaledVector(pc,h):_a.addScaledVector(pc.sub(e),h))}e.add(_a)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(ga.containsPoint(os.origin)===!1&&(os.intersectSphere(ga,vu)===null||os.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),os.copy(t.ray).applyMatrix4(gu),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,w=b;y<w;y+=3){let M=o.getX(y),x=o.getX(y+1),T=o.getX(y+2);s=Ma(this,g,t,i,c,h,u,M,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let v=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);s=Ma(this,a,t,i,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,w=b;y<w;y+=3){let M=y,x=y+1,T=y+2;s=Ma(this,g,t,i,c,h,u,M,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let v=p,b=p+1,y=p+2;s=Ma(this,a,t,i,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Np(n,t,e,i,s,r,a,o){let l;if(t.side===oi?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ni,o),l===null)return null;ba.copy(o),ba.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:n}}function Ma(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,va),n.getVertexPosition(l,xa),n.getVertexPosition(c,ya);let h=Np(n,t,e,i,va,xa,ya,xu);if(h){let u=new W;zn.getBarycoord(xu,va,xa,ya,u),s&&(h.uv=zn.getInterpolatedAttribute(s,o,l,c,u,new Qt)),r&&(h.uv1=zn.getInterpolatedAttribute(r,o,l,c,u,new Qt)),a&&(h.normal=zn.getInterpolatedAttribute(a,o,l,c,u,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new W,materialIndex:0};zn.getNormal(va,xa,ya,f.normal),h.face=f,h.barycoord=u}return h}var dr=new ce,yu=new ce,_u=new ce,Up=new ce,bu=new se,Sa=new W,mc=new tn,Mu=new se,gc=new wr,Xs=class extends ze{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xc,this.bindMatrix=new se,this.bindMatrixInverse=new se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Sa),this.boundingSphere.expandByPoint(Sa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(s),t.ray.intersectsSphere(mc)!==!1&&(Mu.copy(s).invert(),gc.copy(t.ray).applyMatrix4(Mu),!(this.boundingBox!==null&&gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,gc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===xc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qu?this.bindMatrixInverse.copy(this.bindMatrix).invert():$t("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;yu.fromBufferAttribute(s.attributes.skinIndex,t),_u.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(dr.copy(e),e.set(0,0,0,0)):(dr.set(e.x,e.y,e.z,1),e.set(0,0,0)),dr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=_u.getComponent(r);if(a!==0){let o=yu.getComponent(r);bu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Up.copy(dr).applyMatrix4(bu),a)}}return e.isVector4&&(e.w=dr.w),e.applyMatrix4(this.bindMatrixInverse)}},Xa=class extends pi{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ai=class extends Ze{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ni,h=ni,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Su=new se,Fp=new se,Tr=class n{constructor(t=[],e=[]){this.uuid=Yn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){$t("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new se)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new se;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Fp;Su.multiplyMatrices(o,e[r]),Su.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ai(e,t,t,He,gi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&($t("Skeleton: No bone found with UUID:",r),a=new Xa),this.bones.push(a),this.boneInverses.push(new se().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Er=class extends le{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ls=new tn,Op=new Qt(.5,.5),wa=new W,cn=class{constructor(t=new Ji,e=new Ji,i=new Ji,s=new Ji,r=new Ji,a=new Ji){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],v=r[12],b=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,g-m,w-v).normalize(),s[1].setComponents(c+a,d+h,g+m,w+v).normalize(),s[2].setComponents(c+o,d+u,g+_,w+b).normalize(),s[3].setComponents(c-o,d-u,g-_,w-b).normalize(),i)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(c-l,d-f,g-p,w-y).normalize();else if(s[4].setComponents(c-l,d-f,g-p,w-y).normalize(),e===Hi)s[5].setComponents(c+l,d+f,g+p,w+y).normalize();else if(e===zs)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=Op.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new se,qa=class n{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cn),i[s].setFromProjectionMatrix(wu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ar=class extends Ze{constructor(t=[],e=vs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var en=class extends Ze{constructor(t,e,i=Ui,s,r,a,o=ni,l=ni,c,h=Sn,u=1){if(h!==Sn&&h!==En)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rr=class extends en{constructor(t,e=Ui,i=vs,s,r,a=ni,o=ni,l,c=Sn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cr=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qs=class n extends qe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(u,2));function m(_,p,g,v,b,y,w,M,x,T,C){let R=y/x,L=w/T,k=y/2,O=w/2,D=M/2,V=x+1,Y=T+1,G=0,ot=0,X=new W;for(let it=0;it<Y;it++){let rt=it*L-O;for(let Nt=0;Nt<V;Nt++){let Xt=Nt*R-k;X[_]=Xt*v,X[p]=rt*b,X[g]=D,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[g]=M>0?1:-1,h.push(X.x,X.y,X.z),u.push(Nt/x),u.push(1-it/T),G+=1}}for(let it=0;it<T;it++)for(let rt=0;rt<x;rt++){let Nt=f+rt+V*it,Xt=f+rt+V*(it+1),tt=f+(rt+1)+V*(it+1),bt=f+(rt+1)+V*it;l.push(Nt,Xt,bt),l.push(Xt,tt,bt),ot+=6}o.addGroup(d,ot,C),d+=ot,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Pr=class n extends qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let v=g*f-a;for(let b=0;b<c;b++){let y=b*u-r;m.push(y,-v,0),_.push(0,0,1),p.push(b/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let b=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),M=v+1+c*g;d.push(b,y,M),d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(_,3)),this.setAttribute("uv",new Ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ir=class n extends qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new W,f=new W,d=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){let v=[],b=g/i,y=a+b*o,w=t*Math.cos(y),M=Math.sqrt(t*t-w*w),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let C=T/e,R=s+C*r;u.x=-M*Math.cos(R),u.y=w,u.z=M*Math.sin(R),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(C+x,1-b),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let b=h[g][v+1],y=h[g][v],w=h[g+1][v],M=h[g+1][v+1];(g!==0||a>0)&&d.push(b,y,M),(g!==i-1||l<Math.PI)&&d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(_,3)),this.setAttribute("uv",new Ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ys(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Tu(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function xi(n){let t={};for(let e=0;e<n.length;e++){let i=ys(n[e]);for(let s in i)t[s]=i[s]}return t}function Tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var xf={clone:ys,merge:xi},zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ka=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gn=class extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hs=class extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ta(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Vn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends Vn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bc:r=t,o=2*e-i;break;case Mc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:a=t,l=2*i-e;break;case Mc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,b=(-1-d)*p+(1.5+d)*_+.5*m,y=d*p-d*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+b*a[l+w]+y*a[u+w];return r}},Za=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ja=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ja=class extends Vn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),_=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let _=a[c+m],p=a[l+m],g=d*f+m*2,v=u[g],b=u[g+1],y=t*f+m*2,w=h[y],M=h[y+1],x=Vp(i,e,v,w,s);r[m]=yf(x,_,b,M,p)}return r}};function yf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Gp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Vp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=yf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Gp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ki=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ta(t.settings)&&(i.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ta(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ta(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&pp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Au(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=Oa;var Wn=class extends ki{constructor(t,e,i){super(t,e,i)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=mr;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}};Qa.prototype.ValueTypeName="color";var to=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}};to.prototype.ValueTypeName="number";var eo=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Lr=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends ki{constructor(t,e,i){super(t,e,i)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=mr;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}};io.prototype.ValueTypeName="vector";var no=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_f=new no,so=class{constructor(t){this.manager=t!==void 0?t:_f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends pi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var vc=new se,Ru=new W,Cu=new W,ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cn,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(vc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ea=new W,Aa=new ln,an=new W,us=class extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ea,Aa,an),an.x===1&&an.y===1&&an.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Aa,an.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ea,Aa,an),an.x===1&&an.y===1&&an.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Aa,an.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bn=new W,Pu=new Qt,Iu=new Qt,ii=class extends us{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(Yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Iu),e.subVectors(Iu,Pu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dr=class extends us{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sc=class extends ao{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new Sc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Tn=class extends qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Us=-90,Fs=1,Ks=class extends pi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ii(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new ii(Us,Fs,t,e);r.layers=this.layers,this.add(r);let a=new ii(Us,Fs,t,e);a.layers=this.layers,this.add(a);let o=new ii(Us,Fs,t,e);o.layers=this.layers,this.add(o);let l=new ii(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new ii(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},oo=class extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jc="\\[\\]\\.:\\/",Wp=new RegExp("["+jc+"]","g"),Qc="[^"+jc+"]",Xp="[^"+jc.replace("\\.","")+"]",qp=/((?:WC+[\/:])*)/.source.replace("WC",Qc),Kp=/(WCOD+)?/.source.replace("WCOD",Xp),Yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),Zp=new RegExp("^"+qp+Kp+Yp+$p+"$"),Jp=["material","materials","bones","map"],wc=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wp,"")}static parseTrackName(t){let e=Zp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=wc;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wx=new Float32Array(1);var fs=class extends Va{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var rh=class rh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};rh.prototype.isMatrix2=!0;var Tc=rh;function th(n,t,e,i){let s=jp(i);switch(e){case Vc:return n*t;case Xc:return n*t/s.components*s.byteLength;case vo:return n*t/s.components*s.byteLength;case Kn:return n*t*2/s.components*s.byteLength;case xo:return n*t*2/s.components*s.byteLength;case Wc:return n*t*3/s.components*s.byteLength;case He:return n*t*4/s.components*s.byteLength;case yo:return n*t*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Br:case zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bo:case So:return Math.max(n,16)*Math.max(t,8)/4;case _o:case Mo:return Math.max(n,8)*Math.max(t,8)/2;case wo:case To:case Ao:case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Hr:case Co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ko:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Xo:case qo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ko:case Yo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gr:case $o:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jp(n){switch(n){case mi:case Bc:return{byteLength:1,components:1};case Js:case zc:case vi:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case Ui:case po:case gi:return{byteLength:4,components:1};case Hc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function tm(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Tm=`vec3 transformedNormal = objectNormal;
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
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,jm=`uniform sampler2D dfgLUT;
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
}`,Qm=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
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
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform float backgroundBlurriness;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
}`,lg=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,Mg=`#define PHONG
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
}`,Sg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Tg=`#define STANDARD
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
}`,Eg=`#define TOON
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
}`,Ag=`#define TOON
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
}`,Rg=`uniform float size;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Lg=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:em,alphahash_pars_fragment:im,alphamap_fragment:nm,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:am,aomap_fragment:om,aomap_pars_fragment:lm,batching_pars_vertex:cm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:fm,bsdfs:dm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:xm,clipping_planes_vertex:ym,color_fragment:_m,color_pars_fragment:bm,color_pars_vertex:Mm,color_vertex:Sm,common:wm,defaultnormal_vertex:Tm,displacementmap_pars_vertex:Em,displacementmap_vertex:Am,emissivemap_fragment:Rm,emissivemap_pars_fragment:Cm,colorspace_fragment:Pm,colorspace_pars_fragment:Im,envmap_fragment:Lm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:km,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:qm,envmap_vertex:Um,fog_vertex:Fm,fog_pars_vertex:Om,fog_fragment:Bm,fog_pars_fragment:zm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:Km,lights_toon_pars_fragment:Ym,lights_phong_fragment:$m,lights_phong_pars_fragment:Zm,lights_physical_fragment:Jm,lights_physical_pars_fragment:jm,lights_fragment_begin:Qm,lights_fragment_maps:t0,lights_fragment_end:e0,lightprobes_pars_fragment:i0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:r0,logdepthbuf_vertex:a0,map_fragment:o0,map_pars_fragment:l0,map_particle_fragment:c0,map_particle_pars_fragment:h0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:f0,morphinstance_vertex:d0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:g0,morphtarget_vertex:v0,normal_fragment_begin:x0,normal_fragment_maps:y0,normal_pars_fragment:_0,normal_pars_vertex:b0,normal_vertex:M0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:T0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:A0,opaque_fragment:R0,packing:C0,premultiplied_alpha_fragment:P0,project_vertex:I0,dithering_fragment:L0,dithering_pars_fragment:D0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:F0,shadowmap_vertex:O0,shadowmask_pars_fragment:B0,skinbase_vertex:z0,skinning_pars_vertex:H0,skinning_vertex:G0,skinnormal_vertex:V0,specularmap_fragment:W0,specularmap_pars_fragment:X0,tonemapping_fragment:q0,tonemapping_pars_fragment:K0,transmission_fragment:Y0,transmission_pars_fragment:$0,uv_pars_fragment:Z0,uv_pars_vertex:J0,uv_vertex:j0,worldpos_vertex:Q0,background_vert:tg,background_frag:eg,backgroundCube_vert:ig,backgroundCube_frag:ng,cube_vert:sg,cube_frag:rg,depth_vert:ag,depth_frag:og,distance_vert:lg,distance_frag:cg,equirect_vert:hg,equirect_frag:ug,linedashed_vert:fg,linedashed_frag:dg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:vg,meshmatcap_vert:xg,meshmatcap_frag:yg,meshnormal_vert:_g,meshnormal_frag:bg,meshphong_vert:Mg,meshphong_frag:Sg,meshphysical_vert:wg,meshphysical_frag:Tg,meshtoon_vert:Eg,meshtoon_frag:Ag,points_vert:Rg,points_frag:Cg,shadow_vert:Pg,shadow_frag:Ig,sprite_vert:Lg,sprite_frag:Dg},kt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},un={basic:{uniforms:xi([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:xi([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:xi([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:xi([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:xi([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:xi([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:xi([kt.points,kt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:xi([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:xi([kt.common,kt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:xi([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:xi([kt.sprite,kt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:xi([kt.common,kt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:xi([kt.lights,kt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};un.physical={uniforms:xi([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Qo={r:0,b:0,g:0},kg=new se,Vf=new te;Vf.set(-1,0,0,0,1,0,0,0,1);function Ng(n,t,e,i,s,r){let a=new ee(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=t.get(b,y)}return b}function m(v){let b=!1,y=d(v);y===null?p(a,o):y&&y.isColor&&(p(y,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,b){let y=d(b);y&&y.isCubeTexture?(c===void 0&&(c=new ze(new qs(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:ys(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vf),c.material.toneMapped=fe.getTransfer(y.colorSpace)!==Se,(h!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ze(new Pr(2,2),new Ne({name:"BackgroundMaterial",uniforms:ys(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=fe.getTransfer(y.colorSpace)!==Se,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(Qo,Jc(n)),e.buffers.color.setClear(Qo.r,Qo.g,Qo.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:m,addToRenderList:_,dispose:g}}function Ug(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,k,O,D,V){let Y=!1,G=u(L,D,O,k);r!==G&&(r=G,c(r.object)),Y=d(L,D,O,V),Y&&m(L,D,O,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(L,k,O,D),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,k,O,D){let V=D.wireframe===!0,Y=i[k.id];Y===void 0&&(Y={},i[k.id]=Y);let G=L.isInstancedMesh===!0?L.id:0,ot=Y[G];ot===void 0&&(ot={},Y[G]=ot);let X=ot[O.id];X===void 0&&(X={},ot[O.id]=X);let it=X[V];return it===void 0&&(it=f(l()),X[V]=it),it}function f(L){let k=[],O=[],D=[];for(let V=0;V<e;V++)k[V]=0,O[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:O,attributeDivisors:D,object:L,attributes:{},index:null}}function d(L,k,O,D){let V=r.attributes,Y=k.attributes,G=0,ot=O.getAttributes();for(let X in ot)if(ot[X].location>=0){let rt=V[X],Nt=Y[X];if(Nt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Nt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Nt=L.instanceColor)),rt===void 0||rt.attribute!==Nt||Nt&&rt.data!==Nt.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function m(L,k,O,D){let V={},Y=k.attributes,G=0,ot=O.getAttributes();for(let X in ot)if(ot[X].location>=0){let rt=Y[X];rt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(rt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(rt=L.instanceColor));let Nt={};Nt.attribute=rt,rt&&rt.data&&(Nt.data=rt.data),V[X]=Nt,G++}r.attributes=V,r.attributesNum=G,r.index=D}function _(){let L=r.newAttributes;for(let k=0,O=L.length;k<O;k++)L[k]=0}function p(L){g(L,0)}function g(L,k){let O=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;O[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),V[L]!==k&&(n.vertexAttribDivisor(L,k),V[L]=k)}function v(){let L=r.newAttributes,k=r.enabledAttributes;for(let O=0,D=k.length;O<D;O++)k[O]!==L[O]&&(n.disableVertexAttribArray(O),k[O]=0)}function b(L,k,O,D,V,Y,G){G===!0?n.vertexAttribIPointer(L,k,O,V,Y):n.vertexAttribPointer(L,k,O,D,V,Y)}function y(L,k,O,D){_();let V=D.attributes,Y=O.getAttributes(),G=k.defaultAttributeValues;for(let ot in Y){let X=Y[ot];if(X.location>=0){let it=V[ot];if(it===void 0&&(ot==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),ot==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),it!==void 0){let rt=it.normalized,Nt=it.itemSize,Xt=t.get(it);if(Xt===void 0)continue;let tt=Xt.buffer,bt=Xt.type,yt=Xt.bytesPerElement,Bt=bt===n.INT||bt===n.UNSIGNED_INT||it.gpuType===po;if(it.isInterleavedBufferAttribute){let St=it.data,N=St.isInterleavedBuffer===!0?St.stride:St.itemSize,ht=it.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let $=0;$<X.locationSize;$++)g(X.location+$,St.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let $=0;$<X.locationSize;$++)p(X.location+$);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let $=0;$<X.locationSize;$++)b(X.location+$,Nt/X.locationSize,bt,rt,N*yt,(ht+Nt/X.locationSize*$)*yt,Bt)}else{if(it.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)g(X.location+St,it.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let St=0;St<X.locationSize;St++)p(X.location+St);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let St=0;St<X.locationSize;St++)b(X.location+St,Nt/X.locationSize,bt,rt,Nt*yt,Nt/X.locationSize*St*yt,Bt)}}else if(G!==void 0){let rt=G[ot];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(X.location,rt);break;case 3:n.vertexAttrib3fv(X.location,rt);break;case 4:n.vertexAttrib4fv(X.location,rt);break;default:n.vertexAttrib1fv(X.location,rt)}}}}v()}function w(){C();for(let L in i){let k=i[L];for(let O in k){let D=k[O];for(let V in D){let Y=D[V];for(let G in Y)h(Y[G].object),delete Y[G];delete D[V]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let O in k){let D=k[O];for(let V in D){let Y=D[V];for(let G in Y)h(Y[G].object),delete Y[G];delete D[V]}}delete i[L.id]}function x(L){for(let k in i){let O=i[k];for(let D in O){let V=O[D];if(V[L.id]===void 0)continue;let Y=V[L.id];for(let G in Y)h(Y[G].object),delete Y[G];delete V[L.id]}}}function T(L){for(let k in i){let O=i[k],D=L.isInstancedMesh===!0?L.id:0,V=O[D];if(V!==void 0){for(let Y in V){let G=V[Y];for(let ot in G)h(G[ot].object),delete G[ot];delete V[Y]}delete O[D],Object.keys(O).length===0&&delete i[k]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function Fg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Og(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==He&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==mi&&x!==gi&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:M}}function Bg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ji,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,b=v*4,y=g.clippingState||null;l.value=y,y=h(m,f,b,d);for(let w=0;w!==b;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,y=d;b!==_;++b,y+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Xr=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qs(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:oi,blending:ps});r.uniforms.tEquirect.value=e;let a=new ze(s,r),o=e.minFilter;return e.minFilter===si&&(e.minFilter=Ce),new Ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},bf=256,zg=3,Hg=20,Wf=256,Xf=16,Gg=3,Vg=new W,Wg=new ee,tr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new ze(new qs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Vg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Wg));let p=new Ks(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bf,pf(t))}_fromTexture(t,e){t.mapping===vs||t.mapping===$s?this._setSize(t.image.length===0?bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Mf(t,!1,!1),i=Math.log2(t)-zg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===vs||t.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xg(),this._integrationMaterial=qg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Gg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Wf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Mf(n,t,e){return new Xr(n,{minFilter:si,generateMipmaps:t,type:vi,colorSpace:cs,depthBuffer:e})}function qr(n,t,e){return new Ne({name:n,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:oi,blending:ps,depthTest:!1,depthWrite:!1})}function Xg(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wf}u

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
	`)}function qg(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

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
	`)}function Kg(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hg}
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
	`)}function Sf(){return qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wf(){return qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Yg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Zs||d===uo)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new Xr(m.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Zs||d===uo,_=d===vs||d===$s;if(m||_){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new tr(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return m&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new tr(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Zs?f.mapping=vs:d===uo&&(f.mapping=$s),f}function l(f){let d=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function $g(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&pr("WebGLRenderer: "+i+" extension not supported."),s}}}function Zg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=_!==null?_.array.length:p.array.length/3-1,b=p.count>=65535?Sr:Mr,y=new b(Math.ceil(v/3)*6,1),w=y.array;if(_!==null){let x=_.array;g=_.version;for(let T=0,C=0;T<v;T+=3){let R=x[T+0],L=x[T+1],k=x[T+2];w[C++]=R,w[C++]=L,w[C++]=L,w[C++]=k,w[C++]=k,w[C++]=R}}else{g=p.version;for(let x=0,T=0;x<v;x+=3){let C=x+0,R=x+1,L=x+2;w[T++]=C,w[T++]=R,w[T++]=R,w[T++]=L,w[T++]=L,w[T++]=C}}y.version=g;let M=r.get(m);M&&t.remove(M),r.set(m,y)}function f(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Jg(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Qg(n,t,e){let i=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*u),x=new yr(M,y,w,u);x.type=gi,x.needsUpdate=!0;let T=b*4;for(let R=0;R<u;R++){let L=p[R],k=g[R],O=v[R],D=y*w*4*R;for(let V=0;V<L.count;V++){let Y=V*T;d===!0&&(s.fromBufferAttribute(L,V),M[D+Y+0]=s.x,M[D+Y+1]=s.y,M[D+Y+2]=s.z,M[D+Y+3]=0),m===!0&&(s.fromBufferAttribute(k,V),M[D+Y+4]=s.x,M[D+Y+5]=s.y,M[D+Y+6]=s.z,M[D+Y+7]=0),_===!0&&(s.fromBufferAttribute(O,V),M[D+Y+8]=s.x,M[D+Y+9]=s.y,M[D+Y+10]=s.z,M[D+Y+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Qt(y,w)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function t1(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var e1={[Ic]:"LINEAR_TONE_MAPPING",[Lc]:"REINHARD_TONE_MAPPING",[Dc]:"CINEON_TONE_MAPPING",[kc]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Nc]:"CUSTOM_TONE_MAPPING"};function i1(n,t,e,i,s,r){let a=new Si(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new qe;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let u=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ze(h,u),d=new Dr(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,v=null,b=[],y=!1;this.setSize=function(w,M){a.setSize(w,M),o!==null&&o.setSize(w,M),l!==null&&l.setSize(w,M);for(let x=0;x<b.length;x++){let T=b[x];T.setSize&&T.setSize(w,M)}},this.setEffects=function(w){b=w,y=b.length>0&&b[0].isRenderPass===!0;let M=a.width,x=a.height;b.length>0&&o===null&&(o=new Si(M,x,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new Si(M,x,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&b.some(C=>C.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new en(M,x),r===!0&&(c.format=En,c.type=xs)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let C=0;C<b.length;C++){let R=b[C];R.setSize&&R.setSize(M,x),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,M){if(p||w.toneMapping===Vi&&b.length===0)return!1;if(v=M,M!==null){let x=M.width,T=M.height;(a.width!==x||a.height!==T)&&this.setSize(x,T)}return y===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Vi,!0},this.hasRenderPass=function(){return y},this.end=function(w,M){w.toneMapping=g,p=!0;let x=a,T=o;for(let C=0;C<b.length;C++){let R=b[C];R.enabled!==!1&&(R.render(w,T,x,M),R.needsSwap!==!1&&(x=T,T=T===o?l:o))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,u.defines={},fe.getTransfer(m)===Se&&(u.defines.SRGB_TRANSFER="");let C=e1[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(v),w.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var qf=new Ze,Kf=new en(1,1),Yf=new Rr(1),$f=new yr,Zf=new Ga,Jf=new Ar,Tf=[],Ef=[],Af=new Float32Array(16),Rf=new Float32Array(9),Cf=new Float32Array(4);function er(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Tf[s];if(r===void 0&&(r=new Float32Array(s),Tf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function il(n,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function n1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function s1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function r1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function a1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function o1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Je(e,i))return;Cf.set(i),n.uniformMatrix2fv(this.addr,!1,Cf),je(e,i)}}function l1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Je(e,i))return;Rf.set(i),n.uniformMatrix3fv(this.addr,!1,Rf),je(e,i)}}function c1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Je(e,i))return;Af.set(i),n.uniformMatrix4fv(this.addr,!1,Af),je(e,i)}}function h1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function u1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function f1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function d1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function p1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function m1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function g1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function v1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function nl(n){return n.version===0&&(n.compareFunction=Yc,n.needsUpdate=!0),n}function x1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nl(Kf):r=qf,e.setTexture2D(t||r,s)}function y1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zf,s)}function _1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nl(Yf):r=Jf,e.setTextureCube(t||r,s)}function b1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$f,s)}function M1(n){switch(n){case 5126:return n1;case 35664:return s1;case 35665:return r1;case 35666:return a1;case 35674:return o1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return b1}}function S1(n,t){n.uniform1fv(this.addr,t)}function w1(n,t){let e=er(t,this.size,2);n.uniform2fv(this.addr,e)}function T1(n,t){let e=er(t,this.size,3);n.uniform3fv(this.addr,e)}function E1(n,t){let e=er(t,this.size,4);n.uniform4fv(this.addr,e)}function A1(n,t){let e=er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function R1(n,t){let e=er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function C1(n,t){let e=er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function P1(n,t){n.uniform1iv(this.addr,t)}function I1(n,t){n.uniform2iv(this.addr,t)}function L1(n,t){n.uniform3iv(this.addr,t)}function D1(n,t){n.uniform4iv(this.addr,t)}function k1(n,t){n.uniform1uiv(this.addr,t)}function N1(n,t){n.uniform2uiv(this.addr,t)}function U1(n,t){n.uniform3uiv(this.addr,t)}function F1(n,t){n.uniform4uiv(this.addr,t)}function O1(n,t,e){let i=this.cache,s=t.length,r=il(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=nl(Kf):a=qf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function B1(n,t,e){let i=this.cache,s=t.length,r=il(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zf,r[a])}function z1(n,t,e){let i=this.cache,s=t.length,r=il(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nl(Yf):a=Jf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function H1(n,t,e){let i=this.cache,s=t.length,r=il(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$f,r[a])}function G1(n){switch(n){case 5126:return S1;case 35664:return w1;case 35665:return T1;case 35666:return E1;case 35674:return A1;case 35675:return R1;case 35676:return C1;case 5124:case 35670:return P1;case 35667:case 35671:return I1;case 35668:case 35672:return L1;case 35669:case 35673:return D1;case 5125:return k1;case 36294:return N1;case 36295:return U1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return H1}}var lh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=M1(e.type)}},ch=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G1(e.type)}},hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ah=/(\w+)(\])?(\[|\.)?/g;function Pf(n,t){n.seq.push(t),n.map[t.id]=t}function V1(n,t,e){let i=n.name,s=i.length;for(ah.lastIndex=0;;){let r=ah.exec(i),a=ah.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pf(e,c===void 0?new lh(o,n,t):new ch(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new hh(o),Pf(e,u)),e=u}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);V1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function If(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var W1=37297,X1=0;function q1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Lf=new te;function K1(n){fe._getMatrix(Lf,fe.workingColorSpace,n);let t=`mat3( ${Lf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case gr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Df(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+q1(n.getShaderSource(t),o)}else return r}function Y1(n,t){let e=K1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $1={[Ic]:"Linear",[Lc]:"Reinhard",[Dc]:"Cineon",[kc]:"ACESFilmic",[Uc]:"AgX",[Fc]:"Neutral",[Nc]:"Custom"};function Z1(n,t){let e=$1[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tl=new W;function J1(){fe.getLuminanceCoefficients(tl);let n=tl.x.toFixed(4),t=tl.y.toFixed(4),e=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function Q1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function tv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Wr(n){return n!==""}function kf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(n){return n.replace(ev,iv)}function iv(n,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uh(e)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(n){return n.replace(nv,sv)}function sv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var rv={[ds]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function av(n){return rv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ov={[$s]:"ENVMAP_MODE_REFRACTION"};function lv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ov[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cv={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function hv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cv[n.combine]||"ENVMAP_BLENDING_NONE"}function uv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=av(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lv(e),u=hv(e),f=j1(e),d=Q1(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wr).join(`
`),p.length>0&&(p+=`
`)):(_=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),p=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Vi?Z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Y1("linearToOutputTexel",e.outputColorSpace),J1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),a=uh(a),a=kf(a,e),a=Nf(a,e),o=uh(o),o=kf(o,e),o=Nf(o,e),a=Uf(a),o=Uf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+_+a,b=g+p+o,y=If(s,s.VERTEX_SHADER,v),w=If(s,s.FRAGMENT_SHADER,b);s.attachShader(m,y),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(w)||"",D=L.trim(),V=k.trim(),Y=O.trim(),G=!0,ot=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,w);else{let X=Df(s,y,"vertex"),it=Df(s,w,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+X+`
`+it)}else D!==""?$t("WebGLProgram: Program Info Log:",D):(V===""||Y==="")&&(ot=!1);ot&&(R.diagnostics={runnable:G,programLog:D,vertexShader:{log:V,prefix:_},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(y),s.deleteShader(w),x=new Qs(s,m),T=tv(s,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,W1)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var fv=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new dh(t),e.set(t,i)),i}},dh=class{constructor(t){this.id=fv++,this.code=t,this.usedTimes=0}};function dv(n){return n===Kn||n===Hr||n===Gr}function pv(n,t,e,i,s,r){let a=new _r,o=new fh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,C,R,L,k){let O=R.fog,D=L.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||V,Y),ot=f[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let it=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=it!==void 0?it.length:0,Nt=0;D.morphAttributes.position!==void 0&&(Nt=1),D.morphAttributes.normal!==void 0&&(Nt=2),D.morphAttributes.color!==void 0&&(Nt=3);let Xt,tt,bt,yt;if(ot){let Dt=un[ot];Xt=Dt.vertexShader,tt=Dt.fragmentShader}else{Xt=x.vertexShader,tt=x.fragmentShader;let Dt=o.getVertexShaderStage(x),Ee=o.getFragmentShaderStage(x);o.update(x,Dt,Ee),bt=Dt.id,yt=Ee.id}let Bt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),N=L.isInstancedMesh===!0,ht=L.isBatchedMesh===!0,$=!!x.map,vt=!!x.matcap,mt=!!G,dt=mt&&G.isPMREMTexture===!0,nt=!!x.aoMap,gt=!!x.lightMap,Ft=!!x.bumpMap&&x.wireframe===!1,Vt=!!x.normalMap,pe=!!x.displacementMap,_e=!!x.emissiveMap,ri=!!x.metalnessMap,$e=!!x.roughnessMap,ke=x.anisotropy>0,z=x.clearcoat>0,Ge=x.diffuseRoughness>0,Me=x.dispersion>0,Ae=x.retroreflectivity>0,Et=x.iridescence>0,Oe=x.sheen>0,Kt=x.transmission>0,Gt=ke&&!!x.anisotropyMap,P=z&&!!x.clearcoatMap,E=z&&!!x.clearcoatNormalMap,q=z&&!!x.clearcoatRoughnessMap,pt=Ge&&!!x.diffuseRoughnessMap,ct=Et&&!!x.iridescenceMap,wt=Et&&!!x.iridescenceThicknessMap,Pt=Oe&&!!x.sheenColorMap,st=Oe&&!!x.sheenRoughnessMap,at=!!x.specularMap,At=!!x.specularColorMap,U=!!x.specularIntensityMap,lt=Kt&&!!x.transmissionMap,et=Kt&&!!x.thicknessMap,Rt=!!x.gradientMap,Mt=!!x.alphaMap,Tt=x.alphaTest>0,qt=!!x.alphaHash,oe=!!x.extensions,xt=Vi;x.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(xt=n.toneMapping);let Yt=dt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,re={shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:Xt,fragmentShader:tt,defines:x.defines,customVertexShaderID:bt,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:ht,batchingColor:ht&&L._colorsTexture!==null,instancing:N,instancingColor:N&&L.instanceColor!==null,instancingMorph:N&&L.morphTexture!==null,outputColorSpace:Bt===null?n.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$,matcap:vt,envMap:mt,envMapMode:mt&&G.mapping,envMapPMREM:dt,envMapMaxLod:dt?Yt.length-1:null,envMapSize:dt?Yt[0].width:null,aoMap:nt,lightMap:gt,bumpMap:Ft,normalMap:Vt,displacementMap:pe,emissiveMap:_e,normalMapObjectSpace:Vt&&x.normalMapType===nf,normalMapTangentSpace:Vt&&x.normalMapType===Jo,packedNormalMap:Vt&&x.normalMapType===Jo&&dv(x.normalMap.format),metalnessMap:ri,roughnessMap:$e,anisotropy:ke,anisotropyMap:Gt,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:Ge,diffuseRoughnessMap:pt,dispersion:Me,retroreflection:Ae,iridescence:Et,iridescenceMap:ct,iridescenceThicknessMap:wt,sheen:Oe,sheenColorMap:Pt,sheenRoughnessMap:st,specularMap:at,specularColorMap:At,specularIntensityMap:U,transmission:Kt,transmissionMap:lt,thicknessMap:et,gradientMap:Rt,opaque:x.transparent===!1&&x.blending===qn&&x.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Tt,alphaHash:qt,combine:x.combine,mapUv:$&&d(x.map.channel),aoMapUv:nt&&d(x.aoMap.channel),lightMapUv:gt&&d(x.lightMap.channel),bumpMapUv:Ft&&d(x.bumpMap.channel),normalMapUv:Vt&&d(x.normalMap.channel),displacementMapUv:pe&&d(x.displacementMap.channel),emissiveMapUv:_e&&d(x.emissiveMap.channel),metalnessMapUv:ri&&d(x.metalnessMap.channel),roughnessMapUv:$e&&d(x.roughnessMap.channel),anisotropyMapUv:Gt&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:st&&d(x.sheenRoughnessMap.channel),specularMapUv:at&&d(x.specularMap.channel),specularColorMapUv:At&&d(x.specularColorMap.channel),specularIntensityMapUv:U&&d(x.specularIntensityMap.channel),transmissionMapUv:lt&&d(x.transmissionMap.channel),thicknessMapUv:et&&d(x.thicknessMap.channel),alphaMapUv:Mt&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Vt||ke),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&($||Mt),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Nt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:k.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:$&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:_e&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ue,flipSided:x.side===oi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)T.push(C),T.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(T,x),g(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function p(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function g(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let T=f[x.type],C;if(T){let R=un[T];C=xf.clone(R.uniforms)}else C=x.uniforms;return C}function b(x,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new uv(n,T,x,s),c.push(C),h.set(T,C)),C}function y(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function mv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function gv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Of(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,_,p,g){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},n[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=p,v.group=g),t++,v}function l(f,d,m,_,p,g,v){v.reversedDepth===!0&&(p=-p);let b=o(f,d,m,_,p,g);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(f,d,m,_,p,g){let v=o(f,d,m,_,p,g);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||gv),i.length>1&&i.sort(d||Of),s.length>1&&s.sort(d||Of)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function vv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Bf,n.set(i,[a])):s>=r.length?(a=new Bf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function xv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new ee};break;case"SpotLight":e={position:new W,direction:new W,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function yv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var _v=0;function bv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Mv(n){let t=new xv,e=yv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let s=new W,r=new se,a=new se;function o(c){let h=0,u=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,v=0,b=0,y=0,w=0,M=0,x=0,T=0,C=0,R=0;c.sort(bv);for(let k=0,O=c.length;k<O;k++){let D=c[k],V=D.color,Y=D.intensity,G=D.distance,ot=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Kn?ot=D.shadow.map.texture:ot=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*Y,u+=V.g*Y,f+=V.b*Y;else if(D.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(D.sh.coefficients[X],Y);R++}else if(D.isSunLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,rt=e.get(D);rt.shadowIntensity=it.intensity,rt.shadowBias=it.bias,rt.shadowNormalBias=it.normalBias,rt.shadowRadius=it.radius,rt.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[m]=rt,i.sunShadowMap[m]=ot;let Nt=it.getViewportCount();for(let Xt=0;Xt<Nt;Xt++)i.sunShadowMatrix[_+Xt]=it.getMatrix(Xt),i.sunShadowCascade[_+Xt]=it._cascadeData[Xt];_+=Nt,m++}i.sun[d]=X,d++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,rt=e.get(D);rt.shadowIntensity=it.intensity,rt.shadowBias=it.bias,rt.shadowNormalBias=it.normalBias,rt.shadowRadius=it.radius,rt.shadowMapSize=it.mapSize,i.directionalShadow[p]=rt,i.directionalShadowMap[p]=ot,i.directionalShadowMatrix[p]=D.shadow.matrix,w++}i.directional[p]=X,p++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(V).multiplyScalar(Y),X.distance=G,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[v]=X;let it=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,it.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[v]=it.matrix,D.castShadow){let rt=e.get(D);rt.shadowIntensity=it.intensity,rt.shadowBias=it.bias,rt.shadowNormalBias=it.normalBias,rt.shadowRadius=it.radius,rt.shadowMapSize=it.mapSize,i.spotShadow[v]=rt,i.spotShadowMap[v]=ot,x++}v++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(V).multiplyScalar(Y),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=X,b++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let it=D.shadow,rt=e.get(D);rt.shadowIntensity=it.intensity,rt.shadowBias=it.bias,rt.shadowNormalBias=it.normalBias,rt.shadowRadius=it.radius,rt.shadowMapSize=it.mapSize,rt.shadowCameraNear=it.camera.near,rt.shadowCameraFar=it.camera.far,i.pointShadow[g]=rt,i.pointShadowMap[g]=ot,i.pointShadowMatrix[g]=D.shadow.matrix,M++}i.point[g]=X,g++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(Y),X.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[y]=X,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let L=i.hash;(L.sunLength!==d||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==b||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==w||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=b,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-C,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,L.sunLength=d,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=b,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=w,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=R,i.version=_v++)}function l(c,h){let u=0,f=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(y.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function zf(n){let t=new Mv(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Sv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zf(n),t.set(s,[o])):r>=a.length?(o=new zf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`,Ev=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Av=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Hf=new se,Vr=new W,oh=new W;function Rv(n,t,e){let i=new cn,s=new Qt,r=new Qt,a=new ce,o=new hs,l=new Ya,c={},h=e.maxTextureSize,u={[Ni]:oi,[oi]:Ni,[Ue]:Ue},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:wv,fragmentShader:Tv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let g=this.type;this.render=function(M,x,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===ku&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ps),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=g!==this.type;O&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=M.length;D<V;D++){let Y=M[D],G=Y.shadow;if(G===void 0){$t("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ot=G.getFrameExtents();s.multiply(ot),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,G.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ys){if(Y.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Si(s.x,s.y,{format:Kn,type:vi,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new en(s.x,s.y,gi),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=Sn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ni,G.map.depthTexture.magFilter=ni}else Y.isPointLight?(G.map=new Xr(s.x),G.map.depthTexture=new Rr(s.x,Ui)):(G.map=new Si(s.x,s.y),G.map.depthTexture=new en(s.x,s.y,Ui)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=Sn,this.type===ds?(G.map.depthTexture.compareFunction=X?Kc:qc,G.map.depthTexture.minFilter=Ce,G.map.depthTexture.magFilter=Ce):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ni,G.map.depthTexture.magFilter=ni);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let it=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,T);let rt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let Nt=0;Nt<it;Nt++){let Xt=G.getCamera(Nt);if(Y.isPointLight){let tt=G.camera,bt=G.matrix,yt=Y.distance||tt.far;yt!==tt.far&&(tt.far=yt,tt.updateProjectionMatrix()),Vr.setFromMatrixPosition(Y.matrixWorld),tt.position.copy(Vr),oh.copy(tt.position),oh.add(Ev[Nt]),tt.up.copy(Av[Nt]),tt.lookAt(oh),tt.updateMatrixWorld(),bt.makeTranslation(-Vr.x,-Vr.y,-Vr.z),Hf.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Hf,tt.coordinateSystem,tt.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Nt),n.clear();else{Nt===0&&(n.setRenderTarget(G.map),n.clear());let tt=G.getViewport(Nt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),k.viewport(a)}i=G.getFrustum(Nt),y(x,T,Xt,Y,rt,this.type)}G.isPointLightShadow!==!0&&this.type===Ys&&v(G,T),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(C,R,L)};function v(M,x){let T=t.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Si(s.x,s.y,{format:Kn,type:vi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,T,f,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,T,d,_,null)}function b(M,x,T,C){let R=null,L=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)R=L;else if(R=T.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=R.uuid,O=x.uuid,D=c[k];D===void 0&&(D={},c[k]=D);let V=D[O];V===void 0&&(V=R.clone(),D[O]=V,x.addEventListener("dispose",w)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Ys?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=n.properties.get(R);k.light=T}return R}function y(M,x,T,C,R,L){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Ys)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let D=t.update(M),V=M.material;if(Array.isArray(V)){let Y=D.groups;for(let G=0,ot=Y.length;G<ot;G++){let X=Y[G],it=V[X.materialIndex];if(it&&it.visible){let rt=b(M,it,C,L);M.onBeforeShadow(n,M,x,T,D,rt,X),n.renderBufferDirect(T,null,D,rt,M,X),M.onAfterShadow(n,M,x,T,D,rt,X)}}}else if(V.visible){let Y=b(M,V,C,L);M.onBeforeShadow(n,M,x,T,D,Y,null),n.renderBufferDirect(T,null,D,Y,M,null),M.onAfterShadow(n,M,x,T,D,Y,null)}}let O=M.children;for(let D=0,V=O.length;D<V;D++)y(O[D],x,T,C,R,L)}function w(M){M.target.removeEventListener("dispose",w);for(let T in c){let C=c[T],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Cv(n,t){function e(){let U=!1,lt=new ce,et=null,Rt=new ce(0,0,0,0);return{setMask:function(Mt){et!==Mt&&!U&&(n.colorMask(Mt,Mt,Mt,Mt),et=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,Tt,qt,oe,xt){xt===!0&&(Mt*=oe,Tt*=oe,qt*=oe),lt.set(Mt,Tt,qt,oe),Rt.equals(lt)===!1&&(n.clearColor(Mt,Tt,qt,oe),Rt.copy(lt))},reset:function(){U=!1,et=null,Rt.set(-1,0,0,0)}}}function i(){let U=!1,lt=!1,et=null,Rt=null,Mt=null;return{setReversed:function(Tt){if(lt!==Tt){let qt=t.get("EXT_clip_control");Tt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),lt=Tt;let oe=Mt;Mt=null,this.setClear(oe)}},getReversed:function(){return lt},setTest:function(Tt){Tt?St(n.DEPTH_TEST):N(n.DEPTH_TEST)},setMask:function(Tt){et!==Tt&&!U&&(n.depthMask(Tt),et=Tt)},setFunc:function(Tt){if(lt&&(Tt=df[Tt]),Rt!==Tt){switch(Tt){case Pa:n.depthFunc(n.NEVER);break;case Ia:n.depthFunc(n.ALWAYS);break;case La:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case Da:n.depthFunc(n.EQUAL);break;case ka:n.depthFunc(n.GEQUAL);break;case Na:n.depthFunc(n.GREATER);break;case Ua:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Rt=Tt}},setLocked:function(Tt){U=Tt},setClear:function(Tt){Mt!==Tt&&(Mt=Tt,lt&&(Tt=1-Tt),n.clearDepth(Tt))},reset:function(){U=!1,et=null,Rt=null,Mt=null,lt=!1}}}function s(){let U=!1,lt=null,et=null,Rt=null,Mt=null,Tt=null,qt=null,oe=null,xt=null;return{setTest:function(Yt){U||(Yt?St(n.STENCIL_TEST):N(n.STENCIL_TEST))},setMask:function(Yt){lt!==Yt&&!U&&(n.stencilMask(Yt),lt=Yt)},setFunc:function(Yt,re,Dt){(et!==Yt||Rt!==re||Mt!==Dt)&&(n.stencilFunc(Yt,re,Dt),et=Yt,Rt=re,Mt=Dt)},setOp:function(Yt,re,Dt){(Tt!==Yt||qt!==re||oe!==Dt)&&(n.stencilOp(Yt,re,Dt),Tt=Yt,qt=re,oe=Dt)},setLocked:function(Yt){U=Yt},setClear:function(Yt){xt!==Yt&&(n.clearStencil(Yt),xt=Yt)},reset:function(){U=!1,lt=null,et=null,Rt=null,Mt=null,Tt=null,qt=null,oe=null,xt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,v=null,b=null,y=null,w=null,M=null,x=null,T=new ee(0,0,0),C=0,R=!1,L=null,k=null,O=null,D=null,V=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ot=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=ot>=1):X.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=ot>=2);let it=null,rt={},Nt=n.getParameter(n.SCISSOR_BOX),Xt=n.getParameter(n.VIEWPORT),tt=new ce().fromArray(Nt),bt=new ce().fromArray(Xt);function yt(U,lt,et,Rt){let Mt=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(U,Tt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<et;qt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Rt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(lt+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return Tt}let Bt={};Bt[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Bt[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Bt[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(n.DEPTH_TEST),a.setFunc(Bs),Ft(!1),Vt(Ec),St(n.CULL_FACE),nt(ps);function St(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function N(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function ht(U,lt){return f[U]!==lt?(n.bindFramebuffer(U,lt),f[U]=lt,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=lt),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function $(U,lt){let et=m,Rt=!1;if(U){et=d.get(lt),et===void 0&&(et=[],d.set(lt,et));let Mt=U.textures;if(et.length!==Mt.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,qt=Mt.length;Tt<qt;Tt++)et[Tt]=n.COLOR_ATTACHMENT0+Tt;et.length=Mt.length,Rt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,Rt=!0);Rt&&n.drawBuffers(et)}function vt(U){return _!==U?(n.useProgram(U),_=U,!0):!1}let mt={[gs]:n.FUNC_ADD,[Nu]:n.FUNC_SUBTRACT,[Uu]:n.FUNC_REVERSE_SUBTRACT};mt[Fu]=n.MIN,mt[Ou]=n.MAX;let dt={[Bu]:n.ZERO,[ho]:n.ONE,[zu]:n.SRC_COLOR,[Cc]:n.SRC_ALPHA,[qu]:n.SRC_ALPHA_SATURATE,[Wu]:n.DST_COLOR,[Gu]:n.DST_ALPHA,[Hu]:n.ONE_MINUS_SRC_COLOR,[Nr]:n.ONE_MINUS_SRC_ALPHA,[Xu]:n.ONE_MINUS_DST_COLOR,[Vu]:n.ONE_MINUS_DST_ALPHA,[Ku]:n.CONSTANT_COLOR,[Yu]:n.ONE_MINUS_CONSTANT_COLOR,[$u]:n.CONSTANT_ALPHA,[Zu]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(U,lt,et,Rt,Mt,Tt,qt,oe,xt,Yt){if(U===ps){p===!0&&(N(n.BLEND),p=!1);return}if(p===!1&&(St(n.BLEND),p=!0),U!==co){if(U!==g||Yt!==R){if((v!==gs||w!==gs)&&(n.blendEquation(n.FUNC_ADD),v=gs,w=gs),Yt)switch(U){case qn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ms:n.blendFunc(n.ONE,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:jt("WebGLState: Invalid blending: ",U);break}else switch(U){case qn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ac:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",U);break}b=null,y=null,M=null,x=null,T.set(0,0,0),C=0,g=U,R=Yt}return}Mt=Mt||lt,Tt=Tt||et,qt=qt||Rt,(lt!==v||Mt!==w)&&(n.blendEquationSeparate(mt[lt],mt[Mt]),v=lt,w=Mt),(et!==b||Rt!==y||Tt!==M||qt!==x)&&(n.blendFuncSeparate(dt[et],dt[Rt],dt[Tt],dt[qt]),b=et,y=Rt,M=Tt,x=qt),(oe.equals(T)===!1||xt!==C)&&(n.blendColor(oe.r,oe.g,oe.b,xt),T.copy(oe),C=xt),g=U,R=!1}function gt(U,lt){U.side===Ue?N(n.CULL_FACE):St(n.CULL_FACE);let et=U.side===oi;lt&&(et=!et),Ft(et),U.blending===qn&&U.transparent===!1?nt(ps):nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Rt=U.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):N(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(U){L!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),L=U)}function Vt(U){U!==Lu?(St(n.CULL_FACE),U!==k&&(U===Ec?n.cullFace(n.BACK):U===Du?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):N(n.CULL_FACE),k=U}function pe(U){U!==O&&(G&&n.lineWidth(U),O=U)}function _e(U,lt,et){U?(St(n.POLYGON_OFFSET_FILL),(D!==lt||V!==et)&&(D=lt,V=et,a.getReversed()&&(lt=-lt,et=-et),n.polygonOffset(lt,et))):N(n.POLYGON_OFFSET_FILL)}function ri(U){U?St(n.SCISSOR_TEST):N(n.SCISSOR_TEST)}function $e(U){U===void 0&&(U=n.TEXTURE0+Y-1),it!==U&&(n.activeTexture(U),it=U)}function ke(U,lt,et){et===void 0&&(it===null?et=n.TEXTURE0+Y-1:et=it);let Rt=rt[et];Rt===void 0&&(Rt={type:void 0,texture:void 0},rt[et]=Rt),(Rt.type!==U||Rt.texture!==lt)&&(it!==et&&(n.activeTexture(et),it=et),n.bindTexture(U,lt||Bt[U]),Rt.type=U,Rt.texture=lt)}function z(){let U=rt[it];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ge(){try{n.compressedTexImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function Me(){try{n.compressedTexImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function Ae(){try{n.texSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function Et(){try{n.texSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function Gt(){try{n.texStorage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function P(){try{n.texStorage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function E(){try{n.texImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function q(){try{n.texImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function pt(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function ct(U,lt){u[U]!==lt&&(n.pixelStorei(U,lt),u[U]=lt)}function wt(U){tt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),tt.copy(U))}function Pt(U){bt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),bt.copy(U))}function st(U,lt){let et=c.get(lt);et===void 0&&(et=new WeakMap,c.set(lt,et));let Rt=et.get(U);Rt===void 0&&(Rt=n.getUniformBlockIndex(lt,U.name),n.uniformBlockBinding(lt,Rt,Rt),et.set(U,Rt))}function at(U,lt,et){let Mt=c.get(lt).get(U);l[Mt]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,et),l[Mt]=et)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},it=null,rt={},f={},l={},d=new WeakMap,m=[],_=null,p=!1,g=null,v=null,b=null,y=null,w=null,M=null,x=null,T=new ee(0,0,0),C=0,R=!1,L=null,k=null,O=null,D=null,V=null,tt.set(0,0,n.canvas.width,n.canvas.height),bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:N,bindFramebuffer:ht,drawBuffers:$,useProgram:vt,setBlending:nt,setMaterial:gt,setFlipSided:Ft,setCullFace:Vt,setLineWidth:pe,setPolygonOffset:_e,setScissorTest:ri,activeTexture:$e,bindTexture:ke,unbindTexture:z,compressedTexImage2D:Ge,compressedTexImage3D:Me,texImage2D:E,texImage3D:q,pixelStorei:ct,getParameter:pt,updateUBOMapping:st,uniformBlockBinding:at,texStorage2D:Gt,texStorage3D:P,texSubImage2D:Ae,texSubImage3D:Et,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Kt,scissor:wt,viewport:Pt,reset:At}}function Pv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return p?new OffscreenCanvas(P,E):vr("canvas")}function v(P,E,q){let pt=1,ct=Gt(P);if((ct.width>q||ct.height>q)&&(pt=q/Math.max(ct.width,ct.height)),pt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let wt=Math.floor(pt*ct.width),Pt=Math.floor(pt*ct.height);f===void 0&&(f=g(wt,Pt));let st=E?g(wt,Pt):f;return st.width=wt,st.height=Pt,st.getContext("2d").drawImage(P,0,0,wt,Pt),$t("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+wt+"x"+Pt+")."),st}else return"data"in P&&$t("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function b(P){return P.generateMipmaps}function y(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,E,q,pt,ct,wt=!1){if(P!==null){if(n[P]!==void 0)return n[P];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pt;pt&&(Pt=t.get("EXT_texture_norm16"),Pt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=E;if(E===n.RED&&(q===n.FLOAT&&(st=n.R32F),q===n.HALF_FLOAT&&(st=n.R16F),q===n.UNSIGNED_BYTE&&(st=n.R8),q===n.UNSIGNED_SHORT&&Pt&&(st=Pt.R16_EXT),q===n.SHORT&&Pt&&(st=Pt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.R8UI),q===n.UNSIGNED_SHORT&&(st=n.R16UI),q===n.UNSIGNED_INT&&(st=n.R32UI),q===n.BYTE&&(st=n.R8I),q===n.SHORT&&(st=n.R16I),q===n.INT&&(st=n.R32I)),E===n.RG&&(q===n.FLOAT&&(st=n.RG32F),q===n.HALF_FLOAT&&(st=n.RG16F),q===n.UNSIGNED_BYTE&&(st=n.RG8),q===n.UNSIGNED_SHORT&&Pt&&(st=Pt.RG16_EXT),q===n.SHORT&&Pt&&(st=Pt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RG8UI),q===n.UNSIGNED_SHORT&&(st=n.RG16UI),q===n.UNSIGNED_INT&&(st=n.RG32UI),q===n.BYTE&&(st=n.RG8I),q===n.SHORT&&(st=n.RG16I),q===n.INT&&(st=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RGB8UI),q===n.UNSIGNED_SHORT&&(st=n.RGB16UI),q===n.UNSIGNED_INT&&(st=n.RGB32UI),q===n.BYTE&&(st=n.RGB8I),q===n.SHORT&&(st=n.RGB16I),q===n.INT&&(st=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),q===n.UNSIGNED_INT&&(st=n.RGBA32UI),q===n.BYTE&&(st=n.RGBA8I),q===n.SHORT&&(st=n.RGBA16I),q===n.INT&&(st=n.RGBA32I)),E===n.RGB&&(q===n.UNSIGNED_SHORT&&Pt&&(st=Pt.RGB16_EXT),q===n.SHORT&&Pt&&(st=Pt.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),E===n.RGBA){let at=wt?gr:fe.getTransfer(ct);q===n.FLOAT&&(st=n.RGBA32F),q===n.HALF_FLOAT&&(st=n.RGBA16F),q===n.UNSIGNED_BYTE&&(st=at===Se?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Pt&&(st=Pt.RGBA16_EXT),q===n.SHORT&&Pt&&(st=Pt.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(P,E){let q;return P?E===null||E===Ui||E===xs?q=n.DEPTH24_STENCIL8:E===gi?q=n.DEPTH32F_STENCIL8:E===Js&&(q=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ui||E===xs?q=n.DEPTH_COMPONENT24:E===gi?q=n.DEPTH_COMPONENT32F:E===Js&&(q=n.DEPTH_COMPONENT16),q}function T(P,E){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==ni&&P.minFilter!==Ce?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=new WeakRef(P);i.get(P).__ref=E,m.add(E),_.register(P,E,E)}function R(P){let E=i.get(P).__ref;E!==void 0&&(m.delete(E),_.unregister(E))}function L(P){O(P.target)}function k(P){D(P.target)}function O(P){P.removeEventListener("dispose",L),R(P),Y(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",k),R(P),ot(P)}function V(){for(let P of m){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):O(E))}m.clear(),u.clear()}function Y(P){let E=i.get(P);if(E.__webglInit===void 0)return;let q=P.source,pt=d.get(q);if(pt){let ct=pt[E.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&G(P),Object.keys(pt).length===0&&d.delete(q)}i.remove(P)}function G(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let q=P.source,pt=d.get(q);delete pt[E.__cacheKey],a.memory.textures--}function ot(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&O(q),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(E.__webglFramebuffer[ct]))for(let wt=0;wt<E.__webglFramebuffer[ct].length;wt++)n.deleteFramebuffer(E.__webglFramebuffer[ct][wt]);else n.deleteFramebuffer(E.__webglFramebuffer[ct]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ct])}else{if(Array.isArray(E.__webglFramebuffer))for(let ct=0;ct<E.__webglFramebuffer.length;ct++)n.deleteFramebuffer(E.__webglFramebuffer[ct]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ct=0;ct<E.__webglColorRenderbuffer.length;ct++)E.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ct]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let pt=P.textures;for(let ct=0,wt=pt.length;ct<wt;ct++){let Pt=i.get(pt[ct]);Pt.__webglTexture&&(n.deleteTexture(Pt.__webglTexture),a.memory.textures--),i.remove(pt[ct])}i.remove(P)}let X=0;function it(){X=0}function rt(){return X}function Nt(P){X=P}function Xt(){let P=X;return P>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,P}function tt(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function bt(P,E){let q=i.get(P);if(P.isVideoTexture&&Oe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let pt=P.image;if(pt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function yt(P,E){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){gt(q,P,E);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function Bt(P,E){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){gt(q,P,E);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function St(P,E){let q=i.get(P);if(P.version>0&&q.__version!==P.version){Ft(q,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}let N={[Di]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[Fa]:n.MIRRORED_REPEAT},ht={[ni]:n.NEAREST,[tf]:n.NEAREST_MIPMAP_NEAREST,[Ur]:n.NEAREST_MIPMAP_LINEAR,[Ce]:n.LINEAR,[fo]:n.LINEAR_MIPMAP_NEAREST,[si]:n.LINEAR_MIPMAP_LINEAR},$={[rf]:n.NEVER,[Yc]:n.ALWAYS,[af]:n.LESS,[qc]:n.LEQUAL,[of]:n.EQUAL,[Kc]:n.GEQUAL,[lf]:n.GREATER,[cf]:n.NOTEQUAL};function vt(P,E){if(E.type===gi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ce||E.magFilter===fo||E.magFilter===Ur||E.magFilter===si||E.minFilter===Ce||E.minFilter===fo||E.minFilter===Ur||E.minFilter===si)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,N[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,N[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,N[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ht[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ht[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,$[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ni||E.minFilter!==Ur&&E.minFilter!==si||E.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function mt(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",L),C(E));let pt=E.source,ct=d.get(pt);ct===void 0&&(ct={},d.set(pt,ct));let wt=tt(E);if(wt!==P.__cacheKey){ct[wt]===void 0&&(ct[wt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ct[wt].usedTimes++;let Pt=ct[P.__cacheKey];Pt!==void 0&&(ct[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&G(E)),P.__cacheKey=wt,P.__webglTexture=ct[wt].texture}return q}function dt(P,E,q){return Math.floor(Math.floor(P/q)/E)}function nt(P,E,q,pt){let wt=P.updateRanges;if(wt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,q,pt,E.data);else{wt.sort((U,lt)=>U.start-lt.start);let Pt=0;for(let U=1;U<wt.length;U++){let lt=wt[Pt],et=wt[U],Rt=lt.start+lt.count,Mt=dt(et.start,E.width,4),Tt=dt(lt.start,E.width,4);et.start<=Rt+1&&Mt===Tt&&dt(et.start+et.count-1,E.width,4)===Mt?lt.count=Math.max(lt.count,et.start+et.count-lt.start):(++Pt,wt[Pt]=et)}wt.length=Pt+1;let st=e.getParameter(n.UNPACK_ROW_LENGTH),at=e.getParameter(n.UNPACK_SKIP_PIXELS),At=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let U=0,lt=wt.length;U<lt;U++){let et=wt[U],Rt=Math.floor(et.start/4),Mt=Math.ceil(et.count/4),Tt=Rt%E.width,qt=Math.floor(Rt/E.width),oe=Mt,xt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(n.TEXTURE_2D,0,Tt,qt,oe,xt,q,pt,E.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,st),e.pixelStorei(n.UNPACK_SKIP_PIXELS,at),e.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function gt(P,E,q){let pt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pt=n.TEXTURE_3D);let ct=mt(P,E),wt=E.source;e.bindTexture(pt,P.__webglTexture,n.TEXTURE0+q);let Pt=i.get(wt);if(wt.version!==Pt.__version||ct===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let xt=fe.getPrimaries(fe.workingColorSpace),Yt=E.colorSpace===Ri?null:fe.getPrimaries(E.colorSpace),re=E.colorSpace===Ri||xt===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let at=v(E.image,!1,s.maxTextureSize);at=Kt(E,at);let At=r.convert(E.format,E.colorSpace),U=r.convert(E.type),lt=M(E.internalFormat,At,U,E.normalized,E.colorSpace,E.isVideoTexture);vt(pt,E);let et,Rt=E.mipmaps,Mt=E.isVideoTexture!==!0,Tt=Pt.__version===void 0||ct===!0,qt=wt.dataReady,oe=T(E,at);if(E.isDepthTexture)lt=x(E.format===En,E.type),Tt&&(Mt?e.texStorage2D(n.TEXTURE_2D,1,lt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,lt,at.width,at.height,0,At,U,null));else if(E.isDataTexture)if(Rt.length>0){Mt&&Tt&&e.texStorage2D(n.TEXTURE_2D,oe,lt,Rt[0].width,Rt[0].height);for(let xt=0,Yt=Rt.length;xt<Yt;xt++)et=Rt[xt],Mt?qt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,et.width,et.height,At,U,et.data):e.texImage2D(n.TEXTURE_2D,xt,lt,et.width,et.height,0,At,U,et.data);E.generateMipmaps=!1}else Mt?(Tt&&e.texStorage2D(n.TEXTURE_2D,oe,lt,at.width,at.height),qt&&nt(E,at,At,U)):e.texImage2D(n.TEXTURE_2D,0,lt,at.width,at.height,0,At,U,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Mt&&Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,oe,lt,Rt[0].width,Rt[0].height,at.depth);for(let xt=0,Yt=Rt.length;xt<Yt;xt++)if(et=Rt[xt],E.format!==He)if(At!==null)if(Mt){if(qt)if(E.layerUpdates.size>0){let re=th(et.width,et.height,E.format,E.type);for(let Dt of E.layerUpdates){let Ee=et.data.subarray(Dt*re/et.data.BYTES_PER_ELEMENT,(Dt+1)*re/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,Dt,et.width,et.height,1,At,Ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,et.width,et.height,at.depth,At,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,lt,et.width,et.height,at.depth,0,et.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,et.width,et.height,at.depth,At,U,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,lt,et.width,et.height,at.depth,0,At,U,et.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Mt&&Tt&&e.texStorage2D(n.TEXTURE_2D,oe,lt,Rt[0].width,Rt[0].height);for(let xt=0,Yt=Rt.length;xt<Yt;xt++)et=Rt[xt],E.format!==He?At!==null?Mt?qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,et.width,et.height,At,et.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,lt,et.width,et.height,0,et.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?qt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,et.width,et.height,At,U,et.data):e.texImage2D(n.TEXTURE_2D,xt,lt,et.width,et.height,0,At,U,et.data)}else if(E.isDataArrayTexture)if(Mt){if(Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,oe,lt,at.width,at.height,at.depth),qt)if(E.layerUpdates.size>0){let xt=th(at.width,at.height,E.format,E.type);for(let Yt of E.layerUpdates){let re=at.data.subarray(Yt*xt/at.data.BYTES_PER_ELEMENT,(Yt+1)*xt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Yt,at.width,at.height,1,At,U,re)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,At,U,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,lt,at.width,at.height,at.depth,0,At,U,at.data);else if(E.isData3DTexture)Mt?(Tt&&e.texStorage3D(n.TEXTURE_3D,oe,lt,at.width,at.height,at.depth),qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,At,U,at.data)):e.texImage3D(n.TEXTURE_3D,0,lt,at.width,at.height,at.depth,0,At,U,at.data);else if(E.isFramebufferTexture){if(Tt)if(Mt)e.texStorage2D(n.TEXTURE_2D,oe,lt,at.width,at.height);else{let xt=at.width,Yt=at.height;for(let re=0;re<oe;re++)e.texImage2D(n.TEXTURE_2D,re,lt,xt,Yt,0,At,U,null),xt>>=1,Yt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let xt=n.canvas;if(xt.hasAttribute("layoutsubtree")||xt.setAttribute("layoutsubtree","true"),at.parentNode!==xt){xt.appendChild(at),u.add(E),xt.onpaint=Yt=>{let re=Yt.changedElements;for(let Dt of u)re.includes(Dt.image)&&(Dt.needsUpdate=!0)},xt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,at);else{let re=n.RGBA,Dt=n.RGBA,Ee=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,re,Dt,Ee,at)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Mt&&Tt){let xt=Gt(Rt[0]);e.texStorage2D(n.TEXTURE_2D,oe,lt,xt.width,xt.height)}for(let xt=0,Yt=Rt.length;xt<Yt;xt++)et=Rt[xt],Mt?qt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,At,U,et):e.texImage2D(n.TEXTURE_2D,xt,lt,At,U,et);E.generateMipmaps=!1}else if(Mt){if(Tt){let xt=Gt(at);e.texStorage2D(n.TEXTURE_2D,oe,lt,xt.width,xt.height)}qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,U,at)}else e.texImage2D(n.TEXTURE_2D,0,lt,At,U,at);b(E)&&E.mipmapsAutoUpdate===!0&&y(pt),Pt.__version=wt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ft(P,E,q){if(E.image.length!==6)return;let pt=mt(P,E),ct=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let wt=i.get(ct);if(ct.version!==wt.__version||pt===!0){e.activeTexture(n.TEXTURE0+q);let Pt=fe.getPrimaries(fe.workingColorSpace),st=E.colorSpace===Ri?null:fe.getPrimaries(E.colorSpace),at=E.colorSpace===Ri||Pt===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let At=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,lt=[];for(let Dt=0;Dt<6;Dt++)!At&&!U?lt[Dt]=v(E.image[Dt],!0,s.maxCubemapSize):lt[Dt]=U?E.image[Dt].image:E.image[Dt],lt[Dt]=Kt(E,lt[Dt]);let et=lt[0],Rt=r.convert(E.format,E.colorSpace),Mt=r.convert(E.type),Tt=M(E.internalFormat,Rt,Mt,E.normalized,E.colorSpace),qt=E.isVideoTexture!==!0,oe=wt.__version===void 0||pt===!0,xt=ct.dataReady,Yt=T(E,et);vt(n.TEXTURE_CUBE_MAP,E);let re;if(E.isDepthTexture){if(Tt=x(E.format===En,E.type),oe)if(qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Tt,et.width,et.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Tt,et.width,et.height,0,Rt,Mt,null)}else if(At){qt&&oe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,Tt,et.width,et.height);for(let Dt=0;Dt<6;Dt++){re=lt[Dt].mipmaps;for(let Ee=0;Ee<re.length;Ee++){let Qe=re[Ee];E.format!==He?Rt!==null?qt?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ee,0,0,Qe.width,Qe.height,Rt,Qe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ee,Tt,Qe.width,Qe.height,0,Qe.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ee,0,0,Qe.width,Qe.height,Rt,Mt,Qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ee,Tt,Qe.width,Qe.height,0,Rt,Mt,Qe.data)}}}else{if(re=E.mipmaps,qt&&oe){re.length>0&&Yt++;let Dt=Gt(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,Tt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(U){qt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,lt[Dt].width,lt[Dt].height,Rt,Mt,lt[Dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Tt,lt[Dt].width,lt[Dt].height,0,Rt,Mt,lt[Dt].data);for(let Ee=0;Ee<re.length;Ee++){let Dn=re[Ee].image[Dt].image;qt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ee+1,0,0,Dn.width,Dn.height,Rt,Mt,Dn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ee+1,Tt,Dn.width,Dn.height,0,Rt,Mt,Dn.data)}}else{qt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,Rt,Mt,lt[Dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Tt,Rt,Mt,lt[Dt]);for(let Ee=0;Ee<re.length;Ee++){let Qe=re[Ee];qt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ee+1,0,0,Rt,Mt,Qe.image[Dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ee+1,Tt,Rt,Mt,Qe.image[Dt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),wt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Vt(P,E,q,pt,ct,wt){let Pt=r.convert(q.format,q.colorSpace),st=r.convert(q.type),at=M(q.internalFormat,Pt,st,q.normalized,q.colorSpace),At=i.get(E),U=i.get(q);if(U.__renderTarget=E,!At.__hasExternalTextures){let lt=Math.max(1,E.width>>wt),et=Math.max(1,E.height>>wt);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,wt,at,lt,et,E.depth,0,Pt,st,null):e.texImage2D(ct,wt,at,lt,et,0,Pt,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Et(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,ct,U.__webglTexture,0,Ae(E)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,ct,U.__webglTexture,wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(P,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let pt=E.depthTexture,ct=pt&&pt.isDepthTexture?pt.type:null,wt=x(E.stencilBuffer,ct),Pt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Et(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(E),wt,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(E),wt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,wt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,P)}else{let pt=E.textures;for(let ct=0;ct<pt.length;ct++){let wt=pt[ct],Pt=r.convert(wt.format,wt.colorSpace),st=r.convert(wt.type),at=M(wt.internalFormat,Pt,st,wt.normalized,wt.colorSpace);Et(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(E),at,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(E),at,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,at,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(P,E,q){let pt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=i.get(E.depthTexture);ct.__renderTarget=E;let wt=pt?E.depthTexture.image[0]:E.depthTexture.image;(!ct.__webglTexture||wt.width!==E.width||wt.height!==E.height)&&(wt.width=E.width,wt.height=E.height,E.depthTexture.needsUpdate=!0),pt?St(E.depthTexture,0):bt(E.depthTexture,0);let Pt=ct.__webglTexture,st=Ae(E),at=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,At=E.depthTexture.format===En?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Sn)Et(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,at,Pt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,At,at,Pt,0);else if(E.depthTexture.format===En)Et(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,at,Pt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,At,at,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ri(P){let E=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let pt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pt){let ct=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pt.removeEventListener("dispose",ct)};pt.addEventListener("dispose",ct),E.__depthDisposeCallback=ct}E.__boundDepthTexture=pt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let pt=0;pt<6;pt++)_e(E.__webglFramebuffer[pt],P,pt);else P.texture.mipmaps.length>0?_e(E.__webglFramebuffer[0],P,0):_e(E.__webglFramebuffer,P,0);else if(q){E.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[pt]),E.__webglDepthbuffer[pt]===void 0)E.__webglDepthbuffer[pt]=n.createRenderbuffer(),pe(E.__webglDepthbuffer[pt],P,!1);else{let ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,wt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),pe(E.__webglDepthbuffer,P,!1);else{let ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(P,E,q){let pt=i.get(P);E!==void 0&&Vt(pt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ri(P)}function ke(P){let E=P.texture,q=i.get(P),pt=i.get(E);P.addEventListener("dispose",k),C(P);let ct=P.textures,wt=P.isWebGLCubeRenderTarget===!0,Pt=ct.length>1;if(Pt||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=E.version,a.memory.textures++),wt){q.__webglFramebuffer=[];for(let st=0;st<6;st++)if(E.mipmaps.length>0){q.__webglFramebuffer[st]=[];for(let at=0;at<E.mipmaps.length;at++)q.__webglFramebuffer[st][at]=n.createFramebuffer()}else q.__webglFramebuffer[st]=n.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let st=0;st<E.mipmaps.length;st++)q.__webglFramebuffer[st]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let st=0,at=ct.length;st<at;st++){let At=i.get(ct[st]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Et(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let st=0;st<ct.length;st++){let at=ct[st];q.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[st]);let At=r.convert(at.format,at.colorSpace),U=r.convert(at.type),lt=M(at.internalFormat,At,U,at.normalized,at.colorSpace,P.isXRRenderTarget===!0),et=Ae(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,lt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,q.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(wt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),vt(n.TEXTURE_CUBE_MAP,E);for(let st=0;st<6;st++)if(E.mipmaps.length>0)for(let at=0;at<E.mipmaps.length;at++)Vt(q.__webglFramebuffer[st][at],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else Vt(q.__webglFramebuffer[st],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);b(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let st=0,at=ct.length;st<at;st++){let At=ct[st],U=i.get(At),lt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,U.__webglTexture),vt(lt,At),Vt(q.__webglFramebuffer,P,At,n.COLOR_ATTACHMENT0+st,lt,0),b(At)&&y(lt)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,pt.__webglTexture),vt(st,E),E.mipmaps.length>0)for(let at=0;at<E.mipmaps.length;at++)Vt(q.__webglFramebuffer[at],P,E,n.COLOR_ATTACHMENT0,st,at);else Vt(q.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,st,0);b(E)?y(st):E.mipmaps.length>0&&n.texParameteri(st,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ri(P)}function z(P){let E=P.textures;for(let q=0,pt=E.length;q<pt;q++){let ct=E[q];if(b(ct)&&ct.mipmapsAutoUpdate===!0){let wt=w(P),Pt=i.get(ct).__webglTexture;e.bindTexture(wt,Pt),y(wt),e.unbindTexture()}}}let Ge=[];function Me(P){if(P.samples>0){if(Et(P)===!1){let E=P.textures,q=P.width,pt=P.height,ct=n.COLOR_BUFFER_BIT,wt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(P),st=E.length>1;if(st)for(let At=0;At<E.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let At=0;At<E.length;At++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);let U=i.get(E[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,q,pt,0,0,q,pt,ct,n.NEAREST),l===!0&&(Ge.length=0,Ge.push(n.COLOR_ATTACHMENT0+At),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ge.push(wt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let At=0;At<E.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);let U=i.get(E[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ae(P){return Math.min(s.maxSamples,P.samples)}function Et(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Oe(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Kt(P,E){let q=P.colorSpace,pt=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==cs&&q!==Ri&&(fe.getTransfer(q)===Se?(pt!==He||ct!==mi)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",q)),E}function Gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=it,this.getTextureUnits=rt,this.setTextureUnits=Nt,this.setTexture2D=bt,this.setTexture2DArray=yt,this.setTexture3D=Bt,this.setTextureCube=St,this.rebindTextures=$e,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ri,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=Et,this.dispose=V}function Iv(n,t){function e(i,s=Ri){let r,a=fe.getTransfer(s);if(i===mi)return n.UNSIGNED_BYTE;if(i===mo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===go)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bc)return n.BYTE;if(i===zc)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===po)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===vi)return n.HALF_FLOAT;if(i===Vc)return n.ALPHA;if(i===Wc)return n.RGB;if(i===He)return n.RGBA;if(i===Sn)return n.DEPTH_COMPONENT;if(i===En)return n.DEPTH_STENCIL;if(i===Xc)return n.RED;if(i===vo)return n.RED_INTEGER;if(i===Kn)return n.RG;if(i===xo)return n.RG_INTEGER;if(i===yo)return n.RGBA_INTEGER;if(i===Fr||i===Or||i===Br||i===zr)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_o||i===bo||i===Mo||i===So)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wo||i===To||i===Eo||i===Ao||i===Ro||i===Hr||i===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wo||i===To)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Eo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ao)return r.COMPRESSED_R11_EAC;if(i===Ro)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Hr)return r.COMPRESSED_RG11_EAC;if(i===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Po||i===Io||i===Lo||i===Do||i===ko||i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===zo||i===Ho||i===Go||i===Vo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Po)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Io)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Do)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ko)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===No)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ho)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Go)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wo||i===Xo||i===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wo)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ko||i===Yo||i===Gr||i===$o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dv=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ne({vertexShader:Lv,fragmentShader:Dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends on{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new ph,g={},v=e.getContextAttributes(),b=null,y=null,w=[],M=[],x=new Qt,T=null,C=null,R=new ii;R.viewport=new ce;let L=new ii;L.viewport=new ce;let k=[R,L],O=new oo,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let bt=w[tt];return bt===void 0&&(bt=new Vs,w[tt]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(tt){let bt=w[tt];return bt===void 0&&(bt=new Vs,w[tt]=bt),bt.getGripSpace()},this.getHand=function(tt){let bt=w[tt];return bt===void 0&&(bt=new Vs,w[tt]=bt),bt.getHandSpace()};function Y(tt){let bt=M.indexOf(tt.inputSource);if(bt===-1)return;let yt=w[bt];yt!==void 0&&(yt.update(tt.inputSource,tt.frame,c||a),yt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function G(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ot);for(let tt=0;tt<w.length;tt++){let bt=M[tt];bt!==null&&(M[tt]=null,w[tt].disconnect(bt))}D=null,V=null,p.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(b),d=null,f=null,u=null,s=null,y=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),C!==null){let tt=C.camera;tt.fov=C.fov,tt.zoom=C.zoom,tt.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ot),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Bt=null,St=null;v.depth&&(St=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?En:Sn,Bt=v.stencil?xs:Ui);let N={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(N),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Si(f.textureWidth,f.textureHeight,{format:He,type:mi,depthTexture:new en(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Si(d.framebufferWidth,d.framebufferHeight,{format:He,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ot(tt){for(let bt=0;bt<tt.removed.length;bt++){let yt=tt.removed[bt],Bt=M.indexOf(yt);Bt>=0&&(M[Bt]=null,w[Bt].disconnect(yt))}for(let bt=0;bt<tt.added.length;bt++){let yt=tt.added[bt],Bt=M.indexOf(yt);if(Bt===-1){for(let N=0;N<w.length;N++)if(N>=M.length){M.push(yt),Bt=N;break}else if(M[N]===null){M[N]=yt,Bt=N;break}if(Bt===-1)break}let St=w[Bt];St&&St.connect(yt)}}function X(tt,bt){bt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(bt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let bt=tt.near,yt=tt.far;p.texture!==null&&(p.depthNear>0&&(bt=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),O.near=L.near=R.near=bt,O.far=L.far=R.far=yt,(D!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,V=O.far),O.layers.mask=tt.layers.mask|6,R.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let Bt=tt.parent,St=O.cameras;X(O,Bt);for(let N=0;N<St.length;N++)X(St[N],Bt);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&tt.isPerspectiveCamera&&(C={camera:tt,fov:tt.fov,zoom:tt.zoom}),it(tt,O,Bt)};function it(tt,bt,yt){yt===null?tt.matrix.copy(bt.matrixWorld):(tt.matrix.copy(yt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(bt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(bt.projectionMatrix),tt.projectionMatrixInverse.copy(bt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ba*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(tt){return g[tt]};let rt=null;function Nt(tt,bt){if(h=bt.getViewerPose(c||a),m=bt,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Bt=!1;yt.length!==O.cameras.length&&(O.cameras.length=0,Bt=!0);for(let $=0;$<yt.length;$++){let vt=yt[$],mt=null;if(d!==null)mt=d.getViewport(vt);else{let nt=u.getViewSubImage(f,vt);mt=nt.viewport,$===0&&(t.setRenderTargetTextures(y,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(y))}let dt=k[$];dt===void 0&&(dt=new ii,dt.layers.enable($),dt.viewport=new ce,k[$]=dt),dt.matrix.fromArray(vt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(vt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(mt.x,mt.y,mt.width,mt.height),$===0&&(O.matrix.copy(dt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Bt===!0&&O.cameras.push(dt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let $=u.getDepthInformation(yt[0]);$&&$.isValid&&$.texture&&p.init($,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let $=0;$<yt.length;$++){let vt=yt[$].camera;if(vt){let mt=g[vt];mt||(mt=new Cr,g[vt]=mt);let dt=u.getCameraImage(vt);mt.sourceTexture=dt}}}}for(let yt=0;yt<w.length;yt++){let Bt=M[yt],St=w[yt];Bt!==null&&St!==void 0&&St.update(Bt,bt,c||a)}rt&&rt(tt,bt),bt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:bt}),m=null}let Xt=new Gf;Xt.setAnimationLoop(Nt),this.setAnimationLoop=function(tt){rt=tt},this.dispose=function(){}}},kv=new se,jf=new te;jf.set(-1,0,0,0,1,0,0,0,1);function Nv(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Jc(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===oi&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===oi&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,y=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=b*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===oi&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uv(n,t,e,i){let s={},r={};function a(v,b){let y=b.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,b){let y=s[v.id];y===void 0&&(m(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let w=b.program;i.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let b=n.createBuffer(),y=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,x=y.length;M<x;M++){let T=y[M];if(Array.isArray(T))for(let C=0,R=T.length;C<R;C++)h(T[C],M,C,w);else h(T,M,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,y,w){if(f(v,b,y,w)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let C=0;C<x.length;C++){let R=x[C],L=_(R,!0);u(R,v.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function u(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function f(v,b,y,w){let M=v.value,x=b+"_"+y;if(Array.isArray(M)){w[x]===void 0&&(w[x]=[]);let T=w[x],C=!1;for(let R=0;R<M.length;R++)d(M[R],T,R)===!0&&(C=!0);return C}return d(M,w,x)}function d(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let w=b[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let b=v.uniforms,y=0,w=16;for(let x=0,T=b.length;x<T;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,L=C.length;R<L;R++){let k=C[R],O=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(b[x])||Array.isArray(k.value),V=y;for(let G=0,ot=O.length;G<ot;G++){let X=O[G],it=_(X,D),rt=y%w,Nt=rt%it.boundary,Xt=rt+Nt;y+=Nt,Xt!==0&&w-Xt<it.storage&&(y+=w-Xt),G===0&&(V=y),y+=it.storage}let Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((y-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}let M=y%w;return M>0&&(y+=w-M),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let b=v.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hn=null;function Ov(){return hn===null&&(hn=new Ai(Fv,16,16,Kn,vi),hn.name="DFG_LUT",hn.minFilter=Ce,hn.magFilter=Ce,hn.wrapS=Ei,hn.wrapT=Ei,hn.generateMipmaps=!1,hn.needsUpdate=!0),hn}var el=class{constructor(t={}){let{canvas:e=hf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=mi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let _=d,p=new Set([yo,xo,vo]),g=new Set([mi,Ui,Js,xs,mo,go]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,M=null,x=[],T=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,k=null,O=null,D=null,V=null;this._outputColorSpace=Mi;let Y=0,G=0,ot=null,X=-1,it=null,rt=new ce,Nt=new ce,Xt=null,tt=new ee(0),bt=0,yt=e.width,Bt=e.height,St=1,N=null,ht=null,$=new ce(0,0,yt,Bt),vt=new ce(0,0,yt,Bt),mt=!1,dt=new cn,nt=new qa,gt=!1,Ft=!1,Vt=new se,pe=new W,_e=new ce,ri={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function ke(){return ot===null?St:1}let z=i;function Ge(A,F){return e.getContext(A,F)}let Me,Ae,Et,Oe,Kt,Gt,P,E,q,pt,ct,wt,Pt,st,at,At,U,lt,et,Rt,Mt,Tt,qt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),z===null){let F="webgl2";if(z=Ge(F,A),z===null)throw Ge(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(A){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),jt("WebGLRenderer: "+A.message),A}function oe(){Me=new $g(z),Me.init(),Mt=new Iv(z,Me),Ae=new Og(z,Me,t,Mt),Et=new Cv(z,Me),Ae.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),O=z.createFramebuffer(),D=z.createFramebuffer(),V=z.createFramebuffer(),Oe=new jg(z),Kt=new mv,Gt=new Pv(z,Me,Et,Kt,Ae,Mt,Oe),P=new Yg(R),E=new tm(z),Tt=new Ug(z,E),q=new Zg(z,E,Oe,Tt),pt=new t1(z,q,E,Tt,Oe),lt=new Qg(z,Ae,Gt),at=new Bg(Kt),ct=new pv(R,P,Me,Ae,Tt,at),wt=new Nv(R,Kt),Pt=new vv,st=new Sv(Me),U=new Ng(R,P,Et,pt,m,l),At=new Rv(R,pt,Ae),qt=new Uv(z,Oe,Ae,Et),et=new Fg(z,Me,Oe),Rt=new Jg(z,Me,Oe),Oe.programs=ct.programs,R.capabilities=Ae,R.extensions=Me,R.properties=Kt,R.renderLists=Pt,R.shadowMap=At,R.state=Et,R.info=Oe}_!==mi&&(C=new i1(_,e.width,e.height,o,s,r));let xt=new mh(R,z);this.xr=xt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(A){A!==void 0&&(St=A,this.setSize(yt,Bt,!1))},this.getSize=function(A){return A.set(yt,Bt)},this.setSize=function(A,F,j=!0){if(xt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=A,Bt=F,e.width=Math.floor(A*St),e.height=Math.floor(F*St),j===!0&&(e.style.width=A+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(yt*St,Bt*St).floor()},this.setDrawingBufferSize=function(A,F,j){yt=A,Bt=F,St=j,e.width=Math.floor(A*j),e.height=Math.floor(F*j),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(_===mi){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy($)},this.setViewport=function(A,F,j,K){A.isVector4?$.set(A.x,A.y,A.z,A.w):$.set(A,F,j,K),Et.viewport(rt.copy($).multiplyScalar(ke()).round())},this.getScissor=function(A){return A.copy(vt)},this.setScissor=function(A,F,j,K){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,F,j,K),Et.scissor(Nt.copy(vt).multiplyScalar(ke()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(A){Et.setScissorTest(mt=A)},this.setOpaqueSort=function(A){N=A},this.setTransparentSort=function(A){ht=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,j=!0){let K=0;if(A){let Z=!1;if(ot!==null){let It=ot.texture.format;Z=p.has(It)}if(Z){let It=ot.texture.type,Ot=g.has(It),Ct=U.getClearColor(),Ut=U.getClearAlpha(),Wt=Ct.r,ne=Ct.g,he=Ct.b;Ot?(v[0]=Wt,v[1]=ne,v[2]=he,v[3]=Ut,z.clearBufferuiv(z.COLOR,0,v)):(b[0]=Wt,b[1]=ne,b[2]=he,b[3]=Ut,z.clearBufferiv(z.COLOR,0,b))}else K|=z.COLOR_BUFFER_BIT}F&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),U.dispose(),Pt.dispose(),st.dispose(),Gt.dispose(),Kt.dispose(),P.dispose(),pt.dispose(),q.dispose(),Tt.dispose(),qt.dispose(),ct.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Kh),xt.removeEventListener("sessionend",Yh),is.stop()};function Yt(A){A.preventDefault(),xr("WebGLRenderer: Context Lost."),L=!0}function re(){xr("WebGLRenderer: Context Restored."),L=!1;let A=Oe.autoReset,F=At.enabled,j=At.autoUpdate,K=At.needsUpdate,Z=At.type;oe(),Oe.autoReset=A,At.enabled=F,At.autoUpdate=j,At.needsUpdate=K,At.type=Z}function Dt(A){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ee(A){let F=A.target;F.removeEventListener("dispose",Ee),Qe(F)}function Qe(A){Dn(A),Kt.remove(A)}function Dn(A){let F=Kt.get(A).programs;F!==void 0&&(F.forEach(function(j){ct.releaseProgram(j)}),A.isShaderMaterial&&ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,j,K,Z,It){F===null&&(F=ri);let Ot=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ct=hp(A,F,j,K,Z);Et.setMaterial(K,Ot);let Ut=j.index,Wt=1;if(K.wireframe===!0){if(Ut=q.getWireframeAttribute(j),Ut===void 0)return;Wt=2}let ne=j.drawRange,he=j.attributes.position,zt=ne.start*Wt,ue=(ne.start+ne.count)*Wt;It!==null&&(zt=Math.max(zt,It.start*Wt),ue=Math.min(ue,(It.start+It.count)*Wt)),Ut!==null?(zt=Math.max(zt,0),ue=Math.min(ue,Ut.count)):he!=null&&(zt=Math.max(zt,0),ue=Math.min(ue,he.count));let We=ue-zt;if(We<0||We===1/0)return;Tt.setup(Z,K,Ct,j,Ut);let Pe,Re=et;if(Ut!==null&&(Pe=E.get(Ut),Re=Rt,Re.setIndex(Pe)),Z.isMesh)K.wireframe===!0?(Et.setLineWidth(K.wireframeLinewidth*ke()),Re.setMode(z.LINES)):Re.setMode(z.TRIANGLES);else if(Z.isLine){let hi=K.linewidth;hi===void 0&&(hi=1),Et.setLineWidth(hi*ke()),Z.isLineSegments?Re.setMode(z.LINES):Z.isLineLoop?Re.setMode(z.LINE_LOOP):Re.setMode(z.LINE_STRIP)}else Z.isPoints?Re.setMode(z.POINTS):Z.isSprite&&Re.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Re.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let hi=Z._multiDrawStarts,Ht=Z._multiDrawCounts,_i=Z._multiDrawCount,be=Ut?E.get(Ut).bytesPerElement:1,ns=Kt.get(K).currentProgram.getUniforms();for(let ui=0;ui<_i;ui++)ns.setValue(z,"_gl_DrawID",ui),Re.render(hi[ui]/be,Ht[ui])}else if(Z.isInstancedMesh)Re.renderInstances(zt,We,Z.count);else if(j.isInstancedBufferGeometry){let hi=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ht=Math.min(j.instanceCount,hi);Re.renderInstances(zt,We,Ht)}else Re.render(zt,We)};function qh(A,F,j,K){k!==null&&A.isNodeMaterial&&k.setObject(K,A),gt===!0&&at.setState(A,j,!1),A.transparent===!0&&A.side===Ue&&A.forceSinglePass===!1?(A.side=oi,A.needsUpdate=!0,lr(A,F,K),A.side=Ni,A.needsUpdate=!0,lr(A,F,K),A.side=Ue):lr(A,F,K)}this.compile=function(A,F,j=null){j===null&&(j=A),k!==null&&k.renderStart(A,F,j),M=st.get(j),M.init(F),T.push(M),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),A!==j&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),Ft=this.localClippingEnabled,gt=at.init(this.clippingPlanes,Ft),gt===!0&&at.setGlobalState(this.clippingPlanes,F),k!==null&&At.render(M.state.shadowsArray,j,F);let K=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let It=Z.material;if(It)if(Array.isArray(It))for(let Ot=0;Ot<It.length;Ot++){let Ct=It[Ot];qh(Ct,j,F,Z),K.add(Ct)}else qh(It,j,F,Z),K.add(It)}),M=T.pop(),k!==null&&k.renderEnd(),K},this.compileAsync=function(A,F,j=null){let K=this.compile(A,F,j);return new Promise(Z=>{function It(){if(K.forEach(function(Ot){let Ut=Kt.get(Ot).currentProgram;(Ut===void 0||Ut.isReady())&&K.delete(Ot)}),K.size===0){Z(A);return}setTimeout(It,10)}Me.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ql=null;function lp(A){ql&&ql(A)}function Kh(){is.stop()}function Yh(){is.start()}let is=new Gf;is.setAnimationLoop(lp),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(A){ql=A,xt.setAnimationLoop(A),A===null?is.stop():is.start()},xt.addEventListener("sessionstart",Kh),xt.addEventListener("sessionend",Yh),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(A,F);let j=xt.enabled===!0&&xt.isPresenting===!0,K=C!==null&&(ot===null||j)&&C.begin(R,ot);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(F),F=xt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,ot),M=st.get(A,T.length),M.init(F),M.state.textureUnits=Gt.getTextureUnits(),T.push(M),Vt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?nt.setFromArrayCamera(F):dt.setFromProjectionMatrix(Vt,Hi,F.reversedDepth),Ft=this.localClippingEnabled,gt=at.init(this.clippingPlanes,Ft),w=Pt.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Ot=R.xr.getDepthSensingMesh();Ot!==null&&Kl(Ot,F,-1/0,R.sortObjects)}Kl(A,F,0,R.sortObjects),w.finish(),k!==null&&k.updateLights(M.state.lightsArray),R.sortObjects===!0&&w.sort(N,ht),$e=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,$e&&U.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),gt===!0&&at.beginShadows();let Z=M.state.shadowsArray;if(At.render(Z,A,F),gt===!0&&at.endShadows(),(K&&C.hasRenderPass())===!1){let Ot=w.opaque,Ct=w.transmissive;if(M.setupLights(),F.isArrayCamera){let Ut=F.cameras;if(Ct.length>0)for(let Wt=0,ne=Ut.length;Wt<ne;Wt++){let he=Ut[Wt];Zh(Ot,Ct,A,he)}$e&&U.render(A);for(let Wt=0,ne=Ut.length;Wt<ne;Wt++){let he=Ut[Wt];$h(w,A,he,he.viewport)}}else Ct.length>0&&Zh(Ot,Ct,A,F),$e&&U.render(A),$h(w,A,F)}ot!==null&&G===0&&(Gt.updateMultisampleRenderTarget(ot),Gt.updateRenderTargetMipmap(ot)),K&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),Tt.resetDefaultState(),X=-1,it=null,T.pop(),T.length>0?(M=T[T.length-1],Gt.setTextureUnits(M.state.textureUnits),gt===!0&&at.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,k!==null&&k.renderEnd()};function Kl(A,F,j,K){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Ot=F.isArrayCamera?nt:dt;if(!A.frustumCulled||A.intersectsFrustum(Ot)){K&&_e.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Vt);let Ct=pt.update(A),Ut=A.material;Ut.visible&&w.push(A,Ct,Ut,j,_e.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Ot=F.isArrayCamera?nt:dt;if(!A.frustumCulled||A.intersectsFrustum(Ot)){let Ct=pt.update(A),Ut=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),_e.copy(A.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),_e.copy(Ct.boundingSphere.center)),_e.applyMatrix4(A.matrixWorld).applyMatrix4(Vt)),Array.isArray(Ut)){let Wt=Ct.groups;for(let ne=0,he=Wt.length;ne<he;ne++){let zt=Wt[ne],ue=Ut[zt.materialIndex];ue&&ue.visible&&w.push(A,Ct,ue,j,_e.z,zt,F)}}else Ut.visible&&w.push(A,Ct,Ut,j,_e.z,null,F)}}}let It=A.children;for(let Ot=0,Ct=It.length;Ot<Ct;Ot++)Kl(It[Ot],F,j,K)}function $h(A,F,j,K){let{opaque:Z,transmissive:It,transparent:Ot}=A;M.setupLightsView(j),gt===!0&&at.setGlobalState(R.clippingPlanes,j),K&&Et.viewport(rt.copy(K)),Z.length>0&&ra(Z,F,j),It.length>0&&ra(It,F,j),Ot.length>0&&ra(Ot,F,j),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Zh(A,F,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[K.id]===void 0){let zt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[K.id]=new Si(1,1,{generateMipmaps:!0,type:zt?vi:mi,minFilter:si,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let It=M.state.transmissionRenderTarget[K.id],Ot=K.viewport||rt;It.setSize(Ot.z*R.transmissionResolutionScale,Ot.w*R.transmissionResolutionScale);let Ct=R.getRenderTarget(),Ut=R.getActiveCubeFace(),Wt=R.getActiveMipmapLevel();R.setRenderTarget(It),R.getClearColor(tt),bt=R.getClearAlpha(),bt<1&&R.setClearColor(16777215,.5),R.clear(),$e&&U.render(j);let ne=R.toneMapping;R.toneMapping=Vi;let he=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),M.setupLightsView(K),gt===!0&&at.setGlobalState(R.clippingPlanes,K),ra(A,j,K),Gt.updateMultisampleRenderTarget(It),Gt.updateRenderTargetMipmap(It),Me.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ue=0,We=F.length;ue<We;ue++){let Pe=F[ue],{object:Re,geometry:hi,material:Ht,group:_i}=Pe;if(Ht.side===Ue&&Re.layers.test(K.layers)){let be=Ht.side;Ht.side=oi,Ht.needsUpdate=!0,Jh(Re,j,K,hi,Ht,_i),Ht.side=be,Ht.needsUpdate=!0,zt=!0}}zt===!0&&(Gt.updateMultisampleRenderTarget(It),Gt.updateRenderTargetMipmap(It))}R.setRenderTarget(Ct,Ut,Wt),R.setClearColor(tt,bt),he!==void 0&&(K.viewport=he),R.toneMapping=ne}function ra(A,F,j){let K=F.isScene===!0?F.overrideMaterial:null;for(let Z=0,It=A.length;Z<It;Z++){let Ot=A[Z],{object:Ct,geometry:Ut,group:Wt}=Ot,ne=Ot.material;ne.allowOverride===!0&&K!==null&&(ne=K),Ct.layers.test(j.layers)&&Jh(Ct,F,j,Ut,ne,Wt)}}function Jh(A,F,j,K,Z,It){k!==null&&Z.isNodeMaterial&&k.setObject(A,Z),A.onBeforeRender(R,F,j,K,Z,It),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,F,j,K,A,It),Z.transparent===!0&&Z.side===Ue&&Z.forceSinglePass===!1?(Z.side=oi,Z.needsUpdate=!0,R.renderBufferDirect(j,F,K,Z,A,It),Z.side=Ni,Z.needsUpdate=!0,R.renderBufferDirect(j,F,K,Z,A,It),Z.side=Ue):R.renderBufferDirect(j,F,K,Z,A,It),A.onAfterRender(R,F,j,K,Z,It)}function jh(A){let F=0;for(let j of A)j.texture!==null&&F++;return F}function lr(A,F,j){F.isScene!==!0&&(F=ri);let K=Kt.get(A),Z=M.state.lights,It=M.state.shadowsArray,Ot=Z.state.version,Ct=ct.getParameters(A,Z.state,It,F,j,M.state.lightProbeGridArray),Ut=ct.getProgramCacheKey(Ct),Wt=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,K.fog=F.fog;let ne=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=P.get(A.envMap||K.environment,ne),K.envMapRotation=K.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",Ee),Wt=new Map,K.programs=Wt,K.programVariants=new Map);let he=Wt.get(Ut);if(he!==void 0){if(K.currentProgram===he&&K.lightsStateVersion===Ot)return tu(A,Ct),he}else Ct.uniforms=ct.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,j,Ct),A.onBeforeCompile(Ct,R),he=ct.acquireProgram(Ct,Ut),Wt.set(Ut,he),K.uniforms=Ct.uniforms;let zt=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(zt.clippingPlanes=at.uniform),tu(A,Ct),K.needsLights=fp(A),K.lightsStateVersion=Ot,K.needsLights&&(zt.ambientLightColor.value=Z.state.ambient,zt.lightProbe.value=Z.state.probe,zt.sunLights.value=Z.state.sun,zt.sunLightShadows.value=Z.state.sunShadow,zt.directionalLights.value=Z.state.directional,zt.directionalLightShadows.value=Z.state.directionalShadow,zt.spotLights.value=Z.state.spot,zt.spotLightShadows.value=Z.state.spotShadow,zt.rectAreaLights.value=Z.state.rectArea,zt.ltc_1.value=Z.state.rectAreaLTC1,zt.ltc_2.value=Z.state.rectAreaLTC2,zt.pointLights.value=Z.state.point,zt.pointLightShadows.value=Z.state.pointShadow,zt.hemisphereLights.value=Z.state.hemi,zt.sunShadowMatrix.value=Z.state.sunShadowMatrix,zt.sunShadowCascade.value=Z.state.sunShadowCascade,zt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,zt.spotLightMatrix.value=Z.state.spotLightMatrix,zt.spotLightMap.value=Z.state.spotLightMap,zt.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.numLightProbeGrids=jh(M.state.lightProbeGridArray),K.currentProgram=he,K.uniformsList=null,he}function cp(A,F,j,K,Z){let It=Kt.get(A),Ot=It.currentProgram.id+","+K+","+Z,Ct=It.programVariants.get(Ot);return Ct===void 0?(Ct=lr(A,F,j),It.programVariants.set(Ot,Ct)):(It.currentProgram=Ct,It.uniformsList=null,It.outputColorSpace=K,It.toneMapping=Z),Ct}function Qh(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Qs.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function tu(A,F){let j=Kt.get(A);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function hp(A,F,j,K,Z){F.isScene!==!0&&(F=ri),Gt.resetTextureUnits();let It=F.fog,Ot=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?F.environment:null,Ct=ot===null?R.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:fe.workingColorSpace,Ut=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Wt=P.get(K.envMap||Ot,Ut),ne=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,he=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),zt=!!j.morphAttributes.position,ue=!!j.morphAttributes.normal,We=!!j.morphAttributes.color,Pe=Vi;K.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Pe=R.toneMapping);let Re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,hi=Re!==void 0?Re.length:0,Ht=Kt.get(K),_i=M.state.lights;if(gt===!0&&(Ft===!0||A!==it)){let Be=A===it&&K.id===X;at.setState(K,A,Be)}let be=!1,ns=!1;K.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==_i.state.version||Z.isBatchedMesh&&Ht.batching===!1||!Z.isBatchedMesh&&Ht.batching===!0||Z.isBatchedMesh&&Ht.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ht.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ht.instancing===!1||!Z.isInstancedMesh&&Ht.instancing===!0||Z.isSkinnedMesh&&Ht.skinning===!1||!Z.isSkinnedMesh&&Ht.skinning===!0||Z.isInstancedMesh&&Ht.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ht.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ht.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ht.instancingMorph===!1&&Z.morphTexture!==null||Ht.envMap!==Wt||K.fog===!0&&Ht.fog!==It||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==at.numPlanes||Ht.numIntersection!==at.numIntersection)||Ht.vertexAlphas!==ne||Ht.vertexTangents!==he||Ht.morphTargets!==zt||Ht.morphNormals!==ue||Ht.morphColors!==We||Ht.morphTargetsCount!==hi||Ht.numLightProbeGrids!==jh(M.state.lightProbeGridArray)?be=!0:(Ht.outputColorSpace!==Ct||Ht.toneMapping!==Pe)&&(ns=!0):(be=!0,Ht.__version=K.version);let ui=Ht.currentProgram;(be===!0||ns===!0)&&(ui=ns===!0?cp(K,F,Z,Ct,Pe):lr(K,F,Z),k&&K.isNodeMaterial&&k.onUpdateProgram(K,ui,Ht));let aa=!1,kn=!1,ss=!1,me=ui.getUniforms(),ai=Ht.uniforms;if(Et.useProgram(ui.program)&&(aa=!0,kn=!0,ss=!0),K.id!==X&&(X=K.id,kn=!0),aa||it!==A){Et.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),me.setValue(z,"projectionMatrix",A.projectionMatrix),me.setValue(z,"viewMatrix",A.matrixWorldInverse);let ti=me.map.cameraPosition;ti!==void 0&&ti.setValue(z,pe.setFromMatrixPosition(A.matrixWorld)),Ae.logarithmicDepthBuffer&&me.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&me.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),it!==A&&(it=A,kn=!0,ss=!0)}if(Ht.needsLights&&(_i.state.sunShadowMap.length>0&&me.setValue(z,"sunShadowMap",_i.state.sunShadowMap,Gt),_i.state.directionalShadowMap.length>0&&me.setValue(z,"directionalShadowMap",_i.state.directionalShadowMap,Gt),_i.state.spotShadowMap.length>0&&me.setValue(z,"spotShadowMap",_i.state.spotShadowMap,Gt),_i.state.pointShadowMap.length>0&&me.setValue(z,"pointShadowMap",_i.state.pointShadowMap,Gt)),Z.isSkinnedMesh){me.setOptional(z,Z,"bindMatrix"),me.setOptional(z,Z,"bindMatrixInverse");let Be=Z.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),me.setValue(z,"boneTexture",Be.boneTexture,Gt))}Z.isBatchedMesh&&(me.setOptional(z,Z,"batchingTexture"),me.setValue(z,"batchingTexture",Z._matricesTexture,Gt),me.setOptional(z,Z,"batchingIdTexture"),me.setValue(z,"batchingIdTexture",Z._indirectTexture,Gt),me.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&me.setValue(z,"batchingColorTexture",Z._colorsTexture,Gt));let Ki=j.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&lt.update(Z,j,ui),(kn||Ht.receiveShadow!==Z.receiveShadow)&&(Ht.receiveShadow=Z.receiveShadow,me.setValue(z,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&F.environment!==null&&(ai.envMapIntensity.value=F.environmentIntensity),ai.dfgLUT!==void 0&&(ai.dfgLUT.value=Ov()),kn){if(me.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ht.needsLights&&up(ai,ss),It&&K.fog===!0&&wt.refreshFogUniforms(ai,It),wt.refreshMaterialUniforms(ai,K,St,Bt,M.state.transmissionRenderTarget[A.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Be=y,ti=0;for(let mn of M.state.lightProbeGridArray)mn.texture!==null&&(Be.textures[ti]=mn.texture,Be.min[ti]=mn.boundingBox.min,Be.max[ti]=mn.boundingBox.max,Be.resolution[ti]=mn.resolution,ti++);for(let mn in Be)Be[mn].length=ti;ai.probesSH.value=Be.textures,ai.probesMin.value=Be.min,ai.probesMax.value=Be.max,ai.probesResolution.value=Be.resolution}Qs.upload(z,Qh(Ht),ai,Gt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Qs.upload(z,Qh(Ht),ai,Gt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&me.setValue(z,"center",Z.center),me.setValue(z,"modelViewMatrix",Z.modelViewMatrix),me.setValue(z,"normalMatrix",Z.normalMatrix),me.setValue(z,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){let Be=K.uniformsGroups;for(let ti=0,mn=Be.length;ti<mn;ti++){let iu=Be[ti];qt.update(iu,ui),qt.bind(iu,ui)}}return ui}function up(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function fp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(A,F,j){let K=Kt.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Kt.get(A.texture).__webglTexture=F,Kt.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let j=Kt.get(A);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,j=0){ot=A,Y=F,G=j;let K=null,Z=!1,It=!1;if(A){let Ct=Kt.get(A);if(Ct.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(z.FRAMEBUFFER,Ct.__webglFramebuffer),rt.copy(A.viewport),Nt.copy(A.scissor),Xt=A.scissorTest,Et.viewport(rt),Et.scissor(Nt),Et.setScissorTest(Xt),X=-1;return}else if(Ct.__webglFramebuffer===void 0)Gt.setupRenderTarget(A);else if(Ct.__hasExternalTextures)Gt.rebindTextures(A,Kt.get(A.texture).__webglTexture,Kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ne=A.depthTexture;if(Ct.__boundDepthTexture!==ne){if(ne!==null&&Kt.has(ne)&&(A.width!==ne.image.width||A.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(A)}}let Ut=A.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(It=!0);let Wt=Kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Wt[F])?K=Wt[F][j]:K=Wt[F],Z=!0):A.samples>0&&Gt.useMultisampledRTT(A)===!1?K=Kt.get(A).__webglMultisampledFramebuffer:Array.isArray(Wt)?K=Wt[j]:K=Wt,rt.copy(A.viewport),Nt.copy(A.scissor),Xt=A.scissorTest}else rt.copy($).multiplyScalar(St).floor(),Nt.copy(vt).multiplyScalar(St).floor(),Xt=mt;if(j!==0&&(K=O),Et.bindFramebuffer(z.FRAMEBUFFER,K)&&Et.drawBuffers(A,K),Et.viewport(rt),Et.scissor(Nt),Et.setScissorTest(Xt),Z){let Ct=Kt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ct.__webglTexture,j)}else if(It){let Ct=F;for(let Ut=0;Ut<A.textures.length;Ut++){let Wt=Kt.get(A.textures[Ut]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ut,Wt.__webglTexture,j,Ct)}}else if(A!==null&&j!==0){let Ct=Kt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ct.__webglTexture,j)}X=-1};function eu(A){let F=Kt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Ae.textureFormatReadable(A.format),F.__typeReadable=Ae.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,j,K,Z,It,Ot,Ct=0){if(!(A&&A.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ut=Ut[Ot],Array.isArray(Ut)&&(Ut=Ut[0])),Ut){Et.bindFramebuffer(z.FRAMEBUFFER,Ut);try{let Wt=A.textures[Ct],ne=Wt.format,he=Wt.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ct);let zt=eu(Wt);if(zt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-K&&j>=0&&j<=A.height-Z&&z.readPixels(F,j,K,Z,Mt.convert(ne),Mt.convert(he),It)}finally{let Wt=ot!==null?Kt.get(ot).__webglFramebuffer:null;Et.bindFramebuffer(z.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,F,j,K,Z,It,Ot,Ct=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ut=Ut[Ot],Array.isArray(Ut)&&(Ut=Ut[0])),Ut)if(F>=0&&F<=A.width-K&&j>=0&&j<=A.height-Z){Et.bindFramebuffer(z.FRAMEBUFFER,Ut);let Wt=A.textures[Ct],ne=Wt.format,he=Wt.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ct);let zt=eu(Wt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ue),z.bufferData(z.PIXEL_PACK_BUFFER,It.byteLength,z.STREAM_READ),z.readPixels(F,j,K,Z,Mt.convert(ne),Mt.convert(he),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let We=ot!==null?Kt.get(ot).__webglFramebuffer:null;Et.bindFramebuffer(z.FRAMEBUFFER,We);let Pe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ff(z,Pe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ue),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,It),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ue),z.deleteSync(Pe),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,j=0){let K=Math.pow(2,-j),Z=Math.floor(A.image.width*K),It=Math.floor(A.image.height*K),Ot=F!==null?F.x:0,Ct=F!==null?F.y:0;Gt.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Ot,Ct,Z,It),Et.unbindTexture()},this.copyTextureToTexture=function(A,F,j=null,K=null,Z=0,It=0){let Ot,Ct,Ut,Wt,ne,he,zt,ue,We,Pe=A.isCompressedTexture?A.mipmaps[It]:A.image;if(j!==null)Ot=j.max.x-j.min.x,Ct=j.max.y-j.min.y,Ut=j.isBox3?j.max.z-j.min.z:1,Wt=j.min.x,ne=j.min.y,he=j.isBox3?j.min.z:0;else{let me=Math.pow(2,-Z);Ot=Math.floor(Pe.width*me),Ct=Math.floor(Pe.height*me),A.isDataArrayTexture?Ut=Pe.depth:A.isData3DTexture?Ut=Math.floor(Pe.depth*me):Ut=1,Wt=0,ne=0,he=0}K!==null?(zt=K.x,ue=K.y,We=K.z):(zt=0,ue=0,We=0);let Re=Mt.convert(F.format),hi=Mt.convert(F.type),Ht;F.isData3DTexture?(Gt.setTexture3D(F,0),Ht=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),Ht=z.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),Ht=z.TEXTURE_2D),Et.activeTexture(z.TEXTURE0),Et.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),Et.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Et.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let _i=Et.getParameter(z.UNPACK_ROW_LENGTH),be=Et.getParameter(z.UNPACK_IMAGE_HEIGHT),ns=Et.getParameter(z.UNPACK_SKIP_PIXELS),ui=Et.getParameter(z.UNPACK_SKIP_ROWS),aa=Et.getParameter(z.UNPACK_SKIP_IMAGES);Et.pixelStorei(z.UNPACK_ROW_LENGTH,Pe.width),Et.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pe.height),Et.pixelStorei(z.UNPACK_SKIP_PIXELS,Wt),Et.pixelStorei(z.UNPACK_SKIP_ROWS,ne),Et.pixelStorei(z.UNPACK_SKIP_IMAGES,he);let kn=A.isDataArrayTexture||A.isData3DTexture,ss=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let me=Kt.get(A),ai=Kt.get(F),Ki=Kt.get(me.__renderTarget),Be=Kt.get(ai.__renderTarget);Et.bindFramebuffer(z.READ_FRAMEBUFFER,Ki.__webglFramebuffer),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let ti=0;ti<Ut;ti++)kn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Kt.get(A).__webglTexture,Z,he+ti),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Kt.get(F).__webglTexture,It,We+ti)),z.blitFramebuffer(Wt,ne,Wt+Ot,ne+Ct,zt,ue,zt+Ot,ue+Ct,z.DEPTH_BUFFER_BIT,z.NEAREST);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Kt.has(A)){let me=Kt.get(A),ai=Kt.get(F);Et.bindFramebuffer(z.READ_FRAMEBUFFER,D),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let Ki=0;Ki<Ut;Ki++)kn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,me.__webglTexture,Z,he+Ki):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,me.__webglTexture,Z),ss?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ai.__webglTexture,It,We+Ki):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ai.__webglTexture,It),Z!==0?z.blitFramebuffer(Wt,ne,Wt+Ot,ne+Ct,zt,ue,zt+Ot,ue+Ct,z.COLOR_BUFFER_BIT,z.NEAREST):ss?z.copyTexSubImage3D(Ht,It,zt,ue,We+Ki,Wt,ne,Ot,Ct):z.copyTexSubImage2D(Ht,It,zt,ue,Wt,ne,Ot,Ct);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ss?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ht,It,zt,ue,We,Ot,Ct,Ut,Re,hi,Pe.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Ht,It,zt,ue,We,Ot,Ct,Ut,Re,Pe.data):z.texSubImage3D(Ht,It,zt,ue,We,Ot,Ct,Ut,Re,hi,Pe):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,It,zt,ue,Ot,Ct,Re,hi,Pe.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,It,zt,ue,Pe.width,Pe.height,Re,Pe.data):z.texSubImage2D(z.TEXTURE_2D,It,zt,ue,Ot,Ct,Re,hi,Pe);Et.pixelStorei(z.UNPACK_ROW_LENGTH,_i),Et.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be),Et.pixelStorei(z.UNPACK_SKIP_PIXELS,ns),Et.pixelStorei(z.UNPACK_SKIP_ROWS,ui),Et.pixelStorei(z.UNPACK_SKIP_IMAGES,aa),It===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Ht),Et.unbindTexture()},this.initRenderTarget=function(A){Kt.get(A).__webglFramebuffer===void 0&&Gt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Gt.setTextureCube(A,0):A.isData3DTexture?Gt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Gt.setTexture2DArray(A,0):Gt.setTexture2D(A,0),Et.unbindTexture()},this.resetState=function(){Y=0,G=0,ot=null,Et.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function Bv(n,t,e){let i=[];for(let s=0;s<n.length;s+=3)!n[s]&&!n[s+1]&&!n[s+2]&&i.push(s/3);for(let s of i){let r=0,a=0,o=0,l=null;for(let h=0;h<t.length;h+=3)if(!(t[h]!==s&&t[h+1]!==s&&t[h+2]!==s))for(let u=0;u<3;u++){let f=t[h+u]*3;if(f===s*3||!n[f]&&!n[f+1]&&!n[f+2])continue;l||(l=[n[f],n[f+1],n[f+2]]);let d=l[0]*n[f]+l[1]*n[f+1]+l[2]*n[f+2]<0?-1:1;r+=n[f]*d,a+=n[f+1]*d,o+=n[f+2]*d}e[s*3]*r+e[s*3+2]*o<0&&(r=-r,a=-a,o=-o);let c=Math.hypot(r,a,o);c>1?(r*=127/c,a*=127/c,o*=127/c):(r=o=0,a=127),n[s*3]=r,n[s*3+1]=a,n[s*3+2]=o}return n}function gh(n){let t=new DataView(n);if(t.getUint32(0,!0)!==827609679)throw new Error("bad pack");let e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r={i2:Int16Array,i1:Int8Array,f4:Float32Array,u1:Uint8Array,u2:Uint16Array,u4:Uint32Array},a=(h,[u,f])=>{let d=r[h];return new d(n.slice(s+u,s+u+f*d.BYTES_PER_ELEMENT))},o={};for(let h of i.meshes){let u=new qe,f=a("i2",h.pos),d=new Float32Array(f.length);for(let _=0;_<f.length;_++)d[_]=f[_]*i.scale;u.setAttribute("position",new le(d,3));let m=a(h.i32?"u4":"u2",h.idx);if(u.setAttribute("normal",new le(Bv(a("i1",h.nrm),m,d),3,!0)),u.setAttribute("uv",new le(a("f4",h.uv),2)),u.setAttribute("skinIndex",new le(a("u1",h.si),4)),u.setAttribute("skinWeight",new le(a("u1",h.sw),4,!0)),u.setAttribute("aux",new le(a("u1",h.ao),2,!0)),u.setIndex(new le(m,1)),h.morph){let _=(i.mor||["blink","angry","shout","pain"]).concat(i.mor2||[]),p=[];for(let g of _){let v=new Float32Array(d.length),b=h.morph[g];if(b){let y=a("u2",b[0]),w=a("i2",b[1]),M=i.scale/8;for(let x=0;x<y.length;x++)for(let T=0;T<3;T++)v[y[x]*3+T]=w[x*3+T]*M}p.push(new le(v,3))}u.morphAttributes.position=p,u.morphTargetsRelative=!0}if(u.userData=h,o[h.n]=u,h.n==="eyes"){let _=u.attributes.uv.array,p=u.index.array,g=[],v=[];for(let y=0;y<p.length;y+=3){let w=p[y];(_[w*2]>.86&&_[w*2+1]>.86?v:g).push(p[y],p[y+1],p[y+2])}let b=u.clone();u.setIndex(g),b.setIndex(v),b.userData={...h,n:"cornea",m:"cornea"},o.cornea=b}}let l={};for(let h in i.img){let[u,f,d]=i.img[h];l[h]={bytes:new Uint8Array(n.slice(s+u,s+u+f)),type:d}}let c=i.hair?{n:i.hair.n,w:i.hair.w,bw:i.hair.bw||i.hair.w,a:i.hair.q?(()=>{let h=a("i2",i.hair.at),u=new Float32Array(h.length),[f,d]=i.hair.q;for(let m=0;m<h.length;m++){let _=m%10;u[m]=h[m]/32767*(_<3?f:_<9?d:1)}return u})():a("f4",i.hair.at)}:null;return{h:i,geo:o,img:l,hair:c}}var Fi=["pelvis","spine1","spine2","chest","neck","head"];for(let n of"LR")for(let t of["clav","uarm","farm","hand","thigh","calf","foot","toe"])Fi.push(t+n);var H=Object.fromEntries(Fi.map((n,t)=>[n,t])),dn=Fi.length,vh={spine1:"pelvis",spine2:"spine1",chest:"spine2",neck:"chest",head:"neck"};for(let n of"LR")Object.assign(vh,{["clav"+n]:"chest",["uarm"+n]:"clav"+n,["farm"+n]:"uarm"+n,["hand"+n]:"farm"+n,["thigh"+n]:"pelvis",["calf"+n]:"thigh"+n,["foot"+n]:"calf"+n,["toe"+n]:"foot"+n});var I={sub:(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],add:(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],mul:(n,t)=>[n[0]*t,n[1]*t,n[2]*t],mad:(n,t,e)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],dot:(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],cross:(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],len:n=>Math.hypot(n[0],n[1],n[2]),norm:n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},lerp:(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e]},ft=I,Q={mul:(n,t)=>{let e=new Array(9);for(let i=0;i<3;i++)for(let s=0;s<3;s++)e[i*3+s]=n[s]*t[i*3]+n[3+s]*t[i*3+1]+n[6+s]*t[i*3+2];return e},T:n=>[n[0],n[3],n[6],n[1],n[4],n[7],n[2],n[5],n[8]],v:(n,t)=>[n[0]*t[0]+n[3]*t[1]+n[6]*t[2],n[1]*t[0]+n[4]*t[1]+n[7]*t[2],n[2]*t[0]+n[5]*t[1]+n[8]*t[2]],cols:(n,t,e)=>[...n,...t,...e],I:[1,0,0,0,1,0,0,0,1],q:n=>{let[t,e,i,s]=n;return[1-2*(e*e+i*i),2*(t*e+i*s),2*(t*i-e*s),2*(t*e-i*s),1-2*(t*t+i*i),2*(e*i+t*s),2*(t*i+e*s),2*(e*i-t*s),1-2*(t*t+e*e)]},toQ:n=>{let t=n[0]+n[4]+n[8],e,i,s,r,a;return t>0?(a=Math.sqrt(t+1)*2,r=a/4,e=(n[5]-n[7])/a,i=(n[6]-n[2])/a,s=(n[1]-n[3])/a):n[0]>n[4]&&n[0]>n[8]?(a=Math.sqrt(1+n[0]-n[4]-n[8])*2,r=(n[5]-n[7])/a,e=a/4,i=(n[3]+n[1])/a,s=(n[6]+n[2])/a):n[4]>n[8]?(a=Math.sqrt(1+n[4]-n[0]-n[8])*2,r=(n[6]-n[2])/a,e=(n[3]+n[1])/a,i=a/4,s=(n[7]+n[5])/a):(a=Math.sqrt(1+n[8]-n[0]-n[4])*2,r=(n[1]-n[3])/a,e=(n[6]+n[2])/a,i=(n[7]+n[5])/a,s=a/4),[e,i,s,r]},axis:(n,t)=>{let[e,i,s]=n,r=Math.cos(t),a=Math.sin(t),o=1-r;return[r+e*e*o,i*e*o+s*a,s*e*o-i*a,e*i*o-s*a,r+i*i*o,s*i*o+e*a,e*s*o+i*a,i*s*o-e*a,r+s*s*o]},euler:(n,t,e)=>Q.mul(Q.axis([0,1,0],n),Q.mul(Q.axis([1,0,0],t),Q.axis([0,0,1],e)))},ge={mul:(n,t)=>[n[3]*t[0]+n[0]*t[3]+n[1]*t[2]-n[2]*t[1],n[3]*t[1]-n[0]*t[2]+n[1]*t[3]+n[2]*t[0],n[3]*t[2]+n[0]*t[1]-n[1]*t[0]+n[2]*t[3],n[3]*t[3]-n[0]*t[0]-n[1]*t[1]-n[2]*t[2]],inv:n=>[-n[0],-n[1],-n[2],n[3]],yaw:n=>[0,Math.sin(n/2),0,Math.cos(n/2)],slerp:(n,t,e)=>{let i=n[0]*t[0]+n[1]*t[1]+n[2]*t[2]+n[3]*t[3],s=1;i<0&&(i=-i,s=-1);let r,a;if(i>.9995)r=1-e,a=e*s;else{let c=Math.acos(i),h=Math.sin(c);r=Math.sin((1-e)*c)/h,a=Math.sin(e*c)/h*s}let o=[n[0]*r+t[0]*a,n[1]*r+t[1]*a,n[2]*r+t[2]*a,n[3]*r+t[3]*a],l=1/Math.hypot(...o);return[o[0]*l,o[1]*l,o[2]*l,o[3]*l]},rv:n=>{let[t,e,i,s]=n;s<0&&(t=-t,e=-e,i=-i,s=-s);let r=Math.hypot(t,e,i);if(r<1e-7)return[2*t,2*e,2*i];let a=2*Math.atan2(r,s)/r;return[t*a,e*a,i*a]},fromRv:n=>{let t=Math.hypot(...n);if(t<1e-7)return[n[0]/2,n[1]/2,n[2]/2,1];let e=Math.sin(t/2)/t;return[n[0]*e,n[1]*e,n[2]*e,Math.cos(t/2)]}};function fn(n,t){n=ft.norm(n);let e=ft.mad(t,n,-ft.dot(t,n));return ft.len(e)<1e-5&&(e=Math.abs(n[0])<.9?ft.mad([1,0,0],n,-n[0]):ft.mad([0,0,1],n,-n[2])),e=ft.norm(e),Q.cols(ft.cross(n,e),n,e)}var An={fist:[[1.091,-.006,.859],[1.62,2.3,1.05],[1.62,2.34,1.05],[1.64,2.34,1.05],[1.66,2.3,1.05],-.424,1.047,-.441],open:[[.05,.1,.1],[.12,.2,.12],[.12,.22,.12],[.14,.24,.14],[.18,.26,.14],.1],knife:[[.4,.5,.4],[.03,.1,.08],[.04,.1,.08],[.05,.1,.08],[.07,.12,.08],.9],relax:[[.15,.25,.2],[.45,.55,.3],[.5,.6,.3],[.55,.65,.32],[.6,.65,.32],.35],grip:[[.3,.5,.5],[1,1.25,.6],[1.05,1.3,.6],[1.08,1.3,.6],[1.1,1.3,.6],.8]},sl=class{constructor(t){this.h=t;let e=this.ix={};t.bones.forEach((r,a)=>e[r.n]=a),this.H=t.bones.map(r=>r.h);let i=r=>this.H[e[r]];this.J=i,this.leg=ft.len(ft.sub(i("calfL"),i("thighL")))+ft.len(ft.sub(i("footL"),i("calfL"))),this.lt=ft.len(ft.sub(i("calfL"),i("thighL"))),this.lc=this.leg-this.lt,this.lu=ft.len(ft.sub(i("farmL"),i("uarmL"))),this.lf=ft.len(ft.sub(i("handL"),i("farmL"))),this.ankle=i("footL")[1],this.par=Fi.map(r=>vh[r]?H[vh[r]]:-1);let s=this.rest={};for(let r of Fi)s[r]=Q.I;for(let r of"LR"){let a=ft.sub(i("farm"+r),i("uarm"+r)),o=ft.sub(i("hand"+r),i("farm"+r));s["uarm"+r]=fn(a,o);let l=[s["uarm"+r][0],s["uarm"+r][1],s["uarm"+r][2]];s["farm"+r]=fn(o,ft.cross(l,ft.norm(o)));let c=i("f31"+r),h=i("f21"+r),u=i("f51"+r),f=i("hand"+r),d=ft.norm(ft.cross(ft.sub(h,f),ft.sub(u,f)));r==="L"&&(d=ft.mul(d,-1)),this["palm"+r]=d,s["hand"+r]=fn(ft.sub(c,f),d);let m=ft.sub(i("toe"+r),i("foot"+r));m[1]=0;let _=ft.norm(m);this["toeYaw"+r]=Math.atan2(_[0],_[2]),s["foot"+r]=Q.axis([0,1,0],this["toeYaw"+r]),s["toe"+r]=s["foot"+r];let p=ft.mul(ft.norm(ft.lerp(_,[0,0,1],.35)),-1);s["thigh"+r]=fn(ft.sub(i("calf"+r),i("thigh"+r)),p),s["calf"+r]=fn(ft.sub(i("foot"+r),i("calf"+r)),p)}this.restT=Fi.map(r=>Q.T(s[r])),this.rj=Fi.map(r=>i(r)),this.off=Fi.map((r,a)=>this.par[a]<0?[0,0,0]:ft.sub(this.rj[a],this.rj[this.par[a]])),this.D=Fi.map(()=>Q.I),this.P=Fi.map(()=>[0,0,0]),this.fing=this.fingers()}fingers(){let t=[];for(let e of"LR"){let i=this["palm"+e],s=o=>{let l=ft.norm(ft.sub(this.H[this.ix[`f${o}2${e}`]],this.H[this.ix[`f${o}1${e}`]]));return ft.norm(ft.mad(l,i,-ft.dot(l,i)))},r=s(3),a=o=>{let l=s(o);return Math.atan2(ft.dot(ft.cross(r,l),i),ft.dot(l,r))};for(let o=1;o<6;o++)for(let l=1;l<4;l++){let c=this.H[this.ix[`f${o}${l}${e}`]],h=l<3?this.H[this.ix[`f${o}${l+1}${e}`]]:this.h.bones[this.ix[`f${o}${l}${e}`]].t,u=ft.norm(ft.sub(h,c)),f=ft.norm(ft.cross(i,u));if(f=ft.mul(f,-1),o===1){let d=ft.norm(ft.sub(this.J("f51"+e),this.J("f21"+e)));f=ft.norm(ft.cross(u,ft.norm(ft.add(ft.mul(d,.8),ft.mul(i,.6)))))}t.push({i:this.ix[`f${o}${l}${e}`],S:e,f:o,j:l,ax:f,ad:o>1&&l===1?a(o):0,par:l>1?this.ix[`f${o}${l-1}${e}`]:-1})}}return t}fk(t,e){let i=this.D,s=this.P;for(let r=0;r<dn;r++){i[r]=Q.mul(Q.q(t[r]),this.restT[r]);let a=this.par[r];s[r]=a<0?e.slice():ft.add(s[a],Q.v(i[a],this.off[r]))}}reach(t,e,i,s,r,a,o=1){let l=H[e],c=H[i],h=H[s],u=this.P[l],f=ft.len(this.off[c]),d=ft.len(this.off[h]),m=ft.sub(r,u),_=ft.len(m),p=(f+d)*.9985,g=Math.abs(f-d)*1.02+.02,v=Math.min(p,Math.max(g,_));m=ft.mul(m,1/(_||1));let b=(f*f+v*v-d*d)/(2*f*v),y=Math.sqrt(Math.max(0,1-b*b)),w=ft.mad(a,m,-ft.dot(a,m));ft.len(w)<1e-4&&(w=ft.mad([0,0,1],m,-m[2])),w=ft.norm(w);let M=ft.add(u,ft.add(ft.mul(m,b*f),ft.mul(w,y*f))),x=ft.add(u,ft.mul(m,v)),T=ft.sub(M,u),C=ft.sub(x,M),R=ft.mul(w,-1);return this.aim(t,l,c,T,R),this.aim(t,c,h,C,R),this.fkFrom(t,l),this.P[h]}aim(t,e,i,s,r){let a=this.off[i],o=fn(a,Q.v(this.restZ(e),[0,0,1])),l=fn(s,r),c=Q.mul(l,Q.T(o));t[e]=Q.toQ(Q.mul(c,Q.T(this.restT[e])))}restZ(t){return Q.T(this.restT[t])}fkFrom(t){this.fk(t,this.P[0])}write(t,e,i=t.sk){let s=this.ix,r=this.D,a=this.P;for(let h=0;h<dn;h++)t.setBone(s[Fi[h]],r[h],a[h],i);let o=H.head;for(let h of["jaw"])t.setBone(s[h],r[o],ft.add(a[o],Q.v(r[o],ft.sub(this.H[s[h]],this.rj[o]))),i);for(let h of"LR"){this.twist(t,"clav"+h,"uarm"+h,"uarmT"+h,.45,i),this.twist(t,"pelvis","thigh"+h,"thighT"+h,.5,i);let u=H["farm"+h],f=H["hand"+h],d=ft.norm(Q.v(r[u],this.off[f])),m=Q.mul(r[f],Q.T(r[u])),_=Qf(m,d),p=Q.mul(Q.axis(d,_*.62),r[u]);t.setBone(s["farmT"+h],p,ft.add(a[u],Q.v(r[u],ft.sub(this.H[s["farmT"+h]],this.rj[u]))),i);let g=Q.mul(Q.axis(d,_*.12),r[u]);t.setBone(s["farm"+h],g,a[u],i)}t.fistW=[e.L[8]||0,e.R[8]||0];let l={},c={};for(let h of this.fing){let u=e[h.S],f=H["hand"+h.S],d=h.par<0?r[f]:c[h.par],m=h.par<0?ft.add(a[f],Q.v(r[f],ft.sub(this.H[h.i],this.rj[f]))):ft.add(l[h.par],Q.v(d,ft.sub(this.H[h.i],this.H[h.par]))),_=Q.axis(h.ax,u[h.f-1][h.j-1]);if(h.ad&&u[8]&&(_=Q.mul(Q.axis(this["palm"+h.S],-h.ad*1.12*u[8]),_)),h.f===1&&h.j===1){let g=h.S==="L"?1:-1,v=ft.norm(ft.sub(this.J("f31"+h.S),this.J("hand"+h.S))),b=this["palm"+h.S],y=ft.norm(ft.cross(v,b));_=Q.mul(Q.axis(v,g*u[5]*.6),_),u[6]&&(_=Q.mul(Q.axis(y,u[6]),_)),u[7]&&(_=Q.mul(Q.axis(b,g*u[7]),_))}let p=Q.mul(d,_);c[h.i]=p,l[h.i]=m,t.setBone(h.i,p,m,i)}}twist(t,e,i,s,r,a){let o=this.ix,l=H[e],c=H[i],h=this.D,u=i.startsWith("uarm")?H["farm"+i.at(-1)]:H["calf"+i.at(-1)],f=ft.norm(Q.v(h[c],this.off[u])),d=Q.v(h[l],ft.norm(this.off[u])),m=zv(d,f),_=Q.mul(m,h[l]),p=Qf(Q.mul(h[c],Q.T(_)),f);t.setBone(o[i],Q.mul(Q.axis(f,p*r),_),this.P[c],a),t.setBone(o[s],Q.mul(Q.axis(f,p*(.5+r*.5)),_),ft.add(this.P[c],Q.v(h[c],ft.sub(this.H[o[s]],this.rj[c]))),a)}eyes(t,e,i=t.sk){let s=H.head,r=this.D[s];for(let a of"LR"){let o=this.ix["eye"+a],l=ft.add(this.P[s],Q.v(r,ft.sub(this.H[o],this.rj[s]))),c=Q.v(Q.T(r),ft.sub(e,l)),h=Math.max(-.45,Math.min(.45,Math.atan2(c[0],c[2]))),u=Math.max(-.25,Math.min(.25,-Math.atan2(c[1],Math.hypot(c[0],c[2]))));t.setBone(o,Q.mul(r,Q.euler(h,u,0)),l,i)}}};function Qf(n,t){let e=Q.toQ(n),i=2*Math.atan2(e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]);return i>Math.PI&&(i-=2*Math.PI),i<-Math.PI&&(i+=2*Math.PI),i}function zv(n,t){let e=ft.cross(n,t),i=ft.dot(n,t),s=ft.len(e);return s<1e-6?i>0?Q.I:Q.axis(ft.norm(Math.abs(n[0])<.9?ft.cross(n,[1,0,0]):ft.cross(n,[0,1,0])),Math.PI):Q.axis(ft.mul(e,1/s),Math.atan2(s,i))}for(let n in An)for(;An[n].length<9;)An[n].push(0);var xh=(n,t,e)=>n.map((i,s)=>Array.isArray(i)?i.map((r,a)=>r+(t[s][a]-r)*e):i+(t[s]-i)*e);var rl=class n{static find(t,e,i,s){let r=0,a=[0,0,0],o=[0,0,0],l=[];for(let h=0;h<e;h++){let u=h*10,f=[t[u]+t[u+6],t[u+1]+t[u+7],t[u+2]+t[u+8]];f[2]<i[2]-.03&&Math.hypot(f[0]-i[0],f[1]-i[1],f[2]-i[2])>.135&&f[1]<i[1]+.09&&l.push(f)}if(l.length<400)return null;l.sort((h,u)=>u[1]-h[1]);let c=Math.max(20,l.length*.05|0);for(let h=0;h<c;h++)a=I.mad(a,l[h],1/c),o=I.mad(o,l[l.length-1-h],1/c);return I.len(I.sub(a,o))<.1||a[1]<i[1]-.05?null:new n(a,o,i,s)}constructor(t,e,i,s){this.A=t,this.B=e,this.c=i,this.H=s,this.r=[0,1,2,3,4].map(r=>I.lerp(t,e,r/4)),this.seg=I.len(I.sub(e,t))/4,this.first=!0,this.x=[],this.o=[],this.out=this.r.map(()=>[0,0,0])}step(t,e,i,s,r,a){let o=this.r.map(m=>I.add(i,Q.v(e,I.sub(m,this.H))));(this.first||I.len(I.sub(o[0],this.x[0]))>.5)&&(this.x=o.map(m=>m.slice()),this.o=o.map(m=>m.slice()),this.first=!1);let l=Math.max(1,Math.min(4,Math.round(t*120))),c=t/l,h=this.x[0].slice(),u=I.add(i,Q.v(e,I.sub(this.c,this.H))),f=I.mad(I.add(r,Q.v(a,[0,.05,0])),Q.v(a,[0,0,1]),-.02);for(let m=1;m<=l&&t>0;m++){this.x[0]=I.lerp(h,o[0],m/l);for(let _=1;_<5;_++){let p=this.x[_],g=this.o[_],v=I.mul(I.sub(p,g),.972),b=I.len(v);b>.1&&(v=I.mul(v,.1/b)),this.o[_]=p.slice();let y=.012+.03*(4-_)/4;this.x[_]=I.lerp(I.add(I.add(p,v),[0,-9.8*c*c,0]),o[_],y)}for(let _=0;_<3;_++)for(let p=1;p<5;p++){let g=this.x[p];for(let[y,w,M]of[[u,u,.118],[s,u,.075],[f,s,.125]]){let x=I.sub(w,y),T=I.dot(x,x),C=T>1e-9?I.dot(I.sub(g,y),x)/T:0;C=C<0?0:C>1?1:C;let R=I.sub(g,I.mad(y,x,C)),L=I.len(R);L<M&&(g=I.add(g,I.mul(R,(M-L)/(L||1e-6))))}let v=I.sub(g,this.x[p-1]),b=I.len(v)||1e-6;this.x[p]=I.mad(this.x[p-1],v,this.seg/b),this.x[p][1]<.03&&(this.x[p][1]=.03)}}let d=Q.T(e);for(let m=1;m<5;m++)this.out[m]=Q.v(d,I.sub(this.x[m],o[m]))}},al=class{constructor(t){let e=t.h,i=t.H,s=t.J("pelvis");this.rig=t,this.L=[];let r=e.col||0,a=e.row||0,o=e.tails||[{i0:e.be0,n:4},{i0:e.be0+4,n:4}],l=(c,h,u,f="pelvis",d)=>{let m=[];for(let b=0;b<h;b++)m.push(i[c+b]);m.push(e.bones[c+h-1].t);let _=m.map(b=>I.sub(b,t.J(f))),p=[];for(let b=0;b<h;b++)p.push(I.len(I.sub(m[b+1],m[b])));let g=[0,0,e.belt.z],v=d||I.norm([m[0][0]-g[0],0,m[0][2]-g[2]]);this.L.push({i0:c,n:h,belt:u,bi:H[f],rest:_,seg:p,out:v,x:m.map(b=>b.slice()),o:m.map(b=>b.slice())})};for(let c=0;c<r;c++)l(e.sk0+c*a,a,0);o.forEach(c=>l(c.i0,c.n,1,c.bone)),this.pair=!e.nogi&&o.length>=2,this.C=r,this.side=[];for(let c=0;c<r;c++){let h=this.L[c],u=this.L[(c+1)%r];this.side.push(h.rest.map((f,d)=>I.len(I.sub(f,u.rest[d]))))}this.first=!0,this.acc=0,this.wind=[0,0,0]}step(t,e,i){let s=H.pelvis,r=e[s],a=i[s],o=(d,m)=>d.bi===s?I.add(a,Q.v(r,d.rest[m])):I.add(i[d.bi],Q.v(e[d.bi],d.rest[m]));if(this.first||I.len(I.sub(this.lastP||a,a))>.6){for(let d of this.L)for(let m=0;m<=d.n;m++)d.x[m]=o(d,m),d.o[m]=d.x[m].slice();this.first=!1,this.pD=r,this.pP=a.slice(),this.lastP=a.slice()}let l=[];for(let d of"LR"){let m=i[H["thigh"+d]],_=i[H["calf"+d]],p=i[H["foot"+d]];l.push([m,_,.138,.118],[_,p,.092,.07])}let c=Math.max(1,Math.min(4,Math.round(t*120))),h=t/c,u=this.pP,f=this.pD;for(let d=1;d<=c;d++){let m=d/c,_=I.lerp(u,a,m);for(let p of this.L){let g=o(p,0),v=p.bi===s?I.add(u,Q.v(f,p.rest[0])):p.r0||g;p.x[0]=I.lerp(v,g,m),d===c&&(p.r0=g);let b=p.belt?.985:.955;for(let y=1;y<=p.n;y++){let w=p.x[y],M=p.o[y],x=[(w[0]-M[0])*b,(w[1]-M[1])*b,(w[2]-M[2])*b],T=I.len(x),C=.09;if(T>C&&(x[0]*=C/T,x[1]*=C/T,x[2]*=C/T),p.o[y]=w.slice(),w[0]+=x[0]+this.wind[0]*h*h,w[1]+=x[1]-9.8*h*h,w[2]+=x[2]+this.wind[2]*h*h,!p.belt){let R=o(p,y),L=.018+.02*(p.n-y)/p.n;w[0]+=(R[0]-w[0])*L,w[1]+=(R[1]-w[1])*L,w[2]+=(R[2]-w[2])*L}}}for(let p=0;p<4;p++){for(let g=0;g<this.C;g++){let v=this.L[g],b=this.L[(g+1)%this.C];for(let y=1;y<=v.n;y++){let w=I.sub(b.x[y],v.x[y]),M=I.len(w)||1e-6,x=this.side[g][y],T=M>x*1.18?M-x*1.18:M<x*.55?M-x*.55:0;if(T){let C=I.mul(w,.5*T/M);v.x[y]=I.add(v.x[y],C),b.x[y]=I.sub(b.x[y],C)}}}if(this.pair){let g=this.L[this.C],v=this.L[this.C+1],b=Q.v(r,[1,0,0]),y=I.dot(I.sub(v.rest[0],g.rest[0]),[1,0,0])>=0?1:-1;for(let w=1;w<=g.n;w++){let M=I.dot(I.sub(v.x[w],g.x[w]),b)*y,x=.052+.012*w;if(M<x){let T=I.mul(b,y*(x-M)*.5);g.x[w]=I.sub(g.x[w],T),v.x[w]=I.add(v.x[w],T)}}}for(let g of this.L)for(let v=1;v<=g.n;v++){let b=g.x[v],y=g.x[v-1],w=g.belt?.034:.02;for(let[T,C,R,L]of l){let k=I.sub(C,T),O=I.dot(k,k),D=I.dot(I.sub(b,T),k)/O;D=D<0?0:D>1?1:D;let V=I.mad(T,k,D),Y=I.sub(b,V),G=(R+(L-R)*D)*(R>.13?.66+.34*Math.min(1,D/.24):1)+w,ot=I.len(Y),X=Q.v(r,g.out);I.dot(Y,X)<-.02&&ot<G+.1?(Y=I.mad(Y,X,-I.dot(Y,X)*1.02+.02),ot=I.len(Y),b=I.add(V,I.mul(Y,G/ot))):ot<G&&(b=I.add(V,I.mul(Y,G/(ot||1e-6))))}if(g.belt&&g.bi===s){let T=I.add(_,Q.v(r,[0,-.1,.02])),C=I.sub(b,T),R=I.len(C);R<.175&&(b=I.add(T,I.mul(C,.175/R)))}let M=I.sub(b,y),x=I.len(M)||1e-6;b=I.mad(y,M,g.seg[v-1]/x),b[1]<.012&&(b[1]=.012),g.x[v]=b}}}this.pD=r,this.pP=a.slice(),this.lastP=a.slice()}write(t,e,i=t.sk){let s=e[H.pelvis];for(let r of this.L){let a=e[r.bi];for(let o=0;o<r.n;o++){let l=I.sub(r.rest[o+1],r.rest[o]),c=I.sub(r.x[o+1],r.x[o]),h=fn(l,r.out),u=fn(c,Q.v(a,r.out)),f=Q.mul(u,Q.T(h));t.setBone(r.i0+o,f,r.x[o],i),a=f}}}};var ve=(n,t,e)=>{if(!n.includes(t))throw new Error("shader chunk missing: "+t);return n.replace(t,e)};function Hv(n){return()=>(n=Math.imul(n^n>>>15,1|n),n^=n+Math.imul(n^n>>>7,61|n),((n^n>>>14)>>>0)/4294967296)}function ol(n,t,e){let i=new Uint8Array(t*t*4);for(let s=0;s<t;s++)for(let r=0;r<t;r++){let a=n[s*t+(r+1)%t]-n[s*t+(r+t-1)%t],o=n[(s+1)%t*t+r]-n[(s+t-1)%t*t+r],l=1/Math.hypot(a*e,o*e,1),c=(s*t+r)*4;i[c]=127.5-a*e*l*127.5,i[c+1]=127.5-o*e*l*127.5,i[c+2]=127.5+l*127.5,i[c+3]=Math.max(0,Math.min(255,n[s*t+r]*255))}return td(i,t)}function td(n,t,e=t){let i=new Ai(n,t,e,He);return i.wrapS=i.wrapT=Di,i.magFilter=Ce,i.minFilter=si,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}var yh=null;function ir(){if(yh)return yh;let n=256,t=Hv(5),e=new Float32Array(n*n),i=34,s=[];for(let v=0;v<i;v++)for(let b=0;b<i;b++)s.push([(b+t())/i*n,(v+t())/i*n,.5+t()*.5]);for(let v=0;v<n;v++)for(let b=0;b<n;b++){let y=1e9,w=1e9,M=1,x=Math.floor(b/n*i),T=Math.floor(v/n*i);for(let C=-2;C<3;C++)for(let R=-2;R<3;R++){let L=s[(T+C+i)%i*i+(x+R+i)%i],k=Math.abs(L[0]-b),O=Math.abs(L[1]-v);k=Math.min(k,n-k),O=Math.min(O,n-O);let D=Math.hypot(k,O);D<y?(w=y,y=D,M=L[2]):D<w&&(w=D)}e[v*n+b]=Math.min(1,(w-y)/5)*.55+.45*Math.min(1,y/2.2)*M+.08*t()}let r=ol(e,n,1.5),a=new Float32Array(n*n),o=32,l=[],c=[];for(let v=0;v<o;v++)l.push(.8+t()*.4),c.push(.8+t()*.4);for(let v=0;v<n;v++)for(let b=0;b<n;b++){let y=b/n*o,w=v/n*o,M=Math.floor(y),x=Math.floor(w),T=y-M-.5,C=w-x-.5,R=M+x&1,L=Math.sqrt(Math.max(0,1-4*T*T))*l[M]*(R?1:.55),k=Math.sqrt(Math.max(0,1-4*C*C))*c[x]*(R?.55:1);a[v*n+b]=Math.max(L,k)*.7+.12*t()}let h=ol(a,n,1.1),u=new Float32Array(n*n);for(let v=0;v<26;v++){let b=Math.round((t()-.5)*9),y=Math.round((t()-.5)*9),w=t()*6.28,M=1/(1+Math.hypot(b,y)*.25);for(let x=0;x<n;x++)for(let T=0;T<n;T++)u[x*n+T]+=M*Math.sin((b*T+y*x)/n*6.2832+w)}for(let v=0;v<u.length;v++)u[v]=1-Math.pow(Math.abs(Math.sin(u[v]*.55)),.6);let f=ol(u,n,7),d=new Float32Array(n*n),m=[];for(let v=0;v<7;v++)m.push([2+Math.floor(t()*6),t()*6.28,.35+t()*.9,1+Math.floor(t()*2),t()*6.28,1+Math.floor(t()*2),1+Math.floor(t()*2),t()*6.28]);for(let v=0;v<n;v++)for(let b=0;b<n;b++){let y=b/n*6.2832,w=v/n*6.2832,M=0,x=0;for(let[T,C,R,L,k,O,D,V]of m){let Y=Math.pow(.5+.5*Math.sin(O*y+D*w+V),2),G=Math.pow(.5+.5*Math.sin(T*y+C+R*Math.sin(L*w+k)+.35*Math.sin(3*w+V)),3);M+=Y*G,x+=Y}d[v*n+b]=M/(x*.55+.9)}let _=ol(d,n,9),p=new Uint8Array(n*n*4);for(let v=0;v<p.length;v++)p[v]=t()*255;let g=td(p,n);return yh={folds:_,pores:r,weave:h,crease:f,noise:g}}var Gv=`
#include <skinning_pars_vertex>
attribute vec2 aux; varying vec2 vAux; varying vec3 vRest;
uniform highp sampler2D lagTex; uniform float lagAmt;
mat4 lagMat(const in float i){ int size=textureSize(lagTex,0).x; int j=int(i)*4; int x=j%size; int y=j/size; return mat4(texelFetch(lagTex,ivec2(x,y),0),texelFetch(lagTex,ivec2(x+1,y),0),texelFetch(lagTex,ivec2(x+2,y),0),texelFetch(lagTex,ivec2(x+3,y),0)); }
`,Vv=`
#include <skinning_vertex>
vAux=aux; vRest=position;
#ifdef LOOSE
 if(aux.y>.01){ vec4 b=bindMatrix*vec4(position,1.); vec4 l=lagMat(skinIndex.x)*b*skinWeight.x+lagMat(skinIndex.y)*b*skinWeight.y+lagMat(skinIndex.z)*b*skinWeight.z+lagMat(skinIndex.w)*b*skinWeight.w; vec3 q=(bindMatrixInverse*l).xyz-transformed; q*=.10/(.10+length(q)); q*=aux.y*lagAmt;
 #ifdef STANDARD
  float nl=length(objectNormal); vec3 on=nl>1e-5?objectNormal/nl:vec3(0.); float dn=dot(q,on)+.006+aux.y*.030; if(dn<0.) q-=on*dn;
 #endif
 transformed+=q; }
#endif
`,Wv=`#include <defaultnormal_vertex>
 if(!(dot(transformedNormal,transformedNormal)>1e-10)) transformedNormal=vec3(0.,0.,1.);
`,ed=ie.normal_fragment_begin.replace("vec3 normal = normalize( vNormal );","vec3 normal = vNormal; { float nn=dot(normal,normal); normal=nn>1e-8&&nn<1e8?normal*inversesqrt(nn):vec3(0.,0.,1.); }");if(ed===ie.normal_fragment_begin)throw new Error("shader chunk missing: normal");var id=`
 { uvec3 qb=floatBitsToUint(outgoingLight)&0x7f800000u; if(qb.x==0x7f800000u||qb.y==0x7f800000u||qb.z==0x7f800000u) outgoingLight=vec3(.25)*diffuseColor.rgb; outgoingLight=clamp(outgoingLight,0.,40.); }
#include <opaque_fragment>`;function _h(n){n.vertexShader=ve(n.vertexShader,"#include <defaultnormal_vertex>",Wv),n.fragmentShader=ve(ve(n.fragmentShader,"#include <normal_fragment_begin>",ed),"#include <opaque_fragment>",id)}function ll(n,t){n.uniforms.lagTex=t.tex,n.uniforms.lagAmt=t.amt,n.vertexShader=ve(n.vertexShader,"#include <skinning_pars_vertex>",Gv),n.vertexShader=ve(n.vertexShader,"#include <skinning_vertex>",Vv)}function bh(n,t){let e=new hs({depthPacking:Zo,side:Ue});return e.defines=t?{LOOSE:1}:{},e.onBeforeCompile=i=>ll(i,n),e.customProgramCacheKey=()=>"d"+t,e}var Mh=`#include <common>
varying vec2 vAux; varying vec3 vRest;
`,Sh=`#include <aomap_fragment>
 float vao=mix(1.,vAux.x,AOK); reflectedLight.indirectDiffuse*=vao*mix(vec3(1.),vec3(1.)+AOT*(1.-vao),1.); reflectedLight.indirectSpecular*=vao*vao; reflectedLight.directDiffuse*=mix(1.,vao,.45); reflectedLight.directSpecular*=mix(1.,vao,.7);
`;function nd(n,t,e){let i=ir(),s=new Gn({map:n.skin,normalMap:n.skinN,roughness:.5,metalness:0});s.normalScale.set(.85,.85),s.userData.u={sweat:{value:.25},flush:{value:0},bruise:{value:0}};let r=e&&n.face;return s.onBeforeCompile=a=>{ll(a,t),Object.assign(a.uniforms,s.userData.u,{pore:{value:i.pores},nz:{value:i.noise}},r?{fMap:{value:n.face},fNr:{value:n.faceN},fWin:{value:new ce(...e)}}:{});let o=a.fragmentShader;o=ve(o,"#include <common>",Mh+`uniform sampler2D pore,nz; uniform float sweat,flush,bruise;
#define AOK 1.
#define AOT vec3(.34,.07,.01)
vec3 gN; float mth=1.; float fK; vec2 fU; vec3 fT;
`+(r?`#define FACE
uniform sampler2D fMap,fNr; uniform vec4 fWin;
`:"")),o=ve(o,"#include <lights_physical_pars_fragment>",ve(ve(ie.lights_physical_pars_fragment,"vec3 irradiance = dotNL * directLight.color;",`
      vec3 wr=vec3(.34,.14,.07); float g0=dot(gN,directLight.direction); vec3 nl=mix(vec3(g0),vec3(dot(geometryNormal,directLight.direction)),vec3(.35,.75,.9));
      vec3 dd=clamp((nl+wr)/(1.+wr),0.,1.); dd=mix(dd*dd*(1.5-.5*dd),max(nl,vec3(0.)),.35); vec3 irrS=dd*directLight.color; vec3 irradiance=dotNL*directLight.color;`),"reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","reflectedLight.directDiffuse += irrS * diffuseBRDF * ( 1.0 - F );")),o=ve(o,"#include <normal_fragment_maps>",`gN=normal;
      #include <normal_fragment_maps>
      { vec3 pn=texture2D(pore,vMapUv*34.).xyz*2.-1.; vec3 p2=texture2D(pore,vMapUv*91.).xyz*2.-1.; float fd=clamp(1.6-length(vViewPosition)*.42,0.,1.)*(1.-fK); normal=normalize(normal+(tbn[0]*(pn.x*.16+p2.x*.10)+tbn[1]*(pn.y*.16+p2.y*.10))*fd+(tbn[0]*(fT.x*2.-1.)+tbn[1]*(fT.y*2.-1.))*fK*1.35); }`),o=ve(o,"#include <roughnessmap_fragment>","float roughnessFactor=roughness; { float a=texture2D(nz,vRest.xy*3.1+vRest.z).r*.5+texture2D(nz,vRest.xz*9.).g*.5; float oil=smoothstep(.62,.35,abs(vRest.x)*7.)*step(1.5,vRest.y)*.09; roughnessFactor=mix(.56-oil,fT.z,fK)-sweat*(.10+.24*smoothstep(.45,.75,a)); }"),o=ve(o,"#include <map_fragment>",`#include <map_fragment>
 fK=0.; fT=vec3(.5,.5,.5);
#ifdef FACE
 { fU=(vMapUv-fWin.xz)/(fWin.yw-fWin.xz); vec2 e=smoothstep(vec2(0.),vec2(.05),fU)*smoothstep(vec2(1.),vec2(.95),fU); fK=e.x*e.y; if(fK>0.){ vec4 q=texture2D(fMap,fU); diffuseColor.rgb=mix(diffuseColor.rgb,q.rgb,fK); fT=texture2D(fNr,fU).xyz; } }
#endif
 { float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)); diffuseColor.rgb=mix(vec3(l),diffuseColor.rgb,.80)*vec3(1.01,1.05,1.10); } diffuseColor.rgb*=mix(vec3(1.),vec3(1.10,.86,.82),flush); if(abs(vRest.x)<.07&&vRest.y>1.3){ vec2 q=vMapUv; if((q.x<.157&&q.y>.355&&q.y<.462)||(q.x>.745&&q.x<.932&&q.y>.852)){ diffuseColor.rgb*=vec3(.22,.10,.09); mth=.04; } }`),o=ve(o,"#include <aomap_fragment>",Sh+`
 reflectedLight.indirectDiffuse*=vec3(1.04,1.02,.84);
 if(mth<1.){ reflectedLight.directSpecular*=mth; reflectedLight.indirectSpecular*=mth; reflectedLight.directDiffuse*=.35; }
`),a.fragmentShader=o,_h(a)},s.customProgramCacheKey=()=>"skin"+!!r,s}function Kr(n,t){let e=ir(),i=new Gn({color:n.color,roughness:n.rough??.88,metalness:0,side:n.double?Ue:Ni,normalMap:e.weave});n.double&&(i.shadowSide=Ue),i.normalScale.set(1,1),i.defines={...i.defines,...n.loose?{LOOSE:1,FOLD:".40",FX:(n.fx??9).toFixed(4),FY:(n.fy??0).toFixed(4)}:{},...n.stitch?{STITCH:n.stitch.toFixed(1)}:{},...n.belt?{BELT:1}:{},...n.map?{CMAP:1}:{}};let s=Array.isArray(n.tile)?n.tile:[n.tile||.5,n.tile||.5];return i.userData.u={tint:{value:new ee(n.color)},wear:{value:n.wear??0},alt:{value:0}},i.onBeforeCompile=r=>{ll(r,t),Object.assign(r.uniforms,i.userData.u,{crease:{value:e.crease},nz:{value:e.noise},folds:{value:e.folds}},n.map?{cmap:{value:n.map},ctile:{value:new ce(1/s[0],1/s[1],s[2]||0,s[3]||0)}}:{});let a=r.fragmentShader;a=ve(a,"#include <common>",Mh+`uniform sampler2D crease,nz; uniform float wear,alt;
uniform sampler2D folds;
#ifdef CMAP
uniform sampler2D cmap; uniform vec4 ctile;
#endif
#define AOK .62
#define AOT vec3(.10,.095,.10)
`),a=ve(a,"#include <normal_fragment_maps>",`{ vec2 q=vNormalMapUv; float fd=clamp(1.5-length(vViewPosition)*.28,0.,1.);
      vec3 w=texture2D(normalMap,q*${(n.weave??26).toFixed(1)}).xyz*2.-1.; vec3 c=texture2D(crease,q*2.3).xyz*2.-1.; vec3 c2=texture2D(crease,q.yx*5.1+.3).xyz*2.-1.;
      vec2 n2=w.xy*${(n.weaveK??.55).toFixed(2)}*fd+(c.xy*.045+c2.xy*.03)*${(n.crease??1).toFixed(2)};
      #ifdef LOOSE
       vec3 fo=texture2D(folds,q*vec2(1.7,.8)).xyz*2.-1.; float sk=vRest.y>FY?smoothstep(.012,.06,abs(abs(vRest.x)-FX)):1.; n2+=fo.xy*vec2(1.,.5)*FOLD*sk;
      #endif
      #ifdef STITCH
       float sv=fract(vNormalMapUv.y*STITCH+.5)-.5; n2.y+=exp(-sv*sv*160.)*sv*9.;
      #endif
      normal=normalize(normal+tbn[0]*n2.x+tbn[1]*n2.y); }`),a=ve(a,"#include <map_fragment>",`#include <map_fragment>
      #ifdef CMAP
       diffuseColor.rgb*=texture2D(cmap,vNormalMapUv*ctile.xy+ctile.zw).rgb;
      #endif
      { float a=texture2D(nz,vNormalMapUv*7.).r, b=texture2D(nz,vNormalMapUv*61.).g; diffuseColor.rgb*=.955+.05*a+.03*b;
      #ifdef LOOSE
       { float fh=texture2D(folds,vNormalMapUv*vec2(1.7,.8)).a; diffuseColor.rgb*=mix(vec3(.91,.915,.94),vec3(1.01),max(smoothstep(.05,.5,fh),vRest.y>FY?1.-smoothstep(.012,.06,abs(abs(vRest.x)-FX)):0.)); }
      #endif
      #ifdef STITCH
       float sv2=fract(vNormalMapUv.y*STITCH+.5)-.5; diffuseColor.rgb*=1.-.22*exp(-sv2*sv2*900.);
      #endif
      #ifdef BELT
       float ed=smoothstep(.0,.05,vNormalMapUv.y)*smoothstep(1.,.95,vNormalMapUv.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.60,.55),wear*(1.-ed)*.7*a);
      #endif
      if(alt>.5){ vec3 k=diffuseColor.rgb; float hi=max(k.r,max(k.g,k.b)),lo=min(k.r,min(k.g,k.b)); vec3 h=k.g>k.r&&k.g>k.b?k.grb:k.bgr; k=mix(k*vec3(.30,.46,.95),h,smoothstep(.22,.5,(hi-lo)/max(hi,1e-4))); diffuseColor.rgb=k+vec3(.085,.008,.014)*(1.-smoothstep(.02,.09,hi)); }
      }`),a=ve(a,"#include <aomap_fragment>",Sh+` reflectedLight.directSpecular*=${(n.spec??(n.belt?.8:.3)).toFixed(2)}; reflectedLight.indirectSpecular*=${Math.min(1,(n.spec??(n.belt?.6:.3))*1.5).toFixed(2)}; { float nv=1.-abs(dot(normal,normalize(vViewPosition))); float z=nv*nv*nv; reflectedLight.indirectDiffuse*=1.+z*${(n.fuzz??.5).toFixed(2)}; reflectedLight.directDiffuse*=1.+z*${((n.fuzz??.5)*.8).toFixed(2)}; }
`),r.fragmentShader=a,_h(r)},i.customProgramCacheKey=()=>"cloth"+JSON.stringify([n.fx,n.fy,n.loose,n.stitch,n.belt,n.weave,n.weaveK,n.crease,n.fuzz,n.double,!!n.map,n.spec]),i}function $n(n,t,e,i=1){for(let r in n)n[r]===void 0&&delete n[r];let s=new Gn(n);return s.onBeforeCompile=r=>{ll(r,t);let a=r.fragmentShader;a=ve(a,"#include <common>",Mh+`#define AOK ${i.toFixed(2)}
#define AOT vec3(0.)
`),a=ve(a,"#include <aomap_fragment>",Sh),e&&(a=e(a,r)),r.fragmentShader=a,_h(r)},s.customProgramCacheKey=()=>"plain"+i+(e?e.toString().length:0),s}function sd(n,t){let e={value:0},i=$n({map:n.eyes,roughness:.45,metalness:0},t,(r,a)=>(a.uniforms.lid=e,ve(r,"#include <common>",`#include <common>
uniform float lid;`)));i.userData.lid=e;let s=i.onBeforeCompile;return i.onBeforeCompile=r=>{s(r),r.fragmentShader=(a=>ve(a,"#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vec3(.95,.90,.88); { vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); float u=dot(normalize(vNormal),up); diffuseColor.rgb*=mix(1.,.30,smoothstep(.02,.42,u))*mix(1.,.22,smoothstep(-.10,-.34,u)); }`))(r.fragmentShader).replace("#include <opaque_fragment>",`outgoingLight*=1.-lid*.97;
#include <opaque_fragment>`)},i}function rd(n){return $n({color:0,roughness:.05,metalness:0,envMapIntensity:.3,transparent:!0,depthWrite:!1,blending:ms},n)}function wh(n,t,e,i,s){let r=new Tn,a=4,o=[],l=[];for(let v=0;v<=a;v++)o.push(-1,v/a,0,1,v/a,0);for(let v=0;v<a;v++){let b=v*2;l.push(b,b+1,b+3,b,b+3,b+2)}r.setAttribute("position",new Ie(o,3)),r.setIndex(l);let c=new fs(n.a,10);r.setAttribute("r0",new Gi(c,3,0)),r.setAttribute("d1",new Gi(c,3,3)),r.setAttribute("d2",new Gi(c,3,6)),r.setAttribute("rn",new Gi(c,1,9)),r.instanceCount=n.n;let h=null,u=i?i.length:0;if(i){let b=Math.ceil(n.n*u/512),y=new Float32Array(512*b*4);for(let w=0;w<n.n;w++)for(let M=0;M<u;M++)for(let x=0;x<3;x++)y[(w*u+M)*4+x]=i[M][w*3+x];h=new Ai(y,512,b,He,gi),h.needsUpdate=!0}let f={bone:{value:new se},wid:{value:n.w},px:{value:.001},sway:{value:new W},mw:{value:new Float32Array(Math.max(1,u))},bt:{value:h},hcol:{value:new ee(...e)},tl:{value:s?s.out.map(()=>new W):null}};s&&(f.pA={value:new W(...s.A)},f.pB={value:new W(...s.B)},f.pC={value:new W(...s.c)});let d=`#include <common>
attribute vec3 r0,d1,d2; attribute float rn; uniform mat4 bone; uniform float wid,px; uniform vec3 sway; varying vec3 vTan; varying float vT,vRn; varying float vCov;${i?` uniform float mw[${u}]; uniform highp sampler2D bt;`:""}${s?`
uniform vec3 tl[5],pA,pB,pC; vec3 swing(vec3 p){ vec3 d=pB-pA; float k=clamp(dot(p-pA,d)/dot(d,d),0.,1.)*4.; int i=int(min(k,3.)); return mix(tl[i],tl[i+1],k-float(i))*smoothstep(.105,.150,length((p-pC)*vec3(1.,.9,1.)))*smoothstep(.05,.0,p.z-pC.z); }`:""}`,m=v=>`float t=position.y; vec3 rp=r0+d1*(2.*t*(1.-t))+d2*(t*t)+(sway*t*t); ${i?`for(int k=0;k<${u};k++){int j=gl_InstanceID*${u}+k;rp+=texelFetch(bt,ivec2(j%512,j/512),0).xyz*mw[k];}`:""} ${s?"rp+=swing(rp);":""} vec3 tg=d1*(2.-4.*t)+d2*(2.*t); tg=dot(tg,tg)>1e-16?normalize(tg):vec3(0.,1.,0.); vec4 wp=bone*vec4(rp,1.); vec3 T=normalize(mat3(bone)*tg); vTan=T; vT=t; vRn=rn;
    vec3 vd=normalize(${v?"vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2])":"cameraPosition-wp.xyz"}); vec3 sd=cross(T,vd); float sl=length(sd); sd=sl>1e-4?sd/sl:vec3(1.,0.,0.);
    float dist=length(cameraPosition-wp.xyz); float w0=wid*(1.-.75*t*t)*(.42+.88*rn); float w=${v?"w0*2.2":"max(w0,px*dist*.55)"}; vCov=clamp(w0/w*1.6,0.,1.); vec3 transformed=wp.xyz+sd*position.x*w;`,_=new Gn({color:16777215,roughness:.5,side:Ue});_.userData.u=f,_.onBeforeCompile=v=>{Object.assign(v.uniforms,f);let b=v.vertexShader;b=ve(b,"#include <common>",d),b=ve(b,"#include <beginnormal_vertex>","vec3 objectNormal=normalize(mat3(bone)*normalize(r0-vec3(0.,HY,HZ)));".replace("HY",n.cy.toFixed(3)).replace("HZ",n.cz.toFixed(3))),b=ve(b,"#include <begin_vertex>",m(!1)),v.vertexShader=b;let y=v.fragmentShader;y=ve(y,"#include <common>",`#include <common>
uniform vec3 hcol; varying vec3 vTan; varying float vT,vRn,vCov; vec3 hT;`),y=ve(y,"#include <map_fragment>","diffuseColor.rgb=hcol*(.80+.45*vRn)*mix(.45,1.25,vT); hT=normalize((viewMatrix*vec4(vTan,0.)).xyz); if(vCov<vRn*.55) discard;"),y=ve(y,"#include <lights_physical_pars_fragment>",ve(ve(ie.lights_physical_pars_fragment,"reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );",""),"reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;","{ vec3 L=directLight.direction,V=geometryViewDir; float tl=dot(hT,L),tv=dot(hT,V); float sl=sqrt(max(0.,1.-tl*tl)),sv=sqrt(max(0.,1.-tv*tv)); float sh=.09+.05*(vRn-.5); vec3 h1=normalize(L+V); float a=dot(normalize(hT+geometryNormal*-sh),h1),b=dot(normalize(hT+geometryNormal*sh*1.8),h1); float k1=pow(max(0.,1.-a*a),70.),k2=pow(max(0.,1.-b*b),18.); float wrap=clamp(dot(geometryNormal,L)*.7+.35,0.,1.); reflectedLight.directSpecular+=directLight.color*wrap*(k1*.055+k2*.35*hcol)*(.4+.6*vT); reflectedLight.directDiffuse+=directLight.color*wrap*sl*.16*material.diffuseColor; }")),y=y.replace("#include <aomap_fragment>",`#include <aomap_fragment>
 float ha=mix(.35,1.,vT); reflectedLight.indirectDiffuse*=ha; reflectedLight.indirectSpecular*=ha*.14;`),v.fragmentShader=ve(y,"#include <opaque_fragment>",id)},_.customProgramCacheKey=()=>"hair"+!!i+!!s;let p=new hs({depthPacking:Zo,side:Ue});p.onBeforeCompile=v=>{Object.assign(v.uniforms,f);let b=v.vertexShader;b=ve(b,"#include <common>",d),b=ve(b,"#include <begin_vertex>",m(!0)),v.vertexShader=b},p.customProgramCacheKey=()=>"hairD"+!!i+!!s;let g=new ze(r,_);return g.customDepthMaterial=p,g.frustumCulled=!1,g.castShadow=g.receiveShadow=!0,g}var cl=class extends Tr{constructor(t){super([],[]),this.n=t;let e=Math.max(4,Math.ceil(Math.sqrt(t*4)/4)*4);this.size=e,this.boneMatrices=new Float32Array(e*e*4),this.boneTexture=new Ai(this.boneMatrices,e,e,He,gi),this.boneTexture.needsUpdate=!0}init(){}calculateInverses(){}pose(){}update(){}},Wi={white:14210767,orange:13784591,blue:1196444,yellow:14263572,green:1731381,brown:4006164,black:723725};async function ad(n,t,e=8){let i={};for(let s in n.img){let r=await t(n.img[s]),a=new Ze(r);a.flipY=!1,a.colorSpace=/N$/.test(s)?Ri:Mi,a.anisotropy=e,a.generateMipmaps=!0,a.minFilter=si,a.needsUpdate=!0,i[s]=a}return i}function Xv(n,t,e){let i=e.attributes.position.array,s=e.morphAttributes.position,r=s.map((l,c)=>c).slice(1),a=r.map(()=>new Float32Array(t*3)),o=[];for(let l=0;l<i.length/3;l++)for(let c of r){let h=s[c].array;if(h[l*3]||h[l*3+1]||h[l*3+2]){o.push(l);break}}for(let l=0;l<t;l++){let c=0,h=n[l*10],u=n[l*10+1],f=n[l*10+2],d=[];for(let m of o){let _=(i[m*3]-h)**2+(i[m*3+1]-u)**2+(i[m*3+2]-f)**2;if(_<25e-5){let p=1/(_+4e-6)**1.5;d.push(m,p),c+=p}}for(let m=0;m<d.length;m+=2)for(let _=0;_<r.length;_++)for(let p=0;p<3;p++)a[_][l*3+p]+=s[_+1].array[d[m]*3+p]*d[m+1]/c}return a}var hl=class{constructor(t,e,i={}){let s=this.h=t.h,r=s.bones.length;this.n=r,this.root=new ji,this.sk=new cl(r),this.lagSk=new cl(r),this.lag={tex:{value:this.lagSk.boneTexture},amt:{value:1}},this.ix={},s.bones.forEach((f,d)=>this.ix[f.n]=d);let a=this.lag,o=i.gi??15329507,l=i.belt??Wi.black,c=this.mats={skin:nd(e,a,s.fwin),gi:Kr({color:o,fx:s.bones.find(f=>f.n==="uarmL").h[0],fy:s.belt.y+.1,loose:1,double:1,weave:24,weaveK:.5,crease:1,fuzz:.55},a),lapel:Kr({color:o,weave:24,weaveK:.4,crease:.35,stitch:7,fuzz:.5},a),belt:Kr({color:s.beltc??l,rough:.72,weave:22,weaveK:.35,crease:.15,stitch:8,fuzz:.25,belt:1,wear:i.wear??.35},a),beltend0:null,beltend1:null,eyes:sd(e,a),cornea:rd(a),lashes:$n({map:e.lashes,color:1708043,alphaTest:.5,alphaToCoverage:!0,side:2,roughness:1,envMapIntensity:0},a,f=>f.replace("#include <opaque_fragment>",`outgoingLight=vec3(.010,.006,.004);
#include <opaque_fragment>`)),teeth:$n({map:e.teeth,color:16773330,roughness:.55,envMapIntensity:.22},a,f=>f.replace("#include <opaque_fragment>",`{ float dk=mix(0.,1.,smoothstep(${(s.eye[2]-.02).toFixed(4)},${(s.eye[2]+.002).toFixed(4)},vRest.z)); outgoingLight=mix(vec3(.030,.0035,.0025),outgoingLight,dk); }
#include <opaque_fragment>`),.35),chest:$n({map:e.chest,transparent:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1},a),sleeve:$n({map:e.sleeve,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1},a)};for(let f in s.mats||{}){let d={...s.mats[f]};d.map&&(d.map=e[d.map],d.map&&(d.map.wrapS=d.map.wrapT=Di)),d.kind==="plain"?c[f]=$n({color:d.color??16777215,roughness:d.rough??.6,metalness:d.metal??0,...d.map?{map:d.map}:{},...d.alpha?{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}:{},...d.double?{side:Ue}:{}},a):c[f]=Kr({color:16777215,...d},a),c[f].userData.loose=!!d.loose,c[f].userData.alpha=!!d.alpha}c.beltend0=c.beltend1=c.belt;let h=bh(a,0),u=bh(a,1);this.meshes={},this.morphs=[];for(let f in t.geo){let d=t.geo[f],m=new Xs(d,c[d.userData.m]);m.bindMode="detached",m.bind(this.sk,new se),m.frustumCulled=!1,m.boundingSphere=new tn(new W,1e4);let _=c[d.userData.m];m.customDepthMaterial=d.userData.m==="gi"||_.userData.loose?u:h;let p=/^(chest|sleeve|lashes|eyes|cornea|teeth)$/.test(f)||_.userData.alpha;m.castShadow=!p,m.receiveShadow=!0,(f==="chest"||f==="sleeve"||_.userData.alpha)&&(m.renderOrder=2),this.root.add(m),this.meshes[f]=m,d.morphAttributes.position&&this.morphs.push(m)}if(this.skirtMesh=f=>{let d=new Xs(f,c.gi);d.bindMode="detached",d.bind(this.sk,new se),d.frustumCulled=!1,d.boundingSphere=new tn(new W,1e4),d.customDepthMaterial=u,d.castShadow=d.receiveShadow=!0,this.meshes.skirt&&this.root.remove(this.meshes.skirt),this.root.add(d),this.meshes.skirt=d},t.hair){t.hair.cy=s.eye[1]+.03,t.hair.cz=s.eye[2]-.09;let f=t.hair,d=s.hair.brow;t.browM||(t.browM=Xv(f.a,d,t.geo.body)),this.pony=rl.find(f.a.subarray(d*10),f.n-d,[0,f.cy,f.cz],s.bones[this.ix.head].h),this.hair=wh({...f,n:f.n-d,a:f.a.subarray(d*10)},null,s.hairc,null,this.pony),this.brow=wh({...f,w:f.bw,n:d,a:f.a.subarray(0,d*10)},null,s.browc||s.hairc,t.browM),this.brow.castShadow=!1,this.root.add(this.hair,this.brow)}this.mor=s.mor||["blink","angry","shout","pain"],this.face=this.mor.map(()=>0);for(let f=0;f<r;f++)this.setBone(f,[1,0,0,0,1,0,0,0,1],s.bones[f].h);this.flush()}setBone(t,e,i,s=this.sk){let r=s.boneMatrices,a=t*16,o=this.h.bones[t].h;r[a]=e[0],r[a+1]=e[1],r[a+2]=e[2],r[a+4]=e[3],r[a+5]=e[4],r[a+6]=e[5],r[a+8]=e[6],r[a+9]=e[7],r[a+10]=e[8],r[a+12]=i[0]-(e[0]*o[0]+e[3]*o[1]+e[6]*o[2]),r[a+13]=i[1]-(e[1]*o[0]+e[4]*o[1]+e[7]*o[2]),r[a+14]=i[2]-(e[2]*o[0]+e[5]*o[1]+e[8]*o[2]),r[a+15]=1}flush(){if(this.pony){let t=this.hair.material.userData.u.tl.value;this.pony.out.forEach((e,i)=>t[i].set(e[0],e[1],e[2]))}if(this.lagInit||(this.lagSk.boneMatrices.set(this.sk.boneMatrices),this.lagInit=1),this.sk.boneTexture.needsUpdate=!0,this.lagSk.boneTexture.needsUpdate=!0,this.hair){for(let e of[this.hair,this.brow])e.material.userData.u.bone.value.fromArray(this.sk.boneMatrices,this.ix.head*16);let t=this.brow.material.userData.u.mw.value;for(let e=1;e<this.face.length;e++)t[e-1]=this.face[e]}{let t=0;this.mor.forEach((i,s)=>{(i==="blink"||i==="pain")&&(t+=this.face[s])});let e=Math.min(1,Math.max(0,(t-.55)/.35));this.meshes.eyes&&(this.meshes.eyes.material.userData.lid.value=e,this.meshes.cornea&&(this.meshes.cornea.visible=e<.6))}for(let t of this.morphs)for(let e=0;e<this.face.length;e++)if(t.morphTargetInfluences[e]=this.face[e],this.fistW&&t.morphTargetInfluences.length>=this.face.length+2)for(let i=0;i<2;i++){let s=this.fistW[i];t.morphTargetInfluences[this.face.length+i]=s*s}}dispose(){this.root.traverse(t=>{t.customDepthMaterial&&t.customDepthMaterial.dispose()});for(let t in this.mats)this.mats[t]?.dispose();for(let t of[this.hair,this.brow])t&&(t.geometry.dispose(),t.material.userData.u.bt?.value?.dispose(),t.material.dispose());this.meshes.skirt?.geometry.dispose(),this.sk.boneTexture.dispose(),this.lagSk.boneTexture.dispose(),this.root.removeFromParent()}alt(t){for(let e in this.mats){let i=this.mats[e]?.userData.u;i?.alt&&!/^belt/.test(e)&&(i.alt.value=t?1:0)}}setBelt(t){/კიოკუშინ/.test(this.h.style||"\u10D9\u10D8\u10DD\u10D9\u10E3\u10E8\u10D8\u10DC\u10D8")&&this.h.beltc===void 0&&this.mats.belt.color.setHex(t)}};function ul(n){let t=new DataView(n),e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e;for(let r in i){let a=i[r];a.Q=new Int16Array(n.slice(s+a.q,s+a.q+a.n*22*8));let o=new Float32Array(n.slice(s+a.p,s+a.p+a.n*11*4));a.loc=new Float32Array(a.n*3),a.root=new Float32Array(a.n*2),a.ank=new Float32Array(a.n*6);for(let l=0;l<a.n;l++)a.loc.set(o.subarray(l*11,l*11+3),l*3),a.root.set(o.subarray(l*11+3,l*11+5),l*2),a.ank.set(o.subarray(l*11+5,l*11+11),l*6)}return i}var qv="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",nr=`precision highp float; varying vec2 u;
`,dl=`bool ok(vec3 c){ uvec3 q=floatBitsToUint(c)&0x7f800000u; return q.x!=0x7f800000u&&q.y!=0x7f800000u&&q.z!=0x7f800000u; }
vec3 cl(vec3 c){ return ok(c)?clamp(c,0.,40.):vec3(0.); }
vec3 mend(sampler2D t,vec2 p,vec2 e){ vec3 c=texture2D(t,p).rgb; if(ok(c))return clamp(c,0.,40.); vec3 s=vec3(0.); float w=0.; for(int i=1;i<4;i++){ for(int j=0;j<8;j++){ float a=float(j)*.7854; vec3 q=texture2D(t,p+vec2(cos(a),sin(a))*float(i)*2.*e).rgb; if(ok(q)){s+=clamp(q,0.,40.);w+=1.;} } if(w>1.5)break; } return w>0.?s/w:vec3(0.); }
`,Kv=nr+dl+`uniform sampler2D a; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c=cl(texture2D(a,u+o*px).rgb); if(first>.5){ float l=max(c.r,max(c.g,c.b)); c*=max(0.,l-1.15)/max(l,1e-4); c=min(c,vec3(9.)); c/=1.+.12*l; } return c; }
void main(){ gl_FragColor=vec4((s(vec2(0.))*4.+s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))/8.,1.); }`,Yv=nr+dl+"uniform sampler2D a,b; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); c+=texture2D(b,u+vec2(-1.,0.)*px*2.).rgb+texture2D(b,u+vec2(1.,0.)*px*2.).rgb+texture2D(b,u+vec2(0.,-1.)*px*2.).rgb+texture2D(b,u+vec2(0.,1.)*px*2.).rgb; c+=2.*(texture2D(b,u+px*vec2(-1.,1.)).rgb+texture2D(b,u+px*vec2(1.,1.)).rgb+texture2D(b,u+px*vec2(1.,-1.)).rgb+texture2D(b,u+px*vec2(-1.,-1.)).rgb); gl_FragColor=vec4(cl(texture2D(a,u).rgb+c/12.*k),1.); }",$v=nr+dl+"uniform sampler2D a,d; uniform vec2 nf,px; uniform float foc,rng,mx; void main(){ float z=texture2D(d,u).r*2.-1.; z=2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x)); float c=(z-foc)/z*rng; c=sign(c)*max(0.,abs(c)-1.6); c=clamp(c,-mx,mx); vec3 q=mend(a,u,px); gl_FragColor=vec4(min(q,vec3(5.)),c); }",Zv=nr+"uniform sampler2D a; uniform vec2 px; float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} void main(){ vec4 c=texture2D(a,u); vec3 s=c.rgb; float w=1.; float mc=max(0.,c.a); float th=h(gl_FragCoord.xy)*6.283; for(int i=0;i<40;i++){ float r=sqrt((float(i)+.5)/40.); float t=float(i)*2.39996+th; float R=r*MX; vec4 q=texture2D(a,u+vec2(cos(t),sin(t))*R*px); float qc=abs(q.a); if(q.a>c.a+.6)qc=min(qc,abs(c.a)*1.5); float k=smoothstep(R-1.,R+.5,qc); k*=1.+dot(q.rgb,vec3(.3))*.12; s+=q.rgb*k; w+=k; } gl_FragColor=vec4(s/w,smoothstep(.6,2.2,abs(c.a))); }".replace("MX","9."),Jv=nr+dl+`uniform sampler2D a,bl,df; uniform float expo,bloom,dof,vig,grain,time,sat,con,flash,ab,sharp,fade,aspect; uniform vec2 px; uniform vec3 lift,gain; uniform vec4 rad;
vec3 agx(vec3 v){ const mat3 m=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); v=m*v; v=clamp(log2(max(v,1e-10)),-12.47393,4.026069); v=(v+12.47393)/16.5; vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232; return v; }
vec3 agxInv(vec3 v){ const mat3 m=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return m*v; }
vec3 src(vec2 p){ vec3 c=mend(a,p,px); if(dof>.001){ vec4 b=texture2D(df,p); c=mix(c,b.rgb,b.a*dof); } return c; }
void main(){ vec2 q=u; vec2 d=(u-.5); vec3 c=src(q);
  if(rad.z>.001){ vec2 v=(rad.xy-u)*rad.z; vec3 s=c; for(int i=1;i<8;i++)s+=src(u+v*float(i)/8.); c=s/8.; }
  if(sharp>.001){ vec3 n=mend(a,u+vec2(px.x,0.),px)+mend(a,u-vec2(px.x,0.),px)+mend(a,u+vec2(0.,px.y),px)+mend(a,u-vec2(0.,px.y),px); vec3 e=c*4.-n; vec3 l=c+.05; c+=clamp(e/l,-1.2,1.2)*l*sharp*(1.-dof); c=max(c,0.); }
  if(ab>.0001&&rad.z<=.001){ c.r=src(u+d*ab).r; c.b=src(u-d*ab).b; }
  c+=texture2D(bl,u).rgb*bloom; c*=expo; c=agx(c); 
  c=pow(max(c,0.),vec3(con))*gain+lift*(1.-c); float l=dot(c,vec3(.2126,.7152,.0722)); c=max(l+(c-l)*sat,0.); c=agxInv(c);
  vec2 e=d*vec2(mix(1.,aspect,.45),1.); c*=1.-vig*smoothstep(.28,.95,length(e)*1.15); float g=fract(sin(dot(gl_FragCoord.xy+time*61.,vec2(12.9898,78.233)))*43758.5453)-.5; c+=g*grain*(1.-.6*l); c=mix(c,vec3(1.),flash); c*=fade; gl_FragColor=vec4(clamp(c,0.,1.),1.); }`,jv=nr+`uniform sampler2D a; uniform vec2 px; float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){ vec3 m=texture2D(a,u).rgb; float lm=L(m),n=L(texture2D(a,u+vec2(0.,px.y)).rgb),s=L(texture2D(a,u-vec2(0.,px.y)).rgb),e=L(texture2D(a,u+vec2(px.x,0.)).rgb),w=L(texture2D(a,u-vec2(px.x,0.)).rgb); float mn=min(lm,min(min(n,s),min(e,w))),mx=max(lm,max(max(n,s),max(e,w))),r=mx-mn; if(r<max(.045,mx*.10)){gl_FragColor=vec4(m,1.);return;}
 float nw=L(texture2D(a,u+px*vec2(-1.,1.)).rgb),ne=L(texture2D(a,u+px).rgb),sw=L(texture2D(a,u-px).rgb),se=L(texture2D(a,u+px*vec2(1.,-1.)).rgb); float hz=abs(nw+sw-2.*w)+2.*abs(n+s-2.*lm)+abs(ne+se-2.*e),vt=abs(nw+ne-2.*n)+2.*abs(w+e-2.*lm)+abs(sw+se-2.*s); bool h=hz>=vt; float a1=h?s:w,a2=h?n:e; vec2 st=h?vec2(0.,px.y):vec2(px.x,0.); float g1=abs(a1-lm),g2=abs(a2-lm); bool neg=g1>=g2; if(neg)st=-st; float avg=.5*(lm+(neg?a1:a2)),gr=.25*max(g1,g2); vec2 p=u+st*.5,d=h?vec2(px.x,0.):vec2(0.,px.y),p1=p-d,p2=p+d; float e1=0.,e2=0.; bool d1=false,d2=false; for(int i=0;i<9;i++){ float k=i<3?1.:i<6?2.:4.; if(!d1){e1=L(texture2D(a,p1).rgb)-avg;d1=abs(e1)>=gr;if(!d1)p1-=d*k;} if(!d2){e2=L(texture2D(a,p2).rgb)-avg;d2=abs(e2)>=gr;if(!d2)p2+=d*k;} if(d1&&d2)break; }
 float q1=h?u.x-p1.x:u.y-p1.y,q2=h?p2.x-u.x:p2.y-u.y; bool c=q1<q2; float o=.5-min(q1,q2)/(q1+q2); bool ok=((c?e1:e2)<0.)!=(lm-avg<0.); o=ok?o:0.; float sb=clamp(abs((2.*(n+s+e+w)+nw+ne+sw+se)/12.-lm)/r,0.,1.); sb=smoothstep(0.,1.,sb);o=max(o,sb*sb*.5); gl_FragColor=vec4(texture2D(a,u+st*o).rgb,1.); }`,Zn=[{name:"ultra",px:1,msaa:4,shadow:2048,mirror:.75,mhair:2500,hair:1,taps:24,soft:26,dof:1,bloom:6},{name:"high",px:.85,msaa:4,shadow:2048,mirror:.5,mhair:800,hair:.8,taps:16,soft:24,dof:1,bloom:5},{name:"mid",px:.7,msaa:4,shadow:1024,mirror:.35,mhair:0,hair:.55,taps:10,soft:12,dof:1,bloom:5},{name:"low",px:.55,msaa:2,shadow:1024,mirror:.25,mhair:0,hair:.35,taps:6,soft:10,dof:0,bloom:4}],fl=class{constructor(t,e,i={}){let s=this.r=new el({canvas:t,context:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=ds,s.toneMapping=Vi,s.outputColorSpace=cs,s.autoClear=!0,s.info.autoReset=!1,this.canvas=t,this.scene=new Ws,this.cam=new ii(34,1,.08,70),this.tri=new qe,this.tri.setAttribute("position",new Ie([-1,-1,0,3,-1,0,-1,3,0],3)),this.qs=new Ws,this.qc=new us,this.qm=new ze(this.tri),this.qm.frustumCulled=!1,this.qs.add(this.qm);let r=(o,l)=>new Ne({vertexShader:qv,fragmentShader:o,uniforms:Object.fromEntries(Object.entries(l).map(([c,h])=>[c,{value:h}])),depthTest:!1,depthWrite:!1}),a=()=>new Qt;this.mDown=r(Kv,{a:null,px:a(),first:0}),this.mUp=r(Yv,{a:null,b:null,px:a(),k:.8}),this.mCoc=r($v,{a:null,d:null,px:a(),nf:a(),foc:3,rng:20,mx:9}),this.mBok=r(Zv,{a:null,px:a()}),this.mFin=r(Jv,{a:null,bl:null,df:null,expo:1.75,bloom:.06,dof:0,vig:.22,grain:.016,time:0,sat:1.22,con:1.16,flash:0,ab:0,sharp:.05,fade:1,aspect:1.7,px:a(),lift:new W(0,0,.004),gain:new W(1,1,1),rad:new ce}),this.look=this.mFin.uniforms,this.mAA=r(jv,{a:null,px:a()}),this.focus={on:0,dist:3,range:20},this.tier=i.tier??0,this.dyn=1,this.lights(),this.t=0}lights(){let t=this.scene,e=(r,a)=>{let o=new kr(r,a);return t.add(o,o.target),o},i=this.key=e(16774116,2.3);i.castShadow=!0;let s=i.shadow.camera;s.near=.5,s.far=9,i.shadow.bias=-5e-4,i.shadow.normalBias=.014,i.shadow.radius=2.2,this.rim=e(12571903,1.5),this.fill=e(16773340,.55),this.rim2=e(16765604,.8)}env(t,e=.62){let i=new tr(this.r);this.envT?.dispose(),this.envT=i.fromEquirectangular(t),this.scene.environment=this.envT.texture,this.scene.environmentIntensity=e,i.dispose()}rt(t,e,i={}){return new Si(Math.max(1,t|0),Math.max(1,e|0),{type:vi,format:He,minFilter:Ce,magFilter:Ce,depthBuffer:!1,...i})}resize(t,e,i=1){this.cssW=t,this.cssH=e,this.dpr=i;let s=Zn[this.tier],r=Math.round(t*i*s.px*this.dyn),a=Math.round(e*i*s.px*this.dyn);if(this.W===r&&this.H===a&&this.tt===this.tier)return;this.W=r,this.H=a,this.tt=this.tier,this.r.setPixelRatio(1),this.r.setSize(r,a,!1);for(let u of this.all||[])u.depthTexture?.dispose(),u.dispose();let o=new en(r,a,Ui);this.main=this.rt(r,a,{samples:s.msaa,depthBuffer:!0,depthTexture:o}),this.mir=this.rt(r*s.mirror,a*s.mirror,{samples:s.msaa>2&&s.mirror>.4?4:0,depthBuffer:!0}),this.bl=[];let l=r>>1,c=a>>1;for(let u=0;u<s.bloom;u++)this.bl.push([this.rt(l,c),this.rt(l,c)]),l=Math.max(2,l>>1),c=Math.max(2,c>>1);this.hf=this.rt(r>>1,a>>1),this.hf2=this.rt(r>>1,a>>1),this.ldr=this.rt(r,a,{type:mi}),this.all=[this.ldr,this.main,this.mir,this.hf,this.hf2,...this.bl.flat()];let h=this.key.shadow;if(h.mapSize.x!==s.shadow&&(h.mapSize.set(s.shadow,s.shadow),h.map?.dispose(),h.map=null),this.arena?.floorMat){let u=this.arena.floorMat.defines;u.TAPS=s.taps,u.SOFT=s.soft.toFixed(1),this.arena.floorMat.needsUpdate=!0}}pass(t,e,i){for(let s in e)t.uniforms[s].value=e[s];this.qm.material=t,this.r.setRenderTarget(i),this.r.render(this.qs,this.qc)}place(t,e){let i=this.key,s=[e[2],-e[0]],r=(l,c,h,u)=>{l.position.set(t[0]+e[0]*c+s[0]*h,u,t[2]+e[2]*c+s[1]*h),l.target.position.set(t[0],.8,t[2]),l.target.updateMatrixWorld()};r(i,1.7,-1.5,5),r(this.rim,-3.2,2.4,2.9),r(this.fill,2.6,3.2,1.1),r(this.rim2,-3,-3,2);let a=i.shadow.camera,o=this.shR||2.3;a.right!==o&&(a.left=a.bottom=-o,a.right=a.top=o,a.updateProjectionMatrix())}render(t={}){let e=this.r,i=Zn[this.tier],s=this.cam,r=this.arena;e.info.reset(),s.aspect=this.W/this.H,s.updateProjectionMatrix(),s.updateMatrixWorld();let a=t.hairs||[],o=2*Math.tan(s.fov*Math.PI/360)/this.H;for(let p of t.brows||[])p.material.userData.u.px.value=o;for(let p of a){let g=p.material.userData.u;g.px.value=o;let v=t.hairDist?.(p)??3,b=p.userData.n??=p.geometry.instanceCount,y=Math.min(1,.16+1.15/(v*v*(s.fov/30)**2));p.userData.lod=Math.floor(b*Math.min(i.hair,y)),g.wid.value=(p.userData.w??=g.wid.value)*Math.sqrt(b/Math.max(1,p.userData.lod))*.9,p.geometry.instanceCount=p.userData.lod}let l=!1;r&&!t.noMirror&&(l=r.renderMirror(e,this.scene,s,this.mir,()=>{for(let p of a)p.geometry.instanceCount=Math.min(p.userData.lod,i.mhair),p.userData.kw=p.material.userData.u.wid.value,p.material.userData.u.wid.value*=2;r.shadow(this.key)},()=>{for(let p of a)p.geometry.instanceCount=p.userData.lod,p.material.userData.u.wid.value=p.userData.kw})),r&&r.shadow(this.key),e.shadowMap.autoUpdate=!l,l||(e.shadowMap.needsUpdate=!0),e.setRenderTarget(this.main),e.render(this.scene,s),e.shadowMap.autoUpdate=!0,this.tris=e.info.render.triangles,this.calls=e.info.render.calls;let c=this.main.texture,h=0,u=this.focus;i.dof&&u.on>.01&&(h=Math.min(1,u.on*1.5),this.pass(this.mCoc,{a:c,px:new Qt(1/this.W,1/this.H),d:this.main.depthTexture,nf:new Qt(s.near,s.far),foc:u.dist,rng:u.range*u.on*this.H/900,mx:9},this.hf),this.pass(this.mBok,{a:this.hf.texture,px:new Qt(1/this.hf.width*this.H/900,1/this.hf.height*this.H/900)},this.hf2));let f=c,d=this.W,m=this.H;this.bl.forEach(([p],g)=>{this.pass(this.mDown,{a:f,px:new Qt(1/d,1/m),first:g?0:1},p),f=p.texture,d=p.width,m=p.height});let _=this.bl.at(-1)[0].texture;for(let p=this.bl.length-2;p>=0;p--){let[g,v]=this.bl[p],b=this.bl[p+1][0];this.pass(this.mUp,{a:g.texture,b:_,px:new Qt(1/b.width,1/b.height),k:.85},v),_=v.texture}this.pass(this.mFin,{a:c,bl:_,df:this.hf2.texture,dof:h,time:this.t%10,px:new Qt(1/this.W,1/this.H),aspect:this.W/this.H},i.dof?this.ldr:null),i.dof&&this.pass(this.mAA,{a:this.ldr.texture,px:new Qt(1/this.W,1/this.H)},null)}};var pl=`attribute vec3 rad; varying vec3 vP,vN; centroid varying vec3 vC; centroid varying vec2 vU; varying vec4 vR; uniform mat4 refl;
void main(){ vP=position; vN=normal; vU=uv; vC=rad; vR=refl*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,gl=`precision highp float; precision highp sampler2DShadow; varying vec3 vP,vN; centroid varying vec3 vC; centroid varying vec2 vU; varying vec4 vR;
uniform sampler2D probe,nz; uniform vec3 room; uniform float lmK,dim; uniform vec3 dimC;
#define PI 3.14159265
vec3 env(vec3 p,vec3 d,float rough){ // the probe was taken in the middle of the room: bend the ray so it meets the walls where they really are
  d+=1e-5; vec3 lo=vec3(-room.x,0.,-room.z),hi=vec3(room.x,room.y,room.z); vec3 t=max((lo-p)/d,(hi-p)/d); float k=min(t.x,min(t.y,t.z)); vec3 q=normalize(p+d*k-vec3(0.,1.25,0.));
  vec2 u=vec2(atan(q.x,-q.z)/(2.*PI)+.5,acos(clamp(q.y,-1.,1.))/PI); return textureLod(probe,u,rough*7.5).rgb; }
float fres(float c,float f0){ float k=1.-c; float k2=k*k; return f0+(1.-f0)*k2*k2*k; }
vec3 nmap(vec3 n,vec3 t){ vec3 a=abs(n.y)>.9?vec3(1.,0.,0.):vec3(0.,1.,0.); vec3 T=normalize(cross(a,n)),B=cross(n,T); return normalize(T*t.x+B*t.y+n*max(t.z,.2)); }
`,Qv=gl+`uniform sampler2D lm,pore,crease; uniform sampler2DShadow sh; uniform mat4 shM; uniform vec4 occ[OCC]; uniform float shOn,shTexel; uniform vec3 blue,red;
float teeth(float s){ s=fract(s*7.)*2.; float a=smoothstep(.30,.42,s)-smoothstep(1.30,1.42,s); return (a-.5)*.030; }
float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){
  vec2 p=vP.xz; vec2 q=p+vec2(teeth(p.y),teeth(p.x)); vec2 c=floor(q+.5*0.); vec2 f=fract(q); vec2 cc=c+.5; float r=max(abs(cc.x)/1.0,abs(cc.y)-1.); // 1 metre tiles
  float ring=step(2.,r)*step(r,3.); vec3 alb=mix(blue,red,ring);
  float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); float w=max(fwidth(q.x),fwidth(q.y)); float seam=1.-smoothstep(.0025,.0055+w*1.1,e); seam*=clamp(.010/max(w,.004),0.,1.); float bev=1.-smoothstep(.0,.014+w,e);
  float dist=length(cameraPosition-vP); float n1=texture2D(nz,p*.11).r,n2=texture2D(nz,p*.37+.3).g,n3=texture2D(nz,p*1.9).b; 
  alb*=(.95+.10*hash(c+7.))*(.95+.10*mix(n1,n2,.5)); alb*=1.-.05*smoothstep(.5,.95,n3*n2*1.9); // worn tiles never match exactly
  vec3 g=texture2D(crease,p*vec2(1.7,1.7)).xyz*2.-1.; vec2 pq=mat2(.707,.707,-.707,.707)*p*15.; vec3 pr=texture2D(pore,pq).xyz*2.-1.; float fd=clamp(1.25-dist*.17,0.,1.);
  vec3 N=normalize(vec3(g.x*.004+pr.x*.16*fd,1.,g.y*.004+pr.y*.16*fd)); alb*=mix(1.,.86+.28*texture2D(pore,pq).a,fd*.8);
  vec3 L=texture2D(lm,vU).rgb; L=L*L*lmK;
  // soft shadow of the key light, then sky occlusion from each limb
  float s=1.; if(shOn>.5){ vec4 sp=shM*vec4(vP,1.); vec3 u=sp.xyz/sp.w; if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){ s=0.; float a=6.283*hash(gl_FragCoord.xy); for(int i=0;i<TAPS;i++){ float fi=float(i)+.5; float rr=sqrt(fi/float(TAPS))*SOFT; float th=fi*2.39996+a; s+=texture(sh,vec3(u.xy+vec2(cos(th),sin(th))*rr*shTexel,u.z-.0012)); } s/=float(TAPS); vec2 b=smoothstep(vec2(0.),vec2(.06),u.xy)*smoothstep(vec2(1.),vec2(.94),u.xy); s=mix(1.,s,b.x*b.y);} }
  float ao=1.; for(int i=0;i<OCC;i++){ vec4 o=occ[i]; vec3 d=o.xyz-vP; float d2=max(dot(d,d),1e-6); float k=o.w*o.w/max(d2,o.w*o.w); ao*=1.-min(.92,k*max(0.,d.y)/sqrt(d2)*1.0); }
  vec3 dif=alb*L*mix(vec3(.42,.44,.50),vec3(1.),s)*ao;
  vec3 V=normalize(cameraPosition-vP),R=reflect(-V,N); float c1=max(dot(N,V),0.); vec3 sp=env(vP,vec3(R.x,abs(R.y)+.02,R.z),.50)*fres(c1,.028)*.80*mix(.35,1.,ao*ao)*(1.-bev*.5);
  vec3 col=dif*(1.-seam*.82)*(1.-bev*.10)+sp*(1.-seam); col=mix(col,col*dimC,dim); gl_FragColor=vec4(clamp(col,0.,30.),1.); }`,tx=gl+`uniform sampler2D lm,tex,texN,crease; uniform vec2 size; uniform vec3 alb0; uniform float wood;
void main(){ vec3 L=texture2D(lm,vU).rgb; L=L*L*lmK; vec2 m=vU*size; vec3 alb=alb0,N=vN; float ro=.75,f0=.03,k=.25;
  if(wood>.5){ vec2 u=m/vec2(.96,2.3); alb=texture2D(tex,u).rgb; alb=pow(alb,vec3(2.2)); alb*=.90+.2*texture2D(nz,m*.23).r; N=nmap(vN,texture2D(texN,u).xyz*2.-1.); ro=.42; f0=.045; k=1.; }
  else { float a=texture2D(nz,m*.17).r,b=texture2D(nz,m*.9).g; alb*=.985+.02*a+.01*b+.02*(texture2D(nz,m*7.).b-.5); vec3 g=texture2D(crease,m*1.3).xyz*2.-1.; N=nmap(vN,vec3(g.xy*.012,1.)); }
  vec3 V=normalize(cameraPosition-vP),R=reflect(-V,N); vec3 col=alb*L*(1.+.25*(dot(N,vN)-1.))+env(vP,R,ro)*fres(max(dot(N,V),0.),f0)*k; col=mix(col,col*dimC,dim); gl_FragColor=vec4(clamp(col,0.,30.),1.); }`,ex=gl+`uniform sampler2D tex; uniform float kind;
void main(){ vec3 c=vC*vC*lmK; vec3 N=normalize(gl_FrontFacing?vN:-vN); vec3 V=normalize(cameraPosition-vP),R=reflect(-V,N); float nv=max(dot(N,V),0.); vec3 col=c;
  if(kind<.5) col=c+env(vP,R,.55)*fres(nv,.04)*.5;            // matt
  else if(kind<1.5) col=c+min(env(vP,R,.30),vec3(3.))*fres(nv,.045);        // gloss
  else if(kind<2.5) col=c*.25+min(env(vP,R,.36),vec3(4.))*vec3(.62,.63,.66)*mix(1.,1.6,fres(nv,0.)); // galvanised metal
  else if(kind<3.5) col=c;                                     // lamps, sky
  else if(kind<4.5){ vec3 a=texture2D(tex,vU).rgb; a*=a; vec3 Nb=normalize(mix(vec3(sign(N.x),0.,0.),N,.10)); col=a*c+min(env(vP,reflect(-V,Nb),.80),vec3(1.2))*fres(max(dot(Nb,V),0.),.03)*.28; } // printed vinyl
  else col=c*(1.+.35*pow(1.-nv,2.));                           // cloth
  if(kind<2.5||kind>3.5) col=mix(col,col*dimC,dim); else col*=mix(1.,.55,dim); gl_FragColor=vec4(clamp(col,0.,30.),1.); }`,ix=gl+"uniform sampler2D rt; void main(){ vec2 u=vR.xy/vR.w; vec3 c=texture2D(rt,u).rgb; { uvec3 q=floatBitsToUint(c)&0x7f800000u; if(q.x==0x7f800000u||q.y==0x7f800000u||q.z==0x7f800000u)c=vec3(.2); } c=clamp(c,0.,40.)*vec3(.80,.85,.84); vec3 V=normalize(cameraPosition-vP); float z=vP.z+5.8; float s=abs(fract(z/1.45+.5)-.5)*1.45; float e=1.-smoothstep(.001,.005,s); float sm=texture2D(nz,vP.zy*.6).r*texture2D(nz,vP.zy*2.3).g; c+=vec3(.008,.010,.011)*(1.+sm*3.); c*=1.-e*.10; gl_FragColor=vec4(c,1.); }",vl=`precision highp float; precision highp sampler2DShadow; varying vec3 vP,vN;
uniform sampler2D probe,nz; uniform vec3 room,sun,sunC,fogC,fogS,dimC; uniform float lmK,dim,fogD,time;
#define PI 3.14159265
vec3 env(vec3 p,vec3 d,float rough){ d+=1e-5; vec3 lo=vec3(-room.x,0.,-room.z),hi=vec3(room.x,room.y,room.z); vec3 t=max((lo-p)/d,(hi-p)/d); float k=min(t.x,min(t.y,t.z)); vec3 q=normalize(p+d*k-vec3(0.,1.25,0.));
  vec2 u=vec2(atan(q.x,-q.z)/(2.*PI)+.5,acos(clamp(q.y,-1.,1.))/PI); return textureLod(probe,u,rough*7.5).rgb; }
float fres(float c,float f0){ float k=1.-c; float k2=k*k; return f0+(1.-f0)*k2*k2*k; }
vec3 nrm(vec3 v){ float d=dot(v,v); return d>1e-10?v*inversesqrt(d):vec3(0.,1.,0.); }
vec4 done(vec3 c,vec3 p,float a){ vec3 v=p-cameraPosition; float d=length(v); float f=1.-exp(-max(0.,d-5.)*fogD); float g=pow(max(dot(v/max(d,1e-3),sun),0.),5.); c=mix(c,mix(fogC,fogS,g),f); c=mix(c,c*dimC,dim); uvec3 q=floatBitsToUint(c)&0x7f800000u; if(q.x==0x7f800000u||q.y==0x7f800000u||q.z==0x7f800000u)c=vec3(.1); return vec4(clamp(c,0.,30.),a); }
// loose ground: two copies of the texture shifted by a slow noise, so the eye finds no repeat
vec4 tile(sampler2D t,vec2 u,float bomb){ if(bomb<.5)return texture2D(t,u); float k=texture2D(nz,u*.13).r*6.; float i=floor(k),f=fract(k); vec2 dx=dFdx(u),dy=dFdy(u); vec4 a=textureGrad(t,u+sin(vec2(3.,7.)*i)*.5,dx,dy),b=textureGrad(t,u+sin(vec2(3.,7.)*(i+1.))*.5,dx,dy); return mix(a,b,smoothstep(.2,.8,f-.1*dot(a.rgb-b.rgb,vec3(1.)))); }
`,od=`attribute vec3 rad; attribute vec2 tuv; varying vec3 vP,vN; varying vec3 vC; varying vec2 vU,vT; uniform vec3 qLo,qSp; uniform vec4 tq;
void main(){ vP=qLo+position*qSp; vN=normal; vU=uv; vT=tq.xy+tuv*tq.zw; vC=rad; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,nx=vl+`varying vec2 vU,vT; uniform sampler2D rt; uniform mat4 refl; uniform float wet,hasRt; uniform sampler2D lm,tA,tN; uniform sampler2DShadow sh; uniform mat4 shM; uniform vec4 occ[OCC]; uniform float shOn,shTexel,tS,bomb,gloss,ro; uniform vec3 tint,shC;
float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
#ifdef WET
vec2 ring(vec2 p,float s,float o){ vec2 c=floor(p*s),f=fract(p*s)-.5; float h=hash(c+o),t=fract(time*(.9+.5*h)+h*7.); vec2 q=f-(vec2(hash(c+o+3.),hash(c+o+5.))-.5)*.5; float r=length(q),R=t*.42; float w=sin((r-R)*60.)*exp(-pow((r-R)*22.,2.))*(1.-t)*(1.-t); return r>1e-4?q/r*w:vec2(0.); }
vec3 glass(vec3 p,vec2 n,float spread,float a){ // the mirrored picture, smeared up and down the way wet asphalt does it
  vec4 q=refl*vec4(p,1.); vec2 u=q.xy/q.w+n; vec3 s=vec3(0.); float w=0.; for(int i=0;i<12;i++){ float t=(float(i)+a)/12.; vec2 v=u+vec2((fract(a*7.+float(i)*.618)-.5)*.30,t*1.6-.45)*spread; v.y=clamp(v.y,.002,.998); float k=1.-t*.75; vec3 c=texture2D(rt,clamp(v,vec2(.002),vec2(.998))).rgb; uvec3 z=floatBitsToUint(c)&0x7f800000u; if(z.x==0x7f800000u||z.y==0x7f800000u||z.z==0x7f800000u)continue; k/=1.+max(c.r,max(c.g,c.b))*.55; s+=min(c,vec3(7.))*k; w+=k; } return s/max(w,.01); }
#endif
void main(){ vec2 u=vT/tS,p=vP.xz; float dist=length(cameraPosition-vP); float n1=texture2D(nz,p*.09).r,n2=texture2D(nz,p*.31+.3).g,n3=texture2D(nz,p*1.3).b;
  vec3 alb=tile(tA,u,bomb).rgb; alb=pow(alb,vec3(2.2))*tint; alb*=(.80+.40*n1)*(.90+.20*n2); vec3 t=tile(tN,u,bomb).xyz*2.-1.; vec3 N=nrm(vec3(t.x,max(t.z,.25),t.y));
  
  #ifdef WET
   float pud=smoothstep(.50,.575,texture2D(nz,p*.052+.17).r*.62+texture2D(nz,p*.17+.4).g*.30+n3*.08)*wet; float damp=.5+.5*smoothstep(.3,.7,n2); alb*=mix(1.,.50,pud); N=nrm(mix(N,vec3(0.,1.,0.),pud*.97)); float nearK=clamp(1.3-dist*.13,0.,1.); vec2 rg=(ring(p,2.3,1.)+ring(p+.37,3.1,9.)+ring(p*1.02+.71,4.3,17.))*nearK; N=nrm(N+vec3(rg.x,0.,rg.y)*mix(.05,.55,pud));
  #endif
  vec3 L=texture2D(lm,vU).rgb; L=L*L*lmK; float lum=dot(L,vec3(.33)); float sunny=clamp(lum/max(dot(sunC,vec3(.33))*max(sun.y,.05)*.318,1e-3)-.35,0.,1.); vec3 rel=vec3(1.+(dot(N,sun)-sun.y)/max(sun.y,.22)*.62*sunny+(N.y-1.)*.55); rel=clamp(rel,.12,2.6);
  float s=1.; if(shOn>.5){ vec4 sp=shM*vec4(vP,1.); vec3 q=sp.xyz/sp.w; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ s=0.; float a=6.283*hash(gl_FragCoord.xy); for(int i=0;i<TAPS;i++){ float fi=float(i)+.5; float rr=sqrt(fi/float(TAPS))*SOFT; float th=fi*2.39996+a; s+=texture(sh,vec3(q.xy+vec2(cos(th),sin(th))*rr*shTexel,q.z-.0012)); } s/=float(TAPS); vec2 b=smoothstep(vec2(0.),vec2(.06),q.xy)*smoothstep(vec2(1.),vec2(.94),q.xy); s=mix(1.,s,b.x*b.y);} }
  float ao=1.; for(int i=0;i<OCC;i++){ vec4 o=occ[i]; vec3 d=o.xyz-vP; float d2=max(dot(d,d),1e-6); float k=o.w*o.w/max(d2,o.w*o.w); ao*=1.-min(.92,k*max(0.,d.y)/sqrt(d2)); }
  vec3 dif=alb*L*rel*mix(shC,vec3(1.),s)*ao; vec3 V=normalize(cameraPosition-vP),Ns=normalize(mix(vec3(0.,1.,0.),N,.5)),R=reflect(-V,Ns); float c1=max(dot(Ns,V),0.); float wetK=.55+.9*smoothstep(.35,.75,n2*.6+n3*.4);
  vec3 sp;
  #ifdef WET
   vec3 E=vec3(0.); float rr=mix(ro*1.5,.07,pud); for(int i=0;i<3;i++)E+=min(env(vP,vec3(R.x,(abs(R.y)+.02)*(.55+.75*float(i)),R.z),rr),vec3(6.)); E/=3.; if(hasRt>.5){ float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec2 nn=vec2(dot(N.xz,vec2(viewMatrix[0][0],viewMatrix[2][0])),dot(N.xz,vec2(viewMatrix[0][2],viewMatrix[2][2])))/max(1.,dist*.35); vec3 G=glass(vP,clamp(nn*vec2(.10,.16),-.12,.12),mix(.115,.012,pud),a); E=mix(E,G,mix(.72,.96,pud)); } sp=E*fres(max(dot(normalize(mix(vec3(0.,1.,0.),N,.35)),V),0.),.03)*gloss*mix(damp,1.35,pud);
  #else
   sp=min(env(vP,vec3(R.x,abs(R.y)+.02,R.z),ro),vec3(6.))*fres(c1,.03)*gloss*wetK*mix(.3,1.,ao*ao)*mix(.6,1.,s);
  #endif
  gl_FragColor=done(dif+sp,vP,1.); }`,sx=vl+`varying vec3 vC; varying vec2 vU,vT; uniform float kind;
#ifdef TEX
uniform sampler2D tA,tN; uniform float tS,bomb;
#endif
void main(){ vec3 c=vC*vC*lmK; vec3 N=nrm(gl_FrontFacing?vN:-vN); vec3 V=normalize(cameraPosition-vP); float n1=texture2D(nz,vP.xz*.11+vP.y*.07).r;
  #ifdef TEX
   vec2 u=vT/tS; vec3 a=tile(tA,u,bomb).rgb; a=pow(a,vec3(2.2)); float far=clamp((length(cameraPosition-vP)-9.)/14.,0.,1.); vec3 t=tile(tN,u,bomb).xyz*2.-1.; vec3 q0=dFdx(vP),q1=dFdy(vP); vec2 s0=dFdx(vT),s1=dFdy(vT); vec3 a1=cross(q1,N),a0=cross(N,q0); vec3 T=a1*s0.x+a0*s1.x,B=a1*s0.y+a0*s1.y; float m=max(dot(T,T),dot(B,B)); float k=m>1e-20?inversesqrt(m):0.; vec3 M=nrm((T*t.x+B*t.y)*k+N*max(t.z,.2)); float g=max(dot(N,sun),0.); float lum=dot(c,vec3(.33)); c*=a*(.82+.36*n1)*clamp(1.+(dot(M,sun)-dot(N,sun))*.75*smoothstep(-.1,.4,g+.05)+(M.y-N.y)*.28+(dot(M,V)-dot(N,V))*.25,.15,2.4); N=nrm(mix(N,M,.6));
  #else
   c*=.93+.14*n1;
  #endif
  if(kind>.5){ vec3 R=reflect(-V,N); float nv=max(dot(N,V),0.); if(kind<1.5) c+=min(env(vP,R,.34),vec3(3.))*fres(nv,.045); else c=c*.3+min(env(vP,R,.36),vec3(4.))*vec3(.62,.61,.60)*mix(1.,1.6,fres(nv,0.)); } gl_FragColor=done(c,vP,1.); }`,rx=vl+"varying vec3 vC; uniform float flick; void main(){ vec3 c=vC*vC*lmK; vec3 id=floor(vP*1.4); float h=dot(id,vec3(1.7,9.2,4.3)); c*=1.+flick*(sin(time*9.+h)*.5+sin(time*23.+h*2.)*.3+sin(time*4.1+h)*.4); vec4 r=done(c,vP,1.); gl_FragColor=vec4(mix(r.rgb,c,.6*(1.-dim)),1.); }",ax=`attribute vec3 rad; attribute float sway; varying vec3 vP,vN,vC; varying vec2 vU; uniform vec3 qLo,qSp; uniform float time;
void main(){ vec3 p=qLo+position*qSp; vec3 b=p; float w=sway*.1; p.x+=w*(sin(time*1.7+b.x*1.3+b.z*.7)+.5*sin(time*3.9+b.y*2.1+b.x*3.)); p.z+=w*(cos(time*1.3+b.z*1.1+b.y*.8)+.4*sin(time*4.3+b.x*2.7)); p.y+=w*.4*sin(time*2.3+b.x*2.+b.z*2.); vP=p; vN=normal; vC=rad; vU=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,ox=vl+"varying vec3 vC; varying vec2 vU; uniform sampler2D tA; void main(){ vec4 a=texture2D(tA,vU); float w=max(fwidth(a.a),1e-3); float k=clamp((a.a-.42)/w+.5,0.,1.); if(k<.02)discard; vec3 c=pow(a.rgb,vec3(2.2))*vC*vC*lmK; vec3 v=normalize(vP-cameraPosition); c*=1.+1.1*pow(max(dot(v,sun),0.),4.); gl_FragColor=done(c,vP,k); }",lx="varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=vec4(p.xy,p.w*.99999,p.w); }",cx="precision highp float; varying vec3 vD; uniform sampler2D tA; uniform float k,v,dim; uniform vec3 dimC; void main(){ vec3 d=normalize(vD); vec2 u=vec2(atan(d.x,-d.z)/6.2831853+.5,acos(clamp(d.y,-1.,1.))/3.14159265); vec3 c=textureLod(tA,vec2(u.x,min(u.y/v,.998)),0.).rgb; c=c*c*k; c=mix(c,c*dimC,dim); gl_FragColor=vec4(clamp(c,0.,30.),1.); }",hx="attribute vec4 seed; varying vec2 vQ; varying float vA,vS; uniform vec3 box,at,vel; uniform float time,size,wob,spin,len; void main(){ vec3 q=fract(seed.xyz+vel*time/box); vec3 e=smoothstep(vec3(0.),vec3(.12),q)*smoothstep(vec3(1.),vec3(.88),q); vA=e.x*e.y*e.z; vS=seed.w; vec3 p=at+(q-vec3(.5,0.,.5))*box; float t=time*(.6+seed.w)+seed.w*40.; p+=wob*vec3(sin(t*1.1),.4*sin(t*1.7+2.),cos(t*.9+seed.x*9.)); vec2 c=position.xy; vQ=c; float a=t*spin; c=mat2(cos(a),sin(a),-sin(a),cos(a))*c; if(spin>.01)c.y*=.35+.65*abs(cos(t*2.1)); if(len>0.){ vec3 w=normalize(vel); p-=w*position.y*len*(.6+.8*seed.w); c=vec2(position.x,0.); vQ=position.xy; vA*=smoothstep(1.2,3.,length(p-cameraPosition)); } vec4 m=viewMatrix*vec4(p,1.); m.xy+=c*size*(.6+.8*seed.w)*(len>0.?max(1.,-m.z*.22):1.); gl_Position=projectionMatrix*m; }",ux="precision highp float; varying vec2 vQ; varying float vA,vS; uniform vec3 col,dimC; uniform float dim,shape,glow,time,op; void main(){ float r=length(vQ); float a; if(shape>1.5)a=(1.-vQ.x*vQ.x)*(1.-vQ.y*vQ.y); else if(shape<.5)a=exp(-r*r*3.5)*smoothstep(1.,.75,r); else { float w=.62*(1.-pow(abs(vQ.y),1.8)); a=smoothstep(w+.08,w-.08,abs(vQ.x)); } a*=vA*op; vec3 c=col*(.75+.5*vS); if(glow>.5)a*=.35+.65*abs(sin(time*(1.+vS)+vS*50.)); c=mix(c,c*dimC,dim); if(a<.003)discard; gl_FragColor=vec4(clamp(c,0.,30.),clamp(a,0.,1.)); }",fx={matt:0,gloss:1,metal:2,glow:3,banner:4,two:5};function hd(n){let t=new DataView(n);if(t.getUint32(0,!0)!==827081032)throw new Error("bad hall");let e=t.getUint32(4,!0);return{h:JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),o:8+e,buf:n}}var ml=class{constructor(t,e){this.H=t,this.group=new ji,this.q=e}async load(t){if(this.H.h.v===2)return this.load2(t);this.room=[5.25,6.65],this.light={};let{h:e,o:i,buf:s}=this.H,r=this.group,a=([m,_])=>s.slice(i+m,i+m+_),o=ir(),l=async(m,_)=>{let p=await t({bytes:new Uint8Array(a(m)),type:"image/jpeg"}),g=new Ze(p);return g.flipY=!1,g.colorSpace=Ri,g.wrapS=g.wrapT=_?Di:Ei,g.generateMipmaps=!0,g.minFilter=si,g.anisotropy=8,g.needsUpdate=!0,g},{probe:c,equi:h}=ld(e.probe,a);this.probe=c,this.equi=h;let u={wood:await l(e.img.wood,1),woodN:await l(e.img.woodN,1),banner:await l(e.img.banner,0)},f=this.U={probe:{value:c},nz:{value:o.noise},room:{value:new W(e.X,e.H,e.Z)},lmK:{value:e.lm},dim:{value:0},dimC:{value:new ee(.16,.18,.26)},refl:{value:new se},pore:{value:o.pores},crease:{value:o.crease}};this.soft=cd(),f.nz.value=this.soft;let d=32;this.occ=[];for(let m=0;m<d;m++)this.occ.push(new ce(0,-9,0,.01));this.fu={...f,lm:{value:null},sh:{value:null},shM:{value:new se},shOn:{value:0},shTexel:{value:1/2048},occ:{value:this.occ},blue:{value:new ee(.012,.165,.5)},red:{value:new ee(.6,.055,.075)}};for(let m of e.meshes){let _=new qe,p=(b,y,w,M)=>_.setAttribute(M,new le(new y(a(m[b])),w,y===Uint8Array));p("pos",Float32Array,3,"position"),p("nrm",Float32Array,3,"normal"),p("uv",Float32Array,2,"uv"),_.setIndex(new le(new(m.i32?Uint32Array:Uint16Array)(a(m.idx)),1));let g;if(m.kind==="surf"){let b=await l(m.lm,0);b.generateMipmaps=!1,b.minFilter=Ce,m.tex==="mat"?(this.fu.lm.value=b,g=new Ne({uniforms:this.fu,vertexShader:pl,fragmentShader:Qv,defines:{OCC:d,TAPS:this.q?.taps??16,SOFT:(this.q?.soft??22).toFixed(1)}}),this.floorMat=g):g=new Ne({uniforms:{...f,lm:{value:b},tex:{value:u.wood},texN:{value:u.woodN},size:{value:new Qt(...m.size)},alb0:{value:new ee(...m.n==="ceil"?[.6,.45,.59]:[.385,.402,.447])},wood:{value:m.tex==="wood"?1:0}},vertexShader:pl,fragmentShader:tx}),_.setAttribute("rad",new le(new Uint8Array(m.nv*3),3,!0))}else{p("col",Uint8Array,3,"rad");let b={...f,tex:{value:u.banner},kind:{value:fx[m.n]}};g=new Ne({uniforms:b,vertexShader:pl,fragmentShader:ex,side:m.n==="two"||m.n==="banner"?Ue:Ni})}let v=new ze(_,g);v.name=m.n,v.matrixAutoUpdate=!1,v.frustumCulled=m.kind==="surf",r.add(v)}return this.pane(e.mirror),this}pane([t,e,i,s,r]){let a=this.U,o=this.group,l=new qe;l.setAttribute("position",new Ie([t,e,s,t,e,r,t,i,r,t,i,s],3)),l.setAttribute("normal",new Ie([-1,0,0,-1,0,0,-1,0,0,-1,0,0],3)),l.setAttribute("uv",new Ie([0,0,1,0,1,1,0,1],2)),l.setAttribute("rad",new le(new Uint8Array(12),3,!0)),l.setIndex([0,1,2,0,2,3]),this.mu={...a,rt:{value:null}},this.mirror=new ze(l,new Ne({uniforms:this.mu,vertexShader:pl,fragmentShader:ix,side:Ue})),this.mirror.name="mirror",o.add(this.mirror),this.mb=new Qi().setFromBufferAttribute(l.attributes.position),this.mx=t,this.vcam=new ii,this._f=new cn,this._m=new se}async load2(t){let{h:e,o:i,buf:s}=this.H,r=this.group,a=([v,b])=>s.slice(i+v,i+v+b),o=ir();this.room=e.room,this.light=e.light||{};let l=v=>new W(...v),c=async(v,b,y="image/jpeg")=>{let w=await t({bytes:new Uint8Array(a(v)),type:y}),M=new Ze(w);return M.flipY=!1,M.colorSpace=Ri,M.premultiplyAlpha=!1,M.wrapS=M.wrapT=b?Di:Ei,M.generateMipmaps=!0,M.minFilter=si,M.anisotropy=8,M.needsUpdate=!0,M},{probe:h,equi:u}=ld(e.probe,a);this.probe=h,this.equi=u,this.soft=cd();let f=this.U={probe:{value:h},nz:{value:this.soft},room:{value:new W(e.X,e.H,e.Z)},lmK:{value:e.lm},dim:{value:0},dimC:{value:new ee(.16,.18,.26)},time:{value:0},sun:{value:l(e.sun)},sunC:{value:l(e.sunC)},fogC:{value:l(e.fog.c)},fogS:{value:l(e.fog.s)},fogD:{value:e.fog.d},flick:{value:e.flick??.1},refl:{value:new se},pore:{value:o.pores},crease:{value:o.crease}},d=32;this.occ=[];for(let v=0;v<d;v++)this.occ.push(new ce(0,-9,0,.01));this.fu={...f,sh:{value:null},shM:{value:new se},shOn:{value:0},shTexel:{value:1/2048},occ:{value:this.occ},shC:{value:l(e.shadow)},rt:{value:null},hasRt:{value:0},wet:{value:e.wet||0}},this.wetFloor=!!e.wet&&(this.q?.mirror??1)>.4;let m={};await Promise.all(Object.entries(e.tex).map(async([v,b])=>{m[v]={size:b.size,bomb:b.bomb||0,a:await c(b.a,v!=="leaf",b.png?"image/png":"image/jpeg"),n:b.n?await c(b.n,1):null}}));let _=()=>({value:l([0,0,0])}),p=()=>({value:l([1,1,1])});for(let v of e.meshes){let b=new qe,y=(T,C,R,L,k)=>b.setAttribute(L,new le(new C(a(v[T])),R,!!k));b.setIndex(new le(new(v.i32===0?Uint16Array:Uint32Array)(a(v.idx)),1));let w=m[v.tex],M;if(v.kind==="floor"){y("pos",Float32Array,3,"position"),y("nrm",Float32Array,3,"normal"),y("uv",Float32Array,2,"uv"),y("tuv",Float32Array,2,"tuv"),b.setAttribute("rad",new le(new Uint8Array(v.nv*3),3,!0));let T=await c(v.lm,0);T.generateMipmaps=!1,T.minFilter=Ce;let C=!this.floorMat,R={...this.fu,lm:{value:T},tA:{value:w.a},tN:{value:w.n},tS:{value:w.size},bomb:{value:w.bomb},tint:{value:l(v.tint)},gloss:{value:v.gloss},ro:{value:v.rough},qLo:_(),qSp:p(),tq:{value:new ce(0,0,1,1)}};M=new Ne({uniforms:R,vertexShader:od,fragmentShader:nx,defines:{...e.wet?{WET:1}:{},OCC:d,TAPS:this.q?.taps??16,SOFT:(this.q?.soft??22).toFixed(1)}}),C&&(this.floorMat=M)}else{y("pos",Uint16Array,3,"position",1),y("nrm",Int8Array,3,"normal",1),y("col",Uint8Array,3,"rad",1);let T={...f,qLo:{value:l(v.q[0])},qSp:{value:l(v.q[1])}};if(v.n==="leaf")b.setAttribute("uv",new le(new Uint16Array(a(v.uvq)),2,!0)),b.setAttribute("sway",new le(new Uint8Array(a(v.sway)),1,!0)),T.tA={value:w.a},M=new Ne({uniforms:T,vertexShader:ax,fragmentShader:ox,side:Ue,alphaToCoverage:!0});else{b.setAttribute("uv",new le(new Uint8Array(v.nv*2),2,!0));let C=T.tq={value:new ce(0,0,1,1)};if(v.tuvq){let[R,L,[k,O],[D,V]]=v.tuvq;b.setAttribute("tuv",new le(new Uint16Array(a([R,L])),2,!0)),C.value.set(k,O,D,V),Object.assign(T,{tA:{value:w.a},tN:{value:w.n},tS:{value:w.size},bomb:{value:w.bomb}})}else b.setAttribute("tuv",b.attributes.uv);T.kind={value:{gloss:1,metal:2}[v.n]||0},M=new Ne({uniforms:T,vertexShader:od,fragmentShader:v.n==="glow"?rx:sx,defines:v.tuvq?{TEX:1}:{},side:v.n==="cloth"?Ue:Ni})}}let x=new ze(b,M);x.name=v.n,x.matrixAutoUpdate=!1,x.frustumCulled=!1,r.add(x)}if(e.sky){let v=await c(e.sky.img,1);v.wrapT=Ei,v.generateMipmaps=!1,v.minFilter=Ce;let b=new ze(new Ir(1,48,24),new Ne({uniforms:{tA:{value:v},k:{value:e.sky.k},v:{value:e.sky.v},dim:f.dim,dimC:f.dimC},vertexShader:lx,fragmentShader:cx,side:oi,depthWrite:!1}));b.name="sky",b.frustumCulled=!1,b.renderOrder=1,r.add(b)}let g=this.q?.fx??1;for(let v of e.fx||[]){let b=Math.round(v.n*g);if(!b)continue;let y=new Tn;y.setAttribute("position",new Ie([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),y.setIndex([0,1,2,0,2,3]);let w=7,M=()=>(w=Math.imul(w^w>>>15,1|w),w^=w+Math.imul(w^w>>>7,61|w),((w^w>>>14)>>>0)/4294967296),x=new Float32Array(b*4).map(M);y.setAttribute("seed",new Er(x,4)),y.instanceCount=b;let T=v.kind==="petal"||v.kind==="leaf",C=v.kind==="ember"||v.kind==="firefly",R=new ze(y,new Ne({uniforms:{time:f.time,dim:f.dim,dimC:f.dimC,box:{value:l(v.area)},at:{value:l(v.at)},vel:{value:l(v.v)},size:{value:v.size},wob:{value:v.kind==="rain"?0:v.wob},spin:{value:T?1.4:0},shape:{value:v.kind==="rain"?2:T?1:0},len:{value:v.kind==="rain"?v.wob:0},glow:{value:v.kind==="firefly"?1:0},op:{value:T?.95:C?1:v.kind==="snow"?.8:v.kind==="rain"?.42:.3},col:{value:l(v.col).multiplyScalar(C?6:1)}},vertexShader:hx,fragmentShader:ux,transparent:!0,depthWrite:!1,side:Ue,blending:C?ms:qn}));R.name="fx",R.frustumCulled=!1,R.renderOrder=3,r.add(R)}return e.mirror&&this.pane(e.mirror),this}dispose(){let t=new Set,e=s=>{s&&!t.has(s)&&(t.add(s),s.dispose?.())},i=new Set(Object.values(ir()));this.group.traverse(s=>{e(s.geometry);let r=s.material;if(r){for(let a in r.uniforms||{}){let o=r.uniforms[a].value;o&&o.isTexture&&!i.has(o)&&a!=="sh"&&a!=="rt"&&e(o)}e(r)}}),e(this.probe),e(this.equi),e(this.soft),this.group.removeFromParent(),this.group.clear(),this.H=null}renderMirror(t,e,i,s,r,a){if(this.wetFloor)return this.floorMirror(t,e,i,s,r,a);if(!this.mirror||(this._m.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._f.setFromProjectionMatrix(this._m),!this._f.intersectsBox(this.mb)))return!1;let o=this.mx,l=this.vcam,c=i.position,h=new W(0,0,-1).applyQuaternion(i.quaternion),u=new W(0,1,0).applyQuaternion(i.quaternion);l.position.set(2*o-c.x,c.y,c.z),l.up.set(-u.x,u.y,u.z),l.lookAt(l.position.x-h.x,l.position.y+h.y,l.position.z+h.z),l.updateMatrixWorld(),l.projectionMatrix.copy(i.projectionMatrix),l.projectionMatrixInverse.copy(i.projectionMatrixInverse),l.matrixWorldInverse.copy(l.matrixWorld).invert(),this.U.refl.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),this.mirror.visible=!1,r?.();let f=t.getRenderTarget();return t.setRenderTarget(s),t.clear(),t.render(e,l),t.setRenderTarget(f),this.mirror.visible=!0,a?.(),this.mu.rt.value=s.texture,!0}floorMirror(t,e,i,s,r,a){let o=this.vcam||(this.vcam=new ii),l=i.position,c=new W(0,0,-1).applyQuaternion(i.quaternion),h=new W(0,1,0).applyQuaternion(i.quaternion);o.position.set(l.x,-l.y,l.z),o.up.set(h.x,-h.y,h.z),o.lookAt(l.x+c.x,-l.y-c.y,l.z+c.z),o.updateMatrixWorld(),o.projectionMatrix.copy(i.projectionMatrix),o.projectionMatrixInverse.copy(i.projectionMatrixInverse),o.matrixWorldInverse.copy(o.matrixWorld).invert(),this.fu.refl.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),r?.();let u=[];this.group.traverse(d=>{(d.name==="floor"||d.name==="fx")&&d.visible&&(d.visible=!1,u.push(d))});let f=t.getRenderTarget();t.setRenderTarget(s),t.clear(),t.render(e,o),t.setRenderTarget(f);for(let d of u)d.visible=!0;return a?.(),this.fu.rt.value=s.texture,this.fu.hasRt.value=1,!0}shadow(t){this.U.time&&(this.U.time.value=performance.now()/1e3%3600);let e=t.shadow.map;e&&(this.fu.sh.value=e.depthTexture||e.texture,this.fu.shM.value.copy(t.shadow.matrix),this.fu.shOn.value=1,this.fu.shTexel.value=1/t.shadow.mapSize.x)}};function ld(n,t){let[e,i]=n,s=new Uint8Array(t([n[2],n[3]])),r=new Uint16Array(e*i*4);for(let c=0;c<e*i;c++){let h=Math.pow(2,s[c*4+3]-128)/255;for(let u=0;u<3;u++)r[c*4+u]=br.toHalfFloat(Math.min(s[c*4+u]*h,60));r[c*4+3]=15360}let a=new Ai(r,e,i,He,vi);a.wrapS=Di,a.magFilter=Ce,a.minFilter=si,a.generateMipmaps=!0,a.needsUpdate=!0;let o=new Uint16Array(r.length);for(let c=0;c<i;c++)o.set(r.subarray((i-1-c)*e*4,(i-c)*e*4),c*e*4);let l=new Ai(o,e,i,He,vi);return l.mapping=Zs,l.magFilter=l.minFilter=Ce,l.needsUpdate=!0,{probe:a,equi:l}}function cd(){let t=new Uint8Array(262144),e=11,i=()=>(e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296);for(let r=0;r<4;r++){let a=new Float32Array(65536),o=1,l=0;for(let c of[4,8,16,32,64]){let h=[];for(let u=0;u<c*c;u++)h.push(i());for(let u=0;u<256;u++)for(let f=0;f<256;f++){let d=f/256*c,m=u/256*c,_=Math.floor(d),p=Math.floor(m),g=d-_,v=m-p;g=g*g*(3-2*g),v=v*v*(3-2*v);let b=(y,w)=>h[w%c*c+y%c];a[u*256+f]+=o*((b(_,p)*(1-g)+b(_+1,p)*g)*(1-v)+(b(_,p+1)*(1-g)+b(_+1,p+1)*g)*v)}l+=o,o*=.55}for(let c=0;c<256*256;c++)t[c*4+r]=Math.max(0,Math.min(255,((a[c]/l-.5)*1.7+.5)*255))}let s=new Ai(t,256,256,He);return s.wrapS=s.wrapT=Di,s.magFilter=Ce,s.minFilter=si,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}var li={dojo:{file:"hall",ge:"126 Dojo",start:"\u10F0\u10D0\u10EF\u10D8\u10DB\u10D4",ko:"\u10D8\u10DE\u10DD\u10DC\u10D8"},temple:{file:"arena_temple",ge:"\u10E2\u10D0\u10EB\u10E0\u10D8\u10E1 \u10D4\u10D6\u10DD"},hana:{file:"arena_hana",ge:"\u10E6\u10D0\u10DB\u10D8\u10E1 \u10E1\u10D0\u10EE\u10E3\u10E0\u10D0\u10D5\u10D8"},roko:{file:"arena_roko",ge:"\u10EC\u10D5\u10D8\u10DB\u10D8\u10D0\u10DC\u10D8 \u10D4\u10D6\u10DD"},vei:{file:"arena_vei",ge:"\u10DB\u10D7\u10D8\u10E1 \u10DB\u10DD\u10DC\u10D0\u10E1\u10E2\u10D4\u10E0\u10D8"},kaio:{file:"arena_kaio",ge:"\u10D6\u10E6\u10D5\u10D8\u10E1 \u10DB\u10DD\u10D4\u10D3\u10D0\u10DC\u10D8"},beka:{file:"arena_beka",ge:"\u10E1\u10DD\u10E4\u10DA\u10D8\u10E1 \u10DB\u10DD\u10D4\u10D3\u10D0\u10DC\u10D8",song:"beka"},taiga:{file:"arena_taiga",ge:"\u10D3\u10DD\u10F0\u10D8\u10DD"},arseni:{file:"arena_arseni",ge:"\u10D6\u10D0\u10DB\u10D7\u10E0\u10D8\u10E1 \u10D3\u10D0\u10E0\u10D1\u10D0\u10D6\u10D8"}};async function Th(n,t,e,i){let s=li[n]||li.dojo,r=await t(`assets/${s.file}.bin`,()=>{}),a=await new ml(hd(r),i).load(e);return a.key=li[n]?n:"dojo",a.info=s,a}var dx=(n,t,e)=>n+(t-n)*e,bs={key:[2.3,16774116,1.5],rim:[1.5,12571903,3.4],rim2:[.8,16765604,2.2],fill:[.55,16773340,.35],env:.62,expo:1.75,sat:1.22,con:1.16,gain:[1,1,1],lift:[0,0,.004]};function ud(n,t,e=0){let i=t.light||{};for(let[r,a]of[["key",n.key],["rim",n.rim],["rim2",n.rim2],["fill",n.fill]]){let o=bs[r],l=i[r]||o;a.intensity=dx(l[0],l[2]??o[2],e),a.userData.c!==(l[1]??o[1])&&(a.userData.c=l[1]??o[1],a.color.set(a.userData.c))}n.scene.environmentIntensity=(i.env??bs.env)*(1-.72*e);let s=n.look;s.expo.value=i.expo??bs.expo,s.sat.value=i.sat??bs.sat,s.con.value=i.con??bs.con,s.gain.value.set(...i.gain||bs.gain),s.lift.value.set(...i.lift||bs.lift)}var Eh=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),xl=class{constructor(t){let e=t.h,i=this.S=e.skirt,s=this.n=i.n,r=this.m=i.m,a=s*r;this.rig=t,this.hp=t.J("pelvis"),this.hs=t.J("spine1");let o=this.rest=new Float32Array(a*3);this.x=new Float32Array(a*3),this.o=new Float32Array(a*3),this.g=new Float32Array(a*3);let l=i.drop/(r-1);this.out=new Float32Array(s);for(let M=0;M<s;M++){let x=i.top[M],T=Math.hypot(x[0],x[2]-i.zc);this.out[M]=.0035+.0065*Eh(s-11,s-5,M);for(let C=0;C<r;C++){let R=1+(i.gain-1)*Eh(0,.45,C/(r-1)),L=(C*s+M)*3;o[L]=x[0]*R,o[L+1]=x[1]-C*l,o[L+2]=i.zc+(x[2]-i.zc)*R}}let c=[],h=(M,x)=>x*s+M,u=new Set(i.slit),f=4,d=(M,x)=>Math.hypot(o[M*3]-o[x*3],o[M*3+1]-o[x*3+1],o[M*3+2]-o[x*3+2]),m=(M,x,T,C=1)=>c.push([M,x,d(M,x)*C,T]);this.open=(M,x)=>u.has(M)&&x>=f;for(let M=1;M<r;M++)for(let x=0;x<s;x++)m(h(x,M-1),h(x,M),1),M>1&&m(h(x,M-2),h(x,M),.35);for(let M=1;M<r;M++)for(let x=0;x<s-1;x++)this.open(x,M)||(m(h(x,M),h(x+1,M),1),x<s-2&&!this.open(x+1,M)&&!u.has(x)&&!u.has(x+1)&&m(h(x,M),h(x+2,M),.3),u.has(x)||(m(h(x,M),h(x+1,M-1),.45),m(h(x+1,M),h(x,M-1),.45)));this.Ca=Uint16Array.from(c.map(M=>M[0])),this.Cb=Uint16Array.from(c.map(M=>M[1])),this.Cl=Float32Array.from(c.map(M=>M[2])),this.Ck=Float32Array.from(c.map(M=>M[3])),this.first=!0,this.it=7,this.lite=!1;let _=this.geo=new qe,p=new Float32Array(a*2),g=new Uint8Array(a*4),v=new Uint8Array(a*4),b=new Uint8Array(a*2),y=[],w=0;for(let M=0;M<s;M++){M&&(w+=d(h(M-1,0),h(M,0)));for(let x=0;x<r;x++){let T=h(M,x);p[T*2]=w*i.gain,p[T*2+1]=.6+x*l,g[T*4]=t.ix.pelvis,v[T*4]=255,b[T*2]=255*(.55+.45*Eh(0,.35,x/(r-1)))}}for(let M=1;M<r;M++)for(let x=0;x<s-1;x++){if(this.open(x,M))continue;let T=h(x,M-1),C=h(x+1,M-1),R=h(x,M),L=h(x+1,M);u.has(x)||y.push(T,C,R,C,L,R)}this.P=new le(new Float32Array(a*3),3).setUsage(js),this.Nn=new le(new Float32Array(a*3),3).setUsage(js),_.setAttribute("position",this.P),_.setAttribute("normal",this.Nn),_.setAttribute("uv",new le(p,2)),_.setAttribute("skinIndex",new le(g,4)),_.setAttribute("skinWeight",new le(v,4,!0)),_.setAttribute("aux",new le(b,2,!0)),_.setIndex(y)}place(t,e,i,s){let r=t[H.pelvis],a=e[H.pelvis],o=t[H.spine1],l=e[H.spine1],c=this.rest,h=this.hp,u=this.hs,f=this.n;for(let d=0;d<c.length;d+=3){let m=c[d],_=c[d+1],p=c[d+2],g=d/3/f|0,v=g===0?.45:g===1?.2:0,b=m-h[0],y=_-h[1],w=p-h[2],M=r[0]*b+r[3]*y+r[6]*w+a[0],x=r[1]*b+r[4]*y+r[7]*w+a[1],T=r[2]*b+r[5]*y+r[8]*w+a[2];if(v){let C=m-u[0],R=_-u[1],L=p-u[2];M+=(o[0]*C+o[3]*R+o[6]*L+l[0]-M)*v,x+=(o[1]*C+o[4]*R+o[7]*L+l[1]-x)*v,T+=(o[2]*C+o[5]*R+o[8]*L+l[2]-T)*v}s[d]=M,s[d+1]=x,s[d+2]=T}}step(t,e,i){let s=this.n,r=this.m,a=this.x,o=this.o,l=this.g,c=a.length,h=this.pg||(this.pg=new Float32Array(c));if(this.first){this.place(e,i,0,l),h.set(l),a.set(l),o.set(l),this.pD=e.map(y=>y),this.pP=i.map(y=>y.slice()),this.first=!1;for(let y=0;y<24;y++)this.sub(1/120,e,i,l,1);return}h.set(l),this.place(e,i,0,l);let u=0;for(let y=0;y<3;y++)u=Math.max(u,Math.abs(l[y]-h[y]));if(u>.5)return this.first=!0,this.step(t,e,i);let f=Math.max(1,Math.min(5,Math.round(t*(this.lite?115:150)))),d=t/f,m=this.A||(this.A=new Float32Array(c)),_=this.pD,p=this.pP,g=[H.pelvis,H.thighL,H.thighR,H.calfL,H.calfR,H.footL,H.footR],v=[],b=[];for(let y=1;y<=f;y++){let w=y/f;for(let M=0;M<c;M++)m[M]=h[M]+(l[M]-h[M])*w;for(let M of g)b[M]=[0,1,2].map(x=>p[M][x]+(i[M][x]-p[M][x])*w);v[H.pelvis]=e[H.pelvis];for(let M=s*3;M<c;M++){let x=(l[M]-h[M])/f*.86;a[M]+=x,o[M]+=x}this.sub(d,v,b,m)}this.pD=e.map(y=>y),this.pP=i.map(y=>y.slice())}sub(t,e,i,s){let r=this.n,a=this.m,o=this.x,l=this.o,c=o.length,h=this.Ca,u=this.Cb,f=this.Cl,d=this.Ck,m=this.lite?4:this.it,_=Math.pow(.03,t*4),p=9.8*t*t,g=5.5*t;for(let v=0;v<r*3;v++)o[v]=l[v]=s[v];for(let v=r*3;v<c;v+=3){let b=(o[v]-l[v])*_,y=(o[v+1]-l[v+1])*_,w=(o[v+2]-l[v+2])*_,M=Math.hypot(b,y,w);if(M>g){let x=g/M;b*=x,y*=x,w*=x}l[v]=o[v],l[v+1]=o[v+1],l[v+2]=o[v+2],o[v]+=b,o[v+1]+=y-p,o[v+2]+=w}for(let v=0;v<m;v++){for(let b=0;b<h.length;b++){let y=h[b]*3,w=u[b]*3,M=o[w]-o[y],x=o[w+1]-o[y+1],T=o[w+2]-o[y+2],C=Math.sqrt(M*M+x*x+T*T)||1e-6,R=(C-f[b])/C*d[b],L=y<r*3;L?R*=1:R*=.5,M*=R,x*=R,T*=R,L||(o[y]+=M,o[y+1]+=x,o[y+2]+=T),o[w]-=M,o[w+1]-=x,o[w+2]-=T}(v%2||v===m-1)&&this.hit(e,i)}for(let v of this.S.slit)for(let b=1;b<4;b++){let y=(b*r+v)*3;for(let w=0;w<3;w++)o[y+w]=o[y+3+w]=(o[y+w]+o[y+3+w])/2}}hit(t,e){let i=this.n,s=this.x,r=s.length,a=this.S,o=a.thigh,l=t[H.pelvis],c=e[H.pelvis],h=this.hp,u=a.py.length,f=a.pr[0].length,d=a.py[0],m=a.py[1]-a.py[0],_=[];for(let p of"LR"){let g=e[H["thigh"+p]],v=e[H["calf"+p]],b=e[H["foot"+p]];_.push([g,v,0],[v,b,1])}for(let p=i*3;p<r;p+=3){let g=p/3%i,v=this.out[g],b=s[p]-c[0],y=s[p+1]-c[1],w=s[p+2]-c[2],M=l[0]*b+l[1]*y+l[2]*w+h[0],x=l[3]*b+l[4]*y+l[5]*w+h[1],T=l[6]*b+l[7]*y+l[8]*w+h[2]-a.zc;{let L=p/3/i|0,k=this.rest[p+1],O=a.top[g][1],D=this.rest[p+2]-a.zc>.03?1:0,V=O-(O-k)*(D?.1:.52);if(x>V){let Y=(V-x)*.6;s[p]+=l[3]*Y,s[p+1]+=l[4]*Y,s[p+2]+=l[5]*Y,x+=Y}}let C=Math.hypot(M,T)||1e-6,R=(x-d)/m;if(R<u-1&&R>-1.5){R=Math.max(0,R);let L=Math.min(u-2,R|0),k=R-L,O=(Math.atan2(M,T)+Math.PI)/6.283185*f,D=(O|0)%f,V=(D+1)%f;O-=O|0;let Y=a.pr[L],G=a.pr[L+1],ot=(Y[D]*(1-O)+Y[V]*O)*(1-k)+(G[D]*(1-O)+G[V]*O)*k+.012+v;if(C<ot){let X=ot/C-1,it=M*X,rt=T*X;s[p]+=l[0]*it+l[6]*rt,s[p+1]+=l[1]*it+l[7]*rt,s[p+2]+=l[2]*it+l[8]*rt}}for(let[L,k,O]of _){let D=k[0]-L[0],V=k[1]-L[1],Y=k[2]-L[2],G=((s[p]-L[0])*D+(s[p+1]-L[1])*V+(s[p+2]-L[2])*Y)/(D*D+V*V+Y*Y);G=G<0?0:G>1?1:G;let ot=G*10,X=Math.min(7,ot|0),it=(O?.085:o[X]+(o[X+1]-o[X])*Math.min(1,ot-X))*(O?1:.8+.2*Math.min(1,G/.12))+.013+v;b=s[p]-L[0]-D*G,y=s[p+1]-L[1]-V*G,w=s[p+2]-L[2]-Y*G;let rt=Math.sqrt(b*b+y*y+w*w)||1e-6;if(rt<it){let Nt=it/rt-1;s[p]+=b*Nt,s[p+1]+=y*Nt,s[p+2]+=w*Nt}}s[p+1]<.01&&(s[p+1]=.01)}}write(t,e){let i=this.n,s=this.m,r=this.x,a=t[H.pelvis],o=e[H.pelvis],l=this.hp,c=this.P.array,h=this.Nn.array,u=r.length;for(let f=0;f<u;f+=3){let d=r[f]-o[0],m=r[f+1]-o[1],_=r[f+2]-o[2];c[f]=a[0]*d+a[1]*m+a[2]*_+l[0],c[f+1]=a[3]*d+a[4]*m+a[5]*_+l[1],c[f+2]=a[6]*d+a[7]*m+a[8]*_+l[2]}for(let f=0;f<s;f++)for(let d=0;d<i;d++){let m=(f*i+d)*3,_=d?m-3:m,p=d<i-1?m+3:m;d&&this.open(d-1,f)&&(_=m),this.open(d,f)&&(p=m);let g=f?m-i*3:m,v=f<s-1?m+i*3:m;_!==m&&Math.abs(c[_]-c[m])+Math.abs(c[_+1]-c[m+1])+Math.abs(c[_+2]-c[m+2])<.001&&(_=Math.max(_-3,f*i*3)),p!==m&&Math.abs(c[p]-c[m])+Math.abs(c[p+1]-c[m+1])+Math.abs(c[p+2]-c[m+2])<.001&&(p=Math.min(p+3,(f*i+i-1)*3));let b=c[p]-c[_],y=c[p+1]-c[_+1],w=c[p+2]-c[_+2],M=c[v]-c[g],x=c[v+1]-c[g+1],T=c[v+2]-c[g+2],C=x*w-T*y,R=T*b-M*w,L=M*y-x*b,k=Math.hypot(C,R,L);if(!(k>1e-9)){if(!(Math.abs(h[m])+Math.abs(h[m+1])+Math.abs(h[m+2])>.5)){let D=Math.hypot(c[m],c[m+2])||1;h[m]=c[m]/D,h[m+1]=c[m]||c[m+2]?0:1,h[m+2]=c[m+2]/D}continue}let O=-1/k;h[m]=C*O,h[m+1]=R*O,h[m+2]=L*O}this.P.needsUpdate=this.Nn.needsUpdate=!0}};var fd={key:"rati",ge:"\u10E0\u10D0\u10E2\u10D8",style:"\u10D9\u10D8\u10DD\u10D9\u10E3\u10E8\u10D8\u10DC\u10D8",pack:"rati",clips:"moves",arena:"dojo",sup:"tobi",kamae:1,belts:1,line:"\u10D4\u10E0\u10D7\u10D8 \u10D3\u10D0\u10E0\u10E2\u10E7\u10DB\u10D0, \u10D4\u10E0\u10D7\u10D8 \u10D2\u10D0\u10DB\u10D0\u10E0\u10EF\u10D5\u10D4\u10D1\u10D0.",moves:{jab:{ge:"\u10DB\u10D0\u10E0\u10EA\u10EE\u10D4\u10DC\u10D0 \u10EA\u10E3\u10D9\u10D8",clip:"jab",s:9,a:3,r:14,dmg:6,hs:24,bs:11,push:1,rng:1.28,arc:.34,lv:"m",part:"chest",limb:"handL",end:40,ch:{P:"cross",Pf:"oizuki",Pb:"hook",Pu:"body",Pd:"shita",K:"low",Kf:"maegeri",Kb:"yoko",Ku:"jodan",X:"knee"}},cross:{ge:"\u10D2\u10D8\u10D0\u10D9\u10E3-\u10EA\u10E3\u10D9\u10D8",clip:"cross",s:10,a:3,r:15,dmg:9,hs:25,bs:13,push:1.5,rng:1.36,arc:.34,lv:"m",part:"chest",limb:"handR",end:44,ch:{P:"shita",Pb:"hook",Pu:"body",K:"mawashi",Kf:"maegeri",Kb:"yoko",Ku:"jodan",Kd:"low",X:"knee"}},shita:{ge:"\u10E8\u10D8\u10E2\u10D0-\u10EA\u10E3\u10D9\u10D8",clip:"shita",s:11,a:3,r:17,dmg:11,hs:26,bs:13,push:1.2,rng:1.32,arc:.4,lv:"m",part:"liver",limb:"handR",end:46,ch:{P:"hook",K:"knee",Kd:"low",Ku:"jodan",Kf:"maegeri",X:"knee"}},hook:{ge:"\u10D9\u10D0\u10D2\u10D8-\u10EA\u10E3\u10D9\u10D8",clip:"hook",s:14,a:3,r:20,dmg:13,hs:28,bs:15,push:2,rng:1.34,arc:.62,lv:"m",part:"ribs",limb:"handL",end:58,ch:{P:"cross",Pd:"shita",K:"jodan",Kd:"low",Kf:"maegeri",X:"knee"}},body:{ge:"\u10E9\u10E3\u10D3\u10D0\u10DC-\u10EA\u10E3\u10D9\u10D8",clip:"body",s:12,a:3,r:16,dmg:10,hs:24,bs:12,push:1.2,rng:1.34,arc:.34,lv:"m",part:"belly",limb:"handR",end:44,ch:{P:"shita",Pb:"hook",K:"low",Ku:"jodan",Kf:"maegeri",X:"knee"}},oizuki:{ge:"\u10DD\u10D8-\u10EA\u10E3\u10D9\u10D8",clip:"oizuki",s:16,a:3,r:20,dmg:16,hs:25,bs:15,push:3.4,rng:1.38,arc:.32,lv:"m",part:"chest",limb:"handR",end:58,ch:{P:"hook",K:"mawashi",Kd:"low",X:"knee"}},low:{ge:"\u10D2\u10D4\u10D3\u10D0\u10DC \u10DB\u10D0\u10D5\u10D0\u10E8\u10D8-\u10D2\u10D4\u10E0\u10D8",clip:"low",s:14,a:3,r:17,dmg:9,hs:28,bs:12,push:.8,rng:1.34,arc:.66,lv:"l",part:"thigh",limb:"footR",end:44,y:.56,ch:{K:"jodan",Kf:"maegeri",P:"jab",Pd:"shita",Pb:"hook",X:"knee"}},maegeri:{ge:"\u10DB\u10D0\u10D4-\u10D2\u10D4\u10E0\u10D8",clip:"maegeri",s:15,a:4,r:20,dmg:14,hs:24,bs:16,push:4.2,rng:1.52,arc:.32,lv:"m",part:"belly",limb:"footR",inst:1,end:42,y:1.1,ch:{P:"cross",Pf:"oizuki",K:"mawashi",Kb:"yoko"}},mawashi:{ge:"\u10E9\u10E3\u10D3\u10D0\u10DC \u10DB\u10D0\u10D5\u10D0\u10E8\u10D8-\u10D2\u10D4\u10E0\u10D8",clip:"mawashi",s:17,a:4,r:21,dmg:17,hs:26,bs:17,push:2.8,rng:1.5,arc:.72,lv:"m",part:"ribs",limb:"footR",end:42,y:1.18,ch:{P:"cross"}},jodan:{ge:"\u10EF\u10DD\u10D3\u10D0\u10DC \u10DB\u10D0\u10D5\u10D0\u10E8\u10D8-\u10D2\u10D4\u10E0\u10D8",clip:"jodan",s:20,a:4,r:25,dmg:25,hs:32,bs:19,push:3,rng:1.5,arc:.66,lv:"h",part:"head",limb:"footR",end:44,y:1.6,kd:1},yoko:{ge:"\u10D8\u10DD\u10D9\u10DD-\u10D2\u10D4\u10E0\u10D8",clip:"yoko",s:18,a:4,r:24,dmg:19,hs:28,bs:18,push:5.6,rng:1.64,arc:.3,lv:"m",part:"chest",limb:"footL",inst:1,end:62,y:1.22,kd:2},knee:{ge:"\u10F0\u10D8\u10D6\u10D0-\u10D2\u10D4\u10E0\u10D8",clip:"knee",s:12,a:4,r:18,dmg:15,hs:25,bs:14,push:2.4,rng:1.14,arc:.42,lv:"m",part:"belly",limb:"kneeR",end:32,y:1.1,ch:{P:"hook",Pd:"shita",K:"jodan",Kd:"low"}},tobi:{ge:"\u10E2\u10DD\u10D1\u10D8-\u10E3\u10E8\u10D8\u10E0\u10DD \u10DB\u10D0\u10D5\u10D0\u10E8\u10D8-\u10D2\u10D4\u10E0\u10D8",clip:"tobi",s:34,a:5,r:34,dmg:58,hs:60,bs:26,push:5.5,rng:1.7,arc:.95,lv:"h",part:"head",limb:"footL",end:84,y:1.62,kd:3,sup:1}},open:{P:{n:"jab",f:"oizuki",b:"hook",u:"body",d:"shita"},K:{n:"mawashi",f:"maegeri",b:"yoko",u:"jodan",d:"low"},X:{n:"knee"}},dash:{P:"oizuki",K:"yoko"},combos:[{id:"a1",ge:"\u10DE\u10D8\u10E0\u10D5\u10D4\u10DA\u10D8 \u10DC\u10D0\u10D1\u10D8\u10EF\u10D8",keys:"\u10EE \u10EE"},{id:"b1",ge:"\u10EE\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10D3\u10D0\u10D1\u10D0\u10DA\u10D8 \u10E4\u10D4\u10EE\u10D8",keys:"\u10EE \u10E4"},{id:"b2",ge:"\u10E6\u10D5\u10D8\u10EB\u10DA\u10D8\u10E1 \u10EB\u10D4\u10D1\u10DC\u10D0",keys:"\u10EE \u2193\u10EE"},{id:"b3",ge:"\u10DD\u10E0\u10D8 \u10EE\u10D4\u10DA\u10D8 \u10DB\u10E3\u10EA\u10D4\u10DA\u10E8\u10D8",keys:"\u2191\u10EE \u10EE"},{id:"b4",ge:"\u10DC\u10D4\u10D9\u10DC\u10D8 \u10D3\u10D0 \u10D7\u10D0\u10D5\u10D8",keys:"\u2190\u10EE \u10E4"},{id:"a4",ge:"\u10D3\u10D0\u10D1\u10DA\u10D8\u10D3\u10D0\u10DC \u10DB\u10D0\u10E6\u10DA\u10D0",keys:"\u2193\u10E4 \u10E4"},{id:"b5",ge:"\u10E4\u10D4\u10EE\u10D8\u10D3\u10D0\u10DC \u10EE\u10D4\u10DA\u10D6\u10D4",keys:"\u2193\u10E4 \u2190\u10EE"},{id:"b6",ge:"\u10D9\u10D0\u10E0\u10D8\u10E1 \u10D2\u10D0\u10E6\u10D4\u10D1\u10D0",keys:"\u2192\u10E4 \u10EE"},{id:"b7",ge:"\u10DC\u10D0\u10D1\u10D8\u10EF\u10D8 \u10D3\u10D0 \u10DB\u10D0\u10D5\u10D0\u10E8\u10D8",keys:"\u2192\u10EE \u10E4"},{id:"b8",ge:"\u10E8\u10D8\u10E2\u10D0 \u10D3\u10D0 \u10DB\u10E3\u10EE\u10DA\u10D8",keys:"\u2193\u10EE \u10DB"},{id:"b9",ge:"\u10DB\u10E3\u10EE\u10DA\u10D8\u10D3\u10D0\u10DC \u10D7\u10D0\u10D5\u10E8\u10D8",keys:"\u10DB \u10E4"},{id:"b10",ge:"\u10EE\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10D2\u10D5\u10D4\u10E0\u10D3\u10D8",keys:"\u10EE \u2190\u10E4"},{id:"c1",ge:"\u10DD\u10E5\u10E0\u10DD\u10E1 \u10E1\u10D0\u10DB\u10D4\u10E3\u10DA\u10D8",keys:"\u10EE \u10EE \u2193\u10E4"},{id:"a2",ge:"\u10EE\u10D4\u10DA\u10D8\u10D7 \u10D3\u10D0 \u10DC\u10D4\u10D9\u10DC\u10D6\u10D4",keys:"\u10EE \u10EE \u10E4"},{id:"a5",ge:"\u10D3\u10D0\u10E0\u10D1\u10D0\u10D6\u10D8\u10E1 \u10D9\u10DA\u10D0\u10E1\u10D8\u10D9\u10D0",keys:"\u10EE \u10E4 \u10E4"},{id:"c2",ge:"\u10DD\u10E0\u10D8 \u10EA\u10E3\u10D9\u10D8 \u10D3\u10D0 \u10D9\u10D0\u10D2\u10D8",keys:"\u10EE \u10EE \u2190\u10EE"},{id:"c3",ge:"\u10DD\u10E0\u10D8 \u10EE\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10D7\u10D0\u10D5\u10D8",keys:"\u10EE \u10EE \u2191\u10E4"},{id:"c4",ge:"\u10D0\u10EE\u10DA\u10DD\u10E1 \u10DB\u10D8\u10E1\u10D5\u10DA\u10D0",keys:"\u10EE \u10EE \u10DB"},{id:"c5",ge:"\u10DB\u10E3\u10EA\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10DB\u10E3\u10EE\u10DA\u10D8",keys:"\u2191\u10EE \u10EE \u10DB"},{id:"c6",ge:"\u10E2\u10D0\u10DC\u10D8 \u10D3\u10D0 \u10D1\u10D0\u10E0\u10EB\u10D0\u10E7\u10D8",keys:"\u2193\u10EE \u10EE \u2193\u10E4"},{id:"c7",ge:"\u10E6\u10D5\u10D8\u10EB\u10DA\u10D8, \u10DC\u10D4\u10D9\u10DC\u10D8, \u10D7\u10D0\u10D5\u10D8",keys:"\u2193\u10EE \u10EE \u10E4"},{id:"c8",ge:"\u10D3\u10D0\u10D1\u10DA\u10D0, \u10E8\u10E3\u10D0\u10E8\u10D8, \u10DB\u10D0\u10E6\u10DA\u10D0",keys:"\u2193\u10E4 \u10DB \u10E4"},{id:"c9",ge:"\u10EC\u10D8\u10DC \u10D3\u10D0 \u10D3\u10D0\u10D1\u10DA\u10D0",keys:"\u2192\u10E4 \u10EE \u2193\u10E4"},{id:"c10",ge:"\u10E4\u10D4\u10EE\u10D8\u10D3\u10D0\u10DC \u10DD\u10E0\u10D8 \u10EE\u10D4\u10DA\u10D8",keys:"\u2193\u10E4 \u10EE \u10EE"},{id:"c11",ge:"\u10D9\u10D0\u10D2\u10D8, \u10EA\u10E3\u10D9\u10D8, \u10D3\u10D0\u10D1\u10D0\u10DA\u10D8",keys:"\u2190\u10EE \u10EE \u2193\u10E4"},{id:"c12",ge:"\u10D3\u10D8\u10D3\u10D8 \u10DC\u10D0\u10D1\u10D8\u10EF\u10D8",keys:"\u2192\u10EE \u10EE \u2193\u10E4"},{id:"a3",ge:"\u10E6\u10D5\u10D8\u10EB\u10DA\u10D6\u10D4",keys:"\u10EE \u10EE \u10EE \u10E4"},{id:"d1",ge:"\u10E9\u10D0\u10E5\u10E3\u10E9\u10D8",keys:"\u10EE \u10EE \u2190\u10EE \u2193\u10E4"},{id:"d2",ge:"\u10D1\u10D0\u10E0\u10EB\u10D0\u10E7\u10D8\u10D3\u10D0\u10DC \u10D7\u10D0\u10D5\u10D0\u10DB\u10D3\u10D4",keys:"\u2193\u10EE \u10EE \u2193\u10E4 \u10E4"},{id:"a6",ge:"\u10DD\u10D7\u10EE\u10D8\u10D5\u10D4 \u10D9\u10E3\u10D7\u10EE\u10D4",keys:"\u10EE \u10EE \u10EE \u10EE \u10E4"},{id:"d3",ge:"\u10D1\u10DD\u10DA\u10DD \u10EC\u10E3\u10D7\u10D8",keys:"\u2193\u10E4 \u10EE \u10EE \u10EE \u10DB"}],old:["a1","a2","a3","a4","a5","a6"]};var dd={key:"niran",ge:"\u10DC\u10D8\u10E0\u10D0\u10DC\u10D8",style:"\u10DB\u10E3\u10D0\u10D8 \u10E2\u10D0\u10D8",pack:"niran",clips:"moves_niran",arena:"temple",base:"niran/base",bob:1.25,sup:"kaoloi",rad:.47,spd:1.03,intro:{clip:"niran/intro",hand:"open"},win:{clip:"niran/win",hand:"open"},line:"\u10E0\u10D5\u10D0 \u10D8\u10D0\u10E0\u10D0\u10E6\u10D8: \u10EE\u10D4\u10DA\u10D8, \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8, \u10DB\u10E3\u10EE\u10DA\u10D8, \u10E4\u10D4\u10EE\u10D8.",moves:{jab:{ge:"\u10DB\u10D0\u10E2 \u10E2\u10E0\u10DD\u10DC\u10D2\u10D8, \u10EF\u10D4\u10D1\u10D8",clip:"niran/jab",s:9,a:3,r:14,dmg:6,hs:24,bs:11,push:1,rng:1.3,arc:.34,lv:"h",part:"head",limb:"handL",end:42,ch:{P:"cross",Pf:"cross",Pb:"elbowL",Pu:"elbowL",Pd:"hook",K:"low",Kf:"teep",Kb:"tam",Ku:"kho",X:"knee"}},cross:{ge:"\u10DB\u10D0\u10E2 \u10E2\u10E0\u10DD\u10DC\u10D2 \u10DA\u10D0\u10DC\u10D2\u10D8",clip:"niran/cross",s:10,a:3,r:15,dmg:9,hs:25,bs:13,push:1.4,rng:1.36,arc:.34,lv:"h",part:"head",limb:"handR",end:44,ch:{P:"hook",Pb:"elbowL",Pu:"elbowL",K:"tam",Kd:"low",Kf:"teep",Ku:"kho",X:"knee"}},hook:{ge:"\u10DB\u10D0\u10E2 \u10D5\u10D8\u10D0\u10DC\u10D2 \u10E1\u10D0\u10DC\u10D8",clip:"niran/hook",s:13,a:3,r:18,dmg:11,hs:27,bs:14,push:1.4,rng:1.3,arc:.6,lv:"m",part:"ribs",limb:"handL",end:58,ch:{P:"cross",Pb:"elbowR",K:"low",Ku:"kho",Kb:"tam",X:"knee"}},elbowR:{ge:"\u10E1\u10DD\u10D9 \u10E2\u10D0\u10E2\u10D8",clip:"niran/elbowR",s:11,a:3,r:18,dmg:14,hs:27,bs:14,push:1.4,rng:1.12,arc:.5,lv:"h",part:"head",limb:"elbowR",end:36,ch:{P:"elbowL",Pb:"klap",K:"low",Ku:"kho",X:"knee"}},elbowL:{ge:"\u10E1\u10DD\u10D9 \u10DC\u10D2\u10D0\u10D3\u10D8",clip:"niran/elbowL",s:11,a:3,r:17,dmg:13,hs:27,bs:14,push:1.2,rng:1.12,arc:.4,lv:"h",part:"head",limb:"elbowL",end:34,ch:{P:"elbowR",Pb:"klap",K:"tam",Kd:"low",X:"knee"}},klap:{ge:"\u10E1\u10DD\u10D9 \u10D9\u10DA\u10D0\u10DE\u10D8",clip:"niran/klap",s:19,a:4,r:24,dmg:23,hs:31,bs:18,push:2.6,rng:1.18,arc:.66,lv:"h",part:"head",limb:"elbowR",end:44,kd:1},low:{ge:"\u10E2\u10D4 \u10E2\u10D0\u10E2\u10D8",clip:"niran/low",s:13,a:3,r:17,dmg:11,hs:28,bs:13,push:.8,rng:1.36,arc:.66,lv:"l",part:"thigh",limb:"footR",end:44,y:.6,ch:{P:"jab",Pf:"cross",Pd:"hook",K:"tam",Ku:"kho",X:"knee"}},tam:{ge:"\u10E2\u10D4 \u10E2\u10D0\u10DB\u10D8",clip:"niran/tam",s:17,a:4,r:21,dmg:18,hs:27,bs:17,push:2.6,rng:1.5,arc:.72,lv:"m",part:"ribs",limb:"footR",end:42,y:1.15,ch:{P:"cross",Pb:"elbowL"}},kho:{ge:"\u10E2\u10D4 \u10D9\u10D0\u10DC \u10D9\u10DD",clip:"niran/kho",s:20,a:4,r:25,dmg:24,hs:32,bs:19,push:3,rng:1.5,arc:.66,lv:"h",part:"head",limb:"footR",end:44,y:1.58,kd:1},teep:{ge:"\u10E2\u10D8\u10DE\u10D8",clip:"niran/teep",s:14,a:4,r:19,dmg:12,hs:25,bs:15,push:4.6,rng:1.62,arc:.3,lv:"m",part:"belly",limb:"footL",inst:1,end:38,y:1.05,kd:2,ch:{P:"cross",K:"tam",Ku:"kho",X:"knee"}},knee:{ge:"\u10D9\u10D0\u10DD \u10E2\u10E0\u10DD\u10DC\u10D2\u10D8",clip:"niran/knee",s:12,a:4,r:18,dmg:16,hs:26,bs:15,push:2,rng:1.2,arc:.42,lv:"m",part:"belly",limb:"kneeR",end:38,ch:{P:"elbowR",Pu:"elbowL",Pb:"klap",K:"kho",Kd:"low"}},kaoloi:{ge:"\u10D9\u10D0\u10DD \u10DA\u10DD\u10D8, \u10DB\u10E4\u10E0\u10D8\u10DC\u10D0\u10D5\u10D8 \u10DB\u10E3\u10EE\u10DA\u10D8",clip:"niran/kaoloi",s:36,a:6,r:34,dmg:58,hs:60,bs:26,push:5,rng:1.45,arc:.95,lv:"h",part:"head",limb:"kneeR",end:78,kd:3,sup:1}},open:{P:{n:"jab",f:"cross",b:"elbowR",u:"elbowL",d:"hook"},K:{n:"tam",f:"teep",b:"klap",u:"kho",d:"low"},X:{n:"knee"}},dash:{P:"elbowR",K:"teep"},combos:[{id:"a1",ge:"\u10D4\u10E0\u10D7\u10D8, \u10DD\u10E0\u10D8",keys:"\u10EE \u10EE"},{id:"a2",ge:"\u10EE\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10D1\u10D0\u10E0\u10EB\u10D0\u10E7\u10D8",keys:"\u10EE \u10E4"},{id:"a3",ge:"\u10EE\u10D4\u10DA\u10D8\u10E1 \u10D9\u10D5\u10D0\u10DA\u10D6\u10D4 \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8",keys:"\u10EE \u2190\u10EE"},{id:"a4",ge:"\u10DD\u10E0\u10D8 \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8",keys:"\u2190\u10EE \u10EE"},{id:"a5",ge:"\u10DB\u10E3\u10EE\u10DA\u10D8 \u10D3\u10D0 \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8",keys:"\u10DB \u10EE"},{id:"a6",ge:"\u10D2\u10D0\u10E9\u10D4\u10E0\u10D4 \u10D3\u10D0 \u10D3\u10D0\u10D0\u10E0\u10E2\u10E7\u10D8",keys:"\u2192\u10E4 \u10EE"},{id:"a7",ge:"\u10D1\u10D0\u10E0\u10EB\u10D0\u10E7\u10D8 \u10D3\u10D0 \u10DC\u10D4\u10D9\u10DC\u10D8",keys:"\u2193\u10E4 \u10E4"},{id:"a8",ge:"\u10DC\u10D4\u10D9\u10DC\u10D8 \u10D3\u10D0 \u10EE\u10D4\u10DA\u10D8",keys:"\u10E4 \u10EE"},{id:"a9",ge:"\u10DB\u10E3\u10EE\u10DA\u10D8 \u10D3\u10D0 \u10D7\u10D0\u10D5\u10D8",keys:"\u10DB \u10E4"},{id:"a10",ge:"\u10D8\u10D3\u10D0\u10E7\u10D5\u10D8 \u10D3\u10D0 \u10DB\u10E3\u10EE\u10DA\u10D8",keys:"\u2191\u10EE \u10DB"},{id:"b1",ge:"\u10D1\u10D0\u10DC\u10D2\u10D9\u10DD\u10D9\u10D8\u10E1 \u10E1\u10D0\u10DB\u10D4\u10E3\u10DA\u10D8",keys:"\u10EE \u10EE \u2193\u10E4"},{id:"b2",ge:"\u10EE\u10D4\u10DA\u10D8, \u10EE\u10D4\u10DA\u10D8, \u10DC\u10D4\u10D9\u10DC\u10D8",keys:"\u10EE \u10EE \u10E4"},{id:"b3",ge:"\u10EE\u10D4\u10DA\u10D8, \u10EE\u10D4\u10DA\u10D8, \u10DB\u10E3\u10EE\u10DA\u10D8",keys:"\u10EE \u10EE \u10DB"},{id:"b4",ge:"\u10EE\u10D4\u10DA\u10D8, \u10EE\u10D4\u10DA\u10D8, \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8",keys:"\u10EE \u10EE \u2190\u10EE"},{id:"b5",ge:"\u10D9\u10D0\u10E3\u10ED\u10D8 \u10D3\u10D0 \u10D1\u10D0\u10E0\u10EB\u10D0\u10E7\u10D8",keys:"\u2192\u10EE \u10EE \u10E4"},{id:"b6",ge:"\u10DB\u10E3\u10EE\u10DA\u10D8, \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8, \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8",keys:"\u10DB \u10EE \u10EE"},{id:"b7",ge:"\u10D8\u10D3\u10D0\u10E7\u10D5\u10D8, \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8, \u10DB\u10E3\u10EE\u10DA\u10D8",keys:"\u2190\u10EE \u10EE \u10DB"},{id:"b8",ge:"\u10E2\u10D8\u10DE\u10D8, \u10EE\u10D4\u10DA\u10D8, \u10DC\u10D4\u10D9\u10DC\u10D8",keys:"\u2192\u10E4 \u10EE \u10E4"},{id:"b9",ge:"\u10D3\u10D0\u10D1\u10DA\u10D8\u10D3\u10D0\u10DC \u10DB\u10D0\u10E6\u10DA\u10D0",keys:"\u2193\u10E4 \u10DB \u10E4"},{id:"b10",ge:"\u10D1\u10D0\u10E0\u10EB\u10D0\u10E7\u10D8, \u10EE\u10D4\u10DA\u10D8, \u10EE\u10D4\u10DA\u10D8",keys:"\u2193\u10E4 \u10EE \u10EE"},{id:"b11",ge:"\u10E2\u10E0\u10D8\u10D0\u10DA\u10D8 \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8\u10D7",keys:"\u2191\u10EE \u10EE \u2190\u10EE"},{id:"b12",ge:"\u10DB\u10E3\u10EE\u10DA\u10D8\u10D3\u10D0\u10DC \u10E2\u10E0\u10D8\u10D0\u10DA\u10D8",keys:"\u10EE \u10DB \u2190\u10EE"},{id:"c1",ge:"\u10EE\u10E3\u10D7\u10D8 \u10EE\u10DB\u10D0",keys:"\u10EE \u10EE \u10EE \u10E4"},{id:"c2",ge:"\u10E2\u10D0\u10EB\u10E0\u10D8\u10E1 \u10D6\u10D0\u10E0\u10D8",keys:"\u2193\u10E4 \u10EE \u10EE \u2190\u10EE"},{id:"c3",ge:"\u10E0\u10D5\u10D0 \u10D8\u10D0\u10E0\u10D0\u10E6\u10D8",keys:"\u10EE \u10EE \u10DB \u10EE \u10E4"}]};var pd={key:"hana",ge:"\u10F0\u10D0\u10DC\u10D0",style:"\u10E2\u10D0\u10D4\u10D9\u10D5\u10D0\u10DC\u10D3\u10DD",pack:"hana",clips:"moves_hana",arena:"hana",base:"hana/base",bob:1.7,sup:"ichon",rad:.45,spd:1.1,hp:168,label:{X:"\u10E2\u10E0\u10D8\u10D0\u10DA\u10D8"},intro:{clip:"hana/intro",hand:"relax"},win:{clip:"hana/win"},line:"\u10E4\u10D4\u10EE\u10D8, \u10E0\u10DD\u10DB\u10D4\u10DA\u10E1\u10D0\u10EA \u10D5\u10D4\u10E0 \u10D3\u10D0\u10D8\u10DC\u10D0\u10EE\u10D0\u10D5: \u10E2\u10E0\u10D8\u10D0\u10DA\u10D8, \u10DC\u10D0\u10EE\u10E2\u10DD\u10DB\u10D8, \u10EA\u10E3\u10DA\u10D8.",moves:{jab:{ge:"\u10EF\u10D8\u10E0\u10E3\u10D2\u10D8",clip:"hana/jab",s:9,a:3,r:14,dmg:5,hs:24,bs:11,push:.9,rng:1.3,arc:.34,lv:"m",part:"chest",limb:"handL",end:42,ch:{P:"bande",Pf:"bande",Pb:"sonnal",Pu:"deung",Pd:"mom",K:"dollyo",Kf:"ap",Kb:"yeop",Ku:"olgul",Kd:"suroh",X:"dwi",Xf:"naeryeo",Xb:"huryeo",Xu:"narae",Xd:"dolgae"}},bande:{ge:"\u10D1\u10D0\u10DC\u10D3\u10D4 \u10EF\u10D8\u10E0\u10E3\u10D2\u10D8",clip:"hana/bande",s:11,a:3,r:15,dmg:8,hs:25,bs:13,push:1.4,rng:1.36,arc:.34,lv:"m",part:"chest",limb:"handR",end:44,ch:{P:"deung",Pb:"sonnal",Pd:"mom",K:"dollyo",Kf:"ap",Kb:"yeop",Ku:"olgul",Kd:"suroh",X:"dwi",Xf:"naeryeo",Xb:"huryeo"}},mom:{ge:"\u10DB\u10DD\u10DB\u10E2\u10DD\u10DC\u10D2 \u10EF\u10D8\u10E0\u10E3\u10D2\u10D8",clip:"hana/mom",s:11,a:3,r:17,dmg:10,hs:26,bs:13,push:1.3,rng:1.36,arc:.36,lv:"m",part:"belly",limb:"handR",end:34,ch:{P:"deung",Pb:"sonnal",K:"dollyo",Kf:"ap",Ku:"olgul",X:"dwi",Xf:"naeryeo"}},sonnal:{ge:"\u10E1\u10DD\u10DC\u10D0\u10DA \u10E9\u10D8\u10D2\u10D8",clip:"hana/sonnal",hand:"knife",s:13,a:3,r:18,dmg:12,hs:27,bs:14,push:1.4,rng:1.32,arc:.58,lv:"h",part:"head",limb:"handR",end:36,ch:{P:"deung",Pd:"mom",K:"ap",Kb:"yeop",Kd:"suroh",X:"dwi",Xb:"huryeo"}},deung:{ge:"\u10D3\u10E3\u10DC\u10D2 \u10EF\u10E3\u10DB\u10DD\u10D9\u10D8",clip:"hana/deung",s:12,a:3,r:15,dmg:8,hs:27,bs:12,push:1,rng:1.32,arc:.4,lv:"h",part:"head",limb:"handL",end:30,ch:{P:"bande",Pd:"mom",Pb:"sonnal",K:"dollyo",Kf:"naeryeo",Ku:"olgul",Kd:"suroh",X:"dwi",Xb:"huryeo"}},dollyo:{ge:"\u10D3\u10DD\u10DA\u10D8\u10DD \u10E9\u10D0\u10D2\u10D8",clip:"hana/dollyo",s:14,a:4,r:19,dmg:14,hs:27,bs:15,push:2,rng:1.54,arc:.72,lv:"m",part:"ribs",limb:"footR",end:42,y:1.18,ch:{P:"bande",K:"yeop2",Ku:"olgul2",Kd:"suroh",X:"dwi",Xb:"huryeo",Xu:"narae"}},olgul:{ge:"\u10DD\u10DA\u10D2\u10E3\u10DA \u10D3\u10DD\u10DA\u10D8\u10DD",clip:"hana/olgul",s:18,a:4,r:25,dmg:24,hs:32,bs:18,push:2.8,rng:1.54,arc:.66,lv:"h",part:"head",limb:"footR",end:44,y:1.82,kd:1},olgul2:{ge:"\u10DD\u10E0\u10DB\u10D0\u10D2\u10D8 \u10E9\u10D0\u10D2\u10D8",clip:"hana/olgul2",s:15,a:4,r:24,dmg:21,hs:32,bs:18,push:2.8,rng:1.54,arc:.66,lv:"h",part:"head",limb:"footR",end:44,y:1.82,kd:1},yeop2:{ge:"\u10D8\u10DD\u10DE \u10E9\u10D0\u10D2\u10D8",clip:"hana/yeop2",s:15,a:4,r:23,dmg:18,hs:28,bs:17,push:5.4,rng:1.66,arc:.3,lv:"m",part:"chest",limb:"footR",end:46,y:1.22,kd:2},ap:{ge:"\u10D0\u10DE \u10E9\u10D0\u10D2\u10D8",clip:"hana/ap",s:13,a:4,r:18,dmg:12,hs:29,bs:14,push:2.6,rng:1.54,arc:.32,lv:"m",part:"belly",limb:"footR",inst:1,end:42,y:1.1,ch:{P:"bande",Pu:"deung",K:"dollyo",Kf:"naeryeo",Kb:"yeop2",Ku:"olgul2",X:"dwi",Xu:"narae",Xd:"dolgae"}},yeop:{ge:"\u10D8\u10DD\u10DE \u10E9\u10D0\u10D2\u10D8",clip:"hana/yeop",s:17,a:4,r:23,dmg:18,hs:27,bs:17,push:5.4,rng:1.68,arc:.3,lv:"m",part:"chest",limb:"footL",inst:1,end:62,y:1.22,kd:2},suroh:{ge:"\u10E1\u10E3\u10E0\u10DD \u10E9\u10D0\u10D2\u10D8",clip:"hana/suroh",s:14,a:3,r:19,dmg:10,hs:28,bs:12,push:.7,rng:1.4,arc:.7,lv:"l",part:"thigh",limb:"footR",end:36,y:.42,ch:{P:"deung",K:"dollyo",Ku:"olgul",Kf:"naeryeo",X:"huryeo",Xf:"dwi"}},naeryeo:{ge:"\u10DC\u10D4\u10E0\u10D8\u10DD \u10E9\u10D0\u10D2\u10D8",clip:"hana/naeryeo",s:20,a:4,r:22,dmg:20,hs:31,bs:19,push:1.4,rng:1.46,arc:.36,lv:"h",part:"head",limb:"footR",end:40,y:1.82,kd:1,ch:{P:"bande"}},dwi:{ge:"\u10D3\u10D5\u10D8 \u10E9\u10D0\u10D2\u10D8",clip:"hana/dwi",s:18,a:4,r:23,dmg:22,hs:29,bs:18,push:5,rng:1.62,arc:.3,lv:"m",part:"belly",limb:"footR",inst:1,end:44,y:1.1,kd:2},huryeo:{ge:"\u10D3\u10D5\u10D8 \u10F0\u10E3\u10E0\u10D8\u10DD \u10E9\u10D0\u10D2\u10D8",clip:"hana/huryeo",s:21,a:4,r:25,dmg:26,hs:32,bs:19,push:2.8,rng:1.52,arc:.72,lv:"h",part:"head",limb:"footR",end:40,y:1.82,kd:1},narae:{ge:"\u10DC\u10D0\u10E0\u10D4 \u10E9\u10D0\u10D2\u10D8",clip:"hana/narae",s:22,a:4,r:24,dmg:23,hs:30,bs:18,push:3.2,rng:1.6,arc:.6,lv:"h",part:"head",limb:"footR",end:46,y:1.82,kd:1},dolgae:{ge:"\u10D3\u10DD\u10DA\u10D2\u10D4 \u10E9\u10D0\u10D2\u10D8",clip:"hana/dolgae",s:24,a:4,r:26,dmg:27,hs:32,bs:20,push:3.6,rng:1.64,arc:.66,lv:"h",part:"head",limb:"footR",end:52,y:1.82,kd:1},ichon:{ge:"\u10E5\u10D0\u10E0\u10D8\u10E8\u10EE\u10D0\u10DA\u10D8, 540 \u10D2\u10E0\u10D0\u10D3\u10E3\u10E1\u10D8",clip:"hana/ichon",s:38,a:6,r:34,dmg:58,hs:60,bs:26,push:5.2,rng:1.7,arc:.95,lv:"h",part:"head",limb:"footR",end:82,y:1.82,kd:3,sup:1}},open:{P:{n:"jab",f:"bande",b:"sonnal",u:"deung",d:"mom"},K:{n:"dollyo",f:"ap",b:"yeop",u:"olgul",d:"suroh"},X:{n:"dwi",f:"naeryeo",b:"huryeo",u:"narae",d:"dolgae"}},dash:{P:"bande",K:"yeop"},combos:[{id:"a1",ge:"\u10DE\u10D8\u10E0\u10D5\u10D4\u10DA\u10D8 \u10DC\u10D0\u10D1\u10D8\u10EF\u10D8",keys:"\u10EE \u10E4"},{id:"a2",ge:"\u10DD\u10E0\u10D8 \u10DB\u10E3\u10E8\u10E2\u10D8",keys:"\u10EE \u10EE"},{id:"a3",ge:"\u10DB\u10E3\u10E8\u10E2\u10D8 \u10D3\u10D0 \u10D6\u10E3\u10E0\u10D2\u10D8",keys:"\u10EE \u10DB"},{id:"a4",ge:"\u10D9\u10D0\u10E0\u10D8 \u10D3\u10D0 \u10EA\u10E3\u10DA\u10D8",keys:"\u2192\u10E4 \u2192\u10E4"},{id:"a5",ge:"\u10DC\u10D4\u10D9\u10DC\u10D8 \u10D3\u10D0 \u10D7\u10D0\u10D5\u10D8",keys:"\u10E4 \u2191\u10E4"},{id:"a6",ge:"\u10EC\u10D8\u10DC \u10D3\u10D0 \u10D2\u10D5\u10D4\u10E0\u10D3\u10D6\u10D4",keys:"\u2192\u10E4 \u2190\u10E4"},{id:"a7",ge:"\u10E4\u10D4\u10EE\u10D8 \u10D3\u10D0 \u10E2\u10E0\u10D8\u10D0\u10DA\u10D8",keys:"\u10E4 \u10DB"},{id:"a8",ge:"\u10D3\u10D0\u10D1\u10DA\u10D8\u10D3\u10D0\u10DC \u10DB\u10D0\u10E6\u10DA\u10D0",keys:"\u2193\u10E4 \u2191\u10E4"},{id:"a9",ge:"\u10DB\u10DD\u10D2\u10DA\u10D4\u10EF\u10D0 \u10D3\u10D0 \u10E5\u10D0\u10E0\u10D8",keys:"\u2193\u10E4 \u10DB"},{id:"a10",ge:"\u10D3\u10D0\u10DC\u10D0 \u10D3\u10D0 \u10D6\u10E3\u10E0\u10D2\u10D8",keys:"\u2190\u10EE \u10DB"},{id:"a11",ge:"\u10DB\u10D0\u10D7\u10E0\u10D0\u10EE\u10D8 \u10D3\u10D0 \u10EA\u10E3\u10DA\u10D8",keys:"\u2191\u10EE \u2192\u10E4"},{id:"a12",ge:"\u10DC\u10D0\u10EE\u10E2\u10DD\u10DB\u10D8 \u10D9\u10D0\u10E0\u10D8\u10D3\u10D0\u10DC",keys:"\u2192\u10E4 \u2191\u10DB"},{id:"b1",ge:"\u10D4\u10E0\u10D7\u10D8, \u10DD\u10E0\u10D8, \u10E4\u10D4\u10EE\u10D8",keys:"\u10EE \u10EE \u10E4"},{id:"b2",ge:"\u10D4\u10E0\u10D7\u10D8, \u10DD\u10E0\u10D8, \u10E2\u10E0\u10D8\u10D0\u10DA\u10D8",keys:"\u10EE \u10EE \u10DB"},{id:"b3",ge:"\u10E1\u10D4\u10E3\u10DA\u10D8\u10E1 \u10D9\u10D8\u10D1\u10D4",keys:"\u2193\u10E4 \u10E4 \u2191\u10E4"},{id:"b4",ge:"\u10EE\u10D4\u10DA\u10D8, \u10DC\u10D4\u10D9\u10DC\u10D8, \u10D7\u10D0\u10D5\u10D8",keys:"\u10EE \u10E4 \u2191\u10E4"},{id:"b5",ge:"\u10EE\u10D4\u10DA\u10D8, \u10DC\u10D4\u10D9\u10DC\u10D8, \u10D6\u10E3\u10E0\u10D2\u10D8",keys:"\u10EE \u10E4 \u10DB"},{id:"b6",ge:"\u10D9\u10D0\u10E0\u10D8, \u10DC\u10D4\u10D9\u10DC\u10D8, \u10E5\u10D0\u10E0\u10D8",keys:"\u2192\u10E4 \u10E4 \u2190\u10DB"},{id:"b7",ge:"\u10DD\u10E0\u10D8 \u10DB\u10E3\u10E8\u10E2\u10D8 \u10D3\u10D0 \u10EA\u10E3\u10DA\u10D8",keys:"\u10EE \u10EE \u2192\u10DB"},{id:"b8",ge:"\u10DB\u10E3\u10EA\u10D4\u10DA\u10D8, \u10E1\u10D0\u10EE\u10D4, \u10E2\u10E0\u10D8\u10D0\u10DA\u10D8",keys:"\u2193\u10EE \u10EE \u10DB"},{id:"b9",ge:"\u10D3\u10D0\u10DC\u10D0, \u10DB\u10D0\u10D7\u10E0\u10D0\u10EE\u10D8, \u10D7\u10D0\u10D5\u10D8",keys:"\u2190\u10EE \u10EE \u2191\u10E4"},{id:"b10",ge:"\u10DB\u10DD\u10D2\u10DA\u10D4\u10EF\u10D0, \u10DB\u10D0\u10D7\u10E0\u10D0\u10EE\u10D8, \u10EA\u10E3\u10DA\u10D8",keys:"\u2193\u10E4 \u10EE \u2192\u10E4"},{id:"b11",ge:"\u10EE\u10D4\u10DA\u10D8, \u10D9\u10D0\u10E0\u10D8, \u10DC\u10D0\u10EE\u10E2\u10DD\u10DB\u10D8",keys:"\u10EE \u2192\u10E4 \u2191\u10DB"},{id:"b12",ge:"\u10EA\u10E3\u10DA\u10D8, \u10DB\u10E3\u10E8\u10E2\u10D8, \u10E4\u10D4\u10EE\u10D8",keys:"\u2192\u10DB \u10EE \u10E4"},{id:"b13",ge:"\u10D9\u10D0\u10E0\u10D8, \u10DB\u10E3\u10E8\u10E2\u10D8, \u10D2\u10D5\u10D4\u10E0\u10D3\u10D8",keys:"\u2192\u10E4 \u10EE \u2190\u10E4"},{id:"b14",ge:"\u10E5\u10D0\u10E0\u10D1\u10DD\u10E0\u10D1\u10D0\u10DA\u10D0",keys:"\u10EE \u2192\u10E4 \u2193\u10DB"},{id:"c1",ge:"\u10E1\u10D0\u10EE\u10E3\u10E0\u10D0\u10D5\u10D8\u10E1 \u10EA\u10D4\u10D9\u10D5\u10D0",keys:"\u10EE \u10EE \u10E4 \u2191\u10E4"},{id:"c2",ge:"\u10DD\u10D7\u10EE\u10D8 \u10E1\u10D0\u10E0\u10D7\u10E3\u10DA\u10D8",keys:"\u2193\u10E4 \u10E4 \u10EE \u2191\u10E4"},{id:"c3",ge:"\u10E6\u10D0\u10DB\u10D8\u10E1 \u10E8\u10E3\u10E5\u10D4\u10D1\u10D8",keys:"\u10EE \u10EE \u10EE \u10E4 \u10DB"},{id:"c4",ge:"\u10D1\u10DD\u10DA\u10DD \u10DB\u10D0\u10E2\u10D0\u10E0\u10D4\u10D1\u10D4\u10DA\u10D8",keys:"\u2193\u10EE \u10EE \u10EE \u2192\u10E4 \u2193\u10DB"}]};var md={key:"roko",ge:"\u10E0\u10DD\u10D9\u10DD",style:"\u10E5\u10E3\u10E9\u10D8\u10E1 \u10E9\u10EE\u10E3\u10D1\u10D8",pack:"roko",clips:"moves_roko",arena:"roko",base:"roko/base",idle:{clip:"roko/base",rate:1},bob:.6,sup:"shift",rad:.49,spd:.98,label:{X:"\u10D7\u10D0\u10D5\u10E3\u10E0\u10D8"},intro:{clip:"roko/intro"},win:{clip:"roko/win",hand:"open"},line:"\u10EC\u10D4\u10E1\u10D4\u10D1\u10D8 \u10D0\u10E0 \u10E3\u10E1\u10EC\u10D0\u10D5\u10DA\u10D8\u10D0, \u10D3\u10D0\u10EA\u10D4\u10DB\u10D0 \u10D0\u10E0 \u10E3\u10E7\u10D5\u10D0\u10E0\u10E1.",moves:{jab:{ge:"\u10DB\u10D0\u10E0\u10EA\u10EE\u10D4\u10DC\u10D0",clip:"roko/jab",s:9,a:3,r:14,dmg:6,hs:24,bs:11,push:1,rng:1.3,arc:.36,lv:"h",part:"head",limb:"handL",end:42,ch:{P:"cross",Pf:"swing",Pb:"elbow",Pu:"upper",Pd:"ribs",K:"low",Kf:"boot",Kb:"spin",Ku:"knee",X:"head",Xf:"ram"}},cross:{ge:"\u10DB\u10D0\u10E0\u10EF\u10D5\u10D4\u10DC\u10D0",clip:"roko/cross",s:11,a:3,r:16,dmg:10,hs:26,bs:13,push:1.6,rng:1.38,arc:.36,lv:"h",part:"head",limb:"handR",end:44,ch:{P:"hook",Pb:"elbow",Pu:"upper",Pd:"ribs",K:"low",Kf:"boot",Ku:"knee",X:"head",Xf:"ram"}},hook:{ge:"\u10D9\u10D0\u10E3\u10ED\u10D8",clip:"roko/hook",s:13,a:3,r:18,dmg:12,hs:27,bs:14,push:1.5,rng:1.3,arc:.64,lv:"h",part:"head",limb:"handL",end:50,ch:{P:"cross",Pf:"swing",Pd:"ribs",Pu:"upper",K:"low",Kf:"boot",Ku:"knee",X:"head"}},ribs:{ge:"\u10E4\u10D4\u10E0\u10D3\u10E8\u10D8",clip:"roko/ribs",s:12,a:3,r:17,dmg:11,hs:26,bs:13,push:1.1,rng:1.28,arc:.44,lv:"m",part:"liver",limb:"handR",end:46,ch:{P:"hook",Pu:"upper",Pb:"elbow",K:"low",Ku:"knee",X:"head"}},upper:{ge:"\u10E5\u10D5\u10D4\u10DB\u10DD\u10D3\u10D0\u10DC",clip:"roko/upper",s:14,a:3,r:22,dmg:17,hs:29,bs:15,push:1.6,rng:1.12,arc:.36,lv:"h",part:"head",limb:"handR",end:48,kd:2,ch:{P:"hook",X:"head",K:"low"}},swing:{ge:"\u10DB\u10DD\u10E5\u10DC\u10D4\u10E3\u10DA\u10D8",clip:"roko/swing",s:18,a:4,r:24,dmg:22,hs:31,bs:18,push:3,rng:1.38,arc:.74,lv:"h",part:"head",limb:"handR",end:46,kd:1},elbow:{ge:"\u10D8\u10D3\u10D0\u10E7\u10D5\u10D8",clip:"roko/elbow",s:12,a:3,r:18,dmg:14,hs:27,bs:14,push:1.4,rng:1.12,arc:.5,lv:"h",part:"head",limb:"elbowR",end:36,ch:{P:"hook",K:"low",Ku:"knee",Kb:"spin",X:"head"}},head:{ge:"\u10D7\u10D0\u10D5\u10E3\u10E0\u10D8",clip:"roko/head",s:12,a:3,r:20,dmg:16,hs:28,bs:14,push:2,rng:1.1,arc:.34,lv:"h",part:"head",limb:"head",end:36,hand:"grip",ch:{P:"hook",Pu:"upper",Pf:"swing",K:"boot",Kd:"low"}},ram:{ge:"\u10DB\u10EE\u10E0\u10D8\u10D7 \u10E8\u10D4\u10D5\u10D0\u10E0\u10D3\u10DC\u10D0",clip:"roko/ram",s:18,a:5,r:23,dmg:18,hs:28,bs:18,push:5.2,rng:1.42,arc:.44,lv:"m",part:"chest",limb:"shoulderR",end:46,kd:2,ev:[[8,20,"h"]]},spin:{ge:"\u10E2\u10E0\u10D8\u10D0\u10DA\u10D8 \u10DB\u10E3\u10E8\u10E2\u10D8\u10D7",clip:"roko/spin",s:20,a:4,r:24,dmg:23,hs:32,bs:18,push:2.8,rng:1.4,arc:.8,lv:"h",part:"head",limb:"handR",end:46,kd:1},low:{ge:"\u10DB\u10E3\u10EE\u10DA\u10E1 \u10E5\u10D5\u10D4\u10DB\u10DD\u10D7",clip:"roko/low",s:14,a:3,r:17,dmg:9,hs:27,bs:11,push:.8,inst:1,rng:1.32,arc:.66,lv:"l",part:"thigh",limb:"footR",end:44,y:.42,ch:{P:"jab",Pf:"swing",Pd:"ribs",Pu:"upper",K:"boot",Ku:"knee",X:"head"}},boot:{ge:"\u10D9\u10D0\u10E0\u10D8\u10E1 \u10E8\u10D4\u10DB\u10E2\u10D5\u10E0\u10D4\u10D5\u10D0",clip:"roko/boot",s:16,a:4,r:21,dmg:16,hs:26,bs:17,push:5,rng:1.6,arc:.32,lv:"m",part:"belly",limb:"footR",inst:1,end:44,y:1.02,kd:2,ch:{P:"cross",Pf:"swing",X:"ram"}},knee:{ge:"\u10DB\u10E3\u10EE\u10DA\u10D8",clip:"roko/knee",s:12,a:4,r:18,dmg:15,hs:26,bs:14,push:1.8,rng:1.16,arc:.42,lv:"m",part:"belly",limb:"kneeR",end:38,ch:{P:"hook",Pu:"upper",Pb:"elbow",K:"low",Kb:"spin",X:"head"}},shift:{ge:"\u10E6\u10D0\u10DB\u10D8\u10E1 \u10EA\u10D5\u10DA\u10D0",clip:"roko/shift",s:38,a:6,r:34,dmg:58,hs:60,bs:26,push:5.2,rng:1.55,arc:.95,lv:"h",part:"head",limb:"handR",end:84,kd:3,sup:1}},open:{P:{n:"jab",f:"swing",b:"elbow",u:"upper",d:"ribs"},K:{n:"low",f:"boot",b:"spin",u:"knee",d:"low"},X:{n:"head",f:"ram",b:"spin",u:"upper",d:"knee"}},dash:{P:"swing",K:"boot"},combos:[{id:"a1",ge:"\u10DB\u10D0\u10E0\u10EA\u10EE\u10D4\u10DC\u10D0, \u10DB\u10D0\u10E0\u10EF\u10D5\u10D4\u10DC\u10D0",keys:"\u10EE \u10EE"},{id:"a2",ge:"\u10DB\u10D8\u10D0\u10EE\u10DA\u10DD\u10D4\u10D1\u10D0 \u10D7\u10D0\u10D5\u10E3\u10E0\u10D8\u10D7",keys:"\u10EE \u10DB"},{id:"a3",ge:"\u10EE\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10EC\u10D5\u10D8\u10D5\u10D8",keys:"\u10EE \u10E4"},{id:"a4",ge:"\u10E4\u10D4\u10E0\u10D3\u10D8 \u10D3\u10D0 \u10E7\u10D1\u10D0",keys:"\u2193\u10EE \u2191\u10EE"},{id:"a5",ge:"\u10EC\u10D5\u10D8\u10D5\u10D8 \u10D3\u10D0 \u10DB\u10DD\u10E5\u10DC\u10D4\u10E3\u10DA\u10D8",keys:"\u10E4 \u2192\u10EE"},{id:"a6",ge:"\u10D9\u10D0\u10E0\u10D8 \u10D2\u10D0\u10D8\u10E6\u10DD",keys:"\u2192\u10E4 \u10EE"},{id:"a7",ge:"\u10D8\u10D3\u10D0\u10E7\u10D5\u10D8 \u10D3\u10D0 \u10DB\u10E3\u10EE\u10DA\u10D8",keys:"\u2190\u10EE \u2191\u10E4"},{id:"a8",ge:"\u10D7\u10D0\u10D5\u10E3\u10E0\u10D8 \u10D3\u10D0 \u10D9\u10D0\u10E3\u10ED\u10D8",keys:"\u10DB \u10EE"},{id:"a9",ge:"\u10DB\u10E3\u10EE\u10DA\u10D8 \u10D3\u10D0 \u10D7\u10D0\u10D5\u10E3\u10E0\u10D8",keys:"\u2191\u10E4 \u10DB"},{id:"a10",ge:"\u10EC\u10D8\u10EE\u10DA\u10D8 \u10D3\u10D0 \u10DB\u10EE\u10D0\u10E0\u10D8",keys:"\u2192\u10E4 \u10DB"},{id:"b1",ge:"\u10E5\u10E3\u10E9\u10D8\u10E1 \u10E1\u10D0\u10DB\u10D4\u10E3\u10DA\u10D8",keys:"\u10EE \u10EE \u10EE"},{id:"b2",ge:"\u10DD\u10E0\u10D8 \u10EE\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10EC\u10D5\u10D8\u10D5\u10D8",keys:"\u10EE \u10EE \u10E4"},{id:"b3",ge:"\u10DD\u10E0\u10D8 \u10EE\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10D7\u10D0\u10D5\u10E3\u10E0\u10D8",keys:"\u10EE \u10EE \u10DB"},{id:"b4",ge:"\u10E4\u10D4\u10E0\u10D3\u10D8, \u10D9\u10D0\u10E3\u10ED\u10D8, \u10E7\u10D1\u10D0",keys:"\u2193\u10EE \u10EE \u2191\u10EE"},{id:"b5",ge:"\u10EC\u10D5\u10D8\u10D5\u10D8, \u10E4\u10D4\u10E0\u10D3\u10D8, \u10D9\u10D0\u10E3\u10ED\u10D8",keys:"\u10E4 \u2193\u10EE \u10EE"},{id:"b6",ge:"\u10D7\u10D0\u10D5\u10E3\u10E0\u10D8, \u10D9\u10D0\u10E3\u10ED\u10D8, \u10EC\u10D8\u10EE\u10DA\u10D8",keys:"\u10DB \u10EE \u2192\u10E4"},{id:"b7",ge:"\u10DB\u10E3\u10EE\u10DA\u10D8, \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8, \u10D7\u10D0\u10D5\u10E3\u10E0\u10D8",keys:"\u2191\u10E4 \u2190\u10EE \u10DB"},{id:"b8",ge:"\u10EC\u10D8\u10EE\u10DA\u10D8, \u10DB\u10D0\u10E0\u10EF\u10D5\u10D4\u10DC\u10D0, \u10EC\u10D5\u10D8\u10D5\u10D8",keys:"\u2192\u10E4 \u10EE \u10E4"},{id:"b9",ge:"\u10E8\u10D4\u10D5\u10D0\u10E0\u10D3\u10DC\u10D0",keys:"\u10EE \u10EE \u2192\u10DB"},{id:"b10",ge:"\u10D8\u10D3\u10D0\u10E7\u10D5\u10D8\u10D3\u10D0\u10DC \u10E2\u10E0\u10D8\u10D0\u10DA\u10D8",keys:"\u10EE \u2190\u10EE \u2190\u10E4"},{id:"b11",ge:"\u10D3\u10D0\u10D1\u10DA\u10D8\u10D3\u10D0\u10DC \u10DB\u10D0\u10E6\u10DA\u10D0",keys:"\u10E4 \u2191\u10E4 \u2191\u10EE"},{id:"b12",ge:"\u10D7\u10D0\u10D5\u10E3\u10E0\u10D8 \u10D3\u10D0 \u10DB\u10DD\u10E5\u10DC\u10D4\u10E3\u10DA\u10D8",keys:"\u10EE \u10DB \u2192\u10EE"},{id:"c1",ge:"\u10D1\u10DD\u10DA\u10DD \u10D0\u10D5\u10E2\u10DD\u10D1\u10E3\u10E1\u10D8",keys:"\u10EE \u10EE \u10EE \u10E4"},{id:"c2",ge:"\u10E6\u10D0\u10DB\u10D8\u10E1 \u10DB\u10D0\u10E0\u10E8\u10E0\u10E3\u10E2\u10D8",keys:"\u10E4 \u10EE \u10EE \u10DB"},{id:"c3",ge:"\u10E9\u10D8\u10EE\u10D8",keys:"\u2193\u10EE \u10EE \u10EE \u2192\u10E4"},{id:"c4",ge:"\u10EC\u10D5\u10D8\u10DB\u10D0\u10E8\u10D8 \u10EA\u10D4\u10D9\u10D5\u10D0",keys:"\u10EE \u2193\u10EE \u10EE \u2191\u10EE \u10DB"}]};var gd={key:"vei",ge:"\u10D5\u10D4\u10D8",style:"\u10D9\u10E3\u10DC\u10D2-\u10E4\u10E3",pack:"vei",clips:"moves_vei",arena:"vei",base:"vei/base",idle:{clip:"vei/base",rate:.55},bob:.8,sup:"yun",rad:.46,spd:1.06,hp:172,hand:"open",label:{X:"\u10EE\u10D4\u10DA\u10D8\u10E1\u10D2\u10E3\u10DA\u10D8"},intro:{clip:"vei/intro",hand:"open"},win:{clip:"vei/win",hand:"open"},line:"\u10EC\u10E7\u10D0\u10DA\u10D8\u10D5\u10D8\u10D7 \u10DB\u10D8\u10D3\u10D8\u10E1 \u10D3\u10D0 \u10E5\u10D5\u10D0\u10E1\u10D0\u10D5\u10D8\u10D7 \u10E3\u10E0\u10E2\u10E7\u10D0\u10DB\u10E1.",moves:{chong:{ge:"\u10E9\u10DD\u10DC\u10D2 \u10EA\u10E3\u10D4\u10DC\u10D8",clip:"vei/chong",hand:"fist",s:9,a:3,r:13,dmg:6,hs:24,bs:11,push:1,rng:1.3,arc:.34,lv:"m",part:"chest",limb:"handL",end:30,ch:{P:"gong",Pf:"gong",Pb:"guan",Pu:"gua",Pd:"zuan",K:"tan",Kf:"tan",Kb:"ce",Ku:"bai",Kd:"sao",X:"tui",Xf:"shuang",Xb:"zhou"}},gong:{ge:"\u10D2\u10DD\u10DC\u10D2 \u10D1\u10E3 \u10E9\u10DD\u10DC\u10D2 \u10EA\u10E3\u10D4\u10DC\u10D8",clip:"vei/gong",hand:"fist",s:14,a:3,r:18,dmg:14,hs:26,bs:15,push:2.6,rng:1.42,arc:.33,lv:"m",part:"chest",limb:"handR",end:42,ch:{P:"gua",Pb:"guan",Pd:"zuan",K:"bian",Kf:"tan",Kb:"ce",Ku:"bai",Kd:"sao",X:"zhou",Xf:"shuang"}},gua:{ge:"\u10D2\u10E3\u10D0 \u10EA\u10E3\u10D4\u10DC\u10D8",clip:"vei/gua",hand:"fist",s:15,a:3,r:19,dmg:13,hs:28,bs:15,push:1.2,rng:1.32,arc:.36,lv:"h",part:"head",limb:"handR",end:40,ch:{P:"chong",Pb:"guan",Pd:"zuan",K:"tan",Kb:"ce",Kd:"sao",X:"tui",Xf:"shuang",Xb:"zhou"}},guan:{ge:"\u10D2\u10E3\u10D0\u10DC \u10EA\u10E3\u10D4\u10DC\u10D8",clip:"vei/guan",hand:"fist",s:14,a:3,r:19,dmg:12,hs:28,bs:15,push:1.4,rng:1.32,arc:.62,lv:"h",part:"head",limb:"handR",end:40,ch:{P:"chong",Pu:"gua",Pd:"zuan",K:"ce",Kf:"tan",Ku:"bai",Kd:"sao",X:"zhou",Xf:"shuang"}},zuan:{ge:"\u10EB\u10E3\u10D0\u10DC \u10EA\u10E3\u10D4\u10DC\u10D8",clip:"vei/zuan",hand:"fist",s:12,a:3,r:16,dmg:11,hs:26,bs:13,push:1.1,rng:1.28,arc:.36,lv:"m",part:"belly",limb:"handR",end:37,ch:{P:"chong",Pu:"gua",Pb:"guan",K:"bian",Kf:"tan",Ku:"bai",X:"zhou",Xf:"shuang"}},tui:{ge:"\u10E2\u10E3\u10D8 \u10EF\u10D0\u10DC\u10D2\u10D8",clip:"vei/tui",s:12,a:3,r:17,dmg:12,hs:26,bs:14,push:2.4,rng:1.36,arc:.34,lv:"m",part:"chest",limb:"handR",end:37,ch:{P:"chong",Pu:"gua",Pb:"guan",K:"tan",Kb:"ce",Ku:"bai",Kd:"sao",X:"shuang",Xb:"zhou"}},shuang:{ge:"\u10E8\u10E3\u10D0\u10DC\u10D2 \u10EF\u10D0\u10DC\u10D2\u10D8",clip:"vei/shuang",s:18,a:4,r:24,dmg:19,hs:30,bs:18,push:6.2,rng:1.46,arc:.42,lv:"m",part:"chest",limb:"handR",end:46,kd:2},zhou:{ge:"\u10D3\u10D8\u10DC\u10D2 \u10EF\u10DD\u10E3",clip:"vei/zhou",hand:"fist",s:12,a:3,r:18,dmg:14,hs:27,bs:14,push:1.7,rng:1.2,arc:.38,lv:"m",part:"ribs",limb:"elbowL",end:38,ch:{P:"gua",Pb:"guan",K:"bian",Ku:"bai",Kd:"sao",X:"tui",Xf:"shuang"}},tan:{ge:"\u10E2\u10D0\u10DC \u10E2\u10E3\u10D8",clip:"vei/tan",s:14,a:4,r:19,dmg:12,hs:26,bs:14,push:2.4,rng:1.54,arc:.32,lv:"m",part:"belly",limb:"footR",inst:1,end:42,y:1.06,ch:{P:"chong",Pf:"gong",Pu:"gua",K:"bian",Kb:"ce",Ku:"bai",X:"tui",Xf:"shuang"}},bian:{ge:"\u10D1\u10D8\u10D4\u10DC \u10E2\u10E3\u10D8",clip:"vei/bian",s:17,a:4,r:21,dmg:16,hs:27,bs:16,push:2.4,rng:1.52,arc:.72,lv:"m",part:"ribs",limb:"footR",end:42,y:1.15,ch:{P:"chong",Pu:"gua",Kd:"sao",X:"zhou"}},ce:{ge:"\u10EA\u10D4 \u10E9\u10E3\u10D0\u10D8 \u10E2\u10E3\u10D8",clip:"vei/ce",s:17,a:4,r:23,dmg:18,hs:28,bs:17,push:5.4,rng:1.66,arc:.3,lv:"m",part:"chest",limb:"footL",inst:1,end:62,y:1.22,kd:2},bai:{ge:"\u10D1\u10D0\u10D8 \u10DA\u10D8\u10D4\u10DC \u10E2\u10E3\u10D8",clip:"vei/bai",s:19,a:4,r:24,dmg:22,hs:32,bs:18,push:2.6,rng:1.46,arc:.72,lv:"h",part:"head",limb:"footR",end:42,y:1.56,kd:1},sao:{ge:"\u10F0\u10DD\u10E3 \u10E1\u10D0\u10DD \u10E2\u10E3\u10D8",clip:"vei/sao",s:20,a:5,r:27,dmg:13,hs:32,bs:13,push:.6,rng:1.44,arc:.9,lv:"l",part:"thigh",limb:"footR",end:47,y:.24,kd:1,ev:[[8,30,"h"]]},yun:{ge:"\u10E6\u10E0\u10E3\u10D1\u10DA\u10D8\u10E1 \u10EE\u10D4\u10DA\u10D8\u10E1\u10D2\u10E3\u10DA\u10D8",clip:"vei/yun",s:42,a:6,r:34,dmg:58,hs:60,bs:26,push:6.5,rng:1.62,arc:.95,lv:"m",part:"chest",limb:"handR",end:88,kd:3,sup:1}},open:{P:{n:"chong",f:"gong",b:"guan",u:"gua",d:"zuan"},K:{n:"bian",f:"tan",b:"ce",u:"bai",d:"sao"},X:{n:"tui",f:"shuang",b:"zhou"}},dash:{P:"gong",K:"ce"},combos:[{id:"a1",ge:"\u10D9\u10D0\u10E0\u10D6\u10D4 \u10D3\u10D0\u10D9\u10D0\u10D9\u10E3\u10DC\u10D4\u10D1\u10D0",keys:"\u10EE \u10EE"},{id:"a2",ge:"\u10DB\u10E3\u10E8\u10E2\u10D8 \u10D3\u10D0 \u10EE\u10D4\u10DA\u10D8\u10E1\u10D2\u10E3\u10DA\u10D8",keys:"\u10EE \u10DB"},{id:"a3",ge:"\u10DB\u10E3\u10E8\u10E2\u10D8 \u10D3\u10D0 \u10D6\u10D0\u10DB\u10D1\u10D0\u10E0\u10D0",keys:"\u10EE \u10E4"},{id:"a4",ge:"\u10DD\u10E0\u10D8 \u10E2\u10D0\u10DA\u10E6\u10D0",keys:"\u10DB \u10DB"},{id:"a5",ge:"\u10D1\u10DD\u10E0\u10D1\u10D0\u10DA\u10D8 \u10D3\u10D0 \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8",keys:"\u2191\u10EE \u2190\u10DB"},{id:"a6",ge:"\u10D8\u10D3\u10D0\u10E7\u10D5\u10D8 \u10D3\u10D0 \u10D1\u10DD\u10E0\u10D1\u10D0\u10DA\u10D8",keys:"\u2190\u10DB \u10EE"},{id:"a7",ge:"\u10D6\u10D0\u10DB\u10D1\u10D0\u10E0\u10D0 \u10D3\u10D0 \u10DB\u10E3\u10E8\u10E2\u10D8",keys:"\u2192\u10E4 \u10EE"},{id:"a8",ge:"\u10E1\u10D0\u10E4\u10D4\u10D7\u10E5\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10DA\u10DD\u10E2\u10DD\u10E1\u10D8",keys:"\u2190\u10EE \u2191\u10E4"},{id:"a9",ge:"\u10E5\u10D5\u10D4\u10DB\u10DD\u10D3\u10D0\u10DC \u10D8\u10D3\u10D0\u10E7\u10D5\u10D0\u10DB\u10D3\u10D4",keys:"\u2193\u10EE \u10DB"},{id:"a10",ge:"\u10DB\u10D0\u10D7\u10E0\u10D0\u10EE\u10D8 \u10D3\u10D0 \u10EA\u10DD\u10EA\u10EE\u10D8",keys:"\u10E4 \u2193\u10E4"},{id:"a11",ge:"\u10EE\u10D4\u10DA\u10D8\u10E1\u10D2\u10E3\u10DA\u10D8 \u10D3\u10D0 \u10E4\u10D4\u10EE\u10D8",keys:"\u10DB \u2190\u10E4"},{id:"b1",ge:"\u10DB\u10D3\u10D8\u10DC\u10D0\u10E0\u10D8\u10E1 \u10E1\u10D0\u10DB\u10D8 \u10E5\u10D5\u10D0",keys:"\u10EE \u10EE \u10EE"},{id:"b2",ge:"\u10DB\u10E3\u10E8\u10E2\u10D8, \u10DB\u10E3\u10E8\u10E2\u10D8, \u10DB\u10D0\u10D7\u10E0\u10D0\u10EE\u10D8",keys:"\u10EE \u10EE \u10E4"},{id:"b3",ge:"\u10DB\u10D7\u10D8\u10E1 \u10D9\u10D0\u10E0\u10D8",keys:"\u10EE \u10DB \u10DB"},{id:"b4",ge:"\u10EA\u10DD\u10EA\u10EE\u10D8 \u10D4\u10D6\u10DD\u10E8\u10D8",keys:"\u10EE \u10EE \u2193\u10E4"},{id:"b5",ge:"\u10DA\u10DD\u10E2\u10DD\u10E1\u10D8\u10E1 \u10D2\u10D0\u10E8\u10DA\u10D0",keys:"\u10EE \u10E4 \u2191\u10E4"},{id:"b6",ge:"\u10EC\u10D8\u10E1\u10E5\u10D5\u10D8\u10DA\u10D8",keys:"\u2191\u10EE \u10EE \u10EE"},{id:"b7",ge:"\u10D1\u10D0\u10DB\u10D1\u10E3\u10D9\u10D8\u10E1 \u10E2\u10DD\u10E2\u10D8",keys:"\u2193\u10EE \u10EE \u10E4"},{id:"b8",ge:"\u10EA\u10EE\u10D4\u10DC\u10DD\u10E1\u10DC\u10D8\u10E1 \u10DC\u10D0\u10D1\u10D8\u10EF\u10D8",keys:"\u2192\u10EE \u10DB \u2192\u10DB"},{id:"b9",ge:"\u10D5\u10D4\u10E4\u10EE\u10D5\u10D8 \u10DB\u10D7\u10D8\u10D3\u10D0\u10DC",keys:"\u2190\u10EE \u10EE \u2192\u10DB"},{id:"b10",ge:"\u10D6\u10D0\u10DB\u10D1\u10D0\u10E0\u10D0, \u10DB\u10E3\u10E8\u10E2\u10D8, \u10EE\u10D4\u10DA\u10D8\u10E1\u10D2\u10E3\u10DA\u10D8",keys:"\u2192\u10E4 \u10EE \u10DB"},{id:"b11",ge:"\u10E5\u10D0\u10E0\u10D8 \u10D3\u10D0 \u10DC\u10D8\u10E1\u10DA\u10D8",keys:"\u10DB \u2191\u10EE \u2193\u10E4"},{id:"b12",ge:"\u10EC\u10D4\u10E0\u10DD\u10E1 \u10E4\u10E0\u10D7\u10D0",keys:"\u2190\u10DB \u10EE \u2190\u10EE"},{id:"b13",ge:"\u10E1\u10D0\u10DB\u10D8 \u10E4\u10D4\u10EE\u10D8",keys:"\u2192\u10E4 \u10E4 \u2193\u10E4"},{id:"c1",ge:"\u10DD\u10D7\u10EE\u10D8 \u10E1\u10D4\u10D6\u10DD\u10DC\u10D8",keys:"\u10EE \u10EE \u10EE \u10DB"},{id:"c2",ge:"\u10D2\u10D5\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10EC\u10D4\u10E0\u10DD",keys:"\u2193\u10EE \u10EE \u10DB \u2191\u10E4"},{id:"c3",ge:"\u10DB\u10DD\u10DC\u10D0\u10E1\u10E2\u10E0\u10D8\u10E1 \u10D6\u10D0\u10E0\u10D8",keys:"\u10EE \u2191\u10EE \u2190\u10DB \u2192\u10DB"},{id:"c4",ge:"\u10D0\u10D7\u10D0\u10E1\u10D8 \u10D9\u10D8\u10D1\u10D4",keys:"\u10EE \u10EE \u2193\u10EE \u10DB \u2193\u10E4"}]};var vd={key:"kaio",ge:"\u10D9\u10D0\u10D8\u10DD",style:"\u10D9\u10D0\u10DE\u10DD\u10D4\u10E0\u10D0",pack:"kaio",clips:"moves_kaio",arena:"kaio",base:"kaio/base",idle:{clip:"kaio/base",rate:.8},bob:.35,sup:"parafuso",hp:165,rad:.47,spd:1.06,hand:"open",label:{X:"\u10E2\u10E0\u10D8\u10D0\u10DA\u10D8"},intro:{clip:"kaio/intro",hand:"open"},win:{clip:"kaio/win",hand:"open"},line:"\u10E1\u10E3\u10DA \u10DB\u10DD\u10EB\u10E0\u10D0\u10DD\u10D1\u10E1: \u10EF\u10D8\u10DC\u10D2\u10D0, \u10E2\u10E0\u10D8\u10D0\u10DA\u10D8 \u10D3\u10D0 \u10E5\u10E3\u10E1\u10DA\u10D8 \u10DB\u10DD\u10E3\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 \u10DB\u10EE\u10E0\u10D8\u10D3\u10D0\u10DC.",moves:{galop:{ge:"\u10D2\u10D0\u10DA\u10DD\u10DE\u10D0\u10DC\u10E2\u10D4",clip:"kaio/galop",s:9,a:3,r:13,dmg:7,hs:26,bs:11,push:1,rng:1.34,arc:.46,lv:"h",part:"head",limb:"handR",end:32,ch:{P:"godeme",Pf:"cotov",Pd:"cabeca",K:"martelo",Kd:"rasteira",Kf:"bencao",Ku:"frente",Kb:"armada",X:"compasso",Xu:"au"}},godeme:{ge:"\u10D2\u10DD\u10D3\u10D4\u10DB\u10D4",clip:"kaio/godeme",s:10,a:3,r:14,dmg:8,hs:28,bs:12,push:1.2,rng:1.36,arc:.44,lv:"h",part:"head",limb:"handL",end:32,ch:{P:"cotov",Pd:"cabeca",K:"frente",Kd:"rasteira",Kf:"bencao",Kb:"armada",X:"compasso"}},cotov:{ge:"\u10D9\u10DD\u10E2\u10DD\u10D5\u10D4\u10DA\u10D0\u10D3\u10D0",clip:"kaio/cotov",s:11,a:3,r:16,dmg:13,hs:27,bs:14,push:1.4,rng:1.18,arc:.48,lv:"h",part:"head",limb:"elbowR",end:34,ch:{P:"cabeca",Pb:"godeme",K:"martelo",Kd:"rasteira",Ku:"frente",X:"compasso"}},cabeca:{ge:"\u10D9\u10D0\u10D1\u10D4\u10E1\u10D0\u10D3\u10D0",clip:"kaio/cabeca",s:13,a:4,r:17,dmg:13,hs:26,bs:14,push:3.2,rng:1.38,arc:.36,lv:"m",part:"belly",limb:"head",end:40,ev:[[4,18,"h"]],ch:{P:"cotov",K:"bencao",Kd:"rasteira",X:"au"}},bencao:{ge:"\u10D1\u10D4\u10DC\u10E1\u10D0\u10DD",clip:"kaio/bencao",s:14,a:4,r:18,dmg:14,hs:28,bs:15,push:4.4,rng:1.6,arc:.3,lv:"m",part:"chest",limb:"footL",inst:1,end:50,y:1.2,kd:2,ch:{P:"galop",K:"martelo",Ku:"frente",Kb:"armada",X:"compasso",Xf:"voador"}},frente:{ge:"\u10DB\u10D4\u10D8\u10D0 \u10DA\u10E3\u10D0 \u10D3\u10D4 \u10E4\u10E0\u10D4\u10DC\u10E2\u10D4",clip:"kaio/frente",s:16,a:4,r:19,dmg:15,hs:28,bs:15,push:1.6,rng:1.5,arc:.8,lv:"h",part:"head",limb:"footR",end:44,y:1.58,ch:{P:"godeme",K:"armada",Kd:"rasteira",X:"au",Xb:"borbo"}},martelo:{ge:"\u10DB\u10D0\u10E0\u10E2\u10D4\u10DA\u10DD",clip:"kaio/martelo",s:18,a:4,r:21,dmg:22,hs:30,bs:18,push:2.8,rng:1.5,arc:.66,lv:"h",part:"head",limb:"footR",end:46,y:1.56,kd:1,ch:{X:"compasso"}},armada:{ge:"\u10D0\u10E0\u10DB\u10D0\u10D3\u10D0",clip:"kaio/armada",s:21,a:4,r:22,dmg:24,hs:31,bs:18,push:3,rng:1.5,arc:.9,lv:"h",part:"head",limb:"footL",end:66,y:1.58,kd:1,ch:{Kd:"rasteira"}},rasteira:{ge:"\u10E0\u10D0\u10E1\u10E2\u10D4\u10D8\u10E0\u10D0",clip:"kaio/rasteira",s:14,a:4,r:17,dmg:10,hs:30,bs:13,push:.8,rng:1.44,arc:.95,lv:"l",part:"thigh",limb:"footR",end:42,y:.18,ev:[[7,19,"h"]],kd:2,ch:{P:"galop",Pd:"cabeca",K:"martelo",Ku:"frente",X:"compasso",Xu:"au",Xb:"borbo"}},compasso:{ge:"\u10DB\u10D4\u10D8\u10D0 \u10DA\u10E3\u10D0 \u10D3\u10D4 \u10D9\u10DD\u10DB\u10DE\u10D0\u10E1\u10DD",clip:"kaio/compasso",s:20,a:4,r:24,dmg:24,hs:32,bs:19,push:3.2,rng:1.56,arc:1,lv:"h",part:"head",limb:"footR",end:44,y:1.58,ev:[[10,24,"h"]],kd:1},au:{ge:"\u10D0\u10E3",clip:"kaio/au",s:20,a:4,r:22,dmg:14,hs:28,bs:16,push:2.4,rng:1.6,arc:.5,lv:"h",part:"head",limb:"footL",end:60,y:1.56,ev:[[11,26,"h"]],ch:{P:"cotov",K:"bencao",Kd:"rasteira",X:"compasso"}},borbo:{ge:"\u10D1\u10DD\u10E0\u10D1\u10DD\u10DA\u10D4\u10E2\u10D0",clip:"kaio/borbo",s:21,a:4,r:25,dmg:24,hs:32,bs:19,push:3.4,rng:1.55,arc:.9,lv:"h",part:"head",limb:"footL",end:78,y:1.5,ev:[[8,30,"l"]],kd:2},voador:{ge:"\u10D5\u10DD\u10DD \u10D3\u10E3 \u10DB\u10DD\u10E0\u10E1\u10D4\u10D2\u10DD",clip:"kaio/voador",s:20,a:4,r:24,dmg:21,hs:28,bs:18,push:5.8,rng:1.7,arc:.34,lv:"m",part:"chest",limb:"footR",inst:1,end:42,y:1.28,ev:[[10,26,"l"]],kd:2},parafuso:{ge:"\u10DE\u10D0\u10E0\u10D0\u10E4\u10E3\u10D6\u10DD, \u10DB\u10E4\u10E0\u10D8\u10DC\u10D0\u10D5\u10D8 \u10E2\u10E0\u10D8\u10D0\u10DA\u10D8",clip:"kaio/parafuso",s:36,a:6,r:34,dmg:58,hs:60,bs:26,push:5.2,rng:1.65,arc:1,lv:"h",part:"head",limb:"footL",end:72,y:1.6,kd:3,sup:1}},open:{P:{n:"galop",f:"cotov",b:"godeme",u:"godeme",d:"cabeca"},K:{n:"martelo",f:"bencao",b:"armada",u:"frente",d:"rasteira"},X:{n:"compasso",f:"voador",b:"borbo",u:"au"}},dash:{P:"cabeca",K:"voador"},combos:[{id:"a1",ge:"\u10DD\u10E0\u10D8 \u10EE\u10D4\u10DA\u10D8\u10E1\u10D2\u10E3\u10DA\u10D8",keys:"\u10EE \u10EE"},{id:"a2",ge:"\u10EE\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10DB\u10D0\u10E0\u10E2\u10D4\u10DA\u10DD",keys:"\u10EE \u10E4"},{id:"a3",ge:"\u10DB\u10DD\u10E2\u10E7\u10E3\u10D4\u10D1\u10D0 \u10D3\u10D0 \u10D3\u10D0\u10D9\u10D5\u10E0\u10D0",keys:"\u10EE \u2193\u10E4"},{id:"a4",ge:"\u10DD\u10E0\u10D8 \u10DC\u10D0\u10EE\u10D4\u10D5\u10D0\u10E0\u10DB\u10D7\u10D5\u10D0\u10E0\u10D4",keys:"\u2191\u10E4 \u10E4"},{id:"a5",ge:"\u10DB\u10D7\u10D5\u10D0\u10E0\u10D4 \u10D3\u10D0 \u10D1\u10DD\u10E0\u10D1\u10D0\u10DA\u10D8",keys:"\u2191\u10E4 \u10DB"},{id:"a6",ge:"\u10D8\u10D3\u10D0\u10E7\u10D5\u10D8 \u10D3\u10D0 \u10E8\u10E3\u10D1\u10DA\u10D8",keys:"\u2192\u10EE \u10EE"},{id:"a7",ge:"\u10D9\u10E3\u10E0\u10D7\u10EE\u10D4\u10D5\u10D0 \u10D3\u10D0 \u10DB\u10D0\u10E0\u10E2\u10D4\u10DA\u10DD",keys:"\u2192\u10E4 \u10E4"},{id:"a8",ge:"\u10D3\u10D0\u10D9\u10D5\u10E0\u10D0 \u10D3\u10D0 \u10D7\u10D0\u10D5\u10D8",keys:"\u2193\u10E4 \u10E4"},{id:"a9",ge:"\u10D1\u10DD\u10E0\u10D1\u10D0\u10DA\u10D8 \u10D3\u10D0 \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8",keys:"\u2191\u10DB \u10EE"},{id:"a10",ge:"\u10D3\u10D0\u10D9\u10D5\u10E0\u10D0 \u10D3\u10D0 \u10DE\u10D4\u10DE\u10D4\u10DA\u10D0",keys:"\u2193\u10E4 \u2190\u10DB"},{id:"a11",ge:"\u10E8\u10E3\u10D1\u10DA\u10D8\u10D3\u10D0\u10DC \u10D1\u10DD\u10E0\u10D1\u10D0\u10DA\u10E8\u10D8",keys:"\u2193\u10EE \u10DB"},{id:"a12",ge:"\u10D1\u10DD\u10E0\u10D1\u10D0\u10DA\u10D8 \u10D3\u10D0 \u10D3\u10D0\u10D9\u10D5\u10E0\u10D0",keys:"\u2191\u10DB \u2193\u10E4"},{id:"b1",ge:"\u10E0\u10DD\u10D3\u10D0\u10E1 \u10E1\u10D0\u10DB\u10D4\u10E3\u10DA\u10D8",keys:"\u10EE \u10EE \u10E4"},{id:"b2",ge:"\u10DB\u10D7\u10D5\u10D0\u10E0\u10D4, \u10DB\u10D7\u10D5\u10D0\u10E0\u10D4, \u10D3\u10D0\u10D9\u10D5\u10E0\u10D0",keys:"\u2191\u10E4 \u10E4 \u2193\u10E4"},{id:"b3",ge:"\u10EE\u10D4\u10DA\u10D8, \u10EE\u10D4\u10DA\u10D8, \u10D9\u10DD\u10DB\u10DE\u10D0\u10E1\u10D8",keys:"\u10EE \u10EE \u10DB"},{id:"b4",ge:"\u10EE\u10D4\u10DA\u10D8, \u10EE\u10D4\u10DA\u10D8, \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8",keys:"\u10EE \u10EE \u10EE"},{id:"b5",ge:"\u10D3\u10D0\u10D1\u10DA\u10D0 \u10D3\u10D0 \u10EC\u10E0\u10D4\u10D6\u10D4",keys:"\u10EE \u2193\u10E4 \u10DB"},{id:"b6",ge:"\u10D3\u10D0\u10D9\u10D5\u10E0\u10D0, \u10DB\u10D7\u10D5\u10D0\u10E0\u10D4, \u10D0\u10E0\u10DB\u10D0\u10D3\u10D0",keys:"\u2193\u10E4 \u2191\u10E4 \u10E4"},{id:"b7",ge:"\u10D9\u10E3\u10E0\u10D7\u10EE\u10D4\u10D5\u10D0, \u10DB\u10D7\u10D5\u10D0\u10E0\u10D4, \u10D1\u10DD\u10E0\u10D1\u10D0\u10DA\u10D8",keys:"\u2192\u10E4 \u2191\u10E4 \u10DB"},{id:"b8",ge:"\u10D8\u10D3\u10D0\u10E7\u10D5\u10D8, \u10E8\u10E3\u10D1\u10DA\u10D8, \u10D3\u10D0\u10D9\u10D5\u10E0\u10D0",keys:"\u2192\u10EE \u10EE \u2193\u10E4"},{id:"b9",ge:"\u10D1\u10DD\u10E0\u10D1\u10D0\u10DA\u10D8, \u10D8\u10D3\u10D0\u10E7\u10D5\u10D8, \u10DB\u10D0\u10E0\u10E2\u10D4\u10DA\u10DD",keys:"\u2191\u10DB \u10EE \u10E4"},{id:"b10",ge:"\u10E8\u10E3\u10D1\u10DA\u10D8, \u10D1\u10DD\u10E0\u10D1\u10D0\u10DA\u10D8, \u10D9\u10DD\u10DB\u10DE\u10D0\u10E1\u10D8",keys:"\u2193\u10EE \u10DB \u10DB"},{id:"b11",ge:"\u10D3\u10D0\u10D9\u10D5\u10E0\u10D0, \u10EE\u10D4\u10DA\u10D8, \u10EE\u10D4\u10DA\u10D8",keys:"\u2193\u10E4 \u10EE \u10EE"},{id:"b12",ge:"\u10EE\u10D4\u10DA\u10D8, \u10D9\u10E3\u10E0\u10D7\u10EE\u10D4\u10D5\u10D0, \u10E4\u10E0\u10D4\u10DC\u10D0",keys:"\u10EE \u2192\u10E4 \u2192\u10DB"},{id:"b13",ge:"\u10D2\u10DD\u10D3\u10D4\u10DB\u10D4, \u10DB\u10D7\u10D5\u10D0\u10E0\u10D4, \u10DE\u10D4\u10DE\u10D4\u10DA\u10D0",keys:"\u2190\u10EE \u10E4 \u2190\u10DB"},{id:"c1",ge:"\u10D1\u10D4\u10E0\u10D8\u10DB\u10D1\u10D0\u10E3\u10E1 \u10E0\u10D8\u10E2\u10DB\u10D8",keys:"\u10EE \u10EE \u2193\u10E4 \u10DB"},{id:"c2",ge:"\u10D6\u10E6\u10D5\u10D8\u10E1 \u10E2\u10D0\u10DA\u10E6\u10D0",keys:"\u10EE \u10EE \u10E4 \u10E4"},{id:"c3",ge:"\u10D3\u10D8\u10D3\u10D8 \u10EC\u10E0\u10D4",keys:"\u2193\u10E4 \u10EE \u10EE \u10E4 \u10E4"},{id:"c4",ge:"\u10E9\u10D0\u10E1\u10E3\u10DA\u10D8 \u10DB\u10D6\u10D4",keys:"\u10EE \u10EE \u10EE \u10EE \u2193\u10E4"}]};var Ms={X:"sarma",Xf:"mogverdi",Xb:"kisruli",Xu:"kauri",Xd:"tserruli"},Yr={clip:"beka/reach",s:12,a:4,r:23,hs:0,bs:0,push:0,rng:1.14,arc:.42,lv:"m",part:"chest",limb:"handL",end:32,grab:1,hand:"open"},px=["L","chest",[-.13,.1,.12]],mx=["R","spine1",[.04,.02,-.13]],xd={key:"beka",ge:"\u10D1\u10D4\u10E5\u10D0",style:"\u10E5\u10D0\u10E0\u10D7\u10E3\u10DA\u10D8 \u10ED\u10D8\u10D3\u10D0\u10DD\u10D1\u10D0",pack:"beka",clips:"moves_beka",arena:"beka",base:"beka/base",idle:{clip:"beka/base",rate:1},bob:.9,sup:"ghojuri",rad:.5,spd:.95,hp:1.08,hand:"open",intro:{clip:"beka/intro",hand:"open"},win:{clip:"beka/win",song:"bekaWin",hand:"fist",loop:30},line:"\u10D5\u10D8\u10DC\u10EA \u10E5\u10D0\u10DB\u10D0\u10E0\u10E1 \u10DB\u10DD\u10D8\u10D9\u10D8\u10D3\u10D4\u10D1\u10E1, \u10D8\u10E1 \u10D8\u10DB\u10D0\u10E0\u10EF\u10D5\u10D4\u10D1\u10E1.",label:{X:"\u10D8\u10DA\u10D4\u10D7\u10D8"},moves:{shoveL:{ge:"\u10D1\u10D8\u10EB\u10D2\u10D8",clip:"beka/shoveL",s:10,a:3,r:14,dmg:7,hs:24,bs:11,push:.9,rng:1.24,arc:.36,lv:"h",part:"chest",limb:"handL",end:32,ch:{P:"shoveR",Pb:"swat",Pd:"shoulder",Pu:"shove2",K:"foot",Kf:"hook",Kd:"sweep",Kb:"pull",...Ms}},shoveR:{ge:"\u10DB\u10D9\u10D4\u10E0\u10D3\u10E8\u10D8 \u10D9\u10D5\u10E0\u10D0",clip:"beka/shoveR",s:12,a:3,r:17,dmg:11,hs:26,bs:13,push:1.4,rng:1.32,arc:.38,lv:"m",part:"chest",limb:"handR",end:36,ch:{P:"shoulder",Pb:"swat",Pu:"shove2",K:"foot",Kf:"hook",Kd:"sweep",Kb:"pull",...Ms}},swat:{ge:"\u10EE\u10D4\u10DA\u10D8\u10E1 \u10D0\u10D9\u10D5\u10E0\u10D0",clip:"beka/swat",s:12,a:3,r:17,dmg:10,hs:27,bs:12,push:.6,rng:1.18,arc:.46,lv:"h",part:"head",limb:"handL",end:34,ch:{P:"shoveR",Pd:"shoulder",Pu:"shove2",K:"hook",Kd:"sweep",...Ms}},shoulder:{ge:"\u10DB\u10EE\u10E0\u10D8\u10D7 \u10E8\u10D4\u10EF\u10D0\u10EE\u10D4\u10D1\u10D0",clip:"beka/shoulder",s:15,a:4,r:21,dmg:17,hs:28,bs:16,push:2.2,rng:1.22,arc:.44,lv:"m",part:"ribs",limb:"shoulderR",end:42,kd:2,ch:{Pb:"swat",K:"hook",Kd:"sweep",...Ms}},shove2:{ge:"\u10DD\u10E0\u10D8 \u10EE\u10D4\u10DA\u10D8\u10D7 \u10D9\u10D5\u10E0\u10D0",clip:"beka/shove2",s:16,a:4,r:23,dmg:20,hs:30,bs:18,push:5,rng:1.36,arc:.4,lv:"m",part:"chest",limb:"handR",end:42,kd:1},foot:{ge:"\u10E4\u10D4\u10EE\u10D8\u10E1 \u10D2\u10D0\u10DB\u10DD\u10D9\u10D5\u10E0\u10D0",clip:"beka/foot",s:12,a:3,r:17,dmg:9,hs:25,bs:11,push:.4,rng:1.24,arc:.52,lv:"l",part:"thigh",limb:"footL",end:34,y:.22,ch:{P:"shoveR",Pb:"swat",Pd:"shoulder",Pu:"shove2",K:"hook",Kd:"sweep",Kb:"pull",...Ms}},hook:{ge:"\u10D9\u10D0\u10D5\u10D8",clip:"beka/hook",s:13,a:4,r:19,dmg:13,hs:27,bs:14,push:.5,rng:1.24,arc:.46,lv:"l",part:"thigh",limb:"footR",end:38,y:.42,ch:{P:"shoulder",Pb:"swat",Pu:"shove2",Kb:"pull",...Ms}},sweep:{ge:"\u10DB\u10DD\u10EA\u10D4\u10DA\u10D5\u10D0",clip:"beka/sweep",s:16,a:4,r:24,dmg:17,hs:30,bs:15,push:.8,rng:1.36,arc:.62,lv:"l",part:"thigh",limb:"footR",end:44,y:.16,kd:1},pull:{ge:"\u10D3\u10D0\u10E5\u10D0\u10E9\u10D5\u10D0",clip:"beka/pull",s:12,a:4,r:18,dmg:9,hs:30,bs:13,push:-.7,rng:1.16,arc:.4,lv:"h",part:"head",limb:"handR",end:36,hand:"grip",ch:{P:"swat",Pd:"shoulder",Pu:"shove2",K:"foot",Kd:"sweep",...Ms}},sarma:{...Yr,ge:"\u10D2\u10D0\u10E0\u10D4 \u10E1\u10D0\u10E0\u10DB\u10D0",dmg:28,thr:{a:"beka/sarma_a",v:"beka/sarma_v",at:.8,len:88,hit:47,esc:18,out:180,fall:"back",grip:[[0,50,...mx],[0,50,...px]],gripv:[[0,16,"R","farmL",[0,.12,.05]],[0,20,"L","uarmR",[0,.14,.05]]]}},tserruli:{...Yr,ge:"\u10EA\u10D4\u10E0\u10E3\u10DA\u10D8",dmg:24,thr:{a:"beka/tserruli_a",v:"beka/tserruli_v",at:.8,len:80,hit:43,esc:18,out:-90,fall:"back",grip:[[0,46,"R","chest",[.13,.12,.12]],[0,46,"L","farmR",[0,.12,.04]]],gripv:[[0,14,"R","farmL",[0,.12,.05]]]}},kauri:{...Yr,ge:"\u10E8\u10D8\u10D2\u10D0 \u10D9\u10D0\u10E3\u10E0\u10D8",dmg:30,s:13,thr:{a:"beka/kauri_a",v:"beka/kauri_v",at:.8,len:88,hit:49,esc:18,out:180,fall:"back",grip:[[0,43,"R","spine1",[.07,0,-.13]],[0,43,"L","spine1",[-.07,0,-.13]]],gripv:[[0,38,"R","clavL",[0,.05,-.06]],[0,38,"L","clavR",[0,.05,-.06]]]}},mogverdi:{...Yr,ge:"\u10DB\u10DD\u10D2\u10D5\u10D4\u10E0\u10D3\u10D8",dmg:32,s:14,r:25,thr:{a:"beka/mogverdi_a",v:"beka/mogverdi_v",at:.8,len:92,hit:53,esc:18,out:-90,fall:"back",grip:[[0,47,"R","spine1",[.1,.02,-.1]],[0,47,"L","spine1",[-.12,0,-.06]]],gripv:[[0,24,"R","clavL",[0,.05,-.06]]]}},kisruli:{...Yr,ge:"\u10D9\u10D8\u10E1\u10E0\u10E3\u10DA\u10D8",dmg:31,s:14,r:25,thr:{a:"beka/kisruli_a",v:"beka/kisruli_v",at:.8,len:88,hit:48,esc:16,out:180,fall:"back",grip:[[4,42,"R","neck",[-.05,.02,-.08]],[0,11,"L","farmR",[0,.14,.04]]],gripv:[[0,22,"L","spine1",[-.12,.06,0]]]}},ghojuri:{ge:"\u10E6\u10DD\u10EF\u10E3\u10E0\u10D8, \u10DB\u10D6\u10D8\u10E1 \u10E2\u10E0\u10D8\u10D0\u10DA\u10D8",clip:"beka/rush",s:32,a:7,r:34,dmg:58,hs:0,bs:0,push:0,rng:1.6,arc:.8,lv:"m",part:"chest",limb:"handL",end:70,kd:3,sup:1,grab:1,hand:"open",thr:{a:"beka/ghojuri_a",v:"beka/ghojuri_v",at:.8,len:160,hit:118,esc:0,out:-90,fall:"back",grip:[[0,46,"R","spine1",[.07,0,-.13]],[0,46,"L","spine1",[-.07,0,-.13]],[47,110,"R","thighL",[0,.1,-.08]],[47,110,"L","spine2",[-.02,.06,-.13]]],gripv:[[0,34,"R","clavL",[0,.05,-.06]]]}}},open:{P:{n:"shoveL",f:"shoveR",b:"swat",u:"shove2",d:"shoulder"},K:{n:"foot",f:"hook",b:"pull",d:"sweep"},X:{n:"sarma",f:"mogverdi",b:"kisruli",u:"kauri",d:"tserruli"}},dash:{P:"shoulder",K:"hook"},combos:[{id:"a1",ge:"\u10DD\u10E0\u10D8 \u10D1\u10D8\u10EB\u10D2\u10D8",keys:"\u10EE \u10EE"},{id:"a2",ge:"\u10D1\u10D8\u10EB\u10D2\u10D8 \u10D3\u10D0 \u10E1\u10D0\u10E0\u10DB\u10D0",keys:"\u10EE \u10DB"},{id:"a3",ge:"\u10D9\u10D5\u10E0\u10D0 \u10D3\u10D0 \u10DB\u10DD\u10D2\u10D5\u10D4\u10E0\u10D3\u10D8",keys:"\u2192\u10EE \u2192\u10DB"},{id:"a4",ge:"\u10E4\u10D4\u10EE\u10D8 \u10D3\u10D0 \u10EA\u10D4\u10E0\u10E3\u10DA\u10D8",keys:"\u10E4 \u2193\u10DB"},{id:"a5",ge:"\u10D9\u10D0\u10D5\u10D8 \u10D3\u10D0 \u10DB\u10EE\u10D0\u10E0\u10D8",keys:"\u2192\u10E4 \u10EE"},{id:"a6",ge:"\u10D3\u10D0\u10E5\u10D0\u10E9\u10D4 \u10D3\u10D0 \u10D9\u10D8\u10E1\u10E0\u10E3\u10DA\u10D8",keys:"\u2190\u10E4 \u2190\u10DB"},{id:"a7",ge:"\u10EE\u10D4\u10DA\u10D8 \u10D0\u10D9\u10D0\u10E0\u10D8, \u10D9\u10D0\u10E3\u10E0\u10D8",keys:"\u2190\u10EE \u2191\u10DB"},{id:"a8",ge:"\u10DB\u10EE\u10D0\u10E0\u10D8 \u10D3\u10D0 \u10DB\u10DD\u10EA\u10D4\u10DA\u10D5\u10D0",keys:"\u2193\u10EE \u2193\u10E4"},{id:"a9",ge:"\u10D9\u10D0\u10D5\u10D8 \u10D3\u10D0 \u10E1\u10D0\u10E0\u10DB\u10D0",keys:"\u2192\u10E4 \u10DB"},{id:"a10",ge:"\u10D3\u10D0\u10E5\u10D0\u10E9\u10D4 \u10D3\u10D0 \u10E3\u10D1\u10D8\u10EB\u10D2\u10D4",keys:"\u2190\u10E4 \u2191\u10EE"},{id:"a11",ge:"\u10DD\u10E0\u10D8 \u10E4\u10D4\u10EE\u10D8",keys:"\u10E4 \u10E4"},{id:"b1",ge:"\u10DB\u10DD\u10D4\u10D3\u10DC\u10D8\u10E1 \u10E1\u10D0\u10DB\u10D4\u10E3\u10DA\u10D8",keys:"\u10EE \u10EE \u10EE"},{id:"b2",ge:"\u10D1\u10D8\u10EB\u10D2\u10D8, \u10D1\u10D8\u10EB\u10D2\u10D8, \u10E1\u10D0\u10E0\u10DB\u10D0",keys:"\u10EE \u10EE \u10DB"},{id:"b3",ge:"\u10D1\u10D8\u10EB\u10D2\u10D8, \u10D9\u10D0\u10D5\u10D8, \u10DB\u10DD\u10D2\u10D5\u10D4\u10E0\u10D3\u10D8",keys:"\u10EE \u2192\u10E4 \u2192\u10DB"},{id:"b4",ge:"\u10E4\u10D4\u10EE\u10D8, \u10D9\u10D0\u10D5\u10D8, \u10D9\u10D0\u10E3\u10E0\u10D8",keys:"\u10E4 \u10E4 \u2191\u10DB"},{id:"b5",ge:"\u10D1\u10D8\u10EB\u10D2\u10D8, \u10D3\u10D0\u10E5\u10D0\u10E9\u10D5\u10D0, \u10D9\u10D8\u10E1\u10E0\u10E3\u10DA\u10D8",keys:"\u10EE \u2190\u10E4 \u2190\u10DB"},{id:"b6",ge:"\u10D3\u10D0\u10E5\u10D0\u10E9\u10D5\u10D0, \u10EE\u10D4\u10DA\u10D8, \u10D9\u10D5\u10E0\u10D0",keys:"\u2190\u10E4 \u10EE \u10EE"},{id:"b7",ge:"\u10DB\u10EE\u10D0\u10E0\u10D8, \u10D9\u10D0\u10D5\u10D8, \u10E1\u10D0\u10E0\u10DB\u10D0",keys:"\u2193\u10EE \u10E4 \u10DB"},{id:"b8",ge:"\u10EE\u10D4\u10DA\u10D8, \u10DB\u10EE\u10D0\u10E0\u10D8, \u10DB\u10DD\u10EA\u10D4\u10DA\u10D5\u10D0",keys:"\u2190\u10EE \u2193\u10EE \u2193\u10E4"},{id:"b9",ge:"\u10E4\u10D4\u10EE\u10D8, \u10D9\u10D5\u10E0\u10D0, \u10EA\u10D4\u10E0\u10E3\u10DA\u10D8",keys:"\u10E4 \u10EE \u2193\u10DB"},{id:"b10",ge:"\u10D9\u10D5\u10E0\u10D0, \u10E4\u10D4\u10EE\u10D8, \u10D9\u10D0\u10D5\u10D8",keys:"\u2192\u10EE \u10E4 \u10E4"},{id:"b11",ge:"\u10D9\u10D0\u10D5\u10D8, \u10D3\u10D0\u10E5\u10D0\u10E9\u10D5\u10D0, \u10D9\u10D0\u10E3\u10E0\u10D8",keys:"\u2192\u10E4 \u2190\u10E4 \u2191\u10DB"},{id:"b12",ge:"\u10D1\u10D8\u10EB\u10D2\u10D8, \u10D1\u10D8\u10EB\u10D2\u10D8, \u10DB\u10DD\u10EA\u10D4\u10DA\u10D5\u10D0",keys:"\u10EE \u10EE \u2193\u10E4"},{id:"b13",ge:"\u10D1\u10D8\u10EB\u10D2\u10D8, \u10EE\u10D4\u10DA\u10D8, \u10DD\u10E0\u10D8 \u10EE\u10D4\u10DA\u10D8",keys:"\u10EE \u2190\u10EE \u2191\u10EE"},{id:"c1",ge:"\u10D6\u10E3\u10E0\u10DC\u10D0 \u10D3\u10D0 \u10D3\u10DD\u10DA\u10D8",keys:"\u10EE \u10EE \u10E4 \u10DB"},{id:"c2",ge:"\u10DB\u10D7\u10D8\u10D3\u10D0\u10DC \u10D1\u10D0\u10E0\u10E8\u10D8",keys:"\u10E4 \u10E4 \u2190\u10E4 \u2190\u10DB"},{id:"c3",ge:"\u10E1\u10DD\u10E4\u10DA\u10D8\u10E1 \u10E0\u10D7\u10D5\u10D4\u10DA\u10D8",keys:"\u10EE \u10EE \u10EE \u10E4 \u2192\u10DB"},{id:"c4",ge:"\u10E4\u10D0\u10DA\u10D0\u10D5\u10DC\u10D8\u10E1 \u10D2\u10D6\u10D0",keys:"\u10EE \u10E4 \u10E4 \u10EE \u2191\u10DB"}]};var Jn={X:"uwate",Xf:"yori",Xb:"kote",Xu:"tsuri",Xd:"hata"},$r={clip:"taiga/reach",s:12,a:4,r:24,hs:0,bs:0,push:0,rng:1.22,arc:.44,lv:"m",part:"chest",limb:"handL",end:34,grab:1,hand:"open"},yl=["L","spine1",[-.15,-.04,-.1]],_l=["R","spine1",[.15,-.04,-.1]],yd={key:"taiga",ge:"\u10E2\u10D0\u10D8\u10D2\u10D0",style:"\u10E1\u10E3\u10DB\u10DD",pack:"taiga",clips:"moves_taiga",arena:"taiga",base:"taiga/base",idle:{clip:"taiga/base",rate:1},bob:.45,sup:"yama",rad:.6,spd:.8,hp:1.05,hand:"open",intro:{clip:"taiga/intro",hand:"open"},win:{clip:"taiga/win",hand:"open",loop:170},line:"\u10DB\u10D7\u10D0\u10E1 \u10D0\u10E0\u10D0\u10D5\u10D8\u10DC \u10EB\u10E0\u10D0\u10D5\u10E1, \u10DB\u10D7\u10D0 \u10D7\u10D5\u10D8\u10D7\u10DD\u10DC \u10DB\u10DD\u10D3\u10D8\u10E1.",label:{X:"\u10E1\u10D0\u10E0\u10E2\u10E7\u10D4\u10DA\u10D8"},moves:{tsuL:{ge:"\u10EA\u10E3\u10DE\u10D0\u10E0\u10D8",clip:"taiga/tsuL",s:10,a:3,r:14,dmg:7,hs:24,bs:12,push:1,rng:1.36,arc:.36,lv:"m",part:"chest",limb:"handL",end:30,ch:{P:"tsuR",Pf:"morote",Pb:"harite",Pu:"nodowa",Pd:"kachi",K:"keta",Kf:"buchi",Kb:"suso",Ku:"gaburi",Kd:"shiko",...Jn}},tsuR:{ge:"\u10DB\u10D0\u10E0\u10EF\u10D5\u10D4\u10DC\u10D0 \u10EA\u10E3\u10DE\u10D0\u10E0\u10D8",clip:"taiga/tsuR",s:11,a:3,r:16,dmg:10,hs:26,bs:13,push:1.4,rng:1.42,arc:.36,lv:"m",part:"chest",limb:"handR",end:33,ch:{P:"morote",Pb:"harite",Pu:"nodowa",Pd:"kachi",K:"keta",Kf:"buchi",Kb:"suso",Ku:"gaburi",Kd:"shiko",...Jn}},harite:{ge:"\u10F0\u10D0\u10E0\u10D8\u10E2\u10D4",clip:"taiga/harite",s:15,a:3,r:20,dmg:13,hs:28,bs:14,push:.9,rng:1.34,arc:.62,lv:"h",part:"head",limb:"handR",end:40,ch:{P:"tsuL",Pf:"morote",Pd:"kachi",K:"suso",Ku:"gaburi",...Jn}},nodowa:{ge:"\u10DC\u10DD\u10D3\u10DD\u10D5\u10D0",clip:"taiga/nodowa",s:15,a:4,r:21,dmg:14,hs:29,bs:16,push:2.2,rng:1.4,arc:.36,lv:"h",part:"head",limb:"handR",end:44,ch:{P:"morote",K:"keta",Kb:"suso",Ku:"gaburi",...Jn}},morote:{ge:"\u10DB\u10DD\u10E0\u10DD\u10E2\u10D4-\u10EB\u10E3\u10D9\u10D8",clip:"taiga/morote",s:16,a:4,r:23,dmg:19,hs:30,bs:18,push:5.4,rng:1.46,arc:.42,lv:"m",part:"chest",limb:"handR",end:44,kd:1},kachi:{ge:"\u10D9\u10D0\u10E9\u10D8\u10D0\u10D2\u10D4",clip:"taiga/kachi",s:15,a:4,r:21,dmg:15,hs:29,bs:16,push:1.8,rng:1.26,arc:.46,lv:"h",part:"chest",limb:"elbowR",end:43,kd:2,ch:{P:"tsuL",Pb:"harite",Pf:"morote",K:"keta",Ku:"gaburi",...Jn}},keta:{ge:"\u10D9\u10D4\u10E2\u10D0\u10D2\u10E3\u10E0\u10D8",clip:"taiga/keta",s:13,a:3,r:18,dmg:9,hs:27,bs:12,push:.4,rng:1.3,arc:.54,lv:"l",part:"thigh",limb:"footR",end:36,y:.22,ch:{P:"tsuL",Pb:"harite",Pf:"morote",Pd:"kachi",K:"suso",Kf:"buchi",Ku:"gaburi",Kd:"shiko",...Jn}},suso:{ge:"\u10E1\u10E3\u10E1\u10DD\u10F0\u10D0\u10E0\u10D0\u10D8",clip:"taiga/suso",s:16,a:4,r:24,dmg:15,hs:30,bs:15,push:.8,rng:1.42,arc:.66,lv:"l",part:"thigh",limb:"footL",end:43,y:.16,kd:1},shiko:{ge:"\u10E8\u10D8\u10D9\u10DD",clip:"taiga/shiko",s:18,a:4,r:26,dmg:18,hs:32,bs:18,push:1,rng:1.5,arc:.6,lv:"l",part:"thigh",limb:"footR",end:50,y:.1,kd:1},buchi:{ge:"\u10D1\u10E3\u10E9\u10D8\u10D9\u10D0\u10DB\u10D0\u10E8\u10D8",clip:"taiga/buchi",s:17,a:5,r:24,dmg:16,hs:29,bs:18,push:3.4,rng:1.34,arc:.46,lv:"m",part:"chest",limb:"shoulderR",end:46,kd:2,ch:{P:"tsuL",Pb:"harite",Pf:"morote",Ku:"gaburi",...Jn}},gaburi:{ge:"\u10D2\u10D0\u10D1\u10E3\u10E0\u10D8",clip:"taiga/gaburi",s:14,a:4,r:20,dmg:12,hs:28,bs:14,push:1.6,rng:1.16,arc:.46,lv:"m",part:"belly",limb:"hipL",end:40,ch:{P:"tsuL",Pb:"harite",Pf:"morote",Pu:"nodowa",Pd:"kachi",Kb:"suso",Kd:"shiko",...Jn}},uwate:{...$r,ge:"\u10E3\u10D5\u10D0\u10E2\u10D4-\u10DC\u10D0\u10D2\u10D4",dmg:29,s:13,thr:{a:"taiga/uwate_a",v:"taiga/uwate_v",at:.92,len:92,hit:51,esc:18,out:-90,fall:"back",grip:[[0,53,..._l],[0,53,...yl]],gripv:[[0,22,"R","clavL",[0,.05,-.06]]]}},yori:{...$r,ge:"\u10D8\u10DD\u10E0\u10D8-\u10E2\u10D0\u10DD\u10E8\u10D8",dmg:30,s:14,r:26,thr:{a:"taiga/yori_a",v:"taiga/yori_v",at:.92,len:96,hit:57,esc:20,out:180,fall:"back",grip:[[0,58,..._l],[0,58,...yl]],gripv:[[0,40,"R","clavL",[0,.05,.06]],[0,40,"L","clavR",[0,.05,.06]]]}},kote:{...$r,ge:"\u10D9\u10DD\u10E2\u10D4-\u10DC\u10D0\u10D2\u10D4",dmg:26,thr:{a:"taiga/kote_a",v:"taiga/kote_v",at:.92,len:84,hit:45,esc:16,out:90,fall:"back",grip:[[0,47,"L","uarmL",[0,.1,.05]],[0,47,"R","farmL",[0,.1,.05]]]}},tsuri:{...$r,ge:"\u10EA\u10E3\u10E0\u10D8-\u10DD\u10E2\u10DD\u10E8\u10D8",dmg:30,s:15,r:27,thr:{a:"taiga/tsuri_a",v:"taiga/tsuri_v",at:.92,len:98,hit:58,esc:20,out:180,fall:"back",grip:[[0,59,..._l],[0,59,...yl]],gripv:[[0,46,"R","clavL",[0,.05,-.04]],[0,46,"L","clavR",[0,.05,-.04]]]}},hata:{...$r,ge:"\u10F0\u10D0\u10E2\u10D0\u10D9\u10D8-\u10D9\u10DD\u10DB\u10D8",dmg:25,thr:{a:"taiga/hata_a",v:"taiga/hata_v",at:.92,len:80,hit:42,esc:14,out:180,fall:"front",grip:[[6,36,"R","neck",[.02,.02,-.08]],[6,34,"L","chest",[.06,.06,-.15]]]}},yama:{ge:"\u10DB\u10D7\u10D8\u10E1 \u10D6\u10D5\u10D0\u10D5\u10D8",clip:"taiga/rush",s:32,a:7,r:34,dmg:58,hs:0,bs:0,push:0,rng:1.66,arc:.8,lv:"m",part:"chest",limb:"handL",end:70,kd:3,sup:1,grab:1,hand:"open",thr:{a:"taiga/yama_a",v:"taiga/yama_v",at:.92,len:150,hit:108,esc:0,out:180,fall:"back",grip:[[0,110,..._l],[0,110,...yl]],gripv:[[0,92,"R","clavL",[0,.05,-.04]],[0,92,"L","clavR",[0,.05,-.04]]]}}},open:{P:{n:"tsuL",f:"morote",b:"harite",u:"nodowa",d:"kachi"},K:{n:"keta",f:"buchi",b:"suso",u:"gaburi",d:"shiko"},X:{n:"uwate",f:"yori",b:"kote",u:"tsuri",d:"hata"}},dash:{P:"morote",K:"buchi"},combos:[{id:"a1",ge:"\u10DD\u10E0\u10D8 \u10EE\u10D4\u10DA\u10D8\u10E1\u10D2\u10E3\u10DA\u10D8",keys:"\u10EE \u10EE"},{id:"a2",ge:"\u10EE\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10E1\u10D0\u10E0\u10E2\u10E7\u10D4\u10DA\u10D8",keys:"\u10EE \u10DB"},{id:"a3",ge:"\u10E1\u10D8\u10DA\u10D0 \u10D3\u10D0 \u10E8\u10D4\u10EF\u10D0\u10EE\u10D4\u10D1\u10D0",keys:"\u2190\u10EE \u2192\u10EE"},{id:"a4",ge:"\u10E4\u10D4\u10EE\u10D8 \u10D3\u10D0 \u10E1\u10D8\u10DA\u10D0",keys:"\u10E4 \u2190\u10EE"},{id:"a5",ge:"\u10DB\u10E3\u10EA\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10D0\u10EC\u10D4\u10D5\u10D0",keys:"\u2191\u10E4 \u2191\u10DB"},{id:"a6",ge:"\u10E7\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10D2\u10D0\u10D3\u10D0\u10D2\u10D3\u10D4\u10D1\u10D0",keys:"\u2191\u10EE \u10DB"},{id:"a7",ge:"\u10E8\u10D4\u10EF\u10D0\u10EE\u10D4\u10D1\u10D0 \u10D3\u10D0 \u10D2\u10D0\u10D3\u10D0\u10EC\u10DD\u10DA\u10D0",keys:"\u2192\u10E4 \u2192\u10DB"},{id:"a8",ge:"\u10EC\u10D8\u10DC\u10D0\u10DB\u10EE\u10D0\u10E0\u10D8 \u10D3\u10D0 \u10EE\u10D4\u10DA\u10D8",keys:"\u2193\u10EE \u10EE"},{id:"a9",ge:"\u10DD\u10E0\u10D8 \u10E4\u10D4\u10EE\u10D8",keys:"\u10E4 \u10E4"},{id:"a10",ge:"\u10EE\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10DB\u10D8\u10EC\u10D8\u10E1 \u10E0\u10E7\u10D4\u10D5\u10D0",keys:"\u10EE \u2193\u10E4"},{id:"a11",ge:"\u10E1\u10D8\u10DA\u10D0 \u10D3\u10D0 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10D0",keys:"\u2190\u10EE \u2193\u10DB"},{id:"a12",ge:"\u10DB\u10E3\u10EA\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10DB\u10DD\u10EA\u10D4\u10DA\u10D5\u10D0",keys:"\u2191\u10E4 \u2190\u10E4"},{id:"b1",ge:"\u10EE\u10D4\u10DA\u10D8\u10E1\u10D2\u10E3\u10DA\u10D4\u10D1\u10D8\u10E1 \u10EC\u10D5\u10D8\u10DB\u10D0",keys:"\u10EE \u10EE \u10EE"},{id:"b2",ge:"\u10DD\u10E0\u10D8 \u10EE\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10E1\u10D0\u10E0\u10E2\u10E7\u10D4\u10DA\u10D8",keys:"\u10EE \u10EE \u10DB"},{id:"b3",ge:"\u10EE\u10D4\u10DA\u10D8, \u10DB\u10E3\u10EA\u10D4\u10DA\u10D8, \u10D0\u10EC\u10D4\u10D5\u10D0",keys:"\u10EE \u2191\u10E4 \u2191\u10DB"},{id:"b4",ge:"\u10E4\u10D4\u10EE\u10D8, \u10EE\u10D4\u10DA\u10D8, \u10E1\u10D0\u10E0\u10E2\u10E7\u10D4\u10DA\u10D8",keys:"\u10E4 \u10EE \u10DB"},{id:"b5",ge:"\u10E1\u10D8\u10DA\u10D0, \u10EE\u10D4\u10DA\u10D8, \u10DB\u10D8\u10EC\u10D8\u10E1 \u10E0\u10E7\u10D4\u10D5\u10D0",keys:"\u2190\u10EE \u10EE \u2193\u10E4"},{id:"b6",ge:"\u10E8\u10D4\u10EF\u10D0\u10EE\u10D4\u10D1\u10D0, \u10DB\u10E3\u10EA\u10D4\u10DA\u10D8, \u10D2\u10D0\u10D3\u10D0\u10EC\u10DD\u10DA\u10D0",keys:"\u2192\u10E4 \u2191\u10E4 \u2192\u10DB"},{id:"b7",ge:"\u10E7\u10D4\u10DA\u10D8, \u10E4\u10D4\u10EE\u10D8, \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10D0",keys:"\u2191\u10EE \u10E4 \u2193\u10DB"},{id:"b8",ge:"\u10EC\u10D8\u10DC\u10D0\u10DB\u10EE\u10D0\u10E0\u10D8, \u10E1\u10D8\u10DA\u10D0, \u10DD\u10E0\u10D8 \u10EE\u10D4\u10DA\u10D8",keys:"\u2193\u10EE \u2190\u10EE \u2192\u10EE"},{id:"b9",ge:"\u10EE\u10D4\u10DA\u10D8, \u10E7\u10D4\u10DA\u10D8, \u10DB\u10DD\u10EA\u10D4\u10DA\u10D5\u10D0",keys:"\u10EE \u2191\u10EE \u2190\u10E4"},{id:"b10",ge:"\u10DB\u10E3\u10EA\u10D4\u10DA\u10D8, \u10EE\u10D4\u10DA\u10D8, \u10EE\u10D4\u10DA\u10D8",keys:"\u2191\u10E4 \u10EE \u10EE"},{id:"b11",ge:"\u10E8\u10D4\u10EF\u10D0\u10EE\u10D4\u10D1\u10D0, \u10E1\u10D8\u10DA\u10D0, \u10DB\u10D9\u10DA\u10D0\u10D5\u10D8",keys:"\u2192\u10E4 \u2190\u10EE \u2190\u10DB"},{id:"b12",ge:"\u10E4\u10D4\u10EE\u10D8, \u10EC\u10D8\u10DC\u10D0\u10DB\u10EE\u10D0\u10E0\u10D8, \u10D2\u10D0\u10D3\u10D0\u10D2\u10D3\u10D4\u10D1\u10D0",keys:"\u10E4 \u2193\u10EE \u10DB"},{id:"c1",ge:"\u10D3\u10DD\u10F0\u10D8\u10DD\u10E1 \u10EC\u10D4\u10E1\u10D8",keys:"\u10EE \u10EE \u10E4 \u10DB"},{id:"c2",ge:"\u10DB\u10E3\u10EA\u10DA\u10D8\u10E1 \u10E2\u10D0\u10DA\u10E6\u10D0",keys:"\u10E4 \u2191\u10E4 \u10EE \u2191\u10DB"},{id:"c3",ge:"\u10E2\u10E7\u10D8\u10E1 \u10E5\u10D0\u10E0\u10D8\u10E8\u10EE\u10D0\u10DA\u10D8",keys:"\u10EE \u2190\u10EE \u2191\u10E4 \u2192\u10DB"},{id:"c4",ge:"\u10D3\u10D8\u10D3\u10D8 \u10E9\u10D4\u10DB\u10DE\u10D8\u10DD\u10DC\u10D8",keys:"\u10EE \u10EE \u10E4 \u2191\u10E4 \u2192\u10DB"}]};var Rn={X:"mill",Xf:"legs",Xb:"tomoe",Xu:"lift",Xd:"lock"},Zr={clip:"arseni/reach",s:12,a:4,r:23,hs:0,bs:0,push:0,rng:1.16,arc:.42,lv:"m",part:"chest",limb:"handL",end:32,grab:1,hand:"open"},Ah=["L","farmR",[0,.02,.05]],gx=["R","neck",[-.03,0,-.07]],Rh=[[0,12,"R","farmL",[0,.1,.05]]],_d={key:"arseni",ge:"\u10D0\u10E0\u10E1\u10D4\u10DC\u10D8",style:"\u10E1\u10D0\u10DB\u10D1\u10DD",pack:"arseni",clips:"moves_arseni",arena:"arseni",base:"arseni/base",idle:{clip:"arseni/base",rate:1},bob:1.1,sup:"sciss",rad:.48,spd:1,hp:.95,hand:"open",intro:{clip:"arseni/intro",hand:"relax"},win:{clip:"arseni/win",hand:"fist",loop:134},line:"\u10EF\u10D4\u10E0 \u10D2\u10D0\u10D3\u10D0\u10D2\u10D0\u10D2\u10D3\u10D4\u10D1\u10E1, \u10DB\u10D4\u10E0\u10D4 \u10E4\u10D4\u10EE\u10E1 \u10D0\u10E6\u10D0\u10E0 \u10D2\u10D0\u10D2\u10D8\u10E8\u10D5\u10D4\u10D1\u10E1.",label:{X:"\u10D8\u10DA\u10D4\u10D7\u10D8"},moves:{jab:{ge:"\u10DB\u10D0\u10E0\u10EA\u10EE\u10D4\u10DC\u10D0 \u10DB\u10E3\u10E8\u10E2\u10D8",clip:"arseni/jab",s:9,a:3,r:14,dmg:6,hs:24,bs:11,push:.9,rng:1.3,arc:.34,lv:"h",part:"head",limb:"handL",end:30,hand:"fist",ch:{P:"cast",Pb:"hook",Pu:"upper",Pd:"body",Pf:"snap",K:"low",Kf:"push",Kb:"sweep",Ku:"mid",...Rn}},cast:{ge:"\u10DC\u10D0\u10E1\u10E0\u10DD\u10DA\u10D8 \u10DB\u10E3\u10E8\u10E2\u10D8",clip:"arseni/cast",s:15,a:3,r:21,dmg:14,hs:28,bs:15,push:1.8,rng:1.36,arc:.52,lv:"h",part:"head",limb:"handR",end:46,hand:"fist",kd:1,ch:{P:"hook",Pf:"snap",Pu:"head",K:"knee",Kd:"low",Kb:"sweep",...Rn}},hook:{ge:"\u10DB\u10DD\u10D9\u10DA\u10D4 \u10D2\u10D5\u10D4\u10E0\u10D3\u10D8\u10D7\u10D8",clip:"arseni/hook",s:12,a:3,r:17,dmg:11,hs:27,bs:13,push:1.2,rng:1.2,arc:.56,lv:"h",part:"head",limb:"handL",end:38,hand:"fist",ch:{P:"body",Pu:"upper",Pf:"cast",K:"mid",Kd:"low",Kb:"sweep",...Rn}},upper:{ge:"\u10E5\u10D5\u10D4\u10DB\u10DD\u10D3\u10D0\u10DC \u10DB\u10E3\u10E8\u10E2\u10D8",clip:"arseni/upper",s:13,a:3,r:18,dmg:13,hs:28,bs:13,push:1,rng:1.18,arc:.38,lv:"h",part:"head",limb:"handR",end:37,hand:"fist",ch:{P:"hook",Pf:"cast",Pu:"head",K:"knee",Kb:"sweep",...Rn}},body:{ge:"\u10DB\u10E3\u10E8\u10E2\u10D8 \u10DB\u10E3\u10EA\u10D4\u10DA\u10E8\u10D8",clip:"arseni/body",s:12,a:3,r:17,dmg:10,hs:25,bs:12,push:1.2,rng:1.34,arc:.36,lv:"m",part:"belly",limb:"handR",end:36,hand:"fist",ev:[[6,16,"h"]],ch:{P:"hook",Pu:"upper",Pf:"cast",K:"low",Ku:"mid",Kb:"sweep",...Rn}},snap:{ge:"\u10E1\u10D0\u10E7\u10D4\u10DA\u10DD\u10E1 \u10D3\u10D0\u10EC\u10D4\u10D5\u10D0",clip:"arseni/snap",s:11,a:4,r:18,dmg:8,hs:31,bs:13,push:-.8,rng:1.24,arc:.4,lv:"h",part:"head",limb:"handR",end:35,hand:"grip",ch:{P:"upper",Pu:"head",Pd:"body",K:"knee",Kb:"sweep",...Rn}},head:{ge:"\u10D7\u10D0\u10D5\u10D8\u10D7 \u10D3\u10D0\u10E0\u10E2\u10E7\u10DB\u10D0",clip:"arseni/head",s:12,a:3,r:20,dmg:14,hs:28,bs:14,push:1.4,rng:1.04,arc:.36,lv:"h",part:"head",limb:"head",end:36,ch:{P:"cast",K:"knee",Kb:"sweep",...Rn}},low:{ge:"\u10D3\u10D0\u10D1\u10D0\u10DA\u10D8 \u10EC\u10D8\u10EE\u10DA\u10D8",clip:"arseni/low",s:13,a:3,r:18,dmg:9,hs:27,bs:12,push:.6,rng:1.34,arc:.62,lv:"l",part:"thigh",limb:"footR",end:40,y:.52,ch:{P:"cast",Pb:"hook",Pd:"body",Pf:"snap",K:"mid",Kf:"push",...Rn}},push:{ge:"\u10E4\u10D4\u10EE\u10D8\u10E1\u10D9\u10D5\u10E0\u10D0",clip:"arseni/push",s:15,a:4,r:20,dmg:13,hs:25,bs:16,push:4,rng:1.52,arc:.32,lv:"m",part:"belly",limb:"footR",inst:1,end:43,y:1.08,ch:{P:"cast",Kb:"sweep",Xf:"legs"}},sweep:{ge:"\u10E4\u10D4\u10EE\u10D8\u10E1 \u10D2\u10D0\u10DB\u10DD\u10EA\u10DA\u10D0",clip:"arseni/sweep",s:13,a:4,r:20,dmg:12,hs:33,bs:13,push:.4,rng:1.3,arc:.58,lv:"l",part:"thigh",limb:"footR",end:36,y:.15,kd:1,ch:{P:"cast",Pf:"snap",Kd:"roll",Xd:"lock",Xf:"legs"}},mid:{ge:"\u10EC\u10E0\u10D8\u10E3\u10DA\u10D8 \u10EC\u10D8\u10EE\u10DA\u10D8",clip:"arseni/mid",s:17,a:4,r:22,dmg:17,hs:28,bs:17,push:2.6,rng:1.5,arc:.7,lv:"m",part:"ribs",limb:"footR",end:46,y:1.22,ch:{P:"cast",Xf:"legs"}},knee:{ge:"\u10DB\u10E3\u10EE\u10DA\u10D8",clip:"arseni/knee",s:13,a:4,r:18,dmg:14,hs:26,bs:14,push:1.8,rng:1.12,arc:.42,lv:"m",part:"belly",limb:"kneeR",end:37,y:1.1,ch:{P:"hook",Pu:"upper",Kb:"sweep",...Rn}},roll:{ge:"\u10D2\u10D0\u10D3\u10D0\u10D2\u10DD\u10E0\u10D4\u10D1\u10D0 \u10D3\u10D0 \u10E5\u10E3\u10E1\u10DA\u10D8",clip:"arseni/roll",s:24,a:5,r:38,dmg:21,hs:34,bs:20,push:1.6,rng:1.62,arc:.46,lv:"m",part:"chest",limb:"footR",end:68,y:1.26,kd:2,ev:[[10,40,"hm"]]},mill:{...Zr,ge:"\u10EC\u10D8\u10E1\u10E5\u10D5\u10D8\u10DA\u10D8",dmg:26,s:13,r:25,thr:{a:"arseni/mill_a",v:"arseni/mill_v",at:.76,len:88,hit:47,esc:17,out:180,fall:"back",grip:[[0,44,...Ah],[13,42,"R","thighR",[-.02,-.16,-.09]]],gripv:Rh}},legs:{...Zr,ge:"\u10DD\u10E0\u10D8\u10D5\u10D4 \u10E4\u10D4\u10EE\u10D8\u10E1 \u10D0\u10E2\u10D0\u10EA\u10D4\u10D1\u10D0",dmg:26,s:13,r:27,rng:1.22,thr:{a:"arseni/legs_a",v:"arseni/legs_v",at:.88,len:86,hit:46,esc:16,out:180,fall:"back",grip:[[8,42,"L","thighR",[-.05,-.24,-.09]],[8,42,"R","thighL",[.05,-.24,-.09]]],gripv:[[10,34,"R","clavL",[0,.05,-.06]],[10,34,"L","clavR",[0,.05,-.06]]]}},tomoe:{...Zr,ge:"\u10D7\u10D0\u10D5\u10D6\u10D4 \u10D2\u10D0\u10D3\u10D0\u10E2\u10D0\u10E0\u10D4\u10D1\u10D0",dmg:28,s:13,r:26,thr:{a:"arseni/tomoe_a",v:"arseni/tomoe_v",at:.76,len:92,hit:47,esc:17,out:180,fall:"back",grip:[[0,36,"L","clavR",[0,-.05,.1]],[0,36,"R","clavL",[0,-.05,.1]]],gripv:Rh}},lift:{...Zr,ge:"\u10E8\u10D8\u10D2\u10DC\u10D8\u10D3\u10D0\u10DC \u10D0\u10E2\u10D0\u10EA\u10D4\u10D1\u10D0",dmg:28,s:14,r:26,thr:{a:"arseni/lift_a",v:"arseni/lift_v",at:.76,len:86,hit:47,esc:17,out:180,fall:"back",grip:[[0,43,...gx],[0,40,...Ah]],gripv:Rh}},lock:{...Zr,ge:"\u10E4\u10D4\u10EE\u10D8\u10E1 \u10D2\u10D0\u10E1\u10D0\u10E6\u10D4\u10D1\u10D8",dmg:30,s:14,r:28,rng:1.12,thr:{a:"arseni/lock_a",v:"arseni/lock_v",at:.76,len:108,hit:34,esc:17,out:180,fall:"back",grip:[[7,70,"L","calfR",[-.02,-.3,-.07]],[7,70,"R","calfR",[.03,-.2,.07]]]}},sciss:{ge:"\u10DB\u10E4\u10E0\u10D8\u10DC\u10D0\u10D5\u10D8 \u10DB\u10D0\u10D9\u10E0\u10D0\u10E2\u10D4\u10DA\u10D8",clip:"arseni/rush",s:31,a:7,r:34,dmg:58,hs:0,bs:0,push:0,rng:1.6,arc:.8,lv:"m",part:"chest",limb:"handL",end:70,kd:3,sup:1,grab:1,hand:"open",thr:{a:"arseni/sciss_a",v:"arseni/sciss_v",at:.76,len:150,hit:43,esc:0,out:180,fall:"back",grip:[[0,36,...Ah],[62,106,"L","calfL",[-.03,-.2,.07]],[62,106,"R","calfL",[.02,-.3,-.07]]]}}},open:{P:{n:"jab",f:"cast",b:"snap",u:"upper",d:"body"},K:{n:"low",f:"push",b:"sweep",u:"mid",d:"roll"},X:{n:"mill",f:"legs",b:"tomoe",u:"lift",d:"lock"}},dash:{P:"cast",K:"push"},combos:[{id:"a1",ge:"\u10DD\u10E0\u10D8 \u10DB\u10E3\u10E8\u10E2\u10D8",keys:"\u10EE \u10EE"},{id:"a2",ge:"\u10DB\u10E3\u10E8\u10E2\u10D8 \u10D3\u10D0 \u10EC\u10D8\u10E1\u10E5\u10D5\u10D8\u10DA\u10D8",keys:"\u10EE \u10DB"},{id:"a3",ge:"\u10DB\u10E3\u10E8\u10E2\u10D8 \u10D3\u10D0 \u10E4\u10D4\u10EE\u10D4\u10D1\u10E8\u10D8",keys:"\u10EE \u2192\u10DB"},{id:"a4",ge:"\u10D3\u10D0\u10D1\u10D0\u10DA\u10D8 \u10D3\u10D0 \u10DC\u10D0\u10E1\u10E0\u10DD\u10DA\u10D8",keys:"\u10E4 \u10EE"},{id:"a5",ge:"\u10E1\u10D0\u10E7\u10D4\u10DA\u10DD \u10D3\u10D0 \u10DB\u10E3\u10EE\u10DA\u10D8",keys:"\u2190\u10EE \u10E4"},{id:"a6",ge:"\u10E1\u10D0\u10E7\u10D4\u10DA\u10DD \u10D3\u10D0 \u10E8\u10E3\u10D1\u10DA\u10D8",keys:"\u2190\u10EE \u2191\u10EE"},{id:"a7",ge:"\u10DB\u10E3\u10EA\u10D4\u10DA\u10D8 \u10D3\u10D0 \u10D0\u10E2\u10D0\u10EA\u10D4\u10D1\u10D0",keys:"\u2193\u10EE \u2191\u10DB"},{id:"a8",ge:"\u10D2\u10D0\u10DB\u10DD\u10EA\u10DA\u10D0 \u10D3\u10D0 \u10D2\u10D0\u10E1\u10D0\u10E6\u10D4\u10D1\u10D8",keys:"\u2190\u10E4 \u2193\u10DB"},{id:"a9",ge:"\u10DC\u10D0\u10E1\u10E0\u10DD\u10DA\u10D8 \u10D3\u10D0 \u10D7\u10D0\u10D5\u10D6\u10D4",keys:"\u2192\u10EE \u2190\u10DB"},{id:"a10",ge:"\u10DD\u10E0\u10D8 \u10EC\u10D8\u10EE\u10DA\u10D8",keys:"\u10E4 \u10E4"},{id:"a11",ge:"\u10D2\u10D0\u10DB\u10DD\u10EA\u10DA\u10D0 \u10D3\u10D0 \u10D2\u10DD\u10E0\u10D5\u10D0",keys:"\u2190\u10E4 \u2193\u10E4"},{id:"a12",ge:"\u10EC\u10E0\u10D8\u10E3\u10DA\u10D8 \u10D3\u10D0 \u10E4\u10D4\u10EE\u10D4\u10D1\u10E8\u10D8",keys:"\u2191\u10E4 \u2192\u10DB"},{id:"b1",ge:"\u10D3\u10D0\u10E0\u10D1\u10D0\u10D6\u10D8\u10E1 \u10E1\u10D0\u10DB\u10D4\u10E3\u10DA\u10D8",keys:"\u10EE \u10EE \u10EE"},{id:"b2",ge:"\u10DB\u10E3\u10E8\u10E2\u10D8, \u10DC\u10D0\u10E1\u10E0\u10DD\u10DA\u10D8, \u10EC\u10D8\u10E1\u10E5\u10D5\u10D8\u10DA\u10D8",keys:"\u10EE \u10EE \u10DB"},{id:"b3",ge:"\u10DB\u10E3\u10E8\u10E2\u10D8, \u10D3\u10D0\u10D1\u10D0\u10DA\u10D8, \u10DC\u10D0\u10E1\u10E0\u10DD\u10DA\u10D8",keys:"\u10EE \u10E4 \u10EE"},{id:"b4",ge:"\u10E1\u10D0\u10E7\u10D4\u10DA\u10DD, \u10DB\u10E3\u10EE\u10DA\u10D8, \u10D2\u10D0\u10E1\u10D0\u10E6\u10D4\u10D1\u10D8",keys:"\u2190\u10EE \u10E4 \u2193\u10DB"},{id:"b5",ge:"\u10DB\u10E3\u10EA\u10D4\u10DA\u10D8, \u10D2\u10D5\u10D4\u10E0\u10D3\u10D8, \u10EC\u10E0\u10D8\u10E3\u10DA\u10D8",keys:"\u2193\u10EE \u10EE \u10E4"},{id:"b6",ge:"\u10DB\u10E3\u10E8\u10E2\u10D8, \u10E1\u10D0\u10E7\u10D4\u10DA\u10DD, \u10E8\u10E3\u10D1\u10DA\u10D8",keys:"\u10EE \u2192\u10EE \u2191\u10EE"},{id:"b7",ge:"\u10D3\u10D0\u10D1\u10D0\u10DA\u10D8, \u10DB\u10E3\u10EA\u10D4\u10DA\u10D8, \u10D0\u10E2\u10D0\u10EA\u10D4\u10D1\u10D0",keys:"\u10E4 \u2193\u10EE \u2191\u10DB"},{id:"b8",ge:"\u10E5\u10D5\u10D4\u10DB\u10DD\u10D3\u10D0\u10DC, \u10DB\u10E3\u10EE\u10DA\u10D8, \u10D2\u10D0\u10DB\u10DD\u10EA\u10DA\u10D0",keys:"\u2191\u10EE \u10E4 \u2190\u10E4"},{id:"b9",ge:"\u10DD\u10E0\u10D8 \u10EC\u10D8\u10EE\u10DA\u10D8 \u10D3\u10D0 \u10E4\u10D4\u10EE\u10D4\u10D1\u10E8\u10D8",keys:"\u10E4 \u10E4 \u2192\u10DB"},{id:"b10",ge:"\u10E1\u10D0\u10E7\u10D4\u10DA\u10DD, \u10E8\u10E3\u10D1\u10DA\u10D8, \u10D7\u10D0\u10D5\u10D6\u10D4",keys:"\u2190\u10EE \u2191\u10EE \u2190\u10DB"},{id:"b11",ge:"\u10DB\u10E3\u10E8\u10E2\u10D8, \u10D2\u10D5\u10D4\u10E0\u10D3\u10D8, \u10D2\u10D0\u10DB\u10DD\u10EA\u10DA\u10D0",keys:"\u10EE \u2190\u10EE \u2190\u10E4"},{id:"b12",ge:"\u10DB\u10E3\u10E8\u10E2\u10D8, \u10D2\u10D0\u10DB\u10DD\u10EA\u10DA\u10D0, \u10D2\u10D0\u10E1\u10D0\u10E6\u10D4\u10D1\u10D8",keys:"\u10EE \u2190\u10E4 \u2193\u10DB"},{id:"b13",ge:"\u10DC\u10D0\u10E1\u10E0\u10DD\u10DA\u10D8, \u10D2\u10D5\u10D4\u10E0\u10D3\u10D8, \u10DB\u10E3\u10EA\u10D4\u10DA\u10D8",keys:"\u2192\u10EE \u10EE \u10EE"},{id:"b14",ge:"\u10DB\u10E3\u10E8\u10E2\u10D8, \u10D2\u10D0\u10DB\u10DD\u10EA\u10DA\u10D0, \u10D2\u10DD\u10E0\u10D5\u10D0",keys:"\u10EE \u2190\u10E4 \u2193\u10E4"},{id:"c1",ge:"\u10D6\u10D0\u10DB\u10D7\u10E0\u10D8\u10E1 \u10E5\u10D0\u10E0\u10D1\u10E3\u10E5\u10D8",keys:"\u10EE \u2190\u10EE \u10EE \u10DB"},{id:"c2",ge:"\u10EE\u10D0\u10DA\u10D8\u10E9\u10D8\u10E1 \u10DD\u10E1\u10E2\u10D0\u10E2\u10D8",keys:"\u10E4 \u10EE \u2192\u10EE \u10E4 \u2193\u10DB"},{id:"c3",ge:"\u10D7\u10DD\u10D5\u10DA\u10D8\u10E1 \u10D6\u10D5\u10D0\u10D5\u10D8",keys:"\u10EE \u2193\u10EE \u10EE \u10E4 \u2192\u10DB"},{id:"c4",ge:"\u10DD\u10E5\u10E0\u10DD\u10E1 \u10E5\u10D0\u10DB\u10D0\u10E0\u10D8",keys:"\u2190\u10EE \u10E4 \u10EE \u10EE \u2191\u10DB"}]};function vx(n,t){n.i=t,n.names=Object.keys(n.moves),n.MI=Object.fromEntries(n.names.map((s,r)=>[s,r])),n.M=n.names.map((s,r)=>({id:s,i:r,ch:{},...n.moves[s]}));let e=(s,r)=>{if(n.MI[s]===void 0)throw new Error(`${n.key}: ${r} -> ${s}`)};for(let s of n.M)for(let r in s.ch)e(s.ch[r],s.id+"."+r);for(let s in n.open)for(let r in n.open[s])e(n.open[s][r],"open "+s+r);e(n.sup,"sup"),n.dash=n.dash||{P:n.open.P.f,K:n.open.K.b},n.rad=n.rad??.48,n.spd=n.spd??1,n.hp=n.hp??170,n.hp<5&&(n.hp=Math.round(n.hp*170)),n.base=n.base||"base",n.label={X:"\u10DB\u10E3\u10EE\u10DA\u10D8",...n.label};for(let s of n.M)if(s.grab&&!s.thr)throw new Error(`${n.key}: ${s.id} has no thr`);n.grab=null;for(let s of["X","P","K"])for(let r in n.open[s])n.M[n.MI[n.open[s][r]]].grab&&(n.grab=n.grab||[s,r]);let i=new Set;return n.combos=n.combos.map(s=>{if(i.has(s.id))throw new Error("combo id "+s.id);return i.add(s.id),{...s,seq:bx(n,s.keys),n:s.keys.split(" ").length}}),n}var xx={"\u2192":"f","\u2190":"b","\u2191":"u","\u2193":"d"},yx={\u10EE:"P",\u10E4:"K",\u10DB:"X",\u10E1:"S"},_x=n=>{let t=xx[n[0]]||"";return[yx[n.at(-1)],t]};function bx(n,t){let e=[],i=null;for(let s of t.split(" ")){let[r,a]=_x(s),o;if(i?o=Mx(n,i,r,a,e.map(l=>n.MI[l])):o=(n.open[r]||{})[a||"n"]||n.open[r]?.n,!o)throw new Error(`${n.key}: "${t}" stops at ${s}`);e.push(o),i=n.M[n.MI[o]]}return e}function Mx(n,t,e,i,s){let r=a=>a&&!s.includes(n.MI[a])?a:null;return r(i&&t.ch[e+i])||r(t.ch[e])}var Le=[fd,dd,pd,md,gd,vd,xd,yd,_d].map(vx);var Ci=n=>Le.find(t=>t.key===n)||Le[0];var ut={F:1,K:2,U:4,D:8,P:16,Q:32,G:64,S:128},J={IDLE:0,WALK:1,DASH:2,BACK:3,ATK:4,HIT:5,BLOCK:6,DOWN:7,UP:8,KO:9,WIN:10,INTRO:11,PARRY:12,THROW:13,HELD:14},we={INTRO:0,FIGHT:1,END:2,OVER:3},B={tick:0,ph:1,pt:2,round:3,timer:4,stop:5,slow:6,sk:7,cine:8,who:9,w0:10,w1:11,ev:12,evT:13,evA:14,evM:15,evX:16,evZ:17,last:18,need:19,mode:20},S={x:0,z:1,fx:2,fz:3,hp:4,meter:5,st:6,t:7,mv:8,hit:9,stun:10,combo:11,cdmg:12,buf:13,bufT:14,tapT:15,tapD:16,gT:17,guard:18,vx:19,vz:20,inv:21,prev:22,part:23,sp:24,side:25,max:26,dmgK:27,open:28,h:29,bufD:30,used:31,cn:32,pm:33,sb:34,sd:35,sa:36,want:37,bufA:38,qn:39,q:40,bx:49,bz:50,lie:51,len:52},wd=24,rr=wd+S.len*2;var ci=1e3,Jt={HIT:1,BLOCK:2,PARRY:3,WHIFF:4,SUPER:5,KO:6,ROUND:7,FIGHT:8,OVER:9,CRUSH:10,SLAM:11,GRAB:12,BREAK:13},_t=n=>wd+n*S.len,Lh=(n,t)=>Le[n[_t(1-t)+S.h]].M[n[_t(t)+S.lie]-1].thr;var bd=(n,t)=>Le[n[_t(t)+S.h]].M[n[_t(t)+S.mv]],wi=(n,t)=>Le[n[t+S.h]],Td=["","f","b","u","d"],Ch=n=>n&ut.F?1:n&ut.K?2:n&ut.U?3:n&ut.D?4:0,Dh=null,Ed=n=>{Dh=n};function Ml(n,t){let e=Dh[n.clip],i=e.hit;if(t<=n.s){let a=t/n.s;return i*(.55*a+.45*a*a)}let s=Math.min(n.end,e.n-1),r=(t-n.s)/(n.a+n.r);return Math.min(s,i+(s-i)*(r<.12?r*.35:.042+(r-.12)*1.3))}function Ph(n,t){let e=Dh[n],i=e.root,s=Math.max(0,Math.min(e.n-1,Math.floor(t))),r=Math.min(e.n-1,s+1),a=t-s;return[i[s*2]+(i[r*2]-i[s*2])*a,i[s*2+1]+(i[r*2+1]-i[s*2+1])*a]}function Jr(n={}){let t=new Float64Array(rr);t[B.need]=n.need??2,t[B.mode]=n.mode??0,t[B.last]=-1;for(let e=0;e<2;e++){let i=_t(e);t[i+S.h]=n.h?.[e]??0,t[i+S.max]=n.hp?.[e]??Le[t[i+S.h]].hp,t[i+S.dmgK]=n.dmg?.[e]??1,t[i+S.meter]=n.meter?.[e]??0}return Ad(t,!0),t}function Ad(n,t){for(let e=0;e<2;e++){let i=_t(e),s=e?-1:1;n[i+S.x]=0,n[i+S.z]=-s*1.15,n[i+S.fx]=0,n[i+S.fz]=s,n[i+S.hp]=n[i+S.max],n[i+S.guard]=100;for(let r of["t","mv","hit","stun","combo","cdmg","buf","bufT","tapT","tapD","gT","vx","vz","inv","prev","part","sp","open","bufD","used","cn","pm","sb","sd","sa","want","qn","lie"])n[i+S[r]]=0;n[i+S.st]=J.INTRO}n[B.ph]=we.INTRO,n[B.pt]=0,n[B.timer]=3600,n[B.stop]=n[B.slow]=n[B.cine]=0}function nn(n,t,e,i,s,r){n[B.ev]++,n[B.evT]=t,n[B.evA]=e,n[B.evM]=i,n[B.evX]=s,n[B.evZ]=r}var Rd=n=>n===J.IDLE||n===J.WALK;function Fe(n,t,e){n[t+S.st]=e,n[t+S.t]=0}function sr(n,t,e,i){let s=n[e+S.x]-n[t+S.x],r=n[e+S.z]-n[t+S.z],a=Math.sqrt(s*s+r*r)||1;s/=a,r/=a;let o=n[t+S.fx]+(s-n[t+S.fx])*i,l=n[t+S.fz]+(r-n[t+S.fz])*i,c=Math.sqrt(o*o+l*l);c<.001?(o=r,l=-s):(o/=c,l/=c),n[t+S.fx]=o,n[t+S.fz]=l}function kh(n,t,e,i=0){let s=wi(n,t).MI[e];Fe(n,t,J.ATK),n[t+S.mv]=s,n[t+S.used]=(i?n[t+S.used]:0)|1<<s,n[t+S.cn]=i?n[t+S.cn]+1:1,n[t+S.sb]=0,n[t+S.hit]=0,n[t+S.buf]=0,n[t+S.vx]=n[t+S.vz]=0}var bl=(n,t,e)=>n.open[t][Td[e]]||n.open[t].n;function Cd(n,t,e){let i=wi(n,t),s=i.M[n[t+S.mv]];if(n[t+S.cn]>=5)return null;let r=Td[n[t+S.bufD]],a=n[t+S.used];for(let o of r?[e+r,e]:[e]){let l=s.ch[o];if(l&&!(a>>i.MI[l]&1))return l}return null}function jn(n,t,e){n[B.tick]++;let i=[t,e];for(let d=0;d<2;d++){let m=_t(d),_=n[m+S.prev],p=i[d]&~_,g=n[m+S.st]===J.ATK;n[B.stop]>0||g&&!n[m+S.hit]&&n[m+S.t]<bd(n,d).s+bd(n,d).a||(n[m+S.bufT]>0?n[m+S.bufT]--:(n[m+S.buf]=0,Pd(n,m,8)));let b=0,y=20,w=n[B.tick],M=R=>w-R<=5,x=m+S.q;p&ut.S?(b=3,y=14):p&(ut.P|ut.Q)&&(i[d]&(ut.P|ut.Q))===(ut.P|ut.Q)?b=4:p&ut.P?b=1:p&ut.Q&&(b=2);let T=n[m+S.qn]?x+(n[m+S.qn]-1)*3:-1;if(b===4&&!(p&ut.P&&p&ut.Q)&&(T>=0&&M(n[T+2])?(n[T]=4,b=0):T<0&&n[m+S.buf]&&M(n[m+S.bufA])?(n[m+S.buf]=4,b=0):g&&n[m+S.sb]&&n[m+S.t]<=5&&M(n[m+S.sa])&&(n[m+S.sb]=4,n[m+S.want]=9,b=0)),b){let R=Ch(i[d]);if(g&&n[m+S.buf]&&n[m+S.buf]!==3&&b!==3){n[m+S.qn]<3&&n[m+S.qn]++;let L=x+(n[m+S.qn]-1)*3;n[L]=b,n[L+1]=R,n[L+2]=w}else n[m+S.buf]=b,n[m+S.bufT]=y,n[m+S.bufD]=R,n[m+S.bufA]=w,n[m+S.qn]=0}else{let R=Ch(p);R&&(T>=0?!n[T+1]&&M(n[T+2])&&(n[T+1]=R):n[m+S.buf]?!n[m+S.bufD]&&M(n[m+S.bufA])&&(n[m+S.bufD]=R):g&&n[m+S.sb]&&!n[m+S.sd]&&M(n[m+S.sa])&&(n[m+S.want]=R))}i[d]&ut.G?n[m+S.gT]++:n[m+S.gT]=0,n[m+S.tapT]>0&&n[m+S.tapT]--;let C=p&ut.F?1:p&ut.K?2:0;C&&(n[m+S.tapT]>0&&n[m+S.tapD]===C&&Rd(n[m+S.st])&&n[B.ph]===we.FIGHT&&!n[B.stop]&&!n[B.cine]?(Fe(n,m,C===1?J.DASH:J.BACK),n[m+S.tapT]=0):(n[m+S.tapT]=13,n[m+S.tapD]=C)),n[m+S.prev]=i[d]}if(n[B.cine]>0)return n[B.cine]--,n;if(n[B.stop]>0)return n[B.stop]--,n;if(n[B.slow]>0&&(n[B.slow]--,n[B.sk]++,n[B.sk]%4))return n;n[B.pt]++;let s=n[B.ph];if(s===we.INTRO){for(let m=0;m<2;m++)n[_t(m)+S.t]++;let d=n[B.round]===0?150:70;if(n[B.pt]>=d){n[B.ph]=we.FIGHT,n[B.pt]=0;for(let m=0;m<2;m++)Fe(n,_t(m),J.IDLE);nn(n,Jt.FIGHT,0,0,0,0)}return n}let r=_t(0),a=_t(1);for(let d=0;d<2;d++)wx(n,d,s===we.FIGHT?i[d]:0);let o=n[a+S.x]-n[r+S.x],l=n[a+S.z]-n[r+S.z],c=Math.sqrt(o*o+l*l),h=n[r+S.st]===J.DOWN||n[a+S.st]===J.DOWN||n[r+S.st]===J.KO||n[a+S.st]===J.KO,u=n[r+S.st]===J.THROW||n[a+S.st]===J.THROW,f=h?.5:wi(n,r).rad+wi(n,a).rad;if(c<f&&!u){c<1e-4&&(o=0,l=1,c=1);let d=(f-c)*.5/c;n[r+S.x]-=o*d,n[r+S.z]-=l*d,n[a+S.x]+=o*d,n[a+S.z]+=l*d}if(!u)for(let d of[r,a]){let _=n[d+S.x],p=n[d+S.z];n[d+S.x]=_>3.6?3.6:_<-3.6?-3.6:_,n[d+S.z]=p>3.6?3.6:p<-3.6?-3.6:p}if(s===we.FIGHT)if(Sd(n,0),Sd(n,1),n[B.mode]!==1&&n[B.timer]>0&&n[B.timer]--,n[B.mode]===1){for(let d of[r,a])n[d+S.combo]===0&&n[d+S.st]!==J.HIT&&n[d+S.st]!==J.DOWN&&n[d+S.st]!==J.HELD&&(n[d+S.hp]=Math.min(n[d+S.max],n[d+S.hp]+1.5)),n[d+S.hp]<1&&(n[d+S.hp]=1);n[r+S.meter]=Math.min(ci,n[r+S.meter]+2)}else{let d=n[r+S.hp]<=0,m=n[a+S.hp]<=0;if(d||m||n[B.timer]<=0){let _;if(d&&m)_=-1;else if(d)_=1;else if(m)_=0;else{let p=n[r+S.hp]/n[r+S.max],g=n[a+S.hp]/n[a+S.max];_=p>g?0:g>p?1:-1}if(n[B.last]=_,_>=0?n[B.w0+_]++:(n[B.w0]++,n[B.w1]++),d||m){n[B.slow]=150;for(let p=0;p<2;p++)n[_t(p)+S.hp]<=0&&n[_t(p)+S.st]!==J.HELD&&(Fe(n,_t(p),J.KO),n[_t(p)+S.lie]=0)}n[B.ph]=we.END,n[B.pt]=0,nn(n,d||m?Jt.KO:Jt.ROUND,_,0,0,0)}}else if(s===we.END){if(n[B.pt]>=55&&n[B.last]>=0){let d=_t(n[B.last]),m=n[d+S.st];m!==J.KO&&m!==J.WIN&&m!==J.THROW&&Fe(n,d,J.WIN)}if(n[B.pt]>=200){let d=n[B.need],m=n[B.w0],_=n[B.w1];(m>=d||_>=d)&&m!==_?(n[B.ph]=we.OVER,n[B.pt]=0,nn(n,Jt.OVER,m>_?0:1,0,0,0)):(n[B.round]++,Ad(n,!1))}}return n}function Sx(n,t){let e=wi(n,t),i=n[t+S.want]===9?n[t+S.sd]:n[t+S.want],s=n[t+S.sb]===4?"X":n[t+S.sb]===1?"P":"K";n[t+S.want]=0;let r=n[t+S.cn],a=n[t+S.mv],o=n[t+S.used],l;if(r>1){let h=n[t+S.bufD];n[t+S.used]=o&~(1<<a),n[t+S.mv]=n[t+S.pm],n[t+S.cn]=r-1,n[t+S.bufD]=i,l=Cd(n,t,s),n[t+S.bufD]=h,n[t+S.used]=o,n[t+S.mv]=a,n[t+S.cn]=r}else l=bl(e,s,i);if(n[t+S.sd]=i,!l||e.MI[l]===a)return null;let c=e.MI[l];return n[t+S.used]=o&~(1<<a)|1<<c,n[t+S.mv]=c,e.M[c]}function Pd(n,t,e){let i=n[t+S.qn];if(!i)return;let s=t+S.q;n[t+S.buf]=n[s],n[t+S.bufD]=n[s+1],n[t+S.bufA]=n[s+2],n[t+S.bufT]=e;for(let r=0;r<6;r++)n[s+r]=n[s+r+3];n[t+S.qn]=i-1}function Md(n,t,e,i,s,r){let a=n[t+S.mv],o=n[t+S.bufA],l=n[t+S.qn];kh(n,t,e,r),n[t+S.pm]=a,n[t+S.sb]=i===3?0:i,n[t+S.sd]=s,n[t+S.sa]=o,n[t+S.want]=0,r&&l?Pd(n,t,20):n[t+S.qn]=0}function wx(n,t,e){let i=_t(t),s=_t(1-t),r=n[i+S.st];n[i+S.t]++;let a=n[i+S.t];if(n[i+S.inv]>0&&n[i+S.inv]--,n[i+S.guard]<100&&r!==J.BLOCK&&(n[i+S.guard]+=.35),n[i+S.vx]||n[i+S.vz]){n[i+S.x]+=n[i+S.vx]/60,n[i+S.z]+=n[i+S.vz]/60;let p=r===J.DOWN?.955:.88;n[i+S.vx]*=p,n[i+S.vz]*=p,n[i+S.vx]*n[i+S.vx]+n[i+S.vz]*n[i+S.vz]<9e-4&&(n[i+S.vx]=n[i+S.vz]=0)}if(r===J.HELD)return;if(r===J.THROW){Ex(n,t);return}if(r===J.HIT||r===J.BLOCK||r===J.PARRY)if(--n[i+S.stun]<=0)Fe(n,i,J.IDLE),n[i+S.combo]=0,n[i+S.cdmg]=0;else return;if(r===J.DOWN){if(a>n[i+S.stun]){if(n[i+S.lie]){let p=Lh(n,t),g=n[i+S.fx],v=n[i+S.fz],b=p.out===0?0:p.out===90?1:p.out===-90?2:3;n[i+S.fx]=b===0?g:b===1?v:b===2?-v:-g,n[i+S.fz]=b===0?v:b===1?-g:b===2?g:-v,n[i+S.lie]=0}Fe(n,i,J.UP)}return}if(r===J.UP){a>46&&(Fe(n,i,J.IDLE),n[i+S.inv]=14,n[i+S.combo]=0,n[i+S.cdmg]=0),sr(n,i,s,.2);return}if(r===J.KO||r===J.WIN)return;let o=n[i+S.fx],l=n[i+S.fz];if(r===J.ATK){let p=wi(n,i).M[n[i+S.mv]];if(a<=6&&n[i+S.sb]&&n[i+S.want]){let C=Sx(n,i);C&&(p=C)}let g=p.s+p.a+p.r;a<p.s-5&&sr(n,i,s,p.sup?.5:.22);let v=Ph(p.clip,Ml(p,a-1)),b=Ph(p.clip,Ml(p,a)),y=(b[1]-v[1])*.92,w=(b[0]-v[0])*.92*0,M=n[s+S.x]-n[i+S.x],x=n[s+S.z]-n[i+S.z],T=Math.sqrt(M*M+x*x);if(y>0&&T<1.08&&!p.sup&&(y*=.12),y>0&&a<=p.s&&T>p.rng-.12&&T<p.rng+.55&&(y*=1.25),n[i+S.cn]>1&&a<=p.s&&n[s+S.st]!==J.DOWN){let C=(T-p.rng+.14)/(p.s-a+1);C>y&&(y=C<.045?C:.045)}if(n[i+S.x]+=o*y+l*w,n[i+S.z]+=l*y-o*w,n[i+S.hit]&&n[i+S.bufT]>0&&a>=p.s+4){let C=n[i+S.buf]===1?"P":n[i+S.buf]===2?"K":n[i+S.buf]===4?"X":null,R=C&&Cd(n,i,C);if(R){Md(n,i,R,n[i+S.buf],n[i+S.bufD],1),sr(n,i,s,.6);return}if(n[i+S.buf]===3&&n[i+S.meter]>=ci&&!p.sup){Ih(n,t);return}}if(a>=g)Fe(n,i,J.IDLE),n[i+S.hit]||(n[i+S.qn]=0);else return}if(r===J.DASH){let p=a<14?4.4*(1-a/20):0;if(n[i+S.x]+=o*p/60,n[i+S.z]+=l*p/60,a>=17&&Fe(n,i,J.IDLE),a<5&&!n[i+S.bufT]||n[i+S.bufT]<=0&&a<17)return}if(r===J.BACK){let p=a<15?4*(1-a/22):0;if(n[i+S.x]-=o*p/60,n[i+S.z]-=l*p/60,a<20)return;Fe(n,i,J.IDLE)}if(sr(n,i,s,.25),n[i+S.bufT]>0&&n[i+S.buf]&&n[B.ph]===we.FIGHT){let p=n[i+S.buf];if(p===3){if(n[i+S.meter]>=ci){Ih(n,t);return}n[i+S.buf]=0}else{let g=r===J.DASH,v=wi(n,i),b=Ch(e)||n[i+S.bufD];Md(n,i,p===4?bl(v,"X",b):p===1?g?v.dash.P:bl(v,"P",b):g?v.dash.K:bl(v,"K",b),g?0:p,b,0);return}}let c=wi(n,i),h=0,u=0,d=e&ut.G?.45:1;e&ut.F&&(h+=o*1.95*c.spd,u+=l*1.95*c.spd),e&ut.K&&(h-=o*1.6*c.spd,u-=l*1.6*c.spd);let m=t&&n[B.mode]!==2?-1.7:1.7;e&ut.U&&(h+=l*m,u-=o*m),e&ut.D&&(h-=l*m,u+=o*m),n[i+S.x]+=h*d/60,n[i+S.z]+=u*d/60;let _=h||u;_&&n[i+S.st]!==J.WALK?Fe(n,i,J.WALK):!_&&n[i+S.st]!==J.IDLE&&Fe(n,i,J.IDLE)}function Ih(n,t){let e=_t(t);n[e+S.meter]=0;let i=wi(n,e);kh(n,e,i.sup),sr(n,e,_t(1-t),1),n[e+S.inv]=30,n[B.cine]=54,n[B.who]=t,nn(n,Jt.SUPER,t,i.MI[i.sup],n[e+S.x],n[e+S.z])}function Sd(n,t){let e=_t(t),i=_t(1-t);if(n[e+S.st]!==J.ATK||n[e+S.hit])return;let s=wi(n,e).M[n[e+S.mv]],r=n[e+S.t];if(r<s.s||r>=s.s+s.a)return;let a=n[i+S.st];if(a===J.DOWN||a===J.UP||a===J.KO||n[i+S.inv]>0||a===J.HELD||a===J.THROW)return;if(a===J.ATK){let x=wi(n,i).M[n[i+S.mv]].ev,T=n[i+S.t];if(x){for(let[C,R,L]of x)if(T>=C&&T<=R&&(s.grab||L.indexOf(s.lv)>=0))return}}if(s.grab&&a===J.BACK&&n[i+S.t]<14)return;let o=n[i+S.x]-n[e+S.x],l=n[i+S.z]-n[e+S.z],c=o*n[e+S.fx]+l*n[e+S.fz],h=o*n[e+S.fz]-l*n[e+S.fx];if(h<0&&(h=-h),c<0||c>s.rng+wi(n,i).rad-.48||h>s.arc)return;if(s.grab&&s.thr){Tx(n,t,s,c,a===J.HIT||a===J.PARRY);return}n[e+S.hit]=1;let u=n[e+S.x]+o*.72,f=n[e+S.z]+l*.72,d=n[e+S.mv];sr(n,i,e,1);let m=n[e+S.fx],_=n[e+S.fz];if(n[i+S.gT]>0&&(Rd(a)||a===J.BLOCK||a===J.PARRY)){if(n[i+S.gT]<=7&&!s.sup){Fe(n,i,J.PARRY),n[i+S.stun]=8,n[e+S.hit]=0,n[e+S.t]=s.s+s.a,n[e+S.hit]=0,n[e+S.open]=0,Fe(n,e,J.HIT),n[e+S.stun]=26,n[e+S.part]=9,n[e+S.sp]=.3,n[i+S.meter]=Math.min(ci,n[i+S.meter]+130),n[B.stop]=9,nn(n,Jt.PARRY,1-t,d,u,f);return}n[i+S.guard]-=s.dmg*1.55,n[i+S.hp]=Math.max(1,n[i+S.hp]-s.dmg*.08*n[e+S.dmgK]);let T=s.push*.75;if(n[i+S.vx]=m*T,n[i+S.vz]=_*T,n[e+S.meter]=Math.min(ci,n[e+S.meter]+s.dmg*2.2),n[i+S.meter]=Math.min(ci,n[i+S.meter]+s.dmg*2.6),n[i+S.guard]<=0){n[i+S.guard]=60,Fe(n,i,J.HIT),n[i+S.stun]=42,n[i+S.part]=8,n[i+S.sp]=.9,n[B.stop]=12,nn(n,Jt.CRUSH,t,d,u,f);return}Fe(n,i,J.BLOCK),n[i+S.stun]=s.bs,n[i+S.part]="lmh".indexOf(s.lv),n[i+S.sp]=s.dmg/20,n[B.stop]=s.dmg>14?7:4,nn(n,Jt.BLOCK,t,d,u,f);return}let g=a===J.ATK&&!n[i+S.hit],v=n[i+S.combo],b=[1,.9,.8,.65,.45][v]??.4,y=s.dmg*b*(g?1.25:1)*n[e+S.dmgK];n[i+S.combo]=v+1,n[i+S.hp]-=y,n[i+S.hp]<0&&(n[i+S.hp]=0),n[i+S.cdmg]+=y,n[e+S.meter]=s.sup?n[e+S.meter]:Math.min(ci,n[e+S.meter]+s.dmg*5.2),n[i+S.meter]=Math.min(ci,n[i+S.meter]+s.dmg*3.4);let w=s.push*(g?1.15:1);n[i+S.vx]=m*w,n[i+S.vz]=_*w,n[i+S.part]=["head","chest","ribs","liver","belly","thigh"].indexOf(s.part),n[i+S.sp]=Math.min(1.4,s.dmg/18*(g?1.25:1)),n[i+S.side]=s.limb.charAt(s.limb.length-1)==="R"?1:-1,s.kd===3||s.kd===1&&(g||v>=2)||s.kd===2&&g||v>=6?(Fe(n,i,J.DOWN),n[i+S.stun]=s.sup?95:62,n[i+S.vx]*=1.15,n[i+S.vz]*=1.15):(Fe(n,i,J.HIT),n[i+S.stun]=s.hs+(g?5:0)),n[B.stop]=s.sup?16:s.dmg>=20?13:s.dmg>=13?9:6,s.sup&&(n[B.slow]=110),n[e+S.open]=g?1:0,nn(n,Jt.HIT,t,d+(g?100:0),u,f)}var Id=.92/.87;function Tx(n,t,e,i,s){let r=_t(t),a=_t(1-t),o=e.thr,l=n[r+S.fx],c=n[r+S.fz],h=(i-o.at*Id)*.5;n[r+S.bx]=n[r+S.x]+l*h,n[r+S.bz]=n[r+S.z]+c*h,n[r+S.hit]=1,Fe(n,r,J.THROW),Fe(n,a,J.HELD),n[a+S.fx]=l,n[a+S.fz]=c,n[a+S.lie]=e.i+1,n[a+S.stun]=s||e.sup?0:o.esc;for(let u of[r,a])n[u+S.vx]=n[u+S.vz]=0,n[u+S.buf]=n[u+S.bufT]=n[u+S.qn]=0,n[u+S.gT]=0;n[B.stop]=5,Ld(n,t),nn(n,Jt.GRAB,t,e.i,n[a+S.x],n[a+S.z])}function Ld(n,t){let e=_t(t),i=_t(1-t),s=wi(n,e).M[n[e+S.mv]].thr,r=n[e+S.t],a=n[e+S.fx],o=n[e+S.fz],l=0,c=0;for(let h of[e,i]){let u=Ph(h===e?s.a:s.v,r),f=u[0]*.92,d=u[1]*.92+(h===e?0:s.at*Id);n[h+S.x]=n[e+S.bx]+a*d+o*f,n[h+S.z]=n[e+S.bz]+o*d-a*f;let m=3.6,_=n[h+S.x],p=n[h+S.z];_>m&&(l=Math.min(l,m-_)),_<-m&&(l=Math.max(l,-m-_)),p>m&&(c=Math.min(c,m-p)),p<-m&&(c=Math.max(c,-m-p))}if(l||c){n[e+S.bx]+=l,n[e+S.bz]+=c;for(let h of[e,i])n[h+S.x]+=l,n[h+S.z]+=c}}function Ex(n,t){let e=_t(t),i=_t(1-t),s=wi(n,e).M[n[e+S.mv]],r=s.thr,a=n[e+S.t];if(n[i+S.t]=a,Ld(n,t),a<=n[i+S.stun]&&n[i+S.buf]){let o=n[e+S.fx],l=n[e+S.fz];n[i+S.fx]=-o,n[i+S.fz]=-l;for(let c of[e,i]){let h=c===e?-2.3:2.3;Fe(n,c,J.HIT),n[c+S.stun]=c===e?22:16,n[c+S.part]=9,n[c+S.sp]=.2,n[c+S.vx]=o*h,n[c+S.vz]=l*h,n[c+S.buf]=0}n[i+S.lie]=0,nn(n,Jt.BREAK,1-t,s.i,n[i+S.x],n[i+S.z]);return}if(a===r.hit){let o=n[i+S.combo],l=[1,.9,.8,.65,.45][o]??.4,c=s.dmg*l*n[e+S.dmgK];n[i+S.combo]=o+1,n[i+S.cdmg]+=c,n[i+S.hp]-=c,n[i+S.hp]<0&&(n[i+S.hp]=0),s.sup||(n[e+S.meter]=Math.min(ci,n[e+S.meter]+s.dmg*4.4)),n[i+S.meter]=Math.min(ci,n[i+S.meter]+s.dmg*3.4),n[i+S.sp]=1.2,n[B.stop]=s.sup?14:9,s.sup&&(n[B.slow]=80),nn(n,Jt.SLAM,t,s.i,n[i+S.x],n[i+S.z])}a>=r.len&&(Fe(n,e,J.IDLE),Fe(n,i,n[i+S.hp]<=0?J.KO:J.DOWN),n[i+S.stun]=s.sup?46:30,n[i+S.t]=n[i+S.hp]<=0?60:20)}function Dd(n,t,e){let i=_t(t);e===wi(n,i).sup?(n[i+S.meter]=ci,Ih(n,t)):kh(n,i,e)}function kd(n){let t=new Uint32Array(n.buffer,n.byteOffset,n.length*2),e=2166136261;for(let i=0;i<t.length;i++)e^=t[i],e=Math.imul(e,16777619);return e>>>0}var xe=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Pi=(n,t,e)=>n+(t-n)*e,Nd=n=>Math.max(-1,Math.min(1,n)),Ax=Fi.map(n=>/^(uarm|farm|hand|thigh|calf|foot|toe)/.test(n)),oS=["pelvis","spine1","spine2","chest","neck","head"].map(n=>H[n]),Qr=class{constructor(t,e){this.k=t,this.c=e,this.x=[0,0,0],this.v=[0,0,0]}hit(t){this.v=I.add(this.v,t)}step(t){let e=Math.max(1,Math.ceil(t*240)),i=t/e;for(let s=0;s<e;s++)for(let r=0;r<3;r++)this.v[r]+=(-this.k*this.x[r]-this.c*this.v[r])*i,this.x[r]+=this.v[r]*i;return this.x}},ta=class{constructor(t,e){this.F=t,this.C=e,this.R=new sl(t.h),this.ch=new al(this.R),this.sk=t.h.skirt?new xl(this.R):null,this.sk&&t.skirtMesh(this.sk.geo),this.q=[],this.p=[0,1,0];for(let i=0;i<dn;i++)this.q.push([0,0,0,1]);this.key="",this.off=null,this.offP=[0,0,0],this.bt=0,this.bd=1,this.lastQ=null,this.lastP=null,this.time=Math.random()*9,this.foot={L:null,R:null},this.head=new Qr(150,15),this.body=new Qr(120,14),this.hip=new Qr(130,17),this.hands={L:An.fist,R:An.fist},this.fv={},this.blink=1.5,this.yaw=null,this.lagD=null,this.breath=0,this.fat=0,this.look=[0,1.6,1],this.setHero(Le[0])}setHero(t){this.H=t;let e=t.idle?.clip||t.base;this.loop=t.idle?{clip:e,rate:t.idle.rate||1}:null,this.basePose=this.sample(e,t.idle?0:Math.min(5,this.C[e].n-2)),this.bob=t.bob??1}sample(t,e){let i=this.C[t];e=Math.max(0,Math.min(i.n-1.001,e));let s=Math.floor(e),r=e-s,a=Math.min(i.n-1,s+1),o=[],l=i.Q,c=1/32767;for(let u=0;u<dn;u++){let f=(s*dn+u)*4,d=(a*dn+u)*4;o.push(ge.slerp([l[f]*c,l[f+1]*c,l[f+2]*c,l[f+3]*c],[l[d]*c,l[d+1]*c,l[d+2]*c,l[d+3]*c],r))}return{q:o,p:((u,f,d)=>{let m=[];for(let _=0;_<f;_++)m.push(u[s*d+_]+(u[a*d+_]-u[s*d+_])*r);return m})(i.loc,3,3),a:[0,1].map(u=>{let f=[];for(let d=0;d<3;d++)f.push(i.ank[s*6+u*3+d]+(i.ank[a*6+u*3+d]-i.ank[s*6+u*3+d])*r);return f})}}stance(t,e){if(this.loop){let _=this.C[this.loop.clip].n-1;this.basePose=this.sample(this.loop.clip,this.time*60*this.loop.rate%_)}let i=this.basePose,s=this.R,r=this.time,a=1+this.fat*.8,o=i.q.map(_=>_.slice()),l=s.leg,c=r*5.2,h=this.bob,u=(Math.sin(c)*.5+Math.sin(c*.5+1)*.5)*h,f=[i.p[0]*l+Math.sin(c*.5)*.01*h,i.p[1]*l-.012+u*.009,i.p[2]*l+Math.sin(c*.5+.6)*.014*h],d=(_,p,g,v)=>{let b=H[_];o[b]=ge.mul(Q.toQ(Q.euler(p,g,v)),o[b])},m=Math.sin(r*1.9*a)*.5+.5;this.breath=m,d("spine2",Math.sin(c*.5)*.012,.03-m*.016*a,Math.sin(c*.5)*.012),d("chest",Math.sin(c*.5+.4)*.022,-m*.03*a+this.fat*.05,Math.sin(c*.5+.2)*.014),d("neck",0,m*.014,0),d("head",Math.sin(r*.7)*.03,m*.012-.02,Math.sin(r*.53)*.015);for(let[_,p]of[["L",1],["R",-1]]){let g=Math.sin(c*.5+p*.9)*.045+Math.sin(r*2.3+p)*.02;for(let v of["uarm","farm","hand"])d(v+_,g*.35*p,-g*.7-m*.02+this.fat*.1,0);d("clav"+_,0,0,p*m*.022*a)}return{q:o,p:f}}guardPose(t,e,i){let s=this.R,r=(a,o,l,c,h=e)=>{let u=H[a];t[u]=ge.mul(Q.toQ(Q.euler(o*h,l*h,c*h)),t[u])};for(let a of["spine1","spine2","chest"])r(a,-.05,.055,0);r("neck",0,.1,0),r("head",0,.13,0),this.gk={k:e,low:i}}footPlan(t,e,i,s){let r=this.foot;for(let u of"LR"){r[u]||(r[u]={p:t[u].slice(),y:e[u],sw:1,a:null,b:null,ya:0,yb:0,T:.2,h:0});let f=r[u];if(f.sw<1){f.sw=Math.min(1,f.sw+i/f.T);let d=1-f.sw;f.b=I.lerp(f.b,t[u],.35),f.yb=e[u];let m=f.sw*f.sw*(3-2*f.sw);f.p=I.lerp(f.a,f.b,m),f.h=Math.sin(Math.PI*f.sw)*f.H,f.y=f.ya+jr(f.yb,f.ya)*m,f.sw>=1&&(f.h=0)}}let a=u=>{let f=I.sub(t[u],r[u].p);return f[1]=0,I.len(f)+Math.abs(jr(e[u],r[u].y))*.13},o=a("L"),l=a("R"),c=s?.085:.045;if(r.L.sw<1||r.R.sw<1){let u=r.L.sw<1?"R":"L",f=u==="L"?o:l;f>.42&&r[u==="L"?"R":"L"].sw>.55&&this.swing(u,t[u],e[u],f)}else{let u=o>l?"L":"R",f=Math.max(o,l);f>c&&this.swing(u,t[u],e[u],f)}}swing(t,e,i,s){let r=this.foot[t];r.sw=0,r.a=r.p.slice(),r.b=e.slice(),r.ya=r.y,r.yb=i,r.T=Math.max(.11,Math.min(.24,.2-s*.12+.03)),r.H=Math.min(.075,.022+s*.1)}update(t,e,i,s,r={}){let a=this.R,o=_t(e),l=N=>t[o+N],c=Le[l(S.h)];c!==this.H&&this.setHero(c);let h=l(S.st),u=l(S.t)+(r.frac||0);this.time+=i*(r.slow??1),this.fat+=(1-l(S.hp)/l(S.max)-this.fat)*Math.min(1,i);let f=a.leg,d=Math.atan2(l(S.fx),l(S.fz));this.yaw===null&&(this.yaw=d),this.yaw+=jr(d,this.yaw)*Math.min(1,i*22);let m=[l(S.x),0,l(S.z)],_=Q.axis([0,1,0],this.yaw),p=ge.yaw(this.yaw),g=N=>I.add(m,Q.v(_,N)),v=this.lastRoot&&i>0?I.mul(I.sub(m,this.lastRoot),1/i):[0,0,0];i>0&&(this.vel=I.lerp(this.vel||[0,0,0],I.len(v)>9?[0,0,0]:v,Math.min(1,i*18)),this.lastRoot=m.slice()),this.lead=I.mul(this.vel||[0,0,0],.13);let b,y="idle",w="plant",M=null,x=0,T=c.hand||"fist",C=.16,R=!1;this.gk=null;let L=.5+.5*Math.sin(this.time*(1.9+this.fat*1.6)),k={blink:0,angry:.24+.1*Math.sin(this.time*.37),shout:0,effort:0,squint:.12,browup:0,breath:(.12+.55*this.fat)*L,smile:0,pain:0};if(h===J.ATK){M=c.M[l(S.mv)],T=M.hand||T,x=Ml(M,u);let N=this.sample(M.clip,x);b={q:N.q,p:[N.p[0]*f,N.p[1]*f,N.p[2]*f]},y="atk"+l(S.mv)+(u<2&&this.prevT>u?this.time:""),this.atkId=y,w="clip",b.c=N,C=M.sup?.2:Math.max(.06,M.s/60*.55);let ht=M.s+M.a+M.r,$=xe(M.s+M.a+M.r*.3,ht-1,u);if($>0){let vt=this.stance(t,e);for(let mt=0;mt<dn;mt++)b.q[mt]=ge.slerp(b.q[mt],vt.q[mt],$);b.p=I.lerp(b.p,vt.p,$),w=$>.02?"home":"clip"}{let vt=xe(M.s-9,M.s-2,u)*(1-xe(M.s+M.a+5,M.s+M.a+16,u)),mt=M.dmg>12;k.angry=.35+.45*vt,k.effort=vt*(mt?.35:.75),k.shout=mt?vt*(M.dmg>18?.85:.6):0,k.breath=.35*(1-vt),k.squint=.2*vt}}else if(h===J.THROW||h===J.HELD||(h===J.DOWN||h===J.KO)&&l(S.lie)){let N=h===J.THROW,ht=N?c.M[l(S.mv)]:null,$=N?ht.thr:Lh(t,e),vt=N?$.a:$.v,mt=N||h===J.HELD?u:$.len,dt=this.sample(vt,mt);b={q:dt.q,p:[dt.p[0]*f,dt.p[1]*f,dt.p[2]*f],c:dt},y=N?"throw":"held",C=.12,this.yaw=d,T="open",this.thr={T:$,t:mt,me:N};let nt=xe($.hit-4,$.hit+2,mt);N?(w="clip",k.angry=.6,k.effort=.9*(1-nt),k.shout=xe($.hit-14,$.hit-4,mt)*(1-xe($.hit+4,$.hit+18,mt))*.7):(w="held",k.angry=0,k.browup=1-nt,k.pain=nt*(1-.6*xe($.hit+10,$.len,mt)),k.breath=nt*.7*L,k.shout=(1-nt)*.35,h===J.KO&&(k.blink=1,k.pain=.15))}else if(h===J.DOWN||h===J.KO){let N=this.sample("fall",Math.min(82,u*(h===J.KO?1.25:1.55)+2));b={q:N.q,p:[N.p[0]*f,N.p[1]*f,N.p[2]*f]},y="down",w="free",C=.13,T="relax",k.pain=u<30?1:.45,k.angry=0,k.breath=u>34?.7*L:0,k.blink=h===J.KO&&u>40?1:0,k.blink&&(k.pain=.15);let ht=xe(20,50,u);b.p[1]=Pi(b.p[1],Math.max(.115,b.p[1]-.18*f),ht)}else if(h===J.UP){let N=this.sample("getup",Pi(60,250,Math.min(1,u/44))),ht=this.stance(t,e),$=xe(26,44,u);b={q:N.q.map((vt,mt)=>ge.slerp(vt,ht.q[mt],$)),p:I.lerp([N.p[0]*f,N.p[1]*f-.03,N.p[2]*f],ht.p,$)},y="up",k.effort=.55*(1-$),k.angry=.35,w=$>.4?"home":"free",T="relax",C=this.key==="held"||this.lay?.34:.22}else if(h===J.WIN&&c.win||h===J.INTRO&&c.intro){let N=h===J.WIN,ht=N?c.win:c.intro,$=this.C[ht.clip].n;if(N||t[B.round]===0){let mt=u*(ht.rate||1);ht.loop!==void 0&&mt>=$-1&&(mt=ht.loop+(mt-ht.loop)%($-1-ht.loop));let dt=this.sample(ht.clip,Math.min($-1,mt));b={q:dt.q,p:[dt.p[0]*f,dt.p[1]*f,dt.p[2]*f],c:dt},b.p[2]+=0,y=N?"win":"intro",w="clip",C=.35,T=ht.hand||T,k.angry=.08,k.squint=.05,N&&(k.smile=xe(40,90,u)*.6)}else b=this.stance(t,e),y="intro"}else if(h===J.WIN||h===J.INTRO)b=this.ceremony(h===J.WIN,u,t,e),y=h===J.WIN?"win":"intro",w="plant",C=.35,k.angry=.08,k.squint=.05,k.shout=(b.shout||0)*.8,h===J.WIN&&!b.shout&&(k.smile=xe(80,120,u)*.6,k.breath=.45*L),T=b.hand||"fist";else{if(b=this.stance(t,e),h===J.HIT){y="hit"+l(S.combo),C=.1;let N=xe(-1,2,u)*(.55+Math.min(.45,l(S.sp)*.5));k.pain=N,k.angry=.15,k.squint=0}if((h===J.BLOCK||h===J.PARRY||l(S.gT)>0)&&(y="guard",C=.09,this.guardPose(b.q,1,h===J.BLOCK&&l(S.part)===0),k.angry=.45,k.squint=.55,k.effort=h===J.BLOCK?.6:.15),h===J.DASH){b.p[2]+=.05,b.p[1]-=.05;for(let N of["spine1","spine2","chest"])b.q[H[N]]=ge.mul(Q.toQ(Q.euler(0,.09,0)),b.q[H[N]])}if(h===J.BACK){b.p[1]-=.03;for(let N of["spine1","spine2"])b.q[H[N]]=ge.mul(Q.toQ(Q.euler(0,-.07,0)),b.q[H[N]])}}let O=b.q.map(N=>ge.mul(p,N)),D=g(b.p);if(r.teleport||!this.lastQ)this.off=null,this.bt=1,this.bd=1,r.teleport&&(this.foot={L:null,R:null},this.ch.first=!0,this.sk&&(this.sk.first=!0),this.F.lagInit=0,this.lagQ=null);else if(y!==this.key){let N=this.outQ&&this.key.startsWith("atk")?this.outQ:null;this.off=O.map((ht,$)=>ge.rv(ge.mul(N&&Ax[$]?N[$]:this.lastQ[$],ge.inv(ht)))),this.offP=I.sub(this.lastP,D),this.offR=m.slice(),this.bt=0,this.bd=C}if(this.key=y,this.prevT=u,this.off&&this.bt<this.bd){this.bt+=i;let N=Math.min(1,this.bt/this.bd),ht=(1-N)*(1-N)*(1+2*N);for(let $=0;$<dn;$++)O[$]=ge.mul(ge.fromRv(I.mul(this.off[$],ht)),O[$]);D=I.mad(D,this.offP,ht),N>=1&&(this.off=null)}let V=this.head.step(i),Y=this.body.step(i),G=this.hip.step(i),ot=(N,ht,$)=>{I.len(ht)*$>1e-4&&(O[H[N]]=ge.mul(ge.fromRv(I.mul(ht,$)),O[H[N]]))};ot("spine1",Y,.3),ot("spine2",Y,.55),ot("chest",Y,.95);for(let N of"LR")for(let ht of["clav","uarm","farm","hand"])ot(ht+N,Y,ht==="farm"||ht==="hand"?.5:.85);ot("neck",I.add(I.mul(Y,.8),I.mul(V,.55)),1),ot("head",I.add(I.mul(Y,.6),V),1),D=I.add(D,G),this.lastQ=O.map(N=>N.slice()),this.lastP=D.slice(),a.fk(O,D);let X=r.look||(s&&s.R.P[H.head][1]>0?I.add(s.R.P[H.head],[0,.05,0]):g([0,1.6,2]));this.look=I.lerp(this.look,X,Math.min(1,i*10)),!this.key.startsWith("throw")&&this.key!=="held"&&(this.thr=null);let it=h===J.DOWN||h===J.KO||h===J.UP||h===J.HELD;if(!it&&!(M&&M.sup&&u>6)){let N=H.head,ht=a.P[N],$=I.sub(this.look,ht),vt=Q.v(a.D[N],[0,0,1]),mt=jr(Math.atan2($[0],$[2]),Math.atan2(vt[0],vt[2])),dt=Math.atan2($[1],Math.hypot($[0],$[2]))-Math.asin(Math.max(-1,Math.min(1,vt[1])))-.05,nt=h===J.HIT?.25:h===J.THROW?.4:.8;mt=Math.max(-.75,Math.min(.75,mt))*nt,dt=Math.max(-.4,Math.min(.4,dt))*nt;let gt=I.norm(I.cross([0,1,0],vt)),Ft=Vt=>ge.mul(ge.fromRv(I.mul([0,1,0],mt*Vt)),ge.fromRv(I.mul(gt,-dt*Vt)));O[H.neck]=ge.mul(Ft(.4),O[H.neck]),O[N]=ge.mul(Ft(1),O[N]),a.fk(O,D)}let rt=a.ankle,Nt=this.basePose.a,Xt=N=>{let ht=Nt[N==="L"?0:1];return[ht[0]*f,0,ht[2]*f]},tt=N=>{let ht=Q.v(Q.q(this.basePose.q[H["foot"+N]]),[0,0,1]);return Math.atan2(ht[0],ht[2])};if(w==="plant"||w==="home"){let N=w==="plant"&&b.feet,ht={},$={};for(let vt of"LR"){let mt=N?N[vt]:Xt(vt);ht[vt]=I.add(g([mt[0]*(l(S.gT)>0?1.05:1),0,mt[2]]),this.lead),$[vt]=this.yaw+(N?mt[3]:tt(vt))}w==="home"&&this.foot.L,this.footPlan(ht,$,i,h===J.WALK||h===J.DASH||h===J.BACK||h===J.HIT||h===J.BLOCK||w==="home"),this.plant(O,1,h)}else if(w==="clip")this.clipFeet(O,b.c,g,m,_);else if(w==="held")this.foot={L:null,R:null},this.ground(O,1e9);else{this.foot={L:null,R:null};for(let ht of"LR"){let $=a.P[H["foot"+ht]];$[1]<rt*.75&&h===J.UP&&a.reach(O,"thigh"+ht,"calf"+ht,"foot"+ht,[$[0],rt*.75,$[2]],Q.v(a.D[H["thigh"+ht]],[0,0,1]))}let N=l(S.stun)>90||h===J.KO&&l(S.sp)>1;h!==J.UP?this.settle(O,u*(h===J.KO?1:1.2),_,N):this.ground(O,0),h!==J.UP&&(this.lastQ=O.map(ht=>ht.slice()))}{let N=(h===J.IDLE||h===J.WALK||h===J.DASH||h===J.BACK)&&!this.gk?1:0;this.aw=(this.aw??N)+(N-(this.aw??N))*Math.min(1,i*(N?6:16)),!it&&c.kamae&&this.kamae(O,_)}if(M&&s&&this.aimLimb(O,M,u,l(S.hit),s,_),this.gk&&this.guardArms(O,this.gk,_,l,s),this.thr&&s&&this.gripArms(O,s,_),this.lastP=a.P[0].slice(),this.outQ=O.map(N=>N.slice()),r.face)for(let N in r.face)k[{1:"angry",2:"shout",3:"pain"}[N]||N]=r.face[N];this.expr(k,i);let bt=T==="fist"&&this.F.h.fist||An[T];for(let N of"LR")this.hands[N]=xh(this.hands[N],bt,Math.min(1,i*14));let yt=this.F;a.write(yt,this.hands),a.eyes(yt,I.add(this.look,this.sac||[0,0,0])),i>0&&(this.ch.step(Math.min(i,.034),a.D,a.P),this.sk&&this.sk.step(Math.min(i,.034),a.D,a.P)),this.sk&&(this.sk.first&&this.sk.step(.016,a.D,a.P),this.sk.write(a.D,a.P)),this.ch.write(yt,a.D),yt.pony&&(r.teleport&&(yt.pony.first=!0),yt.pony.step(Math.min(i,.034),a.D[H.head],a.P[H.head],a.P[H.neck],a.P[H.chest],a.D[H.chest]));let Bt=yt.sk.boneMatrices,St=yt.lagSk.boneMatrices;if(!this.lagQ||r.teleport)St.set(Bt),this.lv=new Float32Array(Bt.length),this.lagQ=1;else if(i>0){let ht=Math.min(i,.034)/2,$=520,vt=27,mt=this.lv;for(let dt=0;dt<2;dt++)for(let nt=0,gt=yt.n*16;nt<gt;nt++)mt[nt]+=((Bt[nt]-St[nt])*$-mt[nt]*vt)*ht,St[nt]+=mt[nt]*ht}yt.lagInit=1,yt.flush()}expr(t,e){let i=this.fv,s=this.F;this.blink-=e,this.blink<-.11&&(this.blink=1.1+Math.random()*3.4),this.blink<0&&(t.blink=1),s.mor.forEach((o,l)=>{let c=o==="blink"?42:o==="shout"?20:o==="pain"?24:o==="breath"?9:13;i[o]=(i[o]||0)+((t[o]||0)-(i[o]||0))*Math.min(1,e*c)});let r=i.shout||0,a=i.pain||0;s.mor.forEach((o,l)=>{let c=i[o];o==="blink"&&(c=Math.max(0,c-a*.8-(i.squint||0)*.3)),o==="breath"&&(c*=1-r),o==="effort"&&(c*=1-.75*r),s.face[l]=Math.min(1,Math.max(0,c))}),this.sacT=(this.sacT||0)-e,this.sacT<0&&(this.sacT=.25+Math.random()*1.3,this.sac=[(Math.random()-.5)*.13,(Math.random()-.62)*.16,(Math.random()-.5)*.13])}kamae(t,e){let i=this.R,s=this.aw*.62;if(s<.01)return;let r=i.P[H.chest],a=i.P[H.head],o=this.time;for(let[l,c,h]of[["L",1,[.135,-.15,.5]],["R",-1,[-.125,-.205,.36]]]){let u=i.P[H["hand"+l]],f=[Math.sin(o*2.6+c)*.01,Math.sin(o*3.1+c*2)*.012,Math.sin(o*2.2+c)*.014],d=I.lerp(u,I.add(I.lerp(a,r,.35),Q.v(e,I.add(I.add(h,[0,.06,0]),f))),s),m=I.sub(i.P[H["farm"+l]],I.lerp(i.P[H["uarm"+l]],u,.5)),_=I.lerp(I.norm(m),Q.v(e,[c*.1,-1,-.02]),Math.min(1,s*1.25));i.reach(t,"uarm"+l,"farm"+l,"hand"+l,d,_),t[H["hand"+l]]=ge.slerp(t[H["hand"+l]],Ud(i,l,e,c),s*1.1)}i.fk(t,i.P[0])}plant(t,e,i){let s=this.R,r=s.ankle;for(let a of"LR"){let o=this.foot[a],l=o.h,c=o.sw<1?Math.sin(Math.PI*o.sw)*.35:0,h=a==="R"&&o.sw>=1?.02:0,u=Q.axis([0,1,0],o.y),f=Q.mul(u,Q.axis([1,0,0],c+h*5));t[H["foot"+a]]=Q.toQ(Q.mul(f,Q.I)),t[H["toe"+a]]=Q.toQ(Q.mul(u,Q.I));let d=Q.v(Q.axis([0,1,0],o.y*.5+this.yaw*.5+(a==="L"?.1:-.22)),[0,0,1]),m=s.P[H["thigh"+a]],_=[o.p[0],r+l+h,o.p[2]],p=I.len(I.sub(_,m));if(p>s.leg*.995){let g=s.leg*.995;s.P[0][1]-=Math.min(.1,(p-g)*1.05),s.fk(t,s.P[0])}}for(let a of"LR"){let o=this.foot[a],l=a==="R"&&o.sw>=1?.02:0,c=Q.v(Q.axis([0,1,0],o.y+jr(this.yaw,o.y)*.35),[0,0,1]);s.reach(t,"thigh"+a,"calf"+a,"foot"+a,[o.p[0],r+o.h+l,o.p[2]],c)}}clipFeet(t,e,i,s,r){let a=this.R,o=a.leg,l=a.ankle;this.ck!==this.key&&(this.ck=this.key,this.pin={L:null,R:null});for(let[c,h]of[[0,"L"],[1,"R"]]){let u=e.a[c],f=u[1]*o,d=a.P[H["foot"+h]].slice(),m=1-xe(l+.03,l+.13,f+(l-.092*o)),_=this.pin[h];if(m>.6){let T=this.foot[h];_||(_=this.pin[h]={p:d.slice(),w:0}),Math.hypot(d[0]-_.p[0],d[2]-_.p[2])>.16&&(_.p=I.lerp(_.p,d,.25)),_.w=Math.min(1,_.w+.2)}else _&&(_.w-=.12,_.w<=0&&(this.pin[h]=_=null));let p=_?_.w*m:0,g=[d[0]+(_?(_.p[0]-d[0])*p:0),Math.max(d[1],Pi(d[1],l+Math.max(0,f-.1*o),m),l*.9),d[2]+(_?(_.p[2]-d[2])*p:0)],v=a.D[H["foot"+h]],b=I.mul(Q.v(Q.q(t[H["thigh"+h]]),[0,0,1]),-1);a.reach(t,"thigh"+h,"calf"+h,"foot"+h,g,b);let y=Q.v(Q.q(t[H["foot"+h]]),[0,0,1]),w=Math.atan2(y[0],y[2]);if(m>0){let T=Q.toQ(Q.axis([0,1,0],w));t[H["foot"+h]]=ge.slerp(t[H["foot"+h]],T,m*.7),t[H["toe"+h]]=ge.slerp(t[H["toe"+h]],T,m)}let M=this.foot[h]||(this.foot[h]={}),x=a.P[H["foot"+h]];Object.assign(M,{p:[x[0],0,x[2]],y:w,sw:1,h:0}),x[1]>l+.05&&(M.sw=0,M.a=[x[0],0,x[2]],M.b=[x[0],0,x[2]],M.ya=M.yb=w,M.T=.26,M.H=x[1]-l,M.h=x[1]-l,M.sw=.5,M.air=1)}a.fk(t,a.P[0])}settle(t,e,i,s){let r=this.R,a=r.P,o=r.ankle,l=[0,1,0],c=(g,v)=>{let b=H[g],y=ge.fromRv(v),w=[];for(let M=0;M<dn;M++){let x=r.par[M];w[M]=M===b||x>=0&&w[x],w[M]&&(t[M]=ge.mul(y,t[M]))}r.fk(t,a[0])},h=(s?.05:0)*Math.sin(Math.PI*Math.min(1,e/16)),u=Math.min(a[H.footL][1],a[H.footR][1])-o-h;e<27&&u>0&&r.fk(t,I.add(a[0],[0,-u*xe(0,5,e)*(1-xe(20,27,e)),0])),this.ground(t,1e9);let f={L:a[H.footL].slice(),R:a[H.footR].slice()},d={L:Q.v(r.D[H.thighL],[0,0,1]),R:Q.v(r.D[H.thighR],[0,0,1])},m=["footL","footR","toeL","toeR"].map(g=>t[H[g]].slice()),_=xe(18,36,e);if(_>0){let g=I.sub(a[H.head],a[0]);g[1]=0;let v=I.len(g);if(v>.05){g=I.mul(g,1/v);let b=I.cross(g,l);for(let[w,M,x]of[["pelvis","spine2",.145],["spine2","neck",.145],["neck","head",.135]]){let T=I.sub(a[H[M]],a[H[w]]),C=I.len(T)||1,R=Math.asin(Nd(T[1]/C)),L=Math.max(-.25,Math.min(.25,Math.asin(Nd((x-a[H[w]][1])/C))));c(w,I.mul(b,(L-R)*_))}let y=I.cross(l,g);this.ground(t,1e9);for(let w of"LR"){let M=a[H["hand"+w]].slice(),x=a[H["uarm"+w]],T=I.dot(I.sub(x,a[H.chest]),y)>=0?1:-1,C=xe(22,44,e),R=I.add(x,I.add(I.mul(y,T*(w==="L"?.3:.47)),I.mul(g,w==="L"?-.36:-.16)));R=I.lerp(M,[R[0],.05,R[2]],C),r.reach(t,"uarm"+w,"farm"+w,"hand"+w,R,I.norm(I.lerp(I.sub(a[H["farm"+w]],I.lerp(x,M,.5)),I.add(I.mul(y,T),I.mul(g,-.2)),C)))}}}["footL","footR","toeL","toeR"].forEach((g,v)=>{t[H[g]]=m[v]});let p=Math.atan2(i[6],i[8]);for(let g of"LR"){let v=f[g],b=a[H["thigh"+g]],y=xe(24,46,e),w=g==="L"?1:-1,M=.09*Math.sin(Math.PI*xe(24,42,e))*(g==="L"?1:.5),x=g==="L"?.76:1,T=[Pi(v[0],b[0]+(v[0]-b[0])*x,y),Pi(v[1],(g==="L"?Pi(o,o*.9,y):Pi(o,.065,y))+h+M,xe(3,9,e)),Pi(v[2],b[2]+(v[2]-b[2])*x,y)],C=I.norm(I.lerp(d[g],I.add([0,g==="L"?1:.55,0],Q.v(i,[w*(g==="L"?.45:.75),0,.1])),Math.max(y,.35)));if(r.reach(t,"thigh"+g,"calf"+g,"foot"+g,T,C),g==="L"&&y>0){let R=Q.toQ(Q.mul(Q.axis(l,p+.35),Q.axis([1,0,0],-.12)));t[H.footL]=ge.slerp(t[H.footL],R,y*.9),t[H.toeL]=ge.slerp(t[H.toeL],R,y*.9)}}r.fk(t,a[0])}ground(t,e=0){let i=this.R,s=1e9;for(let r of["pelvis","chest","head","handL","handR","calfL","calfR","footL","footR"]){let a={pelvis:.115,chest:.12,head:.05,handL:.03,handR:.03,calfL:.055,calfR:.055,footL:.05,footR:.05}[r];s=Math.min(s,i.P[H[r]][1]-a)}(s<0||s>e)&&i.fk(t,I.add(i.P[0],[0,s<0?-s:e-s,0]))}target(t,e){let i=t.R.P,s=t.R.D,r=(a,o)=>I.add(i[H[a]],Q.v(s[H[a]],o));return{head:()=>r("head",[0,.07,.07]),chest:()=>r("chest",[0,.16,.155]),ribs:()=>r("spine2",[0,.1,.1]),liver:()=>r("spine2",[-.09,.04,.12]),belly:()=>r("spine1",[0,.09,.135]),thigh:()=>I.lerp(i[H.thighL],i[H.calfL],.52)}[e]()}aimLimb(t,e,i,s,r,a){let o=this.R,l=xe(e.s-7,e.s-1,i)*(1-xe(e.s+e.a+2,e.s+e.a+9,i));if(l<=0)return;let c=this.target(r,e.part),h=o.P[0],u=I.sub(c,h);u[1]=0;let f=I.len(u),d=e.limb,m=d.at(-1),_=I.norm(u);if(d.startsWith("hand")){let p=o.P[H[d]],g=I.mad(c,_,-.085);if(f>1.45)return;let v=I.norm(I.sub(p,o.P[H["uarm"+m]])),b=I.lerp(p,g,l*(s?.95:.7)),y=I.sub(o.P[H["farm"+m]],I.lerp(o.P[H["uarm"+m]],p,.5)),w=I.len(y)>.02?I.norm(I.mad(y,[0,-1,0],.05)):Q.v(a,[m==="L"?1:-1,-.6,0]),M=o.P[H["uarm"+m]],x=(o.lu+o.lf)*.985,T=I.sub(b,M);if(I.len(T)>x){let k=Math.min(.1,I.len(T)-x);o.fk(t,I.mad(o.P[0],_,k*l))}o.reach(t,"uarm"+m,"farm"+m,"hand"+m,b,w);let C=I.norm(I.sub(o.P[H[d]],o.P[H["farm"+m]])),R=Q.v(Q.q(t[H[d]]),[0,0,1]),L=(()=>{let k=C,O=I.mad(R,k,-I.dot(R,k));return O=I.norm(O),Q.cols(I.cross(k,O),k,O)})();t[H[d]]=ge.slerp(t[H[d]],Q.toQ(L),l*.8)}else if(d.startsWith("foot")){let p=o.P[H[d]],g=o.P[H["thigh"+m]];if(e.sup){let T=r.R.D[H.head],C=r.R.P[H.head],R=I.cross([0,1,0],_),L=I.dot(I.sub(p,C),R)>=0?1:-1,k=I.add(I.add(C,[0,.035,0]),I.add(I.mul(R,L*.085),I.mul(_,-.075))),O=(o.lt+o.lc)*.93,D=I.len(I.sub(k,g)),V=Math.max(-.25,Math.min(.45,O-D));if(D>o.leg+.45)return;o.fk(t,I.mad(o.P[0],_,-V*l));let Y=o.P[H[d]],G=o.P[H["thigh"+m]],ot=I.lerp(Y,k,l*(s?1:.8)),X=I.sub(o.P[H["calf"+m]],I.lerp(G,Y,.5));o.reach(t,"thigh"+m,"calf"+m,"foot"+m,ot,I.len(X)>.03?I.norm(X):Q.v(a,[0,0,1]));return}let v=e.y?Math.max(.35,c[1]*.55+e.y*.45):c[1],b=e.inst,y=[c[0],v-(b?-.02:-0),c[2]],w=I.norm(I.sub(y,g));if(y=I.mad(y,w,b?-.1:.02),I.len(I.sub(y,p))>.95)return;y=I.lerp(p,y,l*(s?.92:.75));let M=I.lerp(g,p,.5),x=I.sub(o.P[H["calf"+m]],M);o.reach(t,"thigh"+m,"calf"+m,"foot"+m,y,I.len(x)>.03?I.norm(x):Q.v(a,[0,0,1]))}else{let p={knee:"calf",elbow:"farm",shoulder:"uarm",hip:"thigh"}[d.slice(0,-1)],g=o.P[p?H[p+m]:H[d]||H.head],v=I.sub(c,I.mad(g,_,d.startsWith("knee")?.06:d==="head"?.17:.03)),b=Math.hypot(v[0],v[2]),y=e.sup?.7:.5;if(b<y+.15){let w=l*(e.sup?.95:.7)*Math.min(1,y/(b||1));o.fk(t,I.add(o.P[0],[v[0]*w,e.sup?v[1]*w*.6:0,v[2]*w]))}}o.fk(t,o.P[0])}gripArms(t,e,i){let s=this.R,{T:r,t:a,me:o}=this.thr,l=(o?r.grip:r.gripv)||[],c=0;for(let[h,u,f,d,m]of l){let _=xe(h-5,h+1,a)*(1-xe(u,u+7,a));if(_<=0)continue;c=1;let p=H[d],g=I.add(e.R.P[p],Q.v(e.R.D[p],m)),v=s.P[H["hand"+f]],b=s.P[H["uarm"+f]],y=(s.lu+s.lf)*.985,w=I.lerp(v,g,_),M=I.sub(w,b),x=I.len(M);x>y&&(w=I.mad(b,M,y/x));let T=I.sub(s.P[H["farm"+f]],I.lerp(b,v,.5));s.reach(t,"uarm"+f,"farm"+f,"hand"+f,w,I.len(T)>.02?I.norm(T):Q.v(i,[f==="L"?.4:-.4,-1,0])),this.hands[f]=xh(this.hands[f],An.grip||An.fist,_*.5)}c&&s.fk(t,s.P[0])}guardArms(t,e,i,s,r){let a=this.R,o=a.P[H.head],l=a.P[H.chest],c=(u,f)=>I.add(u,Q.v(i,f)),h=s(S.st)===J.PARRY;for(let[u,f]of[["L",1],["R",-1]]){let d=e.k,m;h&&u==="L"?m=c(l,[.05,.3,.46]):m=c(o,[f*.075+.02,-.07-(u==="R"?.03:0),.215+(u==="L"?.05:0)]),a.reach(t,"uarm"+u,"farm"+u,"hand"+u,m,Q.v(i,[f*.35,-1,.05]));let _=Ud(a,u,i,f);t[H["hand"+u]]=_}if(e.low){let u=I.add(a.P[H.thighL],Q.v(i,[.1,-.42,.4]));a.reach(t,"thighL","calfL","footL",[u[0],Math.max(.3,u[1]),u[2]],Q.v(i,[.25,.7,1])),this.foot.L.p=[a.P[H.footL][0],0,a.P[H.footL][2]],this.foot.L.a=this.foot.L.p.slice(),this.foot.L.b=this.foot.L.p.slice(),this.foot.L.sw=.6,this.foot.L.T=.2,this.foot.L.H=.3}a.fk(t,a.P[0])}ceremony(t,e,i,s){let r=this.stance(i,s),a=this.R,o=a.leg,l=(y,w,M)=>Q.toQ(Q.euler(y,w,M)),c=r.q.map(()=>[0,0,0,1]),h=xe(0,1,1),u=(y,w,M,x,T,C,R)=>{c[H[y]]=Q.toQ(Fd([w,M,x],[T,C,R]))},f=t?0:xe(18,40,e)*(1-xe(58,80,e)),d=t?xe(20,34,e)*(1-xe(60,74,e)):xe(0,8,e)*(1-xe(8,22,e)),m=f*.52;for(let y of["pelvis"])c[H[y]]=l(0,m*.45,0);c[H.spine1]=l(0,m*.7,0),c[H.spine2]=l(0,m*.9,0),c[H.chest]=l(0,m-.04-this.breath*.02,0),c[H.neck]=l(0,m*1.05,0),c[H.head]=l(0,m*1.15+(t?-.08:0),0);for(let[y,w]of[["L",1],["R",-1]]){c[H["clav"+y]]=l(0,m*.9,0);let M=m*1.1,x=d;if(u("uarm"+y,w*(.34-.12*x),-1+.25*x,.12+.55*x,-w*.2,.1,1),u("farm"+y,w*(.1-.95*x),-1+.9*x,.38+.35*x,-w*.6,.1,1),u("hand"+y,w*(.06-.95*x),-1+.95*x,.4+.3*x,-w,0,.2),m>0)for(let T of["uarm","farm","hand"])c[H[T+y]]=ge.mul(l(0,M*.55,0),c[H[T+y]]);u("thigh"+y,w*.1,-1,.02,0,0,-1),u("calf"+y,w*.06,-1,-.03,0,0,-1),c[H["foot"+y]]=l(w*.35,0,0),c[H["toe"+y]]=l(w*.35,0,0)}let _=[0,o+a.ankle-.018+(a.J("pelvis")[1]-a.J("thighL")[1]),-.02-f*.09],p=t?0:xe(92,122,e),g=c.map((y,w)=>ge.slerp(y,r.q[w],p)),v=.17,b={L:[Pi(v,this.basePose.a[0][0]*o,p),0,Pi(0,this.basePose.a[0][2]*o,p>.3?1:0),Pi(.35,0,p)],R:[Pi(-v,this.basePose.a[1][0]*o,p),0,Pi(0,this.basePose.a[1][2]*o,p>.3?1:0),Pi(-.35,-.9,p)]};return{q:g,p:I.lerp(_,r.p,p),feet:b,shout:d>.6?.8:0}}recoil(t,e,i,s){let r=I.norm(I.cross([0,1,0],e)),a=[0,1,0],o=this.head,l=this.body,c=this.hip;i=.45+i*1.25;let h=(u,f,d)=>u.hit(I.mul(f,d*i));t==="head"?(h(o,r,9),h(o,a,8*s),h(l,r,3.2),h(l,a,2.5*s)):t==="chest"?(h(l,r,-3.4),h(o,r,-5),h(c,e,.9)):t==="ribs"||t==="liver"?(h(l,r,4.6),h(l,I.cross(r,a),0),h(l,a,3.6*s),h(o,r,5),h(c,e,1)):t==="belly"?(h(l,r,6.4),h(o,r,5.4),h(c,e,1.5),h(c,[0,-1,0],.35)):t==="thigh"?(h(c,[0,-1,0],1.25),h(c,e,.6),h(l,r,2.2),h(l,I.cross(r,a),1.5*s)):(h(l,r,2.6),h(o,r,2.4),h(c,e,.8))}};function Fd(n,t){n=I.norm(n);let e=I.mad(t,n,-I.dot(t,n));return e=I.norm(e),Q.cols(I.cross(n,e),n,e)}function Ud(n,t,e,i){let s=I.norm(I.sub(n.P[H["hand"+t]],n.P[H["farm"+t]]));return Q.toQ(Fd(I.add(s,Q.v(e,[0,0,.3])),Q.v(e,[-i*.55,-.4,-.74])))}function jr(n,t){let e=(n-t)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),e}var Od=260,Sl=class{constructor(){let t=this.g=new Tn;t.setAttribute("position",new Ie([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.a=new Float32Array(Od*12),this.b=new fs(this.a,12),this.b.setUsage(js),t.setAttribute("p",new Gi(this.b,4,0)),t.setAttribute("v",new Gi(this.b,4,4)),t.setAttribute("c",new Gi(this.b,4,8)),t.instanceCount=0;let e=new Ne({transparent:!0,depthWrite:!1,blending:co,blendSrc:ho,blendDst:Nr,vertexShader:"attribute vec4 p,v,c; varying vec2 q; varying vec4 vc; varying float k; void main(){ q=position.xy; vc=c; k=v.w; vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); vec3 w=p.xyz; if(k<.5){ vec3 vd=normalize(cameraPosition-p.xyz); vec3 t=v.xyz+vec3(1e-5); float l=length(t); t/=l; vec3 s=cross(t,vd); s/=max(length(s),1e-4); w+=s*position.x*p.w+t*position.y*(p.w+l*.012); } else w+=(r*position.x+u*position.y)*p.w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec2 q; varying vec4 vc; varying float k; float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
       void main(){ float r=length(q); if(r>1.)discard; float a=vc.a; vec3 c=vc.rgb; if(k<.5){ float d=smoothstep(1.,.2,r); gl_FragColor=vec4(c*d*a*(.55+1.6*smoothstep(.5,.0,length(q-vec2(.25,.3)))),d*a*.45); }
        else if(k<1.5){ float n=ns(q*3.+vc.a*2.)*.6+ns(q*7.)*.4; float d=smoothstep(1.,.1,r)*n; gl_FragColor=vec4(c*d*a,d*a); }
        else if(k<2.5){ float th=r>1e-4?atan(q.y,q.x):0.; float s=pow(max(ns(vec2(th*9.,1.7)),1e-4),3.)*1.6+pow(max(ns(vec2(th*23.,4.2)),1e-4),5.)*1.4; float d=(exp(-r*9.)*2.2+s*smoothstep(1.,.05,r)*smoothstep(.0,.25,r))*a; gl_FragColor=vec4(c*d,0.); }
        else { float d=smoothstep(.10,.0,abs(r-.88))*a; gl_FragColor=vec4(c*d,0.); } }`});this.m=new ze(t,e),this.m.frustumCulled=!1,this.m.renderOrder=9,this.L=[]}add(t){this.L.length>=Od&&this.L.shift(),t.t=0,this.L.push(t)}burst(t,e,i,s){let r=()=>Math.random()*2-1,a=s==="block"?[1.1,1.5,2.4]:s==="super"?[4.5,2.2,.7]:[3,2.3,1.5];this.add({k:2,p:t.slice(),v:[0,0,0],s:.16+.17*i,g:.9,c:a,a:s==="block"?.5:s==="super"?.42:.7,T:.1+.05*i}),(i>.7||s==="super")&&this.add({k:3,p:t.slice(),v:[0,0,0],s:.08,g:7*i,c:a.map(l=>l*.3),a:.35,T:.2});let o=s==="block"?5:Math.round(8+22*i);for(let l=0;l<o;l++){let c=1.2+Math.random()*3.4*i;this.add({k:0,p:[t[0]+r()*.04,t[1]+r()*.05,t[2]+r()*.04],v:[(e[0]*.8+r()*.8)*c,(.35+r()*.75)*c,(e[2]*.8+r()*.8)*c],s:.0022+Math.random()*.0035,G:9.8,c:[.95,.98,1.05],a:.8,T:.35+Math.random()*.4})}for(let l=0;l<(s==="block"?3:5);l++)this.add({k:1,p:[t[0]+r()*.06,t[1]+r()*.06,t[2]+r()*.06],v:[e[0]*.5+r()*.4,.1+r()*.25,e[2]*.5+r()*.4],s:.08+.05*Math.random(),g:1.3,c:[.85,.84,.8],a:.13*(.5+i*.6),T:.55+Math.random()*.3})}dust(t,e,i=1){let s=()=>Math.random()*2-1;for(let r=0;r<e;r++){let a=Math.random()*6.283;this.add({k:1,p:[t[0]+Math.cos(a)*.12*i,.04,t[2]+Math.sin(a)*.12*i],v:[Math.cos(a)*.7*i,.12+Math.random()*.2,Math.sin(a)*.7*i],s:.1*i,g:1.5,c:[.62,.64,.7],a:.1,T:.7+Math.random()*.4})}}step(t){let e=this.L,i=this.a,s=0;for(let r=e.length-1;r>=0;r--){let a=e[r];if(a.t+=t,a.t>=a.T){e.splice(r,1);continue}}for(let r of e){r.G&&(r.v[1]-=r.G*t);let a=r.k===1?1-2.6*t:1;for(let c=0;c<3;c++)r.p[c]+=r.v[c]*t,r.v[c]*=a;r.p[1]<.01&&(r.p[1]=.01,r.v=[0,0,0]);let o=r.t/r.T,l=s*12;i[l]=r.p[0],i[l+1]=r.p[1],i[l+2]=r.p[2],i[l+3]=r.s*(1+(r.g||0)*o),i[l+4]=r.v[0],i[l+5]=r.v[1],i[l+6]=r.v[2],i[l+7]=r.k,i[l+8]=r.c[0],i[l+9]=r.c[1],i[l+10]=r.c[2],i[l+11]=r.a*(r.k===1?Math.min(1,o*8)*(1-o)*(1-o):1-o),s++}this.g.instanceCount=s,this.b.needsUpdate=!0,this.m.visible=s>0}};var ea=(n,t,e)=>n<t?t:n>e?e:n,Te=(n,t,e)=>n+(t-n)*e,Cn=(n,t,e)=>{let i=ea((e-n)/(t-n),0,1);return i*i*(3-2*i)},Bd=n=>(n%=6.28318530718,n>Math.PI?n-6.28318530718:n<-Math.PI?n+6.28318530718:n),wl=class{constructor(t,e,i,s){this.g=t,this.clips=s,this.arena=e,this.f=i,this.an=i.map(r=>new ta(r,s)),t.arena=e,t.scene.add(e.group,...i.map(r=>r.root)),this.fx=new Sl,t.scene.add(this.fx.m),this.view=new Float64Array(rr),this.prev=null,this.ev=0,this.c={yaw:Math.PI/2,d:4,h:1.2,p:[4,1.3,0],t:[0,1,0],fov:34,ty:1},this.shake=0,this.time=0,this.dim=0,this.shot="",this.st=0,this.tele=!0,this.onEvent=null,this.solo=!1,this.orbit={yaw:.5,pitch:.06,d:3.3,ty:1.02,on:!1},this.dof=0,this.motion=[0,0]}setArena(t){if(t===this.arena)return;let e=this.g;e.scene.remove(this.arena.group),this.arena.dispose?.(),this.arena=t,e.arena=t,e.scene.add(t.group),e.env(t.equi),this.tele=!0}setFighter(t,e){this.f[t]=e,this.an[t]=new ta(e,this.clips),this.tele=!0}reset(){this.tele=!0,this.prev=null,this.ev=null,this.evq=void 0,this.told=null,this.shot="",this.fx.L.length=0}update(t,e,i,s){let r=this.view;r.set(e);let a=e[B.cine]>0||e[B.stop]>0,o=[0,0],l=1;if(t&&t!==e&&e[B.round]===t[B.round])for(let f=0;f<2;f++){let d=_t(f);for(let m of[S.x,S.z,S.fx,S.fz])r[d+m]=Te(t[d+m],e[d+m],i);t[d+S.st]===e[d+S.st]&&t[d+S.mv]===e[d+S.mv]&&e[d+S.t]===t[d+S.t]+1&&(o[f]=i-1)}e[B.slow]>0&&(l=.25),e[B.cine]>0&&(l=.35),this.time+=s,this.rnd!==e[B.round]&&(this.rnd=e[B.round],this.tele=!0);let c=this.tele;if(this.tele=!1,this.ev===null&&(this.ev=e[B.ev]),this.net){let f=e[B.ev]*4e3+e[B.evT]*200+e[B.evM];if(f!==this.evq){let d=this.evq===void 0||e[B.ev]>this.ev||e[B.ev]===this.ev&&e[B.evT]!==this.evT,m=e[B.evT]*4+e[B.evA],_=this.time,p=this.told||(this.told={});this.evq=f,this.ev=e[B.ev],this.evT=e[B.evT],d&&!(_-p[m]<.12)&&(p[m]=_,this.event(e))}}else e[B.ev]!==this.ev&&(this.ev=e[B.ev],this.event(e));let h=e[B.stop]>0&&!e[B.cine]?s*.12:s*l,u=e[_t(1)+S.st]===J.HELD?[1,0]:[0,1];for(let f of u){if(f&&this.solo){this.f[1].root.visible=!1;continue}this.f[f].root.visible=!0;let d=e[B.cine]>0&&e[B.who]===f;this.an[f].update(r,f,h,this.solo?null:this.an[1-f],{teleport:c,frac:o[f],face:this.faceO||(d?{1:.8,2:Cn(40,15,e[B.cine])}:null),look:this.solo?this.soloLook:null})}for(let f=0;f<2;f++){let d=this.an[f].R.P,m=this.arena.occ,_=f*16,p=(b,y,w)=>m[_+b].set(y[0],y[1],y[2],f&&this.solo?1e-4:w),g=(b,y,w)=>I.lerp(d[H[b]],d[H[y]],w);p(0,d[H.pelvis],.17),p(1,d[H.chest],.18),p(2,I.add(d[H.head],[0,.06,0]),.1);let v=3;for(let b of"LR")p(v++,g("thigh"+b,"calf"+b,.5),.095),p(v++,g("calf"+b,"foot"+b,.1),.07),p(v++,g("calf"+b,"foot"+b,.6),.058),p(v++,g("foot"+b,"toe"+b,.1),.055),p(v++,g("foot"+b,"toe"+b,.95),.047),p(v++,d[H["farm"+b]],.05);p(15,d[H.spine1],.15)}for(let f of this.an)f.sk&&(f.sk.lite=this.g.tier>=1);this.steps(s),this.fx.step(e[B.stop]>0?s*.4:s*Math.max(l,.4)),this.camera(e,r,s,c),this.arena.U.dim.value=this.dim}steps(t){for(let e=0;e<(this.solo?1:2);e++)for(let i of"LR"){let s=this.an[e].R.P[H["foot"+i]],r=e*2+(i==="R"?1:0),a=this._fy||(this._fy=[0,0,0,0]),o=s[1]>.17;a[r]&&!o&&(this.onStep?.(e,i),a[r]>1&&this.fx.dust(s,3,.8)),a[r]=o?s[1]>.4?2:Math.max(a[r],1):0}}event(t){let e=t[B.evT],i=t[B.evA],s=Le[t[_t(i)+S.h]]?.M[t[B.evM]%100],r=t[B.evM]>=100;if(this.onEvent?.(e,i,s,r,t),e===Jt.HIT||e===Jt.BLOCK||e===Jt.CRUSH){let a=_t(1-i),o=_t(i),l=[t[o+S.fx],0,t[o+S.fz]],c=t[a+S.sp],h=this.an[1-i],u=this.an[i].target(h,e===Jt.BLOCK?"chest":s.part),f=e===Jt.BLOCK?.35:ea(s.dmg/20*(r?1.2:1),.35,1.6);e===Jt.BLOCK&&(u[1]+=.12);let d=I.mad(u,l,-.04);this.fx.burst(d,l,f,e===Jt.BLOCK?"block":s.sup?"super":"hit"),h.recoil(e===Jt.BLOCK?"block":s.part,l,c,s.limb.endsWith("R")?1:-1),this.shake=Math.min(1,this.shake+(e===Jt.BLOCK?.12:.16+f*.34)),this.hitP=d,s.sup&&(this.flash=.55)}else if(e===Jt.SLAM){let a=this.an[1-i].R.P,o=[a[H.chest][0],.12,a[H.chest][2]],l=_t(i);this.fx.dust(a[H.chest],16,2.2),this.fx.dust(a[H.pelvis],10,1.8),this.fx.burst(o,[0,1,0],s.sup?1.3:.8,s.sup?"super":"hit"),this.shake=Math.min(1,this.shake+(s.sup?1:.75)),this.hitP=[o[0],.7,o[2]],s.sup&&(this.flash=.5)}else if(e===Jt.GRAB)this.shake=Math.min(1,this.shake+.1);else if(e===Jt.BREAK)this.fx.burst(I.lerp(this.an[0].R.P[H.chest],this.an[1].R.P[H.chest],.5),[0,0,0],.4,"block");else if(e===Jt.PARRY){let a=this.an[i].R.P[H.handL];this.fx.burst(a,[0,0,0],.5,"block")}else e===Jt.KO&&(this.shake=1)}clear(t,e,i){let s=this.an[t].R.P,r=9,a=I.sub(i,e),o=I.dot(a,a)||1;for(let[l,c]of[["head",.19],["neck",.14],["chest",.24],["spine2",.22],["uarmL",.13],["uarmR",.13],["farmL",.1],["farmR",.1],["handL",.1],["handR",.1]]){let h=l==="head"?I.add(s[H.head],[0,.07,0]):s[H[l]],u=Math.max(0,Math.min(1,I.dot(I.sub(h,e),a)/o));r=Math.min(r,I.len(I.sub(h,I.mad(e,a,u)))-c)}return r}camera(t,e,i,s){let r=this.g,a=this.c,o=nt=>{let gt=_t(nt),Ft=this.an[nt].R.P[H.pelvis],Vt=e[gt+S.st],pe=Vt===J.DOWN||Vt===J.UP||Vt===J.KO?.9:Vt===J.HELD||Vt===J.THROW?.6:0;return[Te(e[gt],Ft[0],pe),0,Te(e[gt+1],Ft[2],pe)]},l=o(0),c=o(1),h=I.mul(I.add(l,c),.5),u=I.sub(c,l),f=I.len(u),d=this.arena.room||[5.25,6.65],m=0,_=18,p="fight",g=0,v,b,y=34,w=!1,M=0,x=t[B.ph],T=t[B.pt];(this.shot===""||s)&&(a.yaw=Math.atan2(-u[2],u[0]));let C=Math.atan2(-u[2],u[0]),R=[Math.sin(C),Math.cos(C)],L=Math.atan2(R[0],R[1]),k=r.W/r.H,O=nt=>I.add(this.an[nt].R.P[H.head],[0,.07,0]),D=nt=>[e[_t(nt)+S.fx],0,e[_t(nt)+S.fz]],V=(nt,gt,Ft,Vt)=>[nt[0]+Math.sin(gt)*Ft,Vt,nt[2]+Math.cos(gt)*Ft],Y=nt=>Math.atan2(nt[0],nt[2]);if(this.orbit.on){let nt=this.orbit,gt=this.an[0].R.P[H.pelvis];p="orbit",a.up=Te(a.up||0,Math.max(0,gt[1]-1.03),1-Math.exp(-i*10));let Ft=nt.ty+a.up*.9,Vt=this.an[0].R.P[H.head],pe=Cn(2.2,.95,nt.d);if(b=[Te(gt[0]*.9,Vt[0],pe),Ft,Te(gt[2]*.9,Vt[2],pe)],v=[b[0]+Math.sin(nt.yaw)*Math.cos(nt.pitch)*nt.d,Ft+Math.sin(nt.pitch)*nt.d,b[2]+Math.cos(nt.yaw)*Math.cos(nt.pitch)*nt.d],y=30,m=ea(1.5-nt.d*.28,.25,1),_=16,nt.shift){let _e=[Math.cos(nt.yaw),0,-Math.sin(nt.yaw)];b=I.mad(b,_e,nt.shift*nt.d),v=I.mad(v,_e,nt.shift*nt.d)}}else if(t[B.cine]>0){let nt=t[B.who],gt=1-t[B.cine]/54,Ft=O(nt),Vt=Y(D(nt));p="sup"+nt,this.shot!==p&&(this.supA=Vt-.62,this.supS=-1);let pe=this.supS;v=V(Ft,this.supA-pe*.14*gt,Te(1.3,.76,gt*gt*(3-2*gt)),Ft[1]-Te(.2,.1,gt)),b=I.add(Ft,[0,-.05,0]),y=30,m=1,_=26,g=1,w=!0,this.f[1-nt].root.visible=!1}else if(t[B.slow]>0&&x===we.FIGHT){let nt=t[B.who],gt=this.hitP||h,Ft=1-t[B.slow]/110;if(p="impact",this.shot!=="impact"){let pe=this.an[nt],_e=this.an[1-nt],ri=["footL","footR","handL","handR"].map(Me=>pe.R.P[H[Me]]).sort((Me,Ae)=>I.len(I.sub(Me,gt))-I.len(I.sub(Ae,gt)))[0],$e=O(1-nt),ke=I.norm([$e[0]-pe.R.P[0][0],0,$e[2]-pe.R.P[0][2]]),z=[ke[2],0,-ke[0]],Ge=I.dot(I.sub(ri,$e),z)>=0?1:-1;this.iyU=ke,this.iyA=Math.atan2(z[0]*Ge-ke[0]*.25,z[2]*Ge-ke[2]*.25),this.iyB=Math.atan2(z[0]*Ge-ke[0]*-.05,z[2]*Ge-ke[2]*-.05)}v=V(gt,this.iyA+Bd(this.iyB-this.iyA)*Ft,Te(1.95,2.8,Ft),Te(gt[1]-.25,1.35,Ft));let Vt=Te(.2,.1,Ft);v[0]-=this.iyU[0]*Vt,v[2]-=this.iyU[2]*Vt,b=[gt[0]-this.iyU[0]*Vt,Te(gt[1]-.1,gt[1]-.55,Cn(.3,1,Ft)),gt[2]-this.iyU[2]*Vt];{let pe=Cn(.15,.6,Ft)*.8;b[0]=Te(b[0],h[0],pe),b[2]=Te(b[2],h[2],pe)}y=36,m=.8,_=14,g=.75*(1-Cn(.6,1,Ft)),w=this.shot!=="impact",M=.05*(1-Cn(0,.18,Ft))}else if(x===we.INTRO&&t[B.round]===0){let nt=T+0,gt=nt<62?0:1;if(nt<118){let Ft=O(gt),Vt=Y(D(gt)),pe=(gt?nt-62:nt)/60;p="in"+gt,v=V([Ft[0],0,Ft[2]],Vt+(gt?-1:1)*Te(.75,.45,pe),Te(2.35,1.95,pe),Te(.95,1.32,pe)),b=[Ft[0],Te(1.22,1.38,pe),Ft[2]],y=32,m=.8,_=16,w=this.shot!==p}}else if(t[B.slow]>0&&x===we.END){let nt=1-t[B.slow]/150,gt=t[_t(0)+S.hp]<=0?0:1,Ft=this.an[gt].R.P[H.chest];p="ko",this.shot!=="ko"&&(this.iy=a.yaw),v=V(Ft,this.iy+Te(.5,-.3,nt),Te(2.7,3.1,nt),Te(.55,.85,nt)),b=[Ft[0],Math.max(.45,Ft[1]*.8),Ft[2]],y=40,m=.5,_=12,w=this.shot!=="ko",g=.35*(1-nt),M=.04*(1-Cn(0,.12,nt))}else if(x===we.END&&T>62&&t[B.last]>=0||x===we.OVER){let nt=x===we.OVER?t[B.w0]>t[B.w1]?0:1:t[B.last],gt=this.an[nt].R.P[H.pelvis],Ft=Y(D(nt));if(p="win"+nt,this.shot!==p&&(this.wt=0),this.wt+=i,v=V(gt,Ft+.55-this.wt*.05,3-Math.min(.4,this.wt*.05),1.15),b=[gt[0],1.17,gt[2]],x===we.OVER){let Vt=[Math.cos(Ft+.5),0,-Math.sin(Ft+.5)];b=I.mad(b,Vt,-.62),v=I.mad(v,Vt,-.62)}y=34,m=.6,_=14,w=this.shot!==p}else if(this.rep){let nt=this.rep;p="rep",this.shot!=="rep"&&(this.iy=L);let gt=Cn(0,5.5,nt.t);v=V(h,this.iy+(nt.a?-1:1)*Te(.62,-.7,gt),Math.max(2.5,(f+1)*1.35)*Te(1.08,.96,gt),Te(.55,1.45,gt)),b=[h[0],Te(1.12,1,gt),h[2]],y=38,m=.55,_=13,g=.3,w=this.shot!=="rep",M=.012}if(p==="fight"){let nt=/^(sup|impact|in|ko|win|orbit|rep)|^$/.test(this.shot);(nt||s)&&(a.yaw=L,a.d=0,a.mid=h.slice()),a.yaw+=Bd(L-a.yaw)*(1-Math.exp(-i*5.5)),a.mid=a.mid?I.lerp(a.mid,h,1-Math.exp(-i*9)):h.slice();let gt=.62,Ft=(f+1.35)/2/Math.tan(17*Math.PI/180)/Math.min(k,2.1),Vt=ea(Math.max(3.6,Ft*1.04),3.6,6.3)*(1+(this.room||0));a.d=a.d?Te(a.d,Vt,1-Math.exp(-i*4)):Vt;let pe=Math.max(0,this.an[0].R.P[H.pelvis][1]-1.05,this.an[1].R.P[H.pelvis][1]-1.05,...this.an.map(_e=>Math.max(_e.R.P[H.head][1]+.3,_e.R.P[H.handL][1]+.12,_e.R.P[H.handR][1]+.12)-1.92));a.up=Te(a.up||0,pe,1-Math.exp(-i*13)),a.h=1.22,v=V(a.mid,a.yaw,a.d+a.up*1.5,a.h),b=[a.mid[0],.97+(this.room||0)*1.4+a.up*.55,a.mid[2]],y=34,m=0,nt&&(x===we.INTRO||/^(sup|in|win)/.test(this.shot))&&(w=!0)}let G=[b[0],0,b[2]],ot=v[0]-G[0],X=v[2]-G[2],it=Math.hypot(ot,X),rt=1;if(v[0]>d[0]&&(rt=Math.min(rt,(d[0]-G[0])/ot)),v[0]<-d[0]&&(rt=Math.min(rt,(-d[0]-G[0])/ot)),v[2]>d[1]&&(rt=Math.min(rt,(d[1]-G[2])/X)),v[2]<-d[1]&&(rt=Math.min(rt,(-d[1]-G[2])/X)),rt<1&&rt>.2){let nt=it*rt;y=2*Math.atan(Math.tan(y*Math.PI/360)*Math.min(2.1,it/nt))*180/Math.PI,v=[G[0]+ot*rt,Te(v[1],1.3,0),G[2]+X*rt]}v[1]=ea(v[1],.18,2.7),k<1.2&&!this.orbit.on&&(y=Math.min(75,2*Math.atan(Math.tan(y*Math.PI/360)*Math.min(2.2,1.35/k))*180/Math.PI));let Nt=w||s||p==="fight"||p==="orbit"||this.shot!==p?1:1-Math.exp(-i*14);a.p=I.lerp(a.p,v,Nt),a.t=I.lerp(a.t,b,Nt),a.fov=Te(a.fov,y,Nt),this.shot=p,this.dim+=(g-this.dim)*(1-Math.exp(-i*(g>this.dim?16:6))),this.dof+=(m-this.dof)*(w?1:1-Math.exp(-i*8)),this.shake=Math.max(0,this.shake-i*2.6);let Xt=this.shake*this.shake,tt=this.time*38,bt=nt=>Math.sin(nt)*.6+Math.sin(nt*1.7+1.3)*.4,yt=r.cam,Bt=.004;yt.position.set(a.p[0]+bt(tt)*Xt*.035+Math.sin(this.time*.9)*Bt,a.p[1]+bt(tt+9)*Xt*.045+Math.sin(this.time*1.3)*Bt,a.p[2]+bt(tt+17)*Xt*.035),yt.lookAt(a.t[0],a.t[1],a.t[2]),yt.rotateZ(bt(tt+31)*Xt*.012),yt.fov=a.fov;let St=r.look;r.focus.on=this.dof;let N=[yt.position.x,yt.position.y,yt.position.z],ht=I.norm(I.sub(a.t,N)),$=I.len(I.sub(a.t,N)),vt=p==="orbit"?0:/^(sup|in|win)/.test(p)?+p.at(-1):-1;if(vt>=0){let nt=I.add(this.an[vt].R.P[H.head],[0,.07,0]),gt=Cn(2.6,1.2,I.len(I.sub(nt,N)));$=Te(I.dot(I.sub([nt[0],a.t[1],nt[2]],N),ht),I.dot(I.sub(nt,N),ht)-.07,gt)}r.focus.dist=$,r.focus.range=_,this.flash=Math.max(0,(this.flash||0)-i*5),St.flash.value=this.flash*.6,St.rad.value.set(.5,.5,M,0),St.ab.value=6e-4+Xt*.0016+this.dim*6e-4,St.vig.value=.22+this.dim*.45;let mt=I.norm([a.p[0]-a.t[0],0,a.p[2]-a.t[2]]),dt=p==="fight"?a.mid:[a.t[0],0,a.t[2]];r.shR=p==="fight"?Math.max(2.3,f*.5+1.4):2.3,r.place(p==="fight"||this.solo?dt:I.lerp(dt,h,.6),mt),ud(r,this.arena,this.dim)}async warm(t){let e=this.g,i=e.r;this.update(t,t,1,0);try{let s=i.getRenderTarget();i.setRenderTarget(e.main);let r=i.compileAsync(e.scene,e.cam);i.setRenderTarget(s),await Promise.race([r,new Promise(a=>setTimeout(a,9e3))])}catch{}this.render(),this.reset()}render(){let t=this.g,e=this.f.filter(i=>i.root.visible&&i.hair).map(i=>i.hair);t.t=this.time,t.render({hairs:e,brows:this.f.filter(i=>i.root.visible&&i.brow).map(i=>i.brow),hairDist:i=>{let s=i.material.userData.u.bone.value.elements,r=this.f[0].hair===i?0:1,a=this.an[r].R.P[H.head],o=t.cam.position;return Math.hypot(a[0]-o.x,a[1]-o.y,a[2]-o.z)}})}};var Qn=["white","orange","blue","yellow","green","brown","black"],El={white:"\u10D7\u10D4\u10D7\u10E0\u10D8",orange:"\u10DC\u10D0\u10E0\u10D8\u10DC\u10EF\u10D8\u10E1\u10E4\u10D4\u10E0\u10D8",blue:"\u10DA\u10E3\u10E0\u10EF\u10D8",yellow:"\u10E7\u10D5\u10D8\u10D7\u10D4\u10DA\u10D8",green:"\u10DB\u10EC\u10D5\u10D0\u10DC\u10D4",brown:"\u10E7\u10D0\u10D5\u10D8\u10E1\u10E4\u10D4\u10E0\u10D8",black:"\u10E8\u10D0\u10D5\u10D8"},Tl=[0,1,3,6,10,15,21],Xi=n=>{let t=0;for(let e=0;e<Tl.length;e++)n>=Tl[e]&&(t=e);return Qn[t]};var zd=["\u10DD\u10E0\u10D3\u10D0\u10E0\u10E2\u10E7\u10DB\u10D8\u10D0\u10DC\u10D8","\u10E1\u10D0\u10DB\u10D3\u10D0\u10E0\u10E2\u10E7\u10DB\u10D8\u10D0\u10DC\u10D8","\u10D2\u10E0\u10EB\u10D4\u10DA\u10D8"],ia=n=>Math.min(4,n.n)-2,Lt={ink:"#0c0e13",paper:"#f4f0e7",dim:"#b9bcc6",red:"#d9252b",gold:"#f0b93c",blue:"#2f8be0"},Hd=n=>"#"+n.toString(16).padStart(6,"0"),qi=n=>n.toUpperCase(),Gd={P:"\u10EE\u10D4\u10DA\u10D8",Q:"\u10E4\u10D4\u10EE\u10D8",G:"\u10D1\u10DA\u10DD\u10D9\u10D8",X:"\u10DB\u10E3\u10EE\u10DA\u10D8",S:"\u10E1\u10E3\u10DE\u10D4\u10E0\u10D8"},Al=class{constructor(t){this.c=t,this.btn=[],this.focus=0,this.w=800,this.h=400,this.u=1,this.safe=[0,0,0,0],this.touch=!1,this.key="",this.press={},this.dmg=[1,1],this.pop=null,this.t=0}size(t,e,i,s=[0,0,0,0]){this.w=t,this.h=e,this.dpr=i,this.safe=s,this.u=Math.max(.72,Math.min(2,Math.min(e/430,t/760))),this.key=""}f(t,e=1){return`${e?700:500} ${t*this.u}px ${e?"OrtaG,OrtaL":"OrtaG5,OrtaL5"},sans-serif`}text(t,e,i,s,r={}){let a=this.c;if(a.font=this.f(s,r.b??1),a.textAlign=r.a||"left",a.textBaseline=r.v||"alphabetic",r.sh!==0&&(a.shadowColor="rgba(0,0,0,.55)",a.shadowBlur=6*this.u,a.shadowOffsetY=1.5*this.u),r.max){let l=a.measureText(t).width;l>r.max&&(a.font=this.f(s*r.max/l,r.b??1))}a.fillStyle=r.c||Lt.paper,a.globalAlpha=r.al??1,a.fillText(t,e,i);let o=a.measureText(t).width;return a.globalAlpha=1,a.shadowColor="transparent",a.shadowBlur=0,a.shadowOffsetY=0,o}slant(t,e,i,s,r=.35){let a=this.c,o=s*r;a.beginPath(),a.moveTo(t+o,e),a.lineTo(t+i+o,e),a.lineTo(t+i-o,e+s),a.lineTo(t-o,e+s),a.closePath()}rr(t,e,i,s,r){let a=this.c;a.beginPath(),a.moveTo(t+r,e),a.arcTo(t+i,e,t+i,e+s,r),a.arcTo(t+i,e+s,t,e+s,r),a.arcTo(t,e+s,t,e,r),a.arcTo(t,e,t+i,e,r),a.closePath()}begin(){let t=this.c;t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,this.w,this.h),this.btn=[]}add(t,e,i,s,r,a={}){return this.btn.push({id:t,x:e,y:i,w:s,h:r,...a}),this.btn.length-1}shade(t,e,i){let s=this.c.createLinearGradient(t,0,e,0);s.addColorStop(0,`rgba(8,9,13,${i})`),s.addColorStop(1,"rgba(8,9,13,0)"),this.c.fillStyle=s,this.c.fillRect(Math.min(t,e),0,Math.abs(e-t),this.h)}row(t,e,i,s,r,a={}){let o=this.u,l=this.c,c=(a.h||38)*o,h=this.add(t,i,s,r,c),u=this.focus===h;return u?(l.fillStyle=a.off?"rgba(120,120,128,.6)":Lt.red,this.slant(i,s,r,c,.22),l.fill()):(l.fillStyle="rgba(10,12,17,.58)",this.slant(i,s,r,c,.22),l.fill()),this.text(e,i+16*o,s+c*.5,a.sz||18,{v:"middle",max:r-(a.r?120:32)*o,al:a.off?.5:1,sh:0}),a.r&&this.text(a.r,i+r-14*o,s+c*.5,12.5,{b:0,a:"right",v:"middle",c:u?Lt.paper:Lt.dim,sh:0,max:r*.5}),h}pill(t,e,i,s,r={}){let a=this.u,o=this.c;o.font=this.f(r.sz||14);let l=r.w||o.measureText(e).width+28*a,c=(r.h||34)*a,h=r.a==="right"?i-l:r.a==="center"?i-l/2:i,u=this.add(t,h,s,l,c),f=this.focus===u;return o.fillStyle=r.sel?Lt.red:f?"rgba(70,76,92,.92)":"rgba(12,14,20,.72)",this.rr(h,s,l,c,7*a),o.fill(),o.lineWidth=1.5*a,o.strokeStyle=f?Lt.paper:"rgba(255,255,255,.16)",o.stroke(),this.text(e,h+l/2,s+c/2,r.sz||14,{a:"center",v:"middle",sh:0,c:r.c,max:l-10*a}),l}belt(t,e,i,s,r=1){let a=this.c,o=9*this.u*r,l=Hd(Wi[s]),c=3.2*o;a.save(),a.lineJoin="round";let h=(f,d)=>{a.beginPath(),f.forEach((m,_)=>_?a.lineTo(t+m[0],e+m[1]):a.moveTo(t+m[0],e+m[1])),a.closePath(),a.fillStyle=d,a.fill(),a.lineWidth=1*this.u,a.strokeStyle=s==="black"?"rgba(255,255,255,.35)":"rgba(0,0,0,.45)",a.stroke()};h([[0,0],[i,0],[i,o],[0,o]],l);let u=i/2;h([[u-o*.2,o*.3],[u-o*1.9,o*3.1],[u-o*1,o*3.6],[u+o*.5,o*.7]],l),h([[u+o*.2,o*.3],[u+o*1.9,o*3.1],[u+o*1,o*3.6],[u-o*.5,o*.7]],l),h([[u-o*.9,-o*.3],[u+o*.9,-o*.3],[u+o*.7,o*1.3],[u-o*.7,o*1.3]],l),a.restore()}glyph(t,e,i,s){let r=this.c,a=this.u,o=13*a;return r.beginPath(),r.arc(e,i,o,0,7),r.fillStyle=s?Lt.red:"rgba(12,14,20,.85)",r.fill(),r.lineWidth=1.6*a,r.strokeStyle=s?Lt.paper:"rgba(255,255,255,.45)",r.stroke(),this.text(t,e,i+1*a,14,{a:"center",v:"middle",sh:0}),o*2}arrow(t,e,i,s=Lt.paper){let r=this.c,a=this.u,o={r:0,d:Math.PI/2,l:Math.PI,u:-Math.PI/2}[t];r.save(),r.translate(e,i),r.rotate(o),r.beginPath(),r.moveTo(9*a,0),r.lineTo(0,-7*a),r.lineTo(0,-2.6*a),r.lineTo(-8*a,-2.6*a),r.lineTo(-8*a,2.6*a),r.lineTo(0,2.6*a),r.lineTo(0,7*a),r.closePath(),r.fillStyle=s,r.fill(),r.restore()}load(t,e){this.begin();let i=this.c,s=this.u,r=this.w,a=this.h;if(i.fillStyle=Lt.ink,i.fillRect(0,0,r,a),this.text(qi("\u10DD\u10E0\u10D7\u10D0\u10D1\u10E0\u10EB\u10DD\u10DA\u10D0"),r/2,a*.44,40,{a:"center",max:r*.86}),e){let l=a*.56;for(let c of e)this.text(c,r/2,l,14,{a:"center",b:0,c:Lt.dim,max:r*.9}),l+=22*s;return}let o=Math.min(r*.6,360*s);i.fillStyle="rgba(255,255,255,.14)",i.fillRect(r/2-o/2,a*.56,o,3*s),i.fillStyle=Lt.red,i.fillRect(r/2-o/2,a*.56,o*t,3*s),this.text("\u10D3\u10D0\u10E0\u10D1\u10D0\u10D6\u10D8 \u10D4\u10DB\u10D6\u10D0\u10D3\u10D4\u10D1\u10D0",r/2,a*.56+26*s,13,{a:"center",b:0,c:Lt.dim})}title(t){this.begin();let e=this.u,i=this.w,s=this.h,r=this.safe[3]+34*e,a=Math.min(i*.46,330*e);this.shade(0,i*.62,.86);let o=s<i,l=Math.max(14*e,s*.5-184*e);this.text(qi("\u10DD\u10E0\u10D7\u10D0\u10D1\u10E0\u10EB\u10DD\u10DA\u10D0"),r,l+34*e,37,{max:Math.max(a,i*.42)}),this.c.fillStyle=Lt.red,this.c.fillRect(r+2*e,l+46*e,46*e,4*e),this.text(t.sub,r+58*e,l+54*e,13,{b:0,c:Lt.dim});let c=l+76*e,h=(d,m,_)=>{this.row(d,m,r,c,a,{r:_}),c+=42*e};h("fight","\u10D1\u10E0\u10EB\u10DD\u10DA\u10D0",["\u10DB\u10E1\u10E3\u10D1\u10E3\u10E5\u10D8","\u10E1\u10D0\u10E8\u10E3\u10D0\u10DA\u10DD","\u10EB\u10DA\u10D8\u10D4\u10E0\u10D8"][t.lvl]),h("story","\u10E2\u10E3\u10E0\u10DC\u10D8\u10E0\u10D8",t.story),h("net","\u10DD\u10DC\u10DA\u10D0\u10D8\u10DC \u10D1\u10E0\u10EB\u10DD\u10DA\u10D0","\u10DD\u10E0\u10D8 \u10E2\u10D4\u10DA\u10D4\u10E4\u10DD\u10DC\u10D8\u10D7"),h("train","\u10D5\u10D0\u10E0\u10EF\u10D8\u10E8\u10D8",`${t.combos}/${t.all} \u10D9\u10DD\u10DB\u10D1\u10DD`),h("hero","\u10D2\u10DB\u10D8\u10E0\u10D8",t.who),h("set","\u10DE\u10D0\u10E0\u10D0\u10DB\u10D4\u10E2\u10E0\u10D4\u10D1\u10D8","");let u=i-this.safe[1]-28*e,f=s-46*e;this.belt(u-120*e,f-26*e,120*e,t.belt),this.text(`${El[t.belt]} \u10E5\u10D0\u10DB\u10D0\u10E0\u10D8`,u-134*e,f-18*e,15,{a:"right"}),this.text(t.next?`${t.wins} \u10DB\u10DD\u10D2\u10D4\u10D1\u10D0, \u10E8\u10D4\u10DB\u10D3\u10D4\u10D2 \u10E5\u10D0\u10DB\u10E0\u10D0\u10DB\u10D3\u10D4 ${t.next}`:`${t.wins} \u10DB\u10DD\u10D2\u10D4\u10D1\u10D0`,u-134*e,f+2*e,12,{a:"right",b:0,c:Lt.dim})}settings(t){this.begin();let e=this.u,i=this.h,s=this.safe[3]+34*e,r=Math.min(this.w*.6,430*e);this.shade(0,this.w*.8,.9);let a=Math.max(20*e,i*.5-175*e);this.text(qi("\u10DE\u10D0\u10E0\u10D0\u10DB\u10D4\u10E2\u10E0\u10D4\u10D1\u10D8"),s,a+26*e,26);let o=a+44*e,l=(c,h,u)=>{this.row(c,h,s,o,r,{r:u,h:36,sz:16}),o+=41*e};l("lvl","\u10DB\u10D4\u10E2\u10DD\u10E5\u10D8\u10E1 \u10E1\u10D8\u10EB\u10DA\u10D8\u10D4\u10E0\u10D4",["\u10DB\u10E1\u10E3\u10D1\u10E3\u10E5\u10D8","\u10E1\u10D0\u10E8\u10E3\u10D0\u10DA\u10DD","\u10EB\u10DA\u10D8\u10D4\u10E0\u10D8"][t.lvl]),l("gfx","\u10D2\u10E0\u10D0\u10E4\u10D8\u10D9\u10D0",t.auto?`\u10D0\u10D5\u10E2\u10DD\u10DB\u10D0\u10E2\u10E3\u10E0\u10D8 (${["\u10E3\u10DB\u10D0\u10E6\u10DA\u10D4\u10E1\u10D8","\u10DB\u10D0\u10E6\u10D0\u10DA\u10D8","\u10E1\u10D0\u10E8\u10E3\u10D0\u10DA\u10DD","\u10DB\u10E1\u10E3\u10D1\u10E3\u10E5\u10D8"][t.tier]})`:["\u10E3\u10DB\u10D0\u10E6\u10DA\u10D4\u10E1\u10D8","\u10DB\u10D0\u10E6\u10D0\u10DA\u10D8","\u10E1\u10D0\u10E8\u10E3\u10D0\u10DA\u10DD","\u10DB\u10E1\u10E3\u10D1\u10E3\u10E5\u10D8"][t.tier]),l("snd","\u10EE\u10DB\u10D4\u10D1\u10D8",t.snd?"\u10E9\u10D0\u10E0\u10D7\u10E3\u10DA\u10D8\u10D0":"\u10D2\u10D0\u10DB\u10DD\u10E0\u10D7\u10E3\u10DA\u10D8\u10D0"),l("mus","\u10DB\u10E3\u10E1\u10D8\u10D9\u10D0",t.mus?"\u10E9\u10D0\u10E0\u10D7\u10E3\u10DA\u10D8\u10D0":"\u10D2\u10D0\u10DB\u10DD\u10E0\u10D7\u10E3\u10DA\u10D8\u10D0"),l("full","\u10DB\u10D7\u10D4\u10DA \u10D4\u10D9\u10E0\u10D0\u10DC\u10D6\u10D4",t.full?"\u10E9\u10D0\u10E0\u10D7\u10E3\u10DA\u10D8\u10D0":"\u10D2\u10D0\u10DB\u10DD\u10E0\u10D7\u10E3\u10DA\u10D8\u10D0"),l("about","\u10D7\u10D0\u10DB\u10D0\u10E8\u10D8\u10E1 \u10E8\u10D4\u10E1\u10D0\u10EE\u10D4\u10D1",""),l("back","\u10E3\u10D9\u10D0\u10DC","")}about(){this.begin();let t=this.u,e=this.safe[3]+34*t,i=this.w-68*t;this.shade(0,this.w*1.4,.93);let s=Math.max(40*t,this.h*.5-140*t);this.text(qi("\u10D7\u10D0\u10DB\u10D0\u10E8\u10D8\u10E1 \u10E8\u10D4\u10E1\u10D0\u10EE\u10D4\u10D1"),e,s,24),s+=30*t;for(let r of["\u10DD\u10E0\u10D8\u10D2\u10D8\u10DC\u10D0\u10DA\u10D8 \u10D7\u10D0\u10DB\u10D0\u10E8\u10D8\u10D0: \u10D2\u10DB\u10D8\u10E0\u10D8, \u10D3\u10D0\u10E0\u10D1\u10D0\u10D6\u10D8\u10E1 \u10DB\u10DD\u10D3\u10D4\u10DA\u10D8, \u10DB\u10E3\u10E1\u10D8\u10D9\u10D0 \u10D3\u10D0 \u10D9\u10DD\u10D3\u10D8 \u10D0\u10E5 \u10E8\u10D4\u10D8\u10E5\u10DB\u10DC\u10D0.","\u10D3\u10D0\u10E0\u10D1\u10D0\u10D6\u10D8 126 DOJO-\u10E1 \u10DD\u10E0\u10D8 \u10E1\u10E3\u10E0\u10D0\u10D7\u10D8\u10E1 \u10DB\u10D8\u10EE\u10D4\u10D3\u10D5\u10D8\u10D7 \u10D0\u10E8\u10D4\u10DC\u10D3\u10D0.","\u10DB\u10DD\u10EB\u10E0\u10D0\u10DD\u10D1\u10D0 \u10DC\u10D0\u10DB\u10D3\u10D5\u10D8\u10DA\u10D8 \u10D9\u10D0\u10E0\u10D0\u10E2\u10D8\u10E1\u10E2\u10D8\u10E1 \u10E9\u10D0\u10DC\u10D0\u10EC\u10D4\u10E0\u10D8\u10D3\u10D0\u10DC\u10D0\u10D0:","The data used in this project was obtained from mocap.cs.cmu.edu.","The database was created with funding from NSF EIA-0196217.","\u10E1\u10EE\u10D4\u10E3\u10DA\u10D8\u10E1 \u10E1\u10D0\u10E4\u10E3\u10EB\u10D5\u10D4\u10DA\u10D8: MakeHuman (CC0). 3D \u10D1\u10D8\u10D1\u10DA\u10D8\u10DD\u10D7\u10D4\u10D9\u10D0: three.js (MIT).","\u10E8\u10E0\u10D8\u10E4\u10E2\u10D8: Noto Sans Georgian (OFL)."])this.text(r,e,s,14,{b:0,max:i,c:Lt.paper}),s+=23*t;this.pill("back","\u10E3\u10D9\u10D0\u10DC",e,s+4*t)}hero(t){this.begin();let e=this.u,i=this.w,s=this.h,r=this.safe,a=r[3]+18*e,o=i-r[1]-18*e;this.pill("back","\u10E3\u10D9\u10D0\u10DC",a,14*e);let l=(i<560*e?26:34)*e,c=o-Qn.length*(l+6*e);(t.H.belts?Qn:[]).forEach((d,m)=>{let _=this.c,p=c+m*(l+6*e),g=this.add("belt"+m,p,14*e,l,30*e);_.fillStyle=Hd(Wi[d]),this.rr(p,18*e,l,20*e,5*e),_.fill(),_.lineWidth=(t.belt===d?3:1.2)*e,_.strokeStyle=t.belt===d?Lt.red:this.focus===g?Lt.paper:"rgba(255,255,255,.4)",_.stroke()});let h=s-56*e,u=t.H.M[t.mv],f=a;f+=this.pill("mprev","\u2039",f,h,{w:40*e,h:40,sz:20})+8*e,f+=this.pill("mplay","\u10E9\u10D5\u10D4\u10DC\u10D4\u10D1\u10D0",f,h,{h:40,sz:15,sel:!0})+8*e,f+=this.pill("mnext","\u203A",f,h,{w:40*e,h:40,sz:20})+12*e,this.text(u.ge,f,h+18*e,17,{v:"middle",max:i*.4}),this.pill("slow",t.slow?"\u10E8\u10D4\u10DC\u10D4\u10DA\u10D4\u10D1\u10E3\u10DA\u10D8":"\u10DC\u10D0\u10DB\u10D3\u10D5\u10D8\u10DA\u10D8 \u10E1\u10D8\u10E9\u10E5\u10D0\u10E0\u10D4",o,h,{a:"right",h:40,sel:t.slow,sz:13}),this.text(t.pad?"\u10DB\u10D0\u10E0\u10EF\u10D5\u10D4\u10DC\u10D0 \u10E1\u10E2\u10D8\u10D9\u10D8 \u10D0\u10E2\u10E0\u10D8\u10D0\u10DA\u10D4\u10D1\u10E1":this.touch?"\u10D2\u10D0\u10D3\u10D0\u10E3\u10E1\u10D5\u10D8 \u10D3\u10D0 \u10E8\u10D4\u10D0\u10E2\u10E0\u10D8\u10D0\u10DA\u10D4, \u10DD\u10E0\u10D8 \u10D7\u10D8\u10D7\u10D8\u10D7 \u10DB\u10D8\u10E3\u10D0\u10EE\u10DA\u10DD\u10D5\u10D3\u10D8":"\u10DB\u10D0\u10E3\u10E1\u10D8\u10D7 \u10E8\u10D4\u10D0\u10E2\u10E0\u10D8\u10D0\u10DA\u10D4, \u10E0\u10D2\u10DD\u10DA\u10D8\u10D7 \u10DB\u10D8\u10E3\u10D0\u10EE\u10DA\u10DD\u10D5\u10D3\u10D8",i/2,s-72*e,12,{a:"center",b:0,c:Lt.dim})}pick(t){this.begin();let e=this.c,i=this.u,s=this.w,r=this.h,a=this.safe[3]+20*i,o=Math.min(s*.56,r*1.02,520*i);this.shade(0,s*.8,.92),this.pill("back","\u10E3\u10D9\u10D0\u10DC",a,12*i,{h:32,sz:13}),this.text("\u10D0\u10D8\u10E0\u10E9\u10D8\u10D4 \u10D2\u10DB\u10D8\u10E0\u10D8",a+86*i,34*i,20,{max:o-90*i});let l=8*i,c=54*i+this.safe[0],h=(o-2*l)/3,u=Math.min(h*1.02,(r-c-14*i-this.safe[2]-2*l)/3);t.list.forEach((m,_)=>{let p=a+_%3*(h+l),g=c+(_/3|0)*(u+l),v=m.key===t.cur,b=m.ready?this.add("p:"+m.key,p,g,h,u):-1,y=b>=0&&this.focus===b,w=t.faces[m.key];if(e.save(),this.rr(p,g,h,u,8*i),e.clip(),e.fillStyle="#171a22",e.fillRect(p,g,h,u),w){let x=Math.max(h/w.width,u/w.height);e.drawImage(w,p+(h-w.width*x)/2,g+(u-w.height*x)*.25,w.width*x,w.height*x)}else e.globalAlpha=.16,this.text(m.ge[0],p+h/2,g+u*.62,60,{a:"center",sh:0}),e.globalAlpha=1;let M=e.createLinearGradient(0,g+u*.45,0,g+u);M.addColorStop(0,"rgba(8,9,13,0)"),M.addColorStop(1,"rgba(8,9,13,.92)"),e.fillStyle=M,e.fillRect(p,g,h,u),m.ready||(e.fillStyle="rgba(12,14,19,.45)",e.fillRect(p,g,h,u)),e.restore(),this.rr(p,g,h,u,8*i),e.lineWidth=(v?3:1.4)*i,e.strokeStyle=v?Lt.red:y?Lt.paper:"rgba(255,255,255,.18)",e.stroke(),this.text(m.ge,p+9*i,g+u-21*i,15,{max:h-18*i,al:m.ready?1:.6}),this.text(m.ready?m.style:`${m.style}, \u10DB\u10D0\u10DA\u10D4`,p+9*i,g+u-8*i,11,{b:0,c:Lt.dim,max:h-18*i})});let f=s-this.safe[1]-20*i;this.text(qi(t.H.ge),f,r-144*i,30,{a:"right",max:s*.36}),this.text(t.H.style,f,r-124*i,14,{a:"right",c:Lt.gold,max:s*.36}),this.text(t.H.line||"",f,r-104*i,12.5,{a:"right",b:0,max:s*.38});let d=this.pill("view","\u10D0\u10EE\u10DA\u10DD\u10D3\u10D0\u10DC \u10DC\u10D0\u10EE\u10D5\u10D0",f,r-48*i,{a:"right",h:34,sz:13,sel:!0});t.net!==1&&t.net||(t.net||this.pill("foe",`\u10DB\u10D4\u10E2\u10DD\u10E5\u10D4: ${t.foe||"\u10E8\u10D4\u10DB\u10D7\u10EE\u10D5\u10D4\u10D5\u10D8\u10D7\u10D8"}`,f,r-88*i,{a:"right",h:34,sz:13}),this.pill("place",`\u10D0\u10E0\u10D4\u10DC\u10D0: ${t.at||"\u10E8\u10D4\u10DB\u10D7\u10EE\u10D5\u10D4\u10D5\u10D8\u10D7\u10D8"}`,f-d-8*i,r-48*i,{a:"right",h:34,sz:13}))}story(t){this.begin();let e=this.u,i=this.w,s=this.h,r=this.safe[3]+34*e;this.shade(0,i*.75,.9);let a=t.list.length,o=Math.min(46*e,(s-150*e)/a),l=Math.max(18*e,s*.5-(o*a+110*e)/2);this.text(qi("\u10E2\u10E3\u10E0\u10DC\u10D8\u10E0\u10D8"),r,l+24*e,26),l+=40*e,t.list.forEach((u,f)=>{let d=this.c,m=f<t.stage,_=f===t.stage,p=Math.min(i*.52,390*e);d.fillStyle=_?"rgba(217,37,43,.92)":"rgba(10,12,17,.6)",this.slant(r,l,p,o-5*e,.2),d.fill(),this.text(u.title,r+14*e,l+(o-5*e)*.5,12.5,{v:"middle",b:0,sh:0,c:_?Lt.paper:Lt.dim,max:p*.36}),this.text(m||_?u.ge:"?",r+p*.42,l+(o-5*e)*.5,16,{v:"middle",sh:0,al:m?.6:1,max:p*.34}),m?this.text("\u10D3\u10D0\u10DB\u10D0\u10E0\u10EA\u10EE\u10D3\u10D0",r+p-14*e,l+(o-5*e)*.5,12,{a:"right",v:"middle",b:0,sh:0,c:Lt.gold}):_&&(u.belt?this.belt(r+p-62*e,l+o*.5-9*e,48*e,u.belt,.62):this.text(u.style,r+p-14*e,l+(o-5*e)*.5,12,{a:"right",v:"middle",b:0,sh:0,max:p*.26})),l+=o}),l+=8*e;let c=this.pill("go",t.stage>=a?"\u10D7\u10D0\u10D5\u10D8\u10D3\u10D0\u10DC \u10D3\u10D0\u10EC\u10E7\u10D4\u10D1\u10D0":"\u10D2\u10D0\u10DB\u10DD\u10D3\u10D8 \u10E2\u10D0\u10E2\u10D0\u10DB\u10D6\u10D4",r,l,{sz:16,h:40,sel:!0});this.pill("back","\u10E3\u10D9\u10D0\u10DC",r+c+10*e,l,{h:40});let h=t.list[Math.min(t.stage,a-1)];this.text(t.stage>=a?"\u10E9\u10D4\u10DB\u10DE\u10D8\u10DD\u10DC\u10D8 \u10EE\u10D0\u10E0!":h.line,i-this.safe[1]-26*e,s-34*e,15,{a:"right",b:0,max:i*.44})}pause(t){this.begin();let e=this.c,i=this.u,s=this.w,r=this.h;e.fillStyle="rgba(8,9,13,.72)",e.fillRect(0,0,s,r);let a=Math.min(s*.42,280*i),o=this.safe[3]+34*i,l=Math.max(20*i,r*.5-(t.train?168:148)*i);this.text(qi("\u10DE\u10D0\u10E3\u10D6\u10D0"),o,l+24*i,28),l+=44*i;for(let[c,h]of[["go","\u10D2\u10D0\u10D2\u10E0\u10EB\u10D4\u10DA\u10D4\u10D1\u10D0"],["again","\u10D7\u10D0\u10D5\u10D8\u10D3\u10D0\u10DC"],...t.train?[["dummy",`\u10DB\u10D4\u10E2\u10DD\u10E5\u10D4: ${["\u10D3\u10D2\u10D0\u10E1","\u10D8\u10EA\u10D0\u10D5\u10E1","\u10D4\u10E1\u10EE\u10DB\u10D8\u10E1"][t.dummy]}`]]:[],["list","\u10E7\u10D5\u10D4\u10DA\u10D0 \u10D9\u10DD\u10DB\u10D1\u10DD"],["snd2",t.snd?"\u10EE\u10DB\u10D0: \u10E9\u10D0\u10E0\u10D7\u10E3\u10DA\u10D8\u10D0":"\u10EE\u10DB\u10D0: \u10D2\u10D0\u10DB\u10DD\u10E0\u10D7\u10E3\u10DA\u10D8\u10D0"],["quit","\u10DB\u10D7\u10D0\u10D5\u10D0\u10E0\u10D8 \u10DB\u10D4\u10DC\u10D8\u10E3"]])this.row(c,h,o,l,a,{sz:16}),l+=43*i;this.moveList(t.H,o+a+30*i,Math.max(18*i,r*.5-170*i),s-this.safe[1]-18*i,r-10*i)}moveList(t,e,i,s,r){let a=this.u,o=[["P","n"],["P","f"],["P","b"],["P","u"],["P","d"],["K","n"],["K","f"],["K","b"],["K","u"],["K","d"],["X","n"],["S","n"]],l=Math.min(29*a,(r-i-30*a)/o.length);this.text("\u10D8\u10DA\u10D4\u10D7\u10D4\u10D1\u10D8",e,i+14*a,17),i+=26*a;for(let[c,h]of o){let u=c==="S"?t.sup:t.open[c][h]||t.open[c].n,f=t.M[t.MI[u]].ge,d=e+12*a;h!=="n"&&this.arrow({f:"r",b:"l",u:"u",d:"d"}[h],d,i+l*.5),d+=28*a;let m={P:"\u10EE",K:"\u10E4",X:"\u10DB",S:"\u10E1"}[c],_=this.c;_.beginPath(),_.arc(d,i+l*.5,Math.min(11*a,l*.44),0,7),_.fillStyle=c==="S"?Lt.gold:Lt.red,_.fill(),this.text(m,d,i+l*.5+.5*a,12,{a:"center",v:"middle",sh:0,c:c==="S"?Lt.ink:Lt.paper}),this.text(f,d+20*a,i+l*.5,13.5,{v:"middle",b:0,max:s-d-22*a}),i+=l}}result(t){this.begin();let e=this.u,i=this.w,s=this.h,r=this.safe[3]+34*e;this.shade(0,i*.7,.86);let a=Math.max(30*e,s*.5-150*e);this.text(qi(t.title||(t.win?"\u10DB\u10DD\u10D2\u10D4\u10D1\u10D0":"\u10D3\u10D0\u10DB\u10D0\u10E0\u10EA\u10EE\u10D4\u10D1\u10D0")),r,a+34*e,44,{c:t.win?Lt.paper:Lt.dim,max:i*.5}),a+=52*e,this.text(t.sub,r,a+8*e,14.5,{b:0,c:Lt.dim,max:i*.5}),a+=26*e,t.up?(this.text(`\u10D0\u10EE\u10D0\u10DA\u10D8 \u10E5\u10D0\u10DB\u10D0\u10E0\u10D8: ${El[t.belt]}`,r,a+14*e,20,{c:Lt.gold,max:i*.5}),this.belt(r,a+28*e,150*e,t.belt,1.2),a+=78*e):(this.belt(r,a+4*e,110*e,t.belt),this.text(t.next?`${El[t.belt]} \u10E5\u10D0\u10DB\u10D0\u10E0\u10D8, \u10E8\u10D4\u10DB\u10D3\u10D4\u10D2\u10D0\u10DB\u10D3\u10D4 ${t.next} \u10DB\u10DD\u10D2\u10D4\u10D1\u10D0`:"\u10E8\u10D0\u10D5\u10D8 \u10E5\u10D0\u10DB\u10D0\u10E0\u10D8",r+124*e,a+14*e,13.5,{b:0,max:i*.4}),a+=52*e);let o=Math.min(i*.42,300*e);for(let[l,c]of t.items)this.row(l,c,r,a,o,{r:l==="again"?t.note:"",off:l==="again"&&/ველოდებით|გავიდა/.test(t.note||"")}),a+=45*e;if(t.best&&this.pill("replay","\u10E1\u10D0\u10E3\u10D9\u10D4\u10D7\u10D4\u10E1\u10DD \u10DB\u10DD\u10DB\u10D4\u10DC\u10E2\u10D8",i-this.safe[1]-30*e,s-this.safe[2]-54*e,{a:"right",h:40,sz:15}),t.score){let l=i-this.safe[1]-30*e;this.text(`${t.score[0]}:${t.score[1]}`,l,s*.5,54,{a:"right",c:Lt.gold}),this.text("\u10E1\u10D0\u10D4\u10E0\u10D7\u10DD \u10D0\u10DC\u10D2\u10D0\u10E0\u10D8\u10E8\u10D8",l,s*.5+22*e,13,{a:"right",b:0,c:Lt.dim})}}replay(t){this.begin();let e=this.u,i=this.c,s=this.w,r=this.h,a=this.safe[3]+26*e,o=this.safe[0]+24*e,l=i.createLinearGradient(0,r*.72,0,r);if(l.addColorStop(0,"rgba(8,9,13,0)"),l.addColorStop(1,"rgba(8,9,13,.72)"),i.fillStyle=l,i.fillRect(0,r*.72,s,r*.28),i.fillStyle=Lt.red,i.fillRect(a,o-12*e,4*e,30*e),this.text(qi("\u10E1\u10D0\u10E3\u10D9\u10D4\u10D7\u10D4\u10E1\u10DD \u10DB\u10DD\u10DB\u10D4\u10DC\u10E2\u10D8"),a+13*e,o+3*e,17,{max:s*.5}),this.text(`${t.who}${t.n>1?`, ${t.n} \u10D3\u10D0\u10E0\u10E2\u10E7\u10DB\u10D0`:""}${t.p?", \u10DC\u10DD\u10D9\u10D0\u10E3\u10E2\u10D8":""}`,a+13*e,o+19*e,12.5,{b:0,c:Lt.gold,max:s*.5}),!t.over){this.text(qi("\u10DD\u10E0\u10D7\u10D0\u10D1\u10E0\u10EB\u10DD\u10DA\u10D0"),s-this.safe[1]-26*e,r-22*e,17,{a:"right",al:.9}),i.fillStyle="rgba(255,255,255,.22)",i.fillRect(a,r-24*e,s*.3,3*e),i.fillStyle=Lt.red,i.fillRect(a,r-24*e,s*.3*t.part,3*e),this.add("rskip",0,0,s,r);return}let c=r-this.safe[2]-58*e,h=a;t.can&&(h+=this.pill(t.file?"rsend":"rwait",t.file?"\u10DB\u10D4\u10D2\u10DD\u10D1\u10D0\u10E0\u10E1 \u10D2\u10D0\u10E3\u10D2\u10D6\u10D0\u10D5\u10DC\u10D4":"\u10D5\u10D8\u10D3\u10D4\u10DD \u10DB\u10D6\u10D0\u10D3\u10D3\u10D4\u10D1\u10D0",h,c,{h:42,sz:16,sel:t.file})+9*e),h+=this.pill("replay","\u10D7\u10D0\u10D5\u10D8\u10D3\u10D0\u10DC \u10DC\u10D0\u10EE\u10D5\u10D0",h,c,{h:42,sz:14})+9*e,this.pill("rback","\u10E3\u10D9\u10D0\u10DC",h,c,{h:42,sz:14})}head(t,e="back"){this.begin();let i=this.u,s=this.safe[3]+34*i;this.shade(0,this.w*.9,.9);let r=this.safe[0]+14*i,a=this.pill(e,"\u10E3\u10D9\u10D0\u10DC",s,r,{h:32,sz:13});return this.text(t,s+a+14*i,r+22*i,20,{max:this.w*.5}),[s,r+48*i]}net(){let t=this.u,[e]=this.head("\u10DD\u10DC\u10DA\u10D0\u10D8\u10DC \u10D1\u10E0\u10EB\u10DD\u10DA\u10D0"),i=Math.min(this.w*.56,400*t),s=Math.max(this.safe[0]+66*t,this.h*.5-84*t);this.row("mk","\u10DD\u10D7\u10D0\u10EE\u10D8\u10E1 \u10E8\u10D4\u10E5\u10DB\u10DC\u10D0",e,s,i,{h:52,sz:19,r:"\u10D9\u10DD\u10D3\u10E1 \u10DB\u10D8\u10D8\u10E6\u10D4\u10D1"}),s+=62*t,this.row("jn","\u10E8\u10D4\u10E1\u10D5\u10DA\u10D0 \u10D9\u10DD\u10D3\u10D8\u10D7",e,s,i,{h:52,sz:19,r:"\u10D9\u10DD\u10D3\u10D8 \u10D2\u10D0\u10E5\u10D5\u10E1"}),s+=76*t;for(let r of["\u10D4\u10E0\u10D7\u10D8 \u10E5\u10DB\u10DC\u10D8\u10E1 \u10DD\u10D7\u10D0\u10EE\u10E1 \u10D3\u10D0 \u10DB\u10D4\u10D2\u10DD\u10D1\u10D0\u10E0\u10E1 \u10EE\u10E3\u10D7\u10DC\u10D8\u10E8\u10DC\u10D0 \u10D9\u10DD\u10D3\u10E1 \u10D4\u10E3\u10D1\u10DC\u10D4\u10D1\u10D0,","\u10DB\u10D4\u10DD\u10E0\u10D4 \u10D0\u10DB \u10D9\u10DD\u10D3\u10D8\u10D7 \u10E8\u10D4\u10D3\u10D8\u10E1. \u10D7\u10D8\u10D7\u10DD \u10E2\u10D4\u10DA\u10D4\u10E4\u10DD\u10DC\u10D8 \u10D0\u10DC \u10D9\u10DD\u10DB\u10DE\u10D8\u10E3\u10E2\u10D4\u10E0\u10D8."])this.text(r,e,s,13,{b:0,c:Lt.dim,max:this.w-e-20*t}),s+=19*t}code(t){let e=this.u,i=this.c,[s,r]=this.head("\u10E9\u10D0\u10EC\u10D4\u10E0\u10D4 \u10D9\u10DD\u10D3\u10D8"),a=this.h-r-this.safe[2]-12*e,o=Math.min(56*e,(a-18*e)/4),l=Math.min(84*e,o*1.7),c=this.w-this.safe[1]-30*e-3*l-12*e,h=Math.min(48*e,(c-s-30*e-28*e)/5),u=r+a*.5-h*.7;for(let f=0;f<5;f++){let d=s+f*(h+7*e);i.fillStyle="rgba(12,14,20,.8)",this.rr(d,u,h,h*1.3,7*e),i.fill(),i.lineWidth=(f===t.length?2.4:1.4)*e,i.strokeStyle=f===t.length?Lt.red:"rgba(255,255,255,.25)",i.stroke(),t[f]&&this.text(t[f],d+h/2,u+h*.67,h/e*.72,{a:"center",v:"middle",sh:0})}this.text("\u10D9\u10DD\u10D3\u10D8 \u10DB\u10D4\u10D2\u10DD\u10D1\u10D0\u10E0\u10E1 \u10D0\u10E5\u10D5\u10E1",s,u+h*1.3+24*e,13,{b:0,c:Lt.dim,max:c-s-20*e}),["1","2","3","4","5","6","7","8","9","","0","x"].forEach((f,d)=>{f&&this.pill("d:"+f,f==="x"?"\u10EC\u10D0\u10E8\u10DA\u10D0":f,c+d%3*(l+6*e),r+(d/3|0)*(o+6*e),{w:l,h:o/e,sz:f==="x"?13:22})})}room(t){let e=this.u,i=this.c,s=this.w,r=this.h,[a,o]=this.head(t.host?"\u10E8\u10D4\u10DC\u10D8 \u10DD\u10D7\u10D0\u10EE\u10D8":"\u10DB\u10D4\u10D2\u10DD\u10D1\u10E0\u10D8\u10E1 \u10DD\u10D7\u10D0\u10EE\u10D8"),l=s-this.safe[1]-24*e;this.text(t.code.split("").join(" "),l,this.safe[0]+44*e,34,{a:"right",c:Lt.gold,max:s*.4}),this.text("\u10DD\u10D7\u10D0\u10EE\u10D8\u10E1 \u10D9\u10DD\u10D3\u10D8",l,this.safe[0]+62*e,11.5,{a:"right",b:0,c:Lt.dim});let c=r-this.safe[2]-54*e,h=Math.min(c-o-44*e,200*e),u=Math.min(h*.86,s*.24),f=54*e,d=(w,M,x)=>{if(i.save(),this.rr(w,o+8*e,u,h,9*e),i.clip(),i.fillStyle="#171a22",i.fillRect(w,o+8*e,u,h),M?.im){let R=M.im,L=Math.max(u/R.width,h/R.height);i.drawImage(R,w+(u-R.width*L)/2,o+8*e+(h-R.height*L)*.25,R.width*L,R.height*L)}let T=i.createLinearGradient(0,o+h*.5,0,o+h+8*e);T.addColorStop(0,"rgba(8,9,13,0)"),T.addColorStop(1,"rgba(8,9,13,.94)"),i.fillStyle=T,i.fillRect(w,o+8*e,u,h),i.restore();let C=x?t.rdy:M?.rdy;this.rr(w,o+8*e,u,h,9*e),i.lineWidth=(C?3:1.4)*e,i.strokeStyle=C?Lt.gold:"rgba(255,255,255,.2)",i.stroke(),this.text(x?"\u10E8\u10D4\u10DC":"\u10DB\u10D4\u10D2\u10DD\u10D1\u10D0\u10E0\u10D8",w+10*e,o+28*e,12,{b:0,c:Lt.dim}),M?(this.text(M.ge,w+10*e,o+h-20*e,18,{max:u-20*e}),this.text(C?"\u10DB\u10D6\u10D0\u10D3\u10D0\u10D0":M.st,w+10*e,o+h-3*e,11.5,{b:0,c:C?Lt.gold:Lt.dim,max:u-20*e})):this.text("?",w+u/2,o+8*e+h*.5,54,{a:"center",v:"middle",al:.3,sh:0})};d(a,t.me,1),d(a+u+f,t.foe,0),this.text(t.score?`${t.score[0]}:${t.score[1]}`:"vs",a+u+f/2,o+8*e+h*.5,t.score?21:17,{a:"center",v:"middle",c:Lt.paper});let m=a+2*u+f+24*e,_=o+h*.42,g=(t.bad||t.note).split(" "),v="";i.font=this.f(14.5,0);let b=[];for(let w of g)v&&i.measureText(v+" "+w).width>l-m?(b.push(v),v=w):v=v?v+" "+w:w;b.push(v);for(let w of b)this.text(w,m,_,14.5,{b:0,c:t.bad?Lt.red:Lt.paper}),_+=20*e;let y=a;t.bad||(y+=this.pill("rdy",t.rdy?"\u10DB\u10DD\u10D8\u10EA\u10D0\u10D3\u10D4":"\u10DB\u10D6\u10D0\u10D3 \u10D5\u10D0\u10E0",y,c,{h:42,sz:17,sel:!t.rdy,w:150*e})+9*e,y+=this.pill("hero","\u10D2\u10DB\u10D8\u10E0\u10D8\u10E1 \u10E8\u10D4\u10EA\u10D5\u10DA\u10D0",y,c,{h:42,sz:13.5})+9*e,t.host&&this.pill("place",`\u10D0\u10E0\u10D4\u10DC\u10D0: ${t.at||"\u10E8\u10D4\u10DB\u10D7\u10EE\u10D5\u10D4\u10D5\u10D8\u10D7\u10D8"}`,y,c,{h:42,sz:13.5}))}leave(){let t=this.u,e=this.c,i=this.w,s=this.h;this.btn=[],e.fillStyle="rgba(8,9,13,.55)",e.fillRect(0,0,i,s);let r=Math.min(i*.5,320*t),a=i/2-r/2,o=s*.5-62*t;this.text("\u10D1\u10E0\u10EB\u10DD\u10DA\u10D0 \u10D2\u10E0\u10EB\u10D4\u10DA\u10D3\u10D4\u10D1\u10D0",i/2,o,18,{a:"center"}),o+=16*t,this.row("stay","\u10D3\u10D0\u10D1\u10E0\u10E3\u10DC\u10D4\u10D1\u10D0",a,o,r),o+=45*t,this.row("nquit","\u10D1\u10E0\u10EB\u10DD\u10DA\u10D8\u10E1 \u10D3\u10D0\u10E2\u10DD\u10D5\u10D4\u10D1\u10D0",a,o,r)}bar(t,e,i,s,r,a,o,l,c){let h=this.c,u=this.u,f=_t(t),d=t?-1:1,m=Math.max(0,e[f+S.hp]/e[f+S.max]),_=this.dmg[t];h.fillStyle="rgba(9,10,15,.74)",this.slant(i-3*u,s-3*u,r+6*u,a+6*u,d*.35),h.fill();let p=(k,O)=>{if(k<=0)return;h.fillStyle=O;let D=r*k;this.slant(t?i:i+r-D,s,D,a,d*.35),h.fill()};p(_,"#f3e6c8");let g=h.createLinearGradient(0,s,0,s+a),v=m<.25;g.addColorStop(0,v?"#ff7a5a":"#ffffff"),g.addColorStop(.5,v?Lt.red:"#e9e4d8"),g.addColorStop(1,v?"#8e1216":"#b8b2a4"),p(m,g);let b=s+a+7*u,y=r*.62,w=5.5*u,M=e[f+S.meter]/ci,x=M>=1;h.fillStyle="rgba(9,10,15,.7)";let T=t?i+r-y-12*u:i+12*u;if(this.slant(T-1.5*u,b-1.5*u,y+3*u,w+3*u,d*.35),h.fill(),M>0){h.fillStyle=x?Lt.gold:Lt.blue;let k=y*M;this.slant(t?T+y-k:T,b,k,w,d*.35),h.fill()}let C=t?i+r-6*u:i+6*u,R=t?"right":"left",L=this.text(o,C,b+24*u,15,{a:R,max:r*.5});l?this.belt(t?C-L-46*u:C+L+10*u,b+13*u,36*u,l,.5):this.text(this.sty[t]||"",t?C-L-9*u:C+L+9*u,b+23.5*u,11,{a:R,b:0,c:Lt.dim,max:r*.3}),x&&this.text("\u10E1\u10E3\u10DE\u10D4\u10E0\u10D8 \u10DB\u10D6\u10D0\u10D3\u10D0\u10D0",t?T-8*u:T+y+8*u,b+6.5*u,11.5,{a:t?"right":"left",c:Lt.gold,max:r*.3});for(let k=0;k<e[B.need];k++){let O=t?i-4*u+k*15*u+8*u:i+r+4*u-k*15*u-8*u;h.beginPath(),h.arc(O,b+17*u,4.6*u,0,7),h.fillStyle=k<c?Lt.red:"rgba(9,10,15,.6)",h.fill(),h.lineWidth=1.4*u,h.strokeStyle="rgba(255,255,255,.65)",h.stroke()}}hud(t,e){this.sty=[e.s0,e.s1],this.xName=e.x;let i=this.u,s=this.w,r=this.h,a=this.c,o=this.safe[3],l=this.safe[1];for(let p=0;p<2;p++){let g=Math.max(0,t[_t(p)+S.hp]/t[_t(p)+S.max]);g>this.dmg[p]?this.dmg[p]=g:!t[_t(1-p)+S.combo]&&t[_t(p)+S.st]!==J.HIT&&(this.dmg[p]=Math.max(g,this.dmg[p]-e.dt*.8))}let c=t[B.cine]<=0&&t[B.ph]!==we.OVER&&!(t[B.ph]===we.END&&t[B.pt]>62&&t[B.last]>=0)&&!(t[B.ph]===we.INTRO&&t[B.round]===0&&t[B.pt]<118),h=t[_t(1)+S.combo],u=t[_t(0)+S.combo];h>1?this.cb={n:h,i:0,t:1.2,d:t[_t(1)+S.cdmg]}:u>1?this.cb={n:u,i:1,t:1.2,d:t[_t(0)+S.cdmg]}:this.cb&&(this.cb.t-=e.dt)<0&&(this.cb=null);let f=this.pop;f&&(f.t-=e.dt,f.t<=0&&(this.pop=null));let d=t[B.ph]===we.INTRO&&t[B.round]===0&&t[B.pt]<118?t[B.pt]<62?1:2:0,m=Math.ceil(t[B.timer]/60),_=[c,d,this.pop?this.pop.s+(this.pop.t>this.pop.T-.12?Math.round(this.pop.t*60):this.pop.t<.2?Math.round(this.pop.t*60):""):"",this.cb?this.cb.n+"/"+this.cb.i+Math.round(this.cb.d):"",m,...[0,1].flatMap(p=>[t[_t(p)+S.hp].toFixed(0),t[_t(p)+S.meter]/8|0,this.dmg[p]*300|0]),t[B.w0],t[B.w1],e.tr?JSON.stringify(e.tr):"",e.wait?1:0,this.touch,this.touch?JSON.stringify(this.press):"",e.hint].join("|");if(_!==this.key){if(this.key=_,this.begin(),d){let p=d-1,g=o+40*i,v=r*.8,b=p?e.n1:e.n0;a.fillStyle="rgba(9,10,15,.78)",this.slant(g-30*i,v-38*i,Math.min(s*.5,330*i),62*i,.2),a.fill(),a.fillStyle=Lt.red,this.slant(g-36*i,v-38*i,6*i,62*i,.2),a.fill(),this.text(qi(b),g,v-4*i,28,{max:s*.3});{let y=p?e.b1:e.b0;y&&this.belt(g+2*i,v+7*i,60*i,y,.6)}this.text(p?e.s1:e.s0,(p?e.b1:e.b0)?g+74*i:g+2*i,v+14*i,12.5,{b:0,c:Lt.dim,max:s*.32})}if(c){let p=Math.min((s-o-l)*.5-54*i,470*i),g=13*i,v=16*i+this.safe[0],b=s/2;if(e.tr?this.train(t,{...e.tr,H:e.H}):(this.bar(0,t,b-38*i-p,v,p,g,e.n0,e.b0,t[B.w0]),this.bar(1,t,b+38*i,v,p,g,e.n1,e.b1,t[B.w1]),a.fillStyle="rgba(9,10,15,.78)",this.rr(b-25*i,v-8*i,50*i,34*i,6*i),a.fill(),this.text(String(m),b,v+10*i,23,{a:"center",v:"middle",sh:0,c:m<=10?Lt.red:Lt.paper})),!e.nopause){let y=s/2,w=(e.tr?30*i:60*i)+this.safe[0],M=e.tr?s-l-34*i:y;this.add("pause",M-24*i,w-18*i,48*i,36*i),a.fillStyle="rgba(9,10,15,.6)",this.rr(M-15*i,w-11*i,30*i,22*i,5*i),a.fill(),a.fillStyle=Lt.paper,a.fillRect(M-5.5*i,w-5.5*i,3.6*i,11*i),a.fillRect(M+2*i,w-5.5*i,3.6*i,11*i)}if(this.cb){let y=this.cb,w=y.i?s-l-34*i:o+34*i,M=r*.4,x=y.i?"right":"left";if(this.touch){let C=this.layout(),R=Math.max(.9,i),L=(y.i?C.S[1]-C.S[2]:this.stick[1]-this.stick[2])-30*i;L<96*i?(M=96*i,w=y.i?C.X[0]-C.X[2]-16*R:this.stick[0]+this.stick[2]+16*R):M=Math.min(M,L)}let T=this.text(String(y.n),w,M,46,{a:x,c:Lt.paper});this.text("\u10D3\u10D0\u10E0\u10E2\u10E7\u10DB\u10D0",y.i?w-T-8*i:w+T+8*i,M,17,{a:x}),this.text(`\u10D6\u10D8\u10D0\u10DC\u10D8 ${Math.round(y.d)}`,w,M+20*i,13,{a:x,b:0,c:Lt.gold})}e.wait&&this.text("\u10D5\u10D4\u10DA\u10DD\u10D3\u10D4\u10D1\u10D8\u10D7 \u10DB\u10D4\u10E2\u10DD\u10E5\u10D4\u10E1",s/2,96*i+this.safe[0],14,{a:"center",c:Lt.gold}),e.hint&&!this.touch&&this.text(e.hint,s/2,r-18*i,13,{a:"center",b:0,max:s*.94}),this.touch&&this.controls(t)}if(this.pop){let p=this.pop,g=Math.min(1,(p.T-p.t)/.1),v=1+(1-g)*.5,b=Math.min(1,p.t/.2),y=r*(d?.17:.4);a.save(),a.globalAlpha=b*g,a.translate(s/2,y),a.scale(v,v);let w=p.sz||52;a.font=this.f(w);let M=Math.min(s*.9,a.measureText(p.s).width+90*i),x=w*1.35*i,T=a.createLinearGradient(-M/2,0,M/2,0);T.addColorStop(0,"rgba(217,37,43,0)"),T.addColorStop(.15,"rgba(217,37,43,.92)"),T.addColorStop(.85,"rgba(217,37,43,.92)"),T.addColorStop(1,"rgba(217,37,43,0)"),a.fillStyle=T,this.slant(-M/2,-x/2,M,x,.15),a.fill(),a.restore(),this.text(p.s,s/2,y+1*i,w*v,{a:"center",v:"middle",al:b*g,max:s*.8})}}}keys(t,e,i,s={}){let r=this.u,a=this.c,o=s.z||1,l=13*r*o,c={\u10DB:Lt.blue,\u10E1:Lt.gold},h=e;return t.split(" ").forEach((u,f)=>{let d=s.n>f,m=u.at(-1);u.length>1&&(s.dry||(a.save(),a.translate(h+8*r*o,i),a.scale(o,o),this.arrow({"\u2192":"r","\u2190":"l","\u2191":"u","\u2193":"d"}[u[0]],0,0,d?Lt.red:Lt.paper),a.restore()),h+=19*r*o),s.dry||(a.beginPath(),a.arc(h+l,i,l,0,7),a.fillStyle=d?Lt.red:"rgba(12,14,20,.9)",a.fill(),a.lineWidth=1.6*r*o,a.strokeStyle=d?Lt.paper:c[m]||"rgba(255,255,255,.45)",a.stroke(),this.text(m,h+l,i+1*r*o,14*o,{a:"center",v:"middle",sh:0})),h+=l*2+(s.gap||8)*r*o}),h-e}train(t,e){let i=this.u,s=this.c,r=this.w,a=this.safe[3]+22*i,o=e.H.combos,l=o[e.k],c=o.filter(g=>ia(g)===ia(l)),h=c.indexOf(l)+1,u=Math.min(r*.62,470*i);s.fillStyle="rgba(9,10,15,.72)",this.rr(a-8*i,10*i+this.safe[0],u,70*i,8*i),s.fill();let f=this.safe[0]+10*i,d=this.text(`${zd[ia(l)]} ${h}/${c.length}`,a+4*i,f+15*i,11.5,{b:0,c:Lt.gold,max:u*.5});this.text(l.ge,a+4*i,f+33*i,16,{max:u*.72}),e.done&&this.text("\u10E8\u10D4\u10E1\u10E0\u10E3\u10DA\u10D4\u10D1\u10E3\u10DA\u10D8\u10D0",a+u-20*i,f+17*i,12,{a:"right",c:Lt.gold,max:u*.3});let m=a+4*i+this.keys(l.keys,a+4*i,f+52*i,{n:e.n});this.text(e.now||"",m+6*i,f+52*i,12.5,{v:"middle",b:0,c:Lt.dim,max:a+u-m-24*i});let _=f+80*i,p=a-8*i;p+=this.pill("tprev","\u2039",p,_,{w:36*i,h:30,sz:18})+6*i,p+=this.pill("tnext","\u203A",p,_,{w:36*i,h:30,sz:18})+6*i,p+=this.pill("list","\u10E7\u10D5\u10D4\u10DA\u10D0 \u10D9\u10DD\u10DB\u10D1\u10DD",p,_,{h:30,sz:12.5})+6*i,this.pill("dummy",`\u10DB\u10D4\u10E2\u10DD\u10E5\u10D4: ${["\u10D3\u10D2\u10D0\u10E1","\u10D8\u10EA\u10D0\u10D5\u10E1","\u10D4\u10E1\u10EE\u10DB\u10D8\u10E1"][e.dummy]}`,p,_,{h:30,sz:12.5})}list(t){this.begin();let e=this.c,i=this.u,s=this.w,r=this.h,a=this.safe[3]+16*i,o=s-this.safe[1]-16*i;e.fillStyle="rgba(8,9,13,.88)",e.fillRect(0,0,s,r),this.pill("lback","\u10E3\u10D9\u10D0\u10DC",a,10*i,{h:30,sz:13}),this.text(`\u10D9\u10DD\u10DB\u10D1\u10DD\u10D4\u10D1\u10D8, ${t.H.style}`,a+84*i,31*i,18,{max:s*.4}),this.text(`${t.done.length}/${t.H.combos.length} \u10E8\u10D4\u10E1\u10E0\u10E3\u10DA\u10D4\u10D1\u10E3\u10DA\u10D8\u10D0`,o,31*i,13,{a:"right",b:0,c:Lt.gold});let l=(o-a-24*i)/3,c=this.safe[0]+50*i,h=Math.max(...[0,1,2].map(d=>t.H.combos.filter(m=>ia(m)===d).length)),u=Math.min(33*i,(r-c-26*i-this.safe[2])/h),f=Math.min(.74,u/(30*i));[0,1,2].forEach(d=>{let m=a+d*(l+12*i),_=c+4*i;this.text(zd[d],m+2*i,_+8*i,14,{c:Lt.gold,max:l}),_+=17*i,t.H.combos.forEach((p,g)=>{if(ia(p)!==d)return;let v=this.add("cb:"+g,m,_,l,u-2*i),b=this.focus===v,y=t.k===g,w=t.done.includes(p.id);e.fillStyle=y?"rgba(217,37,43,.75)":b?"rgba(70,76,92,.92)":"rgba(24,27,36,.86)",this.rr(m,_,l,u-2*i,4*i),e.fill();let M=this.keys(p.keys,0,0,{z:f,gap:4,dry:1});this.keys(p.keys,m+l-M-1*i,_+u*.5-1*i,{z:f,gap:4}),w&&(e.beginPath(),e.arc(m+8*i,_+u*.5-1*i,2.6*i,0,7),e.fillStyle=Lt.gold,e.fill()),this.text(p.ge,m+15*i,_+u*.5-1*i,Math.min(12.5,u/i*.46),{v:"middle",b:0,sh:0,max:l-M-22*i}),_+=u})})}layout(){let t=Math.max(.9,this.u),e=this.w-this.safe[1],i=this.h-this.safe[2];return this.pads={P:[e-138*t,i-66*t,37*t],Q:[e-58*t,i-96*t,37*t],G:[e-218*t,i-50*t,32*t],X:[e-142*t,i-146*t,27*t],S:[e-62*t,i-182*t,32*t]},this.stick=[this.safe[3]+92*t,i-88*t,58*t],this.pads}controls(t){let e=this.layout(),i=this.c,s=Math.max(.9,this.u),r=this.press,[a,o,l]=r.j?[r.jx0,r.jy0,this.stick[2]]:this.stick;i.beginPath(),i.arc(a,o,l,0,7),i.fillStyle="rgba(10,12,18,.30)",i.fill(),i.lineWidth=2*s,i.strokeStyle="rgba(255,255,255,.38)",i.stroke();let c=a+(r.jx||0)*l*.75,h=o+(r.jy||0)*l*.75;i.beginPath(),i.arc(c,h,l*.44,0,7),i.fillStyle="rgba(244,240,231,.62)",i.fill();let u=t[_t(0)+S.meter]/ci;for(let f in e){let[d,m,_]=e[f],p=r[f],g=f==="S";i.beginPath(),i.arc(d,m,_,0,7),i.fillStyle=p?"rgba(217,37,43,.9)":g&&u>=1?"rgba(240,185,60,.92)":"rgba(10,12,18,.46)",i.fill(),i.lineWidth=2*s,i.strokeStyle="rgba(255,255,255,.45)",i.stroke(),g&&u<1&&u>0&&(i.beginPath(),i.arc(d,m,_,-Math.PI/2,-Math.PI/2+u*Math.PI*2),i.strokeStyle=Lt.gold,i.lineWidth=4*s,i.stroke());let v=this.u;this.u=s,this.text(f==="X"?this.xName||Gd.X:Gd[f],d,m+1*s,f==="P"||f==="Q"?14.5:11.5,{a:"center",v:"middle",sh:0,c:g&&u>=1?Lt.ink:Lt.paper,max:_*1.75}),this.u=v}}say(t,e=1,i){this.pop={s:qi(t),t:e,T:e,sz:i}}};var Vd={f:ut.F,b:ut.K,u:ut.U,d:ut.D},Wd={P:ut.P,K:ut.Q,X:ut.P|ut.Q},Rl=class{constructor(t,e,i=1){this.i=t,this.l=e,this.s=i>>>0||1,this.plan=[],this.wait=20,this.mv=0,this.mvT=0,this.gd=0,this.seen=0}r(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t>>>0,this.s/4294967296}think(t){if(t[B.ph]!==we.FIGHT)return this.plan.length=0,0;let e=_t(this.i),i=_t(1-this.i),s=this.l,r=t[i+S.x]-t[e+S.x],a=t[i+S.z]-t[e+S.z],o=Math.sqrt(r*r+a*a),l=t[i+S.st],c=t[e+S.st],h=0;if(l===J.ATK&&t[i+S.t]===Math.round(12-7*s)&&o<1.9){let u=this.r();u<.18+.62*s?this.gd=22+this.r()*10:u<.3+.62*s&&(this.mv=this.r()<.5?ut.U:ut.D,this.mvT=18)}if(c===J.HELD)return t[e+S.t]===2&&(this.free=this.r()<.1+.45*s),this.free&&t[e+S.t]===Math.round(14-7*s)?ut.P:0;if(c===J.THROW)return 0;if(this.gd>0)return this.gd--,this.plan.length=0,ut.G;if(this.plan.length){let u=this.plan[0];return--u[1]<=0&&this.plan.shift(),u[0]}if(c===J.ATK){let u=Le[t[e+S.h]],f=u.M[t[e+S.mv]],d=t[e+S.cn];if(t[e+S.hit]&&t[e+S.t]===f.s+3&&this.r()<(.25+.65*s)*(1-.07*(d-1))){if(t[e+S.meter]>=ci&&this.r()<.5*s)return ut.S;if(d>=(s<.35?2:s<.6?3:5))return 0;let m=Object.keys(f.ch).filter(_=>!(t[e+S.used]>>u.MI[f.ch[_]]&1)&&(_.length===1||this.r()<s*1.15));if(m.length){let _=m[Math.floor(this.r()*m.length)];return Wd[_[0]]|(Vd[_[1]]||0)}}return 0}if(this.wait>0&&this.wait--,this.mvT>0)this.mvT--,h=this.mv;else if(o>1.9)h=ut.F;else if(o>1.55)h=this.r()<.6?ut.F:ut.U;else{let u=this.r();this.mv=u<.22?ut.F:u<.4?ut.K:u<.62?ut.U:u<.84?ut.D:0,this.mvT=14+this.r()*26}if(this.wait<=0&&(c===J.IDLE||c===J.WALK||c===J.DASH)){this.wait=(16+this.r()*52)*(1.35-s*.9);let u=this.r(),f=l===J.ATK&&t[i+S.t]>18?1:0;if(t[e+S.meter]>=ci&&o<1.9&&(f||u<.35))return this.plan.push([ut.S,3]),ut.S;let d=Le[t[e+S.h]].grab;if(d&&o<1.12&&this.r()<(l===J.BLOCK||t[i+S.gT]>0?.55:.22)+.1*s)return this.plan.push([Wd[d[0]]|(Vd[d[1]]||0),3]),this.plan[0][0];if(o<1.05){let m=u<.3?ut.P:u<.5?ut.P|ut.D:u<.68?ut.P|ut.Q:u<.85?ut.Q|ut.D:ut.Q;this.plan.push([m,3])}else if(o<1.42){let m=u<.25?ut.P:u<.42?ut.Q|ut.D:u<.6?ut.Q:u<.72?ut.P|ut.U:u<.82?ut.Q|ut.F:u<.92?ut.Q|ut.U:ut.Q|ut.K;this.plan.push([m,3])}else if(o<2.3){let m=u<.35?ut.P|ut.F:u<.6?ut.Q|ut.F:u<.78?ut.Q|ut.K:0;m&&this.plan.push([m,3])}}return h}};var ts=[["rati","\u10E0\u10D0\u10E2\u10D8","\u10D9\u10D8\u10DD\u10D9\u10E3\u10E8\u10D8\u10DC\u10D8"],["niran","\u10DC\u10D8\u10E0\u10D0\u10DC\u10D8","\u10DB\u10E3\u10D0\u10D8 \u10E2\u10D0\u10D8"],["hana","\u10F0\u10D0\u10DC\u10D0","\u10E2\u10D0\u10D4\u10D9\u10D5\u10D0\u10DC\u10D3\u10DD"],["roko","\u10E0\u10DD\u10D9\u10DD","\u10E5\u10E3\u10E9\u10D8\u10E1 \u10D1\u10E0\u10EB\u10DD\u10DA\u10D0"],["vei","\u10D5\u10D4\u10D8","\u10D9\u10E3\u10DC\u10D2-\u10E4\u10E3"],["kaio","\u10D9\u10D0\u10D8\u10DD","\u10D9\u10D0\u10DE\u10DD\u10D4\u10E0\u10D0"],["taiga","\u10E2\u10D0\u10D8\u10D2\u10D0","\u10E1\u10E3\u10DB\u10DD"],["beka","\u10D1\u10D4\u10E5\u10D0","\u10E5\u10D0\u10E0\u10D7\u10E3\u10DA\u10D8 \u10ED\u10D8\u10D3\u10D0\u10DD\u10D1\u10D0"],["arseni","\u10D0\u10E0\u10E1\u10D4\u10DC\u10D8","\u10E1\u10D0\u10DB\u10D1\u10DD"]].map(([n,t,e])=>{let i=Le.find(s=>s.key===n);return{key:n,ge:i?.ge||t,style:i?.style||e,ready:!!i}}),Pn=[{id:"luka",pack:"luka",ge:"\u10DA\u10E3\u10D9\u10D0",belt:"blue",lvl:.22,hp:140,dmg:.8,line:"\u10D0\u10EE\u10D0\u10DA\u10D1\u10D4\u10D3\u10D0\u10D0, \u10DB\u10D0\u10D2\u10E0\u10D0\u10DB \u10D0\u10E0 \u10E9\u10D4\u10E0\u10D3\u10D4\u10D1\u10D0."},{id:"sandro",pack:"sandro",ge:"\u10E1\u10D0\u10DC\u10D3\u10E0\u10DD",belt:"yellow",lvl:.4,hp:160,dmg:.9,line:"\u10DB\u10D0\u10E6\u10D0\u10DA\u10D8\u10D0 \u10D3\u10D0 \u10E8\u10DD\u10E0\u10D8\u10D3\u10D0\u10DC \u10E3\u10E0\u10E2\u10E7\u10D0\u10DB\u10E1."},{id:"gela",pack:"gela",ge:"\u10D2\u10D4\u10DA\u10D0",belt:"green",lvl:.56,hp:200,dmg:1,line:"\u10DB\u10EB\u10D8\u10DB\u10D4 \u10EC\u10DD\u10DC\u10D0. \u10D4\u10E0\u10D7\u10D8 \u10D3\u10D0\u10E0\u10E2\u10E7\u10DB\u10D0\u10EA \u10D4\u10E7\u10DD\u10E4\u10D0."},{id:"irakli",pack:"irakli",ge:"\u10D8\u10E0\u10D0\u10D9\u10DA\u10D8",belt:"brown",lvl:.74,hp:175,dmg:1.05,line:"\u10E1\u10EC\u10E0\u10D0\u10E4\u10D8\u10D0 \u10D3\u10D0 \u10D1\u10DA\u10DD\u10D9\u10E1 \u10D8\u10E8\u10D5\u10D8\u10D0\u10D7\u10D0\u10D3 \u10EE\u10E1\u10DC\u10D8\u10E1."},{id:"daviti",pack:"daviti",ge:"\u10D3\u10D0\u10D5\u10D8\u10D7\u10D8",belt:"black",lvl:.92,hp:190,dmg:1.12,line:"\u10E2\u10D0\u10E2\u10D0\u10DB\u10D8\u10E1 \u10EB\u10D5\u10D4\u10DA\u10D8 \u10DD\u10E1\u10E2\u10D0\u10E2\u10D8."}],Rx=["\u10DE\u10D8\u10E0\u10D5\u10D4\u10DA\u10D8 \u10EC\u10E0\u10D4","\u10DB\u10D4\u10DD\u10E0\u10D4 \u10EC\u10E0\u10D4","\u10DB\u10D4\u10E1\u10D0\u10DB\u10D4 \u10EC\u10E0\u10D4","\u10DB\u10D4\u10DD\u10D7\u10EE\u10D4 \u10EC\u10E0\u10D4","\u10DB\u10D4\u10EE\u10E3\u10D7\u10D4 \u10EC\u10E0\u10D4","\u10DB\u10D4\u10D4\u10E5\u10D5\u10E1\u10D4 \u10EC\u10E0\u10D4","\u10DB\u10D4\u10E8\u10D5\u10D8\u10D3\u10D4 \u10EC\u10E0\u10D4","\u10DB\u10D4\u10E0\u10D5\u10D4 \u10EC\u10E0\u10D4","\u10DB\u10D4\u10EA\u10EE\u10E0\u10D4 \u10EC\u10E0\u10D4","\u10DB\u10D4\u10D0\u10D7\u10D4 \u10EC\u10E0\u10D4","\u10DB\u10D4\u10D7\u10D4\u10E0\u10D7\u10DB\u10D4\u10E2\u10D4 \u10EC\u10E0\u10D4"];function Xd(n){let t=ts.filter(r=>r.ready&&r.key!==n&&r.key!=="rati").map(r=>Le.find(a=>a.key===r.key)),e=[Pn[2],...t.map(r=>({id:"h:"+r.key,hero:r.key,pack:r.pack,ge:r.ge,style:r.style,line:r.line||"",hp:r.hp,dmg:1})),Pn[3]];e.forEach((r,a)=>{r.hero&&(r.lvl=.5+.36*(a/e.length),r.dmg=.92+.14*(a/e.length))});let i=[Pn[0],Pn[1],...e,Pn[4]],s=i.length;return i.map((r,a)=>({...r,title:a===s-1?"\u10E4\u10D8\u10DC\u10D0\u10DA\u10D8":a===s-2?"\u10DC\u10D0\u10EE\u10D4\u10D5\u10D0\u10E0\u10E4\u10D8\u10DC\u10D0\u10DA\u10D8":a===s-3&&s>5?"\u10DB\u10D4\u10DD\u10D7\u10EE\u10D4\u10D3\u10E4\u10D8\u10DC\u10D0\u10DA\u10D8":Rx[a]}))}var Uh=new TextEncoder,Cx=new TextDecoder,Il=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>n.toString(16).padStart(2,"0")).join(""),Kd=()=>String(1e4+crypto.getRandomValues(new Uint32Array(1))[0]%9e4);async function Px(n){if(typeof claude>"u"||!claude.use)return null;let t=await Promise.race([claude.use("room"),new Promise(l=>setTimeout(()=>l(null),2e4))]);if(!t)return null;let e=await t.join("orta-"+n),i=Il(),s=()=>{},r=new Map,a=e.onPeers(l=>{for(let c of l.peers){if(c.sameTab)continue;let h=c.presence;h&&typeof h.i=="string"&&typeof h.s=="string"&&r.get(h.i)!==h.s&&(r.size>50&&r.clear(),r.set(h.i,h.s),s(h.i,h.s))}},()=>{o.dead=!0}),o={me:i,gap:40,put(l){e.presence({i,s:l}).catch(()=>{})},on(l){s=l},close(){a(),e.leave().catch(()=>{})}};return o}var Ix=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],Cl=n=>{let t=Uh.encode(n);return[t.length>>8,t.length&255,...t]},Nh=(n,t)=>{let e=[n],i=t.length;do{let r=i%128;i=i>>7,i&&(r|=128),e.push(r)}while(i);let s=new Uint8Array(e.length+t.length);return s.set(e),s.set(t,e.length),s},Fh=class{constructor(t,e,i){this.url=t,this.t=e,this.cb=i,this.ok=!1,this.tries=0,this.open()}open(){if(this.off)return;let t;try{t=this.w=new WebSocket(this.url,"mqtt")}catch{return}t.binaryType="arraybuffer";let e=new Uint8Array(0);t.onopen=()=>t.send(Nh(16,[...Cl("MQTT"),4,2,0,30,...Cl("ob"+Il())])),t.onmessage=i=>{let s=new Uint8Array(i.data),r=new Uint8Array(e.length+s.length);for(r.set(e),r.set(s,e.length),e=r;;){if(e.length<2)return;let a=0,o=1,l=1,c;do{if(o>=e.length)return;c=e[o++],a+=(c&127)*l,l*=128}while(c&128&&o<5);if(e.length<o+a)return;this.got(e[0],e.subarray(o,o+a)),e=e.slice(o+a)}},t.onclose=()=>{this.ok=!1,clearInterval(this.ping),!this.off&&this.tries++<8&&setTimeout(()=>this.open(),1e3+this.tries*1500)},t.onerror=()=>{}}got(t,e){let i=t>>4;if(i===2){if(e[1])return;this.w.send(Nh(130,[0,1,...Cl(this.t),0])),this.ping=setInterval(()=>{this.w.readyState===1&&this.w.send(new Uint8Array([192,0]))},2e4)}else if(i===9)this.ok=!0,this.tries=0;else if(i===3){let s=e[0]<<8|e[1];this.cb(e.slice(2+s))}}send(t){this.ok&&this.w.readyState===1&&this.w.bufferedAmount<2e4&&this.w.send(Nh(48,[...Cl(this.t),...t]))}close(){this.off=!0,clearInterval(this.ping);try{this.w.close()}catch{}}};async function Lx(n,t=Ix){let e=new Uint8Array(await crypto.subtle.digest("SHA-256",Uh.encode("ortabrdzola/1/"+n))),i=await crypto.subtle.importKey("raw",e.slice(0,16),"AES-GCM",!1,["encrypt","decrypt"]),s="ob1/"+[...e.slice(16,26)].map(u=>u.toString(16).padStart(2,"0")).join(""),r=Il(),a=()=>{},o=0,l=new Map,c=async u=>{try{let f=JSON.parse(Cx.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:u.slice(0,12)},i,u.slice(12))));if(f[0]===r||f[1]<=(l.get(f[0])||0))return;l.set(f[0],f[1]),a(f[0],f[2])}catch{}},h=t.map(u=>new Fh(u,s,c));return{me:r,gap:50,ice:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"],get ready(){return h.some(u=>u.ok)},async put(u){let f=crypto.getRandomValues(new Uint8Array(12)),d=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:f},i,Uh.encode(JSON.stringify([r,Date.now()*8+(o++&7),u])))),m=new Uint8Array(12+d.length);m.set(f),m.set(d,12);let _=0;for(let p of h)p.ok&&_<2&&(p.send(m),_++)},on(u){a=u},close(){h.forEach(u=>u.close())}}}var Yd=async n=>await Px(n).catch(()=>null)||(typeof WebSocket>"u"||typeof claude<"u"?null:Lx(n)),qd=n=>n.split(`\r
`).filter(t=>!/^a=candidate/.test(t)||/ udp /i.test(t)).slice(0,60).join(`\r
`),Pl=class{constructor(t,e,{rtc:i=globalThis.RTCPeerConnection,now:s=()=>performance.now()}={}){this.b=t,this.host=e,this.now=s,this.RTC=i,this.mine={},this.peer=null,this.pid=null,this.pk="",this.seq=0,this.heard=0,this.lastPut=-1e9,this.onpkt=()=>{},this.dc=null,this.sig=null,this.full=!1,t.on((r,a)=>this.got(r,a))}say(t){Object.assign(this.mine,t),this.dirty=!0}got(t,e,i){let s,r=e.indexOf("|");try{s=JSON.parse(e.slice(0,r))}catch{return}if(s.v!==1){this.pid||(this.old=!0);return}if(s.w===this.host)return;if(this.pid){if(t!==this.pid)if(this.now()-this.heard>9e3&&!(s.to&&s.to!==this.b.me))this.pid=t,this.drop();else return}else{if(s.to&&s.to!==this.b.me)return;this.pid=t}if(s.to&&s.to!==this.b.me){this.host||(this.full=!0);return}if(s.n<(this.pn||0)&&this.pn-s.n<1e6)return;if(this.pn=s.n,this.full=!1,s.bye){this.left=!0,this.drop(),this.pid=null;return}this.left=!1,this.heard=this.now(),i&&(this.dAt=this.heard),this.peer=s,s.g&&!i&&this.signal(s.g);let a=e.slice(r+1);a&&this.onpkt(a)}get here(){return!!this.peer&&this.now()-this.heard<2500}get gone(){return!!this.peer&&this.now()-this.heard>14e3}get open(){return this.dc?.readyState==="open"}get direct(){return this.open&&this.now()-this.dAt<900}text(){return JSON.stringify({...this.mine,v:1,w:this.host,to:this.pid||0,n:++this.seq,g:this.direct||this.ans||!this.sig||this.now()-this.sigT>2e4?void 0:this.sig})+"|"+this.pk}pump(t){t!==void 0&&(this.pk=t);let e=this.now(),i=this.pk?this.direct?14:this.b.gap:this.dirty?60:260;if(e-this.lastPut<i)return;this.lastPut=e,this.dirty=!1;let s=this.text();if(this.open&&this.dc.bufferedAmount<3e4)try{this.dc.send(s)}catch{}(!this.direct||e-(this.lastB||0)>2e3)&&(this.lastB=e,this.b.put(s)),this.host&&this.peer&&!this.pc&&this.RTC&&this.call()}make(){let t=this.pc=new this.RTC({iceServers:this.b.ice?[{urls:this.b.ice}]:[]});return t.onconnectionstatechange=()=>{t===this.pc&&/failed|closed/.test(t.connectionState)&&(this.dc=null)},t}wire(t){t.onmessage=e=>{typeof e.data=="string"&&this.pid&&this.got(this.pid,e.data,1)},t.onopen=()=>{this.dc=t,this.dAt=this.now()},t.onclose=()=>{this.dc===t&&(this.dc=null)}}async full_(t){return t.iceGatheringState!=="complete"&&await new Promise(e=>{let i=setTimeout(e,2500);t.addEventListener("icegatheringstatechange",()=>{t.iceGatheringState==="complete"&&(clearTimeout(i),e())})}),t.localDescription.sdp}async call(){try{let t=this.make();this.wire(t.createDataChannel("b",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer());let e=Il();this.oid=e;let i=await this.full_(t);this.pc===t&&(this.sig={o:qd(i),id:e},this.sigT=this.now())}catch{this.pc=this.pc||{}}}async signal(t){try{if(t.o&&!this.host&&this.RTC&&this.gid!==t.id){this.gid=t.id,this.pc?.close?.();let e=this.make();e.ondatachannel=s=>this.wire(s.channel),await e.setRemoteDescription({type:"offer",sdp:t.o}),await e.setLocalDescription(await e.createAnswer());let i=await this.full_(e);this.pc===e&&(this.sig={a:qd(i),id:t.id},this.sigT=this.now())}else t.a&&this.host&&t.id===this.oid&&!this.ans&&(this.ans=1,await this.pc.setRemoteDescription({type:"answer",sdp:t.a}))}catch{}}drop(){try{this.pc?.close?.()}catch{}this.pc=null,this.dc=null,this.sig=null,this.ans=0,this.gid=null,this.peer=null,this.pn=0}close(){this.mine={bye:1},this.pk="";let t=this.text();try{this.b.put(t),this.open&&this.dc.send(t)}catch{}setTimeout(()=>{this.drop(),this.b.close()},250)}};var Ke=256,Dx=[...Array(256)].map((n,t)=>t.toString(16).padStart(2,"0")),Ll=class{constructor(t,e,{delay:i=3,ahead:s=30}={}){this.me=e,this.delay=i,this.ahead=s,this.S=Array.from({length:Ke},()=>new Float64Array(rr)),this.S[0].set(t),this.f=0,this.L=new Uint8Array(Ke),this.R=new Uint8Array(Ke),this.lf=i,this.rf=i,this.ack=i,this.back=-1,this.rl=0,this.H=new Map,this.hc=0,this.bad=0,this.stall=0,this.redo=0,this.maxRedo=0,this.radv=0,this.rFrame=0,this.rAt=0,this.rtt=.12,this.skip=0,this.sent=0,this.all=[]}get st(){return this.S[this.f%Ke]}get prev(){return this.S[Math.max(0,this.f-1)%Ke]}get sure(){return Math.min(this.f,this.rf,this.lf)}run(t){let e=this.S[(t+1)%Ke];e.set(this.S[t%Ke]);let i=t<this.rf?this.R[t%Ke]:this.rl,s=this.L[t%Ke];this.used=this.used||new Uint8Array(Ke),this.used[t%Ke]=i,jn(e,this.me?i:s,this.me?s:i)}mend(){if(this.back<0)return;let t=this.f-this.back;for(let e=this.back;e<this.f;e++)this.run(e);this.redo+=t,t>this.maxRedo&&(this.maxRedo=t),this.back=-1}tick(t){if(this.mend(),this.f-this.rf>=this.ahead||this.lf-this.ack>=Ke-40)return this.stall++,!1;this.lf<=this.f+this.delay&&(this.L[this.lf%Ke]=t,this.lf++),this.run(this.f),this.f++;for(let e;(e=this.all.length)<this.sure;){let i=this.L[e%Ke],s=this.R[e%Ke];this.all.push(this.me?s|i<<8:i|s<<8)}for(;this.hc+120<=this.sure;)this.hc+=120,this.H.set(this.hc,[kd(this.S[this.hc%Ke]),null]),this.cmp(this.hc),this.H.size>8&&this.H.delete(this.H.keys().next().value);return!0}cmp(t){let e=this.H.get(t);e&&e[1]===null&&this.hq&&this.hq[0]===t&&(e[1]=this.hq[1]),e&&e[1]!==null&&e[1]!==e[0]&&(this.bad=t)}lead(t){if(!this.rAt)return 0;let e=this.rFrame+(t-this.rAt)*.06+this.rtt*30;return(this.f-e-this.radv)/2}pack(t){let e=this.ack,i=Math.min(this.lf-e,120),s="";for(let o=0;o<i;o++)s+=Dx[this.L[(e+o)%Ke]];let r=this.H.get(this.hc),a=this.rAt?this.f-(this.rFrame+(t-this.rAt)*.06+this.rtt*30):0;return this.sent++,[this.f,this.rf,e,s,this.hc,r?r[0]:0,Math.round(t)%1e7,this.echo?Math.round(this.echo[0]+(t-this.echo[1]))%1e7:"",Math.round(a*10)/10].join(",")}take(t,e){let i=t.split(",");if(i.length<9)return;let s=+i[0],r=+i[1],a=+i[2],o=i[3];if(!(!(s>=0&&s<1e7&&r>=0&&a>=0)||a>this.rf)){r>this.ack&&r<=this.lf&&(this.ack=r);for(let l=0;l*2<o.length;l++){let c=a+l;if(c<this.rf||c>=this.f+this.ahead+60)continue;let h=parseInt(o.substr(l*2,2),16)&255;this.R[c%Ke]=h,c<this.f&&this.used[c%Ke]!==h&&(this.back<0||c<this.back)&&(this.back=c),this.rf=c+1,this.rl=h}if(this.rf<this.f&&this.back<0){for(let l=this.rf;l<this.f;l++)if(this.used[l%Ke]!==this.rl){this.back=l;break}}if(s>=this.rFrame&&(this.rFrame=s,this.rAt=e,this.radv=+i[8]||0),this.echo=[+i[6],e],i[7]!==""){let l=Math.round(e)%1e7-+i[7];l<0&&(l+=1e7),l<4e3&&(this.rtt+=(l/1e3-this.rtt)*.1)}+i[4]&&(this.hq=[+i[4],+i[5]],this.cmp(+i[4]))}}};function Dl(n,t=new Float64Array(rr)){t.set(n);let e=S.len,i=_t(0),s=_t(1);return t.set(n.subarray(s,s+e),i),t.set(n.subarray(i,i+e),s),t[B.w0]=n[B.w1],t[B.w1]=n[B.w0],t[B.who]=1-n[B.who],t[B.evA]=n[B.evA]<0?n[B.evA]:1-n[B.evA],n[B.last]>=0&&(t[B.last]=1-n[B.last]),t}var kx=n=>typeof n=="string"&&Le.some(t=>t.key===n),kl=class{constructor(t,e={}){this.g=t,this.o=e,this.code="",this.host=0,this.typed="",this.on=!1,this.msg="",this.score=[0,0],this.off=[0,0,0,0]}get L(){return this.link}get peer(){let t=this.link?.peer;return t&&kx(t.h)?t:null}async open(t,e){this.close(),this.host=t,this.code=e,this.on=!0,this.msg="",this.k=0,this.rdy=!1,this.score=[0,0],this.roll=null,this.bad="";let i=this.id=(this.id||0)+1;this.g.go("room");let s=null;try{s=await(this.o.board||Yd)(e)}catch(r){console.error(r)}if(this.id!==i||!this.on){s?.close();return}if(!s){this.bad="\u10DD\u10DC\u10DA\u10D0\u10D8\u10DC\u10D8 \u10D0\u10E5 \u10D5\u10D4\u10E0 \u10E9\u10D0\u10D8\u10E0\u10D7\u10DD",this.g.dirty=!0;return}this.link=new Pl(s,!!t,this.o.link),this.t0=this.link.now(),this.link.onpkt=r=>{let a=r.indexOf(":");this.roll&&+r.slice(0,a)===this.k&&this.roll.take(r.slice(a+1),this.link.now())},this.tell()}create(){this.open(1,Kd())}key(t){if(t==="x"?this.typed=this.typed.slice(0,-1):this.typed.length<5&&(this.typed+=t),this.typed.length===5){let e=this.typed;this.typed="",this.open(0,e)}}close(){this.link?.close(),this.link=null,this.on=!1,this.roll=null,this.rdy=!1}get next(){let t=this.peer;return Math.max(this.k,Number.isSafeInteger(t?.k)?t.k:0)+1}tell(){let t=this.g.save;this.link?.say({b:this.g.o.build||"",h:t.hero,t:Xi(t.wins),k:this.k,r:this.rdy?this.next:0,d:this.ld||0,a:this.host?this.arena||"":void 0})}ready(t=!this.rdy){if(this.rdy=t,t&&this.host){let e=this.g.save,i=Object.keys(li);this.arena=li[e.place]?e.place:i[Math.random()*i.length|0]}this.msg="",this.tell(),this.g.dirty=!0}get stale(){let t=this.peer;return!!t&&(t.b||"")!==(this.g.o.build||"")}pump(){let t=this.link,e=this.g;if(!t)return;this.rdy&&t.mine.r!==this.next&&this.tell(),t.mine.h!==e.save.hero&&!this.loading&&this.tell(),t.pump(this.roll?this.k+":"+this.roll.pack(t.now()):"");let i=this.peer,s=!!i&&!t.gone&&!t.left,r=s+"|"+(i?.h||"")+(i?.r||0)+(i?.k||0)+(i?.a||"")+t.full+t.old+(t.here?1:0)+t.direct+(t.b.ready??"")+(t.now()-this.t0>15e3);r!==this.sig&&(this.sig=r,e.dirty=!0),this.was&&!s?(this.was=0,this.roll&&!this.over?this.lost():this.roll||(this.msg="\u10DB\u10D4\u10D2\u10DD\u10D1\u10D0\u10E0\u10D8 \u10D2\u10D0\u10D5\u10D8\u10D3\u10D0",this.rdy=!1,this.tell())):s&&(this.was=1),s&&this.rdy&&!this.loading&&!e.busy&&!this.stale&&i.r===this.next&&t.here&&this.begin()}async begin(){let t=this.link,e=this.g,i=this.peer,s=this.next;this.loading=s;let r=e.save.hero,a=i.h,o=this.host?this.arena:li[i.a]?i.a:"dojo",l=this.host?0:1,c=[Ci(this.host?r:a).i,Ci(this.host?a:r).i],h=ts.find(d=>d.key===a),u=async()=>{for(this.ld=s,this.tell(),e.busy="\u10D5\u10D4\u10DA\u10DD\u10D3\u10D4\u10D1\u10D8\u10D7 \u10DB\u10D4\u10E2\u10DD\u10E5\u10D4\u10E1",e.dirty=!0;;){if(this.link!==t||!this.on)return!1;let d=this.peer;if(t.gone||t.left)return!1;if(d&&(d.d===s||d.k===s))return!0;if(d&&d.r!==s)return!1;await new Promise(m=>setTimeout(m,15))}},f=await e.fight({kind:"net",hero:a,pack:Ci(a).pack,ge:h?.ge||Ci(a).ge,belt:Qn.includes(i.t)?i.t:"white",arena:o,wait:u});if(this.loading=0,this.rdy=!1,this.link===t){if(!f){this.ld=0,this.tell(),this.on&&e.go("room");return}this.k=s,this.over=!1,this.me=l,this.roll=new Ll(Jr({need:2,mode:2,h:c}),l,this.o.roll),this.off.fill(0),this.V=[0,1].map(()=>new Float64Array(this.roll.S[0].length)),this.vi=0,e.st=this.see(this.roll.st),e.prev=e.st.slice(),e.rep.begin(this.roll.S[0],this.roll.all,l),this.tell()}}see(t,e){e=e||this.V[this.vi^=1],this.me?Dl(t,e):e.set(t);for(let i=0;i<2;i++)e[_t(i)+S.x]+=this.off[i*2],e[_t(i)+S.z]+=this.off[i*2+1];return e}tick(t){let e=this.roll,i=this.off;if(e.back>=0){let s=e.st,r=[s[_t(0)],s[_t(0)+1],s[_t(1)],s[_t(1)+1]];e.mend();let a=e.st;for(let o=0;o<4;o++){let l=o^(this.me?2:0),c=i[l]+r[o]-a[_t(o>>1)+(o&1)];i[l]=Math.abs(c)>.7?0:c}}for(let s=0;s<4;s++)i[s]*=.86;return e.tick(t)}get pace(){let t=this.roll?.lead(this.link.now())||0;return t>1?1-Math.min(.3,(t-1)*.04):1}get waiting(){return!!this.roll&&!this.over&&this.link.now()-this.link.heard>900}done(t){this.over=!0,this.score[t?0:1]++,this.roll=null}lost(){let t=this.g;this.roll=null,this.over=!0,this.rdy=!1,t.res={win:!0,net:1,gone:1,up:!1,belt:Xi(t.save.wins),next:t.nextBelt(),title:"\u10DB\u10D4\u10E2\u10DD\u10E5\u10D4 \u10D2\u10D0\u10D5\u10D8\u10D3\u10D0",sub:this.link?.left?"\u10DB\u10D4\u10D2\u10DD\u10D1\u10D0\u10E0\u10DB\u10D0 \u10D1\u10E0\u10EB\u10DD\u10DA\u10D0 \u10D3\u10D0\u10E2\u10DD\u10D5\u10D0":"\u10D9\u10D0\u10D5\u10E8\u10D8\u10E0\u10D8 \u10D2\u10D0\u10EC\u10E7\u10D3\u10D0",items:[["room","\u10DD\u10D7\u10D0\u10EE\u10E8\u10D8 \u10D3\u10D0\u10D1\u10E0\u10E3\u10DC\u10D4\u10D1\u10D0"],["nquit","\u10DB\u10D7\u10D0\u10D5\u10D0\u10E0\u10D8 \u10DB\u10D4\u10DC\u10D8\u10E3"]]},t.st[B.ph]=4,t.go("result"),this.tell()}};var Nl=class{constructor(t){this.g=t,this.at=null}clear(){this.stop(),this.first=null,this.log=null,this.at=null,this.file=null,this.film=null}begin(t,e,i=0){this.clear(),this.first=t.slice(),this.log=e,this.me=i}find(){if(this.at)return this.at;if(!this.first||!this.log?.length)return null;let t=this.first.slice(),e=this.log,i=t[B.ev],s=null,r=[null,null];for(let l=0;l<e.length;l++){let c=e[l];jn(t,c&255,c>>8);for(let h of[0,1]){let u=r[h];u&&l-u.k1>75&&!u.ko&&(r[h]=null)}if(t[B.ev]!==i){i=t[B.ev];let h=t[B.evT],u=t[B.evA];if((h===Jt.HIT||h===Jt.SLAM||h===Jt.SUPER)&&u>=0){let f=Le[t[_t(u)+S.h]].M[t[B.evM]%100],d=r[u]||(r[u]={A:u,k0:l,k1:l,n:0,p:0,names:[]});r[1-u]=null,d.k1=l,h!==Jt.SUPER&&(d.n++,d.p+=(f?.dmg||8)+8+(t[B.evM]>=100?8:0)+(f?.sup?35:0)+(h===Jt.SLAM?18:0),f&&d.names.push(f.ge)),d.sc=d.p+(u===this.me?14:0),(!s||d.sc>s.sc)&&(s=d)}else if(h===Jt.KO&&u>=0&&r[u]){let f=r[u];f.ko=1,f.p+=40+(t[B.w0+u]>=t[B.need]?12:0),f.sc=f.p+(u===this.me?14:0),(!s||f.sc>s.sc)&&(s=f)}}}if(!s||!s.n)return null;let a=Math.max(0,s.k0-42),o=Math.min(e.length-1,s.k1+(s.ko?205:62));return this.at={...s,a,z:o}}start(t){let e=this.g,i=this.find();if(!i)return!1;let s=this.first.slice();for(let a=0;a<i.a;a++){let o=this.log[a];jn(s,o&255,o>>8)}this.keep||(this.keep={st:e.st,prev:e.prev}),this.s=s,this.k=i.a,e.st=this.see(s),e.prev=e.st.slice(),e.acc=0;let r=e.stage;return r.net=!1,r.reset(),r.solo=!1,r.orbit.on=!1,r.rep={a:i.A===this.me?0:1,t:0},this.t=0,this.over=!1,e.go("replay"),this.film=t&&e.o.film?e.o.film.start():null,!0}see(t){return this.me?Dl(t):t.slice()}get pace(){let t=this.at,e=this.s;return e[B.cine]>0||e[B.slow]>0?1:this.k>t.k0-12&&this.k<t.k1+14?.42:this.k>=t.k1+14?.7:1}get part(){return Math.min(1,(this.k-this.at.a)/(this.at.z-this.at.a))}tick(){let t=this.g,e=this.at;if(this.k>=e.z){this.finish();return}let i=this.log[this.k++];jn(this.s,i&255,i>>8);let s=t.st;t.st=this.see(this.s),t.after(s,t.st,!1)}finish(){this.over||(this.over=!0,this.g.dirty=!0,this.film?.stop().then(t=>{this.file=t||null,this.g.dirty=!0}).catch(()=>{}),this.film=null)}stop(){this.film?.cancel?.(),this.film=null;let t=this.g;t.stage&&(t.stage.rep=null),this.keep&&(t.st=this.keep.st,t.prev=this.keep.prev,this.keep=null,t.stage?.reset(),t.over=0)}frame(t){this.g.stage.rep&&!this.over&&(this.g.stage.rep.t+=t),this.film?.frame()}};var Nx=[.25,.55,.88],Oh=n=>n.slice(),Ul=class{constructor(t){if(this.o=t,this.ui=new Al(t.ctx),this.snd=t.sound,this.scr="load",this.acc=0,this.keys=new Set,this.keyBits=0,this.pads={bits:0},this.touch={},this.save={wins:0,hero:"rati",cmb:{},lvl:1,tier:-1,snd:1,mus:1,champ:0,...t.store?.get()||{}},this.save.combos){let e=Ci("rati").old,i=this.save.cmb.rati||(this.save.cmb.rati=[]);for(let s of this.save.combos)e[s]&&!i.includes(e[s])&&i.push(e[s]);delete this.save.combos}this.packs={},this.fgt={},typeof this.save.at=="string"&&(this.save.place=this.save.at,delete this.save.at),typeof this.save.stage=="number"&&(this.save.beat=Pn.slice(0,this.save.stage).map(e=>e.id),delete this.save.stage),this.save.beat=this.save.beat||[],this.prog=0,this.slow=1,this.fms=[],this.hintT=0,this.net=new kl(this,t.net),this.rep=new Nl(this)}get inFight(){return this.scr==="fight"||this.scr==="leave"}get H(){return Ci(this.save.hero)}get done(){return this.save.cmb[this.H.key]||(this.save.cmb[this.H.key]=[])}first(){return Math.max(0,this.H.combos.findIndex(t=>!this.done.includes(t.id)))}aim(t){let e=this.H.combos.length;Object.assign(this.tr,{k:(t+e)%e,n:0,now:"",wait:0}),this.tr.done=this.done.includes(this.H.combos[this.tr.k].id)}aimTitle(){let t=this.stage.orbit;t.yaw=-.42}faces(){if(!this.fc){this.fc={};for(let t of ts)t.ready&&this.o.fetch(`assets/faces/${t.key}.jpg`,()=>{}).then(e=>this.o.decode({bytes:new Uint8Array(e),type:"image/jpeg"})).then(e=>{this.fc[t.key]=e,this.dirty=!0}).catch(()=>{})}return this.fc}store(){this.o.store?.set(this.save)}async init(){this.snd.prep?.(this.o.breathe);let t=this.o,e=this.big={},i=this.H,s=i.clips!=="moves",r=[`assets/${i.pack}.bin`,"assets/moves.bin",...s?[`assets/${i.clips}.bin`]:[]],a=[0,0,0,0],o=()=>{this.prog=(a[0]*4.3+a[1]*.35+a[2]*.3+a[3]*4.6)/9.5*.8},l=li[i.arena]||li.dojo,[c,h,u,f]=await Promise.all([t.fetch(`assets/${l.file}.bin`,_=>{a[3]=_,o()}),...r.map((_,p)=>t.fetch(_,g=>{a[p]=g,o()}))]);this.prog=.82,await t.breathe?.(),this.auto=this.save.tier<0,this.g=new fl(t.canvas,t.gl,{tier:this.auto?this.save.at??(t.phone?1:0):this.save.tier}),this.trial=this.auto&&this.save.at===void 0&&t.phone?1:0,this.fastN=0,t.shaderError&&(this.g.r.debug.onShaderError=t.shaderError),this.ar=await Th(i.arena,async()=>c,t.decode,Zn[this.g.tier]),this.g.arena=this.ar,this.resize(),this.g.env(this.ar.equi),this.prog=.88,await t.breathe?.(),this.clips=ul(u),f&&Object.assign(this.clips,ul(f)),this.got=new Set(["moves",i.clips]),Ed(this.clips),this.packs[i.pack]=gh(h);let d=await this.fighter(i.pack,0);this.prog=.95,await t.breathe?.();let m=await this.fighter(i.pack,1);this.stage=new wl(this.g,this.ar,[d,m],this.clips),this.stage.onEvent=(..._)=>this.event(..._),this.stage.onStep=()=>{(this.scr==="fight"||this.scr==="train")&&this.snd.play("step",.28)},this.title(),this.scr="load",this.prog=.97,await t.breathe?.(),await this.stage.warm(this.st),this.go("title"),this.prog=1,this.applySound()}async fighter(t,e){let i=t+e;if(this.fgt[i])return this.fgt[i];if(!this.packs[t]){let r=await this.o.fetch(`assets/${t}.bin`,()=>{});this.packs[t]=gh(r)}let s=this.packs[t];return s.maps=s.maps||await ad(s,this.o.decode),this.fgt[i]=new hl(s,s.maps,{})}tidy(){let t=this.stage,e=new Set([this.H.pack]);for(let s in this.fgt){let r=this.fgt[s];if(t.f.includes(r)){e.add(s.slice(0,-1));continue}r.dispose?.(),delete this.fgt[s]}let i=new Set(Object.keys(this.fgt).map(s=>s.slice(0,-1)));for(let s in this.packs)if(!i.has(s)){let r=this.packs[s];for(let a in r.geo)r.geo[a].dispose();if(r.maps)for(let a in r.maps)r.maps[a].dispose(),r.maps[a].image?.close?.();delete this.packs[s]}}async motions(t){this.got.has(t.clips)||(Object.assign(this.clips,ul(await this.o.fetch(`assets/${t.clips}.bin`,()=>{}))),this.got.add(t.clips))}async place(t){let e=li[t]?t:"dojo";if(this.ar.key===e)return;let i=await Th(e,this.o.fetch,this.o.decode,Zn[this.g.tier]);this.ar=i,this.stage.setArena(i)}async choose(t){let e=Ci(t);if(e.key!==t||t===this.save.hero||this.busy)return;this.busy="\u10D2\u10DB\u10D8\u10E0\u10D8 \u10D4\u10DB\u10D6\u10D0\u10D3\u10D4\u10D1\u10D0",this.dirty=!0;let i=this.save.hero;try{await this.motions(e);let r=await this.fighter(e.pack,0),a=this.stage;this.g.scene.remove(a.f[0].root),a.setFighter(0,r),this.g.scene.add(r.root),this.save.hero=t,await this.place(e.arena),this.store()}catch(r){console.error(r),this.save.hero=i}this.busy=!1;let s=this.stage.orbit;this.idle(),this.stage.reset(),this.stage.solo=!0,this.stage.f[0].setBelt(Wi[Xi(this.save.wins)]),Object.assign(s,{on:!0}),this.tidy(),this.dirty=!0}setFoe(t){let e=this.stage;e.f[1]!==t&&(this.g.scene.remove(e.f[1].root),e.setFighter(1,t),this.g.scene.add(t.root))}resize(){let t=this.o,e=t.size();this.ui.size(e.w,e.h,e.udpr,e.safe),this.g&&this.g.resize(e.w,e.h,e.dpr)}applySound(){let t=this.snd;t.on=!!this.save.snd,t.music=!!this.save.mus,t.level(this.scr==="pause"?.35:1)}go(t){this.scr==="replay"&&t!=="replay"&&this.rep.stop(),this.scr=t,this.ui.focus=0,this.ui.key="",this.dirty=!0}title(){let t=this.stage;this.idle(),t.reset(),t.solo=!0,Object.assign(t.orbit,{on:!0,yaw:-.45,pitch:0,d:3.15,ty:1.08}),t.f[0].setBelt(Wi[Xi(this.save.wins)]),this.snd.song("menu"),this.go("title")}idle(){this.st=Jr({h:[this.H.i,0]});let t=this.st;t[B.ph]=we.FIGHT,t[B.mode]=1;for(let e of[0,1])t[_t(e)+S.st]=J.IDLE;t[_t(0)+S.z]=0,t[_t(1)+S.z]=3.6,this.prev=Oh(t),this.acc=0,this.ai=null}heroView(){this.idle();let t=this.stage;t.reset(),t.solo=!0,Object.assign(t.orbit,{on:!0,yaw:-.5,pitch:.02,d:3.8,ty:.98,shift:0}),this.hv={mv:0,slow:!1,belt:Xi(this.save.wins),spin:!0},t.f[0].setBelt(Wi[this.hv.belt]),this.go("hero")}async fight(t){this.scr==="replay"&&this.go("result"),this.mode=t,this.busy="\u10DB\u10D4\u10E2\u10DD\u10E5\u10D4 \u10D2\u10D0\u10DB\u10DD\u10D3\u10D8\u10E1",this.dirty=!0;let e=Ci(t.hero||"rati"),i;try{await this.motions(e),i=await this.fighter(t.pack||"rati",1),await this.place(t.arena||e.arena),await this.o.breathe?.(),this.snd.ready?.(this.ar.info?.song||"fight");for(let o of[this.H,e])o.win?.song&&(await this.o.breathe?.(),this.snd.ready?.(o.win.song))}catch(o){if(console.error(o),t.wait)return this.busy=!1,!1;i=i||this.stage.f[1]}if(t.wait&&!await t.wait())return this.busy=!1,this.tidy(),this.dirty=!0,!1;this.busy=!1;let s=this.stage;this.setFoe(i),i.alt?.(t.kind==="net"&&e===this.H),this.tidy();let r=Xi(this.save.wins);this.belts=[this.H.belts?r:null,e.belts?t.belt||"white":null],s.f[0].setBelt(Wi[r]),s.f[1].setBelt(Wi[t.belt||"white"]),s.solo=!1,s.orbit.on=!1,s.reset();let a=this.st=Jr({need:2,mode:t.kind==="train"?1:0,h:[this.H.i,e.i],hp:[this.H.hp,t.hp||e.hp],dmg:[1,t.dmg||1]});if(this.log=[],t.kind==="train"?this.rep.clear():this.rep.begin(a,this.log),this.seed=Math.random()*1e9|1,this.ai=new Rl(1,t.lvl??.5,this.seed),this.prev=Oh(a),this.acc=0,this.ui.dmg=[1,1],this.ui.cb=null,this.ui.pop=null,t.kind==="train"){a[B.ph]=we.FIGHT;for(let o of[0,1])a[_t(o)+S.st]=J.IDLE;a[_t(0)+S.z]=-.75,a[_t(1)+S.z]=.75,this.tr={k:0,n:0,dummy:this.tr?.dummy||0,now:"",done:!1},this.aim(this.first())}this.hintT=9;{let o=this.ar.info?.song||"fight";this.snd.song(o)}return this.over=0,this.stage.net=t.kind==="net",this.go(t.kind==="train"?"train":"fight"),!0}get cup(){return Xd(this.H.key)}at(t=this.cup){let e=t.findIndex(i=>!this.save.beat.includes(i.id));return e<0?t.length:e}storyStart(){let t=this.cup,e=this.at(t);e>=t.length&&(this.save.beat=[],e=0,this.store()),this.fight({kind:"story",...t[e]})}free(){let t=this.save.lvl,e=this.save.foe,i=Le.filter(o=>o.key!==this.H.key),s=Ci(e);if(!e||s.key!==e){let o=Math.random()*(i.length*2+2)|0;s=i[o>>1]&&o<i.length*2?i[o>>1]:null}let r=Pn[Math.random()*Pn.length|0],a=s&&s.key!=="rati"?{hero:s.key,pack:s.pack,ge:s.ge}:s&&e?{pack:"rati",ge:s.ge,belt:"black"}:{pack:r.pack,ge:r.ge,belt:r.belt};{let o=Object.keys(li);a.arena=li[this.save.place]?this.save.place:Math.random()<.6?o[Math.random()*o.length|0]:void 0}this.fight({kind:"free",...a,lvl:Nx[t],dmg:[.8,1,1.1][t]})}end(){let t=this.st,e=t[B.w0]>t[B.w1],i=this.mode;i.kind==="net"&&this.net.done(e);let s=Xi(this.save.wins),r=!1,a=!1;e&&(this.save.wins++,r=Xi(this.save.wins)!==s,i.kind==="story"&&(this.save.beat.push(i.id),a=this.at()>=this.cup.length,a&&this.save.champ++),this.store());let o=Xi(this.save.wins);r&&(this.stage.f[0].setBelt(Wi[o]),this.snd.play("belt",.9)),this.res={win:e,up:r,belt:o,best:!!this.rep.find(),next:this.nextBelt(),sub:a?"\u10E2\u10E3\u10E0\u10DC\u10D8\u10E0\u10D8 \u10DB\u10DD\u10D8\u10D2\u10D4. \u10E9\u10D4\u10DB\u10DE\u10D8\u10DD\u10DC\u10D8 \u10EE\u10D0\u10E0!":e?`${i.ge||"\u10DB\u10D4\u10E2\u10DD\u10E5\u10D4"} \u10D3\u10D0\u10DB\u10D0\u10E0\u10EA\u10EE\u10D3\u10D0, \u10D0\u10DC\u10D2\u10D0\u10E0\u10D8\u10E8\u10D8 ${t[B.w0]}:${t[B.w1]}`:`${i.ge||"\u10DB\u10D4\u10E2\u10DD\u10E5\u10D4\u10DB"} \u10DB\u10DD\u10D8\u10D2\u10DD, \u10D0\u10DC\u10D2\u10D0\u10E0\u10D8\u10E8\u10D8 ${t[B.w0]}:${t[B.w1]}`,...i.kind==="net"?{net:1,score:this.net.score.slice()}:{},items:i.kind==="net"?[["again","\u10E0\u10D4\u10D5\u10D0\u10DC\u10E8\u10D8"],["room","\u10D2\u10DB\u10D8\u10E0\u10D8\u10E1 \u10E8\u10D4\u10EA\u10D5\u10DA\u10D0"],["nquit","\u10D2\u10D0\u10E1\u10D5\u10DA\u10D0"]]:i.kind==="story"?a?[["menu","\u10DB\u10D7\u10D0\u10D5\u10D0\u10E0\u10D8 \u10DB\u10D4\u10DC\u10D8\u10E3"]]:e?[["next","\u10E8\u10D4\u10DB\u10D3\u10D4\u10D2\u10D8 \u10DB\u10D4\u10E2\u10DD\u10E5\u10D4"],["menu","\u10DB\u10D7\u10D0\u10D5\u10D0\u10E0\u10D8 \u10DB\u10D4\u10DC\u10D8\u10E3"]]:[["again","\u10D9\u10D8\u10D3\u10D4\u10D5 \u10D4\u10E0\u10D7\u10EE\u10D4\u10DA"],["menu","\u10DB\u10D7\u10D0\u10D5\u10D0\u10E0\u10D8 \u10DB\u10D4\u10DC\u10D8\u10E3"]]:[["again","\u10D9\u10D8\u10D3\u10D4\u10D5 \u10D4\u10E0\u10D7\u10EE\u10D4\u10DA"],["other","\u10E1\u10EE\u10D5\u10D0 \u10DB\u10D4\u10E2\u10DD\u10E5\u10D4"],["menu","\u10DB\u10D7\u10D0\u10D5\u10D0\u10E0\u10D8 \u10DB\u10D4\u10DC\u10D8\u10E3"]]},this.go("result")}nextBelt(){let t=this.save.wins,e=Tl.find(i=>i>t);return e===void 0?0:e-t}act(t){let e=this.save,i=this.stage;if(!this.busy){if(this.snd.play(t==="fight"||t==="go"||t==="again"||t==="next"?"ok":"tick",.8),this.dirty=!0,t==="fight")return this.free();if(t==="story")return this.go("story");if(t==="train")return this.fight({kind:"train",pack:"rati",ge:"\u10DB\u10D4\u10E2\u10DD\u10E5\u10D4",belt:"white",lvl:.35,arena:li[e.place]?e.place:this.H.arena});if(t==="hero")return this.net.on&&this.net.ready(!1),this.aimTitle(.5),this.go("pick");if(t==="view")return this.heroView();if(t.startsWith?.("p:"))return this.choose(t.slice(2));if(t==="place"){let s=["",...Object.keys(li)];e.place=s[(s.indexOf(e.place||"")+1)%s.length]}if(t==="foe"){let s=["",...ts.filter(r=>r.ready).map(r=>r.key)];e.foe=s[(s.indexOf(e.foe||"")+1)%s.length]}if(t==="set")return this.go("set");if(t==="about")return this.go("about");if(t==="replay")return void this.rep.start(!this.rep.file);if(t==="rskip")return this.rep.finish();if(t==="rback"){this.go("result"),this.applySound();return}if(t==="rsend")return void this.o.film?.send(this.rep.file);if(t==="net")return this.go("net");if(t==="mk")return this.net.create();if(t==="jn")return this.net.typed="",this.go("code");if(t.startsWith?.("d:"))return this.net.key(t.slice(2));if(t==="rdy")return this.net.ready();if(t==="room")return this.net.ready(!1),this.title(),this.go("room");if(t==="nquit")return this.net.close(),this.title();if(t==="stay")return this.go("fight");if(t==="menu"||t==="quit")return this.title();if(t==="back"&&this.scr==="room")return this.net.close(),this.go("net");if(t==="back"&&this.scr==="code")return this.go("net");if(t==="back"&&this.scr==="pick"&&this.net.on)return this.go("room");if(t==="back")return this.scr==="about"?this.go("set"):this.scr==="hero"?(this.title(),this.go("pick")):this.go("title");if(t==="lvl"&&(e.lvl=(e.lvl+1)%3),(t==="snd"||t==="snd2")&&(e.snd=e.snd?0:1,t==="snd2"&&(e.mus=e.snd),this.applySound()),t==="mus"&&(e.mus=e.mus?0:1,this.applySound()),t==="full"&&this.o.fullscreen?.(),t==="gfx"&&(e.tier=e.tier>=Zn.length-1?-1:e.tier+1,this.auto=e.tier<0,this.g.tier=this.auto?e.at??0:e.tier,this.fms.length=0,this.resize()),t==="go"&&(this.scr==="pause"?(this.go(this.mode.kind==="train"?"train":"fight"),this.applySound()):this.storyStart()),t==="pause"&&this.mode.kind==="net")return this.go("leave");if(t==="again"&&this.mode.kind==="net")return this.net.ready(!0);if(t==="pause"&&(this.go("pause"),this.applySound()),(t==="again"||t==="next"||t==="other")&&(this.applySound(),this.mode.kind==="story"?this.storyStart():t==="other"?this.free():this.fight(this.mode)),t==="dummy"&&(this.tr.dummy=(this.tr.dummy+1)%3),(t==="tprev"||t==="tnext")&&this.aim(this.tr.k+(t==="tnext"?1:-1)),t==="list")return this.from=this.scr,this.go("list");if(t==="lback")return this.go(this.from||"pause");if(t.startsWith?.("cb:"))return this.mode.kind!=="train"?void 0:(this.aim(+t.slice(3)),this.applySound(),this.go("train"));t.startsWith?.("belt")&&(this.hv.belt=Qn[+t.slice(4)],i.f[0].setBelt(Wi[this.hv.belt])),t==="slow"&&(this.hv.slow=!this.hv.slow),(t==="mnext"||t==="mprev")&&(this.hv.mv=(this.hv.mv+(t==="mnext"?1:this.H.M.length-1))%this.H.M.length,t="mplay"),t==="mplay"&&(this.hv.q=1),this.store()}}nav(t){let e=this.ui,i=e.btn.length;if(this.scr==="fight"||this.scr==="train"){t==="pause"&&this.act("pause");return}if(t==="back"||t==="pause"){this.scr==="pause"?this.act("go"):this.scr==="leave"?this.act("stay"):this.scr==="replay"?this.act("rback"):this.scr==="list"?this.act("lback"):this.scr==="result"?this.act(this.mode.kind==="net"?"nquit":"menu"):this.scr!=="title"&&this.scr!=="load"&&this.act("back");return}if(!i)return;let s=e.btn[e.focus];if(t==="ok"){s&&this.act(s.id);return}if(!s)e.focus=0;else{let r=s.x+s.w/2,a=s.y+s.h/2,o=-1,l=1e9;e.btn.forEach((c,h)=>{if(h===e.focus)return;let u=c.x+c.w/2-r,f=c.y+c.h/2-a,d=t==="left"?-u:t==="right"?u:t==="up"?-f:f,m=Math.abs(t==="left"||t==="right"?f:u);if(d<4)return;let _=d+m*2.2;_<l&&(l=_,o=h)}),o>=0&&(e.focus=o,this.snd.play("tick",.5))}this.dirty=!0}tap(t,e){let i=this.ui;for(let s=i.btn.length-1;s>=0;s--){let r=i.btn[s];if(t>=r.x-4&&t<=r.x+r.w+4&&e>=r.y-4&&e<=r.y+r.h+4)return i.focus=s,this.act(r.id),!0}return!1}bits(){return this.keyBits|this.pads.bits|(this.touch.bits||0)}event(t,e,i,s,r){let a=this.snd,o=0;if(t===Jt.HIT?(a.play(i.sup?"hit3":i.dmg>=14?"hit2":"hit1",i.sup?1.15:.75+i.dmg/50,i.limb.startsWith("hand")?1.08:.94),r[_t(1-e)+S.st]===J.DOWN&&(this.fallT=.42),s&&e===0&&this.ui.say("\u10D9\u10DD\u10DC\u10E2\u10E0\u10D0",.55,26)):t===Jt.BLOCK?a.play("block",.8):t===Jt.CRUSH?(a.play("hit2",1),this.ui.say("\u10D3\u10D0\u10EA\u10D5\u10D0 \u10D2\u10D0\u10E2\u10E7\u10D3\u10D0",.8,28)):t===Jt.SLAM?(a.play("hit3",i.sup?1.15:.95),this.fallT=.04):t===Jt.GRAB?(a.play("block",.55),e===1&&this.inFight&&r[_t(0)+S.stun]>0&&this.ui.say("\u10D2\u10D0\u10E3\u10E1\u10EE\u10DA\u10E2\u10D8!",.45,30)):t===Jt.BREAK?(a.play("parry",.7),this.ui.say(e===0?"\u10D2\u10D0\u10E3\u10E1\u10EE\u10DA\u10E2\u10D8":"\u10D2\u10D0\u10D2\u10D8\u10E1\u10EE\u10DA\u10E2\u10D0",.6,28)):t===Jt.PARRY?(a.play("parry",.9),e===0&&this.ui.say("\u10E3\u10D9\u10D4",.5,30)):t===Jt.SUPER?(a.play("charge",1),a.level(.35)):t===Jt.KO?(a.play("gong",.7),a.level(.4),this.fallT=.9,this.ui.say(this.ar.info?.ko||"\u10DC\u10DD\u10D9\u10D0\u10E3\u10E2\u10D8",1.6,64)):t===Jt.FIGHT?(a.play("taiko",1),this.ui.say(this.ar.info?.start||"\u10D1\u10E0\u10EB\u10DD\u10DA\u10D0!",.8,58),a.level(1)):t===Jt.ROUND?this.ui.say("\u10D3\u10E0\u10DD \u10D0\u10DB\u10DD\u10D8\u10EC\u10E3\u10E0\u10D0",1.4,40):t===Jt.OVER&&(this.over=1.3),this.scr==="train"&&(t===Jt.HIT||t===Jt.BLOCK||t===Jt.SLAM)&&e===0){let l=this.tr,c=this.H.combos[l.k],h=c.seq,u=r[_t(1)+S.combo];i.id===h[l.n]&&(l.n===0||u>l.n||t===Jt.BLOCK)?l.n++:l.n=i.id===h[0]?1:0,l.now=i.ge,l.n>=h.length&&(this.done.includes(c.id)||(this.done.push(c.id),this.store()),l.done=!0,l.wait=1.5,a.play("good",.8),this.ui.say("\u10DD\u10E1\u10E1! \u10D2\u10D0\u10DB\u10DD\u10D5\u10D8\u10D3\u10D0",1.2,34))}}dummy(){let t=this.tr,e=this.st;return t.dummy===0?0:t.dummy===1?ut.G:this.ai.think(e)}tick(){if(this.scr==="replay"){this.rep.over||this.rep.tick();return}if(this.net.roll&&this.inFight)return this.netTick();let t=this.st,e=Oh(t),i=0,s=0,r=this.scr==="fight"||this.scr==="train";r&&(i=this.bits(),s=this.scr==="train"?this.dummy():this.ai.think(t),this.scr==="fight"&&this.log.push(i|s<<8)),jn(t,i,s),this.after(e,t,r)}netTick(){let t=this.net;if(!t.tick(this.scr==="fight"?this.bits():0)){this.acc=Math.min(this.acc,.99);return}let e=this.st=t.see(t.roll.st),i=t.see(t.roll.prev,this.nb||(this.nb=new Float64Array(e.length)));this.after(i,e,!0),this.prev===i&&(this.nb=null)}after(t,e,i){if((e[B.pt]!==t[B.pt]||e[B.ph]!==t[B.ph]||e[B.round]!==t[B.round])&&(this.prev=t,e[B.round]!==t[B.round]&&this.inFight&&this.ui.say(`\u10E0\u10D0\u10E3\u10DC\u10D3\u10D8 ${e[B.round]+1}`,1,46),e[B.ph]===we.INTRO&&e[B.round]===0&&e[B.pt]===119&&t[B.pt]===118&&this.ui.say("\u10E0\u10D0\u10E3\u10DC\u10D3\u10D8 1",.55,46)),this.inFight){for(let s of[0,1]){let r=_t(s),a=Le[e[r+S.h]].win?.song;a&&e[r+S.st]===J.WIN&&t[r+S.st]!==J.WIN&&this.snd.song(a)}e[B.round]!==t[B.round]&&this.snd.song(this.ar.info?.song||"fight")}for(let s of[0,1]){let r=_t(s);if(i&&e[r+S.st]===J.ATK){let a=Le[e[r+S.h]].M[e[r+S.mv]];e[r+S.t]===a.s-7&&t[r+S.t]!==e[r+S.t]&&this.snd.play(a.limb.startsWith("foot")||a.sup?"whoosh2":"whoosh1",.3+a.dmg/90,1.15-a.dmg/90)}}}frame(t){let e=Math.min(.1,Math.max(0,(t-(this.last??t))/1e3));this.last=t;let i=this.ui;if(this.scr==="load"){i.load(this.prog);return}let s=Math.min(e,.05);this.net.pump(),this.quality(e);let r=this.st,a=this.stage,o=this.scr!=="pause"&&this.scr!=="list";if(o){this.acc+=s*60*(this.scr==="replay"?this.rep.pace:this.net.roll&&this.inFight?this.net.pace:1)*(this.scr==="hero"&&this.hv.slow&&r[_t(0)+S.st]===J.ATK?.22:1);let h=0;for(;this.acc>=1&&h++<5;)this.acc-=1,this.tick();this.acc>=1&&(this.acc=0)}if(this.scr==="hero"){this.orbitInput(s);let h=_t(0);if(this.hv.q&&r[h+S.st]!==J.ATK&&(this.hv.q=0,Dd(r,0,this.H.M[this.hv.mv].id),r[B.cine]=0),r[h+S.st]!==J.ATK){let u=Math.min(1,s*3);r[h+S.x]-=r[h+S.x]*u,r[h+S.z]-=r[h+S.z]*u}}else if(this.scr==="title"||this.scr==="set"||this.scr==="about"||this.scr==="story"||this.scr==="pick"||this.scr==="net"||this.scr==="code"||this.scr==="room"){let h=a.orbit;h.yaw=-.42+Math.sin(t/5200)*.34,h.d=i.w<i.h?4.4:3.15,h.shift=i.w>i.h*1.15?-.2:0}if(a.solo){let h=this.g.cam.position,u=Math.max(-1,Math.min(1,h.x/2.2));a.soloLook=[u*1.6,1.62,2.2]}a.room=this.scr==="train"?.1:0;let l=r[B.slow]>0,c=r[B.cine]>0||r[B.stop]>0?1:l?(r[B.sk]%4+this.acc)/4:Math.min(1,this.acc);o&&a.update(this.prev||r,r,c,this.scr==="hero"&&this.hv.slow&&r[_t(0)+S.st]===J.ATK?s*.22:s),this.fallT>0&&(this.fallT-=s*(l?.25:1))<=0&&this.snd.play("fall",.9),this.tr?.wait>0&&(this.tr.wait-=s)<=0&&this.scr==="train"&&this.aim(this.tr.k+1),this.tr&&this.scr==="train"&&!this.tr.wait&&this.tr.n&&r[_t(1)+S.combo]===0&&this.tr.dummy!==1&&r[_t(0)+S.st]!==J.ATK&&r[_t(0)+S.st]!==J.THROW&&(this.tr.n=0),this.tr?.wait<0&&(this.tr.wait=0),this.over>0&&(this.over-=s)<=0&&this.inFight&&this.end(),this.hintT>0&&(this.hintT-=s),(o||this.dirty)&&a.render(),this.draw(s),this.scr==="replay"&&this.rep.frame(s)}draw(t){let e=this.ui;e.touch=!!this.o.touch?.()&&!this.pads.on;let i=this.save,s=this.inFight||this.scr==="train";if(this.scr==="leave"&&(e.key=""),s){e.press=e.touch?this.touch.pr||{}:{},e.hud(this.st,{dt:t,H:this.H,n0:this.H.ge,n1:this.mode.ge||"\u10DB\u10D4\u10E2\u10DD\u10E5\u10D4",s0:this.H.style,s1:Ci(this.mode.hero||"rati").style,x:this.H.label.X,b0:this.belts[0],b1:this.belts[1],tr:this.scr==="train"?{...this.tr,wait:0}:null,hint:this.hintT>0?this.pads.on?"\u25A1 \u10EE\u10D4\u10DA\u10D8   \xD7 \u10E4\u10D4\u10EE\u10D8   \u25CB \u10DB\u10E3\u10EE\u10DA\u10D8   R1 \u10D1\u10DA\u10DD\u10D9\u10D8   \u25B3 \u10E1\u10E3\u10DE\u10D4\u10E0\u10D8".replace(/[□×○△]/g,o=>({"\u25A1":"X:","\xD7":"A:","\u25CB":"B:","\u25B3":"Y:"})[o]):"\u10D8\u10E1\u10E0\u10D4\u10D1\u10D8: \u10DB\u10DD\u10EB\u10E0\u10D0\u10DD\u10D1\u10D0    J \u10EE\u10D4\u10DA\u10D8    K \u10E4\u10D4\u10EE\u10D8    L \u10D1\u10DA\u10DD\u10D9\u10D8    U \u10DB\u10E3\u10EE\u10DA\u10D8    I \u10E1\u10E3\u10DE\u10D4\u10E0\u10D8    Esc \u10DE\u10D0\u10E3\u10D6\u10D0":"",wait:this.net.waiting}),this.scr==="leave"&&e.leave();return}if(!this.dirty&&e.key)return;this.dirty=!1,e.key="x";let r=this.nextBelt(),a=Xi(i.wins);if(this.scr==="title")e.title({lvl:i.lvl,story:((o,l)=>l>=o.length?"\u10E9\u10D4\u10DB\u10DE\u10D8\u10DD\u10DC\u10D8":`${l}/${o.length} \u10D4\u10E2\u10D0\u10DE\u10D8`)(...(o=>[o,this.at(o)])(this.cup)),sub:`${this.H.style} \xB7 ${this.ar.info?.ge||""}`,who:this.H.ge,combos:this.done.length,all:this.H.combos.length,belt:a,wins:i.wins,next:r});else if(this.scr==="set")e.settings({lvl:i.lvl,auto:this.auto,tier:this.g.tier,snd:i.snd,mus:i.mus,full:this.o.isFull?.()});else if(this.scr==="about")e.about();else if(this.scr==="hero")e.hero({H:this.H,belt:this.hv.belt,mv:this.hv.mv,slow:this.hv.slow,pad:this.pads.on});else if(this.scr==="story")e.story({list:this.cup,stage:this.at()});else if(this.scr==="pick")e.pick({list:ts,cur:i.hero,H:this.H,foe:ts.find(o=>o.key===i.foe)?.ge,at:li[i.place]?.ge,net:this.net.on?this.net.host?1:2:0,faces:this.faces()});else if(this.scr==="pause")e.pause({H:this.H,train:this.mode.kind==="train",dummy:this.tr?.dummy||0,snd:i.snd});else if(this.scr==="list")e.list({H:this.H,done:this.done,k:this.mode.kind==="train"?this.tr.k:-1});else if(this.scr==="result")e.result({...this.res,...this.res.net&&!this.res.gone?this.again():{}});else if(this.scr==="replay"){let o=this.rep.at,l=o.A===this.rep.me;e.replay({over:this.rep.over,part:this.rep.part,who:l?this.H.ge:this.mode.ge||"\u10DB\u10D4\u10E2\u10DD\u10E5\u10D4",n:o.n,name:o.names.at(-1),p:o.ko,can:!!this.o.film?.can,file:!!this.rep.file}),this.rep.over||(this.dirty=!0)}else this.scr==="net"?e.net():this.scr==="code"?e.code(this.net.typed):this.scr==="room"&&e.room(this.roomData());this.busy&&(e.shade(0,e.w*3,.9),e.text(this.busy,e.w/2,e.h/2,18,{a:"center"}))}again(){let t=this.net,e=t.peer,i=!!e&&e.r===t.next&&t.L.here;return{note:t.rdy?"\u10D5\u10D4\u10DA\u10DD\u10D3\u10D4\u10D1\u10D8\u10D7 \u10DB\u10D4\u10D2\u10DD\u10D1\u10D0\u10E0\u10E1":i?"\u10DB\u10D4\u10D2\u10DD\u10D1\u10D0\u10E0\u10E1 \u10E0\u10D4\u10D5\u10D0\u10DC\u10E8\u10D8 \u10E3\u10DC\u10D3\u10D0":!t.L||t.L.gone||t.L.left?"\u10DB\u10D4\u10D2\u10DD\u10D1\u10D0\u10E0\u10D8 \u10D2\u10D0\u10D5\u10D8\u10D3\u10D0":"",hot:i&&!t.rdy}}roomData(){let t=this.net,e=t.L,i=t.peer,s=!!i&&!e.gone&&!e.left,r=this.faces(),a=t.host?li[this.save.place]?.ge:"";return{code:t.code,host:t.host,bad:t.bad,rdy:t.rdy,me:{ge:this.H.ge,st:this.H.style,im:r[this.H.key]},foe:s?{ge:Ci(i.h).ge,st:Ci(i.h).style,im:r[i.h],rdy:i.r===t.next}:null,score:t.k?t.score:null,at:a,note:t.bad?"":!e||e.b.ready===!1?e&&e.now()-(t.t0||0)>15e3?"\u10D8\u10DC\u10E2\u10D4\u10E0\u10DC\u10D4\u10E2\u10D7\u10D0\u10DC \u10D9\u10D0\u10D5\u10E8\u10D8\u10E0\u10D8 \u10D5\u10D4\u10E0 \u10DB\u10E7\u10D0\u10E0\u10D3\u10D4\u10D1\u10D0":"\u10DD\u10D7\u10D0\u10EE\u10D8 \u10D8\u10EE\u10E1\u10DC\u10D4\u10D1\u10D0":e.full?"\u10D4\u10E1 \u10DD\u10D7\u10D0\u10EE\u10D8 \u10E3\u10D9\u10D5\u10D4 \u10E1\u10D0\u10D5\u10E1\u10D4\u10D0":t.stale||e.old?"\u10D4\u10E0\u10D7-\u10D4\u10E0\u10D7\u10E1 \u10EB\u10D5\u10D4\u10DA\u10D8 \u10D5\u10D4\u10E0\u10E1\u10D8\u10D0 \u10D0\u10E5\u10D5\u10E1. \u10DD\u10E0\u10D8\u10D5\u10D4\u10DB \u10D2\u10D0\u10DC\u10D0\u10D0\u10EE\u10DA\u10D4\u10D7 \u10D2\u10D5\u10D4\u10E0\u10D3\u10D8.":s?e.here?t.rdy?"\u10D5\u10D4\u10DA\u10DD\u10D3\u10D4\u10D1\u10D8\u10D7 \u10DB\u10D4\u10D2\u10DD\u10D1\u10D0\u10E0\u10E1":i.r===t.next?"\u10DB\u10D4\u10D2\u10DD\u10D1\u10D0\u10E0\u10D8 \u10DB\u10D6\u10D0\u10D3\u10D0\u10D0":"\u10DD\u10E0\u10D8\u10D5\u10D4 \u10D0\u10E5 \u10EE\u10D0\u10E0\u10D7":"\u10D9\u10D0\u10D5\u10E8\u10D8\u10E0\u10D8 \u10E1\u10E3\u10E1\u10E2\u10D8\u10D0":t.msg||(t.host?"\u10E3\u10D7\u10EE\u10D0\u10E0\u10D8 \u10DB\u10D4\u10D2\u10DD\u10D1\u10D0\u10E0\u10E1 \u10D4\u10E1 \u10D9\u10DD\u10D3\u10D8":"\u10D5\u10D4\u10EB\u10D4\u10D1\u10D7 \u10DD\u10D7\u10D0\u10EE\u10E1")}}orbitInput(t){let e=this.stage.orbit,i=this.hv,s=this.pads.look||[0,0,0];(s[0]||s[1]||s[2])&&(i.spin=!1),i.spin&&(e.yaw+=t*.22),e.yaw-=s[0]*t*2.6,e.pitch=Math.max(-.16,Math.min(.75,e.pitch+s[1]*t*1.6)),this.zoom(1+s[2]*t*1.2)}drag(t,e){if(this.scr!=="hero")return;let i=this.stage.orbit;this.hv.spin=!1,i.yaw-=t*.0085,i.pitch=Math.max(-.16,Math.min(.75,i.pitch+e*.005))}zoom(t){if(this.scr!=="hero")return;let e=this.stage.orbit;e.d=Math.max(.75,Math.min(4.6,e.d*t));let i=Math.max(0,Math.min(1,(e.d-.75)/2));e.ty=1+(1.6-1)*(1-i)**1.2}quality(t){if(!this.auto||this.scr==="load"||this.busy||t<=0)return;let e=this.fms;if(e.push(t),this.qn===void 0&&(this.qn=0),this.qn===0&&e.length<6)return;if(this.qn===0){e.length=0,this.qn=1;return}let i=this.qn<6?24:90,s=0;for(let a of e)s+=a;if(e.length<i&&s<1.6)return;let r=[...e].sort((a,o)=>a-o)[e.length>>1];if(e.length=0,this.qn++,r<1/54&&this.trial&&this.g.tier===1&&this.scr==="title"){++this.fastN>=3&&(this.trial=0,this.g.tier=0,this.save.at=0,this.resize(),this.store());return}this.fastN=0,r>1/42&&this.g.tier<Zn.length-1?(this.trial=0,this.slowN=(this.slowN||0)+1,(this.slowN>=2||r>1/30)&&(this.g.tier=Math.min(Zn.length-1,this.g.tier+(r>1/15?2:1)),this.save.at=this.g.tier,this.slowN=0,this.resize(),this.store())):this.slowN=0}};var sn=Math.PI*2;function $d(n){let t=n==="bekaWin",e=11,i=()=>(e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/2147483648-1),s=t?16:34,r=t?0:3.2,a=t?0:1.5,o=N=>t?120:102+62*Math.min(1,Math.max(0,N/32))**1.15,l=[r];for(let N=0;N<s;N++)l.push(l[N]+120/o(N));let c=N=>{let ht=Math.min(s-1,Math.floor(N/8));return l[ht]+(N-ht*8)/8*(l[ht+1]-l[ht])},h=Math.round((l[s]+a)*32e3),u=new Float32Array(h),f=new Float32Array(h),d=(N,ht,$,vt=0)=>{let mt=Math.round(ht*32e3)+h,dt=$*(1-Math.max(0,vt)),nt=$*(1+Math.min(0,vt));for(let gt=0;gt<N.length;gt++){let Ft=(mt+gt)%h;u[Ft]+=N[gt]*dt,f[Ft]+=N[gt]*nt}},m=(N,ht)=>{let $=new Float32Array(Math.ceil(N*32e3));for(let vt=0;vt<$.length;vt++)$[vt]=ht(vt/32e3);return $},_=0,p=0,g=0,v=0,b=0,y=0,w=(N,ht)=>{let $=i();return v+=($-v)*N,b+=(v-b)*N,y+=(b-y)*ht,b-y},M=m(.45,N=>{let ht=92+74*Math.exp(-N*42);return _+=sn*ht/32e3,p+=sn*ht*1.59/32e3,g+=sn*ht*2.14/32e3,Math.tanh(1.7*Math.min(1,N/.0012)*(Math.sin(_)*Math.exp(-N/.09)+.45*Math.sin(p)*Math.exp(-N/.055)+.24*Math.sin(g)*Math.exp(-N/.035)+w(.4,.05)*2*Math.exp(-N/.006)))});_=p=0;let x=m(.16,N=>(_+=sn*(415+110*Math.exp(-N*90))/32e3,p+=sn*690/32e3,Math.min(1,N/5e-4)*(.55*Math.sin(_)*Math.exp(-N/.026)+.34*Math.sin(p)*Math.exp(-N/.017)+w(.8,.25)*2.6*Math.exp(-N/.009))));_=0;let T=m(.1,N=>(_+=sn*318/32e3,Math.min(1,N/8e-4)*(.4*Math.sin(_)*Math.exp(-N/.018)+w(.65,.2)*1.5*Math.exp(-N/.007)))),C=t?.95:.86,R=.6,L=(N,ht,$,vt)=>d(N,c(ht)+i()*.0035,$*C*(N===M?R:1)*(1+i()*.08),vt),k=(N,ht,$,vt,mt)=>{for(let dt=0;dt<ht;dt++)d(dt%2?T:x,N+$*dt/ht+i()*.003,(vt+(mt-vt)*dt/ht)*C,.2)},O=(N,ht)=>{let $=N*8,vt=N%4===3,mt=N%8===7;L(M,$,.95,-.05),L(M,$+5,.66,-.05),vt&&L(M,$+3,.55,-.05),ht>1&&N%2&&L(M,$+6,.4,-.05);for(let[dt,nt]of[[1,.16],[3,.4],[4,.52],[7,.44]])mt&&dt>3||L(dt===1?T:x,$+dt,nt,.22);if(ht>0)for(let[dt,nt]of[[2,.24],[6,.24],[1,.1]])mt&&dt>3||L(T,$+dt,nt,.28);if(ht>1)for(let dt of[2.5,6.5])mt&&dt>3||L(T,$+dt,.13,.3);if(mt)for(let dt=0;dt<8;dt++)L(dt%2?T:x,$+4+dt/2,.22+.05*dt,.2)},D=N=>.4/(1+((N-700)/260)**2)+1.1/(1+((N-1350)/380)**2)+.95/(1+((N-2900)/600)**2)+.42/(1+((N-4400)/900)**2),V={},Y=N=>{let ht=Math.round(N);if(V[ht])return V[ht];let $=new Float32Array(1025),vt=0;for(let mt=1;mt*N<9500;mt++){let dt=D(mt*N)*mt**-.12;vt+=dt*dt;let nt=mt*mt*.21;for(let gt=0;gt<1025;gt++)$[gt]+=dt*Math.sin(sn*mt*gt/1024+nt)}vt=1/Math.sqrt(vt);for(let mt=0;mt<1025;mt++)$[mt]*=vt;return V[ht]=$},G=[1,1.125,1.196,1.335,1.5,1.683,1.79],ot=N=>493.88*2**Math.floor(N/7)*G[(N%7+7)%7];function X(N,ht){for(let $=0;$<N.length;$++){let[vt,mt,dt,nt]=N[$],gt=ot(mt),Ft=Y(gt),Vt=N[$-1],pe=N[$+1],_e=Vt&&Math.abs(Vt[0]+Vt[2]-vt)<.02,ri=pe&&Math.abs(vt+dt-pe[0])<.02,$e=_e&&Vt[1]===mt,ke=Math.ceil((dt+(ri?.01:.05))*32e3),z=new Float32Array(ke),Ge=ot(mt+1),Me=_e&&!$e?ot(Vt[1]):gt*.94,Ae=2*sn/32e3,Et=0,Oe=0;for(let Kt=0;Kt<ke;Kt++){let Gt=Kt/32e3,P=gt+(Me-gt)*Math.exp(-Gt/(_e?.006:.026)),E=1;if($e&&Gt<.024&&(P=Ge),nt===1&&Gt>.034&&Gt<.072&&(P=Ge),nt===2){let ct=Gt*12.5%1;Gt>.05&&Gt<dt*.82&&ct<.48&&(P=Ge)}nt===3&&Gt>dt*.55&&(P*=1-.06*((Gt-dt*.55)/(dt*.45+.01))**2),dt>.3&&(P*=1+.01*Math.sin(sn*5.4*Gt+$)*Math.min(1,Math.max(0,(Gt-.18)/.25))),P*=1+ht.d+.0016*Math.sin(sn*2.3*(vt+Gt)+ht.p*9),Et+=P/32e3,Et-=Math.floor(Et);let q=Et*1024,pt=q|0;Oe+=(i()-Oe)*.5,E=Math.min(1,Gt/(_e?.005:.016))*Math.min(1,Math.max(0,(ke/32e3-Gt)/(ri?.01:.045)))*(1+.22*Math.exp(-Gt/.03)),z[Kt]=Math.tanh((Ft[pt]+(Ft[pt+1]-Ft[pt])*(q-pt))*1.25*(.91+.09*Math.sin(sn*31*Gt+$)))*E+Oe*.045*E}d(z,vt,ht.g*(N[$][4]||1),ht.p)}}let it=[[4,4,1],[5,4,2],[7,3,1]],rt={a:[[0,4,3,1],[3,4,1],...it],b:[[0,4,1],[1,4,2],[3,4,1],...it],m5:[[0,4,2],[2,4,1],[3,4,1],...it],m21:[[0,6,2,1],[2,4,1],[3,3,1],...it],r:[[0,6,1],[1,5,1],[2,4,1],[3,3,1],...it],s:[[0,6,1],[1,6,2],[3,5,1],...it],t:[[0,7,2,1],[2,6,1],[3,5,1],...it],h:[[0,8,1],[1,8,2],[3,7,1],[4,7,1],[5,6,2],[7,5,1]],w:[[0,7,3,2],[3,6,1],[4,7,1],[5,6,2],[7,5,1]],z:[[0,4,6,2],[6,3,1],[7,4,1]]},Nt={a:[[0,0,3],[3,3,1],[4,2,1],[5,2,2],[7,1,1]],b:[[0,0,3],[3,3,1],[4,2,1],[5,2,2],[7,1,1]],d:[[0,2,3],[3,2,1],[4,2,1],[5,2,2],[7,1,1]],m5:[[0,2,2],[2,2,1],[3,2,1],[4,2,1],[5,2,2],[7,1,1]],m21:[[0,0,4],[4,2,1],[5,2,2],[7,1,1]]},Xt=(N,ht,$)=>ht.split(" ").flatMap((vt,mt)=>N[vt].map(([dt,nt,gt,Ft])=>{let Vt=c(($+mt)*8+dt);return[Vt,nt,c(($+mt)*8+dt+gt)-Vt,Ft,dt===0||dt===5?1.06:.92]})),tt={g:.15,p:-.22,d:0},bt={g:.105,p:.3,d:.0022},yt=(N,ht,$=0,vt=.62)=>X([[c(N*8),$,c((N+ht)*8-.4)-c(N*8),0,vt]],bt);if(t){X(Xt(rt,"r a b b m5 b m21 b t h t h w h r z",0),tt),yt(0,4),X(Xt(Nt,"m5 b m21 b",4),bt),yt(8,4),yt(12,4);for(let N=0;N<16;N++)O(N,N<4?1:2)}else{X([[.1,6,1.05,2],[1.15,5,.13],[1.28,4,.17],[1.45,3,.24,1],[1.69,2,.16],[1.85,2,.12],[1.97,1,.42,1],[2.39,1,.16],[2.55,0,.5]],{...tt,g:.165}),X([[.35,0,2.62,0,.6]],bt),k(.1,16,1.2,.1,.34),d(M,1.3,.5,-.05),k(1.75,16,1.4,.1,.5),d(M,1.7,.45,-.05),X(Xt(rt,"a a a m5 a b b a  b a b b b b b b  m21 a s b r b t b  h w h b t m21 r b".replace(/ +/g," "),0),tt),X(Xt(Nt,"a a d m5 a b d a b a b d d d b b",0),bt),yt(16,4),yt(20,4),yt(24,4),X(Xt(Nt,"b m21 b b",28),bt);let N=256,ht=($,vt)=>X($.map(([mt,dt,nt,gt])=>{let Ft=c(N+mt);return[Ft,dt,c(N+mt+nt)-Ft,gt,1.05]}),vt);ht([[0,4,1],[1,4,2],[3,4,1],[4,4,1],[5,4,3],[8,3,7.5,3]],tt),ht([[0,0,3],[3,3,1],[4,2,1],[5,2,3],[8,3,7.5,3]],bt);for(let $=0;$<32;$++)O($,$<8?0:$<20?1:2);for(let $ of[0,5,8])L(M,N+$,.95,-.05);for(let $ of[3,4,7,8])L(x,N+$,.5,.22)}for(let N of[u,f]){let ht=N.slice(),$=[[.067,.15],[.141,.1],[.253,.06]];for(let[vt,mt]of $){let dt=Math.round(vt*32e3*(N===u?1:1.09)),nt=0;for(let gt=0;gt<h;gt++)nt+=(ht[gt]-nt)*.45,N[(gt+dt)%h]+=nt*mt}}let Bt=0;for(let N=0;N<h;N++)Bt=Math.max(Bt,Math.abs(u[N]),Math.abs(f[N]));let St=(t?.92:.8)/Math.tanh(1.5);for(let N=0;N<h;N++)u[N]=Math.tanh(u[N]/Bt*1.5)*St,f[N]=Math.tanh(f[N]/Bt*1.5)*St;return[u,f]}var In=32e3,Bh=n=>Math.ceil(n*In),es=Math.PI*2,rn=7,zh=()=>(rn=Math.imul(rn^rn>>>15,1|rn),rn^=rn+Math.imul(rn^rn>>>7,61|rn),((rn^rn>>>14)>>>0)/2147483648-1),Ye=n=>new Float32Array(Bh(n)),ae=(n,t,e=0,i=1)=>{let s=Bh(e);for(let r=0;r<t.length&&s+r<n.length;r++)n[s+r]+=t[r]*i;return n};function Ve(n,t,e,i){let s=Ye(n),r=0,a=0,o=0;for(let l=0;l<s.length;l++){let c=l/In,h=typeof t=="function"?t(c):t,u=1-Math.exp(-es*h/In),f=1-Math.exp(-es*(typeof e=="function"?e(c):e)/In),d=zh();r+=(d-r)*u,o+=(r-o)*u,a+=(o-a)*f,s[l]=(o-a)*i(c)}return s}function yi(n,t,e,i=1){let s=Ye(n),r=0;for(let a=0;a<s.length;a++){let o=a/In;r+=es*t(o)/In,s[a]=Math.sin(r)*e(o)*i}return s}var Ss=(n,t)=>{for(let e=0;e<n.length;e++)n[e]=Math.tanh(n[e]*t)/Math.tanh(t);return n},ye=(n,t)=>e=>e<n?e/n:Math.exp(-(e-n)/t),ws=(n,t,e,i,s=1.2)=>{let r=Ye(s);return ae(r,yi(s,a=>t+(n-t)*Math.exp(-a*28),ye(.002,e)),0,.9),ae(r,yi(s*.6,a=>t*1.59+(n-t)*.6*Math.exp(-a*30),ye(.002,e*.45)),0,.35),ae(r,yi(s*.4,a=>t*2.3,ye(.001,e*.25)),0,.2),ae(r,Ve(.1,2600,300,ye(8e-4,.012)),0,i),Ss(r,1.4)};function Fl(n,t=1.8,e=.5){let i=Ye(t),s=Math.round(In/n),r=new Float32Array(s),a=0;for(let c=0;c<s;c++)a+=(zh()-a)*e,r[c]=a;let o=0,l=0;for(let c=0;c<i.length;c++){let h=r[o],u=r[(o+1)%s];l=.5*(h+u)*.9965,r[o]=l,i[c]=h*2.2*Math.min(1,(i.length-c)/2e3),o=(o+1)%s}return i}function Zd(n=4){let t=Ye(n),e=[[1,1,1.5],[1.48,.7,1.1],[2.09,.55,.9],[2.56,.5,.7],[3.31,.4,.5],[4.17,.3,.35],[5.4,.22,.22],[6.8,.16,.14]];for(let[i,s,r]of e)ae(t,yi(n,a=>172*i*(1+.004*Math.exp(-a*3)),a=>Math.min(1,a/.004)*Math.exp(-a/r)*(1+.25*Math.sin(a*es*(1.3+i)))),0,s*.22);return ae(t,Ve(.05,5e3,700,ye(.001,.012)),0,.3),t}var Jd={whoosh1:()=>Ve(.22,n=>900+3200*Math.sin(Math.min(1,n/.2)*Math.PI),500,n=>Math.sin(Math.min(1,n/.2)*Math.PI)**2*.9),whoosh2:()=>Ve(.34,n=>500+2400*Math.sin(Math.min(1,n/.32)*Math.PI),220,n=>Math.sin(Math.min(1,n/.32)*Math.PI)**2*1.3),hit1:()=>{let n=Ye(.4);return ae(n,yi(.3,t=>70+130*Math.exp(-t*60),ye(.001,.055)),0,.9),ae(n,Ve(.2,3800,350,ye(6e-4,.02)),0,1.1),ae(n,Ve(.28,900,120,ye(.002,.045)),0,1),Ss(n,1.8)},hit2:()=>{let n=Ye(.7);return ae(n,yi(.6,t=>48+150*Math.exp(-t*45),ye(.001,.12)),0,1.1),ae(n,Ve(.25,4600,300,ye(5e-4,.028)),0,1.3),ae(n,Ve(.4,700,80,ye(.002,.08)),0,1.4),ae(n,Ve(.3,5200,1800,ye(.012,.05)),.01,.35),Ss(n,2.4)},hit3:()=>{let n=Ye(1.5);return ae(n,yi(1.4,t=>34+170*Math.exp(-t*30),ye(.001,.34)),0,1.3),ae(n,Ve(.3,5200,250,ye(5e-4,.035)),0,1.4),ae(n,Ve(.9,420,50,ye(.003,.2)),0,1.7),ae(n,ws(120,52,.5,.5),0,.7),Ss(n,2.6)},block:()=>{let n=Ye(.35);return ae(n,yi(.25,t=>95+90*Math.exp(-t*70),ye(.001,.04)),0,.8),ae(n,Ve(.2,1500,250,ye(8e-4,.028)),0,1.2),ae(n,Ve(.12,3e3,1200,ye(5e-4,.008)),0,.5),Ss(n,1.5)},parry:()=>{let n=Ye(.7);return ae(n,Ve(.12,5200,1500,ye(5e-4,.012)),0,.8),ae(n,yi(.6,()=>1180,ye(.001,.1)),0,.16),ae(n,yi(.6,()=>1777,ye(.001,.07)),0,.1),ae(n,Ve(.3,t=>5200-9e3*t,900,ye(.01,.07)),0,.5),n},step:()=>{let n=Ye(.16);return ae(n,yi(.14,t=>62+50*Math.exp(-t*60),ye(.002,.025)),0,.5),ae(n,Ve(.12,700,120,ye(.003,.022)),0,.6),n},fall:()=>{let n=Ye(.9);return ae(n,yi(.7,t=>44+70*Math.exp(-t*30),ye(.002,.13)),0,1.2),ae(n,Ve(.5,650,60,ye(.002,.09)),0,1.8),ae(n,Ve(.4,2600,500,ye(.02,.07)),.03,.5),ae(n,yi(.4,t=>50+50*Math.exp(-t*30),ye(.002,.08)),.16,.6),Ss(n,2)},charge:()=>{let n=Ye(1);return ae(n,ws(130,46,.5,.6),0,1),ae(n,Ve(.95,t=>200+3600*(t/.95)**2,120,t=>(t/.95)**1.5*.7),0,.8),ae(n,yi(.95,t=>70+90*t*t,t=>t/.95*.35),0,1),Ss(n,1.6)},gong:Zd,taiko:()=>ws(130,52,.55,.6),tick:()=>{let n=Ye(.06);return ae(n,yi(.05,()=>720,ye(.001,.01)),0,.35),ae(n,Ve(.03,4e3,900,ye(5e-4,.004)),0,.3),n},ok:()=>{let n=Ye(.5);return ae(n,ws(210,120,.12,.5,.5),0,.8),n},good:()=>{let n=Ye(1.4);return[293.7,440,587.3].forEach((t,e)=>ae(n,Fl(t,1.2),e*.09,.5)),n},belt:()=>{let n=Ye(4.5);return ae(n,Zd(4.2),0,.8),[146.8,220,293.7,392,440].forEach((t,e)=>ae(n,Fl(t,2.2),.25+e*.16,.5)),n}};function Ux(n){if(n==="beka"||n==="bekaWin")return $d(n);let t=n==="menu"?72:104,e=60/t,i=8,s=i*4*e,r=Ye(s),a=Ye(s),o=(y,w,M,x=0)=>{let T=w%(i*4)*e,C=Bh(T),R=M*(1-Math.max(0,x)),L=M*(1+Math.min(0,x));for(let k=0;k<y.length;k++){let O=(C+k)%r.length;r[O]+=y[k]*R,a[O]+=y[k]*L}},l=ws(120,48,.6,.35,1.6),c=ws(170,82,.28,.5,.8),h=ws(420,300,.05,.9,.25),u=(()=>{let y=Ye(.08);return ae(y,yi(.06,()=>980,ye(6e-4,.01)),0,.5),ae(y,Ve(.04,5e3,1500,ye(4e-4,.005)),0,.5),y})();if(n==="menu")for(let y=0;y<i;y++)o(l,y*4,.75),y%2&&o(l,y*4+2.5,.4),y%4===3&&(o(c,y*4+3,.35,-.3),o(c,y*4+3.5,.45,.3));else for(let y=0;y<i;y++){let w=y%4===3;for(let M of w?[0,1.5,2,2.5,3,3.5]:[0,1.5,2.75])o(l,y*4+M,M?.62:.95);for(let M of[1,3])o(c,y*4+M,.55,-.35);if(y%2)for(let M of[2.25,3.5])o(c,y*4+M,.4,.4);for(let M=0;M<16;M++){let x=[1,0,.4,.5,.8,0,.4,.5,.9,.4,0,.5,.8,0,.6,.6][M]*(w&&M>8?1.3:1);x&&o(h,y*4+M/4,x*.2,.35)}for(let M of[.5,2.5])o(u,y*4+M,.22,-.5)}let f=146.83,d=[1,16/15,4/3,3/2,16/9,2],m=n==="menu"?[[0,0,3],[3,3,2],[6,4,1.5],[8,2,3],[11,1,2],[14,0,2],[16,3,3],[19,5,2],[22,4,2],[24,2,3],[27,1,2.5],[30,0,2]]:[[0,0,1],[.75,0,1],[1.5,3,1],[3,2,1],[4,1,1],[5.5,0,2],[8,0,1],[8.75,0,1],[9.5,4,1],[11,3,1],[12,2,1],[13.5,1,2],[16,5,1],[17.5,4,1],[18.75,3,1],[20,2,1],[21.5,3,2],[24,3,1],[24.75,2,1],[25.5,1,1],[27,0,1],[28,1,1],[29.5,0,2]];for(let[y,w,M]of m){let x=Fl(f*d[w],Math.min(2.4,M*e+1),n==="menu"?.35:.6);o(x,y,n==="menu"?.34:.26,-.15),n!=="menu"&&y%4===0&&o(Fl(f*d[w]/2,1.6,.4),y,.26,.1)}let _=0,p=0,g=r.length;for(let y=0;y<g;y++){let w=y/In,M=es*w,x=Math.round(f/2*s)/s,T=.5+.5*Math.sin(es*w/s*2),C=(Math.sin(M*x)+.5*Math.sin(M*Math.round(f*s)/s)+.22*T*Math.sin(M*Math.round(f*1.5*s)/s)+.12*Math.sin(M*Math.round(f*2*s)/s))*(n==="menu"?.085:.06);r[y]+=C*(1+.2*Math.sin(es*w/s*3)),a[y]+=C*(1-.2*Math.sin(es*w/s*3))}let v=0;for(let y=0;y<g;y++)v=Math.max(v,Math.abs(r[y]),Math.abs(a[y]));let b=.92/Math.tanh(1.25);for(let y=0;y<g;y++)r[y]=Math.tanh(r[y]/v*1.25)*b,a[y]=Math.tanh(a[y]/v*1.25)*b;return[r,a]}var Ol=class{constructor(){this.on=!0,this.music=!0,this.b={},this.r={},this.cur=null}start(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(t)try{let e=this.c=new t;this.out=e.createDynamicsCompressor(),this.out.threshold.value=-10,this.out.ratio.value=4,this.end=e.createGain(),this.end.gain.value=.6,this.out.connect(this.end),this.end.connect(e.destination),this.sg=e.createGain(),this.sg.gain.value=this.on?.9:0,this.sg.connect(this.out),this.mg=e.createGain(),this.mg.gain.value=0,this.mg.connect(this.out),this.room(e)}catch(e){console.error(e),this.c=null}}room(t){try{let e=t.sampleRate,i=t.createBuffer(2,Math.ceil(1.1*e),e);for(let a=0;a<2;a++){let o=i.getChannelData(a),l=0;for(let c=0;c<o.length;c++){let h=c/e;l+=(zh()-l)*(.55*Math.exp(-h*2.2)+.08)*Math.min(1,32e3/e),o[c]=l*Math.exp(-h*5.2)*(h<.008?0:1)}}let s=t.createConvolver();s.buffer=i,this.wet=t.createGain(),this.wet.gain.value=.55,s.connect(this.wet),this.wet.connect(this.out),this.sg.connect(s);let r=t.createGain();r.gain.value=.25,this.mg.connect(r),r.connect(s)}catch(e){console.error(e)}}raw(t){return this.r[t]||(this.r[t]=t.startsWith("m:")?Ux(t.slice(2)):[Jd[t]()])}async prep(t){for(let e of[...Object.keys(Jd),"m:menu"]){if(!this.b[e])try{this.raw(e)}catch(i){console.error(i)}await t?.()}}buffer(t){if(!this.b[t]){let e=this.raw(t);delete this.r[t];let i=this.c.createBuffer(e.length,e[0].length,In);e.forEach((s,r)=>i.copyToChannel(s,r)),this.b[t]=i}return this.b[t]}play(t,e=1,i=1,s=0){if(!(!this.c||!this.on))try{let r=this.c.createBufferSource();r.buffer=this.buffer(t),r.playbackRate.value=i*(.97+Math.random()*.06);let a=this.c.createGain();a.gain.value=e,r.connect(a);let o=a;s&&this.c.createStereoPanner&&(o=this.c.createStereoPanner(),o.pan.value=Math.max(-.8,Math.min(.8,s)),a.connect(o)),o.connect(this.sg),r.start()}catch{}}ready(t){try{this.c?this.buffer("m:"+t):this.raw("m:"+t)}catch{}}song(t){if(this.want=t,!this.c||this.cur===t)return;let e=this.c,i=e.currentTime;if(this.src){let a=this.src;a.g.gain.cancelScheduledValues(i),a.g.gain.setTargetAtTime(0,i,.25),a.s.stop(i+1.5)}if(this.cur=t,this.src=null,!t)return;let s=e.createBufferSource(),r=e.createGain();s.buffer=this.buffer("m:"+t),s.loop=!0,r.gain.value=0,r.gain.setTargetAtTime(1,i,.4),s.connect(r),r.connect(this.mg),s.start(),this.src={s,g:r},this.level()}tap(){if(!this.c)return null;let t=this.c.createMediaStreamDestination();return this.end.connect(t),{stream:t.stream,end:()=>{try{this.end.disconnect(t)}catch{}}}}level(t=1){this.c&&(this.sg.gain.value=this.on?.9:0,this.mg.gain.setTargetAtTime(this.music?.3*t:0,this.c.currentTime,.12))}};var Bi=document.getElementById("root"),Vl=document.getElementById("v"),sa=document.getElementById("u"),Oi=new Ol,Wl=matchMedia("(pointer:coarse)").matches,Hl=Wl,ar=!1,pn=0,na=0,Fx={get(){try{return JSON.parse(localStorage.getItem("ortabrdzola")||"null")}catch{return null}},set(n){try{localStorage.setItem("ortabrdzola",JSON.stringify(n))}catch{}}},Bl=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n))||0;function ep(){let n=innerWidth,t=innerHeight;ar=Hl&&t>n*1.05,pn=ar?t:n,na=ar?n:t,Bi.style.width=pn+"px",Bi.style.height=na+"px",Bi.style.transform=ar?`translateX(${n}px) rotate(90deg)`:"none";let e=Math.min(devicePixelRatio||1,(Wl?2300:3e3)/pn,3),i=Math.min(devicePixelRatio||1,3);sa.width=Math.round(pn*i),sa.height=Math.round(na*i);let s=Bl("--st"),r=Bl("--sr"),a=Bl("--sb"),o=Bl("--sl");return{w:pn,h:na,dpr:e,udpr:i,safe:ar?[r,a,o,s]:[s,r,a,o]}}var Ox={"arena_arseni":3834032,"arena_beka":5234856,"arena_hana":3432076,"arena_kaio":4757744,"arena_roko":4110508,"arena_taiga":4149204,"arena_temple":4634300,"arena_vei":3792164,"arseni":4587549,"beka":4812788,"daviti":4147388,"gela":4367864,"hall":3961796,"hana":4567705,"irakli":4131532,"kaio":4536490,"luka":4257248,"moves":326284,"moves_arseni":515164,"moves_beka":507424,"moves_demo":45284,"moves_hana":314344,"moves_kaio":285512,"moves_niran":231480,"moves_roko":255568,"moves_taiga":506888,"moves_vei":250476,"niran":4063101,"rati":4753184,"roko":4981360,"sandro":4419352,"taiga":4352512,"vei":4249573};async function Bx(n,t){let e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);let i=+e.headers.get("content-length")||Ox[n.split("/").pop().slice(0,-4)]||42e5;if(!e.body){let c=await e.arrayBuffer();return t(1),c}let s=e.body.getReader(),r=[],a=0;for(;;){let{done:c,value:h}=await s.read();if(c)break;r.push(h),a+=h.length,t(Math.min(1,a/i))}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return t(1),o.buffer}var zx=({bytes:n,type:t})=>createImageBitmap(new Blob([n],{type:t||"image/jpeg"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),Hx=sa.getContext("2d");ep();var jd=()=>!!document.fullscreenElement,Zt=globalThis.game=new Ul({build:"e98df71372",canvas:Vl,ctx:Hx,size:ep,fetch:Bx,decode:zx,sound:Oi,store:Fx,touch:()=>Hl,phone:Wl,breathe:()=>new Promise(n=>setTimeout(n,0)),isFull:jd,fullscreen(){try{jd()?document.exitFullscreen():document.documentElement.requestFullscreen?.({navigationUI:"hide"})?.then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}catch{}}}),Gx=["video/mp4;codecs=avc1.4D0028,mp4a.40.2","video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm","video/mp4"],zl=(()=>{try{return globalThis.MediaRecorder&&HTMLCanvasElement.prototype.captureStream?Gx.find(n=>MediaRecorder.isTypeSupported(n)):null}catch{return null}})(),Vh=null;zl&&typeof claude<"u"&&claude.use?.("downloads").then(n=>Vh=n).catch(()=>{});Zt.o.film={can:!!zl,start(){try{let n=document.createElement("canvas"),t=Math.min(1,1280/pn);n.width=Math.round(pn*Math.max(t,Math.min(1.5,1280/pn))/2)*2,n.height=Math.round(n.width*na/pn/2)*2;let e=n.getContext("2d",{alpha:!1}),i=n.captureStream(30),s=Oi.tap(),r=new MediaRecorder(new MediaStream([...i.getVideoTracks(),...s?s.stream.getAudioTracks():[]]),{mimeType:zl,videoBitsPerSecond:7e6}),a=[],o=!0;r.ondataavailable=c=>{c.data.size&&a.push(c.data)},r.start(1e3);let l=()=>{o=!1,s?.end(),i.getTracks().forEach(c=>c.stop())};return{frame(){o&&(e.drawImage(Vl,0,0,n.width,n.height),e.drawImage(sa,0,0,n.width,n.height))},stop(){return new Promise((c,h)=>{r.onstop=()=>{l();let u=zl.split(";")[0];c(a.length?new File(a,"ortabrdzola."+(u.endsWith("mp4")?"mp4":"webm"),{type:u}):null)},r.onerror=h;try{r.stop()}catch(u){h(u)}})},cancel(){r.onstop=null;try{r.stop()}catch{}l()}}}catch(n){return console.error(n),null}},async send(n){if(!n)return;let t=async()=>{if(Vh){await Vh.save({filename:n.name,data:n});return}let e=URL.createObjectURL(n),i=document.createElement("a");i.href=e,i.download=n.name,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(e),6e4)};try{if(Wl&&navigator.canShare?.({files:[n]})){await navigator.share({files:[n],title:"\u10DD\u10E0\u10D7\u10D0\u10D1\u10E0\u10EB\u10DD\u10DA\u10D0"});return}}catch(e){if(e.name==="AbortError")return}try{await t()}catch{}}};var Wh=n=>{Zt.stop=!0,Zt.ui.load(0,n)};addEventListener("resize",()=>{Zt.resize(),Zt.dirty=!0});document.addEventListener("fullscreenchange",()=>setTimeout(()=>{Zt.resize(),Zt.dirty=!0},60));Vl.addEventListener("webglcontextlost",n=>{n.preventDefault(),Wh(["\u10D2\u10E0\u10D0\u10E4\u10D8\u10D9\u10D0 \u10E8\u10D4\u10E9\u10D4\u10E0\u10D3\u10D0. \u10D2\u10D0\u10DC\u10D0\u10D0\u10EE\u10DA\u10D4 \u10D2\u10D5\u10D4\u10E0\u10D3\u10D8."])});var ip=n=>ar?[n.clientY,innerWidth-n.clientX]:[n.clientX,n.clientY],Ti=new Map,Gl=Zt.touch;Gl.pr={};Gl.bits=0;var Ln=()=>Zt.scr==="fight"||Zt.scr==="train";function or(){let n={},t=0;for(let e of Ti.values())if(e.k==="j"){let i=e.x-e.x0,s=e.y-e.y0,r=Zt.ui.stick[2],a=Math.hypot(i,s)||1,o=Math.min(1,a/r);i=i/a*o,s=s/a*o,n.j=1,n.jx=Math.round(i*20)/20,n.jy=Math.round(s*20)/20,n.jx0=e.bx,n.jy0=e.by,o>.34&&(i>.3&&(t|=ut.F),i<-.3&&(t|=ut.K),s<-.42&&(t|=ut.U),s>.42&&(t|=ut.D))}else e.k&&(n[e.k]=1,t|={P:ut.P,Q:ut.Q,G:ut.G,X:ut.P|ut.Q,S:ut.S}[e.k]);Gl.pr=n,Gl.bits=t}function np(n,t){let e=Zt.ui.pads||Zt.ui.layout(),i=null,s=1.45;for(let r in e){let[a,o,l]=e[r],c=Math.hypot(n-a,t-o)/l;c<s&&(s=c,i=r)}return i}var sp=n=>n.target!==sa&&n.target!==Vl&&n.target!==Bi&&n.target;Bi.addEventListener("pointerdown",n=>{if(sp(n))return;n.preventDefault(),Oi.start(),Oi.want&&Oi.song(Oi.want),n.pointerType==="touch"&&!Hl&&(Hl=!0,Zt.resize());let[t,e]=ip(n),i={x:t,y:e,x0:t,y0:e,t:n.pointerType,m:0};Ti.set(n.pointerId,i);try{Bi.setPointerCapture(n.pointerId)}catch{}if(Ln()){if(Zt.tap(t,e)){Ti.delete(n.pointerId);return}n.pointerType==="touch"&&!Zt.pads.on&&(t<pn*.45?(i.k="j",i.bx=t,i.by=e):i.k=np(t,e),or())}},{passive:!1});Bi.addEventListener("pointermove",n=>{let[t,e]=ip(n),i=Ti.get(n.pointerId);if(!i){if(n.pointerType==="mouse"&&!Ln()){let a=Zt.ui.btn.findIndex(o=>t>=o.x&&t<=o.x+o.w&&e>=o.y&&e<=o.y+o.h);a>=0&&a!==Zt.ui.focus&&(Zt.ui.focus=a,Zt.dirty=!0),Bi.style.cursor=a>=0?"pointer":"default"}return}let s=t-i.x,r=e-i.y;if(i.x=t,i.y=e,i.m+=Math.abs(s)+Math.abs(r),Ln()){if(i.k&&i.k!=="j"){let a=np(t,e);a&&a!==i.k&&(i.k=a)}if(i.k==="j"){let a=Zt.ui.stick[2],o=Math.hypot(t-i.x0,e-i.y0);if(o>a*1.25){let l=1-a*1.25/o;i.x0+=(t-i.x0)*l,i.y0+=(e-i.y0)*l,i.bx=i.x0,i.by=i.y0}}or();return}if(Ti.size===2){let[a,o]=[...Ti.values()],l=Math.hypot(a.x-o.x,a.y-o.y);Ti.d&&Zt.zoom(Ti.d/l),Ti.d=l}else Zt.drag(s,r)});var rp=n=>{let t=Ti.get(n.pointerId);if(t){if(Ti.delete(n.pointerId),Ti.size<2&&(Ti.d=0),t.k){or();return}!Ln()&&t.m<14&&n.type==="pointerup"&&Zt.scr!=="load"&&Zt.tap(t.x,t.y),or()}};Bi.addEventListener("pointerup",rp);Bi.addEventListener("pointercancel",rp);Bi.addEventListener("contextmenu",n=>n.preventDefault());Bi.addEventListener("wheel",n=>{n.preventDefault(),Zt.zoom(Math.exp(n.deltaY*.0012))},{passive:!1});for(let n of["touchstart","touchmove","gesturestart"])Bi.addEventListener(n,t=>{sp(t)||t.preventDefault()},{passive:!1});var ap={ArrowLeft:ut.K,KeyA:ut.K,ArrowRight:ut.F,KeyD:ut.F,ArrowUp:ut.U,KeyW:ut.U,ArrowDown:ut.D,KeyS:ut.D,KeyJ:ut.P,KeyZ:ut.P,KeyK:ut.Q,KeyX:ut.Q,KeyL:ut.G,KeyC:ut.G,Space:ut.G,KeyI:ut.S,KeyV:ut.S,KeyU:ut.P|ut.Q,KeyB:ut.P|ut.Q},Xl=new Set,Hh={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Enter:"ok",Space:"ok",KeyJ:"ok",Escape:"back",Backspace:"back"};addEventListener("keydown",n=>{if(!(n.metaKey||n.ctrlKey||n.altKey)&&((ap[n.code]!==void 0||Hh[n.code])&&n.preventDefault(),Oi.start(),Oi.want&&Oi.song(Oi.want),!(n.repeat&&Ln()))){if(Zt.scr==="code"){let t=/^(?:Digit|Numpad)(\d)$/.exec(n.code);if(t||n.code==="Backspace"){Zt.act("d:"+(t?t[1]:"x"));return}}if(!Ln()){Hh[n.code]&&Zt.nav(Hh[n.code]);return}if(n.code==="Escape"||n.code==="KeyP"){Zt.nav("pause");return}Xl.add(n.code),Xh()}});var Xh=()=>{let n=0;for(let t of Xl)n|=ap[t]||0;Zt.keyBits=n};addEventListener("keyup",n=>{Xl.delete(n.code),Xh()});addEventListener("blur",()=>{Xl.clear(),Xh(),Ti.clear(),or(),Ln()&&Zt.scr==="fight"&&Zt.mode.kind!=="net"&&Zt.nav("pause")});document.addEventListener("visibilitychange",()=>{document.hidden?(Ln()&&Zt.mode.kind!=="net"&&Zt.nav("pause"),Oi.c?.suspend()):Oi.c?.resume()});var Qd=0,tp=0;function Vx(n){let t=null;try{t=[...navigator.getGamepads?.()||[]].find(m=>m&&m.connected)}catch{}let e=Zt.pads;if(!!t!=!!e.on&&(e.on=!!t,Zt.dirty=!0,Zt.ui.key="",Zt.hintT=t?8:0,Ti.clear(),or()),!t){e.bits=0,e.look=null;return}let i=m=>!!t.buttons[m]?.pressed||(t.buttons[m]?.value||0)>.5,s=t.axes[0]||0,r=t.axes[1]||0,a=s<-.42||i(14),o=s>.42||i(15),l=r<-.5||i(12),c=r>.5||i(13),h=0;a&&(h|=ut.K),o&&(h|=ut.F),l&&(h|=ut.U),c&&(h|=ut.D),i(2)&&(h|=ut.P),i(0)&&(h|=ut.Q),i(1)&&(h|=ut.P|ut.Q),i(3)&&(h|=ut.S),(i(4)||i(5)||i(6)||i(7))&&(h|=ut.G);let u=m=>Math.abs(m||0)>.15?m:0;e.look=[u(t.axes[2]),u(t.axes[3]),(i(6)?1:0)-(i(7)?1:0)];let f=(a?1:0)|(o?2:0)|(l?4:0)|(c?8:0)|(i(0)?16:0)|(i(1)?32:0)|(i(9)?64:0),d=f&~Qd;if(f&&Oi.start(),Ln())e.bits=e.hold?h?0:e.hold=0:h,d&64&&Zt.nav("pause");else{e.bits=0,e.hold=1;let m=f&15;if(d||m&&n>tp){tp=n+(d?380:150);let _=d||m;_&1?Zt.nav("left"):_&2?Zt.nav("right"):_&4?Zt.nav("up"):_&8&&Zt.nav("down"),d&16?Zt.nav("ok"):d&32?Zt.nav("back"):d&64&&Zt.nav("pause")}}Qd=f}var op=n=>{if(Zt.stop)return;requestAnimationFrame(op),Vx(n),Zt.frame(n);let t=Zt.scr!=="title";Gh&&Gh.hidden!==t&&(Gh.hidden=t)},Gh=document.getElementById("sh");(async()=>{try{await Promise.all([["OrtaG","georgian"],["OrtaL","latin"],["OrtaG5","georgian500"],["OrtaL5","latin500"]].map(async([t,e])=>{let i=new FontFace(t,`url(assets/fonts/${e}.ttf)`);document.fonts.add(await i.load())})).catch(()=>{}),requestAnimationFrame(op);let n=document.createElement("canvas").getContext("webgl2");if(!n){Wh(["\u10D0\u10DB \u10D1\u10E0\u10D0\u10E3\u10D6\u10D4\u10E0\u10E8\u10D8 3D \u10D2\u10E0\u10D0\u10E4\u10D8\u10D9\u10D0 (WebGL2) \u10D0\u10E0 \u10DB\u10E3\u10E8\u10D0\u10DD\u10D1\u10E1.","\u10E1\u10EA\u10D0\u10D3\u10D4 Chrome-\u10D8\u10E1 \u10D0\u10DC Safari-\u10E1 \u10D0\u10EE\u10D0\u10DA\u10D8 \u10D5\u10D4\u10E0\u10E1\u10D8\u10D0."]);return}n.getExtension("WEBGL_lose_context")?.loseContext(),await Zt.init()}catch(n){console.error(n),Wh(["\u10D7\u10D0\u10DB\u10D0\u10E8\u10D8 \u10D5\u10D4\u10E0 \u10E9\u10D0\u10D8\u10E2\u10D5\u10D8\u10E0\u10D7\u10D0. \u10D2\u10D0\u10DC\u10D0\u10D0\u10EE\u10DA\u10D4 \u10D2\u10D5\u10D4\u10E0\u10D3\u10D8.",String(n?.message||n).slice(0,90)])}})();
