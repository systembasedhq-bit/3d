(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const po="180",Pu=0,Go=1,Du=2,nc=1,Iu=2,xn=3,kn=0,Dt=1,sn=2,bn=0,Ai=1,ha=2,Wo=3,$o=4,Uu=5,Jn=100,Nu=101,Ou=102,Fu=103,ku=104,Bu=200,zu=201,Hu=202,Vu=203,fa=204,pa=205,Gu=206,Wu=207,$u=208,Xu=209,qu=210,ju=211,Yu=212,Ku=213,Zu=214,ma=0,ga=1,va=2,Pi=3,_a=4,xa=5,ya=6,ba=7,ic=0,Ju=1,Qu=2,On=0,sc=1,rc=2,ac=3,mo=4,oc=5,lc=6,cc=7,uc=300,Di=301,Ii=302,Ma=303,Sa=304,gr=306,wa=1e3,ei=1001,ir=1002,Jt=1003,ed=1004,Ss=1005,rn=1006,Rr=1007,ti=1008,ln=1009,dc=1010,hc=1011,as=1012,go=1013,ni=1014,yn=1015,on=1016,vo=1017,_o=1018,os=1020,fc=35902,pc=35899,mc=1021,gc=1022,Zt=1023,ls=1026,cs=1027,vc=1028,xo=1029,_c=1030,yo=1031,bo=1033,Ks=33776,Zs=33777,Js=33778,Qs=33779,Ea=35840,Ta=35841,Aa=35842,Ra=35843,Ca=36196,La=37492,Pa=37496,Da=37808,Ia=37809,Ua=37810,Na=37811,Oa=37812,Fa=37813,ka=37814,Ba=37815,za=37816,Ha=37817,Va=37818,Ga=37819,Wa=37820,$a=37821,Xa=36492,qa=36494,ja=36495,Ya=36283,Ka=36284,Za=36285,Ja=36286,td=3200,nd=3201,xc=0,id=1,In="",At="srgb",Ui="srgb-linear",sr="linear",tt="srgb",oi=7680,Xo=519,sd=512,rd=513,ad=514,yc=515,od=516,ld=517,cd=518,ud=519,qo=35044,jo="300 es",an=2e3,rr=2001;class zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cr=Math.PI/180,Qa=180/Math.PI;function Hi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function dd(n,e){return(n%e+e)%e}function Lr(n,e,t){return(1-t)*n+t*e}function $i(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Lt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ms{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3];const f=r[a+0],m=r[a+1],v=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=v,e[t+3]=_;return}if(d!==_||c!==f||l!==m||u!==v){let p=1-o;const h=c*f+l*m+u*v+d*_,D=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const U=Math.sqrt(b),I=Math.atan2(U,h*D);p=Math.sin(p*I)/U,o=Math.sin(o*I)/U}const y=o*D;if(c=c*p+f*y,l=l*p+m*y,u=u*p+v*y,d=d*p+_*y,p===1-o){const U=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=U,l*=U,u*=U,d*=U}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],f=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+u*d+c*m-l*f,e[t+1]=c*v+u*f+l*d-o*m,e[t+2]=l*v+u*m+o*f-c*d,e[t+3]=u*v-o*d-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),f=c(i/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*m*v,this._y=l*m*d-f*u*v,this._z=l*u*v+f*m*d,this._w=l*u*d-f*m*v;break;case"YXZ":this._x=f*u*d+l*m*v,this._y=l*m*d-f*u*v,this._z=l*u*v-f*m*d,this._w=l*u*d+f*m*v;break;case"ZXY":this._x=f*u*d-l*m*v,this._y=l*m*d+f*u*v,this._z=l*u*v+f*m*d,this._w=l*u*d-f*m*v;break;case"ZYX":this._x=f*u*d-l*m*v,this._y=l*m*d+f*u*v,this._z=l*u*v-f*m*d,this._w=l*u*d+f*m*v;break;case"YZX":this._x=f*u*d+l*m*v,this._y=l*m*d+f*u*v,this._z=l*u*v-f*m*d,this._w=l*u*d-f*m*v;break;case"XZY":this._x=f*u*d-l*m*v,this._y=l*m*d-f*u*v,this._z=l*u*v+f*m*d,this._w=l*u*d+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>d){const m=2*Math.sqrt(1+i-o-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){const m=2*Math.sqrt(1+o-i-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,i=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pr.copy(this).projectOnVector(e),this.sub(Pr)}reflect(e){return this.sub(Pr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pr=new G,Yo=new ms;class $e{constructor(e,t,i,s,r,a,o,c,l){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],m=i[5],v=i[8],_=s[0],p=s[3],h=s[6],D=s[1],b=s[4],y=s[7],U=s[2],I=s[5],O=s[8];return r[0]=a*_+o*D+c*U,r[3]=a*p+o*b+c*I,r[6]=a*h+o*y+c*O,r[1]=l*_+u*D+d*U,r[4]=l*p+u*b+d*I,r[7]=l*h+u*y+d*O,r[2]=f*_+m*D+v*U,r[5]=f*p+m*b+v*I,r[8]=f*h+m*y+v*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,f=o*c-u*r,m=l*r-a*c,v=t*d+i*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=d*_,e[1]=(s*l-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Dr.makeScale(e,t)),this}rotate(e){return this.premultiply(Dr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Dr=new $e;function bc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hd(){const n=ar("canvas");return n.style.display="block",n}const Ko={};function us(n){n in Ko||(Ko[n]=!0,console.warn(n))}function fd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Zo=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jo=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){const n={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(s.r=Mn(s.r),s.g=Mn(s.g),s.b=Mn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ui]:{primaries:e,whitePoint:i,transfer:sr,toXYZ:Zo,fromXYZ:Jo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:Zo,fromXYZ:Jo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),n}const Je=pd();function Mn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ri(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let li;class md{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{li===void 0&&(li=ar("canvas")),li.width=e.width,li.height=e.height;const s=li.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=li}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ar("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mn(t[i]/255)*255):t[i]=Mn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gd=0;class Mo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ir(s[a].image)):r.push(Ir(s[a]))}else r=Ir(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ir(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?md.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vd=0;const Ur=new G;class Rt extends zi{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,i=ei,s=ei,r=rn,a=ti,o=Zt,c=ln,l=Rt.DEFAULT_ANISOTROPY,u=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Hi(),this.name="",this.source=new Mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ur).x}get height(){return this.source.getSize(Ur).y}get depth(){return this.source.getSize(Ur).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wa:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wa:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=uc;Rt.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,i=0,s=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],m=c[5],v=c[9],_=c[2],p=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(v+p)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,y=(m+1)/2,U=(h+1)/2,I=(u+f)/4,O=(d+_)/4,k=(v+p)/4;return b>y&&b>U?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=I/i,r=O/i):y>U?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=I/s,r=k/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=O/r,s=k/r),this.set(i,s,r,t),this}let D=Math.sqrt((p-v)*(p-v)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(D)<.001&&(D=1),this.x=(p-v)/D,this.y=(d-_)/D,this.z=(f-u)/D,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _d extends zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new Rt(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xt extends _d{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Mc extends Rt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xd extends Rt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gs{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qt):qt.fromBufferAttribute(r,a),qt.applyMatrix4(e.matrixWorld),this.expandByPoint(qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ws.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ws.copy(i.boundingBox)),ws.applyMatrix4(e.matrixWorld),this.union(ws)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qt),qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xi),Es.subVectors(this.max,Xi),ci.subVectors(e.a,Xi),ui.subVectors(e.b,Xi),di.subVectors(e.c,Xi),Tn.subVectors(ui,ci),An.subVectors(di,ui),Hn.subVectors(ci,di);let t=[0,-Tn.z,Tn.y,0,-An.z,An.y,0,-Hn.z,Hn.y,Tn.z,0,-Tn.x,An.z,0,-An.x,Hn.z,0,-Hn.x,-Tn.y,Tn.x,0,-An.y,An.x,0,-Hn.y,Hn.x,0];return!Nr(t,ci,ui,di,Es)||(t=[1,0,0,0,1,0,0,0,1],!Nr(t,ci,ui,di,Es))?!1:(Ts.crossVectors(Tn,An),t=[Ts.x,Ts.y,Ts.z],Nr(t,ci,ui,di,Es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const fn=[new G,new G,new G,new G,new G,new G,new G,new G],qt=new G,ws=new gs,ci=new G,ui=new G,di=new G,Tn=new G,An=new G,Hn=new G,Xi=new G,Es=new G,Ts=new G,Vn=new G;function Nr(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Vn.fromArray(n,r);const o=s.x*Math.abs(Vn.x)+s.y*Math.abs(Vn.y)+s.z*Math.abs(Vn.z),c=e.dot(Vn),l=t.dot(Vn),u=i.dot(Vn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const yd=new gs,qi=new G,Or=new G;class So{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):yd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qi.subVectors(e,this.center);const t=qi.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qi,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Or.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qi.copy(e.center).add(Or)),this.expandByPoint(qi.copy(e.center).sub(Or))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const pn=new G,Fr=new G,As=new G,Rn=new G,kr=new G,Rs=new G,Br=new G;class bd{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pn.copy(this.origin).addScaledVector(this.direction,t),pn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Fr.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),Rn.copy(this.origin).sub(Fr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(As),o=Rn.dot(this.direction),c=-Rn.dot(As),l=Rn.lengthSq(),u=Math.abs(1-a*a);let d,f,m,v;if(u>0)if(d=a*c-o,f=a*o-c,v=r*u,d>=0)if(f>=-v)if(f<=v){const _=1/u;d*=_,f*=_,m=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f<=-v?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=v?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fr).addScaledVector(As,f),m}intersectSphere(e,t){pn.subVectors(e.center,this.origin);const i=pn.dot(this.direction),s=pn.dot(pn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pn)!==null}intersectTriangle(e,t,i,s,r){kr.subVectors(t,e),Rs.subVectors(i,e),Br.crossVectors(kr,Rs);let a=this.direction.dot(Br),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rn.subVectors(this.origin,e);const c=o*this.direction.dot(Rs.crossVectors(Rn,Rs));if(c<0)return null;const l=o*this.direction.dot(kr.cross(Rn));if(l<0||c+l>a)return null;const u=-o*Rn.dot(Br);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,i,s,r,a,o,c,l,u,d,f,m,v,_,p){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,d,f,m,v,_,p)}set(e,t,i,s,r,a,o,c,l,u,d,f,m,v,_,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=v,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/hi.setFromMatrixColumn(e,0).length(),r=1/hi.setFromMatrixColumn(e,1).length(),a=1/hi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*u,m=a*d,v=o*u,_=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=m+v*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=v+m*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,m=c*d,v=l*u,_=l*d;t[0]=f+_*o,t[4]=v*o-m,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-v,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,m=c*d,v=l*u,_=l*d;t[0]=f-_*o,t[4]=-a*d,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,m=a*d,v=o*u,_=o*d;t[0]=c*u,t[4]=v*l-m,t[8]=f*l+_,t[1]=c*d,t[5]=_*l+f,t[9]=m*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,m=a*l,v=o*c,_=o*l;t[0]=c*u,t[4]=_-f*d,t[8]=v*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*d+v,t[10]=f-_*d}else if(e.order==="XZY"){const f=a*c,m=a*l,v=o*c,_=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+_,t[5]=a*u,t[9]=m*d-v,t[2]=v*d-m,t[6]=o*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Md,e,Sd)}lookAt(e,t,i){const s=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Cn.crossVectors(i,Ot),Cn.lengthSq()===0&&(Math.abs(i.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Cn.crossVectors(i,Ot)),Cn.normalize(),Cs.crossVectors(Ot,Cn),s[0]=Cn.x,s[4]=Cs.x,s[8]=Ot.x,s[1]=Cn.y,s[5]=Cs.y,s[9]=Ot.y,s[2]=Cn.z,s[6]=Cs.z,s[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],m=i[13],v=i[2],_=i[6],p=i[10],h=i[14],D=i[3],b=i[7],y=i[11],U=i[15],I=s[0],O=s[4],k=s[8],S=s[12],E=s[1],z=s[5],V=s[9],ee=s[13],J=s[2],ne=s[6],te=s[10],ie=s[14],P=s[3],re=s[7],ue=s[11],pe=s[15];return r[0]=a*I+o*E+c*J+l*P,r[4]=a*O+o*z+c*ne+l*re,r[8]=a*k+o*V+c*te+l*ue,r[12]=a*S+o*ee+c*ie+l*pe,r[1]=u*I+d*E+f*J+m*P,r[5]=u*O+d*z+f*ne+m*re,r[9]=u*k+d*V+f*te+m*ue,r[13]=u*S+d*ee+f*ie+m*pe,r[2]=v*I+_*E+p*J+h*P,r[6]=v*O+_*z+p*ne+h*re,r[10]=v*k+_*V+p*te+h*ue,r[14]=v*S+_*ee+p*ie+h*pe,r[3]=D*I+b*E+y*J+U*P,r[7]=D*O+b*z+y*ne+U*re,r[11]=D*k+b*V+y*te+U*ue,r[15]=D*S+b*ee+y*ie+U*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],m=e[14],v=e[3],_=e[7],p=e[11],h=e[15];return v*(+r*c*d-s*l*d-r*o*f+i*l*f+s*o*m-i*c*m)+_*(+t*c*m-t*l*f+r*a*f-s*a*m+s*l*u-r*c*u)+p*(+t*l*d-t*o*m-r*a*d+i*a*m+r*o*u-i*l*u)+h*(-s*o*u-t*c*d+t*o*f+s*a*d-i*a*f+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],m=e[11],v=e[12],_=e[13],p=e[14],h=e[15],D=d*p*l-_*f*l+_*c*m-o*p*m-d*c*h+o*f*h,b=v*f*l-u*p*l-v*c*m+a*p*m+u*c*h-a*f*h,y=u*_*l-v*d*l+v*o*m-a*_*m-u*o*h+a*d*h,U=v*d*c-u*_*c-v*o*f+a*_*f+u*o*p-a*d*p,I=t*D+i*b+s*y+r*U;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return e[0]=D*O,e[1]=(_*f*r-d*p*r-_*s*m+i*p*m+d*s*h-i*f*h)*O,e[2]=(o*p*r-_*c*r+_*s*l-i*p*l-o*s*h+i*c*h)*O,e[3]=(d*c*r-o*f*r-d*s*l+i*f*l+o*s*m-i*c*m)*O,e[4]=b*O,e[5]=(u*p*r-v*f*r+v*s*m-t*p*m-u*s*h+t*f*h)*O,e[6]=(v*c*r-a*p*r-v*s*l+t*p*l+a*s*h-t*c*h)*O,e[7]=(a*f*r-u*c*r+u*s*l-t*f*l-a*s*m+t*c*m)*O,e[8]=y*O,e[9]=(v*d*r-u*_*r-v*i*m+t*_*m+u*i*h-t*d*h)*O,e[10]=(a*_*r-v*o*r+v*i*l-t*_*l-a*i*h+t*o*h)*O,e[11]=(u*o*r-a*d*r-u*i*l+t*d*l+a*i*m-t*o*m)*O,e[12]=U*O,e[13]=(u*_*s-v*d*s+v*i*f-t*_*f-u*i*p+t*d*p)*O,e[14]=(v*o*s-a*_*s-v*i*c+t*_*c+a*i*p-t*o*p)*O,e[15]=(a*d*s-u*o*s+u*i*c-t*d*c-a*i*f+t*o*f)*O,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,f=r*l,m=r*u,v=r*d,_=a*u,p=a*d,h=o*d,D=c*l,b=c*u,y=c*d,U=i.x,I=i.y,O=i.z;return s[0]=(1-(_+h))*U,s[1]=(m+y)*U,s[2]=(v-b)*U,s[3]=0,s[4]=(m-y)*I,s[5]=(1-(f+h))*I,s[6]=(p+D)*I,s[7]=0,s[8]=(v+b)*O,s[9]=(p-D)*O,s[10]=(1-(f+_))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=hi.set(s[0],s[1],s[2]).length();const a=hi.set(s[4],s[5],s[6]).length(),o=hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jt.copy(this);const l=1/r,u=1/a,d=1/o;return jt.elements[0]*=l,jt.elements[1]*=l,jt.elements[2]*=l,jt.elements[4]*=u,jt.elements[5]*=u,jt.elements[6]*=u,jt.elements[8]*=d,jt.elements[9]*=d,jt.elements[10]*=d,t.setFromRotationMatrix(jt),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=an,c=!1){const l=this.elements,u=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),m=(i+s)/(i-s);let v,_;if(c)v=r/(a-r),_=a*r/(a-r);else if(o===an)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===rr)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=an,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),m=-(i+s)/(i-s);let v,_;if(c)v=1/(a-r),_=a/(a-r);else if(o===an)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===rr)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const hi=new G,jt=new lt,Md=new G(0,0,0),Sd=new G(1,1,1),Cn=new G,Cs=new G,Ot=new G,Qo=new lt,el=new ms;class cn{constructor(e=0,t=0,i=0,s=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return el.setFromEuler(this),this.setFromQuaternion(el,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class Sc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wd=0;const tl=new G,fi=new ms,mn=new lt,Ls=new G,ji=new G,Ed=new G,Td=new ms,nl=new G(1,0,0),il=new G(0,1,0),sl=new G(0,0,1),rl={type:"added"},Ad={type:"removed"},pi={type:"childadded",child:null},zr={type:"childremoved",child:null};class wt extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new G,t=new cn,i=new ms,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new $e}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.multiply(fi),this}rotateOnWorldAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.premultiply(fi),this}rotateX(e){return this.rotateOnAxis(nl,e)}rotateY(e){return this.rotateOnAxis(il,e)}rotateZ(e){return this.rotateOnAxis(sl,e)}translateOnAxis(e,t){return tl.copy(e).applyQuaternion(this.quaternion),this.position.add(tl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nl,e)}translateY(e){return this.translateOnAxis(il,e)}translateZ(e){return this.translateOnAxis(sl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ls.copy(e):Ls.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(ji,Ls,this.up):mn.lookAt(Ls,ji,this.up),this.quaternion.setFromRotationMatrix(mn),s&&(mn.extractRotation(s.matrixWorld),fi.setFromRotationMatrix(mn),this.quaternion.premultiply(fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rl),pi.child=e,this.dispatchEvent(pi),pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ad),zr.child=e,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rl),pi.child=e,this.dispatchEvent(pi),pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,Ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}wt.DEFAULT_UP=new G(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yt=new G,gn=new G,Hr=new G,vn=new G,mi=new G,gi=new G,al=new G,Vr=new G,Gr=new G,Wr=new G,$r=new ot,Xr=new ot,qr=new ot;class Kt{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yt.subVectors(e,t),s.cross(Yt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yt.subVectors(s,t),gn.subVectors(i,t),Hr.subVectors(e,t);const a=Yt.dot(Yt),o=Yt.dot(gn),c=Yt.dot(Hr),l=gn.dot(gn),u=gn.dot(Hr),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,m=(l*c-o*u)*f,v=(a*u-o*c)*f;return r.set(1-m-v,v,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vn.x),c.addScaledVector(a,vn.y),c.addScaledVector(o,vn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return $r.setScalar(0),Xr.setScalar(0),qr.setScalar(0),$r.fromBufferAttribute(e,t),Xr.fromBufferAttribute(e,i),qr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($r,r.x),a.addScaledVector(Xr,r.y),a.addScaledVector(qr,r.z),a}static isFrontFacing(e,t,i,s){return Yt.subVectors(i,t),gn.subVectors(e,t),Yt.cross(gn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yt.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Yt.cross(gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Kt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Kt.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Kt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;mi.subVectors(s,i),gi.subVectors(r,i),Vr.subVectors(e,i);const c=mi.dot(Vr),l=gi.dot(Vr);if(c<=0&&l<=0)return t.copy(i);Gr.subVectors(e,s);const u=mi.dot(Gr),d=gi.dot(Gr);if(u>=0&&d<=u)return t.copy(s);const f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(mi,a);Wr.subVectors(e,r);const m=mi.dot(Wr),v=gi.dot(Wr);if(v>=0&&m<=v)return t.copy(r);const _=m*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(i).addScaledVector(gi,o);const p=u*v-m*d;if(p<=0&&d-u>=0&&m-v>=0)return al.subVectors(r,s),o=(d-u)/(d-u+(m-v)),t.copy(s).addScaledVector(al,o);const h=1/(p+_+f);return a=_*h,o=f*h,t.copy(i).addScaledVector(mi,a).addScaledVector(gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function jr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=dd(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=jr(a,r,e+1/3),this.g=jr(a,r,e),this.b=jr(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=At){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){const i=wc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}copyLinearToSRGB(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return Je.workingToColorSpace(Mt.copy(this),e),Math.round(Ke(Mt.r*255,0,255))*65536+Math.round(Ke(Mt.g*255,0,255))*256+Math.round(Ke(Mt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Mt.copy(this),t);const i=Mt.r,s=Mt.g,r=Mt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Mt.copy(this),t),e.r=Mt.r,e.g=Mt.g,e.b=Mt.b,e}getStyle(e=At){Je.workingToColorSpace(Mt.copy(this),e);const t=Mt.r,i=Mt.g,s=Mt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(Ps);const i=Lr(Ln.h,Ps.h,t),s=Lr(Ln.s,Ps.s,t),r=Lr(Ln.l,Ps.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mt=new Xe;Xe.NAMES=wc;let Rd=0;class vs extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Ai,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=pa,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(i.blending=this.blending),this.side!==kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fa&&(i.blendSrc=this.blendSrc),this.blendDst!==pa&&(i.blendDst=this.blendDst),this.blendEquation!==Jn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class vr extends vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pt=new G,Ds=new he;let Cd=0;class Qt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qo,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ds.fromBufferAttribute(this,t),Ds.applyMatrix3(e),this.setXY(t,Ds.x,Ds.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Lt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qo&&(e.usage=this.usage),e}}class Ec extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Tc extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class It extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Ld=0;const Wt=new lt,Yr=new wt,vi=new G,Ft=new gs,Yi=new gs,xt=new G;class un extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bc(e)?Tc:Ec)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,i){return Wt.makeTranslation(e,t,i),this.applyMatrix4(Wt),this}scale(e,t,i){return Wt.makeScale(e,t,i),this.applyMatrix4(Wt),this}lookAt(e){return Yr.lookAt(e),Yr.updateMatrix(),this.applyMatrix4(Yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Ft.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Ft.min,Yi.min),Ft.expandByPoint(xt),xt.addVectors(Ft.max,Yi.max),Ft.expandByPoint(xt)):(Ft.expandByPoint(Yi.min),Ft.expandByPoint(Yi.max))}Ft.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)xt.fromBufferAttribute(o,l),c&&(vi.fromBufferAttribute(e,l),xt.add(vi)),s=Math.max(s,i.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let k=0;k<i.count;k++)o[k]=new G,c[k]=new G;const l=new G,u=new G,d=new G,f=new he,m=new he,v=new he,_=new G,p=new G;function h(k,S,E){l.fromBufferAttribute(i,k),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,E),f.fromBufferAttribute(r,k),m.fromBufferAttribute(r,S),v.fromBufferAttribute(r,E),u.sub(l),d.sub(l),m.sub(f),v.sub(f);const z=1/(m.x*v.y-v.x*m.y);isFinite(z)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(z),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(z),o[k].add(_),o[S].add(_),o[E].add(_),c[k].add(p),c[S].add(p),c[E].add(p))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let k=0,S=D.length;k<S;++k){const E=D[k],z=E.start,V=E.count;for(let ee=z,J=z+V;ee<J;ee+=3)h(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}const b=new G,y=new G,U=new G,I=new G;function O(k){U.fromBufferAttribute(s,k),I.copy(U);const S=o[k];b.copy(S),b.sub(U.multiplyScalar(U.dot(S))).normalize(),y.crossVectors(I,S);const z=y.dot(c[k])<0?-1:1;a.setXYZW(k,b.x,b.y,b.z,z)}for(let k=0,S=D.length;k<S;++k){const E=D[k],z=E.start,V=E.count;for(let ee=z,J=z+V;ee<J;ee+=3)O(e.getX(ee+0)),O(e.getX(ee+1)),O(e.getX(ee+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,u=new G,d=new G;if(e)for(let f=0,m=e.count;f<m;f+=3){const v=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),o.add(u),c.add(u),l.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u);let m=0,v=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*u;for(let h=0;h<u;h++)f[v++]=l[m++]}return new Qt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new un,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){const f=l[u],m=e(f,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){const m=l[d];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ol=new lt,Gn=new bd,Is=new So,ll=new G,Us=new G,Ns=new G,Os=new G,Kr=new G,Fs=new G,cl=new G,ks=new G;class Pt extends wt{constructor(e=new un,t=new vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Fs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],d=r[c];u!==0&&(Kr.fromBufferAttribute(d,e),a?Fs.addScaledVector(Kr,u):Fs.addScaledVector(Kr.sub(t),u))}t.add(Fs)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Is.copy(i.boundingSphere),Is.applyMatrix4(r),Gn.copy(e.ray).recast(e.near),!(Is.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(Is,ll)===null||Gn.origin.distanceToSquared(ll)>(e.far-e.near)**2))&&(ol.copy(r).invert(),Gn.copy(e.ray).applyMatrix4(ol),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gn)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){const p=f[v],h=a[p.materialIndex],D=Math.max(p.start,m.start),b=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=D,U=b;y<U;y+=3){const I=o.getX(y),O=o.getX(y+1),k=o.getX(y+2);s=Bs(this,h,e,i,l,u,d,I,O,k),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const v=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=v,h=_;p<h;p+=3){const D=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);s=Bs(this,a,e,i,l,u,d,D,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){const p=f[v],h=a[p.materialIndex],D=Math.max(p.start,m.start),b=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=D,U=b;y<U;y+=3){const I=y,O=y+1,k=y+2;s=Bs(this,h,e,i,l,u,d,I,O,k),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const v=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=v,h=_;p<h;p+=3){const D=p,b=p+1,y=p+2;s=Bs(this,a,e,i,l,u,d,D,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Pd(n,e,t,i,s,r,a,o){let c;if(e.side===Dt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===kn,o),c===null)return null;ks.copy(o),ks.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ks);return l<t.near||l>t.far?null:{distance:l,point:ks.clone(),object:n}}function Bs(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Us),n.getVertexPosition(c,Ns),n.getVertexPosition(l,Os);const u=Pd(n,e,t,i,Us,Ns,Os,cl);if(u){const d=new G;Kt.getBarycoord(cl,Us,Ns,Os,d),s&&(u.uv=Kt.getInterpolatedAttribute(s,o,c,l,d,new he)),r&&(u.uv1=Kt.getInterpolatedAttribute(r,o,c,l,d,new he)),a&&(u.normal=Kt.getInterpolatedAttribute(a,o,c,l,d,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new G,materialIndex:0};Kt.getNormal(Us,Ns,Os,f.normal),u.face=f,u.barycoord=d}return u}class _s extends un{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],d=[];let f=0,m=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function v(_,p,h,D,b,y,U,I,O,k,S){const E=y/O,z=U/k,V=y/2,ee=U/2,J=I/2,ne=O+1,te=k+1;let ie=0,P=0;const re=new G;for(let ue=0;ue<te;ue++){const pe=ue*z-ee;for(let Se=0;Se<ne;Se++){const ke=Se*E-V;re[_]=ke*D,re[p]=pe*b,re[h]=J,l.push(re.x,re.y,re.z),re[_]=0,re[p]=0,re[h]=I>0?1:-1,u.push(re.x,re.y,re.z),d.push(Se/O),d.push(1-ue/k),ie+=1}}for(let ue=0;ue<k;ue++)for(let pe=0;pe<O;pe++){const Se=f+pe+ne*ue,ke=f+pe+ne*(ue+1),q=f+(pe+1)+ne*(ue+1),H=f+(pe+1)+ne*ue;c.push(Se,ke,H),c.push(ke,q,H),P+=6}o.addGroup(m,P,S),m+=P,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ni(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Tt(n){const e={};for(let t=0;t<n.length;t++){const i=Ni(n[t]);for(const s in i)e[s]=i[s]}return e}function Dd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ac(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const Oi={clone:Ni,merge:Tt};var Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yt extends vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ni(e.uniforms),this.uniformsGroups=Dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Rc extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pn=new G,ul=new he,dl=new he;class kt extends Rc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z)}getViewSize(e,t){return this.getViewBounds(e,ul,dl),t.subVectors(dl,ul)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Cr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const _i=-90,xi=1;class Nd extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kt(_i,xi,e,t);s.layers=this.layers,this.add(s);const r=new kt(_i,xi,e,t);r.layers=this.layers,this.add(r);const a=new kt(_i,xi,e,t);a.layers=this.layers,this.add(a);const o=new kt(_i,xi,e,t);o.layers=this.layers,this.add(o);const c=new kt(_i,xi,e,t);c.layers=this.layers,this.add(c);const l=new kt(_i,xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===an)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Cc extends Rt{constructor(e=[],t=Di,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Od extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Cc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:Ni(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:bn});r.uniforms.tEquirect.value=t;const a=new Pt(s,r),o=t.minFilter;return t.minFilter===ti&&(t.minFilter=rn),new Nd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Ji extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fd={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),h=this._getHandJoint(l,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,v=.005;l.inputState.pinching&&f>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ji;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Lc extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Jr=new G,kd=new G,Bd=new $e;class Dn{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Jr.subVectors(i,t).cross(kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Jr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Bd.getNormalMatrix(e),s=this.coplanarPoint(Jr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wn=new So,zd=new he(.5,.5),zs=new G;class wo{constructor(e=new Dn,t=new Dn,i=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=an,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],m=r[7],v=r[8],_=r[9],p=r[10],h=r[11],D=r[12],b=r[13],y=r[14],U=r[15];if(s[0].setComponents(l-a,m-u,h-v,U-D).normalize(),s[1].setComponents(l+a,m+u,h+v,U+D).normalize(),s[2].setComponents(l+o,m+d,h+_,U+b).normalize(),s[3].setComponents(l-o,m-d,h-_,U-b).normalize(),i)s[4].setComponents(c,f,p,y).normalize(),s[5].setComponents(l-c,m-f,h-p,U-y).normalize();else if(s[4].setComponents(l-c,m-f,h-p,U-y).normalize(),t===an)s[5].setComponents(l+c,m+f,h+p,U+y).normalize();else if(t===rr)s[5].setComponents(c,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(e){Wn.center.set(0,0,0);const t=zd.distanceTo(e.center);return Wn.radius=.7071067811865476+t,Wn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(zs.x=s.normal.x>0?e.max.x:e.min.x,zs.y=s.normal.y>0?e.max.y:e.min.y,zs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hd extends Rt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pc extends Rt{constructor(e,t,i=ni,s,r,a,o=Jt,c=Jt,l,u=ls,d=1){if(u!==ls&&u!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Dc extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class dn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const u=i[s],f=i[s+1]-u,m=(a-u)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new he:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new G,s=[],r=[],a=[],o=new G,c=new lt;for(let m=0;m<=e;m++){const v=m/e;s[m]=this.getTangentAt(v,new G)}r[0]=new G,a[0]=new G;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Ke(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,v))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Ke(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Eo extends dn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new he){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*u-m*d+this.aX,l=f*d+m*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Vd extends Eo{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function To(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,m=(o-a)/u-(c-a)/(u+d)+(c-o)/d;f*=u,m*=u,s(a,o,f,m)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Hs=new G,Qr=new To,ea=new To,ta=new To;class Gd extends dn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new G){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Hs.subVectors(s[0],s[1]).add(s[0]),l=Hs);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Hs.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Hs),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);_<1e-4&&(_=1),v<1e-4&&(v=_),p<1e-4&&(p=_),Qr.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,v,_,p),ea.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,v,_,p),ta.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,v,_,p)}else this.curveType==="catmullrom"&&(Qr.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),ea.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),ta.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return i.set(Qr.calc(c),ea.calc(c),ta.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function hl(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Wd(n,e){const t=1-n;return t*t*e}function $d(n,e){return 2*(1-n)*n*e}function Xd(n,e){return n*n*e}function ns(n,e,t,i){return Wd(n,e)+$d(n,t)+Xd(n,i)}function qd(n,e){const t=1-n;return t*t*t*e}function jd(n,e){const t=1-n;return 3*t*t*n*e}function Yd(n,e){return 3*(1-n)*n*n*e}function Kd(n,e){return n*n*n*e}function is(n,e,t,i,s){return qd(n,e)+jd(n,t)+Yd(n,i)+Kd(n,s)}class Ic extends dn{constructor(e=new he,t=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new he){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(is(e,s.x,r.x,a.x,o.x),is(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zd extends dn{constructor(e=new G,t=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new G){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(is(e,s.x,r.x,a.x,o.x),is(e,s.y,r.y,a.y,o.y),is(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Uc extends dn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jd extends dn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nc extends dn{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ns(e,s.x,r.x,a.x),ns(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qd extends dn{constructor(e=new G,t=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new G){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ns(e,s.x,r.x,a.x),ns(e,s.y,r.y,a.y),ns(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Oc extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(hl(o,c.x,l.x,u.x,d.x),hl(o,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var eo=Object.freeze({__proto__:null,ArcCurve:Vd,CatmullRomCurve3:Gd,CubicBezierCurve:Ic,CubicBezierCurve3:Zd,EllipseCurve:Eo,LineCurve:Uc,LineCurve3:Jd,QuadraticBezierCurve:Nc,QuadraticBezierCurve3:Qd,SplineCurve:Oc});class eh extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eo[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new eo[s.type]().fromJSON(s))}return this}}class Ci extends eh{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Uc(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Nc(this.currentPoint.clone(),new he(e,t),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new Ic(this.currentPoint.clone(),new he(e,t),new he(i,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Oc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){const l=new Eo(e,t,i,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Li extends Ci{constructor(e){super(e),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Ci().fromJSON(s))}return this}}function th(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Fc(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=ah(n,e,r,t)),n.length>80*t){o=1/0,c=1/0;let u=-1/0,d=-1/0;for(let f=t;f<s;f+=t){const m=n[f],v=n[f+1];m<o&&(o=m),v<c&&(c=v),m>u&&(u=m),v>d&&(d=v)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return ds(r,a,t,o,c,l,0),a}function Fc(n,e,t,i,s){let r;if(s===vh(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=fl(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=fl(a/i|0,n[a],n[a+1],r);return r&&Fi(r,r.next)&&(fs(r),r=r.next),r}function ii(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Fi(t,t.next)||dt(t.prev,t,t.next)===0)){if(fs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ds(n,e,t,i,s,r,a){if(!n)return;!a&&r&&dh(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?ih(n,i,s,r):nh(n)){e.push(c.i,n.i,l.i),fs(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=sh(ii(n),e),ds(n,e,t,i,s,r,2)):a===2&&rh(n,e,t,i,s,r):ds(ii(n),e,t,i,s,r,1);break}}}function nh(n){const e=n.prev,t=n,i=n.next;if(dt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(s,r,a),d=Math.min(o,c,l),f=Math.max(s,r,a),m=Math.max(o,c,l);let v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=f&&v.y>=d&&v.y<=m&&Qi(s,o,r,c,a,l,v.x,v.y)&&dt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function ih(n,e,t,i){const s=n.prev,r=n,a=n.next;if(dt(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,f=a.y,m=Math.min(o,c,l),v=Math.min(u,d,f),_=Math.max(o,c,l),p=Math.max(u,d,f),h=to(m,v,e,t,i),D=to(_,p,e,t,i);let b=n.prevZ,y=n.nextZ;for(;b&&b.z>=h&&y&&y.z<=D;){if(b.x>=m&&b.x<=_&&b.y>=v&&b.y<=p&&b!==s&&b!==a&&Qi(o,u,c,d,l,f,b.x,b.y)&&dt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=m&&y.x<=_&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&Qi(o,u,c,d,l,f,y.x,y.y)&&dt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=h;){if(b.x>=m&&b.x<=_&&b.y>=v&&b.y<=p&&b!==s&&b!==a&&Qi(o,u,c,d,l,f,b.x,b.y)&&dt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=D;){if(y.x>=m&&y.x<=_&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&Qi(o,u,c,d,l,f,y.x,y.y)&&dt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sh(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Fi(i,s)&&Bc(i,t,t.next,s)&&hs(i,s)&&hs(s,i)&&(e.push(i.i,t.i,s.i),fs(t),fs(t.next),t=n=s),t=t.next}while(t!==n);return ii(t)}function rh(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ph(a,o)){let c=zc(a,o);a=ii(a,a.next),c=ii(c,c.next),ds(a,e,t,i,s,r,0),ds(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function ah(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Fc(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(fh(l))}s.sort(oh);for(let r=0;r<s.length;r++)t=lh(s[r],t);return t}function oh(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function lh(n,e){const t=ch(n,e);if(!t)return e;const i=zc(t,n);return ii(i,i.next),ii(t,t.next)}function ch(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(Fi(n,t))return t;do{if(Fi(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&kc(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const d=Math.abs(s-t.y)/(i-t.x);hs(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&uh(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function uh(n,e){return dt(n.prev,n,e.prev)<0&&dt(e.next,n,n.next)<0}function dh(n,e,t,i){let s=n;do s.z===0&&(s.z=to(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,hh(s)}function hh(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function to(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function fh(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function kc(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Qi(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&kc(n,e,t,i,s,r,a,o)}function ph(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!mh(n,e)&&(hs(n,e)&&hs(e,n)&&gh(n,e)&&(dt(n.prev,n,e.prev)||dt(n,e.prev,e))||Fi(n,e)&&dt(n.prev,n,n.next)>0&&dt(e.prev,e,e.next)>0)}function dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Fi(n,e){return n.x===e.x&&n.y===e.y}function Bc(n,e,t,i){const s=Gs(dt(n,e,t)),r=Gs(dt(n,e,i)),a=Gs(dt(t,i,n)),o=Gs(dt(t,i,e));return!!(s!==r&&a!==o||s===0&&Vs(n,t,e)||r===0&&Vs(n,i,e)||a===0&&Vs(t,n,i)||o===0&&Vs(t,e,i))}function Vs(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Gs(n){return n>0?1:n<0?-1:0}function mh(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Bc(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function hs(n,e){return dt(n.prev,n,n.next)<0?dt(n,e,n.next)>=0&&dt(n,n.prev,e)>=0:dt(n,e,n.prev)<0||dt(n,n.next,e)<0}function gh(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function zc(n,e){const t=no(n.i,n.x,n.y),i=no(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function fl(n,e,t,i){const s=no(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function no(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vh(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class _h{static triangulate(e,t,i=2){return th(e,t,i)}}class Un{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Un.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];pl(e),ml(i,e);let a=e.length;t.forEach(pl);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,ml(i,t[c]);const o=_h.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function pl(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ml(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Ao extends un{constructor(e=new Li([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new It(s,3)),this.setAttribute("uv",new It(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,D=t.UVGenerator!==void 0?t.UVGenerator:xh;let b,y=!1,U,I,O,k;h&&(b=h.getSpacedPoints(u),y=!0,f=!1,U=h.computeFrenetFrames(u,!1),I=new G,O=new G,k=new G),f||(p=0,m=0,v=0,_=0);const S=o.extractPoints(l);let E=S.shape;const z=S.holes;if(!Un.isClockWise(E)){E=E.reverse();for(let L=0,R=z.length;L<R;L++){const F=z[L];Un.isClockWise(F)&&(z[L]=F.reverse())}}function ee(L){const F=10000000000000001e-36;let B=L[0];for(let N=1;N<=L.length;N++){const T=N%L.length,Q=L[T],we=Q.x-B.x,Oe=Q.y-B.y,C=we*we+Oe*Oe,x=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(B.x),Math.abs(B.y)),K=F*x*x;if(C<=K){L.splice(T,1),N--;continue}B=Q}}ee(E),z.forEach(ee);const J=z.length,ne=E;for(let L=0;L<J;L++){const R=z[L];E=E.concat(R)}function te(L,R,F){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(R,F)}const ie=E.length;function P(L,R,F){let B,N,T;const Q=L.x-R.x,we=L.y-R.y,Oe=F.x-L.x,C=F.y-L.y,x=Q*Q+we*we,K=Q*C-we*Oe;if(Math.abs(K)>Number.EPSILON){const oe=Math.sqrt(x),ge=Math.sqrt(Oe*Oe+C*C),ce=R.x-we/oe,Pe=R.y+Q/oe,be=F.x-C/ge,De=F.y+Oe/ge,Ie=((be-ce)*C-(De-Pe)*Oe)/(Q*C-we*Oe);B=ce+Q*Ie-L.x,N=Pe+we*Ie-L.y;const _e=B*B+N*N;if(_e<=2)return new he(B,N);T=Math.sqrt(_e/2)}else{let oe=!1;Q>Number.EPSILON?Oe>Number.EPSILON&&(oe=!0):Q<-Number.EPSILON?Oe<-Number.EPSILON&&(oe=!0):Math.sign(we)===Math.sign(C)&&(oe=!0),oe?(B=-we,N=Q,T=Math.sqrt(x)):(B=Q,N=we,T=Math.sqrt(x/2))}return new he(B/T,N/T)}const re=[];for(let L=0,R=ne.length,F=R-1,B=L+1;L<R;L++,F++,B++)F===R&&(F=0),B===R&&(B=0),re[L]=P(ne[L],ne[F],ne[B]);const ue=[];let pe,Se=re.concat();for(let L=0,R=J;L<R;L++){const F=z[L];pe=[];for(let B=0,N=F.length,T=N-1,Q=B+1;B<N;B++,T++,Q++)T===N&&(T=0),Q===N&&(Q=0),pe[B]=P(F[B],F[T],F[Q]);ue.push(pe),Se=Se.concat(pe)}let ke;if(p===0)ke=Un.triangulateShape(ne,z);else{const L=[],R=[];for(let F=0;F<p;F++){const B=F/p,N=m*Math.cos(B*Math.PI/2),T=v*Math.sin(B*Math.PI/2)+_;for(let Q=0,we=ne.length;Q<we;Q++){const Oe=te(ne[Q],re[Q],T);le(Oe.x,Oe.y,-N),B===0&&L.push(Oe)}for(let Q=0,we=J;Q<we;Q++){const Oe=z[Q];pe=ue[Q];const C=[];for(let x=0,K=Oe.length;x<K;x++){const oe=te(Oe[x],pe[x],T);le(oe.x,oe.y,-N),B===0&&C.push(oe)}B===0&&R.push(C)}}ke=Un.triangulateShape(L,R)}const q=ke.length,H=v+_;for(let L=0;L<ie;L++){const R=f?te(E[L],Se[L],H):E[L];y?(O.copy(U.normals[0]).multiplyScalar(R.x),I.copy(U.binormals[0]).multiplyScalar(R.y),k.copy(b[0]).add(O).add(I),le(k.x,k.y,k.z)):le(R.x,R.y,0)}for(let L=1;L<=u;L++)for(let R=0;R<ie;R++){const F=f?te(E[R],Se[R],H):E[R];y?(O.copy(U.normals[L]).multiplyScalar(F.x),I.copy(U.binormals[L]).multiplyScalar(F.y),k.copy(b[L]).add(O).add(I),le(k.x,k.y,k.z)):le(F.x,F.y,d/u*L)}for(let L=p-1;L>=0;L--){const R=L/p,F=m*Math.cos(R*Math.PI/2),B=v*Math.sin(R*Math.PI/2)+_;for(let N=0,T=ne.length;N<T;N++){const Q=te(ne[N],re[N],B);le(Q.x,Q.y,d+F)}for(let N=0,T=z.length;N<T;N++){const Q=z[N];pe=ue[N];for(let we=0,Oe=Q.length;we<Oe;we++){const C=te(Q[we],pe[we],B);y?le(C.x,C.y+b[u-1].y,b[u-1].x+F):le(C.x,C.y,d+F)}}}w(),M();function w(){const L=s.length/3;if(f){let R=0,F=ie*R;for(let B=0;B<q;B++){const N=ke[B];X(N[2]+F,N[1]+F,N[0]+F)}R=u+p*2,F=ie*R;for(let B=0;B<q;B++){const N=ke[B];X(N[0]+F,N[1]+F,N[2]+F)}}else{for(let R=0;R<q;R++){const F=ke[R];X(F[2],F[1],F[0])}for(let R=0;R<q;R++){const F=ke[R];X(F[0]+ie*u,F[1]+ie*u,F[2]+ie*u)}}i.addGroup(L,s.length/3-L,0)}function M(){const L=s.length/3;let R=0;Y(ne,R),R+=ne.length;for(let F=0,B=z.length;F<B;F++){const N=z[F];Y(N,R),R+=N.length}i.addGroup(L,s.length/3-L,1)}function Y(L,R){let F=L.length;for(;--F>=0;){const B=F;let N=F-1;N<0&&(N=L.length-1);for(let T=0,Q=u+p*2;T<Q;T++){const we=ie*T,Oe=ie*(T+1),C=R+B+we,x=R+N+we,K=R+N+Oe,oe=R+B+Oe;fe(C,x,K,oe)}}}function le(L,R,F){c.push(L),c.push(R),c.push(F)}function X(L,R,F){ve(L),ve(R),ve(F);const B=s.length/3,N=D.generateTopUV(i,s,B-3,B-2,B-1);g(N[0]),g(N[1]),g(N[2])}function fe(L,R,F,B){ve(L),ve(R),ve(B),ve(R),ve(F),ve(B);const N=s.length/3,T=D.generateSideWallUV(i,s,N-6,N-3,N-2,N-1);g(T[0]),g(T[1]),g(T[3]),g(T[1]),g(T[2]),g(T[3])}function ve(L){s.push(c[L*3+0]),s.push(c[L*3+1]),s.push(c[L*3+2])}function g(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return yh(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new eo[s.type]().fromJSON(s)),new Ao(i,e.options)}}const xh={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new he(r,a),new he(o,c),new he(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[s*3],m=e[s*3+1],v=e[s*3+2],_=e[r*3],p=e[r*3+1],h=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new he(a,1-c),new he(l,1-d),new he(f,1-v),new he(_,1-h)]:[new he(o,1-c),new he(u,1-d),new he(m,1-v),new he(p,1-h)]}};function yh(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class si extends un{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=e/o,f=t/c,m=[],v=[],_=[],p=[];for(let h=0;h<u;h++){const D=h*f-a;for(let b=0;b<l;b++){const y=b*d-r;v.push(y,-D,0),_.push(0,0,1),p.push(b/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let D=0;D<o;D++){const b=D+l*h,y=D+l*(h+1),U=D+1+l*(h+1),I=D+1+l*h;m.push(b,y,I),m.push(y,U,I)}this.setIndex(m),this.setAttribute("position",new It(v,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.width,e.height,e.widthSegments,e.heightSegments)}}class bh extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mh extends vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hc extends Mh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Sh extends vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wh extends vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const gl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Eh{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){const m=l[d],v=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Th=new Eh;class Ro{constructor(e){this.manager=e!==void 0?e:Th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";const _n={};class Ah extends Error{constructor(e,t){super(e),this.response=t}}class Rh extends Ro{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=gl.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(_n[e]!==void 0){_n[e].push({onLoad:t,onProgress:i,onError:s});return}_n[e]=[],_n[e].push({onLoad:t,onProgress:i,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=_n[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=f?parseInt(f):0,v=m!==0;let _=0;const p=new ReadableStream({start(h){D();function D(){d.read().then(({done:b,value:y})=>{if(b)h.close();else{_+=y.byteLength;const U=new ProgressEvent("progress",{lengthComputable:v,loaded:_,total:m});for(let I=0,O=u.length;I<O;I++){const k=u[I];k.onProgress&&k.onProgress(U)}h.enqueue(y),D()}},b=>{h.error(b)})}}});return new Response(p)}else throw new Ah(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(v=>m.decode(v))}}}).then(l=>{gl.add(`file:${e}`,l);const u=_n[e];delete _n[e];for(let d=0,f=u.length;d<f;d++){const m=u[d];m.onLoad&&m.onLoad(l)}}).catch(l=>{const u=_n[e];if(u===void 0)throw this.manager.itemError(e),l;delete _n[e];for(let d=0,f=u.length;d<f;d++){const m=u[d];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Ch extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const na=new lt,vl=new G,_l=new G;class Lh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wo,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;vl.setFromMatrixPosition(e.matrixWorld),t.position.copy(vl),_l.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_l),t.updateMatrixWorld(),na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Co extends Rc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ph extends Lh{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dh extends Ch{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ih extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Uh{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const xl=new he;class Nh{constructor(e=new he(1/0,1/0),t=new he(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xl).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}class $n{constructor(){this.type="ShapePath",this.color=new Xe,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Ci,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,s){return this.currentPath.quadraticCurveTo(e,t,i,s),this}bezierCurveTo(e,t,i,s,r,a){return this.currentPath.bezierCurveTo(e,t,i,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(h){const D=[];for(let b=0,y=h.length;b<y;b++){const U=h[b],I=new Li;I.curves=U.curves,D.push(I)}return D}function i(h,D){const b=D.length;let y=!1;for(let U=b-1,I=0;I<b;U=I++){let O=D[U],k=D[I],S=k.x-O.x,E=k.y-O.y;if(Math.abs(E)>Number.EPSILON){if(E<0&&(O=D[I],S=-S,k=D[U],E=-E),h.y<O.y||h.y>k.y)continue;if(h.y===O.y){if(h.x===O.x)return!0}else{const z=E*(h.x-O.x)-S*(h.y-O.y);if(z===0)return!0;if(z<0)continue;y=!y}}else{if(h.y!==O.y)continue;if(k.x<=h.x&&h.x<=O.x||O.x<=h.x&&h.x<=k.x)return!0}}return y}const s=Un.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,c;const l=[];if(r.length===1)return o=r[0],c=new Li,c.curves=o.curves,l.push(c),l;let u=!s(r[0].getPoints());u=e?!u:u;const d=[],f=[];let m=[],v=0,_;f[v]=void 0,m[v]=[];for(let h=0,D=r.length;h<D;h++)o=r[h],_=o.getPoints(),a=s(_),a=e?!a:a,a?(!u&&f[v]&&v++,f[v]={s:new Li,p:_},f[v].s.curves=o.curves,u&&v++,m[v]=[]):m[v].push({h:o,p:_[0]});if(!f[0])return t(r);if(f.length>1){let h=!1,D=0;for(let b=0,y=f.length;b<y;b++)d[b]=[];for(let b=0,y=f.length;b<y;b++){const U=m[b];for(let I=0;I<U.length;I++){const O=U[I];let k=!0;for(let S=0;S<f.length;S++)i(O.p,f[S].p)&&(b!==S&&D++,k?(k=!1,d[S].push(O)):h=!0);k&&d[b].push(O)}}D>0&&h===!1&&(m=d)}let p;for(let h=0,D=f.length;h<D;h++){c=f[h].s,l.push(c),p=m[h];for(let b=0,y=p.length;b<y;b++)c.holes.push(p[b].h)}return l}}function yl(n,e,t,i){const s=Oh(i);switch(t){case mc:return n*e;case vc:return n*e/s.components*s.byteLength;case xo:return n*e/s.components*s.byteLength;case _c:return n*e*2/s.components*s.byteLength;case yo:return n*e*2/s.components*s.byteLength;case gc:return n*e*3/s.components*s.byteLength;case Zt:return n*e*4/s.components*s.byteLength;case bo:return n*e*4/s.components*s.byteLength;case Ks:case Zs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Js:case Qs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ta:case Ra:return Math.max(n,16)*Math.max(e,8)/4;case Ea:case Aa:return Math.max(n,8)*Math.max(e,8)/2;case Ca:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Na:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ka:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case za:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case $a:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xa:case qa:case ja:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ya:case Ka:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Za:case Ja:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Oh(n){switch(n){case ln:case dc:return{byteLength:1,components:1};case as:case hc:case on:return{byteLength:2,components:1};case vo:case _o:return{byteLength:2,components:4};case ni:case go:case yn:return{byteLength:4,components:1};case fc:case pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:po}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=po);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vc(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Fh(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<d.length;m++){const v=d[f],_=d[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,d[f]=_)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){const _=d[m];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var kh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bh=`#ifdef USE_ALPHAHASH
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
#endif`,zh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wh=`#ifdef USE_AOMAP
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
#endif`,$h=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xh=`#ifdef USE_BATCHING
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
#endif`,qh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zh=`#ifdef USE_IRIDESCENCE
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
#endif`,Jh=`#ifdef USE_BUMPMAP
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
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lf=`#define PI 3.141592653589793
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
} // validated`,cf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uf=`vec3 transformedNormal = objectNormal;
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
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tf=`#ifdef USE_GRADIENTMAP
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
}`,Af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Of=`PhysicalMaterial material;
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
#endif`,Ff=`struct PhysicalMaterial {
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
}`,kf=`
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jf=`#if defined( USE_POINTS_UV )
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
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`#include <common>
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
}`,$p=`#if DEPTH_PACKING == 3200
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
}`,Xp=`#define DISTANCE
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
}`,qp=`#define DISTANCE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,Qp=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,tm=`#define LAMBERT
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
}`,nm=`#define MATCAP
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
}`,im=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,om=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,um=`#define TOON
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
}`,dm=`#define TOON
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
}`,hm=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 color;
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
}`,gm=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:kh,alphahash_pars_fragment:Bh,alphamap_fragment:zh,alphamap_pars_fragment:Hh,alphatest_fragment:Vh,alphatest_pars_fragment:Gh,aomap_fragment:Wh,aomap_pars_fragment:$h,batching_pars_vertex:Xh,batching_vertex:qh,begin_vertex:jh,beginnormal_vertex:Yh,bsdfs:Kh,iridescence_fragment:Zh,bumpmap_pars_fragment:Jh,clipping_planes_fragment:Qh,clipping_planes_pars_fragment:ef,clipping_planes_pars_vertex:tf,clipping_planes_vertex:nf,color_fragment:sf,color_pars_fragment:rf,color_pars_vertex:af,color_vertex:of,common:lf,cube_uv_reflection_fragment:cf,defaultnormal_vertex:uf,displacementmap_pars_vertex:df,displacementmap_vertex:hf,emissivemap_fragment:ff,emissivemap_pars_fragment:pf,colorspace_fragment:mf,colorspace_pars_fragment:gf,envmap_fragment:vf,envmap_common_pars_fragment:_f,envmap_pars_fragment:xf,envmap_pars_vertex:yf,envmap_physical_pars_fragment:Pf,envmap_vertex:bf,fog_vertex:Mf,fog_pars_vertex:Sf,fog_fragment:wf,fog_pars_fragment:Ef,gradientmap_pars_fragment:Tf,lightmap_pars_fragment:Af,lights_lambert_fragment:Rf,lights_lambert_pars_fragment:Cf,lights_pars_begin:Lf,lights_toon_fragment:Df,lights_toon_pars_fragment:If,lights_phong_fragment:Uf,lights_phong_pars_fragment:Nf,lights_physical_fragment:Of,lights_physical_pars_fragment:Ff,lights_fragment_begin:kf,lights_fragment_maps:Bf,lights_fragment_end:zf,logdepthbuf_fragment:Hf,logdepthbuf_pars_fragment:Vf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:Wf,map_fragment:$f,map_pars_fragment:Xf,map_particle_fragment:qf,map_particle_pars_fragment:jf,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:Kf,morphinstance_vertex:Zf,morphcolor_vertex:Jf,morphnormal_vertex:Qf,morphtarget_pars_vertex:ep,morphtarget_vertex:tp,normal_fragment_begin:np,normal_fragment_maps:ip,normal_pars_fragment:sp,normal_pars_vertex:rp,normal_vertex:ap,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:cp,clearcoat_pars_fragment:up,iridescence_pars_fragment:dp,opaque_fragment:hp,packing:fp,premultiplied_alpha_fragment:pp,project_vertex:mp,dithering_fragment:gp,dithering_pars_fragment:vp,roughnessmap_fragment:_p,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:bp,shadowmap_vertex:Mp,shadowmask_pars_fragment:Sp,skinbase_vertex:wp,skinning_pars_vertex:Ep,skinning_vertex:Tp,skinnormal_vertex:Ap,specularmap_fragment:Rp,specularmap_pars_fragment:Cp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Pp,transmission_fragment:Dp,transmission_pars_fragment:Ip,uv_pars_fragment:Up,uv_pars_vertex:Np,uv_vertex:Op,worldpos_vertex:Fp,background_vert:kp,background_frag:Bp,backgroundCube_vert:zp,backgroundCube_frag:Hp,cube_vert:Vp,cube_frag:Gp,depth_vert:Wp,depth_frag:$p,distanceRGBA_vert:Xp,distanceRGBA_frag:qp,equirect_vert:jp,equirect_frag:Yp,linedashed_vert:Kp,linedashed_frag:Zp,meshbasic_vert:Jp,meshbasic_frag:Qp,meshlambert_vert:em,meshlambert_frag:tm,meshmatcap_vert:nm,meshmatcap_frag:im,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:am,meshphong_frag:om,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:um,meshtoon_frag:dm,points_vert:hm,points_frag:fm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:vm},Te={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},nn={basic:{uniforms:Tt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Tt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Tt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Tt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Tt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Tt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Tt([Te.points,Te.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Tt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Tt([Te.common,Te.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Tt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Tt([Te.sprite,Te.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Tt([Te.common,Te.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Tt([Te.lights,Te.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};nn.physical={uniforms:Tt([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Ws={r:0,b:0,g:0},Xn=new cn,_m=new lt;function xm(n,e,t,i,s,r,a){const o=new Xe(0);let c=r===!0?0:1,l,u,d=null,f=0,m=null;function v(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1;const U=v(b);U===null?h(o,c):U&&U.isColor&&(h(U,1),y=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(b,y){const U=v(y);U&&(U.isCubeTexture||U.mapping===gr)?(u===void 0&&(u=new Pt(new _s(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:Ni(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,O,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Xn.copy(y.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),u.material.uniforms.envMap.value=U,u.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_m.makeRotationFromEuler(Xn)),u.material.toneMapped=Je.getTransfer(U.colorSpace)!==tt,(d!==U||f!==U.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=U,f=U.version,m=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):U&&U.isTexture&&(l===void 0&&(l=new Pt(new si(2,2),new yt({name:"BackgroundMaterial",uniforms:Ni(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=U,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Je.getTransfer(U.colorSpace)!==tt,U.matrixAutoUpdate===!0&&U.updateMatrix(),l.material.uniforms.uvTransform.value.copy(U.matrix),(d!==U||f!==U.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,d=U,f=U.version,m=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function h(b,y){b.getRGB(Ws,Ac(n)),i.buffers.color.setClear(Ws.r,Ws.g,Ws.b,y,a)}function D(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),c=y,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,h(o,c)},render:_,addToRenderList:p,dispose:D}}function ym(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(E,z,V,ee,J){let ne=!1;const te=d(ee,V,z);r!==te&&(r=te,l(r.object)),ne=m(E,ee,V,J),ne&&v(E,ee,V,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,y(E,z,V,ee),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function d(E,z,V){const ee=V.wireframe===!0;let J=i[E.id];J===void 0&&(J={},i[E.id]=J);let ne=J[z.id];ne===void 0&&(ne={},J[z.id]=ne);let te=ne[ee];return te===void 0&&(te=f(c()),ne[ee]=te),te}function f(E){const z=[],V=[],ee=[];for(let J=0;J<t;J++)z[J]=0,V[J]=0,ee[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:V,attributeDivisors:ee,object:E,attributes:{},index:null}}function m(E,z,V,ee){const J=r.attributes,ne=z.attributes;let te=0;const ie=V.getAttributes();for(const P in ie)if(ie[P].location>=0){const ue=J[P];let pe=ne[P];if(pe===void 0&&(P==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),P==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor)),ue===void 0||ue.attribute!==pe||pe&&ue.data!==pe.data)return!0;te++}return r.attributesNum!==te||r.index!==ee}function v(E,z,V,ee){const J={},ne=z.attributes;let te=0;const ie=V.getAttributes();for(const P in ie)if(ie[P].location>=0){let ue=ne[P];ue===void 0&&(P==="instanceMatrix"&&E.instanceMatrix&&(ue=E.instanceMatrix),P==="instanceColor"&&E.instanceColor&&(ue=E.instanceColor));const pe={};pe.attribute=ue,ue&&ue.data&&(pe.data=ue.data),J[P]=pe,te++}r.attributes=J,r.attributesNum=te,r.index=ee}function _(){const E=r.newAttributes;for(let z=0,V=E.length;z<V;z++)E[z]=0}function p(E){h(E,0)}function h(E,z){const V=r.newAttributes,ee=r.enabledAttributes,J=r.attributeDivisors;V[E]=1,ee[E]===0&&(n.enableVertexAttribArray(E),ee[E]=1),J[E]!==z&&(n.vertexAttribDivisor(E,z),J[E]=z)}function D(){const E=r.newAttributes,z=r.enabledAttributes;for(let V=0,ee=z.length;V<ee;V++)z[V]!==E[V]&&(n.disableVertexAttribArray(V),z[V]=0)}function b(E,z,V,ee,J,ne,te){te===!0?n.vertexAttribIPointer(E,z,V,J,ne):n.vertexAttribPointer(E,z,V,ee,J,ne)}function y(E,z,V,ee){_();const J=ee.attributes,ne=V.getAttributes(),te=z.defaultAttributeValues;for(const ie in ne){const P=ne[ie];if(P.location>=0){let re=J[ie];if(re===void 0&&(ie==="instanceMatrix"&&E.instanceMatrix&&(re=E.instanceMatrix),ie==="instanceColor"&&E.instanceColor&&(re=E.instanceColor)),re!==void 0){const ue=re.normalized,pe=re.itemSize,Se=e.get(re);if(Se===void 0)continue;const ke=Se.buffer,q=Se.type,H=Se.bytesPerElement,w=q===n.INT||q===n.UNSIGNED_INT||re.gpuType===go;if(re.isInterleavedBufferAttribute){const M=re.data,Y=M.stride,le=re.offset;if(M.isInstancedInterleavedBuffer){for(let X=0;X<P.locationSize;X++)h(P.location+X,M.meshPerAttribute);E.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=M.meshPerAttribute*M.count)}else for(let X=0;X<P.locationSize;X++)p(P.location+X);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let X=0;X<P.locationSize;X++)b(P.location+X,pe/P.locationSize,q,ue,Y*H,(le+pe/P.locationSize*X)*H,w)}else{if(re.isInstancedBufferAttribute){for(let M=0;M<P.locationSize;M++)h(P.location+M,re.meshPerAttribute);E.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let M=0;M<P.locationSize;M++)p(P.location+M);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let M=0;M<P.locationSize;M++)b(P.location+M,pe/P.locationSize,q,ue,pe*H,pe/P.locationSize*M*H,w)}}else if(te!==void 0){const ue=te[ie];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(P.location,ue);break;case 3:n.vertexAttrib3fv(P.location,ue);break;case 4:n.vertexAttrib4fv(P.location,ue);break;default:n.vertexAttrib1fv(P.location,ue)}}}}D()}function U(){k();for(const E in i){const z=i[E];for(const V in z){const ee=z[V];for(const J in ee)u(ee[J].object),delete ee[J];delete z[V]}delete i[E]}}function I(E){if(i[E.id]===void 0)return;const z=i[E.id];for(const V in z){const ee=z[V];for(const J in ee)u(ee[J].object),delete ee[J];delete z[V]}delete i[E.id]}function O(E){for(const z in i){const V=i[z];if(V[E.id]===void 0)continue;const ee=V[E.id];for(const J in ee)u(ee[J].object),delete ee[J];delete V[E.id]}}function k(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:S,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfProgram:O,initAttributes:_,enableAttribute:p,disableUnusedAttributes:D}}function bm(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=u[v];t.update(m,i,1)}function c(l,u,d,f){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<l.length;v++)a(l[v],u[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,d);let v=0;for(let _=0;_<d;_++)v+=u[_]*f[_];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Mm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(O){return!(O!==Zt&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(O){const k=O===on&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ln&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==yn&&!k)}function c(O){if(O==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),D=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=v>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:D,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:U,maxSamples:I}}function Sm(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Dn,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){const v=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,h=n.get(d);if(!s||v===null||v.length===0||r&&!p)r?u(null):l();else{const D=r?0:i,b=D*4;let y=h.clippingState||null;c.value=y,y=u(v,f,b,m);for(let U=0;U!==b;++U)y[U]=t[U];h.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=D}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,m,v){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=c.value,v!==!0||p===null){const h=m+_*4,D=f.matrixWorldInverse;o.getNormalMatrix(D),(p===null||p.length<h)&&(p=new Float32Array(h));for(let b=0,y=m;b!==_;++b,y+=4)a.copy(d[b]).applyMatrix4(D,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function wm(n){let e=new WeakMap;function t(a,o){return o===Ma?a.mapping=Di:o===Sa&&(a.mapping=Ii),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ma||o===Sa)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Od(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const wi=4,bl=[.125,.215,.35,.446,.526,.582],Qn=20,ia=new Co,Ml=new Xe;let sa=null,ra=0,aa=0,oa=!1;const Zn=(1+Math.sqrt(5))/2,yi=1/Zn,Sl=[new G(-Zn,yi,0),new G(Zn,yi,0),new G(-yi,0,Zn),new G(yi,0,Zn),new G(0,Zn,-yi),new G(0,Zn,yi),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Em=new G;class io{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Em}=r;sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=El(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sa,ra,aa),this._renderer.xr.enabled=oa,e.scissorTest=!1,$s(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Di||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:on,format:Zt,colorSpace:Ui,depthBuffer:!1},s=wl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wl(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tm(r)),this._blurMaterial=Am(r,e,t)}return s}_compileMaterial(e){const t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,ia)}_sceneToCubeUV(e,t,i,s,r){const c=new kt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(Ml),d.toneMapping=On,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const _=new vr({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),p=new Pt(new _s,_);let h=!1;const D=e.background;D?D.isColor&&(_.color.copy(D),e.background=null,h=!0):(_.color.copy(Ml),h=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));const U=this._cubeSize;$s(s,y*U,b>2?U:0,U,U),d.setRenderTarget(s),h&&d.render(p,c),d.render(e,c)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=m,d.autoClear=f,e.background=D}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Di||e.mapping===Ii;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=El());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;$s(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,ia)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Sl[(s-r-1)%Sl.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Pt(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Qn-1),_=r/v,p=isFinite(r)?1+Math.floor(u*_):Qn;p>Qn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Qn}`);const h=[];let D=0;for(let O=0;O<Qn;++O){const k=O/_,S=Math.exp(-k*k/2);h.push(S),O===0?D+=S:O<p&&(D+=2*S)}for(let O=0;O<h.length;O++)h[O]=h[O]/D;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=v,f.mipInt.value=b-i;const y=this._sizeLods[s],U=3*y*(s>b-wi?s-b+wi:0),I=4*(this._cubeSize-y);$s(t,U,I,3*y,2*y),c.setRenderTarget(t),c.render(d,ia)}}function Tm(n){const e=[],t=[],i=[];let s=n;const r=n-wi+1+bl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>n-wi?c=bl[a-n+wi-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,v=6,_=3,p=2,h=1,D=new Float32Array(_*v*m),b=new Float32Array(p*v*m),y=new Float32Array(h*v*m);for(let I=0;I<m;I++){const O=I%3*2/3-1,k=I>2?0:-1,S=[O,k,0,O+2/3,k,0,O+2/3,k+1,0,O,k,0,O+2/3,k+1,0,O,k+1,0];D.set(S,_*v*I),b.set(f,p*v*I);const E=[I,I,I,I,I,I];y.set(E,h*v*I)}const U=new un;U.setAttribute("position",new Qt(D,_)),U.setAttribute("uv",new Qt(b,p)),U.setAttribute("faceIndex",new Qt(y,h)),e.push(U),s>wi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function wl(n,e,t){const i=new Xt(n,e,t);return i.texture.mapping=gr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $s(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Am(n,e,t){const i=new Float32Array(Qn),s=new G(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Qn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function El(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Tl(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Lo(){return`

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
	`}function Rm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ma||c===Sa,u=c===Di||c===Ii;if(l||u){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new io(n)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return l&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new io(n)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Cm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&us("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Lm(n,e,t,i){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(d){const f=d.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function l(d){const f=[],m=d.index,v=d.attributes.position;let _=0;if(m!==null){const D=m.array;_=m.version;for(let b=0,y=D.length;b<y;b+=3){const U=D[b+0],I=D[b+1],O=D[b+2];f.push(U,I,I,O,O,U)}}else if(v!==void 0){const D=v.array;_=v.version;for(let b=0,y=D.length/3-1;b<y;b+=3){const U=b+0,I=b+1,O=b+2;f.push(U,I,I,O,O,U)}}else return;const p=new(bc(f)?Tc:Ec)(f,1);p.version=_;const h=r.get(d);h&&e.remove(h),r.set(d,p)}function u(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function Pm(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){n.drawElements(i,m,r,f*a),t.update(m,i,1)}function l(f,m,v){v!==0&&(n.drawElementsInstanced(i,m,r,f*a,v),t.update(m,i,v))}function u(f,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,v);let p=0;for(let h=0;h<v;h++)p+=m[h];t.update(p,i,1)}function d(f,m,v,_){if(v===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)l(f[h]/a,m[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,_,0,v);let h=0;for(let D=0;D<v;D++)h+=m[D]*_[D];t.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Dm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Im(n,e,t){const i=new WeakMap,s=new ot;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let S=function(){O.dispose(),i.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],D=o.morphAttributes.color||[];let b=0;m===!0&&(b=1),v===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,U=1;y>e.maxTextureSize&&(U=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const I=new Float32Array(y*U*4*d),O=new Mc(I,y,U,d);O.type=yn,O.needsUpdate=!0;const k=b*4;for(let E=0;E<d;E++){const z=p[E],V=h[E],ee=D[E],J=y*U*4*E;for(let ne=0;ne<z.count;ne++){const te=ne*k;m===!0&&(s.fromBufferAttribute(z,ne),I[J+te+0]=s.x,I[J+te+1]=s.y,I[J+te+2]=s.z,I[J+te+3]=0),v===!0&&(s.fromBufferAttribute(V,ne),I[J+te+4]=s.x,I[J+te+5]=s.y,I[J+te+6]=s.z,I[J+te+7]=0),_===!0&&(s.fromBufferAttribute(ee,ne),I[J+te+8]=s.x,I[J+te+9]=s.y,I[J+te+10]=s.z,I[J+te+11]=ee.itemSize===4?s.w:1)}}f={count:d,texture:O,size:new he(y,U)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Um(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Gc=new Rt,Al=new Pc(1,1),Wc=new Mc,$c=new xd,Xc=new Cc,Rl=[],Cl=[],Ll=new Float32Array(16),Pl=new Float32Array(9),Dl=new Float32Array(4);function Vi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Rl[s];if(r===void 0&&(r=new Float32Array(s),Rl[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function _t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _r(n,e){let t=Cl[e];t===void 0&&(t=new Int32Array(e),Cl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Nm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Om(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2fv(this.addr,e),_t(t,e)}}function Fm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;n.uniform3fv(this.addr,e),_t(t,e)}}function km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4fv(this.addr,e),_t(t,e)}}function Bm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(vt(t,i))return;Dl.set(i),n.uniformMatrix2fv(this.addr,!1,Dl),_t(t,i)}}function zm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(vt(t,i))return;Pl.set(i),n.uniformMatrix3fv(this.addr,!1,Pl),_t(t,i)}}function Hm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(vt(t,i))return;Ll.set(i),n.uniformMatrix4fv(this.addr,!1,Ll),_t(t,i)}}function Vm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2iv(this.addr,e),_t(t,e)}}function Wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;n.uniform3iv(this.addr,e),_t(t,e)}}function $m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4iv(this.addr,e),_t(t,e)}}function Xm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2uiv(this.addr,e),_t(t,e)}}function jm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;n.uniform3uiv(this.addr,e),_t(t,e)}}function Ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4uiv(this.addr,e),_t(t,e)}}function Km(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Al.compareFunction=yc,r=Al):r=Gc,t.setTexture2D(e||r,s)}function Zm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$c,s)}function Jm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Xc,s)}function Qm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wc,s)}function eg(n){switch(n){case 5126:return Nm;case 35664:return Om;case 35665:return Fm;case 35666:return km;case 35674:return Bm;case 35675:return zm;case 35676:return Hm;case 5124:case 35670:return Vm;case 35667:case 35671:return Gm;case 35668:case 35672:return Wm;case 35669:case 35673:return $m;case 5125:return Xm;case 36294:return qm;case 36295:return jm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Qm}}function tg(n,e){n.uniform1fv(this.addr,e)}function ng(n,e){const t=Vi(e,this.size,2);n.uniform2fv(this.addr,t)}function ig(n,e){const t=Vi(e,this.size,3);n.uniform3fv(this.addr,t)}function sg(n,e){const t=Vi(e,this.size,4);n.uniform4fv(this.addr,t)}function rg(n,e){const t=Vi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ag(n,e){const t=Vi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function og(n,e){const t=Vi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lg(n,e){n.uniform1iv(this.addr,e)}function cg(n,e){n.uniform2iv(this.addr,e)}function ug(n,e){n.uniform3iv(this.addr,e)}function dg(n,e){n.uniform4iv(this.addr,e)}function hg(n,e){n.uniform1uiv(this.addr,e)}function fg(n,e){n.uniform2uiv(this.addr,e)}function pg(n,e){n.uniform3uiv(this.addr,e)}function mg(n,e){n.uniform4uiv(this.addr,e)}function gg(n,e,t){const i=this.cache,s=e.length,r=_r(t,s);vt(i,r)||(n.uniform1iv(this.addr,r),_t(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Gc,r[a])}function vg(n,e,t){const i=this.cache,s=e.length,r=_r(t,s);vt(i,r)||(n.uniform1iv(this.addr,r),_t(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$c,r[a])}function _g(n,e,t){const i=this.cache,s=e.length,r=_r(t,s);vt(i,r)||(n.uniform1iv(this.addr,r),_t(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Xc,r[a])}function xg(n,e,t){const i=this.cache,s=e.length,r=_r(t,s);vt(i,r)||(n.uniform1iv(this.addr,r),_t(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wc,r[a])}function yg(n){switch(n){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return hg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}class bg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=eg(t.type)}}class Mg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yg(t.type)}}class Sg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const la=/(\w+)(\])?(\[|\.)?/g;function Il(n,e){n.seq.push(e),n.map[e.id]=e}function wg(n,e,t){const i=n.name,s=i.length;for(la.lastIndex=0;;){const r=la.exec(i),a=la.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Il(t,l===void 0?new bg(o,n,e):new Mg(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Sg(o),Il(t,d)),t=d}}}class er{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);wg(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Ul(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Eg=37297;let Tg=0;function Ag(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Nl=new $e;function Rg(n){Je._getMatrix(Nl,Je.workingColorSpace,n);const e=`mat3( ${Nl.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case sr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ol(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ag(n.getShaderSource(e),o)}else return r}function Cg(n,e){const t=Rg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lg(n,e){let t;switch(e){case sc:t="Linear";break;case rc:t="Reinhard";break;case ac:t="Cineon";break;case mo:t="ACESFilmic";break;case lc:t="AgX";break;case cc:t="Neutral";break;case oc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xs=new G;function Pg(){Je.getLuminanceCoefficients(Xs);const n=Xs.x.toFixed(4),e=Xs.y.toFixed(4),t=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function Ig(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ug(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function es(n){return n!==""}function Fl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function so(n){return n.replace(Ng,Fg)}const Og=new Map;function Fg(n,e){let t=Ye[e];if(t===void 0){const i=Og.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return so(t)}const kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bl(n){return n.replace(kg,Bg)}function Bg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zl(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function zg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Hg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Di:case Ii:e="ENVMAP_TYPE_CUBE";break;case gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ii:e="ENVMAP_MODE_REFRACTION";break}return e}function Gg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ic:e="ENVMAP_BLENDING_MULTIPLY";break;case Ju:e="ENVMAP_BLENDING_MIX";break;case Qu:e="ENVMAP_BLENDING_ADD";break}return e}function Wg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $g(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=zg(t),l=Hg(t),u=Vg(t),d=Gg(t),f=Wg(t),m=Dg(t),v=Ig(r),_=s.createProgram();let p,h,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(es).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(es).join(`
`),h.length>0&&(h+=`
`)):(p=[zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),h=[zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?Ye.tonemapping_pars_fragment:"",t.toneMapping!==On?Lg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Cg("linearToOutputTexel",t.outputColorSpace),Pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(es).join(`
`)),a=so(a),a=Fl(a,t),a=kl(a,t),o=so(o),o=Fl(o,t),o=kl(o,t),a=Bl(a),o=Bl(o),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=D+p+a,y=D+h+o,U=Ul(s,s.VERTEX_SHADER,b),I=Ul(s,s.FRAGMENT_SHADER,y);s.attachShader(_,U),s.attachShader(_,I),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function O(z){if(n.debug.checkShaderErrors){const V=s.getProgramInfoLog(_)||"",ee=s.getShaderInfoLog(U)||"",J=s.getShaderInfoLog(I)||"",ne=V.trim(),te=ee.trim(),ie=J.trim();let P=!0,re=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,U,I);else{const ue=Ol(s,U,"vertex"),pe=Ol(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+ne+`
`+ue+`
`+pe)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(te===""||ie==="")&&(re=!1);re&&(z.diagnostics={runnable:P,programLog:ne,vertexShader:{log:te,prefix:p},fragmentShader:{log:ie,prefix:h}})}s.deleteShader(U),s.deleteShader(I),k=new er(s,_),S=Ug(s,_)}let k;this.getUniforms=function(){return k===void 0&&O(this),k};let S;this.getAttributes=function(){return S===void 0&&O(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,Eg)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=I,this}let Xg=0;class qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new jg(e),t.set(e,i)),i}}class jg{constructor(e){this.id=Xg++,this.code=e,this.usedTimes=0}}function Yg(n,e,t,i,s,r,a){const o=new Sc,c=new qg,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,E,z,V,ee){const J=V.fog,ne=ee.geometry,te=S.isMeshStandardMaterial?V.environment:null,ie=(S.isMeshStandardMaterial?t:e).get(S.envMap||te),P=ie&&ie.mapping===gr?ie.image.height:null,re=v[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const ue=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,pe=ue!==void 0?ue.length:0;let Se=0;ne.morphAttributes.position!==void 0&&(Se=1),ne.morphAttributes.normal!==void 0&&(Se=2),ne.morphAttributes.color!==void 0&&(Se=3);let ke,q,H,w;if(re){const et=nn[re];ke=et.vertexShader,q=et.fragmentShader}else ke=S.vertexShader,q=S.fragmentShader,c.update(S),H=c.getVertexShaderID(S),w=c.getFragmentShaderID(S);const M=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),le=ee.isInstancedMesh===!0,X=ee.isBatchedMesh===!0,fe=!!S.map,ve=!!S.matcap,g=!!ie,L=!!S.aoMap,R=!!S.lightMap,F=!!S.bumpMap,B=!!S.normalMap,N=!!S.displacementMap,T=!!S.emissiveMap,Q=!!S.metalnessMap,we=!!S.roughnessMap,Oe=S.anisotropy>0,C=S.clearcoat>0,x=S.dispersion>0,K=S.iridescence>0,oe=S.sheen>0,ge=S.transmission>0,ce=Oe&&!!S.anisotropyMap,Pe=C&&!!S.clearcoatMap,be=C&&!!S.clearcoatNormalMap,De=C&&!!S.clearcoatRoughnessMap,Ie=K&&!!S.iridescenceMap,_e=K&&!!S.iridescenceThicknessMap,Ae=oe&&!!S.sheenColorMap,Ge=oe&&!!S.sheenRoughnessMap,Be=!!S.specularMap,Re=!!S.specularColorMap,je=!!S.specularIntensityMap,W=ge&&!!S.transmissionMap,Me=ge&&!!S.thicknessMap,Ee=!!S.gradientMap,Ue=!!S.alphaMap,xe=S.alphaTest>0,me=!!S.alphaHash,Fe=!!S.extensions;let qe=On;S.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(qe=n.toneMapping);const rt={shaderID:re,shaderType:S.type,shaderName:S.name,vertexShader:ke,fragmentShader:q,defines:S.defines,customVertexShaderID:H,customFragmentShaderID:w,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:X,batchingColor:X&&ee._colorsTexture!==null,instancing:le,instancingColor:le&&ee.instanceColor!==null,instancingMorph:le&&ee.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:M===null?n.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ui,alphaToCoverage:!!S.alphaToCoverage,map:fe,matcap:ve,envMap:g,envMapMode:g&&ie.mapping,envMapCubeUVHeight:P,aoMap:L,lightMap:R,bumpMap:F,normalMap:B,displacementMap:f&&N,emissiveMap:T,normalMapObjectSpace:B&&S.normalMapType===id,normalMapTangentSpace:B&&S.normalMapType===xc,metalnessMap:Q,roughnessMap:we,anisotropy:Oe,anisotropyMap:ce,clearcoat:C,clearcoatMap:Pe,clearcoatNormalMap:be,clearcoatRoughnessMap:De,dispersion:x,iridescence:K,iridescenceMap:Ie,iridescenceThicknessMap:_e,sheen:oe,sheenColorMap:Ae,sheenRoughnessMap:Ge,specularMap:Be,specularColorMap:Re,specularIntensityMap:je,transmission:ge,transmissionMap:W,thicknessMap:Me,gradientMap:Ee,opaque:S.transparent===!1&&S.blending===Ai&&S.alphaToCoverage===!1,alphaMap:Ue,alphaTest:xe,alphaHash:me,combine:S.combine,mapUv:fe&&_(S.map.channel),aoMapUv:L&&_(S.aoMap.channel),lightMapUv:R&&_(S.lightMap.channel),bumpMapUv:F&&_(S.bumpMap.channel),normalMapUv:B&&_(S.normalMap.channel),displacementMapUv:N&&_(S.displacementMap.channel),emissiveMapUv:T&&_(S.emissiveMap.channel),metalnessMapUv:Q&&_(S.metalnessMap.channel),roughnessMapUv:we&&_(S.roughnessMap.channel),anisotropyMapUv:ce&&_(S.anisotropyMap.channel),clearcoatMapUv:Pe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:be&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(S.sheenRoughnessMap.channel),specularMapUv:Be&&_(S.specularMap.channel),specularColorMapUv:Re&&_(S.specularColorMap.channel),specularIntensityMapUv:je&&_(S.specularIntensityMap.channel),transmissionMapUv:W&&_(S.transmissionMap.channel),thicknessMapUv:Me&&_(S.thicknessMap.channel),alphaMapUv:Ue&&_(S.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(B||Oe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!ne.attributes.uv&&(fe||Ue),fog:!!J,useFog:S.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Y,skinning:ee.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Se,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:fe&&S.map.isVideoTexture===!0&&Je.getTransfer(S.map.colorSpace)===tt,decodeVideoTextureEmissive:T&&S.emissiveMap.isVideoTexture===!0&&Je.getTransfer(S.emissiveMap.colorSpace)===tt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===sn,flipSided:S.side===Dt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Fe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&S.extensions.multiDraw===!0||X)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function h(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const z in S.defines)E.push(z),E.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(D(E,S),b(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function D(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function b(S,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const E=v[S.type];let z;if(E){const V=nn[E];z=Oi.clone(V.uniforms)}else z=S.uniforms;return z}function U(S,E){let z;for(let V=0,ee=u.length;V<ee;V++){const J=u[V];if(J.cacheKey===E){z=J,++z.usedTimes;break}}return z===void 0&&(z=new $g(n,E,S,r),u.push(z)),z}function I(S){if(--S.usedTimes===0){const E=u.indexOf(S);u[E]=u[u.length-1],u.pop(),S.destroy()}}function O(S){c.remove(S)}function k(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:y,acquireProgram:U,releaseProgram:I,releaseShaderCache:O,programs:u,dispose:k}}function Kg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Zg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Hl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vl(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,f,m,v,_,p){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:v,renderOrder:d.renderOrder,z:_,group:p},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=v,h.renderOrder=d.renderOrder,h.z=_,h.group=p),e++,h}function o(d,f,m,v,_,p){const h=a(d,f,m,v,_,p);m.transmission>0?i.push(h):m.transparent===!0?s.push(h):t.push(h)}function c(d,f,m,v,_,p){const h=a(d,f,m,v,_,p);m.transmission>0?i.unshift(h):m.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||Zg),i.length>1&&i.sort(f||Hl),s.length>1&&s.sort(f||Hl)}function u(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Jg(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Vl,n.set(i,[a])):s>=r.length?(a=new Vl,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Qg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Xe};break;case"SpotLight":t={position:new G,direction:new G,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function ev(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let tv=0;function nv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function iv(n){const e=new Qg,t=ev(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);const s=new G,r=new lt,a=new lt;function o(l){let u=0,d=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,v=0,_=0,p=0,h=0,D=0,b=0,y=0,U=0,I=0,O=0;l.sort(nv);for(let S=0,E=l.length;S<E;S++){const z=l[S],V=z.color,ee=z.intensity,J=z.distance,ne=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=V.r*ee,d+=V.g*ee,f+=V.b*ee;else if(z.isLightProbe){for(let te=0;te<9;te++)i.probe[te].addScaledVector(z.sh.coefficients[te],ee);O++}else if(z.isDirectionalLight){const te=e.get(z);if(te.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ie=z.shadow,P=t.get(z);P.shadowIntensity=ie.intensity,P.shadowBias=ie.bias,P.shadowNormalBias=ie.normalBias,P.shadowRadius=ie.radius,P.shadowMapSize=ie.mapSize,i.directionalShadow[m]=P,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=z.shadow.matrix,D++}i.directional[m]=te,m++}else if(z.isSpotLight){const te=e.get(z);te.position.setFromMatrixPosition(z.matrixWorld),te.color.copy(V).multiplyScalar(ee),te.distance=J,te.coneCos=Math.cos(z.angle),te.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),te.decay=z.decay,i.spot[_]=te;const ie=z.shadow;if(z.map&&(i.spotLightMap[U]=z.map,U++,ie.updateMatrices(z),z.castShadow&&I++),i.spotLightMatrix[_]=ie.matrix,z.castShadow){const P=t.get(z);P.shadowIntensity=ie.intensity,P.shadowBias=ie.bias,P.shadowNormalBias=ie.normalBias,P.shadowRadius=ie.radius,P.shadowMapSize=ie.mapSize,i.spotShadow[_]=P,i.spotShadowMap[_]=ne,y++}_++}else if(z.isRectAreaLight){const te=e.get(z);te.color.copy(V).multiplyScalar(ee),te.halfWidth.set(z.width*.5,0,0),te.halfHeight.set(0,z.height*.5,0),i.rectArea[p]=te,p++}else if(z.isPointLight){const te=e.get(z);if(te.color.copy(z.color).multiplyScalar(z.intensity),te.distance=z.distance,te.decay=z.decay,z.castShadow){const ie=z.shadow,P=t.get(z);P.shadowIntensity=ie.intensity,P.shadowBias=ie.bias,P.shadowNormalBias=ie.normalBias,P.shadowRadius=ie.radius,P.shadowMapSize=ie.mapSize,P.shadowCameraNear=ie.camera.near,P.shadowCameraFar=ie.camera.far,i.pointShadow[v]=P,i.pointShadowMap[v]=ne,i.pointShadowMatrix[v]=z.shadow.matrix,b++}i.point[v]=te,v++}else if(z.isHemisphereLight){const te=e.get(z);te.skyColor.copy(z.color).multiplyScalar(ee),te.groundColor.copy(z.groundColor).multiplyScalar(ee),i.hemi[h]=te,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const k=i.hash;(k.directionalLength!==m||k.pointLength!==v||k.spotLength!==_||k.rectAreaLength!==p||k.hemiLength!==h||k.numDirectionalShadows!==D||k.numPointShadows!==b||k.numSpotShadows!==y||k.numSpotMaps!==U||k.numLightProbes!==O)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=v,i.hemi.length=h,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=D,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+U-I,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=O,k.directionalLength=m,k.pointLength=v,k.spotLength=_,k.rectAreaLength=p,k.hemiLength=h,k.numDirectionalShadows=D,k.numPointShadows=b,k.numSpotShadows=y,k.numSpotMaps=U,k.numLightProbes=O,i.version=tv++)}function c(l,u){let d=0,f=0,m=0,v=0,_=0;const p=u.matrixWorldInverse;for(let h=0,D=l.length;h<D;h++){const b=l[h];if(b.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(b.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(b.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(p),_++}}}return{setup:o,setupView:c,state:i}}function Gl(n){const e=new iv(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function sv(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Gl(n),e.set(s,[o])):r>=a.length?(o=new Gl(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`;function ov(n,e,t){let i=new wo;const s=new he,r=new he,a=new ot,o=new Sh({depthPacking:nd}),c=new wh,l={},u=t.maxTextureSize,d={[kn]:Dt,[Dt]:kn,[sn]:sn},f=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:rv,fragmentShader:av}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const v=new un;v.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Pt(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nc;let h=this.type;this.render=function(I,O,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;const S=n.getRenderTarget(),E=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),V=n.state;V.setBlending(bn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const ee=h!==xn&&this.type===xn,J=h===xn&&this.type!==xn;for(let ne=0,te=I.length;ne<te;ne++){const ie=I[ne],P=ie.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);const re=P.getFrameExtents();if(s.multiply(re),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,P.mapSize.y=r.y)),P.map===null||ee===!0||J===!0){const pe=this.type!==xn?{minFilter:Jt,magFilter:Jt}:{};P.map!==null&&P.map.dispose(),P.map=new Xt(s.x,s.y,pe),P.map.texture.name=ie.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();const ue=P.getViewportCount();for(let pe=0;pe<ue;pe++){const Se=P.getViewport(pe);a.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),V.viewport(a),P.updateMatrices(ie,pe),i=P.getFrustum(),y(O,k,P.camera,ie,this.type)}P.isPointLightShadow!==!0&&this.type===xn&&D(P,k),P.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(S,E,z)};function D(I,O){const k=e.update(_);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Xt(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(O,null,k,f,_,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(O,null,k,m,_,null)}function b(I,O,k,S){let E=null;const z=k.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(z!==void 0)E=z;else if(E=k.isPointLight===!0?c:o,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const V=E.uuid,ee=O.uuid;let J=l[V];J===void 0&&(J={},l[V]=J);let ne=J[ee];ne===void 0&&(ne=E.clone(),J[ee]=ne,O.addEventListener("dispose",U)),E=ne}if(E.visible=O.visible,E.wireframe=O.wireframe,S===xn?E.side=O.shadowSide!==null?O.shadowSide:O.side:E.side=O.shadowSide!==null?O.shadowSide:d[O.side],E.alphaMap=O.alphaMap,E.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,E.map=O.map,E.clipShadows=O.clipShadows,E.clippingPlanes=O.clippingPlanes,E.clipIntersection=O.clipIntersection,E.displacementMap=O.displacementMap,E.displacementScale=O.displacementScale,E.displacementBias=O.displacementBias,E.wireframeLinewidth=O.wireframeLinewidth,E.linewidth=O.linewidth,k.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const V=n.properties.get(E);V.light=k}return E}function y(I,O,k,S,E){if(I.visible===!1)return;if(I.layers.test(O.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&E===xn)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,I.matrixWorld);const ee=e.update(I),J=I.material;if(Array.isArray(J)){const ne=ee.groups;for(let te=0,ie=ne.length;te<ie;te++){const P=ne[te],re=J[P.materialIndex];if(re&&re.visible){const ue=b(I,re,S,E);I.onBeforeShadow(n,I,O,k,ee,ue,P),n.renderBufferDirect(k,null,ee,ue,I,P),I.onAfterShadow(n,I,O,k,ee,ue,P)}}}else if(J.visible){const ne=b(I,J,S,E);I.onBeforeShadow(n,I,O,k,ee,ne,null),n.renderBufferDirect(k,null,ee,ne,I,null),I.onAfterShadow(n,I,O,k,ee,ne,null)}}const V=I.children;for(let ee=0,J=V.length;ee<J;ee++)y(V[ee],O,k,S,E)}function U(I){I.target.removeEventListener("dispose",U);for(const k in l){const S=l[k],E=I.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const lv={[ma]:ga,[va]:ya,[_a]:ba,[Pi]:xa,[ga]:ma,[ya]:va,[ba]:_a,[xa]:Pi};function cv(n,e){function t(){let W=!1;const Me=new ot;let Ee=null;const Ue=new ot(0,0,0,0);return{setMask:function(xe){Ee!==xe&&!W&&(n.colorMask(xe,xe,xe,xe),Ee=xe)},setLocked:function(xe){W=xe},setClear:function(xe,me,Fe,qe,rt){rt===!0&&(xe*=qe,me*=qe,Fe*=qe),Me.set(xe,me,Fe,qe),Ue.equals(Me)===!1&&(n.clearColor(xe,me,Fe,qe),Ue.copy(Me))},reset:function(){W=!1,Ee=null,Ue.set(-1,0,0,0)}}}function i(){let W=!1,Me=!1,Ee=null,Ue=null,xe=null;return{setReversed:function(me){if(Me!==me){const Fe=e.get("EXT_clip_control");me?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Me=me;const qe=xe;xe=null,this.setClear(qe)}},getReversed:function(){return Me},setTest:function(me){me?M(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(me){Ee!==me&&!W&&(n.depthMask(me),Ee=me)},setFunc:function(me){if(Me&&(me=lv[me]),Ue!==me){switch(me){case ma:n.depthFunc(n.NEVER);break;case ga:n.depthFunc(n.ALWAYS);break;case va:n.depthFunc(n.LESS);break;case Pi:n.depthFunc(n.LEQUAL);break;case _a:n.depthFunc(n.EQUAL);break;case xa:n.depthFunc(n.GEQUAL);break;case ya:n.depthFunc(n.GREATER);break;case ba:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=me}},setLocked:function(me){W=me},setClear:function(me){xe!==me&&(Me&&(me=1-me),n.clearDepth(me),xe=me)},reset:function(){W=!1,Ee=null,Ue=null,xe=null,Me=!1}}}function s(){let W=!1,Me=null,Ee=null,Ue=null,xe=null,me=null,Fe=null,qe=null,rt=null;return{setTest:function(et){W||(et?M(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(et){Me!==et&&!W&&(n.stencilMask(et),Me=et)},setFunc:function(et,hn,en){(Ee!==et||Ue!==hn||xe!==en)&&(n.stencilFunc(et,hn,en),Ee=et,Ue=hn,xe=en)},setOp:function(et,hn,en){(me!==et||Fe!==hn||qe!==en)&&(n.stencilOp(et,hn,en),me=et,Fe=hn,qe=en)},setLocked:function(et){W=et},setClear:function(et){rt!==et&&(n.clearStencil(et),rt=et)},reset:function(){W=!1,Me=null,Ee=null,Ue=null,xe=null,me=null,Fe=null,qe=null,rt=null}}}const r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let u={},d={},f=new WeakMap,m=[],v=null,_=!1,p=null,h=null,D=null,b=null,y=null,U=null,I=null,O=new Xe(0,0,0),k=0,S=!1,E=null,z=null,V=null,ee=null,J=null;const ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let te=!1,ie=0;const P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(P)[1]),te=ie>=1):P.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),te=ie>=2);let re=null,ue={};const pe=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),ke=new ot().fromArray(pe),q=new ot().fromArray(Se);function H(W,Me,Ee,Ue){const xe=new Uint8Array(4),me=n.createTexture();n.bindTexture(W,me),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<Ee;Fe++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(Me+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return me}const w={};w[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),w[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),w[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),M(n.DEPTH_TEST),a.setFunc(Pi),F(!1),B(Go),M(n.CULL_FACE),L(bn);function M(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function Y(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function le(W,Me){return d[W]!==Me?(n.bindFramebuffer(W,Me),d[W]=Me,W===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Me),W===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function X(W,Me){let Ee=m,Ue=!1;if(W){Ee=f.get(Me),Ee===void 0&&(Ee=[],f.set(Me,Ee));const xe=W.textures;if(Ee.length!==xe.length||Ee[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Fe=xe.length;me<Fe;me++)Ee[me]=n.COLOR_ATTACHMENT0+me;Ee.length=xe.length,Ue=!0}}else Ee[0]!==n.BACK&&(Ee[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(Ee)}function fe(W){return v!==W?(n.useProgram(W),v=W,!0):!1}const ve={[Jn]:n.FUNC_ADD,[Nu]:n.FUNC_SUBTRACT,[Ou]:n.FUNC_REVERSE_SUBTRACT};ve[Fu]=n.MIN,ve[ku]=n.MAX;const g={[Bu]:n.ZERO,[zu]:n.ONE,[Hu]:n.SRC_COLOR,[fa]:n.SRC_ALPHA,[qu]:n.SRC_ALPHA_SATURATE,[$u]:n.DST_COLOR,[Gu]:n.DST_ALPHA,[Vu]:n.ONE_MINUS_SRC_COLOR,[pa]:n.ONE_MINUS_SRC_ALPHA,[Xu]:n.ONE_MINUS_DST_COLOR,[Wu]:n.ONE_MINUS_DST_ALPHA,[ju]:n.CONSTANT_COLOR,[Yu]:n.ONE_MINUS_CONSTANT_COLOR,[Ku]:n.CONSTANT_ALPHA,[Zu]:n.ONE_MINUS_CONSTANT_ALPHA};function L(W,Me,Ee,Ue,xe,me,Fe,qe,rt,et){if(W===bn){_===!0&&(Y(n.BLEND),_=!1);return}if(_===!1&&(M(n.BLEND),_=!0),W!==Uu){if(W!==p||et!==S){if((h!==Jn||y!==Jn)&&(n.blendEquation(n.FUNC_ADD),h=Jn,y=Jn),et)switch(W){case Ai:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ha:n.blendFunc(n.ONE,n.ONE);break;case Wo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $o:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ai:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $o:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}D=null,b=null,U=null,I=null,O.set(0,0,0),k=0,p=W,S=et}return}xe=xe||Me,me=me||Ee,Fe=Fe||Ue,(Me!==h||xe!==y)&&(n.blendEquationSeparate(ve[Me],ve[xe]),h=Me,y=xe),(Ee!==D||Ue!==b||me!==U||Fe!==I)&&(n.blendFuncSeparate(g[Ee],g[Ue],g[me],g[Fe]),D=Ee,b=Ue,U=me,I=Fe),(qe.equals(O)===!1||rt!==k)&&(n.blendColor(qe.r,qe.g,qe.b,rt),O.copy(qe),k=rt),p=W,S=!1}function R(W,Me){W.side===sn?Y(n.CULL_FACE):M(n.CULL_FACE);let Ee=W.side===Dt;Me&&(Ee=!Ee),F(Ee),W.blending===Ai&&W.transparent===!1?L(bn):L(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);const Ue=W.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),T(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?M(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function F(W){E!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),E=W)}function B(W){W!==Pu?(M(n.CULL_FACE),W!==z&&(W===Go?n.cullFace(n.BACK):W===Du?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),z=W}function N(W){W!==V&&(te&&n.lineWidth(W),V=W)}function T(W,Me,Ee){W?(M(n.POLYGON_OFFSET_FILL),(ee!==Me||J!==Ee)&&(n.polygonOffset(Me,Ee),ee=Me,J=Ee)):Y(n.POLYGON_OFFSET_FILL)}function Q(W){W?M(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function we(W){W===void 0&&(W=n.TEXTURE0+ne-1),re!==W&&(n.activeTexture(W),re=W)}function Oe(W,Me,Ee){Ee===void 0&&(re===null?Ee=n.TEXTURE0+ne-1:Ee=re);let Ue=ue[Ee];Ue===void 0&&(Ue={type:void 0,texture:void 0},ue[Ee]=Ue),(Ue.type!==W||Ue.texture!==Me)&&(re!==Ee&&(n.activeTexture(Ee),re=Ee),n.bindTexture(W,Me||w[W]),Ue.type=W,Ue.texture=Me)}function C(){const W=ue[re];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function K(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function oe(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function be(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(W){ke.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),ke.copy(W))}function Ge(W){q.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),q.copy(W))}function Be(W,Me){let Ee=l.get(Me);Ee===void 0&&(Ee=new WeakMap,l.set(Me,Ee));let Ue=Ee.get(W);Ue===void 0&&(Ue=n.getUniformBlockIndex(Me,W.name),Ee.set(W,Ue))}function Re(W,Me){const Ue=l.get(Me).get(W);c.get(Me)!==Ue&&(n.uniformBlockBinding(Me,Ue,W.__bindingPointIndex),c.set(Me,Ue))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},re=null,ue={},d={},f=new WeakMap,m=[],v=null,_=!1,p=null,h=null,D=null,b=null,y=null,U=null,I=null,O=new Xe(0,0,0),k=0,S=!1,E=null,z=null,V=null,ee=null,J=null,ke.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:M,disable:Y,bindFramebuffer:le,drawBuffers:X,useProgram:fe,setBlending:L,setMaterial:R,setFlipSided:F,setCullFace:B,setLineWidth:N,setPolygonOffset:T,setScissorTest:Q,activeTexture:we,bindTexture:Oe,unbindTexture:C,compressedTexImage2D:x,compressedTexImage3D:K,texImage2D:Ie,texImage3D:_e,updateUBOMapping:Be,uniformBlockBinding:Re,texStorage2D:be,texStorage3D:De,texSubImage2D:oe,texSubImage3D:ge,compressedTexSubImage2D:ce,compressedTexSubImage3D:Pe,scissor:Ae,viewport:Ge,reset:je}}function uv(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,x){return m?new OffscreenCanvas(C,x):ar("canvas")}function _(C,x,K){let oe=1;const ge=Oe(C);if((ge.width>K||ge.height>K)&&(oe=K/Math.max(ge.width,ge.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ce=Math.floor(oe*ge.width),Pe=Math.floor(oe*ge.height);d===void 0&&(d=v(ce,Pe));const be=x?v(ce,Pe):d;return be.width=ce,be.height=Pe,be.getContext("2d").drawImage(C,0,0,ce,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ce+"x"+Pe+")."),be}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),C;return C}function p(C){return C.generateMipmaps}function h(C){n.generateMipmap(C)}function D(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,x,K,oe,ge=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ce=x;if(x===n.RED&&(K===n.FLOAT&&(ce=n.R32F),K===n.HALF_FLOAT&&(ce=n.R16F),K===n.UNSIGNED_BYTE&&(ce=n.R8)),x===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ce=n.R8UI),K===n.UNSIGNED_SHORT&&(ce=n.R16UI),K===n.UNSIGNED_INT&&(ce=n.R32UI),K===n.BYTE&&(ce=n.R8I),K===n.SHORT&&(ce=n.R16I),K===n.INT&&(ce=n.R32I)),x===n.RG&&(K===n.FLOAT&&(ce=n.RG32F),K===n.HALF_FLOAT&&(ce=n.RG16F),K===n.UNSIGNED_BYTE&&(ce=n.RG8)),x===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ce=n.RG8UI),K===n.UNSIGNED_SHORT&&(ce=n.RG16UI),K===n.UNSIGNED_INT&&(ce=n.RG32UI),K===n.BYTE&&(ce=n.RG8I),K===n.SHORT&&(ce=n.RG16I),K===n.INT&&(ce=n.RG32I)),x===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),K===n.UNSIGNED_INT&&(ce=n.RGB32UI),K===n.BYTE&&(ce=n.RGB8I),K===n.SHORT&&(ce=n.RGB16I),K===n.INT&&(ce=n.RGB32I)),x===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),K===n.UNSIGNED_INT&&(ce=n.RGBA32UI),K===n.BYTE&&(ce=n.RGBA8I),K===n.SHORT&&(ce=n.RGBA16I),K===n.INT&&(ce=n.RGBA32I)),x===n.RGB&&(K===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),x===n.RGBA){const Pe=ge?sr:Je.getTransfer(oe);K===n.FLOAT&&(ce=n.RGBA32F),K===n.HALF_FLOAT&&(ce=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ce=Pe===tt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(C,x){let K;return C?x===null||x===ni||x===os?K=n.DEPTH24_STENCIL8:x===yn?K=n.DEPTH32F_STENCIL8:x===as&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ni||x===os?K=n.DEPTH_COMPONENT24:x===yn?K=n.DEPTH_COMPONENT32F:x===as&&(K=n.DEPTH_COMPONENT16),K}function U(C,x){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Jt&&C.minFilter!==rn?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function I(C){const x=C.target;x.removeEventListener("dispose",I),k(x),x.isVideoTexture&&u.delete(x)}function O(C){const x=C.target;x.removeEventListener("dispose",O),E(x)}function k(C){const x=i.get(C);if(x.__webglInit===void 0)return;const K=C.source,oe=f.get(K);if(oe){const ge=oe[x.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&S(C),Object.keys(oe).length===0&&f.delete(K)}i.remove(C)}function S(C){const x=i.get(C);n.deleteTexture(x.__webglTexture);const K=C.source,oe=f.get(K);delete oe[x.__cacheKey],a.memory.textures--}function E(C){const x=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(x.__webglFramebuffer[oe]))for(let ge=0;ge<x.__webglFramebuffer[oe].length;ge++)n.deleteFramebuffer(x.__webglFramebuffer[oe][ge]);else n.deleteFramebuffer(x.__webglFramebuffer[oe]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[oe])}else{if(Array.isArray(x.__webglFramebuffer))for(let oe=0;oe<x.__webglFramebuffer.length;oe++)n.deleteFramebuffer(x.__webglFramebuffer[oe]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let oe=0;oe<x.__webglColorRenderbuffer.length;oe++)x.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[oe]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const K=C.textures;for(let oe=0,ge=K.length;oe<ge;oe++){const ce=i.get(K[oe]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(K[oe])}i.remove(C)}let z=0;function V(){z=0}function ee(){const C=z;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function J(C){const x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function ne(C,x){const K=i.get(C);if(C.isVideoTexture&&Q(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&K.__version!==C.version){const oe=C.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(K,C,x);return}}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+x)}function te(C,x){const K=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){w(K,C,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+x)}function ie(C,x){const K=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){w(K,C,x);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+x)}function P(C,x){const K=i.get(C);if(C.version>0&&K.__version!==C.version){M(K,C,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+x)}const re={[wa]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[ir]:n.MIRRORED_REPEAT},ue={[Jt]:n.NEAREST,[ed]:n.NEAREST_MIPMAP_NEAREST,[Ss]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[Rr]:n.LINEAR_MIPMAP_NEAREST,[ti]:n.LINEAR_MIPMAP_LINEAR},pe={[sd]:n.NEVER,[ud]:n.ALWAYS,[rd]:n.LESS,[yc]:n.LEQUAL,[ad]:n.EQUAL,[cd]:n.GEQUAL,[od]:n.GREATER,[ld]:n.NOTEQUAL};function Se(C,x){if(x.type===yn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===rn||x.magFilter===Rr||x.magFilter===Ss||x.magFilter===ti||x.minFilter===rn||x.minFilter===Rr||x.minFilter===Ss||x.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,re[x.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,re[x.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,re[x.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ue[x.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ue[x.minFilter]),x.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Jt||x.minFilter!==Ss&&x.minFilter!==ti||x.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ke(C,x){let K=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",I));const oe=x.source;let ge=f.get(oe);ge===void 0&&(ge={},f.set(oe,ge));const ce=J(x);if(ce!==C.__cacheKey){ge[ce]===void 0&&(ge[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ge[ce].usedTimes++;const Pe=ge[C.__cacheKey];Pe!==void 0&&(ge[C.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(x)),C.__cacheKey=ce,C.__webglTexture=ge[ce].texture}return K}function q(C,x,K){return Math.floor(Math.floor(C/K)/x)}function H(C,x,K,oe){const ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,K,oe,x.data);else{ce.sort((_e,Ae)=>_e.start-Ae.start);let Pe=0;for(let _e=1;_e<ce.length;_e++){const Ae=ce[Pe],Ge=ce[_e],Be=Ae.start+Ae.count,Re=q(Ge.start,x.width,4),je=q(Ae.start,x.width,4);Ge.start<=Be+1&&Re===je&&q(Ge.start+Ge.count-1,x.width,4)===Re?Ae.count=Math.max(Ae.count,Ge.start+Ge.count-Ae.start):(++Pe,ce[Pe]=Ge)}ce.length=Pe+1;const be=n.getParameter(n.UNPACK_ROW_LENGTH),De=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let _e=0,Ae=ce.length;_e<Ae;_e++){const Ge=ce[_e],Be=Math.floor(Ge.start/4),Re=Math.ceil(Ge.count/4),je=Be%x.width,W=Math.floor(Be/x.width),Me=Re,Ee=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),t.texSubImage2D(n.TEXTURE_2D,0,je,W,Me,Ee,K,oe,x.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,be),n.pixelStorei(n.UNPACK_SKIP_PIXELS,De),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function w(C,x,K){let oe=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(oe=n.TEXTURE_3D);const ge=ke(C,x),ce=x.source;t.bindTexture(oe,C.__webglTexture,n.TEXTURE0+K);const Pe=i.get(ce);if(ce.version!==Pe.__version||ge===!0){t.activeTexture(n.TEXTURE0+K);const be=Je.getPrimaries(Je.workingColorSpace),De=x.colorSpace===In?null:Je.getPrimaries(x.colorSpace),Ie=x.colorSpace===In||be===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let _e=_(x.image,!1,s.maxTextureSize);_e=we(x,_e);const Ae=r.convert(x.format,x.colorSpace),Ge=r.convert(x.type);let Be=b(x.internalFormat,Ae,Ge,x.colorSpace,x.isVideoTexture);Se(oe,x);let Re;const je=x.mipmaps,W=x.isVideoTexture!==!0,Me=Pe.__version===void 0||ge===!0,Ee=ce.dataReady,Ue=U(x,_e);if(x.isDepthTexture)Be=y(x.format===cs,x.type),Me&&(W?t.texStorage2D(n.TEXTURE_2D,1,Be,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,Be,_e.width,_e.height,0,Ae,Ge,null));else if(x.isDataTexture)if(je.length>0){W&&Me&&t.texStorage2D(n.TEXTURE_2D,Ue,Be,je[0].width,je[0].height);for(let xe=0,me=je.length;xe<me;xe++)Re=je[xe],W?Ee&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Re.width,Re.height,Ae,Ge,Re.data):t.texImage2D(n.TEXTURE_2D,xe,Be,Re.width,Re.height,0,Ae,Ge,Re.data);x.generateMipmaps=!1}else W?(Me&&t.texStorage2D(n.TEXTURE_2D,Ue,Be,_e.width,_e.height),Ee&&H(x,_e,Ae,Ge)):t.texImage2D(n.TEXTURE_2D,0,Be,_e.width,_e.height,0,Ae,Ge,_e.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){W&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Be,je[0].width,je[0].height,_e.depth);for(let xe=0,me=je.length;xe<me;xe++)if(Re=je[xe],x.format!==Zt)if(Ae!==null)if(W){if(Ee)if(x.layerUpdates.size>0){const Fe=yl(Re.width,Re.height,x.format,x.type);for(const qe of x.layerUpdates){const rt=Re.data.subarray(qe*Fe/Re.data.BYTES_PER_ELEMENT,(qe+1)*Fe/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,qe,Re.width,Re.height,1,Ae,rt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,Re.width,Re.height,_e.depth,Ae,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,Be,Re.width,Re.height,_e.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,Re.width,Re.height,_e.depth,Ae,Ge,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,Be,Re.width,Re.height,_e.depth,0,Ae,Ge,Re.data)}else{W&&Me&&t.texStorage2D(n.TEXTURE_2D,Ue,Be,je[0].width,je[0].height);for(let xe=0,me=je.length;xe<me;xe++)Re=je[xe],x.format!==Zt?Ae!==null?W?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,Re.width,Re.height,Ae,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,Be,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Ee&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Re.width,Re.height,Ae,Ge,Re.data):t.texImage2D(n.TEXTURE_2D,xe,Be,Re.width,Re.height,0,Ae,Ge,Re.data)}else if(x.isDataArrayTexture)if(W){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Be,_e.width,_e.height,_e.depth),Ee)if(x.layerUpdates.size>0){const xe=yl(_e.width,_e.height,x.format,x.type);for(const me of x.layerUpdates){const Fe=_e.data.subarray(me*xe/_e.data.BYTES_PER_ELEMENT,(me+1)*xe/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,_e.width,_e.height,1,Ae,Ge,Fe)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ae,Ge,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,_e.width,_e.height,_e.depth,0,Ae,Ge,_e.data);else if(x.isData3DTexture)W?(Me&&t.texStorage3D(n.TEXTURE_3D,Ue,Be,_e.width,_e.height,_e.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ae,Ge,_e.data)):t.texImage3D(n.TEXTURE_3D,0,Be,_e.width,_e.height,_e.depth,0,Ae,Ge,_e.data);else if(x.isFramebufferTexture){if(Me)if(W)t.texStorage2D(n.TEXTURE_2D,Ue,Be,_e.width,_e.height);else{let xe=_e.width,me=_e.height;for(let Fe=0;Fe<Ue;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,Be,xe,me,0,Ae,Ge,null),xe>>=1,me>>=1}}else if(je.length>0){if(W&&Me){const xe=Oe(je[0]);t.texStorage2D(n.TEXTURE_2D,Ue,Be,xe.width,xe.height)}for(let xe=0,me=je.length;xe<me;xe++)Re=je[xe],W?Ee&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Ae,Ge,Re):t.texImage2D(n.TEXTURE_2D,xe,Be,Ae,Ge,Re);x.generateMipmaps=!1}else if(W){if(Me){const xe=Oe(_e);t.texStorage2D(n.TEXTURE_2D,Ue,Be,xe.width,xe.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,Ge,_e)}else t.texImage2D(n.TEXTURE_2D,0,Be,Ae,Ge,_e);p(x)&&h(oe),Pe.__version=ce.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function M(C,x,K){if(x.image.length!==6)return;const oe=ke(C,x),ge=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+K);const ce=i.get(ge);if(ge.version!==ce.__version||oe===!0){t.activeTexture(n.TEXTURE0+K);const Pe=Je.getPrimaries(Je.workingColorSpace),be=x.colorSpace===In?null:Je.getPrimaries(x.colorSpace),De=x.colorSpace===In||Pe===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Ie=x.isCompressedTexture||x.image[0].isCompressedTexture,_e=x.image[0]&&x.image[0].isDataTexture,Ae=[];for(let me=0;me<6;me++)!Ie&&!_e?Ae[me]=_(x.image[me],!0,s.maxCubemapSize):Ae[me]=_e?x.image[me].image:x.image[me],Ae[me]=we(x,Ae[me]);const Ge=Ae[0],Be=r.convert(x.format,x.colorSpace),Re=r.convert(x.type),je=b(x.internalFormat,Be,Re,x.colorSpace),W=x.isVideoTexture!==!0,Me=ce.__version===void 0||oe===!0,Ee=ge.dataReady;let Ue=U(x,Ge);Se(n.TEXTURE_CUBE_MAP,x);let xe;if(Ie){W&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,je,Ge.width,Ge.height);for(let me=0;me<6;me++){xe=Ae[me].mipmaps;for(let Fe=0;Fe<xe.length;Fe++){const qe=xe[Fe];x.format!==Zt?Be!==null?W?Ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe,0,0,qe.width,qe.height,Be,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe,je,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe,0,0,qe.width,qe.height,Be,Re,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe,je,qe.width,qe.height,0,Be,Re,qe.data)}}}else{if(xe=x.mipmaps,W&&Me){xe.length>0&&Ue++;const me=Oe(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,je,me.width,me.height)}for(let me=0;me<6;me++)if(_e){W?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ae[me].width,Ae[me].height,Be,Re,Ae[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,je,Ae[me].width,Ae[me].height,0,Be,Re,Ae[me].data);for(let Fe=0;Fe<xe.length;Fe++){const rt=xe[Fe].image[me].image;W?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe+1,0,0,rt.width,rt.height,Be,Re,rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe+1,je,rt.width,rt.height,0,Be,Re,rt.data)}}else{W?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Be,Re,Ae[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,je,Be,Re,Ae[me]);for(let Fe=0;Fe<xe.length;Fe++){const qe=xe[Fe];W?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe+1,0,0,Be,Re,qe.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe+1,je,Be,Re,qe.image[me])}}}p(x)&&h(n.TEXTURE_CUBE_MAP),ce.__version=ge.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Y(C,x,K,oe,ge,ce){const Pe=r.convert(K.format,K.colorSpace),be=r.convert(K.type),De=b(K.internalFormat,Pe,be,K.colorSpace),Ie=i.get(x),_e=i.get(K);if(_e.__renderTarget=x,!Ie.__hasExternalTextures){const Ae=Math.max(1,x.width>>ce),Ge=Math.max(1,x.height>>ce);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,ce,De,Ae,Ge,x.depth,0,Pe,be,null):t.texImage2D(ge,ce,De,Ae,Ge,0,Pe,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),T(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ge,_e.__webglTexture,0,N(x)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ge,_e.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(C,x,K){if(n.bindRenderbuffer(n.RENDERBUFFER,C),x.depthBuffer){const oe=x.depthTexture,ge=oe&&oe.isDepthTexture?oe.type:null,ce=y(x.stencilBuffer,ge),Pe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=N(x);T(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,ce,x.width,x.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,ce,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ce,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,C)}else{const oe=x.textures;for(let ge=0;ge<oe.length;ge++){const ce=oe[ge],Pe=r.convert(ce.format,ce.colorSpace),be=r.convert(ce.type),De=b(ce.internalFormat,Pe,be,ce.colorSpace),Ie=N(x);K&&T(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,De,x.width,x.height):T(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,De,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,De,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function X(C,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=i.get(x.depthTexture);oe.__renderTarget=x,(!oe.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),ne(x.depthTexture,0);const ge=oe.__webglTexture,ce=N(x);if(x.depthTexture.format===ls)T(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0);else if(x.depthTexture.format===cs)T(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function fe(C){const x=i.get(C),K=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){const oe=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),oe){const ge=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,oe.removeEventListener("dispose",ge)};oe.addEventListener("dispose",ge),x.__depthDisposeCallback=ge}x.__boundDepthTexture=oe}if(C.depthTexture&&!x.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");const oe=C.texture.mipmaps;oe&&oe.length>0?X(x.__webglFramebuffer[0],C):X(x.__webglFramebuffer,C)}else if(K){x.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[oe]),x.__webglDepthbuffer[oe]===void 0)x.__webglDepthbuffer[oe]=n.createRenderbuffer(),le(x.__webglDepthbuffer[oe],C,!1);else{const ge=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=x.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,ce)}}else{const oe=C.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),le(x.__webglDepthbuffer,C,!1);else{const ge=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,ce)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(C,x,K){const oe=i.get(C);x!==void 0&&Y(oe.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&fe(C)}function g(C){const x=C.texture,K=i.get(C),oe=i.get(x);C.addEventListener("dispose",O);const ge=C.textures,ce=C.isWebGLCubeRenderTarget===!0,Pe=ge.length>1;if(Pe||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=x.version,a.memory.textures++),ce){K.__webglFramebuffer=[];for(let be=0;be<6;be++)if(x.mipmaps&&x.mipmaps.length>0){K.__webglFramebuffer[be]=[];for(let De=0;De<x.mipmaps.length;De++)K.__webglFramebuffer[be][De]=n.createFramebuffer()}else K.__webglFramebuffer[be]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){K.__webglFramebuffer=[];for(let be=0;be<x.mipmaps.length;be++)K.__webglFramebuffer[be]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let be=0,De=ge.length;be<De;be++){const Ie=i.get(ge[be]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&T(C)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let be=0;be<ge.length;be++){const De=ge[be];K.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[be]);const Ie=r.convert(De.format,De.colorSpace),_e=r.convert(De.type),Ae=b(De.internalFormat,Ie,_e,De.colorSpace,C.isXRRenderTarget===!0),Ge=N(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Ae,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,K.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),le(K.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Se(n.TEXTURE_CUBE_MAP,x);for(let be=0;be<6;be++)if(x.mipmaps&&x.mipmaps.length>0)for(let De=0;De<x.mipmaps.length;De++)Y(K.__webglFramebuffer[be][De],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,De);else Y(K.__webglFramebuffer[be],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);p(x)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let be=0,De=ge.length;be<De;be++){const Ie=ge[be],_e=i.get(Ie);let Ae=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ae=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,_e.__webglTexture),Se(Ae,Ie),Y(K.__webglFramebuffer,C,Ie,n.COLOR_ATTACHMENT0+be,Ae,0),p(Ie)&&h(Ae)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(be=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,oe.__webglTexture),Se(be,x),x.mipmaps&&x.mipmaps.length>0)for(let De=0;De<x.mipmaps.length;De++)Y(K.__webglFramebuffer[De],C,x,n.COLOR_ATTACHMENT0,be,De);else Y(K.__webglFramebuffer,C,x,n.COLOR_ATTACHMENT0,be,0);p(x)&&h(be),t.unbindTexture()}C.depthBuffer&&fe(C)}function L(C){const x=C.textures;for(let K=0,oe=x.length;K<oe;K++){const ge=x[K];if(p(ge)){const ce=D(C),Pe=i.get(ge).__webglTexture;t.bindTexture(ce,Pe),h(ce),t.unbindTexture()}}}const R=[],F=[];function B(C){if(C.samples>0){if(T(C)===!1){const x=C.textures,K=C.width,oe=C.height;let ge=n.COLOR_BUFFER_BIT;const ce=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(C),be=x.length>1;if(be)for(let Ie=0;Ie<x.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const De=C.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ie=0;Ie<x.length;Ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const _e=i.get(x[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,K,oe,0,0,K,oe,ge,n.NEAREST),c===!0&&(R.length=0,F.length=0,R.push(n.COLOR_ATTACHMENT0+Ie),C.depthBuffer&&C.resolveDepthBuffer===!1&&(R.push(ce),F.push(ce),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,R))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Ie=0;Ie<x.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const _e=i.get(x[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const x=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function N(C){return Math.min(s.maxSamples,C.samples)}function T(C){const x=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Q(C){const x=a.render.frame;u.get(C)!==x&&(u.set(C,x),C.update())}function we(C,x){const K=C.colorSpace,oe=C.format,ge=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||K!==Ui&&K!==In&&(Je.getTransfer(K)===tt?(oe!==Zt||ge!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),x}function Oe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=V,this.setTexture2D=ne,this.setTexture2DArray=te,this.setTexture3D=ie,this.setTextureCube=P,this.rebindTextures=ve,this.setupRenderTarget=g,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=T}function dv(n,e){function t(i,s=In){let r;const a=Je.getTransfer(s);if(i===ln)return n.UNSIGNED_BYTE;if(i===vo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_o)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===dc)return n.BYTE;if(i===hc)return n.SHORT;if(i===as)return n.UNSIGNED_SHORT;if(i===go)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===yn)return n.FLOAT;if(i===on)return n.HALF_FLOAT;if(i===mc)return n.ALPHA;if(i===gc)return n.RGB;if(i===Zt)return n.RGBA;if(i===ls)return n.DEPTH_COMPONENT;if(i===cs)return n.DEPTH_STENCIL;if(i===vc)return n.RED;if(i===xo)return n.RED_INTEGER;if(i===_c)return n.RG;if(i===yo)return n.RG_INTEGER;if(i===bo)return n.RGBA_INTEGER;if(i===Ks||i===Zs||i===Js||i===Qs)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ea||i===Ta||i===Aa||i===Ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ca||i===La||i===Pa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ca||i===La)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Da||i===Ia||i===Ua||i===Na||i===Oa||i===Fa||i===ka||i===Ba||i===za||i===Ha||i===Va||i===Ga||i===Wa||i===$a)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Da)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ia)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ua)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Na)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ka)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ba)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===za)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ha)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Va)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ga)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$a)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xa||i===qa||i===ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xa)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ya||i===Ka||i===Za||i===Ja)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`;class pv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Dc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new yt({vertexShader:hv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mv extends zi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,m=null,v=null;const _=typeof XRWebGLBinding<"u",p=new pv,h={},D=t.getContextAttributes();let b=null,y=null;const U=[],I=[],O=new he;let k=null;const S=new kt;S.viewport=new ot;const E=new kt;E.viewport=new ot;const z=[S,E],V=new Ih;let ee=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let M=U[w];return M===void 0&&(M=new Zr,U[w]=M),M.getTargetRaySpace()},this.getControllerGrip=function(w){let M=U[w];return M===void 0&&(M=new Zr,U[w]=M),M.getGripSpace()},this.getHand=function(w){let M=U[w];return M===void 0&&(M=new Zr,U[w]=M),M.getHandSpace()};function ne(w){const M=I.indexOf(w.inputSource);if(M===-1)return;const Y=U[M];Y!==void 0&&(Y.update(w.inputSource,w.frame,l||a),Y.dispatchEvent({type:w.type,data:w.inputSource}))}function te(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",ie);for(let w=0;w<U.length;w++){const M=I[w];M!==null&&(I[w]=null,U[w].disconnect(M))}ee=null,J=null,p.reset();for(const w in h)delete h[w];e.setRenderTarget(b),m=null,f=null,d=null,s=null,y=null,H.stop(),i.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){r=w,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){o=w,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(w){l=w},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(w){if(s=w,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",te),s.addEventListener("inputsourceschange",ie),D.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,le=null,X=null;D.depth&&(X=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=D.stencil?cs:ls,le=D.stencil?os:ni);const fe={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Xt(f.textureWidth,f.textureHeight,{format:Zt,type:ln,depthTexture:new Pc(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Y={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Xt(m.framebufferWidth,m.framebufferHeight,{format:Zt,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),H.setContext(s),H.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ie(w){for(let M=0;M<w.removed.length;M++){const Y=w.removed[M],le=I.indexOf(Y);le>=0&&(I[le]=null,U[le].disconnect(Y))}for(let M=0;M<w.added.length;M++){const Y=w.added[M];let le=I.indexOf(Y);if(le===-1){for(let fe=0;fe<U.length;fe++)if(fe>=I.length){I.push(Y),le=fe;break}else if(I[fe]===null){I[fe]=Y,le=fe;break}if(le===-1)break}const X=U[le];X&&X.connect(Y)}}const P=new G,re=new G;function ue(w,M,Y){P.setFromMatrixPosition(M.matrixWorld),re.setFromMatrixPosition(Y.matrixWorld);const le=P.distanceTo(re),X=M.projectionMatrix.elements,fe=Y.projectionMatrix.elements,ve=X[14]/(X[10]-1),g=X[14]/(X[10]+1),L=(X[9]+1)/X[5],R=(X[9]-1)/X[5],F=(X[8]-1)/X[0],B=(fe[8]+1)/fe[0],N=ve*F,T=ve*B,Q=le/(-F+B),we=Q*-F;if(M.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(we),w.translateZ(Q),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),X[10]===-1)w.projectionMatrix.copy(M.projectionMatrix),w.projectionMatrixInverse.copy(M.projectionMatrixInverse);else{const Oe=ve+Q,C=g+Q,x=N-we,K=T+(le-we),oe=L*g/C*Oe,ge=R*g/C*Oe;w.projectionMatrix.makePerspective(x,K,oe,ge,Oe,C),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function pe(w,M){M===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(M.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(s===null)return;let M=w.near,Y=w.far;p.texture!==null&&(p.depthNear>0&&(M=p.depthNear),p.depthFar>0&&(Y=p.depthFar)),V.near=E.near=S.near=M,V.far=E.far=S.far=Y,(ee!==V.near||J!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),ee=V.near,J=V.far),V.layers.mask=w.layers.mask|6,S.layers.mask=V.layers.mask&3,E.layers.mask=V.layers.mask&5;const le=w.parent,X=V.cameras;pe(V,le);for(let fe=0;fe<X.length;fe++)pe(X[fe],le);X.length===2?ue(V,S,E):V.projectionMatrix.copy(S.projectionMatrix),Se(w,V,le)};function Se(w,M,Y){Y===null?w.matrix.copy(M.matrixWorld):(w.matrix.copy(Y.matrixWorld),w.matrix.invert(),w.matrix.multiply(M.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(M.projectionMatrix),w.projectionMatrixInverse.copy(M.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Qa*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(w){c=w,f!==null&&(f.fixedFoveation=w),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=w)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(w){return h[w]};let ke=null;function q(w,M){if(u=M.getViewerPose(l||a),v=M,u!==null){const Y=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let le=!1;Y.length!==V.cameras.length&&(V.cameras.length=0,le=!0);for(let g=0;g<Y.length;g++){const L=Y[g];let R=null;if(m!==null)R=m.getViewport(L);else{const B=d.getViewSubImage(f,L);R=B.viewport,g===0&&(e.setRenderTargetTextures(y,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(y))}let F=z[g];F===void 0&&(F=new kt,F.layers.enable(g),F.viewport=new ot,z[g]=F),F.matrix.fromArray(L.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(L.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(R.x,R.y,R.width,R.height),g===0&&(V.matrix.copy(F.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),le===!0&&V.cameras.push(F)}const X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const g=d.getDepthInformation(Y[0]);g&&g.isValid&&g.texture&&p.init(g,s.renderState)}if(X&&X.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let g=0;g<Y.length;g++){const L=Y[g].camera;if(L){let R=h[L];R||(R=new Dc,h[L]=R);const F=d.getCameraImage(L);R.sourceTexture=F}}}}for(let Y=0;Y<U.length;Y++){const le=I[Y],X=U[Y];le!==null&&X!==void 0&&X.update(le,M,l||a)}ke&&ke(w,M),M.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:M}),v=null}const H=new Vc;H.setAnimationLoop(q),this.setAnimationLoop=function(w){ke=w},this.dispose=function(){}}}const qn=new cn,gv=new lt;function vv(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,Ac(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,D,b,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),d(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,y)):h.isMeshMatcapMaterial?(r(p,h),v(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),_(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,D,b):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Dt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Dt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const D=e.get(h),b=D.envMap,y=D.envMapRotation;b&&(p.envMap.value=b,qn.copy(y),qn.x*=-1,qn.y*=-1,qn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),p.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(qn)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,D,b){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*D,p.scale.value=b*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,D){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Dt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=D.texture,p.transmissionSamplerSize.value.set(D.width,D.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const D=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(D.matrixWorld),p.nearDistance.value=D.shadow.camera.near,p.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _v(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(D,b){const y=b.program;i.uniformBlockBinding(D,y)}function l(D,b){let y=s[D.id];y===void 0&&(v(D),y=u(D),s[D.id]=y,D.addEventListener("dispose",p));const U=b.program;i.updateUBOMapping(D,U);const I=e.render.frame;r[D.id]!==I&&(f(D),r[D.id]=I)}function u(D){const b=d();D.__bindingPointIndex=b;const y=n.createBuffer(),U=D.__size,I=D.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,U,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function d(){for(let D=0;D<o;D++)if(a.indexOf(D)===-1)return a.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(D){const b=s[D.id],y=D.uniforms,U=D.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let I=0,O=y.length;I<O;I++){const k=Array.isArray(y[I])?y[I]:[y[I]];for(let S=0,E=k.length;S<E;S++){const z=k[S];if(m(z,I,S,U)===!0){const V=z.__offset,ee=Array.isArray(z.value)?z.value:[z.value];let J=0;for(let ne=0;ne<ee.length;ne++){const te=ee[ne],ie=_(te);typeof te=="number"||typeof te=="boolean"?(z.__data[0]=te,n.bufferSubData(n.UNIFORM_BUFFER,V+J,z.__data)):te.isMatrix3?(z.__data[0]=te.elements[0],z.__data[1]=te.elements[1],z.__data[2]=te.elements[2],z.__data[3]=0,z.__data[4]=te.elements[3],z.__data[5]=te.elements[4],z.__data[6]=te.elements[5],z.__data[7]=0,z.__data[8]=te.elements[6],z.__data[9]=te.elements[7],z.__data[10]=te.elements[8],z.__data[11]=0):(te.toArray(z.__data,J),J+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,z.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(D,b,y,U){const I=D.value,O=b+"_"+y;if(U[O]===void 0)return typeof I=="number"||typeof I=="boolean"?U[O]=I:U[O]=I.clone(),!0;{const k=U[O];if(typeof I=="number"||typeof I=="boolean"){if(k!==I)return U[O]=I,!0}else if(k.equals(I)===!1)return k.copy(I),!0}return!1}function v(D){const b=D.uniforms;let y=0;const U=16;for(let O=0,k=b.length;O<k;O++){const S=Array.isArray(b[O])?b[O]:[b[O]];for(let E=0,z=S.length;E<z;E++){const V=S[E],ee=Array.isArray(V.value)?V.value:[V.value];for(let J=0,ne=ee.length;J<ne;J++){const te=ee[J],ie=_(te),P=y%U,re=P%ie.boundary,ue=P+re;y+=re,ue!==0&&U-ue<ie.storage&&(y+=U-ue),V.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=ie.storage}}}const I=y%U;return I>0&&(y+=U-I),D.__size=y,D.__cache={},this}function _(D){const b={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(b.boundary=4,b.storage=4):D.isVector2?(b.boundary=8,b.storage=8):D.isVector3||D.isColor?(b.boundary=16,b.storage=12):D.isVector4?(b.boundary=16,b.storage=16):D.isMatrix3?(b.boundary=48,b.storage=48):D.isMatrix4?(b.boundary=64,b.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),b}function p(D){const b=D.target;b.removeEventListener("dispose",p);const y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function h(){for(const D in s)n.deleteBuffer(s[D]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}class xv{constructor(e={}){const{canvas:t=hd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const v=new Uint32Array(4),_=new Int32Array(4);let p=null,h=null;const D=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let U=!1;this._outputColorSpace=At;let I=0,O=0,k=null,S=-1,E=null;const z=new ot,V=new ot;let ee=null;const J=new Xe(0);let ne=0,te=t.width,ie=t.height,P=1,re=null,ue=null;const pe=new ot(0,0,te,ie),Se=new ot(0,0,te,ie);let ke=!1;const q=new wo;let H=!1,w=!1;const M=new lt,Y=new G,le=new ot,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function ve(){return k===null?P:1}let g=i;function L(A,j){return t.getContext(A,j)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${po}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",xe,!1),g===null){const j="webgl2";if(g=L(j,A),g===null)throw L(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let R,F,B,N,T,Q,we,Oe,C,x,K,oe,ge,ce,Pe,be,De,Ie,_e,Ae,Ge,Be,Re,je;function W(){R=new Cm(g),R.init(),Be=new dv(g,R),F=new Mm(g,R,e,Be),B=new cv(g,R),F.reversedDepthBuffer&&f&&B.buffers.depth.setReversed(!0),N=new Dm(g),T=new Kg,Q=new uv(g,R,B,T,F,Be,N),we=new wm(y),Oe=new Rm(y),C=new Fh(g),Re=new ym(g,C),x=new Lm(g,C,N,Re),K=new Um(g,x,C,N),_e=new Im(g,F,Q),be=new Sm(T),oe=new Yg(y,we,Oe,R,F,Re,be),ge=new vv(y,T),ce=new Jg,Pe=new sv(R),Ie=new xm(y,we,Oe,B,K,m,c),De=new ov(y,K,F),je=new _v(g,N,F,B),Ae=new bm(g,R,N),Ge=new Pm(g,R,N),N.programs=oe.programs,y.capabilities=F,y.extensions=R,y.properties=T,y.renderLists=ce,y.shadowMap=De,y.state=B,y.info=N}W();const Me=new mv(y,g);this.xr=Me,this.getContext=function(){return g},this.getContextAttributes=function(){return g.getContextAttributes()},this.forceContextLoss=function(){const A=R.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=R.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(A){A!==void 0&&(P=A,this.setSize(te,ie,!1))},this.getSize=function(A){return A.set(te,ie)},this.setSize=function(A,j,se=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=A,ie=j,t.width=Math.floor(A*P),t.height=Math.floor(j*P),se===!0&&(t.style.width=A+"px",t.style.height=j+"px"),this.setViewport(0,0,A,j)},this.getDrawingBufferSize=function(A){return A.set(te*P,ie*P).floor()},this.setDrawingBufferSize=function(A,j,se){te=A,ie=j,P=se,t.width=Math.floor(A*se),t.height=Math.floor(j*se),this.setViewport(0,0,A,j)},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,j,se,ae){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,j,se,ae),B.viewport(z.copy(pe).multiplyScalar(P).round())},this.getScissor=function(A){return A.copy(Se)},this.setScissor=function(A,j,se,ae){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,j,se,ae),B.scissor(V.copy(Se).multiplyScalar(P).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(A){B.setScissorTest(ke=A)},this.setOpaqueSort=function(A){re=A},this.setTransparentSort=function(A){ue=A},this.getClearColor=function(A){return A.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(A=!0,j=!0,se=!0){let ae=0;if(A){let Z=!1;if(k!==null){const ye=k.texture.format;Z=ye===bo||ye===yo||ye===xo}if(Z){const ye=k.texture.type,Ce=ye===ln||ye===ni||ye===as||ye===os||ye===vo||ye===_o,Ne=Ie.getClearColor(),Le=Ie.getClearAlpha(),Ve=Ne.r,We=Ne.g,ze=Ne.b;Ce?(v[0]=Ve,v[1]=We,v[2]=ze,v[3]=Le,g.clearBufferuiv(g.COLOR,0,v)):(_[0]=Ve,_[1]=We,_[2]=ze,_[3]=Le,g.clearBufferiv(g.COLOR,0,_))}else ae|=g.COLOR_BUFFER_BIT}j&&(ae|=g.DEPTH_BUFFER_BIT),se&&(ae|=g.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),g.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ie.dispose(),ce.dispose(),Pe.dispose(),T.dispose(),we.dispose(),Oe.dispose(),K.dispose(),Re.dispose(),je.dispose(),oe.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",en),Me.removeEventListener("sessionend",Fo),Bn.stop()};function Ee(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const A=N.autoReset,j=De.enabled,se=De.autoUpdate,ae=De.needsUpdate,Z=De.type;W(),N.autoReset=A,De.enabled=j,De.autoUpdate=se,De.needsUpdate=ae,De.type=Z}function xe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function me(A){const j=A.target;j.removeEventListener("dispose",me),Fe(j)}function Fe(A){qe(A),T.remove(A)}function qe(A){const j=T.get(A).programs;j!==void 0&&(j.forEach(function(se){oe.releaseProgram(se)}),A.isShaderMaterial&&oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,j,se,ae,Z,ye){j===null&&(j=X);const Ce=Z.isMesh&&Z.matrixWorld.determinant()<0,Ne=Eu(A,j,se,ae,Z);B.setMaterial(ae,Ce);let Le=se.index,Ve=1;if(ae.wireframe===!0){if(Le=x.getWireframeAttribute(se),Le===void 0)return;Ve=2}const We=se.drawRange,ze=se.attributes.position;let Ze=We.start*Ve,nt=(We.start+We.count)*Ve;ye!==null&&(Ze=Math.max(Ze,ye.start*Ve),nt=Math.min(nt,(ye.start+ye.count)*Ve)),Le!==null?(Ze=Math.max(Ze,0),nt=Math.min(nt,Le.count)):ze!=null&&(Ze=Math.max(Ze,0),nt=Math.min(nt,ze.count));const ht=nt-Ze;if(ht<0||ht===1/0)return;Re.setup(Z,ae,Ne,se,Le);let at,st=Ae;if(Le!==null&&(at=C.get(Le),st=Ge,st.setIndex(at)),Z.isMesh)ae.wireframe===!0?(B.setLineWidth(ae.wireframeLinewidth*ve()),st.setMode(g.LINES)):st.setMode(g.TRIANGLES);else if(Z.isLine){let He=ae.linewidth;He===void 0&&(He=1),B.setLineWidth(He*ve()),Z.isLineSegments?st.setMode(g.LINES):Z.isLineLoop?st.setMode(g.LINE_LOOP):st.setMode(g.LINE_STRIP)}else Z.isPoints?st.setMode(g.POINTS):Z.isSprite&&st.setMode(g.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(R.get("WEBGL_multi_draw"))st.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const He=Z._multiDrawStarts,ct=Z._multiDrawCounts,Qe=Z._multiDrawCount,Ut=Le?C.get(Le).bytesPerElement:1,ai=T.get(ae).currentProgram.getUniforms();for(let Nt=0;Nt<Qe;Nt++)ai.setValue(g,"_gl_DrawID",Nt),st.render(He[Nt]/Ut,ct[Nt])}else if(Z.isInstancedMesh)st.renderInstances(Ze,ht,Z.count);else if(se.isInstancedBufferGeometry){const He=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ct=Math.min(se.instanceCount,He);st.renderInstances(Ze,ht,ct)}else st.render(Ze,ht)};function rt(A,j,se){A.transparent===!0&&A.side===sn&&A.forceSinglePass===!1?(A.side=Dt,A.needsUpdate=!0,Ms(A,j,se),A.side=kn,A.needsUpdate=!0,Ms(A,j,se),A.side=sn):Ms(A,j,se)}this.compile=function(A,j,se=null){se===null&&(se=A),h=Pe.get(se),h.init(j),b.push(h),se.traverseVisible(function(Z){Z.isLight&&Z.layers.test(j.layers)&&(h.pushLight(Z),Z.castShadow&&h.pushShadow(Z))}),A!==se&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(j.layers)&&(h.pushLight(Z),Z.castShadow&&h.pushShadow(Z))}),h.setupLights();const ae=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const ye=Z.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){const Ne=ye[Ce];rt(Ne,se,Z),ae.add(Ne)}else rt(ye,se,Z),ae.add(ye)}),h=b.pop(),ae},this.compileAsync=function(A,j,se=null){const ae=this.compile(A,j,se);return new Promise(Z=>{function ye(){if(ae.forEach(function(Ce){T.get(Ce).currentProgram.isReady()&&ae.delete(Ce)}),ae.size===0){Z(A);return}setTimeout(ye,10)}R.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let et=null;function hn(A){et&&et(A)}function en(){Bn.stop()}function Fo(){Bn.start()}const Bn=new Vc;Bn.setAnimationLoop(hn),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(A){et=A,Me.setAnimationLoop(A),A===null?Bn.stop():Bn.start()},Me.addEventListener("sessionstart",en),Me.addEventListener("sessionend",Fo),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(j),j=Me.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,j,k),h=Pe.get(A,b.length),h.init(j),b.push(h),M.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),q.setFromProjectionMatrix(M,an,j.reversedDepth),w=this.localClippingEnabled,H=be.init(this.clippingPlanes,w),p=ce.get(A,D.length),p.init(),D.push(p),Me.enabled===!0&&Me.isPresenting===!0){const ye=y.xr.getDepthSensingMesh();ye!==null&&Tr(ye,j,-1/0,y.sortObjects)}Tr(A,j,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(re,ue),fe=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,fe&&Ie.addToRenderList(p,A),this.info.render.frame++,H===!0&&be.beginShadows();const se=h.state.shadowsArray;De.render(se,A,j),H===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=p.opaque,Z=p.transmissive;if(h.setupLights(),j.isArrayCamera){const ye=j.cameras;if(Z.length>0)for(let Ce=0,Ne=ye.length;Ce<Ne;Ce++){const Le=ye[Ce];Bo(ae,Z,A,Le)}fe&&Ie.render(A);for(let Ce=0,Ne=ye.length;Ce<Ne;Ce++){const Le=ye[Ce];ko(p,A,Le,Le.viewport)}}else Z.length>0&&Bo(ae,Z,A,j),fe&&Ie.render(A),ko(p,A,j);k!==null&&O===0&&(Q.updateMultisampleRenderTarget(k),Q.updateRenderTargetMipmap(k)),A.isScene===!0&&A.onAfterRender(y,A,j),Re.resetDefaultState(),S=-1,E=null,b.pop(),b.length>0?(h=b[b.length-1],H===!0&&be.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,D.pop(),D.length>0?p=D[D.length-1]:p=null};function Tr(A,j,se,ae){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLight)h.pushLight(A),A.castShadow&&h.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||q.intersectsSprite(A)){ae&&le.setFromMatrixPosition(A.matrixWorld).applyMatrix4(M);const Ce=K.update(A),Ne=A.material;Ne.visible&&p.push(A,Ce,Ne,se,le.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||q.intersectsObject(A))){const Ce=K.update(A),Ne=A.material;if(ae&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),le.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),le.copy(Ce.boundingSphere.center)),le.applyMatrix4(A.matrixWorld).applyMatrix4(M)),Array.isArray(Ne)){const Le=Ce.groups;for(let Ve=0,We=Le.length;Ve<We;Ve++){const ze=Le[Ve],Ze=Ne[ze.materialIndex];Ze&&Ze.visible&&p.push(A,Ce,Ze,se,le.z,ze)}}else Ne.visible&&p.push(A,Ce,Ne,se,le.z,null)}}const ye=A.children;for(let Ce=0,Ne=ye.length;Ce<Ne;Ce++)Tr(ye[Ce],j,se,ae)}function ko(A,j,se,ae){const Z=A.opaque,ye=A.transmissive,Ce=A.transparent;h.setupLightsView(se),H===!0&&be.setGlobalState(y.clippingPlanes,se),ae&&B.viewport(z.copy(ae)),Z.length>0&&bs(Z,j,se),ye.length>0&&bs(ye,j,se),Ce.length>0&&bs(Ce,j,se),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Bo(A,j,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ae.id]===void 0&&(h.state.transmissionRenderTarget[ae.id]=new Xt(1,1,{generateMipmaps:!0,type:R.has("EXT_color_buffer_half_float")||R.has("EXT_color_buffer_float")?on:ln,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const ye=h.state.transmissionRenderTarget[ae.id],Ce=ae.viewport||z;ye.setSize(Ce.z*y.transmissionResolutionScale,Ce.w*y.transmissionResolutionScale);const Ne=y.getRenderTarget(),Le=y.getActiveCubeFace(),Ve=y.getActiveMipmapLevel();y.setRenderTarget(ye),y.getClearColor(J),ne=y.getClearAlpha(),ne<1&&y.setClearColor(16777215,.5),y.clear(),fe&&Ie.render(se);const We=y.toneMapping;y.toneMapping=On;const ze=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),h.setupLightsView(ae),H===!0&&be.setGlobalState(y.clippingPlanes,ae),bs(A,se,ae),Q.updateMultisampleRenderTarget(ye),Q.updateRenderTargetMipmap(ye),R.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let nt=0,ht=j.length;nt<ht;nt++){const at=j[nt],st=at.object,He=at.geometry,ct=at.material,Qe=at.group;if(ct.side===sn&&st.layers.test(ae.layers)){const Ut=ct.side;ct.side=Dt,ct.needsUpdate=!0,zo(st,se,ae,He,ct,Qe),ct.side=Ut,ct.needsUpdate=!0,Ze=!0}}Ze===!0&&(Q.updateMultisampleRenderTarget(ye),Q.updateRenderTargetMipmap(ye))}y.setRenderTarget(Ne,Le,Ve),y.setClearColor(J,ne),ze!==void 0&&(ae.viewport=ze),y.toneMapping=We}function bs(A,j,se){const ae=j.isScene===!0?j.overrideMaterial:null;for(let Z=0,ye=A.length;Z<ye;Z++){const Ce=A[Z],Ne=Ce.object,Le=Ce.geometry,Ve=Ce.group;let We=Ce.material;We.allowOverride===!0&&ae!==null&&(We=ae),Ne.layers.test(se.layers)&&zo(Ne,j,se,Le,We,Ve)}}function zo(A,j,se,ae,Z,ye){A.onBeforeRender(y,j,se,ae,Z,ye),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(y,j,se,ae,A,ye),Z.transparent===!0&&Z.side===sn&&Z.forceSinglePass===!1?(Z.side=Dt,Z.needsUpdate=!0,y.renderBufferDirect(se,j,ae,Z,A,ye),Z.side=kn,Z.needsUpdate=!0,y.renderBufferDirect(se,j,ae,Z,A,ye),Z.side=sn):y.renderBufferDirect(se,j,ae,Z,A,ye),A.onAfterRender(y,j,se,ae,Z,ye)}function Ms(A,j,se){j.isScene!==!0&&(j=X);const ae=T.get(A),Z=h.state.lights,ye=h.state.shadowsArray,Ce=Z.state.version,Ne=oe.getParameters(A,Z.state,ye,j,se),Le=oe.getProgramCacheKey(Ne);let Ve=ae.programs;ae.environment=A.isMeshStandardMaterial?j.environment:null,ae.fog=j.fog,ae.envMap=(A.isMeshStandardMaterial?Oe:we).get(A.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",me),Ve=new Map,ae.programs=Ve);let We=Ve.get(Le);if(We!==void 0){if(ae.currentProgram===We&&ae.lightsStateVersion===Ce)return Vo(A,Ne),We}else Ne.uniforms=oe.getUniforms(A),A.onBeforeCompile(Ne,y),We=oe.acquireProgram(Ne,Le),Ve.set(Le,We),ae.uniforms=Ne.uniforms;const ze=ae.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=be.uniform),Vo(A,Ne),ae.needsLights=Au(A),ae.lightsStateVersion=Ce,ae.needsLights&&(ze.ambientLightColor.value=Z.state.ambient,ze.lightProbe.value=Z.state.probe,ze.directionalLights.value=Z.state.directional,ze.directionalLightShadows.value=Z.state.directionalShadow,ze.spotLights.value=Z.state.spot,ze.spotLightShadows.value=Z.state.spotShadow,ze.rectAreaLights.value=Z.state.rectArea,ze.ltc_1.value=Z.state.rectAreaLTC1,ze.ltc_2.value=Z.state.rectAreaLTC2,ze.pointLights.value=Z.state.point,ze.pointLightShadows.value=Z.state.pointShadow,ze.hemisphereLights.value=Z.state.hemi,ze.directionalShadowMap.value=Z.state.directionalShadowMap,ze.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ze.spotShadowMap.value=Z.state.spotShadowMap,ze.spotLightMatrix.value=Z.state.spotLightMatrix,ze.spotLightMap.value=Z.state.spotLightMap,ze.pointShadowMap.value=Z.state.pointShadowMap,ze.pointShadowMatrix.value=Z.state.pointShadowMatrix),ae.currentProgram=We,ae.uniformsList=null,We}function Ho(A){if(A.uniformsList===null){const j=A.currentProgram.getUniforms();A.uniformsList=er.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function Vo(A,j){const se=T.get(A);se.outputColorSpace=j.outputColorSpace,se.batching=j.batching,se.batchingColor=j.batchingColor,se.instancing=j.instancing,se.instancingColor=j.instancingColor,se.instancingMorph=j.instancingMorph,se.skinning=j.skinning,se.morphTargets=j.morphTargets,se.morphNormals=j.morphNormals,se.morphColors=j.morphColors,se.morphTargetsCount=j.morphTargetsCount,se.numClippingPlanes=j.numClippingPlanes,se.numIntersection=j.numClipIntersection,se.vertexAlphas=j.vertexAlphas,se.vertexTangents=j.vertexTangents,se.toneMapping=j.toneMapping}function Eu(A,j,se,ae,Z){j.isScene!==!0&&(j=X),Q.resetTextureUnits();const ye=j.fog,Ce=ae.isMeshStandardMaterial?j.environment:null,Ne=k===null?y.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ui,Le=(ae.isMeshStandardMaterial?Oe:we).get(ae.envMap||Ce),Ve=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,We=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),ze=!!se.morphAttributes.position,Ze=!!se.morphAttributes.normal,nt=!!se.morphAttributes.color;let ht=On;ae.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ht=y.toneMapping);const at=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,st=at!==void 0?at.length:0,He=T.get(ae),ct=h.state.lights;if(H===!0&&(w===!0||A!==E)){const Et=A===E&&ae.id===S;be.setState(ae,A,Et)}let Qe=!1;ae.version===He.__version?(He.needsLights&&He.lightsStateVersion!==ct.state.version||He.outputColorSpace!==Ne||Z.isBatchedMesh&&He.batching===!1||!Z.isBatchedMesh&&He.batching===!0||Z.isBatchedMesh&&He.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&He.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&He.instancing===!1||!Z.isInstancedMesh&&He.instancing===!0||Z.isSkinnedMesh&&He.skinning===!1||!Z.isSkinnedMesh&&He.skinning===!0||Z.isInstancedMesh&&He.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&He.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&He.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&He.instancingMorph===!1&&Z.morphTexture!==null||He.envMap!==Le||ae.fog===!0&&He.fog!==ye||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==be.numPlanes||He.numIntersection!==be.numIntersection)||He.vertexAlphas!==Ve||He.vertexTangents!==We||He.morphTargets!==ze||He.morphNormals!==Ze||He.morphColors!==nt||He.toneMapping!==ht||He.morphTargetsCount!==st)&&(Qe=!0):(Qe=!0,He.__version=ae.version);let Ut=He.currentProgram;Qe===!0&&(Ut=Ms(ae,j,Z));let ai=!1,Nt=!1,Wi=!1;const ut=Ut.getUniforms(),Vt=He.uniforms;if(B.useProgram(Ut.program)&&(ai=!0,Nt=!0,Wi=!0),ae.id!==S&&(S=ae.id,Nt=!0),ai||E!==A){B.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ut.setValue(g,"projectionMatrix",A.projectionMatrix),ut.setValue(g,"viewMatrix",A.matrixWorldInverse);const Ct=ut.map.cameraPosition;Ct!==void 0&&Ct.setValue(g,Y.setFromMatrixPosition(A.matrixWorld)),F.logarithmicDepthBuffer&&ut.setValue(g,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&ut.setValue(g,"isOrthographic",A.isOrthographicCamera===!0),E!==A&&(E=A,Nt=!0,Wi=!0)}if(Z.isSkinnedMesh){ut.setOptional(g,Z,"bindMatrix"),ut.setOptional(g,Z,"bindMatrixInverse");const Et=Z.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ut.setValue(g,"boneTexture",Et.boneTexture,Q))}Z.isBatchedMesh&&(ut.setOptional(g,Z,"batchingTexture"),ut.setValue(g,"batchingTexture",Z._matricesTexture,Q),ut.setOptional(g,Z,"batchingIdTexture"),ut.setValue(g,"batchingIdTexture",Z._indirectTexture,Q),ut.setOptional(g,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ut.setValue(g,"batchingColorTexture",Z._colorsTexture,Q));const Gt=se.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&_e.update(Z,se,Ut),(Nt||He.receiveShadow!==Z.receiveShadow)&&(He.receiveShadow=Z.receiveShadow,ut.setValue(g,"receiveShadow",Z.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Vt.envMap.value=Le,Vt.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&j.environment!==null&&(Vt.envMapIntensity.value=j.environmentIntensity),Nt&&(ut.setValue(g,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&Tu(Vt,Wi),ye&&ae.fog===!0&&ge.refreshFogUniforms(Vt,ye),ge.refreshMaterialUniforms(Vt,ae,P,ie,h.state.transmissionRenderTarget[A.id]),er.upload(g,Ho(He),Vt,Q)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(er.upload(g,Ho(He),Vt,Q),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&ut.setValue(g,"center",Z.center),ut.setValue(g,"modelViewMatrix",Z.modelViewMatrix),ut.setValue(g,"normalMatrix",Z.normalMatrix),ut.setValue(g,"modelMatrix",Z.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const Et=ae.uniformsGroups;for(let Ct=0,Ar=Et.length;Ct<Ar;Ct++){const zn=Et[Ct];je.update(zn,Ut),je.bind(zn,Ut)}}return Ut}function Tu(A,j){A.ambientLightColor.needsUpdate=j,A.lightProbe.needsUpdate=j,A.directionalLights.needsUpdate=j,A.directionalLightShadows.needsUpdate=j,A.pointLights.needsUpdate=j,A.pointLightShadows.needsUpdate=j,A.spotLights.needsUpdate=j,A.spotLightShadows.needsUpdate=j,A.rectAreaLights.needsUpdate=j,A.hemisphereLights.needsUpdate=j}function Au(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,j,se){const ae=T.get(A);ae.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),T.get(A.texture).__webglTexture=j,T.get(A.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:se,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,j){const se=T.get(A);se.__webglFramebuffer=j,se.__useDefaultFramebuffer=j===void 0};const Ru=g.createFramebuffer();this.setRenderTarget=function(A,j=0,se=0){k=A,I=j,O=se;let ae=!0,Z=null,ye=!1,Ce=!1;if(A){const Le=T.get(A);if(Le.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(g.FRAMEBUFFER,null),ae=!1;else if(Le.__webglFramebuffer===void 0)Q.setupRenderTarget(A);else if(Le.__hasExternalTextures)Q.rebindTextures(A,T.get(A.texture).__webglTexture,T.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ze=A.depthTexture;if(Le.__boundDepthTexture!==ze){if(ze!==null&&T.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(A)}}const Ve=A.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ce=!0);const We=T.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[j])?Z=We[j][se]:Z=We[j],ye=!0):A.samples>0&&Q.useMultisampledRTT(A)===!1?Z=T.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[se]:Z=We,z.copy(A.viewport),V.copy(A.scissor),ee=A.scissorTest}else z.copy(pe).multiplyScalar(P).floor(),V.copy(Se).multiplyScalar(P).floor(),ee=ke;if(se!==0&&(Z=Ru),B.bindFramebuffer(g.FRAMEBUFFER,Z)&&ae&&B.drawBuffers(A,Z),B.viewport(z),B.scissor(V),B.setScissorTest(ee),ye){const Le=T.get(A.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_CUBE_MAP_POSITIVE_X+j,Le.__webglTexture,se)}else if(Ce){const Le=j;for(let Ve=0;Ve<A.textures.length;Ve++){const We=T.get(A.textures[Ve]);g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+Ve,We.__webglTexture,se,Le)}}else if(A!==null&&se!==0){const Le=T.get(A.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,Le.__webglTexture,se)}S=-1},this.readRenderTargetPixels=function(A,j,se,ae,Z,ye,Ce,Ne=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=T.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le){B.bindFramebuffer(g.FRAMEBUFFER,Le);try{const Ve=A.textures[Ne],We=Ve.format,ze=Ve.type;if(!F.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=A.width-ae&&se>=0&&se<=A.height-Z&&(A.textures.length>1&&g.readBuffer(g.COLOR_ATTACHMENT0+Ne),g.readPixels(j,se,ae,Z,Be.convert(We),Be.convert(ze),ye))}finally{const Ve=k!==null?T.get(k).__webglFramebuffer:null;B.bindFramebuffer(g.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,j,se,ae,Z,ye,Ce,Ne=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=T.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le)if(j>=0&&j<=A.width-ae&&se>=0&&se<=A.height-Z){B.bindFramebuffer(g.FRAMEBUFFER,Le);const Ve=A.textures[Ne],We=Ve.format,ze=Ve.type;if(!F.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,Ze),g.bufferData(g.PIXEL_PACK_BUFFER,ye.byteLength,g.STREAM_READ),A.textures.length>1&&g.readBuffer(g.COLOR_ATTACHMENT0+Ne),g.readPixels(j,se,ae,Z,Be.convert(We),Be.convert(ze),0);const nt=k!==null?T.get(k).__webglFramebuffer:null;B.bindFramebuffer(g.FRAMEBUFFER,nt);const ht=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);return g.flush(),await fd(g,ht,4),g.bindBuffer(g.PIXEL_PACK_BUFFER,Ze),g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,ye),g.deleteBuffer(Ze),g.deleteSync(ht),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,j=null,se=0){const ae=Math.pow(2,-se),Z=Math.floor(A.image.width*ae),ye=Math.floor(A.image.height*ae),Ce=j!==null?j.x:0,Ne=j!==null?j.y:0;Q.setTexture2D(A,0),g.copyTexSubImage2D(g.TEXTURE_2D,se,0,0,Ce,Ne,Z,ye),B.unbindTexture()};const Cu=g.createFramebuffer(),Lu=g.createFramebuffer();this.copyTextureToTexture=function(A,j,se=null,ae=null,Z=0,ye=null){ye===null&&(Z!==0?(us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=Z,Z=0):ye=0);let Ce,Ne,Le,Ve,We,ze,Ze,nt,ht;const at=A.isCompressedTexture?A.mipmaps[ye]:A.image;if(se!==null)Ce=se.max.x-se.min.x,Ne=se.max.y-se.min.y,Le=se.isBox3?se.max.z-se.min.z:1,Ve=se.min.x,We=se.min.y,ze=se.isBox3?se.min.z:0;else{const Gt=Math.pow(2,-Z);Ce=Math.floor(at.width*Gt),Ne=Math.floor(at.height*Gt),A.isDataArrayTexture?Le=at.depth:A.isData3DTexture?Le=Math.floor(at.depth*Gt):Le=1,Ve=0,We=0,ze=0}ae!==null?(Ze=ae.x,nt=ae.y,ht=ae.z):(Ze=0,nt=0,ht=0);const st=Be.convert(j.format),He=Be.convert(j.type);let ct;j.isData3DTexture?(Q.setTexture3D(j,0),ct=g.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Q.setTexture2DArray(j,0),ct=g.TEXTURE_2D_ARRAY):(Q.setTexture2D(j,0),ct=g.TEXTURE_2D),g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,j.flipY),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),g.pixelStorei(g.UNPACK_ALIGNMENT,j.unpackAlignment);const Qe=g.getParameter(g.UNPACK_ROW_LENGTH),Ut=g.getParameter(g.UNPACK_IMAGE_HEIGHT),ai=g.getParameter(g.UNPACK_SKIP_PIXELS),Nt=g.getParameter(g.UNPACK_SKIP_ROWS),Wi=g.getParameter(g.UNPACK_SKIP_IMAGES);g.pixelStorei(g.UNPACK_ROW_LENGTH,at.width),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,at.height),g.pixelStorei(g.UNPACK_SKIP_PIXELS,Ve),g.pixelStorei(g.UNPACK_SKIP_ROWS,We),g.pixelStorei(g.UNPACK_SKIP_IMAGES,ze);const ut=A.isDataArrayTexture||A.isData3DTexture,Vt=j.isDataArrayTexture||j.isData3DTexture;if(A.isDepthTexture){const Gt=T.get(A),Et=T.get(j),Ct=T.get(Gt.__renderTarget),Ar=T.get(Et.__renderTarget);B.bindFramebuffer(g.READ_FRAMEBUFFER,Ct.__webglFramebuffer),B.bindFramebuffer(g.DRAW_FRAMEBUFFER,Ar.__webglFramebuffer);for(let zn=0;zn<Le;zn++)ut&&(g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,T.get(A).__webglTexture,Z,ze+zn),g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,T.get(j).__webglTexture,ye,ht+zn)),g.blitFramebuffer(Ve,We,Ce,Ne,Ze,nt,Ce,Ne,g.DEPTH_BUFFER_BIT,g.NEAREST);B.bindFramebuffer(g.READ_FRAMEBUFFER,null),B.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||T.has(A)){const Gt=T.get(A),Et=T.get(j);B.bindFramebuffer(g.READ_FRAMEBUFFER,Cu),B.bindFramebuffer(g.DRAW_FRAMEBUFFER,Lu);for(let Ct=0;Ct<Le;Ct++)ut?g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,Gt.__webglTexture,Z,ze+Ct):g.framebufferTexture2D(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,Gt.__webglTexture,Z),Vt?g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,Et.__webglTexture,ye,ht+Ct):g.framebufferTexture2D(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,Et.__webglTexture,ye),Z!==0?g.blitFramebuffer(Ve,We,Ce,Ne,Ze,nt,Ce,Ne,g.COLOR_BUFFER_BIT,g.NEAREST):Vt?g.copyTexSubImage3D(ct,ye,Ze,nt,ht+Ct,Ve,We,Ce,Ne):g.copyTexSubImage2D(ct,ye,Ze,nt,Ve,We,Ce,Ne);B.bindFramebuffer(g.READ_FRAMEBUFFER,null),B.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else Vt?A.isDataTexture||A.isData3DTexture?g.texSubImage3D(ct,ye,Ze,nt,ht,Ce,Ne,Le,st,He,at.data):j.isCompressedArrayTexture?g.compressedTexSubImage3D(ct,ye,Ze,nt,ht,Ce,Ne,Le,st,at.data):g.texSubImage3D(ct,ye,Ze,nt,ht,Ce,Ne,Le,st,He,at):A.isDataTexture?g.texSubImage2D(g.TEXTURE_2D,ye,Ze,nt,Ce,Ne,st,He,at.data):A.isCompressedTexture?g.compressedTexSubImage2D(g.TEXTURE_2D,ye,Ze,nt,at.width,at.height,st,at.data):g.texSubImage2D(g.TEXTURE_2D,ye,Ze,nt,Ce,Ne,st,He,at);g.pixelStorei(g.UNPACK_ROW_LENGTH,Qe),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,Ut),g.pixelStorei(g.UNPACK_SKIP_PIXELS,ai),g.pixelStorei(g.UNPACK_SKIP_ROWS,Nt),g.pixelStorei(g.UNPACK_SKIP_IMAGES,Wi),ye===0&&j.generateMipmaps&&g.generateMipmap(ct),B.unbindTexture()},this.initRenderTarget=function(A){T.get(A).__webglFramebuffer===void 0&&Q.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Q.setTextureCube(A,0):A.isData3DTexture?Q.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Q.setTexture2DArray(A,0):Q.setTexture2D(A,0),B.unbindTexture()},this.resetState=function(){I=0,O=0,k=null,B.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}class xr extends Pt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new kt;const i=this,s=t.color!==void 0?new Xe(t.color):new Xe(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||xr.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Dn,d=new G,f=new G,m=new G,v=new lt,_=new G(0,0,-1),p=new ot,h=new G,D=new G,b=new ot,y=new lt,U=this.camera,I=new Xt(r,a,{samples:l,type:on}),O=new yt({name:c.name!==void 0?c.name:"unspecified",uniforms:Oi.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});O.uniforms.tDiffuse.value=I.texture,O.uniforms.color.value=s,O.uniforms.textureMatrix.value=y,this.material=O,this.onBeforeRender=function(k,S,E){if(f.setFromMatrixPosition(i.matrixWorld),m.setFromMatrixPosition(E.matrixWorld),v.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(v),h.subVectors(f,m),h.dot(d)>0===!0&&this.forceUpdate===!1)return;h.reflect(d).negate(),h.add(f),v.extractRotation(E.matrixWorld),_.set(0,0,-1),_.applyMatrix4(v),_.add(m),D.subVectors(f,_),D.reflect(d).negate(),D.add(f),U.position.copy(h),U.up.set(0,1,0),U.up.applyMatrix4(v),U.up.reflect(d),U.lookAt(D),U.far=E.far,U.updateMatrixWorld(),U.projectionMatrix.copy(E.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(U.projectionMatrix),y.multiply(U.matrixWorldInverse),y.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(U.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const V=U.projectionMatrix;b.x=(Math.sign(p.x)+V.elements[8])/V.elements[0],b.y=(Math.sign(p.y)+V.elements[9])/V.elements[5],b.z=-1,b.w=(1+V.elements[10])/V.elements[14],p.multiplyScalar(2/p.dot(b)),V.elements[2]=p.x,V.elements[6]=p.y,V.elements[10]=p.z+1-o,V.elements[14]=p.w,i.visible=!1;const ee=k.getRenderTarget(),J=k.xr.enabled,ne=k.shadowMap.autoUpdate;k.xr.enabled=!1,k.shadowMap.autoUpdate=!1,k.setRenderTarget(I),k.state.buffers.depth.setMask(!0),k.autoClear===!1&&k.clear(),k.render(S,U),k.xr.enabled=J,k.shadowMap.autoUpdate=ne,k.setRenderTarget(ee);const te=E.viewport;te!==void 0&&k.state.viewport(te),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return I},this.dispose=function(){I.dispose(),i.material.dispose()}}}xr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const yv=At;class or extends Ro{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,i,s){const r=this,a=new Rh(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(c){s?s(c):console.error(c),r.manager.itemError(e)}},i,s)}parse(e){const t=this;function i(q,H){if(q.nodeType!==1)return;const w=y(q);let M=!1,Y=null;switch(q.nodeName){case"svg":H=v(q,H);break;case"style":r(q);break;case"g":H=v(q,H);break;case"path":H=v(q,H),q.hasAttribute("d")&&(Y=s(q));break;case"rect":H=v(q,H),Y=c(q);break;case"polygon":H=v(q,H),Y=l(q);break;case"polyline":H=v(q,H),Y=u(q);break;case"circle":H=v(q,H),Y=d(q);break;case"ellipse":H=v(q,H),Y=f(q);break;case"line":H=v(q,H),Y=m(q);break;case"defs":M=!0;break;case"use":H=v(q,H);const fe=(q.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),ve=q.viewportElement.getElementById(fe);ve?i(ve,H):console.warn("SVGLoader: 'use node' references non-existent node id: "+fe);break}Y&&(H.fill!==void 0&&H.fill!=="none"&&Y.color.setStyle(H.fill,yv),I(Y,pe),V.push(Y),Y.userData={node:q,style:H});const le=q.childNodes;for(let X=0;X<le.length;X++){const fe=le[X];M&&fe.nodeName!=="style"&&fe.nodeName!=="defs"||i(fe,H)}w&&(J.pop(),J.length>0?pe.copy(J[J.length-1]):pe.identity())}function s(q){const H=new $n,w=new he,M=new he,Y=new he;let le=!0,X=!1;const fe=q.getAttribute("d");if(fe===""||fe==="none")return null;const ve=fe.match(/[a-df-z][^a-df-z]*/ig);for(let g=0,L=ve.length;g<L;g++){const R=ve[g],F=R.charAt(0),B=R.slice(1).trim();le===!0&&(X=!0,le=!1);let N;switch(F){case"M":N=p(B);for(let T=0,Q=N.length;T<Q;T+=2)w.x=N[T+0],w.y=N[T+1],M.x=w.x,M.y=w.y,T===0?H.moveTo(w.x,w.y):H.lineTo(w.x,w.y),T===0&&Y.copy(w);break;case"H":N=p(B);for(let T=0,Q=N.length;T<Q;T++)w.x=N[T],M.x=w.x,M.y=w.y,H.lineTo(w.x,w.y),T===0&&X===!0&&Y.copy(w);break;case"V":N=p(B);for(let T=0,Q=N.length;T<Q;T++)w.y=N[T],M.x=w.x,M.y=w.y,H.lineTo(w.x,w.y),T===0&&X===!0&&Y.copy(w);break;case"L":N=p(B);for(let T=0,Q=N.length;T<Q;T+=2)w.x=N[T+0],w.y=N[T+1],M.x=w.x,M.y=w.y,H.lineTo(w.x,w.y),T===0&&X===!0&&Y.copy(w);break;case"C":N=p(B);for(let T=0,Q=N.length;T<Q;T+=6)H.bezierCurveTo(N[T+0],N[T+1],N[T+2],N[T+3],N[T+4],N[T+5]),M.x=N[T+2],M.y=N[T+3],w.x=N[T+4],w.y=N[T+5],T===0&&X===!0&&Y.copy(w);break;case"S":N=p(B);for(let T=0,Q=N.length;T<Q;T+=4)H.bezierCurveTo(_(w.x,M.x),_(w.y,M.y),N[T+0],N[T+1],N[T+2],N[T+3]),M.x=N[T+0],M.y=N[T+1],w.x=N[T+2],w.y=N[T+3],T===0&&X===!0&&Y.copy(w);break;case"Q":N=p(B);for(let T=0,Q=N.length;T<Q;T+=4)H.quadraticCurveTo(N[T+0],N[T+1],N[T+2],N[T+3]),M.x=N[T+0],M.y=N[T+1],w.x=N[T+2],w.y=N[T+3],T===0&&X===!0&&Y.copy(w);break;case"T":N=p(B);for(let T=0,Q=N.length;T<Q;T+=2){const we=_(w.x,M.x),Oe=_(w.y,M.y);H.quadraticCurveTo(we,Oe,N[T+0],N[T+1]),M.x=we,M.y=Oe,w.x=N[T+0],w.y=N[T+1],T===0&&X===!0&&Y.copy(w)}break;case"A":N=p(B,[3,4],7);for(let T=0,Q=N.length;T<Q;T+=7){if(N[T+5]==w.x&&N[T+6]==w.y)continue;const we=w.clone();w.x=N[T+5],w.y=N[T+6],M.x=w.x,M.y=w.y,a(H,N[T],N[T+1],N[T+2],N[T+3],N[T+4],we,w),T===0&&X===!0&&Y.copy(w)}break;case"m":N=p(B);for(let T=0,Q=N.length;T<Q;T+=2)w.x+=N[T+0],w.y+=N[T+1],M.x=w.x,M.y=w.y,T===0?H.moveTo(w.x,w.y):H.lineTo(w.x,w.y),T===0&&Y.copy(w);break;case"h":N=p(B);for(let T=0,Q=N.length;T<Q;T++)w.x+=N[T],M.x=w.x,M.y=w.y,H.lineTo(w.x,w.y),T===0&&X===!0&&Y.copy(w);break;case"v":N=p(B);for(let T=0,Q=N.length;T<Q;T++)w.y+=N[T],M.x=w.x,M.y=w.y,H.lineTo(w.x,w.y),T===0&&X===!0&&Y.copy(w);break;case"l":N=p(B);for(let T=0,Q=N.length;T<Q;T+=2)w.x+=N[T+0],w.y+=N[T+1],M.x=w.x,M.y=w.y,H.lineTo(w.x,w.y),T===0&&X===!0&&Y.copy(w);break;case"c":N=p(B);for(let T=0,Q=N.length;T<Q;T+=6)H.bezierCurveTo(w.x+N[T+0],w.y+N[T+1],w.x+N[T+2],w.y+N[T+3],w.x+N[T+4],w.y+N[T+5]),M.x=w.x+N[T+2],M.y=w.y+N[T+3],w.x+=N[T+4],w.y+=N[T+5],T===0&&X===!0&&Y.copy(w);break;case"s":N=p(B);for(let T=0,Q=N.length;T<Q;T+=4)H.bezierCurveTo(_(w.x,M.x),_(w.y,M.y),w.x+N[T+0],w.y+N[T+1],w.x+N[T+2],w.y+N[T+3]),M.x=w.x+N[T+0],M.y=w.y+N[T+1],w.x+=N[T+2],w.y+=N[T+3],T===0&&X===!0&&Y.copy(w);break;case"q":N=p(B);for(let T=0,Q=N.length;T<Q;T+=4)H.quadraticCurveTo(w.x+N[T+0],w.y+N[T+1],w.x+N[T+2],w.y+N[T+3]),M.x=w.x+N[T+0],M.y=w.y+N[T+1],w.x+=N[T+2],w.y+=N[T+3],T===0&&X===!0&&Y.copy(w);break;case"t":N=p(B);for(let T=0,Q=N.length;T<Q;T+=2){const we=_(w.x,M.x),Oe=_(w.y,M.y);H.quadraticCurveTo(we,Oe,w.x+N[T+0],w.y+N[T+1]),M.x=we,M.y=Oe,w.x=w.x+N[T+0],w.y=w.y+N[T+1],T===0&&X===!0&&Y.copy(w)}break;case"a":N=p(B,[3,4],7);for(let T=0,Q=N.length;T<Q;T+=7){if(N[T+5]==0&&N[T+6]==0)continue;const we=w.clone();w.x+=N[T+5],w.y+=N[T+6],M.x=w.x,M.y=w.y,a(H,N[T],N[T+1],N[T+2],N[T+3],N[T+4],we,w),T===0&&X===!0&&Y.copy(w)}break;case"Z":case"z":H.currentPath.autoClose=!0,H.currentPath.curves.length>0&&(w.copy(Y),H.currentPath.currentPoint.copy(w),le=!0);break;default:console.warn(R)}X=!1}return H}function r(q){if(!(!q.sheet||!q.sheet.cssRules||!q.sheet.cssRules.length))for(let H=0;H<q.sheet.cssRules.length;H++){const w=q.sheet.cssRules[H];if(w.type!==1)continue;const M=w.selectorText.split(/,/gm).filter(Boolean).map(Y=>Y.trim());for(let Y=0;Y<M.length;Y++){const le=Object.fromEntries(Object.entries(w.style).filter(([,X])=>X!==""));ee[M[Y]]=Object.assign(ee[M[Y]]||{},le)}}}function a(q,H,w,M,Y,le,X,fe){if(H==0||w==0){q.lineTo(fe.x,fe.y);return}M=M*Math.PI/180,H=Math.abs(H),w=Math.abs(w);const ve=(X.x-fe.x)/2,g=(X.y-fe.y)/2,L=Math.cos(M)*ve+Math.sin(M)*g,R=-Math.sin(M)*ve+Math.cos(M)*g;let F=H*H,B=w*w;const N=L*L,T=R*R,Q=N/F+T/B;if(Q>1){const be=Math.sqrt(Q);H=be*H,w=be*w,F=H*H,B=w*w}const we=F*T+B*N,Oe=(F*B-we)/we;let C=Math.sqrt(Math.max(0,Oe));Y===le&&(C=-C);const x=C*H*R/w,K=-C*w*L/H,oe=Math.cos(M)*x-Math.sin(M)*K+(X.x+fe.x)/2,ge=Math.sin(M)*x+Math.cos(M)*K+(X.y+fe.y)/2,ce=o(1,0,(L-x)/H,(R-K)/w),Pe=o((L-x)/H,(R-K)/w,(-L-x)/H,(-R-K)/w)%(Math.PI*2);q.currentPath.absellipse(oe,ge,H,w,ce,ce+Pe,le===0,M)}function o(q,H,w,M){const Y=q*w+H*M,le=Math.sqrt(q*q+H*H)*Math.sqrt(w*w+M*M);let X=Math.acos(Math.max(-1,Math.min(1,Y/le)));return q*M-H*w<0&&(X=-X),X}function c(q){const H=b(q.getAttribute("x")||0),w=b(q.getAttribute("y")||0),M=b(q.getAttribute("rx")||q.getAttribute("ry")||0),Y=b(q.getAttribute("ry")||q.getAttribute("rx")||0),le=b(q.getAttribute("width")),X=b(q.getAttribute("height")),fe=1-.551915024494,ve=new $n;return ve.moveTo(H+M,w),ve.lineTo(H+le-M,w),(M!==0||Y!==0)&&ve.bezierCurveTo(H+le-M*fe,w,H+le,w+Y*fe,H+le,w+Y),ve.lineTo(H+le,w+X-Y),(M!==0||Y!==0)&&ve.bezierCurveTo(H+le,w+X-Y*fe,H+le-M*fe,w+X,H+le-M,w+X),ve.lineTo(H+M,w+X),(M!==0||Y!==0)&&ve.bezierCurveTo(H+M*fe,w+X,H,w+X-Y*fe,H,w+X-Y),ve.lineTo(H,w+Y),(M!==0||Y!==0)&&ve.bezierCurveTo(H,w+Y*fe,H+M*fe,w,H+M,w),ve}function l(q){function H(le,X,fe){const ve=b(X),g=b(fe);Y===0?M.moveTo(ve,g):M.lineTo(ve,g),Y++}const w=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,M=new $n;let Y=0;return q.getAttribute("points").replace(w,H),M.currentPath.autoClose=!0,M}function u(q){function H(le,X,fe){const ve=b(X),g=b(fe);Y===0?M.moveTo(ve,g):M.lineTo(ve,g),Y++}const w=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,M=new $n;let Y=0;return q.getAttribute("points").replace(w,H),M.currentPath.autoClose=!1,M}function d(q){const H=b(q.getAttribute("cx")||0),w=b(q.getAttribute("cy")||0),M=b(q.getAttribute("r")||0),Y=new Ci;Y.absarc(H,w,M,0,Math.PI*2);const le=new $n;return le.subPaths.push(Y),le}function f(q){const H=b(q.getAttribute("cx")||0),w=b(q.getAttribute("cy")||0),M=b(q.getAttribute("rx")||0),Y=b(q.getAttribute("ry")||0),le=new Ci;le.absellipse(H,w,M,Y,0,Math.PI*2);const X=new $n;return X.subPaths.push(le),X}function m(q){const H=b(q.getAttribute("x1")||0),w=b(q.getAttribute("y1")||0),M=b(q.getAttribute("x2")||0),Y=b(q.getAttribute("y2")||0),le=new $n;return le.moveTo(H,w),le.lineTo(M,Y),le.currentPath.autoClose=!1,le}function v(q,H){H=Object.assign({},H);let w={};if(q.hasAttribute("class")){const X=q.getAttribute("class").split(/\s/).filter(Boolean).map(fe=>fe.trim());for(let fe=0;fe<X.length;fe++)w=Object.assign(w,ee["."+X[fe]])}q.hasAttribute("id")&&(w=Object.assign(w,ee["#"+q.getAttribute("id")]));function M(X,fe,ve){ve===void 0&&(ve=function(L){return L.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),L}),q.hasAttribute(X)&&(H[fe]=ve(q.getAttribute(X))),w[X]&&(H[fe]=ve(w[X])),q.style&&q.style[X]!==""&&(H[fe]=ve(q.style[X]))}function Y(X){return Math.max(0,Math.min(1,b(X)))}function le(X){return Math.max(0,b(X))}return M("fill","fill"),M("fill-opacity","fillOpacity",Y),M("fill-rule","fillRule"),M("opacity","opacity",Y),M("stroke","stroke"),M("stroke-opacity","strokeOpacity",Y),M("stroke-width","strokeWidth",le),M("stroke-linejoin","strokeLineJoin"),M("stroke-linecap","strokeLineCap"),M("stroke-miterlimit","strokeMiterLimit",le),M("visibility","visibility"),H}function _(q,H){return q-(H-q)}function p(q,H,w){if(typeof q!="string")throw new TypeError("Invalid input: "+typeof q);const M={WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},Y=0,le=1,X=2,fe=3;let ve=Y,g=!0,L="",R="";const F=[];function B(we,Oe,C){const x=new SyntaxError('Unexpected character "'+we+'" at index '+Oe+".");throw x.partial=C,x}function N(){L!==""&&(R===""?F.push(Number(L)):F.push(Number(L)*Math.pow(10,Number(R)))),L="",R=""}let T;const Q=q.length;for(let we=0;we<Q;we++){if(T=q[we],Array.isArray(H)&&H.includes(F.length%w)&&M.FLAGS.test(T)){ve=le,L=T,N();continue}if(ve===Y){if(M.WHITESPACE.test(T))continue;if(M.DIGIT.test(T)||M.SIGN.test(T)){ve=le,L=T;continue}if(M.POINT.test(T)){ve=X,L=T;continue}M.COMMA.test(T)&&(g&&B(T,we,F),g=!0)}if(ve===le){if(M.DIGIT.test(T)){L+=T;continue}if(M.POINT.test(T)){L+=T,ve=X;continue}if(M.EXP.test(T)){ve=fe;continue}M.SIGN.test(T)&&L.length===1&&M.SIGN.test(L[0])&&B(T,we,F)}if(ve===X){if(M.DIGIT.test(T)){L+=T;continue}if(M.EXP.test(T)){ve=fe;continue}M.POINT.test(T)&&L[L.length-1]==="."&&B(T,we,F)}if(ve===fe){if(M.DIGIT.test(T)){R+=T;continue}if(M.SIGN.test(T)){if(R===""){R+=T;continue}R.length===1&&M.SIGN.test(R)&&B(T,we,F)}}M.WHITESPACE.test(T)?(N(),ve=Y,g=!1):M.COMMA.test(T)?(N(),ve=Y,g=!0):M.SIGN.test(T)?(N(),ve=le,L=T):M.POINT.test(T)?(N(),ve=X,L=T):B(T,we,F)}return N(),F}const h=["mm","cm","in","pt","pc","px"],D={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function b(q){let H="px";if(typeof q=="string"||q instanceof String)for(let M=0,Y=h.length;M<Y;M++){const le=h[M];if(q.endsWith(le)){H=le,q=q.substring(0,q.length-le.length);break}}let w;return H==="px"&&t.defaultUnit!=="px"?w=D.in[t.defaultUnit]/t.defaultDPI:(w=D[H][t.defaultUnit],w<0&&(w=D[H].in*t.defaultDPI)),w*parseFloat(q)}function y(q){if(!(q.hasAttribute("transform")||q.nodeName==="use"&&(q.hasAttribute("x")||q.hasAttribute("y"))))return null;const H=U(q);return J.length>0&&H.premultiply(J[J.length-1]),pe.copy(H),J.push(H),H}function U(q){const H=new $e,w=ne;if(q.nodeName==="use"&&(q.hasAttribute("x")||q.hasAttribute("y"))){const M=b(q.getAttribute("x")),Y=b(q.getAttribute("y"));H.translate(M,Y)}if(q.hasAttribute("transform")){const M=q.getAttribute("transform").split(")");for(let Y=M.length-1;Y>=0;Y--){const le=M[Y].trim();if(le==="")continue;const X=le.indexOf("("),fe=le.length;if(X>0&&X<fe){const ve=le.slice(0,X),g=p(le.slice(X+1));switch(w.identity(),ve){case"translate":if(g.length>=1){const L=g[0];let R=0;g.length>=2&&(R=g[1]),w.translate(L,R)}break;case"rotate":if(g.length>=1){let L=0,R=0,F=0;L=g[0]*Math.PI/180,g.length>=3&&(R=g[1],F=g[2]),te.makeTranslation(-R,-F),ie.makeRotation(L),P.multiplyMatrices(ie,te),te.makeTranslation(R,F),w.multiplyMatrices(te,P)}break;case"scale":if(g.length>=1){const L=g[0];let R=L;g.length>=2&&(R=g[1]),w.scale(L,R)}break;case"skewX":g.length===1&&w.set(1,Math.tan(g[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":g.length===1&&w.set(1,0,0,Math.tan(g[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":g.length===6&&w.set(g[0],g[2],g[4],g[1],g[3],g[5],0,0,1);break}}H.premultiply(w)}}return H}function I(q,H){function w(X){ue.set(X.x,X.y,1).applyMatrix3(H),X.set(ue.x,ue.y)}function M(X){const fe=X.xRadius,ve=X.yRadius,g=Math.cos(X.aRotation),L=Math.sin(X.aRotation),R=new G(fe*g,fe*L,0),F=new G(-ve*L,ve*g,0),B=R.applyMatrix3(H),N=F.applyMatrix3(H),T=ne.set(B.x,N.x,0,B.y,N.y,0,0,0,1),Q=te.copy(T).invert(),C=ie.copy(Q).transpose().multiply(Q).elements,x=z(C[0],C[1],C[4]),K=Math.sqrt(x.rt1),oe=Math.sqrt(x.rt2);if(X.xRadius=1/K,X.yRadius=1/oe,X.aRotation=Math.atan2(x.sn,x.cs),!((X.aEndAngle-X.aStartAngle)%(2*Math.PI)<Number.EPSILON)){const ce=te.set(K,0,0,0,oe,0,0,0,1),Pe=ie.set(x.cs,x.sn,0,-x.sn,x.cs,0,0,0,1),be=ce.multiply(Pe).multiply(T),De=Ie=>{const{x:_e,y:Ae}=new G(Math.cos(Ie),Math.sin(Ie),0).applyMatrix3(be);return Math.atan2(Ae,_e)};X.aStartAngle=De(X.aStartAngle),X.aEndAngle=De(X.aEndAngle),O(H)&&(X.aClockwise=!X.aClockwise)}}function Y(X){const fe=S(H),ve=E(H);X.xRadius*=fe,X.yRadius*=ve;const g=fe>Number.EPSILON?Math.atan2(H.elements[1],H.elements[0]):Math.atan2(-H.elements[3],H.elements[4]);X.aRotation+=g,O(H)&&(X.aStartAngle*=-1,X.aEndAngle*=-1,X.aClockwise=!X.aClockwise)}const le=q.subPaths;for(let X=0,fe=le.length;X<fe;X++){const g=le[X].curves;for(let L=0;L<g.length;L++){const R=g[L];R.isLineCurve?(w(R.v1),w(R.v2)):R.isCubicBezierCurve?(w(R.v0),w(R.v1),w(R.v2),w(R.v3)):R.isQuadraticBezierCurve?(w(R.v0),w(R.v1),w(R.v2)):R.isEllipseCurve&&(re.set(R.aX,R.aY),w(re),R.aX=re.x,R.aY=re.y,k(H)?M(R):Y(R))}}}function O(q){const H=q.elements;return H[0]*H[4]-H[1]*H[3]<0}function k(q){const H=q.elements,w=H[0]*H[3]+H[1]*H[4];if(w===0)return!1;const M=S(q),Y=E(q);return Math.abs(w/(M*Y))>Number.EPSILON}function S(q){const H=q.elements;return Math.sqrt(H[0]*H[0]+H[1]*H[1])}function E(q){const H=q.elements;return Math.sqrt(H[3]*H[3]+H[4]*H[4])}function z(q,H,w){let M,Y,le,X,fe;const ve=q+w,g=q-w,L=Math.sqrt(g*g+4*H*H);return ve>0?(M=.5*(ve+L),fe=1/M,Y=q*fe*w-H*fe*H):ve<0?Y=.5*(ve-L):(M=.5*L,Y=-.5*L),g>0?le=g+L:le=g-L,Math.abs(le)>2*Math.abs(H)?(fe=-2*H/le,X=1/Math.sqrt(1+fe*fe),le=fe*X):Math.abs(H)===0?(le=1,X=0):(fe=-.5*le/H,le=1/Math.sqrt(1+fe*fe),X=fe*le),g>0&&(fe=le,le=-X,X=fe),{rt1:M,rt2:Y,cs:le,sn:X}}const V=[],ee={},J=[],ne=new $e,te=new $e,ie=new $e,P=new $e,re=new he,ue=new G,pe=new $e,Se=new DOMParser().parseFromString(e,"image/svg+xml");return i(Se.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:V,xml:Se.documentElement}}static createShapes(e){const i={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},s={loc:i.ORIGIN,t:0};function r(_,p,h,D){const b=_.x,y=p.x,U=h.x,I=D.x,O=_.y,k=p.y,S=h.y,E=D.y,z=(I-U)*(O-S)-(E-S)*(b-U),V=(y-b)*(O-S)-(k-O)*(b-U),ee=(E-S)*(y-b)-(I-U)*(k-O),J=z/ee,ne=V/ee;if(ee===0&&z!==0||J<=0||J>=1||ne<0||ne>1)return null;if(z===0&&ee===0){for(let te=0;te<2;te++)if(a(te===0?h:D,_,p),s.loc==i.ORIGIN){const ie=te===0?h:D;return{x:ie.x,y:ie.y,t:s.t}}else if(s.loc==i.BETWEEN){const ie=+(b+s.t*(y-b)).toPrecision(10),P=+(O+s.t*(k-O)).toPrecision(10);return{x:ie,y:P,t:s.t}}return null}else{for(let P=0;P<2;P++)if(a(P===0?h:D,_,p),s.loc==i.ORIGIN){const re=P===0?h:D;return{x:re.x,y:re.y,t:s.t}}const te=+(b+J*(y-b)).toPrecision(10),ie=+(O+J*(k-O)).toPrecision(10);return{x:te,y:ie,t:J}}}function a(_,p,h){const D=h.x-p.x,b=h.y-p.y,y=_.x-p.x,U=_.y-p.y,I=D*U-y*b;if(_.x===p.x&&_.y===p.y){s.loc=i.ORIGIN,s.t=0;return}if(_.x===h.x&&_.y===h.y){s.loc=i.DESTINATION,s.t=1;return}if(I<-Number.EPSILON){s.loc=i.LEFT;return}if(I>Number.EPSILON){s.loc=i.RIGHT;return}if(D*y<0||b*U<0){s.loc=i.BEHIND;return}if(Math.sqrt(D*D+b*b)<Math.sqrt(y*y+U*U)){s.loc=i.BEYOND;return}let O;D!==0?O=y/D:O=U/b,s.loc=i.BETWEEN,s.t=O}function o(_,p){const h=[],D=[];for(let b=1;b<_.length;b++){const y=_[b-1],U=_[b];for(let I=1;I<p.length;I++){const O=p[I-1],k=p[I],S=r(y,U,O,k);S!==null&&h.find(E=>E.t<=S.t+Number.EPSILON&&E.t>=S.t-Number.EPSILON)===void 0&&(h.push(S),D.push(new he(S.x,S.y)))}}return D}function c(_,p,h){const D=new he;p.getCenter(D);const b=[];return h.forEach(y=>{y.boundingBox.containsPoint(D)&&o(_,y.points).forEach(I=>{b.push({identifier:y.identifier,isCW:y.isCW,point:I})})}),b.sort((y,U)=>y.point.x-U.point.x),b}function l(_,p,h,D,b){(b==null||b==="")&&(b="nonzero");const y=new he;_.boundingBox.getCenter(y);const U=[new he(h,y.y),new he(D,y.y)],I=c(U,_.boundingBox,p);I.sort((V,ee)=>V.point.x-ee.point.x);const O=[],k=[];I.forEach(V=>{V.identifier===_.identifier?O.push(V):k.push(V)});const S=O[0].point.x,E=[];let z=0;for(;z<k.length&&k[z].point.x<S;)E.length>0&&E[E.length-1]===k[z].identifier?E.pop():E.push(k[z].identifier),z++;if(E.push(_.identifier),b==="evenodd"){const V=E.length%2===0,ee=E[E.length-2];return{identifier:_.identifier,isHole:V,for:ee}}else if(b==="nonzero"){let V=!0,ee=null,J=null;for(let ne=0;ne<E.length;ne++){const te=E[ne];V?(J=p[te].isCW,V=!1,ee=te):J!==p[te].isCW&&(J=p[te].isCW,V=!0)}return{identifier:_.identifier,isHole:V,for:ee}}else console.warn('fill-rule: "'+b+'" is currently not implemented.')}let u=999999999,d=-999999999,f=e.subPaths.map(_=>{const p=_.getPoints();let h=-999999999,D=999999999,b=-999999999,y=999999999;for(let U=0;U<p.length;U++){const I=p[U];I.y>h&&(h=I.y),I.y<D&&(D=I.y),I.x>b&&(b=I.x),I.x<y&&(y=I.x)}return d<=b&&(d=b+1),u>=y&&(u=y-1),{curves:_.curves,points:p,isCW:Un.isClockWise(p),identifier:-1,boundingBox:new Nh(new he(y,D),new he(b,h))}});f=f.filter(_=>_.points.length>1);for(let _=0;_<f.length;_++)f[_].identifier=_;const m=f.map(_=>l(_,f,u,d,e.userData?e.userData.style.fillRule:void 0)),v=[];return f.forEach(_=>{if(!m[_.identifier].isHole){const h=new Li;h.curves=_.curves,m.filter(b=>b.isHole&&b.for===_.identifier).forEach(b=>{const y=f[b.identifier],U=new Ci;U.curves=y.curves,h.holes.push(U)}),v.push(h)}}),v}static getStrokeStyle(e,t,i,s,r){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",i=i!==void 0?i:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:i,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(e,t,i,s){const r=[],a=[],o=[];if(or.pointsToStrokeWithBuffers(e,t,i,s,r,a,o)===0)return null;const c=new un;return c.setAttribute("position",new It(r,3)),c.setAttribute("normal",new It(a,3)),c.setAttribute("uv",new It(o,2)),c}static pointsToStrokeWithBuffers(e,t,i,s,r,a,o,c){const l=new he,u=new he,d=new he,f=new he,m=new he,v=new he,_=new he,p=new he,h=new he,D=new he,b=new he,y=new he,U=new he,I=new he,O=new he,k=new he,S=new he;i=i!==void 0?i:12,s=s!==void 0?s:.001,c=c!==void 0?c:0,e=g(e);const E=e.length;if(E<2)return 0;const z=e[0].equals(e[E-1]);let V,ee=e[0],J;const ne=t.strokeWidth/2,te=1/(E-1);let ie=0,P,re,ue,pe,Se=!1,ke=0,q=c*3,H=c*2;w(e[0],e[1],l).multiplyScalar(ne),p.copy(e[0]).sub(l),h.copy(e[0]).add(l),D.copy(p),b.copy(h);for(let L=1;L<E;L++){V=e[L],L===E-1?z?J=e[1]:J=void 0:J=e[L+1];const R=l;if(w(ee,V,R),d.copy(R).multiplyScalar(ne),y.copy(V).sub(d),U.copy(V).add(d),P=ie+te,re=!1,J!==void 0){w(V,J,u),d.copy(u).multiplyScalar(ne),I.copy(V).sub(d),O.copy(V).add(d),ue=!0,d.subVectors(J,ee),R.dot(d)<0&&(ue=!1),L===1&&(Se=ue),d.subVectors(J,V),d.normalize();const F=Math.abs(R.dot(d));if(F>Number.EPSILON){const B=ne/F;d.multiplyScalar(-B),f.subVectors(V,ee),m.copy(f).setLength(B).add(d),k.copy(m).negate();const N=m.length(),T=f.length();f.divideScalar(T),v.subVectors(J,V);const Q=v.length();switch(v.divideScalar(Q),f.dot(k)<T&&v.dot(k)<Q&&(re=!0),S.copy(m).add(V),k.add(V),pe=!1,re?ue?(O.copy(k),U.copy(k)):(I.copy(k),y.copy(k)):le(),t.strokeLineJoin){case"bevel":X(ue,re,P);break;case"round":fe(ue,re),ue?Y(V,y,I,P,0):Y(V,O,U,P,1);break;case"miter":case"miter-clip":default:const we=ne*t.strokeMiterLimit/N;if(we<1)if(t.strokeLineJoin!=="miter-clip"){X(ue,re,P);break}else fe(ue,re),ue?(v.subVectors(S,y).multiplyScalar(we).add(y),_.subVectors(S,I).multiplyScalar(we).add(I),M(y,P,0),M(v,P,0),M(V,P,.5),M(V,P,.5),M(v,P,0),M(_,P,0),M(V,P,.5),M(_,P,0),M(I,P,0)):(v.subVectors(S,U).multiplyScalar(we).add(U),_.subVectors(S,O).multiplyScalar(we).add(O),M(U,P,1),M(v,P,1),M(V,P,.5),M(V,P,.5),M(v,P,1),M(_,P,1),M(V,P,.5),M(_,P,1),M(O,P,1));else re?(ue?(M(h,ie,1),M(p,ie,0),M(S,P,0),M(h,ie,1),M(S,P,0),M(k,P,1)):(M(h,ie,1),M(p,ie,0),M(S,P,1),M(p,ie,0),M(k,P,0),M(S,P,1)),ue?I.copy(S):O.copy(S)):ue?(M(y,P,0),M(S,P,0),M(V,P,.5),M(V,P,.5),M(S,P,0),M(I,P,0)):(M(U,P,1),M(S,P,1),M(V,P,.5),M(V,P,.5),M(S,P,1),M(O,P,1)),pe=!0;break}}else le()}else le();!z&&L===E-1&&ve(e[0],D,b,ue,!0,ie),ie=P,ee=V,p.copy(I),h.copy(O)}if(!z)ve(V,y,U,ue,!1,P);else if(re&&r){let L=S,R=k;Se!==ue&&(L=k,R=S),ue?(pe||Se)&&(R.toArray(r,0),R.toArray(r,9),pe&&L.toArray(r,3)):(pe||!Se)&&(R.toArray(r,3),R.toArray(r,9),pe&&L.toArray(r,0))}return ke;function w(L,R,F){return F.subVectors(R,L),F.set(-F.y,F.x).normalize()}function M(L,R,F){r&&(r[q]=L.x,r[q+1]=L.y,r[q+2]=0,a&&(a[q]=0,a[q+1]=0,a[q+2]=1),q+=3,o&&(o[H]=R,o[H+1]=F,H+=2)),ke+=3}function Y(L,R,F,B,N){l.copy(R).sub(L).normalize(),u.copy(F).sub(L).normalize();let T=Math.PI;const Q=l.dot(u);Math.abs(Q)<1&&(T=Math.abs(Math.acos(Q))),T/=i,d.copy(R);for(let we=0,Oe=i-1;we<Oe;we++)f.copy(d).rotateAround(L,T),M(d,B,N),M(f,B,N),M(L,B,.5),d.copy(f);M(f,B,N),M(F,B,N),M(L,B,.5)}function le(){M(h,ie,1),M(p,ie,0),M(y,P,0),M(h,ie,1),M(y,P,0),M(U,P,1)}function X(L,R,F){R?L?(M(h,ie,1),M(p,ie,0),M(y,P,0),M(h,ie,1),M(y,P,0),M(k,P,1),M(y,F,0),M(I,F,0),M(k,F,.5)):(M(h,ie,1),M(p,ie,0),M(U,P,1),M(p,ie,0),M(k,P,0),M(U,P,1),M(U,F,1),M(k,F,0),M(O,F,1)):L?(M(y,F,0),M(I,F,0),M(V,F,.5)):(M(U,F,1),M(O,F,0),M(V,F,.5))}function fe(L,R){R&&(L?(M(h,ie,1),M(p,ie,0),M(y,P,0),M(h,ie,1),M(y,P,0),M(k,P,1),M(y,ie,0),M(V,P,.5),M(k,P,1),M(V,P,.5),M(I,ie,0),M(k,P,1)):(M(h,ie,1),M(p,ie,0),M(U,P,1),M(p,ie,0),M(k,P,0),M(U,P,1),M(U,ie,1),M(k,P,0),M(V,P,.5),M(V,P,.5),M(k,P,0),M(O,ie,1)))}function ve(L,R,F,B,N,T){switch(t.strokeLineCap){case"round":N?Y(L,F,R,T,.5):Y(L,R,F,T,.5);break;case"square":if(N)l.subVectors(R,L),u.set(l.y,-l.x),d.addVectors(l,u).add(L),f.subVectors(u,l).add(L),B?(d.toArray(r,3),f.toArray(r,0),f.toArray(r,9)):(d.toArray(r,3),o[7]===1?f.toArray(r,9):d.toArray(r,9),f.toArray(r,0));else{l.subVectors(F,L),u.set(l.y,-l.x),d.addVectors(l,u).add(L),f.subVectors(u,l).add(L);const Q=r.length;B?(d.toArray(r,Q-3),f.toArray(r,Q-6),f.toArray(r,Q-12)):(f.toArray(r,Q-6),d.toArray(r,Q-3),f.toArray(r,Q-12))}break}}function g(L){let R=!1;for(let B=1,N=L.length-1;B<N;B++)if(L[B].distanceTo(L[B+1])<s){R=!0;break}if(!R)return L;const F=[];F.push(L[0]);for(let B=1,N=L.length-1;B<N;B++)L[B].distanceTo(L[B+1])>=s&&F.push(L[B]);return F.push(L[L.length-1]),F}}}function bv(n,e=Math.PI/3){const t=Math.cos(e),i=(1+1e-10)*100,s=[new G,new G,new G],r=new G,a=new G,o=new G,c=new G;function l(_){const p=~~(_.x*i),h=~~(_.y*i),D=~~(_.z*i);return`${p},${h},${D}`}const u=n.index?n.toNonIndexed():n,d=u.attributes.position,f={};for(let _=0,p=d.count/3;_<p;_++){const h=3*_,D=s[0].fromBufferAttribute(d,h+0),b=s[1].fromBufferAttribute(d,h+1),y=s[2].fromBufferAttribute(d,h+2);r.subVectors(y,b),a.subVectors(D,b);const U=new G().crossVectors(r,a).normalize();for(let I=0;I<3;I++){const O=s[I],k=l(O);k in f||(f[k]=[]),f[k].push(U)}}const m=new Float32Array(d.count*3),v=new Qt(m,3,!1);for(let _=0,p=d.count/3;_<p;_++){const h=3*_,D=s[0].fromBufferAttribute(d,h+0),b=s[1].fromBufferAttribute(d,h+1),y=s[2].fromBufferAttribute(d,h+2);r.subVectors(y,b),a.subVectors(D,b),o.crossVectors(r,a).normalize();for(let U=0;U<3;U++){const I=s[U],O=l(I),k=f[O];c.set(0,0,0);for(let S=0,E=k.length;S<E;S++){const z=k[S];o.dot(z)>t&&c.add(z)}c.normalize(),v.setXYZ(h+U,c.x,c.y,c.z)}}return u.setAttribute("normal",v),u}const Po='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1657 1000"><path fill="#fff" fill-rule="evenodd" d="M1001.2 604.4 L975.4 552.8 L970.5 549.8 L957.0 527.6 L920.1 490.8 L896.8 473.0 L856.3 451.5 L851.4 446.6 L796.1 428.7 L767.8 425.1 L762.9 422.0 L738.9 420.8 L696.6 465.0 L695.3 469.3 L679.4 484.6 L657.2 512.3 L634.5 533.8 L632.7 539.3 L608.7 562.0 L606.9 567.0 L593.4 580.5 L592.8 586.0 L598.3 589.7 L737.7 592.1 L773.3 604.4 L799.1 624.1 L817.0 646.8 L828.6 675.1 L830.5 721.7 L828.6 735.3 L816.3 765.4 L790.5 794.8 L777.6 804.7 L762.3 812.0 L722.4 823.1 L140.7 821.3 L133.3 824.3 L95.2 874.7 L89.7 878.4 L68.8 908.5 L45.5 934.3 L25.2 963.1 L1.2 989.6 L0.6 997.5 L16.6 999.4 L724.8 996.9 L783.8 988.9 L860.6 963.1 L863.6 958.8 L874.1 955.2 L902.9 936.1 L949.0 892.5 L968.1 867.3 L969.9 861.2 L975.4 856.9 L989.6 826.2 L993.9 821.9 L996.3 809.0 L1001.2 804.1 L1012.9 759.8 L1016.0 708.8 L1012.9 649.9 Z M1162.8 7.4 L1129.6 41.8 L1106.9 70.6 L1091.5 85.4 L1090.3 89.7 L1084.8 92.8 L1037.5 151.1 L1021.5 167.1 L1018.4 176.3 L1176.9 180.6 L1344.6 180.0 L1358.7 181.2 L1396.2 192.9 L1409.7 199.6 L1431.2 217.4 L1443.5 233.4 L1445.3 240.2 L1450.9 244.5 L1461.9 288.7 L1460.1 317.0 L1451.5 345.8 L1433.7 372.2 L1415.8 388.8 L1382.1 407.2 L1356.9 412.8 L1066.3 412.2 L1038.7 416.5 L962.5 417.1 L963.1 422.6 L983.4 439.2 L1019.7 482.8 L1040.5 522.1 L1045.5 526.4 L1068.2 588.5 L1123.5 590.9 L1361.2 590.3 L1396.2 598.3 L1423.8 613.0 L1451.5 640.7 L1462.5 662.8 L1469.3 683.7 L1469.3 726.7 L1457.0 759.2 L1444.1 778.9 L1412.2 805.3 L1388.2 815.7 L1361.2 822.5 L1145.0 823.1 L1123.5 826.2 L1108.1 856.3 L1089.7 882.1 L1067.0 907.9 L1046.1 938.6 L1041.2 941.6 L1019.7 968.7 L995.7 990.8 L996.3 996.9 L1048.5 997.5 L1360.6 996.9 L1417.1 988.9 L1450.2 981.0 L1495.1 963.1 L1498.8 958.8 L1538.7 937.3 L1582.9 899.3 L1602.0 875.3 L1603.8 869.2 L1608.7 866.7 L1627.1 834.2 L1629.0 824.9 L1635.1 815.7 L1646.2 786.2 L1648.6 768.4 L1652.9 761.7 L1655.4 675.7 L1653.6 650.5 L1648.0 638.2 L1645.6 621.6 L1633.9 590.9 L1629.0 584.8 L1628.4 578.6 L1617.3 561.4 L1590.9 528.3 L1559.6 497.5 L1560.2 492.0 L1584.2 469.3 L1602.0 443.5 L1603.8 436.7 L1608.1 433.7 L1627.1 392.5 L1629.6 377.8 L1633.9 371.0 L1640.7 336.6 L1642.5 281.3 L1639.4 250.0 L1627.8 199.0 L1608.7 156.6 L1603.8 153.6 L1601.4 145.6 L1582.9 117.9 L1538.1 73.7 L1522.7 64.5 L1519.7 59.6 L1488.3 40.5 L1449.6 24.0 L1428.7 19.7 L1422.0 15.4 L1379.0 8.6 Z M45.5 393.7 L70.6 444.1 L87.2 465.6 L88.5 470.5 L108.7 493.9 L153.6 531.3 L202.7 558.4 L242.6 570.0 L301.0 578.6 L517.2 578.6 L595.2 494.5 L608.7 476.7 L633.3 451.5 L634.5 447.2 L658.5 424.4 L662.2 415.2 L658.5 412.2 L323.7 411.5 L301.0 407.9 L282.6 400.5 L255.5 382.7 L229.7 354.4 L221.7 337.8 L217.4 321.9 L215.6 288.7 L219.3 261.7 L229.7 235.3 L240.8 219.3 L263.5 199.6 L271.5 197.2 L275.2 192.9 L317.6 180.0 L930.0 179.4 L1063.3 30.7 L1066.3 24.6 L1081.7 9.2 L1082.9 2.5 L1081.1 0.6 L316.3 0.6 L281.3 3.7 L230.3 16.0 L226.7 20.3 L213.1 22.7 L177.5 40.5 L173.8 45.5 L159.7 52.8 L134.5 72.5 L89.7 119.8 L87.2 126.5 L70.6 147.4 L69.4 153.6 L65.1 157.2 L52.8 181.8 L38.1 225.4 L30.7 277.0 L30.1 306.5 L33.2 343.4 Z"/></svg>',qc="#0a0a0b",Mv=Po.match(/ d="([^"]+)"/)[1],ss=Po.match(/viewBox="([^"]+)"/)[1];let Wl=0;const xs=n=>`<svg viewBox="${ss}" width="${n*ss.split(" ")[2]/ss.split(" ")[3]}" height="${n}" style="display:block;flex:none" aria-hidden="true"><defs><linearGradient id="sbg${++Wl}" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#f4f5f7"/><stop offset=".5" stop-color="#a9aeb5"/><stop offset="1" stop-color="#e9ebee"/></linearGradient></defs><path fill="url(#sbg${Wl})" fill-rule="evenodd" d="${Mv}"/></svg>`;function jc(n,e=[]){const t=new Lc;t.background=new Xe(0);const i=(a,o,c,l)=>{const u=new Pt(new si(a,o),new vr({color:new Xe(1,1,1).multiplyScalar(l),side:sn}));u.position.set(...c),u.lookAt(0,0,0),t.add(u)};i(12,2,[0,7,1],2.2),i(1,9,[-7,1,3.5],6),i(.6,9,[7,1,1],3),i(10,.6,[0,1.5,-7],2.5),i(16,2.2,[0,-.6,9],.38),i(9,3,[2,-1,9],.06),e.forEach(([a,o,c,l])=>i(a,o,c,l));const s=new io(n),r=s.fromScene(t,.03).texture;return s.dispose(),r}function Sv(n,e,t,i,s=new G,r=.78){const a=new xr(new si(60,60),{textureWidth:Math.round(e*.6),textureHeight:Math.round(t*.6),color:2763311,clipBias:.003});a.rotation.x=-Math.PI/2,a.position.set(s.x,i,s.z),n.add(a);const o=new Pt(new si(60,60),new yt({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new Xe(qc)},uDim:{value:r}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        varying vec2 vUv; uniform vec3 uColor; uniform float uDim;
        void main(){
          float d = length(vUv - 0.5) * 2.0;
          float a = mix(uDim, 1.0, smoothstep(0.02, 0.16, d));
          gl_FragColor = vec4(uColor, a);
        }`}));o.rotation.x=-Math.PI/2,o.position.set(s.x,i+.001,s.z),n.add(o)}const wv={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.55},uGrain:{value:.035}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime, uVignette, uGrain; varying vec2 vUv;
    float rand(vec2 co){ return fract(sin(dot(co, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 p = vUv - 0.5;
      float v = smoothstep(0.95, 0.25, length(p * vec2(1.0, 1.2)));
      c.rgb *= mix(1.0 - uVignette, 1.0, v);
      c.rgb += (rand(vUv * 1024.0 + fract(uTime)) - 0.5) * uGrain;
      gl_FragColor = c;
    }`};new Hc({color:13817306,metalness:1,roughness:.15,anisotropy:.45,clearcoat:.5,clearcoatRoughness:.18});const Ev=2.12,lr=new Hc({color:15790837,metalness:1,roughness:.3,anisotropy:.8,anisotropyRotation:Math.PI/4,clearcoat:.6,clearcoatRoughness:.12,envMapIntensity:1});function Tv(){const e=document.createElement("canvas");e.width=e.height=1024;const t=e.getContext("2d");t.fillStyle="#e6e6e6",t.fillRect(0,0,1024,1024);let i=7;const s=()=>(i=i*16807%2147483647)/2147483647;for(let a=2;a<1024;a+=1.5){const o=222+s()*33;t.strokeStyle=`rgb(${o},${o},${o})`,t.lineWidth=1+s()*1.5,t.beginPath(),t.arc(1024*.42,1024*.5,a,0,Math.PI*2),t.stroke()}const r=new Hd(e);return r.colorSpace=At,r.wrapS=r.wrapT=ir,r.repeat.set(1/1700,1/1700),r.offset.set(.5,.5),r.anisotropy=8,r}let qs=null;function Av(){if(qs)return qs;const n=new or().parse(Po),[,,e,t]=ss.split(" ").map(Number);return qs=n.paths.flatMap(i=>or.createShapes(i)).map(i=>{const s=i.getPoints().map(o=>new he(o.x-e/2,t/2-o.y)),r=new Li(s),a=s.reduce((o,c)=>o.add(c),new he).divideScalar(s.length);return{shape:r,c:a}}).sort((i,s)=>i.c.x+i.c.y*.01-(s.c.x+s.c.y*.01)),qs}function Rv(n){const e=n.attributes.position,t=n.attributes.normal,i=new G,s=new G,r=new G;for(let a=0;a<e.count;a+=3){i.fromBufferAttribute(e,a),s.fromBufferAttribute(e,a+1),r.fromBufferAttribute(e,a+2);const o=s.sub(i).cross(r.sub(i)).normalize();if(Math.abs(o.z)>.999)for(let c=0;c<3;c++)t.setXYZ(a+c,0,0,Math.sign(o.z))}t.needsUpdate=!0}function Cv(){const n=new Ji,[,,,e]=ss.split(" ").map(Number),t=Ev/e,i=1/t,s=Av().map(({shape:r,c:a})=>{let o=new Ao(r,{depth:.3*i,bevelEnabled:!0,bevelThickness:.035*i,bevelSize:.024*i,bevelSegments:5,curveSegments:1});o.translate(0,0,-.15*i),o=bv(o,Math.PI/6),Rv(o),o.scale(t,t,t),a.multiplyScalar(t);const c=new Pt(o,lr);return c.userData.c=a,n.add(c),c});return n.userData.pieces=s,n}const cr=n=>Math.min(1,Math.max(0,n)),ro=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Lv=n=>1+2.2*Math.pow(n-1,3)+1.2*Math.pow(n-1,2),Pv=[[-2.6,1.8,-2.2,.5],[-1.2,-2.4,1.6,-.6],[3.2,.6,-1.4,.8]];function Dv(n,e,t){if(n.userData.pieces.forEach((i,s)=>{const r=cr((e-.2-s*.22)/1.7),a=Lv(r),[o,c,l,u]=Pv[s];i.position.set(o*(1-a),c*(1-a),l*(1-a)),i.rotation.set(u*.6*(1-a),-u*(1-a),u*.3*(1-a))}),t){const s=-.9+ro(cr((e-2.4)/1.5))*1.5+Math.sin(Math.max(0,e-3.9)*.3)*.12;t.environmentRotation.y=s,lr.envMapRotation.y=s}}function Iv(n){lr.envMap=jc(n,[[6,4,[-3.5,3,8],.85],[4,3,[4,-2,8],.2]]),lr.map=Tv()}const Uv=typeof window<"u"&&window.SB_CONFIG||{},tn=(n,e,t)=>Uv[n]??(e||t),mt={BOOKING_URL:tn("BOOKING_URL",void 0,""),BOOKING_EMBED:tn("BOOKING_EMBED",null,!0),FORM_ENDPOINT:tn("FORM_ENDPOINT",void 0,""),FORM_MODE:tn("FORM_MODE",null,"auto"),CONTACT_EMAIL:tn("CONTACT_EMAIL",null,""),COMMUNITY_URL:tn("COMMUNITY_URL",void 0,""),SHOW_PROPOSED:tn("SHOW_PROPOSED",null,!1),FORM_PHONE:tn("FORM_PHONE",null,!1),PORTRAIT_URL:tn("PORTRAIT_URL",null,""),MOCKUP_TOOL_URL:tn("MOCKUP_TOOL_URL",void 0,"../index.html")},Nv="1.0.0",gt=(n,e=!1)=>({value:n,approved:e}),En=[{code:"CR",n:"01",id:"response",name:"Client Response",scope:"Lead capture, communication, CRM, booking and follow-up",job:"Answer, follow up and book every lead",problem:"Calls go to voicemail, texts sit unanswered and leads go cold before anyone follows up. Every missed inquiry is a job someone else books.",outcome:"Every call, text and form is answered in seconds and followed up until it books or closes. All of it is visible in one pipeline.",process:["Lead reaches out","Instant reply","Qualified","Booked","Followed up"],upgrades:"Extra phone lines or locations, bilingual receptionist, custom qualification flows"},{code:"GR",n:"02",id:"growth",name:"Growth",scope:"Advertising, lead generation, conversion and retention",job:"Create a steady flow of new demand",problem:"Work comes in waves. Referrals slow down, posting is inconsistent, and ad money disappears without a clear picture of what it brought back.",outcome:"Campaigns, landing pages and content that feed straight into Client Response, with reporting from ad to booked job to revenue.",process:["Campaign","Landing page","Inquiry","CRM","Report"],upgrades:"More ad platforms, more content volume, video production"},{code:"BB",n:"03",id:"build",name:"Brand & Build",scope:"Websites, branding, product design and digital experiences",job:"Look like the obvious choice",problem:"An outdated brand or a slow, confusing website makes good businesses look small. Visitors leave before they ever call.",outcome:"A clear brand and a fast, modern site that looks established and points every visitor to one next step, wired into Client Response from day one.",process:["Positioning","Structure","Design","Launch","Measure"],upgrades:"Extra pages, copywriting, photo and video shoots"},{code:"AO",n:"04",id:"ops",name:"AI & Operations",scope:"AI agents, workflows, dashboards and custom software",job:"Connect the tools and remove the busywork",problem:"Information lives in five apps, the team repeats the same manual steps every day, and the owner can’t see what is happening without asking.",outcome:"AI agents and automations that connect your tools and remove repeat work, plus a dashboard that shows the business at a glance.",process:["Map the process","Connect tools","Build the agent","Dashboard","SOPs"],upgrades:"More agents, more data sources, extra user seats"}],Yc=[{code:"CR-01",system:"CR",name:"AI receptionist",soldAs:"setup+managed",deliverables:"Answers calls and texts 24/7, qualifies, hands off hot leads",client:"Services, pricing rules, service area, FAQs",ongoing:"We tune scripts and review calls monthly"},{code:"CR-02",system:"CR",name:"Missed-call text back",soldAs:"setup+managed",deliverables:"Tracking number, instant text on every missed call",client:"Carrier or number access",ongoing:"We monitor delivery"},{code:"CR-03",system:"CR",name:"Follow-up sequences",soldAs:"setup+managed",deliverables:"Text and email follow-up until booked or closed, reminders, no-show recovery",client:"Approve tone and offers",ongoing:"We maintain and improve sequences"},{code:"CR-04",system:"CR",name:"Online booking",soldAs:"setup+managed",deliverables:"Calendar, booking rules, confirmations",client:"Calendar access, keeps availability current",ongoing:"We maintain the rules"},{code:"CR-05",system:"CR",name:"CRM and pipeline",soldAs:"setup+managed",deliverables:"Pipeline stages, lead records, owner alerts",client:"Marks jobs won, lost or completed",ongoing:"We maintain the pipeline and automations"},{code:"GR-01",system:"GR",name:"Meta ads management",soldAs:"managed",deliverables:"Campaign build, creative testing, weekly optimisation",client:"Ad account, ad budget, job photos",ongoing:"We run campaigns. Ad spend is billed to your own account"},{code:"GR-02",system:"GR",name:"Landing pages",soldAs:"setup+managed",deliverables:"Campaign pages wired into your CRM",client:"Offer, proof, approval",ongoing:"We host and test pages"},{code:"GR-03",system:"GR",name:"Social content",soldAs:"managed",deliverables:"A set number of posts a month",client:"Photos and video from jobs",ongoing:"We produce, you approve"},{code:"GR-04",system:"GR",name:"Reporting and attribution",soldAs:"managed",deliverables:"Tracking and a monthly report from lead to booked job to revenue",client:"Job outcomes in the CRM",ongoing:"We report and review monthly"},{code:"GR-05",system:"GR",name:"Retention",soldAs:"managed",deliverables:"Review requests, past-customer reactivation campaigns",client:"Customer list",ongoing:"We run campaigns"},{code:"BB-01",system:"BB",name:"Website",soldAs:"project",deliverables:"Strategy, design, build, launch, wired into Client Response",client:"Content, photos, one decision-maker",ongoing:"Optional care plan (BB-05)"},{code:"BB-02",system:"BB",name:"Brand kit",soldAs:"project",deliverables:"Logo, colour, type, templates, usage guide",client:"Story, references, feedback rounds",ongoing:"None"},{code:"BB-03",system:"BB",name:"Graphics and templates",soldAs:"project|add-on",deliverables:"Social, print and sales templates",client:"Brand assets",ongoing:"None"},{code:"BB-04",system:"BB",name:"3D mockups and motion",soldAs:"project",deliverables:"Device mockups, product shots, logo animation",client:"Screens, products, logo files",ongoing:"None"},{code:"BB-05",system:"BB",name:"Website care plan",soldAs:"managed",deliverables:"Hosting, updates, small edits, uptime checks",client:"Edit requests",ongoing:"We maintain the site"},{code:"AO-01",system:"AO",name:"Custom AI agent",soldAs:"setup+managed",deliverables:"One agent for one defined workflow",client:"A process walkthrough, tool access",ongoing:"We monitor and improve it"},{code:"AO-02",system:"AO",name:"Owner dashboard",soldAs:"setup+managed",deliverables:"KPIs from the CRM, ads and calls in one view",client:"Data access",ongoing:"We maintain data connections"},{code:"AO-03",system:"AO",name:"Integrations and automation",soldAs:"project",deliverables:"Connected tools, automated handoffs",client:"Tool access, admin contact",ongoing:"Optional monitoring"},{code:"AO-04",system:"AO",name:"SOPs and training",soldAs:"project",deliverables:"Documented processes, team walkthrough",client:"Time with the person who does the job",ongoing:"Optional updates"},{code:"AO-05",system:"AO",name:"Custom software",soldAs:"project",deliverables:"Portals, internal tools, client apps, scoped per build",client:"Requirements sign-off",ongoing:"Optional support retainer"}],$t=[{id:"capture",name:"Capture",was:"Basic",outcome:"Every lead answered, followed up and booked",services:["CR-01","CR-02","CR-03","CR-04","CR-05"],addOns:["GR-05","AO-01","AO-02","BB-05"],implementation:gt(1500),management:gt(1200),term:gt("3-month minimum"),limits:gt(null),performance:!1},{id:"pipeline",name:"Pipeline",was:"Growth",outcome:"A steady flow of new leads, booked automatically",services:["CR-01","CR-02","CR-03","CR-04","CR-05","GR-01","GR-02","GR-03","GR-04"],addOns:["GR-05","AO-01","AO-02","BB-05"],implementation:gt(2500),management:gt(2e3),term:gt("3-month minimum"),limits:gt(null),performance:!0,featured:!0},{id:"command",name:"Command",was:"Full",outcome:"The whole business connected and visible in one dashboard",services:["CR-01","CR-02","CR-03","CR-04","CR-05","GR-01","GR-02","GR-03","GR-04","GR-05","AO-01","AO-02"],addOns:["BB-05","AO-03"],implementation:gt(4500),management:gt(3e3),term:gt("Month-to-month"),limits:gt(null),performance:!0}],Ov=[{code:"BB-01",name:"Website",note:"Pages, copy, integrations",from:gt(null)},{code:"BB-02",name:"Brand kit",note:"Logo, colour, type, templates",from:gt(null)},{code:"BB-03",name:"Graphics and templates",note:"Social, print, sales",from:gt(null)},{code:"BB-04",name:"3D mockups and motion",note:"Scenes, product shots, logo reveals",from:gt(null)},{code:"AO-01",name:"Custom AI agent",note:"One workflow, tools connected",from:gt(null)},{code:"AO-03",name:"Integrations and automation",note:"Tools and flows connected",from:gt(null)},{code:"AO-05",name:"Custom software",note:"Portals, internal tools, apps",from:gt(null)}],Fv=[{step:"Fit call",note:"Problem, budget range, decision-maker"},{step:"Scoping",note:"Larger builds get a paid session, credited to the project"},{step:"Fixed quote",note:"Codes, deliverables, revision rounds, timeline"},{step:"Deposit",note:"50% to start, 50% at launch"},{step:"Build",note:"Review checkpoints agreed up front"},{step:"Launch and handoff",note:"Walkthrough, then the option to keep it running on Capture"}],$l={summary:"On Pipeline and Command, swap the monthly fee for 10% of each new job we bring in, or a fee that matches your ad spend. You must be running marketing with us, and only completed, paid jobs count.",rules:[["Who it’s for","Pipeline or Command, with System-Based running your campaigns above a minimum monthly ad spend"],["Tracking","Leads come in through our tracking numbers, forms or booking. Other channels don’t count"],["Implementation","Charged in full"],["Monthly floor","A reduced fee that covers tools and phone costs, plus the performance fee"],["Choice","10% per qualifying job, or a fee matching monthly ad spend. Switchable at the end of the minimum term"],["What counts","A new customer who first contacted you through our channels, booked, and whose job was completed and invoiced"],["Attribution window","First contact within 30 days before the booking"],["Excluded","Existing customers, referrals, repeat work, channels we don’t run"],["Commission basis","10% of collected revenue on the first invoice, not quoted or booked value"],["Cancellations","Cancelled and no-show jobs aren’t billable. Refunds within 30 days are credited back"],["Reporting","You mark each job’s outcome and invoice in the CRM within 14 days"]]},zt=n=>Yc.find(e=>e.code===n),Do=n=>En.find(e=>e.code===n),Kc=n=>Yc.filter(e=>e.system===n);function Zc(n){const e=new Set(n);if(!e.size)return null;const t=[...e].filter(l=>zt(l).soldAs!=="project"),i=[...e].filter(l=>zt(l).soldAs==="project");let s=null;for(const l of $t){const u=t.filter(m=>l.services.includes(m)).length,d=l.services.filter(m=>!e.has(m)).length,f=u*10-d;u&&(!s||f>s.score)&&(s={pkg:l,score:f,covered:u})}const r=s?.pkg??null,a=r?t.filter(l=>!r.services.includes(l)):t,o=r?r.services.filter(l=>!e.has(l)):[],c=!r||a.length>2;return{pkg:r,addOns:a,projects:i,unused:o,custom:c}}const Jc={CR:"Respond to customers, qualify inquiries, track conversations and keep follow-up moving.",GR:"Create new demand and see which campaigns bring in real opportunities.",BB:"Build the identity, website and digital experience customers trust.",AO:"Connect tools, reduce busywork and give your team a clearer view of the business."},Qc={capture:"For when inquiries and follow-ups are falling through the cracks.",pipeline:"For when you need more demand, and a way to convert and track it.",command:"For when you want connected visibility, agents and coordination across the operation."},kv=[{q:"What’s the difference between a system and a package?",a:"The four systems are what we do: Client Response, Growth, Brand & Build, and AI & Operations. Packages (Capture, Pipeline, Command) are ready-made bundles of services from those systems. If none fits, we scope a custom proposal from the same services."},{q:"What am I paying for?",a:"Usually two parts. Implementation is a one-time fee to build and set up your system. Management is a monthly fee to run, monitor and improve it. Anything outside the agreed scope is quoted before it starts, and ad spend is paid from your own ad account. Exact figures are confirmed after a short scoping call."},{q:"Do I need all four systems?",a:"No. Most businesses start where work is slipping, often answering and following up on inquiries, and add more only when it makes sense. A website or brand project can also stand on its own."},{q:"Is the walkthrough on this page real?",a:"It’s an illustrative example with fictional businesses and numbers, built to show how the pieces connect. Real projects are in the Work section, and we only publish client results with their approval."},{q:"Can you work with the tools I already use?",a:"Often, yes. On the first call we look at your phone, calendar, CRM and website, then tell you what connects, what we’d replace and why. We confirm integrations during scoping rather than promising them up front."},{q:"What happens after I send my scope?",a:"We read what you shared and reply personally with a recommendation and the next step, usually a short fit call. Nothing is built or billed until you agree to a written scope."},{q:"Can I see work you’ve actually built?",a:"Yes. Every site under Live right now is a real business and a live site. Open it right on this page, on desktop or phone, or visit it directly. The studio log lists what shipped and when."},{q:"Who will I be working with?",a:"Luke, directly, from the first call through launch. Behind him, each part of the work has an owner: vision, design, integration and growth. You always know who answers for what."}],Bv=""+new URL("hero-Dm8ubQaK.jpg",import.meta.url).href,eu=""+new URL("avatar-DCwWO_Wx.jpg",import.meta.url).href,zv=""+new URL("community-4ahijgiB.jpg",import.meta.url).href,Hv=""+new URL("banner-Czc4Ndv6.jpg",import.meta.url).href,Vv=""+new URL("story-DyAi8OBV.jpg",import.meta.url).href,Gv=""+new URL("sections-L3fdrJTW.jpg",import.meta.url).href,Wv=""+new URL("pricing-BubkckJu.jpg",import.meta.url).href,$v=""+new URL("mockup-tool-DejxXZm0.jpg",import.meta.url).href,Xv=""+new URL("logo-reveal-DJRQPl5i.mp4",import.meta.url).href,qv=[{published:!0,title:"System-Based 3D identity",client:"System-Based",type:"brand",status:"live",summary:"A chrome SB monogram, a cinematic logo reveal and a full asset kit.",about:"We traced the SB monogram to vector, extruded it into spun silver and built a studio that renders every brand asset from the same 3D scene: website hero, social posts, stories, banners and the logo reveal.",built:["3D SB logo in three interlocking pieces","Cinematic logo reveal for reels and the website hero","Website, community and social asset kit","A brand system covering colour, type and motion rules"],systems:["BB"],problem:"A new company with a strong name and a 2D logo, but no visual system to carry it across a website, social and sales material.",solution:["BB-02","BB-04"],technology:["Three.js","Vector tracing","Vite","Playwright + FFmpeg rendering"],process:["Traced the master SB artwork to a vector","Extruded it into three interlocking 3D pieces","Built a studio that renders every asset from one scene","Exported stills, the logo reveal and the website hero"],results:[],observed:"One brand system now drives the website hero, social assets and the logo reveal, all from the same 3D scene.",approved:!0,clientCase:!1,links:[],media:[{video:Xv,poster:eu},{img:Bv},{img:zv},{img:Vv},{img:Hv}]},{published:!0,title:"3D device mockup studio",client:"In-house tool",type:"ai",status:"demo",summary:"Drop in a screen recording and get a cinematic 3D phone video.",about:"A browser tool that puts any screen recording onto a 3D phone, with studio lighting, camera moves and video export. We use it to turn client websites, booking flows and AI receptionist demos into marketing videos.",built:["Real-time 3D phone with your video on screen","Lighting, camera and background controls","One-click System-Based black and silver look","Video recording in the browser"],systems:["BB","AO"],problem:"Turning screen recordings of websites and booking flows into marketing video took hours in editing tools.",solution:["BB-04","AO-05"],technology:["Vue","Three.js","MediaRecorder"],process:["Load a 3D phone model","Map the recording onto its screen","Add lighting, camera and export controls"],results:[],observed:"A screen recording becomes a lit, moving 3D phone video in minutes instead of hours.",approved:!0,clientCase:!1,links:[{label:"Open the tool",url:mt.MOCKUP_TOOL_URL}],media:[{img:$v}]},{published:!1,title:"Services & pricing graphics",client:"System-Based",type:"brand",status:"live",summary:"The four systems and three packages as chrome 3D graphics.",about:"The system diagram and package stack used across the site and in sales decks. Each block is a system, and packages are stacks of them, so you can see what each one adds.",built:["Four-system diagram","Pricing stack graphic","Matching social versions"],systems:["BB"],solution:["BB-03","BB-04"],approved:!0,links:[],media:[{img:Gv},{img:Wv}]},{published:!0,title:"AI receptionist demo line",client:"Live demo",type:"demo",status:"soon",summary:"Call or text a real number and see how it answers, qualifies and books.",about:"A public demo of the Client Response System. Call or text the number and the AI receptionist answers like it would for your business, then books a test appointment.",built:["AI receptionist on a live phone number","Missed-call text back","Booking into a demo calendar"],systems:["CR"],solution:["CR-01","CR-02","CR-04"],approved:!0,links:[],media:[]},{published:!1,title:"Veterans Funeral Care",client:"Veterans Funeral Care",type:"site",status:"live",summary:"",about:"",built:[],systems:[],problem:"",solution:[],technology:[],process:[],results:[],approved:!1,links:[{label:"Visit site",url:""}],media:[]},{published:!1,title:"Wreck & Refine",client:"Wreck & Refine",type:"site",status:"live",summary:"",about:"",built:[],systems:[],problem:"",solution:[],technology:[],process:[],results:[],approved:!1,links:[{label:"Visit site",url:""}],media:[]},{published:!1,title:"Salvatore’s",client:"Salvatore’s",type:"site",status:"live",summary:"",about:"",built:[],systems:[],problem:"",solution:[],technology:[],process:[],results:[],approved:!1,links:[{label:"Visit site",url:""}],media:[]}],de=(n,e=document)=>e.querySelector(n),it=(n,e=document)=>[...e.querySelectorAll(n)],$=(n="")=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Ei(n){if(!n||!String(n).trim())return"";try{const e=new URL(String(n||""),location.href);return e.protocol==="https:"||e.protocol==="http:"?e.href:""}catch{return""}}const St=matchMedia("(prefers-reduced-motion: reduce)").matches,jv=matchMedia("(hover: hover) and (pointer: fine)").matches,Yv=n=>({get(e){try{return window[n].getItem(e)}catch{return null}},set(e,t){try{window[n].setItem(e,t)}catch{}}}),yr=Yv("sessionStorage"),ri=(n,e="start")=>document.getElementById(n)?.scrollIntoView({behavior:St?"auto":"smooth",block:e}),Xl=()=>(crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2)).slice(0,36),Kv=""+new URL("divine-logo-BrSPT9Op.webp",import.meta.url).href,Zv=""+new URL("wreck-wordmark-ByQ5nVxs.webp",import.meta.url).href,Jv=""+new URL("wreck-emblem-CDDHJJCb.webp",import.meta.url).href,Qv=""+new URL("veterans-logo-YYCe4wRW.webp",import.meta.url).href,e0=""+new URL("cayena-mark-C7YsI1QL.webp",import.meta.url).href,t0=""+new URL("divine-d0-B67-zVEG.webp",import.meta.url).href,n0=""+new URL("divine-d1-BrbtMIo8.webp",import.meta.url).href,i0=""+new URL("divine-d2-BU-w49dA.webp",import.meta.url).href,s0=""+new URL("divine-d3-qiLr94ds.webp",import.meta.url).href,r0=""+new URL("divine-m0-CQCw9csa.webp",import.meta.url).href,a0=""+new URL("divine-m1-C8xNECTn.webp",import.meta.url).href,o0=""+new URL("wreck-d0-Cqps2PUd.webp",import.meta.url).href,l0=""+new URL("wreck-d1-BAA5HfCj.webp",import.meta.url).href,c0=""+new URL("wreck-d2-Cy4Qf1u_.webp",import.meta.url).href,u0=""+new URL("wreck-d3-D4yAf2pR.webp",import.meta.url).href,d0=""+new URL("wreck-m0-BGEhugVU.webp",import.meta.url).href,h0=""+new URL("wreck-m1-B-L_KI8o.webp",import.meta.url).href,f0=""+new URL("veterans-d0-DWbOsBWS.webp",import.meta.url).href,p0=""+new URL("veterans-d1-CUs15acC.webp",import.meta.url).href,m0=""+new URL("veterans-d2-DT0U_Z7I.webp",import.meta.url).href,g0=""+new URL("veterans-d3-mD_GXned.webp",import.meta.url).href,v0=""+new URL("veterans-m0-FbhpnP0T.webp",import.meta.url).href,_0=""+new URL("veterans-m1-S9HzKRSH.webp",import.meta.url).href,x0=""+new URL("cayena-d0-B8bp19D6.webp",import.meta.url).href,y0=""+new URL("cayena-d1-Dgllpaui.webp",import.meta.url).href,b0=""+new URL("cayena-d2-D91ueNmT.webp",import.meta.url).href,M0=""+new URL("cayena-d3-Cf-4FmtF.webp",import.meta.url).href,S0=""+new URL("cayena-m0-Dk6_isGp.webp",import.meta.url).href,w0=""+new URL("cayena-m1-BOb_U87_.webp",import.meta.url).href,E0=""+new URL("roc-logo-BhxeZJY2.webp",import.meta.url).href,T0=""+new URL("roc-d0-C4OF4iXl.webp",import.meta.url).href,A0=""+new URL("roc-d1-BVpEzzly.webp",import.meta.url).href,R0=""+new URL("roc-d2-BPDgWQ_v.webp",import.meta.url).href,C0=""+new URL("roc-d3-D_DZqgd_.webp",import.meta.url).href,L0=""+new URL("roc-a0-CJtNyfJS.webp",import.meta.url).href,P0=""+new URL("roc-a1-CnJVO1Nk.webp",import.meta.url).href,D0=""+new URL("roc-a2-BNvJtiRP.webp",import.meta.url).href,I0=""+new URL("roc-a3-CigTyxoi.webp",import.meta.url).href,U0=""+new URL("roc-m0-DjiCheQF.webp",import.meta.url).href,N0=""+new URL("roc-m1-dgvWeHX9.webp",import.meta.url).href,O0=""+new URL("roc-monument-designer-BUx5V2kB.html",import.meta.url).href,F0=""+new URL("guestnest-logo-J-AI07VL.webp",import.meta.url).href,k0=""+new URL("guestnest-d0-LMc5uZwP.webp",import.meta.url).href,B0=""+new URL("guestnest-d1-DLDr-NV4.webp",import.meta.url).href,z0=""+new URL("guestnest-d2-CmetfcVf.webp",import.meta.url).href,H0=""+new URL("guestnest-d3-DvitkIqH.webp",import.meta.url).href,V0=""+new URL("guestnest-m0-Cntidv9v.webp",import.meta.url).href,G0=""+new URL("guestnest-m1-DfSMMQjx.webp",import.meta.url).href,W0=""+new URL("spartan-logo-K3pLMU0L.webp",import.meta.url).href,$0=""+new URL("literally-logo-CIOHP5ei.webp",import.meta.url).href,X0=""+new URL("veterans-website-Cr3uQCv8.html",import.meta.url).href,q0=""+new URL("lico-launch-lab-DSHar62a.html",import.meta.url).href,j0=""+new URL("spartan-d-DFjwRpmU.mp4",import.meta.url).href,Y0=""+new URL("spartan-m-DfIlO2TL.mp4",import.meta.url).href,K0=""+new URL("spartan-d-D4XNVNSf.webp",import.meta.url).href,Z0=""+new URL("spartan-m-D6xM5Gyr.webp",import.meta.url).href,J0=""+new URL("divine-d-C8XlA_l8.mp4",import.meta.url).href,Q0=""+new URL("divine-m-DMJv_vij.mp4",import.meta.url).href,e_=""+new URL("divine-d-C7zzthLp.webp",import.meta.url).href,t_=""+new URL("divine-m-OA9OG48l.webp",import.meta.url).href,n_=""+new URL("wreck-d-CgGn8bcn.mp4",import.meta.url).href,i_=""+new URL("wreck-m-CZ_UyTaA.mp4",import.meta.url).href,s_=""+new URL("wreck-d-iSdK0ZDc.webp",import.meta.url).href,r_=""+new URL("wreck-m-DShLkCkc.webp",import.meta.url).href,a_=""+new URL("literally-d-Dv7wne71.mp4",import.meta.url).href,o_=""+new URL("literally-m-DXEn3NPx.mp4",import.meta.url).href,l_=""+new URL("literally-d-DOx1OeeK.webp",import.meta.url).href,c_=""+new URL("literally-m-DXNbbD6E.webp",import.meta.url).href,u_=""+new URL("faith-d-BlVbkh67.mp4",import.meta.url).href,d_=""+new URL("faith-m-Do2m7t_N.mp4",import.meta.url).href,h_=""+new URL("faith-d-Bwk6Yp5O.webp",import.meta.url).href,f_=""+new URL("faith-m-BiDfUhV0.webp",import.meta.url).href,p_=""+new URL("cayena-d-BZfau3F_.mp4",import.meta.url).href,m_=""+new URL("cayena-m-rqBzSEqd.mp4",import.meta.url).href,g_=""+new URL("cayena-d-jlm2AwTr.webp",import.meta.url).href,v_=""+new URL("cayena-m-h971_3YB.webp",import.meta.url).href,__=""+new URL("guestnest-d-6uFA2RVj.mp4",import.meta.url).href,x_=""+new URL("guestnest-m-CR8H3mLh.mp4",import.meta.url).href,y_=""+new URL("guestnest-d-ATTSYpNl.webp",import.meta.url).href,b_=""+new URL("guestnest-m-DjciRBO5.webp",import.meta.url).href,jn=(n,e,t,i)=>({d:n,m:e,dPoster:t,mPoster:i}),tu=[{id:"spartan",published:!0,featured:!0,stage:"built",status:"Live",name:"Spartan Mobile Detailing",place:"Gainesville, FL",industry:"Mobile detailing: cars, RVs, boats & aircraft",summary:"A 33-page website built around a cinematic film of real Spartan jobs, with a quote form that saves the lead the moment they give their details.",built:["Home film of real Spartan jobs that resolves into the logo and a quote form","33 pages: 11 services, 15 city pages and the hubs around them","Quote forms that save the lead at step one, then finish the quote","Vehicle picker: cars, RVs, boats, aircraft and fleet each get their own path","Local SEO on every page: titles, schema, map and Google reviews"],systems:["BB","CR"],theme:{bg:"#05080d",ink:"#eef4fa",accent:"#1ea7ff",light:!1},logo:{src:W0},url:"https://spartandetailingfl.com/",walk:jn(j0,Y0,K0,Z0),teams:["design","integration"],links:[{label:"Visit the live site",url:"https://spartandetailingfl.com/"}],scenario:"response"},{id:"divine",published:!0,stage:"built",status:"Live",name:"Divine Detailing",place:"Stuart, FL",industry:"Mobile yacht & luxury auto detailing",summary:"An estimate-first website, AI responses and Meta ads, all feeding one pipeline the owner can see.",built:["Brand and estimate-first website","Intake that turns every request into a customer record","AI processes: a custom response to each inquiry","Meta ad campaigns and content","Owner notifications when anything changes"],systems:["CR","GR","BB","AO"],theme:{bg:"#07090c",ink:"#eef0f3",accent:"#d4932a",light:!1},logo:{src:Kv},views:[{img:t0,cap:"The first screen sells the result and asks for the estimate"},{img:n0,cap:"Services, each with its own path to a quote"},{img:i0,cap:"Intake: the boat, the location and the job, in one short form"},{img:s0,cap:"Real before-and-after work, no stock photos"}],phone:[{img:r0,cap:"Every service, one tap from a quote"},{img:a0,cap:"Owner-led, and the site says so"}],results:{title:"Meta ads",period:"Oct 20 – Nov 20, 2026",source:"Divine Detailing ad account, GoHighLevel Ad Manager",kpis:[{label:"Impressions",value:29120,format:"k"},{label:"Clicks",value:685},{label:"Facebook leads",value:26},{label:"Cost per lead",value:35.8,format:"usd"},{label:"Avg. cost per click",value:1.36,format:"usd"}],series:[{label:"Impressions",points:[6200,6700,5900,7200,3120]},{label:"Clicks",points:[182,144,151,127,81]},{label:"Leads",points:[7,6,5,3,5]}]},url:"https://divinedetailingestimate.com/",walk:jn(J0,Q0,e_,t_),teams:["design","integration","growth"],featured:!0,links:[{label:"Visit the live site",url:"https://divinedetailingestimate.com/"}],scenario:"response"},{id:"wreck",published:!0,stage:"built",status:"Live",name:"Wreck & Refine",place:"Rochester, NY",industry:"Landscaping, cleanups & snow removal",summary:"A website that books estimates, answers every lead and keeps the jobs, customers and seasons organised.",built:["Website with an estimate request built in","Lead response the moment a request comes in","Custom notifications for the owner and crew","Customer database","Operations: seasonal services and snow-route sign-ups"],systems:["CR","BB","AO"],theme:{bg:"#0a0b0a",ink:"#f2f2ee",accent:"#5fd03f",light:!1},emblem:{src:Jv},logo:{src:Zv,wide:!0},views:[{img:o0,cap:"A bold first screen with the estimate one tap away"},{img:l0,cap:"Wrecked, then refined: real before-and-after projects"},{img:c0,cap:"Every service, including the winter snow route"},{img:u0,cap:"Straight answers that pre-qualify the job"}],phone:[{img:d0,cap:"Built for the phone first"},{img:h0,cap:"Before and after, swipe by swipe"}],url:"https://wreckandrefinelandscaping.com/",walk:jn(n_,i_,s_,r_),teams:["design","integration"],links:[{label:"Visit the live site",url:"https://wreckandrefinelandscaping.com/estimate"}],scenario:"ops"},{id:"literally",published:!0,stage:"built",status:"Live",name:"Literally Painting",place:"Melbourne & Palm Bay, FL",industry:"Interior & exterior painting",summary:"A painting website that puts the estimate form on the first screen and lets real before-and-after interiors do the selling.",built:["Website with the estimate form on the first screen","Drag-to-compare before-and-after projects","Estimate requests straight into GoHighLevel"],systems:["BB","CR"],theme:{bg:"#04050b",ink:"#eef0ff",accent:"#6b5cff",light:!1},logo:{src:$0},url:"https://literallypainting.com/",walk:jn(a_,o_,l_,c_),teams:["design","integration"],links:[{label:"Visit the live site",url:"https://literallypainting.com/"}],scenario:"response"},{id:"veterans",published:!0,stage:"built",status:"Live",name:"Veterans Funeral Care",place:"Clearwater, FL",industry:"Funeral home & cremation",summary:"A calm, respectful website with published prices, a guided intake and the integrations behind it.",built:["Website design","Guided intake: three questions to the right next step","Published pricing families can read on their own","Integrations behind the intake"],systems:["CR","BB"],theme:{bg:"#ffffff",ink:"#0e2b58",accent:"#c8102e",light:!0},logo:{src:Qv,wide:!0},views:[{img:f0,cap:"Veterans at the heart of the first screen"},{img:p0,cap:"Clear, published prices for every plan"},{img:m0,cap:"Intake: three questions to the right next step"},{img:g0,cap:"Plan ahead, without pressure"}],phone:[{img:v0,cap:"Calm and readable on any phone"},{img:_0,cap:"Military honors, explained plainly"}],demo:{title:"Veterans Funeral Care website",src:X0,note:"The full website, running here as a working copy."},teams:["design","integration"],links:[],scenario:"brand"},{id:"roc",published:!0,stage:"built",status:"Website + software",name:"ROC Memorials & Monuments",place:"Hilton, NY",industry:"Custom monuments & memorials",summary:"A full website and a monument designer: families design the stone themselves, and ROC gets a production-ready proof.",built:["Full website: memorial types, design collection, granite and artwork libraries","Cemetery check: the rules for each cemetery before anyone designs","ROC Monument Designer: shape, granite, size, lettering, art and the back of the stone","Proof PDF and design summary, built for the production handoff","Staff view: production checks, supplier sheets and work-order routing","Ready to send each design into the GoHighLevel pipeline as a deal"],systems:["BB","CR","AO"],theme:{bg:"#f5f2ee",ink:"#231f20",accent:"#2f5d46",light:!0},logo:{src:E0,wide:!0},views:[{img:T0,cap:"Made to remember someone, at the Hilton showroom"},{img:A0,cap:"Every kind of memorial, with real ROC work"},{img:R0,cap:"The details are what make it theirs"},{img:C0,cap:"Cemetery check before anyone falls in love with a stone"}],app:{label:"Designer",host:"ROC Monument Designer",views:[{img:L0,cap:"Start from a design or the kind of memorial"},{img:P0,cap:"Real granite colours, rendered on the stone"},{img:D0,cap:"Names, dates and lettering, laid out live"},{img:I0,cap:"Review: production checks and a sample estimate"}]},phone:[{img:U0,cap:"Call, design or visit, from any phone"},{img:N0,cap:"The designer works on a phone too"}],demo:{title:"ROC Monument Designer",src:O0,note:"A working copy. Nothing you enter is sent to ROC or saved."},teams:["design","integration"],links:[],scenario:"brand"},{id:"guestnest",published:!0,stage:"built",status:"Live",name:"My Guest Nest",place:"Florida's Treasure Coast",industry:"Concierge · Co-host · Home watch",summary:"A new brand and website for a local concierge, co-hosting and home-watch company, with a path for owners and one for guests.",built:["Brand and logo","Website with separate paths for property owners and vacation guests","Co-hosting, home watch and concierge, each with a clear next step","Concierge setups guests can choose before they arrive","Service-area check before an owner signs up"],systems:["BB","CR"],theme:{bg:"#ffffff",ink:"#12304d",accent:"#c9a35a",light:!0},logo:{src:F0},views:[{img:k0,cap:"A trusted local hand, with a home-watch report up front"},{img:B0,cap:"Owners and guests each get their own path"},{img:z0,cap:"Co-hosting, home watch and concierge, explained simply"},{img:H0,cap:"Concierge setups guests can pick before they arrive"}],phone:[{img:V0,cap:"Built for owners checking in from anywhere"},{img:G0,cap:"Photos and updates with every visit"}],url:"https://machoneautomotive.us/",walk:jn(__,x_,y_,b_),teams:["vision","design"],links:[{label:"Visit the live site",url:"https://machoneautomotive.us/"}],scenario:"brand"},{id:"cayena",published:!0,stage:"built",status:"Live · opening soon",name:"Cayena Food Garden",place:"Eau Gallie Arts District, Melbourne, FL",industry:"Restaurant",summary:"A restaurant opening in the Eau Gallie Arts District: the brand, the coming-soon site and the reservations behind it.",built:["Brand and logo","Coming-soon website that builds the guest list","Reservations and guest intake","Business operations, ready for opening day"],systems:["BB","CR","AO"],theme:{bg:"#0d0b08",ink:"#f6efe2",accent:"#d8b45a",light:!1},logo:{src:e0,mask:!0},views:[{img:x0,cap:"A new table is coming to Eau Gallie"},{img:y0,cap:"Built for the district and the people in it"},{img:b0,cap:"Guest intake: what would bring you in?"},{img:M0,cap:"Cayena is taking root"}],phone:[{img:S0,cap:"The same experience on a phone"},{img:w0,cap:"Get your seat: the guest list in a few taps"}],url:"https://www.cayenafoodgarden.com/home",walk:jn(p_,m_,g_,v_),teams:["vision","design","integration"],links:[{label:"Visit the live site",url:"https://www.cayenafoodgarden.com/home"}],scenario:"brand"},{id:"faith",published:!0,stage:"built",status:"Live · Drop 01",name:"Faith Found",place:"",industry:"Faith apparel brand",summary:"A faith apparel brand taken from product to launch: the pieces, the brand, the store and the countdown to the first drop.",built:["Product development on the real pieces","Brand: Mind · Body · Spirit","Store and drop countdown","Early-access list and the operations behind the drop"],systems:["BB","CR","AO"],theme:{bg:"#0e0c10",ink:"#f3eee6",accent:"#c9a56a",light:!1},wordmark:{top:"Faith Found",sub:"Mind · Body · Spirit"},url:"https://faithfound.us/",walk:jn(u_,d_,h_,f_),teams:["vision","design","integration"],links:[{label:"Visit the live site",url:"https://faithfound.us/"}]},{id:"lico",published:!0,stage:"building",status:"Launch Lab · Drop 001",name:"Lock In or Clock Out",place:"",industry:"Training apparel brand",summary:"A training-wear brand in its launch lab: the customer route, the shirt, a test store, the numbers that decide each step and a dated plan to open Drop 001.",built:["Brand rule and three brand directions","60 shirt concepts on mockups","Test store to click through before any inventory","Launch numbers and a dated plan for Drop 001"],systems:["BB","AO"],theme:{bg:"#0b0b0a",ink:"#f1ede4",accent:"#e8672a",light:!1},wordmark:{top:"Lock In or Clock Out",sub:"Launch Lab"},demo:{title:"LICO Launch Lab",src:q0,note:"The working plan for Drop 001. Names, prices and dates are working assumptions."},teams:["vision","design"],links:[]},{id:"hunters",published:!1,stage:"building",status:"Live build",name:"Hunters Marine Detailing",place:"",industry:"Marine detailing",summary:"A live build: follow the pitch as it is designed, from first concept to launch.",built:["Pitch concept","Website preview"],systems:["BB"],theme:{bg:"#06101a",ink:"#eef3f7",accent:"#4fb0d8",light:!1},wordmark:{top:"Hunters Marine",sub:"Live build"},links:[]}],ts=tu.filter(n=>n.published),Ti=n=>tu.find(e=>e.id===n),nu="sb-scope-v2",M_=()=>({selectedProblemId:null,scenarioId:"response",recommendedSystem:null,recommendedPackageId:null,acceptedPackageId:null,selectedServiceIds:[],selectedProjectIds:[],customScope:!1,currentStoryBeat:0,communityInterest:!1,communityEntryPoint:null,journeySource:null});let Nn=M_();try{const n=JSON.parse(yr.get(nu)||"null");n&&typeof n=="object"&&(Nn={...Nn,...n})}catch{}const ao=new Set,Ht=()=>Nn;function Sn(n){Nn={...Nn,...n};const e={...Nn};delete e.currentStoryBeat,yr.set(nu,JSON.stringify(e)),ao.forEach(t=>t(Nn))}const br=n=>(ao.add(n),()=>ao.delete(n));function iu(n){const e=new Set(Nn.selectedServiceIds);return e.has(n)?e.delete(n):e.add(n),Sn({selectedServiceIds:[...e]}),e.has(n)}const ur=new Set;function ft(n,e={},{once:t=!1}={}){const i=n+JSON.stringify(e);if(!(t&&ur.has(i))){ur.add(i);try{window.dataLayer?.push({event:n,...e}),window.gtag?.("event",n,e),window.fbq?.("trackCustom",n,e)}catch{}}}function S_(n){if(!ur.has("lead:"+n)){ur.add("lead:"+n);try{window.fbq?.("track","Lead"),window.gtag?.("event","generate_lead")}catch{}}}const dr=[{id:"vision",name:"Vision Enhancing Team",short:"Vision",line:"Sharpens the idea before anything gets built.",body:"Brand, offer and launch plan, plus the numbers that decide each step. Every project starts here, so the build answers the right question.",owns:["Brand direction","Launch plans","Offers & positioning","Product development"]},{id:"design",name:"Design Team",short:"Design",line:"Makes the business look like the obvious choice.",body:"Websites, cinematic films and mobile-first pages built from the client’s real work. No stock photos, and every page has one job.",owns:["Websites","Cinematic films","Mobile-first pages","Brand assets"]},{id:"integration",name:"Integration Team",short:"Integration",line:"Connects every piece so nothing slips.",body:"GoHighLevel, forms, AI replies, notifications, pipelines and custom software. A lead goes from the first click to a booked job without anyone copying it by hand.",owns:["CRM & pipelines","Automations","AI responses","Custom software"]},{id:"growth",name:"Growth Team",short:"Growth",line:"Puts the system in front of the right people.",body:"Meta ads, content and reporting read straight from the client’s own accounts, so every number on this page has a source.",owns:["Meta ads","Content","Reporting"]}],ql=[{date:"2026-12-18",client:"sb",team:"integration",kind:"project",text:"System-Based inquiry form made SMS-compliant: one opt-in per page, chat widget loaded once."},{date:"2026-12-16",client:"spartan",team:"integration",kind:"project",text:"Quote forms read the GoHighLevel webhook at send time, so every lead lands."},{date:"2026-12-16",client:"spartan",team:"design",kind:"project",text:"New home film opens on a real job, with boat and aircraft video cards."},{date:"2026-12-16",client:"wreck",team:"design",kind:"project",text:"Home film rebuilt from the owner’s own job clips: tree work, stump pull, power washing, concrete."},{date:"2026-12-16",client:"wreck",team:"integration",kind:"project",text:"Search setup on every page: titles, descriptions, share images and schema."},{date:"2026-12-14",client:"spartan",team:"design",kind:"project",text:"Commercial & equipment page and new job photos, each used once across the site."},{date:"2026-12-12",client:"spartan",team:"design",kind:"project",text:"33-page website launched: 11 services, 15 city pages, reviews, gallery and quote."},{date:"2026-12-11",client:"wreck",team:"design",kind:"project",text:"Real job photos at full quality, grouped by service, and a captioned video sales letter."},{date:"2026-12-10",client:"wreck",team:"design",kind:"project",text:"Site redesign: before-and-after hero film, six service pages, projects and estimate."},{date:"2026-11-23",client:"faith",team:"design",kind:"project",text:"3D product system and a cinematic home for the store."},{date:"2026-11-22",client:"faith",team:"vision",kind:"project",text:"Store rebuilt on the real product photos."},{date:"2026-11-20",client:"divine",team:"growth",kind:"service",text:"Meta ads, Oct 20 – Nov 20: 26 Facebook leads at $35.80 each, from the Divine ad account."},{date:"2026-11-21",client:"roc",team:"integration",kind:"project",text:"ROC Monument Designer opened as a working demo: families design the stone, ROC gets a production-ready proof."}].sort((n,e)=>n.date<e.date?1:n.date>e.date?-1:0),w_=n=>En.find(e=>e.code===n)?.name||n,bi=n=>`--c-bg:${n.theme.bg};--c-ink:${n.theme.ink};--c-accent:${n.theme.accent}`,Ki=n=>!!(n.views&&n.views.length),Zi=n=>{try{return new URL(n).host.replace(/^www\./,"")}catch{return""}};function Yn(n,{big:e=!1}={}){if(n.logo?.mask)return`<span class="lg lg-mask${e?" big":""}" role="img" aria-label="${$(n.name)} logo" style="--lg:url('${n.logo.src}')"></span>`;if(n.logo)return`<span class="lg${n.logo.wide?" wide":""}${e?" big":""}${n.theme.light?" on-light":""}" style="--lg:url('${n.logo.src}')"><img src="${n.logo.src}" alt="${$(n.name)} logo" decoding="async" /></span>`;const t=n.wordmark||{top:n.name,sub:""};return`<span class="lg lg-word${e?" big":""}" role="img" aria-label="${$(n.name)}"><b>${$(t.top)}</b>${t.sub?`<small>${$(t.sub)}</small>`:""}</span>`}function oo(n,e){return e==="k"?(n/1e3).toFixed(1).replace(/\.0$/,"")+"K":e==="usd"?"$"+n.toFixed(2):Math.round(n).toLocaleString("en-US")}function E_(n,e=220,t=54){const i=Math.max(...n),s=Math.min(0,...n),r=e/(n.length-1),a=n.map((l,u)=>[u*r,t-4-(l-s)/(i-s||1)*(t-10)]);let o=`M${a[0][0]},${a[0][1]}`;for(let l=1;l<a.length;l++){const[u,d]=a[l-1],[f,m]=a[l],v=(u+f)/2;o+=` C${v},${d} ${v},${m} ${f},${m}`}const c=`${o} L${e},${t} L0,${t} Z`;return`<svg viewBox="0 0 ${e} ${t}" preserveAspectRatio="none" aria-hidden="true"><path class="sp-area" d="${c}"/><path class="sp-line" pathLength="1" d="${o}"/>${a.map(([l,u])=>`<circle cx="${l}" cy="${u}" r="2.6"/>`).join("")}</svg>`}function T_(n){return n?`<div class="res">
    <div class="res-head"><span class="res-live"><i></i>${$(n.title)}</span><span>${$(n.period)}</span></div>
    <div class="res-kpis">${n.kpis.map(e=>`<div><strong data-count="${e.value}" data-format="${e.format||""}">${oo(e.value,e.format)}</strong><em>${$(e.label)}</em></div>`).join("")}</div>
    <div class="res-sparks">${(n.series||[]).map(e=>`<figure><figcaption>${$(e.label)} · weekly</figcaption>${E_(e.points)}</figure>`).join("")}</div>
    <p class="res-src">Source: ${$(n.source)}. Real numbers, not projections.</p>
  </div>`:""}function A_(){const n=g=>{const L=it("video[data-autoplay]",g);if(St)return L.forEach(F=>F.removeAttribute("autoplay"));if(!("IntersectionObserver"in window))return L.forEach(F=>F.play().catch(()=>{}));const R=new IntersectionObserver(F=>F.forEach(B=>{const N=B.target;B.isIntersecting?(!N.src&&N.dataset.src&&(N.src=N.dataset.src),N.play().catch(()=>{})):N.pause()}),{rootMargin:"120px 0px",threshold:.15});L.forEach(F=>R.observe(F))},e=(g,L,R="")=>`<video class="${R}" data-autoplay data-src="${L==="m"?g.walk.m:g.walk.d}" poster="${L==="m"?g.walk.mPoster:g.walk.dPoster}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>`,t=ts.filter(g=>g.featured&&g.walk),i=de("#feat"),s=de("#feat-pick");let r=0,a=matchMedia("(max-width: 760px)").matches?"m":"d";if(i&&t.length){s.innerHTML=t.map((R,F)=>`<button type="button" class="fp-btn${R.theme.light?" light":""}" data-feat="${F}" aria-pressed="${F===0}" style="${bi(R)}">
            <span class="fp-logo">${Yn(R)}</span><span class="fp-name">${$(R.name)}</span><span class="fp-place">${$(R.place)}</span>
          </button>`).join(""),i.innerHTML=`<div class="feat-stage">
        <div class="feat-screen" data-mode="d">
          <div class="fw-chrome"><i></i><i></i><i></i><em id="feat-host"></em></div>
          <video id="feat-video" muted loop playsinline preload="metadata" aria-label=""></video>
        </div>
        <div class="feat-modes" role="group" aria-label="Screen size">
          <button type="button" data-feat-mode="d" aria-pressed="true">Desktop</button>
          <button type="button" data-feat-mode="m" aria-pressed="false">Phone</button>
        </div>
      </div>
      <div class="feat-info" aria-live="polite">
        <div class="proj-meta"><span class="pill live" id="feat-status"></span><span id="feat-ind"></span></div>
        <h3 id="feat-name"></h3>
        <p id="feat-sum"></p>
        <ul class="proj-built" id="feat-built"></ul>
        <div class="feat-teams" id="feat-teams"></div>
        <div class="proj-actions">
          <button type="button" class="btn primary" id="feat-live">Open it live</button>
          <button type="button" class="btn" id="feat-film">Watch the build</button>
          <a class="link" id="feat-visit" target="_blank" rel="noopener">Visit the site ↗</a>
        </div>
        <p class="feat-note">A real recording of the live site. Nothing staged.</p>
      </div>`;const g=de("#feat-video"),L=R=>{const F=t[r];it("[data-feat]",s).forEach((B,N)=>B.setAttribute("aria-pressed",N===r)),it("[data-feat-mode]",i).forEach(B=>B.setAttribute("aria-pressed",B.dataset.featMode===a)),i.setAttribute("style",bi(F)),i.classList.toggle("light",!!F.theme.light),de(".feat-screen",i).dataset.mode=a,de("#feat-host").textContent=Zi(F.url),de("#feat-status").textContent=F.status,de("#feat-ind").textContent=`${F.industry} · ${F.place}`,de("#feat-name").textContent=F.name,de("#feat-sum").textContent=F.summary,de("#feat-built").innerHTML=F.built.slice(0,4).map(B=>`<li>${$(B)}</li>`).join(""),de("#feat-teams").innerHTML=(F.teams||[]).map(B=>dr.find(N=>N.id===B)).filter(Boolean).map(B=>`<a href="#studio" class="team-chip" data-team-link="${B.id}">${$(B.name)}</a>`).join(""),de("#feat-live").dataset.live=F.id,de("#feat-film").dataset.film=F.id,de("#feat-film").hidden=!Ki(F),de("#feat-visit").href=F.url,g.poster=a==="m"?F.walk.mPoster:F.walk.dPoster,g.src=a==="m"?F.walk.m:F.walk.d,g.setAttribute("aria-label",`${F.name}: ${a==="m"?"phone":"desktop"} walkthrough of the live site`),R&&!St&&g.play().catch(()=>{})};s.addEventListener("click",R=>{const F=R.target.closest("[data-feat]");F&&(r=+F.dataset.feat,L(!0),ft("sb_featured_pick",{client:t[r].id}))}),i.addEventListener("click",R=>{const F=R.target.closest("[data-feat-mode]");F&&(a=F.dataset.featMode,L(!0))}),L(!1),!St&&"IntersectionObserver"in window&&new IntersectionObserver(R=>R.forEach(F=>F.isIntersecting?g.play().catch(()=>{}):g.pause()),{threshold:.3}).observe(g)}const o=ts.filter(g=>g.url&&g.walk),c=de("#live-grid");c&&(c.innerHTML=o.map(g=>`<article class="live-card${g.theme.light?" light":""}" id="proj-${g.id}" style="${bi(g)}">
      <button type="button" class="live-shot" data-live="${g.id}" aria-label="Open ${$(g.name)} live on this page">
        <span class="live-browser"><span class="proj-chrome"><i></i><i></i><i></i><em>${$(Zi(g.url))}</em></span>${e(g,"d")}</span>
        <span class="live-phone">${e(g,"m")}</span>
        <span class="live-badge"><i></i>Live</span>
      </button>
      <div class="live-info">
        <span class="live-logo">${Yn(g)}</span>
        <div class="proj-meta"><span>${$(g.industry)}${g.place?" · "+$(g.place):""}</span></div>
        <h3>${$(g.name)}</h3>
        <p>${$(g.summary)}</p>
        <div class="proj-actions">
          <button type="button" class="btn primary sm" data-live="${g.id}">Open it live</button>
          ${Ki(g)?`<button type="button" class="btn sm" data-film="${g.id}">Watch the build</button>`:""}
          <a class="link" href="${$(Ei(g.url))}" target="_blank" rel="noopener">${$(Zi(g.url))} ↗</a>
        </div>
      </div>
    </article>`).join(""),n(c));const l=de("#film");let u=[],d=3,f=null,m=[],v=0,_=!1,p=0,h=0,D=-1,b=null;const y=g=>[{type:"logo",name:"Logo"},{type:"screen",name:"Website",views:g.views,host:Zi(g.links?.[0]?.url||"")},g.app&&{type:"screen",name:g.app.label,views:g.app.views,host:g.app.host},{type:"phone",name:"Mobile",views:g.phone},{type:"system",name:"System"}].filter(Boolean);function U(g){const L=[];u.forEach((F,B)=>{F.type==="logo"&&L.push({ch:B,i:0,dur:g.emblem?4.2:3.4}),F.type==="screen"&&F.views.forEach((N,T)=>L.push({ch:B,i:T,dur:3})),F.type==="phone"&&F.views.forEach((N,T)=>L.push({ch:B,i:T,dur:3.2})),F.type==="system"&&L.push({ch:B,i:0,dur:1/0})});let R=0;return L.forEach(F=>{F.at=R,R+=F.dur}),L}const I=g=>m.find(L=>L.ch===g).at,O=g=>{const L=m.filter(F=>F.ch===g),R=L[L.length-1];return R.at+R.dur},k=g=>g.map((L,R)=>`<img data-v="${R}" src="${L.img}" alt="${$(L.cap)}" decoding="async" />`).join("");function S(g,L,R,F){return L.type==="logo"?`<section class="fs fs-logo" data-ch="${R}" aria-hidden="true">
        <div class="fl-glow"></div><div class="fl-flare"></div>
        ${g.emblem?`<img class="fl-emblem" src="${g.emblem.src}" alt="" />`:""}
        <div class="fl-logo">${Yn(g,{big:!0})}<span class="fl-sheen" style="--lg:url('${g.logo?.src||""}')"></span></div>
        <div class="fl-meta"><span>${$(g.industry)}</span>${g.place?`<span>${$(g.place)}</span>`:""}<span>Built by System-Based</span></div>
      </section>`:L.type==="screen"?`<section class="fs fs-web" data-ch="${R}" aria-hidden="true">
        <div class="fw-cam" data-pose="in">
          <div class="fw-browser">
            <div class="fw-chrome"><i></i><i></i><i></i><em>${$(L.host||g.name)}</em></div>
            <div class="fw-screen">${k(L.views)}</div>
          </div>
        </div>
        <p class="fs-cap" aria-live="off"></p>
      </section>`:L.type==="phone"?`<section class="fs fs-phone" data-ch="${R}" aria-hidden="true">
        <div class="fp-cam" data-pose="in">
          <div class="fp-phone"><span class="fp-island"></span><div class="fp-screen">${k(L.views)}</div></div>
        </div>
        <div class="fp-side">${Yn(g)}<p class="fs-cap"></p></div>
      </section>`:`<section class="fs fs-system" data-ch="${R}" aria-hidden="true">
        <div class="fsys">
          <div class="fsys-copy">
            <div class="fsys-logo">${Yn(g)}</div>
            <h3>${$(g.summary)}</h3>
            <ol class="fsys-built">${g.built.map((B,N)=>`<li style="--d:${N}"><span>${String(N+1).padStart(2,"0")}</span>${$(B)}</li>`).join("")}</ol>
            <div class="sys-chips">${g.systems.map(B=>`<span>${$(w_(B))}</span>`).join("<i>+</i>")}</div>
          </div>
          <div class="fsys-side">
            ${g.results?T_(g.results):`<div class="res res-none"><div class="res-head"><span class="res-live"><i></i>${$(g.status)}</span></div><p>Results are added here once they are measured in the client's own accounts. No estimates, no projections.</p></div>`}
            <div class="fsys-cta">
              ${g.demo?`<button type="button" class="btn primary" data-demo="${g.id}">Try the ${$(g.demo.title)}</button>`:""}
              ${F.map(B=>`<a class="btn" href="${$(Ei(B.url))}" target="_blank" rel="noopener">${$(B.label)} ↗</a>`).join("")}
              ${g.scenario?`<button type="button" class="btn" data-film-how="${g.scenario}">See how the system works</button>`:""}
              <button type="button" class="btn${g.demo?"":" primary"}" data-book data-from="film-${g.id}">Start a project like this</button>
            </div>
          </div>
        </div>
      </section>`}function E(g){l.className="film"+(g.theme.light?" light":"")+(St?" reduced":""),l.setAttribute("style",bi(g)),de("#film-label").textContent=g.name;const L=(g.links||[]).filter(B=>Ei(B.url));de("#film-stage").innerHTML=u.map((B,N)=>S(g,B,N,L)).join(""),de("#film-chapters").innerHTML=u.map((B,N)=>`<button type="button" data-ch="${N}" aria-label="${$(B.name)}"><span class="fc-bar"><i></i></span><span class="fc-n">${$(B.name)}</span></button>`).join("");const R=ts.filter(Ki),F=R.findIndex(B=>B.id===g.id);de("#film-prev").dataset.go=R[(F-1+R.length)%R.length].id,de("#film-next").dataset.go=R[(F+1)%R.length].id,de("#film-next").querySelector("em").textContent=Ti(de("#film-next").dataset.go).name}function z(g){it("[data-count]",g).forEach(L=>{const R=+L.dataset.count,F=L.dataset.format;if(St)return L.textContent=oo(R,F);const B=performance.now(),N=T=>{const Q=Math.min(1,(T-B)/1400),we=1-Math.pow(1-Q,3);L.textContent=oo(F==="usd"?R*we:Math.round(R*we),F),Q<1&&requestAnimationFrame(N)};requestAnimationFrame(N)})}function V(g){const L=m.findIndex((T,Q)=>v>=T.at&&(Q===m.length-1||v<m[Q+1].at)),R=m[Math.max(0,L)];if(it("#film-chapters [data-ch]").forEach(T=>{const Q=+T.dataset.ch,we=I(Q),Oe=O(Q),C=Q===d?R.ch===d?1:0:Math.max(0,Math.min(1,(v-we)/(Oe-we)));T.querySelector("i").style.transform=`scaleX(${C})`,T.classList.toggle("on",Q===R.ch),T.setAttribute("aria-current",Q===R.ch?"step":"false")}),Math.max(0,L)===D&&!g)return;const F=m[D];D=Math.max(0,L),l.dataset.ch=R.ch,it(".fs",l).forEach(T=>{const Q=+T.dataset.ch===R.ch;T.classList.toggle("on",Q),T.setAttribute("aria-hidden",!Q)});const B=de(`.fs[data-ch="${R.ch}"]`,l),N=u[R.ch].type;if(N==="logo"&&(!F||F.ch!==R.ch)&&(B.classList.remove("play"),B.offsetWidth,B.classList.add("play")),N==="screen"||N==="phone"){const T=u[R.ch].views;it("[data-v]",B).forEach(Q=>Q.classList.toggle("on",+Q.dataset.v===R.i)),de(N==="screen"?".fw-cam":".fp-cam",B).dataset.pose=String(R.i),it(".fs-cap",B).forEach(Q=>Q.textContent=T[R.i].cap),de("#film-live").textContent=`${f.name}, ${u[R.ch].name}: ${T[R.i].cap}`}else de("#film-live").textContent=`${f.name}, ${u[R.ch].name}`;N==="system"&&(!F||F.ch!==R.ch)&&(B.classList.remove("play"),B.offsetWidth,B.classList.add("play"),z(B),ft("sb_film_completed",{client:f.id},{once:!0})),l.classList.toggle("bars",N==="logo")}function ee(g){if(h=0,!(!_||l.hidden)){if(v+=Math.max(0,Math.min(.1,(g-p)/1e3)),p=g,V(),m[D]?.ch===d)return J(!1,!0);h=requestAnimationFrame(ee)}}function J(g,L){_=g;const R=de("#film-pause");R.setAttribute("aria-pressed",!g),R.setAttribute("aria-label",g?"Pause":L?"Replay":"Play"),R.dataset.state=g?"playing":L?"ended":"paused",g&&!h&&(p=performance.now(),h=requestAnimationFrame(ee))}function ne(g){v=I(g)+.001,V(!0),J(g!==d,g===d)}function te(g){if(g.key==="Escape")return P();if(g.key===" "&&g.target===l)return g.preventDefault(),J(!_);if(g.key!=="Tab")return;const L=it("button, a[href]",l).filter(B=>B.offsetParent!==null);if(!L.length)return;const R=L[0],F=L[L.length-1];g.shiftKey&&document.activeElement===R?(g.preventDefault(),F.focus()):!g.shiftKey&&document.activeElement===F&&(g.preventDefault(),R.focus())}function ie(g,L){const R=Ti(g);!R||!Ki(R)||(l.hidden&&(b=L||document.activeElement),f=R,u=y(R),d=u.length-1,m=U(R),v=0,D=-1,E(R),l.hidden=!1,document.documentElement.classList.add("film-open"),requestAnimationFrame(()=>l.classList.add("in")),V(!0),J(!0),de("#film-close").focus({preventScroll:!0}),ft("sb_film_opened",{client:R.id}))}function P(){l.hidden||(J(!1),l.classList.remove("in"),l.hidden=!0,document.documentElement.classList.remove("film-open"),b?.focus?.({preventScroll:!0}))}l.addEventListener("keydown",te),l.addEventListener("click",g=>{const L=g.target;if(L.closest("#film-close"))return P();if(L.closest("#film-pause"))return de("#film-pause").dataset.state==="ended"?ne(0):J(!_);const R=L.closest("#film-chapters [data-ch]");if(R)return ne(+R.dataset.ch);const F=L.closest("[data-go]");if(F)return ie(F.dataset.go);const B=L.closest("[data-film-how]");if(B)return P(),Sn({scenarioId:B.dataset.filmHow,journeySource:"film"}),ri("how");L.closest("[data-book]")&&P()}),document.addEventListener("visibilitychange",()=>{document.hidden&&_&&J(!1)}),document.addEventListener("click",g=>{const L=g.target.closest("[data-film]");if(L)return ie(L.dataset.film,L)});const re=ts.filter(g=>g.demo),ue=g=>{const L=(g.app||g).views?.[0]?.img||g.walk?.dPoster;return L?`<img src="${L}" alt="" loading="lazy" decoding="async" />`:`<span class="demo-poster">${Yn(g,{big:!0})}</span>`};de("#demo-grid").innerHTML=re.map(g=>`<article class="demo-card${g.theme.light?" light":""}" style="${bi(g)}">
      <button type="button" class="demo-shot" data-demo="${g.id}" aria-label="Launch the ${$(g.demo.title)}">
        ${ue(g)}
        <span class="demo-live"><i></i>Live software</span>
      </button>
      <div class="demo-info">
        ${g.logo?`<span class="demo-logo">${Yn(g)}</span>`:""}
        <h3>${$(g.demo.title)}</h3>
        <p>Built for ${$(g.name)}. ${$(g.demo.note)}</p>
        <div class="proj-actions">
          <button type="button" class="btn primary" data-demo="${g.id}">Launch the demo</button>
          ${Ki(g)?`<button type="button" class="link" data-film="${g.id}">Watch the build →</button>`:""}
        </div>
      </div>
    </article>`).join("")+'<button type="button" class="work-card next demo-next" data-book data-from="demos"><span class="eyebrow">Custom software</span><strong>Need a tool like this for your business?</strong><span class="link">Talk to us →</span></button>';const pe=de("#demo"),Se=de("#demo-iframe"),ke=Se.getAttribute("sandbox"),q="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals allow-downloads";let H=null,w=0;const M={},Y=g=>{pe.dataset.device=g,it("[data-device]",pe).forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.device===g)))};function le(g,{kind:L,title:R,note:F,openUrl:B},N){H=N||document.activeElement,de("#demo-kind").textContent=L,de("#demo-title").textContent=R,de("#demo-note").textContent=F,Se.title=R;const T=de("#demo-open");T.hidden=!B,B&&(T.href=B),de("#demo-slow").hidden=!B,B&&(de("#demo-slow-link").href=B),pe.setAttribute("style",bi(g)),pe.classList.toggle("light",!!g.theme.light),pe.classList.remove("ready","slow"),de("#demo-loading").textContent="Loading…",Y(matchMedia("(max-width: 760px)").matches?"phone":"desktop"),pe.hidden=!1,document.documentElement.classList.add("film-open"),de("#demo-close").focus({preventScroll:!0}),clearTimeout(w),w=setTimeout(()=>pe.classList.add("slow"),9e3),Se.onload=()=>{Se.getAttribute("src")!=="about:blank"&&(clearTimeout(w),pe.classList.add("ready"))}}async function X(g,L){const R=Ti(g);if(R?.demo){le(R,{kind:"Live demo",title:R.demo.title,note:R.demo.note},L),ft("sb_demo_opened",{client:R.id});try{if(M[g]??=await fetch(R.demo.src).then(F=>{if(!F.ok)throw new Error(F.status);return F.text()}),pe.hidden)return;Se.setAttribute("sandbox",ke),Se.removeAttribute("src"),Se.srcdoc='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><base target="_blank">'+M[g]+"</html>"}catch{de("#demo-loading").textContent="The demo could not load. Please try again in a moment."}}}function fe(g,L){const R=Ti(g),F=R?.url&&Ei(R.url);!F||F==="#"||(le(R,{kind:"Live site",title:R.name,note:Zi(F),openUrl:F},L),ft("sb_live_opened",{client:R.id}),Se.removeAttribute("srcdoc"),Se.setAttribute("sandbox",q),Se.src=F)}function ve(){pe.hidden||(pe.hidden=!0,clearTimeout(w),Se.removeAttribute("srcdoc"),Se.src="about:blank",l.hidden&&document.documentElement.classList.remove("film-open"),H?.focus?.({preventScroll:!0}))}return pe.addEventListener("keydown",g=>{g.key==="Escape"&&(g.stopPropagation(),ve())}),pe.addEventListener("click",g=>{const L=g.target.closest("[data-device]");L&&Y(L.dataset.device)}),de("#demo-close").addEventListener("click",ve),document.addEventListener("click",g=>{const L=g.target.closest("[data-demo]");if(L)return X(L.dataset.demo,L);const R=g.target.closest("[data-live]");R&&(g.preventDefault(),l.hidden||P(),fe(R.dataset.live,R))}),{open:ie,close:P,openDemo:X,openLive:fe,closeDemo:ve}}const tr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Gi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const R_=new Co(-1,1,1,-1,0,1);class C_ extends un{constructor(){super(),this.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new It([0,2,0,0,2,0],2))}}const L_=new C_;class Io{constructor(e){this._mesh=new Pt(L_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,R_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class su extends Gi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Oi.clone(e.uniforms),this.material=new yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Io(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class jl extends Gi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class P_ extends Gi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class D_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new he);this._width=i.width,this._height=i.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:on}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new su(tr),this.copyPass.material.blending=bn,this.clock=new Uh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}jl!==void 0&&(a instanceof jl?i=!0:a instanceof P_&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class I_ extends Gi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Xe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const U_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ki extends Gi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xt(r,a,{type:on}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Xt(r,a,{type:on});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Xt(r,a,{type:on});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=U_;this.highPassUniforms=Oi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new he(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Oi.clone(tr.uniforms),this.blendMaterial=new yt({uniforms:this.copyUniforms,vertexShader:tr.vertexShader,fragmentShader:tr.fragmentShader,blending:ha,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new vr,this._fsQuad=new Io(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=ki.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ki.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new yt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}}ki.BlurDirectionX=new he(1,0);ki.BlurDirectionY=new he(0,1);const js={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class N_ extends Gi{constructor(){super(),this.uniforms=Oi.clone(js.uniforms),this.material=new bh({name:js.name,uniforms:this.uniforms,vertexShader:js.vertexShader,fragmentShader:js.fragmentShader}),this._fsQuad=new Io(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Je.getTransfer(this._outputColorSpace)===tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===oc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Yl=matchMedia("(prefers-reduced-motion: reduce)").matches,hr=matchMedia("(max-width: 760px)").matches||(navigator.hardwareConcurrency||8)<=4;function O_(){try{const n=document.createElement("canvas");return!!(n.getContext("webgl2")||n.getContext("webgl"))}catch{return!1}}function F_(n,{alpha:e=!1}={}){const t=new xv({canvas:n,antialias:!hr,alpha:e,powerPreference:"high-performance"});return t.setPixelRatio(Math.min(devicePixelRatio,hr?1.5:1.75)),t.toneMapping=mo,t.outputColorSpace=At,t}function k_(n,e,t,i=.3){if(hr)return null;const s=new D_(n);return s.addPass(new I_(e,t)),s.addPass(new ki(new he(256,256),i,.3,1.2)),s.addPass(new N_),s.addPass(new su(wv)),s}function B_(n,e){let t=0,i=!1;const s=a=>{e(a/1e3),t=requestAnimationFrame(s)},r=()=>{const a=i&&!document.hidden;a&&!t&&(t=requestAnimationFrame(s)),!a&&t&&(cancelAnimationFrame(t),t=0)};new IntersectionObserver(([a])=>{i=a.isIntersecting,r()}).observe(n),document.addEventListener("visibilitychange",r)}function z_(n,e,t,i){const s=i.clientWidth,r=i.clientHeight;return!s||!r?!1:(n.setSize(s,r,!1),e?.setSize(s,r),t.aspect=s/r,t.updateProjectionMatrix(),!0)}function H_(n,{intro:e=!0,onIntroEnd:t,onLocked:i}={}){const s=F_(n),r=new Lc;r.background=new Xe(qc),r.environment=jc(s),Iv(s);const a=new Dh(16777215,2.2);a.position.set(-4,6,5),r.add(a);const o=new kt(30,1,.1,100),c=Cv();r.add(c),hr||Sv(r,1200,700,-1.06);const l=k_(s,r,o),u={pos:new G,look:new G,rotY:-.12,s:.8},d={pos:new G,look:new G,rotY:-.4,s:.72};let f=8.6;const m=()=>{if(!z_(s,l,o,n))return;const S=o.aspect<1;f=S?10.5:8.6;const E=f*Math.tan(Math.PI/12);u.s=S?.56:.8,u.pos.set(0,-1.06+1.06*u.s,0),u.look.set(0,-.05,0),d.s=S?.5:o.aspect<1.4?.62:.72,d.pos.set(S?0:o.aspect<1.4?1.35:2.05,-1.06+1.06*d.s,0),d.rotY=S?-.25:-.4,d.look.set(0,S?-.7*E-.05:-.05,0)};m();const v={x:0,y:0},_={x:0,y:0};addEventListener("pointermove",S=>{v.x=S.clientX/innerWidth-.5,v.y=S.clientY/innerHeight-.5});const p=3.4,h=1.3;let D=e?0:p+h,b=!1,y=!1;const U=new G,I=S=>{Dv(c,Math.min(S,8),r);const E=ro(cr((S-p)/h)),z=u.s+(d.s-u.s)*E;c.scale.setScalar(z),c.position.lerpVectors(u.pos,d.pos,E),_.x+=(v.x-_.x)*.05,_.y+=(v.y-_.y)*.05,c.rotation.y=u.rotY+(d.rotY-u.rotY)*E+(_.x*.35+Math.sin(S*.3)*.04)*E,c.rotation.x=_.y*.15*E;const V=ro(cr(S/p));o.position.set(.6*(1-V),.5,f+1.6*(1-V)),U.lerpVectors(u.look,d.look,E),o.lookAt(U),!b&&S>p+h*.35&&(b=!0,i?.()),!y&&S>=p+h&&(y=!0,t?.()),l?(l.passes[3].uniforms.uTime.value=S,l.render()):s.render(r,o)};if(addEventListener("resize",()=>{m(),Yl&&I(10)}),Yl)return I(10),i?.(),t?.(),{skip(){}};let O=null,k=0;return B_(n,S=>{O===null&&(O=S),k=S-O+D,I(k)}),{skip(){k<p&&(D+=p-k)}}}const ca=["The friction","The opportunity","The response","The next step","The handoff","The owner view","Connected","Your move"],Kl={GR:"Brings the right people in, and shows which campaigns turn into real work.",BB:"Makes the first impression worth trusting, and gives every visitor a clear next step.",CR:"Answers, qualifies, books and follows up, so no inquiry goes quiet.",AO:"Connects tools and people, assigns the work and keeps the owner informed."},ua=["New","Responded","Qualified","Booked","Follow-up"],V_=["New","Matched","Assigned","Scheduled","Tracked"],wn=[{id:"response",problem:"Leads come in, but we don’t respond fast enough.",problemSub:"Missed calls, DMs, forms, follow-up gaps.",outcome:"We’d begin by making sure every inquiry is answered, qualified and tracked.",business:"Northside Roofing",customer:"Homeowner, storm leak",systems:["CR"],services:["CR-01","CR-02","CR-03","CR-04","CR-05"],recommend:{system:"CR",packageId:"capture",label:"Capture"},stages:ua,beats:[{title:"This is where businesses lose opportunities.",body:"A homeowner calls after hours about a leak. The phone is face down on the counter. Most people won’t leave a voicemail. They call the next roofer.",screen:{type:"lock",time:"7:42",notes:[{app:"Phone",title:"Missed call",text:"(555) 014-2290"}]},buzz:!0},{title:"A customer reaches out.",body:"Even though nobody answered, the call is captured the moment it comes in, with the number, time and source.",screen:{type:"call",name:"(555) 014-2290",state:"Missed call · 7:42 PM",sub:"No voicemail left"},lead:{stage:0,fields:{Source:"Phone call",Received:"7:42 PM",Status:"Unanswered"}}},{title:"They get a response, even when you’re busy.",body:"A text goes out automatically, in your business’s voice, following rules you set: hours, service area, what to say.",screen:{type:"thread",contact:"(555) 014-2290",msgs:[{from:"sys",text:"Missed call · 7:42 PM"},{from:"out",text:"Hey, this is Northside Roofing. Sorry we missed your call! What can we help with?"}]},lead:{stage:1,fields:{Source:"Phone call",Received:"7:42 PM",Reply:"Automatic text sent"}}},{title:"The conversation moves forward.",body:"The AI receptionist asks the questions you would ask. Every answer lands on the customer’s record, so nobody has to ask twice.",screen:{type:"thread",contact:"(555) 014-2290",msgs:[{from:"out",text:"Hey, this is Northside Roofing. Sorry we missed your call! What can we help with?"},{from:"in",text:"Got a leak over the kitchen after the storm."},{from:"out",text:"We can help. What’s the address, and is it leaking right now?"},{from:"in",text:"418 Elm St. Yes, dripping slowly."}],chips:["Leak repair","Active leak","418 Elm St"]},lead:{stage:2,fields:{Service:"Leak repair",Urgency:"Active leak",Address:"418 Elm St"}}},{title:"The right next step gets booked.",body:"This job fits, so the customer picks an inspection time. If it didn’t, it would be flagged for you to call back instead. Nothing is forced.",screen:{type:"thread",contact:"(555) 014-2290",msgs:[{from:"out",text:"I can get an inspector out tomorrow at 9:00 AM or 1:30 PM. Which works?"},{from:"in",text:"9 works."}],card:{title:"Inspection booked",text:"Tomorrow · 9:00 AM · 418 Elm St"}},lead:{stage:3,fields:{Service:"Leak repair",Address:"418 Elm St",Appointment:"Tomorrow 9:00 AM"}}},{title:"Your team knows what happened and what comes next.",body:"You get a short summary. The whole conversation sits on the customer’s record, and the job is on the calendar.",screen:{type:"lock",time:"7:46",notes:[{app:"Owner alert",title:"New booking",text:"Leak repair · 418 Elm St · Tomorrow 9:00 AM"}]},lead:{stage:3,fields:{Service:"Leak repair",Appointment:"Tomorrow 9:00 AM",Owner:"Notified"}},owner:{note:"Booked: leak inspection, tomorrow 9:00 AM",kpis:[["New inquiries","1"],["Answered","1"],["Booked","1"],["Waiting on you","0"]]}},{title:"One connected process. No loose ends.",body:"Reminders, follow-up and a review request after the job all run on their own. Here’s the part of System-Based doing the work.",screen:{type:"thread",contact:"(555) 014-2290",msgs:[{from:"out",text:"Reminder: your inspector arrives at 9:00 AM. Reply C to confirm."},{from:"in",text:"C"},{from:"sys",text:"After the job · review request sent"}]},lead:{stage:4,fields:{Appointment:"Confirmed","After the job":"Review requested"}},owner:{note:"Reminder confirmed. Review request scheduled.",kpis:[["New inquiries","1"],["Answered","1"],["Booked","1"],["Waiting on you","0"]]},connected:!0},{title:"Want this running in your business?",body:"We’d start by making sure every call, text and form gets answered and tracked. That’s the Capture package. You can add more later.",screen:{type:"summary",title:"One inquiry, handled",rows:[["Missed call","Captured"],["First reply","Automatic"],["Questions","Answered"],["Inspection","Booked"],["Owner","Informed"]]},lead:{stage:4,fields:{Appointment:"Confirmed","After the job":"Review requested"}},owner:{note:"Every step recorded on one timeline.",kpis:[["New inquiries","1"],["Answered","1"],["Booked","1"],["Waiting on you","0"]]},choose:!0}]},{id:"growth",problem:"We need a more consistent flow of new customers.",problemSub:"Advertising, lead generation, conversion.",outcome:"We’d build demand you can measure, and make sure every new lead is answered and tracked.",business:"Brightline Painting",customer:"Homeowner, 3 rooms",systems:["GR","CR"],services:["GR-01","GR-02","GR-04","CR-01","CR-04","CR-05"],recommend:{system:"GR",packageId:"pipeline",label:"Pipeline"},stages:ua,beats:[{title:"This is where businesses lose opportunities.",body:"Referrals slow down and the calendar gets gaps. Money goes into ads, but nobody can say which ones turned into paying work.",screen:{type:"lock",time:"9:15",notes:[{app:"Calendar",title:"Next week",text:"3 open days, no estimates booked"}]},buzz:!1},{title:"A customer finds you.",body:"A homeowner planning a refresh sees a campaign built for one clear offer, and taps “Get a quote”.",screen:{type:"ad",brand:"Brightline Painting",headline:"Interior painting, booked this month",text:"Clean lines, on schedule, no mess left behind.",cta:"Get a quote"},lead:{stage:0,fields:{Source:"Facebook ad",Campaign:"Spring interior",Status:"Clicked"}}},{title:"They land somewhere built to convert.",body:"The ad leads to a page made for that offer. The short form goes straight into your CRM, and a reply goes out right away.",screen:{type:"landing",brand:"Brightline Painting",headline:"Get your interior quote",fields:[["Name","Dana R."],["Rooms","3"],["When","Next month"]],button:"Request my quote",toast:"Request sent · we’ll text you shortly"},lead:{stage:1,fields:{Source:"Facebook ad",Campaign:"Spring interior",Reply:"Automatic text sent"}}},{title:"The conversation moves forward.",body:"A quick text exchange confirms the details. The answers are saved, so the estimator walks in prepared.",screen:{type:"thread",contact:"Dana R.",msgs:[{from:"out",text:"Thanks Dana! Got your request for 3 rooms. Walls only, or trim and ceilings too?"},{from:"in",text:"Walls and trim. Living room, hall and one bedroom."}],chips:["Interior","3 rooms","Walls + trim"]},lead:{stage:2,fields:{Job:"Interior, 3 rooms",Scope:"Walls + trim",Campaign:"Spring interior"}}},{title:"The right next step gets booked.",body:"Dana picks an estimate slot that fits your calendar. Nobody spent the evening chasing a form fill.",screen:{type:"thread",contact:"Dana R.",msgs:[{from:"out",text:"We can do a free estimate Thursday at 4:30 PM or Saturday at 10 AM."},{from:"in",text:"Thursday works."}],card:{title:"Estimate booked",text:"Thursday · 4:30 PM"}},lead:{stage:3,fields:{Job:"Interior, 3 rooms",Estimate:"Thursday 4:30 PM",Campaign:"Spring interior"}}},{title:"You can see where the work came from.",body:"The booking is tied to the campaign that produced it, so you know what to spend more on and what to switch off.",screen:{type:"lock",time:"6:12",notes:[{app:"Owner alert",title:"Estimate booked",text:"Dana R. · Thursday 4:30 PM · from Spring interior ad"}]},lead:{stage:3,fields:{Estimate:"Thursday 4:30 PM",Source:"Facebook ad",Campaign:"Spring interior"}},owner:{note:"Source of this booking: Spring interior campaign",kpis:[["New leads","1"],["Answered","1"],["Booked","1"],["From ads","1"]]}},{title:"One connected process. No loose ends.",body:"Growth brings the inquiry in. Client Response makes sure it’s answered and booked. Reporting connects the two.",screen:{type:"summary",title:"Spring interior campaign",rows:[["Ad","Clicked"],["Landing page","Form sent"],["First reply","Automatic"],["Estimate","Booked"],["Source","Tracked"]]},lead:{stage:4,fields:{Estimate:"Reminder sent",Source:"Facebook ad",Campaign:"Spring interior"}},owner:{note:"Campaign report updates as leads book.",kpis:[["New leads","1"],["Answered","1"],["Booked","1"],["From ads","1"]]},connected:!0},{title:"Want this running in your business?",body:"We’d build campaigns and pages for your best offer, and make sure every new lead is answered and booked. That’s the Pipeline package.",screen:{type:"summary",title:"One new customer, traced",rows:[["Campaign","Spring interior"],["Lead","Captured"],["Reply","Automatic"],["Estimate","Booked"],["Source","Known"]]},lead:{stage:4,fields:{Estimate:"Reminder sent",Source:"Facebook ad",Campaign:"Spring interior"}},owner:{note:"Spend and bookings on one view.",kpis:[["New leads","1"],["Answered","1"],["Booked","1"],["From ads","1"]]},choose:!0}]},{id:"brand",problem:"Our website or brand isn’t doing us justice.",problemSub:"Trust, presentation, conversion, digital presence.",outcome:"We’d rebuild the first impression, then connect it so every visitor has a clear next step.",business:"Ridgeway Auto Detail",customer:"SUV owner",systems:["BB","CR"],services:["BB-01","BB-02","CR-01","CR-04","CR-05"],recommend:{system:"BB",packageId:null,label:"A Brand & Build project"},stages:ua,beats:[{title:"This is where businesses lose opportunities.",body:"People do find you. But an outdated site makes great work look small, and visitors leave without calling.",screen:{type:"site",variant:"old",brand:"Ridgeway Auto Detail",headline:"Welcome to our website!",sub:"We do car detailing. Call for prices. Open Mon to Sat.",note:"Concept: “before”"}},{title:"A customer is comparing options.",body:"They have three tabs open. Whoever looks most credible and easiest to book usually gets the call.",screen:{type:"site",variant:"old",brand:"Ridgeway Auto Detail",headline:"Welcome to our website!",sub:"We do car detailing. Call for prices. Open Mon to Sat.",note:"Concept: “before”"},lead:{stage:0,fields:{Visitor:"Comparing 3 detailers",Status:"Not yet in touch"}}},{title:"Your brand earns the trust.",body:"A sharp identity and a fast page show the quality of the work, what it costs to start, and one clear way to book.",screen:{type:"site",variant:"new",brand:"Ridgeway",headline:"Showroom finish, in your driveway.",sub:"Full details from a fixed starting price. Book in under a minute.",cta:"Book a detail",note:"Concept: “after”"},lead:{stage:0,fields:{Visitor:"Viewing services",Status:"Not yet in touch"}}},{title:"The customer reaches out.",body:"A short form asks only what matters. The request goes straight into the same response system as calls and texts.",screen:{type:"landing",brand:"Ridgeway",headline:"Book a detail",fields:[["Package","Full detail"],["Vehicle","SUV"],["Day","Saturday"]],button:"Request booking",toast:"Request sent · confirming your time"},lead:{stage:1,fields:{Source:"Website form",Package:"Full detail",Vehicle:"SUV"}}},{title:"The right next step gets booked.",body:"The customer gets a confirmation with the time and what to expect, without anyone stopping work to reply.",screen:{type:"thread",contact:"Ridgeway",msgs:[{from:"out",text:"Thanks for booking with Ridgeway! Saturday 10:00 AM works for a full SUV detail."},{from:"in",text:"Perfect, see you then."}],card:{title:"Detail booked",text:"Saturday · 10:00 AM · Full detail"}},lead:{stage:3,fields:{Source:"Website form",Booking:"Saturday 10:00 AM",Package:"Full detail"}}},{title:"Your team knows what happened and what comes next.",body:"The booking, the vehicle and the package are on one record. You can see which pages bring in bookings.",screen:{type:"lock",time:"11:03",notes:[{app:"Owner alert",title:"New booking",text:"Full detail · SUV · Saturday 10:00 AM · from website"}]},lead:{stage:3,fields:{Booking:"Saturday 10:00 AM",Source:"Website form",Owner:"Notified"}},owner:{note:"Booked from the new services page",kpis:[["Site inquiries","1"],["Answered","1"],["Booked","1"],["Waiting on you","0"]]}},{title:"One connected process. No loose ends.",body:"Brand & Build makes the first impression. Client Response turns the visit into a booked job. Each one does its part.",screen:{type:"summary",title:"From visit to booking",rows:[["First impression","Credible"],["Next step","Obvious"],["Request","Captured"],["Booking","Confirmed"],["Owner","Informed"]]},lead:{stage:4,fields:{Booking:"Reminder sent",Source:"Website form","After the job":"Review requested"}},owner:{note:"Website and bookings on one view.",kpis:[["Site inquiries","1"],["Answered","1"],["Booked","1"],["Waiting on you","0"]]},connected:!0},{title:"Want this running in your business?",body:"We’d start with a one-time Brand & Build project, quoted after a short call. If you want it to keep booking jobs, it can connect to Client Response.",screen:{type:"summary",title:"A brand that books",rows:[["Identity","Rebuilt"],["Website","Fast, clear"],["Form","Connected"],["Replies","Automatic"],["Results","Visible"]]},lead:{stage:4,fields:{Booking:"Reminder sent",Source:"Website form","After the job":"Review requested"}},owner:{note:"Website and bookings on one view.",kpis:[["Site inquiries","1"],["Answered","1"],["Booked","1"],["Waiting on you","0"]]},choose:!0}]},{id:"ops",problem:"Our team and tools aren’t connected.",problemSub:"Manual tasks, scattered information, no visibility.",outcome:"We’d map how work moves today, then connect the tools so every inquiry has an owner and a next step.",business:"Harbor Kitchen & Bath",customer:"Returning customer, remodel quote",systems:["AO","CR"],services:["AO-01","AO-02","AO-03","CR-05"],recommend:{system:"AO",packageId:"command",label:"Command, or a custom scope"},stages:V_,beats:[{title:"This is where businesses lose opportunities.",body:"Inquiries arrive in email, texts and a web form. Notes live in three apps. Nobody is sure who is following up.",screen:{type:"lock",time:"8:58",notes:[{app:"Email",title:"Quote request",text:"Bathroom remodel, can someone call?"},{app:"Messages",title:"Team",text:"Did anyone get back to the remodel lady?"}]},buzz:!0},{title:"An inquiry arrives.",body:"A request for a bathroom remodel quote comes in through the website, at the same time as five other things.",screen:{type:"record",title:"New web inquiry",badge:"New",rows:[["From","Maria G."],["Request","Bathroom remodel quote"],["Received","8:58 AM"]]},lead:{stage:0,fields:{Source:"Website form",Request:"Bathroom remodel",Owner:"Unassigned"}}},{title:"Everything lands on one record.",body:"The system recognises Maria as a past customer and attaches her history, so nobody starts from zero.",screen:{type:"record",title:"Maria G.",badge:"Matched",rows:[["History","2 past jobs"],["Last job","Kitchen backsplash"],["Request","Bathroom remodel quote"]]},lead:{stage:1,fields:{Customer:"Returning",History:"2 past jobs",Owner:"Unassigned"}}},{title:"The right person gets the work.",body:"An agent assigns it using your rules, creates the task with a due time and gives the estimator a short summary.",screen:{type:"task",title:"Call Maria about remodel quote",badge:"Assigned",rows:[["Assigned to","Chris (estimator)"],["Due","Today, 3:00 PM"],["Summary","Returning customer, bath remodel"]]},lead:{stage:2,fields:{Owner:"Chris",Due:"Today 3:00 PM",Request:"Bathroom remodel"}}},{title:"The handoff is clean.",body:"Chris calls, books a site visit and updates the record once. Everyone who needs to know, knows.",screen:{type:"thread",contact:"Team · Jobs",msgs:[{from:"in",text:"Chris: Called Maria. Site visit Monday 10 AM."},{from:"sys",text:"Record updated · visit added to calendar"}],card:{title:"Site visit scheduled",text:"Monday · 10:00 AM · Chris"}},lead:{stage:3,fields:{Owner:"Chris",Visit:"Monday 10:00 AM",Request:"Bathroom remodel"}}},{title:"You see the whole business at a glance.",body:"The owner view shows what came in, who has it and what is stuck, with an alert only when something needs you.",screen:{type:"lock",time:"4:10",notes:[{app:"Owner alert",title:"Needs attention",text:"1 kitchen quote waiting over 2 days"}]},lead:{stage:3,fields:{Owner:"Chris",Visit:"Monday 10:00 AM",Status:"On track"}},owner:{note:"Alert: 1 quote waiting over 2 days",kpis:[["New today","1"],["Assigned","1"],["Scheduled","1"],["Overdue","1"]]}},{title:"One connected process. No loose ends.",body:"AI & Operations connects the tools and people. Client Response keeps every inquiry on the record. We confirm which of your tools can connect during scoping.",screen:{type:"summary",title:"One request, one owner",rows:[["Inquiry","Captured"],["History","Attached"],["Owner","Assigned"],["Visit","Scheduled"],["Exceptions","Flagged"]]},lead:{stage:4,fields:{Owner:"Chris",Visit:"Monday 10:00 AM",Status:"Tracked"}},owner:{note:"Every handoff recorded.",kpis:[["New today","1"],["Assigned","1"],["Scheduled","1"],["Overdue","1"]]},connected:!0},{title:"Want this running in your business?",body:"We’d map how work moves today, then connect the pieces. Many businesses start with Command. Bigger builds are scoped as a custom project.",screen:{type:"summary",title:"A team in sync",rows:[["Inquiries","One place"],["Assignment","Automatic"],["Tasks","Due times"],["Owner view","Live"],["Busywork","Reduced"]]},lead:{stage:4,fields:{Owner:"Chris",Visit:"Monday 10:00 AM",Status:"Tracked"}},owner:{note:"Every handoff recorded.",kpis:[["New today","1"],["Assigned","1"],["Scheduled","1"],["Overdue","1"]]},choose:!0}]}],Zl=n=>wn.find(e=>e.id===n)||wn[0];function G_({onSeeIncluded:n}={}){const e=de("#need-list"),t=de("#need-out");e.innerHTML=wn.map((s,r)=>`<button type="button" class="need-card" data-problem="${s.id}" aria-pressed="false">
      <span class="nc-num">0${r+1}</span><strong>${$(s.problem)}</strong><span class="nc-sub">${$(s.problemSub)}</span><i class="trace" aria-hidden="true"></i></button>`).join("");function i(){const{selectedProblemId:s}=Ht();it(".need-card",e).forEach(a=>a.setAttribute("aria-pressed",a.dataset.problem===s));const r=wn.find(a=>a.id===s);t.classList.toggle("picked",!!r),t.innerHTML=r?`<p class="need-outcome">${$(r.outcome)}</p>
         <div class="need-actions">
           <button type="button" class="btn primary" data-watch>Watch how it works <span aria-hidden="true">&darr;</span></button>
           <button type="button" class="link" data-see-included>See what’s included</button>
           <button type="button" class="link" data-book data-from="diagnostic">Talk about my business</button>
         </div>`:`<p class="need-outcome muted">Pick the one that sounds most like you. The walkthrough below changes to match.</p>
         <div class="need-actions"><button type="button" class="btn" data-watch>Or watch an example <span aria-hidden="true">&darr;</span></button></div>`}e.addEventListener("click",s=>{const r=s.target.closest("[data-problem]");if(!r)return;const a=wn.find(o=>o.id===r.dataset.problem);Sn({selectedProblemId:a.id,scenarioId:a.id,recommendedSystem:a.recommend.system,recommendedPackageId:a.recommend.packageId,journeySource:"diagnostic"}),r.classList.toggle("locked",!1),r.offsetWidth,r.classList.toggle("locked",!0),ft("sb_problem_selected",{problem:a.id})}),t.addEventListener("click",s=>{s.target.closest("[data-watch]")&&ri("how"),s.target.closest("[data-see-included]")&&n?.()}),br(i),i()}const da={response:"Slow responses",growth:"Not enough customers",brand:"Website & brand",ops:"Disconnected tools"},W_={desktop:[{ry:166,rx:10,rz:-4,s:.92,x:0,y:2},{ry:-14,rx:4,rz:0,s:1,x:-20,y:0},{ry:-9,rx:3,rz:0,s:1,x:-22,y:0},{ry:-6,rx:2,rz:0,s:1,x:-22,y:0},{ry:-12,rx:3,rz:0,s:1,x:-22,y:0},{ry:-18,rx:6,rz:0,s:.9,x:-26,y:2},{ry:-10,rx:5,rz:0,s:.8,x:0,y:3},{ry:-12,rx:4,rz:0,s:.92,x:-22,y:0}],mobile:[{ry:166,rx:10,rz:-4,s:.9,x:0,y:0},{ry:-10,rx:3,rz:0,s:.96,x:-42,y:0},{ry:-8,rx:3,rz:0,s:.96,x:-42,y:0},{ry:-8,rx:3,rz:0,s:.96,x:-42,y:0},{ry:-10,rx:3,rz:0,s:.96,x:-42,y:0},{ry:-12,rx:4,rz:0,s:.92,x:-44,y:0},{ry:-10,rx:4,rz:0,s:.92,x:-44,y:0},{ry:-10,rx:4,rz:0,s:.92,x:-44,y:0}]},$_=n=>n*n*(3-2*n),Jl=n=>Math.min(1,Math.max(0,n)),Mi=(n,e,t)=>n+(e-n)*t,Kn={phone:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.3 15.3 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',msg:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2z"/></svg>',cal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V2zm12 8H5v9h14v-9z"/></svg>',check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>'};let lo=new Set;function X_(n){const e=`<div class="scr-bar"><span>${$(n.time||"9:41")}</span><span class="scr-sig"><i></i><i></i><i></i></span></div>`;switch(n.type){case"lock":return`<div class="scr scr-lock">${e}<div class="lock-time">${$(n.time)}</div><div class="lock-date">Tuesday</div>
        <div class="lock-notes">${n.notes.map((t,i)=>`<div class="note" style="animation-delay:${.15+i*.25}s"><b>${$(t.app)}</b><strong>${$(t.title)}</strong><span>${$(t.text)}</span></div>`).join("")}</div></div>`;case"call":return`<div class="scr scr-call">${e}<div class="call-avatar">${Kn.phone}</div><strong>${$(n.name)}</strong>
        <span class="call-state">${$(n.state)}</span><span class="call-sub">${$(n.sub||"")}</span>
        <div class="call-actions"><span>${Kn.phone}<em>Call back</em></span><span>${Kn.msg}<em>Message</em></span></div></div>`;case"thread":{const t=lo;lo=new Set(n.msgs.map(r=>r.text));let i=0;const s=n.msgs.map(r=>{const a=!t.has(r.text),o=a?`style="animation-delay:${.1+i++*.45}s"`:"";return`<div class="msg m-${r.from}${a?" fresh":""}" ${o}>${$(r.text)}</div>`}).join("");return`<div class="scr scr-thread">${e}<div class="thread-head"><span class="av">${/[A-Za-z]/.test(n.contact[0])?$(n.contact[0]):Kn.phone}</span>${$(n.contact)}</div>
        <div class="thread-body">${s}
        ${n.chips?`<div class="saved" style="animation-delay:${.2+i*.45}s"><em>Saved to record</em>${n.chips.map(r=>`<span>${$(r)}</span>`).join("")}</div>`:""}
        ${n.card?`<div class="book-card" style="animation-delay:${.25+i*.45}s">${Kn.cal}<span><strong>${$(n.card.title)}</strong><em>${$(n.card.text)}</em></span></div>`:""}
        </div></div>`}case"ad":return`<div class="scr scr-ad">${e}<div class="feed-head"><span class="av">${$(n.brand.slice(0,1))}</span><span><strong>${$(n.brand)}</strong><em>Sponsored</em></span></div>
        <div class="ad-img"><i></i><i></i><i></i></div><div class="ad-copy"><strong>${$(n.headline)}</strong><span>${$(n.text)}</span></div>
        <div class="ad-cta tap">${$(n.cta)}</div></div>`;case"landing":return`<div class="scr scr-landing">${e}<div class="url">${$(n.brand.toLowerCase().replace(/[^a-z]+/g,""))}.example</div>
        <div class="lp-brand">${$(n.brand)}</div><strong class="lp-h">${$(n.headline)}</strong>
        ${n.fields.map(([t,i],s)=>`<label style="animation-delay:${.1+s*.2}s"><em>${$(t)}</em><span>${$(i)}</span></label>`).join("")}
        <div class="lp-btn tap">${$(n.button)}</div>${n.toast?`<div class="toast">${Kn.check}${$(n.toast)}</div>`:""}</div>`;case"site":return n.variant==="old"?`<div class="scr scr-site old">${e}<div class="old-nav">${$(n.brand)} | Home | About | Contact</div>
          <div class="old-h">${$(n.headline)}</div><div class="old-img"></div><p>${$(n.sub)}</p><p class="old-small">Copyright 2014. Best viewed in Internet Explorer.</p>
          <span class="concept">${$(n.note)}</span></div>`:`<div class="scr scr-site new">${e}<div class="new-nav"><b>${$(n.brand)}</b><span>Services</span><span>Book</span></div>
          <div class="new-hero"><strong>${$(n.headline)}</strong><span>${$(n.sub)}</span><div class="new-cta tap">${$(n.cta)}</div></div>
          <div class="new-proof"><span>★★★★★</span><em>Before &amp; after gallery</em></div><span class="concept">${$(n.note)}</span></div>`;case"record":case"task":return`<div class="scr scr-record">${e}<div class="rec-head"><span>${n.type==="task"?"Task":"Contact"}</span><b>${$(n.badge)}</b></div>
        <strong class="rec-title">${$(n.title)}</strong>
        <dl>${n.rows.map(([t,i],s)=>`<div style="animation-delay:${.1+s*.18}s"><dt>${$(t)}</dt><dd>${$(i)}</dd></div>`).join("")}</dl></div>`;case"summary":return`<div class="scr scr-summary">${e}<div class="sum-logo">${xs(26)}</div><strong>${$(n.title)}</strong>
        <ul>${n.rows.map(([t,i],s)=>`<li style="animation-delay:${.1+s*.15}s">${Kn.check}<span>${$(t)}</span><em>${$(i)}</em></li>`).join("")}</ul></div>`}return""}function q_(n){switch(n.type){case"lock":return n.notes.map(e=>`${e.app}: ${e.title}, ${e.text}`).join(". ");case"call":return`${n.state} from ${n.name}. ${n.sub||""}`;case"thread":return n.msgs.map(e=>(e.from==="in"?"Customer: ":e.from==="out"?"Business: ":"")+e.text).join(" ")+(n.card?` ${n.card.title}: ${n.card.text}.`:"");case"ad":return`Ad from ${n.brand}: ${n.headline}. Button: ${n.cta}.`;case"landing":return`${n.headline} form: ${n.fields.map(([e,t])=>`${e} ${t}`).join(", ")}. ${n.toast||""}`;case"site":return`${n.note}. ${n.headline} ${n.sub}`;case"record":case"task":return`${n.title}: ${n.rows.map(([e,t])=>`${e} ${t}`).join(", ")}.`;case"summary":return`${n.title}: ${n.rows.map(([e,t])=>`${e} ${t}`).join(", ")}.`}return""}function j_({onBeat:n,onChoose:e}={}){const t=de("#story"),i=de("#story-stage"),s=de("#story-chapters"),r=matchMedia("(max-width: 959px)");i.innerHTML=`
    <div class="stage-top">
      <span class="ill" id="stage-ill"></span>
      <nav class="story-steps" id="story-steps" aria-label="Jump to a step">${ca.map((P,re)=>`<button type="button" data-step="${re}" aria-label="Step ${re+1}: ${$(P)}"><i></i></button>`).join("")}</nav>
    </div>
    <div class="stage-visual" aria-hidden="true">
      <svg class="stage-lines" id="stage-lines"><path id="ln-lead"></path><path id="ln-owner"></path></svg>
      <div class="phone3d" id="phone3d">
        <div class="ph-body" id="ph-body">
          <div class="ph-face ph-front"><div class="ph-screen"><span class="ph-island"></span><div class="ph-content" id="ph-screen"></div></div></div>
          <div class="ph-face ph-back"><span class="ph-cam"><i></i><i></i><i></i></span><span class="ph-logo">${xs(64)}</span><span class="ph-word">SYSTEM-BASED</span></div>
          <span class="ph-side ph-l"></span><span class="ph-side ph-r"></span><span class="ph-side ph-t"></span><span class="ph-side ph-b"></span>
        </div>
        <div class="ph-shadow"></div>
      </div>
      <div class="stage-cards">
        <div class="sc lead-card" id="lead-card"></div>
        <div class="sc owner-card" id="owner-card"></div>
      </div>
      <div class="caps" id="caps">${["GR","BB","CR","AO"].map(P=>`<div class="cap" data-cap="${P}"><strong>${$(En.find(re=>re.code===P).name)}</strong><span>${$(Kl[P])}</span></div>`).join("")}</div>
    </div>
    <p class="stage-hint" id="stage-hint">Scroll to see what happens next</p>`;const a=de("#ph-body"),o=de("#phone3d"),c=de("#ph-screen"),l=de("#lead-card"),u=de("#owner-card"),d=de("#ln-lead"),f=de("#ln-owner");s.innerHTML=ca.map((P,re)=>`<li class="chapter" data-beat="${re}">${re===1?'<span id="journey" class="anchor"></span>':""}<div class="ch-card"></div></li>`).join("");const m=it(".chapter",s);let v=Zl(Ht().scenarioId),_=-1,p=!1;const h=new Set;function D(P,re){const ue=v;let pe="";return P.connected&&(pe=`<ul class="ch-systems">${["GR","BB","CR","AO"].map(Se=>{const ke=ue.systems.includes(Se);return`<li class="${ke?"on":""}"><strong>${$(En.find(q=>q.code===Se).name)}</strong><span>${ke?$(Kl[Se]):"Not needed for this example. Available when it is."}</span></li>`}).join("")}</ul>`),P.choose&&(pe=`<div class="ch-rec"><span class="eyebrow">Suggested starting point</span><strong>${$(ue.recommend.label)}</strong></div>
        <div class="ch-ctas">
          <button class="btn primary" data-book data-from="walkthrough">Get my recommendation <span aria-hidden="true">&rarr;</span></button>
          <button class="btn" data-see-rec>See what’s included</button>
        </div>`),`<span class="ch-num">${String(re+1).padStart(2,"0")} · ${$(ca[re])}</span>
      <h3 class="display">${$(P.title)}</h3><p>${$(P.body)}</p>
      <p class="sr-only">On screen: ${$(q_(P.screen))}</p>${pe}`}function b(){m.forEach((P,re)=>de(".ch-card",P).innerHTML=D(v.beats[re],re)),de("#stage-ill").innerHTML=`Illustrative example<span class="biz"> · ${$(v.business)}</span>`,it("[data-cap]",i).forEach(P=>P.classList.toggle("on",v.systems.includes(P.dataset.cap)))}function y(P){if(!P.lead)return"";const re=v.stages[P.lead.stage];return`<div class="sc-head"><span>Customer record</span><b class="pill s${P.lead.stage}">${$(re)}</b></div>
      <strong class="sc-title">${$(v.customer)}</strong>
      <div class="pipe">${v.stages.map((ue,pe)=>`<i class="${pe<=P.lead.stage?"on":""}" title="${$(ue)}"></i>`).join("")}</div>
      <dl>${Object.entries(P.lead.fields).map(([ue,pe])=>`<div><dt>${$(ue)}</dt><dd>${$(pe)}</dd></div>`).join("")}</dl>`}function U(P){return P.owner?`<div class="sc-head"><span>Owner view</span><b class="pill">Live</b></div>
      <p class="sc-note">${$(P.owner.note)}</p>
      <div class="kpi">${P.owner.kpis.map(([re,ue])=>`<div><em>${$(re)}</em><strong>${$(ue)}</strong></div>`).join("")}</div>`:""}function I(P,re=!1){if(P===_&&!re)return;const ue=v.beats[P],pe=v.beats[_]?.screen.type,Se=P===_+1;(ue.screen.type!=="thread"||pe!=="thread"||re)&&(lo=new Set),_=P,c.innerHTML=X_(ue.screen),c.dataset.type=ue.screen.type,l.innerHTML=y(ue),u.innerHTML=U(ue),l.classList.toggle("show",!!ue.lead),u.classList.toggle("show",!!ue.owner),t.dataset.beat=P,t.classList.toggle("connected",!!ue.connected),t.classList.toggle("has-owner",!!ue.owner),o.classList.toggle("buzz",!!ue.buzz&&!St),m.forEach((ke,q)=>ke.classList.toggle("active",q===P)),it("[data-step]",i).forEach((ke,q)=>{ke.classList.toggle("done",q<P),ke.setAttribute("aria-current",q===P?"step":"false")}),de("#stage-hint").classList.toggle("hide",P>0),Sn({currentStoryBeat:P}),P>=1&&!p&&(p=!0,ft("sb_walkthrough_started",{scenario:v.id},{once:!0})),ue.choose&&!h.has(v.id)&&(h.add(v.id),ft("sb_walkthrough_completed",{scenario:v.id})),n?.(P,v,Se)}function O(P){P===v.id&&_>=0||(v=Zl(P),b(),I(Math.max(0,_),!0),it("[data-scenario]",de("#story-switch")).forEach(re=>re.setAttribute("aria-pressed",re.dataset.scenario===v.id)),k())}de("#story-switch").innerHTML=wn.map(P=>`<button type="button" class="chip" data-scenario="${P.id}" aria-pressed="${P.id===v.id}">${$(da[P.id])}</button>`).join("")+'<p class="switch-note" id="switch-note"></p>';function k(){const P=Ht().selectedProblemId;de("#switch-note").textContent=P?`Showing your bottleneck: ${da[v.id].toLowerCase()}.`:`Showing an example: ${da[v.id].toLowerCase()}. Pick your bottleneck above to make it yours.`}de("#story-switch").addEventListener("click",P=>{const re=P.target.closest("[data-scenario]");re&&(Sn({selectedProblemId:re.dataset.scenario,scenarioId:re.dataset.scenario,journeySource:"story-switch"}),ft("sb_problem_selected",{problem:re.dataset.scenario}))}),br(P=>{P.scenarioId!==v.id?O(P.scenarioId):k()}),de("#story-steps").addEventListener("click",P=>{const re=P.target.closest("[data-step]");if(!re)return;const pe=m[+re.dataset.step].getBoundingClientRect(),Se=r.matches?i.getBoundingClientRect().bottom+12:innerHeight*.3;scrollTo({top:scrollY+pe.top-Se+2,behavior:St?"auto":"smooth"})}),s.addEventListener("click",P=>{P.target.closest("[data-see-rec]")&&e?.(v)});const S={x:0,y:0,cx:0,cy:0};jv&&!St&&addEventListener("pointermove",P=>{S.x=(P.clientX/innerWidth-.5)*2,S.y=(P.clientY/innerHeight-.5)*2});let E="";function z(){const P=r.matches,re=t.getBoundingClientRect();if(re.bottom<0||re.top>innerHeight)return;const ue=i.getBoundingClientRect(),pe=P?ue.bottom+(innerHeight-ue.bottom)*.3:innerHeight*.55;let Se=0,ke=0;for(let R=0;R<m.length;R++){const F=m[R].getBoundingClientRect();F.top<=pe&&(Se=R,ke=Jl((pe-F.top)/F.height))}Se!==_&&I(Se);const q=W_[P?"mobile":"desktop"],H=q[Se],w=q[Math.min(Se+1,q.length-1)],M=St?0:$_(Jl((ke-.55)/.45));S.cx+=(S.x-S.cx)*.08,S.cy+=(S.y-S.cy)*.08;const Y=Mi(H.ry,w.ry,M)+S.cx*10,le=Mi(H.rx,w.rx,M)-S.cy*7,X=Mi(H.rz,w.rz,M),fe=Mi(H.s,w.s,M),ve=Mi(H.x,w.x,M),g=Mi(H.y,w.y,M),L=[Y,le,X,fe,ve,g].map(R=>R.toFixed(2)).join();L!==E&&(E=L,o.style.transform=`translate(${ve}%, ${g}%) scale(${fe})`,a.style.transform=`rotateX(${le}deg) rotateY(${Y}deg) rotateZ(${X}deg)`,a.style.setProperty("--sheen",`${50+((Y%360+540)%360-180)*.6}%`),ee())}function V(P,re,ue){const pe=P.right-ue.left,Se=P.top+P.height*.45-ue.top,ke=re.left-ue.left,q=re.top+26-ue.top,H=(pe+ke)/2;return`M${pe.toFixed(1)} ${Se.toFixed(1)} C${H.toFixed(1)} ${Se.toFixed(1)}, ${H.toFixed(1)} ${q.toFixed(1)}, ${ke.toFixed(1)} ${q.toFixed(1)}`}function ee(){const P=de(".stage-visual",i).getBoundingClientRect(),re=de(".ph-front",i).getBoundingClientRect(),ue=(pe,Se)=>{const ke=pe.classList.contains("show")&&!(t.classList.contains("connected")&&!r.matches);Se.classList.toggle("on",ke),ke&&Se.setAttribute("d",V(re,pe.getBoundingClientRect(),P))};ue(l,d),ue(u,f)}let J=0,ne=!1;const te=()=>{z(),J=ne&&!document.hidden?requestAnimationFrame(te):0},ie=()=>{!J&&ne&&!document.hidden&&(J=requestAnimationFrame(te))};return new IntersectionObserver(([P])=>{ne=P.isIntersecting,ie()}).observe(t),document.addEventListener("visibilitychange",ie),addEventListener("resize",()=>{E="",z()}),b(),I(0,!0),k(),z(),{setScenario:O,get scenario(){return v},get beat(){return _}}}const Y_=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"}),K_=n=>Y_.format(new Date(n+"T00:00:00Z")),Z_=n=>dr.find(e=>e.id===n)?.short||n,Ql=n=>n==="sb"?"System-Based":Ti(n)?.name||n;function J_(){const n=de("#teams"),e=de("#log"),t=de("#log-filter");if(!n||!e||!t)return;n.innerHTML=dr.map((u,d)=>{const f=ts.filter(m=>m.teams?.includes(u.id));return`<article class="team" id="team-${u.id}">
      <span class="team-n">0${d+1}</span>
      <h3>${$(u.name)}</h3>
      <p class="team-line">${$(u.line)}</p>
      <p class="team-body">${$(u.body)}</p>
      <ul class="team-owns">${u.owns.map(m=>`<li>${$(m)}</li>`).join("")}</ul>
      ${f.length?`<div class="team-work"><small>Recent work</small>${f.map(m=>`<a href="#proj-${m.id}" class="team-proj" style="--c-accent:${m.theme.accent}">${$(m.name)}</a>`).join("")}</div>`:""}
    </article>`}).join("");const i=[{id:"all",label:"All"},...dr.map(u=>({id:"team:"+u.id,label:u.short})),{id:"kind:project",label:"Projects"},{id:"kind:service",label:"Services"}],s=(u,d)=>u==="all"||(u.startsWith("team:")?d.team===u.slice(5):d.kind===u.slice(5)),r=i.filter(u=>ql.some(d=>s(u.id,d)));t.innerHTML=r.map(u=>`<button type="button" data-log="${u.id}" aria-pressed="${u.id==="all"}">${$(u.label)}</button>`).join("");const a=6;let o="all",c=!1;function l(){const u=ql.filter(f=>s(o,f)),d=c?u:u.slice(0,a);e.innerHTML=d.map(f=>`<li class="log-row" data-team="${f.team}">
        <time datetime="${f.date}">${K_(f.date)}</time>
        <div class="log-main">
          <div class="log-meta">
            ${f.client!=="sb"&&Ti(f.client)?`<a href="#proj-${f.client}">${$(Ql(f.client))}</a>`:`<b>${$(Ql(f.client))}</b>`}
            <span class="log-team">${$(Z_(f.team))}</span>
            <span class="log-kind ${f.kind}">${f.kind==="service"?"Service":"Shipped"}</span>
          </div>
          <p>${$(f.text)}</p>
        </div>
      </li>`).join("")+(u.length>a?`<li class="log-more"><button type="button" class="link" data-log-more>${c?"Show less":`Show all ${u.length} entries`}</button></li>`:"")}t.addEventListener("click",u=>{const d=u.target.closest("[data-log]");d&&(o=d.dataset.log,c=!1,it("[data-log]",t).forEach(f=>f.setAttribute("aria-pressed",String(f===d))),l())}),e.addEventListener("click",u=>{u.target.closest("[data-log-more]")&&(c=!c,l())}),l()}const ru="December 18, 2026",au=()=>mt.CONTACT_EMAIL?`email <a href="mailto:${$(mt.CONTACT_EMAIL)}">${$(mt.CONTACT_EMAIL)}</a> or use the chat on this website`:"use the chat on this website",Q_=()=>`
<article class="legal">
  <span class="eyebrow">Legal</span>
  <h2 class="display h3" id="sheet-title">SMS terms</h2>
  <p class="muted">Last updated ${ru}</p>

  <h3>The program</h3>
  <p>System-Based sends text messages to people who ask to hear from us, for example by
  starting a conversation in the chat on this website and agreeing to receive texts. Messages
  are about your inquiry: replies to your questions, appointment scheduling and reminders,
  and follow-up about the work you asked about.</p>

  <h3>How often</h3>
  <p>Message frequency varies with your conversation. Message and data rates may apply.</p>

  <h3>Stop or get help</h3>
  <p>Reply <strong>STOP</strong> to any message to opt out. You will get one message confirming
  it, and no more after that. Reply <strong>HELP</strong> for help, or ${au()}.</p>

  <h3>Your consent</h3>
  <p>Agreeing to receive texts is not a condition of buying anything from us. Carriers are not
  liable for delayed or undelivered messages.</p>

  <h3>Your number stays with us</h3>
  <p>We do not sell, rent or share your mobile number or your consent to receive texts with
  third parties or affiliates for their marketing. Text messaging originator opt-in data and
  consent are not shared with any third party, except the providers that deliver our messages
  for us.</p>

  <p>See also our <a href="#privacy" data-legal="privacy">privacy policy</a>.</p>
</article>`,ex=()=>`
<article class="legal">
  <span class="eyebrow">Legal</span>
  <h2 class="display h3" id="sheet-title">Privacy policy</h2>
  <p class="muted">Last updated ${ru}</p>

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
  at any time by replying STOP. To ask, ${au()}.</p>
</article>`,co={privacy:ex,sms:Q_},tx=16e3;function nx(n){return mt.FORM_MODE==="relay"||mt.FORM_MODE==="ghl"?mt.FORM_MODE:/leadconnectorhq\.com|msgsndr\.com|gohighlevel\.com/i.test(n)?"ghl":"relay"}async function ix(n){const e=mt.FORM_ENDPOINT;if(!e)return{ok:!1,confirmed:!1,reason:"not-configured"};const t=JSON.stringify(n);if(t.length>tx)return{ok:!1,confirmed:!1,reason:"too-large"};const i=new AbortController,s=setTimeout(()=>i.abort(),15e3);try{if(nx(e)==="relay"){const a=await fetch(e,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:t,signal:i.signal}),o=await a.json().catch(()=>({}));return!a.ok||o.ok===!1?{ok:!1,confirmed:!1,reason:o.error||`status ${a.status}`}:{ok:!0,confirmed:!0}}const r=Object.fromEntries(Object.entries(n).filter(([,a])=>a===null||typeof a!="object"));return await fetch(e,{method:"POST",mode:"no-cors",body:new URLSearchParams({...r,payload:t}),signal:i.signal}),{ok:!0,confirmed:!1}}catch(r){return{ok:!1,confirmed:!1,reason:r.name==="AbortError"?"timeout":"network"}}finally{clearTimeout(s)}}function sx(){const n=new URLSearchParams(location.search);return Object.fromEntries([...n].filter(([e])=>e.startsWith("utm_")).map(([e,t])=>[e,t.slice(0,120)]))}const Ys=n=>$t.find(e=>e.id===n);function rx(){const n=de("#inquiry-form");mt.FORM_PHONE&&!de("#f-phone")&&de("#f-email").insertAdjacentHTML("afterend",'<label for="f-phone">Phone <em>(optional)</em></label><input id="f-phone" name="phone" type="tel" autocomplete="tel" />');const e=de("#form-msg");let t=!1,i=!1,s=!1,r=Xl();de("#f-problem").innerHTML='<option value="">Choose one</option>'+wn.map(c=>`<option value="${c.id}">${$(c.problem)}</option>`).join("")+'<option value="other">Something else</option>';function a(){const c=Ht(),l=de("#f-problem");c.selectedProblemId&&l.value!==c.selectedProblemId&&!n.dataset.touchedProblem&&(l.value=c.selectedProblemId);const u=[],d=wn.find(v=>v.id===c.selectedProblemId);d&&u.push(["Challenge",d.problem,"start"]);const f=Ys(c.acceptedPackageId),m=Ys(c.recommendedPackageId);f?u.push(["Package",`${f.name} (your choice)`,"packages"]):m?u.push(["Suggested",`${m.name} (a suggestion, not a commitment)`,"packages"]):d&&!d.recommend.packageId&&u.push(["Suggested",d.recommend.label,"projects"]),c.selectedServiceIds.length&&u.push(["Services",c.selectedServiceIds.map(v=>zt(v)?.name).filter(Boolean).join(", "),"packages"]),de("#inq-scope").innerHTML=u.length?`<span class="eyebrow">Your starting point</span><dl class="fields">${u.map(([v,_,p])=>`<div><dt>${$(v)}</dt><dd>${$(_)} <button type="button" class="link sm" data-edit="${p}">Change</button></dd></div>`).join("")}</dl>`:'<span class="eyebrow">Your starting point</span><p class="muted">Nothing chosen yet, and that’s fine. Tell us in your own words below, or <button type="button" class="link sm" data-edit="start">pick your bottleneck</button>.</p>'}br(a),a(),de("#inq-scope").addEventListener("click",c=>{const l=c.target.closest("[data-edit]");l&&ri(l.dataset.edit)}),de("#f-problem").addEventListener("change",()=>n.dataset.touchedProblem="1"),n.addEventListener("focusin",()=>{i||(i=!0,ft("sb_inquiry_started",{problem:Ht().selectedProblemId||"none"}))});function o(c){e.className="form-msg err",e.textContent=c}return n.addEventListener("submit",async c=>{if(c.preventDefault(),t)return;const l=Object.fromEntries(new FormData(n));if(l.website)return;const u=(l.name||"").trim(),d=(l.email||"").trim();if(!u)return o("Add your name so we know who we’re talking to."),de("#f-name").focus();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d))return o("Add a valid email so we can send your recommendation."),de("#f-email").focus();if(l.phone&&l.phone.replace(/\D/g,"").length<7)return o("That phone number looks too short. Leave it blank if you prefer email."),de("#f-phone").focus();const f=Ht(),m=l.problem||f.selectedProblemId||"",v=wn.find(E=>E.id===m),_=f.selectedServiceIds.length?Zc(f.selectedServiceIds):null,p=Ys(f.acceptedPackageId),h=Ys(f.recommendedPackageId),[D,...b]=u.split(/\s+/),y=sx(),U=["sb-inquiry",p&&`sb-pkg-${p.id}`,v&&`sb-problem-${v.id}`,_?.custom&&"sb-custom",_?.projects.length&&"sb-project",l.performance&&"sb-performance",f.communityInterest&&"sb-community-interest"].filter(Boolean),I={schema:"system-based.inquiry.v2",catalogVersion:Nv,submittedAt:new Date().toISOString(),first_name:D,last_name:b.join(" "),full_name:u,email:d,phone:(l.phone||"").trim(),company_name:(l.business||"").trim(),tags:U.join(","),sb_interest:p?`${p.name} package`:_?.custom?"Custom proposal":v?v.recommend.label:"Not sure yet",sb_package:p?.name||"",sb_services:f.selectedServiceIds.join(", "),sb_projects:_?_.projects.join(", "):"",sb_system:v?Do(v.recommend.system).name:"",sb_need:v?v.problem:m==="other"?"Something else":"",sb_custom_proposal:_?.custom?"yes":"no",sb_performance:l.performance?"yes":"no",sb_message:(l.message||"").trim().slice(0,2e3),sb_source_page:location.href.slice(0,300),sb_problem_id:m,sb_scenario_id:f.scenarioId,sb_recommended_package:h?.id||"",sb_accepted_package:p?.id||"",sb_intake_source:"website_inquiry",sb_next_step:l.next_step||"",sb_marketing_consent:l.consent?"yes":"no",sb_community_interest:f.communityInterest?"yes":"no",sb_community_entry_point:f.communityEntryPoint||"",sb_scope_version:"2",sb_request_id:r,utm_source:y.utm_source||"",utm_medium:y.utm_medium||"",utm_campaign:y.utm_campaign||"",utm_content:y.utm_content||""};t=!0;const O=de("button[type=submit]",n);O.disabled=!0,O.setAttribute("aria-busy","true"),e.className="form-msg",e.textContent="Sending…";const k=await ix(I);if(t=!1,O.disabled=!1,O.removeAttribute("aria-busy"),!k.ok){const E={"not-configured":mt.CONTACT_EMAIL?`Online sending isn’t switched on yet. Please email ${mt.CONTACT_EMAIL} and we’ll pick it up from there.`:"Online sending isn’t switched on yet, so nothing was sent. Your details are still here.",timeout:"That took too long and may not have gone through. Your details are still here: try again."};return o(E[k.reason]||"That didn’t go through. Your details are still here: try again in a moment.")}s=!0,ft("sb_inquiry_submitted",{problem:m||"none",package:p?.id||""}),S_(r),r=Xl();const S=Ei(mt.BOOKING_URL);de("#inquiry-done").innerHTML=`<h3 class="display">Scope received.</h3>
      <p class="lede">Thanks, ${$(D)}. We’ll look at what you shared and reply personally with a recommendation.</p>
      ${k.confirmed?"":`<p class="fine-l">Sent from this browser. If you haven’t heard from us within a business day, ${mt.CONTACT_EMAIL?`email ${$(mt.CONTACT_EMAIL)}`:"send it again"} so nothing gets lost.</p>`}
      ${S?mt.BOOKING_EMBED?`<p class="lede">Want to skip the back-and-forth? Pick a time for a short fit call:</p><iframe class="booking" src="${$(S)}" title="Book your fit call" loading="lazy"></iframe>`:`<a class="btn primary" href="${$(S)}" target="_blank" rel="noopener" data-booking>Pick a time ↗</a>`:""}`,n.hidden=!0,de("#inquiry-done").hidden=!1,de("#inquiry-done").focus?.()}),document.addEventListener("click",c=>{c.target.closest("[data-booking]")&&ft("sb_booking_link_clicked")}),{busy:()=>t||s||n.contains(document.activeElement),go(c){Sn({journeySource:c||Ht().journeySource}),ri("inquiry"),setTimeout(()=>de("#f-name")?.focus({preventScroll:!0}),St?0:700)}}}const ou=n=>$t.find(e=>e.id===n),lu=O_(),ax=n=>{try{return n()}catch(e){return console.warn(e),null}};document.documentElement.classList.add("js");St&&document.documentElement.classList.add("reduced");de("#year").textContent=new Date().getFullYear();const Uo=n=>n&&n.value!=null&&(n.approved||mt.SHOW_PROPOSED),ox=n=>n.approved?"":' <span class="proposed">Proposed</span>',cu=n=>"$"+n.toLocaleString("en-US"),Fn=(n,e=cu,t="Confirmed after scoping")=>Uo(n)?`${e(n.value)}${ox(n)}`:`<span class="muted">${t}</span>`,uu={"setup+managed":"Set up + managed",managed:"Managed monthly",project:"One-time project","project|add-on":"Project or add-on"};it("[data-logo]").forEach(n=>{const e=n.dataset.logo==="tagline";n.innerHTML=`${xs(28)}<i class="rule"></i><span style="display:grid;gap:6px"><span class="word chrome">System-Based</span>${e?'<span style="font:400 10px var(--sb-font-body);letter-spacing:.55em;color:var(--muted)">SYSTEMS OVER LUCK.</span>':""}</span>`});const lx=de("#nav"),du=()=>lx.classList.toggle("scrolled",scrollY>30);addEventListener("scroll",du,{passive:!0});du();const No=de(".burger"),ec=de("#menu"),ps=n=>{document.body.classList.toggle("menu-open",n),document.body.classList.toggle("locked",n),No.setAttribute("aria-expanded",n),ec.setAttribute("aria-hidden",!n),n&&de("a",ec).focus({preventScroll:!0})};No.addEventListener("click",()=>ps(!document.body.classList.contains("menu-open")));it("#menu a").forEach(n=>n.addEventListener("click",()=>ps(!1)));addEventListener("keydown",n=>{n.key==="Escape"&&document.body.classList.contains("menu-open")&&(ps(!1),No.focus())});const cx=it(".nav-links a"),ux=new IntersectionObserver(n=>n.forEach(e=>{e.isIntersecting&&cx.forEach(t=>t.classList.toggle("active",t.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});["work","studio","systems","how","packages","luke"].forEach(n=>ux.observe(document.getElementById(n)));const hu=new IntersectionObserver(n=>n.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),hu.unobserve(e.target))}),{rootMargin:"0px 0px -6% 0px"});it("[data-reveal]").forEach(n=>hu.observe(n));const Mr=de(".hero"),Sr=lu&&!St&&yr.get("sb-intro")!=="seen";let uo=null;const fu=()=>{document.body.classList.remove("intro"),Mr.classList.add("ready"),yr.set("sb-intro","seen")};Sr||document.body.classList.remove("intro");lu?(uo=ax(()=>H_(de("#hero-canvas"),{intro:Sr,onLocked:()=>Mr.classList.add("ready"),onIntroEnd:fu})),!uo&&!St&&tc()):tc();Sr||setTimeout(()=>Mr.classList.add("ready"),St?0:300);function tc(){document.body.classList.remove("intro"),de("#hero-canvas").replaceWith(Object.assign(new Image,{src:eu,className:"poster",alt:""})),Mr.classList.add("ready")}const pu=()=>uo?.skip();de("#intro-skip").addEventListener("click",pu);["wheel","touchstart","keydown"].forEach(n=>addEventListener(n,()=>document.body.classList.contains("intro")&&pu(),{passive:!0}));Sr&&setTimeout(()=>document.body.classList.contains("intro")&&fu(),7e3);de("#rail").innerHTML=En.map(n=>`<button type="button" class="chip" data-explore="${n.code}">${$(n.name)}</button>`).join("");J_();if(mt.PORTRAIT_URL){const n=new Image;n.alt="Luke Meeson, founder of System-Based",n.decoding="async",n.onload=()=>{const e=de("#portrait");e.replaceChildren(n),e.classList.add("has-photo")},n.src=mt.PORTRAIT_URL}const nr=rx(),mu=n=>{n.recommend.packageId?_x(n.recommend.packageId):ri("projects")};G_({onSeeIncluded:()=>mu({recommend:{packageId:Ht().recommendedPackageId}})});j_({onChoose:mu});const dx={CR:'<div class="mini mini-cr"><span class="b in">Hi, is anyone free tomorrow?</span><span class="b out">Yes! 9 AM or 1:30 PM?</span><span class="b in">9 works.</span><span class="tick">Booked</span></div>',GR:'<div class="mini mini-gr"><div class="flowline"><span>Ad</span><i></i><span>Page</span><i></i><span>Lead</span></div><div class="bars"><b style="--h:35%"></b><b style="--h:55%"></b><b style="--h:48%"></b><b style="--h:72%"></b><b style="--h:86%"></b></div></div>',BB:'<div class="mini mini-bb"><div class="win"><span class="bar"></span><span class="h"></span><span class="l"></span><span class="l s"></span><span class="cta">Book</span></div></div>',AO:`<div class="mini mini-ao"><svg viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M40 26 L100 60 M160 26 L100 60 M40 94 L100 60 M160 94 L100 60"/></svg><span class="n n1">Inbox</span><span class="n n2">CRM</span><span class="n n3">Calendar</span><span class="n n4">Team</span><span class="hub">${xs(18)}</span></div>`};let Bi="CR";de("#ex-tabs").innerHTML=En.map(n=>`<button type="button" class="ex-tab" role="tab" data-tab="${n.code}" aria-selected="${n.code===Bi}">
    <span><strong>${$(n.name)}</strong><em>${$(Jc[n.code])}</em></span></button>`).join("");const hx=n=>$t.filter(e=>e.services.includes(n)).map(e=>e.name);function wr(n){const e=Do(Bi),t=new Set(Ht().selectedServiceIds),i=de("#ex-panel");n||(i.classList.remove("swap"),i.offsetWidth,i.classList.add("swap")),i.innerHTML=`
    <div class="ex-top">
      <div class="ex-head"><h3 class="display">${$(e.name)}</h3><p class="lede">${$(Jc[e.code])}</p></div>
      ${dx[e.code]}
    </div>
    <div class="ex-two">
      <div class="sh-block"><h4>The problem</h4><p>${$(e.problem)}</p></div>
      <div class="sh-block"><h4>What changes</h4><p>${$(e.outcome)}</p></div>
    </div>
    <div class="sh-block"><h4>How it flows</h4><div class="flow">${e.process.map((s,r)=>`${r?"<i></i>":""}<span style="animation-delay:${.1+r*.06}s">${$(s)}</span>`).join("")}</div></div>
    <div class="sh-block"><h4>What’s included</h4>
      <div class="svc-list">${Kc(e.code).map(s=>{const r=hx(s.code),a=t.has(s.code);return`<details class="svc" data-svc="${s.code}"${n===s.code?" open":""}>
            <summary><strong>${$(s.name)}</strong><span class="badge">${uu[s.soldAs]}</span></summary>
            <dl>
              <div><dt>You get</dt><dd>${$(s.deliverables)}</dd></div>
              <div><dt>You provide</dt><dd>${$(s.client)}</dd></div>
              <div><dt>After launch</dt><dd>${$(s.ongoing)}</dd></div>
              <div><dt>Where it’s sold</dt><dd>${r.length?`In ${r.join(", ")}`:s.soldAs.startsWith("project")?"As a one-time project":"As an add-on"}</dd></div>
            </dl>
            <button type="button" class="link" data-add="${s.code}" aria-pressed="${a}">${a?"✓ In your scope (remove)":"+ Add to my scope"}</button>
          </details>`}).join("")}</div>
    </div>
    <p class="muted" style="font-size:14px">Upgrades: ${$(e.upgrades)}.</p>`,it(".ex-tab").forEach(s=>s.setAttribute("aria-selected",s.dataset.tab===Bi))}de("#ex-tabs").addEventListener("click",n=>{const e=n.target.closest("[data-tab]");e&&(Bi=e.dataset.tab,wr(),ft("sb_system_explored",{system:Bi}))});wr();const fx=n=>{Bi=n,wr(),ri("systems"),ft("sb_system_explored",{system:n})},px=qv.filter(n=>n.published),mx={live:"Live project",demo:"Working demo",soon:"Concept / in progress"},gx={site:"Website",demo:"Demo",brand:"Brand",ai:"AI & software"};A_();const vx=$t.some(n=>!n.implementation.approved||!n.management.approved);vx&&mt.SHOW_PROPOSED&&(de("#draft-note").hidden=!1,de("#draft-note").innerHTML='<span class="proposed">Proposed</span> Prices marked this way are under review and can change before you sign.');const fr=de("#config-toggle"),Er=()=>{const n=de('[aria-pressed="true"]',fr),e=de(".thumb",fr);e.style.left=n.offsetLeft+"px",e.style.width=n.offsetWidth+"px"},Oo=n=>{it("[data-view]",fr).forEach(e=>e.setAttribute("aria-pressed",e.dataset.view===n)),de("#view-packages").hidden=n!=="packages",de("#view-composer").hidden=n!=="composer",Er(),n==="composer"&&ft("sb_composer_opened",{},{once:!0})};fr.addEventListener("click",n=>{const e=n.target.closest("[data-view]");e&&Oo(e.dataset.view)});requestAnimationFrame(Er);addEventListener("resize",Er);document.fonts?.ready.then(Er);const gu=n=>En.filter(e=>n.services.some(t=>zt(t).system===e.code));function vu(){const{recommendedPackageId:n,acceptedPackageId:e}=Ht();de("#plans").innerHTML=$t.map(t=>{const i=n===t.id,s=e===t.id;return`<article class="plan${i?" recommended":""}${s?" accepted":""}" id="pkg-${t.id}">
      ${s?'<span class="badge">Your choice</span>':i?'<span class="badge">Suggested for you</span>':""}
      <h3>${$(t.name)}</h3>
      <p class="fit">${$(Qc[t.id])}</p>
      <div class="sys-chips">${gu(t).map(r=>`<span>${$(r.name)}</span>`).join("<i>+</i>")}</div>
      <div class="fee-rows">
        <div class="fee"><span>Implementation</span><strong>${Fn(t.implementation)}</strong><em>one-time</em></div>
        <div class="fee"><span>Management</span><strong>${Fn(t.management)}</strong><em>per month</em></div>
        <div class="fee"><span>Term</span><strong>${Fn(t.term,r=>r)}</strong></div>
      </div>
      <p class="count">${t.services.length} services included</p>
      <div style="display:grid;gap:10px;margin-top:auto">
        <button type="button" class="btn ${i||s?"primary":""}" data-accept="${t.id}">${s?"Selected · continue":`Start with ${$(t.name)}`}</button>
        <button type="button" class="link" data-plan="${t.id}" style="justify-self:center;font-size:14px">See what’s included →</button>
      </div>
    </article>`}).join("")+`<article class="plan custom-plan"><h3>Custom project</h3><p class="fit">For a bounded design, build, software or automation requirement.</p>
      <p class="muted">Pick exactly the services you need, or scope a one-time build.</p>
      <div style="display:grid;gap:10px;margin-top:auto">
        <button type="button" class="btn" data-view-composer>Build your own</button>
        <a class="link" href="#projects" style="justify-self:center;font-size:14px">See one-time projects →</a>
      </div></article>`}vu();function _x(n){Oo("packages"),ri("packages");const e=document.getElementById("pkg-"+n);e&&(e.classList.remove("focus"),e.offsetWidth,e.classList.add("focus"),ft("sb_package_viewed",{package:n}))}const xx=[...new Set($t.flatMap(n=>[...n.services,...n.addOns]))];de("#matrix").innerHTML=`<table class="matrix"><thead><tr><th>Service</th>${$t.map(n=>`<th>${$(n.name)}</th>`).join("")}</tr></thead><tbody>${En.map(n=>`<tr class="grp"><td colspan="${$t.length+1}">${$(n.name)}</td></tr>`+xx.filter(e=>zt(e).system===n.code).map(e=>`<tr><td>${$(zt(e).name)}</td>${$t.map(t=>t.services.includes(e)?'<td class="yes">✓</td>':t.addOns.includes(e)?'<td class="add">Add-on</td>':'<td class="no">—</td>').join("")}</tr>`).join("")).join("")}<tr><td>Usage limits (lines, minutes, posts, edit hours)</td>${$t.map(n=>`<td>${Fn(n.limits,e=>e,"Set during scoping")}</td>`).join("")}</tr></tbody></table>`;de("#compare-btn").addEventListener("click",n=>{const e=de("#matrix");e.hidden=!e.hidden,n.currentTarget.setAttribute("aria-expanded",!e.hidden),n.currentTarget.textContent=e.hidden?"See every service compared":"Hide comparison"});de("#comp-list").innerHTML=En.map(n=>`<fieldset class="comp-group"><legend>${$(n.name)}</legend>${Kc(n.code).map(e=>`<label class="comp-item"><input type="checkbox" value="${e.code}" id="c-${e.code}" />
        <span><strong>${$(e.name)}</strong><em>${$(e.deliverables)}</em></span><span class="badge">${uu[e.soldAs]}</span></label>`).join("")}</fieldset>`).join("");de("#comp-list").addEventListener("change",n=>{if(n.target.type!=="checkbox")return;iu(n.target.value)&&ft("sb_service_added",{service:n.target.value})});function _u(){const n=Ht().selectedServiceIds;it("#comp-list input").forEach(s=>s.checked=n.includes(s.value));const e=de("#comp-sum");if(!n.length){e.innerHTML=`<div class="eyebrow">Your scope</div><h3 class="display">Choose the services you need.</h3>
      <p class="muted">We’ll point out the closest package, or treat it as a custom proposal.</p>`;return}const t=Zc(n),i=t.pkg&&!t.custom;e.innerHTML=`
    <div class="eyebrow">Your scope · ${n.length} service${n.length>1?"s":""}</div>
    <h3 class="display">${i?`Closest fit: ${$(t.pkg.name)}`:"A custom proposal"}</h3>
    <p class="muted">${i?`${$(t.pkg.name)} covers your recurring selections${t.unused.length?` and includes ${t.unused.length} more services`:""}. Picking it is up to you.`:"Your mix doesn’t match one package. We’ll scope it service by service after a short call."}</p>
    <ul class="scope-list">${n.map(s=>`<li>${$(zt(s).name)}<button type="button" class="link sm" data-add="${s}">Remove</button></li>`).join("")}</ul>
    ${t.projects.length?`<p class="muted">Quoted as one-time projects: ${t.projects.map(s=>$(zt(s).name)).join(", ")}.</p>`:""}
    <p class="fine-l">An estimate to start the conversation, not a quote or a checkout.</p>
    <div class="need-actions">
      <button type="button" class="btn primary" data-book data-from="composer">Send this scope →</button>
      ${i?`<button type="button" class="link" data-accept="${t.pkg.id}">Choose ${$(t.pkg.name)}</button>`:""}
      <button type="button" class="link" id="comp-clear">Clear</button>
    </div>`}de("#builds").innerHTML=Ov.map(n=>`<button type="button" class="build" data-project="${n.code}"><strong>${$(n.name)}</strong><span>${$(n.note)}</span><em>${Uo(n.from)?`From ${Fn(n.from)}`:"Quoted after scoping"} →</em></button>`).join("");de("#process").innerHTML=Fv.map((n,e)=>`<li><b>${String(e+1).padStart(2,"0")}</b><strong>${$(n.step)}</strong><span>${$(n.note)}</span></li>`).join("");const xu=[{step:"Project",note:"Build the brand, site or tool.",tag:"Quoted"},...$t.map(n=>({step:n.name,note:n.outcome+".",tag:Uo(n.management)?`${cu(n.management.value)}/mo`:"Monthly"}))],pr=de("#path-track");pr.innerHTML=xu.map((n,e)=>`<div class="path-step"><span class="node">${String(e+1).padStart(2,"0")}</span><strong>${$(n.step)}</strong><span>${$(n.note)}</span><em>${$(n.tag)}</em></div>`).join("");const yx=it(".path-step",pr),yu=()=>{const n=pr.getBoundingClientRect(),e=St?1:Math.min(1,Math.max(0,(innerHeight*.85-n.top)/(innerHeight*.6)));pr.style.setProperty("--p",e),yx.forEach((t,i)=>t.classList.toggle("on",e>=i/(xu.length-1)-.02))};addEventListener("scroll",yu,{passive:!0});yu();de("#faq-list").innerHTML=kv.map(n=>`<details><summary>${$(n.q)}</summary><p>${$(n.a)}</p></details>`).join("");it("#faq-list details").forEach(n=>n.addEventListener("toggle",()=>{n.open&&it("#faq-list details").forEach(e=>e!==n&&(e.open=!1))}));function bu(){const n=Ht(),e=n.selectedServiceIds.length,t=de("#scope-bar"),i=e?`${e} service${e>1?"s":""} in your scope`:n.acceptedPackageId?`${ou(n.acceptedPackageId).name} selected`:"";t.hidden=!i,t.innerHTML=i?`<span class="dot"></span>${$(i)} <b>Review →</b>`:""}de("#scope-bar").addEventListener("click",()=>nr.go("scope-bar"));br(()=>{vu(),_u(),bu(),wr(de("#ex-panel details[open]")?.dataset.svc||"")});_u();bu();const Bt=de("#sheet"),Si=de(".sheet-panel",Bt),mr=de("#sheet-body");let ho=null,Mu=0;function ys(n,e){clearTimeout(Mu);const t=Bt.classList.contains("open");ho=t?ho:document.activeElement,mr.innerHTML=n,Si.scrollTop=0,Bt.classList.remove("closing"),Bt.setAttribute("aria-hidden","false"),document.body.classList.add("locked");const i=Si.getBoundingClientRect();Si.style.setProperty("--ox",(e?.clientX??innerWidth/2)-i.left+"px"),Si.style.setProperty("--oy",(e?.clientY??innerHeight/2)-i.top+"px"),t&&(Bt.classList.remove("open"),Si.offsetWidth),requestAnimationFrame(()=>{Bt.classList.add("open"),de(".sheet-close",Bt).focus({preventScroll:!0})})}function rs(){Bt.classList.contains("open")&&(Bt.classList.add("closing"),Bt.classList.remove("open"),Bt.setAttribute("aria-hidden","true"),document.body.classList.remove("locked"),Mu=setTimeout(()=>mr.innerHTML="",500),ho?.focus?.({preventScroll:!0}))}Bt.addEventListener("click",n=>n.target.closest("[data-close]")&&rs());addEventListener("keydown",n=>{if(Bt.classList.contains("open")&&(n.key==="Escape"&&rs(),n.key==="Tab")){const e=it("button, a[href], input, select, textarea, iframe",Si).filter(t=>!t.disabled&&t.offsetParent!==null);if(!e.length)return;n.shiftKey&&document.activeElement===e[0]?(e.at(-1).focus(),n.preventDefault()):!n.shiftKey&&document.activeElement===e.at(-1)&&(e[0].focus(),n.preventDefault())}});function bx(n,e){const t=ou(n);ft("sb_package_viewed",{package:n}),ys(`<div class="sh-copy" style="max-width:980px;margin:0 auto">
      <div class="sh-block"><div class="eyebrow">Package</div><h2 class="display" id="sheet-title">${$(t.name)}</h2><p class="lede">${$(Qc[t.id])}</p></div>
      <div class="fee-rows">
        <div class="fee"><span>Implementation</span><strong>${Fn(t.implementation)}</strong><em>one-time</em></div>
        <div class="fee"><span>Management</span><strong>${Fn(t.management)}</strong><em>per month</em></div>
        <div class="fee"><span>Term</span><strong>${Fn(t.term,i=>i)}</strong></div>
      </div>
      <div class="pkg-groups">${gu(t).map(i=>`<div class="sh-block"><h4>${$(i.name)}</h4><ul class="ticks">${t.services.filter(s=>zt(s).system===i.code).map(s=>`<li><span><strong>${$(zt(s).name)}</strong><em>${$(zt(s).deliverables)}</em></span></li>`).join("")}</ul></div>`).join("")}</div>
      <div class="sh-block"><h4>Can be added</h4><div class="syschips">${t.addOns.map(i=>`<span class="chip sm">${$(zt(i).name)}</span>`).join("")}</div></div>
      <div class="sh-ctas"><button type="button" class="btn primary" data-accept="${t.id}">Start with ${$(t.name)}</button>${t.performance?'<button type="button" class="btn" data-performance>Performance pricing</button>':""}</div>
    </div>`,e)}function Mx(n){const e=mt.SHOW_PROPOSED;ys(`<div class="sh-copy" style="max-width:900px;margin:0 auto">
      <div class="sh-block"><div class="eyebrow">Performance pricing · <span class="proposed">Under review</span></div>
        <h2 class="display" id="sheet-title">Pay on results.</h2>
        <p class="lede">${e?$($l.summary):"For some marketing engagements, part of the fee can be tied to results instead of a flat monthly fee. It needs marketing run by us and tracking we can verify. Exact terms are confirmed during scoping."}</p></div>
      ${e?`<div class="rules">${$l.rules.map(([t,i])=>`<div><dt>${$(t)}</dt><dd>${$(i)}</dd></div>`).join("")}</div>`:""}
      <div class="sh-ctas"><button type="button" class="btn primary" data-book data-from="performance" data-perf="1">Ask about performance pricing</button></div>
    </div>`,n)}function Su(n){return n.video?`<video src="${n.video}" poster="${n.poster||""}" autoplay muted loop playsinline></video>`:`<img src="${n.img}" alt="" />`}let fo=null;function Sx(n,e){const t=px[n];fo=t;const i=t.links.map(r=>({...r,url:Ei(r.url)})).filter(r=>r.url),s=[t.problem&&`<div class="sh-block"><h4>The problem</h4><p>${$(t.problem)}</p></div>`,t.solution?.length&&`<div class="sh-block"><h4>Services used</h4><div class="syschips">${t.solution.map(r=>`<span class="chip sm">${$(zt(r).name)}</span>`).join("")}</div></div>`,t.technology?.length&&`<div class="sh-block"><h4>Technology</h4><div class="syschips">${t.technology.map(r=>`<span class="chip sm">${$(r)}</span>`).join("")}</div></div>`,t.process?.length&&`<div class="sh-block"><h4>Process</h4><ol class="mini-steps">${t.process.map(r=>`<li>${$(r)}</li>`).join("")}</ol></div>`,t.results?.length?`<div class="sh-block"><h4>Results</h4><dl class="fields">${t.results.map(r=>`<div><dt>${$(r.metric)}</dt><dd>${$(r.value)} <span class="muted">· ${$(r.period)} · ${$(r.source)}</span></dd></div>`).join("")}</dl></div>`:t.observed&&`<div class="sh-block"><h4>What changed</h4><p>${$(t.observed)}</p></div>`].filter(Boolean).join("");ys(`<div class="sh-work">
      <div class="gallery" id="gallery">${t.media[0]?Su(t.media[0]):`<div class="work-media" style="height:100%"><div class="placeholder"><span class="ph-glyph">${xs(80)}</span></div></div>`}</div>
      ${t.media.length>1?`<div class="thumbs">${t.media.map((r,a)=>`<button type="button" data-media="${a}" aria-current="${a===0}" aria-label="Show item ${a+1}"><img src="${r.poster||r.img}" alt="" /></button>`).join("")}</div>`:""}
      <div class="sh-copy">
        <div class="sh-block full">
          <div class="work-meta"><span class="pill ${t.status}">${mx[t.status]}</span><span>${$(gx[t.type]||"")}</span><span>${$(t.client)}</span></div>
          <h2 class="display" id="sheet-title">${$(t.title)}</h2>
          <p class="lede">${$(t.about)}</p>
          <div class="sh-ctas" style="margin-top:10px">
            ${i.map((r,a)=>`<a class="btn ${a?"":"primary"}" href="${$(r.url)}" target="_blank" rel="noopener">${$(r.label)} ↗</a>`).join("")}
            ${t.status==="soon"?'<button type="button" class="btn primary" data-book data-from="work">Ask about this build</button>':""}
          </div>
        </div>
        <div>${s}</div>
        <div>${t.built?.length?`<div class="sh-block"><h4>What we built</h4><ul class="ticks" style="grid-template-columns:1fr">${t.built.map(r=>`<li>${$(r)}</li>`).join("")}</ul></div>`:""}
          ${t.systems.length?`<div class="sh-block" style="margin-top:14px"><h4>Systems</h4><div class="syschips">${t.systems.map(r=>`<button type="button" class="chip" data-explore="${r}">${$(Do(r).name)}</button>`).join("")}</div></div>`:""}</div>
      </div>
    </div>`,e)}mr.addEventListener("click",n=>{const e=n.target.closest("[data-media]");e&&fo&&(de("#gallery").innerHTML=Su(fo.media[+e.dataset.media]),it("[data-media]",mr).forEach(t=>t.setAttribute("aria-current",t===e)))});document.addEventListener("click",n=>{const e=n.target;e.closest("[data-hero-primary]")&&ft("sb_hero_primary_click");const t=e.closest("[data-legal]");if(t&&co[t.dataset.legal])return n.preventDefault(),ps(!1),ys(co[t.dataset.legal](),n);const i=e.closest("[data-book]");if(i&&!i.disabled)return n.preventDefault(),i.dataset.perf&&(de("#f-perf").checked=!0),ps(!1),rs(),nr.go(i.dataset.from);const s=e.closest("[data-accept]");if(s){const u=s.dataset.accept;return Sn({acceptedPackageId:u}),ft("sb_package_selected",{package:u}),rs(),nr.go("package")}const r=e.closest("[data-project]");if(r){const u=new Set(Ht().selectedServiceIds);return u.add(r.dataset.project),Sn({selectedServiceIds:[...u],customScope:!0}),ft("sb_service_added",{service:r.dataset.project}),nr.go("project")}const a=e.closest("[data-explore]");if(a)return rs(),fx(a.dataset.explore);if(e.closest("[data-view-composer]"))return Oo("composer");const o=e.closest("[data-plan]");if(o)return bx(o.dataset.plan,n);if(e.closest("[data-performance]"))return Mx(n);const c=e.closest("[data-work]");if(c)return Sx(+c.dataset.work,n);if(e.closest("#comp-clear"))return Sn({selectedServiceIds:[]});const l=e.closest("[data-add]");l&&iu(l.dataset.add)&&ft("sb_service_added",{service:l.dataset.add})});function wu(){const n={"#privacy":"privacy","#sms-terms":"sms","#sms":"sms"}[location.hash];n&&ys(co[n]())}addEventListener("hashchange",wu);wu();
