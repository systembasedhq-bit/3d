(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uo="180",bu=0,Fo=1,Mu=2,Yl=1,Su=2,xn=3,Fn=0,Dt=1,nn=2,bn=0,Ei=1,ca=2,ko=3,Bo=4,wu=5,Zn=100,Eu=101,Tu=102,Au=103,Ru=104,Cu=200,Lu=201,Pu=202,Du=203,ua=204,da=205,Iu=206,Uu=207,Nu=208,Ou=209,Fu=210,ku=211,Bu=212,zu=213,Hu=214,ha=0,fa=1,pa=2,Ci=3,ma=4,ga=5,va=6,_a=7,jl=0,Vu=1,Gu=2,Nn=0,Kl=1,Zl=2,Jl=3,ho=4,Ql=5,ec=6,tc=7,nc=300,Li=301,Pi=302,xa=303,ya=304,hr=306,ba=1e3,Qn=1001,tr=1002,Jt=1003,Wu=1004,vs=1005,sn=1006,wr=1007,ei=1008,ln=1009,ic=1010,sc=1011,es=1012,fo=1013,ti=1014,yn=1015,on=1016,po=1017,mo=1018,ts=1020,rc=35902,ac=35899,oc=1021,lc=1022,Zt=1023,ns=1026,is=1027,cc=1028,go=1029,uc=1030,vo=1031,_o=1033,Ys=33776,js=33777,Ks=33778,Zs=33779,Ma=35840,Sa=35841,wa=35842,Ea=35843,Ta=36196,Aa=37492,Ra=37496,Ca=37808,La=37809,Pa=37810,Da=37811,Ia=37812,Ua=37813,Na=37814,Oa=37815,Fa=37816,ka=37817,Ba=37818,za=37819,Ha=37820,Va=37821,Ga=36492,Wa=36494,$a=36495,Xa=36283,qa=36284,Ya=36285,ja=36286,$u=3200,Xu=3201,dc=0,qu=1,Dn="",Tt="srgb",Di="srgb-linear",nr="linear",tt="srgb",ai=7680,zo=519,Yu=512,ju=513,Ku=514,hc=515,Zu=516,Ju=517,Qu=518,ed=519,Ho=35044,Vo="300 es",rn=2e3,ir=2001;class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Er=Math.PI/180,Ka=180/Math.PI;function ki(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function td(n,e){return(n%e+e)%e}function Tr(n,e,t){return(1-t)*n+t*e}function Vi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ct(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class fe{constructor(e=0,t=0){fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class cs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3];const f=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==f||l!==m||u!==g){let p=1-o;const h=c*f+l*m+u*g+d*v,D=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const I=Math.sqrt(y),P=Math.atan2(I,h*D);p=Math.sin(p*P)/I,o=Math.sin(o*P)/I}const x=o*D;if(c=c*p+f*x,l=l*p+m*x,u=u*p+g*x,d=d*p+v*x,p===1-o){const I=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=I,l*=I,u*=I,d*=I}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*m-l*f,e[t+1]=c*g+u*f+l*d-o*m,e[t+2]=l*g+u*m+o*f-c*d,e[t+3]=u*g-o*d-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),f=c(i/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*m*g,this._y=l*m*d-f*u*g,this._z=l*u*g+f*m*d,this._w=l*u*d-f*m*g;break;case"YXZ":this._x=f*u*d+l*m*g,this._y=l*m*d-f*u*g,this._z=l*u*g-f*m*d,this._w=l*u*d+f*m*g;break;case"ZXY":this._x=f*u*d-l*m*g,this._y=l*m*d+f*u*g,this._z=l*u*g+f*m*d,this._w=l*u*d-f*m*g;break;case"ZYX":this._x=f*u*d-l*m*g,this._y=l*m*d+f*u*g,this._z=l*u*g-f*m*d,this._w=l*u*d+f*m*g;break;case"YZX":this._x=f*u*d+l*m*g,this._y=l*m*d+f*u*g,this._z=l*u*g-f*m*d,this._w=l*u*d-f*m*g;break;case"XZY":this._x=f*u*d-l*m*g,this._y=l*m*d-f*u*g,this._z=l*u*g+f*m*d,this._w=l*u*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>d){const m=2*Math.sqrt(1+i-o-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){const m=2*Math.sqrt(1+o-i-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,i=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Go.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Go.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ar.copy(this).projectOnVector(e),this.sub(Ar)}reflect(e){return this.sub(Ar.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ar=new W,Go=new cs;class $e{constructor(e,t,i,s,r,a,o,c,l){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],m=i[5],g=i[8],v=s[0],p=s[3],h=s[6],D=s[1],y=s[4],x=s[7],I=s[2],P=s[5],N=s[8];return r[0]=a*v+o*D+c*I,r[3]=a*p+o*y+c*P,r[6]=a*h+o*x+c*N,r[1]=l*v+u*D+d*I,r[4]=l*p+u*y+d*P,r[7]=l*h+u*x+d*N,r[2]=f*v+m*D+g*I,r[5]=f*p+m*y+g*P,r[8]=f*h+m*x+g*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,f=o*c-u*r,m=l*r-a*c,g=t*d+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(s*l-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Rr.makeScale(e,t)),this}rotate(e){return this.premultiply(Rr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Rr=new $e;function fc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nd(){const n=sr("canvas");return n.style.display="block",n}const Wo={};function ss(n){n in Wo||(Wo[n]=!0,console.warn(n))}function id(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const $o=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xo=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sd(){const n={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(s.r=Mn(s.r),s.g=Mn(s.g),s.b=Mn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Di]:{primaries:e,whitePoint:i,transfer:nr,toXYZ:$o,fromXYZ:Xo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:$o,fromXYZ:Xo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),n}const Je=sd();function Mn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ti(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let oi;class rd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{oi===void 0&&(oi=sr("canvas")),oi.width=e.width,oi.height=e.height;const s=oi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=oi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mn(t[i]/255)*255):t[i]=Mn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ad=0;class xo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cr(s[a].image)):r.push(Cr(s[a]))}else r=Cr(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Cr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let od=0;const Lr=new W;class At extends Fi{constructor(e=At.DEFAULT_IMAGE,t=At.DEFAULT_MAPPING,i=Qn,s=Qn,r=sn,a=ei,o=Zt,c=ln,l=At.DEFAULT_ANISOTROPY,u=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=ki(),this.name="",this.source=new xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lr).x}get height(){return this.source.getSize(Lr).y}get depth(){return this.source.getSize(Lr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ba:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ba:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=nc;At.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,i=0,s=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],m=c[5],g=c[9],v=c[2],p=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,x=(m+1)/2,I=(h+1)/2,P=(u+f)/4,N=(d+v)/4,O=(g+p)/4;return y>x&&y>I?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=P/i,r=N/i):x>I?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=P/s,r=O/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=N/r,s=O/r),this.set(i,s,r,t),this}let D=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(D)<.001&&(D=1),this.x=(p-g)/D,this.y=(d-v)/D,this.z=(f-u)/D,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ld extends Fi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new At(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new xo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $t extends ld{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class pc extends At{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cd extends At{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class us{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Xt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xt):Xt.fromBufferAttribute(r,a),Xt.applyMatrix4(e.matrixWorld),this.expandByPoint(Xt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_s.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_s.copy(i.boundingBox)),_s.applyMatrix4(e.matrixWorld),this.union(_s)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xt),Xt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gi),xs.subVectors(this.max,Gi),li.subVectors(e.a,Gi),ci.subVectors(e.b,Gi),ui.subVectors(e.c,Gi),En.subVectors(ci,li),Tn.subVectors(ui,ci),Hn.subVectors(li,ui);let t=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-Hn.z,Hn.y,En.z,0,-En.x,Tn.z,0,-Tn.x,Hn.z,0,-Hn.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-Hn.y,Hn.x,0];return!Pr(t,li,ci,ui,xs)||(t=[1,0,0,0,1,0,0,0,1],!Pr(t,li,ci,ui,xs))?!1:(ys.crossVectors(En,Tn),t=[ys.x,ys.y,ys.z],Pr(t,li,ci,ui,xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const fn=[new W,new W,new W,new W,new W,new W,new W,new W],Xt=new W,_s=new us,li=new W,ci=new W,ui=new W,En=new W,Tn=new W,Hn=new W,Gi=new W,xs=new W,ys=new W,Vn=new W;function Pr(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Vn.fromArray(n,r);const o=s.x*Math.abs(Vn.x)+s.y*Math.abs(Vn.y)+s.z*Math.abs(Vn.z),c=e.dot(Vn),l=t.dot(Vn),u=i.dot(Vn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const ud=new us,Wi=new W,Dr=new W;class yo{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ud.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wi.subVectors(e,this.center);const t=Wi.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Wi,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wi.copy(e.center).add(Dr)),this.expandByPoint(Wi.copy(e.center).sub(Dr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const pn=new W,Ir=new W,bs=new W,An=new W,Ur=new W,Ms=new W,Nr=new W;class dd{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pn.copy(this.origin).addScaledVector(this.direction,t),pn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ir.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),An.copy(this.origin).sub(Ir);const r=e.distanceTo(t)*.5,a=-this.direction.dot(bs),o=An.dot(this.direction),c=-An.dot(bs),l=An.lengthSq(),u=Math.abs(1-a*a);let d,f,m,g;if(u>0)if(d=a*c-o,f=a*o-c,g=r*u,d>=0)if(f>=-g)if(f<=g){const v=1/u;d*=v,f*=v,m=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ir).addScaledVector(bs,f),m}intersectSphere(e,t){pn.subVectors(e.center,this.origin);const i=pn.dot(this.direction),s=pn.dot(pn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pn)!==null}intersectTriangle(e,t,i,s,r){Ur.subVectors(t,e),Ms.subVectors(i,e),Nr.crossVectors(Ur,Ms);let a=this.direction.dot(Nr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;An.subVectors(this.origin,e);const c=o*this.direction.dot(Ms.crossVectors(An,Ms));if(c<0)return null;const l=o*this.direction.dot(Ur.cross(An));if(l<0||c+l>a)return null;const u=-o*An.dot(Nr);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,i,s,r,a,o,c,l,u,d,f,m,g,v,p){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,d,f,m,g,v,p)}set(e,t,i,s,r,a,o,c,l,u,d,f,m,g,v,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=g,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/di.setFromMatrixColumn(e,0).length(),r=1/di.setFromMatrixColumn(e,1).length(),a=1/di.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*u,m=a*d,g=o*u,v=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=m+g*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,m=c*d,g=l*u,v=l*d;t[0]=f+v*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,m=c*d,g=l*u,v=l*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,m=a*d,g=o*u,v=o*d;t[0]=c*u,t[4]=g*l-m,t[8]=f*l+v,t[1]=c*d,t[5]=v*l+f,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,m=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=v-f*d,t[8]=g*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*d+g,t[10]=f-v*d}else if(e.order==="XZY"){const f=a*c,m=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+v,t[5]=a*u,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hd,e,fd)}lookAt(e,t,i){const s=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Rn.crossVectors(i,Ot),Rn.lengthSq()===0&&(Math.abs(i.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Rn.crossVectors(i,Ot)),Rn.normalize(),Ss.crossVectors(Ot,Rn),s[0]=Rn.x,s[4]=Ss.x,s[8]=Ot.x,s[1]=Rn.y,s[5]=Ss.y,s[9]=Ot.y,s[2]=Rn.z,s[6]=Ss.z,s[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],m=i[13],g=i[2],v=i[6],p=i[10],h=i[14],D=i[3],y=i[7],x=i[11],I=i[15],P=s[0],N=s[4],O=s[8],b=s[12],w=s[1],B=s[5],V=s[9],ee=s[13],ne=s[2],re=s[6],ie=s[10],te=s[14],R=s[3],oe=s[7],he=s[11],ve=s[15];return r[0]=a*P+o*w+c*ne+l*R,r[4]=a*N+o*B+c*re+l*oe,r[8]=a*O+o*V+c*ie+l*he,r[12]=a*b+o*ee+c*te+l*ve,r[1]=u*P+d*w+f*ne+m*R,r[5]=u*N+d*B+f*re+m*oe,r[9]=u*O+d*V+f*ie+m*he,r[13]=u*b+d*ee+f*te+m*ve,r[2]=g*P+v*w+p*ne+h*R,r[6]=g*N+v*B+p*re+h*oe,r[10]=g*O+v*V+p*ie+h*he,r[14]=g*b+v*ee+p*te+h*ve,r[3]=D*P+y*w+x*ne+I*R,r[7]=D*N+y*B+x*re+I*oe,r[11]=D*O+y*V+x*ie+I*he,r[15]=D*b+y*ee+x*te+I*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],m=e[14],g=e[3],v=e[7],p=e[11],h=e[15];return g*(+r*c*d-s*l*d-r*o*f+i*l*f+s*o*m-i*c*m)+v*(+t*c*m-t*l*f+r*a*f-s*a*m+s*l*u-r*c*u)+p*(+t*l*d-t*o*m-r*a*d+i*a*m+r*o*u-i*l*u)+h*(-s*o*u-t*c*d+t*o*f+s*a*d-i*a*f+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],m=e[11],g=e[12],v=e[13],p=e[14],h=e[15],D=d*p*l-v*f*l+v*c*m-o*p*m-d*c*h+o*f*h,y=g*f*l-u*p*l-g*c*m+a*p*m+u*c*h-a*f*h,x=u*v*l-g*d*l+g*o*m-a*v*m-u*o*h+a*d*h,I=g*d*c-u*v*c-g*o*f+a*v*f+u*o*p-a*d*p,P=t*D+i*y+s*x+r*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/P;return e[0]=D*N,e[1]=(v*f*r-d*p*r-v*s*m+i*p*m+d*s*h-i*f*h)*N,e[2]=(o*p*r-v*c*r+v*s*l-i*p*l-o*s*h+i*c*h)*N,e[3]=(d*c*r-o*f*r-d*s*l+i*f*l+o*s*m-i*c*m)*N,e[4]=y*N,e[5]=(u*p*r-g*f*r+g*s*m-t*p*m-u*s*h+t*f*h)*N,e[6]=(g*c*r-a*p*r-g*s*l+t*p*l+a*s*h-t*c*h)*N,e[7]=(a*f*r-u*c*r+u*s*l-t*f*l-a*s*m+t*c*m)*N,e[8]=x*N,e[9]=(g*d*r-u*v*r-g*i*m+t*v*m+u*i*h-t*d*h)*N,e[10]=(a*v*r-g*o*r+g*i*l-t*v*l-a*i*h+t*o*h)*N,e[11]=(u*o*r-a*d*r-u*i*l+t*d*l+a*i*m-t*o*m)*N,e[12]=I*N,e[13]=(u*v*s-g*d*s+g*i*f-t*v*f-u*i*p+t*d*p)*N,e[14]=(g*o*s-a*v*s-g*i*c+t*v*c+a*i*p-t*o*p)*N,e[15]=(a*d*s-u*o*s+u*i*c-t*d*c-a*i*f+t*o*f)*N,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,f=r*l,m=r*u,g=r*d,v=a*u,p=a*d,h=o*d,D=c*l,y=c*u,x=c*d,I=i.x,P=i.y,N=i.z;return s[0]=(1-(v+h))*I,s[1]=(m+x)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(m-x)*P,s[5]=(1-(f+h))*P,s[6]=(p+D)*P,s[7]=0,s[8]=(g+y)*N,s[9]=(p-D)*N,s[10]=(1-(f+v))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=di.set(s[0],s[1],s[2]).length();const a=di.set(s[4],s[5],s[6]).length(),o=di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qt.copy(this);const l=1/r,u=1/a,d=1/o;return qt.elements[0]*=l,qt.elements[1]*=l,qt.elements[2]*=l,qt.elements[4]*=u,qt.elements[5]*=u,qt.elements[6]*=u,qt.elements[8]*=d,qt.elements[9]*=d,qt.elements[10]*=d,t.setFromRotationMatrix(qt),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=rn,c=!1){const l=this.elements,u=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),m=(i+s)/(i-s);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===rn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ir)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=rn,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),m=-(i+s)/(i-s);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===rn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ir)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const di=new W,qt=new lt,hd=new W(0,0,0),fd=new W(1,1,1),Rn=new W,Ss=new W,Ot=new W,qo=new lt,Yo=new cs;class cn{constructor(e=0,t=0,i=0,s=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yo.setFromEuler(this),this.setFromQuaternion(Yo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class mc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pd=0;const jo=new W,hi=new cs,mn=new lt,ws=new W,$i=new W,md=new W,gd=new cs,Ko=new W(1,0,0),Zo=new W(0,1,0),Jo=new W(0,0,1),Qo={type:"added"},vd={type:"removed"},fi={type:"childadded",child:null},Or={type:"childremoved",child:null};class St extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new W,t=new cn,i=new cs,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new $e}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hi.setFromAxisAngle(e,t),this.quaternion.multiply(hi),this}rotateOnWorldAxis(e,t){return hi.setFromAxisAngle(e,t),this.quaternion.premultiply(hi),this}rotateX(e){return this.rotateOnAxis(Ko,e)}rotateY(e){return this.rotateOnAxis(Zo,e)}rotateZ(e){return this.rotateOnAxis(Jo,e)}translateOnAxis(e,t){return jo.copy(e).applyQuaternion(this.quaternion),this.position.add(jo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ko,e)}translateY(e){return this.translateOnAxis(Zo,e)}translateZ(e){return this.translateOnAxis(Jo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ws.copy(e):ws.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt($i,ws,this.up):mn.lookAt(ws,$i,this.up),this.quaternion.setFromRotationMatrix(mn),s&&(mn.extractRotation(s.matrixWorld),hi.setFromRotationMatrix(mn),this.quaternion.premultiply(hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qo),fi.child=e,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vd),Or.child=e,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qo),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,e,md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}St.DEFAULT_UP=new W(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yt=new W,gn=new W,Fr=new W,vn=new W,pi=new W,mi=new W,el=new W,kr=new W,Br=new W,zr=new W,Hr=new ot,Vr=new ot,Gr=new ot;class Kt{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yt.subVectors(e,t),s.cross(Yt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yt.subVectors(s,t),gn.subVectors(i,t),Fr.subVectors(e,t);const a=Yt.dot(Yt),o=Yt.dot(gn),c=Yt.dot(Fr),l=gn.dot(gn),u=gn.dot(Fr),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,m=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vn.x),c.addScaledVector(a,vn.y),c.addScaledVector(o,vn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Hr.setScalar(0),Vr.setScalar(0),Gr.setScalar(0),Hr.fromBufferAttribute(e,t),Vr.fromBufferAttribute(e,i),Gr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Hr,r.x),a.addScaledVector(Vr,r.y),a.addScaledVector(Gr,r.z),a}static isFrontFacing(e,t,i,s){return Yt.subVectors(i,t),gn.subVectors(e,t),Yt.cross(gn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yt.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Yt.cross(gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Kt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Kt.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Kt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;pi.subVectors(s,i),mi.subVectors(r,i),kr.subVectors(e,i);const c=pi.dot(kr),l=mi.dot(kr);if(c<=0&&l<=0)return t.copy(i);Br.subVectors(e,s);const u=pi.dot(Br),d=mi.dot(Br);if(u>=0&&d<=u)return t.copy(s);const f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(pi,a);zr.subVectors(e,r);const m=pi.dot(zr),g=mi.dot(zr);if(g>=0&&m<=g)return t.copy(r);const v=m*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(mi,o);const p=u*g-m*d;if(p<=0&&d-u>=0&&m-g>=0)return el.subVectors(r,s),o=(d-u)/(d-u+(m-g)),t.copy(s).addScaledVector(el,o);const h=1/(p+v+f);return a=v*h,o=f*h,t.copy(i).addScaledVector(pi,a).addScaledVector(mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Wr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=td(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Wr(a,r,e+1/3),this.g=Wr(a,r,e),this.b=Wr(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const i=gc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}copyLinearToSRGB(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Je.workingToColorSpace(Mt.copy(this),e),Math.round(Ke(Mt.r*255,0,255))*65536+Math.round(Ke(Mt.g*255,0,255))*256+Math.round(Ke(Mt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Mt.copy(this),t);const i=Mt.r,s=Mt.g,r=Mt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Mt.copy(this),t),e.r=Mt.r,e.g=Mt.g,e.b=Mt.b,e}getStyle(e=Tt){Je.workingToColorSpace(Mt.copy(this),e);const t=Mt.r,i=Mt.g,s=Mt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(Es);const i=Tr(Cn.h,Es.h,t),s=Tr(Cn.s,Es.s,t),r=Tr(Cn.l,Es.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mt=new Xe;Xe.NAMES=gc;let _d=0;class ds extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Ei,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=da,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(i.blending=this.blending),this.side!==Fn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ua&&(i.blendSrc=this.blendSrc),this.blendDst!==da&&(i.blendDst=this.blendDst),this.blendEquation!==Zn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class fr extends ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mt=new W,Ts=new fe;let xd=0;class Qt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ho,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ts.fromBufferAttribute(this,t),Ts.applyMatrix3(e),this.setXY(t,Ts.x,Ts.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ct(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),i=Ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ho&&(e.usage=this.usage),e}}class vc extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class _c extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class It extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let yd=0;const Gt=new lt,$r=new St,gi=new W,Ft=new us,Xi=new us,xt=new W;class un extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fc(e)?_c:vc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,i){return Gt.makeTranslation(e,t,i),this.applyMatrix4(Gt),this}scale(e,t,i){return Gt.makeScale(e,t,i),this.applyMatrix4(Gt),this}lookAt(e){return $r.lookAt(e),$r.updateMatrix(),this.applyMatrix4($r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Ft.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Xi.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Ft.min,Xi.min),Ft.expandByPoint(xt),xt.addVectors(Ft.max,Xi.max),Ft.expandByPoint(xt)):(Ft.expandByPoint(Xi.min),Ft.expandByPoint(Xi.max))}Ft.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)xt.fromBufferAttribute(o,l),c&&(gi.fromBufferAttribute(e,l),xt.add(gi)),s=Math.max(s,i.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let O=0;O<i.count;O++)o[O]=new W,c[O]=new W;const l=new W,u=new W,d=new W,f=new fe,m=new fe,g=new fe,v=new W,p=new W;function h(O,b,w){l.fromBufferAttribute(i,O),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,w),f.fromBufferAttribute(r,O),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),u.sub(l),d.sub(l),m.sub(f),g.sub(f);const B=1/(m.x*g.y-g.x*m.y);isFinite(B)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(B),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(B),o[O].add(v),o[b].add(v),o[w].add(v),c[O].add(p),c[b].add(p),c[w].add(p))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let O=0,b=D.length;O<b;++O){const w=D[O],B=w.start,V=w.count;for(let ee=B,ne=B+V;ee<ne;ee+=3)h(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}const y=new W,x=new W,I=new W,P=new W;function N(O){I.fromBufferAttribute(s,O),P.copy(I);const b=o[O];y.copy(b),y.sub(I.multiplyScalar(I.dot(b))).normalize(),x.crossVectors(P,b);const B=x.dot(c[O])<0?-1:1;a.setXYZW(O,y.x,y.y,y.z,B)}for(let O=0,b=D.length;O<b;++O){const w=D[O],B=w.start,V=w.count;for(let ee=B,ne=B+V;ee<ne;ee+=3)N(e.getX(ee+0)),N(e.getX(ee+1)),N(e.getX(ee+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,u=new W,d=new W;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u);let m=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*u;for(let h=0;h<u;h++)f[g++]=l[m++]}return new Qt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new un,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){const f=l[u],m=e(f,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){const m=l[d];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tl=new lt,Gn=new dd,As=new yo,nl=new W,Rs=new W,Cs=new W,Ls=new W,Xr=new W,Ps=new W,il=new W,Ds=new W;class Lt extends St{constructor(e=new un,t=new fr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ps.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],d=r[c];u!==0&&(Xr.fromBufferAttribute(d,e),a?Ps.addScaledVector(Xr,u):Ps.addScaledVector(Xr.sub(t),u))}t.add(Ps)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),As.copy(i.boundingSphere),As.applyMatrix4(r),Gn.copy(e.ray).recast(e.near),!(As.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(As,nl)===null||Gn.origin.distanceToSquared(nl)>(e.far-e.near)**2))&&(tl.copy(r).invert(),Gn.copy(e.ray).applyMatrix4(tl),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gn)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],h=a[p.materialIndex],D=Math.max(p.start,m.start),y=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=D,I=y;x<I;x+=3){const P=o.getX(x),N=o.getX(x+1),O=o.getX(x+2);s=Is(this,h,e,i,l,u,d,P,N,O),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){const D=o.getX(p),y=o.getX(p+1),x=o.getX(p+2);s=Is(this,a,e,i,l,u,d,D,y,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],h=a[p.materialIndex],D=Math.max(p.start,m.start),y=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let x=D,I=y;x<I;x+=3){const P=x,N=x+1,O=x+2;s=Is(this,h,e,i,l,u,d,P,N,O),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){const D=p,y=p+1,x=p+2;s=Is(this,a,e,i,l,u,d,D,y,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function bd(n,e,t,i,s,r,a,o){let c;if(e.side===Dt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Fn,o),c===null)return null;Ds.copy(o),Ds.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ds);return l<t.near||l>t.far?null:{distance:l,point:Ds.clone(),object:n}}function Is(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Rs),n.getVertexPosition(c,Cs),n.getVertexPosition(l,Ls);const u=bd(n,e,t,i,Rs,Cs,Ls,il);if(u){const d=new W;Kt.getBarycoord(il,Rs,Cs,Ls,d),s&&(u.uv=Kt.getInterpolatedAttribute(s,o,c,l,d,new fe)),r&&(u.uv1=Kt.getInterpolatedAttribute(r,o,c,l,d,new fe)),a&&(u.normal=Kt.getInterpolatedAttribute(a,o,c,l,d,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new W,materialIndex:0};Kt.getNormal(Rs,Cs,Ls,f.normal),u.face=f,u.barycoord=d}return u}class hs extends un{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],d=[];let f=0,m=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function g(v,p,h,D,y,x,I,P,N,O,b){const w=x/N,B=I/O,V=x/2,ee=I/2,ne=P/2,re=N+1,ie=O+1;let te=0,R=0;const oe=new W;for(let he=0;he<ie;he++){const ve=he*B-ee;for(let Ee=0;Ee<re;Ee++){const Fe=Ee*w-V;oe[v]=Fe*D,oe[p]=ve*y,oe[h]=ne,l.push(oe.x,oe.y,oe.z),oe[v]=0,oe[p]=0,oe[h]=P>0?1:-1,u.push(oe.x,oe.y,oe.z),d.push(Ee/N),d.push(1-he/O),te+=1}}for(let he=0;he<O;he++)for(let ve=0;ve<N;ve++){const Ee=f+ve+re*he,Fe=f+ve+re*(he+1),q=f+(ve+1)+re*(he+1),z=f+(ve+1)+re*he;c.push(Ee,Fe,z),c.push(Fe,q,z),R+=6}o.addGroup(m,R,b),m+=R,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ii(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Et(n){const e={};for(let t=0;t<n.length;t++){const i=Ii(n[t]);for(const s in i)e[s]=i[s]}return e}function Md(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const Ui={clone:Ii,merge:Et};var Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yt extends ds{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=Md(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class yc extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ln=new W,sl=new fe,rl=new fe;class kt extends yc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ln.x,Ln.y).multiplyScalar(-e/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ln.x,Ln.y).multiplyScalar(-e/Ln.z)}getViewSize(e,t){return this.getViewBounds(e,sl,rl),t.subVectors(rl,sl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Er*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const vi=-90,_i=1;class Ed extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kt(vi,_i,e,t);s.layers=this.layers,this.add(s);const r=new kt(vi,_i,e,t);r.layers=this.layers,this.add(r);const a=new kt(vi,_i,e,t);a.layers=this.layers,this.add(a);const o=new kt(vi,_i,e,t);o.layers=this.layers,this.add(o);const c=new kt(vi,_i,e,t);c.layers=this.layers,this.add(c);const l=new kt(vi,_i,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class bc extends At{constructor(e=[],t=Li,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Td extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new bc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:Ii(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:bn});r.uniforms.tEquirect.value=t;const a=new Lt(s,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=sn),new Ed(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class qi extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ad={type:"move"};class qr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),h=this._getHandJoint(l,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ad)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new qi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Mc extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Yr=new W,Rd=new W,Cd=new $e;class Pn{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Yr.subVectors(i,t).cross(Rd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Yr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Cd.getNormalMatrix(e),s=this.coplanarPoint(Yr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wn=new yo,Ld=new fe(.5,.5),Us=new W;class bo{constructor(e=new Pn,t=new Pn,i=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=rn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],m=r[7],g=r[8],v=r[9],p=r[10],h=r[11],D=r[12],y=r[13],x=r[14],I=r[15];if(s[0].setComponents(l-a,m-u,h-g,I-D).normalize(),s[1].setComponents(l+a,m+u,h+g,I+D).normalize(),s[2].setComponents(l+o,m+d,h+v,I+y).normalize(),s[3].setComponents(l-o,m-d,h-v,I-y).normalize(),i)s[4].setComponents(c,f,p,x).normalize(),s[5].setComponents(l-c,m-f,h-p,I-x).normalize();else if(s[4].setComponents(l-c,m-f,h-p,I-x).normalize(),t===rn)s[5].setComponents(l+c,m+f,h+p,I+x).normalize();else if(t===ir)s[5].setComponents(c,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(e){Wn.center.set(0,0,0);const t=Ld.distanceTo(e.center);return Wn.radius=.7071067811865476+t,Wn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Us.x=s.normal.x>0?e.max.x:e.min.x,Us.y=s.normal.y>0?e.max.y:e.min.y,Us.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Us)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pd extends At{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sc extends At{constructor(e,t,i=ti,s,r,a,o=Jt,c=Jt,l,u=ns,d=1){if(u!==ns&&u!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class wc extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class dn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const u=i[s],f=i[s+1]-u,m=(a-u)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new fe:new W);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new W,s=[],r=[],a=[],o=new W,c=new lt;for(let m=0;m<=e;m++){const g=m/e;s[m]=this.getTangentAt(g,new W)}r[0]=new W,a[0]=new W;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ke(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Ke(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Mo extends dn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new fe){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*u-m*d+this.aX,l=f*d+m*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Dd extends Mo{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function So(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,m=(o-a)/u-(c-a)/(u+d)+(c-o)/d;f*=u,m*=u,s(a,o,f,m)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Ns=new W,jr=new So,Kr=new So,Zr=new So;class Id extends dn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Ns.subVectors(s[0],s[1]).add(s[0]),l=Ns);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ns.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ns),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),jr.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,g,v,p),Kr.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,g,v,p),Zr.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(jr.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Kr.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Zr.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return i.set(jr.calc(c),Kr.calc(c),Zr.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function al(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Ud(n,e){const t=1-n;return t*t*e}function Nd(n,e){return 2*(1-n)*n*e}function Od(n,e){return n*n*e}function Ki(n,e,t,i){return Ud(n,e)+Nd(n,t)+Od(n,i)}function Fd(n,e){const t=1-n;return t*t*t*e}function kd(n,e){const t=1-n;return 3*t*t*n*e}function Bd(n,e){return 3*(1-n)*n*n*e}function zd(n,e){return n*n*n*e}function Zi(n,e,t,i,s){return Fd(n,e)+kd(n,t)+Bd(n,i)+zd(n,s)}class Ec extends dn{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Zi(e,s.x,r.x,a.x,o.x),Zi(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hd extends dn{constructor(e=new W,t=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new W){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Zi(e,s.x,r.x,a.x,o.x),Zi(e,s.y,r.y,a.y,o.y),Zi(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tc extends dn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vd extends dn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ac extends dn{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ki(e,s.x,r.x,a.x),Ki(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gd extends dn{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ki(e,s.x,r.x,a.x),Ki(e,s.y,r.y,a.y),Ki(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rc extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(al(o,c.x,l.x,u.x,d.x),al(o,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new fe().fromArray(s))}return this}}var Za=Object.freeze({__proto__:null,ArcCurve:Dd,CatmullRomCurve3:Id,CubicBezierCurve:Ec,CubicBezierCurve3:Hd,EllipseCurve:Mo,LineCurve:Tc,LineCurve3:Vd,QuadraticBezierCurve:Ac,QuadraticBezierCurve3:Gd,SplineCurve:Rc});class Wd extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Za[s.type]().fromJSON(s))}return this}}class Ai extends Wd{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Tc(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Ac(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new Ec(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Rc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){const l=new Mo(e,t,i,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ri extends Ai{constructor(e){super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Ai().fromJSON(s))}return this}}function $d(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Cc(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Kd(n,e,r,t)),n.length>80*t){o=1/0,c=1/0;let u=-1/0,d=-1/0;for(let f=t;f<s;f+=t){const m=n[f],g=n[f+1];m<o&&(o=m),g<c&&(c=g),m>u&&(u=m),g>d&&(d=g)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return rs(r,a,t,o,c,l,0),a}function Cc(n,e,t,i,s){let r;if(s===oh(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=ol(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=ol(a/i|0,n[a],n[a+1],r);return r&&Ni(r,r.next)&&(os(r),r=r.next),r}function ni(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ni(t,t.next)||dt(t.prev,t,t.next)===0)){if(os(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function rs(n,e,t,i,s,r,a){if(!n)return;!a&&r&&th(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?qd(n,i,s,r):Xd(n)){e.push(c.i,n.i,l.i),os(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Yd(ni(n),e),rs(n,e,t,i,s,r,2)):a===2&&jd(n,e,t,i,s,r):rs(ni(n),e,t,i,s,r,1);break}}}function Xd(n){const e=n.prev,t=n,i=n.next;if(dt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(s,r,a),d=Math.min(o,c,l),f=Math.max(s,r,a),m=Math.max(o,c,l);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=d&&g.y<=m&&Yi(s,o,r,c,a,l,g.x,g.y)&&dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qd(n,e,t,i){const s=n.prev,r=n,a=n.next;if(dt(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,f=a.y,m=Math.min(o,c,l),g=Math.min(u,d,f),v=Math.max(o,c,l),p=Math.max(u,d,f),h=Ja(m,g,e,t,i),D=Ja(v,p,e,t,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=h&&x&&x.z<=D;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Yi(o,u,c,d,l,f,y.x,y.y)&&dt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=m&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Yi(o,u,c,d,l,f,x.x,x.y)&&dt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=h;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Yi(o,u,c,d,l,f,y.x,y.y)&&dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=D;){if(x.x>=m&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Yi(o,u,c,d,l,f,x.x,x.y)&&dt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Yd(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Ni(i,s)&&Pc(i,t,t.next,s)&&as(i,s)&&as(s,i)&&(e.push(i.i,t.i,s.i),os(t),os(t.next),t=n=s),t=t.next}while(t!==n);return ni(t)}function jd(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sh(a,o)){let c=Dc(a,o);a=ni(a,a.next),c=ni(c,c.next),rs(a,e,t,i,s,r,0),rs(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Kd(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Cc(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(ih(l))}s.sort(Zd);for(let r=0;r<s.length;r++)t=Jd(s[r],t);return t}function Zd(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Jd(n,e){const t=Qd(n,e);if(!t)return e;const i=Dc(t,n);return ni(i,i.next),ni(t,t.next)}function Qd(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(Ni(n,t))return t;do{if(Ni(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Lc(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const d=Math.abs(s-t.y)/(i-t.x);as(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&eh(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function eh(n,e){return dt(n.prev,n,e.prev)<0&&dt(e.next,n,n.next)<0}function th(n,e,t,i){let s=n;do s.z===0&&(s.z=Ja(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,nh(s)}function nh(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ja(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ih(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Lc(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Yi(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Lc(n,e,t,i,s,r,a,o)}function sh(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!rh(n,e)&&(as(n,e)&&as(e,n)&&ah(n,e)&&(dt(n.prev,n,e.prev)||dt(n,e.prev,e))||Ni(n,e)&&dt(n.prev,n,n.next)>0&&dt(e.prev,e,e.next)>0)}function dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ni(n,e){return n.x===e.x&&n.y===e.y}function Pc(n,e,t,i){const s=Fs(dt(n,e,t)),r=Fs(dt(n,e,i)),a=Fs(dt(t,i,n)),o=Fs(dt(t,i,e));return!!(s!==r&&a!==o||s===0&&Os(n,t,e)||r===0&&Os(n,i,e)||a===0&&Os(t,n,i)||o===0&&Os(t,e,i))}function Os(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Fs(n){return n>0?1:n<0?-1:0}function rh(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Pc(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function as(n,e){return dt(n.prev,n,n.next)<0?dt(n,e,n.next)>=0&&dt(n,n.prev,e)>=0:dt(n,e,n.prev)<0||dt(n,n.next,e)<0}function ah(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Dc(n,e){const t=Qa(n.i,n.x,n.y),i=Qa(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ol(n,e,t,i){const s=Qa(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function os(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qa(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function oh(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class lh{static triangulate(e,t,i=2){return $d(e,t,i)}}class In{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return In.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];ll(e),cl(i,e);let a=e.length;t.forEach(ll);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,cl(i,t[c]);const o=lh.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function ll(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function cl(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class wo extends un{constructor(e=new Ri([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new It(s,3)),this.setAttribute("uv",new It(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,D=t.UVGenerator!==void 0?t.UVGenerator:ch;let y,x=!1,I,P,N,O;h&&(y=h.getSpacedPoints(u),x=!0,f=!1,I=h.computeFrenetFrames(u,!1),P=new W,N=new W,O=new W),f||(p=0,m=0,g=0,v=0);const b=o.extractPoints(l);let w=b.shape;const B=b.holes;if(!In.isClockWise(w)){w=w.reverse();for(let k=0,H=B.length;k<H;k++){const $=B[k];In.isClockWise($)&&(B[k]=$.reverse())}}function ee(k){const $=10000000000000001e-36;let Y=k[0];for(let F=1;F<=k.length;F++){const A=F%k.length,ce=k[A],we=ce.x-Y.x,ke=ce.y-Y.y,L=we*we+ke*ke,_=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(Y.x),Math.abs(Y.y)),Z=$*_*_;if(L<=Z){k.splice(A,1),F--;continue}Y=ce}}ee(w),B.forEach(ee);const ne=B.length,re=w;for(let k=0;k<ne;k++){const H=B[k];w=w.concat(H)}function ie(k,H,$){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(H,$)}const te=w.length;function R(k,H,$){let Y,F,A;const ce=k.x-H.x,we=k.y-H.y,ke=$.x-k.x,L=$.y-k.y,_=ce*ce+we*we,Z=ce*L-we*ke;if(Math.abs(Z)>Number.EPSILON){const ue=Math.sqrt(_),ge=Math.sqrt(ke*ke+L*L),de=H.x-we/ue,Pe=H.y+ce/ue,be=$.x-L/ge,De=$.y+ke/ge,Ie=((be-de)*L-(De-Pe)*ke)/(ce*L-we*ke);Y=de+ce*Ie-k.x,F=Pe+we*Ie-k.y;const _e=Y*Y+F*F;if(_e<=2)return new fe(Y,F);A=Math.sqrt(_e/2)}else{let ue=!1;ce>Number.EPSILON?ke>Number.EPSILON&&(ue=!0):ce<-Number.EPSILON?ke<-Number.EPSILON&&(ue=!0):Math.sign(we)===Math.sign(L)&&(ue=!0),ue?(Y=-we,F=ce,A=Math.sqrt(_)):(Y=ce,F=we,A=Math.sqrt(_/2))}return new fe(Y/A,F/A)}const oe=[];for(let k=0,H=re.length,$=H-1,Y=k+1;k<H;k++,$++,Y++)$===H&&($=0),Y===H&&(Y=0),oe[k]=R(re[k],re[$],re[Y]);const he=[];let ve,Ee=oe.concat();for(let k=0,H=ne;k<H;k++){const $=B[k];ve=[];for(let Y=0,F=$.length,A=F-1,ce=Y+1;Y<F;Y++,A++,ce++)A===F&&(A=0),ce===F&&(ce=0),ve[Y]=R($[Y],$[A],$[ce]);he.push(ve),Ee=Ee.concat(ve)}let Fe;if(p===0)Fe=In.triangulateShape(re,B);else{const k=[],H=[];for(let $=0;$<p;$++){const Y=$/p,F=m*Math.cos(Y*Math.PI/2),A=g*Math.sin(Y*Math.PI/2)+v;for(let ce=0,we=re.length;ce<we;ce++){const ke=ie(re[ce],oe[ce],A);C(ke.x,ke.y,-F),Y===0&&k.push(ke)}for(let ce=0,we=ne;ce<we;ce++){const ke=B[ce];ve=he[ce];const L=[];for(let _=0,Z=ke.length;_<Z;_++){const ue=ie(ke[_],ve[_],A);C(ue.x,ue.y,-F),Y===0&&L.push(ue)}Y===0&&H.push(L)}}Fe=In.triangulateShape(k,H)}const q=Fe.length,z=g+v;for(let k=0;k<te;k++){const H=f?ie(w[k],Ee[k],z):w[k];x?(N.copy(I.normals[0]).multiplyScalar(H.x),P.copy(I.binormals[0]).multiplyScalar(H.y),O.copy(y[0]).add(N).add(P),C(O.x,O.y,O.z)):C(H.x,H.y,0)}for(let k=1;k<=u;k++)for(let H=0;H<te;H++){const $=f?ie(w[H],Ee[H],z):w[H];x?(N.copy(I.normals[k]).multiplyScalar($.x),P.copy(I.binormals[k]).multiplyScalar($.y),O.copy(y[k]).add(N).add(P),C(O.x,O.y,O.z)):C($.x,$.y,d/u*k)}for(let k=p-1;k>=0;k--){const H=k/p,$=m*Math.cos(H*Math.PI/2),Y=g*Math.sin(H*Math.PI/2)+v;for(let F=0,A=re.length;F<A;F++){const ce=ie(re[F],oe[F],Y);C(ce.x,ce.y,d+$)}for(let F=0,A=B.length;F<A;F++){const ce=B[F];ve=he[F];for(let we=0,ke=ce.length;we<ke;we++){const L=ie(ce[we],ve[we],Y);x?C(L.x,L.y+y[u-1].y,y[u-1].x+$):C(L.x,L.y,d+$)}}}S(),M();function S(){const k=s.length/3;if(f){let H=0,$=te*H;for(let Y=0;Y<q;Y++){const F=Fe[Y];U(F[2]+$,F[1]+$,F[0]+$)}H=u+p*2,$=te*H;for(let Y=0;Y<q;Y++){const F=Fe[Y];U(F[0]+$,F[1]+$,F[2]+$)}}else{for(let H=0;H<q;H++){const $=Fe[H];U($[2],$[1],$[0])}for(let H=0;H<q;H++){const $=Fe[H];U($[0]+te*u,$[1]+te*u,$[2]+te*u)}}i.addGroup(k,s.length/3-k,0)}function M(){const k=s.length/3;let H=0;j(re,H),H+=re.length;for(let $=0,Y=B.length;$<Y;$++){const F=B[$];j(F,H),H+=F.length}i.addGroup(k,s.length/3-k,1)}function j(k,H){let $=k.length;for(;--$>=0;){const Y=$;let F=$-1;F<0&&(F=k.length-1);for(let A=0,ce=u+p*2;A<ce;A++){const we=te*A,ke=te*(A+1),L=H+Y+we,_=H+F+we,Z=H+F+ke,ue=H+Y+ke;G(L,_,Z,ue)}}}function C(k,H,$){c.push(k),c.push(H),c.push($)}function U(k,H,$){se(k),se(H),se($);const Y=s.length/3,F=D.generateTopUV(i,s,Y-3,Y-2,Y-1);E(F[0]),E(F[1]),E(F[2])}function G(k,H,$,Y){se(k),se(H),se(Y),se(H),se($),se(Y);const F=s.length/3,A=D.generateSideWallUV(i,s,F-6,F-3,F-2,F-1);E(A[0]),E(A[1]),E(A[3]),E(A[1]),E(A[2]),E(A[3])}function se(k){s.push(c[k*3+0]),s.push(c[k*3+1]),s.push(c[k*3+2])}function E(k){r.push(k.x),r.push(k.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return uh(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Za[s.type]().fromJSON(s)),new wo(i,e.options)}}const ch={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new fe(r,a),new fe(o,c),new fe(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[s*3],m=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],h=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new fe(a,1-c),new fe(l,1-d),new fe(f,1-g),new fe(v,1-h)]:[new fe(o,1-c),new fe(u,1-d),new fe(m,1-g),new fe(p,1-h)]}};function uh(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ii extends un{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=e/o,f=t/c,m=[],g=[],v=[],p=[];for(let h=0;h<u;h++){const D=h*f-a;for(let y=0;y<l;y++){const x=y*d-r;g.push(x,-D,0),v.push(0,0,1),p.push(y/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let D=0;D<o;D++){const y=D+l*h,x=D+l*(h+1),I=D+1+l*(h+1),P=D+1+l*h;m.push(y,x,P),m.push(x,I,P)}this.setIndex(m),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.width,e.height,e.widthSegments,e.heightSegments)}}class dh extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class hh extends ds{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ic extends hh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class fh extends ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ph extends ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ul={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class mh{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){const m=l[d],g=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const gh=new mh;class Eo{constructor(e){this.manager=e!==void 0?e:gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";const _n={};class vh extends Error{constructor(e,t){super(e),this.response=t}}class _h extends Eo{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ul.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(_n[e]!==void 0){_n[e].push({onLoad:t,onProgress:i,onError:s});return}_n[e]=[],_n[e].push({onLoad:t,onProgress:i,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=_n[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=f?parseInt(f):0,g=m!==0;let v=0;const p=new ReadableStream({start(h){D();function D(){d.read().then(({done:y,value:x})=>{if(y)h.close();else{v+=x.byteLength;const I=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:m});for(let P=0,N=u.length;P<N;P++){const O=u[P];O.onProgress&&O.onProgress(I)}h.enqueue(x),D()}},y=>{h.error(y)})}}});return new Response(p)}else throw new vh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{ul.add(`file:${e}`,l);const u=_n[e];delete _n[e];for(let d=0,f=u.length;d<f;d++){const m=u[d];m.onLoad&&m.onLoad(l)}}).catch(l=>{const u=_n[e];if(u===void 0)throw this.manager.itemError(e),l;delete _n[e];for(let d=0,f=u.length;d<f;d++){const m=u[d];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class xh extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Jr=new lt,dl=new W,hl=new W;class yh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bo,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;dl.setFromMatrixPosition(e.matrixWorld),t.position.copy(dl),hl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hl),t.updateMatrixWorld(),Jr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class To extends yc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bh extends yh{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mh extends xh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new bh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Sh extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class wh{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const fl=new fe;class Eh{constructor(e=new fe(1/0,1/0),t=new fe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fl).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}class $n{constructor(){this.type="ShapePath",this.color=new Xe,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Ai,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,s){return this.currentPath.quadraticCurveTo(e,t,i,s),this}bezierCurveTo(e,t,i,s,r,a){return this.currentPath.bezierCurveTo(e,t,i,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(h){const D=[];for(let y=0,x=h.length;y<x;y++){const I=h[y],P=new Ri;P.curves=I.curves,D.push(P)}return D}function i(h,D){const y=D.length;let x=!1;for(let I=y-1,P=0;P<y;I=P++){let N=D[I],O=D[P],b=O.x-N.x,w=O.y-N.y;if(Math.abs(w)>Number.EPSILON){if(w<0&&(N=D[P],b=-b,O=D[I],w=-w),h.y<N.y||h.y>O.y)continue;if(h.y===N.y){if(h.x===N.x)return!0}else{const B=w*(h.x-N.x)-b*(h.y-N.y);if(B===0)return!0;if(B<0)continue;x=!x}}else{if(h.y!==N.y)continue;if(O.x<=h.x&&h.x<=N.x||N.x<=h.x&&h.x<=O.x)return!0}}return x}const s=In.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,c;const l=[];if(r.length===1)return o=r[0],c=new Ri,c.curves=o.curves,l.push(c),l;let u=!s(r[0].getPoints());u=e?!u:u;const d=[],f=[];let m=[],g=0,v;f[g]=void 0,m[g]=[];for(let h=0,D=r.length;h<D;h++)o=r[h],v=o.getPoints(),a=s(v),a=e?!a:a,a?(!u&&f[g]&&g++,f[g]={s:new Ri,p:v},f[g].s.curves=o.curves,u&&g++,m[g]=[]):m[g].push({h:o,p:v[0]});if(!f[0])return t(r);if(f.length>1){let h=!1,D=0;for(let y=0,x=f.length;y<x;y++)d[y]=[];for(let y=0,x=f.length;y<x;y++){const I=m[y];for(let P=0;P<I.length;P++){const N=I[P];let O=!0;for(let b=0;b<f.length;b++)i(N.p,f[b].p)&&(y!==b&&D++,O?(O=!1,d[b].push(N)):h=!0);O&&d[y].push(N)}}D>0&&h===!1&&(m=d)}let p;for(let h=0,D=f.length;h<D;h++){c=f[h].s,l.push(c),p=m[h];for(let y=0,x=p.length;y<x;y++)c.holes.push(p[y].h)}return l}}function pl(n,e,t,i){const s=Th(i);switch(t){case oc:return n*e;case cc:return n*e/s.components*s.byteLength;case go:return n*e/s.components*s.byteLength;case uc:return n*e*2/s.components*s.byteLength;case vo:return n*e*2/s.components*s.byteLength;case lc:return n*e*3/s.components*s.byteLength;case Zt:return n*e*4/s.components*s.byteLength;case _o:return n*e*4/s.components*s.byteLength;case Ys:case js:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ks:case Zs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sa:case Ea:return Math.max(n,16)*Math.max(e,8)/4;case Ma:case wa:return Math.max(n,8)*Math.max(e,8)/2;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Da:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Na:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ka:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case za:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Va:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ga:case Wa:case $a:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xa:case qa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ya:case ja:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Th(n){switch(n){case ln:case ic:return{byteLength:1,components:1};case es:case sc:case on:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case ti:case fo:case yn:return{byteLength:4,components:1};case rc:case ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uc(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ah(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){const g=d[f],v=d[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){const v=d[m];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Rh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ch=`#ifdef USE_ALPHAHASH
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
#endif`,Lh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ph=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ih=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uh=`#ifdef USE_AOMAP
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
#endif`,Nh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Oh=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hh=`#ifdef USE_IRIDESCENCE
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
#endif`,Vh=`#ifdef USE_BUMPMAP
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
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zh=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Jh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qh=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,of=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,df=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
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
}`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,bf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Af=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kf=`#if defined( USE_POINTS_UV )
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
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,fp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,_p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`#include <common>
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
}`,Np=`#if DEPTH_PACKING == 3200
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
}`,Op=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`uniform float scale;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Wp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define NORMAL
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
}`,jp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Kp=`#define PHONG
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
}`,Zp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Jp=`#define STANDARD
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
}`,Qp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,em=`#define TOON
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
}`,tm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,am=`uniform float rotation;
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
}`,om=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Rh,alphahash_pars_fragment:Ch,alphamap_fragment:Lh,alphamap_pars_fragment:Ph,alphatest_fragment:Dh,alphatest_pars_fragment:Ih,aomap_fragment:Uh,aomap_pars_fragment:Nh,batching_pars_vertex:Oh,batching_vertex:Fh,begin_vertex:kh,beginnormal_vertex:Bh,bsdfs:zh,iridescence_fragment:Hh,bumpmap_pars_fragment:Vh,clipping_planes_fragment:Gh,clipping_planes_pars_fragment:Wh,clipping_planes_pars_vertex:$h,clipping_planes_vertex:Xh,color_fragment:qh,color_pars_fragment:Yh,color_pars_vertex:jh,color_vertex:Kh,common:Zh,cube_uv_reflection_fragment:Jh,defaultnormal_vertex:Qh,displacementmap_pars_vertex:ef,displacementmap_vertex:tf,emissivemap_fragment:nf,emissivemap_pars_fragment:sf,colorspace_fragment:rf,colorspace_pars_fragment:af,envmap_fragment:of,envmap_common_pars_fragment:lf,envmap_pars_fragment:cf,envmap_pars_vertex:uf,envmap_physical_pars_fragment:bf,envmap_vertex:df,fog_vertex:hf,fog_pars_vertex:ff,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_pars_fragment:vf,lights_lambert_fragment:_f,lights_lambert_pars_fragment:xf,lights_pars_begin:yf,lights_toon_fragment:Mf,lights_toon_pars_fragment:Sf,lights_phong_fragment:wf,lights_phong_pars_fragment:Ef,lights_physical_fragment:Tf,lights_physical_pars_fragment:Af,lights_fragment_begin:Rf,lights_fragment_maps:Cf,lights_fragment_end:Lf,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:If,logdepthbuf_vertex:Uf,map_fragment:Nf,map_pars_fragment:Of,map_particle_fragment:Ff,map_particle_pars_fragment:kf,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:zf,morphinstance_vertex:Hf,morphcolor_vertex:Vf,morphnormal_vertex:Gf,morphtarget_pars_vertex:Wf,morphtarget_vertex:$f,normal_fragment_begin:Xf,normal_fragment_maps:qf,normal_pars_fragment:Yf,normal_pars_vertex:jf,normal_vertex:Kf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:Qf,clearcoat_pars_fragment:ep,iridescence_pars_fragment:tp,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:rp,dithering_fragment:ap,dithering_pars_fragment:op,roughnessmap_fragment:lp,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:dp,shadowmap_vertex:hp,shadowmask_pars_fragment:fp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:vp,specularmap_fragment:_p,specularmap_pars_fragment:xp,tonemapping_fragment:yp,tonemapping_pars_fragment:bp,transmission_fragment:Mp,transmission_pars_fragment:Sp,uv_pars_fragment:wp,uv_pars_vertex:Ep,uv_vertex:Tp,worldpos_vertex:Ap,background_vert:Rp,background_frag:Cp,backgroundCube_vert:Lp,backgroundCube_frag:Pp,cube_vert:Dp,cube_frag:Ip,depth_vert:Up,depth_frag:Np,distanceRGBA_vert:Op,distanceRGBA_frag:Fp,equirect_vert:kp,equirect_frag:Bp,linedashed_vert:zp,linedashed_frag:Hp,meshbasic_vert:Vp,meshbasic_frag:Gp,meshlambert_vert:Wp,meshlambert_frag:$p,meshmatcap_vert:Xp,meshmatcap_frag:qp,meshnormal_vert:Yp,meshnormal_frag:jp,meshphong_vert:Kp,meshphong_frag:Zp,meshphysical_vert:Jp,meshphysical_frag:Qp,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:am,sprite_frag:om},Te={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},tn={basic:{uniforms:Et([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Et([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Et([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Et([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Et([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Et([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Et([Te.points,Te.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Et([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Et([Te.common,Te.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Et([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Et([Te.sprite,Te.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Et([Te.common,Te.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Et([Te.lights,Te.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};tn.physical={uniforms:Et([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const ks={r:0,b:0,g:0},Xn=new cn,lm=new lt;function cm(n,e,t,i,s,r,a){const o=new Xe(0);let c=r===!0?0:1,l,u,d=null,f=0,m=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1;const I=g(y);I===null?h(o,c):I&&I.isColor&&(h(I,1),x=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,x){const I=g(x);I&&(I.isCubeTexture||I.mapping===hr)?(u===void 0&&(u=new Lt(new hs(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:Ii(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,N,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Xn.copy(x.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(Xn)),u.material.toneMapped=Je.getTransfer(I.colorSpace)!==tt,(d!==I||f!==I.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=I,f=I.version,m=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Lt(new ii(2,2),new yt({name:"BackgroundMaterial",uniforms:Ii(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Je.getTransfer(I.colorSpace)!==tt,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||f!==I.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,d=I,f=I.version,m=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,x){y.getRGB(ks,xc(n)),i.buffers.color.setClear(ks.r,ks.g,ks.b,x,a)}function D(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(o,c)},render:v,addToRenderList:p,dispose:D}}function um(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(w,B,V,ee,ne){let re=!1;const ie=d(ee,V,B);r!==ie&&(r=ie,l(r.object)),re=m(w,ee,V,ne),re&&g(w,ee,V,ne),ne!==null&&e.update(ne,n.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,x(w,B,V,ee),ne!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function d(w,B,V){const ee=V.wireframe===!0;let ne=i[w.id];ne===void 0&&(ne={},i[w.id]=ne);let re=ne[B.id];re===void 0&&(re={},ne[B.id]=re);let ie=re[ee];return ie===void 0&&(ie=f(c()),re[ee]=ie),ie}function f(w){const B=[],V=[],ee=[];for(let ne=0;ne<t;ne++)B[ne]=0,V[ne]=0,ee[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:ee,object:w,attributes:{},index:null}}function m(w,B,V,ee){const ne=r.attributes,re=B.attributes;let ie=0;const te=V.getAttributes();for(const R in te)if(te[R].location>=0){const he=ne[R];let ve=re[R];if(ve===void 0&&(R==="instanceMatrix"&&w.instanceMatrix&&(ve=w.instanceMatrix),R==="instanceColor"&&w.instanceColor&&(ve=w.instanceColor)),he===void 0||he.attribute!==ve||ve&&he.data!==ve.data)return!0;ie++}return r.attributesNum!==ie||r.index!==ee}function g(w,B,V,ee){const ne={},re=B.attributes;let ie=0;const te=V.getAttributes();for(const R in te)if(te[R].location>=0){let he=re[R];he===void 0&&(R==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),R==="instanceColor"&&w.instanceColor&&(he=w.instanceColor));const ve={};ve.attribute=he,he&&he.data&&(ve.data=he.data),ne[R]=ve,ie++}r.attributes=ne,r.attributesNum=ie,r.index=ee}function v(){const w=r.newAttributes;for(let B=0,V=w.length;B<V;B++)w[B]=0}function p(w){h(w,0)}function h(w,B){const V=r.newAttributes,ee=r.enabledAttributes,ne=r.attributeDivisors;V[w]=1,ee[w]===0&&(n.enableVertexAttribArray(w),ee[w]=1),ne[w]!==B&&(n.vertexAttribDivisor(w,B),ne[w]=B)}function D(){const w=r.newAttributes,B=r.enabledAttributes;for(let V=0,ee=B.length;V<ee;V++)B[V]!==w[V]&&(n.disableVertexAttribArray(V),B[V]=0)}function y(w,B,V,ee,ne,re,ie){ie===!0?n.vertexAttribIPointer(w,B,V,ne,re):n.vertexAttribPointer(w,B,V,ee,ne,re)}function x(w,B,V,ee){v();const ne=ee.attributes,re=V.getAttributes(),ie=B.defaultAttributeValues;for(const te in re){const R=re[te];if(R.location>=0){let oe=ne[te];if(oe===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor)),oe!==void 0){const he=oe.normalized,ve=oe.itemSize,Ee=e.get(oe);if(Ee===void 0)continue;const Fe=Ee.buffer,q=Ee.type,z=Ee.bytesPerElement,S=q===n.INT||q===n.UNSIGNED_INT||oe.gpuType===fo;if(oe.isInterleavedBufferAttribute){const M=oe.data,j=M.stride,C=oe.offset;if(M.isInstancedInterleavedBuffer){for(let U=0;U<R.locationSize;U++)h(R.location+U,M.meshPerAttribute);w.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=M.meshPerAttribute*M.count)}else for(let U=0;U<R.locationSize;U++)p(R.location+U);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let U=0;U<R.locationSize;U++)y(R.location+U,ve/R.locationSize,q,he,j*z,(C+ve/R.locationSize*U)*z,S)}else{if(oe.isInstancedBufferAttribute){for(let M=0;M<R.locationSize;M++)h(R.location+M,oe.meshPerAttribute);w.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let M=0;M<R.locationSize;M++)p(R.location+M);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let M=0;M<R.locationSize;M++)y(R.location+M,ve/R.locationSize,q,he,ve*z,ve/R.locationSize*M*z,S)}}else if(ie!==void 0){const he=ie[te];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(R.location,he);break;case 3:n.vertexAttrib3fv(R.location,he);break;case 4:n.vertexAttrib4fv(R.location,he);break;default:n.vertexAttrib1fv(R.location,he)}}}}D()}function I(){O();for(const w in i){const B=i[w];for(const V in B){const ee=B[V];for(const ne in ee)u(ee[ne].object),delete ee[ne];delete B[V]}delete i[w]}}function P(w){if(i[w.id]===void 0)return;const B=i[w.id];for(const V in B){const ee=B[V];for(const ne in ee)u(ee[ne].object),delete ee[ne];delete B[V]}delete i[w.id]}function N(w){for(const B in i){const V=i[B];if(V[w.id]===void 0)continue;const ee=V[w.id];for(const ne in ee)u(ee[ne].object),delete ee[ne];delete V[w.id]}}function O(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:p,disableUnusedAttributes:D}}function dm(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];t.update(m,i,1)}function c(l,u,d,f){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*f[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function hm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==Zt&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){const O=N===on&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==ln&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==yn&&!O)}function c(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),D=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:D,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:I,maxSamples:P}}function fm(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Pn,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,h=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{const D=r?0:i,y=D*4;let x=h.clippingState||null;c.value=x,x=u(g,f,y,m);for(let I=0;I!==y;++I)x[I]=t[I];h.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=D}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,m,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const h=m+v*4,D=f.matrixWorldInverse;o.getNormalMatrix(D),(p===null||p.length<h)&&(p=new Float32Array(h));for(let y=0,x=m;y!==v;++y,x+=4)a.copy(d[y]).applyMatrix4(D,o),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function pm(n){let e=new WeakMap;function t(a,o){return o===xa?a.mapping=Li:o===ya&&(a.mapping=Pi),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===xa||o===ya)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Td(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Si=4,ml=[.125,.215,.35,.446,.526,.582],Jn=20,Qr=new To,gl=new Xe;let ea=null,ta=0,na=0,ia=!1;const Kn=(1+Math.sqrt(5))/2,xi=1/Kn,vl=[new W(-Kn,xi,0),new W(Kn,xi,0),new W(-xi,0,Kn),new W(xi,0,Kn),new W(0,Kn,-xi),new W(0,Kn,xi),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],mm=new W;class eo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=mm}=r;ea=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ea,ta,na),this._renderer.xr.enabled=ia,e.scissorTest=!1,Bs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===Pi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ea=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:on,format:Zt,colorSpace:Di,depthBuffer:!1},s=_l(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_l(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gm(r)),this._blurMaterial=vm(r,e,t)}return s}_compileMaterial(e){const t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Qr)}_sceneToCubeUV(e,t,i,s,r){const c=new kt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(gl),d.toneMapping=Nn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const v=new fr({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),p=new Lt(new hs,v);let h=!1;const D=e.background;D?D.isColor&&(v.color.copy(D),e.background=null,h=!0):(v.color.copy(gl),h=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));const I=this._cubeSize;Bs(s,x*I,y>2?I:0,I,I),d.setRenderTarget(s),h&&d.render(p,c),d.render(e,c)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=m,d.autoClear=f,e.background=D}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Li||e.mapping===Pi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Lt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Bs(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Qr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vl[(s-r-1)%vl.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Lt(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Jn-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):Jn;p>Jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Jn}`);const h=[];let D=0;for(let N=0;N<Jn;++N){const O=N/v,b=Math.exp(-O*O/2);h.push(b),N===0?D+=b:N<p&&(D+=2*b)}for(let N=0;N<h.length;N++)h[N]=h[N]/D;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const x=this._sizeLods[s],I=3*x*(s>y-Si?s-y+Si:0),P=4*(this._cubeSize-x);Bs(t,I,P,3*x,2*x),c.setRenderTarget(t),c.render(d,Qr)}}function gm(n){const e=[],t=[],i=[];let s=n;const r=n-Si+1+ml.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Si?c=ml[a-n+Si-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,v=3,p=2,h=1,D=new Float32Array(v*g*m),y=new Float32Array(p*g*m),x=new Float32Array(h*g*m);for(let P=0;P<m;P++){const N=P%3*2/3-1,O=P>2?0:-1,b=[N,O,0,N+2/3,O,0,N+2/3,O+1,0,N,O,0,N+2/3,O+1,0,N,O+1,0];D.set(b,v*g*P),y.set(f,p*g*P);const w=[P,P,P,P,P,P];x.set(w,h*g*P)}const I=new un;I.setAttribute("position",new Qt(D,v)),I.setAttribute("uv",new Qt(y,p)),I.setAttribute("faceIndex",new Qt(x,h)),e.push(I),s>Si&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function _l(n,e,t){const i=new $t(n,e,t);return i.texture.mapping=hr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bs(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function vm(n,e,t){const i=new Float32Array(Jn),s=new W(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function xl(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function yl(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Ao(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _m(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===xa||c===ya,u=c===Li||c===Pi;if(l||u){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new eo(n)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return l&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new eo(n)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function xm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ss("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ym(n,e,t,i){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(d){const f=d.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function l(d){const f=[],m=d.index,g=d.attributes.position;let v=0;if(m!==null){const D=m.array;v=m.version;for(let y=0,x=D.length;y<x;y+=3){const I=D[y+0],P=D[y+1],N=D[y+2];f.push(I,P,P,N,N,I)}}else if(g!==void 0){const D=g.array;v=g.version;for(let y=0,x=D.length/3-1;y<x;y+=3){const I=y+0,P=y+1,N=y+2;f.push(I,P,P,N,N,I)}}else return;const p=new(fc(f)?_c:vc)(f,1);p.version=v;const h=r.get(d);h&&e.remove(h),r.set(d,p)}function u(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function bm(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){n.drawElements(i,m,r,f*a),t.update(m,i,1)}function l(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,f*a,g),t.update(m,i,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,i,1)}function d(f,m,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)l(f[h]/a,m[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,v,0,g);let h=0;for(let D=0;D<g;D++)h+=m[D]*v[D];t.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Mm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Sm(n,e,t){const i=new WeakMap,s=new ot;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let b=function(){N.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],D=o.morphAttributes.color||[];let y=0;m===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=o.attributes.position.count*y,I=1;x>e.maxTextureSize&&(I=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const P=new Float32Array(x*I*4*d),N=new pc(P,x,I,d);N.type=yn,N.needsUpdate=!0;const O=y*4;for(let w=0;w<d;w++){const B=p[w],V=h[w],ee=D[w],ne=x*I*4*w;for(let re=0;re<B.count;re++){const ie=re*O;m===!0&&(s.fromBufferAttribute(B,re),P[ne+ie+0]=s.x,P[ne+ie+1]=s.y,P[ne+ie+2]=s.z,P[ne+ie+3]=0),g===!0&&(s.fromBufferAttribute(V,re),P[ne+ie+4]=s.x,P[ne+ie+5]=s.y,P[ne+ie+6]=s.z,P[ne+ie+7]=0),v===!0&&(s.fromBufferAttribute(ee,re),P[ne+ie+8]=s.x,P[ne+ie+9]=s.y,P[ne+ie+10]=s.z,P[ne+ie+11]=ee.itemSize===4?s.w:1)}}f={count:d,texture:N,size:new fe(x,I)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];const g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function wm(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Nc=new At,bl=new Sc(1,1),Oc=new pc,Fc=new cd,kc=new bc,Ml=[],Sl=[],wl=new Float32Array(16),El=new Float32Array(9),Tl=new Float32Array(4);function Bi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Ml[s];if(r===void 0&&(r=new Float32Array(s),Ml[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function _t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pr(n,e){let t=Sl[e];t===void 0&&(t=new Int32Array(e),Sl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Em(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Tm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2fv(this.addr,e),_t(t,e)}}function Am(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;n.uniform3fv(this.addr,e),_t(t,e)}}function Rm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4fv(this.addr,e),_t(t,e)}}function Cm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(vt(t,i))return;Tl.set(i),n.uniformMatrix2fv(this.addr,!1,Tl),_t(t,i)}}function Lm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(vt(t,i))return;El.set(i),n.uniformMatrix3fv(this.addr,!1,El),_t(t,i)}}function Pm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(vt(t,i))return;wl.set(i),n.uniformMatrix4fv(this.addr,!1,wl),_t(t,i)}}function Dm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Im(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2iv(this.addr,e),_t(t,e)}}function Um(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;n.uniform3iv(this.addr,e),_t(t,e)}}function Nm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4iv(this.addr,e),_t(t,e)}}function Om(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2uiv(this.addr,e),_t(t,e)}}function km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;n.uniform3uiv(this.addr,e),_t(t,e)}}function Bm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4uiv(this.addr,e),_t(t,e)}}function zm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(bl.compareFunction=hc,r=bl):r=Nc,t.setTexture2D(e||r,s)}function Hm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Fc,s)}function Vm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||kc,s)}function Gm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Oc,s)}function Wm(n){switch(n){case 5126:return Em;case 35664:return Tm;case 35665:return Am;case 35666:return Rm;case 35674:return Cm;case 35675:return Lm;case 35676:return Pm;case 5124:case 35670:return Dm;case 35667:case 35671:return Im;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Om;case 36294:return Fm;case 36295:return km;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Gm}}function $m(n,e){n.uniform1fv(this.addr,e)}function Xm(n,e){const t=Bi(e,this.size,2);n.uniform2fv(this.addr,t)}function qm(n,e){const t=Bi(e,this.size,3);n.uniform3fv(this.addr,t)}function Ym(n,e){const t=Bi(e,this.size,4);n.uniform4fv(this.addr,t)}function jm(n,e){const t=Bi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Km(n,e){const t=Bi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zm(n,e){const t=Bi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jm(n,e){n.uniform1iv(this.addr,e)}function Qm(n,e){n.uniform2iv(this.addr,e)}function eg(n,e){n.uniform3iv(this.addr,e)}function tg(n,e){n.uniform4iv(this.addr,e)}function ng(n,e){n.uniform1uiv(this.addr,e)}function ig(n,e){n.uniform2uiv(this.addr,e)}function sg(n,e){n.uniform3uiv(this.addr,e)}function rg(n,e){n.uniform4uiv(this.addr,e)}function ag(n,e,t){const i=this.cache,s=e.length,r=pr(t,s);vt(i,r)||(n.uniform1iv(this.addr,r),_t(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Nc,r[a])}function og(n,e,t){const i=this.cache,s=e.length,r=pr(t,s);vt(i,r)||(n.uniform1iv(this.addr,r),_t(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Fc,r[a])}function lg(n,e,t){const i=this.cache,s=e.length,r=pr(t,s);vt(i,r)||(n.uniform1iv(this.addr,r),_t(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||kc,r[a])}function cg(n,e,t){const i=this.cache,s=e.length,r=pr(t,s);vt(i,r)||(n.uniform1iv(this.addr,r),_t(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Oc,r[a])}function ug(n){switch(n){case 5126:return $m;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return jm;case 35675:return Km;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Qm;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}class dg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Wm(t.type)}}class hg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ug(t.type)}}class fg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const sa=/(\w+)(\])?(\[|\.)?/g;function Al(n,e){n.seq.push(e),n.map[e.id]=e}function pg(n,e,t){const i=n.name,s=i.length;for(sa.lastIndex=0;;){const r=sa.exec(i),a=sa.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Al(t,l===void 0?new dg(o,n,e):new hg(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new fg(o),Al(t,d)),t=d}}}class Js{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);pg(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Rl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const mg=37297;let gg=0;function vg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Cl=new $e;function _g(n){Je._getMatrix(Cl,Je.workingColorSpace,n);const e=`mat3( ${Cl.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case nr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ll(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vg(n.getShaderSource(e),o)}else return r}function xg(n,e){const t=_g(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yg(n,e){let t;switch(e){case Kl:t="Linear";break;case Zl:t="Reinhard";break;case Jl:t="Cineon";break;case ho:t="ACESFilmic";break;case ec:t="AgX";break;case tc:t="Neutral";break;case Ql:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zs=new W;function bg(){Je.getLuminanceCoefficients(zs);const n=zs.x.toFixed(4),e=zs.y.toFixed(4),t=zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ji).join(`
`)}function Sg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ji(n){return n!==""}function Pl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function to(n){return n.replace(Eg,Ag)}const Tg=new Map;function Ag(n,e){let t=je[e];if(t===void 0){const i=Tg.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return to(t)}const Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Il(n){return n.replace(Rg,Cg)}function Cg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ul(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Lg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Su?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Pg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Li:case Pi:e="ENVMAP_TYPE_CUBE";break;case hr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Pi:e="ENVMAP_MODE_REFRACTION";break}return e}function Ig(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case jl:e="ENVMAP_BLENDING_MULTIPLY";break;case Vu:e="ENVMAP_BLENDING_MIX";break;case Gu:e="ENVMAP_BLENDING_ADD";break}return e}function Ug(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ng(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Lg(t),l=Pg(t),u=Dg(t),d=Ig(t),f=Ug(t),m=Mg(t),g=Sg(r),v=s.createProgram();let p,h,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ji).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ji).join(`
`),h.length>0&&(h+=`
`)):(p=[Ul(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ji).join(`
`),h=[Ul(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?je.tonemapping_pars_fragment:"",t.toneMapping!==Nn?yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,xg("linearToOutputTexel",t.outputColorSpace),bg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ji).join(`
`)),a=to(a),a=Pl(a,t),a=Dl(a,t),o=to(o),o=Pl(o,t),o=Dl(o,t),a=Il(a),o=Il(o),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=D+p+a,x=D+h+o,I=Rl(s,s.VERTEX_SHADER,y),P=Rl(s,s.FRAGMENT_SHADER,x);s.attachShader(v,I),s.attachShader(v,P),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function N(B){if(n.debug.checkShaderErrors){const V=s.getProgramInfoLog(v)||"",ee=s.getShaderInfoLog(I)||"",ne=s.getShaderInfoLog(P)||"",re=V.trim(),ie=ee.trim(),te=ne.trim();let R=!0,oe=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,I,P);else{const he=Ll(s,I,"vertex"),ve=Ll(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+re+`
`+he+`
`+ve)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(ie===""||te==="")&&(oe=!1);oe&&(B.diagnostics={runnable:R,programLog:re,vertexShader:{log:ie,prefix:p},fragmentShader:{log:te,prefix:h}})}s.deleteShader(I),s.deleteShader(P),O=new Js(s,v),b=wg(s,v)}let O;this.getUniforms=function(){return O===void 0&&N(this),O};let b;this.getAttributes=function(){return b===void 0&&N(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,mg)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=P,this}let Og=0;class Fg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new kg(e),t.set(e,i)),i}}class kg{constructor(e){this.id=Og++,this.code=e,this.usedTimes=0}}function Bg(n,e,t,i,s,r,a){const o=new mc,c=new Fg,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,w,B,V,ee){const ne=V.fog,re=ee.geometry,ie=b.isMeshStandardMaterial?V.environment:null,te=(b.isMeshStandardMaterial?t:e).get(b.envMap||ie),R=te&&te.mapping===hr?te.image.height:null,oe=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const he=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,ve=he!==void 0?he.length:0;let Ee=0;re.morphAttributes.position!==void 0&&(Ee=1),re.morphAttributes.normal!==void 0&&(Ee=2),re.morphAttributes.color!==void 0&&(Ee=3);let Fe,q,z,S;if(oe){const et=tn[oe];Fe=et.vertexShader,q=et.fragmentShader}else Fe=b.vertexShader,q=b.fragmentShader,c.update(b),z=c.getVertexShaderID(b),S=c.getFragmentShaderID(b);const M=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),C=ee.isInstancedMesh===!0,U=ee.isBatchedMesh===!0,G=!!b.map,se=!!b.matcap,E=!!te,k=!!b.aoMap,H=!!b.lightMap,$=!!b.bumpMap,Y=!!b.normalMap,F=!!b.displacementMap,A=!!b.emissiveMap,ce=!!b.metalnessMap,we=!!b.roughnessMap,ke=b.anisotropy>0,L=b.clearcoat>0,_=b.dispersion>0,Z=b.iridescence>0,ue=b.sheen>0,ge=b.transmission>0,de=ke&&!!b.anisotropyMap,Pe=L&&!!b.clearcoatMap,be=L&&!!b.clearcoatNormalMap,De=L&&!!b.clearcoatRoughnessMap,Ie=Z&&!!b.iridescenceMap,_e=Z&&!!b.iridescenceThicknessMap,Ae=ue&&!!b.sheenColorMap,Ge=ue&&!!b.sheenRoughnessMap,Be=!!b.specularMap,Re=!!b.specularColorMap,Ye=!!b.specularIntensityMap,X=ge&&!!b.transmissionMap,Me=ge&&!!b.thicknessMap,Se=!!b.gradientMap,Ue=!!b.alphaMap,xe=b.alphaTest>0,pe=!!b.alphaHash,Oe=!!b.extensions;let qe=Nn;b.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(qe=n.toneMapping);const st={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:Fe,fragmentShader:q,defines:b.defines,customVertexShaderID:z,customFragmentShaderID:S,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:U,batchingColor:U&&ee._colorsTexture!==null,instancing:C,instancingColor:C&&ee.instanceColor!==null,instancingMorph:C&&ee.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:M===null?n.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Di,alphaToCoverage:!!b.alphaToCoverage,map:G,matcap:se,envMap:E,envMapMode:E&&te.mapping,envMapCubeUVHeight:R,aoMap:k,lightMap:H,bumpMap:$,normalMap:Y,displacementMap:f&&F,emissiveMap:A,normalMapObjectSpace:Y&&b.normalMapType===qu,normalMapTangentSpace:Y&&b.normalMapType===dc,metalnessMap:ce,roughnessMap:we,anisotropy:ke,anisotropyMap:de,clearcoat:L,clearcoatMap:Pe,clearcoatNormalMap:be,clearcoatRoughnessMap:De,dispersion:_,iridescence:Z,iridescenceMap:Ie,iridescenceThicknessMap:_e,sheen:ue,sheenColorMap:Ae,sheenRoughnessMap:Ge,specularMap:Be,specularColorMap:Re,specularIntensityMap:Ye,transmission:ge,transmissionMap:X,thicknessMap:Me,gradientMap:Se,opaque:b.transparent===!1&&b.blending===Ei&&b.alphaToCoverage===!1,alphaMap:Ue,alphaTest:xe,alphaHash:pe,combine:b.combine,mapUv:G&&v(b.map.channel),aoMapUv:k&&v(b.aoMap.channel),lightMapUv:H&&v(b.lightMap.channel),bumpMapUv:$&&v(b.bumpMap.channel),normalMapUv:Y&&v(b.normalMap.channel),displacementMapUv:F&&v(b.displacementMap.channel),emissiveMapUv:A&&v(b.emissiveMap.channel),metalnessMapUv:ce&&v(b.metalnessMap.channel),roughnessMapUv:we&&v(b.roughnessMap.channel),anisotropyMapUv:de&&v(b.anisotropyMap.channel),clearcoatMapUv:Pe&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:be&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&v(b.sheenRoughnessMap.channel),specularMapUv:Be&&v(b.specularMap.channel),specularColorMapUv:Re&&v(b.specularColorMap.channel),specularIntensityMapUv:Ye&&v(b.specularIntensityMap.channel),transmissionMapUv:X&&v(b.transmissionMap.channel),thicknessMapUv:Me&&v(b.thicknessMap.channel),alphaMapUv:Ue&&v(b.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(Y||ke),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!re.attributes.uv&&(G||Ue),fog:!!ne,useFog:b.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:ee.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ee,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:G&&b.map.isVideoTexture===!0&&Je.getTransfer(b.map.colorSpace)===tt,decodeVideoTextureEmissive:A&&b.emissiveMap.isVideoTexture===!0&&Je.getTransfer(b.emissiveMap.colorSpace)===tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===nn,flipSided:b.side===Dt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Oe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&b.extensions.multiDraw===!0||U)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function h(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const B in b.defines)w.push(B),w.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(D(w,b),y(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function D(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const w=g[b.type];let B;if(w){const V=tn[w];B=Ui.clone(V.uniforms)}else B=b.uniforms;return B}function I(b,w){let B;for(let V=0,ee=u.length;V<ee;V++){const ne=u[V];if(ne.cacheKey===w){B=ne,++B.usedTimes;break}}return B===void 0&&(B=new Ng(n,w,b,r),u.push(B)),B}function P(b){if(--b.usedTimes===0){const w=u.indexOf(b);u[w]=u[u.length-1],u.pop(),b.destroy()}}function N(b){c.remove(b)}function O(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:I,releaseProgram:P,releaseShaderCache:N,programs:u,dispose:O}}function zg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Hg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Nl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ol(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,f,m,g,v,p){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=p),e++,h}function o(d,f,m,g,v,p){const h=a(d,f,m,g,v,p);m.transmission>0?i.push(h):m.transparent===!0?s.push(h):t.push(h)}function c(d,f,m,g,v,p){const h=a(d,f,m,g,v,p);m.transmission>0?i.unshift(h):m.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||Hg),i.length>1&&i.sort(f||Nl),s.length>1&&s.sort(f||Nl)}function u(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Vg(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Ol,n.set(i,[a])):s>=r.length?(a=new Ol,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Gg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Xe};break;case"SpotLight":t={position:new W,direction:new W,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function Wg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let $g=0;function Xg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qg(n){const e=new Gg,t=Wg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new W);const s=new W,r=new lt,a=new lt;function o(l){let u=0,d=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,v=0,p=0,h=0,D=0,y=0,x=0,I=0,P=0,N=0;l.sort(Xg);for(let b=0,w=l.length;b<w;b++){const B=l[b],V=B.color,ee=B.intensity,ne=B.distance,re=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)u+=V.r*ee,d+=V.g*ee,f+=V.b*ee;else if(B.isLightProbe){for(let ie=0;ie<9;ie++)i.probe[ie].addScaledVector(B.sh.coefficients[ie],ee);N++}else if(B.isDirectionalLight){const ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const te=B.shadow,R=t.get(B);R.shadowIntensity=te.intensity,R.shadowBias=te.bias,R.shadowNormalBias=te.normalBias,R.shadowRadius=te.radius,R.shadowMapSize=te.mapSize,i.directionalShadow[m]=R,i.directionalShadowMap[m]=re,i.directionalShadowMatrix[m]=B.shadow.matrix,D++}i.directional[m]=ie,m++}else if(B.isSpotLight){const ie=e.get(B);ie.position.setFromMatrixPosition(B.matrixWorld),ie.color.copy(V).multiplyScalar(ee),ie.distance=ne,ie.coneCos=Math.cos(B.angle),ie.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ie.decay=B.decay,i.spot[v]=ie;const te=B.shadow;if(B.map&&(i.spotLightMap[I]=B.map,I++,te.updateMatrices(B),B.castShadow&&P++),i.spotLightMatrix[v]=te.matrix,B.castShadow){const R=t.get(B);R.shadowIntensity=te.intensity,R.shadowBias=te.bias,R.shadowNormalBias=te.normalBias,R.shadowRadius=te.radius,R.shadowMapSize=te.mapSize,i.spotShadow[v]=R,i.spotShadowMap[v]=re,x++}v++}else if(B.isRectAreaLight){const ie=e.get(B);ie.color.copy(V).multiplyScalar(ee),ie.halfWidth.set(B.width*.5,0,0),ie.halfHeight.set(0,B.height*.5,0),i.rectArea[p]=ie,p++}else if(B.isPointLight){const ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),ie.distance=B.distance,ie.decay=B.decay,B.castShadow){const te=B.shadow,R=t.get(B);R.shadowIntensity=te.intensity,R.shadowBias=te.bias,R.shadowNormalBias=te.normalBias,R.shadowRadius=te.radius,R.shadowMapSize=te.mapSize,R.shadowCameraNear=te.camera.near,R.shadowCameraFar=te.camera.far,i.pointShadow[g]=R,i.pointShadowMap[g]=re,i.pointShadowMatrix[g]=B.shadow.matrix,y++}i.point[g]=ie,g++}else if(B.isHemisphereLight){const ie=e.get(B);ie.skyColor.copy(B.color).multiplyScalar(ee),ie.groundColor.copy(B.groundColor).multiplyScalar(ee),i.hemi[h]=ie,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const O=i.hash;(O.directionalLength!==m||O.pointLength!==g||O.spotLength!==v||O.rectAreaLength!==p||O.hemiLength!==h||O.numDirectionalShadows!==D||O.numPointShadows!==y||O.numSpotShadows!==x||O.numSpotMaps!==I||O.numLightProbes!==N)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=D,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+I-P,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=N,O.directionalLength=m,O.pointLength=g,O.spotLength=v,O.rectAreaLength=p,O.hemiLength=h,O.numDirectionalShadows=D,O.numPointShadows=y,O.numSpotShadows=x,O.numSpotMaps=I,O.numLightProbes=N,i.version=$g++)}function c(l,u){let d=0,f=0,m=0,g=0,v=0;const p=u.matrixWorldInverse;for(let h=0,D=l.length;h<D;h++){const y=l[h];if(y.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(y.isSpotLight){const x=i.spot[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:i}}function Fl(n){const e=new qg(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Yg(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Fl(n),e.set(s,[o])):r>=a.length?(o=new Fl(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Zg(n,e,t){let i=new bo;const s=new fe,r=new fe,a=new ot,o=new fh({depthPacking:Xu}),c=new ph,l={},u=t.maxTextureSize,d={[Fn]:Dt,[Dt]:Fn,[nn]:nn},f=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:jg,fragmentShader:Kg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new un;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Lt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let h=this.type;this.render=function(P,N,O){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;const b=n.getRenderTarget(),w=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),V=n.state;V.setBlending(bn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const ee=h!==xn&&this.type===xn,ne=h===xn&&this.type!==xn;for(let re=0,ie=P.length;re<ie;re++){const te=P[re],R=te.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);const oe=R.getFrameExtents();if(s.multiply(oe),r.copy(R.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,R.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,R.mapSize.y=r.y)),R.map===null||ee===!0||ne===!0){const ve=this.type!==xn?{minFilter:Jt,magFilter:Jt}:{};R.map!==null&&R.map.dispose(),R.map=new $t(s.x,s.y,ve),R.map.texture.name=te.name+".shadowMap",R.camera.updateProjectionMatrix()}n.setRenderTarget(R.map),n.clear();const he=R.getViewportCount();for(let ve=0;ve<he;ve++){const Ee=R.getViewport(ve);a.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),V.viewport(a),R.updateMatrices(te,ve),i=R.getFrustum(),x(N,O,R.camera,te,this.type)}R.isPointLightShadow!==!0&&this.type===xn&&D(R,O),R.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(b,w,B)};function D(P,N){const O=e.update(v);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new $t(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(N,null,O,f,v,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(N,null,O,m,v,null)}function y(P,N,O,b){let w=null;const B=O.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(B!==void 0)w=B;else if(w=O.isPointLight===!0?c:o,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const V=w.uuid,ee=N.uuid;let ne=l[V];ne===void 0&&(ne={},l[V]=ne);let re=ne[ee];re===void 0&&(re=w.clone(),ne[ee]=re,N.addEventListener("dispose",I)),w=re}if(w.visible=N.visible,w.wireframe=N.wireframe,b===xn?w.side=N.shadowSide!==null?N.shadowSide:N.side:w.side=N.shadowSide!==null?N.shadowSide:d[N.side],w.alphaMap=N.alphaMap,w.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,w.map=N.map,w.clipShadows=N.clipShadows,w.clippingPlanes=N.clippingPlanes,w.clipIntersection=N.clipIntersection,w.displacementMap=N.displacementMap,w.displacementScale=N.displacementScale,w.displacementBias=N.displacementBias,w.wireframeLinewidth=N.wireframeLinewidth,w.linewidth=N.linewidth,O.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const V=n.properties.get(w);V.light=O}return w}function x(P,N,O,b,w){if(P.visible===!1)return;if(P.layers.test(N.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&w===xn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,P.matrixWorld);const ee=e.update(P),ne=P.material;if(Array.isArray(ne)){const re=ee.groups;for(let ie=0,te=re.length;ie<te;ie++){const R=re[ie],oe=ne[R.materialIndex];if(oe&&oe.visible){const he=y(P,oe,b,w);P.onBeforeShadow(n,P,N,O,ee,he,R),n.renderBufferDirect(O,null,ee,he,P,R),P.onAfterShadow(n,P,N,O,ee,he,R)}}}else if(ne.visible){const re=y(P,ne,b,w);P.onBeforeShadow(n,P,N,O,ee,re,null),n.renderBufferDirect(O,null,ee,re,P,null),P.onAfterShadow(n,P,N,O,ee,re,null)}}const V=P.children;for(let ee=0,ne=V.length;ee<ne;ee++)x(V[ee],N,O,b,w)}function I(P){P.target.removeEventListener("dispose",I);for(const O in l){const b=l[O],w=P.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const Jg={[ha]:fa,[pa]:va,[ma]:_a,[Ci]:ga,[fa]:ha,[va]:pa,[_a]:ma,[ga]:Ci};function Qg(n,e){function t(){let X=!1;const Me=new ot;let Se=null;const Ue=new ot(0,0,0,0);return{setMask:function(xe){Se!==xe&&!X&&(n.colorMask(xe,xe,xe,xe),Se=xe)},setLocked:function(xe){X=xe},setClear:function(xe,pe,Oe,qe,st){st===!0&&(xe*=qe,pe*=qe,Oe*=qe),Me.set(xe,pe,Oe,qe),Ue.equals(Me)===!1&&(n.clearColor(xe,pe,Oe,qe),Ue.copy(Me))},reset:function(){X=!1,Se=null,Ue.set(-1,0,0,0)}}}function i(){let X=!1,Me=!1,Se=null,Ue=null,xe=null;return{setReversed:function(pe){if(Me!==pe){const Oe=e.get("EXT_clip_control");pe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Me=pe;const qe=xe;xe=null,this.setClear(qe)}},getReversed:function(){return Me},setTest:function(pe){pe?M(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(pe){Se!==pe&&!X&&(n.depthMask(pe),Se=pe)},setFunc:function(pe){if(Me&&(pe=Jg[pe]),Ue!==pe){switch(pe){case ha:n.depthFunc(n.NEVER);break;case fa:n.depthFunc(n.ALWAYS);break;case pa:n.depthFunc(n.LESS);break;case Ci:n.depthFunc(n.LEQUAL);break;case ma:n.depthFunc(n.EQUAL);break;case ga:n.depthFunc(n.GEQUAL);break;case va:n.depthFunc(n.GREATER);break;case _a:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=pe}},setLocked:function(pe){X=pe},setClear:function(pe){xe!==pe&&(Me&&(pe=1-pe),n.clearDepth(pe),xe=pe)},reset:function(){X=!1,Se=null,Ue=null,xe=null,Me=!1}}}function s(){let X=!1,Me=null,Se=null,Ue=null,xe=null,pe=null,Oe=null,qe=null,st=null;return{setTest:function(et){X||(et?M(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(et){Me!==et&&!X&&(n.stencilMask(et),Me=et)},setFunc:function(et,hn,en){(Se!==et||Ue!==hn||xe!==en)&&(n.stencilFunc(et,hn,en),Se=et,Ue=hn,xe=en)},setOp:function(et,hn,en){(pe!==et||Oe!==hn||qe!==en)&&(n.stencilOp(et,hn,en),pe=et,Oe=hn,qe=en)},setLocked:function(et){X=et},setClear:function(et){st!==et&&(n.clearStencil(et),st=et)},reset:function(){X=!1,Me=null,Se=null,Ue=null,xe=null,pe=null,Oe=null,qe=null,st=null}}}const r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let u={},d={},f=new WeakMap,m=[],g=null,v=!1,p=null,h=null,D=null,y=null,x=null,I=null,P=null,N=new Xe(0,0,0),O=0,b=!1,w=null,B=null,V=null,ee=null,ne=null;const re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,te=0;const R=n.getParameter(n.VERSION);R.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(R)[1]),ie=te>=1):R.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),ie=te>=2);let oe=null,he={};const ve=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),Fe=new ot().fromArray(ve),q=new ot().fromArray(Ee);function z(X,Me,Se,Ue){const xe=new Uint8Array(4),pe=n.createTexture();n.bindTexture(X,pe),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<Se;Oe++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(Me+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return pe}const S={};S[n.TEXTURE_2D]=z(n.TEXTURE_2D,n.TEXTURE_2D,1),S[n.TEXTURE_CUBE_MAP]=z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),S[n.TEXTURE_2D_ARRAY]=z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),S[n.TEXTURE_3D]=z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),M(n.DEPTH_TEST),a.setFunc(Ci),$(!1),Y(Fo),M(n.CULL_FACE),k(bn);function M(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function j(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function C(X,Me){return d[X]!==Me?(n.bindFramebuffer(X,Me),d[X]=Me,X===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Me),X===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function U(X,Me){let Se=m,Ue=!1;if(X){Se=f.get(Me),Se===void 0&&(Se=[],f.set(Me,Se));const xe=X.textures;if(Se.length!==xe.length||Se[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Oe=xe.length;pe<Oe;pe++)Se[pe]=n.COLOR_ATTACHMENT0+pe;Se.length=xe.length,Ue=!0}}else Se[0]!==n.BACK&&(Se[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(Se)}function G(X){return g!==X?(n.useProgram(X),g=X,!0):!1}const se={[Zn]:n.FUNC_ADD,[Eu]:n.FUNC_SUBTRACT,[Tu]:n.FUNC_REVERSE_SUBTRACT};se[Au]=n.MIN,se[Ru]=n.MAX;const E={[Cu]:n.ZERO,[Lu]:n.ONE,[Pu]:n.SRC_COLOR,[ua]:n.SRC_ALPHA,[Fu]:n.SRC_ALPHA_SATURATE,[Nu]:n.DST_COLOR,[Iu]:n.DST_ALPHA,[Du]:n.ONE_MINUS_SRC_COLOR,[da]:n.ONE_MINUS_SRC_ALPHA,[Ou]:n.ONE_MINUS_DST_COLOR,[Uu]:n.ONE_MINUS_DST_ALPHA,[ku]:n.CONSTANT_COLOR,[Bu]:n.ONE_MINUS_CONSTANT_COLOR,[zu]:n.CONSTANT_ALPHA,[Hu]:n.ONE_MINUS_CONSTANT_ALPHA};function k(X,Me,Se,Ue,xe,pe,Oe,qe,st,et){if(X===bn){v===!0&&(j(n.BLEND),v=!1);return}if(v===!1&&(M(n.BLEND),v=!0),X!==wu){if(X!==p||et!==b){if((h!==Zn||x!==Zn)&&(n.blendEquation(n.FUNC_ADD),h=Zn,x=Zn),et)switch(X){case Ei:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ca:n.blendFunc(n.ONE,n.ONE);break;case ko:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ei:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ca:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ko:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}D=null,y=null,I=null,P=null,N.set(0,0,0),O=0,p=X,b=et}return}xe=xe||Me,pe=pe||Se,Oe=Oe||Ue,(Me!==h||xe!==x)&&(n.blendEquationSeparate(se[Me],se[xe]),h=Me,x=xe),(Se!==D||Ue!==y||pe!==I||Oe!==P)&&(n.blendFuncSeparate(E[Se],E[Ue],E[pe],E[Oe]),D=Se,y=Ue,I=pe,P=Oe),(qe.equals(N)===!1||st!==O)&&(n.blendColor(qe.r,qe.g,qe.b,st),N.copy(qe),O=st),p=X,b=!1}function H(X,Me){X.side===nn?j(n.CULL_FACE):M(n.CULL_FACE);let Se=X.side===Dt;Me&&(Se=!Se),$(Se),X.blending===Ei&&X.transparent===!1?k(bn):k(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);const Ue=X.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),A(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?M(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(X){w!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),w=X)}function Y(X){X!==bu?(M(n.CULL_FACE),X!==B&&(X===Fo?n.cullFace(n.BACK):X===Mu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),B=X}function F(X){X!==V&&(ie&&n.lineWidth(X),V=X)}function A(X,Me,Se){X?(M(n.POLYGON_OFFSET_FILL),(ee!==Me||ne!==Se)&&(n.polygonOffset(Me,Se),ee=Me,ne=Se)):j(n.POLYGON_OFFSET_FILL)}function ce(X){X?M(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function we(X){X===void 0&&(X=n.TEXTURE0+re-1),oe!==X&&(n.activeTexture(X),oe=X)}function ke(X,Me,Se){Se===void 0&&(oe===null?Se=n.TEXTURE0+re-1:Se=oe);let Ue=he[Se];Ue===void 0&&(Ue={type:void 0,texture:void 0},he[Se]=Ue),(Ue.type!==X||Ue.texture!==Me)&&(oe!==Se&&(n.activeTexture(Se),oe=Se),n.bindTexture(X,Me||S[X]),Ue.type=X,Ue.texture=Me)}function L(){const X=he[oe];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ge(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function de(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function be(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function De(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ie(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ae(X){Fe.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),Fe.copy(X))}function Ge(X){q.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),q.copy(X))}function Be(X,Me){let Se=l.get(Me);Se===void 0&&(Se=new WeakMap,l.set(Me,Se));let Ue=Se.get(X);Ue===void 0&&(Ue=n.getUniformBlockIndex(Me,X.name),Se.set(X,Ue))}function Re(X,Me){const Ue=l.get(Me).get(X);c.get(Me)!==Ue&&(n.uniformBlockBinding(Me,Ue,X.__bindingPointIndex),c.set(Me,Ue))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},oe=null,he={},d={},f=new WeakMap,m=[],g=null,v=!1,p=null,h=null,D=null,y=null,x=null,I=null,P=null,N=new Xe(0,0,0),O=0,b=!1,w=null,B=null,V=null,ee=null,ne=null,Fe.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:M,disable:j,bindFramebuffer:C,drawBuffers:U,useProgram:G,setBlending:k,setMaterial:H,setFlipSided:$,setCullFace:Y,setLineWidth:F,setPolygonOffset:A,setScissorTest:ce,activeTexture:we,bindTexture:ke,unbindTexture:L,compressedTexImage2D:_,compressedTexImage3D:Z,texImage2D:Ie,texImage3D:_e,updateUBOMapping:Be,uniformBlockBinding:Re,texStorage2D:be,texStorage3D:De,texSubImage2D:ue,texSubImage3D:ge,compressedTexSubImage2D:de,compressedTexSubImage3D:Pe,scissor:Ae,viewport:Ge,reset:Ye}}function ev(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,_){return m?new OffscreenCanvas(L,_):sr("canvas")}function v(L,_,Z){let ue=1;const ge=ke(L);if((ge.width>Z||ge.height>Z)&&(ue=Z/Math.max(ge.width,ge.height)),ue<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const de=Math.floor(ue*ge.width),Pe=Math.floor(ue*ge.height);d===void 0&&(d=g(de,Pe));const be=_?g(de,Pe):d;return be.width=de,be.height=Pe,be.getContext("2d").drawImage(L,0,0,de,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+de+"x"+Pe+")."),be}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),L;return L}function p(L){return L.generateMipmaps}function h(L){n.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,_,Z,ue,ge=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let de=_;if(_===n.RED&&(Z===n.FLOAT&&(de=n.R32F),Z===n.HALF_FLOAT&&(de=n.R16F),Z===n.UNSIGNED_BYTE&&(de=n.R8)),_===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(de=n.R8UI),Z===n.UNSIGNED_SHORT&&(de=n.R16UI),Z===n.UNSIGNED_INT&&(de=n.R32UI),Z===n.BYTE&&(de=n.R8I),Z===n.SHORT&&(de=n.R16I),Z===n.INT&&(de=n.R32I)),_===n.RG&&(Z===n.FLOAT&&(de=n.RG32F),Z===n.HALF_FLOAT&&(de=n.RG16F),Z===n.UNSIGNED_BYTE&&(de=n.RG8)),_===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(de=n.RG8UI),Z===n.UNSIGNED_SHORT&&(de=n.RG16UI),Z===n.UNSIGNED_INT&&(de=n.RG32UI),Z===n.BYTE&&(de=n.RG8I),Z===n.SHORT&&(de=n.RG16I),Z===n.INT&&(de=n.RG32I)),_===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(de=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(de=n.RGB16UI),Z===n.UNSIGNED_INT&&(de=n.RGB32UI),Z===n.BYTE&&(de=n.RGB8I),Z===n.SHORT&&(de=n.RGB16I),Z===n.INT&&(de=n.RGB32I)),_===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),Z===n.UNSIGNED_INT&&(de=n.RGBA32UI),Z===n.BYTE&&(de=n.RGBA8I),Z===n.SHORT&&(de=n.RGBA16I),Z===n.INT&&(de=n.RGBA32I)),_===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(de=n.R11F_G11F_B10F)),_===n.RGBA){const Pe=ge?nr:Je.getTransfer(ue);Z===n.FLOAT&&(de=n.RGBA32F),Z===n.HALF_FLOAT&&(de=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(de=Pe===tt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function x(L,_){let Z;return L?_===null||_===ti||_===ts?Z=n.DEPTH24_STENCIL8:_===yn?Z=n.DEPTH32F_STENCIL8:_===es&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ti||_===ts?Z=n.DEPTH_COMPONENT24:_===yn?Z=n.DEPTH_COMPONENT32F:_===es&&(Z=n.DEPTH_COMPONENT16),Z}function I(L,_){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Jt&&L.minFilter!==sn?Math.log2(Math.max(_.width,_.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?_.mipmaps.length:1}function P(L){const _=L.target;_.removeEventListener("dispose",P),O(_),_.isVideoTexture&&u.delete(_)}function N(L){const _=L.target;_.removeEventListener("dispose",N),w(_)}function O(L){const _=i.get(L);if(_.__webglInit===void 0)return;const Z=L.source,ue=f.get(Z);if(ue){const ge=ue[_.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&b(L),Object.keys(ue).length===0&&f.delete(Z)}i.remove(L)}function b(L){const _=i.get(L);n.deleteTexture(_.__webglTexture);const Z=L.source,ue=f.get(Z);delete ue[_.__cacheKey],a.memory.textures--}function w(L){const _=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(_.__webglFramebuffer[ue]))for(let ge=0;ge<_.__webglFramebuffer[ue].length;ge++)n.deleteFramebuffer(_.__webglFramebuffer[ue][ge]);else n.deleteFramebuffer(_.__webglFramebuffer[ue]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[ue])}else{if(Array.isArray(_.__webglFramebuffer))for(let ue=0;ue<_.__webglFramebuffer.length;ue++)n.deleteFramebuffer(_.__webglFramebuffer[ue]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ue=0;ue<_.__webglColorRenderbuffer.length;ue++)_.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[ue]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const Z=L.textures;for(let ue=0,ge=Z.length;ue<ge;ue++){const de=i.get(Z[ue]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(Z[ue])}i.remove(L)}let B=0;function V(){B=0}function ee(){const L=B;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),B+=1,L}function ne(L){const _=[];return _.push(L.wrapS),_.push(L.wrapT),_.push(L.wrapR||0),_.push(L.magFilter),_.push(L.minFilter),_.push(L.anisotropy),_.push(L.internalFormat),_.push(L.format),_.push(L.type),_.push(L.generateMipmaps),_.push(L.premultiplyAlpha),_.push(L.flipY),_.push(L.unpackAlignment),_.push(L.colorSpace),_.join()}function re(L,_){const Z=i.get(L);if(L.isVideoTexture&&ce(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){const ue=L.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{S(Z,L,_);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+_)}function ie(L,_){const Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){S(Z,L,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+_)}function te(L,_){const Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){S(Z,L,_);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+_)}function R(L,_){const Z=i.get(L);if(L.version>0&&Z.__version!==L.version){M(Z,L,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+_)}const oe={[ba]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[tr]:n.MIRRORED_REPEAT},he={[Jt]:n.NEAREST,[Wu]:n.NEAREST_MIPMAP_NEAREST,[vs]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[wr]:n.LINEAR_MIPMAP_NEAREST,[ei]:n.LINEAR_MIPMAP_LINEAR},ve={[Yu]:n.NEVER,[ed]:n.ALWAYS,[ju]:n.LESS,[hc]:n.LEQUAL,[Ku]:n.EQUAL,[Qu]:n.GEQUAL,[Zu]:n.GREATER,[Ju]:n.NOTEQUAL};function Ee(L,_){if(_.type===yn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===sn||_.magFilter===wr||_.magFilter===vs||_.magFilter===ei||_.minFilter===sn||_.minFilter===wr||_.minFilter===vs||_.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,oe[_.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,oe[_.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,oe[_.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,he[_.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,he[_.minFilter]),_.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ve[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Jt||_.minFilter!==vs&&_.minFilter!==ei||_.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Fe(L,_){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,_.addEventListener("dispose",P));const ue=_.source;let ge=f.get(ue);ge===void 0&&(ge={},f.set(ue,ge));const de=ne(_);if(de!==L.__cacheKey){ge[de]===void 0&&(ge[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ge[de].usedTimes++;const Pe=ge[L.__cacheKey];Pe!==void 0&&(ge[L.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(_)),L.__cacheKey=de,L.__webglTexture=ge[de].texture}return Z}function q(L,_,Z){return Math.floor(Math.floor(L/Z)/_)}function z(L,_,Z,ue){const de=L.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,Z,ue,_.data);else{de.sort((_e,Ae)=>_e.start-Ae.start);let Pe=0;for(let _e=1;_e<de.length;_e++){const Ae=de[Pe],Ge=de[_e],Be=Ae.start+Ae.count,Re=q(Ge.start,_.width,4),Ye=q(Ae.start,_.width,4);Ge.start<=Be+1&&Re===Ye&&q(Ge.start+Ge.count-1,_.width,4)===Re?Ae.count=Math.max(Ae.count,Ge.start+Ge.count-Ae.start):(++Pe,de[Pe]=Ge)}de.length=Pe+1;const be=n.getParameter(n.UNPACK_ROW_LENGTH),De=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let _e=0,Ae=de.length;_e<Ae;_e++){const Ge=de[_e],Be=Math.floor(Ge.start/4),Re=Math.ceil(Ge.count/4),Ye=Be%_.width,X=Math.floor(Be/_.width),Me=Re,Se=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),t.texSubImage2D(n.TEXTURE_2D,0,Ye,X,Me,Se,Z,ue,_.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,be),n.pixelStorei(n.UNPACK_SKIP_PIXELS,De),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function S(L,_,Z){let ue=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ue=n.TEXTURE_3D);const ge=Fe(L,_),de=_.source;t.bindTexture(ue,L.__webglTexture,n.TEXTURE0+Z);const Pe=i.get(de);if(de.version!==Pe.__version||ge===!0){t.activeTexture(n.TEXTURE0+Z);const be=Je.getPrimaries(Je.workingColorSpace),De=_.colorSpace===Dn?null:Je.getPrimaries(_.colorSpace),Ie=_.colorSpace===Dn||be===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let _e=v(_.image,!1,s.maxTextureSize);_e=we(_,_e);const Ae=r.convert(_.format,_.colorSpace),Ge=r.convert(_.type);let Be=y(_.internalFormat,Ae,Ge,_.colorSpace,_.isVideoTexture);Ee(ue,_);let Re;const Ye=_.mipmaps,X=_.isVideoTexture!==!0,Me=Pe.__version===void 0||ge===!0,Se=de.dataReady,Ue=I(_,_e);if(_.isDepthTexture)Be=x(_.format===is,_.type),Me&&(X?t.texStorage2D(n.TEXTURE_2D,1,Be,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,Be,_e.width,_e.height,0,Ae,Ge,null));else if(_.isDataTexture)if(Ye.length>0){X&&Me&&t.texStorage2D(n.TEXTURE_2D,Ue,Be,Ye[0].width,Ye[0].height);for(let xe=0,pe=Ye.length;xe<pe;xe++)Re=Ye[xe],X?Se&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Re.width,Re.height,Ae,Ge,Re.data):t.texImage2D(n.TEXTURE_2D,xe,Be,Re.width,Re.height,0,Ae,Ge,Re.data);_.generateMipmaps=!1}else X?(Me&&t.texStorage2D(n.TEXTURE_2D,Ue,Be,_e.width,_e.height),Se&&z(_,_e,Ae,Ge)):t.texImage2D(n.TEXTURE_2D,0,Be,_e.width,_e.height,0,Ae,Ge,_e.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){X&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Be,Ye[0].width,Ye[0].height,_e.depth);for(let xe=0,pe=Ye.length;xe<pe;xe++)if(Re=Ye[xe],_.format!==Zt)if(Ae!==null)if(X){if(Se)if(_.layerUpdates.size>0){const Oe=pl(Re.width,Re.height,_.format,_.type);for(const qe of _.layerUpdates){const st=Re.data.subarray(qe*Oe/Re.data.BYTES_PER_ELEMENT,(qe+1)*Oe/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,qe,Re.width,Re.height,1,Ae,st)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,Re.width,Re.height,_e.depth,Ae,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,Be,Re.width,Re.height,_e.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,Re.width,Re.height,_e.depth,Ae,Ge,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,Be,Re.width,Re.height,_e.depth,0,Ae,Ge,Re.data)}else{X&&Me&&t.texStorage2D(n.TEXTURE_2D,Ue,Be,Ye[0].width,Ye[0].height);for(let xe=0,pe=Ye.length;xe<pe;xe++)Re=Ye[xe],_.format!==Zt?Ae!==null?X?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,Re.width,Re.height,Ae,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,Be,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Se&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Re.width,Re.height,Ae,Ge,Re.data):t.texImage2D(n.TEXTURE_2D,xe,Be,Re.width,Re.height,0,Ae,Ge,Re.data)}else if(_.isDataArrayTexture)if(X){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Be,_e.width,_e.height,_e.depth),Se)if(_.layerUpdates.size>0){const xe=pl(_e.width,_e.height,_.format,_.type);for(const pe of _.layerUpdates){const Oe=_e.data.subarray(pe*xe/_e.data.BYTES_PER_ELEMENT,(pe+1)*xe/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,_e.width,_e.height,1,Ae,Ge,Oe)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ae,Ge,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,_e.width,_e.height,_e.depth,0,Ae,Ge,_e.data);else if(_.isData3DTexture)X?(Me&&t.texStorage3D(n.TEXTURE_3D,Ue,Be,_e.width,_e.height,_e.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ae,Ge,_e.data)):t.texImage3D(n.TEXTURE_3D,0,Be,_e.width,_e.height,_e.depth,0,Ae,Ge,_e.data);else if(_.isFramebufferTexture){if(Me)if(X)t.texStorage2D(n.TEXTURE_2D,Ue,Be,_e.width,_e.height);else{let xe=_e.width,pe=_e.height;for(let Oe=0;Oe<Ue;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,Be,xe,pe,0,Ae,Ge,null),xe>>=1,pe>>=1}}else if(Ye.length>0){if(X&&Me){const xe=ke(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Ue,Be,xe.width,xe.height)}for(let xe=0,pe=Ye.length;xe<pe;xe++)Re=Ye[xe],X?Se&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Ae,Ge,Re):t.texImage2D(n.TEXTURE_2D,xe,Be,Ae,Ge,Re);_.generateMipmaps=!1}else if(X){if(Me){const xe=ke(_e);t.texStorage2D(n.TEXTURE_2D,Ue,Be,xe.width,xe.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,Ge,_e)}else t.texImage2D(n.TEXTURE_2D,0,Be,Ae,Ge,_e);p(_)&&h(ue),Pe.__version=de.version,_.onUpdate&&_.onUpdate(_)}L.__version=_.version}function M(L,_,Z){if(_.image.length!==6)return;const ue=Fe(L,_),ge=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Z);const de=i.get(ge);if(ge.version!==de.__version||ue===!0){t.activeTexture(n.TEXTURE0+Z);const Pe=Je.getPrimaries(Je.workingColorSpace),be=_.colorSpace===Dn?null:Je.getPrimaries(_.colorSpace),De=_.colorSpace===Dn||Pe===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Ie=_.isCompressedTexture||_.image[0].isCompressedTexture,_e=_.image[0]&&_.image[0].isDataTexture,Ae=[];for(let pe=0;pe<6;pe++)!Ie&&!_e?Ae[pe]=v(_.image[pe],!0,s.maxCubemapSize):Ae[pe]=_e?_.image[pe].image:_.image[pe],Ae[pe]=we(_,Ae[pe]);const Ge=Ae[0],Be=r.convert(_.format,_.colorSpace),Re=r.convert(_.type),Ye=y(_.internalFormat,Be,Re,_.colorSpace),X=_.isVideoTexture!==!0,Me=de.__version===void 0||ue===!0,Se=ge.dataReady;let Ue=I(_,Ge);Ee(n.TEXTURE_CUBE_MAP,_);let xe;if(Ie){X&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Ye,Ge.width,Ge.height);for(let pe=0;pe<6;pe++){xe=Ae[pe].mipmaps;for(let Oe=0;Oe<xe.length;Oe++){const qe=xe[Oe];_.format!==Zt?Be!==null?X?Se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,qe.width,qe.height,Be,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,Ye,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,qe.width,qe.height,Be,Re,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,Ye,qe.width,qe.height,0,Be,Re,qe.data)}}}else{if(xe=_.mipmaps,X&&Me){xe.length>0&&Ue++;const pe=ke(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Ye,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(_e){X?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ae[pe].width,Ae[pe].height,Be,Re,Ae[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ye,Ae[pe].width,Ae[pe].height,0,Be,Re,Ae[pe].data);for(let Oe=0;Oe<xe.length;Oe++){const st=xe[Oe].image[pe].image;X?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,st.width,st.height,Be,Re,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,Ye,st.width,st.height,0,Be,Re,st.data)}}else{X?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Be,Re,Ae[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ye,Be,Re,Ae[pe]);for(let Oe=0;Oe<xe.length;Oe++){const qe=xe[Oe];X?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,Be,Re,qe.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,Ye,Be,Re,qe.image[pe])}}}p(_)&&h(n.TEXTURE_CUBE_MAP),de.__version=ge.version,_.onUpdate&&_.onUpdate(_)}L.__version=_.version}function j(L,_,Z,ue,ge,de){const Pe=r.convert(Z.format,Z.colorSpace),be=r.convert(Z.type),De=y(Z.internalFormat,Pe,be,Z.colorSpace),Ie=i.get(_),_e=i.get(Z);if(_e.__renderTarget=_,!Ie.__hasExternalTextures){const Ae=Math.max(1,_.width>>de),Ge=Math.max(1,_.height>>de);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,de,De,Ae,Ge,_.depth,0,Pe,be,null):t.texImage2D(ge,de,De,Ae,Ge,0,Pe,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),A(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ge,_e.__webglTexture,0,F(_)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,ge,_e.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function C(L,_,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),_.depthBuffer){const ue=_.depthTexture,ge=ue&&ue.isDepthTexture?ue.type:null,de=x(_.stencilBuffer,ge),Pe=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=F(_);A(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,de,_.width,_.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,de,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,de,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,L)}else{const ue=_.textures;for(let ge=0;ge<ue.length;ge++){const de=ue[ge],Pe=r.convert(de.format,de.colorSpace),be=r.convert(de.type),De=y(de.internalFormat,Pe,be,de.colorSpace),Ie=F(_);Z&&A(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,De,_.width,_.height):A(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,De,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,De,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function U(L,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ue=i.get(_.depthTexture);ue.__renderTarget=_,(!ue.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),re(_.depthTexture,0);const ge=ue.__webglTexture,de=F(_);if(_.depthTexture.format===ns)A(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0);else if(_.depthTexture.format===is)A(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function G(L){const _=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==L.depthTexture){const ue=L.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ue){const ge=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ue.removeEventListener("dispose",ge)};ue.addEventListener("dispose",ge),_.__depthDisposeCallback=ge}_.__boundDepthTexture=ue}if(L.depthTexture&&!_.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const ue=L.texture.mipmaps;ue&&ue.length>0?U(_.__webglFramebuffer[0],L):U(_.__webglFramebuffer,L)}else if(Z){_.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ue]),_.__webglDepthbuffer[ue]===void 0)_.__webglDepthbuffer[ue]=n.createRenderbuffer(),C(_.__webglDepthbuffer[ue],L,!1);else{const ge=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=_.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,de)}}else{const ue=L.texture.mipmaps;if(ue&&ue.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),C(_.__webglDepthbuffer,L,!1);else{const ge=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,de)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(L,_,Z){const ue=i.get(L);_!==void 0&&j(ue.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&G(L)}function E(L){const _=L.texture,Z=i.get(L),ue=i.get(_);L.addEventListener("dispose",N);const ge=L.textures,de=L.isWebGLCubeRenderTarget===!0,Pe=ge.length>1;if(Pe||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=_.version,a.memory.textures++),de){Z.__webglFramebuffer=[];for(let be=0;be<6;be++)if(_.mipmaps&&_.mipmaps.length>0){Z.__webglFramebuffer[be]=[];for(let De=0;De<_.mipmaps.length;De++)Z.__webglFramebuffer[be][De]=n.createFramebuffer()}else Z.__webglFramebuffer[be]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){Z.__webglFramebuffer=[];for(let be=0;be<_.mipmaps.length;be++)Z.__webglFramebuffer[be]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let be=0,De=ge.length;be<De;be++){const Ie=i.get(ge[be]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&A(L)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let be=0;be<ge.length;be++){const De=ge[be];Z.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[be]);const Ie=r.convert(De.format,De.colorSpace),_e=r.convert(De.type),Ae=y(De.internalFormat,Ie,_e,De.colorSpace,L.isXRRenderTarget===!0),Ge=F(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Ae,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Z.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),C(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,_);for(let be=0;be<6;be++)if(_.mipmaps&&_.mipmaps.length>0)for(let De=0;De<_.mipmaps.length;De++)j(Z.__webglFramebuffer[be][De],L,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,De);else j(Z.__webglFramebuffer[be],L,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);p(_)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let be=0,De=ge.length;be<De;be++){const Ie=ge[be],_e=i.get(Ie);let Ae=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ae=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,_e.__webglTexture),Ee(Ae,Ie),j(Z.__webglFramebuffer,L,Ie,n.COLOR_ATTACHMENT0+be,Ae,0),p(Ie)&&h(Ae)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(be=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,ue.__webglTexture),Ee(be,_),_.mipmaps&&_.mipmaps.length>0)for(let De=0;De<_.mipmaps.length;De++)j(Z.__webglFramebuffer[De],L,_,n.COLOR_ATTACHMENT0,be,De);else j(Z.__webglFramebuffer,L,_,n.COLOR_ATTACHMENT0,be,0);p(_)&&h(be),t.unbindTexture()}L.depthBuffer&&G(L)}function k(L){const _=L.textures;for(let Z=0,ue=_.length;Z<ue;Z++){const ge=_[Z];if(p(ge)){const de=D(L),Pe=i.get(ge).__webglTexture;t.bindTexture(de,Pe),h(de),t.unbindTexture()}}}const H=[],$=[];function Y(L){if(L.samples>0){if(A(L)===!1){const _=L.textures,Z=L.width,ue=L.height;let ge=n.COLOR_BUFFER_BIT;const de=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(L),be=_.length>1;if(be)for(let Ie=0;Ie<_.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const De=L.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ie=0;Ie<_.length;Ie++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const _e=i.get(_[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,Z,ue,0,0,Z,ue,ge,n.NEAREST),c===!0&&(H.length=0,$.length=0,H.push(n.COLOR_ATTACHMENT0+Ie),L.depthBuffer&&L.resolveDepthBuffer===!1&&(H.push(de),$.push(de),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Ie=0;Ie<_.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const _e=i.get(_[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const _=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function F(L){return Math.min(s.maxSamples,L.samples)}function A(L){const _=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ce(L){const _=a.render.frame;u.get(L)!==_&&(u.set(L,_),L.update())}function we(L,_){const Z=L.colorSpace,ue=L.format,ge=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Di&&Z!==Dn&&(Je.getTransfer(Z)===tt?(ue!==Zt||ge!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),_}function ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=V,this.setTexture2D=re,this.setTexture2DArray=ie,this.setTexture3D=te,this.setTextureCube=R,this.rebindTextures=se,this.setupRenderTarget=E,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=j,this.useMultisampledRTT=A}function tv(n,e){function t(i,s=Dn){let r;const a=Je.getTransfer(s);if(i===ln)return n.UNSIGNED_BYTE;if(i===po)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ac)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ic)return n.BYTE;if(i===sc)return n.SHORT;if(i===es)return n.UNSIGNED_SHORT;if(i===fo)return n.INT;if(i===ti)return n.UNSIGNED_INT;if(i===yn)return n.FLOAT;if(i===on)return n.HALF_FLOAT;if(i===oc)return n.ALPHA;if(i===lc)return n.RGB;if(i===Zt)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===is)return n.DEPTH_STENCIL;if(i===cc)return n.RED;if(i===go)return n.RED_INTEGER;if(i===uc)return n.RG;if(i===vo)return n.RG_INTEGER;if(i===_o)return n.RGBA_INTEGER;if(i===Ys||i===js||i===Ks||i===Zs)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ks)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ma||i===Sa||i===wa||i===Ea)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ta||i===Aa||i===Ra)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ta||i===Aa)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ra)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ca||i===La||i===Pa||i===Da||i===Ia||i===Ua||i===Na||i===Oa||i===Fa||i===ka||i===Ba||i===za||i===Ha||i===Va)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ca)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===La)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Da)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ia)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ua)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Na)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ka)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ba)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===za)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ha)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Va)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ga||i===Wa||i===$a)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ga)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xa||i===qa||i===Ya||i===ja)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`;class sv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new wc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new yt({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rv extends Fi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,m=null,g=null;const v=typeof XRWebGLBinding<"u",p=new sv,h={},D=t.getContextAttributes();let y=null,x=null;const I=[],P=[],N=new fe;let O=null;const b=new kt;b.viewport=new ot;const w=new kt;w.viewport=new ot;const B=[b,w],V=new Sh;let ee=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(S){let M=I[S];return M===void 0&&(M=new qr,I[S]=M),M.getTargetRaySpace()},this.getControllerGrip=function(S){let M=I[S];return M===void 0&&(M=new qr,I[S]=M),M.getGripSpace()},this.getHand=function(S){let M=I[S];return M===void 0&&(M=new qr,I[S]=M),M.getHandSpace()};function re(S){const M=P.indexOf(S.inputSource);if(M===-1)return;const j=I[M];j!==void 0&&(j.update(S.inputSource,S.frame,l||a),j.dispatchEvent({type:S.type,data:S.inputSource}))}function ie(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",te);for(let S=0;S<I.length;S++){const M=P[S];M!==null&&(P[S]=null,I[S].disconnect(M))}ee=null,ne=null,p.reset();for(const S in h)delete h[S];e.setRenderTarget(y),m=null,f=null,d=null,s=null,x=null,z.stop(),i.isPresenting=!1,e.setPixelRatio(O),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(S){r=S,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(S){o=S,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(S){l=S},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(S){if(s=S,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",te),D.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(N),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,C=null,U=null;D.depth&&(U=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=D.stencil?is:ns,C=D.stencil?ts:ti);const G={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(G),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new $t(f.textureWidth,f.textureHeight,{format:Zt,type:ln,depthTexture:new Sc(f.textureWidth,f.textureHeight,C,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const j={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new $t(m.framebufferWidth,m.framebufferHeight,{format:Zt,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),z.setContext(s),z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function te(S){for(let M=0;M<S.removed.length;M++){const j=S.removed[M],C=P.indexOf(j);C>=0&&(P[C]=null,I[C].disconnect(j))}for(let M=0;M<S.added.length;M++){const j=S.added[M];let C=P.indexOf(j);if(C===-1){for(let G=0;G<I.length;G++)if(G>=P.length){P.push(j),C=G;break}else if(P[G]===null){P[G]=j,C=G;break}if(C===-1)break}const U=I[C];U&&U.connect(j)}}const R=new W,oe=new W;function he(S,M,j){R.setFromMatrixPosition(M.matrixWorld),oe.setFromMatrixPosition(j.matrixWorld);const C=R.distanceTo(oe),U=M.projectionMatrix.elements,G=j.projectionMatrix.elements,se=U[14]/(U[10]-1),E=U[14]/(U[10]+1),k=(U[9]+1)/U[5],H=(U[9]-1)/U[5],$=(U[8]-1)/U[0],Y=(G[8]+1)/G[0],F=se*$,A=se*Y,ce=C/(-$+Y),we=ce*-$;if(M.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(we),S.translateZ(ce),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),U[10]===-1)S.projectionMatrix.copy(M.projectionMatrix),S.projectionMatrixInverse.copy(M.projectionMatrixInverse);else{const ke=se+ce,L=E+ce,_=F-we,Z=A+(C-we),ue=k*E/L*ke,ge=H*E/L*ke;S.projectionMatrix.makePerspective(_,Z,ue,ge,ke,L),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}}function ve(S,M){M===null?S.matrixWorld.copy(S.matrix):S.matrixWorld.multiplyMatrices(M.matrixWorld,S.matrix),S.matrixWorldInverse.copy(S.matrixWorld).invert()}this.updateCamera=function(S){if(s===null)return;let M=S.near,j=S.far;p.texture!==null&&(p.depthNear>0&&(M=p.depthNear),p.depthFar>0&&(j=p.depthFar)),V.near=w.near=b.near=M,V.far=w.far=b.far=j,(ee!==V.near||ne!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),ee=V.near,ne=V.far),V.layers.mask=S.layers.mask|6,b.layers.mask=V.layers.mask&3,w.layers.mask=V.layers.mask&5;const C=S.parent,U=V.cameras;ve(V,C);for(let G=0;G<U.length;G++)ve(U[G],C);U.length===2?he(V,b,w):V.projectionMatrix.copy(b.projectionMatrix),Ee(S,V,C)};function Ee(S,M,j){j===null?S.matrix.copy(M.matrixWorld):(S.matrix.copy(j.matrixWorld),S.matrix.invert(),S.matrix.multiply(M.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(M.projectionMatrix),S.projectionMatrixInverse.copy(M.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=Ka*2*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(S){c=S,f!==null&&(f.fixedFoveation=S),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=S)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(S){return h[S]};let Fe=null;function q(S,M){if(u=M.getViewerPose(l||a),g=M,u!==null){const j=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let C=!1;j.length!==V.cameras.length&&(V.cameras.length=0,C=!0);for(let E=0;E<j.length;E++){const k=j[E];let H=null;if(m!==null)H=m.getViewport(k);else{const Y=d.getViewSubImage(f,k);H=Y.viewport,E===0&&(e.setRenderTargetTextures(x,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(x))}let $=B[E];$===void 0&&($=new kt,$.layers.enable(E),$.viewport=new ot,B[E]=$),$.matrix.fromArray(k.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(k.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(H.x,H.y,H.width,H.height),E===0&&(V.matrix.copy($.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),C===!0&&V.cameras.push($)}const U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const E=d.getDepthInformation(j[0]);E&&E.isValid&&E.texture&&p.init(E,s.renderState)}if(U&&U.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let E=0;E<j.length;E++){const k=j[E].camera;if(k){let H=h[k];H||(H=new wc,h[k]=H);const $=d.getCameraImage(k);H.sourceTexture=$}}}}for(let j=0;j<I.length;j++){const C=P[j],U=I[j];C!==null&&U!==void 0&&U.update(C,M,l||a)}Fe&&Fe(S,M),M.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:M}),g=null}const z=new Uc;z.setAnimationLoop(q),this.setAnimationLoop=function(S){Fe=S},this.dispose=function(){}}}const qn=new cn,av=new lt;function ov(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,xc(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,D,y,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),d(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,x)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),v(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,D,y):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Dt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Dt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const D=e.get(h),y=D.envMap,x=D.envMapRotation;y&&(p.envMap.value=y,qn.copy(x),qn.x*=-1,qn.y*=-1,qn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),p.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(qn)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,D,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*D,p.scale.value=y*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,D){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Dt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=D.texture,p.transmissionSamplerSize.value.set(D.width,D.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){const D=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(D.matrixWorld),p.nearDistance.value=D.shadow.camera.near,p.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lv(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(D,y){const x=y.program;i.uniformBlockBinding(D,x)}function l(D,y){let x=s[D.id];x===void 0&&(g(D),x=u(D),s[D.id]=x,D.addEventListener("dispose",p));const I=y.program;i.updateUBOMapping(D,I);const P=e.render.frame;r[D.id]!==P&&(f(D),r[D.id]=P)}function u(D){const y=d();D.__bindingPointIndex=y;const x=n.createBuffer(),I=D.__size,P=D.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,I,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function d(){for(let D=0;D<o;D++)if(a.indexOf(D)===-1)return a.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(D){const y=s[D.id],x=D.uniforms,I=D.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let P=0,N=x.length;P<N;P++){const O=Array.isArray(x[P])?x[P]:[x[P]];for(let b=0,w=O.length;b<w;b++){const B=O[b];if(m(B,P,b,I)===!0){const V=B.__offset,ee=Array.isArray(B.value)?B.value:[B.value];let ne=0;for(let re=0;re<ee.length;re++){const ie=ee[re],te=v(ie);typeof ie=="number"||typeof ie=="boolean"?(B.__data[0]=ie,n.bufferSubData(n.UNIFORM_BUFFER,V+ne,B.__data)):ie.isMatrix3?(B.__data[0]=ie.elements[0],B.__data[1]=ie.elements[1],B.__data[2]=ie.elements[2],B.__data[3]=0,B.__data[4]=ie.elements[3],B.__data[5]=ie.elements[4],B.__data[6]=ie.elements[5],B.__data[7]=0,B.__data[8]=ie.elements[6],B.__data[9]=ie.elements[7],B.__data[10]=ie.elements[8],B.__data[11]=0):(ie.toArray(B.__data,ne),ne+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(D,y,x,I){const P=D.value,N=y+"_"+x;if(I[N]===void 0)return typeof P=="number"||typeof P=="boolean"?I[N]=P:I[N]=P.clone(),!0;{const O=I[N];if(typeof P=="number"||typeof P=="boolean"){if(O!==P)return I[N]=P,!0}else if(O.equals(P)===!1)return O.copy(P),!0}return!1}function g(D){const y=D.uniforms;let x=0;const I=16;for(let N=0,O=y.length;N<O;N++){const b=Array.isArray(y[N])?y[N]:[y[N]];for(let w=0,B=b.length;w<B;w++){const V=b[w],ee=Array.isArray(V.value)?V.value:[V.value];for(let ne=0,re=ee.length;ne<re;ne++){const ie=ee[ne],te=v(ie),R=x%I,oe=R%te.boundary,he=R+oe;x+=oe,he!==0&&I-he<te.storage&&(x+=I-he),V.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=te.storage}}}const P=x%I;return P>0&&(x+=I-P),D.__size=x,D.__cache={},this}function v(D){const y={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(y.boundary=4,y.storage=4):D.isVector2?(y.boundary=8,y.storage=8):D.isVector3||D.isColor?(y.boundary=16,y.storage=12):D.isVector4?(y.boundary=16,y.storage=16):D.isMatrix3?(y.boundary=48,y.storage=48):D.isMatrix4?(y.boundary=64,y.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),y}function p(D){const y=D.target;y.removeEventListener("dispose",p);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(const D in s)n.deleteBuffer(s[D]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}class cv{constructor(e={}){const{canvas:t=nd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,h=null;const D=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let I=!1;this._outputColorSpace=Tt;let P=0,N=0,O=null,b=-1,w=null;const B=new ot,V=new ot;let ee=null;const ne=new Xe(0);let re=0,ie=t.width,te=t.height,R=1,oe=null,he=null;const ve=new ot(0,0,ie,te),Ee=new ot(0,0,ie,te);let Fe=!1;const q=new bo;let z=!1,S=!1;const M=new lt,j=new W,C=new ot,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let G=!1;function se(){return O===null?R:1}let E=i;function k(T,K){return t.getContext(T,K)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uo}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",xe,!1),E===null){const K="webgl2";if(E=k(K,T),E===null)throw k(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let H,$,Y,F,A,ce,we,ke,L,_,Z,ue,ge,de,Pe,be,De,Ie,_e,Ae,Ge,Be,Re,Ye;function X(){H=new xm(E),H.init(),Be=new tv(E,H),$=new hm(E,H,e,Be),Y=new Qg(E,H),$.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),F=new Mm(E),A=new zg,ce=new ev(E,H,Y,A,$,Be,F),we=new pm(x),ke=new _m(x),L=new Ah(E),Re=new um(E,L),_=new ym(E,L,F,Re),Z=new wm(E,_,L,F),_e=new Sm(E,$,ce),be=new fm(A),ue=new Bg(x,we,ke,H,$,Re,be),ge=new ov(x,A),de=new Vg,Pe=new Yg(H),Ie=new cm(x,we,ke,Y,Z,m,c),De=new Zg(x,Z,$),Ye=new lv(E,F,$,Y),Ae=new dm(E,H,F),Ge=new bm(E,H,F),F.programs=ue.programs,x.capabilities=$,x.extensions=H,x.properties=A,x.renderLists=de,x.shadowMap=De,x.state=Y,x.info=F}X();const Me=new rv(x,E);this.xr=Me,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const T=H.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=H.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(T){T!==void 0&&(R=T,this.setSize(ie,te,!1))},this.getSize=function(T){return T.set(ie,te)},this.setSize=function(T,K,ae=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=T,te=K,t.width=Math.floor(T*R),t.height=Math.floor(K*R),ae===!0&&(t.style.width=T+"px",t.style.height=K+"px"),this.setViewport(0,0,T,K)},this.getDrawingBufferSize=function(T){return T.set(ie*R,te*R).floor()},this.setDrawingBufferSize=function(T,K,ae){ie=T,te=K,R=ae,t.width=Math.floor(T*ae),t.height=Math.floor(K*ae),this.setViewport(0,0,T,K)},this.getCurrentViewport=function(T){return T.copy(B)},this.getViewport=function(T){return T.copy(ve)},this.setViewport=function(T,K,ae,le){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,K,ae,le),Y.viewport(B.copy(ve).multiplyScalar(R).round())},this.getScissor=function(T){return T.copy(Ee)},this.setScissor=function(T,K,ae,le){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,K,ae,le),Y.scissor(V.copy(Ee).multiplyScalar(R).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(T){Y.setScissorTest(Fe=T)},this.setOpaqueSort=function(T){oe=T},this.setTransparentSort=function(T){he=T},this.getClearColor=function(T){return T.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(T=!0,K=!0,ae=!0){let le=0;if(T){let J=!1;if(O!==null){const ye=O.texture.format;J=ye===_o||ye===vo||ye===go}if(J){const ye=O.texture.type,Ce=ye===ln||ye===ti||ye===es||ye===ts||ye===po||ye===mo,Ne=Ie.getClearColor(),Le=Ie.getClearAlpha(),Ve=Ne.r,We=Ne.g,ze=Ne.b;Ce?(g[0]=Ve,g[1]=We,g[2]=ze,g[3]=Le,E.clearBufferuiv(E.COLOR,0,g)):(v[0]=Ve,v[1]=We,v[2]=ze,v[3]=Le,E.clearBufferiv(E.COLOR,0,v))}else le|=E.COLOR_BUFFER_BIT}K&&(le|=E.DEPTH_BUFFER_BIT),ae&&(le|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ie.dispose(),de.dispose(),Pe.dispose(),A.dispose(),we.dispose(),ke.dispose(),Z.dispose(),Re.dispose(),Ye.dispose(),ue.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",en),Me.removeEventListener("sessionend",Po),Bn.stop()};function Se(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const T=F.autoReset,K=De.enabled,ae=De.autoUpdate,le=De.needsUpdate,J=De.type;X(),F.autoReset=T,De.enabled=K,De.autoUpdate=ae,De.needsUpdate=le,De.type=J}function xe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pe(T){const K=T.target;K.removeEventListener("dispose",pe),Oe(K)}function Oe(T){qe(T),A.remove(T)}function qe(T){const K=A.get(T).programs;K!==void 0&&(K.forEach(function(ae){ue.releaseProgram(ae)}),T.isShaderMaterial&&ue.releaseShaderCache(T))}this.renderBufferDirect=function(T,K,ae,le,J,ye){K===null&&(K=U);const Ce=J.isMesh&&J.matrixWorld.determinant()<0,Ne=mu(T,K,ae,le,J);Y.setMaterial(le,Ce);let Le=ae.index,Ve=1;if(le.wireframe===!0){if(Le=_.getWireframeAttribute(ae),Le===void 0)return;Ve=2}const We=ae.drawRange,ze=ae.attributes.position;let Ze=We.start*Ve,nt=(We.start+We.count)*Ve;ye!==null&&(Ze=Math.max(Ze,ye.start*Ve),nt=Math.min(nt,(ye.start+ye.count)*Ve)),Le!==null?(Ze=Math.max(Ze,0),nt=Math.min(nt,Le.count)):ze!=null&&(Ze=Math.max(Ze,0),nt=Math.min(nt,ze.count));const ht=nt-Ze;if(ht<0||ht===1/0)return;Re.setup(J,le,Ne,ae,Le);let at,it=Ae;if(Le!==null&&(at=L.get(Le),it=Ge,it.setIndex(at)),J.isMesh)le.wireframe===!0?(Y.setLineWidth(le.wireframeLinewidth*se()),it.setMode(E.LINES)):it.setMode(E.TRIANGLES);else if(J.isLine){let He=le.linewidth;He===void 0&&(He=1),Y.setLineWidth(He*se()),J.isLineSegments?it.setMode(E.LINES):J.isLineLoop?it.setMode(E.LINE_LOOP):it.setMode(E.LINE_STRIP)}else J.isPoints?it.setMode(E.POINTS):J.isSprite&&it.setMode(E.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))it.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const He=J._multiDrawStarts,ct=J._multiDrawCounts,Qe=J._multiDrawCount,Ut=Le?L.get(Le).bytesPerElement:1,ri=A.get(le).currentProgram.getUniforms();for(let Nt=0;Nt<Qe;Nt++)ri.setValue(E,"_gl_DrawID",Nt),it.render(He[Nt]/Ut,ct[Nt])}else if(J.isInstancedMesh)it.renderInstances(Ze,ht,J.count);else if(ae.isInstancedBufferGeometry){const He=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,ct=Math.min(ae.instanceCount,He);it.renderInstances(Ze,ht,ct)}else it.render(Ze,ht)};function st(T,K,ae){T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=Dt,T.needsUpdate=!0,gs(T,K,ae),T.side=Fn,T.needsUpdate=!0,gs(T,K,ae),T.side=nn):gs(T,K,ae)}this.compile=function(T,K,ae=null){ae===null&&(ae=T),h=Pe.get(ae),h.init(K),y.push(h),ae.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(h.pushLight(J),J.castShadow&&h.pushShadow(J))}),T!==ae&&T.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(h.pushLight(J),J.castShadow&&h.pushShadow(J))}),h.setupLights();const le=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const ye=J.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){const Ne=ye[Ce];st(Ne,ae,J),le.add(Ne)}else st(ye,ae,J),le.add(ye)}),h=y.pop(),le},this.compileAsync=function(T,K,ae=null){const le=this.compile(T,K,ae);return new Promise(J=>{function ye(){if(le.forEach(function(Ce){A.get(Ce).currentProgram.isReady()&&le.delete(Ce)}),le.size===0){J(T);return}setTimeout(ye,10)}H.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let et=null;function hn(T){et&&et(T)}function en(){Bn.stop()}function Po(){Bn.start()}const Bn=new Uc;Bn.setAnimationLoop(hn),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(T){et=T,Me.setAnimationLoop(T),T===null?Bn.stop():Bn.start()},Me.addEventListener("sessionstart",en),Me.addEventListener("sessionend",Po),this.render=function(T,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(K),K=Me.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,K,O),h=Pe.get(T,y.length),h.init(K),y.push(h),M.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),q.setFromProjectionMatrix(M,rn,K.reversedDepth),S=this.localClippingEnabled,z=be.init(this.clippingPlanes,S),p=de.get(T,D.length),p.init(),D.push(p),Me.enabled===!0&&Me.isPresenting===!0){const ye=x.xr.getDepthSensingMesh();ye!==null&&Mr(ye,K,-1/0,x.sortObjects)}Mr(T,K,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(oe,he),G=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,G&&Ie.addToRenderList(p,T),this.info.render.frame++,z===!0&&be.beginShadows();const ae=h.state.shadowsArray;De.render(ae,T,K),z===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=p.opaque,J=p.transmissive;if(h.setupLights(),K.isArrayCamera){const ye=K.cameras;if(J.length>0)for(let Ce=0,Ne=ye.length;Ce<Ne;Ce++){const Le=ye[Ce];Io(le,J,T,Le)}G&&Ie.render(T);for(let Ce=0,Ne=ye.length;Ce<Ne;Ce++){const Le=ye[Ce];Do(p,T,Le,Le.viewport)}}else J.length>0&&Io(le,J,T,K),G&&Ie.render(T),Do(p,T,K);O!==null&&N===0&&(ce.updateMultisampleRenderTarget(O),ce.updateRenderTargetMipmap(O)),T.isScene===!0&&T.onAfterRender(x,T,K),Re.resetDefaultState(),b=-1,w=null,y.pop(),y.length>0?(h=y[y.length-1],z===!0&&be.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,D.pop(),D.length>0?p=D[D.length-1]:p=null};function Mr(T,K,ae,le){if(T.visible===!1)return;if(T.layers.test(K.layers)){if(T.isGroup)ae=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(K);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){le&&C.setFromMatrixPosition(T.matrixWorld).applyMatrix4(M);const Ce=Z.update(T),Ne=T.material;Ne.visible&&p.push(T,Ce,Ne,ae,C.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){const Ce=Z.update(T),Ne=T.material;if(le&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),C.copy(T.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),C.copy(Ce.boundingSphere.center)),C.applyMatrix4(T.matrixWorld).applyMatrix4(M)),Array.isArray(Ne)){const Le=Ce.groups;for(let Ve=0,We=Le.length;Ve<We;Ve++){const ze=Le[Ve],Ze=Ne[ze.materialIndex];Ze&&Ze.visible&&p.push(T,Ce,Ze,ae,C.z,ze)}}else Ne.visible&&p.push(T,Ce,Ne,ae,C.z,null)}}const ye=T.children;for(let Ce=0,Ne=ye.length;Ce<Ne;Ce++)Mr(ye[Ce],K,ae,le)}function Do(T,K,ae,le){const J=T.opaque,ye=T.transmissive,Ce=T.transparent;h.setupLightsView(ae),z===!0&&be.setGlobalState(x.clippingPlanes,ae),le&&Y.viewport(B.copy(le)),J.length>0&&ms(J,K,ae),ye.length>0&&ms(ye,K,ae),Ce.length>0&&ms(Ce,K,ae),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Io(T,K,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[le.id]===void 0&&(h.state.transmissionRenderTarget[le.id]=new $t(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?on:ln,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const ye=h.state.transmissionRenderTarget[le.id],Ce=le.viewport||B;ye.setSize(Ce.z*x.transmissionResolutionScale,Ce.w*x.transmissionResolutionScale);const Ne=x.getRenderTarget(),Le=x.getActiveCubeFace(),Ve=x.getActiveMipmapLevel();x.setRenderTarget(ye),x.getClearColor(ne),re=x.getClearAlpha(),re<1&&x.setClearColor(16777215,.5),x.clear(),G&&Ie.render(ae);const We=x.toneMapping;x.toneMapping=Nn;const ze=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),h.setupLightsView(le),z===!0&&be.setGlobalState(x.clippingPlanes,le),ms(T,ae,le),ce.updateMultisampleRenderTarget(ye),ce.updateRenderTargetMipmap(ye),H.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let nt=0,ht=K.length;nt<ht;nt++){const at=K[nt],it=at.object,He=at.geometry,ct=at.material,Qe=at.group;if(ct.side===nn&&it.layers.test(le.layers)){const Ut=ct.side;ct.side=Dt,ct.needsUpdate=!0,Uo(it,ae,le,He,ct,Qe),ct.side=Ut,ct.needsUpdate=!0,Ze=!0}}Ze===!0&&(ce.updateMultisampleRenderTarget(ye),ce.updateRenderTargetMipmap(ye))}x.setRenderTarget(Ne,Le,Ve),x.setClearColor(ne,re),ze!==void 0&&(le.viewport=ze),x.toneMapping=We}function ms(T,K,ae){const le=K.isScene===!0?K.overrideMaterial:null;for(let J=0,ye=T.length;J<ye;J++){const Ce=T[J],Ne=Ce.object,Le=Ce.geometry,Ve=Ce.group;let We=Ce.material;We.allowOverride===!0&&le!==null&&(We=le),Ne.layers.test(ae.layers)&&Uo(Ne,K,ae,Le,We,Ve)}}function Uo(T,K,ae,le,J,ye){T.onBeforeRender(x,K,ae,le,J,ye),T.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(x,K,ae,le,T,ye),J.transparent===!0&&J.side===nn&&J.forceSinglePass===!1?(J.side=Dt,J.needsUpdate=!0,x.renderBufferDirect(ae,K,le,J,T,ye),J.side=Fn,J.needsUpdate=!0,x.renderBufferDirect(ae,K,le,J,T,ye),J.side=nn):x.renderBufferDirect(ae,K,le,J,T,ye),T.onAfterRender(x,K,ae,le,J,ye)}function gs(T,K,ae){K.isScene!==!0&&(K=U);const le=A.get(T),J=h.state.lights,ye=h.state.shadowsArray,Ce=J.state.version,Ne=ue.getParameters(T,J.state,ye,K,ae),Le=ue.getProgramCacheKey(Ne);let Ve=le.programs;le.environment=T.isMeshStandardMaterial?K.environment:null,le.fog=K.fog,le.envMap=(T.isMeshStandardMaterial?ke:we).get(T.envMap||le.environment),le.envMapRotation=le.environment!==null&&T.envMap===null?K.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",pe),Ve=new Map,le.programs=Ve);let We=Ve.get(Le);if(We!==void 0){if(le.currentProgram===We&&le.lightsStateVersion===Ce)return Oo(T,Ne),We}else Ne.uniforms=ue.getUniforms(T),T.onBeforeCompile(Ne,x),We=ue.acquireProgram(Ne,Le),Ve.set(Le,We),le.uniforms=Ne.uniforms;const ze=le.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=be.uniform),Oo(T,Ne),le.needsLights=vu(T),le.lightsStateVersion=Ce,le.needsLights&&(ze.ambientLightColor.value=J.state.ambient,ze.lightProbe.value=J.state.probe,ze.directionalLights.value=J.state.directional,ze.directionalLightShadows.value=J.state.directionalShadow,ze.spotLights.value=J.state.spot,ze.spotLightShadows.value=J.state.spotShadow,ze.rectAreaLights.value=J.state.rectArea,ze.ltc_1.value=J.state.rectAreaLTC1,ze.ltc_2.value=J.state.rectAreaLTC2,ze.pointLights.value=J.state.point,ze.pointLightShadows.value=J.state.pointShadow,ze.hemisphereLights.value=J.state.hemi,ze.directionalShadowMap.value=J.state.directionalShadowMap,ze.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ze.spotShadowMap.value=J.state.spotShadowMap,ze.spotLightMatrix.value=J.state.spotLightMatrix,ze.spotLightMap.value=J.state.spotLightMap,ze.pointShadowMap.value=J.state.pointShadowMap,ze.pointShadowMatrix.value=J.state.pointShadowMatrix),le.currentProgram=We,le.uniformsList=null,We}function No(T){if(T.uniformsList===null){const K=T.currentProgram.getUniforms();T.uniformsList=Js.seqWithValue(K.seq,T.uniforms)}return T.uniformsList}function Oo(T,K){const ae=A.get(T);ae.outputColorSpace=K.outputColorSpace,ae.batching=K.batching,ae.batchingColor=K.batchingColor,ae.instancing=K.instancing,ae.instancingColor=K.instancingColor,ae.instancingMorph=K.instancingMorph,ae.skinning=K.skinning,ae.morphTargets=K.morphTargets,ae.morphNormals=K.morphNormals,ae.morphColors=K.morphColors,ae.morphTargetsCount=K.morphTargetsCount,ae.numClippingPlanes=K.numClippingPlanes,ae.numIntersection=K.numClipIntersection,ae.vertexAlphas=K.vertexAlphas,ae.vertexTangents=K.vertexTangents,ae.toneMapping=K.toneMapping}function mu(T,K,ae,le,J){K.isScene!==!0&&(K=U),ce.resetTextureUnits();const ye=K.fog,Ce=le.isMeshStandardMaterial?K.environment:null,Ne=O===null?x.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Di,Le=(le.isMeshStandardMaterial?ke:we).get(le.envMap||Ce),Ve=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,We=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),ze=!!ae.morphAttributes.position,Ze=!!ae.morphAttributes.normal,nt=!!ae.morphAttributes.color;let ht=Nn;le.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ht=x.toneMapping);const at=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,it=at!==void 0?at.length:0,He=A.get(le),ct=h.state.lights;if(z===!0&&(S===!0||T!==w)){const wt=T===w&&le.id===b;be.setState(le,T,wt)}let Qe=!1;le.version===He.__version?(He.needsLights&&He.lightsStateVersion!==ct.state.version||He.outputColorSpace!==Ne||J.isBatchedMesh&&He.batching===!1||!J.isBatchedMesh&&He.batching===!0||J.isBatchedMesh&&He.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&He.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&He.instancing===!1||!J.isInstancedMesh&&He.instancing===!0||J.isSkinnedMesh&&He.skinning===!1||!J.isSkinnedMesh&&He.skinning===!0||J.isInstancedMesh&&He.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&He.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&He.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&He.instancingMorph===!1&&J.morphTexture!==null||He.envMap!==Le||le.fog===!0&&He.fog!==ye||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==be.numPlanes||He.numIntersection!==be.numIntersection)||He.vertexAlphas!==Ve||He.vertexTangents!==We||He.morphTargets!==ze||He.morphNormals!==Ze||He.morphColors!==nt||He.toneMapping!==ht||He.morphTargetsCount!==it)&&(Qe=!0):(Qe=!0,He.__version=le.version);let Ut=He.currentProgram;Qe===!0&&(Ut=gs(le,K,J));let ri=!1,Nt=!1,Hi=!1;const ut=Ut.getUniforms(),Ht=He.uniforms;if(Y.useProgram(Ut.program)&&(ri=!0,Nt=!0,Hi=!0),le.id!==b&&(b=le.id,Nt=!0),ri||w!==T){Y.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ut.setValue(E,"projectionMatrix",T.projectionMatrix),ut.setValue(E,"viewMatrix",T.matrixWorldInverse);const Rt=ut.map.cameraPosition;Rt!==void 0&&Rt.setValue(E,j.setFromMatrixPosition(T.matrixWorld)),$.logarithmicDepthBuffer&&ut.setValue(E,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&ut.setValue(E,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,Nt=!0,Hi=!0)}if(J.isSkinnedMesh){ut.setOptional(E,J,"bindMatrix"),ut.setOptional(E,J,"bindMatrixInverse");const wt=J.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),ut.setValue(E,"boneTexture",wt.boneTexture,ce))}J.isBatchedMesh&&(ut.setOptional(E,J,"batchingTexture"),ut.setValue(E,"batchingTexture",J._matricesTexture,ce),ut.setOptional(E,J,"batchingIdTexture"),ut.setValue(E,"batchingIdTexture",J._indirectTexture,ce),ut.setOptional(E,J,"batchingColorTexture"),J._colorsTexture!==null&&ut.setValue(E,"batchingColorTexture",J._colorsTexture,ce));const Vt=ae.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&_e.update(J,ae,Ut),(Nt||He.receiveShadow!==J.receiveShadow)&&(He.receiveShadow=J.receiveShadow,ut.setValue(E,"receiveShadow",J.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Ht.envMap.value=Le,Ht.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&K.environment!==null&&(Ht.envMapIntensity.value=K.environmentIntensity),Nt&&(ut.setValue(E,"toneMappingExposure",x.toneMappingExposure),He.needsLights&&gu(Ht,Hi),ye&&le.fog===!0&&ge.refreshFogUniforms(Ht,ye),ge.refreshMaterialUniforms(Ht,le,R,te,h.state.transmissionRenderTarget[T.id]),Js.upload(E,No(He),Ht,ce)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Js.upload(E,No(He),Ht,ce),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&ut.setValue(E,"center",J.center),ut.setValue(E,"modelViewMatrix",J.modelViewMatrix),ut.setValue(E,"normalMatrix",J.normalMatrix),ut.setValue(E,"modelMatrix",J.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const wt=le.uniformsGroups;for(let Rt=0,Sr=wt.length;Rt<Sr;Rt++){const zn=wt[Rt];Ye.update(zn,Ut),Ye.bind(zn,Ut)}}return Ut}function gu(T,K){T.ambientLightColor.needsUpdate=K,T.lightProbe.needsUpdate=K,T.directionalLights.needsUpdate=K,T.directionalLightShadows.needsUpdate=K,T.pointLights.needsUpdate=K,T.pointLightShadows.needsUpdate=K,T.spotLights.needsUpdate=K,T.spotLightShadows.needsUpdate=K,T.rectAreaLights.needsUpdate=K,T.hemisphereLights.needsUpdate=K}function vu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(T,K,ae){const le=A.get(T);le.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),A.get(T.texture).__webglTexture=K,A.get(T.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ae,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,K){const ae=A.get(T);ae.__webglFramebuffer=K,ae.__useDefaultFramebuffer=K===void 0};const _u=E.createFramebuffer();this.setRenderTarget=function(T,K=0,ae=0){O=T,P=K,N=ae;let le=!0,J=null,ye=!1,Ce=!1;if(T){const Le=A.get(T);if(Le.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(E.FRAMEBUFFER,null),le=!1;else if(Le.__webglFramebuffer===void 0)ce.setupRenderTarget(T);else if(Le.__hasExternalTextures)ce.rebindTextures(T,A.get(T.texture).__webglTexture,A.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ze=T.depthTexture;if(Le.__boundDepthTexture!==ze){if(ze!==null&&A.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(T)}}const Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ce=!0);const We=A.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[K])?J=We[K][ae]:J=We[K],ye=!0):T.samples>0&&ce.useMultisampledRTT(T)===!1?J=A.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?J=We[ae]:J=We,B.copy(T.viewport),V.copy(T.scissor),ee=T.scissorTest}else B.copy(ve).multiplyScalar(R).floor(),V.copy(Ee).multiplyScalar(R).floor(),ee=Fe;if(ae!==0&&(J=_u),Y.bindFramebuffer(E.FRAMEBUFFER,J)&&le&&Y.drawBuffers(T,J),Y.viewport(B),Y.scissor(V),Y.setScissorTest(ee),ye){const Le=A.get(T.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+K,Le.__webglTexture,ae)}else if(Ce){const Le=K;for(let Ve=0;Ve<T.textures.length;Ve++){const We=A.get(T.textures[Ve]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ve,We.__webglTexture,ae,Le)}}else if(T!==null&&ae!==0){const Le=A.get(T.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Le.__webglTexture,ae)}b=-1},this.readRenderTargetPixels=function(T,K,ae,le,J,ye,Ce,Ne=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=A.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le){Y.bindFramebuffer(E.FRAMEBUFFER,Le);try{const Ve=T.textures[Ne],We=Ve.format,ze=Ve.type;if(!$.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=T.width-le&&ae>=0&&ae<=T.height-J&&(T.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ne),E.readPixels(K,ae,le,J,Be.convert(We),Be.convert(ze),ye))}finally{const Ve=O!==null?A.get(O).__webglFramebuffer:null;Y.bindFramebuffer(E.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,K,ae,le,J,ye,Ce,Ne=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=A.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le)if(K>=0&&K<=T.width-le&&ae>=0&&ae<=T.height-J){Y.bindFramebuffer(E.FRAMEBUFFER,Le);const Ve=T.textures[Ne],We=Ve.format,ze=Ve.type;if(!$.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ze),E.bufferData(E.PIXEL_PACK_BUFFER,ye.byteLength,E.STREAM_READ),T.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ne),E.readPixels(K,ae,le,J,Be.convert(We),Be.convert(ze),0);const nt=O!==null?A.get(O).__webglFramebuffer:null;Y.bindFramebuffer(E.FRAMEBUFFER,nt);const ht=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await id(E,ht,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ze),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ye),E.deleteBuffer(Ze),E.deleteSync(ht),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,K=null,ae=0){const le=Math.pow(2,-ae),J=Math.floor(T.image.width*le),ye=Math.floor(T.image.height*le),Ce=K!==null?K.x:0,Ne=K!==null?K.y:0;ce.setTexture2D(T,0),E.copyTexSubImage2D(E.TEXTURE_2D,ae,0,0,Ce,Ne,J,ye),Y.unbindTexture()};const xu=E.createFramebuffer(),yu=E.createFramebuffer();this.copyTextureToTexture=function(T,K,ae=null,le=null,J=0,ye=null){ye===null&&(J!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=J,J=0):ye=0);let Ce,Ne,Le,Ve,We,ze,Ze,nt,ht;const at=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(ae!==null)Ce=ae.max.x-ae.min.x,Ne=ae.max.y-ae.min.y,Le=ae.isBox3?ae.max.z-ae.min.z:1,Ve=ae.min.x,We=ae.min.y,ze=ae.isBox3?ae.min.z:0;else{const Vt=Math.pow(2,-J);Ce=Math.floor(at.width*Vt),Ne=Math.floor(at.height*Vt),T.isDataArrayTexture?Le=at.depth:T.isData3DTexture?Le=Math.floor(at.depth*Vt):Le=1,Ve=0,We=0,ze=0}le!==null?(Ze=le.x,nt=le.y,ht=le.z):(Ze=0,nt=0,ht=0);const it=Be.convert(K.format),He=Be.convert(K.type);let ct;K.isData3DTexture?(ce.setTexture3D(K,0),ct=E.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ce.setTexture2DArray(K,0),ct=E.TEXTURE_2D_ARRAY):(ce.setTexture2D(K,0),ct=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,K.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,K.unpackAlignment);const Qe=E.getParameter(E.UNPACK_ROW_LENGTH),Ut=E.getParameter(E.UNPACK_IMAGE_HEIGHT),ri=E.getParameter(E.UNPACK_SKIP_PIXELS),Nt=E.getParameter(E.UNPACK_SKIP_ROWS),Hi=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,at.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,at.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ve),E.pixelStorei(E.UNPACK_SKIP_ROWS,We),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ze);const ut=T.isDataArrayTexture||T.isData3DTexture,Ht=K.isDataArrayTexture||K.isData3DTexture;if(T.isDepthTexture){const Vt=A.get(T),wt=A.get(K),Rt=A.get(Vt.__renderTarget),Sr=A.get(wt.__renderTarget);Y.bindFramebuffer(E.READ_FRAMEBUFFER,Rt.__webglFramebuffer),Y.bindFramebuffer(E.DRAW_FRAMEBUFFER,Sr.__webglFramebuffer);for(let zn=0;zn<Le;zn++)ut&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,A.get(T).__webglTexture,J,ze+zn),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,A.get(K).__webglTexture,ye,ht+zn)),E.blitFramebuffer(Ve,We,Ce,Ne,Ze,nt,Ce,Ne,E.DEPTH_BUFFER_BIT,E.NEAREST);Y.bindFramebuffer(E.READ_FRAMEBUFFER,null),Y.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||A.has(T)){const Vt=A.get(T),wt=A.get(K);Y.bindFramebuffer(E.READ_FRAMEBUFFER,xu),Y.bindFramebuffer(E.DRAW_FRAMEBUFFER,yu);for(let Rt=0;Rt<Le;Rt++)ut?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Vt.__webglTexture,J,ze+Rt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Vt.__webglTexture,J),Ht?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,wt.__webglTexture,ye,ht+Rt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,wt.__webglTexture,ye),J!==0?E.blitFramebuffer(Ve,We,Ce,Ne,Ze,nt,Ce,Ne,E.COLOR_BUFFER_BIT,E.NEAREST):Ht?E.copyTexSubImage3D(ct,ye,Ze,nt,ht+Rt,Ve,We,Ce,Ne):E.copyTexSubImage2D(ct,ye,Ze,nt,Ve,We,Ce,Ne);Y.bindFramebuffer(E.READ_FRAMEBUFFER,null),Y.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Ht?T.isDataTexture||T.isData3DTexture?E.texSubImage3D(ct,ye,Ze,nt,ht,Ce,Ne,Le,it,He,at.data):K.isCompressedArrayTexture?E.compressedTexSubImage3D(ct,ye,Ze,nt,ht,Ce,Ne,Le,it,at.data):E.texSubImage3D(ct,ye,Ze,nt,ht,Ce,Ne,Le,it,He,at):T.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ye,Ze,nt,Ce,Ne,it,He,at.data):T.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ye,Ze,nt,at.width,at.height,it,at.data):E.texSubImage2D(E.TEXTURE_2D,ye,Ze,nt,Ce,Ne,it,He,at);E.pixelStorei(E.UNPACK_ROW_LENGTH,Qe),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ut),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ri),E.pixelStorei(E.UNPACK_SKIP_ROWS,Nt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Hi),ye===0&&K.generateMipmaps&&E.generateMipmap(ct),Y.unbindTexture()},this.initRenderTarget=function(T){A.get(T).__webglFramebuffer===void 0&&ce.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ce.setTextureCube(T,0):T.isData3DTexture?ce.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ce.setTexture2DArray(T,0):ce.setTexture2D(T,0),Y.unbindTexture()},this.resetState=function(){P=0,N=0,O=null,Y.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}class mr extends Lt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new kt;const i=this,s=t.color!==void 0?new Xe(t.color):new Xe(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||mr.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Pn,d=new W,f=new W,m=new W,g=new lt,v=new W(0,0,-1),p=new ot,h=new W,D=new W,y=new ot,x=new lt,I=this.camera,P=new $t(r,a,{samples:l,type:on}),N=new yt({name:c.name!==void 0?c.name:"unspecified",uniforms:Ui.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});N.uniforms.tDiffuse.value=P.texture,N.uniforms.color.value=s,N.uniforms.textureMatrix.value=x,this.material=N,this.onBeforeRender=function(O,b,w){if(f.setFromMatrixPosition(i.matrixWorld),m.setFromMatrixPosition(w.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),h.subVectors(f,m),h.dot(d)>0===!0&&this.forceUpdate===!1)return;h.reflect(d).negate(),h.add(f),g.extractRotation(w.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(m),D.subVectors(f,v),D.reflect(d).negate(),D.add(f),I.position.copy(h),I.up.set(0,1,0),I.up.applyMatrix4(g),I.up.reflect(d),I.lookAt(D),I.far=w.far,I.updateMatrixWorld(),I.projectionMatrix.copy(w.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(I.projectionMatrix),x.multiply(I.matrixWorldInverse),x.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(I.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const V=I.projectionMatrix;y.x=(Math.sign(p.x)+V.elements[8])/V.elements[0],y.y=(Math.sign(p.y)+V.elements[9])/V.elements[5],y.z=-1,y.w=(1+V.elements[10])/V.elements[14],p.multiplyScalar(2/p.dot(y)),V.elements[2]=p.x,V.elements[6]=p.y,V.elements[10]=p.z+1-o,V.elements[14]=p.w,i.visible=!1;const ee=O.getRenderTarget(),ne=O.xr.enabled,re=O.shadowMap.autoUpdate;O.xr.enabled=!1,O.shadowMap.autoUpdate=!1,O.setRenderTarget(P),O.state.buffers.depth.setMask(!0),O.autoClear===!1&&O.clear(),O.render(b,I),O.xr.enabled=ne,O.shadowMap.autoUpdate=re,O.setRenderTarget(ee);const ie=w.viewport;ie!==void 0&&O.state.viewport(ie),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return P},this.dispose=function(){P.dispose(),i.material.dispose()}}}mr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const uv=Tt;class rr extends Eo{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,i,s){const r=this,a=new _h(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(c){s?s(c):console.error(c),r.manager.itemError(e)}},i,s)}parse(e){const t=this;function i(q,z){if(q.nodeType!==1)return;const S=x(q);let M=!1,j=null;switch(q.nodeName){case"svg":z=g(q,z);break;case"style":r(q);break;case"g":z=g(q,z);break;case"path":z=g(q,z),q.hasAttribute("d")&&(j=s(q));break;case"rect":z=g(q,z),j=c(q);break;case"polygon":z=g(q,z),j=l(q);break;case"polyline":z=g(q,z),j=u(q);break;case"circle":z=g(q,z),j=d(q);break;case"ellipse":z=g(q,z),j=f(q);break;case"line":z=g(q,z),j=m(q);break;case"defs":M=!0;break;case"use":z=g(q,z);const G=(q.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),se=q.viewportElement.getElementById(G);se?i(se,z):console.warn("SVGLoader: 'use node' references non-existent node id: "+G);break}j&&(z.fill!==void 0&&z.fill!=="none"&&j.color.setStyle(z.fill,uv),P(j,ve),V.push(j),j.userData={node:q,style:z});const C=q.childNodes;for(let U=0;U<C.length;U++){const G=C[U];M&&G.nodeName!=="style"&&G.nodeName!=="defs"||i(G,z)}S&&(ne.pop(),ne.length>0?ve.copy(ne[ne.length-1]):ve.identity())}function s(q){const z=new $n,S=new fe,M=new fe,j=new fe;let C=!0,U=!1;const G=q.getAttribute("d");if(G===""||G==="none")return null;const se=G.match(/[a-df-z][^a-df-z]*/ig);for(let E=0,k=se.length;E<k;E++){const H=se[E],$=H.charAt(0),Y=H.slice(1).trim();C===!0&&(U=!0,C=!1);let F;switch($){case"M":F=p(Y);for(let A=0,ce=F.length;A<ce;A+=2)S.x=F[A+0],S.y=F[A+1],M.x=S.x,M.y=S.y,A===0?z.moveTo(S.x,S.y):z.lineTo(S.x,S.y),A===0&&j.copy(S);break;case"H":F=p(Y);for(let A=0,ce=F.length;A<ce;A++)S.x=F[A],M.x=S.x,M.y=S.y,z.lineTo(S.x,S.y),A===0&&U===!0&&j.copy(S);break;case"V":F=p(Y);for(let A=0,ce=F.length;A<ce;A++)S.y=F[A],M.x=S.x,M.y=S.y,z.lineTo(S.x,S.y),A===0&&U===!0&&j.copy(S);break;case"L":F=p(Y);for(let A=0,ce=F.length;A<ce;A+=2)S.x=F[A+0],S.y=F[A+1],M.x=S.x,M.y=S.y,z.lineTo(S.x,S.y),A===0&&U===!0&&j.copy(S);break;case"C":F=p(Y);for(let A=0,ce=F.length;A<ce;A+=6)z.bezierCurveTo(F[A+0],F[A+1],F[A+2],F[A+3],F[A+4],F[A+5]),M.x=F[A+2],M.y=F[A+3],S.x=F[A+4],S.y=F[A+5],A===0&&U===!0&&j.copy(S);break;case"S":F=p(Y);for(let A=0,ce=F.length;A<ce;A+=4)z.bezierCurveTo(v(S.x,M.x),v(S.y,M.y),F[A+0],F[A+1],F[A+2],F[A+3]),M.x=F[A+0],M.y=F[A+1],S.x=F[A+2],S.y=F[A+3],A===0&&U===!0&&j.copy(S);break;case"Q":F=p(Y);for(let A=0,ce=F.length;A<ce;A+=4)z.quadraticCurveTo(F[A+0],F[A+1],F[A+2],F[A+3]),M.x=F[A+0],M.y=F[A+1],S.x=F[A+2],S.y=F[A+3],A===0&&U===!0&&j.copy(S);break;case"T":F=p(Y);for(let A=0,ce=F.length;A<ce;A+=2){const we=v(S.x,M.x),ke=v(S.y,M.y);z.quadraticCurveTo(we,ke,F[A+0],F[A+1]),M.x=we,M.y=ke,S.x=F[A+0],S.y=F[A+1],A===0&&U===!0&&j.copy(S)}break;case"A":F=p(Y,[3,4],7);for(let A=0,ce=F.length;A<ce;A+=7){if(F[A+5]==S.x&&F[A+6]==S.y)continue;const we=S.clone();S.x=F[A+5],S.y=F[A+6],M.x=S.x,M.y=S.y,a(z,F[A],F[A+1],F[A+2],F[A+3],F[A+4],we,S),A===0&&U===!0&&j.copy(S)}break;case"m":F=p(Y);for(let A=0,ce=F.length;A<ce;A+=2)S.x+=F[A+0],S.y+=F[A+1],M.x=S.x,M.y=S.y,A===0?z.moveTo(S.x,S.y):z.lineTo(S.x,S.y),A===0&&j.copy(S);break;case"h":F=p(Y);for(let A=0,ce=F.length;A<ce;A++)S.x+=F[A],M.x=S.x,M.y=S.y,z.lineTo(S.x,S.y),A===0&&U===!0&&j.copy(S);break;case"v":F=p(Y);for(let A=0,ce=F.length;A<ce;A++)S.y+=F[A],M.x=S.x,M.y=S.y,z.lineTo(S.x,S.y),A===0&&U===!0&&j.copy(S);break;case"l":F=p(Y);for(let A=0,ce=F.length;A<ce;A+=2)S.x+=F[A+0],S.y+=F[A+1],M.x=S.x,M.y=S.y,z.lineTo(S.x,S.y),A===0&&U===!0&&j.copy(S);break;case"c":F=p(Y);for(let A=0,ce=F.length;A<ce;A+=6)z.bezierCurveTo(S.x+F[A+0],S.y+F[A+1],S.x+F[A+2],S.y+F[A+3],S.x+F[A+4],S.y+F[A+5]),M.x=S.x+F[A+2],M.y=S.y+F[A+3],S.x+=F[A+4],S.y+=F[A+5],A===0&&U===!0&&j.copy(S);break;case"s":F=p(Y);for(let A=0,ce=F.length;A<ce;A+=4)z.bezierCurveTo(v(S.x,M.x),v(S.y,M.y),S.x+F[A+0],S.y+F[A+1],S.x+F[A+2],S.y+F[A+3]),M.x=S.x+F[A+0],M.y=S.y+F[A+1],S.x+=F[A+2],S.y+=F[A+3],A===0&&U===!0&&j.copy(S);break;case"q":F=p(Y);for(let A=0,ce=F.length;A<ce;A+=4)z.quadraticCurveTo(S.x+F[A+0],S.y+F[A+1],S.x+F[A+2],S.y+F[A+3]),M.x=S.x+F[A+0],M.y=S.y+F[A+1],S.x+=F[A+2],S.y+=F[A+3],A===0&&U===!0&&j.copy(S);break;case"t":F=p(Y);for(let A=0,ce=F.length;A<ce;A+=2){const we=v(S.x,M.x),ke=v(S.y,M.y);z.quadraticCurveTo(we,ke,S.x+F[A+0],S.y+F[A+1]),M.x=we,M.y=ke,S.x=S.x+F[A+0],S.y=S.y+F[A+1],A===0&&U===!0&&j.copy(S)}break;case"a":F=p(Y,[3,4],7);for(let A=0,ce=F.length;A<ce;A+=7){if(F[A+5]==0&&F[A+6]==0)continue;const we=S.clone();S.x+=F[A+5],S.y+=F[A+6],M.x=S.x,M.y=S.y,a(z,F[A],F[A+1],F[A+2],F[A+3],F[A+4],we,S),A===0&&U===!0&&j.copy(S)}break;case"Z":case"z":z.currentPath.autoClose=!0,z.currentPath.curves.length>0&&(S.copy(j),z.currentPath.currentPoint.copy(S),C=!0);break;default:console.warn(H)}U=!1}return z}function r(q){if(!(!q.sheet||!q.sheet.cssRules||!q.sheet.cssRules.length))for(let z=0;z<q.sheet.cssRules.length;z++){const S=q.sheet.cssRules[z];if(S.type!==1)continue;const M=S.selectorText.split(/,/gm).filter(Boolean).map(j=>j.trim());for(let j=0;j<M.length;j++){const C=Object.fromEntries(Object.entries(S.style).filter(([,U])=>U!==""));ee[M[j]]=Object.assign(ee[M[j]]||{},C)}}}function a(q,z,S,M,j,C,U,G){if(z==0||S==0){q.lineTo(G.x,G.y);return}M=M*Math.PI/180,z=Math.abs(z),S=Math.abs(S);const se=(U.x-G.x)/2,E=(U.y-G.y)/2,k=Math.cos(M)*se+Math.sin(M)*E,H=-Math.sin(M)*se+Math.cos(M)*E;let $=z*z,Y=S*S;const F=k*k,A=H*H,ce=F/$+A/Y;if(ce>1){const be=Math.sqrt(ce);z=be*z,S=be*S,$=z*z,Y=S*S}const we=$*A+Y*F,ke=($*Y-we)/we;let L=Math.sqrt(Math.max(0,ke));j===C&&(L=-L);const _=L*z*H/S,Z=-L*S*k/z,ue=Math.cos(M)*_-Math.sin(M)*Z+(U.x+G.x)/2,ge=Math.sin(M)*_+Math.cos(M)*Z+(U.y+G.y)/2,de=o(1,0,(k-_)/z,(H-Z)/S),Pe=o((k-_)/z,(H-Z)/S,(-k-_)/z,(-H-Z)/S)%(Math.PI*2);q.currentPath.absellipse(ue,ge,z,S,de,de+Pe,C===0,M)}function o(q,z,S,M){const j=q*S+z*M,C=Math.sqrt(q*q+z*z)*Math.sqrt(S*S+M*M);let U=Math.acos(Math.max(-1,Math.min(1,j/C)));return q*M-z*S<0&&(U=-U),U}function c(q){const z=y(q.getAttribute("x")||0),S=y(q.getAttribute("y")||0),M=y(q.getAttribute("rx")||q.getAttribute("ry")||0),j=y(q.getAttribute("ry")||q.getAttribute("rx")||0),C=y(q.getAttribute("width")),U=y(q.getAttribute("height")),G=1-.551915024494,se=new $n;return se.moveTo(z+M,S),se.lineTo(z+C-M,S),(M!==0||j!==0)&&se.bezierCurveTo(z+C-M*G,S,z+C,S+j*G,z+C,S+j),se.lineTo(z+C,S+U-j),(M!==0||j!==0)&&se.bezierCurveTo(z+C,S+U-j*G,z+C-M*G,S+U,z+C-M,S+U),se.lineTo(z+M,S+U),(M!==0||j!==0)&&se.bezierCurveTo(z+M*G,S+U,z,S+U-j*G,z,S+U-j),se.lineTo(z,S+j),(M!==0||j!==0)&&se.bezierCurveTo(z,S+j*G,z+M*G,S,z+M,S),se}function l(q){function z(C,U,G){const se=y(U),E=y(G);j===0?M.moveTo(se,E):M.lineTo(se,E),j++}const S=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,M=new $n;let j=0;return q.getAttribute("points").replace(S,z),M.currentPath.autoClose=!0,M}function u(q){function z(C,U,G){const se=y(U),E=y(G);j===0?M.moveTo(se,E):M.lineTo(se,E),j++}const S=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,M=new $n;let j=0;return q.getAttribute("points").replace(S,z),M.currentPath.autoClose=!1,M}function d(q){const z=y(q.getAttribute("cx")||0),S=y(q.getAttribute("cy")||0),M=y(q.getAttribute("r")||0),j=new Ai;j.absarc(z,S,M,0,Math.PI*2);const C=new $n;return C.subPaths.push(j),C}function f(q){const z=y(q.getAttribute("cx")||0),S=y(q.getAttribute("cy")||0),M=y(q.getAttribute("rx")||0),j=y(q.getAttribute("ry")||0),C=new Ai;C.absellipse(z,S,M,j,0,Math.PI*2);const U=new $n;return U.subPaths.push(C),U}function m(q){const z=y(q.getAttribute("x1")||0),S=y(q.getAttribute("y1")||0),M=y(q.getAttribute("x2")||0),j=y(q.getAttribute("y2")||0),C=new $n;return C.moveTo(z,S),C.lineTo(M,j),C.currentPath.autoClose=!1,C}function g(q,z){z=Object.assign({},z);let S={};if(q.hasAttribute("class")){const U=q.getAttribute("class").split(/\s/).filter(Boolean).map(G=>G.trim());for(let G=0;G<U.length;G++)S=Object.assign(S,ee["."+U[G]])}q.hasAttribute("id")&&(S=Object.assign(S,ee["#"+q.getAttribute("id")]));function M(U,G,se){se===void 0&&(se=function(k){return k.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),k}),q.hasAttribute(U)&&(z[G]=se(q.getAttribute(U))),S[U]&&(z[G]=se(S[U])),q.style&&q.style[U]!==""&&(z[G]=se(q.style[U]))}function j(U){return Math.max(0,Math.min(1,y(U)))}function C(U){return Math.max(0,y(U))}return M("fill","fill"),M("fill-opacity","fillOpacity",j),M("fill-rule","fillRule"),M("opacity","opacity",j),M("stroke","stroke"),M("stroke-opacity","strokeOpacity",j),M("stroke-width","strokeWidth",C),M("stroke-linejoin","strokeLineJoin"),M("stroke-linecap","strokeLineCap"),M("stroke-miterlimit","strokeMiterLimit",C),M("visibility","visibility"),z}function v(q,z){return q-(z-q)}function p(q,z,S){if(typeof q!="string")throw new TypeError("Invalid input: "+typeof q);const M={WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},j=0,C=1,U=2,G=3;let se=j,E=!0,k="",H="";const $=[];function Y(we,ke,L){const _=new SyntaxError('Unexpected character "'+we+'" at index '+ke+".");throw _.partial=L,_}function F(){k!==""&&(H===""?$.push(Number(k)):$.push(Number(k)*Math.pow(10,Number(H)))),k="",H=""}let A;const ce=q.length;for(let we=0;we<ce;we++){if(A=q[we],Array.isArray(z)&&z.includes($.length%S)&&M.FLAGS.test(A)){se=C,k=A,F();continue}if(se===j){if(M.WHITESPACE.test(A))continue;if(M.DIGIT.test(A)||M.SIGN.test(A)){se=C,k=A;continue}if(M.POINT.test(A)){se=U,k=A;continue}M.COMMA.test(A)&&(E&&Y(A,we,$),E=!0)}if(se===C){if(M.DIGIT.test(A)){k+=A;continue}if(M.POINT.test(A)){k+=A,se=U;continue}if(M.EXP.test(A)){se=G;continue}M.SIGN.test(A)&&k.length===1&&M.SIGN.test(k[0])&&Y(A,we,$)}if(se===U){if(M.DIGIT.test(A)){k+=A;continue}if(M.EXP.test(A)){se=G;continue}M.POINT.test(A)&&k[k.length-1]==="."&&Y(A,we,$)}if(se===G){if(M.DIGIT.test(A)){H+=A;continue}if(M.SIGN.test(A)){if(H===""){H+=A;continue}H.length===1&&M.SIGN.test(H)&&Y(A,we,$)}}M.WHITESPACE.test(A)?(F(),se=j,E=!1):M.COMMA.test(A)?(F(),se=j,E=!0):M.SIGN.test(A)?(F(),se=C,k=A):M.POINT.test(A)?(F(),se=U,k=A):Y(A,we,$)}return F(),$}const h=["mm","cm","in","pt","pc","px"],D={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function y(q){let z="px";if(typeof q=="string"||q instanceof String)for(let M=0,j=h.length;M<j;M++){const C=h[M];if(q.endsWith(C)){z=C,q=q.substring(0,q.length-C.length);break}}let S;return z==="px"&&t.defaultUnit!=="px"?S=D.in[t.defaultUnit]/t.defaultDPI:(S=D[z][t.defaultUnit],S<0&&(S=D[z].in*t.defaultDPI)),S*parseFloat(q)}function x(q){if(!(q.hasAttribute("transform")||q.nodeName==="use"&&(q.hasAttribute("x")||q.hasAttribute("y"))))return null;const z=I(q);return ne.length>0&&z.premultiply(ne[ne.length-1]),ve.copy(z),ne.push(z),z}function I(q){const z=new $e,S=re;if(q.nodeName==="use"&&(q.hasAttribute("x")||q.hasAttribute("y"))){const M=y(q.getAttribute("x")),j=y(q.getAttribute("y"));z.translate(M,j)}if(q.hasAttribute("transform")){const M=q.getAttribute("transform").split(")");for(let j=M.length-1;j>=0;j--){const C=M[j].trim();if(C==="")continue;const U=C.indexOf("("),G=C.length;if(U>0&&U<G){const se=C.slice(0,U),E=p(C.slice(U+1));switch(S.identity(),se){case"translate":if(E.length>=1){const k=E[0];let H=0;E.length>=2&&(H=E[1]),S.translate(k,H)}break;case"rotate":if(E.length>=1){let k=0,H=0,$=0;k=E[0]*Math.PI/180,E.length>=3&&(H=E[1],$=E[2]),ie.makeTranslation(-H,-$),te.makeRotation(k),R.multiplyMatrices(te,ie),ie.makeTranslation(H,$),S.multiplyMatrices(ie,R)}break;case"scale":if(E.length>=1){const k=E[0];let H=k;E.length>=2&&(H=E[1]),S.scale(k,H)}break;case"skewX":E.length===1&&S.set(1,Math.tan(E[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":E.length===1&&S.set(1,0,0,Math.tan(E[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":E.length===6&&S.set(E[0],E[2],E[4],E[1],E[3],E[5],0,0,1);break}}z.premultiply(S)}}return z}function P(q,z){function S(U){he.set(U.x,U.y,1).applyMatrix3(z),U.set(he.x,he.y)}function M(U){const G=U.xRadius,se=U.yRadius,E=Math.cos(U.aRotation),k=Math.sin(U.aRotation),H=new W(G*E,G*k,0),$=new W(-se*k,se*E,0),Y=H.applyMatrix3(z),F=$.applyMatrix3(z),A=re.set(Y.x,F.x,0,Y.y,F.y,0,0,0,1),ce=ie.copy(A).invert(),L=te.copy(ce).transpose().multiply(ce).elements,_=B(L[0],L[1],L[4]),Z=Math.sqrt(_.rt1),ue=Math.sqrt(_.rt2);if(U.xRadius=1/Z,U.yRadius=1/ue,U.aRotation=Math.atan2(_.sn,_.cs),!((U.aEndAngle-U.aStartAngle)%(2*Math.PI)<Number.EPSILON)){const de=ie.set(Z,0,0,0,ue,0,0,0,1),Pe=te.set(_.cs,_.sn,0,-_.sn,_.cs,0,0,0,1),be=de.multiply(Pe).multiply(A),De=Ie=>{const{x:_e,y:Ae}=new W(Math.cos(Ie),Math.sin(Ie),0).applyMatrix3(be);return Math.atan2(Ae,_e)};U.aStartAngle=De(U.aStartAngle),U.aEndAngle=De(U.aEndAngle),N(z)&&(U.aClockwise=!U.aClockwise)}}function j(U){const G=b(z),se=w(z);U.xRadius*=G,U.yRadius*=se;const E=G>Number.EPSILON?Math.atan2(z.elements[1],z.elements[0]):Math.atan2(-z.elements[3],z.elements[4]);U.aRotation+=E,N(z)&&(U.aStartAngle*=-1,U.aEndAngle*=-1,U.aClockwise=!U.aClockwise)}const C=q.subPaths;for(let U=0,G=C.length;U<G;U++){const E=C[U].curves;for(let k=0;k<E.length;k++){const H=E[k];H.isLineCurve?(S(H.v1),S(H.v2)):H.isCubicBezierCurve?(S(H.v0),S(H.v1),S(H.v2),S(H.v3)):H.isQuadraticBezierCurve?(S(H.v0),S(H.v1),S(H.v2)):H.isEllipseCurve&&(oe.set(H.aX,H.aY),S(oe),H.aX=oe.x,H.aY=oe.y,O(z)?M(H):j(H))}}}function N(q){const z=q.elements;return z[0]*z[4]-z[1]*z[3]<0}function O(q){const z=q.elements,S=z[0]*z[3]+z[1]*z[4];if(S===0)return!1;const M=b(q),j=w(q);return Math.abs(S/(M*j))>Number.EPSILON}function b(q){const z=q.elements;return Math.sqrt(z[0]*z[0]+z[1]*z[1])}function w(q){const z=q.elements;return Math.sqrt(z[3]*z[3]+z[4]*z[4])}function B(q,z,S){let M,j,C,U,G;const se=q+S,E=q-S,k=Math.sqrt(E*E+4*z*z);return se>0?(M=.5*(se+k),G=1/M,j=q*G*S-z*G*z):se<0?j=.5*(se-k):(M=.5*k,j=-.5*k),E>0?C=E+k:C=E-k,Math.abs(C)>2*Math.abs(z)?(G=-2*z/C,U=1/Math.sqrt(1+G*G),C=G*U):Math.abs(z)===0?(C=1,U=0):(G=-.5*C/z,C=1/Math.sqrt(1+G*G),U=G*C),E>0&&(G=C,C=-U,U=G),{rt1:M,rt2:j,cs:C,sn:U}}const V=[],ee={},ne=[],re=new $e,ie=new $e,te=new $e,R=new $e,oe=new fe,he=new W,ve=new $e,Ee=new DOMParser().parseFromString(e,"image/svg+xml");return i(Ee.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:V,xml:Ee.documentElement}}static createShapes(e){const i={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},s={loc:i.ORIGIN,t:0};function r(v,p,h,D){const y=v.x,x=p.x,I=h.x,P=D.x,N=v.y,O=p.y,b=h.y,w=D.y,B=(P-I)*(N-b)-(w-b)*(y-I),V=(x-y)*(N-b)-(O-N)*(y-I),ee=(w-b)*(x-y)-(P-I)*(O-N),ne=B/ee,re=V/ee;if(ee===0&&B!==0||ne<=0||ne>=1||re<0||re>1)return null;if(B===0&&ee===0){for(let ie=0;ie<2;ie++)if(a(ie===0?h:D,v,p),s.loc==i.ORIGIN){const te=ie===0?h:D;return{x:te.x,y:te.y,t:s.t}}else if(s.loc==i.BETWEEN){const te=+(y+s.t*(x-y)).toPrecision(10),R=+(N+s.t*(O-N)).toPrecision(10);return{x:te,y:R,t:s.t}}return null}else{for(let R=0;R<2;R++)if(a(R===0?h:D,v,p),s.loc==i.ORIGIN){const oe=R===0?h:D;return{x:oe.x,y:oe.y,t:s.t}}const ie=+(y+ne*(x-y)).toPrecision(10),te=+(N+ne*(O-N)).toPrecision(10);return{x:ie,y:te,t:ne}}}function a(v,p,h){const D=h.x-p.x,y=h.y-p.y,x=v.x-p.x,I=v.y-p.y,P=D*I-x*y;if(v.x===p.x&&v.y===p.y){s.loc=i.ORIGIN,s.t=0;return}if(v.x===h.x&&v.y===h.y){s.loc=i.DESTINATION,s.t=1;return}if(P<-Number.EPSILON){s.loc=i.LEFT;return}if(P>Number.EPSILON){s.loc=i.RIGHT;return}if(D*x<0||y*I<0){s.loc=i.BEHIND;return}if(Math.sqrt(D*D+y*y)<Math.sqrt(x*x+I*I)){s.loc=i.BEYOND;return}let N;D!==0?N=x/D:N=I/y,s.loc=i.BETWEEN,s.t=N}function o(v,p){const h=[],D=[];for(let y=1;y<v.length;y++){const x=v[y-1],I=v[y];for(let P=1;P<p.length;P++){const N=p[P-1],O=p[P],b=r(x,I,N,O);b!==null&&h.find(w=>w.t<=b.t+Number.EPSILON&&w.t>=b.t-Number.EPSILON)===void 0&&(h.push(b),D.push(new fe(b.x,b.y)))}}return D}function c(v,p,h){const D=new fe;p.getCenter(D);const y=[];return h.forEach(x=>{x.boundingBox.containsPoint(D)&&o(v,x.points).forEach(P=>{y.push({identifier:x.identifier,isCW:x.isCW,point:P})})}),y.sort((x,I)=>x.point.x-I.point.x),y}function l(v,p,h,D,y){(y==null||y==="")&&(y="nonzero");const x=new fe;v.boundingBox.getCenter(x);const I=[new fe(h,x.y),new fe(D,x.y)],P=c(I,v.boundingBox,p);P.sort((V,ee)=>V.point.x-ee.point.x);const N=[],O=[];P.forEach(V=>{V.identifier===v.identifier?N.push(V):O.push(V)});const b=N[0].point.x,w=[];let B=0;for(;B<O.length&&O[B].point.x<b;)w.length>0&&w[w.length-1]===O[B].identifier?w.pop():w.push(O[B].identifier),B++;if(w.push(v.identifier),y==="evenodd"){const V=w.length%2===0,ee=w[w.length-2];return{identifier:v.identifier,isHole:V,for:ee}}else if(y==="nonzero"){let V=!0,ee=null,ne=null;for(let re=0;re<w.length;re++){const ie=w[re];V?(ne=p[ie].isCW,V=!1,ee=ie):ne!==p[ie].isCW&&(ne=p[ie].isCW,V=!0)}return{identifier:v.identifier,isHole:V,for:ee}}else console.warn('fill-rule: "'+y+'" is currently not implemented.')}let u=999999999,d=-999999999,f=e.subPaths.map(v=>{const p=v.getPoints();let h=-999999999,D=999999999,y=-999999999,x=999999999;for(let I=0;I<p.length;I++){const P=p[I];P.y>h&&(h=P.y),P.y<D&&(D=P.y),P.x>y&&(y=P.x),P.x<x&&(x=P.x)}return d<=y&&(d=y+1),u>=x&&(u=x-1),{curves:v.curves,points:p,isCW:In.isClockWise(p),identifier:-1,boundingBox:new Eh(new fe(x,D),new fe(y,h))}});f=f.filter(v=>v.points.length>1);for(let v=0;v<f.length;v++)f[v].identifier=v;const m=f.map(v=>l(v,f,u,d,e.userData?e.userData.style.fillRule:void 0)),g=[];return f.forEach(v=>{if(!m[v.identifier].isHole){const h=new Ri;h.curves=v.curves,m.filter(y=>y.isHole&&y.for===v.identifier).forEach(y=>{const x=f[y.identifier],I=new Ai;I.curves=x.curves,h.holes.push(I)}),g.push(h)}}),g}static getStrokeStyle(e,t,i,s,r){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",i=i!==void 0?i:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:i,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(e,t,i,s){const r=[],a=[],o=[];if(rr.pointsToStrokeWithBuffers(e,t,i,s,r,a,o)===0)return null;const c=new un;return c.setAttribute("position",new It(r,3)),c.setAttribute("normal",new It(a,3)),c.setAttribute("uv",new It(o,2)),c}static pointsToStrokeWithBuffers(e,t,i,s,r,a,o,c){const l=new fe,u=new fe,d=new fe,f=new fe,m=new fe,g=new fe,v=new fe,p=new fe,h=new fe,D=new fe,y=new fe,x=new fe,I=new fe,P=new fe,N=new fe,O=new fe,b=new fe;i=i!==void 0?i:12,s=s!==void 0?s:.001,c=c!==void 0?c:0,e=E(e);const w=e.length;if(w<2)return 0;const B=e[0].equals(e[w-1]);let V,ee=e[0],ne;const re=t.strokeWidth/2,ie=1/(w-1);let te=0,R,oe,he,ve,Ee=!1,Fe=0,q=c*3,z=c*2;S(e[0],e[1],l).multiplyScalar(re),p.copy(e[0]).sub(l),h.copy(e[0]).add(l),D.copy(p),y.copy(h);for(let k=1;k<w;k++){V=e[k],k===w-1?B?ne=e[1]:ne=void 0:ne=e[k+1];const H=l;if(S(ee,V,H),d.copy(H).multiplyScalar(re),x.copy(V).sub(d),I.copy(V).add(d),R=te+ie,oe=!1,ne!==void 0){S(V,ne,u),d.copy(u).multiplyScalar(re),P.copy(V).sub(d),N.copy(V).add(d),he=!0,d.subVectors(ne,ee),H.dot(d)<0&&(he=!1),k===1&&(Ee=he),d.subVectors(ne,V),d.normalize();const $=Math.abs(H.dot(d));if($>Number.EPSILON){const Y=re/$;d.multiplyScalar(-Y),f.subVectors(V,ee),m.copy(f).setLength(Y).add(d),O.copy(m).negate();const F=m.length(),A=f.length();f.divideScalar(A),g.subVectors(ne,V);const ce=g.length();switch(g.divideScalar(ce),f.dot(O)<A&&g.dot(O)<ce&&(oe=!0),b.copy(m).add(V),O.add(V),ve=!1,oe?he?(N.copy(O),I.copy(O)):(P.copy(O),x.copy(O)):C(),t.strokeLineJoin){case"bevel":U(he,oe,R);break;case"round":G(he,oe),he?j(V,x,P,R,0):j(V,N,I,R,1);break;case"miter":case"miter-clip":default:const we=re*t.strokeMiterLimit/F;if(we<1)if(t.strokeLineJoin!=="miter-clip"){U(he,oe,R);break}else G(he,oe),he?(g.subVectors(b,x).multiplyScalar(we).add(x),v.subVectors(b,P).multiplyScalar(we).add(P),M(x,R,0),M(g,R,0),M(V,R,.5),M(V,R,.5),M(g,R,0),M(v,R,0),M(V,R,.5),M(v,R,0),M(P,R,0)):(g.subVectors(b,I).multiplyScalar(we).add(I),v.subVectors(b,N).multiplyScalar(we).add(N),M(I,R,1),M(g,R,1),M(V,R,.5),M(V,R,.5),M(g,R,1),M(v,R,1),M(V,R,.5),M(v,R,1),M(N,R,1));else oe?(he?(M(h,te,1),M(p,te,0),M(b,R,0),M(h,te,1),M(b,R,0),M(O,R,1)):(M(h,te,1),M(p,te,0),M(b,R,1),M(p,te,0),M(O,R,0),M(b,R,1)),he?P.copy(b):N.copy(b)):he?(M(x,R,0),M(b,R,0),M(V,R,.5),M(V,R,.5),M(b,R,0),M(P,R,0)):(M(I,R,1),M(b,R,1),M(V,R,.5),M(V,R,.5),M(b,R,1),M(N,R,1)),ve=!0;break}}else C()}else C();!B&&k===w-1&&se(e[0],D,y,he,!0,te),te=R,ee=V,p.copy(P),h.copy(N)}if(!B)se(V,x,I,he,!1,R);else if(oe&&r){let k=b,H=O;Ee!==he&&(k=O,H=b),he?(ve||Ee)&&(H.toArray(r,0),H.toArray(r,9),ve&&k.toArray(r,3)):(ve||!Ee)&&(H.toArray(r,3),H.toArray(r,9),ve&&k.toArray(r,0))}return Fe;function S(k,H,$){return $.subVectors(H,k),$.set(-$.y,$.x).normalize()}function M(k,H,$){r&&(r[q]=k.x,r[q+1]=k.y,r[q+2]=0,a&&(a[q]=0,a[q+1]=0,a[q+2]=1),q+=3,o&&(o[z]=H,o[z+1]=$,z+=2)),Fe+=3}function j(k,H,$,Y,F){l.copy(H).sub(k).normalize(),u.copy($).sub(k).normalize();let A=Math.PI;const ce=l.dot(u);Math.abs(ce)<1&&(A=Math.abs(Math.acos(ce))),A/=i,d.copy(H);for(let we=0,ke=i-1;we<ke;we++)f.copy(d).rotateAround(k,A),M(d,Y,F),M(f,Y,F),M(k,Y,.5),d.copy(f);M(f,Y,F),M($,Y,F),M(k,Y,.5)}function C(){M(h,te,1),M(p,te,0),M(x,R,0),M(h,te,1),M(x,R,0),M(I,R,1)}function U(k,H,$){H?k?(M(h,te,1),M(p,te,0),M(x,R,0),M(h,te,1),M(x,R,0),M(O,R,1),M(x,$,0),M(P,$,0),M(O,$,.5)):(M(h,te,1),M(p,te,0),M(I,R,1),M(p,te,0),M(O,R,0),M(I,R,1),M(I,$,1),M(O,$,0),M(N,$,1)):k?(M(x,$,0),M(P,$,0),M(V,$,.5)):(M(I,$,1),M(N,$,0),M(V,$,.5))}function G(k,H){H&&(k?(M(h,te,1),M(p,te,0),M(x,R,0),M(h,te,1),M(x,R,0),M(O,R,1),M(x,te,0),M(V,R,.5),M(O,R,1),M(V,R,.5),M(P,te,0),M(O,R,1)):(M(h,te,1),M(p,te,0),M(I,R,1),M(p,te,0),M(O,R,0),M(I,R,1),M(I,te,1),M(O,R,0),M(V,R,.5),M(V,R,.5),M(O,R,0),M(N,te,1)))}function se(k,H,$,Y,F,A){switch(t.strokeLineCap){case"round":F?j(k,$,H,A,.5):j(k,H,$,A,.5);break;case"square":if(F)l.subVectors(H,k),u.set(l.y,-l.x),d.addVectors(l,u).add(k),f.subVectors(u,l).add(k),Y?(d.toArray(r,3),f.toArray(r,0),f.toArray(r,9)):(d.toArray(r,3),o[7]===1?f.toArray(r,9):d.toArray(r,9),f.toArray(r,0));else{l.subVectors($,k),u.set(l.y,-l.x),d.addVectors(l,u).add(k),f.subVectors(u,l).add(k);const ce=r.length;Y?(d.toArray(r,ce-3),f.toArray(r,ce-6),f.toArray(r,ce-12)):(f.toArray(r,ce-6),d.toArray(r,ce-3),f.toArray(r,ce-12))}break}}function E(k){let H=!1;for(let Y=1,F=k.length-1;Y<F;Y++)if(k[Y].distanceTo(k[Y+1])<s){H=!0;break}if(!H)return k;const $=[];$.push(k[0]);for(let Y=1,F=k.length-1;Y<F;Y++)k[Y].distanceTo(k[Y+1])>=s&&$.push(k[Y]);return $.push(k[k.length-1]),$}}}function dv(n,e=Math.PI/3){const t=Math.cos(e),i=(1+1e-10)*100,s=[new W,new W,new W],r=new W,a=new W,o=new W,c=new W;function l(v){const p=~~(v.x*i),h=~~(v.y*i),D=~~(v.z*i);return`${p},${h},${D}`}const u=n.index?n.toNonIndexed():n,d=u.attributes.position,f={};for(let v=0,p=d.count/3;v<p;v++){const h=3*v,D=s[0].fromBufferAttribute(d,h+0),y=s[1].fromBufferAttribute(d,h+1),x=s[2].fromBufferAttribute(d,h+2);r.subVectors(x,y),a.subVectors(D,y);const I=new W().crossVectors(r,a).normalize();for(let P=0;P<3;P++){const N=s[P],O=l(N);O in f||(f[O]=[]),f[O].push(I)}}const m=new Float32Array(d.count*3),g=new Qt(m,3,!1);for(let v=0,p=d.count/3;v<p;v++){const h=3*v,D=s[0].fromBufferAttribute(d,h+0),y=s[1].fromBufferAttribute(d,h+1),x=s[2].fromBufferAttribute(d,h+2);r.subVectors(x,y),a.subVectors(D,y),o.crossVectors(r,a).normalize();for(let I=0;I<3;I++){const P=s[I],N=l(P),O=f[N];c.set(0,0,0);for(let b=0,w=O.length;b<w;b++){const B=O[b];o.dot(B)>t&&c.add(B)}c.normalize(),g.setXYZ(h+I,c.x,c.y,c.z)}}return u.setAttribute("normal",g),u}const Ro='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1657 1000"><path fill="#fff" fill-rule="evenodd" d="M1001.2 604.4 L975.4 552.8 L970.5 549.8 L957.0 527.6 L920.1 490.8 L896.8 473.0 L856.3 451.5 L851.4 446.6 L796.1 428.7 L767.8 425.1 L762.9 422.0 L738.9 420.8 L696.6 465.0 L695.3 469.3 L679.4 484.6 L657.2 512.3 L634.5 533.8 L632.7 539.3 L608.7 562.0 L606.9 567.0 L593.4 580.5 L592.8 586.0 L598.3 589.7 L737.7 592.1 L773.3 604.4 L799.1 624.1 L817.0 646.8 L828.6 675.1 L830.5 721.7 L828.6 735.3 L816.3 765.4 L790.5 794.8 L777.6 804.7 L762.3 812.0 L722.4 823.1 L140.7 821.3 L133.3 824.3 L95.2 874.7 L89.7 878.4 L68.8 908.5 L45.5 934.3 L25.2 963.1 L1.2 989.6 L0.6 997.5 L16.6 999.4 L724.8 996.9 L783.8 988.9 L860.6 963.1 L863.6 958.8 L874.1 955.2 L902.9 936.1 L949.0 892.5 L968.1 867.3 L969.9 861.2 L975.4 856.9 L989.6 826.2 L993.9 821.9 L996.3 809.0 L1001.2 804.1 L1012.9 759.8 L1016.0 708.8 L1012.9 649.9 Z M1162.8 7.4 L1129.6 41.8 L1106.9 70.6 L1091.5 85.4 L1090.3 89.7 L1084.8 92.8 L1037.5 151.1 L1021.5 167.1 L1018.4 176.3 L1176.9 180.6 L1344.6 180.0 L1358.7 181.2 L1396.2 192.9 L1409.7 199.6 L1431.2 217.4 L1443.5 233.4 L1445.3 240.2 L1450.9 244.5 L1461.9 288.7 L1460.1 317.0 L1451.5 345.8 L1433.7 372.2 L1415.8 388.8 L1382.1 407.2 L1356.9 412.8 L1066.3 412.2 L1038.7 416.5 L962.5 417.1 L963.1 422.6 L983.4 439.2 L1019.7 482.8 L1040.5 522.1 L1045.5 526.4 L1068.2 588.5 L1123.5 590.9 L1361.2 590.3 L1396.2 598.3 L1423.8 613.0 L1451.5 640.7 L1462.5 662.8 L1469.3 683.7 L1469.3 726.7 L1457.0 759.2 L1444.1 778.9 L1412.2 805.3 L1388.2 815.7 L1361.2 822.5 L1145.0 823.1 L1123.5 826.2 L1108.1 856.3 L1089.7 882.1 L1067.0 907.9 L1046.1 938.6 L1041.2 941.6 L1019.7 968.7 L995.7 990.8 L996.3 996.9 L1048.5 997.5 L1360.6 996.9 L1417.1 988.9 L1450.2 981.0 L1495.1 963.1 L1498.8 958.8 L1538.7 937.3 L1582.9 899.3 L1602.0 875.3 L1603.8 869.2 L1608.7 866.7 L1627.1 834.2 L1629.0 824.9 L1635.1 815.7 L1646.2 786.2 L1648.6 768.4 L1652.9 761.7 L1655.4 675.7 L1653.6 650.5 L1648.0 638.2 L1645.6 621.6 L1633.9 590.9 L1629.0 584.8 L1628.4 578.6 L1617.3 561.4 L1590.9 528.3 L1559.6 497.5 L1560.2 492.0 L1584.2 469.3 L1602.0 443.5 L1603.8 436.7 L1608.1 433.7 L1627.1 392.5 L1629.6 377.8 L1633.9 371.0 L1640.7 336.6 L1642.5 281.3 L1639.4 250.0 L1627.8 199.0 L1608.7 156.6 L1603.8 153.6 L1601.4 145.6 L1582.9 117.9 L1538.1 73.7 L1522.7 64.5 L1519.7 59.6 L1488.3 40.5 L1449.6 24.0 L1428.7 19.7 L1422.0 15.4 L1379.0 8.6 Z M45.5 393.7 L70.6 444.1 L87.2 465.6 L88.5 470.5 L108.7 493.9 L153.6 531.3 L202.7 558.4 L242.6 570.0 L301.0 578.6 L517.2 578.6 L595.2 494.5 L608.7 476.7 L633.3 451.5 L634.5 447.2 L658.5 424.4 L662.2 415.2 L658.5 412.2 L323.7 411.5 L301.0 407.9 L282.6 400.5 L255.5 382.7 L229.7 354.4 L221.7 337.8 L217.4 321.9 L215.6 288.7 L219.3 261.7 L229.7 235.3 L240.8 219.3 L263.5 199.6 L271.5 197.2 L275.2 192.9 L317.6 180.0 L930.0 179.4 L1063.3 30.7 L1066.3 24.6 L1081.7 9.2 L1082.9 2.5 L1081.1 0.6 L316.3 0.6 L281.3 3.7 L230.3 16.0 L226.7 20.3 L213.1 22.7 L177.5 40.5 L173.8 45.5 L159.7 52.8 L134.5 72.5 L89.7 119.8 L87.2 126.5 L70.6 147.4 L69.4 153.6 L65.1 157.2 L52.8 181.8 L38.1 225.4 L30.7 277.0 L30.1 306.5 L33.2 343.4 Z"/></svg>',Bc="#0a0a0b",hv=Ro.match(/ d="([^"]+)"/)[1],Ji=Ro.match(/viewBox="([^"]+)"/)[1];let kl=0;const gr=n=>`<svg viewBox="${Ji}" width="${n*Ji.split(" ")[2]/Ji.split(" ")[3]}" height="${n}" style="display:block;flex:none" aria-hidden="true"><defs><linearGradient id="sbg${++kl}" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#f4f5f7"/><stop offset=".5" stop-color="#a9aeb5"/><stop offset="1" stop-color="#e9ebee"/></linearGradient></defs><path fill="url(#sbg${kl})" fill-rule="evenodd" d="${hv}"/></svg>`;function zc(n,e=[]){const t=new Mc;t.background=new Xe(0);const i=(a,o,c,l)=>{const u=new Lt(new ii(a,o),new fr({color:new Xe(1,1,1).multiplyScalar(l),side:nn}));u.position.set(...c),u.lookAt(0,0,0),t.add(u)};i(12,2,[0,7,1],2.2),i(1,9,[-7,1,3.5],6),i(.6,9,[7,1,1],3),i(10,.6,[0,1.5,-7],2.5),i(16,2.2,[0,-.6,9],.38),i(9,3,[2,-1,9],.06),e.forEach(([a,o,c,l])=>i(a,o,c,l));const s=new eo(n),r=s.fromScene(t,.03).texture;return s.dispose(),r}function fv(n,e,t,i,s=new W,r=.78){const a=new mr(new ii(60,60),{textureWidth:Math.round(e*.6),textureHeight:Math.round(t*.6),color:2763311,clipBias:.003});a.rotation.x=-Math.PI/2,a.position.set(s.x,i,s.z),n.add(a);const o=new Lt(new ii(60,60),new yt({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new Xe(Bc)},uDim:{value:r}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        varying vec2 vUv; uniform vec3 uColor; uniform float uDim;
        void main(){
          float d = length(vUv - 0.5) * 2.0;
          float a = mix(uDim, 1.0, smoothstep(0.02, 0.16, d));
          gl_FragColor = vec4(uColor, a);
        }`}));o.rotation.x=-Math.PI/2,o.position.set(s.x,i+.001,s.z),n.add(o)}const pv={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.55},uGrain:{value:.035}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime, uVignette, uGrain; varying vec2 vUv;
    float rand(vec2 co){ return fract(sin(dot(co, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 p = vUv - 0.5;
      float v = smoothstep(0.95, 0.25, length(p * vec2(1.0, 1.2)));
      c.rgb *= mix(1.0 - uVignette, 1.0, v);
      c.rgb += (rand(vUv * 1024.0 + fract(uTime)) - 0.5) * uGrain;
      gl_FragColor = c;
    }`};new Ic({color:13817306,metalness:1,roughness:.15,anisotropy:.45,clearcoat:.5,clearcoatRoughness:.18});const mv=2.12,ar=new Ic({color:15790837,metalness:1,roughness:.3,anisotropy:.8,anisotropyRotation:Math.PI/4,clearcoat:.6,clearcoatRoughness:.12,envMapIntensity:1});function gv(){const e=document.createElement("canvas");e.width=e.height=1024;const t=e.getContext("2d");t.fillStyle="#e6e6e6",t.fillRect(0,0,1024,1024);let i=7;const s=()=>(i=i*16807%2147483647)/2147483647;for(let a=2;a<1024;a+=1.5){const o=222+s()*33;t.strokeStyle=`rgb(${o},${o},${o})`,t.lineWidth=1+s()*1.5,t.beginPath(),t.arc(1024*.42,1024*.5,a,0,Math.PI*2),t.stroke()}const r=new Pd(e);return r.colorSpace=Tt,r.wrapS=r.wrapT=tr,r.repeat.set(1/1700,1/1700),r.offset.set(.5,.5),r.anisotropy=8,r}let Hs=null;function vv(){if(Hs)return Hs;const n=new rr().parse(Ro),[,,e,t]=Ji.split(" ").map(Number);return Hs=n.paths.flatMap(i=>rr.createShapes(i)).map(i=>{const s=i.getPoints().map(o=>new fe(o.x-e/2,t/2-o.y)),r=new Ri(s),a=s.reduce((o,c)=>o.add(c),new fe).divideScalar(s.length);return{shape:r,c:a}}).sort((i,s)=>i.c.x+i.c.y*.01-(s.c.x+s.c.y*.01)),Hs}function _v(n){const e=n.attributes.position,t=n.attributes.normal,i=new W,s=new W,r=new W;for(let a=0;a<e.count;a+=3){i.fromBufferAttribute(e,a),s.fromBufferAttribute(e,a+1),r.fromBufferAttribute(e,a+2);const o=s.sub(i).cross(r.sub(i)).normalize();if(Math.abs(o.z)>.999)for(let c=0;c<3;c++)t.setXYZ(a+c,0,0,Math.sign(o.z))}t.needsUpdate=!0}function xv(){const n=new qi,[,,,e]=Ji.split(" ").map(Number),t=mv/e,i=1/t,s=vv().map(({shape:r,c:a})=>{let o=new wo(r,{depth:.3*i,bevelEnabled:!0,bevelThickness:.035*i,bevelSize:.024*i,bevelSegments:5,curveSegments:1});o.translate(0,0,-.15*i),o=dv(o,Math.PI/6),_v(o),o.scale(t,t,t),a.multiplyScalar(t);const c=new Lt(o,ar);return c.userData.c=a,n.add(c),c});return n.userData.pieces=s,n}const or=n=>Math.min(1,Math.max(0,n)),no=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,yv=n=>1+2.2*Math.pow(n-1,3)+1.2*Math.pow(n-1,2),bv=[[-2.6,1.8,-2.2,.5],[-1.2,-2.4,1.6,-.6],[3.2,.6,-1.4,.8]];function Mv(n,e,t){if(n.userData.pieces.forEach((i,s)=>{const r=or((e-.2-s*.22)/1.7),a=yv(r),[o,c,l,u]=bv[s];i.position.set(o*(1-a),c*(1-a),l*(1-a)),i.rotation.set(u*.6*(1-a),-u*(1-a),u*.3*(1-a))}),t){const s=-.9+no(or((e-2.4)/1.5))*1.5+Math.sin(Math.max(0,e-3.9)*.3)*.12;t.environmentRotation.y=s,ar.envMapRotation.y=s}}function Sv(n){ar.envMap=zc(n,[[6,4,[-3.5,3,8],.85],[4,3,[4,-2,8],.2]]),ar.map=gv()}const wv=typeof window<"u"&&window.SB_CONFIG||{},jt=(n,e,t)=>wv[n]??(e||t),ft={BOOKING_URL:jt("BOOKING_URL",void 0,""),BOOKING_EMBED:jt("BOOKING_EMBED",null,!0),FORM_ENDPOINT:jt("FORM_ENDPOINT",void 0,""),FORM_MODE:jt("FORM_MODE",null,"auto"),CONTACT_EMAIL:jt("CONTACT_EMAIL",null,""),PHONE:jt("PHONE",null,"+1 772-677-9221"),COMMUNITY_URL:jt("COMMUNITY_URL",void 0,""),SHOW_PROPOSED:jt("SHOW_PROPOSED",null,!1),FORM_PHONE:jt("FORM_PHONE",null,!1),PORTRAIT_URL:jt("PORTRAIT_URL",null,""),MOCKUP_TOOL_URL:jt("MOCKUP_TOOL_URL",void 0,"../index.html")},Ev="1.0.0",gt=(n,e=!1)=>({value:n,approved:e}),kn=[{code:"CR",n:"01",id:"response",name:"Client Response",scope:"Lead capture, communication, CRM, booking and follow-up",job:"Answer, follow up and book every lead",problem:"Calls go to voicemail, texts sit unanswered and leads go cold before anyone follows up. Every missed inquiry is a job someone else books.",outcome:"Every call, text and form is answered in seconds and followed up until it books or closes. All of it is visible in one pipeline.",process:["Lead reaches out","Instant reply","Qualified","Booked","Followed up"],upgrades:"Extra phone lines or locations, bilingual receptionist, custom qualification flows"},{code:"GR",n:"02",id:"growth",name:"Growth",scope:"Advertising, lead generation, conversion and retention",job:"Create a steady flow of new demand",problem:"Work comes in waves. Referrals slow down, posting is inconsistent, and ad money disappears without a clear picture of what it brought back.",outcome:"Campaigns, landing pages and content that feed straight into Client Response, with reporting from ad to booked job to revenue.",process:["Campaign","Landing page","Inquiry","CRM","Report"],upgrades:"More ad platforms, more content volume, video production"},{code:"BB",n:"03",id:"build",name:"Brand & Build",scope:"Websites, branding, product design and digital experiences",job:"Look like the obvious choice",problem:"An outdated brand or a slow, confusing website makes good businesses look small. Visitors leave before they ever call.",outcome:"A clear brand and a fast, modern site that looks established and points every visitor to one next step, wired into Client Response from day one.",process:["Positioning","Structure","Design","Launch","Measure"],upgrades:"Extra pages, copywriting, photo and video shoots"},{code:"AO",n:"04",id:"ops",name:"AI & Operations",scope:"AI agents, workflows, dashboards and custom software",job:"Connect the tools and remove the busywork",problem:"Information lives in five apps, the team repeats the same manual steps every day, and the owner can’t see what is happening without asking.",outcome:"AI agents and automations that connect your tools and remove repeat work, plus a dashboard that shows the business at a glance.",process:["Map the process","Connect tools","Build the agent","Dashboard","SOPs"],upgrades:"More agents, more data sources, extra user seats"}],Hc=[{code:"CR-01",system:"CR",name:"AI receptionist",soldAs:"setup+managed",deliverables:"Answers calls and texts 24/7, qualifies, hands off hot leads",client:"Services, pricing rules, service area, FAQs",ongoing:"We tune scripts and review calls monthly"},{code:"CR-02",system:"CR",name:"Missed-call text back",soldAs:"setup+managed",deliverables:"Tracking number, instant text on every missed call",client:"Carrier or number access",ongoing:"We monitor delivery"},{code:"CR-03",system:"CR",name:"Follow-up sequences",soldAs:"setup+managed",deliverables:"Text and email follow-up until booked or closed, reminders, no-show recovery",client:"Approve tone and offers",ongoing:"We maintain and improve sequences"},{code:"CR-04",system:"CR",name:"Online booking",soldAs:"setup+managed",deliverables:"Calendar, booking rules, confirmations",client:"Calendar access, keeps availability current",ongoing:"We maintain the rules"},{code:"CR-05",system:"CR",name:"CRM and pipeline",soldAs:"setup+managed",deliverables:"Pipeline stages, lead records, owner alerts",client:"Marks jobs won, lost or completed",ongoing:"We maintain the pipeline and automations"},{code:"GR-01",system:"GR",name:"Meta ads management",soldAs:"managed",deliverables:"Campaign build, creative testing, weekly optimisation",client:"Ad account, ad budget, job photos",ongoing:"We run campaigns. Ad spend is billed to your own account"},{code:"GR-02",system:"GR",name:"Landing pages",soldAs:"setup+managed",deliverables:"Campaign pages wired into your CRM",client:"Offer, proof, approval",ongoing:"We host and test pages"},{code:"GR-03",system:"GR",name:"Social content",soldAs:"managed",deliverables:"A set number of posts a month",client:"Photos and video from jobs",ongoing:"We produce, you approve"},{code:"GR-04",system:"GR",name:"Reporting and attribution",soldAs:"managed",deliverables:"Tracking and a monthly report from lead to booked job to revenue",client:"Job outcomes in the CRM",ongoing:"We report and review monthly"},{code:"GR-05",system:"GR",name:"Retention",soldAs:"managed",deliverables:"Review requests, past-customer reactivation campaigns",client:"Customer list",ongoing:"We run campaigns"},{code:"BB-01",system:"BB",name:"Website",soldAs:"project",deliverables:"Strategy, design, build, launch, wired into Client Response",client:"Content, photos, one decision-maker",ongoing:"Optional care plan (BB-05)"},{code:"BB-02",system:"BB",name:"Brand kit",soldAs:"project",deliverables:"Logo, colour, type, templates, usage guide",client:"Story, references, feedback rounds",ongoing:"None"},{code:"BB-03",system:"BB",name:"Graphics and templates",soldAs:"project|add-on",deliverables:"Social, print and sales templates",client:"Brand assets",ongoing:"None"},{code:"BB-04",system:"BB",name:"3D mockups and motion",soldAs:"project",deliverables:"Device mockups, product shots, logo animation",client:"Screens, products, logo files",ongoing:"None"},{code:"BB-05",system:"BB",name:"Website care plan",soldAs:"managed",deliverables:"Hosting, updates, small edits, uptime checks",client:"Edit requests",ongoing:"We maintain the site"},{code:"AO-01",system:"AO",name:"Custom AI agent",soldAs:"setup+managed",deliverables:"One agent for one defined workflow",client:"A process walkthrough, tool access",ongoing:"We monitor and improve it"},{code:"AO-02",system:"AO",name:"Owner dashboard",soldAs:"setup+managed",deliverables:"KPIs from the CRM, ads and calls in one view",client:"Data access",ongoing:"We maintain data connections"},{code:"AO-03",system:"AO",name:"Integrations and automation",soldAs:"project",deliverables:"Connected tools, automated handoffs",client:"Tool access, admin contact",ongoing:"Optional monitoring"},{code:"AO-04",system:"AO",name:"SOPs and training",soldAs:"project",deliverables:"Documented processes, team walkthrough",client:"Time with the person who does the job",ongoing:"Optional updates"},{code:"AO-05",system:"AO",name:"Custom software",soldAs:"project",deliverables:"Portals, internal tools, client apps, scoped per build",client:"Requirements sign-off",ongoing:"Optional support retainer"}],an=[{id:"capture",name:"Capture",was:"Basic",outcome:"Every lead answered, followed up and booked",services:["CR-01","CR-02","CR-03","CR-04","CR-05"],addOns:["GR-05","AO-01","AO-02","BB-05"],implementation:gt(1500),management:gt(1200),term:gt("3-month minimum"),limits:gt(null),performance:!1},{id:"pipeline",name:"Pipeline",was:"Growth",outcome:"A steady flow of new leads, booked automatically",services:["CR-01","CR-02","CR-03","CR-04","CR-05","GR-01","GR-02","GR-03","GR-04"],addOns:["GR-05","AO-01","AO-02","BB-05"],implementation:gt(2500),management:gt(2e3),term:gt("3-month minimum"),limits:gt(null),performance:!0,featured:!0},{id:"command",name:"Command",was:"Full",outcome:"The whole business connected and visible in one dashboard",services:["CR-01","CR-02","CR-03","CR-04","CR-05","GR-01","GR-02","GR-03","GR-04","GR-05","AO-01","AO-02"],addOns:["BB-05","AO-03"],implementation:gt(4500),management:gt(3e3),term:gt("Month-to-month"),limits:gt(null),performance:!0}],Tv=[{code:"BB-01",name:"Website",note:"Pages, copy, integrations",from:gt(null)},{code:"BB-02",name:"Brand kit",note:"Logo, colour, type, templates",from:gt(null)},{code:"BB-03",name:"Graphics and templates",note:"Social, print, sales",from:gt(null)},{code:"BB-04",name:"3D mockups and motion",note:"Scenes, product shots, logo reveals",from:gt(null)},{code:"AO-01",name:"Custom AI agent",note:"One workflow, tools connected",from:gt(null)},{code:"AO-03",name:"Integrations and automation",note:"Tools and flows connected",from:gt(null)},{code:"AO-05",name:"Custom software",note:"Portals, internal tools, apps",from:gt(null)}],Av=[{step:"Fit call",note:"Problem, budget range, decision-maker"},{step:"Scoping",note:"Larger builds get a paid session, credited to the project"},{step:"Fixed quote",note:"Codes, deliverables, revision rounds, timeline"},{step:"Deposit",note:"50% to start, 50% at launch"},{step:"Build",note:"Review checkpoints agreed up front"},{step:"Launch and handoff",note:"Walkthrough, then the option to keep it running on Capture"}],Bl={summary:"On Pipeline and Command, swap the monthly fee for 10% of each new job we bring in, or a fee that matches your ad spend. You must be running marketing with us, and only completed, paid jobs count.",rules:[["Who it’s for","Pipeline or Command, with System-Based running your campaigns above a minimum monthly ad spend"],["Tracking","Leads come in through our tracking numbers, forms or booking. Other channels don’t count"],["Implementation","Charged in full"],["Monthly floor","A reduced fee that covers tools and phone costs, plus the performance fee"],["Choice","10% per qualifying job, or a fee matching monthly ad spend. Switchable at the end of the minimum term"],["What counts","A new customer who first contacted you through our channels, booked, and whose job was completed and invoiced"],["Attribution window","First contact within 30 days before the booking"],["Excluded","Existing customers, referrals, repeat work, channels we don’t run"],["Commission basis","10% of collected revenue on the first invoice, not quoted or booked value"],["Cancellations","Cancelled and no-show jobs aren’t billable. Refunds within 30 days are credited back"],["Reporting","You mark each job’s outcome and invoice in the CRM within 14 days"]]},zt=n=>Hc.find(e=>e.code===n),Vc=n=>kn.find(e=>e.code===n),Rv=n=>Hc.filter(e=>e.system===n);function Gc(n){const e=new Set(n);if(!e.size)return null;const t=[...e].filter(l=>zt(l).soldAs!=="project"),i=[...e].filter(l=>zt(l).soldAs==="project");let s=null;for(const l of an){const u=t.filter(m=>l.services.includes(m)).length,d=l.services.filter(m=>!e.has(m)).length,f=u*10-d;u&&(!s||f>s.score)&&(s={pkg:l,score:f,covered:u})}const r=s?.pkg??null,a=r?t.filter(l=>!r.services.includes(l)):t,o=r?r.services.filter(l=>!e.has(l)):[],c=!r||a.length>2;return{pkg:r,addOns:a,projects:i,unused:o,custom:c}}const Cv={CR:"Respond to customers, qualify inquiries, track conversations and keep follow-up moving.",GR:"Create new demand and see which campaigns bring in real opportunities.",BB:"Build the identity, website and digital experience customers trust.",AO:"Connect tools, reduce busywork and give your team a clearer view of the business."},Wc={capture:"For when inquiries and follow-ups are falling through the cracks.",pipeline:"For when you need more demand, and a way to convert and track it.",command:"For when you want connected visibility, agents and coordination across the operation."},Lv=[{q:"What’s the difference between a system and a package?",a:"The four systems are what we do: Client Response, Growth, Brand & Build, and AI & Operations. Packages (Capture, Pipeline, Command) are ready-made bundles of services from those systems. If none fits, we scope a custom proposal from the same services."},{q:"What am I paying for?",a:"Usually two parts. Implementation is a one-time fee to build and set up your system. Management is a monthly fee to run, monitor and improve it. Anything outside the agreed scope is quoted before it starts, and ad spend is paid from your own ad account. Exact figures are confirmed after a short scoping call."},{q:"Do I need all four systems?",a:"No. Most businesses start where work is slipping, often answering and following up on inquiries, and add more only when it makes sense. A website or brand project can also stand on its own."},{q:"Is the walkthrough on this page real?",a:"It’s an illustrative example with fictional businesses and numbers, built to show how the pieces connect. Real projects are in the Work section, and we only publish client results with their approval."},{q:"Can you work with the tools I already use?",a:"Often, yes. On the first call we look at your phone, calendar, CRM and website, then tell you what connects, what we’d replace and why. We confirm integrations during scoping rather than promising them up front."},{q:"What happens after I send my scope?",a:"We read what you shared and reply personally with a recommendation and the next step, usually a short fit call. Nothing is built or billed until you agree to a written scope."},{q:"Can I see work you’ve actually built?",a:"Yes. Every site under Live right now is a real business and a live site. Open it right on this page, on desktop or phone, or visit it directly."},{q:"Who will I be working with?",a:"Luke, directly, from the first call through launch. Behind him, each part of the work has an owner: vision, design, integration and growth. You always know who answers for what."}],Pv=""+new URL("hero-Dm8ubQaK.jpg",import.meta.url).href,$c=""+new URL("avatar-DCwWO_Wx.jpg",import.meta.url).href,Dv=""+new URL("community-4ahijgiB.jpg",import.meta.url).href,Iv=""+new URL("banner-Czc4Ndv6.jpg",import.meta.url).href,Uv=""+new URL("story-DyAi8OBV.jpg",import.meta.url).href,Nv=""+new URL("sections-L3fdrJTW.jpg",import.meta.url).href,Ov=""+new URL("pricing-BubkckJu.jpg",import.meta.url).href,Fv=""+new URL("mockup-tool-DejxXZm0.jpg",import.meta.url).href,kv=""+new URL("logo-reveal-DJRQPl5i.mp4",import.meta.url).href,Bv=[{published:!0,title:"System-Based 3D identity",client:"System-Based",type:"brand",status:"live",summary:"A chrome SB monogram, a cinematic logo reveal and a full asset kit.",about:"We traced the SB monogram to vector, extruded it into spun silver and built a studio that renders every brand asset from the same 3D scene: website hero, social posts, stories, banners and the logo reveal.",built:["3D SB logo in three interlocking pieces","Cinematic logo reveal for reels and the website hero","Website, community and social asset kit","A brand system covering colour, type and motion rules"],systems:["BB"],problem:"A new company with a strong name and a 2D logo, but no visual system to carry it across a website, social and sales material.",solution:["BB-02","BB-04"],technology:["Three.js","Vector tracing","Vite","Playwright + FFmpeg rendering"],process:["Traced the master SB artwork to a vector","Extruded it into three interlocking 3D pieces","Built a studio that renders every asset from one scene","Exported stills, the logo reveal and the website hero"],results:[],observed:"One brand system now drives the website hero, social assets and the logo reveal, all from the same 3D scene.",approved:!0,clientCase:!1,links:[],media:[{video:kv,poster:$c},{img:Pv},{img:Dv},{img:Uv},{img:Iv}]},{published:!0,title:"3D device mockup studio",client:"In-house tool",type:"ai",status:"demo",summary:"Drop in a screen recording and get a cinematic 3D phone video.",about:"A browser tool that puts any screen recording onto a 3D phone, with studio lighting, camera moves and video export. We use it to turn client websites, booking flows and AI receptionist demos into marketing videos.",built:["Real-time 3D phone with your video on screen","Lighting, camera and background controls","One-click System-Based black and silver look","Video recording in the browser"],systems:["BB","AO"],problem:"Turning screen recordings of websites and booking flows into marketing video took hours in editing tools.",solution:["BB-04","AO-05"],technology:["Vue","Three.js","MediaRecorder"],process:["Load a 3D phone model","Map the recording onto its screen","Add lighting, camera and export controls"],results:[],observed:"A screen recording becomes a lit, moving 3D phone video in minutes instead of hours.",approved:!0,clientCase:!1,links:[{label:"Open the tool",url:ft.MOCKUP_TOOL_URL}],media:[{img:Fv}]},{published:!1,title:"Services & pricing graphics",client:"System-Based",type:"brand",status:"live",summary:"The four systems and three packages as chrome 3D graphics.",about:"The system diagram and package stack used across the site and in sales decks. Each block is a system, and packages are stacks of them, so you can see what each one adds.",built:["Four-system diagram","Pricing stack graphic","Matching social versions"],systems:["BB"],solution:["BB-03","BB-04"],approved:!0,links:[],media:[{img:Nv},{img:Ov}]},{published:!0,title:"AI receptionist demo line",client:"Live demo",type:"demo",status:"soon",summary:"Call or text a real number and see how it answers, qualifies and books.",about:"A public demo of the Client Response System. Call or text the number and the AI receptionist answers like it would for your business, then books a test appointment.",built:["AI receptionist on a live phone number","Missed-call text back","Booking into a demo calendar"],systems:["CR"],solution:["CR-01","CR-02","CR-04"],approved:!0,links:[],media:[]},{published:!1,title:"Veterans Funeral Care",client:"Veterans Funeral Care",type:"site",status:"live",summary:"",about:"",built:[],systems:[],problem:"",solution:[],technology:[],process:[],results:[],approved:!1,links:[{label:"Visit site",url:""}],media:[]},{published:!1,title:"Wreck & Refine",client:"Wreck & Refine",type:"site",status:"live",summary:"",about:"",built:[],systems:[],problem:"",solution:[],technology:[],process:[],results:[],approved:!1,links:[{label:"Visit site",url:""}],media:[]},{published:!1,title:"Salvatore’s",client:"Salvatore’s",type:"site",status:"live",summary:"",about:"",built:[],systems:[],problem:"",solution:[],technology:[],process:[],results:[],approved:!1,links:[{label:"Visit site",url:""}],media:[]}],me=(n,e=document)=>e.querySelector(n),rt=(n,e=document)=>[...e.querySelectorAll(n)],Q=(n="")=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function wi(n){if(!n||!String(n).trim())return"";try{const e=new URL(String(n||""),location.href);return e.protocol==="https:"||e.protocol==="http:"?e.href:""}catch{return""}}const Pt=matchMedia("(prefers-reduced-motion: reduce)").matches,zv=matchMedia("(hover: hover) and (pointer: fine)").matches,Hv=n=>({get(e){try{return window[n].getItem(e)}catch{return null}},set(e,t){try{window[n].setItem(e,t)}catch{}}}),vr=Hv("sessionStorage"),si=(n,e="start")=>document.getElementById(n)?.scrollIntoView({behavior:Pt?"auto":"smooth",block:e}),zl=()=>(crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2)).slice(0,36);function Xc(n=""){const e=String(n).replace(/\D/g,"");if(e.length<10)return null;const t=e.length===10?"1"+e:e,i=t.length===11&&t[0]==="1"?`(${t.slice(1,4)}) ${t.slice(4,7)}-${t.slice(7)}`:String(n).trim();return{href:"+"+t,label:i}}const Vv=""+new URL("divine-logo-BrSPT9Op.webp",import.meta.url).href,Gv=""+new URL("wreck-wordmark-ByQ5nVxs.webp",import.meta.url).href,Wv=""+new URL("wreck-emblem-CDDHJJCb.webp",import.meta.url).href,$v=""+new URL("veterans-logo-YYCe4wRW.webp",import.meta.url).href,Xv=""+new URL("cayena-mark-C7YsI1QL.webp",import.meta.url).href,qv=""+new URL("divine-d0-B67-zVEG.webp",import.meta.url).href,Yv=""+new URL("divine-d1-BrbtMIo8.webp",import.meta.url).href,jv=""+new URL("divine-d2-BU-w49dA.webp",import.meta.url).href,Kv=""+new URL("divine-d3-qiLr94ds.webp",import.meta.url).href,Zv=""+new URL("divine-m0-CQCw9csa.webp",import.meta.url).href,Jv=""+new URL("divine-m1-C8xNECTn.webp",import.meta.url).href,Qv=""+new URL("wreck-d0-Cqps2PUd.webp",import.meta.url).href,e0=""+new URL("wreck-d1-BAA5HfCj.webp",import.meta.url).href,t0=""+new URL("wreck-d2-Cy4Qf1u_.webp",import.meta.url).href,n0=""+new URL("wreck-d3-D4yAf2pR.webp",import.meta.url).href,i0=""+new URL("wreck-m0-BGEhugVU.webp",import.meta.url).href,s0=""+new URL("wreck-m1-B-L_KI8o.webp",import.meta.url).href,r0=""+new URL("veterans-d0-DWbOsBWS.webp",import.meta.url).href,a0=""+new URL("veterans-d1-CUs15acC.webp",import.meta.url).href,o0=""+new URL("veterans-d2-DT0U_Z7I.webp",import.meta.url).href,l0=""+new URL("veterans-d3-mD_GXned.webp",import.meta.url).href,c0=""+new URL("veterans-m0-FbhpnP0T.webp",import.meta.url).href,u0=""+new URL("veterans-m1-S9HzKRSH.webp",import.meta.url).href,d0=""+new URL("cayena-d0-B8bp19D6.webp",import.meta.url).href,h0=""+new URL("cayena-d1-Dgllpaui.webp",import.meta.url).href,f0=""+new URL("cayena-d2-D91ueNmT.webp",import.meta.url).href,p0=""+new URL("cayena-d3-Cf-4FmtF.webp",import.meta.url).href,m0=""+new URL("cayena-m0-Dk6_isGp.webp",import.meta.url).href,g0=""+new URL("cayena-m1-BOb_U87_.webp",import.meta.url).href,v0=""+new URL("roc-logo-BhxeZJY2.webp",import.meta.url).href,_0=""+new URL("roc-d0-C4OF4iXl.webp",import.meta.url).href,x0=""+new URL("roc-d1-BVpEzzly.webp",import.meta.url).href,y0=""+new URL("roc-d2-BPDgWQ_v.webp",import.meta.url).href,b0=""+new URL("roc-d3-D_DZqgd_.webp",import.meta.url).href,M0=""+new URL("roc-a0-CJtNyfJS.webp",import.meta.url).href,S0=""+new URL("roc-a1-CnJVO1Nk.webp",import.meta.url).href,w0=""+new URL("roc-a2-BNvJtiRP.webp",import.meta.url).href,E0=""+new URL("roc-a3-CigTyxoi.webp",import.meta.url).href,T0=""+new URL("roc-m0-DjiCheQF.webp",import.meta.url).href,A0=""+new URL("roc-m1-dgvWeHX9.webp",import.meta.url).href,R0=""+new URL("roc-monument-designer-BUx5V2kB.html",import.meta.url).href,C0=""+new URL("guestnest-logo-DwBDd8gB.webp",import.meta.url).href,L0=""+new URL("guestnest-d0-LMc5uZwP.webp",import.meta.url).href,P0=""+new URL("guestnest-d1-DLDr-NV4.webp",import.meta.url).href,D0=""+new URL("guestnest-d2-CmetfcVf.webp",import.meta.url).href,I0=""+new URL("guestnest-d3-DvitkIqH.webp",import.meta.url).href,U0=""+new URL("guestnest-m0-Cntidv9v.webp",import.meta.url).href,N0=""+new URL("guestnest-m1-DfSMMQjx.webp",import.meta.url).href,O0=""+new URL("spartan-logo-K3pLMU0L.webp",import.meta.url).href,F0=""+new URL("literally-logo-CIOHP5ei.webp",import.meta.url).href,k0=""+new URL("faith-logo-BDSmLLW8.webp",import.meta.url).href,B0=""+new URL("lico-logo-D5d1VoU6.webp",import.meta.url).href,z0=""+new URL("veterans-website-Cr3uQCv8.html",import.meta.url).href,H0=""+new URL("lico-launch-lab-DSHar62a.html",import.meta.url).href,V0=""+new URL("spartan-d-DFjwRpmU.mp4",import.meta.url).href,G0=""+new URL("spartan-m-DfIlO2TL.mp4",import.meta.url).href,W0=""+new URL("spartan-d-D4XNVNSf.webp",import.meta.url).href,$0=""+new URL("spartan-m-D6xM5Gyr.webp",import.meta.url).href,X0=""+new URL("divine-d-CFIb0eel.mp4",import.meta.url).href,q0=""+new URL("divine-m-Byj_MYkq.mp4",import.meta.url).href,Y0=""+new URL("divine-d-jTacTRs4.webp",import.meta.url).href,j0=""+new URL("divine-m-Bv7r9zQQ.webp",import.meta.url).href,K0=""+new URL("wreck-d-CgGn8bcn.mp4",import.meta.url).href,Z0=""+new URL("wreck-m-CZ_UyTaA.mp4",import.meta.url).href,J0=""+new URL("wreck-d-iSdK0ZDc.webp",import.meta.url).href,Q0=""+new URL("wreck-m-DShLkCkc.webp",import.meta.url).href,e_=""+new URL("literally-d-Dv7wne71.mp4",import.meta.url).href,t_=""+new URL("literally-m-DXEn3NPx.mp4",import.meta.url).href,n_=""+new URL("literally-d-DOx1OeeK.webp",import.meta.url).href,i_=""+new URL("literally-m-DXNbbD6E.webp",import.meta.url).href,s_=""+new URL("faith-d-BlVbkh67.mp4",import.meta.url).href,r_=""+new URL("faith-m-Do2m7t_N.mp4",import.meta.url).href,a_=""+new URL("faith-d-Bwk6Yp5O.webp",import.meta.url).href,o_=""+new URL("faith-m-BiDfUhV0.webp",import.meta.url).href,l_=""+new URL("cayena-d-BZfau3F_.mp4",import.meta.url).href,c_=""+new URL("cayena-m-rqBzSEqd.mp4",import.meta.url).href,u_=""+new URL("cayena-d-jlm2AwTr.webp",import.meta.url).href,d_=""+new URL("cayena-m-h971_3YB.webp",import.meta.url).href,h_=""+new URL("guestnest-d-6uFA2RVj.mp4",import.meta.url).href,f_=""+new URL("guestnest-m-CR8H3mLh.mp4",import.meta.url).href,p_=""+new URL("guestnest-d-ATTSYpNl.webp",import.meta.url).href,m_=""+new URL("guestnest-m-DjciRBO5.webp",import.meta.url).href,Yn=(n,e,t,i)=>({d:n,m:e,dPoster:t,mPoster:i}),qc=[{id:"spartan",published:!0,stage:"built",status:"Live",name:"Spartan Mobile Detailing",place:"Gainesville, FL",industry:"Mobile detailing: cars, RVs, boats & aircraft",summary:"A 33-page website built around a cinematic film of real Spartan jobs, with a quote form that saves the lead the moment they give their details.",built:["Home film of real Spartan jobs that resolves into the logo and a quote form","33 pages: 11 services, 15 city pages and the hubs around them","Quote forms that save the lead at step one, then finish the quote","Vehicle picker: cars, RVs, boats, aircraft and fleet each get their own path","Local SEO on every page: titles, schema, map and Google reviews"],systems:["BB","CR"],theme:{bg:"#05080d",ink:"#eef4fa",accent:"#1ea7ff",light:!1},logo:{src:O0},url:"https://spartandetailingfl.com/",walk:Yn(V0,G0,W0,$0),links:[{label:"Visit the live site",url:"https://spartandetailingfl.com/"}],scenario:"response"},{id:"divine",published:!0,stage:"built",status:"Live",name:"Divine Detailing",place:"Stuart, FL",industry:"Mobile yacht & luxury auto detailing",summary:"An estimate-first website, AI responses and Meta ads, all feeding one pipeline the owner can see.",built:["Brand and estimate-first website","Intake that turns every request into a customer record","AI processes: a custom response to each inquiry","Meta ad campaigns and content","Owner notifications when anything changes"],systems:["CR","GR","BB","AO"],theme:{bg:"#07090c",ink:"#eef0f3",accent:"#d4932a",light:!1},logo:{src:Vv},views:[{img:qv,cap:"The first screen sells the result and asks for the estimate"},{img:Yv,cap:"Services, each with its own path to a quote"},{img:jv,cap:"Intake: the boat, the location and the job, in one short form"},{img:Kv,cap:"Real before-and-after work, no stock photos"}],phone:[{img:Zv,cap:"Every service, one tap from a quote"},{img:Jv,cap:"Owner-led, and the site says so"}],results:{title:"Meta ads",period:"Oct 20 – Nov 20, 2026",source:"Divine Detailing ad account, GoHighLevel Ad Manager",kpis:[{label:"Impressions",value:29120,format:"k"},{label:"Clicks",value:685},{label:"Facebook leads",value:26},{label:"Cost per lead",value:35.8,format:"usd"},{label:"Avg. cost per click",value:1.36,format:"usd"}],series:[{label:"Impressions",points:[6200,6700,5900,7200,3120]},{label:"Clicks",points:[182,144,151,127,81]},{label:"Leads",points:[7,6,5,3,5]}]},url:"https://divinedetailingestimate.com/",walk:Yn(X0,q0,Y0,j0),links:[{label:"Visit the live site",url:"https://divinedetailingestimate.com/"}],scenario:"response"},{id:"wreck",published:!0,stage:"built",status:"Live",name:"Wreck & Refine",place:"Rochester, NY",industry:"Landscaping, cleanups & snow removal",summary:"A website that books estimates, answers every lead and keeps the jobs, customers and seasons organised.",built:["Website with an estimate request built in","Lead response the moment a request comes in","Custom notifications for the owner and crew","Customer database","Operations: seasonal services and snow-route sign-ups"],systems:["CR","BB","AO"],theme:{bg:"#0a0b0a",ink:"#f2f2ee",accent:"#5fd03f",light:!1},emblem:{src:Wv},logo:{src:Gv,wide:!0},views:[{img:Qv,cap:"A bold first screen with the estimate one tap away"},{img:e0,cap:"Wrecked, then refined: real before-and-after projects"},{img:t0,cap:"Every service, including the winter snow route"},{img:n0,cap:"Straight answers that pre-qualify the job"}],phone:[{img:i0,cap:"Built for the phone first"},{img:s0,cap:"Before and after, swipe by swipe"}],url:"https://wreckandrefinelandscaping.com/",walk:Yn(K0,Z0,J0,Q0),links:[{label:"Visit the live site",url:"https://wreckandrefinelandscaping.com/estimate"}],scenario:"ops"},{id:"literally",published:!0,stage:"built",status:"Live",name:"Literally Painting",place:"Melbourne & Palm Bay, FL",industry:"Interior & exterior painting",summary:"A painting website that puts the estimate form on the first screen and lets real before-and-after interiors do the selling.",built:["Website with the estimate form on the first screen","Drag-to-compare before-and-after projects","Estimate requests straight into GoHighLevel"],systems:["BB","CR"],theme:{bg:"#04050b",ink:"#eef0ff",accent:"#6b5cff",light:!1},logo:{src:F0},url:"https://literallypainting.com/",walk:Yn(e_,t_,n_,i_),links:[{label:"Visit the live site",url:"https://literallypainting.com/"}],scenario:"response"},{id:"veterans",published:!0,stage:"built",status:"Live",name:"Veterans Funeral Care",place:"Clearwater, FL",industry:"Funeral home & cremation",summary:"A calm, respectful website with published prices, a guided intake and the integrations behind it.",built:["Website design","Guided intake: three questions to the right next step","Published pricing families can read on their own","Integrations behind the intake"],systems:["CR","BB"],theme:{bg:"#ffffff",ink:"#0e2b58",accent:"#c8102e",light:!0},logo:{src:$v,wide:!0},views:[{img:r0,cap:"Veterans at the heart of the first screen"},{img:a0,cap:"Clear, published prices for every plan"},{img:o0,cap:"Intake: three questions to the right next step"},{img:l0,cap:"Plan ahead, without pressure"}],phone:[{img:c0,cap:"Calm and readable on any phone"},{img:u0,cap:"Military honors, explained plainly"}],demo:{title:"Veterans Funeral Care website",src:z0,note:"The full website, running here as a working copy."},links:[],scenario:"brand"},{id:"roc",published:!0,stage:"built",status:"Website + software",name:"ROC Memorials & Monuments",place:"Hilton, NY",industry:"Custom monuments & memorials",summary:"A full website and a monument designer: families design the stone themselves, and ROC gets a production-ready proof.",built:["Full website: memorial types, design collection, granite and artwork libraries","Cemetery check: the rules for each cemetery before anyone designs","ROC Monument Designer: shape, granite, size, lettering, art and the back of the stone","Proof PDF and design summary, built for the production handoff","Staff view: production checks, supplier sheets and work-order routing","Ready to send each design into the GoHighLevel pipeline as a deal"],systems:["BB","CR","AO"],theme:{bg:"#f5f2ee",ink:"#231f20",accent:"#2f5d46",light:!0},logo:{src:v0,wide:!0},views:[{img:_0,cap:"Made to remember someone, at the Hilton showroom"},{img:x0,cap:"Every kind of memorial, with real ROC work"},{img:y0,cap:"The details are what make it theirs"},{img:b0,cap:"Cemetery check before anyone falls in love with a stone"}],app:{label:"Designer",host:"ROC Monument Designer",views:[{img:M0,cap:"Start from a design or the kind of memorial"},{img:S0,cap:"Real granite colours, rendered on the stone"},{img:w0,cap:"Names, dates and lettering, laid out live"},{img:E0,cap:"Review: production checks and a sample estimate"}]},phone:[{img:T0,cap:"Call, design or visit, from any phone"},{img:A0,cap:"The designer works on a phone too"}],demo:{title:"ROC Monument Designer",src:R0,note:"A working copy. Nothing you enter is sent to ROC or saved."},links:[],scenario:"brand"},{id:"guestnest",published:!0,stage:"built",status:"Live",name:"My Guest Nest",place:"Florida's Treasure Coast",industry:"Concierge · Co-host · Home watch",summary:"A new brand and website for a local concierge, co-hosting and home-watch company, with a path for owners and one for guests.",built:["Brand and logo","Website with separate paths for property owners and vacation guests","Co-hosting, home watch and concierge, each with a clear next step","Concierge setups guests can choose before they arrive","Service-area check before an owner signs up"],systems:["BB","CR"],theme:{bg:"#ffffff",ink:"#12304d",accent:"#c9a35a",light:!0},logo:{src:C0},views:[{img:L0,cap:"A trusted local hand, with a home-watch report up front"},{img:P0,cap:"Owners and guests each get their own path"},{img:D0,cap:"Co-hosting, home watch and concierge, explained simply"},{img:I0,cap:"Concierge setups guests can pick before they arrive"}],phone:[{img:U0,cap:"Built for owners checking in from anywhere"},{img:N0,cap:"Photos and updates with every visit"}],url:"https://machoneautomotive.us/",walk:Yn(h_,f_,p_,m_),links:[{label:"Visit the live site",url:"https://machoneautomotive.us/"}],scenario:"brand"},{id:"cayena",published:!0,stage:"built",status:"Live · opening soon",name:"Cayena Food Garden",place:"Eau Gallie Arts District, Melbourne, FL",industry:"Restaurant",summary:"A restaurant opening in the Eau Gallie Arts District: the brand, the coming-soon site and the reservations behind it.",built:["Brand and logo","Coming-soon website that builds the guest list","Reservations and guest intake","Business operations, ready for opening day"],systems:["BB","CR","AO"],theme:{bg:"#0d0b08",ink:"#f6efe2",accent:"#d8b45a",light:!1},logo:{src:Xv,mask:!0},views:[{img:d0,cap:"A new table is coming to Eau Gallie"},{img:h0,cap:"Built for the district and the people in it"},{img:f0,cap:"Guest intake: what would bring you in?"},{img:p0,cap:"Cayena is taking root"}],phone:[{img:m0,cap:"The same experience on a phone"},{img:g0,cap:"Get your seat: the guest list in a few taps"}],url:"https://www.cayenafoodgarden.com/home",walk:Yn(l_,c_,u_,d_),links:[{label:"Visit the live site",url:"https://www.cayenafoodgarden.com/home"}],scenario:"brand"},{id:"faith",published:!0,stage:"built",status:"Live · Drop 01",name:"Faith Found",place:"",industry:"Faith apparel brand",summary:"A faith apparel brand taken from product to launch: the pieces, the brand, the store and the countdown to the first drop.",built:["Product development on the real pieces","Brand: Mind · Body · Spirit","Store and drop countdown","Early-access list and the operations behind the drop"],systems:["BB","CR","AO"],theme:{bg:"#0e0c10",ink:"#f3eee6",accent:"#c9a56a",light:!1},wordmark:{top:"Faith Found",sub:"Mind · Body · Spirit"},logo:{src:k0,wide:!0},url:"https://faithfound.us/",walk:Yn(s_,r_,a_,o_),links:[{label:"Visit the live site",url:"https://faithfound.us/"}]},{id:"lico",published:!0,stage:"building",status:"Launch Lab · Drop 001",name:"Lock In or Clock Out",place:"",industry:"Training apparel brand",summary:"A training-wear brand in its launch lab: the customer route, the shirt, a test store, the numbers that decide each step and a dated plan to open Drop 001.",built:["Brand rule and three brand directions","60 shirt concepts on mockups","Test store to click through before any inventory","Launch numbers and a dated plan for Drop 001"],systems:["BB","AO"],theme:{bg:"#0b0b0a",ink:"#f1ede4",accent:"#e8672a",light:!1},wordmark:{top:"Lock In or Clock Out",sub:"Launch Lab"},logo:{src:B0},demo:{title:"LICO Launch Lab",src:H0,note:"The working plan for Drop 001. Names, prices and dates are working assumptions."},links:[]},{id:"hunters",published:!1,stage:"building",status:"Live build",name:"Hunters Marine Detailing",place:"",industry:"Marine detailing",summary:"A live build: follow the pitch as it is designed, from first concept to launch.",built:["Pitch concept","Website preview"],systems:["BB"],theme:{bg:"#06101a",ink:"#eef3f7",accent:"#4fb0d8",light:!1},wordmark:{top:"Hunters Marine",sub:"Live build"},links:[]}],ra=qc.filter(n=>n.published),Vs=n=>qc.find(e=>e.id===n),Yc="sb-scope-v2",g_=()=>({selectedProblemId:null,scenarioId:"response",recommendedSystem:null,recommendedPackageId:null,acceptedPackageId:null,selectedServiceIds:[],selectedProjectIds:[],customScope:!1,currentStoryBeat:0,communityInterest:!1,communityEntryPoint:null,journeySource:null});let Un=g_();try{const n=JSON.parse(vr.get(Yc)||"null");n&&typeof n=="object"&&(Un={...Un,...n})}catch{}const io=new Set,Wt=()=>Un;function Sn(n){Un={...Un,...n};const e={...Un};delete e.currentStoryBeat,vr.set(Yc,JSON.stringify(e)),io.forEach(t=>t(Un))}const _r=n=>(io.add(n),()=>io.delete(n));function jc(n){const e=new Set(Un.selectedServiceIds);return e.has(n)?e.delete(n):e.add(n),Sn({selectedServiceIds:[...e]}),e.has(n)}const lr=new Set;function pt(n,e={},{once:t=!1}={}){const i=n+JSON.stringify(e);if(!(t&&lr.has(i))){lr.add(i);try{window.dataLayer?.push({event:n,...e}),window.gtag?.("event",n,e),window.fbq?.("trackCustom",n,e)}catch{}}}function v_(n){if(!lr.has("lead:"+n)){lr.add("lead:"+n);try{window.fbq?.("track","Lead"),window.gtag?.("event","generate_lead")}catch{}}}const __=n=>kn.find(e=>e.code===n)?.name||n,Gs=n=>`--c-bg:${n.theme.bg};--c-ink:${n.theme.ink};--c-accent:${n.theme.accent}`,Ws=n=>!!(n.views&&n.views.length),$s=n=>{try{return new URL(n).host.replace(/^www\./,"")}catch{return""}};function yi(n,{big:e=!1}={}){if(n.logo?.mask)return`<span class="lg lg-mask${e?" big":""}" role="img" aria-label="${Q(n.name)} logo" style="--lg:url('${n.logo.src}')"></span>`;if(n.logo)return`<span class="lg${n.logo.wide?" wide":""}${e?" big":""}${n.theme.light?" on-light":""}" style="--lg:url('${n.logo.src}')"><img src="${n.logo.src}" alt="${Q(n.name)} logo" decoding="async" /></span>`;const t=n.wordmark||{top:n.name,sub:""};return`<span class="lg lg-word${e?" big":""}" role="img" aria-label="${Q(n.name)}"><b>${Q(t.top)}</b>${t.sub?`<small>${Q(t.sub)}</small>`:""}</span>`}function so(n,e){return e==="k"?(n/1e3).toFixed(1).replace(/\.0$/,"")+"K":e==="usd"?"$"+n.toFixed(2):Math.round(n).toLocaleString("en-US")}function x_(n,e=220,t=54){const i=Math.max(...n),s=Math.min(0,...n),r=e/(n.length-1),a=n.map((l,u)=>[u*r,t-4-(l-s)/(i-s||1)*(t-10)]);let o=`M${a[0][0]},${a[0][1]}`;for(let l=1;l<a.length;l++){const[u,d]=a[l-1],[f,m]=a[l],g=(u+f)/2;o+=` C${g},${d} ${g},${m} ${f},${m}`}const c=`${o} L${e},${t} L0,${t} Z`;return`<svg viewBox="0 0 ${e} ${t}" preserveAspectRatio="none" aria-hidden="true"><path class="sp-area" d="${c}"/><path class="sp-line" pathLength="1" d="${o}"/>${a.map(([l,u])=>`<circle cx="${l}" cy="${u}" r="2.6"/>`).join("")}</svg>`}function y_(n){return n?`<div class="res">
    <div class="res-head"><span class="res-live"><i></i>${Q(n.title)}</span><span>${Q(n.period)}</span></div>
    <div class="res-kpis">${n.kpis.map(e=>`<div><strong data-count="${e.value}" data-format="${e.format||""}">${so(e.value,e.format)}</strong><em>${Q(e.label)}</em></div>`).join("")}</div>
    <div class="res-sparks">${(n.series||[]).map(e=>`<figure><figcaption>${Q(e.label)} · weekly</figcaption>${x_(e.points)}</figure>`).join("")}</div>
    <p class="res-src">Source: ${Q(n.source)}. Real numbers, not projections.</p>
  </div>`:""}function b_(){const n=C=>{const U=rt("video[data-autoplay]",C);if(Pt)return U.forEach(se=>se.removeAttribute("autoplay"));if(!("IntersectionObserver"in window))return U.forEach(se=>se.play().catch(()=>{}));const G=new IntersectionObserver(se=>se.forEach(E=>{const k=E.target;E.isIntersecting?(!k.src&&k.dataset.src&&(k.src=k.dataset.src),k.play().catch(()=>{})):k.pause()}),{rootMargin:"120px 0px",threshold:.15});U.forEach(se=>G.observe(se))},e=(C,U,G="")=>`<video class="${G}" data-autoplay data-src="${U==="m"?C.walk.m:C.walk.d}" poster="${U==="m"?C.walk.mPoster:C.walk.dPoster}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>`,t=ra.filter(C=>C.url&&C.walk),i=me("#live-grid");i&&(i.innerHTML=t.map(C=>`<article class="live-card${C.theme.light?" light":""}" id="proj-${C.id}" style="${Gs(C)}">
      <button type="button" class="live-shot" data-live="${C.id}" aria-label="Open ${Q(C.name)} live on this page">
        <span class="live-browser"><span class="proj-chrome"><i></i><i></i><i></i><em>${Q($s(C.url))}</em></span>${e(C,"d")}</span>
        <span class="live-phone">${e(C,"m")}</span>
        <span class="live-badge"><i></i>Live</span>
      </button>
      <div class="live-info">
        <span class="live-logo">${yi(C)}</span>
        <div class="proj-meta"><span>${Q(C.industry)}${C.place?" · "+Q(C.place):""}</span></div>
        <h3>${Q(C.name)}</h3>
        <p>${Q(C.summary)}</p>
        <div class="proj-actions">
          <button type="button" class="btn primary sm" data-live="${C.id}">Open it live</button>
          ${Ws(C)?`<button type="button" class="btn sm" data-film="${C.id}">Watch the build</button>`:""}
          <a class="link" href="${Q(wi(C.url))}" target="_blank" rel="noopener">${Q($s(C.url))} ↗</a>
        </div>
      </div>
    </article>`).join(""),n(i));const s=me("#film");let r=[],a=3,o=null,c=[],l=0,u=!1,d=0,f=0,m=-1,g=null;const v=C=>[{type:"logo",name:"Logo"},{type:"screen",name:"Website",views:C.views,host:$s(C.links?.[0]?.url||"")},C.app&&{type:"screen",name:C.app.label,views:C.app.views,host:C.app.host},{type:"phone",name:"Mobile",views:C.phone},{type:"system",name:"System"}].filter(Boolean);function p(C){const U=[];r.forEach((se,E)=>{se.type==="logo"&&U.push({ch:E,i:0,dur:C.emblem?4.2:3.4}),se.type==="screen"&&se.views.forEach((k,H)=>U.push({ch:E,i:H,dur:3})),se.type==="phone"&&se.views.forEach((k,H)=>U.push({ch:E,i:H,dur:3.2})),se.type==="system"&&U.push({ch:E,i:0,dur:1/0})});let G=0;return U.forEach(se=>{se.at=G,G+=se.dur}),U}const h=C=>c.find(U=>U.ch===C).at,D=C=>{const U=c.filter(se=>se.ch===C),G=U[U.length-1];return G.at+G.dur},y=C=>C.map((U,G)=>`<img data-v="${G}" src="${U.img}" alt="${Q(U.cap)}" decoding="async" />`).join("");function x(C,U,G,se){return U.type==="logo"?`<section class="fs fs-logo" data-ch="${G}" aria-hidden="true">
        <div class="fl-glow"></div><div class="fl-flare"></div>
        ${C.emblem?`<img class="fl-emblem" src="${C.emblem.src}" alt="" />`:""}
        <div class="fl-logo">${yi(C,{big:!0})}<span class="fl-sheen" style="--lg:url('${C.logo?.src||""}')"></span></div>
        <div class="fl-meta"><span>${Q(C.industry)}</span>${C.place?`<span>${Q(C.place)}</span>`:""}<span>Built by System-Based</span></div>
      </section>`:U.type==="screen"?`<section class="fs fs-web" data-ch="${G}" aria-hidden="true">
        <div class="fw-cam" data-pose="in">
          <div class="fw-browser">
            <div class="fw-chrome"><i></i><i></i><i></i><em>${Q(U.host||C.name)}</em></div>
            <div class="fw-screen">${y(U.views)}</div>
          </div>
        </div>
        <p class="fs-cap" aria-live="off"></p>
      </section>`:U.type==="phone"?`<section class="fs fs-phone" data-ch="${G}" aria-hidden="true">
        <div class="fp-cam" data-pose="in">
          <div class="fp-phone"><span class="fp-island"></span><div class="fp-screen">${y(U.views)}</div></div>
        </div>
        <div class="fp-side">${yi(C)}<p class="fs-cap"></p></div>
      </section>`:`<section class="fs fs-system" data-ch="${G}" aria-hidden="true">
        <div class="fsys">
          <div class="fsys-copy">
            <div class="fsys-logo">${yi(C)}</div>
            <h3>${Q(C.summary)}</h3>
            <ol class="fsys-built">${C.built.map((E,k)=>`<li style="--d:${k}"><span>${String(k+1).padStart(2,"0")}</span>${Q(E)}</li>`).join("")}</ol>
            <div class="sys-chips">${C.systems.map(E=>`<span>${Q(__(E))}</span>`).join("<i>+</i>")}</div>
          </div>
          <div class="fsys-side">
            ${C.results?y_(C.results):`<div class="res res-none"><div class="res-head"><span class="res-live"><i></i>${Q(C.status)}</span></div><p>Results are added here once they are measured in the client's own accounts. No estimates, no projections.</p></div>`}
            <div class="fsys-cta">
              ${C.demo?`<button type="button" class="btn primary" data-demo="${C.id}">Try the ${Q(C.demo.title)}</button>`:""}
              ${se.map(E=>`<a class="btn" href="${Q(wi(E.url))}" target="_blank" rel="noopener">${Q(E.label)} ↗</a>`).join("")}
              ${C.scenario?`<button type="button" class="btn" data-film-how="${C.scenario}">See how the system works</button>`:""}
              <button type="button" class="btn${C.demo?"":" primary"}" data-book data-from="film-${C.id}">Start a project like this</button>
            </div>
          </div>
        </div>
      </section>`}function I(C){s.className="film"+(C.theme.light?" light":"")+(Pt?" reduced":""),s.setAttribute("style",Gs(C)),me("#film-label").textContent=C.name;const U=(C.links||[]).filter(E=>wi(E.url));me("#film-stage").innerHTML=r.map((E,k)=>x(C,E,k,U)).join(""),me("#film-chapters").innerHTML=r.map((E,k)=>`<button type="button" data-ch="${k}" aria-label="${Q(E.name)}"><span class="fc-bar"><i></i></span><span class="fc-n">${Q(E.name)}</span></button>`).join("");const G=ra.filter(Ws),se=G.findIndex(E=>E.id===C.id);me("#film-prev").dataset.go=G[(se-1+G.length)%G.length].id,me("#film-next").dataset.go=G[(se+1)%G.length].id,me("#film-next").querySelector("em").textContent=Vs(me("#film-next").dataset.go).name}function P(C){rt("[data-count]",C).forEach(U=>{const G=+U.dataset.count,se=U.dataset.format;if(Pt)return U.textContent=so(G,se);const E=performance.now(),k=H=>{const $=Math.min(1,(H-E)/1400),Y=1-Math.pow(1-$,3);U.textContent=so(se==="usd"?G*Y:Math.round(G*Y),se),$<1&&requestAnimationFrame(k)};requestAnimationFrame(k)})}function N(C){const U=c.findIndex((H,$)=>l>=H.at&&($===c.length-1||l<c[$+1].at)),G=c[Math.max(0,U)];if(rt("#film-chapters [data-ch]").forEach(H=>{const $=+H.dataset.ch,Y=h($),F=D($),A=$===a?G.ch===a?1:0:Math.max(0,Math.min(1,(l-Y)/(F-Y)));H.querySelector("i").style.transform=`scaleX(${A})`,H.classList.toggle("on",$===G.ch),H.setAttribute("aria-current",$===G.ch?"step":"false")}),Math.max(0,U)===m&&!C)return;const se=c[m];m=Math.max(0,U),s.dataset.ch=G.ch,rt(".fs",s).forEach(H=>{const $=+H.dataset.ch===G.ch;H.classList.toggle("on",$),H.setAttribute("aria-hidden",!$)});const E=me(`.fs[data-ch="${G.ch}"]`,s),k=r[G.ch].type;if(k==="logo"&&(!se||se.ch!==G.ch)&&(E.classList.remove("play"),E.offsetWidth,E.classList.add("play")),k==="screen"||k==="phone"){const H=r[G.ch].views;rt("[data-v]",E).forEach($=>$.classList.toggle("on",+$.dataset.v===G.i)),me(k==="screen"?".fw-cam":".fp-cam",E).dataset.pose=String(G.i),rt(".fs-cap",E).forEach($=>$.textContent=H[G.i].cap),me("#film-live").textContent=`${o.name}, ${r[G.ch].name}: ${H[G.i].cap}`}else me("#film-live").textContent=`${o.name}, ${r[G.ch].name}`;k==="system"&&(!se||se.ch!==G.ch)&&(E.classList.remove("play"),E.offsetWidth,E.classList.add("play"),P(E),pt("sb_film_completed",{client:o.id},{once:!0})),s.classList.toggle("bars",k==="logo")}function O(C){if(f=0,!(!u||s.hidden)){if(l+=Math.max(0,Math.min(.1,(C-d)/1e3)),d=C,N(),c[m]?.ch===a)return b(!1,!0);f=requestAnimationFrame(O)}}function b(C,U){u=C;const G=me("#film-pause");G.setAttribute("aria-pressed",!C),G.setAttribute("aria-label",C?"Pause":U?"Replay":"Play"),G.dataset.state=C?"playing":U?"ended":"paused",C&&!f&&(d=performance.now(),f=requestAnimationFrame(O))}function w(C){l=h(C)+.001,N(!0),b(C!==a,C===a)}function B(C){if(C.key==="Escape")return ee();if(C.key===" "&&C.target===s)return C.preventDefault(),b(!u);if(C.key!=="Tab")return;const U=rt("button, a[href]",s).filter(E=>E.offsetParent!==null);if(!U.length)return;const G=U[0],se=U[U.length-1];C.shiftKey&&document.activeElement===G?(C.preventDefault(),se.focus()):!C.shiftKey&&document.activeElement===se&&(C.preventDefault(),G.focus())}function V(C,U){const G=Vs(C);!G||!Ws(G)||(s.hidden&&(g=U||document.activeElement),o=G,r=v(G),a=r.length-1,c=p(G),l=0,m=-1,I(G),s.hidden=!1,document.documentElement.classList.add("film-open"),requestAnimationFrame(()=>s.classList.add("in")),N(!0),b(!0),me("#film-close").focus({preventScroll:!0}),pt("sb_film_opened",{client:G.id}))}function ee(){s.hidden||(b(!1),s.classList.remove("in"),s.hidden=!0,document.documentElement.classList.remove("film-open"),g?.focus?.({preventScroll:!0}))}s.addEventListener("keydown",B),s.addEventListener("click",C=>{const U=C.target;if(U.closest("#film-close"))return ee();if(U.closest("#film-pause"))return me("#film-pause").dataset.state==="ended"?w(0):b(!u);const G=U.closest("#film-chapters [data-ch]");if(G)return w(+G.dataset.ch);const se=U.closest("[data-go]");if(se)return V(se.dataset.go);const E=U.closest("[data-film-how]");if(E)return ee(),Sn({scenarioId:E.dataset.filmHow,journeySource:"film"}),si("how");U.closest("[data-book]")&&ee()}),document.addEventListener("visibilitychange",()=>{document.hidden&&u&&b(!1)}),document.addEventListener("click",C=>{const U=C.target.closest("[data-film]");if(U)return V(U.dataset.film,U)});const ne=ra.filter(C=>C.demo),re=C=>{const U=(C.app||C).views?.[0]?.img||C.walk?.dPoster;return U?`<img src="${U}" alt="" loading="lazy" decoding="async" />`:`<span class="demo-poster">${yi(C,{big:!0})}</span>`};me("#demo-grid").innerHTML=ne.map(C=>`<article class="demo-card${C.theme.light?" light":""}" style="${Gs(C)}">
      <button type="button" class="demo-shot" data-demo="${C.id}" aria-label="Launch the ${Q(C.demo.title)}">
        ${re(C)}
        <span class="demo-live"><i></i>Live software</span>
      </button>
      <div class="demo-info">
        ${C.logo?`<span class="demo-logo">${yi(C)}</span>`:""}
        <h3>${Q(C.demo.title)}</h3>
        <p>Built for ${Q(C.name)}. ${Q(C.demo.note)}</p>
        <div class="proj-actions">
          <button type="button" class="btn primary" data-demo="${C.id}">Launch the demo</button>
          ${Ws(C)?`<button type="button" class="link" data-film="${C.id}">Watch the build →</button>`:""}
        </div>
      </div>
    </article>`).join("")+'<button type="button" class="work-card next demo-next" data-book data-from="demos"><span class="eyebrow">Custom software</span><strong>Need a tool like this for your business?</strong><span class="link">Talk to us →</span></button>';const ie=rt(".live-logo, .demo-logo, .demo-poster");if(Pt||!("IntersectionObserver"in window))ie.forEach(C=>C.classList.add("lit"));else{const C=new IntersectionObserver(U=>U.forEach(G=>{G.isIntersecting&&(G.target.classList.add("lit"),C.unobserve(G.target))}),{threshold:.35});ie.forEach(U=>C.observe(U))}const te=me("#demo"),R=me("#demo-iframe"),oe=R.getAttribute("sandbox"),he="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals allow-downloads";let ve=null,Ee=0;const Fe={},q=C=>{te.dataset.device=C,rt("[data-device]",te).forEach(U=>U.setAttribute("aria-pressed",String(U.dataset.device===C)))};function z(C,{kind:U,title:G,note:se,openUrl:E},k){ve=k||document.activeElement,me("#demo-kind").textContent=U,me("#demo-title").textContent=G,me("#demo-note").textContent=se,R.title=G;const H=me("#demo-open");H.hidden=!E,E&&(H.href=E),me("#demo-slow").hidden=!E,E&&(me("#demo-slow-link").href=E),te.setAttribute("style",Gs(C)),te.classList.toggle("light",!!C.theme.light),te.classList.remove("ready","slow"),me("#demo-loading").textContent="Loading…",q(matchMedia("(max-width: 760px)").matches?"phone":"desktop"),te.hidden=!1,document.documentElement.classList.add("film-open"),me("#demo-close").focus({preventScroll:!0}),clearTimeout(Ee),Ee=setTimeout(()=>te.classList.add("slow"),9e3),R.onload=()=>{R.getAttribute("src")!=="about:blank"&&(clearTimeout(Ee),te.classList.add("ready"))}}async function S(C,U){const G=Vs(C);if(G?.demo){z(G,{kind:"Live demo",title:G.demo.title,note:G.demo.note},U),pt("sb_demo_opened",{client:G.id});try{if(Fe[C]??=await fetch(G.demo.src).then(se=>{if(!se.ok)throw new Error(se.status);return se.text()}),te.hidden)return;R.setAttribute("sandbox",oe),R.removeAttribute("src"),R.srcdoc='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><base target="_blank">'+Fe[C]+"</html>"}catch{me("#demo-loading").textContent="The demo could not load. Please try again in a moment."}}}function M(C,U){const G=Vs(C),se=G?.url&&wi(G.url);!se||se==="#"||(z(G,{kind:"Live site",title:G.name,note:$s(se),openUrl:se},U),pt("sb_live_opened",{client:G.id}),R.removeAttribute("srcdoc"),R.setAttribute("sandbox",he),R.src=se)}function j(){te.hidden||(te.hidden=!0,clearTimeout(Ee),R.removeAttribute("srcdoc"),R.src="about:blank",s.hidden&&document.documentElement.classList.remove("film-open"),ve?.focus?.({preventScroll:!0}))}return te.addEventListener("keydown",C=>{C.key==="Escape"&&(C.stopPropagation(),j())}),te.addEventListener("click",C=>{const U=C.target.closest("[data-device]");U&&q(U.dataset.device)}),me("#demo-close").addEventListener("click",j),document.addEventListener("click",C=>{const U=C.target.closest("[data-demo]");if(U)return S(U.dataset.demo,U);const G=C.target.closest("[data-live]");G&&(C.preventDefault(),s.hidden||ee(),M(G.dataset.live,G))}),{open:V,close:ee,openDemo:S,openLive:M,closeDemo:j}}const Qs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class zi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const M_=new To(-1,1,1,-1,0,1);class S_ extends un{constructor(){super(),this.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new It([0,2,0,0,2,0],2))}}const w_=new S_;class Co{constructor(e){this._mesh=new Lt(w_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,M_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Kc extends zi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ui.clone(e.uniforms),this.material=new yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Co(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Hl extends zi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class E_ extends zi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class T_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new fe);this._width=i.width,this._height=i.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:on}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kc(Qs),this.copyPass.material.blending=bn,this.clock=new wh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Hl!==void 0&&(a instanceof Hl?i=!0:a instanceof E_&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class A_ extends zi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Xe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const R_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Oi extends zi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(r,a,{type:on}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new $t(r,a,{type:on});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new $t(r,a,{type:on});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=R_;this.highPassUniforms=Ui.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new fe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ui.clone(Qs.uniforms),this.blendMaterial=new yt({uniforms:this.copyUniforms,vertexShader:Qs.vertexShader,fragmentShader:Qs.fragmentShader,blending:ca,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new fr,this._fsQuad=new Co(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new fe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Oi.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Oi.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new yt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Oi.BlurDirectionX=new fe(1,0);Oi.BlurDirectionY=new fe(0,1);const Xs={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class C_ extends zi{constructor(){super(),this.uniforms=Ui.clone(Xs.uniforms),this.material=new dh({name:Xs.name,uniforms:this.uniforms,vertexShader:Xs.vertexShader,fragmentShader:Xs.fragmentShader}),this._fsQuad=new Co(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Je.getTransfer(this._outputColorSpace)===tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Kl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ec?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ql&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Vl=matchMedia("(prefers-reduced-motion: reduce)").matches,cr=matchMedia("(max-width: 760px)").matches||(navigator.hardwareConcurrency||8)<=4;function L_(){try{const n=document.createElement("canvas");return!!(n.getContext("webgl2")||n.getContext("webgl"))}catch{return!1}}function P_(n,{alpha:e=!1}={}){const t=new cv({canvas:n,antialias:!cr,alpha:e,powerPreference:"high-performance"});return t.setPixelRatio(Math.min(devicePixelRatio,cr?1.5:1.75)),t.toneMapping=ho,t.outputColorSpace=Tt,t}function D_(n,e,t,i=.3){if(cr)return null;const s=new T_(n);return s.addPass(new A_(e,t)),s.addPass(new Oi(new fe(256,256),i,.3,1.2)),s.addPass(new C_),s.addPass(new Kc(pv)),s}function I_(n,e){let t=0,i=!1;const s=a=>{e(a/1e3),t=requestAnimationFrame(s)},r=()=>{const a=i&&!document.hidden;a&&!t&&(t=requestAnimationFrame(s)),!a&&t&&(cancelAnimationFrame(t),t=0)};new IntersectionObserver(([a])=>{i=a.isIntersecting,r()}).observe(n),document.addEventListener("visibilitychange",r)}function U_(n,e,t,i){const s=i.clientWidth,r=i.clientHeight;return!s||!r?!1:(n.setSize(s,r,!1),e?.setSize(s,r),t.aspect=s/r,t.updateProjectionMatrix(),!0)}function N_(n,{intro:e=!0,onIntroEnd:t,onLocked:i}={}){const s=P_(n),r=new Mc;r.background=new Xe(Bc),r.environment=zc(s),Sv(s);const a=new Mh(16777215,2.2);a.position.set(-4,6,5),r.add(a);const o=new kt(30,1,.1,100),c=xv();r.add(c),cr||fv(r,1200,700,-1.06);const l=D_(s,r,o),u={pos:new W,look:new W,rotY:-.12,s:.8},d={pos:new W,look:new W,rotY:-.4,s:.72};let f=8.6;const m=()=>{if(!U_(s,l,o,n))return;const b=o.aspect<1;f=b?10.5:8.6;const w=f*Math.tan(Math.PI/12);u.s=b?.56:.8,u.pos.set(0,-1.06+1.06*u.s,0),u.look.set(0,-.05,0),d.s=b?.5:o.aspect<1.4?.62:.72,d.pos.set(b?0:o.aspect<1.4?1.35:2.05,-1.06+1.06*d.s,0),d.rotY=b?-.25:-.4,d.look.set(0,b?-.7*w-.05:-.05,0)};m();const g={x:0,y:0},v={x:0,y:0};addEventListener("pointermove",b=>{g.x=b.clientX/innerWidth-.5,g.y=b.clientY/innerHeight-.5});const p=3.4,h=1.3;let D=e?0:p+h,y=!1,x=!1;const I=new W,P=b=>{Mv(c,Math.min(b,8),r);const w=no(or((b-p)/h)),B=u.s+(d.s-u.s)*w;c.scale.setScalar(B),c.position.lerpVectors(u.pos,d.pos,w),v.x+=(g.x-v.x)*.05,v.y+=(g.y-v.y)*.05,c.rotation.y=u.rotY+(d.rotY-u.rotY)*w+(v.x*.35+Math.sin(b*.3)*.04)*w,c.rotation.x=v.y*.15*w;const V=no(or(b/p));o.position.set(.6*(1-V),.5,f+1.6*(1-V)),I.lerpVectors(u.look,d.look,w),o.lookAt(I),!y&&b>p+h*.35&&(y=!0,i?.()),!x&&b>=p+h&&(x=!0,t?.()),l?(l.passes[3].uniforms.uTime.value=b,l.render()):s.render(r,o)};if(addEventListener("resize",()=>{m(),Vl&&P(10)}),Vl)return P(10),i?.(),t?.(),{skip(){}};let N=null,O=0;return I_(n,b=>{N===null&&(N=b),O=b-N+D,P(O)}),{skip(){O<p&&(D+=p-O)}}}const aa=["The friction","The opportunity","The response","The next step","The handoff","The owner view","Connected","Your move"],Gl={GR:"Brings the right people in, and shows which campaigns turn into real work.",BB:"Makes the first impression worth trusting, and gives every visitor a clear next step.",CR:"Answers, qualifies, books and follows up, so no inquiry goes quiet.",AO:"Connects tools and people, assigns the work and keeps the owner informed."},oa=["New","Responded","Qualified","Booked","Follow-up"],O_=["New","Matched","Assigned","Scheduled","Tracked"],wn=[{id:"response",problem:"Leads come in, but we don’t respond fast enough.",problemSub:"Missed calls, DMs, forms, follow-up gaps.",outcome:"We’d begin by making sure every inquiry is answered, qualified and tracked.",business:"Northside Roofing",customer:"Homeowner, storm leak",systems:["CR"],services:["CR-01","CR-02","CR-03","CR-04","CR-05"],recommend:{system:"CR",packageId:"capture",label:"Capture"},stages:oa,beats:[{title:"This is where businesses lose opportunities.",body:"A homeowner calls after hours about a leak. The phone is face down on the counter. Most people won’t leave a voicemail. They call the next roofer.",screen:{type:"lock",time:"7:42",notes:[{app:"Phone",title:"Missed call",text:"(555) 014-2290"}]},buzz:!0},{title:"A customer reaches out.",body:"Even though nobody answered, the call is captured the moment it comes in, with the number, time and source.",screen:{type:"call",name:"(555) 014-2290",state:"Missed call · 7:42 PM",sub:"No voicemail left"},lead:{stage:0,fields:{Source:"Phone call",Received:"7:42 PM",Status:"Unanswered"}}},{title:"They get a response, even when you’re busy.",body:"A text goes out automatically, in your business’s voice, following rules you set: hours, service area, what to say.",screen:{type:"thread",contact:"(555) 014-2290",msgs:[{from:"sys",text:"Missed call · 7:42 PM"},{from:"out",text:"Hey, this is Northside Roofing. Sorry we missed your call! What can we help with?"}]},lead:{stage:1,fields:{Source:"Phone call",Received:"7:42 PM",Reply:"Automatic text sent"}}},{title:"The conversation moves forward.",body:"The AI receptionist asks the questions you would ask. Every answer lands on the customer’s record, so nobody has to ask twice.",screen:{type:"thread",contact:"(555) 014-2290",msgs:[{from:"out",text:"Hey, this is Northside Roofing. Sorry we missed your call! What can we help with?"},{from:"in",text:"Got a leak over the kitchen after the storm."},{from:"out",text:"We can help. What’s the address, and is it leaking right now?"},{from:"in",text:"418 Elm St. Yes, dripping slowly."}],chips:["Leak repair","Active leak","418 Elm St"]},lead:{stage:2,fields:{Service:"Leak repair",Urgency:"Active leak",Address:"418 Elm St"}}},{title:"The right next step gets booked.",body:"This job fits, so the customer picks an inspection time. If it didn’t, it would be flagged for you to call back instead. Nothing is forced.",screen:{type:"thread",contact:"(555) 014-2290",msgs:[{from:"out",text:"I can get an inspector out tomorrow at 9:00 AM or 1:30 PM. Which works?"},{from:"in",text:"9 works."}],card:{title:"Inspection booked",text:"Tomorrow · 9:00 AM · 418 Elm St"}},lead:{stage:3,fields:{Service:"Leak repair",Address:"418 Elm St",Appointment:"Tomorrow 9:00 AM"}}},{title:"Your team knows what happened and what comes next.",body:"You get a short summary. The whole conversation sits on the customer’s record, and the job is on the calendar.",screen:{type:"lock",time:"7:46",notes:[{app:"Owner alert",title:"New booking",text:"Leak repair · 418 Elm St · Tomorrow 9:00 AM"}]},lead:{stage:3,fields:{Service:"Leak repair",Appointment:"Tomorrow 9:00 AM",Owner:"Notified"}},owner:{note:"Booked: leak inspection, tomorrow 9:00 AM",kpis:[["New inquiries","1"],["Answered","1"],["Booked","1"],["Waiting on you","0"]]}},{title:"One connected process. No loose ends.",body:"Reminders, follow-up and a review request after the job all run on their own. Here’s the part of System-Based doing the work.",screen:{type:"thread",contact:"(555) 014-2290",msgs:[{from:"out",text:"Reminder: your inspector arrives at 9:00 AM. Reply C to confirm."},{from:"in",text:"C"},{from:"sys",text:"After the job · review request sent"}]},lead:{stage:4,fields:{Appointment:"Confirmed","After the job":"Review requested"}},owner:{note:"Reminder confirmed. Review request scheduled.",kpis:[["New inquiries","1"],["Answered","1"],["Booked","1"],["Waiting on you","0"]]},connected:!0},{title:"Want this running in your business?",body:"We’d start by making sure every call, text and form gets answered and tracked. That’s the Capture package. You can add more later.",screen:{type:"summary",title:"One inquiry, handled",rows:[["Missed call","Captured"],["First reply","Automatic"],["Questions","Answered"],["Inspection","Booked"],["Owner","Informed"]]},lead:{stage:4,fields:{Appointment:"Confirmed","After the job":"Review requested"}},owner:{note:"Every step recorded on one timeline.",kpis:[["New inquiries","1"],["Answered","1"],["Booked","1"],["Waiting on you","0"]]},choose:!0}]},{id:"growth",problem:"We need a more consistent flow of new customers.",problemSub:"Advertising, lead generation, conversion.",outcome:"We’d build demand you can measure, and make sure every new lead is answered and tracked.",business:"Brightline Painting",customer:"Homeowner, 3 rooms",systems:["GR","CR"],services:["GR-01","GR-02","GR-04","CR-01","CR-04","CR-05"],recommend:{system:"GR",packageId:"pipeline",label:"Pipeline"},stages:oa,beats:[{title:"This is where businesses lose opportunities.",body:"Referrals slow down and the calendar gets gaps. Money goes into ads, but nobody can say which ones turned into paying work.",screen:{type:"lock",time:"9:15",notes:[{app:"Calendar",title:"Next week",text:"3 open days, no estimates booked"}]},buzz:!1},{title:"A customer finds you.",body:"A homeowner planning a refresh sees a campaign built for one clear offer, and taps “Get a quote”.",screen:{type:"ad",brand:"Brightline Painting",headline:"Interior painting, booked this month",text:"Clean lines, on schedule, no mess left behind.",cta:"Get a quote"},lead:{stage:0,fields:{Source:"Facebook ad",Campaign:"Spring interior",Status:"Clicked"}}},{title:"They land somewhere built to convert.",body:"The ad leads to a page made for that offer. The short form goes straight into your CRM, and a reply goes out right away.",screen:{type:"landing",brand:"Brightline Painting",headline:"Get your interior quote",fields:[["Name","Dana R."],["Rooms","3"],["When","Next month"]],button:"Request my quote",toast:"Request sent · we’ll text you shortly"},lead:{stage:1,fields:{Source:"Facebook ad",Campaign:"Spring interior",Reply:"Automatic text sent"}}},{title:"The conversation moves forward.",body:"A quick text exchange confirms the details. The answers are saved, so the estimator walks in prepared.",screen:{type:"thread",contact:"Dana R.",msgs:[{from:"out",text:"Thanks Dana! Got your request for 3 rooms. Walls only, or trim and ceilings too?"},{from:"in",text:"Walls and trim. Living room, hall and one bedroom."}],chips:["Interior","3 rooms","Walls + trim"]},lead:{stage:2,fields:{Job:"Interior, 3 rooms",Scope:"Walls + trim",Campaign:"Spring interior"}}},{title:"The right next step gets booked.",body:"Dana picks an estimate slot that fits your calendar. Nobody spent the evening chasing a form fill.",screen:{type:"thread",contact:"Dana R.",msgs:[{from:"out",text:"We can do a free estimate Thursday at 4:30 PM or Saturday at 10 AM."},{from:"in",text:"Thursday works."}],card:{title:"Estimate booked",text:"Thursday · 4:30 PM"}},lead:{stage:3,fields:{Job:"Interior, 3 rooms",Estimate:"Thursday 4:30 PM",Campaign:"Spring interior"}}},{title:"You can see where the work came from.",body:"The booking is tied to the campaign that produced it, so you know what to spend more on and what to switch off.",screen:{type:"lock",time:"6:12",notes:[{app:"Owner alert",title:"Estimate booked",text:"Dana R. · Thursday 4:30 PM · from Spring interior ad"}]},lead:{stage:3,fields:{Estimate:"Thursday 4:30 PM",Source:"Facebook ad",Campaign:"Spring interior"}},owner:{note:"Source of this booking: Spring interior campaign",kpis:[["New leads","1"],["Answered","1"],["Booked","1"],["From ads","1"]]}},{title:"One connected process. No loose ends.",body:"Growth brings the inquiry in. Client Response makes sure it’s answered and booked. Reporting connects the two.",screen:{type:"summary",title:"Spring interior campaign",rows:[["Ad","Clicked"],["Landing page","Form sent"],["First reply","Automatic"],["Estimate","Booked"],["Source","Tracked"]]},lead:{stage:4,fields:{Estimate:"Reminder sent",Source:"Facebook ad",Campaign:"Spring interior"}},owner:{note:"Campaign report updates as leads book.",kpis:[["New leads","1"],["Answered","1"],["Booked","1"],["From ads","1"]]},connected:!0},{title:"Want this running in your business?",body:"We’d build campaigns and pages for your best offer, and make sure every new lead is answered and booked. That’s the Pipeline package.",screen:{type:"summary",title:"One new customer, traced",rows:[["Campaign","Spring interior"],["Lead","Captured"],["Reply","Automatic"],["Estimate","Booked"],["Source","Known"]]},lead:{stage:4,fields:{Estimate:"Reminder sent",Source:"Facebook ad",Campaign:"Spring interior"}},owner:{note:"Spend and bookings on one view.",kpis:[["New leads","1"],["Answered","1"],["Booked","1"],["From ads","1"]]},choose:!0}]},{id:"brand",problem:"Our website or brand isn’t doing us justice.",problemSub:"Trust, presentation, conversion, digital presence.",outcome:"We’d rebuild the first impression, then connect it so every visitor has a clear next step.",business:"Ridgeway Auto Detail",customer:"SUV owner",systems:["BB","CR"],services:["BB-01","BB-02","CR-01","CR-04","CR-05"],recommend:{system:"BB",packageId:null,label:"A Brand & Build project"},stages:oa,beats:[{title:"This is where businesses lose opportunities.",body:"People do find you. But an outdated site makes great work look small, and visitors leave without calling.",screen:{type:"site",variant:"old",brand:"Ridgeway Auto Detail",headline:"Welcome to our website!",sub:"We do car detailing. Call for prices. Open Mon to Sat.",note:"Concept: “before”"}},{title:"A customer is comparing options.",body:"They have three tabs open. Whoever looks most credible and easiest to book usually gets the call.",screen:{type:"site",variant:"old",brand:"Ridgeway Auto Detail",headline:"Welcome to our website!",sub:"We do car detailing. Call for prices. Open Mon to Sat.",note:"Concept: “before”"},lead:{stage:0,fields:{Visitor:"Comparing 3 detailers",Status:"Not yet in touch"}}},{title:"Your brand earns the trust.",body:"A sharp identity and a fast page show the quality of the work, what it costs to start, and one clear way to book.",screen:{type:"site",variant:"new",brand:"Ridgeway",headline:"Showroom finish, in your driveway.",sub:"Full details from a fixed starting price. Book in under a minute.",cta:"Book a detail",note:"Concept: “after”"},lead:{stage:0,fields:{Visitor:"Viewing services",Status:"Not yet in touch"}}},{title:"The customer reaches out.",body:"A short form asks only what matters. The request goes straight into the same response system as calls and texts.",screen:{type:"landing",brand:"Ridgeway",headline:"Book a detail",fields:[["Package","Full detail"],["Vehicle","SUV"],["Day","Saturday"]],button:"Request booking",toast:"Request sent · confirming your time"},lead:{stage:1,fields:{Source:"Website form",Package:"Full detail",Vehicle:"SUV"}}},{title:"The right next step gets booked.",body:"The customer gets a confirmation with the time and what to expect, without anyone stopping work to reply.",screen:{type:"thread",contact:"Ridgeway",msgs:[{from:"out",text:"Thanks for booking with Ridgeway! Saturday 10:00 AM works for a full SUV detail."},{from:"in",text:"Perfect, see you then."}],card:{title:"Detail booked",text:"Saturday · 10:00 AM · Full detail"}},lead:{stage:3,fields:{Source:"Website form",Booking:"Saturday 10:00 AM",Package:"Full detail"}}},{title:"Your team knows what happened and what comes next.",body:"The booking, the vehicle and the package are on one record. You can see which pages bring in bookings.",screen:{type:"lock",time:"11:03",notes:[{app:"Owner alert",title:"New booking",text:"Full detail · SUV · Saturday 10:00 AM · from website"}]},lead:{stage:3,fields:{Booking:"Saturday 10:00 AM",Source:"Website form",Owner:"Notified"}},owner:{note:"Booked from the new services page",kpis:[["Site inquiries","1"],["Answered","1"],["Booked","1"],["Waiting on you","0"]]}},{title:"One connected process. No loose ends.",body:"Brand & Build makes the first impression. Client Response turns the visit into a booked job. Each one does its part.",screen:{type:"summary",title:"From visit to booking",rows:[["First impression","Credible"],["Next step","Obvious"],["Request","Captured"],["Booking","Confirmed"],["Owner","Informed"]]},lead:{stage:4,fields:{Booking:"Reminder sent",Source:"Website form","After the job":"Review requested"}},owner:{note:"Website and bookings on one view.",kpis:[["Site inquiries","1"],["Answered","1"],["Booked","1"],["Waiting on you","0"]]},connected:!0},{title:"Want this running in your business?",body:"We’d start with a one-time Brand & Build project, quoted after a short call. If you want it to keep booking jobs, it can connect to Client Response.",screen:{type:"summary",title:"A brand that books",rows:[["Identity","Rebuilt"],["Website","Fast, clear"],["Form","Connected"],["Replies","Automatic"],["Results","Visible"]]},lead:{stage:4,fields:{Booking:"Reminder sent",Source:"Website form","After the job":"Review requested"}},owner:{note:"Website and bookings on one view.",kpis:[["Site inquiries","1"],["Answered","1"],["Booked","1"],["Waiting on you","0"]]},choose:!0}]},{id:"ops",problem:"Our team and tools aren’t connected.",problemSub:"Manual tasks, scattered information, no visibility.",outcome:"We’d map how work moves today, then connect the tools so every inquiry has an owner and a next step.",business:"Harbor Kitchen & Bath",customer:"Returning customer, remodel quote",systems:["AO","CR"],services:["AO-01","AO-02","AO-03","CR-05"],recommend:{system:"AO",packageId:"command",label:"Command, or a custom scope"},stages:O_,beats:[{title:"This is where businesses lose opportunities.",body:"Inquiries arrive in email, texts and a web form. Notes live in three apps. Nobody is sure who is following up.",screen:{type:"lock",time:"8:58",notes:[{app:"Email",title:"Quote request",text:"Bathroom remodel, can someone call?"},{app:"Messages",title:"Team",text:"Did anyone get back to the remodel lady?"}]},buzz:!0},{title:"An inquiry arrives.",body:"A request for a bathroom remodel quote comes in through the website, at the same time as five other things.",screen:{type:"record",title:"New web inquiry",badge:"New",rows:[["From","Maria G."],["Request","Bathroom remodel quote"],["Received","8:58 AM"]]},lead:{stage:0,fields:{Source:"Website form",Request:"Bathroom remodel",Owner:"Unassigned"}}},{title:"Everything lands on one record.",body:"The system recognises Maria as a past customer and attaches her history, so nobody starts from zero.",screen:{type:"record",title:"Maria G.",badge:"Matched",rows:[["History","2 past jobs"],["Last job","Kitchen backsplash"],["Request","Bathroom remodel quote"]]},lead:{stage:1,fields:{Customer:"Returning",History:"2 past jobs",Owner:"Unassigned"}}},{title:"The right person gets the work.",body:"An agent assigns it using your rules, creates the task with a due time and gives the estimator a short summary.",screen:{type:"task",title:"Call Maria about remodel quote",badge:"Assigned",rows:[["Assigned to","Chris (estimator)"],["Due","Today, 3:00 PM"],["Summary","Returning customer, bath remodel"]]},lead:{stage:2,fields:{Owner:"Chris",Due:"Today 3:00 PM",Request:"Bathroom remodel"}}},{title:"The handoff is clean.",body:"Chris calls, books a site visit and updates the record once. Everyone who needs to know, knows.",screen:{type:"thread",contact:"Team · Jobs",msgs:[{from:"in",text:"Chris: Called Maria. Site visit Monday 10 AM."},{from:"sys",text:"Record updated · visit added to calendar"}],card:{title:"Site visit scheduled",text:"Monday · 10:00 AM · Chris"}},lead:{stage:3,fields:{Owner:"Chris",Visit:"Monday 10:00 AM",Request:"Bathroom remodel"}}},{title:"You see the whole business at a glance.",body:"The owner view shows what came in, who has it and what is stuck, with an alert only when something needs you.",screen:{type:"lock",time:"4:10",notes:[{app:"Owner alert",title:"Needs attention",text:"1 kitchen quote waiting over 2 days"}]},lead:{stage:3,fields:{Owner:"Chris",Visit:"Monday 10:00 AM",Status:"On track"}},owner:{note:"Alert: 1 quote waiting over 2 days",kpis:[["New today","1"],["Assigned","1"],["Scheduled","1"],["Overdue","1"]]}},{title:"One connected process. No loose ends.",body:"AI & Operations connects the tools and people. Client Response keeps every inquiry on the record. We confirm which of your tools can connect during scoping.",screen:{type:"summary",title:"One request, one owner",rows:[["Inquiry","Captured"],["History","Attached"],["Owner","Assigned"],["Visit","Scheduled"],["Exceptions","Flagged"]]},lead:{stage:4,fields:{Owner:"Chris",Visit:"Monday 10:00 AM",Status:"Tracked"}},owner:{note:"Every handoff recorded.",kpis:[["New today","1"],["Assigned","1"],["Scheduled","1"],["Overdue","1"]]},connected:!0},{title:"Want this running in your business?",body:"We’d map how work moves today, then connect the pieces. Many businesses start with Command. Bigger builds are scoped as a custom project.",screen:{type:"summary",title:"A team in sync",rows:[["Inquiries","One place"],["Assignment","Automatic"],["Tasks","Due times"],["Owner view","Live"],["Busywork","Reduced"]]},lead:{stage:4,fields:{Owner:"Chris",Visit:"Monday 10:00 AM",Status:"Tracked"}},owner:{note:"Every handoff recorded.",kpis:[["New today","1"],["Assigned","1"],["Scheduled","1"],["Overdue","1"]]},choose:!0}]}],Wl=n=>wn.find(e=>e.id===n)||wn[0];function F_({onSeeIncluded:n}={}){const e=me("#need-list"),t=me("#need-out");e.innerHTML=wn.map((s,r)=>`<button type="button" class="need-card" data-problem="${s.id}" aria-pressed="false">
      <span class="nc-num">0${r+1}</span><strong>${Q(s.problem)}</strong><span class="nc-sub">${Q(s.problemSub)}</span><i class="trace" aria-hidden="true"></i></button>`).join("");function i(){const{selectedProblemId:s}=Wt();rt(".need-card",e).forEach(a=>a.setAttribute("aria-pressed",a.dataset.problem===s));const r=wn.find(a=>a.id===s);t.classList.toggle("picked",!!r),t.innerHTML=r?`<p class="need-outcome">${Q(r.outcome)}</p>
         <div class="need-actions">
           <button type="button" class="btn primary" data-watch>Watch how it works <span aria-hidden="true">&darr;</span></button>
           <button type="button" class="link" data-see-included>See what’s included</button>
           <button type="button" class="link" data-book data-from="diagnostic">Talk about my business</button>
         </div>`:`<p class="need-outcome muted">Pick the one that sounds most like you. The walkthrough below changes to match.</p>
         <div class="need-actions"><button type="button" class="btn" data-watch>Or watch an example <span aria-hidden="true">&darr;</span></button></div>`}e.addEventListener("click",s=>{const r=s.target.closest("[data-problem]");if(!r)return;const a=wn.find(o=>o.id===r.dataset.problem);Sn({selectedProblemId:a.id,scenarioId:a.id,recommendedSystem:a.recommend.system,recommendedPackageId:a.recommend.packageId,journeySource:"diagnostic"}),r.classList.toggle("locked",!1),r.offsetWidth,r.classList.toggle("locked",!0),pt("sb_problem_selected",{problem:a.id})}),t.addEventListener("click",s=>{s.target.closest("[data-watch]")&&si("how"),s.target.closest("[data-see-included]")&&n?.()}),_r(i),i()}const la={response:"Slow responses",growth:"Not enough customers",brand:"Website & brand",ops:"Disconnected tools"},k_={desktop:[{ry:166,rx:10,rz:-4,s:.92,x:0,y:2},{ry:-14,rx:4,rz:0,s:1,x:-20,y:0},{ry:-9,rx:3,rz:0,s:1,x:-22,y:0},{ry:-6,rx:2,rz:0,s:1,x:-22,y:0},{ry:-12,rx:3,rz:0,s:1,x:-22,y:0},{ry:-18,rx:6,rz:0,s:.9,x:-26,y:2},{ry:-10,rx:5,rz:0,s:.8,x:0,y:3},{ry:-12,rx:4,rz:0,s:.92,x:-22,y:0}],mobile:[{ry:166,rx:10,rz:-4,s:.9,x:0,y:0},{ry:-10,rx:3,rz:0,s:.96,x:-42,y:0},{ry:-8,rx:3,rz:0,s:.96,x:-42,y:0},{ry:-8,rx:3,rz:0,s:.96,x:-42,y:0},{ry:-10,rx:3,rz:0,s:.96,x:-42,y:0},{ry:-12,rx:4,rz:0,s:.92,x:-44,y:0},{ry:-10,rx:4,rz:0,s:.92,x:-44,y:0},{ry:-10,rx:4,rz:0,s:.92,x:-44,y:0}]},B_=n=>n*n*(3-2*n),$l=n=>Math.min(1,Math.max(0,n)),bi=(n,e,t)=>n+(e-n)*t,jn={phone:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.3 15.3 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',msg:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2z"/></svg>',cal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V2zm12 8H5v9h14v-9z"/></svg>',check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>'};let ro=new Set;function z_(n){const e=`<div class="scr-bar"><span>${Q(n.time||"9:41")}</span><span class="scr-sig"><i></i><i></i><i></i></span></div>`;switch(n.type){case"lock":return`<div class="scr scr-lock">${e}<div class="lock-time">${Q(n.time)}</div><div class="lock-date">Tuesday</div>
        <div class="lock-notes">${n.notes.map((t,i)=>`<div class="note" style="animation-delay:${.15+i*.25}s"><b>${Q(t.app)}</b><strong>${Q(t.title)}</strong><span>${Q(t.text)}</span></div>`).join("")}</div></div>`;case"call":return`<div class="scr scr-call">${e}<div class="call-avatar">${jn.phone}</div><strong>${Q(n.name)}</strong>
        <span class="call-state">${Q(n.state)}</span><span class="call-sub">${Q(n.sub||"")}</span>
        <div class="call-actions"><span>${jn.phone}<em>Call back</em></span><span>${jn.msg}<em>Message</em></span></div></div>`;case"thread":{const t=ro;ro=new Set(n.msgs.map(r=>r.text));let i=0;const s=n.msgs.map(r=>{const a=!t.has(r.text),o=a?`style="animation-delay:${.1+i++*.45}s"`:"";return`<div class="msg m-${r.from}${a?" fresh":""}" ${o}>${Q(r.text)}</div>`}).join("");return`<div class="scr scr-thread">${e}<div class="thread-head"><span class="av">${/[A-Za-z]/.test(n.contact[0])?Q(n.contact[0]):jn.phone}</span>${Q(n.contact)}</div>
        <div class="thread-body">${s}
        ${n.chips?`<div class="saved" style="animation-delay:${.2+i*.45}s"><em>Saved to record</em>${n.chips.map(r=>`<span>${Q(r)}</span>`).join("")}</div>`:""}
        ${n.card?`<div class="book-card" style="animation-delay:${.25+i*.45}s">${jn.cal}<span><strong>${Q(n.card.title)}</strong><em>${Q(n.card.text)}</em></span></div>`:""}
        </div></div>`}case"ad":return`<div class="scr scr-ad">${e}<div class="feed-head"><span class="av">${Q(n.brand.slice(0,1))}</span><span><strong>${Q(n.brand)}</strong><em>Sponsored</em></span></div>
        <div class="ad-img"><i></i><i></i><i></i></div><div class="ad-copy"><strong>${Q(n.headline)}</strong><span>${Q(n.text)}</span></div>
        <div class="ad-cta tap">${Q(n.cta)}</div></div>`;case"landing":return`<div class="scr scr-landing">${e}<div class="url">${Q(n.brand.toLowerCase().replace(/[^a-z]+/g,""))}.example</div>
        <div class="lp-brand">${Q(n.brand)}</div><strong class="lp-h">${Q(n.headline)}</strong>
        ${n.fields.map(([t,i],s)=>`<label style="animation-delay:${.1+s*.2}s"><em>${Q(t)}</em><span>${Q(i)}</span></label>`).join("")}
        <div class="lp-btn tap">${Q(n.button)}</div>${n.toast?`<div class="toast">${jn.check}${Q(n.toast)}</div>`:""}</div>`;case"site":return n.variant==="old"?`<div class="scr scr-site old">${e}<div class="old-nav">${Q(n.brand)} | Home | About | Contact</div>
          <div class="old-h">${Q(n.headline)}</div><div class="old-img"></div><p>${Q(n.sub)}</p><p class="old-small">Copyright 2014. Best viewed in Internet Explorer.</p>
          <span class="concept">${Q(n.note)}</span></div>`:`<div class="scr scr-site new">${e}<div class="new-nav"><b>${Q(n.brand)}</b><span>Services</span><span>Book</span></div>
          <div class="new-hero"><strong>${Q(n.headline)}</strong><span>${Q(n.sub)}</span><div class="new-cta tap">${Q(n.cta)}</div></div>
          <div class="new-proof"><span>★★★★★</span><em>Before &amp; after gallery</em></div><span class="concept">${Q(n.note)}</span></div>`;case"record":case"task":return`<div class="scr scr-record">${e}<div class="rec-head"><span>${n.type==="task"?"Task":"Contact"}</span><b>${Q(n.badge)}</b></div>
        <strong class="rec-title">${Q(n.title)}</strong>
        <dl>${n.rows.map(([t,i],s)=>`<div style="animation-delay:${.1+s*.18}s"><dt>${Q(t)}</dt><dd>${Q(i)}</dd></div>`).join("")}</dl></div>`;case"summary":return`<div class="scr scr-summary">${e}<div class="sum-logo">${gr(26)}</div><strong>${Q(n.title)}</strong>
        <ul>${n.rows.map(([t,i],s)=>`<li style="animation-delay:${.1+s*.15}s">${jn.check}<span>${Q(t)}</span><em>${Q(i)}</em></li>`).join("")}</ul></div>`}return""}function H_(n){switch(n.type){case"lock":return n.notes.map(e=>`${e.app}: ${e.title}, ${e.text}`).join(". ");case"call":return`${n.state} from ${n.name}. ${n.sub||""}`;case"thread":return n.msgs.map(e=>(e.from==="in"?"Customer: ":e.from==="out"?"Business: ":"")+e.text).join(" ")+(n.card?` ${n.card.title}: ${n.card.text}.`:"");case"ad":return`Ad from ${n.brand}: ${n.headline}. Button: ${n.cta}.`;case"landing":return`${n.headline} form: ${n.fields.map(([e,t])=>`${e} ${t}`).join(", ")}. ${n.toast||""}`;case"site":return`${n.note}. ${n.headline} ${n.sub}`;case"record":case"task":return`${n.title}: ${n.rows.map(([e,t])=>`${e} ${t}`).join(", ")}.`;case"summary":return`${n.title}: ${n.rows.map(([e,t])=>`${e} ${t}`).join(", ")}.`}return""}function V_({onBeat:n,onChoose:e}={}){const t=me("#story"),i=me("#story-stage"),s=me("#story-chapters"),r=matchMedia("(max-width: 959px)");i.innerHTML=`
    <div class="stage-top">
      <span class="ill" id="stage-ill"></span>
      <nav class="story-steps" id="story-steps" aria-label="Jump to a step">${aa.map((R,oe)=>`<button type="button" data-step="${oe}" aria-label="Step ${oe+1}: ${Q(R)}"><i></i></button>`).join("")}</nav>
    </div>
    <div class="stage-visual" aria-hidden="true">
      <svg class="stage-lines" id="stage-lines"><path id="ln-lead"></path><path id="ln-owner"></path></svg>
      <div class="phone3d" id="phone3d">
        <div class="ph-body" id="ph-body">
          <div class="ph-face ph-front"><div class="ph-screen"><span class="ph-island"></span><div class="ph-content" id="ph-screen"></div></div></div>
          <div class="ph-face ph-back"><span class="ph-cam"><i></i><i></i><i></i></span><span class="ph-logo">${gr(64)}</span><span class="ph-word">SYSTEM-BASED</span></div>
          <span class="ph-side ph-l"></span><span class="ph-side ph-r"></span><span class="ph-side ph-t"></span><span class="ph-side ph-b"></span>
        </div>
        <div class="ph-shadow"></div>
      </div>
      <div class="stage-cards">
        <div class="sc lead-card" id="lead-card"></div>
        <div class="sc owner-card" id="owner-card"></div>
      </div>
      <div class="caps" id="caps">${["GR","BB","CR","AO"].map(R=>`<div class="cap" data-cap="${R}"><strong>${Q(kn.find(oe=>oe.code===R).name)}</strong><span>${Q(Gl[R])}</span></div>`).join("")}</div>
    </div>
    <p class="stage-hint" id="stage-hint">Scroll to see what happens next</p>`;const a=me("#ph-body"),o=me("#phone3d"),c=me("#ph-screen"),l=me("#lead-card"),u=me("#owner-card"),d=me("#ln-lead"),f=me("#ln-owner");s.innerHTML=aa.map((R,oe)=>`<li class="chapter" data-beat="${oe}">${oe===1?'<span id="journey" class="anchor"></span>':""}<div class="ch-card"></div></li>`).join("");const m=rt(".chapter",s);let g=Wl(Wt().scenarioId),v=-1,p=!1;const h=new Set;function D(R,oe){const he=g;let ve="";return R.connected&&(ve=`<ul class="ch-systems">${["GR","BB","CR","AO"].map(Ee=>{const Fe=he.systems.includes(Ee);return`<li class="${Fe?"on":""}"><strong>${Q(kn.find(q=>q.code===Ee).name)}</strong><span>${Fe?Q(Gl[Ee]):"Not needed for this example. Available when it is."}</span></li>`}).join("")}</ul>`),R.choose&&(ve=`<div class="ch-rec"><span class="eyebrow">Suggested starting point</span><strong>${Q(he.recommend.label)}</strong></div>
        <div class="ch-ctas">
          <button class="btn primary" data-book data-from="walkthrough">Get my recommendation <span aria-hidden="true">&rarr;</span></button>
          <button class="btn" data-see-rec>See what’s included</button>
        </div>`),`<span class="ch-num">${String(oe+1).padStart(2,"0")} · ${Q(aa[oe])}</span>
      <h3 class="display">${Q(R.title)}</h3><p>${Q(R.body)}</p>
      <p class="sr-only">On screen: ${Q(H_(R.screen))}</p>${ve}`}function y(){m.forEach((R,oe)=>me(".ch-card",R).innerHTML=D(g.beats[oe],oe)),me("#stage-ill").innerHTML=`Illustrative example<span class="biz"> · ${Q(g.business)}</span>`,rt("[data-cap]",i).forEach(R=>R.classList.toggle("on",g.systems.includes(R.dataset.cap)))}function x(R){if(!R.lead)return"";const oe=g.stages[R.lead.stage];return`<div class="sc-head"><span>Customer record</span><b class="pill s${R.lead.stage}">${Q(oe)}</b></div>
      <strong class="sc-title">${Q(g.customer)}</strong>
      <div class="pipe">${g.stages.map((he,ve)=>`<i class="${ve<=R.lead.stage?"on":""}" title="${Q(he)}"></i>`).join("")}</div>
      <dl>${Object.entries(R.lead.fields).map(([he,ve])=>`<div><dt>${Q(he)}</dt><dd>${Q(ve)}</dd></div>`).join("")}</dl>`}function I(R){return R.owner?`<div class="sc-head"><span>Owner view</span><b class="pill">Live</b></div>
      <p class="sc-note">${Q(R.owner.note)}</p>
      <div class="kpi">${R.owner.kpis.map(([oe,he])=>`<div><em>${Q(oe)}</em><strong>${Q(he)}</strong></div>`).join("")}</div>`:""}function P(R,oe=!1){if(R===v&&!oe)return;const he=g.beats[R],ve=g.beats[v]?.screen.type,Ee=R===v+1;(he.screen.type!=="thread"||ve!=="thread"||oe)&&(ro=new Set),v=R,c.innerHTML=z_(he.screen),c.dataset.type=he.screen.type,l.innerHTML=x(he),u.innerHTML=I(he),l.classList.toggle("show",!!he.lead),u.classList.toggle("show",!!he.owner),t.dataset.beat=R,t.classList.toggle("connected",!!he.connected),t.classList.toggle("has-owner",!!he.owner),o.classList.toggle("buzz",!!he.buzz&&!Pt),m.forEach((Fe,q)=>Fe.classList.toggle("active",q===R)),rt("[data-step]",i).forEach((Fe,q)=>{Fe.classList.toggle("done",q<R),Fe.setAttribute("aria-current",q===R?"step":"false")}),me("#stage-hint").classList.toggle("hide",R>0),Sn({currentStoryBeat:R}),R>=1&&!p&&(p=!0,pt("sb_walkthrough_started",{scenario:g.id},{once:!0})),he.choose&&!h.has(g.id)&&(h.add(g.id),pt("sb_walkthrough_completed",{scenario:g.id})),n?.(R,g,Ee)}function N(R){R===g.id&&v>=0||(g=Wl(R),y(),P(Math.max(0,v),!0),rt("[data-scenario]",me("#story-switch")).forEach(oe=>oe.setAttribute("aria-pressed",oe.dataset.scenario===g.id)),O())}me("#story-switch").innerHTML=wn.map(R=>`<button type="button" class="chip" data-scenario="${R.id}" aria-pressed="${R.id===g.id}">${Q(la[R.id])}</button>`).join("")+'<p class="switch-note" id="switch-note"></p>';function O(){const R=Wt().selectedProblemId;me("#switch-note").textContent=R?`Showing your bottleneck: ${la[g.id].toLowerCase()}.`:`Showing an example: ${la[g.id].toLowerCase()}. Pick your bottleneck above to make it yours.`}me("#story-switch").addEventListener("click",R=>{const oe=R.target.closest("[data-scenario]");oe&&(Sn({selectedProblemId:oe.dataset.scenario,scenarioId:oe.dataset.scenario,journeySource:"story-switch"}),pt("sb_problem_selected",{problem:oe.dataset.scenario}))}),_r(R=>{R.scenarioId!==g.id?N(R.scenarioId):O()}),me("#story-steps").addEventListener("click",R=>{const oe=R.target.closest("[data-step]");if(!oe)return;const ve=m[+oe.dataset.step].getBoundingClientRect(),Ee=r.matches?i.getBoundingClientRect().bottom+12:innerHeight*.3;scrollTo({top:scrollY+ve.top-Ee+2,behavior:Pt?"auto":"smooth"})}),s.addEventListener("click",R=>{R.target.closest("[data-see-rec]")&&e?.(g)});const b={x:0,y:0,cx:0,cy:0};zv&&!Pt&&addEventListener("pointermove",R=>{b.x=(R.clientX/innerWidth-.5)*2,b.y=(R.clientY/innerHeight-.5)*2});let w="";function B(){const R=r.matches,oe=t.getBoundingClientRect();if(oe.bottom<0||oe.top>innerHeight)return;const he=i.getBoundingClientRect(),ve=R?he.bottom+(innerHeight-he.bottom)*.3:innerHeight*.55;let Ee=0,Fe=0;for(let H=0;H<m.length;H++){const $=m[H].getBoundingClientRect();$.top<=ve&&(Ee=H,Fe=$l((ve-$.top)/$.height))}Ee!==v&&P(Ee);const q=k_[R?"mobile":"desktop"],z=q[Ee],S=q[Math.min(Ee+1,q.length-1)],M=Pt?0:B_($l((Fe-.55)/.45));b.cx+=(b.x-b.cx)*.08,b.cy+=(b.y-b.cy)*.08;const j=bi(z.ry,S.ry,M)+b.cx*10,C=bi(z.rx,S.rx,M)-b.cy*7,U=bi(z.rz,S.rz,M),G=bi(z.s,S.s,M),se=bi(z.x,S.x,M),E=bi(z.y,S.y,M),k=[j,C,U,G,se,E].map(H=>H.toFixed(2)).join();k!==w&&(w=k,o.style.transform=`translate(${se}%, ${E}%) scale(${G})`,a.style.transform=`rotateX(${C}deg) rotateY(${j}deg) rotateZ(${U}deg)`,a.style.setProperty("--sheen",`${50+((j%360+540)%360-180)*.6}%`),ee())}function V(R,oe,he){const ve=R.right-he.left,Ee=R.top+R.height*.45-he.top,Fe=oe.left-he.left,q=oe.top+26-he.top,z=(ve+Fe)/2;return`M${ve.toFixed(1)} ${Ee.toFixed(1)} C${z.toFixed(1)} ${Ee.toFixed(1)}, ${z.toFixed(1)} ${q.toFixed(1)}, ${Fe.toFixed(1)} ${q.toFixed(1)}`}function ee(){const R=me(".stage-visual",i).getBoundingClientRect(),oe=me(".ph-front",i).getBoundingClientRect(),he=(ve,Ee)=>{const Fe=ve.classList.contains("show")&&!(t.classList.contains("connected")&&!r.matches);Ee.classList.toggle("on",Fe),Fe&&Ee.setAttribute("d",V(oe,ve.getBoundingClientRect(),R))};he(l,d),he(u,f)}let ne=0,re=!1;const ie=()=>{B(),ne=re&&!document.hidden?requestAnimationFrame(ie):0},te=()=>{!ne&&re&&!document.hidden&&(ne=requestAnimationFrame(ie))};return new IntersectionObserver(([R])=>{re=R.isIntersecting,te()}).observe(t),document.addEventListener("visibilitychange",te),addEventListener("resize",()=>{w="",B()}),y(),P(0,!0),O(),B(),{setScenario:N,get scenario(){return g},get beat(){return v}}}const Zc="December 18, 2026",Jc=()=>{const n=Xc(ft.PHONE),e=[n&&`call <a href="tel:${Q(n.href)}">${Q(n.label)}</a>`,ft.CONTACT_EMAIL&&`email <a href="mailto:${Q(ft.CONTACT_EMAIL)}">${Q(ft.CONTACT_EMAIL)}</a>`,"use the chat on this website"].filter(Boolean);return e.length>1?e.slice(0,-1).join(", ")+" or "+e.at(-1):e[0]},G_=()=>`
<article class="legal">
  <span class="eyebrow">Legal</span>
  <h2 class="display h3" id="sheet-title">SMS terms</h2>
  <p class="muted">Last updated ${Zc}</p>

  <h3>The program</h3>
  <p>System-Based sends text messages to people who ask to hear from us, for example by
  starting a conversation in the chat on this website and agreeing to receive texts. Messages
  are about your inquiry: replies to your questions, appointment scheduling and reminders,
  and follow-up about the work you asked about.</p>

  <h3>How often</h3>
  <p>Message frequency varies with your conversation. Message and data rates may apply.</p>

  <h3>Stop or get help</h3>
  <p>Reply <strong>STOP</strong> to any message to opt out. You will get one message confirming
  it, and no more after that. Reply <strong>HELP</strong> for help, or ${Jc()}.</p>

  <h3>Your consent</h3>
  <p>Agreeing to receive texts is not a condition of buying anything from us. Carriers are not
  liable for delayed or undelivered messages.</p>

  <h3>Your number stays with us</h3>
  <p>We do not sell, rent or share your mobile number or your consent to receive texts with
  third parties or affiliates for their marketing. Text messaging originator opt-in data and
  consent are not shared with any third party, except the providers that deliver our messages
  for us.</p>

  <p>See also our <a href="#privacy" data-legal="privacy">privacy policy</a>.</p>
</article>`,W_=()=>`
<article class="legal">
  <span class="eyebrow">Legal</span>
  <h2 class="display h3" id="sheet-title">Privacy policy</h2>
  <p class="muted">Last updated ${Zc}</p>

  <h3>What we collect</h3>
  <p>What you give us: your name, business name, email, phone number and the details of your
  inquiry, through the forms and chat on this website or when you contact us. We also measure
  how the website is used (pages viewed, buttons clicked) without identifying you.</p>

  <h3>How we use it</h3>
  <p>To answer your inquiry, schedule calls, send you what you asked for, and do the work you
  hire us for. If you agree to receive texts, we use your number as described in our
  <a href="#sms-terms" data-legal="sms">SMS terms</a>.</p>

  <h3>Who we share it with</h3>
  <p>We do not sell your personal information. We do not share your phone number or your
  consent to receive texts with third parties for their marketing. We use service providers
  to run this website, our CRM and our messaging (for example, GoHighLevel); they handle your
  information only to provide that service to us.</p>

  <h3>How long we keep it</h3>
  <p>As long as we need it to work with you, or as the law requires. Ask us and we will delete
  it.</p>

  <h3>Your choices</h3>
  <p>You can ask to see, correct or delete what we hold about you, and you can opt out of texts
  at any time by replying STOP. To ask, ${Jc()}.</p>
</article>`,ao={privacy:W_,sms:G_},$_=16e3;function X_(n){return ft.FORM_MODE==="relay"||ft.FORM_MODE==="ghl"?ft.FORM_MODE:/leadconnectorhq\.com|msgsndr\.com|gohighlevel\.com/i.test(n)?"ghl":"relay"}async function q_(n){const e=ft.FORM_ENDPOINT;if(!e)return{ok:!1,confirmed:!1,reason:"not-configured"};const t=JSON.stringify(n);if(t.length>$_)return{ok:!1,confirmed:!1,reason:"too-large"};const i=new AbortController,s=setTimeout(()=>i.abort(),15e3);try{if(X_(e)==="relay"){const a=await fetch(e,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:t,signal:i.signal}),o=await a.json().catch(()=>({}));return!a.ok||o.ok===!1?{ok:!1,confirmed:!1,reason:o.error||`status ${a.status}`}:{ok:!0,confirmed:!0}}const r=Object.fromEntries(Object.entries(n).filter(([,a])=>a===null||typeof a!="object"));return await fetch(e,{method:"POST",mode:"no-cors",body:new URLSearchParams({...r,payload:t}),signal:i.signal}),{ok:!0,confirmed:!1}}catch(r){return{ok:!1,confirmed:!1,reason:r.name==="AbortError"?"timeout":"network"}}finally{clearTimeout(s)}}function Y_(){const n=new URLSearchParams(location.search);return Object.fromEntries([...n].filter(([e])=>e.startsWith("utm_")).map(([e,t])=>[e,t.slice(0,120)]))}const qs=n=>an.find(e=>e.id===n);function j_(){const n=me("#inquiry-form");ft.FORM_PHONE&&!me("#f-phone")&&me("#f-email").insertAdjacentHTML("afterend",'<label for="f-phone">Phone <em>(optional)</em></label><input id="f-phone" name="phone" type="tel" autocomplete="tel" />');const e=me("#form-msg");let t=!1,i=!1,s=!1,r=zl();me("#f-problem").innerHTML='<option value="">Choose one</option>'+wn.map(c=>`<option value="${c.id}">${Q(c.problem)}</option>`).join("")+'<option value="other">Something else</option>';function a(){const c=Wt(),l=me("#f-problem");c.selectedProblemId&&l.value!==c.selectedProblemId&&!n.dataset.touchedProblem&&(l.value=c.selectedProblemId);const u=[],d=wn.find(g=>g.id===c.selectedProblemId);d&&u.push(["Challenge",d.problem,"start"]);const f=qs(c.acceptedPackageId),m=qs(c.recommendedPackageId);f?u.push(["Package",`${f.name} (your choice)`,"packages"]):m?u.push(["Suggested",`${m.name} (a suggestion, not a commitment)`,"packages"]):d&&!d.recommend.packageId&&u.push(["Suggested",d.recommend.label,"projects"]),c.selectedServiceIds.length&&u.push(["Services",c.selectedServiceIds.map(g=>zt(g)?.name).filter(Boolean).join(", "),"packages"]),me("#inq-scope").innerHTML=u.length?`<span class="eyebrow">Your starting point</span><dl class="fields">${u.map(([g,v,p])=>`<div><dt>${Q(g)}</dt><dd>${Q(v)} <button type="button" class="link sm" data-edit="${p}">Change</button></dd></div>`).join("")}</dl>`:'<span class="eyebrow">Your starting point</span><p class="muted">Nothing chosen yet, and that’s fine. Tell us in your own words below, or <button type="button" class="link sm" data-edit="start">pick your bottleneck</button>.</p>'}_r(a),a(),me("#inq-scope").addEventListener("click",c=>{const l=c.target.closest("[data-edit]");l&&si(l.dataset.edit)}),me("#f-problem").addEventListener("change",()=>n.dataset.touchedProblem="1"),n.addEventListener("focusin",()=>{i||(i=!0,pt("sb_inquiry_started",{problem:Wt().selectedProblemId||"none"}))});function o(c){e.className="form-msg err",e.textContent=c}return n.addEventListener("submit",async c=>{if(c.preventDefault(),t)return;const l=Object.fromEntries(new FormData(n));if(l.website)return;const u=(l.name||"").trim(),d=(l.email||"").trim();if(!u)return o("Add your name so we know who we’re talking to."),me("#f-name").focus();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d))return o("Add a valid email so we can send your recommendation."),me("#f-email").focus();if(l.phone&&l.phone.replace(/\D/g,"").length<7)return o("That phone number looks too short. Leave it blank if you prefer email."),me("#f-phone").focus();const f=Wt(),m=l.problem||f.selectedProblemId||"",g=wn.find(w=>w.id===m),v=f.selectedServiceIds.length?Gc(f.selectedServiceIds):null,p=qs(f.acceptedPackageId),h=qs(f.recommendedPackageId),[D,...y]=u.split(/\s+/),x=Y_(),I=["sb-inquiry",p&&`sb-pkg-${p.id}`,g&&`sb-problem-${g.id}`,v?.custom&&"sb-custom",v?.projects.length&&"sb-project",l.performance&&"sb-performance",f.communityInterest&&"sb-community-interest"].filter(Boolean),P={schema:"system-based.inquiry.v2",catalogVersion:Ev,submittedAt:new Date().toISOString(),first_name:D,last_name:y.join(" "),full_name:u,email:d,phone:(l.phone||"").trim(),company_name:(l.business||"").trim(),tags:I.join(","),sb_interest:p?`${p.name} package`:v?.custom?"Custom proposal":g?g.recommend.label:"Not sure yet",sb_package:p?.name||"",sb_services:f.selectedServiceIds.join(", "),sb_projects:v?v.projects.join(", "):"",sb_system:g?Vc(g.recommend.system).name:"",sb_need:g?g.problem:m==="other"?"Something else":"",sb_custom_proposal:v?.custom?"yes":"no",sb_performance:l.performance?"yes":"no",sb_message:(l.message||"").trim().slice(0,2e3),sb_source_page:location.href.slice(0,300),sb_problem_id:m,sb_scenario_id:f.scenarioId,sb_recommended_package:h?.id||"",sb_accepted_package:p?.id||"",sb_intake_source:"website_inquiry",sb_next_step:l.next_step||"",sb_marketing_consent:l.consent?"yes":"no",sb_community_interest:f.communityInterest?"yes":"no",sb_community_entry_point:f.communityEntryPoint||"",sb_scope_version:"2",sb_request_id:r,utm_source:x.utm_source||"",utm_medium:x.utm_medium||"",utm_campaign:x.utm_campaign||"",utm_content:x.utm_content||""};t=!0;const N=me("button[type=submit]",n);N.disabled=!0,N.setAttribute("aria-busy","true"),e.className="form-msg",e.textContent="Sending…";const O=await q_(P);if(t=!1,N.disabled=!1,N.removeAttribute("aria-busy"),!O.ok){const w={"not-configured":ft.CONTACT_EMAIL?`Online sending isn’t switched on yet. Please email ${ft.CONTACT_EMAIL} and we’ll pick it up from there.`:"Online sending isn’t switched on yet, so nothing was sent. Your details are still here.",timeout:"That took too long and may not have gone through. Your details are still here: try again."};return o(w[O.reason]||"That didn’t go through. Your details are still here: try again in a moment.")}s=!0,pt("sb_inquiry_submitted",{problem:m||"none",package:p?.id||""}),v_(r),r=zl();const b=wi(ft.BOOKING_URL);me("#inquiry-done").innerHTML=`<h3 class="display">Scope received.</h3>
      <p class="lede">Thanks, ${Q(D)}. We’ll look at what you shared and reply personally with a recommendation.</p>
      ${O.confirmed?"":`<p class="fine-l">Sent from this browser. If you haven’t heard from us within a business day, ${ft.CONTACT_EMAIL?`email ${Q(ft.CONTACT_EMAIL)}`:"send it again"} so nothing gets lost.</p>`}
      ${b?ft.BOOKING_EMBED?`<p class="lede">Want to skip the back-and-forth? Pick a time for a short fit call:</p><iframe class="booking" src="${Q(b)}" title="Book your fit call" loading="lazy"></iframe>`:`<a class="btn primary" href="${Q(b)}" target="_blank" rel="noopener" data-booking>Pick a time ↗</a>`:""}`,n.hidden=!0,me("#inquiry-done").hidden=!1,me("#inquiry-done").focus?.()}),document.addEventListener("click",c=>{c.target.closest("[data-booking]")&&pt("sb_booking_link_clicked")}),{busy:()=>t||s||n.contains(document.activeElement),go(c){Sn({journeySource:c||Wt().journeySource}),si("inquiry"),setTimeout(()=>me("#f-name")?.focus({preventScroll:!0}),Pt?0:700)}}}const Qc=n=>an.find(e=>e.id===n),eu=L_(),K_=n=>{try{return n()}catch(e){return console.warn(e),null}};document.documentElement.classList.add("js");Pt&&document.documentElement.classList.add("reduced");me("#year").textContent=new Date().getFullYear();{const n=Xc(ft.PHONE);rt("[data-phone]").forEach(e=>{n&&(e.href="tel:"+n.href,e.textContent=n.label,e.hidden=!1)}),rt("[data-phone-wrap]").forEach(e=>e.hidden=!n)}const tu=n=>n&&n.value!=null&&(n.approved||ft.SHOW_PROPOSED),Z_=n=>n.approved?"":' <span class="proposed">Proposed</span>',J_=n=>"$"+n.toLocaleString("en-US"),On=(n,e=J_,t="Confirmed after scoping")=>tu(n)?`${e(n.value)}${Z_(n)}`:`<span class="muted">${t}</span>`,Q_={"setup+managed":"Set up + managed",managed:"Managed monthly",project:"One-time project","project|add-on":"Project or add-on"};rt("[data-logo]").forEach(n=>{const e=n.dataset.logo==="tagline";n.innerHTML=`${gr(28)}<i class="rule"></i><span style="display:grid;gap:6px"><span class="word chrome">System-Based</span>${e?'<span style="font:400 10px var(--sb-font-body);letter-spacing:.55em;color:var(--muted)">SYSTEMS OVER LUCK.</span>':""}</span>`});const ex=me("#nav"),nu=()=>ex.classList.toggle("scrolled",scrollY>30);addEventListener("scroll",nu,{passive:!0});nu();const Lo=me(".burger"),Xl=me("#menu"),ls=n=>{document.body.classList.toggle("menu-open",n),document.body.classList.toggle("locked",n),Lo.setAttribute("aria-expanded",n),Xl.setAttribute("aria-hidden",!n),n&&me("a",Xl).focus({preventScroll:!0})};Lo.addEventListener("click",()=>ls(!document.body.classList.contains("menu-open")));rt("#menu a").forEach(n=>n.addEventListener("click",()=>ls(!1)));addEventListener("keydown",n=>{n.key==="Escape"&&document.body.classList.contains("menu-open")&&(ls(!1),Lo.focus())});const tx=rt(".nav-links a"),nx=new IntersectionObserver(n=>n.forEach(e=>{e.isIntersecting&&tx.forEach(t=>t.classList.toggle("active",t.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});["work","find","systems","luke","faq"].forEach(n=>nx.observe(document.getElementById(n)));const iu=new IntersectionObserver(n=>n.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),iu.unobserve(e.target))}),{rootMargin:"0px 0px -6% 0px"});rt("[data-reveal]").forEach(n=>iu.observe(n));const xr=me(".hero"),yr=eu&&!Pt&&vr.get("sb-intro")!=="seen";let oo=null;const su=()=>{document.body.classList.remove("intro"),xr.classList.add("ready"),vr.set("sb-intro","seen")};yr||document.body.classList.remove("intro");eu?(oo=K_(()=>N_(me("#hero-canvas"),{intro:yr,onLocked:()=>xr.classList.add("ready"),onIntroEnd:su})),!oo&&!Pt&&ql()):ql();yr||setTimeout(()=>xr.classList.add("ready"),Pt?0:300);function ql(){document.body.classList.remove("intro"),me("#hero-canvas").replaceWith(Object.assign(new Image,{src:$c,className:"poster",alt:""})),xr.classList.add("ready")}const ru=()=>oo?.skip();me("#intro-skip").addEventListener("click",ru);["wheel","touchstart","keydown"].forEach(n=>addEventListener(n,()=>document.body.classList.contains("intro")&&ru(),{passive:!0}));yr&&setTimeout(()=>document.body.classList.contains("intro")&&su(),7e3);me("#rail").innerHTML=kn.map(n=>`<button type="button" class="chip" data-explore="${n.code}">${Q(n.name)}</button>`).join("");if(ft.PORTRAIT_URL){const n=new Image;n.alt="Luke Meeson, founder of System-Based",n.decoding="async",n.onload=()=>{const e=me("#portrait");e.replaceChildren(n),e.classList.add("has-photo")},n.src=ft.PORTRAIT_URL}const er=j_(),au=n=>{n.recommend.packageId?lx(n.recommend.packageId):ou()};F_({onSeeIncluded:()=>au({recommend:{packageId:Wt().recommendedPackageId}})});V_({onChoose:au});const ix=n=>{fs("composer"),si("systems");const e=document.getElementById("cg-"+n);e&&(e.classList.remove("focus"),e.offsetWidth,e.classList.add("focus")),pt("sb_system_explored",{system:n})},sx=Bv.filter(n=>n.published),rx={live:"Live project",demo:"Working demo",soon:"Concept / in progress"},ax={site:"Website",demo:"Demo",brand:"Brand",ai:"AI & software"};b_();const ox=an.some(n=>!n.implementation.approved||!n.management.approved);ox&&ft.SHOW_PROPOSED&&(me("#draft-note").hidden=!1,me("#draft-note").innerHTML='<span class="proposed">Proposed</span> Prices marked this way are under review and can change before you sign.');const ur=me("#config-toggle"),br=()=>{const n=me('[aria-pressed="true"]',ur),e=me(".thumb",ur);e.style.left=n.offsetLeft+"px",e.style.width=n.offsetWidth+"px"};function fs(n){rt("[data-view]",ur).forEach(e=>e.setAttribute("aria-pressed",e.dataset.view===n)),me("#view-packages").hidden=n!=="packages",me("#view-composer").hidden=n!=="composer",me("#view-projects").hidden=n!=="projects",br(),n==="composer"&&pt("sb_composer_opened",{},{once:!0}),n==="projects"&&pt("sb_projects_opened",{},{once:!0})}function ou(){fs("projects"),si("systems")}ur.addEventListener("click",n=>{const e=n.target.closest("[data-view]");e&&fs(e.dataset.view)});requestAnimationFrame(br);addEventListener("resize",br);document.fonts?.ready.then(br);const lu=n=>kn.filter(e=>n.services.some(t=>zt(t).system===e.code));function cu(){const{recommendedPackageId:n,acceptedPackageId:e}=Wt();me("#plans").innerHTML=an.map(t=>{const i=n===t.id,s=e===t.id;return`<article class="plan${i?" recommended":""}${s?" accepted":""}" id="pkg-${t.id}">
      ${s?'<span class="badge">Your choice</span>':i?'<span class="badge">Suggested for you</span>':""}
      <h3>${Q(t.name)}</h3>
      <p class="fit">${Q(Wc[t.id])}</p>
      <div class="sys-chips">${lu(t).map(r=>`<span>${Q(r.name)}</span>`).join("<i>+</i>")}</div>
      <div class="fee-rows">
        <div class="fee"><span>Implementation</span><strong>${On(t.implementation)}</strong><em>one-time</em></div>
        <div class="fee"><span>Management</span><strong>${On(t.management)}</strong><em>per month</em></div>
        <div class="fee"><span>Term</span><strong>${On(t.term,r=>r)}</strong></div>
      </div>
      <p class="count">${t.services.length} services included</p>
      <div style="display:grid;gap:10px;margin-top:auto">
        <button type="button" class="btn ${i||s?"primary":""}" data-accept="${t.id}">${s?"Selected · continue":`Start with ${Q(t.name)}`}</button>
        <button type="button" class="link" data-plan="${t.id}" style="justify-self:center;font-size:14px">See what’s included →</button>
      </div>
    </article>`}).join("")+`<article class="plan custom-plan"><h3>Custom project</h3><p class="fit">For a bounded design, build, software or automation requirement.</p>
      <p class="muted">Pick exactly the services you need, or scope a one-time build.</p>
      <div style="display:grid;gap:10px;margin-top:auto">
        <button type="button" class="btn" data-view-composer>Build your own</button>
        <button type="button" class="link" data-view-projects style="justify-self:center;font-size:14px">See one-time projects →</button>
      </div></article>`}cu();function lx(n){fs("packages"),si("packages");const e=document.getElementById("pkg-"+n);e&&(e.classList.remove("focus"),e.offsetWidth,e.classList.add("focus"),pt("sb_package_viewed",{package:n}))}const cx=[...new Set(an.flatMap(n=>[...n.services,...n.addOns]))];me("#matrix").innerHTML=`<table class="matrix"><thead><tr><th>Service</th>${an.map(n=>`<th>${Q(n.name)}</th>`).join("")}</tr></thead><tbody>${kn.map(n=>`<tr class="grp"><td colspan="${an.length+1}">${Q(n.name)}</td></tr>`+cx.filter(e=>zt(e).system===n.code).map(e=>`<tr><td>${Q(zt(e).name)}</td>${an.map(t=>t.services.includes(e)?'<td class="yes">✓</td>':t.addOns.includes(e)?'<td class="add">Add-on</td>':'<td class="no">—</td>').join("")}</tr>`).join("")).join("")}<tr><td>Usage limits (lines, minutes, posts, edit hours)</td>${an.map(n=>`<td>${On(n.limits,e=>e,"Set during scoping")}</td>`).join("")}</tr></tbody></table>`;me("#compare-btn").addEventListener("click",n=>{const e=me("#matrix");e.hidden=!e.hidden,n.currentTarget.setAttribute("aria-expanded",!e.hidden),n.currentTarget.textContent=e.hidden?"See every service compared":"Hide comparison"});me("#comp-list").innerHTML=kn.map(n=>`<fieldset class="comp-group" id="cg-${n.code}"><legend>${Q(n.name)}</legend><p class="cg-line">${Q(Cv[n.code])}</p>${Rv(n.code).map(e=>`<label class="comp-item"><input type="checkbox" value="${e.code}" id="c-${e.code}" />
        <span><strong>${Q(e.name)}</strong><em>${Q(e.deliverables)}</em></span><span class="badge">${Q_[e.soldAs]}</span></label>`).join("")}</fieldset>`).join("");me("#comp-list").addEventListener("change",n=>{if(n.target.type!=="checkbox")return;jc(n.target.value)&&pt("sb_service_added",{service:n.target.value})});function uu(){const n=Wt().selectedServiceIds;rt("#comp-list input").forEach(s=>s.checked=n.includes(s.value));const e=me("#comp-sum");if(!n.length){e.innerHTML=`<div class="eyebrow">Your scope</div><h3 class="display">Choose the services you need.</h3>
      <p class="muted">We’ll point out the closest package, or treat it as a custom proposal.</p>`;return}const t=Gc(n),i=t.pkg&&!t.custom;e.innerHTML=`
    <div class="eyebrow">Your scope · ${n.length} service${n.length>1?"s":""}</div>
    <h3 class="display">${i?`Closest fit: ${Q(t.pkg.name)}`:"A custom proposal"}</h3>
    <p class="muted">${i?`${Q(t.pkg.name)} covers your recurring selections${t.unused.length?` and includes ${t.unused.length} more services`:""}. Picking it is up to you.`:"Your mix doesn’t match one package. We’ll scope it service by service after a short call."}</p>
    <ul class="scope-list">${n.map(s=>`<li>${Q(zt(s).name)}<button type="button" class="link sm" data-add="${s}">Remove</button></li>`).join("")}</ul>
    ${t.projects.length?`<p class="muted">Quoted as one-time projects: ${t.projects.map(s=>Q(zt(s).name)).join(", ")}.</p>`:""}
    <p class="fine-l">An estimate to start the conversation, not a quote or a checkout.</p>
    <div class="need-actions">
      <button type="button" class="btn primary" data-book data-from="composer">Send this scope →</button>
      ${i?`<button type="button" class="link" data-accept="${t.pkg.id}">Choose ${Q(t.pkg.name)}</button>`:""}
      <button type="button" class="link" id="comp-clear">Clear</button>
    </div>`}me("#builds").innerHTML=Tv.map(n=>`<button type="button" class="build" data-project="${n.code}"><strong>${Q(n.name)}</strong><span>${Q(n.note)}</span><em>${tu(n.from)?`From ${On(n.from)}`:"Quoted after scoping"} →</em></button>`).join("");me("#process").innerHTML=Av.map((n,e)=>`<li><b>${String(e+1).padStart(2,"0")}</b><strong>${Q(n.step)}</strong><span>${Q(n.note)}</span></li>`).join("");me("#faq-list").innerHTML=Lv.map(n=>`<details><summary>${Q(n.q)}</summary><p>${Q(n.a)}</p></details>`).join("");rt("#faq-list details").forEach(n=>n.addEventListener("toggle",()=>{n.open&&rt("#faq-list details").forEach(e=>e!==n&&(e.open=!1))}));function du(){const n=Wt(),e=n.selectedServiceIds.length,t=me("#scope-bar"),i=e?`${e} service${e>1?"s":""} in your scope`:n.acceptedPackageId?`${Qc(n.acceptedPackageId).name} selected`:"";t.hidden=!i,t.innerHTML=i?`<span class="dot"></span>${Q(i)} <b>Review →</b>`:""}me("#scope-bar").addEventListener("click",()=>er.go("scope-bar"));_r(()=>{cu(),uu(),du()});uu();du();const Bt=me("#sheet"),Mi=me(".sheet-panel",Bt),dr=me("#sheet-body");let lo=null,hu=0;function ps(n,e){clearTimeout(hu);const t=Bt.classList.contains("open");lo=t?lo:document.activeElement,dr.innerHTML=n,Mi.scrollTop=0,Bt.classList.remove("closing"),Bt.setAttribute("aria-hidden","false"),document.body.classList.add("locked");const i=Mi.getBoundingClientRect();Mi.style.setProperty("--ox",(e?.clientX??innerWidth/2)-i.left+"px"),Mi.style.setProperty("--oy",(e?.clientY??innerHeight/2)-i.top+"px"),t&&(Bt.classList.remove("open"),Mi.offsetWidth),requestAnimationFrame(()=>{Bt.classList.add("open"),me(".sheet-close",Bt).focus({preventScroll:!0})})}function Qi(){Bt.classList.contains("open")&&(Bt.classList.add("closing"),Bt.classList.remove("open"),Bt.setAttribute("aria-hidden","true"),document.body.classList.remove("locked"),hu=setTimeout(()=>dr.innerHTML="",500),lo?.focus?.({preventScroll:!0}))}Bt.addEventListener("click",n=>n.target.closest("[data-close]")&&Qi());addEventListener("keydown",n=>{if(Bt.classList.contains("open")&&(n.key==="Escape"&&Qi(),n.key==="Tab")){const e=rt("button, a[href], input, select, textarea, iframe",Mi).filter(t=>!t.disabled&&t.offsetParent!==null);if(!e.length)return;n.shiftKey&&document.activeElement===e[0]?(e.at(-1).focus(),n.preventDefault()):!n.shiftKey&&document.activeElement===e.at(-1)&&(e[0].focus(),n.preventDefault())}});function ux(n,e){const t=Qc(n);pt("sb_package_viewed",{package:n}),ps(`<div class="sh-copy" style="max-width:980px;margin:0 auto">
      <div class="sh-block"><div class="eyebrow">Package</div><h2 class="display" id="sheet-title">${Q(t.name)}</h2><p class="lede">${Q(Wc[t.id])}</p></div>
      <div class="fee-rows">
        <div class="fee"><span>Implementation</span><strong>${On(t.implementation)}</strong><em>one-time</em></div>
        <div class="fee"><span>Management</span><strong>${On(t.management)}</strong><em>per month</em></div>
        <div class="fee"><span>Term</span><strong>${On(t.term,i=>i)}</strong></div>
      </div>
      <div class="pkg-groups">${lu(t).map(i=>`<div class="sh-block"><h4>${Q(i.name)}</h4><ul class="ticks">${t.services.filter(s=>zt(s).system===i.code).map(s=>`<li><span><strong>${Q(zt(s).name)}</strong><em>${Q(zt(s).deliverables)}</em></span></li>`).join("")}</ul></div>`).join("")}</div>
      <div class="sh-block"><h4>Can be added</h4><div class="syschips">${t.addOns.map(i=>`<span class="chip sm">${Q(zt(i).name)}</span>`).join("")}</div></div>
      <div class="sh-ctas"><button type="button" class="btn primary" data-accept="${t.id}">Start with ${Q(t.name)}</button>${t.performance?'<button type="button" class="btn" data-performance>Performance pricing</button>':""}</div>
    </div>`,e)}function dx(n){const e=ft.SHOW_PROPOSED;ps(`<div class="sh-copy" style="max-width:900px;margin:0 auto">
      <div class="sh-block"><div class="eyebrow">Performance pricing · <span class="proposed">Under review</span></div>
        <h2 class="display" id="sheet-title">Pay on results.</h2>
        <p class="lede">${e?Q(Bl.summary):"For some marketing engagements, part of the fee can be tied to results instead of a flat monthly fee. It needs marketing run by us and tracking we can verify. Exact terms are confirmed during scoping."}</p></div>
      ${e?`<div class="rules">${Bl.rules.map(([t,i])=>`<div><dt>${Q(t)}</dt><dd>${Q(i)}</dd></div>`).join("")}</div>`:""}
      <div class="sh-ctas"><button type="button" class="btn primary" data-book data-from="performance" data-perf="1">Ask about performance pricing</button></div>
    </div>`,n)}function fu(n){return n.video?`<video src="${n.video}" poster="${n.poster||""}" autoplay muted loop playsinline></video>`:`<img src="${n.img}" alt="" />`}let co=null;function hx(n,e){const t=sx[n];co=t;const i=t.links.map(r=>({...r,url:wi(r.url)})).filter(r=>r.url),s=[t.problem&&`<div class="sh-block"><h4>The problem</h4><p>${Q(t.problem)}</p></div>`,t.solution?.length&&`<div class="sh-block"><h4>Services used</h4><div class="syschips">${t.solution.map(r=>`<span class="chip sm">${Q(zt(r).name)}</span>`).join("")}</div></div>`,t.technology?.length&&`<div class="sh-block"><h4>Technology</h4><div class="syschips">${t.technology.map(r=>`<span class="chip sm">${Q(r)}</span>`).join("")}</div></div>`,t.process?.length&&`<div class="sh-block"><h4>Process</h4><ol class="mini-steps">${t.process.map(r=>`<li>${Q(r)}</li>`).join("")}</ol></div>`,t.results?.length?`<div class="sh-block"><h4>Results</h4><dl class="fields">${t.results.map(r=>`<div><dt>${Q(r.metric)}</dt><dd>${Q(r.value)} <span class="muted">· ${Q(r.period)} · ${Q(r.source)}</span></dd></div>`).join("")}</dl></div>`:t.observed&&`<div class="sh-block"><h4>What changed</h4><p>${Q(t.observed)}</p></div>`].filter(Boolean).join("");ps(`<div class="sh-work">
      <div class="gallery" id="gallery">${t.media[0]?fu(t.media[0]):`<div class="work-media" style="height:100%"><div class="placeholder"><span class="ph-glyph">${gr(80)}</span></div></div>`}</div>
      ${t.media.length>1?`<div class="thumbs">${t.media.map((r,a)=>`<button type="button" data-media="${a}" aria-current="${a===0}" aria-label="Show item ${a+1}"><img src="${r.poster||r.img}" alt="" /></button>`).join("")}</div>`:""}
      <div class="sh-copy">
        <div class="sh-block full">
          <div class="work-meta"><span class="pill ${t.status}">${rx[t.status]}</span><span>${Q(ax[t.type]||"")}</span><span>${Q(t.client)}</span></div>
          <h2 class="display" id="sheet-title">${Q(t.title)}</h2>
          <p class="lede">${Q(t.about)}</p>
          <div class="sh-ctas" style="margin-top:10px">
            ${i.map((r,a)=>`<a class="btn ${a?"":"primary"}" href="${Q(r.url)}" target="_blank" rel="noopener">${Q(r.label)} ↗</a>`).join("")}
            ${t.status==="soon"?'<button type="button" class="btn primary" data-book data-from="work">Ask about this build</button>':""}
          </div>
        </div>
        <div>${s}</div>
        <div>${t.built?.length?`<div class="sh-block"><h4>What we built</h4><ul class="ticks" style="grid-template-columns:1fr">${t.built.map(r=>`<li>${Q(r)}</li>`).join("")}</ul></div>`:""}
          ${t.systems.length?`<div class="sh-block" style="margin-top:14px"><h4>Systems</h4><div class="syschips">${t.systems.map(r=>`<button type="button" class="chip" data-explore="${r}">${Q(Vc(r).name)}</button>`).join("")}</div></div>`:""}</div>
      </div>
    </div>`,e)}dr.addEventListener("click",n=>{const e=n.target.closest("[data-media]");e&&co&&(me("#gallery").innerHTML=fu(co.media[+e.dataset.media]),rt("[data-media]",dr).forEach(t=>t.setAttribute("aria-current",t===e)))});document.addEventListener("click",n=>{const e=n.target;e.closest("[data-hero-primary]")&&pt("sb_hero_primary_click");const t=e.closest("[data-legal]");if(t&&ao[t.dataset.legal])return n.preventDefault(),ls(!1),ps(ao[t.dataset.legal](),n);const i=e.closest("[data-book]");if(i&&!i.disabled)return n.preventDefault(),i.dataset.perf&&(me("#f-perf").checked=!0),ls(!1),Qi(),er.go(i.dataset.from);const s=e.closest("[data-accept]");if(s){const u=s.dataset.accept;return Sn({acceptedPackageId:u}),pt("sb_package_selected",{package:u}),Qi(),er.go("package")}const r=e.closest("[data-project]");if(r){const u=new Set(Wt().selectedServiceIds);return u.add(r.dataset.project),Sn({selectedServiceIds:[...u],customScope:!0}),pt("sb_service_added",{service:r.dataset.project}),er.go("project")}const a=e.closest("[data-explore]");if(a)return Qi(),ix(a.dataset.explore);if(e.closest("[data-view-composer]"))return fs("composer");if(e.closest('[data-view-projects], a[href="#projects"]'))return n.preventDefault(),ou();const o=e.closest("[data-plan]");if(o)return ux(o.dataset.plan,n);if(e.closest("[data-performance]"))return dx(n);const c=e.closest("[data-work]");if(c)return hx(+c.dataset.work,n);if(e.closest("#comp-clear"))return Sn({selectedServiceIds:[]});const l=e.closest("[data-add]");l&&jc(l.dataset.add)&&pt("sb_service_added",{service:l.dataset.add})});function pu(){const n={"#privacy":"privacy","#sms-terms":"sms","#sms":"sms"}[location.hash];n&&ps(ao[n]())}addEventListener("hashchange",pu);pu();
