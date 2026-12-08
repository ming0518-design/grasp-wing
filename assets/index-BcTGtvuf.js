(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ol="170",rf=0,sc=1,af=2,kh=1,Oh=2,Kn=3,wi=0,Ye=1,hn=2,Si=0,As=1,xi=2,rc=3,ac=4,of=5,Oi=100,lf=101,cf=102,hf=103,uf=104,ff=200,df=201,pf=202,mf=203,Ho=204,Vo=205,gf=206,_f=207,vf=208,xf=209,Mf=210,yf=211,Sf=212,bf=213,wf=214,Wo=0,Xo=1,qo=2,Ls=3,$o=4,Yo=5,Zo=6,Ko=7,Bh=0,Tf=1,Ef=2,bi=0,Af=1,Rf=2,Cf=3,zh=4,Pf=5,Lf=6,Df=7,Gh=300,Ds=301,Is=302,Jo=303,jo=304,za=306,Qo=1e3,Hi=1001,tl=1002,fn=1003,If=1004,Pr=1005,kn=1006,ja=1007,Vi=1008,ai=1009,Hh=1010,Vh=1011,gr=1012,Bl=1013,Yi=1014,On=1015,br=1016,zl=1017,Gl=1018,Us=1020,Wh=35902,Xh=1021,qh=1022,Rn=1023,$h=1024,Yh=1025,Rs=1026,Ns=1027,Hl=1028,Vl=1029,Zh=1030,Wl=1031,Xl=1033,va=33776,xa=33777,Ma=33778,ya=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,_l=37817,vl=37818,xl=37819,Ml=37820,yl=37821,Sa=36492,Sl=36494,bl=36495,Kh=36283,wl=36284,Tl=36285,El=36286,Uf=3200,Nf=3201,Jh=0,Ff=1,vi="",ln="srgb",Bs="srgb-linear",Ga="linear",Se="srgb",ss=7680,oc=519,kf=512,Of=513,Bf=514,jh=515,zf=516,Gf=517,Hf=518,Vf=519,Al=35044,lc="300 es",ei=2e3,Aa=2001;class zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cc=1234567;const cr=Math.PI/180,_r=180/Math.PI;function Bn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function He(s,t,e){return Math.max(t,Math.min(e,s))}function ql(s,t){return(s%t+t)%t}function Wf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Xf(s,t,e){return s!==t?(e-s)/(t-s):0}function hr(s,t,e){return(1-e)*s+e*t}function qf(s,t,e,n){return hr(s,t,1-Math.exp(-e*n))}function $f(s,t=1){return t-Math.abs(ql(s,t*2)-t)}function Yf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Zf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Kf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Jf(s,t){return s+Math.random()*(t-s)}function jf(s){return s*(.5-Math.random())}function Qf(s){s!==void 0&&(cc=s);let t=cc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function td(s){return s*cr}function ed(s){return s*_r}function nd(s){return(s&s-1)===0&&s!==0}function id(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function sd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function rd(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*p,o*l);break;case"YXY":s.set(c*p,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Me={DEG2RAD:cr,RAD2DEG:_r,generateUUID:Bn,clamp:He,euclideanModulo:ql,mapLinear:Wf,inverseLerp:Xf,lerp:hr,damp:qf,pingpong:$f,smoothstep:Yf,smootherstep:Zf,randInt:Kf,randFloat:Jf,randFloatSpread:jf,seededRandom:Qf,degToRad:td,radToDeg:ed,isPowerOfTwo:nd,ceilPowerOfTwo:id,floorPowerOfTwo:sd,setQuaternionFromProperEuler:rd,normalize:xe,denormalize:An};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t,e,n,i,r,a,o,c,l){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=i[0],m=i[3],d=i[6],w=i[1],M=i[4],v=i[7],D=i[2],E=i[5],R=i[8];return r[0]=a*_+o*w+c*D,r[3]=a*m+o*M+c*E,r[6]=a*d+o*v+c*R,r[1]=l*_+h*w+u*D,r[4]=l*m+h*M+u*E,r[7]=l*d+h*v+u*R,r[2]=f*_+p*w+g*D,r[5]=f*m+p*M+g*E,r[8]=f*d+p*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=e*u+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=f*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qa.makeScale(t,e)),this}rotate(t){return this.premultiply(Qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qa=new se;function Qh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ra(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ad(){const s=Ra("canvas");return s.style.display="block",s}const hc={};function ar(s){s in hc||(hc[s]=!0,console.warn(s))}function od(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ld(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ue={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Se&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Se&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?Ga:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const uc=[.64,.33,.3,.6,.15,.06],fc=[.2126,.7152,.0722],dc=[.3127,.329],pc=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[Bs]:{primaries:uc,whitePoint:dc,transfer:Ga,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:fc,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:uc,whitePoint:dc,transfer:Se,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:fc,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});let rs;class hd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rs===void 0&&(rs=Ra("canvas")),rs.width=t.width,rs.height=t.height;const n=rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ra("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ud=0;class tu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(to(i[a].image)):r.push(to(i[a]))}else r=to(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function to(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fd=0;class Ze extends zs{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,n=Hi,i=Hi,r=kn,a=Vi,o=Rn,c=ai,l=Ze.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Bn(),this.name="",this.source=new tu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qo:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qo:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Gh;Ze.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,n=0,i=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(p+1)/2,D=(d+1)/2,E=(h+f)/4,R=(u+_)/4,I=(g+m)/4;return M>v&&M>D?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=E/n,r=R/n):v>D?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=I/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=R/r,i=I/r),this.set(n,i,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dd extends zs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new tu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends dd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class eu extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pd extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==p||h!==g){let m=1-o;const d=c*f+l*p+h*g+u*_,w=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const D=Math.sqrt(M),E=Math.atan2(D,d*w);m=Math.sin(m*E)/D,o=Math.sin(o*E)/D}const v=o*w;if(c=c*m+f*v,l=l*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-o*p,t[e+2]=l*g+h*p+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),p=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new L,gc=new Gn;class Qi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Dr.subVectors(this.max,qs),as.subVectors(t.a,qs),os.subVectors(t.b,qs),ls.subVectors(t.c,qs),ui.subVectors(os,as),fi.subVectors(ls,os),Ci.subVectors(as,ls);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Ci.z,Ci.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Ci.z,0,-Ci.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Ci.y,Ci.x,0];return!no(e,as,os,ls,Dr)||(e=[1,0,0,0,1,0,0,0,1],!no(e,as,os,ls,Dr))?!1:(Ir.crossVectors(ui,fi),e=[Ir.x,Ir.y,Ir.z],no(e,as,os,ls,Dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xn=[new L,new L,new L,new L,new L,new L,new L,new L],Sn=new L,Lr=new Qi,as=new L,os=new L,ls=new L,ui=new L,fi=new L,Ci=new L,qs=new L,Dr=new L,Ir=new L,Pi=new L;function no(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Pi.fromArray(s,r);const o=i.x*Math.abs(Pi.x)+i.y*Math.abs(Pi.y)+i.z*Math.abs(Pi.z),c=t.dot(Pi),l=e.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const md=new Qi,$s=new L,io=new L;class Gs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);const e=$s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector($s,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(io)),this.expandByPoint($s.copy(t.center).sub(io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qn=new L,so=new L,Ur=new L,di=new L,ro=new L,Nr=new L,ao=new L;class nu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){so.copy(t).add(e).multiplyScalar(.5),Ur.copy(e).sub(t).normalize(),di.copy(this.origin).sub(so);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ur),o=di.dot(this.direction),c=-di.dot(Ur),l=di.lengthSq(),h=Math.abs(1-a*a);let u,f,p,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(so).addScaledVector(Ur,f),p}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const n=qn.dot(this.direction),i=qn.dot(qn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,i,r){ro.subVectors(e,t),Nr.subVectors(n,t),ao.crossVectors(ro,Nr);let a=this.direction.dot(ao),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,t);const c=o*this.direction.dot(Nr.crossVectors(di,Nr));if(c<0)return null;const l=o*this.direction.dot(ro.cross(di));if(l<0||c+l>a)return null;const h=-o*di.dot(ao);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,n,i,r,a,o,c,l,h,u,f,p,g,_,m){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,f,p,g,_,m)}set(t,e,n,i,r,a,o,c,l,h,u,f,p,g,_,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f+_*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,p=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,_d)}lookAt(t,e,n){const i=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),pi.crossVectors(n,rn),pi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),pi.crossVectors(n,rn)),pi.normalize(),Fr.crossVectors(rn,pi),i[0]=pi.x,i[4]=Fr.x,i[8]=rn.x,i[1]=pi.y,i[5]=Fr.y,i[9]=rn.y,i[2]=pi.z,i[6]=Fr.z,i[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],w=n[3],M=n[7],v=n[11],D=n[15],E=i[0],R=i[4],I=i[8],b=i[12],x=i[1],A=i[5],F=i[9],C=i[13],U=i[2],$=i[6],z=i[10],q=i[14],O=i[3],nt=i[7],dt=i[11],_t=i[15];return r[0]=a*E+o*x+c*U+l*O,r[4]=a*R+o*A+c*$+l*nt,r[8]=a*I+o*F+c*z+l*dt,r[12]=a*b+o*C+c*q+l*_t,r[1]=h*E+u*x+f*U+p*O,r[5]=h*R+u*A+f*$+p*nt,r[9]=h*I+u*F+f*z+p*dt,r[13]=h*b+u*C+f*q+p*_t,r[2]=g*E+_*x+m*U+d*O,r[6]=g*R+_*A+m*$+d*nt,r[10]=g*I+_*F+m*z+d*dt,r[14]=g*b+_*C+m*q+d*_t,r[3]=w*E+M*x+v*U+D*O,r[7]=w*R+M*A+v*$+D*nt,r[11]=w*I+M*F+v*z+D*dt,r[15]=w*b+M*C+v*q+D*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*c*u-i*l*u-r*o*f+n*l*f+i*o*p-n*c*p)+_*(+e*c*p-e*l*f+r*a*f-i*a*p+i*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+d*(-i*o*h-e*c*u+e*o*f+i*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],w=u*m*l-_*f*l+_*c*p-o*m*p-u*c*d+o*f*d,M=g*f*l-h*m*l-g*c*p+a*m*p+h*c*d-a*f*d,v=h*_*l-g*u*l+g*o*p-a*_*p-h*o*d+a*u*d,D=g*u*c-h*_*c-g*o*f+a*_*f+h*o*m-a*u*m,E=e*w+n*M+i*v+r*D;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=w*R,t[1]=(_*f*r-u*m*r-_*i*p+n*m*p+u*i*d-n*f*d)*R,t[2]=(o*m*r-_*c*r+_*i*l-n*m*l-o*i*d+n*c*d)*R,t[3]=(u*c*r-o*f*r-u*i*l+n*f*l+o*i*p-n*c*p)*R,t[4]=M*R,t[5]=(h*m*r-g*f*r+g*i*p-e*m*p-h*i*d+e*f*d)*R,t[6]=(g*c*r-a*m*r-g*i*l+e*m*l+a*i*d-e*c*d)*R,t[7]=(a*f*r-h*c*r+h*i*l-e*f*l-a*i*p+e*c*p)*R,t[8]=v*R,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*d-e*u*d)*R,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*d+e*o*d)*R,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*R,t[12]=D*R,t[13]=(h*_*i-g*u*i+g*n*f-e*_*f-h*n*m+e*u*m)*R,t[14]=(g*o*i-a*_*i-g*n*c+e*_*c+a*n*m-e*o*m)*R,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*f+e*o*f)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,g=r*u,_=a*h,m=a*u,d=o*u,w=c*l,M=c*h,v=c*u,D=n.x,E=n.y,R=n.z;return i[0]=(1-(_+d))*D,i[1]=(p+v)*D,i[2]=(g-M)*D,i[3]=0,i[4]=(p-v)*E,i[5]=(1-(f+d))*E,i[6]=(m+w)*E,i[7]=0,i[8]=(g+M)*R,i[9]=(m-w)*R,i[10]=(1-(f+_))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=cs.set(i[0],i[1],i[2]).length();const a=cs.set(i[4],i[5],i[6]).length(),o=cs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);const l=1/r,h=1/a,u=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=ei){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let p,g;if(o===ei)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Aa)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ei){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*l,p=(n+i)*h;let g,_;if(o===ei)g=(a+r)*u,_=-2*u;else if(o===Aa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const cs=new L,bn=new ye,gd=new L(0,0,0),_d=new L(1,1,1),pi=new L,Fr=new L,rn=new L,_c=new ye,vc=new Gn;class xn{constructor(t=0,e=0,n=0,i=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _c.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vc.setFromEuler(this),this.setFromQuaternion(vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class iu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vd=0;const xc=new L,hs=new Gn,$n=new ye,kr=new L,Ys=new L,xd=new L,Md=new Gn,Mc=new L(1,0,0),yc=new L(0,1,0),Sc=new L(0,0,1),bc={type:"added"},yd={type:"removed"},us={type:"childadded",child:null},oo={type:"childremoved",child:null};class ke extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new L,e=new xn,n=new Gn,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ye},normalMatrix:{value:new se}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new iu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(Mc,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(Sc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mc,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(Sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ys,kr,this.up):$n.lookAt(kr,Ys,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),hs.setFromRotationMatrix($n),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bc),us.child=t,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),oo.child=t,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bc),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ke.DEFAULT_UP=new L(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new L,Yn=new L,lo=new L,Zn=new L,fs=new L,ds=new L,wc=new L,co=new L,ho=new L,uo=new L,fo=new Ie,po=new Ie,mo=new Ie;class vn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wn.subVectors(t,e),i.cross(wn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){wn.subVectors(i,e),Yn.subVectors(n,e),lo.subVectors(t,e);const a=wn.dot(wn),o=wn.dot(Yn),c=wn.dot(lo),l=Yn.dot(Yn),h=Yn.dot(lo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(a,Zn.y),c.addScaledVector(o,Zn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(t,e),po.fromBufferAttribute(t,n),mo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(fo,r.x),a.addScaledVector(po,r.y),a.addScaledVector(mo,r.z),a}static isFrontFacing(t,e,n,i){return wn.subVectors(n,e),Yn.subVectors(t,e),wn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),wn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;fs.subVectors(i,n),ds.subVectors(r,n),co.subVectors(t,n);const c=fs.dot(co),l=ds.dot(co);if(c<=0&&l<=0)return e.copy(n);ho.subVectors(t,i);const h=fs.dot(ho),u=ds.dot(ho);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(fs,a);uo.subVectors(t,r);const p=fs.dot(uo),g=ds.dot(uo);if(g>=0&&p<=g)return e.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ds,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return wc.subVectors(r,i),o=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(wc,o);const d=1/(m+_+f);return a=_*d,o=f*d,e.copy(n).addScaledVector(fs,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Or={h:0,s:0,l:0};function go(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=ql(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=go(a,r,t+1/3),this.g=go(a,r,t),this.b=go(a,r,t-1/3)}return ue.toWorkingColorSpace(this,i),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){const n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return ue.fromWorkingColorSpace(We.copy(this),t),Math.round(He(We.r*255,0,255))*65536+Math.round(He(We.g*255,0,255))*256+Math.round(He(We.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(We.copy(this),e);const n=We.r,i=We.g,r=We.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=ln){ue.fromWorkingColorSpace(We.copy(this),t);const e=We.r,n=We.g,i=We.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Or);const n=hr(mi.h,Or.h,e),i=hr(mi.s,Or.s,e),r=hr(mi.l,Or.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new $t;$t.NAMES=su;let Sd=0;class ts extends zs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Bn(),this.name="",this.blending=As,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Vo,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class un extends ts{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new L,Br=new gt;class nn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Al&&(t.usage=this.usage),t}}class ru extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class au extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ee extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let bd=0;const mn=new ye,_o=new ke,ps=new L,an=new Qi,Zs=new Qi,Ge=new L;class Ke extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qh(t)?au:ru)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return _o.lookAt(t),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(an.min,Zs.min),an.expandByPoint(Ge),Ge.addVectors(an.max,Zs.max),an.expandByPoint(Ge)):(an.expandByPoint(Zs.min),an.expandByPoint(Zs.max))}an.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ge.fromBufferAttribute(o,l),c&&(ps.fromBufferAttribute(t,l),Ge.add(ps)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new L,c[I]=new L;const l=new L,h=new L,u=new L,f=new gt,p=new gt,g=new gt,_=new L,m=new L;function d(I,b,x){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),p.sub(f),g.sub(f);const A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),o[I].add(_),o[b].add(_),o[x].add(_),c[I].add(m),c[b].add(m),c[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,b=w.length;I<b;++I){const x=w[I],A=x.start,F=x.count;for(let C=A,U=A+F;C<U;C+=3)d(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const M=new L,v=new L,D=new L,E=new L;function R(I){D.fromBufferAttribute(i,I),E.copy(D);const b=o[I];M.copy(b),M.sub(D.multiplyScalar(D.dot(b))).normalize(),v.crossVectors(E,b);const A=v.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,A)}for(let I=0,b=w.length;I<b;++I){const x=w[I],A=x.start,F=x.count;for(let C=A,U=A+F;C<U;C+=3)R(t.getX(C+0)),R(t.getX(C+1)),R(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new nn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ke,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tc=new ye,Li=new nu,zr=new Gs,Ec=new L,Gr=new L,Hr=new L,Vr=new L,vo=new L,Wr=new L,Ac=new L,Xr=new L;class et extends ke{constructor(t=new Ke,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Wr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(vo.fromBufferAttribute(u,t),a?Wr.addScaledVector(vo,h):Wr.addScaledVector(vo.sub(e),h))}e.add(Wr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(zr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(zr,Ec)===null||Li.origin.distanceToSquared(Ec)>(t.far-t.near)**2))&&(Tc.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Tc),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,D=M;v<D;v+=3){const E=o.getX(v),R=o.getX(v+1),I=o.getX(v+2);i=qr(this,d,t,n,l,h,u,E,R,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const w=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);i=qr(this,a,t,n,l,h,u,w,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,D=M;v<D;v+=3){const E=v,R=v+1,I=v+2;i=qr(this,d,t,n,l,h,u,E,R,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const w=m,M=m+1,v=m+2;i=qr(this,a,t,n,l,h,u,w,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function wd(s,t,e,n,i,r,a,o){let c;if(t.side===Ye?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===wi,o),c===null)return null;Xr.copy(o),Xr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Xr);return l<e.near||l>e.far?null:{distance:l,point:Xr.clone(),object:s}}function qr(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Gr),s.getVertexPosition(c,Hr),s.getVertexPosition(l,Vr);const h=wd(s,t,e,n,Gr,Hr,Vr,Ac);if(h){const u=new L;vn.getBarycoord(Ac,Gr,Hr,Vr,u),i&&(h.uv=vn.getInterpolatedAttribute(i,o,c,l,u,new gt)),r&&(h.uv1=vn.getInterpolatedAttribute(r,o,c,l,u,new gt)),a&&(h.normal=vn.getInterpolatedAttribute(a,o,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new L,materialIndex:0};vn.getNormal(Gr,Hr,Vr,f.normal),h.face=f,h.barycoord=u}return h}class jt extends Ke{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function g(_,m,d,w,M,v,D,E,R,I,b){const x=v/R,A=D/I,F=v/2,C=D/2,U=E/2,$=R+1,z=I+1;let q=0,O=0;const nt=new L;for(let dt=0;dt<z;dt++){const _t=dt*A-C;for(let K=0;K<$;K++){const ot=K*x-F;nt[_]=ot*w,nt[m]=_t*M,nt[d]=U,l.push(nt.x,nt.y,nt.z),nt[_]=0,nt[m]=0,nt[d]=E>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(K/R),u.push(1-dt/I),q+=1}}for(let dt=0;dt<I;dt++)for(let _t=0;_t<R;_t++){const K=f+_t+$*dt,ot=f+_t+$*(dt+1),V=f+(_t+1)+$*(dt+1),J=f+(_t+1)+$*dt;c.push(K,ot,J),c.push(ot,V,J),O+=6}o.addGroup(p,O,b),p+=O,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){const t={};for(let e=0;e<s.length;e++){const n=Fs(s[e]);for(const i in n)t[i]=n[i]}return t}function Td(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ou(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const lu={clone:Fs,merge:je};var Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends ts{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class cu extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new L,Rc=new gt,Cc=new gt;class _n extends cu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Rc,Cc),e.subVectors(Cc,Rc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ms=-90,gs=1;class Rd extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new _n(ms,gs,t,e);i.layers=this.layers,this.add(i);const r=new _n(ms,gs,t,e);r.layers=this.layers,this.add(r);const a=new _n(ms,gs,t,e);a.layers=this.layers,this.add(a);const o=new _n(ms,gs,t,e);o.layers=this.layers,this.add(o);const c=new _n(ms,gs,t,e);c.layers=this.layers,this.add(c);const l=new _n(ms,gs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hu extends Ze{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cd extends Zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new hu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jt(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Si});r.uniforms.tEquirect.value=e;const a=new et(i,r),o=e.minFilter;return e.minFilter===Vi&&(e.minFilter=kn),new Rd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const xo=new L,Pd=new L,Ld=new se;class Ni{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=xo.subVectors(n,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(xo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ld.getNormalMatrix(t),i=this.coplanarPoint(xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new Gs,$r=new L;class $l{constructor(t=new Ni,e=new Ni,n=new Ni,i=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],p=i[8],g=i[9],_=i[10],m=i[11],d=i[12],w=i[13],M=i[14],v=i[15];if(n[0].setComponents(c-r,f-l,m-p,v-d).normalize(),n[1].setComponents(c+r,f+l,m+p,v+d).normalize(),n[2].setComponents(c+a,f+h,m+g,v+w).normalize(),n[3].setComponents(c-a,f-h,m-g,v-w).normalize(),n[4].setComponents(c-o,f-u,m-_,v-M).normalize(),e===ei)n[5].setComponents(c+o,f+u,m+_,v+M).normalize();else if(e===Aa)n[5].setComponents(o,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if($r.x=i.normal.x>0?t.max.x:t.min.x,$r.y=i.normal.y>0?t.max.y:t.min.y,$r.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function uu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Dd(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}class gn extends Ke{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,f=e/c,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){const w=d*f-a;for(let M=0;M<l;M++){const v=M*u-r;g.push(v,-w,0),_.push(0,0,1),m.push(M/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let w=0;w<o;w++){const M=w+l*d,v=w+l*(d+1),D=w+1+l*(d+1),E=w+1+l*d;p.push(M,v,E),p.push(v,D,E)}this.setIndex(p),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ud=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bd=`#ifdef USE_AOMAP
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
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gd=`#ifdef USE_BATCHING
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
#endif`,Hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,$d=`#ifdef USE_BUMPMAP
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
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
#endif`,np=`#define PI 3.141592653589793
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
} // validated`,ip=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sp=`vec3 transformedNormal = objectNormal;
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
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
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
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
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
#endif`,Lp=`struct PhysicalMaterial {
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
}`,Dp=`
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Np=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,S0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,z0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,tm=`#define PHONG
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
}`,em=`#define PHONG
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
}`,nm=`#define STANDARD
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
}`,im=`#define STANDARD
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
}`,sm=`#define TOON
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
}`,rm=`#define TOON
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
}`,am=`uniform float size;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 color;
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
}`,hm=`uniform float rotation;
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
}`,um=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Id,alphahash_pars_fragment:Ud,alphamap_fragment:Nd,alphamap_pars_fragment:Fd,alphatest_fragment:kd,alphatest_pars_fragment:Od,aomap_fragment:Bd,aomap_pars_fragment:zd,batching_pars_vertex:Gd,batching_vertex:Hd,begin_vertex:Vd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:qd,bumpmap_pars_fragment:$d,clipping_planes_fragment:Yd,clipping_planes_pars_fragment:Zd,clipping_planes_pars_vertex:Kd,clipping_planes_vertex:Jd,color_fragment:jd,color_pars_fragment:Qd,color_pars_vertex:tp,color_vertex:ep,common:np,cube_uv_reflection_fragment:ip,defaultnormal_vertex:sp,displacementmap_pars_vertex:rp,displacementmap_vertex:ap,emissivemap_fragment:op,emissivemap_pars_fragment:lp,colorspace_fragment:cp,colorspace_pars_fragment:hp,envmap_fragment:up,envmap_common_pars_fragment:fp,envmap_pars_fragment:dp,envmap_pars_vertex:pp,envmap_physical_pars_fragment:Tp,envmap_vertex:mp,fog_vertex:gp,fog_pars_vertex:_p,fog_fragment:vp,fog_pars_fragment:xp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:yp,lights_lambert_fragment:Sp,lights_lambert_pars_fragment:bp,lights_pars_begin:wp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Ap,lights_phong_fragment:Rp,lights_phong_pars_fragment:Cp,lights_physical_fragment:Pp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Dp,lights_fragment_maps:Ip,lights_fragment_end:Up,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:Op,map_fragment:Bp,map_pars_fragment:zp,map_particle_fragment:Gp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Xp,morphcolor_vertex:qp,morphnormal_vertex:$p,morphtarget_pars_vertex:Yp,morphtarget_vertex:Zp,normal_fragment_begin:Kp,normal_fragment_maps:Jp,normal_pars_fragment:jp,normal_pars_vertex:Qp,normal_vertex:t0,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:a0,packing:o0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:h0,dithering_pars_fragment:u0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:_0,skinbase_vertex:v0,skinning_pars_vertex:x0,skinning_vertex:M0,skinnormal_vertex:y0,specularmap_fragment:S0,specularmap_pars_fragment:b0,tonemapping_fragment:w0,tonemapping_pars_fragment:T0,transmission_fragment:E0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:L0,background_vert:D0,background_frag:I0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:F0,cube_frag:k0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:z0,distanceRGBA_frag:G0,equirect_vert:H0,equirect_frag:V0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:$0,meshlambert_vert:Y0,meshlambert_frag:Z0,meshmatcap_vert:K0,meshmatcap_frag:J0,meshnormal_vert:j0,meshnormal_frag:Q0,meshphong_vert:tm,meshphong_frag:em,meshphysical_vert:nm,meshphysical_frag:im,meshtoon_vert:sm,meshtoon_frag:rm,points_vert:am,points_frag:om,shadow_vert:lm,shadow_frag:cm,sprite_vert:hm,sprite_frag:um},bt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Un={basic:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new $t(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:je([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:je([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new $t(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:je([bt.points,bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:je([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:je([bt.common,bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:je([bt.sprite,bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:je([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:je([bt.lights,bt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Un.physical={uniforms:je([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Yr={r:0,b:0,g:0},Ii=new xn,fm=new ye;function dm(s,t,e,n,i,r,a){const o=new $t(0);let c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function _(w){let M=!1;const v=g(w);v===null?d(o,c):v&&v.isColor&&(d(v,1),M=!0);const D=s.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,M){const v=g(M);v&&(v.isCubeTexture||v.mapping===za)?(h===void 0&&(h=new et(new jt(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Fs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ii.copy(M.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(Ii)),h.material.toneMapped=ue.getTransfer(v.colorSpace)!==Se,(u!==v||f!==v.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new et(new gn(2,2),new zn({name:"BackgroundMaterial",uniforms:Fs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(v.colorSpace)!==Se,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,p=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function d(w,M){w.getRGB(Yr,ou(s)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),c=M,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,d(o,c)},render:_,addToRenderList:m}}function pm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(x,A,F,C,U){let $=!1;const z=u(C,F,A);r!==z&&(r=z,l(r.object)),$=p(x,C,F,U),$&&g(x,C,F,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(x,A,F,C),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function u(x,A,F){const C=F.wireframe===!0;let U=n[x.id];U===void 0&&(U={},n[x.id]=U);let $=U[A.id];$===void 0&&($={},U[A.id]=$);let z=$[C];return z===void 0&&(z=f(c()),$[C]=z),z}function f(x){const A=[],F=[],C=[];for(let U=0;U<e;U++)A[U]=0,F[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:F,attributeDivisors:C,object:x,attributes:{},index:null}}function p(x,A,F,C){const U=r.attributes,$=A.attributes;let z=0;const q=F.getAttributes();for(const O in q)if(q[O].location>=0){const dt=U[O];let _t=$[O];if(_t===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(_t=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(_t=x.instanceColor)),dt===void 0||dt.attribute!==_t||_t&&dt.data!==_t.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function g(x,A,F,C){const U={},$=A.attributes;let z=0;const q=F.getAttributes();for(const O in q)if(q[O].location>=0){let dt=$[O];dt===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(dt=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(dt=x.instanceColor));const _t={};_t.attribute=dt,dt&&dt.data&&(_t.data=dt.data),U[O]=_t,z++}r.attributes=U,r.attributesNum=z,r.index=C}function _(){const x=r.newAttributes;for(let A=0,F=x.length;A<F;A++)x[A]=0}function m(x){d(x,0)}function d(x,A){const F=r.newAttributes,C=r.enabledAttributes,U=r.attributeDivisors;F[x]=1,C[x]===0&&(s.enableVertexAttribArray(x),C[x]=1),U[x]!==A&&(s.vertexAttribDivisor(x,A),U[x]=A)}function w(){const x=r.newAttributes,A=r.enabledAttributes;for(let F=0,C=A.length;F<C;F++)A[F]!==x[F]&&(s.disableVertexAttribArray(F),A[F]=0)}function M(x,A,F,C,U,$,z){z===!0?s.vertexAttribIPointer(x,A,F,U,$):s.vertexAttribPointer(x,A,F,C,U,$)}function v(x,A,F,C){_();const U=C.attributes,$=F.getAttributes(),z=A.defaultAttributeValues;for(const q in $){const O=$[q];if(O.location>=0){let nt=U[q];if(nt===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor)),nt!==void 0){const dt=nt.normalized,_t=nt.itemSize,K=t.get(nt);if(K===void 0)continue;const ot=K.buffer,V=K.type,J=K.bytesPerElement,ut=V===s.INT||V===s.UNSIGNED_INT||nt.gpuType===Bl;if(nt.isInterleavedBufferAttribute){const X=nt.data,j=X.stride,pt=nt.offset;if(X.isInstancedInterleavedBuffer){for(let Mt=0;Mt<O.locationSize;Mt++)d(O.location+Mt,X.meshPerAttribute);x.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Mt=0;Mt<O.locationSize;Mt++)m(O.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,ot);for(let Mt=0;Mt<O.locationSize;Mt++)M(O.location+Mt,_t/O.locationSize,V,dt,j*J,(pt+_t/O.locationSize*Mt)*J,ut)}else{if(nt.isInstancedBufferAttribute){for(let X=0;X<O.locationSize;X++)d(O.location+X,nt.meshPerAttribute);x.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let X=0;X<O.locationSize;X++)m(O.location+X);s.bindBuffer(s.ARRAY_BUFFER,ot);for(let X=0;X<O.locationSize;X++)M(O.location+X,_t/O.locationSize,V,dt,_t*J,_t/O.locationSize*X*J,ut)}}else if(z!==void 0){const dt=z[q];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(O.location,dt);break;case 3:s.vertexAttrib3fv(O.location,dt);break;case 4:s.vertexAttrib4fv(O.location,dt);break;default:s.vertexAttrib1fv(O.location,dt)}}}}w()}function D(){I();for(const x in n){const A=n[x];for(const F in A){const C=A[F];for(const U in C)h(C[U].object),delete C[U];delete A[F]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;const A=n[x.id];for(const F in A){const C=A[F];for(const U in C)h(C[U].object),delete C[U];delete A[F]}delete n[x.id]}function R(x){for(const A in n){const F=n[A];if(F[x.id]===void 0)continue;const C=F[x.id];for(const U in C)h(C[U].object),delete C[U];delete F[x.id]}}function I(){b(),a=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function mm(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function gm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==Rn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const I=R===br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ai&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==On&&!I)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:D,maxSamples:E}}function _m(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Ni,o=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const w=r?0:n,M=w*4;let v=d.clippingState||null;c.value=v,v=h(g,f,M,p);for(let D=0;D!==M;++D)v[D]=e[D];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const d=p+_*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,v=p;M!==_;++M,v+=4)a.copy(u[M]).applyMatrix4(w,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function vm(s){let t=new WeakMap;function e(a,o){return o===Jo?a.mapping=Ds:o===jo&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Jo||o===jo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Cd(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class fu extends cu{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ws=4,Pc=[.125,.215,.35,.446,.526,.582],Bi=20,Mo=new fu,Lc=new $t;let yo=null,So=0,bo=0,wo=!1;const Fi=(1+Math.sqrt(5))/2,_s=1/Fi,Dc=[new L(-Fi,_s,0),new L(Fi,_s,0),new L(-_s,0,Fi),new L(_s,0,Fi),new L(0,Fi,-_s),new L(0,Fi,_s),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Ic{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){yo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yo,So,bo),this._renderer.xr.enabled=wo,t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:br,format:Rn,colorSpace:Bs,depthBuffer:!1},i=Uc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xm(r)),this._blurMaterial=Mm(r,t,e)}return i}_compileMaterial(t){const e=new et(this._lodPlanes[0],t);this._renderer.compile(e,Mo)}_sceneToCubeUV(t,e,n,i){const o=new _n(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Lc),h.toneMapping=bi,h.autoClear=!1;const p=new un({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new et(new jt,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Lc),_=!0);for(let d=0;d<6;d++){const w=d%3;w===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):w===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));const M=this._cubeSize;Zr(i,w*M,d>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ds||t.mapping===Is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Zr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Mo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dc[(i-r-1)%Dc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new et(this._lodPlanes[i],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);const d=[];let w=0;for(let R=0;R<Bi;++R){const I=R/_,b=Math.exp(-I*I/2);d.push(b),R===0?w+=b:R<m&&(w+=2*b)}for(let R=0;R<d.length;R++)d[R]=d[R]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const v=this._sizeLods[i],D=3*v*(i>M-ws?i-M+ws:0),E=4*(this._cubeSize-v);Zr(e,D,E,3*v,2*v),c.setRenderTarget(e),c.render(u,Mo)}}function xm(s){const t=[],e=[],n=[];let i=s;const r=s-ws+1+Pc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-ws?c=Pc[a-s+ws-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,w=new Float32Array(_*g*p),M=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let E=0;E<p;E++){const R=E%3*2/3-1,I=E>2?0:-1,b=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];w.set(b,_*g*E),M.set(f,m*g*E);const x=[E,E,E,E,E,E];v.set(x,d*g*E)}const D=new Ke;D.setAttribute("position",new nn(w,_)),D.setAttribute("uv",new nn(M,m)),D.setAttribute("faceIndex",new nn(v,d)),t.push(D),i>ws&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uc(s,t,e){const n=new Zi(s,t,e);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Mm(s,t,e){const n=new Float32Array(Bi),i=new L(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Nc(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Fc(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function ym(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Jo||c===jo,h=c===Ds||c===Is;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ic(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return l&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Ic(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Sm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ar("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bm(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",a),delete i[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],s.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],s.ARRAY_BUFFER)}}function l(u){const f=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const w=p.array;_=p.version;for(let M=0,v=w.length;M<v;M+=3){const D=w[M+0],E=w[M+1],R=w[M+2];f.push(D,E,E,R,R,D)}}else if(g!==void 0){const w=g.array;_=g.version;for(let M=0,v=w.length/3-1;M<v;M+=3){const D=M+0,E=M+1,R=M+2;f.push(D,E,E,R,R,D)}}else return;const m=new(Qh(f)?au:ru)(f,1);m.version=_;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function wm(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){s.drawElements(n,p,r,f*a),e.update(p,n,1)}function l(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*_[w];e.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Em(s,t,e){const n=new WeakMap,i=new Ie;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const E=new Float32Array(v*D*4*u),R=new eu(E,v,D,u);R.type=On,R.needsUpdate=!0;const I=M*4;for(let x=0;x<u;x++){const A=m[x],F=d[x],C=w[x],U=v*D*4*x;for(let $=0;$<A.count;$++){const z=$*I;p===!0&&(i.fromBufferAttribute(A,$),E[U+z+0]=i.x,E[U+z+1]=i.y,E[U+z+2]=i.z,E[U+z+3]=0),g===!0&&(i.fromBufferAttribute(F,$),E[U+z+4]=i.x,E[U+z+5]=i.y,E[U+z+6]=i.z,E[U+z+7]=0),_===!0&&(i.fromBufferAttribute(C,$),E[U+z+8]=i.x,E[U+z+9]=i.y,E[U+z+10]=i.z,E[U+z+11]=C.itemSize===4?i.w:1)}}f={count:u,texture:R,size:new gt(v,D)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Am(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class du extends Ze{constructor(t,e,n,i,r,a,o,c,l,h=Rs){if(h!==Rs&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rs&&(n=Yi),n===void 0&&h===Ns&&(n=Us),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:fn,this.minFilter=c!==void 0?c:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const pu=new Ze,kc=new du(1,1),mu=new eu,gu=new pd,_u=new hu,Oc=[],Bc=[],zc=new Float32Array(16),Gc=new Float32Array(9),Hc=new Float32Array(4);function Hs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Oc[i];if(r===void 0&&(r=new Float32Array(i),Oc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ha(s,t){let e=Bc[t];e===void 0&&(e=new Int32Array(t),Bc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Rm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function Pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function Lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function Dm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Hc.set(n),s.uniformMatrix2fv(this.addr,!1,Hc),ze(e,n)}}function Im(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Gc.set(n),s.uniformMatrix3fv(this.addr,!1,Gc),ze(e,n)}}function Um(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;zc.set(n),s.uniformMatrix4fv(this.addr,!1,zc),ze(e,n)}}function Nm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function km(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function Om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function Bm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function Gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function Hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function Vm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(kc.compareFunction=jh,r=kc):r=pu,e.setTexture2D(t||r,i)}function Wm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gu,i)}function Xm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||_u,i)}function qm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mu,i)}function $m(s){switch(s){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Lm;case 35674:return Dm;case 35675:return Im;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Fm;case 35668:case 35672:return km;case 35669:case 35673:return Om;case 5125:return Bm;case 36294:return zm;case 36295:return Gm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}function Ym(s,t){s.uniform1fv(this.addr,t)}function Zm(s,t){const e=Hs(t,this.size,2);s.uniform2fv(this.addr,e)}function Km(s,t){const e=Hs(t,this.size,3);s.uniform3fv(this.addr,e)}function Jm(s,t){const e=Hs(t,this.size,4);s.uniform4fv(this.addr,e)}function jm(s,t){const e=Hs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Qm(s,t){const e=Hs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function tg(s,t){const e=Hs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function eg(s,t){s.uniform1iv(this.addr,t)}function ng(s,t){s.uniform2iv(this.addr,t)}function ig(s,t){s.uniform3iv(this.addr,t)}function sg(s,t){s.uniform4iv(this.addr,t)}function rg(s,t){s.uniform1uiv(this.addr,t)}function ag(s,t){s.uniform2uiv(this.addr,t)}function og(s,t){s.uniform3uiv(this.addr,t)}function lg(s,t){s.uniform4uiv(this.addr,t)}function cg(s,t,e){const n=this.cache,i=t.length,r=Ha(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||pu,r[a])}function hg(s,t,e){const n=this.cache,i=t.length,r=Ha(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||gu,r[a])}function ug(s,t,e){const n=this.cache,i=t.length,r=Ha(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||_u,r[a])}function fg(s,t,e){const n=this.cache,i=t.length,r=Ha(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||mu,r[a])}function dg(s){switch(s){case 5126:return Ym;case 35664:return Zm;case 35665:return Km;case 35666:return Jm;case 35674:return jm;case 35675:return Qm;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return og;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return fg}}class pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$m(e.type)}}class mg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dg(e.type)}}class gg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const To=/(\w+)(\])?(\[|\.)?/g;function Vc(s,t){s.seq.push(t),s.map[t.id]=t}function _g(s,t,e){const n=s.name,i=n.length;for(To.lastIndex=0;;){const r=To.exec(n),a=To.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Vc(e,l===void 0?new pg(o,s,t):new mg(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new gg(o),Vc(e,u)),e=u}}}class ba{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);_g(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Wc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const vg=37297;let xg=0;function Mg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Xc=new se;function yg(s){ue._getMatrix(Xc,ue.workingColorSpace,s);const t=`mat3( ${Xc.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case Ga:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function qc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Mg(s.getShaderSource(t),a)}else return i}function Sg(s,t){const e=yg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bg(s,t){let e;switch(t){case Af:e="Linear";break;case Rf:e="Reinhard";break;case Cf:e="Cineon";break;case zh:e="ACESFilmic";break;case Lf:e="AgX";break;case Df:e="Neutral";break;case Pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Kr=new L;function wg(){ue.getLuminanceCoefficients(Kr);const s=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function Eg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ag(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function or(s){return s!==""}function $c(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(s){return s.replace(Rg,Pg)}const Cg=new Map;function Pg(s,t){let e=oe[t];if(e===void 0){const n=Cg.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rl(e)}const Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(s){return s.replace(Lg,Dg)}function Dg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Kc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ig(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Oh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ug(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ds:case Is:t="ENVMAP_TYPE_CUBE";break;case za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ng(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Is:t="ENVMAP_MODE_REFRACTION";break}return t}function Fg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Bh:t="ENVMAP_BLENDING_MULTIPLY";break;case Tf:t="ENVMAP_BLENDING_MIX";break;case Ef:t="ENVMAP_BLENDING_ADD";break}return t}function kg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Og(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Ig(e),l=Ug(e),h=Ng(e),u=Fg(e),f=kg(e),p=Tg(e),g=Eg(r),_=i.createProgram();let m,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(or).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(or).join(`
`),d.length>0&&(d+=`
`)):(m=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),d=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?oe.tonemapping_pars_fragment:"",e.toneMapping!==bi?bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Sg("linearToOutputTexel",e.outputColorSpace),wg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),a=Rl(a),a=$c(a,e),a=Yc(a,e),o=Rl(o),o=$c(o,e),o=Yc(o,e),a=Zc(a),o=Zc(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=w+m+a,v=w+d+o,D=Wc(i,i.VERTEX_SHADER,M),E=Wc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,D),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(A){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(_).trim(),C=i.getShaderInfoLog(D).trim(),U=i.getShaderInfoLog(E).trim();let $=!0,z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,D,E);else{const q=qc(i,D,"vertex"),O=qc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+q+`
`+O)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(C===""||U==="")&&(z=!1);z&&(A.diagnostics={runnable:$,programLog:F,vertexShader:{log:C,prefix:m},fragmentShader:{log:U,prefix:d}})}i.deleteShader(D),i.deleteShader(E),I=new ba(i,_),b=Ag(i,_)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,vg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=E,this}let Bg=0;class zg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Gg(t),e.set(t,n)),n}}class Gg{constructor(t){this.id=Bg++,this.code=t,this.usedTimes=0}}function Hg(s,t,e,n,i,r,a){const o=new iu,c=new zg,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,x,A,F,C){const U=F.fog,$=C.geometry,z=b.isMeshStandardMaterial?F.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),O=q&&q.mapping===za?q.image.height:null,nt=g[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const dt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_t=dt!==void 0?dt.length:0;let K=0;$.morphAttributes.position!==void 0&&(K=1),$.morphAttributes.normal!==void 0&&(K=2),$.morphAttributes.color!==void 0&&(K=3);let ot,V,J,ut;if(nt){const he=Un[nt];ot=he.vertexShader,V=he.fragmentShader}else ot=b.vertexShader,V=b.fragmentShader,c.update(b),J=c.getVertexShaderID(b),ut=c.getFragmentShaderID(b);const X=s.getRenderTarget(),j=s.state.buffers.depth.getReversed(),pt=C.isInstancedMesh===!0,Mt=C.isBatchedMesh===!0,Et=!!b.map,it=!!b.matcap,ct=!!q,P=!!b.aoMap,Lt=!!b.lightMap,lt=!!b.bumpMap,St=!!b.normalMap,mt=!!b.displacementMap,Wt=!!b.emissiveMap,Rt=!!b.metalnessMap,T=!!b.roughnessMap,y=b.anisotropy>0,W=b.clearcoat>0,Y=b.dispersion>0,rt=b.iridescence>0,Q=b.sheen>0,Ot=b.transmission>0,yt=y&&!!b.anisotropyMap,Dt=W&&!!b.clearcoatMap,ae=W&&!!b.clearcoatNormalMap,ht=W&&!!b.clearcoatRoughnessMap,Nt=rt&&!!b.iridescenceMap,qt=rt&&!!b.iridescenceThicknessMap,Zt=Q&&!!b.sheenColorMap,Ut=Q&&!!b.sheenRoughnessMap,le=!!b.specularMap,Qt=!!b.specularColorMap,pe=!!b.specularIntensityMap,B=Ot&&!!b.transmissionMap,wt=Ot&&!!b.thicknessMap,Z=!!b.gradientMap,at=!!b.alphaMap,Ct=b.alphaTest>0,Tt=!!b.alphaHash,te=!!b.extensions;let de=bi;b.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(de=s.toneMapping);const Ue={shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:ot,fragmentShader:V,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:ut,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Mt,batchingColor:Mt&&C._colorsTexture!==null,instancing:pt,instancingColor:pt&&C.instanceColor!==null,instancingMorph:pt&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?s.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Bs,alphaToCoverage:!!b.alphaToCoverage,map:Et,matcap:it,envMap:ct,envMapMode:ct&&q.mapping,envMapCubeUVHeight:O,aoMap:P,lightMap:Lt,bumpMap:lt,normalMap:St,displacementMap:f&&mt,emissiveMap:Wt,normalMapObjectSpace:St&&b.normalMapType===Ff,normalMapTangentSpace:St&&b.normalMapType===Jh,metalnessMap:Rt,roughnessMap:T,anisotropy:y,anisotropyMap:yt,clearcoat:W,clearcoatMap:Dt,clearcoatNormalMap:ae,clearcoatRoughnessMap:ht,dispersion:Y,iridescence:rt,iridescenceMap:Nt,iridescenceThicknessMap:qt,sheen:Q,sheenColorMap:Zt,sheenRoughnessMap:Ut,specularMap:le,specularColorMap:Qt,specularIntensityMap:pe,transmission:Ot,transmissionMap:B,thicknessMap:wt,gradientMap:Z,opaque:b.transparent===!1&&b.blending===As&&b.alphaToCoverage===!1,alphaMap:at,alphaTest:Ct,alphaHash:Tt,combine:b.combine,mapUv:Et&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:Lt&&_(b.lightMap.channel),bumpMapUv:lt&&_(b.bumpMap.channel),normalMapUv:St&&_(b.normalMap.channel),displacementMapUv:mt&&_(b.displacementMap.channel),emissiveMapUv:Wt&&_(b.emissiveMap.channel),metalnessMapUv:Rt&&_(b.metalnessMap.channel),roughnessMapUv:T&&_(b.roughnessMap.channel),anisotropyMapUv:yt&&_(b.anisotropyMap.channel),clearcoatMapUv:Dt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ae&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(b.sheenRoughnessMap.channel),specularMapUv:le&&_(b.specularMap.channel),specularColorMapUv:Qt&&_(b.specularColorMap.channel),specularIntensityMapUv:pe&&_(b.specularIntensityMap.channel),transmissionMapUv:B&&_(b.transmissionMap.channel),thicknessMapUv:wt&&_(b.thicknessMap.channel),alphaMapUv:at&&_(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(St||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!$.attributes.uv&&(Et||at),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:j,skinning:C.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:K,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:Et&&b.map.isVideoTexture===!0&&ue.getTransfer(b.map.colorSpace)===Se,decodeVideoTextureEmissive:Wt&&b.emissiveMap.isVideoTexture===!0&&ue.getTransfer(b.emissiveMap.colorSpace)===Se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===hn,flipSided:b.side===Ye,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:te&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&b.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function d(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)x.push(A),x.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(w(x,b),M(x,b),x.push(s.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function w(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function M(b,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){const x=g[b.type];let A;if(x){const F=Un[x];A=lu.clone(F.uniforms)}else A=b.uniforms;return A}function D(b,x){let A;for(let F=0,C=h.length;F<C;F++){const U=h[F];if(U.cacheKey===x){A=U,++A.usedTimes;break}}return A===void 0&&(A=new Og(s,x,b,r),h.push(A)),A}function E(b){if(--b.usedTimes===0){const x=h.indexOf(b);h[x]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:D,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:I}}function Vg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Wg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Jc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function jc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,p,g,_,m){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function o(u,f,p,g,_,m){const d=a(u,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):e.push(d)}function c(u,f,p,g,_,m){const d=a(u,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Wg),n.length>1&&n.sort(f||Jc),i.length>1&&i.sort(f||Jc)}function h(){for(let u=t,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function Xg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new jc,s.set(n,[a])):i>=r.length?(a=new jc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function qg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new $t};break;case"SpotLight":e={position:new L,direction:new L,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function $g(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Yg=0;function Zg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Kg(s){const t=new qg,e=$g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new ye,a=new ye;function o(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,w=0,M=0,v=0,D=0,E=0,R=0;l.sort(Zg);for(let b=0,x=l.length;b<x;b++){const A=l[b],F=A.color,C=A.intensity,U=A.distance,$=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=F.r*C,u+=F.g*C,f+=F.b*C;else if(A.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(A.sh.coefficients[z],C);R++}else if(A.isDirectionalLight){const z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const q=A.shadow,O=e.get(A);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=A.shadow.matrix,w++}n.directional[p]=z,p++}else if(A.isSpotLight){const z=t.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(F).multiplyScalar(C),z.distance=U,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,n.spot[_]=z;const q=A.shadow;if(A.map&&(n.spotLightMap[D]=A.map,D++,q.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[_]=q.matrix,A.castShadow){const O=e.get(A);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=$,v++}_++}else if(A.isRectAreaLight){const z=t.get(A);z.color.copy(F).multiplyScalar(C),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=z,m++}else if(A.isPointLight){const z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){const q=A.shadow,O=e.get(A);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,O.shadowCameraNear=q.camera.near,O.shadowCameraFar=q.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=z,g++}else if(A.isHemisphereLight){const z=t.get(A);z.skyColor.copy(A.color).multiplyScalar(C),z.groundColor.copy(A.groundColor).multiplyScalar(C),n.hemi[d]=z,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==w||I.numPointShadows!==M||I.numSpotShadows!==v||I.numSpotMaps!==D||I.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+D-E,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=w,I.numPointShadows=M,I.numSpotShadows=v,I.numSpotMaps=D,I.numLightProbes=R,n.version=Yg++)}function c(l,h){let u=0,f=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){const M=l[d];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(M.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Qc(s){const t=new Kg(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Jg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Qc(s),t.set(i,[o])):r>=a.length?(o=new Qc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class jg extends ts{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qg extends ts{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`;function n_(s,t,e){let n=new $l;const i=new gt,r=new gt,a=new Ie,o=new jg({depthPacking:Nf}),c=new Qg,l={},h=e.maxTextureSize,u={[wi]:Ye,[Ye]:wi,[hn]:hn},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:t_,fragmentShader:e_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ke;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new et(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let d=this.type;this.render=function(E,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=s.getRenderTarget(),x=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Si),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const C=d!==Kn&&this.type===Kn,U=d===Kn&&this.type!==Kn;for(let $=0,z=E.length;$<z;$++){const q=E[$],O=q.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const nt=O.getFrameExtents();if(i.multiply(nt),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/nt.x),i.x=r.x*nt.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/nt.y),i.y=r.y*nt.y,O.mapSize.y=r.y)),O.map===null||C===!0||U===!0){const _t=this.type!==Kn?{minFilter:fn,magFilter:fn}:{};O.map!==null&&O.map.dispose(),O.map=new Zi(i.x,i.y,_t),O.map.texture.name=q.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();const dt=O.getViewportCount();for(let _t=0;_t<dt;_t++){const K=O.getViewport(_t);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a),O.updateMatrices(q,_t),n=O.getFrustum(),v(R,I,O.camera,q,this.type)}O.isPointLightShadow!==!0&&this.type===Kn&&w(O,I),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(b,x,A)};function w(E,R){const I=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zi(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,I,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,I,p,_,null)}function M(E,R,I,b){let x=null;const A=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)x=A;else if(x=I.isPointLight===!0?c:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const F=x.uuid,C=R.uuid;let U=l[F];U===void 0&&(U={},l[F]=U);let $=U[C];$===void 0&&($=x.clone(),U[C]=$,R.addEventListener("dispose",D)),x=$}if(x.visible=R.visible,x.wireframe=R.wireframe,b===Kn?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=s.properties.get(x);F.light=I}return x}function v(E,R,I,b,x){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Kn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);const C=t.update(E),U=E.material;if(Array.isArray(U)){const $=C.groups;for(let z=0,q=$.length;z<q;z++){const O=$[z],nt=U[O.materialIndex];if(nt&&nt.visible){const dt=M(E,nt,b,x);E.onBeforeShadow(s,E,R,I,C,dt,O),s.renderBufferDirect(I,null,C,dt,E,O),E.onAfterShadow(s,E,R,I,C,dt,O)}}}else if(U.visible){const $=M(E,U,b,x);E.onBeforeShadow(s,E,R,I,C,$,null),s.renderBufferDirect(I,null,C,$,E,null),E.onAfterShadow(s,E,R,I,C,$,null)}}const F=E.children;for(let C=0,U=F.length;C<U;C++)v(F[C],R,I,b,x)}function D(E){E.target.removeEventListener("dispose",D);for(const I in l){const b=l[I],x=E.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}const i_={[Wo]:Xo,[qo]:Zo,[$o]:Ko,[Ls]:Yo,[Xo]:Wo,[Zo]:qo,[Ko]:$o,[Yo]:Ls};function s_(s,t){function e(){let B=!1;const wt=new Ie;let Z=null;const at=new Ie(0,0,0,0);return{setMask:function(Ct){Z!==Ct&&!B&&(s.colorMask(Ct,Ct,Ct,Ct),Z=Ct)},setLocked:function(Ct){B=Ct},setClear:function(Ct,Tt,te,de,Ue){Ue===!0&&(Ct*=de,Tt*=de,te*=de),wt.set(Ct,Tt,te,de),at.equals(wt)===!1&&(s.clearColor(Ct,Tt,te,de),at.copy(wt))},reset:function(){B=!1,Z=null,at.set(-1,0,0,0)}}}function n(){let B=!1,wt=!1,Z=null,at=null,Ct=null;return{setReversed:function(Tt){if(wt!==Tt){const te=t.get("EXT_clip_control");wt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const de=Ct;Ct=null,this.setClear(de)}wt=Tt},getReversed:function(){return wt},setTest:function(Tt){Tt?X(s.DEPTH_TEST):j(s.DEPTH_TEST)},setMask:function(Tt){Z!==Tt&&!B&&(s.depthMask(Tt),Z=Tt)},setFunc:function(Tt){if(wt&&(Tt=i_[Tt]),at!==Tt){switch(Tt){case Wo:s.depthFunc(s.NEVER);break;case Xo:s.depthFunc(s.ALWAYS);break;case qo:s.depthFunc(s.LESS);break;case Ls:s.depthFunc(s.LEQUAL);break;case $o:s.depthFunc(s.EQUAL);break;case Yo:s.depthFunc(s.GEQUAL);break;case Zo:s.depthFunc(s.GREATER);break;case Ko:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=Tt}},setLocked:function(Tt){B=Tt},setClear:function(Tt){Ct!==Tt&&(wt&&(Tt=1-Tt),s.clearDepth(Tt),Ct=Tt)},reset:function(){B=!1,Z=null,at=null,Ct=null,wt=!1}}}function i(){let B=!1,wt=null,Z=null,at=null,Ct=null,Tt=null,te=null,de=null,Ue=null;return{setTest:function(he){B||(he?X(s.STENCIL_TEST):j(s.STENCIL_TEST))},setMask:function(he){wt!==he&&!B&&(s.stencilMask(he),wt=he)},setFunc:function(he,Qe,dn){(Z!==he||at!==Qe||Ct!==dn)&&(s.stencilFunc(he,Qe,dn),Z=he,at=Qe,Ct=dn)},setOp:function(he,Qe,dn){(Tt!==he||te!==Qe||de!==dn)&&(s.stencilOp(he,Qe,dn),Tt=he,te=Qe,de=dn)},setLocked:function(he){B=he},setClear:function(he){Ue!==he&&(s.clearStencil(he),Ue=he)},reset:function(){B=!1,wt=null,Z=null,at=null,Ct=null,Tt=null,te=null,de=null,Ue=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,M=null,v=null,D=null,E=null,R=new $t(0,0,0),I=0,b=!1,x=null,A=null,F=null,C=null,U=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,q=0;const O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=q>=1):O.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=q>=2);let nt=null,dt={};const _t=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),ot=new Ie().fromArray(_t),V=new Ie().fromArray(K);function J(B,wt,Z,at){const Ct=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(B,Tt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let te=0;te<Z;te++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(wt,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(wt+te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return Tt}const ut={};ut[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(s.DEPTH_TEST),a.setFunc(Ls),lt(!1),St(sc),X(s.CULL_FACE),P(Si);function X(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function j(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function pt(B,wt){return u[B]!==wt?(s.bindFramebuffer(B,wt),u[B]=wt,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=wt),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=wt),!0):!1}function Mt(B,wt){let Z=p,at=!1;if(B){Z=f.get(wt),Z===void 0&&(Z=[],f.set(wt,Z));const Ct=B.textures;if(Z.length!==Ct.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,te=Ct.length;Tt<te;Tt++)Z[Tt]=s.COLOR_ATTACHMENT0+Tt;Z.length=Ct.length,at=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,at=!0);at&&s.drawBuffers(Z)}function Et(B){return g!==B?(s.useProgram(B),g=B,!0):!1}const it={[Oi]:s.FUNC_ADD,[lf]:s.FUNC_SUBTRACT,[cf]:s.FUNC_REVERSE_SUBTRACT};it[hf]=s.MIN,it[uf]=s.MAX;const ct={[ff]:s.ZERO,[df]:s.ONE,[pf]:s.SRC_COLOR,[Ho]:s.SRC_ALPHA,[Mf]:s.SRC_ALPHA_SATURATE,[vf]:s.DST_COLOR,[gf]:s.DST_ALPHA,[mf]:s.ONE_MINUS_SRC_COLOR,[Vo]:s.ONE_MINUS_SRC_ALPHA,[xf]:s.ONE_MINUS_DST_COLOR,[_f]:s.ONE_MINUS_DST_ALPHA,[yf]:s.CONSTANT_COLOR,[Sf]:s.ONE_MINUS_CONSTANT_COLOR,[bf]:s.CONSTANT_ALPHA,[wf]:s.ONE_MINUS_CONSTANT_ALPHA};function P(B,wt,Z,at,Ct,Tt,te,de,Ue,he){if(B===Si){_===!0&&(j(s.BLEND),_=!1);return}if(_===!1&&(X(s.BLEND),_=!0),B!==of){if(B!==m||he!==b){if((d!==Oi||v!==Oi)&&(s.blendEquation(s.FUNC_ADD),d=Oi,v=Oi),he)switch(B){case As:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xi:s.blendFunc(s.ONE,s.ONE);break;case rc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ac:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case As:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case rc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ac:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}w=null,M=null,D=null,E=null,R.set(0,0,0),I=0,m=B,b=he}return}Ct=Ct||wt,Tt=Tt||Z,te=te||at,(wt!==d||Ct!==v)&&(s.blendEquationSeparate(it[wt],it[Ct]),d=wt,v=Ct),(Z!==w||at!==M||Tt!==D||te!==E)&&(s.blendFuncSeparate(ct[Z],ct[at],ct[Tt],ct[te]),w=Z,M=at,D=Tt,E=te),(de.equals(R)===!1||Ue!==I)&&(s.blendColor(de.r,de.g,de.b,Ue),R.copy(de),I=Ue),m=B,b=!1}function Lt(B,wt){B.side===hn?j(s.CULL_FACE):X(s.CULL_FACE);let Z=B.side===Ye;wt&&(Z=!Z),lt(Z),B.blending===As&&B.transparent===!1?P(Si):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const at=B.stencilWrite;o.setTest(at),at&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Wt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?X(s.SAMPLE_ALPHA_TO_COVERAGE):j(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(B){x!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),x=B)}function St(B){B!==rf?(X(s.CULL_FACE),B!==A&&(B===sc?s.cullFace(s.BACK):B===af?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):j(s.CULL_FACE),A=B}function mt(B){B!==F&&(z&&s.lineWidth(B),F=B)}function Wt(B,wt,Z){B?(X(s.POLYGON_OFFSET_FILL),(C!==wt||U!==Z)&&(s.polygonOffset(wt,Z),C=wt,U=Z)):j(s.POLYGON_OFFSET_FILL)}function Rt(B){B?X(s.SCISSOR_TEST):j(s.SCISSOR_TEST)}function T(B){B===void 0&&(B=s.TEXTURE0+$-1),nt!==B&&(s.activeTexture(B),nt=B)}function y(B,wt,Z){Z===void 0&&(nt===null?Z=s.TEXTURE0+$-1:Z=nt);let at=dt[Z];at===void 0&&(at={type:void 0,texture:void 0},dt[Z]=at),(at.type!==B||at.texture!==wt)&&(nt!==Z&&(s.activeTexture(Z),nt=Z),s.bindTexture(B,wt||ut[B]),at.type=B,at.texture=wt)}function W(){const B=dt[nt];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ot(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Dt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ht(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Nt(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function qt(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Zt(B){ot.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),ot.copy(B))}function Ut(B){V.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),V.copy(B))}function le(B,wt){let Z=l.get(wt);Z===void 0&&(Z=new WeakMap,l.set(wt,Z));let at=Z.get(B);at===void 0&&(at=s.getUniformBlockIndex(wt,B.name),Z.set(B,at))}function Qt(B,wt){const at=l.get(wt).get(B);c.get(wt)!==at&&(s.uniformBlockBinding(wt,at,B.__bindingPointIndex),c.set(wt,at))}function pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,dt={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,M=null,v=null,D=null,E=null,R=new $t(0,0,0),I=0,b=!1,x=null,A=null,F=null,C=null,U=null,ot.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:j,bindFramebuffer:pt,drawBuffers:Mt,useProgram:Et,setBlending:P,setMaterial:Lt,setFlipSided:lt,setCullFace:St,setLineWidth:mt,setPolygonOffset:Wt,setScissorTest:Rt,activeTexture:T,bindTexture:y,unbindTexture:W,compressedTexImage2D:Y,compressedTexImage3D:rt,texImage2D:Nt,texImage3D:qt,updateUBOMapping:le,uniformBlockBinding:Qt,texStorage2D:ae,texStorage3D:ht,texSubImage2D:Q,texSubImage3D:Ot,compressedTexSubImage2D:yt,compressedTexSubImage3D:Dt,scissor:Zt,viewport:Ut,reset:pe}}function th(s,t,e,n){const i=r_(n);switch(e){case Xh:return s*t;case $h:return s*t;case Yh:return s*t*2;case Hl:return s*t/i.components*i.byteLength;case Vl:return s*t/i.components*i.byteLength;case Zh:return s*t*2/i.components*i.byteLength;case Wl:return s*t*2/i.components*i.byteLength;case qh:return s*t*3/i.components*i.byteLength;case Rn:return s*t*4/i.components*i.byteLength;case Xl:return s*t*4/i.components*i.byteLength;case va:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ma:case ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(s,16)*Math.max(t,8)/4;case el:case il:return Math.max(s,8)*Math.max(t,8)/2;case rl:case al:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Sa:case Sl:case bl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Kh:case wl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Tl:case El:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function r_(s){switch(s){case ai:case Hh:return{byteLength:1,components:1};case gr:case Vh:case br:return{byteLength:2,components:1};case zl:case Gl:return{byteLength:2,components:4};case Yi:case Bl:case On:return{byteLength:4,components:1};case Wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function a_(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return p?new OffscreenCanvas(T,y):Ra("canvas")}function _(T,y,W){let Y=1;const rt=Rt(T);if((rt.width>W||rt.height>W)&&(Y=W/Math.max(rt.width,rt.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Q=Math.floor(Y*rt.width),Ot=Math.floor(Y*rt.height);u===void 0&&(u=g(Q,Ot));const yt=y?g(Q,Ot):u;return yt.width=Q,yt.height=Ot,yt.getContext("2d").drawImage(T,0,0,Q,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+Ot+")."),yt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){s.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(T,y,W,Y,rt=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=y;if(y===s.RED&&(W===s.FLOAT&&(Q=s.R32F),W===s.HALF_FLOAT&&(Q=s.R16F),W===s.UNSIGNED_BYTE&&(Q=s.R8)),y===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(Q=s.R8UI),W===s.UNSIGNED_SHORT&&(Q=s.R16UI),W===s.UNSIGNED_INT&&(Q=s.R32UI),W===s.BYTE&&(Q=s.R8I),W===s.SHORT&&(Q=s.R16I),W===s.INT&&(Q=s.R32I)),y===s.RG&&(W===s.FLOAT&&(Q=s.RG32F),W===s.HALF_FLOAT&&(Q=s.RG16F),W===s.UNSIGNED_BYTE&&(Q=s.RG8)),y===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(Q=s.RG8UI),W===s.UNSIGNED_SHORT&&(Q=s.RG16UI),W===s.UNSIGNED_INT&&(Q=s.RG32UI),W===s.BYTE&&(Q=s.RG8I),W===s.SHORT&&(Q=s.RG16I),W===s.INT&&(Q=s.RG32I)),y===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),W===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),W===s.UNSIGNED_INT&&(Q=s.RGB32UI),W===s.BYTE&&(Q=s.RGB8I),W===s.SHORT&&(Q=s.RGB16I),W===s.INT&&(Q=s.RGB32I)),y===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),W===s.UNSIGNED_INT&&(Q=s.RGBA32UI),W===s.BYTE&&(Q=s.RGBA8I),W===s.SHORT&&(Q=s.RGBA16I),W===s.INT&&(Q=s.RGBA32I)),y===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),y===s.RGBA){const Ot=rt?Ga:ue.getTransfer(Y);W===s.FLOAT&&(Q=s.RGBA32F),W===s.HALF_FLOAT&&(Q=s.RGBA16F),W===s.UNSIGNED_BYTE&&(Q=Ot===Se?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(T,y){let W;return T?y===null||y===Yi||y===Us?W=s.DEPTH24_STENCIL8:y===On?W=s.DEPTH32F_STENCIL8:y===gr&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Yi||y===Us?W=s.DEPTH_COMPONENT24:y===On?W=s.DEPTH_COMPONENT32F:y===gr&&(W=s.DEPTH_COMPONENT16),W}function D(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==fn&&T.minFilter!==kn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function E(T){const y=T.target;y.removeEventListener("dispose",E),I(y),y.isVideoTexture&&h.delete(y)}function R(T){const y=T.target;y.removeEventListener("dispose",R),x(y)}function I(T){const y=n.get(T);if(y.__webglInit===void 0)return;const W=T.source,Y=f.get(W);if(Y){const rt=Y[y.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(T),Object.keys(Y).length===0&&f.delete(W)}n.remove(T)}function b(T){const y=n.get(T);s.deleteTexture(y.__webglTexture);const W=T.source,Y=f.get(W);delete Y[y.__cacheKey],a.memory.textures--}function x(T){const y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let rt=0;rt<y.__webglFramebuffer[Y].length;rt++)s.deleteFramebuffer(y.__webglFramebuffer[Y][rt]);else s.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)s.deleteFramebuffer(y.__webglFramebuffer[Y]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const W=T.textures;for(let Y=0,rt=W.length;Y<rt;Y++){const Q=n.get(W[Y]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(W[Y])}n.remove(T)}let A=0;function F(){A=0}function C(){const T=A;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),A+=1,T}function U(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function $(T,y){const W=n.get(T);if(T.isVideoTexture&&mt(T),T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){const Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(W,T,y);return}}e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+y)}function z(T,y){const W=n.get(T);if(T.version>0&&W.__version!==T.version){V(W,T,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+y)}function q(T,y){const W=n.get(T);if(T.version>0&&W.__version!==T.version){V(W,T,y);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+y)}function O(T,y){const W=n.get(T);if(T.version>0&&W.__version!==T.version){J(W,T,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+y)}const nt={[Qo]:s.REPEAT,[Hi]:s.CLAMP_TO_EDGE,[tl]:s.MIRRORED_REPEAT},dt={[fn]:s.NEAREST,[If]:s.NEAREST_MIPMAP_NEAREST,[Pr]:s.NEAREST_MIPMAP_LINEAR,[kn]:s.LINEAR,[ja]:s.LINEAR_MIPMAP_NEAREST,[Vi]:s.LINEAR_MIPMAP_LINEAR},_t={[kf]:s.NEVER,[Vf]:s.ALWAYS,[Of]:s.LESS,[jh]:s.LEQUAL,[Bf]:s.EQUAL,[Hf]:s.GEQUAL,[zf]:s.GREATER,[Gf]:s.NOTEQUAL};function K(T,y){if(y.type===On&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===kn||y.magFilter===ja||y.magFilter===Pr||y.magFilter===Vi||y.minFilter===kn||y.minFilter===ja||y.minFilter===Pr||y.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,nt[y.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,nt[y.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,nt[y.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,dt[y.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,dt[y.minFilter]),y.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,_t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===fn||y.minFilter!==Pr&&y.minFilter!==Vi||y.type===On&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ot(T,y){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",E));const Y=y.source;let rt=f.get(Y);rt===void 0&&(rt={},f.set(Y,rt));const Q=U(y);if(Q!==T.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),rt[Q].usedTimes++;const Ot=rt[T.__cacheKey];Ot!==void 0&&(rt[T.__cacheKey].usedTimes--,Ot.usedTimes===0&&b(y)),T.__cacheKey=Q,T.__webglTexture=rt[Q].texture}return W}function V(T,y,W){let Y=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=s.TEXTURE_3D);const rt=ot(T,y),Q=y.source;e.bindTexture(Y,T.__webglTexture,s.TEXTURE0+W);const Ot=n.get(Q);if(Q.version!==Ot.__version||rt===!0){e.activeTexture(s.TEXTURE0+W);const yt=ue.getPrimaries(ue.workingColorSpace),Dt=y.colorSpace===vi?null:ue.getPrimaries(y.colorSpace),ae=y.colorSpace===vi||yt===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ht=_(y.image,!1,i.maxTextureSize);ht=Wt(y,ht);const Nt=r.convert(y.format,y.colorSpace),qt=r.convert(y.type);let Zt=M(y.internalFormat,Nt,qt,y.colorSpace,y.isVideoTexture);K(Y,y);let Ut;const le=y.mipmaps,Qt=y.isVideoTexture!==!0,pe=Ot.__version===void 0||rt===!0,B=Q.dataReady,wt=D(y,ht);if(y.isDepthTexture)Zt=v(y.format===Ns,y.type),pe&&(Qt?e.texStorage2D(s.TEXTURE_2D,1,Zt,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,Zt,ht.width,ht.height,0,Nt,qt,null));else if(y.isDataTexture)if(le.length>0){Qt&&pe&&e.texStorage2D(s.TEXTURE_2D,wt,Zt,le[0].width,le[0].height);for(let Z=0,at=le.length;Z<at;Z++)Ut=le[Z],Qt?B&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Ut.width,Ut.height,Nt,qt,Ut.data):e.texImage2D(s.TEXTURE_2D,Z,Zt,Ut.width,Ut.height,0,Nt,qt,Ut.data);y.generateMipmaps=!1}else Qt?(pe&&e.texStorage2D(s.TEXTURE_2D,wt,Zt,ht.width,ht.height),B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht.width,ht.height,Nt,qt,ht.data)):e.texImage2D(s.TEXTURE_2D,0,Zt,ht.width,ht.height,0,Nt,qt,ht.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Qt&&pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,Zt,le[0].width,le[0].height,ht.depth);for(let Z=0,at=le.length;Z<at;Z++)if(Ut=le[Z],y.format!==Rn)if(Nt!==null)if(Qt){if(B)if(y.layerUpdates.size>0){const Ct=th(Ut.width,Ut.height,y.format,y.type);for(const Tt of y.layerUpdates){const te=Ut.data.subarray(Tt*Ct/Ut.data.BYTES_PER_ELEMENT,(Tt+1)*Ct/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,Tt,Ut.width,Ut.height,1,Nt,te)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Ut.width,Ut.height,ht.depth,Nt,Ut.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Zt,Ut.width,Ut.height,ht.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?B&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Ut.width,Ut.height,ht.depth,Nt,qt,Ut.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,Zt,Ut.width,Ut.height,ht.depth,0,Nt,qt,Ut.data)}else{Qt&&pe&&e.texStorage2D(s.TEXTURE_2D,wt,Zt,le[0].width,le[0].height);for(let Z=0,at=le.length;Z<at;Z++)Ut=le[Z],y.format!==Rn?Nt!==null?Qt?B&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,Ut.width,Ut.height,Nt,Ut.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,Zt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?B&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Ut.width,Ut.height,Nt,qt,Ut.data):e.texImage2D(s.TEXTURE_2D,Z,Zt,Ut.width,Ut.height,0,Nt,qt,Ut.data)}else if(y.isDataArrayTexture)if(Qt){if(pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,Zt,ht.width,ht.height,ht.depth),B)if(y.layerUpdates.size>0){const Z=th(ht.width,ht.height,y.format,y.type);for(const at of y.layerUpdates){const Ct=ht.data.subarray(at*Z/ht.data.BYTES_PER_ELEMENT,(at+1)*Z/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,ht.width,ht.height,1,Nt,qt,Ct)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Nt,qt,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Zt,ht.width,ht.height,ht.depth,0,Nt,qt,ht.data);else if(y.isData3DTexture)Qt?(pe&&e.texStorage3D(s.TEXTURE_3D,wt,Zt,ht.width,ht.height,ht.depth),B&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Nt,qt,ht.data)):e.texImage3D(s.TEXTURE_3D,0,Zt,ht.width,ht.height,ht.depth,0,Nt,qt,ht.data);else if(y.isFramebufferTexture){if(pe)if(Qt)e.texStorage2D(s.TEXTURE_2D,wt,Zt,ht.width,ht.height);else{let Z=ht.width,at=ht.height;for(let Ct=0;Ct<wt;Ct++)e.texImage2D(s.TEXTURE_2D,Ct,Zt,Z,at,0,Nt,qt,null),Z>>=1,at>>=1}}else if(le.length>0){if(Qt&&pe){const Z=Rt(le[0]);e.texStorage2D(s.TEXTURE_2D,wt,Zt,Z.width,Z.height)}for(let Z=0,at=le.length;Z<at;Z++)Ut=le[Z],Qt?B&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Nt,qt,Ut):e.texImage2D(s.TEXTURE_2D,Z,Zt,Nt,qt,Ut);y.generateMipmaps=!1}else if(Qt){if(pe){const Z=Rt(ht);e.texStorage2D(s.TEXTURE_2D,wt,Zt,Z.width,Z.height)}B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Nt,qt,ht)}else e.texImage2D(s.TEXTURE_2D,0,Zt,Nt,qt,ht);m(y)&&d(Y),Ot.__version=Q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function J(T,y,W){if(y.image.length!==6)return;const Y=ot(T,y),rt=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+W);const Q=n.get(rt);if(rt.version!==Q.__version||Y===!0){e.activeTexture(s.TEXTURE0+W);const Ot=ue.getPrimaries(ue.workingColorSpace),yt=y.colorSpace===vi?null:ue.getPrimaries(y.colorSpace),Dt=y.colorSpace===vi||Ot===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const ae=y.isCompressedTexture||y.image[0].isCompressedTexture,ht=y.image[0]&&y.image[0].isDataTexture,Nt=[];for(let at=0;at<6;at++)!ae&&!ht?Nt[at]=_(y.image[at],!0,i.maxCubemapSize):Nt[at]=ht?y.image[at].image:y.image[at],Nt[at]=Wt(y,Nt[at]);const qt=Nt[0],Zt=r.convert(y.format,y.colorSpace),Ut=r.convert(y.type),le=M(y.internalFormat,Zt,Ut,y.colorSpace),Qt=y.isVideoTexture!==!0,pe=Q.__version===void 0||Y===!0,B=rt.dataReady;let wt=D(y,qt);K(s.TEXTURE_CUBE_MAP,y);let Z;if(ae){Qt&&pe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,wt,le,qt.width,qt.height);for(let at=0;at<6;at++){Z=Nt[at].mipmaps;for(let Ct=0;Ct<Z.length;Ct++){const Tt=Z[Ct];y.format!==Rn?Zt!==null?Qt?B&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct,0,0,Tt.width,Tt.height,Zt,Tt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct,le,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct,0,0,Tt.width,Tt.height,Zt,Ut,Tt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct,le,Tt.width,Tt.height,0,Zt,Ut,Tt.data)}}}else{if(Z=y.mipmaps,Qt&&pe){Z.length>0&&wt++;const at=Rt(Nt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,wt,le,at.width,at.height)}for(let at=0;at<6;at++)if(ht){Qt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Nt[at].width,Nt[at].height,Zt,Ut,Nt[at].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,le,Nt[at].width,Nt[at].height,0,Zt,Ut,Nt[at].data);for(let Ct=0;Ct<Z.length;Ct++){const te=Z[Ct].image[at].image;Qt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct+1,0,0,te.width,te.height,Zt,Ut,te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct+1,le,te.width,te.height,0,Zt,Ut,te.data)}}else{Qt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Zt,Ut,Nt[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,le,Zt,Ut,Nt[at]);for(let Ct=0;Ct<Z.length;Ct++){const Tt=Z[Ct];Qt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct+1,0,0,Zt,Ut,Tt.image[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct+1,le,Zt,Ut,Tt.image[at])}}}m(y)&&d(s.TEXTURE_CUBE_MAP),Q.__version=rt.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ut(T,y,W,Y,rt,Q){const Ot=r.convert(W.format,W.colorSpace),yt=r.convert(W.type),Dt=M(W.internalFormat,Ot,yt,W.colorSpace),ae=n.get(y),ht=n.get(W);if(ht.__renderTarget=y,!ae.__hasExternalTextures){const Nt=Math.max(1,y.width>>Q),qt=Math.max(1,y.height>>Q);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,Dt,Nt,qt,y.depth,0,Ot,yt,null):e.texImage2D(rt,Q,Dt,Nt,qt,0,Ot,yt,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),St(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,rt,ht.__webglTexture,0,lt(y)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,rt,ht.__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function X(T,y,W){if(s.bindRenderbuffer(s.RENDERBUFFER,T),y.depthBuffer){const Y=y.depthTexture,rt=Y&&Y.isDepthTexture?Y.type:null,Q=v(y.stencilBuffer,rt),Ot=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=lt(y);St(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt,Q,y.width,y.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,Q,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Q,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ot,s.RENDERBUFFER,T)}else{const Y=y.textures;for(let rt=0;rt<Y.length;rt++){const Q=Y[rt],Ot=r.convert(Q.format,Q.colorSpace),yt=r.convert(Q.type),Dt=M(Q.internalFormat,Ot,yt,Q.colorSpace),ae=lt(y);W&&St(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,Dt,y.width,y.height):St(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,Dt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Dt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function j(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);const rt=Y.__webglTexture,Q=lt(y);if(y.depthTexture.format===Rs)St(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(y.depthTexture.format===Ns)St(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function pt(T){const y=n.get(T),W=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const Y=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){const rt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",rt)};Y.addEventListener("dispose",rt),y.__depthDisposeCallback=rt}y.__boundDepthTexture=Y}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");j(y.__webglFramebuffer,T)}else if(W){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=s.createRenderbuffer(),X(y.__webglDepthbuffer[Y],T,!1);else{const rt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),X(y.__webglDepthbuffer,T,!1);else{const Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(T,y,W){const Y=n.get(T);y!==void 0&&ut(Y.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&pt(T)}function Et(T){const y=T.texture,W=n.get(T),Y=n.get(y);T.addEventListener("dispose",R);const rt=T.textures,Q=T.isWebGLCubeRenderTarget===!0,Ot=rt.length>1;if(Ot||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=y.version,a.memory.textures++),Q){W.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[yt]=[];for(let Dt=0;Dt<y.mipmaps.length;Dt++)W.__webglFramebuffer[yt][Dt]=s.createFramebuffer()}else W.__webglFramebuffer[yt]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let yt=0;yt<y.mipmaps.length;yt++)W.__webglFramebuffer[yt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Ot)for(let yt=0,Dt=rt.length;yt<Dt;yt++){const ae=n.get(rt[yt]);ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&St(T)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let yt=0;yt<rt.length;yt++){const Dt=rt[yt];W.__webglColorRenderbuffer[yt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[yt]);const ae=r.convert(Dt.format,Dt.colorSpace),ht=r.convert(Dt.type),Nt=M(Dt.internalFormat,ae,ht,Dt.colorSpace,T.isXRRenderTarget===!0),qt=lt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,Nt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,W.__webglColorRenderbuffer[yt])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),X(W.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),K(s.TEXTURE_CUBE_MAP,y);for(let yt=0;yt<6;yt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Dt=0;Dt<y.mipmaps.length;Dt++)ut(W.__webglFramebuffer[yt][Dt],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Dt);else ut(W.__webglFramebuffer[yt],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(y)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let yt=0,Dt=rt.length;yt<Dt;yt++){const ae=rt[yt],ht=n.get(ae);e.bindTexture(s.TEXTURE_2D,ht.__webglTexture),K(s.TEXTURE_2D,ae),ut(W.__webglFramebuffer,T,ae,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,0),m(ae)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let yt=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(yt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,Y.__webglTexture),K(yt,y),y.mipmaps&&y.mipmaps.length>0)for(let Dt=0;Dt<y.mipmaps.length;Dt++)ut(W.__webglFramebuffer[Dt],T,y,s.COLOR_ATTACHMENT0,yt,Dt);else ut(W.__webglFramebuffer,T,y,s.COLOR_ATTACHMENT0,yt,0);m(y)&&d(yt),e.unbindTexture()}T.depthBuffer&&pt(T)}function it(T){const y=T.textures;for(let W=0,Y=y.length;W<Y;W++){const rt=y[W];if(m(rt)){const Q=w(T),Ot=n.get(rt).__webglTexture;e.bindTexture(Q,Ot),d(Q),e.unbindTexture()}}}const ct=[],P=[];function Lt(T){if(T.samples>0){if(St(T)===!1){const y=T.textures,W=T.width,Y=T.height;let rt=s.COLOR_BUFFER_BIT;const Q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ot=n.get(T),yt=y.length>1;if(yt)for(let Dt=0;Dt<y.length;Dt++)e.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Dt=0;Dt<y.length;Dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),yt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const ae=n.get(y[Dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ae,0)}s.blitFramebuffer(0,0,W,Y,0,0,W,Y,rt,s.NEAREST),c===!0&&(ct.length=0,P.length=0,ct.push(s.COLOR_ATTACHMENT0+Dt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ct.push(Q),P.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),yt)for(let Dt=0;Dt<y.length;Dt++){e.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const ae=n.get(y[Dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,ae,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function lt(T){return Math.min(i.maxSamples,T.samples)}function St(T){const y=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function mt(T){const y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Wt(T,y){const W=T.colorSpace,Y=T.format,rt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==Bs&&W!==vi&&(ue.getTransfer(W)===Se?(Y!==Rn||rt!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function Rt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=F,this.setTexture2D=$,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=O,this.rebindTextures=Mt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=St}function o_(s,t){function e(n,i=vi){let r;const a=ue.getTransfer(i);if(n===ai)return s.UNSIGNED_BYTE;if(n===zl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return s.BYTE;if(n===Vh)return s.SHORT;if(n===gr)return s.UNSIGNED_SHORT;if(n===Bl)return s.INT;if(n===Yi)return s.UNSIGNED_INT;if(n===On)return s.FLOAT;if(n===br)return s.HALF_FLOAT;if(n===Xh)return s.ALPHA;if(n===qh)return s.RGB;if(n===Rn)return s.RGBA;if(n===$h)return s.LUMINANCE;if(n===Yh)return s.LUMINANCE_ALPHA;if(n===Rs)return s.DEPTH_COMPONENT;if(n===Ns)return s.DEPTH_STENCIL;if(n===Hl)return s.RED;if(n===Vl)return s.RED_INTEGER;if(n===Zh)return s.RG;if(n===Wl)return s.RG_INTEGER;if(n===Xl)return s.RGBA_INTEGER;if(n===va||n===xa||n===Ma||n===ya)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===al)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===vl||n===xl||n===Ml||n===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===Sl||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===wl||n===Tl||n===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class l_ extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class re extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const c_={type:"move"};class Eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c_)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`;class f_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ze,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new zn({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new et(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class d_ extends zs{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null;const _=new f_,m=e.getContextAttributes();let d=null,w=null;const M=[],v=[],D=new gt;let E=null;const R=new _n;R.viewport=new Ie;const I=new _n;I.viewport=new Ie;const b=[R,I],x=new l_;let A=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let J=M[V];return J===void 0&&(J=new Eo,M[V]=J),J.getTargetRaySpace()},this.getControllerGrip=function(V){let J=M[V];return J===void 0&&(J=new Eo,M[V]=J),J.getGripSpace()},this.getHand=function(V){let J=M[V];return J===void 0&&(J=new Eo,M[V]=J),J.getHandSpace()};function C(V){const J=v.indexOf(V.inputSource);if(J===-1)return;const ut=M[J];ut!==void 0&&(ut.update(V.inputSource,V.frame,l||a),ut.dispatchEvent({type:V.type,data:V.inputSource}))}function U(){i.removeEventListener("select",C),i.removeEventListener("selectstart",C),i.removeEventListener("selectend",C),i.removeEventListener("squeeze",C),i.removeEventListener("squeezestart",C),i.removeEventListener("squeezeend",C),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",$);for(let V=0;V<M.length;V++){const J=v[V];J!==null&&(v[V]=null,M[V].disconnect(J))}A=null,F=null,_.reset(),t.setRenderTarget(d),p=null,f=null,u=null,i=null,w=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",C),i.addEventListener("selectstart",C),i.addEventListener("selectend",C),i.addEventListener("squeeze",C),i.addEventListener("squeezestart",C),i.addEventListener("squeezeend",C),i.addEventListener("end",U),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(D),i.renderState.layers===void 0){const J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,J),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Zi(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,ut=null,X=null;m.depth&&(X=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=m.stencil?Ns:Rs,ut=m.stencil?Us:Yi);const j={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(j),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Zi(f.textureWidth,f.textureHeight,{format:Rn,type:ai,depthTexture:new du(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ot.setContext(i),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(V){for(let J=0;J<V.removed.length;J++){const ut=V.removed[J],X=v.indexOf(ut);X>=0&&(v[X]=null,M[X].disconnect(ut))}for(let J=0;J<V.added.length;J++){const ut=V.added[J];let X=v.indexOf(ut);if(X===-1){for(let pt=0;pt<M.length;pt++)if(pt>=v.length){v.push(ut),X=pt;break}else if(v[pt]===null){v[pt]=ut,X=pt;break}if(X===-1)break}const j=M[X];j&&j.connect(ut)}}const z=new L,q=new L;function O(V,J,ut){z.setFromMatrixPosition(J.matrixWorld),q.setFromMatrixPosition(ut.matrixWorld);const X=z.distanceTo(q),j=J.projectionMatrix.elements,pt=ut.projectionMatrix.elements,Mt=j[14]/(j[10]-1),Et=j[14]/(j[10]+1),it=(j[9]+1)/j[5],ct=(j[9]-1)/j[5],P=(j[8]-1)/j[0],Lt=(pt[8]+1)/pt[0],lt=Mt*P,St=Mt*Lt,mt=X/(-P+Lt),Wt=mt*-P;if(J.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Wt),V.translateZ(mt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),j[10]===-1)V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Rt=Mt+mt,T=Et+mt,y=lt-Wt,W=St+(X-Wt),Y=it*Et/T*Rt,rt=ct*Et/T*Rt;V.projectionMatrix.makePerspective(y,W,Y,rt,Rt,T),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function nt(V,J){J===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(J.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let J=V.near,ut=V.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),x.near=I.near=R.near=J,x.far=I.far=R.far=ut,(A!==x.near||F!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),A=x.near,F=x.far),R.layers.mask=V.layers.mask|2,I.layers.mask=V.layers.mask|4,x.layers.mask=R.layers.mask|I.layers.mask;const X=V.parent,j=x.cameras;nt(x,X);for(let pt=0;pt<j.length;pt++)nt(j[pt],X);j.length===2?O(x,R,I):x.projectionMatrix.copy(R.projectionMatrix),dt(V,x,X)};function dt(V,J,ut){ut===null?V.matrix.copy(J.matrixWorld):(V.matrix.copy(ut.matrixWorld),V.matrix.invert(),V.matrix.multiply(J.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=_r*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let _t=null;function K(V,J){if(h=J.getViewerPose(l||a),g=J,h!==null){const ut=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let X=!1;ut.length!==x.cameras.length&&(x.cameras.length=0,X=!0);for(let pt=0;pt<ut.length;pt++){const Mt=ut[pt];let Et=null;if(p!==null)Et=p.getViewport(Mt);else{const ct=u.getViewSubImage(f,Mt);Et=ct.viewport,pt===0&&(t.setRenderTargetTextures(w,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(w))}let it=b[pt];it===void 0&&(it=new _n,it.layers.enable(pt),it.viewport=new Ie,b[pt]=it),it.matrix.fromArray(Mt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Mt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Et.x,Et.y,Et.width,Et.height),pt===0&&(x.matrix.copy(it.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),X===!0&&x.cameras.push(it)}const j=i.enabledFeatures;if(j&&j.includes("depth-sensing")){const pt=u.getDepthInformation(ut[0]);pt&&pt.isValid&&pt.texture&&_.init(t,pt,i.renderState)}}for(let ut=0;ut<M.length;ut++){const X=v[ut],j=M[ut];X!==null&&j!==void 0&&j.update(X,J,l||a)}_t&&_t(V,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const ot=new uu;ot.setAnimationLoop(K),this.setAnimationLoop=function(V){_t=V},this.dispose=function(){}}}const Ui=new xn,p_=new ye;function m_(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ou(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,w,M,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,w,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ye&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ye&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const w=t.get(d),M=w.envMap,v=w.envMapRotation;M&&(m.envMap.value=M,Ui.copy(v),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),m.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(Ui)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,w,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ye&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function g_(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){const v=M.program;n.uniformBlockBinding(w,v)}function l(w,M){let v=i[w.id];v===void 0&&(g(w),v=h(w),i[w.id]=v,w.addEventListener("dispose",m));const D=M.program;n.updateUBOMapping(w,D);const E=t.render.frame;r[w.id]!==E&&(f(w),r[w.id]=E)}function h(w){const M=u();w.__bindingPointIndex=M;const v=s.createBuffer(),D=w.__size,E=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,D,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const M=i[w.id],v=w.uniforms,D=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,R=v.length;E<R;E++){const I=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,x=I.length;b<x;b++){const A=I[b];if(p(A,E,b,D)===!0){const F=A.__offset,C=Array.isArray(A.value)?A.value:[A.value];let U=0;for(let $=0;$<C.length;$++){const z=C[$],q=_(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,F+U,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(w,M,v,D){const E=w.value,R=M+"_"+v;if(D[R]===void 0)return typeof E=="number"||typeof E=="boolean"?D[R]=E:D[R]=E.clone(),!0;{const I=D[R];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return D[R]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(w){const M=w.uniforms;let v=0;const D=16;for(let R=0,I=M.length;R<I;R++){const b=Array.isArray(M[R])?M[R]:[M[R]];for(let x=0,A=b.length;x<A;x++){const F=b[x],C=Array.isArray(F.value)?F.value:[F.value];for(let U=0,$=C.length;U<$;U++){const z=C[U],q=_(z),O=v%D,nt=O%q.boundary,dt=O+nt;v+=nt,dt!==0&&D-dt<q.storage&&(v+=D-dt),F.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=q.storage}}}const E=v%D;return E>0&&(v+=D-E),w.__size=v,w.__cache={},this}function _(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){const M=w.target;M.removeEventListener("dispose",m);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function d(){for(const w in i)s.deleteBuffer(i[w]);a=[],i={},r={}}return{bind:c,update:l,dispose:d}}class __{constructor(t={}){const{canvas:e=ad(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const w=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=bi,this.toneMappingExposure=1;const v=this;let D=!1,E=0,R=0,I=null,b=-1,x=null;const A=new Ie,F=new Ie;let C=null;const U=new $t(0);let $=0,z=e.width,q=e.height,O=1,nt=null,dt=null;const _t=new Ie(0,0,z,q),K=new Ie(0,0,z,q);let ot=!1;const V=new $l;let J=!1,ut=!1;const X=new ye,j=new ye,pt=new L,Mt=new Ie,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function ct(){return I===null?O:1}let P=n;function Lt(S,N){return e.getContext(S,N)}try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ol}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),P===null){const N="webgl2";if(P=Lt(N,S),P===null)throw Lt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let lt,St,mt,Wt,Rt,T,y,W,Y,rt,Q,Ot,yt,Dt,ae,ht,Nt,qt,Zt,Ut,le,Qt,pe,B;function wt(){lt=new Sm(P),lt.init(),Qt=new o_(P,lt),St=new gm(P,lt,t,Qt),mt=new s_(P,lt),St.reverseDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),Wt=new Tm(P),Rt=new Vg,T=new a_(P,lt,mt,Rt,St,Qt,Wt),y=new vm(v),W=new ym(v),Y=new Dd(P),pe=new pm(P,Y),rt=new bm(P,Y,Wt,pe),Q=new Am(P,rt,Y,Wt),Zt=new Em(P,St,T),ht=new _m(Rt),Ot=new Hg(v,y,W,lt,St,pe,ht),yt=new m_(v,Rt),Dt=new Xg,ae=new Jg(lt),qt=new dm(v,y,W,mt,Q,p,c),Nt=new n_(v,Q,St),B=new g_(P,Wt,St,mt),Ut=new mm(P,lt,Wt),le=new wm(P,lt,Wt),Wt.programs=Ot.programs,v.capabilities=St,v.extensions=lt,v.properties=Rt,v.renderLists=Dt,v.shadowMap=Nt,v.state=mt,v.info=Wt}wt();const Z=new d_(v,P);this.xr=Z,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const S=lt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=lt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(S){S!==void 0&&(O=S,this.setSize(z,q,!1))},this.getSize=function(S){return S.set(z,q)},this.setSize=function(S,N,H=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=S,q=N,e.width=Math.floor(S*O),e.height=Math.floor(N*O),H===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(z*O,q*O).floor()},this.setDrawingBufferSize=function(S,N,H){z=S,q=N,O=H,e.width=Math.floor(S*H),e.height=Math.floor(N*H),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(A)},this.getViewport=function(S){return S.copy(_t)},this.setViewport=function(S,N,H,G){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,N,H,G),mt.viewport(A.copy(_t).multiplyScalar(O).round())},this.getScissor=function(S){return S.copy(K)},this.setScissor=function(S,N,H,G){S.isVector4?K.set(S.x,S.y,S.z,S.w):K.set(S,N,H,G),mt.scissor(F.copy(K).multiplyScalar(O).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(S){mt.setScissorTest(ot=S)},this.setOpaqueSort=function(S){nt=S},this.setTransparentSort=function(S){dt=S},this.getClearColor=function(S){return S.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(S=!0,N=!0,H=!0){let G=0;if(S){let k=!1;if(I!==null){const ft=I.texture.format;k=ft===Xl||ft===Wl||ft===Vl}if(k){const ft=I.texture.type,xt=ft===ai||ft===Yi||ft===gr||ft===Us||ft===zl||ft===Gl,zt=qt.getClearColor(),Gt=qt.getClearAlpha(),ee=zt.r,ie=zt.g,Ht=zt.b;xt?(g[0]=ee,g[1]=ie,g[2]=Ht,g[3]=Gt,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=ee,_[1]=ie,_[2]=Ht,_[3]=Gt,P.clearBufferiv(P.COLOR,0,_))}else G|=P.COLOR_BUFFER_BIT}N&&(G|=P.DEPTH_BUFFER_BIT),H&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Dt.dispose(),ae.dispose(),Rt.dispose(),y.dispose(),W.dispose(),Q.dispose(),pe.dispose(),B.dispose(),Ot.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",es),Z.removeEventListener("sessionend",Ai),Mn.stop()};function at(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const S=Wt.autoReset,N=Nt.enabled,H=Nt.autoUpdate,G=Nt.needsUpdate,k=Nt.type;wt(),Wt.autoReset=S,Nt.enabled=N,Nt.autoUpdate=H,Nt.needsUpdate=G,Nt.type=k}function Tt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function te(S){const N=S.target;N.removeEventListener("dispose",te),de(N)}function de(S){Ue(S),Rt.remove(S)}function Ue(S){const N=Rt.get(S).programs;N!==void 0&&(N.forEach(function(H){Ot.releaseProgram(H)}),S.isShaderMaterial&&Ot.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,H,G,k,ft){N===null&&(N=Et);const xt=k.isMesh&&k.matrixWorld.determinant()<0,zt=Ja(S,N,H,G,k);mt.setMaterial(G,xt);let Gt=H.index,ee=1;if(G.wireframe===!0){if(Gt=rt.getWireframeAttribute(H),Gt===void 0)return;ee=2}const ie=H.drawRange,Ht=H.attributes.position;let fe=ie.start*ee,Te=(ie.start+ie.count)*ee;ft!==null&&(fe=Math.max(fe,ft.start*ee),Te=Math.min(Te,(ft.start+ft.count)*ee)),Gt!==null?(fe=Math.max(fe,0),Te=Math.min(Te,Gt.count)):Ht!=null&&(fe=Math.max(fe,0),Te=Math.min(Te,Ht.count));const Ae=Te-fe;if(Ae<0||Ae===1/0)return;pe.setup(k,G,zt,H,Gt);let tn,me=Ut;if(Gt!==null&&(tn=Y.get(Gt),me=le,me.setIndex(tn)),k.isMesh)G.wireframe===!0?(mt.setLineWidth(G.wireframeLinewidth*ct()),me.setMode(P.LINES)):me.setMode(P.TRIANGLES);else if(k.isLine){let Vt=G.linewidth;Vt===void 0&&(Vt=1),mt.setLineWidth(Vt*ct()),k.isLineSegments?me.setMode(P.LINES):k.isLineLoop?me.setMode(P.LINE_LOOP):me.setMode(P.LINE_STRIP)}else k.isPoints?me.setMode(P.POINTS):k.isSprite&&me.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)me.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))me.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Vt=k._multiDrawStarts,Wn=k._multiDrawCounts,ge=k._multiDrawCount,yn=Gt?Y.get(Gt).bytesPerElement:1,is=Rt.get(G).currentProgram.getUniforms();for(let sn=0;sn<ge;sn++)is.setValue(P,"_gl_DrawID",sn),me.render(Vt[sn]/yn,Wn[sn])}else if(k.isInstancedMesh)me.renderInstances(fe,Ae,k.count);else if(H.isInstancedBufferGeometry){const Vt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Wn=Math.min(H.instanceCount,Vt);me.renderInstances(fe,Ae,Wn)}else me.render(fe,Ae)};function he(S,N,H){S.transparent===!0&&S.side===hn&&S.forceSinglePass===!1?(S.side=Ye,S.needsUpdate=!0,li(S,N,H),S.side=wi,S.needsUpdate=!0,li(S,N,H),S.side=hn):li(S,N,H)}this.compile=function(S,N,H=null){H===null&&(H=S),d=ae.get(H),d.init(N),M.push(d),H.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),S!==H&&S.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();const G=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ft=k.material;if(ft)if(Array.isArray(ft))for(let xt=0;xt<ft.length;xt++){const zt=ft[xt];he(zt,H,k),G.add(zt)}else he(ft,H,k),G.add(ft)}),M.pop(),d=null,G},this.compileAsync=function(S,N,H=null){const G=this.compile(S,N,H);return new Promise(k=>{function ft(){if(G.forEach(function(xt){Rt.get(xt).currentProgram.isReady()&&G.delete(xt)}),G.size===0){k(S);return}setTimeout(ft,10)}lt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Qe=null;function dn(S){Qe&&Qe(S)}function es(){Mn.stop()}function Ai(){Mn.start()}const Mn=new uu;Mn.setAnimationLoop(dn),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(S){Qe=S,Z.setAnimationLoop(S),S===null?Mn.stop():Mn.start()},Z.addEventListener("sessionstart",es),Z.addEventListener("sessionend",Ai),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(N),N=Z.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,N,I),d=ae.get(S,M.length),d.init(N),M.push(d),j.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),V.setFromProjectionMatrix(j),ut=this.localClippingEnabled,J=ht.init(this.clippingPlanes,ut),m=Dt.get(S,w.length),m.init(),w.push(m),Z.enabled===!0&&Z.isPresenting===!0){const ft=v.xr.getDepthSensingMesh();ft!==null&&Vn(ft,N,-1/0,v.sortObjects)}Vn(S,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(nt,dt),it=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,it&&qt.addToRenderList(m,S),this.info.render.frame++,J===!0&&ht.beginShadows();const H=d.state.shadowsArray;Nt.render(H,S,N),J===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,k=m.transmissive;if(d.setupLights(),N.isArrayCamera){const ft=N.cameras;if(k.length>0)for(let xt=0,zt=ft.length;xt<zt;xt++){const Gt=ft[xt];Ar(G,k,S,Gt)}it&&qt.render(S);for(let xt=0,zt=ft.length;xt<zt;xt++){const Gt=ft[xt];ns(m,S,Gt,Gt.viewport)}}else k.length>0&&Ar(G,k,S,N),it&&qt.render(S),ns(m,S,N);I!==null&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,N),pe.resetDefaultState(),b=-1,x=null,M.pop(),M.length>0?(d=M[M.length-1],J===!0&&ht.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Vn(S,N,H,G){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||V.intersectsSprite(S)){G&&Mt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(j);const xt=Q.update(S),zt=S.material;zt.visible&&m.push(S,xt,zt,H,Mt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||V.intersectsObject(S))){const xt=Q.update(S),zt=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Mt.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Mt.copy(xt.boundingSphere.center)),Mt.applyMatrix4(S.matrixWorld).applyMatrix4(j)),Array.isArray(zt)){const Gt=xt.groups;for(let ee=0,ie=Gt.length;ee<ie;ee++){const Ht=Gt[ee],fe=zt[Ht.materialIndex];fe&&fe.visible&&m.push(S,xt,fe,H,Mt.z,Ht)}}else zt.visible&&m.push(S,xt,zt,H,Mt.z,null)}}const ft=S.children;for(let xt=0,zt=ft.length;xt<zt;xt++)Vn(ft[xt],N,H,G)}function ns(S,N,H,G){const k=S.opaque,ft=S.transmissive,xt=S.transparent;d.setupLightsView(H),J===!0&&ht.setGlobalState(v.clippingPlanes,H),G&&mt.viewport(A.copy(G)),k.length>0&&Ri(k,N,H),ft.length>0&&Ri(ft,N,H),xt.length>0&&Ri(xt,N,H),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ar(S,N,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new Zi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?br:ai,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const ft=d.state.transmissionRenderTarget[G.id],xt=G.viewport||A;ft.setSize(xt.z,xt.w);const zt=v.getRenderTarget();v.setRenderTarget(ft),v.getClearColor(U),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),it&&qt.render(H);const Gt=v.toneMapping;v.toneMapping=bi;const ee=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),J===!0&&ht.setGlobalState(v.clippingPlanes,G),Ri(S,H,G),T.updateMultisampleRenderTarget(ft),T.updateRenderTargetMipmap(ft),lt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Ht=0,fe=N.length;Ht<fe;Ht++){const Te=N[Ht],Ae=Te.object,tn=Te.geometry,me=Te.material,Vt=Te.group;if(me.side===hn&&Ae.layers.test(G.layers)){const Wn=me.side;me.side=Ye,me.needsUpdate=!0,Vs(Ae,H,G,tn,me,Vt),me.side=Wn,me.needsUpdate=!0,ie=!0}}ie===!0&&(T.updateMultisampleRenderTarget(ft),T.updateRenderTargetMipmap(ft))}v.setRenderTarget(zt),v.setClearColor(U,$),ee!==void 0&&(G.viewport=ee),v.toneMapping=Gt}function Ri(S,N,H){const G=N.isScene===!0?N.overrideMaterial:null;for(let k=0,ft=S.length;k<ft;k++){const xt=S[k],zt=xt.object,Gt=xt.geometry,ee=G===null?xt.material:G,ie=xt.group;zt.layers.test(H.layers)&&Vs(zt,N,H,Gt,ee,ie)}}function Vs(S,N,H,G,k,ft){S.onBeforeRender(v,N,H,G,k,ft),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(v,N,H,G,S,ft),k.transparent===!0&&k.side===hn&&k.forceSinglePass===!1?(k.side=Ye,k.needsUpdate=!0,v.renderBufferDirect(H,N,G,k,S,ft),k.side=wi,k.needsUpdate=!0,v.renderBufferDirect(H,N,G,k,S,ft),k.side=hn):v.renderBufferDirect(H,N,G,k,S,ft),S.onAfterRender(v,N,H,G,k,ft)}function li(S,N,H){N.isScene!==!0&&(N=Et);const G=Rt.get(S),k=d.state.lights,ft=d.state.shadowsArray,xt=k.state.version,zt=Ot.getParameters(S,k.state,ft,N,H),Gt=Ot.getProgramCacheKey(zt);let ee=G.programs;G.environment=S.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(S.isMeshStandardMaterial?W:y).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,ee===void 0&&(S.addEventListener("dispose",te),ee=new Map,G.programs=ee);let ie=ee.get(Gt);if(ie!==void 0){if(G.currentProgram===ie&&G.lightsStateVersion===xt)return Cr(S,zt),ie}else zt.uniforms=Ot.getUniforms(S),S.onBeforeCompile(zt,v),ie=Ot.acquireProgram(zt,Gt),ee.set(Gt,ie),G.uniforms=zt.uniforms;const Ht=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ht.clippingPlanes=ht.uniform),Cr(S,zt),G.needsLights=Yt(S),G.lightsStateVersion=xt,G.needsLights&&(Ht.ambientLightColor.value=k.state.ambient,Ht.lightProbe.value=k.state.probe,Ht.directionalLights.value=k.state.directional,Ht.directionalLightShadows.value=k.state.directionalShadow,Ht.spotLights.value=k.state.spot,Ht.spotLightShadows.value=k.state.spotShadow,Ht.rectAreaLights.value=k.state.rectArea,Ht.ltc_1.value=k.state.rectAreaLTC1,Ht.ltc_2.value=k.state.rectAreaLTC2,Ht.pointLights.value=k.state.point,Ht.pointLightShadows.value=k.state.pointShadow,Ht.hemisphereLights.value=k.state.hemi,Ht.directionalShadowMap.value=k.state.directionalShadowMap,Ht.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ht.spotShadowMap.value=k.state.spotShadowMap,Ht.spotLightMatrix.value=k.state.spotLightMatrix,Ht.spotLightMap.value=k.state.spotLightMap,Ht.pointShadowMap.value=k.state.pointShadowMap,Ht.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=ie,G.uniformsList=null,ie}function Rr(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=ba.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Cr(S,N){const H=Rt.get(S);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Ja(S,N,H,G,k){N.isScene!==!0&&(N=Et),T.resetTextureUnits();const ft=N.fog,xt=G.isMeshStandardMaterial?N.environment:null,zt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Bs,Gt=(G.isMeshStandardMaterial?W:y).get(G.envMap||xt),ee=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ie=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ht=!!H.morphAttributes.position,fe=!!H.morphAttributes.normal,Te=!!H.morphAttributes.color;let Ae=bi;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ae=v.toneMapping);const tn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,me=tn!==void 0?tn.length:0,Vt=Rt.get(G),Wn=d.state.lights;if(J===!0&&(ut===!0||S!==x)){const pn=S===x&&G.id===b;ht.setState(G,S,pn)}let ge=!1;G.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Wn.state.version||Vt.outputColorSpace!==zt||k.isBatchedMesh&&Vt.batching===!1||!k.isBatchedMesh&&Vt.batching===!0||k.isBatchedMesh&&Vt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Vt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Vt.instancing===!1||!k.isInstancedMesh&&Vt.instancing===!0||k.isSkinnedMesh&&Vt.skinning===!1||!k.isSkinnedMesh&&Vt.skinning===!0||k.isInstancedMesh&&Vt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Vt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Vt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Vt.instancingMorph===!1&&k.morphTexture!==null||Vt.envMap!==Gt||G.fog===!0&&Vt.fog!==ft||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ht.numPlanes||Vt.numIntersection!==ht.numIntersection)||Vt.vertexAlphas!==ee||Vt.vertexTangents!==ie||Vt.morphTargets!==Ht||Vt.morphNormals!==fe||Vt.morphColors!==Te||Vt.toneMapping!==Ae||Vt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Vt.__version=G.version);let yn=Vt.currentProgram;ge===!0&&(yn=li(G,N,k));let is=!1,sn=!1,Ws=!1;const Re=yn.getUniforms(),Ln=Vt.uniforms;if(mt.useProgram(yn.program)&&(is=!0,sn=!0,Ws=!0),G.id!==b&&(b=G.id,sn=!0),is||x!==S){mt.buffers.depth.getReversed()?(X.copy(S.projectionMatrix),ld(X),cd(X),Re.setValue(P,"projectionMatrix",X)):Re.setValue(P,"projectionMatrix",S.projectionMatrix),Re.setValue(P,"viewMatrix",S.matrixWorldInverse);const ci=Re.map.cameraPosition;ci!==void 0&&ci.setValue(P,pt.setFromMatrixPosition(S.matrixWorld)),St.logarithmicDepthBuffer&&Re.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Re.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,sn=!0,Ws=!0)}if(k.isSkinnedMesh){Re.setOptional(P,k,"bindMatrix"),Re.setOptional(P,k,"bindMatrixInverse");const pn=k.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Re.setValue(P,"boneTexture",pn.boneTexture,T))}k.isBatchedMesh&&(Re.setOptional(P,k,"batchingTexture"),Re.setValue(P,"batchingTexture",k._matricesTexture,T),Re.setOptional(P,k,"batchingIdTexture"),Re.setValue(P,"batchingIdTexture",k._indirectTexture,T),Re.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&Re.setValue(P,"batchingColorTexture",k._colorsTexture,T));const Xs=H.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0)&&Zt.update(k,H,yn),(sn||Vt.receiveShadow!==k.receiveShadow)&&(Vt.receiveShadow=k.receiveShadow,Re.setValue(P,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ln.envMap.value=Gt,Ln.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(Ln.envMapIntensity.value=N.environmentIntensity),sn&&(Re.setValue(P,"toneMappingExposure",v.toneMappingExposure),Vt.needsLights&&At(Ln,Ws),ft&&G.fog===!0&&yt.refreshFogUniforms(Ln,ft),yt.refreshMaterialUniforms(Ln,G,O,q,d.state.transmissionRenderTarget[S.id]),ba.upload(P,Rr(Vt),Ln,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ba.upload(P,Rr(Vt),Ln,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Re.setValue(P,"center",k.center),Re.setValue(P,"modelViewMatrix",k.modelViewMatrix),Re.setValue(P,"normalMatrix",k.normalMatrix),Re.setValue(P,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const pn=G.uniformsGroups;for(let ci=0,hi=pn.length;ci<hi;ci++){const ic=pn[ci];B.update(ic,yn),B.bind(ic,yn)}}return yn}function At(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Yt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,N,H){Rt.get(S.texture).__webglTexture=N,Rt.get(S.depthTexture).__webglTexture=H;const G=Rt.get(S);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){const H=Rt.get(S);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,H=0){I=S,E=N,R=H;let G=!0,k=null,ft=!1,xt=!1;if(S){const Gt=Rt.get(S);if(Gt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(Gt.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(Gt.__hasExternalTextures)T.rebindTextures(S,Rt.get(S.texture).__webglTexture,Rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ht=S.depthTexture;if(Gt.__boundDepthTexture!==Ht){if(Ht!==null&&Rt.has(Ht)&&(S.width!==Ht.image.width||S.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}const ee=S.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(xt=!0);const ie=Rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ie[N])?k=ie[N][H]:k=ie[N],ft=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?k=Rt.get(S).__webglMultisampledFramebuffer:Array.isArray(ie)?k=ie[H]:k=ie,A.copy(S.viewport),F.copy(S.scissor),C=S.scissorTest}else A.copy(_t).multiplyScalar(O).floor(),F.copy(K).multiplyScalar(O).floor(),C=ot;if(mt.bindFramebuffer(P.FRAMEBUFFER,k)&&G&&mt.drawBuffers(S,k),mt.viewport(A),mt.scissor(F),mt.setScissorTest(C),ft){const Gt=Rt.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Gt.__webglTexture,H)}else if(xt){const Gt=Rt.get(S.texture),ee=N||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gt.__webglTexture,H||0,ee)}b=-1},this.readRenderTargetPixels=function(S,N,H,G,k,ft,xt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(zt=zt[xt]),zt){mt.bindFramebuffer(P.FRAMEBUFFER,zt);try{const Gt=S.texture,ee=Gt.format,ie=Gt.type;if(!St.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-G&&H>=0&&H<=S.height-k&&P.readPixels(N,H,G,k,Qt.convert(ee),Qt.convert(ie),ft)}finally{const Gt=I!==null?Rt.get(I).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(S,N,H,G,k,ft,xt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(zt=zt[xt]),zt){const Gt=S.texture,ee=Gt.format,ie=Gt.type;if(!St.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-G&&H>=0&&H<=S.height-k){mt.bindFramebuffer(P.FRAMEBUFFER,zt);const Ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ht),P.bufferData(P.PIXEL_PACK_BUFFER,ft.byteLength,P.STREAM_READ),P.readPixels(N,H,G,k,Qt.convert(ee),Qt.convert(ie),0);const fe=I!==null?Rt.get(I).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,fe);const Te=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await od(P,Te,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ft),P.deleteBuffer(Ht),P.deleteSync(Te),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,H=0){S.isTexture!==!0&&(ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);const G=Math.pow(2,-H),k=Math.floor(S.image.width*G),ft=Math.floor(S.image.height*G),xt=N!==null?N.x:0,zt=N!==null?N.y:0;T.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,xt,zt,k,ft),mt.unbindTexture()},this.copyTextureToTexture=function(S,N,H=null,G=null,k=0){S.isTexture!==!0&&(ar("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1],N=arguments[2],k=arguments[3]||0,H=null);let ft,xt,zt,Gt,ee,ie,Ht,fe,Te;const Ae=S.isCompressedTexture?S.mipmaps[k]:S.image;H!==null?(ft=H.max.x-H.min.x,xt=H.max.y-H.min.y,zt=H.isBox3?H.max.z-H.min.z:1,Gt=H.min.x,ee=H.min.y,ie=H.isBox3?H.min.z:0):(ft=Ae.width,xt=Ae.height,zt=Ae.depth||1,Gt=0,ee=0,ie=0),G!==null?(Ht=G.x,fe=G.y,Te=G.z):(Ht=0,fe=0,Te=0);const tn=Qt.convert(N.format),me=Qt.convert(N.type);let Vt;N.isData3DTexture?(T.setTexture3D(N,0),Vt=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Vt=P.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Vt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const Wn=P.getParameter(P.UNPACK_ROW_LENGTH),ge=P.getParameter(P.UNPACK_IMAGE_HEIGHT),yn=P.getParameter(P.UNPACK_SKIP_PIXELS),is=P.getParameter(P.UNPACK_SKIP_ROWS),sn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ae.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ae.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Gt),P.pixelStorei(P.UNPACK_SKIP_ROWS,ee),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ie);const Ws=S.isDataArrayTexture||S.isData3DTexture,Re=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const Ln=Rt.get(S),Xs=Rt.get(N),pn=Rt.get(Ln.__renderTarget),ci=Rt.get(Xs.__renderTarget);mt.bindFramebuffer(P.READ_FRAMEBUFFER,pn.__webglFramebuffer),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let hi=0;hi<zt;hi++)Ws&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(S).__webglTexture,k,ie+hi),S.isDepthTexture?(Re&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(N).__webglTexture,k,Te+hi),P.blitFramebuffer(Gt,ee,ft,xt,Ht,fe,ft,xt,P.DEPTH_BUFFER_BIT,P.NEAREST)):Re?P.copyTexSubImage3D(Vt,k,Ht,fe,Te+hi,Gt,ee,ft,xt):P.copyTexSubImage2D(Vt,k,Ht,fe,Te+hi,Gt,ee,ft,xt);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Re?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Vt,k,Ht,fe,Te,ft,xt,zt,tn,me,Ae.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Vt,k,Ht,fe,Te,ft,xt,zt,tn,Ae.data):P.texSubImage3D(Vt,k,Ht,fe,Te,ft,xt,zt,tn,me,Ae):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,k,Ht,fe,ft,xt,tn,me,Ae.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,k,Ht,fe,Ae.width,Ae.height,tn,Ae.data):P.texSubImage2D(P.TEXTURE_2D,k,Ht,fe,ft,xt,tn,me,Ae);P.pixelStorei(P.UNPACK_ROW_LENGTH,Wn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ge),P.pixelStorei(P.UNPACK_SKIP_PIXELS,yn),P.pixelStorei(P.UNPACK_SKIP_ROWS,is),P.pixelStorei(P.UNPACK_SKIP_IMAGES,sn),k===0&&N.generateMipmaps&&P.generateMipmap(Vt),mt.unbindTexture()},this.copyTextureToTexture3D=function(S,N,H=null,G=null,k=0){return S.isTexture!==!0&&(ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,S=arguments[2],N=arguments[3],k=arguments[4]||0),ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,H,G,k)},this.initRenderTarget=function(S){Rt.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),mt.unbindTexture()},this.resetState=function(){E=0,R=0,I=null,mt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}class Zl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new Zl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class v_ extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class x_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Je=new L;class Ca{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ca(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Pa extends ts{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let vs;const Ks=new L,xs=new L,Ms=new L,ys=new gt,Js=new gt,vu=new ye,Jr=new L,js=new L,jr=new L,eh=new gt,Ao=new gt,nh=new gt;class Cl extends ke{constructor(t=new Pa){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new Ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new x_(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Ca(n,3,0,!1)),vs.setAttribute("uv",new Ca(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),vu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-Ms.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Qr(Jr.set(-.5,-.5,0),Ms,a,xs,i,r),Qr(js.set(.5,-.5,0),Ms,a,xs,i,r),Qr(jr.set(.5,.5,0),Ms,a,xs,i,r),eh.set(0,0),Ao.set(1,0),nh.set(1,1);let o=t.ray.intersectTriangle(Jr,js,jr,!1,Ks);if(o===null&&(Qr(js.set(-.5,.5,0),Ms,a,xs,i,r),Ao.set(0,1),o=t.ray.intersectTriangle(Jr,jr,js,!1,Ks),o===null))return;const c=t.ray.origin.distanceTo(Ks);c<t.near||c>t.far||e.push({distance:c,point:Ks.clone(),uv:vn.getInterpolation(Ks,Jr,js,jr,eh,Ao,nh,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Qr(s,t,e,n,i,r){ys.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Js.x=r*ys.x-i*ys.y,Js.y=i*ys.x+r*ys.y):Js.copy(ys),s.copy(t),s.x+=Js.x,s.y+=Js.y,s.applyMatrix4(vu)}class M_ extends Ze{constructor(t=null,e=1,n=1,i,r,a,o,c,l=fn,h=fn,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ih extends nn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ss=new ye,sh=new ye,ta=[],rh=new Qi,y_=new ye,Qs=new et,tr=new Gs;class S_ extends et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ih(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,y_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),rh.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(rh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),tr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ss),sh.multiplyMatrices(n,Ss),Qs.matrixWorld=sh,Qs.raycast(t,ta);for(let a=0,o=ta.length;a<o;a++){const c=ta[a];c.instanceId=r,c.object=this,e.push(c)}ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ih(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new M_(new Float32Array(i*this.count),i,this.count,Hl,On));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class xu extends ts{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const La=new L,Da=new L,ah=new ye,er=new nu,ea=new Gs,Ro=new L,oh=new L;class b_ extends ke{constructor(t=new Ke,e=new xu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)La.fromBufferAttribute(e,i-1),Da.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=La.distanceTo(Da);t.setAttribute("lineDistance",new Ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(i),ea.radius+=r,t.ray.intersectsSphere(ea)===!1)return;ah.copy(i).invert(),er.copy(t.ray).applyMatrix4(ah);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const d=h.getX(_),w=h.getX(_+1),M=na(this,t,er,c,d,w);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),d=na(this,t,er,c,_,m);d&&e.push(d)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const d=na(this,t,er,c,_,_+1);d&&e.push(d)}if(this.isLineLoop){const _=na(this,t,er,c,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function na(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(La.fromBufferAttribute(a,i),Da.fromBufferAttribute(a,r),e.distanceSqToSegment(La,Da,Ro,oh)>n)return;Ro.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Ro);if(!(c<t.near||c>t.far))return{distance:c,point:oh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const lh=new L,ch=new L;class w_ extends b_{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)lh.fromBufferAttribute(e,i),ch.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+lh.distanceTo(ch);t.setAttribute("lineDistance",new Ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mu extends Ze{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,p=(a-h)/f;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new gt:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,i=[],r=[],a=[],o=new L,c=new ye;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(He(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(He(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kl extends Hn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new gt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class T_ extends Kl{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Jl(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,p*=h,i(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const ia=new L,Co=new Jl,Po=new Jl,Lo=new Jl;class E_ extends Hn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(ia.subVectors(i[0],i[1]).add(i[0]),l=ia);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(ia.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ia),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Co.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),Po.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),Lo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Po.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Lo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Co.calc(c),Po.calc(c),Lo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function hh(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function A_(s,t){const e=1-s;return e*e*t}function R_(s,t){return 2*(1-s)*s*t}function C_(s,t){return s*s*t}function ur(s,t,e,n){return A_(s,t)+R_(s,e)+C_(s,n)}function P_(s,t){const e=1-s;return e*e*e*t}function L_(s,t){const e=1-s;return 3*e*e*s*t}function D_(s,t){return 3*(1-s)*s*s*t}function I_(s,t){return s*s*s*t}function fr(s,t,e,n,i){return P_(s,t)+L_(s,e)+D_(s,n)+I_(s,i)}class yu extends Hn{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(t,i.x,r.x,a.x,o.x),fr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class U_ extends Hn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(t,i.x,r.x,a.x,o.x),fr(t,i.y,r.y,a.y,o.y),fr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Su extends Hn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class N_ extends Hn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bu extends Hn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ur(t,i.x,r.x,a.x),ur(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class F_ extends Hn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ur(t,i.x,r.x,a.x),ur(t,i.y,r.y,a.y),ur(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wu extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(hh(o,c.x,l.x,h.x,u.x),hh(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new gt().fromArray(i))}return this}}var Pl=Object.freeze({__proto__:null,ArcCurve:T_,CatmullRomCurve3:E_,CubicBezierCurve:yu,CubicBezierCurve3:U_,EllipseCurve:Kl,LineCurve:Su,LineCurve3:N_,QuadraticBezierCurve:bu,QuadraticBezierCurve3:F_,SplineCurve:wu});class k_ extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Pl[i.type]().fromJSON(i))}return this}}class uh extends k_{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Su(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new bu(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new yu(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new wu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const l=new Kl(t,e,n,i,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Va extends Ke{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=He(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new L,f=new gt,p=new L,g=new L,_=new L;let m=0,d=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,d=t[w+1].y-t[w].y,p.x=d*1,p.y=-m,p.z=d*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,d=t[w+1].y-t[w].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let w=0;w<=e;w++){const M=n+w*h*i,v=Math.sin(M),D=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*D,a.push(u.x,u.y,u.z),f.x=w/e,f.y=E/(t.length-1),o.push(f.x,f.y);const R=c[3*E+0]*v,I=c[3*E+1],b=c[3*E+0]*D;l.push(R,I,b)}}for(let w=0;w<e;w++)for(let M=0;M<t.length-1;M++){const v=M+w*t.length,D=v,E=v+t.length,R=v+t.length+1,I=v+1;r.push(D,E,I),r.push(R,I,E)}this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("uv",new Ee(o,2)),this.setAttribute("normal",new Ee(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.points,t.segments,t.phiStart,t.phiLength)}}class Ti extends Ke{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new L,h=new gt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=n+u/e*i;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ve extends Ke{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const _=[],m=n/2;let d=0;w(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(p,2));function w(){const v=new L,D=new L;let E=0;const R=(e-t)/n;for(let I=0;I<=r;I++){const b=[],x=I/r,A=x*(e-t)+t;for(let F=0;F<=i;F++){const C=F/i,U=C*c+o,$=Math.sin(U),z=Math.cos(U);D.x=A*$,D.y=-x*n+m,D.z=A*z,u.push(D.x,D.y,D.z),v.set($,R,z).normalize(),f.push(v.x,v.y,v.z),p.push(C,1-x),b.push(g++)}_.push(b)}for(let I=0;I<i;I++)for(let b=0;b<r;b++){const x=_[b][I],A=_[b+1][I],F=_[b+1][I+1],C=_[b][I+1];(t>0||b!==0)&&(h.push(x,A,C),E+=3),(e>0||b!==r-1)&&(h.push(A,F,C),E+=3)}l.addGroup(d,E,0),d+=E}function M(v){const D=g,E=new gt,R=new L;let I=0;const b=v===!0?t:e,x=v===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;const A=g;for(let F=0;F<=i;F++){const U=F/i*c+o,$=Math.cos(U),z=Math.sin(U);R.x=b*z,R.y=m*x,R.z=b*$,u.push(R.x,R.y,R.z),f.push(0,x,0),E.x=$*.5+.5,E.y=z*.5*x+.5,p.push(E.x,E.y),g++}for(let F=0;F<i;F++){const C=D+F,U=A+F;v===!0?h.push(U,U+1,C):h.push(U+1,U,C),I+=3}l.addGroup(d,I,v===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ni extends ve{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ni(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ii extends uh{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new uh().fromJSON(i))}return this}}const O_={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Tu(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,p;if(n&&(r=V_(s,t,r,e)),s.length>80*e){o=l=s[0],c=h=s[1];for(let g=e;g<i;g+=e)u=s[g],f=s[g+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return vr(r,a,e,o,c,p,0),a}};function Tu(s,t,e,n,i){let r,a;if(i===tv(s,t,e,n)>0)for(r=t;r<e;r+=n)a=fh(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=fh(r,s[r],s[r+1],a);return a&&Wa(a,a.next)&&(Mr(a),a=a.next),a}function Ki(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Wa(e,e.next)||De(e.prev,e,e.next)===0)){if(Mr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Y_(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?z_(s,n,i,r):B_(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Mr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=G_(Ki(s),t,e),vr(s,t,e,n,i,r,2)):a===2&&H_(s,t,e,n,i,r):vr(Ki(s),t,e,n,i,r,1);break}}}function B_(s){const t=s.prev,e=s,n=s.next;if(De(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=i>r?i>a?i:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Ts(i,o,r,c,a,l,g.x,g.y)&&De(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function z_(s,t,e,n){const i=s.prev,r=s,a=s.next;if(De(i,r,a)>=0)return!1;const o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,f=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,_=o>c?o>l?o:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,d=Ll(p,g,t,e,n),w=Ll(_,m,t,e,n);let M=s.prevZ,v=s.nextZ;for(;M&&M.z>=d&&v&&v.z<=w;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==a&&Ts(o,h,c,u,l,f,M.x,M.y)&&De(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Ts(o,h,c,u,l,f,v.x,v.y)&&De(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==a&&Ts(o,h,c,u,l,f,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=w;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Ts(o,h,c,u,l,f,v.x,v.y)&&De(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function G_(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Wa(i,r)&&Eu(i,n,n.next,r)&&xr(i,r)&&xr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Mr(n),Mr(n.next),n=s=r),n=n.next}while(n!==s);return Ki(n)}function H_(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&J_(a,o)){let c=Au(a,o);a=Ki(a,a.next),c=Ki(c,c.next),vr(a,t,e,n,i,r,0),vr(c,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function V_(s,t,e,n){const i=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:s.length,l=Tu(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(K_(l));for(i.sort(W_),r=0;r<i.length;r++)e=X_(i[r],e);return e}function W_(s,t){return s.x-t.x}function X_(s,t){const e=q_(s,t);if(!e)return t;const n=Au(e,s);return Ki(n,n.next),Ki(e,e.next)}function q_(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,c=i.x,l=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Ts(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),xr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&$_(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function $_(s,t){return De(s.prev,s,t.prev)<0&&De(t.next,s,s.next)<0}function Y_(s,t,e,n){let i=s;do i.z===0&&(i.z=Ll(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Z_(i)}function Z_(s){let t,e,n,i,r,a,o,c,l=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(a>1);return s}function Ll(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function K_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ts(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function J_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!j_(s,t)&&(xr(s,t)&&xr(t,s)&&Q_(s,t)&&(De(s.prev,s,t.prev)||De(s,t.prev,t))||Wa(s,t)&&De(s.prev,s,s.next)>0&&De(t.prev,t,t.next)>0)}function De(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Wa(s,t){return s.x===t.x&&s.y===t.y}function Eu(s,t,e,n){const i=ra(De(s,t,e)),r=ra(De(s,t,n)),a=ra(De(e,n,s)),o=ra(De(e,n,t));return!!(i!==r&&a!==o||i===0&&sa(s,e,t)||r===0&&sa(s,n,t)||a===0&&sa(e,s,n)||o===0&&sa(e,t,n))}function sa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ra(s){return s>0?1:s<0?-1:0}function j_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Eu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function xr(s,t){return De(s.prev,s,s.next)<0?De(s,t,s.next)>=0&&De(s,s.prev,t)>=0:De(s,t,s.prev)<0||De(s,s.next,t)<0}function Q_(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Au(s,t){const e=new Dl(s.i,s.x,s.y),n=new Dl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fh(s,t,e,n){const i=new Dl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Dl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function tv(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class dr{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return dr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];dh(t),ph(n,t);let a=t.length;e.forEach(dh);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,ph(n,e[c]);const o=O_.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function dh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ph(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Cn extends Ke{constructor(t=new ii([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new Ee(i,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:ev;let M,v=!1,D,E,R,I;d&&(M=d.getSpacedPoints(h),v=!0,f=!1,D=d.computeFrenetFrames(h,!1),E=new L,R=new L,I=new L),f||(m=0,p=0,g=0,_=0);const b=o.extractPoints(l);let x=b.shape;const A=b.holes;if(!dr.isClockWise(x)){x=x.reverse();for(let it=0,ct=A.length;it<ct;it++){const P=A[it];dr.isClockWise(P)&&(A[it]=P.reverse())}}const C=dr.triangulateShape(x,A),U=x;for(let it=0,ct=A.length;it<ct;it++){const P=A[it];x=x.concat(P)}function $(it,ct,P){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ct,P)}const z=x.length,q=C.length;function O(it,ct,P){let Lt,lt,St;const mt=it.x-ct.x,Wt=it.y-ct.y,Rt=P.x-it.x,T=P.y-it.y,y=mt*mt+Wt*Wt,W=mt*T-Wt*Rt;if(Math.abs(W)>Number.EPSILON){const Y=Math.sqrt(y),rt=Math.sqrt(Rt*Rt+T*T),Q=ct.x-Wt/Y,Ot=ct.y+mt/Y,yt=P.x-T/rt,Dt=P.y+Rt/rt,ae=((yt-Q)*T-(Dt-Ot)*Rt)/(mt*T-Wt*Rt);Lt=Q+mt*ae-it.x,lt=Ot+Wt*ae-it.y;const ht=Lt*Lt+lt*lt;if(ht<=2)return new gt(Lt,lt);St=Math.sqrt(ht/2)}else{let Y=!1;mt>Number.EPSILON?Rt>Number.EPSILON&&(Y=!0):mt<-Number.EPSILON?Rt<-Number.EPSILON&&(Y=!0):Math.sign(Wt)===Math.sign(T)&&(Y=!0),Y?(Lt=-Wt,lt=mt,St=Math.sqrt(y)):(Lt=mt,lt=Wt,St=Math.sqrt(y/2))}return new gt(Lt/St,lt/St)}const nt=[];for(let it=0,ct=U.length,P=ct-1,Lt=it+1;it<ct;it++,P++,Lt++)P===ct&&(P=0),Lt===ct&&(Lt=0),nt[it]=O(U[it],U[P],U[Lt]);const dt=[];let _t,K=nt.concat();for(let it=0,ct=A.length;it<ct;it++){const P=A[it];_t=[];for(let Lt=0,lt=P.length,St=lt-1,mt=Lt+1;Lt<lt;Lt++,St++,mt++)St===lt&&(St=0),mt===lt&&(mt=0),_t[Lt]=O(P[Lt],P[St],P[mt]);dt.push(_t),K=K.concat(_t)}for(let it=0;it<m;it++){const ct=it/m,P=p*Math.cos(ct*Math.PI/2),Lt=g*Math.sin(ct*Math.PI/2)+_;for(let lt=0,St=U.length;lt<St;lt++){const mt=$(U[lt],nt[lt],Lt);X(mt.x,mt.y,-P)}for(let lt=0,St=A.length;lt<St;lt++){const mt=A[lt];_t=dt[lt];for(let Wt=0,Rt=mt.length;Wt<Rt;Wt++){const T=$(mt[Wt],_t[Wt],Lt);X(T.x,T.y,-P)}}}const ot=g+_;for(let it=0;it<z;it++){const ct=f?$(x[it],K[it],ot):x[it];v?(R.copy(D.normals[0]).multiplyScalar(ct.x),E.copy(D.binormals[0]).multiplyScalar(ct.y),I.copy(M[0]).add(R).add(E),X(I.x,I.y,I.z)):X(ct.x,ct.y,0)}for(let it=1;it<=h;it++)for(let ct=0;ct<z;ct++){const P=f?$(x[ct],K[ct],ot):x[ct];v?(R.copy(D.normals[it]).multiplyScalar(P.x),E.copy(D.binormals[it]).multiplyScalar(P.y),I.copy(M[it]).add(R).add(E),X(I.x,I.y,I.z)):X(P.x,P.y,u/h*it)}for(let it=m-1;it>=0;it--){const ct=it/m,P=p*Math.cos(ct*Math.PI/2),Lt=g*Math.sin(ct*Math.PI/2)+_;for(let lt=0,St=U.length;lt<St;lt++){const mt=$(U[lt],nt[lt],Lt);X(mt.x,mt.y,u+P)}for(let lt=0,St=A.length;lt<St;lt++){const mt=A[lt];_t=dt[lt];for(let Wt=0,Rt=mt.length;Wt<Rt;Wt++){const T=$(mt[Wt],_t[Wt],Lt);v?X(T.x,T.y+M[h-1].y,M[h-1].x+P):X(T.x,T.y,u+P)}}}V(),J();function V(){const it=i.length/3;if(f){let ct=0,P=z*ct;for(let Lt=0;Lt<q;Lt++){const lt=C[Lt];j(lt[2]+P,lt[1]+P,lt[0]+P)}ct=h+m*2,P=z*ct;for(let Lt=0;Lt<q;Lt++){const lt=C[Lt];j(lt[0]+P,lt[1]+P,lt[2]+P)}}else{for(let ct=0;ct<q;ct++){const P=C[ct];j(P[2],P[1],P[0])}for(let ct=0;ct<q;ct++){const P=C[ct];j(P[0]+z*h,P[1]+z*h,P[2]+z*h)}}n.addGroup(it,i.length/3-it,0)}function J(){const it=i.length/3;let ct=0;ut(U,ct),ct+=U.length;for(let P=0,Lt=A.length;P<Lt;P++){const lt=A[P];ut(lt,ct),ct+=lt.length}n.addGroup(it,i.length/3-it,1)}function ut(it,ct){let P=it.length;for(;--P>=0;){const Lt=P;let lt=P-1;lt<0&&(lt=it.length-1);for(let St=0,mt=h+m*2;St<mt;St++){const Wt=z*St,Rt=z*(St+1),T=ct+Lt+Wt,y=ct+lt+Wt,W=ct+lt+Rt,Y=ct+Lt+Rt;pt(T,y,W,Y)}}}function X(it,ct,P){c.push(it),c.push(ct),c.push(P)}function j(it,ct,P){Mt(it),Mt(ct),Mt(P);const Lt=i.length/3,lt=w.generateTopUV(n,i,Lt-3,Lt-2,Lt-1);Et(lt[0]),Et(lt[1]),Et(lt[2])}function pt(it,ct,P,Lt){Mt(it),Mt(ct),Mt(Lt),Mt(ct),Mt(P),Mt(Lt);const lt=i.length/3,St=w.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);Et(St[0]),Et(St[1]),Et(St[3]),Et(St[1]),Et(St[2]),Et(St[3])}function Mt(it){i.push(c[it*3+0]),i.push(c[it*3+1]),i.push(c[it*3+2])}function Et(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return nv(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Pl[i.type]().fromJSON(i)),new Cn(n,t.options)}}const ev={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new gt(r,a),new gt(o,c),new gt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],p=t[i*3+1],g=t[i*3+2],_=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new gt(a,1-c),new gt(l,1-u),new gt(f,1-g),new gt(_,1-d)]:[new gt(o,1-c),new gt(h,1-u),new gt(p,1-g),new gt(m,1-d)]}};function nv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ei extends Ke{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new L,f=new L,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){const w=[],M=d/n;let v=0;d===0&&a===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){const E=D/e;u.x=-t*Math.cos(i+E*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(i+E*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(E+v,1-M),w.push(l++)}h.push(w)}for(let d=0;d<n;d++)for(let w=0;w<e;w++){const M=h[d][w+1],v=h[d][w],D=h[d+1][w],E=h[d+1][w+1];(d!==0||a>0)&&p.push(M,v,E),(d!==n-1||c<Math.PI)&&p.push(v,D,E)}this.setIndex(p),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class yr extends Ke{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new L,u=new L,f=new L;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,d=(i+1)*(p-1)+g,w=(i+1)*p+g;a.push(_,m,w),a.push(m,d,w)}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Le extends ts{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ru extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class iv extends Ru{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Do=new ye,mh=new L,gh=new L;class sv{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $l,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(mh),gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gh),e.updateMatrixWorld(),Do.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Do)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class rv extends sv{constructor(){super(new fu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class av extends Ru{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new rv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ov{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_h(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=_h();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function _h(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ol}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ol);class Xa extends et{constructor(){const t=Xa.SkyShader,e=new zn({name:t.name,uniforms:lu.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Ye,depthWrite:!1});super(new jt(1,1,1),e),this.isSky=!0}}Xa.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new L},up:{value:new L(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const It={deckY:22,halfWidth:36,bowZ:-170,sternZ:170,hullHalfWidth:28,catStartZ:-58,wires:[103,115,127,139],glideSlope:3.5,aimZ:121,lens:{x:-40,z:95},heloSpot:{x:-14,z:40},island:{x:29,z:32,hx:6.5,hz:23,top:68}},st={x:-3200,elev:4,rwyHalfWidth:22.5,thr36Z:900,thr18Z:-2100,glideSlope:3,aimDist:300,papiDist:300,islandRx:950,islandRz:2350,islandCz:-600},vt={x:1500,z:1600,deckY:34,half:52,pad:{x:1500,z:1624,r:22},derrick:{x:1474,z:1572,hx:7,hz:7,top:88},quarters:{x:1528,z:1570,hx:11,hz:9,top:44}},vh=[[1380,-2500,230,290],[1460,-2950,250,340],[1320,-3400,260,320],[1440,-3850,240,360],[1350,-4300,270,310],[2060,-2550,240,310],[2140,-3e3,260,350],[1980,-3450,240,330],[2120,-3900,270,380],[2020,-4350,250,300],[-1500,-1900,340,260],[3200,-1400,380,280],[900,-5400,440,380],[-900,1700,330,220],[-4350,-1500,420,210],[-4400,300,380,160]];function aa(s,t){let e=s*374761393+t*668265263;return e=(e^e>>>13)*1274126177,e^=e>>>16,(e&65535)/65535}function lv(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,a=i*i*(3-2*i),o=r*r*(3-2*r),c=aa(e,n),l=aa(e+1,n),h=aa(e,n+1),u=aa(e+1,n+1);return c+(l-c)*a+(h-c)*o+(c-l-h+u)*a*o}function Il(s,t){let e=0,n=.5,i=1;for(let r=0;r<4;r++)e+=lv(s*i,t*i)*n,i*=2.03,n*=.5;return e}function cv(s,t,e){const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)}function Cu(s,t){let e=-30;for(let a=0;a<vh.length;a++){const[o,c,l,h]=vh[a],u=s-o,f=t-c,p=u*u+f*f,g=l*1.25;if(p>g*g)continue;const _=Math.sqrt(p)/g,m=(1-_*_)*(1-_*_),d=Il(s*.006+a*7.1,t*.006-a*3.3),w=1-Math.abs(d*2-1),M=h*m*(.55+.45*w)+m*20-14;M>e&&(e=M)}const n=(s-st.x)/st.islandRx,i=(t-st.islandCz)/st.islandRz,r=Math.sqrt(n*n+i*i);if(r<1.25){const a=1-cv(.86,1.18,r),o=Il(s*.01,t*.01);let c=-12+(st.elev+12)*a+(o-.45)*6*a;const l=s-st.x;l>-260&&l<480&&t<st.thr36Z+450&&t>st.thr18Z-450&&(c=st.elev-.4),c>e&&(e=c)}return e}function ri(s,t){if(Math.abs(s)<=It.halfWidth&&t>=It.bowZ&&t<=It.sternZ)return{h:It.deckY,type:"deck"};if(Math.abs(s-vt.x)<=vt.half&&Math.abs(t-vt.z)<=vt.half){const i=Math.hypot(s-vt.pad.x,t-vt.pad.z);return{h:vt.deckY,type:i<=vt.pad.r+4?"pad":"platform"}}const e=Cu(s,t);return e<=.05?{h:0,type:"sea"}:Math.abs(s-st.x)<=st.rwyHalfWidth+1&&t<=st.thr36Z+60&&t>=st.thr18Z-60?{h:st.elev,type:"runway"}:{h:e,type:"land"}}const hv=[{name:"航艦艦島",x:It.island.x,z:It.island.z,hx:It.island.hx,hz:It.island.hz,y0:It.deckY,y1:It.island.top},{name:"航艦船殼",x:0,z:0,hx:It.hullHalfWidth,hz:156,y0:-5,y1:It.deckY-.5},{name:"鑽油井架",x:vt.derrick.x,z:vt.derrick.z,hx:vt.derrick.hx,hz:vt.derrick.hz,y0:vt.deckY,y1:vt.derrick.top},{name:"平台控制室",x:vt.quarters.x,z:vt.quarters.z,hx:vt.quarters.hx,hz:vt.quarters.hz,y0:vt.deckY,y1:vt.quarters.top},{name:"平台結構",x:vt.x,z:vt.z,hx:vt.half,hz:vt.half,y0:0,y1:vt.deckY-.6},{name:"機場塔台",x:st.x+260,z:-300,hx:6,hz:6,y0:0,y1:st.elev+42},{name:"航站大樓",x:st.x+330,z:-700,hx:45,hz:160,y0:0,y1:st.elev+18},{name:"機庫",x:st.x+300,z:350,hx:35,hz:40,y0:0,y1:st.elev+22}];function Ul(s,t=1.5,e=t){for(const n of hv)if(Math.abs(s.x-n.x)<n.hx+t&&Math.abs(s.z-n.z)<n.hz+t&&s.y>n.y0-e&&s.y<n.y1+e)return n;return null}function Pu(s){const t=Math.max(0,Math.min(s,11e3));return 1.225*Math.pow(1-225577e-10*t,4.2559)}function uv(s){const t=288.15-.0065*Math.max(0,Math.min(s,11e3));return Math.sqrt(1.4*287.05*t)}const oa=Math.PI/180;function fv(s){return new zn({uniforms:{uTime:{value:0},uSunDir:{value:s.clone()},uDeep:{value:new $t(336954)},uShallow:{value:new $t(1002083)},uSkyHorizon:{value:new $t(12046306)},uSkyZenith:{value:new $t(4159669)},uSunColor:{value:new $t(16773590)},uFogColor:{value:new $t(11848672)},uFogDensity:{value:9e-5},uRough:{value:1}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSkyHorizon;
      uniform vec3 uSkyZenith;
      uniform vec3 uSunColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uRough;
      varying vec3 vWorld;

      vec2 waveGrad(vec2 p, vec2 dir, float wl, float amp, float speed) {
        float k = 6.2831853 / wl;
        float ph = dot(dir, p) * k + uTime * speed * k;
        return dir * (amp * k * cos(ph));
      }

      void main() {
        vec3 toCam = cameraPosition - vWorld;
        float dist = length(toCam);
        vec3 V = toCam / dist;
        vec2 p = vWorld.xz;
        float fade = clamp(1.0 - dist / 9000.0, 0.15, 1.0);
        float fadeHi = clamp(1.0 - dist / 1800.0, 0.0, 1.0);
        vec2 g = vec2(0.0);
        g += waveGrad(p, normalize(vec2(0.2, 1.0)), 92.0, 0.55, 6.0);
        g += waveGrad(p, normalize(vec2(-0.6, 0.8)), 47.0, 0.30, 4.4);
        g += waveGrad(p, normalize(vec2(0.9, 0.4)), 23.0, 0.14, 3.1);
        g += waveGrad(p, normalize(vec2(-0.3, -1.0)), 11.0, 0.06, 2.2) * fadeHi;
        g += waveGrad(p, normalize(vec2(0.7, -0.7)), 5.3, 0.025, 1.5) * fadeHi;
        g *= fade * uRough;
        vec3 N = normalize(vec3(-g.x, 1.0, -g.y));

        float cosT = max(dot(N, V), 0.0);
        float fres = 0.02 + 0.98 * pow(1.0 - cosT, 5.0);
        vec3 R = reflect(-V, N);
        R.y = abs(R.y);
        vec3 sky = mix(uSkyHorizon, uSkyZenith, pow(clamp(R.y, 0.0, 1.0), 0.6));
        float scatter = pow(max(dot(N, normalize(uSunDir + vec3(0.0, 0.4, 0.0))), 0.0), 2.0);
        vec3 water = mix(uDeep, uShallow, 0.35 * scatter);
        vec3 col = mix(water, sky, fres);
        float spec = pow(max(dot(R, uSunDir), 0.0), mix(900.0, 120.0, clamp(uRough - 1.0, 0.0, 1.0)));
        col += uSunColor * spec * 6.0 * fade;
        float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        col = mix(col, uFogColor, clamp(fogF, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function wr(s,t,e,n={}){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const r=new Mu(i);return r.colorSpace=ln,r.anisotropy=n.anisotropy??8,r}function jl(s,t,e,n,i,r,a){for(let o=0;o<n;o++){const c=i+Math.floor(Math.random()*r);s.fillStyle=`rgba(${c},${c},${c+3},${a})`,s.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*3,1+Math.random()*6)}}function dv(){const s=6.023529411764706,t=e=>(e+170)*s;return wr(512,2048,(e,n,i)=>{e.fillStyle="#3a3e44",e.fillRect(0,0,n,i),jl(e,n,i,9e3,45,28,.35);for(let o=0;o<160;o++)e.fillStyle=`rgba(15,15,18,${.06+Math.random()*.1})`,e.fillRect(220+(Math.random()-.5)*120,t(60+Math.random()*100),2+Math.random()*3,20+Math.random()*90);e.strokeStyle="#e8e8e0",e.lineWidth=4,e.strokeRect(10,10,n-20,i-20),e.fillStyle="#f1f1ea",e.fillRect(96,t(-20),6,i-t(-20)-30),e.fillRect(n-102,t(-20),6,i-t(-20)-30),e.setLineDash([42,30]),e.strokeStyle="#f5f5ef",e.lineWidth=6,e.beginPath(),e.moveTo(n/2,t(-10)),e.lineTo(n/2,i-40),e.stroke(),e.setLineDash([]);for(let o=0;o<14;o++)e.fillStyle=o%2?"#e8e8e0":"#d6a419",e.fillRect(20+o*34,i-34,34,22);e.strokeStyle="#9aa3ad",e.lineWidth=4,It.wires.forEach(o=>{e.beginPath(),e.moveTo(70,t(o)),e.lineTo(n-70,t(o)),e.stroke()}),e.strokeStyle="rgba(240,200,60,0.85)",e.lineWidth=3,e.strokeRect(150,t(97),n-300,t(145)-t(97)),e.fillStyle="#20242a",e.fillRect(n/2-5,16,10,t(It.catStartZ)-16),e.fillStyle="#bfc5cc",e.fillRect(n/2-1.5,16,3,t(It.catStartZ)-16),e.fillStyle="#e0b020",e.fillRect(n/2-30,t(It.catStartZ)-3,60,6),e.save(),e.translate(n/2,t(-130)),e.fillStyle="#efefe8",e.font="bold 110px Arial",e.textAlign="center",e.fillText("07",0,0),e.restore();const r=n/2+It.heloSpot.x*(512/72),a=t(It.heloSpot.z);e.strokeStyle="#f2f2ea",e.lineWidth=4,e.beginPath(),e.arc(r,a,40,0,Math.PI*2),e.stroke(),e.font="bold 46px Arial",e.fillStyle="#f2f2ea",e.textAlign="center",e.fillText("H",r,a+16)})}function pv(){const e=1.3653333333333333,n=256,i=n/45,r=a=>a*e;return wr(n,4096,a=>{a.fillStyle="#34373b",a.fillRect(0,0,n,4096),jl(a,n,4096,26e3,40,30,.4);for(const l of[4096-r(450),r(150)])for(let h=0;h<260;h++)a.fillStyle=`rgba(18,18,20,${.08+Math.random()*.12})`,a.fillRect(n/2+(Math.random()>.5?1:-1)*(14+Math.random()*22),l+Math.random()*r(320),3,10+Math.random()*50);a.fillStyle="#f0f0ea",a.fillRect(i*1,0,i*.9,4096),a.fillRect(n-i*1.9,0,i*.9,4096);for(let l=120;l<2880;l+=50)a.fillRect(n/2-i*.45,r(l),i*.9,r(30));const o=l=>{for(let h=0;h<6;h++)a.fillRect(i*(3+h*3),l,i*1.8,r(30)),a.fillRect(n-i*(4.8+h*3),l,i*1.8,r(30))};o(4096-r(36)),o(r(6)),a.save(),a.font=`bold ${Math.round(r(16))}px Arial`,a.textAlign="center",a.translate(n/2,4096-r(50)),a.scale(1,1.6),a.fillText("36",0,0),a.restore(),a.save(),a.font=`bold ${Math.round(r(16))}px Arial`,a.textAlign="center",a.translate(n/2,r(50)),a.rotate(Math.PI),a.scale(1,1.6),a.fillText("18",0,0),a.restore();const c=(l,h)=>{const u=h?r(l):4096-r(l)-r(45);a.fillRect(n/2-i*9,u,i*5,r(45)),a.fillRect(n/2+i*4,u,i*5,r(45))};c(300,!1),c(300,!0);for(const l of[150,450,600])for(const h of[!1,!0]){const u=h?r(l):4096-r(l)-r(22);a.fillRect(n/2-i*8,u,i*1.2,r(22)),a.fillRect(n/2-i*6,u,i*1.2,r(22)),a.fillRect(n/2+i*4.8,u,i*1.2,r(22)),a.fillRect(n/2+i*6.8,u,i*1.2,r(22))}})}function mv(){return wr(256,256,(s,t,e)=>{s.clearRect(0,0,t,e);for(let n=0;n<26;n++){const i=30+Math.random()*60,r=t/2+(Math.random()-.5)*120,a=e/2+(Math.random()-.5)*70,o=s.createRadialGradient(r,a,0,r,a,i),c=235+Math.floor(Math.random()*20);o.addColorStop(0,`rgba(${c},${c},${c+2},0.55)`),o.addColorStop(.6,`rgba(${c-10},${c-8},${c-4},0.25)`),o.addColorStop(1,"rgba(230,232,238,0)"),s.fillStyle=o,s.beginPath(),s.arc(r,a,i,0,Math.PI*2),s.fill()}},{anisotropy:1})}function gv(){return wr(256,256,(s,t,e)=>{s.fillStyle="#2f5a3a",s.fillRect(0,0,t,e),jl(s,t,e,2e3,40,30,.25),s.strokeStyle="#f4d21c",s.lineWidth=10,s.beginPath(),s.arc(t/2,e/2,100,0,Math.PI*2),s.stroke(),s.fillStyle="#f2f2ea",s.font="bold 130px Arial",s.textAlign="center",s.textBaseline="middle",s.fillText("H",t/2,e/2+6)})}function _v(){return wr(64,64,(s,t,e)=>{const n=s.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=n,s.fillRect(0,0,t,e)},{anisotropy:1})}const xh=new $t(13153674),Mh=new $t(5073722),vv=new $t(8026698),Io=new $t(6972764),xv=new $t(4867906),Mv=new $t(1920860);function yv(s,t,e,n,i,r){const a=Math.ceil((t-s)/i),o=Math.ceil((n-e)/i),c=new gn(t-s,n-e,a,o);c.rotateX(-Math.PI/2),c.translate((s+t)/2,0,(e+n)/2);const l=c.attributes.position,h=new Float32Array(l.count*3),u=new $t;for(let g=0;g<l.count;g++){const _=l.getX(g),m=l.getZ(g),d=Cu(_,m);l.setY(g,Math.max(d,-25));const w=Il(_*.02,m*.02);d<.5?u.copy(Mv).lerp(xh,Math.max(0,(d+8)/8.5)):d<6?u.copy(xh):d<70?u.copy(Mh).lerp(vv,w):d<180?u.copy(Mh).lerp(Io,(d-70)/110+(w-.5)*.4):u.copy(Io).lerp(xv,w),h[g*3]=u.r,h[g*3+1]=u.g,h[g*3+2]=u.b}c.setAttribute("color",new nn(h,3)),c.computeVertexNormals();const f=c.attributes.normal;for(let g=0;g<l.count;g++){const _=1-f.getY(g);_>.28&&l.getY(g)>8&&(u.setRGB(h[g*3],h[g*3+1],h[g*3+2]).lerp(Io,Math.min(1,(_-.28)*3)),h[g*3]=u.r,h[g*3+1]=u.g,h[g*3+2]=u.b)}const p=new et(c,r);return p.receiveShadow=!0,p}function Sv(s){const t=new L,e=38*oa,n=140*oa;t.set(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e));const i=new iv(14412021,7307402,1.9);s.add(i);const r=new av(16773340,3);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=50,r.shadow.camera.far=1200;const a=90;r.shadow.camera.left=-a,r.shadow.camera.right=a,r.shadow.camera.top=a,r.shadow.camera.bottom=-a,r.shadow.bias=-4e-4,r.shadow.normalBias=.6,s.add(r),s.add(r.target);const o=new Zl(11848672,9e-5);s.fog=o;const c=new Xa;c.scale.setScalar(3e4);const l=c.material.uniforms;l.turbidity.value=4.5,l.rayleigh.value=1.4,l.mieCoefficient.value=.004,l.mieDirectionalG.value=.82,l.sunPosition.value.copy(t).multiplyScalar(1e3),s.add(c);const h=fv(t),u=new et(new gn(6e4,6e4,1,1),h);u.rotation.x=-Math.PI/2,u.position.y=0,s.add(u);const f=new Le({vertexColors:!0,roughness:.96,metalness:0}),p=[[1e3,2500,-4750,-2100,12],[-4950,-2100,-3050,1950,18],[-1950,-1050,-2350,-1450,10],[2700,3700,-1900,-900,10],[330,1470,-5970,-4830,12],[-1350,-450,1250,2150,10]];for(const[At,Yt,S,N,H]of p)s.add(yv(At,Yt,S,N,H,f));const g=_v(),_=[];function m(At,Yt,S,N,H,G=3){const k=new Cl(new Pa({map:g,color:H,transparent:!0,depthWrite:!1,blending:xi,fog:!1}));return k.position.set(Yt,S,N),k.scale.set(G,G,1),At.add(k),k}const d=new re;s.add(d);const w=st.thr36Z-st.thr18Z,M=(st.thr36Z+st.thr18Z)/2,v=new et(new gn(45,w),new Le({map:pv(),roughness:.9}));v.rotation.x=-Math.PI/2,v.position.set(st.x,st.elev+.08,M),v.receiveShadow=!0,d.add(v);const D=new Le({color:4869456,roughness:.95}),E=new Le({color:10132374,roughness:.9}),R=new et(new gn(75,w+120),new Le({color:7042386,roughness:1}));R.rotation.x=-Math.PI/2,R.position.set(st.x,st.elev+.03,M),R.receiveShadow=!0,d.add(R);const I=new et(new gn(23,w),D);I.rotation.x=-Math.PI/2,I.position.set(st.x+180,st.elev+.06,M),d.add(I);for(const At of[st.thr36Z-20,-600,st.thr18Z+20]){const Yt=new et(new gn(160,23),D);Yt.rotation.x=-Math.PI/2,Yt.position.set(st.x+100,st.elev+.05,At),d.add(Yt)}const b=new et(new gn(220,520),E);b.rotation.x=-Math.PI/2,b.position.set(st.x+300,st.elev+.05,-650),b.receiveShadow=!0,d.add(b);const x=new Le({color:13223613,roughness:.7}),A=new Le({color:2771554,roughness:.15,metalness:.8}),F=new et(new jt(90,18,320),x);F.position.set(st.x+330,st.elev+9,-700),F.castShadow=F.receiveShadow=!0,d.add(F);const C=new et(new jt(1,8,300),A);C.position.set(st.x+284.6,st.elev+11,-700),d.add(C);const U=new et(new ve(3.5,5,36,12),x);U.position.set(st.x+260,st.elev+18,-300),U.castShadow=!0,d.add(U);const $=new et(new ve(7,5.5,6,8),A);$.position.set(st.x+260,st.elev+39,-300),d.add($);const z=new et(new ve(35,35,80,24,1,!1,0,Math.PI),new Le({color:9410204,roughness:.55,metalness:.4}));z.rotation.z=Math.PI/2,z.rotation.y=Math.PI/2,z.position.set(st.x+300,st.elev,350),z.castShadow=!0,d.add(z);const q=new un({color:16774872}),O=new Ei(.35,6,6);for(let At=st.thr18Z;At<=st.thr36Z;At+=60)for(const Yt of[-24,24]){const S=new et(O,q);S.position.set(st.x+Yt,st.elev+.5,At),d.add(S)}for(let At=-6;At<=6;At++)m(d,st.x+At*3.6,st.elev+.6,st.thr36Z+2,3997546,2.2),m(d,st.x+At*3.6,st.elev+.6,st.thr18Z-2,16728128,2.2);const nt=new Le({color:6710886});for(let At=60;At<=900;At+=60){const Yt=st.thr36Z+At,S=new et(new ve(.2,.2,6,5),nt);S.position.set(st.x,2,Yt),d.add(S);const N=At===300?8:3;for(let H=-N;H<=N;H++)m(d,st.x+H*1.5,5.2,Yt,16775392,2.4)}const dt=[],_t=st.thr36Z-st.papiDist;for(let At=0;At<4;At++){const Yt=st.x-38-At*9,S=new et(new jt(2.4,1.2,1.2),new Le({color:3355443}));S.position.set(Yt,st.elev+.6,_t),d.add(S);const N=m(d,Yt,st.elev+1,_t+.8,16777215,7);dt.push({glow:N,x:Yt,threshold:[3.5,3.17,2.83,2.5][At]})}const K=new et(new ve(.12,.15,7,6),nt);K.position.set(st.x+60,st.elev+3.5,st.thr36Z-200),d.add(K);const ot=new et(new ni(.6,3.6,10,1,!0),new Le({color:16738842,side:hn}));ot.position.set(st.x+60,st.elev+6.8,st.thr36Z-200),d.add(ot);const V=new re;s.add(V);const J=new Le({color:5989228,roughness:.7,metalness:.3}),ut=new Le({color:2830390,roughness:.7,metalness:.35}),X=new ii,j=[[-24,-158],[24,-158],[28,-90],[28,70],[23,118],[12,148],[0,160],[-12,148],[-23,118],[-28,70],[-28,-90]];X.moveTo(j[0][0],j[0][1]);for(let At=1;At<j.length;At++)X.lineTo(j[At][0],j[At][1]);X.closePath();const pt=new Cn(X,{depth:26,bevelEnabled:!1});pt.rotateX(-Math.PI/2);const Mt=new et(pt,J);Mt.position.y=-6,Mt.castShadow=Mt.receiveShadow=!0,V.add(Mt);const Et=new et(new Cn(X,{depth:3,bevelEnabled:!1}).rotateX(-Math.PI/2),new Le({color:5905950,roughness:.8}));Et.scale.set(1.01,1,1.005),Et.position.y=-1.2,V.add(Et);const it=new Le({map:dv(),roughness:.88,metalness:.05}),ct=new et(new jt(It.halfWidth*2,2.4,It.sternZ-It.bowZ),[J,J,it,ut,J,J]);ct.position.set(0,It.deckY-1.2,0),ct.castShadow=ct.receiveShadow=!0,V.add(ct);const P=new et(new jt(It.halfWidth*2-4,4,300),ut);P.position.set(0,It.deckY-4.2,5),V.add(P);const Lt=It.island,lt=new re;lt.position.set(Lt.x,It.deckY,Lt.z),V.add(lt);const St=new et(new jt(Lt.hx*2,20,Lt.hz*2),J);St.position.y=10,St.castShadow=!0,lt.add(St);const mt=new et(new jt(Lt.hx*2-1.5,8,Lt.hz*1.2),J);mt.position.set(0,24,-2),mt.castShadow=!0,lt.add(mt);const Wt=new et(new jt(Lt.hx*2+.3,2.4,Lt.hz*1.2),A);Wt.position.set(0,25,-2),lt.add(Wt);const Rt=new et(new ve(.7,1.4,16,8),ut);Rt.position.set(0,36,2),lt.add(Rt);const T=new et(new jt(9,2,.8),new Le({color:14278114,roughness:.4}));T.position.set(0,42,2),lt.add(T);const y=m(lt,0,45,2,16722474,4);_.push({sprite:y,type:"beacon"});const W=new Le({color:9278620,metalness:.9,roughness:.35});It.wires.forEach(At=>{const Yt=new et(new ve(.06,.06,32,6),W);Yt.rotation.z=Math.PI/2,Yt.position.set(0,It.deckY+.12,At),V.add(Yt)});const Y=new et(new jt(12,4,.4),ut);Y.position.set(0,It.deckY+1.6,It.catStartZ+13),Y.rotation.x=-.9,V.add(Y);const rt=new Ei(.3,6,6);for(let At=-150;At<=160;At+=20)for(const Yt of[-35,35]){const S=new et(rt,q);S.position.set(Yt,It.deckY+.3,At),V.add(S)}const Q=new re;Q.position.set(It.lens.x,It.deckY+3,It.lens.z),V.add(Q);const Ot=new et(new jt(1.4,4.2,.6),ut);Q.add(Ot);for(const At of[-1,1])for(let Yt=0;Yt<5;Yt++)m(Q,At*(2+Yt*1.1),0,.5,3407701,1.6);const yt=m(Q,0,0,.6,16756768,2.8),Dt=[m(Q,-1.3,1.9,.5,16719904,1.4),m(Q,1.3,1.9,.5,16719904,1.4)],ae=new et(new gn(50,600),new un({color:15266552,transparent:!0,opacity:.18,depthWrite:!1}));ae.rotation.x=-Math.PI/2,ae.position.set(0,.25,470),V.add(ae);const ht=new re;s.add(ht);const Nt=new Le({color:11901498,roughness:.6,metalness:.4}),qt=new Le({color:7172471,roughness:.6,metalness:.5});for(const At of[-1,1])for(const Yt of[-1,1]){const S=new et(new ve(3.2,4.2,vt.deckY+20,12),Nt);S.position.set(vt.x+At*(vt.half-8),(vt.deckY-20)/2,vt.z+Yt*(vt.half-8)),S.castShadow=!0,ht.add(S)}const Zt=new et(new jt(vt.half*2,4,vt.half*2),qt);Zt.position.set(vt.x,vt.deckY-2,vt.z),Zt.castShadow=Zt.receiveShadow=!0,ht.add(Zt);const Ut=new et(new jt(vt.half*2-10,11,vt.half*2-10),qt);Ut.position.set(vt.x,vt.deckY-9.5,vt.z),ht.add(Ut);const le=new et(new jt(vt.quarters.hx*2,vt.quarters.top-vt.deckY,vt.quarters.hz*2),new Le({color:9147813,roughness:.65,metalness:.35}));le.position.set(vt.quarters.x,(vt.quarters.top+vt.deckY)/2,vt.quarters.z),le.castShadow=le.receiveShadow=!0,ht.add(le);const Qt=new et(new Ti(vt.pad.r+3,40),new Le({map:gv(),roughness:.85}));Qt.rotation.x=-Math.PI/2,Qt.position.set(vt.pad.x,vt.deckY+.05,vt.pad.z),Qt.receiveShadow=!0,ht.add(Qt);const pe=new et(new ve(1.6,vt.derrick.hx,vt.derrick.top-vt.deckY,4,7,!0),new Le({color:13650468,wireframe:!0}));pe.position.set(vt.derrick.x,(vt.derrick.top+vt.deckY)/2,vt.derrick.z),pe.rotation.y=Math.PI/4,ht.add(pe);const B=new et(new ve(.7,.7,54,6),qt);B.rotation.z=Math.PI/3,B.position.set(vt.x+vt.half+18,vt.deckY+11,vt.z-18),ht.add(B);const wt=m(ht,vt.x+vt.half+40,vt.deckY+24,vt.z-18,16747050,16);_.push({sprite:wt,type:"flare"});const Z=vt.pad.r+2;for(const[At,Yt]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])m(ht,vt.pad.x+At*Z,vt.deckY+.6,vt.pad.z+Yt*Z,5832554,2.8);const at=mv(),Ct=new re;s.add(Ct);const Tt=[];for(let At=0;At<4;At++){const Yt=new Pa({map:at,transparent:!0,depthWrite:!1,fog:!0,opacity:.9});Yt.color.setScalar(.78+At*.07),Tt.push(Yt)}let te=7;const de=()=>(te=te*16807%2147483647)/2147483647;for(let At=0;At<70;At++){const Yt=new re,S=de()*Math.PI*2,N=700+de()*7500;Yt.position.set(Math.cos(S)*N,480+de()*420,Math.sin(S)*N-1500);const H=9+Math.floor(de()*10);for(let G=0;G<H;G++){const k=de(),ft=new Cl(Tt[Math.min(3,Math.floor(k*4))]),xt=90+de()*170;ft.scale.set(xt*1.5,xt,1),ft.position.set((de()-.5)*380,(k-.35)*70,(de()-.5)*260),Yt.add(ft)}Ct.add(Yt)}const Ue=1400,he=new Ke,Qe=new Float32Array(Ue*6);for(let At=0;At<Ue;At++){const Yt=(Math.random()-.5)*220,S=(Math.random()-.5)*140,N=(Math.random()-.5)*220;Qe.set([Yt,S,N,Yt+.8,S+4.5,N+.3],At*6)}he.setAttribute("position",new nn(Qe,3));const dn=new xu({color:11187908,transparent:!0,opacity:0,fog:!1}),es=new w_(he,dn);es.frustumCulled=!1,s.add(es);let Ai=!1,Mn=0,Vn=0,ns=6;const Ar=new $t(11848672),Ri=new $t(5068902),Vs=new $t,li={sunDir:t,sun:r,carrier:V,papi:dt,onLightning:null,setWeather(At){Ai=At},isStorm:()=>Ai,update:Ja,updateLens:Rr,updatePapi:Cr};function Rr(At,Yt){if(!Yt)return yt.visible=!1,Dt.forEach(ft=>ft.visible=!1),null;const S=At.z-It.aimZ;if(S<20||S>4500||Math.abs(At.x)>600)return yt.visible=!1,null;const H=Math.atan2(At.y-(It.deckY+4),S)/oa-It.glideSlope,G=Me.clamp(H/.25,-2.6,2.6);yt.visible=!0,yt.position.y=G*.75,yt.material.color.setHex(G<-1.6?16719904:16756768);const k=S<900&&(H<-.9||Math.abs(At.x)>60);return Dt.forEach(ft=>ft.visible=k&&Math.floor(performance.now()/250)%2===0),{err:H,cells:G,waveoff:k}}function Cr(At){const Yt=[];for(const S of dt){const N=At.z-(st.thr36Z-st.papiDist),G=(N>10?Math.atan2(At.y-st.elev-1,N)/oa:99)>S.threshold;S.glow.material.color.setHex(G?16777215:16722474),Yt.push(G)}return Yt}function Ja(At,Yt,S,N){h.uniforms.uTime.value=Yt,u.position.x=Math.round(S.position.x/100)*100,u.position.z=Math.round(S.position.z/100)*100,c.position.copy(S.position),T.rotation.y+=At*1.6,r.position.copy(N).addScaledVector(t,600),r.target.position.copy(N),Mn+=Me.clamp((Ai?1:0)-Mn,-At*.25,At*.25);const H=Mn;if(o.color.copy(Ar).lerp(Ri,H),o.density=Me.lerp(9e-5,34e-5,H),l.turbidity.value=Me.lerp(4.5,18,H),l.rayleigh.value=Me.lerp(1.4,.4,H),r.intensity=Me.lerp(3,.7,H),i.intensity=Me.lerp(1.9,1.15,H),h.uniforms.uFogColor.value.copy(o.color),h.uniforms.uFogDensity.value=o.density,h.uniforms.uRough.value=1+H*.9,h.uniforms.uSkyHorizon.value.copy(Vs.set(12046306).lerp(Ri,H)),h.uniforms.uSkyZenith.value.copy(Vs.set(4159669).lerp(new $t(3818576),H)),h.uniforms.uSunColor.value.setScalar(1-H*.85),Tt.forEach((G,k)=>G.color.setScalar((.78+k*.07)*(1-H*.55))),dn.opacity=H*.55,H>.01){es.position.copy(S.position);const G=he.attributes.position.array,k=At*95;for(let ft=0;ft<Ue;ft++){const xt=ft*6;G[xt+1]-=k,G[xt+4]-=k,G[xt]-=At*12,G[xt+3]-=At*12,G[xt+1]<-70&&(G[xt+1]+=140,G[xt+4]+=140),G[xt]<-110&&(G[xt]+=220,G[xt+3]+=220)}he.attributes.position.needsUpdate=!0,ns-=At,Ai&&ns<=0&&(Vn=1,ns=5+Math.random()*9,li.onLightning&&li.onLightning(400+Math.random()*2500))}if(Vn>0){Vn=Math.max(0,Vn-At*5);const G=Vn*(Math.random()>.3?1:.3);i.intensity+=G*3.5}for(const G of _)if(G.type==="beacon")G.sprite.visible=Math.floor(Yt*1.2)%2===0;else if(G.type==="flare"){const k=12+Math.sin(Yt*9)*1.5+Math.random()*2;G.sprite.scale.set(k,k*1.4,1)}}return li}function Ce(s,t=.5,e=.3,n={}){return new Le({color:s,roughness:t,metalness:e,...n})}function Ql(s){return s.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),s}let la=null;function bv(){if(la)return la;const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),la=new Mu(s),la}function jn(s,t){const e=new Cl(new Pa({map:bv(),color:s,transparent:!0,depthWrite:!1,blending:xi}));return e.scale.set(t,t,1),e}function tc(s,t,e,n,i,r=!0,a=null){const o=jn(16722474,1.6);o.position.set(-t,e,n);const c=jn(2817882,1.6);c.position.set(t,e,n);const l=jn(16777215,1.2);l.position.set(0,e,i),s.add(o,c,l);const h=jn(16777215,4);h.position.copy(o.position);const u=jn(16777215,4);u.position.copy(c.position),r&&s.add(h,u);let f=null;return a&&(f=jn(16724e3,2.6),f.position.copy(a),s.add(f)),p=>{const g=p%1,_=g<.05||g>.12&&g<.17;h.visible=u.visible=_,f&&(f.visible=p%1.1<.12)}}function Sr(s,t,e){const n=new et(new ve(s,s,t,16),e);return n.rotation.z=Math.PI/2,n}function wv(){const s=new re,t=Ce(8161172,.48,.35),e=Ce(3291716,.55,.45),n=Ce(10134962,.42,.4),i=Ce(10470618,.08,.9,{transparent:!0,opacity:.55}),r=Ce(14014942,.3,.75),a=Ce(1447963,.92,0),o=[[0,9.6],[.35,9.2],[.65,8.4],[.9,7.2],[1.05,5.8],[1.15,3],[1.25,0],[1.25,-4],[1.1,-6.5],[.95,-8.2],[.85,-8.9]].map(([K,ot])=>new gt(K,ot)),c=new Va(o,20);c.rotateX(-Math.PI/2),c.scale(1.15,.82,1);const l=new et(c,t);s.add(l);const h=new et(new ni(.62,2,16),e);h.rotation.x=-Math.PI/2,h.position.set(0,0,-8.85),h.scale.set(1.15,.82,1),s.add(h);for(const K of[-1,1]){const ot=new et(new jt(.9,1,5.6),t);ot.position.set(K*1.4,-.35,.3),s.add(ot);const V=new et(new jt(.92,1.02,.15),e);V.position.set(K*1.4,-.35,-2.45),s.add(V)}const u=new ii;u.moveTo(0,0),u.lineTo(1.6,3.2),u.lineTo(1.6,5.6),u.lineTo(0,5.6),u.closePath();const f=new Cn(u,{depth:.1,bevelEnabled:!1});f.rotateX(Math.PI/2);for(const K of[-1,1]){const ot=new et(f,t);ot.scale.x=K,ot.position.set(K*.9,.25,-5.6),s.add(ot)}const p=new et(new Ei(.75,20,14),i);p.scale.set(.95,.85,2.7),p.position.set(0,.78,-4.6),s.add(p);const g=new et(new jt(.9,.55,7),n);g.position.set(0,.62,.3),s.add(g);const _=new ii;_.moveTo(0,0),_.lineTo(5.6,2.4),_.lineTo(5.6,4),_.lineTo(0,5.2),_.closePath();const m=new Cn(_,{depth:.18,bevelEnabled:!1});m.rotateX(Math.PI/2);const d=[],w=[];for(const K of[-1,1]){const ot=new et(m,t);ot.scale.x=K,ot.position.set(K*1.2,.05,-1.8),s.add(ot);const V=new re;V.position.set(K*2.6,0,3.2);const J=new et(new jt(2.6,.1,.9),n);J.position.set(0,0,.45),V.add(J),s.add(V),d.push(V);const ut=new re;ut.position.set(K*5.3,0,2.45);const X=new et(new jt(2,.08,.7),n);X.position.set(0,0,.35),ut.add(X),s.add(ut),w.push({pivot:ut,side:K});const j=new et(new ve(.07,.07,2.9,8),Ce(15132906,.4,.2));j.rotation.x=Math.PI/2,j.position.set(K*6.9,0,.6),s.add(j)}const M=new ii;M.moveTo(0,0),M.lineTo(2.9,1.4),M.lineTo(2.9,2.3),M.lineTo(0,2.7),M.closePath();const v=new Cn(M,{depth:.12,bevelEnabled:!1});v.rotateX(Math.PI/2),v.translate(0,0,-1.2);const D=[];for(const K of[-1,1]){const ot=new re;ot.position.set(K*1.1,-.05,6);const V=new et(v,n);V.scale.x=K,ot.add(V),s.add(ot),D.push({pivot:ot,side:K})}const E=new ii;E.moveTo(0,0),E.lineTo(2.6,0),E.lineTo(2.9,2.9),E.lineTo(1.9,2.9),E.closePath();const R=new Cn(E,{depth:.12,bevelEnabled:!1});R.rotateY(Math.PI/2);const I=[];for(const K of[-1,1]){const ot=new re;ot.position.set(K*1.05,.5,6.4),ot.rotation.z=-K*.35;const V=new et(R,t);V.scale.z=-1,V.position.z=-2,ot.add(V);const J=new re;J.position.set(0,.2,.45);const ut=new et(new jt(.1,1.6,.6),n);ut.position.set(0,.8,.3),J.add(ut),ot.add(J),s.add(ot),I.push(J)}const b=[],x=new un({color:16747050,transparent:!0,opacity:.55,blending:xi,depthWrite:!1}),A=new un({color:16773296,transparent:!0,opacity:.8,blending:xi,depthWrite:!1}),F=new un({color:16765040,transparent:!0,opacity:.7,blending:xi,depthWrite:!1}),C=new un({color:5583650,transparent:!0,opacity:.12,blending:xi,depthWrite:!1});for(const K of[-.58,.58]){const ot=new et(new ve(.47,.55,1.3,16,1,!0),e);ot.rotation.x=Math.PI/2,ot.position.set(K,-.08,8.6),s.add(ot);const V=new et(new Ti(.44,16),Ce(1708560,.9,.1));V.position.set(K,-.08,8),s.add(V);const J=new re;J.position.set(K,-.08,9.25);const ut=new et(new ni(.42,5,14,1,!0),x);ut.rotation.x=Math.PI/2,ut.position.z=2.5;const X=new et(new ni(.28,2.6,12,1,!0),A);X.rotation.x=Math.PI/2,X.position.z=1.3;const j=new et(new ni(.45,3,10,1,!0),C);j.rotation.x=Math.PI/2,j.position.z=1.5;const pt=[];for(let Mt=0;Mt<4;Mt++){const Et=new et(new Ei(.2,8,6),F);Et.scale.set(1,1,1.6),Et.position.z=.9+Mt*.95,J.add(Et),pt.push(Et)}J.add(ut,X,j),s.add(J),b.push({g:J,outer:ut,core:X,heat:j,diamonds:pt})}const U=new re;s.add(U);const $=[];function z(K,ot,V,J){const ut=new re;ut.position.set(K,-.75,ot);const X=new et(new ve(.09,.09,V,8),r);X.position.y=-V/2,ut.add(X);const j=Sr(J,.26,a);j.position.y=-V,ut.add(j),U.add(ut),$.push(ut)}z(0,-5.6,1.45,.4),z(-1.55,.9,1.4,.42),z(1.55,.9,1.4,.42);const q=new re;q.position.set(0,-.55,6.6);const O=new et(new ve(.06,.06,2.4,6),r);O.position.set(0,0,1.2),O.rotation.x=Math.PI/2,q.add(O);const nt=new et(new jt(.2,.15,.25),Ce(15056928,.5,.3));nt.position.set(0,0,2.4),q.add(nt),s.add(q);const dt=tc(s,7,.1,.4,8.6,!0,new L(0,1,1.2));Ql(s),b.forEach(K=>K.g.traverse(ot=>ot.castShadow=!1));let _t=1;return{mesh:s,cockpitHide:[p],update(K,ot,V){const J=ot.controls;D.forEach(({pivot:pt,side:Mt})=>{pt.rotation.x=Me.clamp(-J.pitch*.38+Mt*J.roll*.15,-.45,.45)}),w.forEach(({pivot:pt,side:Mt})=>{pt.rotation.x=Mt*J.roll*.35}),I.forEach(pt=>pt.rotation.y=-J.yaw*.45),d.forEach(pt=>pt.rotation.x=ot.flapFrac*.6),_t+=Me.clamp(ot.gearPos-_t,-K,K),U.visible=_t>.03,$.forEach((pt,Mt)=>{pt.rotation.x=(1-_t)*(Mt===0?1.5:-1.5)}),q.rotation.x=ot.hookDown?.65:.02;const ut=ot.engineN,X=ot.abLevel,j=.92+Math.sin(V*61)*.05+Math.random()*.05;b.forEach(pt=>{pt.outer.visible=X>.05,pt.core.visible=X>.05,pt.outer.scale.set(.9+X*.25,.4+X*.9*j,.9+X*.25),pt.core.scale.set(1,.5+X*.7*j,1),pt.diamonds.forEach((Mt,Et)=>{Mt.visible=X>.2,Mt.material.opacity=.75-Et*.15}),pt.heat.visible=ut>.6,pt.heat.scale.set(1,.6+ut,1)}),dt(V)}}}function Tv(){const s=new re,t=Ce(15922422,.38,.15),e=Ce(12963027,.45,.2),n=Ce(1457530,.4,.2),i=Ce(12173512,.32,.75),r=Ce(1843752,.6,.3),a=Ce(1385781,.1,.8),o=Ce(1316376,.92,0),c=Ce(13620441,.3,.75),l=[[0,18.8],[.7,18.4],[1.3,17.6],[1.72,16.4],[1.95,14.8],[2,13],[2,-7.5],[1.92,-10],[1.62,-13],[1.15,-16],[.55,-18.4],[.25,-18.9]].map(([X,j])=>new gt(X,j)),h=new Va(l,28);h.rotateX(-Math.PI/2);const u=h.attributes.position;for(let X=0;X<u.count;X++){const j=u.getZ(X);j>7&&u.setY(X,u.getY(X)+(j-7)*.085),u.setY(X,u.getY(X)*(u.getY(X)>0?1.04:1))}h.computeVertexNormals();const f=new et(h,t);s.add(f);const p=new et(new ve(2.01,2.01,21,24,1,!0,Math.PI*.62,Math.PI*.76),e);p.rotation.x=Math.PI/2,p.position.z=2.5,s.add(p);for(const X of[-1,1]){const j=new et(new jt(.04,.22,28),n);j.position.set(X*2,-.35,.5),s.add(j)}const g=new jt(.05,.32,.24),_=new S_(g,a,60),m=new ye;let d=0;for(const X of[-1,1])for(let j=0;j<30;j++)m.makeTranslation(X*1.97,.55,-11.5+j*.78),_.setMatrixAt(d++,m);s.add(_);for(const X of[-1,1]){const j=new et(new jt(.9,.45,.9),a);j.position.set(X*.72,.85,-16.4),j.rotation.y=X*.45,j.rotation.x=.35,s.add(j)}for(const X of[-1,1])for(const j of[-14.2,12.6]){const pt=new et(new jt(.03,1.8,.85),e);pt.position.set(X*2,.15,j),s.add(pt)}const w=new ii;w.moveTo(0,0),w.lineTo(15.3,7.3),w.lineTo(15.3,8.9),w.lineTo(5.5,7.4),w.lineTo(0,7.2),w.closePath();const M=new Cn(w,{depth:.36,bevelEnabled:!0,bevelSize:.1,bevelThickness:.1,bevelSegments:1});M.rotateX(Math.PI/2);const v=[],D=[],E=[];for(const X of[-1,1]){const j=new re;j.position.set(X*1.5,-1.3,-3.6),j.rotation.z=X*.085,s.add(j);const pt=new et(M,t);pt.scale.x=X,j.add(pt);const Mt=new et(new jt(.15,2.4,1.2),n);Mt.position.set(X*15.3,1.1,8.3),Mt.rotation.z=-X*.2,j.add(Mt);for(const[y,W,Y]of[[1.8,7.3,4.6],[6.8,7.7,5.2]]){const rt=new re;rt.position.set(X*(y+Y/2),0,W);const Q=new et(new jt(Y,.14,1.5),i);Q.position.set(0,0,.75),rt.add(Q),j.add(rt),v.push(rt)}const Et=new re;Et.position.set(X*13.2,0,8.25);const it=new et(new jt(3.4,.1,.8),i);it.position.set(0,0,.4),Et.add(it),j.add(Et),E.push({pivot:Et,side:X});for(let y=0;y<4;y++){const W=new re;W.position.set(X*(3+y*2.2),.22,6.1+y*.25);const Y=new et(new jt(2,.06,.9),i);Y.position.set(0,0,.45),W.add(Y),j.add(W),D.push(W)}const ct=new re;ct.position.set(X*5.75,-1.25,1),j.add(ct);const P=new et(new ve(1.08,.82,4.4,24,1,!0),t);P.rotation.x=Math.PI/2,ct.add(P);const Lt=new et(new ve(1,.76,4.3,24,1,!0),r);Lt.rotation.x=Math.PI/2,Lt.material.side=Ye,ct.add(Lt);const lt=new et(new yr(1.04,.08,8,24),i);lt.position.z=-2.2,ct.add(lt);const St=new re;St.position.z=-1.6;const mt=new et(new Ti(.98,24),Ce(2764597,.6,.7));mt.rotation.y=Math.PI,St.add(mt);for(let y=0;y<12;y++){const W=new et(new jt(.08,.85,.02),i);W.position.y=.5;const Y=new re;Y.rotation.z=y/12*Math.PI*2,Y.add(W),St.add(Y)}const Wt=new et(new ni(.28,.6,16),i);Wt.rotation.x=-Math.PI/2,Wt.position.z=-.3,St.add(Wt),ct.add(St);const Rt=new et(new jt(.3,1,3.6),t);Rt.position.set(0,1,.3),ct.add(Rt);const T=new et(new ni(.55,1.2,16),i);T.rotation.x=Math.PI/2,T.position.z=2.7,ct.add(T),ct.userData.fan=St,ct.userData.side=X,v.push(null),s.userData[`eng${X}`]=St}const R=new ii;R.moveTo(0,0),R.lineTo(6.1,3.3),R.lineTo(6.1,4.6),R.lineTo(0,4.4),R.closePath();const I=new Cn(R,{depth:.2,bevelEnabled:!1});I.rotateX(Math.PI/2);const b=[];for(const X of[-1,1]){const j=new et(I,t);j.scale.x=X,j.position.set(X*.8,.8,12.6),j.rotation.z=X*.1,s.add(j);const pt=new re;pt.position.set(X*3.6,.8+.18*3.6*.1*10*.1,16.9);const Mt=new et(new jt(5,.1,.9),t);Mt.position.z=.45,pt.add(Mt),s.add(pt),b.push(pt)}const x=new ii;x.moveTo(0,0),x.lineTo(6.3,0),x.lineTo(8.4,6.2),x.lineTo(5.9,6.2),x.closePath();const A=new Cn(x,{depth:.3,bevelEnabled:!1});A.rotateY(Math.PI/2);const F=new et(A,n);F.scale.z=-1,F.position.set(-.15,1.6,11),s.add(F);const C=new re;C.position.set(0,2.2,17);const U=new et(new jt(.25,5.4,1.4),n);U.position.set(0,2.7,.7),C.add(U),s.add(C);const $=new et(new Ti(1,20),Ce(16762668,.4,.2,{side:hn}));$.position.set(0,5.2,14.8),$.rotation.y=Math.PI/2,s.add($);const z=new re;s.add(z);const q=[];function O(X){const j=new re;j.position.set(X,-1.6,1.2);const pt=new et(new ve(.16,.16,1.4,8),c);pt.position.y=-.7,j.add(pt);for(const Mt of[-.38,.38]){const Et=Sr(.58,.34,o);Et.position.set(Mt,-1.27,0),j.add(Et)}z.add(j),q.push({pv:j,dir:Math.sign(X)})}O(-3.8),O(3.8);const nt=new re;nt.position.set(0,-1.6,-13.4);const dt=new et(new ve(.12,.12,1.4,8),c);dt.position.y=-.7,nt.add(dt);for(const X of[-.22,.22]){const j=Sr(.4,.2,o);j.position.set(X,-1.45,0),nt.add(j)}z.add(nt),q.push({pv:nt,dir:0});const _t=tc(s,17,-.6,4.6,19,!0,new L(0,2.25,0)),K=jn(16724e3,2.4);K.position.set(0,-2.1,3),s.add(K);const ot=[jn(16776168,5),jn(16776168,5)];ot[0].position.set(-3.6,-1.6,-3.8),ot[1].position.set(3.6,-1.6,-3.8),s.add(...ot),Ql(s);const V=[s.userData["eng-1"],s.userData.eng1];let J=1,ut=0;return{mesh:s,cockpitHide:[],update(X,j,pt){const Mt=j.controls;b.forEach(Et=>Et.rotation.x=-Mt.pitch*.35),C.rotation.y=-Mt.yaw*.4,E.forEach(({pivot:Et,side:it})=>Et.rotation.x=it*Mt.roll*.35),v.forEach(Et=>{Et&&(Et.rotation.x=j.flapFrac*.62)}),D.forEach(Et=>Et.rotation.x=-j.spoiler*.9),J+=Me.clamp(j.gearPos-J,-X,X),z.visible=J>.03,q.forEach(({pv:Et,dir:it})=>{it===0?Et.rotation.x=(1-J)*1.55:Et.rotation.z=it*(1-J)*1.55}),ut+=X*(8+j.engineN*70),V.forEach(Et=>Et&&(Et.rotation.z=ut)),ot.forEach(Et=>Et.visible=j.gearPos>.5),K.visible=pt%1.1<.12,_t(pt)}}}function Ev(){const s=new re,t=Ce(4147756,.62,.15),e=Ce(2304029,.7,.2),n=Ce(8364467,.08,.85,{transparent:!0,opacity:.6}),i=Ce(10133926,.35,.7),r=Ce(1316376,.92,0),a=new et(new jt(2.3,1.9,6.2),t);a.position.set(0,.35,-.2),s.add(a);const o=new et(new jt(1.9,.6,4.4),t);o.position.set(0,1.55,.2),s.add(o);const c=new et(new Ei(1.15,18,14,0,Math.PI*2,0,Math.PI/2),t);c.rotation.x=-Math.PI/2,c.scale.set(1,1.45,.9),c.position.set(0,.25,-3.3),s.add(c);const l=new et(new Ei(1.1,18,12,0,Math.PI*2,0,Math.PI/2.4),n);l.rotation.x=-Math.PI/2.6,l.scale.set(1,1.1,.95),l.position.set(0,.75,-3),s.add(l);for(const A of[-1,1]){const F=new et(new jt(.04,.7,1.4),n);F.position.set(A*1.16,.75,.2),s.add(F)}for(const A of[-1,1]){const F=new et(new ve(.42,.38,3,12),t);F.rotation.x=Math.PI/2,F.position.set(A*.78,2.05,.6),s.add(F);const C=new et(new ve(.3,.3,.8,10),e);C.rotation.z=Math.PI/2,C.position.set(A*1.25,2.05,2),s.add(C)}const h=new et(new ve(.32,.78,8.6,12),t);h.rotation.x=Math.PI/2,h.position.set(0,.95,7),s.add(h);const u=new et(new jt(.22,2.6,1.3),t);u.position.set(0,2.1,11.3),u.rotation.x=-.45,s.add(u);const f=new et(new jt(4.3,.12,1),t);f.position.set(0,.95,10.8),s.add(f);const p=new re;p.position.set(.32,2.4,11.6),p.rotation.z=-.35;const g=new re;for(let A=0;A<4;A++){const F=new et(new jt(.05,1.55,.22),e);F.position.y=.78;const C=new re;C.rotation.x=A/4*Math.PI*2,C.add(F),g.add(C)}p.add(g);const _=new et(new Ti(1.6,24),new un({color:2236962,transparent:!0,opacity:0,side:hn,depthWrite:!1}));_.rotation.y=Math.PI/2,p.add(_),s.add(p);const m=new et(new ve(.16,.2,.9,10),i);m.position.set(0,2.45,.2),s.add(m);const d=new re;d.position.set(0,2.95,.2);const w=new et(new ve(.42,.42,.3,12),i);d.add(w);const M=[];for(let A=0;A<4;A++){const F=new re;F.rotation.y=A/4*Math.PI*2;const C=new et(new jt(.53,.07,7.8),e);C.position.z=4.25,F.add(C);const U=new et(new jt(.54,.075,.4),Ce(14205498,.5,.2));U.position.z=8,F.add(U),d.add(F),M.push(F)}s.add(d);const v=new et(new Ti(8.18,48),new un({color:1842714,transparent:!0,opacity:0,side:hn,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.set(0,2.97,.2),s.add(v);const D=i;for(const A of[-1,1]){const F=new et(new ve(.08,.08,1.4,6),D);F.position.set(A*1.45,-.85,-1.6),F.rotation.z=A*.5,s.add(F);const C=Sr(.4,.25,r);C.position.set(A*1.75,-1.55,-1.6),s.add(C)}const E=Sr(.22,.14,r);E.position.set(0,-.9,9.8),s.add(E);const R=new et(new ve(.05,.05,1,6),D);R.position.set(0,-.3,9.8),s.add(R);const I=tc(s,1.3,1,1.4,11.9,!1,new L(0,1.9,2.6));Ql(s),v.castShadow=!1,_.castShadow=!1;let b=0,x=0;return{mesh:s,cockpitHide:[l],update(A,F,C){const U=F.rotorRPM??1;b+=A*U*4.3*Math.PI*2,x+=A*U*19.8*Math.PI*2,d.rotation.y=b,g.rotation.x=x;const $=(F.collective??.5)*.06;M.forEach(z=>z.children[0].rotation.x=-$),d.rotation.x=F.controls.pitch*-.06,d.rotation.z=F.controls.roll*-.06,v.material.opacity=.18*U,v.rotation.z=d.rotation.z,_.material.opacity=.2*U,M.forEach(z=>z.visible=!0),I(C)}}}function Lu(s){return s==="airliner"?Tv():s==="helicopter"?Ev():wv()}const $e=9.81,ce=Math.PI/180,zi=180/Math.PI,Ji=.514444,ne=Me.clamp;function qe(s,t,e){const n=ne((e-s)/(t-s),0,1);return n*n*(3-2*n)}const En=new L,Wi=new L,Ia=new L,Nn=new L,ca=new L,Uo=new L,Xi=new L,Qn=new L,Du=new L,yh=new L,ha=new Gn,Sh=new Gn,bh=new xn,No=new L;class Av{constructor(){this.base=new L,this.gust=new L,this.turbulence=0,this.t=0,this.storm=!1,this.setDefault()}setDefault(){this.base.set(0,0,18*Ji),this.turbulence=.5,this.storm=!1}setStorm(){this.base.set(15.5,0,9.5),this.turbulence=3.4,this.storm=!0}setCalm(){this.base.set(0,0,0),this.turbulence=0,this.storm=!1}setRough(){this.base.set(4,0,10),this.turbulence=1.4,this.storm=!1}setGusty(){this.setDefault(),this.turbulence=1.3}update(t){this.t+=t;const e=this.t,n=this.turbulence;this.gust.set(n*(Math.sin(e*.83)*.55+Math.sin(e*2.31+1.3)*.3+Math.sin(e*6.1+.7)*.15),n*.45*(Math.sin(e*1.17+2.1)*.6+Math.sin(e*3.9+.4)*.4),n*(Math.sin(e*.67+4)*.55+Math.sin(e*2.73+2.2)*.3+Math.sin(e*5.3)*.15))}at(t,e){const n=Math.max(.5,t.y),i=ne(Math.log(n/.05)/Math.log(120/.05),.45,1.15);return e.copy(this.base).multiplyScalar(i).add(this.gust),e}describe(){const t=(Math.atan2(-this.base.x,this.base.z)*zi+360)%360;return{fromDeg:Math.round(t)%360,kts:Math.round(this.base.length()/Ji)}}}class Iu{constructor(t){this.spec=t,this.position=new L,this.velocity=new L,this.quaternion=new Gn,this.angVel=new L,this.accel=new L,this.velBody=new L,this.resetCommon()}resetCommon(){this.velocity.set(0,0,0),this.angVel.set(0,0,0),this.accel.set(0,$e,0),this.onGround=!1,this.surface={h:0,type:"sea"},this.crashed=!1,this.crashReason="",this.stopped=!1,this.touchdown=null,this.damage=[],this.time=0,this.ias=0,this.tas=0,this.gs=0,this.mach=0,this.alpha=0,this.beta=0,this.gLoad=1,this.vs=0,this.radarAlt=0,this.pitch=0,this.bank=0,this.heading=0,this.fpa=0,this.track=0,this.warnings={}}setAttitude(t,e=0,n=0){bh.set(e*ce,-t*ce,-n*ce,"YXZ"),this.quaternion.setFromEuler(bh)}axes(){En.set(0,0,-1).applyQuaternion(this.quaternion),Wi.set(0,1,0).applyQuaternion(this.quaternion),Ia.set(1,0,0).applyQuaternion(this.quaternion)}integrateRotation(t){const e=this.angVel,n=e.length()*t;n>1e-9&&(Qn.copy(e).normalize(),Sh.setFromAxisAngle(Qn,n),this.quaternion.multiply(Sh).normalize())}computeAttitude(){this.axes(),this.pitch=Math.asin(ne(En.y,-1,1))*zi,this.heading=(Math.atan2(En.x,-En.z)*zi+360)%360,this.bank=Math.atan2(-Ia.y,Wi.y)*zi}computeAirData(t){t.at(this.position,yh),Nn.copy(this.velocity).sub(yh);const e=Nn.length();this.tas=e;const n=Pu(this.position.y);return this.rho=n,this.qbar=.5*n*e*e,this.ias=e*Math.sqrt(n/1.225),this.mach=e/uv(this.position.y),ha.copy(this.quaternion).invert(),ca.copy(Nn).applyQuaternion(ha),e>2?(this.alpha=Math.atan2(-ca.y,-ca.z),this.beta=Math.asin(ne(ca.x/e,-1,1))):(this.alpha=0,this.beta=0),e}computeDerived(){this.computeAttitude();const t=this.velocity,e=Math.hypot(t.x,t.z);this.gs=e,this.vs=t.y;const n=t.length();this.fpa=n>1?Math.asin(ne(t.y/n,-1,1))*zi:this.pitch,this.track=e>1?(Math.atan2(t.x,-t.z)*zi+360)%360:this.heading,ha.copy(this.quaternion).invert(),this.velBody.copy(t).applyQuaternion(ha),this.axes(),this.gLoad=this.accel.dot(Wi)/$e;const i=ri(this.position.x,this.position.z);this.surface=i,this.radarAlt=Math.max(0,this.position.y-this.spec.gearHeight-i.h)}getKnots(){return this.ias/Ji}getGroundKnots(){return this.gs/Ji}getAltitudeFeet(){return Math.max(0,(this.position.y-this.spec.gearHeight)*3.28084)}getRadarAltFeet(){return this.radarAlt*3.28084}getVsFpm(){return this.vs*196.85}getHeadingDeg(){return this.heading}crash(t){this.crashed||(this.crashed=!0,this.crashReason=t)}checkObstacles(){const t=Ul(this.position,this.spec.kind==="helicopter"?2:2.5,1);return t?(this.crash(`撞擊${t.name}`),!0):!1}}class Rv extends Iu{constructor(t){super(t),this.kind="fixedwing";const e=t.flaps[t.flaps.length-1];this.flapDragRatio=e.dCD/e.dCL,this.liftForce=0,this.reset()}reset(){this.resetCommon();const t=this.spec;this.throttle=0,this.engineN=t.idleN,this.abLevel=0,this.thrust=0,this.gearDown=!0,this.gearPos=1,this.flapIndex=0,this.flapPos=0,this.speedbrake=!1,this.spoilerPos=0,this.brakes=!1,this.parkingBrake=!1,this.reverser=!1,this.hookDown=!1,this.catapult="none",this.launchTimer=99,this.arrested=!1,this.arrestWire=0,this.arrestDecel=0,this.bolter=!1,this.prevHookZ=null,this.stallBuffet=0,this.stalled=!1}spawnOnGround({x:t,z:e,heading:n=0,flapIndex:i=0,catapult:r=!1,parkingBrake:a=!1}){this.reset();const o=ri(t,e);this.position.set(t,o.h+this.spec.gearHeight,e),this.setAttitude(n,0,0),this.onGround=!0,this.surface=o,this.flapIndex=i,this.flapPos=this.spec.flaps[i].dCL,this.parkingBrake=a,r&&(this.catapult="hooked",this.flapIndex=1,this.flapPos=this.spec.flaps[1].dCL),this.computeDerived()}spawnTrimmed({x:t,y:e,z:n,heading:i=0,kts:r,gammaDeg:a=0,gear:o=!0,flapIndex:c=0,hook:l=!1,wind:h}){this.reset();const u=this.spec;this.gearDown=o,this.gearPos=o?1:0,this.flapIndex=c,this.flapPos=u.flaps[c].dCL,this.hookDown=l,this.position.set(t,e,n);const f=r*Ji,p=Pu(e),g=.5*p*f*f*u.wingArea,_=u.mass*$e,m=a*ce,d=u.flaps[c],w=_*Math.cos(m)/g,M=(w-u.CL0-d.dCL)/u.CLa,D=(u.CD0+d.dCD+(o?u.gearCD:0)+u.k*w*w)*g+_*Math.sin(m);this.setAttitude(i,(M+m)*zi,0);const E=i*ce,R=new L(Math.sin(E)*Math.cos(m),Math.sin(m),-Math.cos(E)*Math.cos(m)).multiplyScalar(f),I=h?h.at(this.position,new L):new L;this.velocity.copy(R).add(I);const b=Math.pow(p/1.225,.7),x=ne(D/(u.thrustDry*b*(1-.12*(f/340))),.02,1),A=Math.pow(ne((x-.05)/.95,0,1),1/1.6);this.engineN=u.idleN+(1-u.idleN)*A,this.throttle=u.hasAB?A*u.abDetent:A,this.onGround=!1,this.computeDerived()}toggleGear(){return this.onGround?!1:(this.gearDown=!this.gearDown,!0)}flapsDown(){this.flapIndex<this.spec.flaps.length-1&&this.flapIndex++}flapsUp(){this.flapIndex>0&&this.flapIndex--}toggleHook(){return this.spec.hook?(this.hookDown=!this.hookDown,!0):!1}toggleReverser(){return!this.spec.reverser||!this.onGround||!this.reverser&&this.throttle>.08?!1:(this.reverser=!this.reverser,this.reverser&&(this.throttle=0),!0)}launchCatapult(){return this.catapult!=="hooked"||this.engineN<.93?!1:(this.catapult="stroke",this.parkingBrake=!1,!0)}get flapName(){return this.spec.flaps[this.flapIndex].name}get gearLocked(){return this.gearDown&&this.gearPos>.98}get gearInTransit(){return this.gearPos>.02&&this.gearPos<.98}liftCoefficient(t){const e=this.spec,n=e.flaps[this.flapIndex],i=this.flapPos,r=e.alphaStall+n.dAlpha,a=e.alphaStallNeg,o=1.05*Math.sin(2*t),c=e.CL0+i-this.spoilerPos*e.spoilerCL;if(t>r){const h=(c+e.CLa*r)*(1-.32*qe(0,5*ce,t-r));return Me.lerp(h,o,qe(r+6*ce,r+28*ce,t))}if(t<a){const h=(c+e.CLa*a)*(1-.3*qe(0,5*ce,a-t));return Me.lerp(h,o,qe(-a+6*ce,-a+28*ce,-t))}return c+e.CLa*t}update(t,e,n){const i=this.spec;if(this.time+=t,this.crashed)return;if(this.stopped&&this.arrested){this.velocity.set(0,0,0);return}const r=this.gearDown?1:0;this.gearPos+=ne(r-this.gearPos,-t/4.5,t/4.5);const a=i.flaps[this.flapIndex].dCL;this.flapPos+=ne(a-this.flapPos,-t*.12,t*.12),e.throttleDelta&&(this.throttle=ne(this.throttle+e.throttleDelta*t*.45,0,1),this.reverser&&this.throttle>0),e.throttleAbs!==void 0&&e.throttleAbs!==null&&(this.throttle=ne(e.throttleAbs,0,1));const o=i.hasAB?Math.min(1,this.throttle/i.abDetent):this.throttle,c=i.idleN+(1-i.idleN)*o;let l=c>this.engineN?i.spoolUp:i.spoolDown;this.engineN<.55&&c>this.engineN&&(l*=1.8),this.engineN+=(c-this.engineN)*Math.min(1,t/l);const u=i.hasAB&&this.throttle>i.abDetent&&this.engineN>.97?(this.throttle-i.abDetent)/(1-i.abDetent)*.7+.3:0;this.abLevel+=ne(u-this.abLevel,-t*3,t*1.6);const f=this.computeAirData(n.wind),p=this.rho,g=this.qbar,_=this.alpha,m=this.beta;this.axes();const d=i.flaps[this.flapIndex],w=this.surface.h,M=Math.max(0,this.position.y-i.gearHeight-w),v=ne(1-M/i.span,0,1),E=i.spoilerCL>0&&this.onGround&&this.throttle<.1&&this.gs>15?1:this.speedbrake?.5:0;this.spoilerPos+=ne(E-this.spoilerPos,-t*2,t*2);let R=this.liftCoefficient(_)*(1+.12*v*v);const I=i.alphaStall+d.dAlpha,b=qe(I-2*ce,I+12*ce,Math.abs(_)),x=i.k*(1-.45*v*v),A=ne(R,-2.5,2.5);let F=i.CD0+this.flapPos*this.flapDragRatio+this.gearPos*i.gearCD+(this.speedbrake?i.speedbrakeCD:0)+this.spoilerPos*.04+x*A*A+1.25*Math.pow(Math.sin(Math.abs(_)),2)*b+i.waveDrag*qe(i.waveMach,i.waveMach+.17,this.mach);F+=.4*m*m,Xi.set(0,-i.mass*$e,0);const C=Du.set(0,0,0);if(f>.5){Uo.copy(Nn).divideScalar(f);const nt=Qn.crossVectors(Ia,Uo);nt.lengthSq()>1e-6&&(nt.normalize(),C.addScaledVector(nt,g*i.wingArea*R),this.liftForce=g*i.wingArea*R),C.addScaledVector(Uo,-g*i.wingArea*F),C.addScaledVector(Ia,-g*i.wingArea*i.sideForce*m)}const U=ne((this.engineN-i.idleN)/(1-i.idleN),0,1),$=Math.pow(p/1.225,.7),z=1-.12*Math.min(this.mach,1.6)+(i.hasAB?.18*qe(.6,1.4,this.mach):0);let q=(.05+.95*Math.pow(U,1.6))*i.thrustDry;if(q+=this.abLevel*(i.thrustAB-i.thrustDry),q*=$*z,this.reverser&&(q=-.42*q*qe(.1,.9,U+.1)),this.thrust=q,C.addScaledVector(En,q),this.catapult==="hooked"?(this.velocity.set(0,0,0),C.set(0,i.mass*$e,0)):this.catapult==="stroke"&&(C.addScaledVector(En,i.mass*17.5),this.position.z<=It.bowZ+1&&(this.catapult="none",this.launchTimer=0)),this.launchTimer+=t,this.onGround&&this.catapult!=="hooked"){const nt=Xi.y+C.y,dt=Math.max(0,-nt);C.y+=dt;const _t=En.x,K=En.z,ot=Math.hypot(_t,K)||1,V=_t/ot,J=K/ot,ut=this.velocity.x*V+this.velocity.z*J,X=this.velocity.x*-J+this.velocity.z*V,j=this.brakes||this.parkingBrake,pt=j?i.brakeMu:.02;if(Math.abs(ut)<.4&&(j||Math.abs(q)<pt*dt*1.2))this.velocity.x-=V*ut,this.velocity.z-=J*ut;else{const Et=-Math.sign(ut)*pt*dt;C.x+=V*Et,C.z+=J*Et}const Mt=ne(-X*i.mass*6,-.9*dt-1,.9*dt+1);C.x+=-J*Mt,C.z+=V*Mt,this.arrested&&(Math.max(0,ut)>.3?(C.x+=-V*i.mass*this.arrestDecel,C.z+=-J*i.mass*this.arrestDecel,C.addScaledVector(En,-q)):(this.velocity.set(0,0,0),this.stopped=!0))}if(Xi.add(C),this.accel.copy(C).divideScalar(i.mass),this.updateRotation(t,e,f,_,m,g),this.velocity.addScaledVector(Xi,t/i.mass),this.catapult==="stroke"){const nt=Math.max(0,this.velocity.dot(En));this.velocity.copy(En).multiplyScalar(nt),this.velocity.y=0}const O=this.position.y;this.position.addScaledVector(this.velocity,t),this.integrateRotation(t),this.handleGround(t,O,n),this.crashed||this.checkObstacles(),this.computeDerived(),this.updateWarnings(),!this.crashed&&this.gLoad>i.overG&&this.crash(`超出結構 G 限制（${this.gLoad.toFixed(1)} G）機體解體`)}updateRotation(t,e,n,i,r,a){const o=this.spec,c=this.angVel,l=ne(a/o.qbarFull,0,1),h=ne(a/(o.qbarFull*.35),0,1);this.computeAttitude();const u=this.bank*ce,f=this.pitch*ce,p=Math.max(n,25),g=Math.cos(u),_=Math.abs(u)<75*ce?$e/p*Math.sin(u)*Math.tan(ne(u,-1.2,1.2))*Math.cos(f):0,m=-($e/p)*Math.sin(u)*Math.cos(f);let d;if(e.attitudeMode){let x=ne(e.pitchTargetDeg,-o.attPitchMax,o.attPitchMax)*ce;this.launchTimer<3.5&&(x=Math.max(x,10*ce)),d=2*(x-f)/Math.max(.35,g)+_}else d=e.pitch*o.qMax+_,this.launchTimer<3.5&&Math.abs(e.pitch)<.1&&(d=1.6*(10*ce-f));const w=(o.maxG-g)*$e/p,M=(o.minG-g)*$e/p;d=ne(d,Math.max(-o.qMax,M),Math.min(o.qMax,w)),this.gLoad>o.maxG&&(d-=(this.gLoad-o.maxG)*.25),o.aoaLimit<1.5&&i>o.aoaLimit-3*ce&&(d=Math.min(d,(o.aoaLimit-i)*3));let v=h*o.pitchResp*(d-c.x);const D=o.alphaStall+o.flaps[this.flapIndex].dAlpha;i>D-1*ce&&!this.onGround&&(v-=o.pitchStab*(i-D+1*ce)*6),v-=(1-h)*1.8*i*(this.onGround?0:1),v-=(1-h)*1.2*c.x;let E;if(e.attitudeMode){const x=ne(e.bankTargetDeg,-o.attBankMax,o.attBankMax)*ce;E=ne((o.fbw==="fighter"?3:1.4)*(x-u),-o.pMax,o.pMax)}else if(E=e.roll*o.pMax,o.fbw==="airliner"){const x=Math.abs(e.roll)>.1?67*ce:33*ce;Math.abs(u)>x&&(E=-Math.sign(u)*Math.min(o.pMax,(Math.abs(u)-x)*1.5))}let R=l*o.rollResp*(-E-c.z)+o.dihedral*r*l;R-=(1-l)*1.5*c.z;let I=-o.yawCnb*r*ne(a/o.qbarFull,0,1.5)-o.yawDamp*(c.y-m*l)+o.rMax*o.yawDamp*-e.yaw*l*1.5;const b=e.turbulence||0;if(b>0&&!this.onGround){const x=this.time;v+=b*.05*Math.sin(x*3.7+1.1)*h,R+=b*.16*(Math.sin(x*2.9)+.6*Math.sin(x*7.3+2))*h,I+=b*.03*Math.sin(x*1.9+.5)}if(this.stallBuffet=qe(D-3*ce,D+4*ce,i)*(this.onGround?0:1),this.stallBuffet>0&&(R+=this.stallBuffet*1.4*Math.sin(this.time*23),v+=this.stallBuffet*.5*Math.sin(this.time*17+1),o.fbw==="airliner"&&(R+=this.stallBuffet*.6*Math.sin(this.time*.7))),c.x+=v*t,c.y+=I*t,c.z+=R*t,this.onGround||this.catapult!=="none"){c.z=0;const x=e.attitudeMode?ne(e.bankTargetDeg/Math.max(1,o.attBankMax),-1,1):e.roll,A=ne(e.yaw+x*.8,-1,1),F=this.gs,C=-A*o.steerRate*Math.min(1,F/5)/(1+F/15);if(c.y=this.catapult!=="none"?0:C+c.y*0,this.catapult!=="none"&&(c.x=0),f>.002){const U=ne(this.liftForce/(o.mass*$e),0,1.2);c.x-=(1-Math.min(1,U))*.25*t}}}handleGround(t,e,n){const i=this.spec,r=ri(this.position.x,this.position.z),a=this.gearLocked,o=a?i.gearHeight:this.gearPos>.3?i.gearHeight*.6:i.bellyHeight,c=this.position.y-o;if(c<=r.h){if(!this.onGround&&r.h-c>3.5&&r.type!=="sea"){this.crash(r.type==="deck"?"低於甲板高度撞擊航艦艦尾（Ramp Strike）":"撞擊平台結構");return}if(!this.onGround){const h=Math.max(0,-this.velocity.y);this.computeAttitude();const u=Math.abs(this.bank),f={sink:h,surface:r.type,x:this.position.x,z:this.position.z,pitch:this.pitch,bank:this.bank,kts:this.getKnots(),gsKts:this.gs/Ji,time:this.time,hard:h>i.maxSinkOk,tailStrike:!1};if(r.type==="sea")return this.crash(h>6||this.gs>40?"墜海失事":"迫降海面（Ditching）");if(!a)return this.crash(this.gearInTransit?"起落架未完全放下，著陸時折斷":"未放下起落架，機腹著地");if(h>i.maxSinkCrash)return this.crash(`重落地（下降率 ${h.toFixed(1)} m/s）起落架結構損毀`);if(u>i.bankStrike)return this.crash(`坡度 ${u.toFixed(0)}° 著陸，翼尖 / 引擎觸地`);if(this.pitch>i.tailStrikePitch+4)return this.crash("仰角過大，機尾重擊地面");if(this.pitch<-4&&h>2)return this.crash("機頭先著地，前起落架折斷");if(r.type==="land"&&this.gs>25)return this.crash("跑道外著陸，衝入草地");if(r.type==="platform"||r.type==="pad")return this.crash("固定翼飛機無法於平台降落");this.pitch>i.tailStrikePitch&&(f.tailStrike=!0,this.damage.push("TAIL STRIKE")),f.hard&&this.damage.push("HARD LANDING"),(!this.touchdown||this.touchdown.liftedOff)&&(this.touchdown=f),this.onGround=!0}this.position.y=r.h+o,this.velocity.y<0&&(this.velocity.y=0),this.computeAttitude();let l=this.pitch;l<0&&(l=0,this.angVel.x<0&&(this.angVel.x=0)),l>i.tailStrikePitch+1&&(l=i.tailStrikePitch+1,this.angVel.x>0&&(this.angVel.x=0)),this.setAttitude(this.heading,l,0)}else this.onGround&&c>r.h+.25&&(this.onGround=!1,this.touchdown&&(this.touchdown.liftedOff=!0),this.launchTimer>5&&this.arrested===!1&&r.type==="sea"&&this.surfacePrevType==="deck"&&(this.bolter=!0));if(this.surfacePrevType=r.type,i.hook&&this.hookDown&&!this.arrested&&n.allowArrest){No.set(0,-o+.3,6.6).applyQuaternion(this.quaternion).add(this.position);const l=this.position.y-o<It.deckY+1.2&&Math.abs(this.position.x)<22;if(this.prevHookZ!==null&&l&&this.velocity.z<0)for(let h=0;h<It.wires.length;h++){const u=It.wires[h];if(this.prevHookZ>u&&No.z<=u){this.arrested=!0,this.arrestWire=h+1;const f=Math.max(10,this.gs);this.arrestDecel=f*f/184,this.throttle=Math.min(this.throttle,i.abDetent-.01);break}}this.prevHookZ=No.z}else this.prevHookZ=null;this.arrested||(this.stopped=!!(this.onGround&&this.touchdown&&this.gs<1.5&&this.throttle<.15))}updateWarnings(){const t=this.spec,e=this.warnings,n=this.getKnots(),i=!this.onGround&&this.catapult==="none",r=t.alphaStall+t.flaps[this.flapIndex].dAlpha,a=this.radarAlt,o=this.vs,c=this.gearLocked&&(this.flapIndex>=1||t.fbw==="fighter");e.stall=i&&n>30&&(t.fbw==="fighter"?this.alpha>t.aoaLimit-1*ce:this.alpha>r-2*ce),this.stalled=i&&this.alpha>r,e.overspeed=t.fbw==="airliner"?n>350||this.mach>.82:n>740,e.flapOverspeed=i&&n>t.flaps[this.flapIndex].maxKts+5,e.gearOverspeed=i&&this.gearPos>.05&&n>t.gearMaxKts+10,e.overG=this.gLoad>t.maxG+.4||this.gLoad<t.minG-.4,e.sinkRate=i&&a<750&&-o>6+a*.035;let l=!1;if(i&&!c&&this.velocity.lengthSq()>100)for(let h=2;h<=8;h+=2){const u=this.position.x+this.velocity.x*h,f=this.position.z+this.velocity.z*h,p=this.position.y+this.velocity.y*h,g=ri(u,f).h;if(p<g+25){l=!0;break}}e.pullUp=i&&(e.sinkRate&&-o>9+a*.05||l),e.terrain=l,e.tooLowGear=t.fbw==="airliner"&&i&&a<150&&!this.gearDown&&o<-1&&n<190,e.tooLowFlaps=t.fbw==="airliner"&&i&&a<75&&this.gearDown&&this.flapIndex<3&&o<-1&&n<160,e.bankAngle=i&&Math.abs(this.bank)>(t.fbw==="airliner"?35:120),e.altitude=t.fbw==="fighter"&&i&&a<60&&o<-3&&!this.gearDown,e.gearHorn=i&&!this.gearDown&&a<250&&this.throttle<.25&&o<0}}class Cv extends Iu{constructor(t){super(t),this.kind="helicopter",this.reset()}reset(){this.resetCommon(),this.collective=0,this.rotorRPM=1,this.torque=0,this.thrustN=0,this.gearDown=!0,this.altHold=!0,this.altHoldTarget=0,this.hoverHoldMode=!1,this.hoverHold=!1,this.vrs=0,this.etl=0,this.groundEffect=1,this.landedTime=0,this.throttle=0}spawnOnGround({x:t,z:e,heading:n=0}){this.reset();const i=ri(t,e);this.position.set(t,i.h+this.spec.gearHeight,e),this.setAttitude(n,0,0),this.onGround=!0,this.surface=i,this.collective=.15,this.altHoldTarget=i.h,this.computeDerived()}spawnHover({x:t,y:e,z:n,heading:i=0}){this.reset(),this.position.set(t,e,n),this.setAttitude(i,0,0),this.collective=.62,this.onGround=!1,this.altHold=!0,this.hoverHoldMode=!0,this.altHoldTarget=e-this.spec.gearHeight,this.computeDerived()}toggleAltHold(){return this.onGround?!1:(this.altHold?this.hoverHoldMode=!this.hoverHoldMode:(this.altHold=!0,this.altHoldTarget=this.position.y-this.spec.gearHeight,this.hoverHoldMode=!0),!0)}toggleManualCollective(){return this.altHold=!this.altHold,this.altHold?this.altHoldTarget=this.position.y-this.spec.gearHeight:this.hoverHoldMode=!1,!0}toggleGear(){return!1}update(t,e,n){const i=this.spec;if(this.time+=t,this.crashed)return;const r=this.computeAirData(n.wind);this.axes();const a=Nn.dot(Wi),o=Math.hypot(Nn.x,Nn.z),c=ri(this.position.x,this.position.z),l=this.position.y+1.8-c.h,h=ne(1-l/(2*i.rotorRadius),0,1);this.groundEffect=1+.22*Math.pow(h,1.5),this.etl=qe(7,13,o);const u=-a;this.vrs=qe(6.5,10.5,u)*(1-qe(8,13,o))*(this.onGround?0:1);const f=qe(80,100,o),p=this.rho/1.225,g=i.maxThrustRatio*Math.max(.4,p)*this.groundEffect*(1+.13*this.etl)*(1-.38*this.vrs)*(1-.35*f),_=this.position.y-i.gearHeight;if(this.onGround){if(e.throttleDelta>0){const O=this.collective<.42?1.15:.65;this.collective=ne(this.collective+e.throttleDelta*t*O,0,1)}else e.throttleDelta<0&&(this.collective=ne(this.collective+e.throttleDelta*t*.7,0,1));this.altHoldTarget=_}else if(this.altHold){let O;e.throttleDelta!==0?(O=e.throttleDelta*8.5,e.throttleDelta<0&&this.radarAlt<6&&c.type!=="sea"&&(O=Math.max(O,-2.3)),this.altHoldTarget=_+O*.45):O=ne((this.altHoldTarget-_)*1.15,-8.5,8.5);const nt=1/(g*Math.max(.35,Wi.y)),dt=ne(nt+(O-this.vs)*.085,.12,.98);this.collective+=(dt-this.collective)*Math.min(1,t*8)}else e.throttleDelta&&(this.collective=ne(this.collective+e.throttleDelta*t*.45,0,1));this.throttle=this.collective,i.maxThrustRatio*i.mass*$e;const m=this.collective*(i.mass*$e*g);this.thrustN=m,this.torque=ne(this.collective*118*(1-.12*this.etl)*(1+.2*this.vrs),0,140);const d=Du.set(0,0,0);if(d.addScaledVector(Wi,m),d.addScaledVector(Wi,-i.mass*i.vertDamp*a*(1-.5*this.vrs)),r>.1){d.addScaledVector(Nn,-.5*this.rho*i.flatPlate*r);const O=.065*(1-qe(4,18,o));d.x+=-i.mass*O*Nn.x,d.z+=-i.mass*O*Nn.z}if(this.onGround){const O=-i.mass*$e+d.y,nt=Math.max(0,-O);d.y+=nt;const dt=.7,_t=Math.hypot(this.velocity.x,this.velocity.z);if(_t<.5&&nt>.15*i.mass*$e)this.velocity.x=0,this.velocity.z=0;else if(_t>0){const K=Math.min(dt*nt,_t*i.mass/t);d.x-=this.velocity.x/_t*K,d.z-=this.velocity.z/_t*K}}this.accel.copy(d).divideScalar(i.mass),Xi.copy(d),Xi.y-=i.mass*$e,this.computeAttitude();const w=this.bank*ce,M=this.pitch*ce;let v,D;e.attitudeMode?(v=ne(e.pitchTargetDeg,-i.attPitchMax,i.attPitchMax)*ce,D=ne(e.bankTargetDeg,-i.attBankMax,i.attBankMax)*ce):(v=e.pitch*i.attPitchMax*ce,D=e.roll*i.attBankMax*ce);const E=e.attitudeMode?Math.abs(e.pitchTargetDeg)<2&&Math.abs(e.bankTargetDeg)<2:Math.abs(e.pitch)<.03&&Math.abs(e.roll)<.03;if(this.hoverHold=this.hoverHoldMode&&!this.onGround&&E,this.hoverHold){Qn.set(0,0,-1).applyQuaternion(this.quaternion);const O=Math.hypot(Qn.x,Qn.z)||1,nt=Qn.x/O,dt=Qn.z/O,_t=this.velocity.x*nt+this.velocity.z*dt,K=this.velocity.x*-dt+this.velocity.z*nt;v=ne(_t*.115,-.36,.36),D=ne(-K*.115,-.36,.36)}this.onGround&&(v=ne(v,-4*ce,6*ce),D=ne(D,-3*ce,3*ce));const R=i.attResp*(v-M),I=i.attResp*(D-w);let b=-e.yaw*i.pedalYawRate;const x=qe(4,14,o);b+=x*(-($e/Math.max(o,10))*Math.tan(ne(w,-.85,.85))*Math.cos(M));const A=1-Math.min(1,Math.abs(e.yaw)*1.4),F=-1.8*this.beta*qe(8,35,r)*A,C=this.angVel;let U=i.rateResp*(R-C.x),$=i.rateResp*(-I-C.z),z=3.5*(b-C.y)+F;const q=(e.turbulence||0)+this.vrs*4+f*3;if(q>0&&!this.onGround){const O=this.time;U+=q*.12*Math.sin(O*4.3+.3),$+=q*.18*(Math.sin(O*3.1)+.5*Math.sin(O*8.7+1)),z+=q*.05*Math.sin(O*2.3+2)}if(C.x+=U*t,C.y+=z*t,C.z+=$*t,this.onGround&&(C.x*=.5,C.z*=.5),this.velocity.addScaledVector(Xi,t/i.mass),this.position.addScaledVector(this.velocity,t),this.integrateRotation(t),this.handleGround(t),!this.crashed){const O=Ul(this.position,2,1)||Ul(Qn.copy(this.position).setY(this.position.y+1.8),i.rotorRadius*.7,.4);O&&this.crash(`旋翼 / 機身撞擊${O.name}`)}this.computeDerived(),this.updateWarnings()}handleGround(t){const e=this.spec,n=ri(this.position.x,this.position.z),i=this.position.y-e.gearHeight;if(i<=n.h){if(!this.onGround&&n.h-i>2.5&&n.type!=="sea"){this.crash(n.type==="deck"?"撞擊航艦側舷":"撞擊平台結構");return}if(!this.onGround){const o=Math.max(0,-this.velocity.y);this.computeAttitude();const c=Math.hypot(this.velocity.x,this.velocity.z);if(n.type==="sea")return this.crash("落海（Ditching）");if(o>e.maxSinkCrash)return this.crash(`重落地（下降率 ${o.toFixed(1)} m/s）`);if(Math.abs(this.bank)>e.bankStrike)return this.crash(`坡度 ${Math.abs(this.bank).toFixed(0)}° 著地，發生動態翻滾`);if(Math.abs(this.pitch)>14)return this.crash("俯仰角過大，尾桁 / 機鼻觸地");if(c>13)return this.crash(`著地時水平速度過大（${(c/Ji).toFixed(0)} kts）`);this.touchdown={sink:o,surface:n.type,x:this.position.x,z:this.position.z,hv:c,time:this.time,hard:o>e.maxSinkOk},this.touchdown.hard&&this.damage.push("HARD LANDING"),this.onGround=!0,this.hoverHoldMode=!1,this.hoverHold=!1,this.collective=Math.min(this.collective,.22),this.landedTime=0}this.position.y=n.h+e.gearHeight,this.velocity.y<0&&(this.velocity.y=0),this.computeAttitude();const r=this.pitch*.85,a=this.bank*.85;this.setAttitude(this.heading,Math.abs(r)<.05?0:r,Math.abs(a)<.05?0:a)}else this.onGround&&i>n.h+.2&&(this.onGround=!1);this.onGround&&(this.landedTime+=t),this.stopped=this.onGround&&this.collective<.35&&this.gs<.5}updateWarnings(){const t=this.warnings,e=!this.onGround;t.vrs=this.vrs>.35,t.overtorque=this.torque>105,t.overspeed=this.getKnots()>this.spec.vneKts,t.lowAlt=e&&this.radarAlt<12&&this.vs<-2.5,t.pullUp=e&&this.radarAlt<40&&this.vs<-7,t.sinkRate=t.pullUp,t.bankAngle=e&&Math.abs(this.bank)>45,t.stall=!1}}function Uu(s){return s.kind==="helicopter"?new Cv(s):new Rv(s)}const wh=Math.PI/180,Pv=.514444,Pe={MENU:"MENU",ACTIVE:"ACTIVE",COMPLETE:"COMPLETE",CRASHED:"CRASHED"},Lv=[["S1",0,140,-900,56,"S1-1"],["S1",260,200,-1600,56,"S1-2"],["S1",760,240,-2050,56,"S1-3"],["S1",1380,200,-2250,56,"S1-4"],["S2",1720,130,-2750,52,"S2-1"],["S2",1680,105,-3350,50,"S2-2"],["S2",1760,115,-3950,50,"S2-3"],["S2",1580,150,-4550,54,"S2-4"],["S3",920,260,-4200,62,"S3-1"],["S3",1400,320,-1500,62,"S3-2"],["S3",1250,260,1900,64,"S3-3"],["S3",520,210,3100,66,"BASE"],["S3",0,175,2450,70,"FINAL",[0,0,-1]]],Dv=[[st.x,305,-4e3,450,140,"UPWIND"],[-1800,457,-4700,500,150,"XWIND"],[-1400,457,-2e3,500,150,"DNWND"],[-1400,457,2600,500,150,"ABEAM"],[-2300,380,6e3,500,150,"BASE"],[st.x,334,6900,450,140,"FINAL"]],Nu={S1:"STAGE 1：雲海穿環",S2:"STAGE 2：峽谷低空突防",S3:"STAGE 3：風暴側風返航"};function Iv(s,t,e){const n=[];if(s==="fighter"){if((t==="campaign"||t==="free")&&n.push({type:"takeoff",label:"PHASE 0：航艦彈射起飛",oled:"LAUNCH",minAlt:45,score:500}),t==="campaign"){let i=new L(0,60,-200);for(const r of Lv){const a=new L(r[1],r[2],r[3]),o=r[6]?new L(...r[6]):a.clone().sub(i).normalize();n.push({type:"gate",stage:r[0],label:Nu[r[0]],oled:r[0]==="S3"?"STORM":r[0]==="S2"?"STG2":"STG1",pos:a,radius:r[4],name:r[5],normal:o,score:400}),i=a}}(t==="campaign"||t==="carrier")&&n.push({type:"trap",label:"FINAL：航艦攔截索著艦",oled:"LAND",score:2500}),t==="free"&&n.push({type:"free",label:"FREE FLIGHT 自由飛行",oled:"FREE"})}else if(s==="airliner"){if((t==="pattern"||t==="free")&&n.push({type:"takeoff",label:"TAKEOFF：跑道 36 起飛",oled:"T/O",minAlt:120,score:500}),t==="pattern")for(const i of Dv)n.push({type:"fix",label:"起落航線 TRAFFIC PATTERN",oled:"PTRN",pos:new L(i[0],i[1],i[2]),radius:i[3],altTol:i[4],name:i[5],score:300});(t==="pattern"||t==="approach")&&n.push({type:"runway",label:"ILS 進場：跑道 36 落地",oled:"ILS36",score:3e3}),t==="free"&&n.push({type:"free",label:"FREE FLIGHT 自由飛行",oled:"FREE"})}else t!=="hover"&&n.push({type:"takeoff",label:"LIFT-OFF：航艦甲板起飛",oled:"LIFT",minAlt:8,score:300}),t==="rescue"&&(n.push({type:"pad",label:"前往鑽油平台直昇機坪",oled:"XFER",target:"platform",score:1500}),n.push({type:"board",label:"人員登機中",oled:"BOARD",time:8,score:500}),e&&n.push({type:"wait",label:"最後一個人",oled:"WAIT",time:10,score:0}),n.push({type:"takeoff",label:"LIFT-OFF：平台起飛",oled:"LIFT",minAlt:8,score:200}),n.push({type:"pad",label:"返航降落航艦",oled:"RTB",target:"carrier",score:1800})),t==="hover"&&(n.push({type:"takeoff",label:"LIFT-OFF：航艦甲板起飛",oled:"LIFT",minAlt:6,score:300}),n.push({type:"hover",label:"懸停特訓：保持於標示框內 15 秒",oled:"HOVER",pos:new L(-85,10,40),time:15,score:2e3}),n.push({type:"pad",label:"降回航艦甲板",oled:"RTB",target:"carrier",score:1500})),t==="free"&&n.push({type:"free",label:"FREE FLIGHT 自由飛行",oled:"FREE"});return n}class Uv{constructor(t){this.scene=t,this.phase=Pe.MENU,this.steps=[],this.idx=0,this.score=0,this.maxScore=1,this.elapsedTime=0,this.bannerText="",this.bannerTimer=0,this.gatesCleared=0,this.gatesMissed=0,this.gateCount=0,this.log=[],this.landing=null,this.prevPos=new L,this.stepTimer=0,this.gateGroup=new re,t.add(this.gateGroup),this.hoverBox=new et(new jt(12,6,12),new un({color:6160266,wireframe:!0,transparent:!0,opacity:.7})),this.hoverBox.visible=!1,t.add(this.hoverBox),this.padRing=new et(new yr(10,.35,8,40),new un({color:6160266,transparent:!0,opacity:.8})),this.padRing.rotation.x=Math.PI/2,this.padRing.visible=!1,t.add(this.padRing)}get current(){return this.steps[this.idx]||null}start(t,e,n,i){this.typeId=t,this.mode=e,this.steps=Iv(t,e,this.story),this.saved=this.story&&t==="helicopter"?0:12,this.idx=0,this.score=0,this.maxScore=this.steps.reduce((r,a)=>r+(a.score||0),0)||1,this.elapsedTime=0,this.gatesCleared=0,this.gatesMissed=0,this.gateCount=this.steps.filter(r=>r.type==="gate").length,this.log=[],this.landing=null,this.stepTimer=0,this.bolters=0,this.phase=Pe.ACTIVE,this.clearGates(),this.easy?i.setCalm():i.setDefault(),this.easy&&this.steps.forEach(r=>{r.type==="gate"&&(r.radius*=1.6)}),t==="fighter"?e==="carrier"?n.spawnTrimmed({x:0,y:It.deckY+2.6+2600*Math.tan(It.glideSlope*wh),z:It.aimZ+2600,heading:0,kts:140,gammaDeg:-3,gear:!0,flapIndex:2,hook:!0,wind:i}):n.spawnOnGround({x:0,z:It.catStartZ,heading:0,catapult:!0}):t==="airliner"?e==="approach"?n.spawnTrimmed({x:st.x+(this.easy?320:0),y:st.elev+3.45+(6e3+st.aimDist)*Math.tan(st.glideSlope*wh),z:st.thr36Z+6e3,heading:0,kts:140,gammaDeg:-2.6,gear:!0,flapIndex:5,wind:i}):n.spawnOnGround({x:st.x,z:st.thr36Z-40,heading:0,flapIndex:2}):n.spawnOnGround({x:It.heloSpot.x,z:It.heloSpot.z,heading:0}),this.buildGates(),this.prevPos.copy(n.position),this.onStepEnter()}clearGates(){for(;this.gateGroup.children.length;)this.gateGroup.remove(this.gateGroup.children[0]);this.hoverBox.visible=!1,this.padRing.visible=!1}buildGates(){this.steps.forEach(t=>{if(t.type!=="gate")return;const e=new et(new yr(t.radius,1.6,10,48),new un({color:3718648,transparent:!0,opacity:.85}));e.position.copy(t.pos),e.lookAt(t.pos.clone().sub(t.normal)),e.visible=!1,this.gateGroup.add(e),t.mesh=e}),this.refreshGateVisibility()}refreshGateVisibility(){let t=0;this.steps.forEach((e,n)=>{if(!e.mesh)return;const i=n>=this.idx&&t<2;e.mesh.visible=i&&!e.done,e.mesh.visible&&(e.mesh.material.color.setHex(t===0?3718648:16498468),e.mesh.material.opacity=t===0?.9:.35,t++)})}showBanner(t,e=4.5){this.bannerText=t,this.bannerTimer=e}onStepEnter(){const t=this.current;if(!t)return;this.stepTimer=0,this.hoverBox.visible=t.type==="hover",t.type==="hover"&&this.hoverBox.position.copy(t.pos),this.padRing.visible=t.type==="pad",t.type==="pad"&&(t.target==="platform"?(this.padRing.position.set(vt.pad.x,vt.deckY+.4,vt.pad.z),this.padRing.scale.set(vt.pad.r/10,vt.pad.r/10,1)):(this.padRing.position.set(It.heloSpot.x,It.deckY+.4,It.heloSpot.z),this.padRing.scale.set(1.2,1.2,1)));const e={takeoff:this.typeId==="fighter"?"PHASE 0 // 油門推至軍用推力以上，按空白鍵（或 ESP32 按鍵）彈射":this.typeId==="airliner"?"TAKEOFF // 油門全推，145 KTS 抬輪（↓），正爬升後收起落架（G）":"LIFT-OFF // 按住 W 拉起離地，放開自動穩高",trap:"FINAL APPROACH // 起落架 + 尾鉤放下，保持 AoA 8.1°、跟住肉球，觸地瞬間全推力",runway:"ILS APPROACH // FULL 襟翼、起落架放下，Vref 134 KTS，沿 PAPI 兩紅兩白下滑",hover:"HOVER // 於綠色框內懸停：高度 7–13 m、水平偏移 < 6 m",board:"直昇機坪停妥，人員登機中，請保持集體桿放低",wait:"周坤還沒上機。要等，保持不動 10 秒；要走，按住 W 起飛",free:"自由飛行 // 無任務限制"};if(t.type==="gate"&&(this.idx===0||this.steps[this.idx-1].stage!==t.stage)){const n=t.stage==="S2"?" — 注意兩側岩壁":t.stage==="S3"?" — 強烈側風與亂流，注意修正偏流":"";this.showBanner(`${Nu[t.stage]}${n}`)}else t.type==="fix"&&this.idx>0&&this.steps[this.idx-1].type!=="fix"?this.showBanner("TRAFFIC PATTERN // 右側起落航線：依序通過 UPWIND → XWIND → DNWND → BASE → FINAL，高度 1500 ft"):t.type==="pad"?this.showBanner(t.target==="platform"?"TRANSIT // 飛往東南方鑽油平台，降落於綠色圓圈內":"RTB // 返航，降落於航艦 H 標記"):e[t.type]&&this.showBanner(e[t.type],t.type==="wait"?10:4.5)}advance(t,e="stage"){const n=this.current;if(n&&(n.done=!0),this.idx++,this.refreshGateVisibility(),this.idx>=this.steps.length){this.phase=Pe.COMPLETE,this.clearGates(),t==null||t("complete");return}t==null||t(e),this.onStepEnter()}isStormActive(){const t=this.current;return!t||this.phase!==Pe.ACTIVE?!1:t.stage==="S3"?!0:this.typeId==="fighter"&&this.mode==="campaign"&&t.type==="trap"}getWeather(){return this.isStormActive()?"storm":!this.story||this.phase!==Pe.ACTIVE?"clear":this.typeId==="helicopter"?this.saved===12?"rough":this.story.recon==="poor"?"gusty":"clear":this.typeId==="airliner"&&this.story.saved===12?"rough":"clear"}get wantsCarrierApproach(){const t=this.current;return this.typeId==="fighter"&&(!t||t.type==="trap"||t.type==="free"||t.type==="gate"&&t.stage==="S3")}get wantsIls(){return this.typeId==="airliner"}get allowArrest(){return this.typeId==="fighter"}getActiveTarget(){const t=this.current;return!t||this.phase!==Pe.ACTIVE?null:t.type==="gate"||t.type==="fix"||t.type==="hover"?{pos:t.pos,label:t.name||"HOVER"}:t.type==="trap"?{pos:new L(0,It.deckY,It.aimZ),label:"航艦"}:t.type==="runway"?{pos:new L(st.x,st.elev,st.thr36Z),label:"RWY36"}:t.type==="pad"?t.target==="platform"?{pos:new L(vt.pad.x,vt.deckY,vt.pad.z),label:"OIL RIG"}:{pos:new L(It.heloSpot.x,It.deckY,It.heloSpot.z),label:"航艦 H"}:null}getRoute(){return this.steps.map((t,e)=>t.type==="fix"?{x:t.pos.x,z:t.pos.z,label:t.name,active:e===this.idx}:null).filter(Boolean)}getPhaseLabel(){var t;return this.phase===Pe.COMPLETE?"MISSION COMPLETE":this.phase===Pe.CRASHED?"AIRCRAFT LOST":this.phase===Pe.MENU?"待機中 STANDBY":((t=this.current)==null?void 0:t.label)||""}getObjectiveText(){const t=this.current;if(!t||this.phase!==Pe.ACTIVE)return"";switch(t.type){case"takeoff":return this.typeId==="helicopter"?"加集體桿離地，爬升至 30 ft 以上":`起飛並爬升至 ${Math.round(t.minAlt*3.28)} ft 以上`;case"gate":return`依序穿過藍色導航環 ${t.name}（${this.gatesCleared}/${this.gateCount}）`;case"fix":return`飛往航路點 ${t.name}（${Math.round(t.pos.y*3.28)} ft）`;case"trap":return"放下起落架（G）與尾鉤（H），沿 3.5° 下滑道勾掛攔截索";case"runway":return"沿 ILS / PAPI 3° 下滑道落地，落地後煞車（B）/ 反推（T）完全停止";case"pad":return t.target==="platform"?"降落於鑽油平台直昇機坪（綠色圓圈）":"降落於航艦甲板 H 標記";case"board":return`人員登機中…… ${Math.max(0,Math.ceil(t.time-this.stepTimer))} 秒`;case"wait":return`等他？還要 ${Math.max(0,Math.ceil(t.time-this.stepTimer))} 秒。按住 W 就會離開`;case"hover":return`綠色框內懸停 ${Math.min(t.time,this.stepTimer).toFixed(1)} / ${t.time} 秒`;default:return"自由操作，練習特技、轉場與起降"}}getOledCode(){var t;return((t=this.current)==null?void 0:t.oled)||(this.phase===Pe.COMPLETE?"DONE":"READY")}getHint(t){var n,i;if(this.phase!==Pe.ACTIVE)return null;const e=this.current;if(!e)return null;if(t.kind==="fixedwing"){if(t.catapult==="hooked")return t.engineN<.93?"按住 W 將油門推至 MIL（RPM ≥ 93%）":"軍用推力已建立 → 按 [空白鍵] 或 ESP32 按鍵彈射";if(this.typeId==="airliner"&&t.onGround&&!t.touchdown&&t.gs<2&&t.throttle<.5)return"按住 W 推油門至 TOGA，加速至 145 KTS 後按 ↓ 抬輪";if(this.typeId==="airliner"&&t.onGround&&!t.touchdown&&t.getKnots()>140&&t.pitch<3)return"VR！按住 ↓ 抬輪至 10° 仰角";if(!t.onGround&&t.gearDown&&t.vs>3&&t.radarAlt>20&&t.radarAlt<150&&(e.type==="takeoff"||e.type==="fix"||e.type==="gate"))return"正爬升率 → 按 G 收起落架";if(this.typeId==="airliner"&&!t.onGround&&t.flapIndex>0&&t.getKnots()>t.spec.flaps[t.flapIndex].maxKts-10)return`接近襟翼限速 → 按 V 收襟翼（目前 ${t.flapName}）`;if((e.type==="trap"||e.type==="runway")&&!t.onGround){if(!t.gearDown)return"放下起落架（G）";if(e.type==="trap"&&!t.hookDown)return"放下尾鉤（H）";if(e.type==="runway"&&t.flapIndex<5&&t.radarAlt<900)return`放襟翼（F）至 FULL（目前 ${t.flapName}）`}if(e.type==="runway"&&t.onGround&&t.touchdown&&t.gs>3)return"主輪著地 → 油門收慢車（S）、按 T 反推、按住 B 煞車";if(t.bolter)return"BOLTER！全推力重飛，重新進場"}else{if(t.onGround&&e.type==="takeoff"&&t.collective<.45)return"按住 W 提高集體桿（約 55–60% 離地懸停）";const r=this.getActiveTarget(),a=r&&Math.hypot(r.pos.x-t.position.x,r.pos.z-t.position.z)<90;if(e.type==="pad"&&a&&!t.onGround&&t.radarAlt<25)return t.altHold?"在綠色圓圈上方懸停後按空白鍵解除保持，再按 S 緩降":"減速至懸停，緩慢降低集體桿（S）垂直落地";if(e.type==="board"&&t.collective>.35)return"集體桿放低（S），等待人員登機";if(!t.onGround&&!t.altHold&&t.radarAlt<60&&t.gs<8)return"按空白鍵啟用「高度 + 懸停保持」：放開方向鍵後直昇機會自動停住";if((n=t.warnings)!=null&&n.vrs)return"渦環狀態！推 ↑ 前飛脫離，勿再降低集體桿";if((i=t.warnings)!=null&&i.overtorque)return"扭力超限！按 S 降低集體桿"}return null}update(t,e,n){if(this.phase!==Pe.ACTIVE)return;if(this.elapsedTime+=t,this.bannerTimer>0&&(this.bannerTimer-=t),this.stepTimer+=t,this.padRing.visible&&(this.padRing.rotation.z+=t),e.crashed){this.phase=Pe.CRASHED,n==null||n("crash");return}const i=this.current;if(!i)return;const r=e.position;switch(i.type){case"takeoff":!e.onGround&&e.radarAlt>i.minAlt&&(this.score+=i.score,this.advance(n));break;case"gate":{if(i.mesh){const c=1+Math.sin(this.elapsedTime*5)*.03;i.mesh.scale.set(c,c,1)}const a=this.prevPos.clone().sub(i.pos).dot(i.normal),o=r.clone().sub(i.pos).dot(i.normal);if(a<0&&o>=0){const c=a/(a-o),h=this.prevPos.clone().lerp(r,c).distanceTo(i.pos);h<=i.radius?(this.gatesCleared++,this.score+=i.score+Math.round((1-h/i.radius)*100),this.advance(n,"gate")):h<=i.radius*(this.easy?9:4)&&(this.gatesMissed++,this.score-=150,this.showBanner(`MISSED ${i.name}（偏離 ${Math.round(h-i.radius)} m）`,2.5),this.advance(n,"miss"))}break}case"fix":{const a=Math.hypot(r.x-i.pos.x,r.z-i.pos.z),o=Math.abs(r.y-i.pos.y);if(a<i.radius){const c=o<i.altTol;this.score+=c?i.score:Math.round(i.score*.4),c||this.showBanner(`${i.name}：高度偏差 ${Math.round(o*3.28)} ft`,2.5),this.advance(n,"gate")}break}case"trap":e.bolter&&!this.bolterShown&&(this.bolterShown=!0,this.bolters++,this.score-=400,this.showBanner("BOLTER！未勾到攔截索 — 全推力重飛，重新進場",4),n==null||n("bolter")),e.bolter||(this.bolterShown=!1),e.arrested&&e.stopped?(this.gradeTrap(e),this.advance(n,"land")):e.onGround&&e.stopped&&!e.arrested&&e.surface.type==="deck"&&(this.landing={quality:"未勾索停妥",detail:""},this.score+=500,this.advance(n,"land")),e.bolter&&e.radarAlt>60&&(e.bolter=!1);break;case"runway":e.onGround&&e.touchdown&&e.surface.type==="runway"&&e.gs<1.5&&(this.gradeRunway(e),this.advance(n,"land"));break;case"pad":{e.onGround&&e.touchdown&&(i.target==="platform"?e.surface.type==="pad":e.surface.type==="deck"&&Math.hypot(r.x-It.heloSpot.x,r.z-It.heloSpot.z)<25)&&e.collective<.4?(i.settle=(i.settle||0)+t,i.settle>1.5&&(this.gradePad(e,i),this.advance(n,i.target==="carrier"?"land":"stage"))):i.settle=0;break}case"board":if(!e.onGround){this.stepTimer=0,this.showBanner("尚未完成登機！請降回平台",2),this.idx--,this.onStepEnter();break}this.stepTimer>=i.time&&(this.score+=i.score,this.advance(n));break;case"wait":!e.onGround&&e.radarAlt>1.5?(this.saved=11,n==null||n("left"),this.advance(n)):this.stepTimer>=i.time&&(this.saved=12,this.score+=800,n==null||n("saved"),this.advance(n));break;case"hover":{const a=Math.hypot(r.x-i.pos.x,r.z-i.pos.z),o=e.radarAlt,c=!e.onGround&&a<6&&o>7&&o<13&&e.gs<2.5;this.hoverBox.material.color.setHex(c?6160266:16498468),c&&(i.acc=(i.acc||0)+t),this.stepTimer=i.acc||0,(i.acc||0)>=i.time&&(this.score+=i.score,this.hoverBox.visible=!1,this.advance(n));break}}this.prevPos.copy(r)}gradeTrap(t){const e=t.touchdown||{sink:0,x:0},n=t.arrestWire;let i=n===3?"OK":n===2||n===4?"FAIR":"NO GRADE";e.sink>t.spec.maxSinkOk&&(i="NO GRADE");const r={3:2500,2:1800,4:1600,1:1e3}[n]||800,a=Math.abs(e.x);let o=r-Math.round(a*25)-(e.sink>5.5?300:0);this.score+=Math.max(300,o),this.landing={quality:`${n} 號索 ・ LSO 評等「${i}」`,detail:`下降率 ${e.sink.toFixed(1)} m/s（${Math.round(e.sink*196.85)} fpm），中線偏移 ${a.toFixed(1)} m`,short:`${n}-WIRE ${i}`}}gradeRunway(t){const e=t.touchdown,n=st.thr36Z-e.z,i=Math.abs(e.x-st.x),r=e.sink*196.85;let a=r<180?"BUTTER 奶油落地":r<360?"SMOOTH 平順":r<600?"FIRM 偏重":"HARD 重落地",o=1200;n>150&&n<650?o+=800:n>0&&n<1e3&&(o+=300),o+=Math.max(0,500-Math.round(i*40)),o+=r<180?500:r<360?350:r<600?100:-400,e.tailStrike&&(o-=600),this.score+=Math.max(200,o),this.landing={quality:a,detail:`接地點距跑道頭 ${Math.round(n)} m，中線偏移 ${i.toFixed(1)} m，下降率 ${Math.round(r)} fpm${e.tailStrike?"，機尾擦地！":""}`,short:a.split(" ")[0]}}gradePad(t,e){const n=t.touchdown,i=n.sink*196.85,r=n.sink<.8?"SMOOTH":n.sink<1.8?"GOOD":"FIRM",a=Math.round(e.score*(n.sink<.8?1:n.sink<1.8?.8:.55));this.score+=a,this.landing={quality:`${r}（${e.target==="platform"?"平台":"航艦"}）`,detail:`下降率 ${Math.round(i)} fpm，水平速度 ${(n.hv/Pv).toFixed(0)} kts`,short:r},this.log.push(this.landing.quality)}computeGrade(){if(this.phase===Pe.CRASHED)return"F";const t=this.score/this.maxScore;return t>=.9?"S":t>=.75?"A":t>=.55?"B":"C"}}const Jn=180/Math.PI,on=Math.PI/180,Kt='Consolas, "Courier New", monospace',ua=new L;function _i(s,t){const e=Math.abs(Math.round(s)).toString().padStart(t,"0");return s<0?"-"+e:e}function Fo(s){return(s%360+360)%360}function Nv(s){const t=st.thr18Z-300,e=st.thr36Z-st.aimDist,n=s.z-t,i=s.z-e;if(n<50||n>25e3)return null;const r=Math.atan2(s.x-st.x,n)*Jn;if(Math.abs(r)>12)return null;const a=i>30?Math.atan2(s.y-st.elev,i)*Jn-st.glideSlope:null;return{loc:r,gs:a,distNm:i/1852}}class Fv{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.gPeak=1,this.greyout=0,this.flash=0,this.panelMode="compact",this.resize()}cyclePanelMode(){const t=["compact","full","min"];return this.panelMode=t[(t.indexOf(this.panelMode)+1)%t.length],{compact:"儀表：精簡",full:"儀表：完整",min:"儀表：最少（僅數據列）"}[this.panelMode]}resize(){const t=Math.min(window.devicePixelRatio||1,2);this.w=window.innerWidth,this.h=window.innerHeight,this.canvas.width=Math.floor(this.w*t),this.canvas.height=Math.floor(this.h*t),this.ctx.setTransform(t,0,0,t,0,0)}render(t){const e=this.ctx;if(e.clearRect(0,0,this.w,this.h),!t||!t.active)return;const{phys:n,spec:i}=t;this.pxPerDeg=this.h/2/(t.camera.fov/2);const r=n.gLoad,a=i.kind==="helicopter"?4:6.2,o=r>a?Math.min(1,(r-a)/3):r<-2?Math.min(1,(-2-r)/2):0;if(this.greyout+=(o-this.greyout)*Math.min(1,t.dt*(o>this.greyout?.8:1.6)),t.camMode==="cockpit"&&this.drawCockpitFrame(i),i.hudStyle==="fighter"?this.drawFighterHUD(t):i.hudStyle==="airliner"?this.drawAirliner(t):(this.drawHeloHUD(t),this.heloControlCard(t)),this.drawWaypoint(t),this.drawBanner(t),this.drawHints(t),this.drawHardware(t),i.hudStyle!=="airliner"&&this.panelMode!=="min"&&this.drawMiniMap(t),this.greyout>.01){const c=r<0,l=e.createRadialGradient(this.w/2,this.h/2,this.h*(.55-this.greyout*.45),this.w/2,this.h/2,this.h*.85);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,c?`rgba(120,0,0,${this.greyout})`:`rgba(10,10,10,${Math.min(.97,this.greyout*1.05)})`),e.fillStyle=l,e.fillRect(0,0,this.w,this.h)}n.crashed?(this.flash=Math.min(1,this.flash+t.dt*3),e.fillStyle=`rgba(120,10,0,${.35*this.flash})`,e.fillRect(0,0,this.w,this.h)):this.flash=0}drawCockpitFrame(t){const e=this.ctx,n=this.w,i=this.h;e.save(),t.hudStyle==="fighter"?(e.strokeStyle="rgba(25,28,32,0.95)",e.lineWidth=16,e.beginPath(),e.moveTo(n*.18,i),e.quadraticCurveTo(n*.27,i*.25,n*.5,i*.08),e.quadraticCurveTo(n*.73,i*.25,n*.82,i),e.stroke(),e.fillStyle="rgba(18,20,24,0.96)",e.beginPath(),e.moveTo(0,i),e.lineTo(0,i*.86),e.quadraticCurveTo(n*.5,i*.76,n,i*.86),e.lineTo(n,i),e.fill(),e.strokeStyle="rgba(80,110,90,0.35)",e.lineWidth=2,e.strokeRect(n/2-this.pxPerDeg*12.5,i/2-this.pxPerDeg*9,this.pxPerDeg*25,this.pxPerDeg*21)):t.hudStyle==="airliner"?(e.fillStyle="rgba(30,33,38,0.98)",e.beginPath(),e.moveTo(0,i),e.lineTo(0,i*.62),e.lineTo(n*.08,i*.6),e.lineTo(n*.92,i*.6),e.lineTo(n,i*.62),e.lineTo(n,i),e.fill(),e.fillStyle="rgba(38,41,46,0.98)",e.beginPath(),e.moveTo(n*.47,0),e.lineTo(n*.53,0),e.lineTo(n*.515,i*.6),e.lineTo(n*.485,i*.6),e.fill(),e.fillRect(0,0,n,i*.05),e.beginPath(),e.moveTo(0,0),e.lineTo(n*.06,0),e.lineTo(n*.02,i*.62),e.lineTo(0,i*.62),e.fill(),e.beginPath(),e.moveTo(n,0),e.lineTo(n*.94,0),e.lineTo(n*.98,i*.62),e.lineTo(n,i*.62),e.fill()):(e.fillStyle="rgba(28,32,26,0.97)",e.beginPath(),e.moveTo(0,i),e.lineTo(0,i*.74),e.quadraticCurveTo(n*.5,i*.66,n,i*.74),e.lineTo(n,i),e.fill(),e.fillRect(n*.495,0,n*.01,i*.7),e.fillRect(0,0,n,i*.035)),e.restore()}drawFighterHUD(t){const{phys:e,spec:n,mission:i}=t,r=this.ctx,a=this.w/2,o=this.h/2,c=this.pxPerDeg,l="#5dff8a",h=e.warnings;r.save(),r.strokeStyle=l,r.fillStyle=l,r.lineWidth=1.6,r.shadowColor="rgba(60,255,120,0.8)",r.shadowBlur=5,r.font=`bold 15px ${Kt}`;const u=e.velBody,f=u.length();let p=a,g=o;if(f>8&&!e.onGround){const C=Math.atan2(u.x,-u.z)*Jn,U=Math.atan2(u.y,Math.hypot(u.x,u.z))*Jn;p=a+Me.clamp(C,-10,10)*c,g=o-Me.clamp(U,-12,9)*c}e.pitch;const _=e.bank*on;r.save(),r.beginPath(),r.rect(a-c*13,o-c*10,c*26,c*22),r.clip(),r.translate(p,g),r.rotate(-_);const m=e.fpa;for(let C=-90;C<=90;C+=5){const U=(m-C)*c;if(Math.abs(U)>c*14)continue;if(r.lineWidth=C===0?2:1.5,C===0){r.beginPath(),r.moveTo(-c*11,U),r.lineTo(-c*2.2,U),r.moveTo(c*2.2,U),r.lineTo(c*11,U),r.stroke();continue}const $=c*4.2,z=c*1.6;r.setLineDash(C<0?[c*.6,c*.4]:[]);const q=C<0?C/90*c*1.6:0;r.beginPath(),r.moveTo(-$,U+q),r.lineTo(-z,U),r.moveTo(z,U),r.lineTo($,U+q),r.stroke(),r.setLineDash([]);const O=C>0?c*.6:-c*.6;r.beginPath(),r.moveTo(-$,U+q),r.lineTo(-$,U+q+O),r.moveTo($,U+q),r.lineTo($,U+q+O),r.stroke(),r.font=`13px ${Kt}`,r.textAlign="right",r.fillText(Math.abs(C),-$-5,U+q+5),r.textAlign="left",r.fillText(Math.abs(C),$+5,U+q+5)}r.restore(),r.lineWidth=1.8,r.beginPath();const d=c*.9;r.moveTo(a-d*1.6,o),r.lineTo(a-d*.8,o),r.lineTo(a-d*.4,o+d*.6),r.lineTo(a,o),r.lineTo(a+d*.4,o+d*.6),r.lineTo(a+d*.8,o),r.lineTo(a+d*1.6,o),r.stroke();const w=c*.55;if(r.lineWidth=2,r.beginPath(),r.arc(p,g,w,0,Math.PI*2),r.moveTo(p-w,g),r.lineTo(p-w*2.6,g),r.moveTo(p+w,g),r.lineTo(p+w*2.6,g),r.moveTo(p,g-w),r.lineTo(p,g-w*2),r.stroke(),e.gearDown&&!e.onGround){const C=e.alpha*Jn-n.onSpeedAoA,U=g+Me.clamp(C,-3,3)*c*.9,$=p-w*3.4;r.beginPath(),r.moveTo($+6,U-c*1.1),r.lineTo($,U-c*1.1),r.lineTo($,U+c*1.1),r.lineTo($+6,U+c*1.1),r.moveTo($,U),r.lineTo($+8,U),r.stroke();const z=a+c*15,q=o-c*2,O=Math.abs(C)<.6;r.save(),r.shadowBlur=0,r.lineWidth=4,r.strokeStyle=C>.6?"#3cff5a":"rgba(60,255,90,0.15)",r.beginPath(),r.moveTo(z-14,q-26),r.lineTo(z,q-12),r.lineTo(z+14,q-26),r.stroke(),r.strokeStyle=O?"#ffb020":"rgba(255,176,32,0.15)",r.beginPath(),r.arc(z,q,8,0,Math.PI*2),r.stroke(),r.strokeStyle=C<-.6?"#ff3a2a":"rgba(255,58,42,0.15)",r.beginPath(),r.moveTo(z-14,q+26),r.lineTo(z,q+12),r.lineTo(z+14,q+26),r.stroke(),r.restore()}this.headingTape(a,o-c*10.5,c*16,e.heading,l,!0);const M=e.getKnots(),v=a-c*10.5,D=a+c*10.5;r.lineWidth=1.6,r.font=`bold 18px ${Kt}`,r.textAlign="right",r.strokeRect(v-66,o-15,66,30),r.fillText(_i(M,3),v-8,o+7),r.font=`14px ${Kt}`,r.fillText(`M ${e.mach.toFixed(2)}`,v-4,o+36),r.fillText(`G ${e.gLoad.toFixed(1)}`,v-4,o+56),r.fillText(`α ${(e.alpha*Jn).toFixed(1)}`,v-4,o+76),this.gPeak=Math.max(this.gPeak,e.gLoad),r.fillText(`MAX ${this.gPeak.toFixed(1)}`,v-4,o+96);const E=e.getAltitudeFeet();r.textAlign="left",r.font=`bold 18px ${Kt}`,r.strokeRect(D,o-15,78,30);const R=Math.round(E).toLocaleString("en-US");r.fillText(R,D+8,o+7),r.font=`14px ${Kt}`;const I=e.getRadarAltFeet();I<5e3&&r.fillText(`${Math.round(I)}R`,D+6,o+36),r.fillText(`VV ${e.getVsFpm()>=0?"+":""}${Math.round(e.getVsFpm()/10)*10}`,D+6,o+56),this.bankScale(a,o+c*9,c*5,e.bank,l),r.textAlign="left",r.font=`14px ${Kt}`;const b=v-190;let x=o+36;const A=Math.round(e.engineN*100);if(r.fillText(`RPM ${A}% ${e.abLevel>.1?"AB":e.engineN>.97?"MIL":""}`,b,x),x+=18,r.fillText(`THR ${Math.round(e.throttle*100)}`,b,x),x+=18,(e.gearDown||e.gearInTransit)&&(r.fillText(e.gearInTransit?"GEAR ···":"GEAR DN",b,x),x+=18),e.flapIndex>0&&(r.fillText(`FLAP ${e.flapName}`,b,x),x+=18),e.hookDown&&(r.fillText("HOOK",b,x),x+=18),e.speedbrake&&(r.fillText("SPD BRK",b,x),x+=18),e.onGround&&(e.brakes||e.parkingBrake)&&(r.fillText(e.parkingBrake?"PARK BRK":"BRAKES",b,x),x+=18),e.catapult==="hooked"&&r.fillText("CAT HOOKED",b,x),t.lens&&i.wantsCarrierApproach&&!e.onGround){const C=a+c*15,U=o+c*4.5;r.save(),r.shadowBlur=0,r.fillStyle="rgba(0,0,0,0.45)",r.fillRect(C-46,U-50,92,100),r.fillStyle="#3cff5a";for(const z of[-1,1])for(let q=0;q<3;q++)r.fillRect(C+z*(14+q*10)-3,U-2,6,4);const $=U-t.lens.cells*14;r.fillStyle=t.lens.cells<-1.6?"#ff3020":"#ffb020",r.beginPath(),r.arc(C,$,6,0,Math.PI*2),r.fill(),r.fillStyle=l,r.font=`11px ${Kt}`,r.textAlign="center",r.fillText("IFLOLS",C,U+44),t.lens.waveoff&&(r.fillStyle="#ff3020",r.font=`bold 13px ${Kt}`,r.fillText("WAVE OFF",C,U-56)),r.restore()}const F=Math.floor(performance.now()/300)%2===0;r.textAlign="center",h.pullUp?(r.lineWidth=3,r.beginPath(),r.moveTo(a-c*5,o-c*5),r.lineTo(a+c*5,o+c*5),r.moveTo(a+c*5,o-c*5),r.lineTo(a-c*5,o+c*5),r.stroke(),F&&(r.font=`bold 24px ${Kt}`,r.fillText("PULL UP",a,o-c*6))):h.overG&&F?(r.font=`bold 20px ${Kt}`,r.fillText("OVER G",a,o-c*6)):h.stall&&F?(r.font=`bold 20px ${Kt}`,r.fillText("AOA",a,o-c*6)):h.altitude&&F&&(r.font=`bold 20px ${Kt}`,r.fillText("ALTITUDE",a,o-c*6)),(h.gearOverspeed||h.flapOverspeed)&&(r.font=`bold 14px ${Kt}`,r.fillText(h.gearOverspeed?"GEAR SPEED":"FLAP SPEED",a,o+c*7.2)),r.restore()}headingTape(t,e,n,i,r,a){const o=this.ctx;o.save(),o.strokeStyle=r,o.fillStyle=r,o.lineWidth=1.4,o.font=`13px ${Kt}`,o.textAlign="center";const c=n/25;o.beginPath(),o.rect(t-n,e-30,n*2,40),o.clip();for(let l=Math.floor(i/5)*5-30;l<=i+30;l+=5){const h=t+(l-i)*c,u=l%10===0;if(o.beginPath(),o.moveTo(h,e),o.lineTo(h,e-(u?9:5)),o.stroke(),u){const f=Fo(l)/10;o.fillText(a?_i(f,2):_i(Fo(l),3),h,e-13)}}o.restore(),o.save(),o.strokeStyle=r,o.fillStyle=r,o.beginPath(),o.moveTo(t,e+2),o.lineTo(t-6,e+10),o.lineTo(t+6,e+10),o.closePath(),o.stroke(),o.font=`bold 14px ${Kt}`,o.textAlign="center",o.fillText(_i(Fo(i),3),t,e+26),o.restore()}bankScale(t,e,n,i,r){const a=this.ctx;a.save(),a.strokeStyle=r,a.fillStyle=r,a.lineWidth=1.4;for(const l of[-45,-30,-20,-10,0,10,20,30,45]){const h=(90+l)*on,u=l%30===0?9:5;a.beginPath(),a.moveTo(t+Math.cos(h)*n,e+Math.sin(h)*n),a.lineTo(t+Math.cos(h)*(n+u),e+Math.sin(h)*(n+u)),a.stroke()}const c=(90-Me.clamp(i,-60,60))*on;a.beginPath(),a.moveTo(t+Math.cos(c)*(n-2),e+Math.sin(c)*(n-2)),a.lineTo(t+Math.cos(c+.06)*(n-12),e+Math.sin(c+.06)*(n-12)),a.lineTo(t+Math.cos(c-.06)*(n-12),e+Math.sin(c-.06)*(n-12)),a.closePath(),a.fill(),a.restore()}drawAirliner(t){const{phys:e,spec:n}=t,i=this.ctx,r=t.camMode==="cockpit",a=r?"full":this.panelMode,o=Math.min(1,this.w/1500,this.h/820)*1.05;if(a==="min")this.airlinerStrip(t);else{const c=a==="full"?r?o:o*.85:o*.68,l=330*c,h=300*c,u=this.h-h-12,f=12;if(i.save(),i.globalAlpha=r?1:.86,this.pfd(f,u,l,h,c,t),a==="full"){const p=f+l+8;this.nd(p,u,l*.92,h,c,t),this.eicas(p+l*.92+8,u,l*.62,h,c,t)}else this.eicas(f+l+8,u,l*.62,h,c,t);i.restore()}if(this.airlinerWarnings(t),t.camMode==="cockpit"){const c=e.velBody;if(c.length()>10&&!e.onGround){const l=this.pxPerDeg,h=this.w/2+Me.clamp(Math.atan2(c.x,-c.z)*Jn,-8,8)*l,u=this.h/2-Me.clamp(Math.atan2(c.y,Math.hypot(c.x,c.z))*Jn,-8,8)*l;i.save(),i.strokeStyle="rgba(120,255,150,0.85)",i.lineWidth=2,i.beginPath(),i.arc(h,u,7,0,Math.PI*2),i.moveTo(h-7,u),i.lineTo(h-20,u),i.moveTo(h+7,u),i.lineTo(h+20,u),i.moveTo(h,u-7),i.lineTo(h,u-14),i.stroke(),i.setLineDash([8,8]),i.beginPath();const f=this.h/2+(e.pitch+3)*l;i.moveTo(this.w/2-l*6,f),i.lineTo(this.w/2+l*6,f),i.stroke(),i.restore()}}}airlinerStrip(t){const{phys:e}=t,n=this.ctx,i=[["IAS",`${Math.round(e.getKnots())} kt`],["ALT",`${Math.round(e.getAltitudeFeet())} ft`],["V/S",`${Math.round(e.getVsFpm()/10)*10}`],["HDG",`${String(Math.round(e.getHeadingDeg())%360).padStart(3,"0")}`],["N1",`${Math.round(e.engineN*100)}%`],["FLAP",e.flapName],["GEAR",e.gearLocked?"DN":e.gearInTransit?"—":"UP"]];n.save(),n.font=`bold 13px ${Kt}`;let r=12;const a=this.h-40;for(const[o,c]of i){const l=`${o} ${c}`,h=n.measureText(l).width+18;n.fillStyle="rgba(5,10,16,0.7)",n.fillRect(r,a,h,26),n.fillStyle=o==="IAS"||o==="ALT"?"#7ef0ff":"#e6edf3",n.fillText(l,r+9,a+18),r+=h+6}n.restore()}heloControlCard(t){const{phys:e,spec:n}=t;if(this.panelMode==="min")return;const i=this.ctx,r=12,a=276,o=178,c=this.h-o-12;i.save(),i.fillStyle="rgba(5,12,8,0.72)",i.strokeStyle="rgba(125,255,106,0.45)",i.fillRect(r,c,a,o),i.strokeRect(r,c,a,o),i.font='bold 12px "Microsoft JhengHei", sans-serif',i.fillStyle="#b8ffad",i.fillText("直昇機操作  (I 鍵隱藏)",r+10,c+18);const l=r+14,h=c+30,u=o-44;i.strokeStyle="#7dff6a",i.strokeRect(l,h,16,u);const f=e.collective;i.fillStyle=e.torque>100?"#ff5040":"#7dff6a",i.fillRect(l,h+u*(1-f),16,u*f);const p=1/n.maxThrustRatio,g=h+u*(1-p);i.fillStyle="#ffd34a",i.fillRect(l-5,g-1,26,2),i.font=`10px ${Kt}`,i.fillText("HOVER",l+22,g+4),i.fillStyle="#b8ffad",i.fillText(`COLL ${Math.round(f*100)}%`,l-2,h+u+12);const _=r+92;let m=c+40;i.font='12px "Microsoft JhengHei", sans-serif';const d=e.getVsFpm(),w=e.onGround?"地面":d>150?"上升中":d<-150?"下降中":"高度穩定",M=[["W / S",e.altHold?"升降並自動穩高":"手動集體桿 升/降"],["↑ ↓","前傾前進 / 後仰煞車"],["← →","側傾平移 / 協調轉彎"],["A D / Q E","機頭左轉 / 右轉"],["空白鍵",e.hoverHoldMode?"解除自動懸停":"自動懸停鎖定"]];for(const[D,E]of M)i.fillStyle="#ffe08a",i.fillText(D,_,m),i.fillStyle="#e6f5e3",i.fillText(E,_+64,m),m+=21;i.fillStyle=e.hoverHoldMode?"#4ade80":e.altHold?"#38bdf8":"#94a3b8",i.font='bold 12px "Microsoft JhengHei", sans-serif';const v=e.hoverHoldMode?"● 自動懸停鎖定":e.altHold?"● AFCS 穩高輔助":"○ 純手動集體桿";i.fillText(`${v}｜${w}`,_,m+4),i.restore()}pfd(t,e,n,i,r,a){const{phys:o,spec:c}=a,l=this.ctx;l.save(),l.fillStyle="#05070a",l.strokeStyle="#3b4048",l.lineWidth=2,l.fillRect(t,e,n,i),l.strokeRect(t,e,n,i);const h=t+n*.5,u=e+i*.47,f=i*.34,p=f/22;l.save(),l.beginPath(),l.rect(h-f,u-f,f*2,f*2),l.clip(),l.translate(h,u),l.rotate(-o.bank*on);const g=o.pitch*p;l.fillStyle="#1f7bd6",l.fillRect(-f*2,-f*3+g,f*4,f*3),l.fillStyle="#7a4a1e",l.fillRect(-f*2,g,f*4,f*3),l.strokeStyle="#fff",l.fillStyle="#fff",l.lineWidth=1.5,l.beginPath(),l.moveTo(-f*2,g),l.lineTo(f*2,g),l.stroke(),l.font=`${Math.round(10*r)}px ${Kt}`,l.textAlign="right";for(let K=-30;K<=30;K+=2.5){if(K===0)continue;const ot=g-K*p,V=K%10===0?f*.32:K%5===0?f*.18:f*.08;l.beginPath(),l.moveTo(-V,ot),l.lineTo(V,ot),l.stroke(),K%10===0&&l.fillText(Math.abs(K),-V-3,ot+4)}l.restore(),l.save(),l.translate(h,u),l.strokeStyle="#fff",l.fillStyle="#fff",l.lineWidth=1.5;for(const K of[-45,-30,-20,-10,0,10,20,30,45]){const ot=(-90+K)*on,V=K%30===0?10:6;l.beginPath(),l.moveTo(Math.cos(ot)*f*.92,Math.sin(ot)*f*.92),l.lineTo(Math.cos(ot)*(f*.92+V),Math.sin(ot)*(f*.92+V)),l.stroke()}l.rotate(-o.bank*on),l.fillStyle=Math.abs(o.bank)>35?"#ffb020":"#ffe14a",l.beginPath(),l.moveTo(0,-f*.9),l.lineTo(-7,-f*.9+11),l.lineTo(7,-f*.9+11),l.closePath(),l.fill();const _=Me.clamp(o.beta*Jn*4,-14,14);l.fillRect(-7+_,-f*.9+13,14,4),l.restore(),l.fillStyle="#000",l.strokeStyle="#ffe14a",l.lineWidth=3,l.beginPath(),l.moveTo(h-f*.62,u),l.lineTo(h-f*.22,u),l.lineTo(h-f*.22,u+8),l.moveTo(h+f*.62,u),l.lineTo(h+f*.22,u),l.lineTo(h+f*.22,u+8),l.stroke(),l.fillStyle="#ffe14a",l.fillRect(h-3,u-3,6,6),o.warnings.stall&&(l.fillStyle="rgba(255,0,0,0.25)",l.fillRect(h-f,u-f,f*2,f*2));const m=Nv(o.position);if(m&&a.mission.wantsIls){l.strokeStyle="#fff",l.lineWidth=1.2;for(let ot=-2;ot<=2;ot++)ot&&(l.beginPath(),l.arc(h+ot*f*.3,u+f+10,3,0,Math.PI*2),l.stroke(),l.beginPath(),l.arc(h+f+8,u+ot*f*.3,3,0,Math.PI*2),l.stroke());l.fillStyle="#ff4ce0";const K=h+Me.clamp(-m.loc/1.25,-2.3,2.3)*f*.3;if(this.diamond(K,u+f+10,7),m.gs!==null){const ot=u+Me.clamp(m.gs/.35,-2.3,2.3)*f*.3;this.diamond(h+f+8,ot,7)}l.fillStyle="#ff4ce0",l.font=`bold ${Math.round(11*r)}px ${Kt}`,l.textAlign="left",l.fillText(`ILS 36  ${m.distNm.toFixed(1)} NM`,t+6,e+i-8)}const d=o.getRadarAltFeet();d<2500&&!o.onGround&&(l.fillStyle=d<400?"#ffb020":"#3cff5a",l.font=`bold ${Math.round(15*r)}px ${Kt}`,l.textAlign="center",l.fillText(Math.round(d/(d>50?10:1))*(d>50?10:1),h,u+f*.78));const w=o.getKnots(),M=t+4,v=n*.17,D=i*.72,E=u-D/2;l.fillStyle="#4b5058",l.fillRect(M,E,v,D),l.save(),l.beginPath(),l.rect(M,E,v,D),l.clip();const R=D/80;l.strokeStyle="#fff",l.fillStyle="#fff",l.font=`${Math.round(11*r)}px ${Kt}`,l.textAlign="right";for(let K=Math.floor((w-45)/10)*10;K<=w+45;K+=10){if(K<30)continue;const ot=u-(K-w)*R;l.beginPath(),l.moveTo(M+v-8,ot),l.lineTo(M+v,ot),l.stroke(),K%20===0&&l.fillText(K,M+v-10,ot+4)}const I=c.flaps[o.flapIndex],b=this.stallSpeedKts(o,c);if(!o.onGround){const K=b*1.23;l.fillStyle="#ffb020",l.fillRect(M+v-5,u-(K-w)*R,5,(K-b)*R),l.fillStyle="#d02020",l.fillRect(M+v-5,u-(b-w)*R,5,D)}const x=Math.min(I.maxKts,o.gearPos>.05?c.gearMaxKts:999,350);for(let K=x;K<x+60;K+=6)l.fillStyle=Math.floor((K-x)/6)%2?"#d02020":"#000",l.fillRect(M+v-5,u-(K+6-w)*R,5,6*R);if(o.flapIndex>=3){const K=c.vRefKts;l.fillStyle="#3cff5a",l.fillText("R",M+v-1,u-(K-w)*R+4)}l.restore();const A=(o.accel.dot(new L(0,0,-1).applyQuaternion(o.quaternion))-Math.sin(o.pitch*on)*9.81)*10/.514;Math.abs(A)>2&&!o.onGround&&(l.strokeStyle="#ffe14a",l.lineWidth=2,l.beginPath(),l.moveTo(M+v+3,u),l.lineTo(M+v+3,u-Me.clamp(A,-38,38)*R),l.stroke()),l.fillStyle="#000",l.strokeStyle="#ffe14a",l.lineWidth=1.5,l.fillRect(M,u-11*r,v,22*r),l.strokeRect(M,u-11*r,v,22*r),l.fillStyle="#fff",l.font=`bold ${Math.round(15*r)}px ${Kt}`,l.textAlign="right",l.fillText(Math.round(w),M+v-5,u+5*r),o.mach>.5&&(l.fillStyle="#3cff5a",l.font=`${Math.round(12*r)}px ${Kt}`,l.fillText(`.${Math.round(o.mach*100)}`,M+v-4,E+D+14*r));const F=o.getAltitudeFeet(),C=n*.18,U=t+n-C-18*r;l.fillStyle="#4b5058",l.fillRect(U,E,C,D),l.save(),l.beginPath(),l.rect(U,E,C,D),l.clip();const $=D/1e3;l.strokeStyle="#fff",l.fillStyle="#fff",l.font=`${Math.round(11*r)}px ${Kt}`,l.textAlign="left";for(let K=Math.floor((F-550)/100)*100;K<=F+550;K+=100){const ot=u-(K-F)*$;l.beginPath(),l.moveTo(U,ot),l.lineTo(U+7,ot),l.stroke(),K%200===0&&l.fillText(Math.round(K/100).toString().padStart(3,"0"),U+9,ot+4)}const z=F-o.getRadarAltFeet();l.fillStyle="#a0522d",l.fillRect(U,u-(z-F)*$,C,D),l.restore(),l.fillStyle="#000",l.strokeStyle="#ffe14a",l.fillRect(U-4,u-11*r,C+4,22*r),l.strokeRect(U-4,u-11*r,C+4,22*r),l.fillStyle="#3cff5a",l.font=`bold ${Math.round(14*r)}px ${Kt}`,l.textAlign="left",l.fillText(Math.round(F),U+1,u+5*r);const q=t+n-14*r;l.strokeStyle="#6b717a",l.strokeRect(q,E+10,10*r,D-20);const O=o.getVsFpm(),nt=u-Math.sign(O)*Math.min(1,Math.sqrt(Math.abs(O)/6e3))*(D/2-12);l.strokeStyle=Math.abs(O)>2e3&&O<0?"#ffb020":"#3cff5a",l.lineWidth=2,l.beginPath(),l.moveTo(q+12*r,u),l.lineTo(q+2,nt),l.stroke(),Math.abs(O)>200&&(l.fillStyle=l.strokeStyle,l.font=`${Math.round(10*r)}px ${Kt}`,l.textAlign="right",l.fillText(Math.round(Math.abs(O)/100),q+10*r,O>0?E+8:E+D+2)),l.fillStyle="#3cff5a",l.font=`${Math.round(11*r)}px ${Kt}`,l.textAlign="left";const dt=o.throttle,_t=o.reverser?"REV":dt>.97?"TOGA":dt>.85?"FLX":dt>.6?"CLB":dt<.03?"IDLE":"MAN THR";l.fillText(_t,t+8,e+14*r),l.fillStyle="#fff",l.fillText(`FLAPS ${o.flapName}`,t+n*.36,e+14*r),l.fillStyle="#4fd3ff",l.fillText(o.onGround?o.parkingBrake?"PARK BRK":"GND":"MAN FLT",t+n*.72,e+14*r),l.restore(),this.headingTape(t+n/2,e+i-22*r,n*.28,o.heading,"#fff",!1)}stallSpeedKts(t,e){const n=e.flaps[t.flapIndex],i=e.CL0+t.flapPos+e.CLa*(e.alphaStall+n.dAlpha),r=t.rho||1.225;return Math.sqrt(2*e.mass*9.81/(r*e.wingArea*i))*Math.sqrt(r/1.225)/.5144}diamond(t,e,n){const i=this.ctx;i.beginPath(),i.moveTo(t,e-n),i.lineTo(t+n*.7,e),i.lineTo(t,e+n),i.lineTo(t-n*.7,e),i.closePath(),i.fill()}nd(t,e,n,i,r,a){const{phys:o,mission:c}=a,l=this.ctx;l.save(),l.fillStyle="#05070a",l.strokeStyle="#3b4048",l.lineWidth=2,l.fillRect(t,e,n,i),l.strokeRect(t,e,n,i);const h=t+n/2,u=e+i*.58,f=Math.min(n,i)*.42,p=12e3,g=o.heading;l.strokeStyle="#fff",l.fillStyle="#fff",l.font=`${Math.round(10*r)}px ${Kt}`,l.textAlign="center",l.beginPath(),l.arc(h,u,f,0,Math.PI*2),l.stroke();for(let b=0;b<360;b+=10){const x=(b-g-90)*on,A=b%30===0?9:5;l.beginPath(),l.moveTo(h+Math.cos(x)*f,u+Math.sin(x)*f),l.lineTo(h+Math.cos(x)*(f-A),u+Math.sin(x)*(f-A)),l.stroke(),b%30===0&&l.fillText(b/10,h+Math.cos(x)*(f-18),u+Math.sin(x)*(f-18)+4)}l.strokeStyle="rgba(255,255,255,0.3)",l.beginPath(),l.arc(h,u,f/2,0,Math.PI*2),l.stroke();const _=(b,x)=>{const A=b-o.position.x,F=x-o.position.z,C=g*on,U=A*Math.cos(C)+F*Math.sin(C),$=A*Math.sin(C)-F*Math.cos(C);let z=U/p*f,q=-$/p*f;const O=Math.hypot(z,q),nt=O>f;return nt&&(z*=f/O,q*=f/O),{x:h+z,y:u+q,clipped:nt}},m=_(st.x,st.thr36Z),d=_(st.x,st.thr18Z);l.strokeStyle="#fff",l.lineWidth=3,l.beginPath(),l.moveTo(m.x,m.y),l.lineTo(d.x,d.y),l.stroke();const w=_(st.x,st.thr36Z+18e3);l.setLineDash([4,6]),l.lineWidth=1,l.strokeStyle="#ff4ce0",l.beginPath(),l.moveTo(m.x,m.y),l.lineTo(w.x,w.y),l.stroke(),l.setLineDash([]);const M=c.getRoute?c.getRoute():[];l.strokeStyle="#3cff5a",l.lineWidth=1.5,l.beginPath(),M.forEach((b,x)=>{const A=_(b.x,b.z);x===0?l.moveTo(A.x,A.y):l.lineTo(A.x,A.y)}),l.stroke(),M.forEach(b=>{const x=_(b.x,b.z);l.fillStyle=b.active?"#ff4ce0":"#3cff5a",this.diamond(x.x,x.y,5),x.clipped||(l.font=`${Math.round(9*r)}px ${Kt}`,l.fillText(b.label,x.x,x.y-8))}),l.strokeStyle="#ffe14a",l.lineWidth=2.5,l.beginPath(),l.moveTo(h,u-10),l.lineTo(h,u+12),l.moveTo(h-9,u),l.lineTo(h+9,u),l.moveTo(h-4,u+10),l.lineTo(h+4,u+10),l.stroke();const v=a.wind;l.fillStyle="#fff",l.font=`${Math.round(11*r)}px ${Kt}`,l.textAlign="left",l.fillText(`GS ${Math.round(o.getGroundKnots())}  TAS ${Math.round(o.tas/.5144)}`,t+6,e+14*r),l.fillText(`${_i(v.fromDeg,3)}°/${v.kts}`,t+6,e+28*r);const D=(v.fromDeg-g+90)*on;l.strokeStyle="#fff",l.beginPath();const E=t+22*r,R=e+48*r;l.moveTo(E-Math.cos(D)*10,R-Math.sin(D)*10),l.lineTo(E+Math.cos(D)*10,R+Math.sin(D)*10),l.stroke(),l.textAlign="right",l.fillStyle="#3cff5a",l.fillText("ROSE NAV  6.5NM",t+n-6,e+14*r);const I=c.getActiveTarget();if(I){const b=o.position.distanceTo(I.pos)/1852;l.fillStyle="#ff4ce0",l.fillText(`${I.label} ${b.toFixed(1)}NM`,t+n-6,e+28*r)}l.restore()}eicas(t,e,n,i,r,a){const{phys:o,spec:c}=a,l=this.ctx;l.save(),l.fillStyle="#05070a",l.strokeStyle="#3b4048",l.lineWidth=2,l.fillRect(t,e,n,i),l.strokeRect(t,e,n,i);const h=o.engineN*100;for(let d=0;d<2;d++){const w=t+n*(.28+d*.44),M=e+i*.2,v=n*.17;l.strokeStyle="#fff",l.lineWidth=2,l.beginPath(),l.arc(w,M,v,Math.PI*.75,Math.PI*2.05),l.stroke(),l.strokeStyle="#d02020",l.beginPath(),l.arc(w,M,v,Math.PI*2,Math.PI*2.1),l.stroke();const D=Math.PI*.75+h/104*Math.PI*1.3;l.strokeStyle=o.reverser?"#ffb020":"#3cff5a",l.lineWidth=2.5,l.beginPath(),l.moveTo(w,M),l.lineTo(w+Math.cos(D)*v,M+Math.sin(D)*v),l.stroke(),l.fillStyle="#3cff5a",l.font=`bold ${Math.round(12*r)}px ${Kt}`,l.textAlign="center",l.fillText(h.toFixed(1),w,M+v+14*r),o.reverser&&(l.fillStyle="#ffb020",l.fillText("REV",w,M+5))}l.fillStyle="#4fd3ff",l.font=`${Math.round(10*r)}px ${Kt}`,l.textAlign="center",l.fillText("N1 %",t+n/2,e+i*.2);const u=e+i*.52;l.fillStyle="#fff",l.font=`${Math.round(11*r)}px ${Kt}`,l.fillText("S          F",t+n/2,u-12*r),l.strokeStyle="#3cff5a",l.lineWidth=3;const f=o.flapPos/c.flaps[c.flaps.length-1].dCL;l.beginPath(),l.moveTo(t+n*.25,u),l.lineTo(t+n*.25-n*.12*Math.min(1,f*2),u+10*Math.min(1,f*2)),l.moveTo(t+n*.55,u),l.lineTo(t+n*.55+n*.3*f,u+14*f),l.stroke(),l.fillStyle="#4fd3ff",l.fillText(o.flapName,t+n/2,u+26*r);const p=e+i*.78,g=o.gearLocked,_=o.gearInTransit;for(let d=0;d<3;d++){const w=t+n*(.25+d*.25),M=p+(d===1?-14*r:0);l.fillStyle=g?"#3cff5a":_?"#d02020":"#333",l.beginPath(),l.moveTo(w,M+12*r),l.lineTo(w-9*r,M-4*r),l.lineTo(w+9*r,M-4*r),l.closePath(),l.fill()}l.fillStyle=g?"#3cff5a":_?"#d02020":"#888",l.font=`${Math.round(10*r)}px ${Kt}`,l.fillText(g?"GEAR DN":_?"GEAR TRANSIT":"GEAR UP",t+n/2,p+30*r),l.fillStyle="#ffb020";const m=[];o.spoilerPos>.1&&m.push("SPD BRK"),o.onGround&&o.brakes&&m.push("BRAKES"),o.parkingBrake&&m.push("PARK BRK"),l.fillText(m.join(" "),t+n/2,e+i-6*r),l.restore()}airlinerWarnings(t){const e=t.phys.warnings;let n=null,i=!0;if(e.pullUp?n="PULL UP":e.stall?n="STALL":e.tooLowGear?n="TOO LOW GEAR":e.tooLowFlaps?n="TOO LOW FLAPS":e.sinkRate?n="SINK RATE":e.overspeed?n="OVERSPEED":e.flapOverspeed?(n="FLAPS OVERSPEED",i=!1):e.gearOverspeed?(n="L/G OVERSPEED",i=!1):e.bankAngle&&(n="BANK ANGLE",i=!1),!n)return;const r=this.ctx,a=Math.floor(performance.now()/400)%2===0;r.save(),r.font=`bold 22px ${Kt}`,r.textAlign="center";const o=this.w/2,c=120;r.fillStyle="rgba(0,0,0,0.6)",r.fillRect(o-140,c-26,280,38),r.fillStyle=i?a?"#ff2a2a":"#7a1010":"#ffb020",r.fillText(n,o,c),r.restore()}drawHeloHUD(t){const{phys:e,spec:n}=t,i=this.ctx,r=this.w/2,a=this.h/2,o=this.pxPerDeg,c="#7dff6a";i.save(),i.strokeStyle=c,i.fillStyle=c,i.shadowColor="rgba(90,255,90,0.7)",i.shadowBlur=4,i.lineWidth=1.6,i.font=`bold 15px ${Kt}`,i.save(),i.translate(r,a),i.rotate(-e.bank*on);for(let q=-30;q<=30;q+=10){const O=(e.pitch-q)*o;if(Math.abs(O)>o*12)continue;const nt=q===0?o*12:o*3;i.setLineDash(q<0?[6,5]:[]),i.beginPath(),i.moveTo(-nt,O),i.lineTo(-o*1.5,O),i.moveTo(o*1.5,O),i.lineTo(nt,O),i.stroke(),i.setLineDash([]),q&&(i.font=`12px ${Kt}`,i.textAlign="left",i.fillText(Math.abs(q),nt+4,O+4))}i.restore(),i.beginPath(),i.moveTo(r-26,a),i.lineTo(r-8,a),i.moveTo(r+8,a),i.lineTo(r+26,a),i.moveTo(r,a-8),i.lineTo(r,a-16),i.stroke(),i.beginPath(),i.arc(r,a,5,0,Math.PI*2),i.stroke();const l=e.heading*on,h=e.velocity.x,u=e.velocity.z,f=h*Math.cos(l)+u*Math.sin(l),p=h*Math.sin(l)-u*Math.cos(l),g=o*.9,_=Me.clamp(f*g,-o*9,o*9),m=Me.clamp(-p*g,-o*9,o*9);i.lineWidth=2.4,i.beginPath(),i.moveTo(r,a),i.lineTo(r+_,a+m),i.stroke();const d=e.accel,w=d.x*Math.cos(l)+d.z*Math.sin(l),M=d.x*Math.sin(l)-d.z*Math.cos(l);i.lineWidth=1.5,i.beginPath(),i.arc(r+_+w*g*1.5,a+m-M*g*1.5,6,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(125,255,106,0.35)",i.beginPath(),i.arc(r,a,o*9,0,Math.PI*2),i.stroke(),i.strokeStyle=c,this.headingTape(r,a-o*12,o*13,e.heading,c,!0);const v=r-o*13;i.textAlign="right",i.font=`bold 18px ${Kt}`,i.strokeRect(v-62,a-15,62,30),i.fillText(_i(e.getKnots(),3),v-8,a+7),i.font=`14px ${Kt}`,i.fillText(`GS ${_i(e.getGroundKnots(),3)}`,v-4,a+36),i.fillText(`BARO ${Math.round(e.getAltitudeFeet())}`,v-4,a+56);const D=r+o*13,E=e.getRadarAltFeet(),R=o*14,I=a+R/2;i.strokeRect(D,I-R,10,R);const b=Math.min(200,E);i.fillRect(D,I-b/200*R,10,b/200*R),i.font=`bold 18px ${Kt}`,i.textAlign="left",i.fillText(`${Math.round(E)}R`,D+16,a+6),i.font=`14px ${Kt}`;const x=e.getVsFpm();i.fillText(`VS ${x>=0?"+":""}${Math.round(x/10)*10}`,D+16,a+28),e.altHold&&i.fillText(`${e.hoverHold?"HOVER+":""}ALT HOLD ${Math.round(e.altHoldTarget*3.28)}`,D+16,a+48);const A=r-o*8,F=a+o*11,C=e.torque;i.textAlign="left",i.font=`bold 15px ${Kt}`,i.fillStyle=C>100?"#ff4030":c,i.fillText(`TRQ ${Math.round(C)}%`,A,F),i.fillStyle=c,i.strokeRect(A,F+6,o*16,9),i.fillRect(A,F+6,Math.min(1,C/120)*o*16,9),i.fillStyle="#ff4030",i.fillRect(A+100/120*o*16,F+3,2,15),i.fillStyle=c,i.fillText(`NR ${Math.round(e.rotorRPM*100)}%   COLL ${Math.round(e.collective*100)}%`,A,F+34);const U=Math.floor(performance.now()/300)%2===0;i.textAlign="center",i.font=`bold 22px ${Kt}`;const $=e.warnings;let z=null;$.pullUp?z="LOW ALTITUDE":$.vrs?z="VORTEX RING":$.overtorque?z="OVERTORQUE":$.overspeed?z="VNE":$.lowAlt&&(z="LOW ALT"),z&&U&&(i.fillStyle="#ff4030",i.fillText(z,r,a-o*7.5)),e.groundEffect>1.03&&!e.onGround&&(i.font=`12px ${Kt}`,i.fillStyle=c,i.fillText("IGE",r-o*13-30,a+76)),e.etl>.5&&e.etl<.98&&(i.font=`12px ${Kt}`,i.fillStyle=c,i.fillText("ETL",r-o*13-30,a+92)),i.restore()}drawWaypoint(t){const e=t.mission.getActiveTarget();if(!e)return;const n=this.ctx;ua.copy(e.pos).project(t.camera);const i=ua.z>1;let r=(ua.x*.5+.5)*this.w,a=(-ua.y*.5+.5)*this.h;i&&(r=this.w-r,a=this.h-a);const o=i||r<30||r>this.w-30||a<60||a>this.h-40;if(o){const u=r-this.w/2,f=a-this.h/2,p=Math.max(Math.abs(u)/(this.w/2-40),Math.abs(f)/(this.h/2-70));r=this.w/2+u/p,a=this.h/2+f/p}const c=t.phys.position.distanceTo(e.pos),l=t.spec.hudStyle==="airliner"?"#ff4ce0":t.spec.hudStyle==="fighter"?"#5dff8a":"#7dff6a";if(n.save(),n.strokeStyle=l,n.fillStyle=l,n.lineWidth=2,o){const u=Math.atan2(a-this.h/2,r-this.w/2);n.translate(r,a),n.rotate(u),n.beginPath(),n.moveTo(12,0),n.lineTo(-8,-8),n.lineTo(-8,8),n.closePath(),n.fill(),n.restore();return}n.beginPath(),n.moveTo(r,a-10),n.lineTo(r+10,a),n.lineTo(r,a+10),n.lineTo(r-10,a),n.closePath(),n.stroke(),n.font=`bold 12px ${Kt}`,n.textAlign="center";const h=c>1852?`${(c/1852).toFixed(1)}NM`:`${Math.round(c)}m`;n.fillText(`${e.label} ${h}`,r,a+24),n.restore()}drawBanner(t){const e=t.mission;if(!(e.bannerTimer>0&&e.bannerText))return;const n=this.ctx;n.save(),n.globalAlpha=Math.min(1,e.bannerTimer),n.font='bold 15px "Microsoft JhengHei", sans-serif';const i=n.measureText(e.bannerText).width+40,r=this.w/2,a=74;n.fillStyle="rgba(6,12,20,0.78)",n.fillRect(r-i/2,a-18,i,32),n.fillStyle="#e8f1fa",n.textAlign="center",n.fillText(e.bannerText,r,a+4),n.restore()}drawHints(t){}drawHardware(t){const e=t.controller;if(e.source==="keyboard")return;const n=this.ctx,i=e.hasFreshSensorData(),{pitchDeg:r,rollDeg:a,pitchCmd:o,rollCmd:c}=e.getShapedCommand(),l=Math.abs(o)===0&&Math.abs(c)===0;n.save();const h=14,u=58;n.fillStyle="rgba(6,14,24,0.75)",n.fillRect(h,u,224,44),n.strokeStyle=i?"#38bdf8":"#f87171",n.strokeRect(h,u,224,44),n.fillStyle=i?"#bae6fd":"#fca5a5",n.font=`11px ${Kt}`,n.fillText(`ESP32 ${e.source.toUpperCase()} ${i?"RX OK":"NO DATA"}  ${e.packetCount}pkt`,h+8,u+17),n.fillStyle=l?"#fbbf24":"#86efac",n.fillText(`TILT P ${r.toFixed(1)}°  R ${a.toFixed(1)}°  ${l?"[DZ]":"[ACT]"}`,h+8,u+34),n.restore()}drawMiniMap(t){const{phys:e,mission:n}=t,i=this.ctx,r=62,a=this.w-r-18,o=this.h-r-46,c=6e3;i.save(),i.fillStyle="rgba(4,12,10,0.7)",i.beginPath(),i.arc(a,o,r,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(90,255,140,0.6)",i.lineWidth=1.4,i.stroke(),i.strokeStyle="rgba(90,255,140,0.2)",i.beginPath(),i.arc(a,o,r/2,0,Math.PI*2),i.stroke();const l=e.heading*on,h=(p,g,_,m,d)=>{const w=p-e.position.x,M=g-e.position.z,v=w*Math.cos(l)+M*Math.sin(l),D=w*Math.sin(l)-M*Math.cos(l);let E=v/c*r,R=-D/c*r;const I=Math.hypot(E,R);I>r-5&&(E*=(r-5)/I,R*=(r-5)/I),i.fillStyle=_,i.beginPath(),i.arc(a+E,o+R,m,0,Math.PI*2),i.fill(),d&&(i.font=`9px ${Kt}`,i.textAlign="center",i.fillText(d,a+E,o+R-6))};h(0,0,"#ffb020",4,"SHIP"),h(st.x,(st.thr36Z+st.thr18Z)/2,"#cbd5e1",3,"RWY"),h(vt.x,vt.z,"#f97316",3,"OIL");const u=n.getActiveTarget();u&&h(u.pos.x,u.pos.z,"#38bdf8",3.5,null),i.fillStyle="#5dff8a",i.beginPath(),i.moveTo(a,o-7),i.lineTo(a+5,o+5),i.lineTo(a-5,o+5),i.closePath(),i.fill(),i.fillStyle="rgba(200,230,210,0.8)",i.font=`10px ${Kt}`,i.textAlign="center";const f=t.wind;i.fillText(`WIND ${_i(f.fromDeg,3)}/${f.kts}KT`,a,o+r+14),i.restore()}}const kv=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyB"]),Th="skyvanguard_esp32_prefs_v1",Eh=Math.PI/180,Mi=180/Math.PI;function wa(s,t,e){return Math.max(t,Math.min(e,s))}function ko(s,t,e){const n=Math.hypot(s,t,e);return n<1e-5?null:[s/n,t/n,e/n]}function Ov(s,t){const e=s*Eh,n=t*Eh,i=Math.cos(e);return[-Math.sin(e),i*Math.sin(n),i*Math.cos(n)]}function Ah(s,t,e){const n=ko(s,t,e);if(!n)return null;const[i,r,a]=n;let o=1,c=0,l=0,h=o*i+c*r+l*a,u=o-h*i,f=c-h*r,p=l-h*a;Math.hypot(u,f,p)<.25&&(o=0,c=0,l=-1,h=l*a,u=o-h*i,f=c-h*r,p=l-h*a);const g=ko(u,f,p);if(!g)return null;const _=ko(r*g[2]-a*g[1],a*g[0]-i*g[2],i*g[1]-r*g[0]);return _?{fwd:g,right:_,up:n}:null}function Bv(s,t,e,n){if(!n)return{p:Math.atan2(-s,Math.hypot(t,e))*Mi,r:Math.atan2(t,e)*Mi};const{fwd:i,right:r,up:a}=n,o=s*i[0]+t*i[1]+e*i[2],c=s*r[0]+t*r[1]+e*r[2],l=s*a[0]+t*a[1]+e*a[2];return{p:Math.atan2(-o,Math.hypot(c,l))*Mi,r:Math.atan2(c,l)*Mi}}class Rh{constructor(t=1.8,e=.045,n=1){this.minCutoff=t,this.beta=e,this.dCutoff=n,this.reset()}reset(t=0){this.initialized=!1,this.x=t,this.dx=0}alpha(t,e){return 1/(1+1/(2*Math.PI*Math.max(.05,t))/e)}filter(t,e,n=0){if(!this.initialized)return this.initialized=!0,this.x=t,this.dx=0,t;const i=wa(e,.004,.12),r=(t-this.x)/i,a=this.alpha(this.dCutoff,i);this.dx+=a*(r-this.dx);const o=1/(1+Math.max(0,n-.12)*8),c=(this.minCutoff+this.beta*Math.abs(this.dx))*o,l=this.alpha(c,i);return this.x+=l*(t-this.x),this.x}}class zv{constructor(){this.source="keyboard",this.pitchDeg=0,this.rollDeg=0,this.totalG=1,this.rawGx=0,this.rawGy=0,this.rawGz=1,this.zeroPitch=0,this.zeroRoll=0,this.zeroFrame=null,this.smoothPitch=0,this.smoothRoll=0,this.filterP=new Rh(1.8,.045,1),this.filterR=new Rh(1.8,.045,1),this.lastFilterMs=0,this.invertPitch=!1,this.invertRoll=!1,this.swapAxes=!1,this.deadzoneDeg=2.5,this.maxTiltDeg=35,this.sensitivity=.8,this.loadPrefs(),this.onActionButton=null,this.onStatusChange=null,this.keys=new Set,this.kPitch=0,this.kRoll=0,this.kYaw=0,window.addEventListener("keydown",t=>{const e=t.target;e&&(e.tagName==="INPUT"&&e.type==="text"||e.tagName==="TEXTAREA")||(kv.has(t.code)&&t.preventDefault(),this.keys.add(t.code))}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("blur",()=>this.keys.clear()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.keys.clear()}),this.serialPort=null,this.serialReader=null,this.serialWriter=null,this.readPipe=null,this.writePipe=null,this.serialReading=!1,this.ws=null,this.lastOledPushMs=0,this.lastPacketMs=0,this.packetCount=0,this.bytesReceived=0,this.lastRawLine="",this.autoZeroed=!1,this.autoZeroSamples=[],this.gamepadActive=!1,this.enterHeld=!1}loadPrefs(){try{const t=localStorage.getItem(Th);if(!t)return;const e=JSON.parse(t);typeof e.invertPitch=="boolean"&&(this.invertPitch=e.invertPitch),typeof e.invertRoll=="boolean"&&(this.invertRoll=e.invertRoll),typeof e.swapAxes=="boolean"&&(this.swapAxes=e.swapAxes),typeof e.sensitivity=="number"&&Number.isFinite(e.sensitivity)&&(this.sensitivity=wa(e.sensitivity,.2,1.2)),typeof e.deadzoneDeg=="number"&&Number.isFinite(e.deadzoneDeg)&&(this.deadzoneDeg=wa(e.deadzoneDeg,.5,8)),typeof e.maxTiltDeg=="number"&&Number.isFinite(e.maxTiltDeg)&&(this.maxTiltDeg=wa(e.maxTiltDeg,20,50))}catch{}}savePrefs(){try{localStorage.setItem(Th,JSON.stringify({invertPitch:this.invertPitch,invertRoll:this.invertRoll,swapAxes:this.swapAxes,sensitivity:this.sensitivity,deadzoneDeg:this.deadzoneDeg,maxTiltDeg:this.maxTiltDeg}))}catch{}}hasFreshSensorData(){return this.source!=="keyboard"&&performance.now()-this.lastPacketMs<1500}emitStatus(t){this.onStatusChange&&this.onStatusChange(this.source,t)}async connectSerial(){var e;if(!("serial"in navigator))return this.emitStatus("此瀏覽器不支援 Web Serial，請使用 Chrome 或 Edge（需 https 或 localhost）"),!1;let t;try{t=await navigator.serial.requestPort()}catch{return this.emitStatus("已取消選擇序列埠"),!1}await this.disconnectAll();try{await t.open({baudRate:115200})}catch(n){return this.emitStatus(`無法開啟序列埠（可能被 Arduino 序列埠監控視窗佔用）：${n.message}`),!1}this.serialPort=t;try{await t.setSignals({dataTerminalReady:!0,requestToSend:!1})}catch{}try{const n=new TextEncoderStream;this.writePipe=n.readable.pipeTo(t.writable).catch(()=>{}),this.serialWriter=n.writable.getWriter()}catch{this.serialWriter=null}return this.source="serial",this.bytesReceived=0,this.packetCount=0,this.lastRawLine="",this.zeroPitch=0,this.zeroRoll=0,this.zeroFrame=null,this.smoothPitch=0,this.smoothRoll=0,this.filterP.reset(0),this.filterR.reset(0),this.lastFilterMs=0,this.autoZeroed=!1,this.autoZeroSamples=[],this.emitStatus("已開啟 USB 序列埠，等待 ESP32-S3 資料流入..."),this.startSerialReadLoop(t),(e=t.addEventListener)==null||e.call(t,"disconnect",()=>{this.serialPort===t&&this.disconnectAll().then(()=>this.emitStatus("USB 裝置已拔除，已切換回鍵盤模式"))}),!0}async startSerialReadLoop(t){this.serialReading=!0;const e=new TextDecoderStream;this.readPipe=t.readable.pipeTo(e.writable).catch(()=>{});const n=e.readable.getReader();this.serialReader=n;let i="";try{for(;this.serialReading;){const{value:r,done:a}=await n.read();if(a)break;if(!r)continue;this.bytesReceived+=r.length,i+=r,i.length>4096&&(i=i.slice(-512));const o=i.split(/\r?\n/);i=o.pop()||"";for(const c of o){const l=c.trim();l&&(this.lastRawLine=l,this.parseSensorLine(l))}}}catch(r){console.warn("Serial read ended:",r)}finally{try{n.releaseLock()}catch{}this.serialPort===t&&this.serialReading&&(await this.disconnectAll(),this.emitStatus("USB 讀取中斷，已自動切換回鍵盤模式"))}}async connectWebSocket(t){await this.disconnectAll();let e;try{e=new WebSocket(t)}catch(n){this.emitStatus(`WebSocket 網址錯誤：${n.message}`);return}this.ws=e,this.emitStatus(`正在連線 WebSocket：${t} ...`),e.onopen=()=>{this.ws===e&&(this.source="ws",this.zeroPitch=0,this.zeroRoll=0,this.zeroFrame=null,this.smoothPitch=0,this.smoothRoll=0,this.filterP.reset(0),this.filterR.reset(0),this.lastFilterMs=0,this.autoZeroed=!1,this.autoZeroSamples=[],this.packetCount=0,this.emitStatus(`已透過 Wi-Fi WebSocket 連接 (${t})`))},e.onmessage=n=>{const i=String(n.data);this.bytesReceived+=i.length,this.lastRawLine=i.trim(),this.parseSensorLine(i)},e.onerror=()=>{this.ws===e&&this.emitStatus(`WebSocket 連線失敗，請確認已連上 ESP32 熱點與 IP (${t})`)},e.onclose=()=>{this.ws===e&&(this.ws=null,this.source="keyboard",this.emitStatus("WebSocket 已斷線，切換回鍵盤模式"))}}async disconnectAll(){this.serialReading=!1;const t=this.serialPort;this.serialPort=null;try{this.serialReader&&await this.serialReader.cancel()}catch{}try{this.readPipe&&await this.readPipe}catch{}try{this.serialWriter&&await this.serialWriter.close()}catch{}try{this.writePipe&&await this.writePipe}catch{}try{t&&await t.close()}catch{}if(this.serialReader=null,this.serialWriter=null,this.readPipe=null,this.writePipe=null,this.ws){const e=this.ws;this.ws=null;try{e.close()}catch{}}this.source="keyboard",this.enterHeld=!1}parseSensorLine(t){var i;const e=t.trim();if(!e)return;if(e.startsWith("{")){let r;try{r=JSON.parse(e)}catch{return}typeof r.p=="number"&&Number.isFinite(r.p)&&(this.pitchDeg=r.p),typeof r.r=="number"&&Number.isFinite(r.r)&&(this.rollDeg=r.r),typeof r.g=="number"&&Number.isFinite(r.g)&&(this.totalG=r.g);const[a,o,c]=Ov(this.pitchDeg,this.rollDeg);this.rawGx=a,this.rawGy=o,this.rawGz=c,r.cal===1&&(this.zeroPitch=0,this.zeroRoll=0,this.zeroFrame=null,this.smoothPitch=0,this.smoothRoll=0,this.filterP.reset(0),this.filterR.reset(0),this.autoZeroed=!0,this.autoZeroSamples=[],this.emitStatus("ESP32 校正完成：已建立 3D 水平基準 (0°, 0°)"));const l=r.e===1;l&&!this.enterHeld&&((i=this.onEnterButton)==null||i.call(this)),this.enterHeld=l,this.markPacket(),r.btn===1&&this.onActionButton&&this.onActionButton();return}const n=e.match(/g\(\s*([+-]?\d*\.?\d+)\s*,\s*([+-]?\d*\.?\d+)\s*,\s*([+-]?\d*\.?\d+)\s*\)/i);if(n){const r=parseFloat(n[1]),a=parseFloat(n[2]),o=parseFloat(n[3]);if([r,a,o].every(Number.isFinite)){this.rawGx=r,this.rawGy=a,this.rawGz=o,this.pitchDeg=Math.atan2(-r,Math.hypot(a,o))*Mi,this.rollDeg=Math.atan2(a,o)*Mi;const c=e.match(/Total=\s*([+-]?\d*\.?\d+)/i);this.totalG=c?parseFloat(c[1]):Math.hypot(r,a,o),this.markPacket()}}}getCalibratedUnfiltered(){return this.zeroFrame?Bv(this.rawGx,this.rawGy,this.rawGz,this.zeroFrame):{p:this.pitchDeg,r:this.rollDeg}}markPacket(){const t=performance.now();if(this.lastPacketMs=t,this.packetCount++,!this.autoZeroed&&(this.autoZeroSamples.push([this.rawGx,this.rawGy,this.rawGz]),this.autoZeroSamples.length>=5)){let r=0,a=0,o=0;for(const[g,_,m]of this.autoZeroSamples)r+=g,a+=_,o+=m;const c=this.autoZeroSamples.length,l=r/c,h=a/c,u=o/c,f=Math.atan2(-l,Math.hypot(h,u))*Mi,p=Math.atan2(h,u)*Mi;Math.hypot(f,p)>=4?(this.zeroFrame=Ah(l,h,u),this.zeroPitch=f,this.zeroRoll=p,this.emitStatus("已自動對齊初始握持姿態（可按「水平校正歸零」重設）")):(this.zeroFrame=null,this.zeroPitch=0,this.zeroRoll=0),this.filterP.reset(0),this.filterR.reset(0),this.smoothPitch=0,this.smoothRoll=0,this.autoZeroed=!0}const e=this.getCalibratedUnfiltered(),n=this.lastFilterMs>0?(t-this.lastFilterMs)/1e3:.02;this.lastFilterMs=t;const i=Math.abs(this.totalG-1);this.smoothPitch=this.filterP.filter(e.p,n,i),this.smoothRoll=this.filterR.filter(e.r,n,i)}calibrateZero(){this.zeroPitch=this.pitchDeg,this.zeroRoll=this.rollDeg,this.zeroFrame=Ah(this.rawGx,this.rawGy,this.rawGz),this.smoothPitch=0,this.smoothRoll=0,this.filterP.reset(0),this.filterR.reset(0),this.autoZeroed=!0,this.autoZeroSamples=[],this.sendToHardware(`CAL
`),this.emitStatus("已完成三軸 3D 水平基準校正 (0°, 0°)")}sendHudTelemetry(t,e,n,i){const r=performance.now();if(r-this.lastOledPushMs<220)return;this.lastOledPushMs=r;const a=Math.max(0,Math.round(e)).toString().padStart(3,"0"),o=Math.max(0,Math.round(n)).toString().padStart(4,"0"),c=(i||"NOMINAL").replace(/\|/g," ").slice(0,12),l=String(t).replace(/\|/g," ").slice(0,8);this.sendToHardware(`HUD|${l}|${a}|${o}|${c}
`)}sendToHardware(t){this.source==="serial"&&this.serialWriter?this.serialWriter.write(t).catch(()=>{}):this.source==="ws"&&this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(t.trim())}shapeTilt(t){const e=this.deadzoneDeg;if(Math.abs(t)<=e)return 0;const n=Math.max(5,this.maxTiltDeg-e),i=Math.min(1,(Math.abs(t)-e)/n),r=.35*i+.65*Math.pow(i,1.7);return Math.sign(t)*Math.min(1,r*this.sensitivity*1.25)}getBoardAngles(){const t=this.filterP.initialized?this.smoothPitch:this.getCalibratedUnfiltered().p,e=this.filterR.initialized?this.smoothRoll:this.getCalibratedUnfiltered().r;let n=this.swapAxes?e:t,i=this.swapAxes?t:e;return this.invertPitch&&(n=-n),this.invertRoll&&(i=-i),{p:n,r:i}}getShapedCommand(){const{p:t,r:e}=this.getBoardAngles();return{pitchDeg:t,rollDeg:e,pitchCmd:this.shapeTilt(t),rollCmd:this.shapeTilt(e)}}readGamepad(){const t=navigator.getGamepads?navigator.getGamepads():[];for(const e of t){if(!e||!e.connected||e.axes.length<2)continue;const n=o=>Math.abs(o)<.08?0:o,i=e.buttons[6]?e.buttons[6].value:0,r=e.buttons[7]?e.buttons[7].value:0,a={roll:n(e.axes[0]),pitch:n(e.axes[1]),yaw:n(e.axes[2]||0),throttleDelta:r-i,brake:!!(e.buttons[0]&&e.buttons[0].pressed)};if(Math.abs(a.roll)+Math.abs(a.pitch)+Math.abs(a.yaw)+Math.abs(a.throttleDelta)>.05||a.brake)return this.gamepadActive=!0,a}return null}getInput(t,e){const n=this.keys;let i=0;(n.has("KeyW")||n.has("Equal")||n.has("NumpadAdd"))&&(i+=1),(n.has("KeyS")||n.has("Minus")||n.has("NumpadSubtract"))&&(i-=1);const r=n.has("KeyB")||n.has("ShiftLeft")||n.has("ShiftRight"),a=(e==null?void 0:e.kind)==="helicopter",o=(v,D)=>(n.has(v)?1:0)-(n.has(D)?1:0),c=o("ArrowDown","ArrowUp"),l=a?o("ArrowRight","ArrowLeft"):(n.has("ArrowRight")||n.has("KeyD")?1:0)-(n.has("ArrowLeft")||n.has("KeyA")?1:0),h=a?(n.has("KeyD")||n.has("KeyE")?1:0)-(n.has("KeyA")||n.has("KeyQ")?1:0):o("KeyE","KeyQ"),u=(v,D,E,R)=>{const I=D===0||Math.sign(D)!==Math.sign(v)?R:E,b=D-v;return v+Math.sign(b)*Math.min(Math.abs(b),I*t)};this.kPitch=u(this.kPitch,c,a?3.8:1.6,a?8:5),this.kRoll=u(this.kRoll,l,a?3.8:1.1,a?8:6),this.kYaw=u(this.kYaw,h,a?4.5:2,a?8:5);const f=a?1.15:1.7,p=v=>Math.sign(v)*Math.pow(Math.abs(v),f),g=(e==null?void 0:e.kbRollGain)??1,_=(e==null?void 0:e.kbPitchGain)??1,m={attitudeMode:!1,pitch:p(this.kPitch)*_,roll:p(this.kRoll)*g,yaw:this.kYaw*((e==null?void 0:e.kbYawGain)??1),pitchTargetDeg:0,bankTargetDeg:0,throttleDelta:i,brake:r,source:"keyboard"},d=this.readGamepad();if(d){const v=p(d.pitch)*_,D=p(d.roll)*g;Math.abs(v)>Math.abs(m.pitch)&&(m.pitch=v),Math.abs(D)>Math.abs(m.roll)&&(m.roll=D),Math.abs(d.yaw)>Math.abs(m.yaw)&&(m.yaw=d.yaw),i||(m.throttleDelta=d.throttleDelta),m.brake=m.brake||d.brake,m.source="gamepad"}const w=this.hasFreshSensorData(),M=Math.abs(this.kPitch)>.02||Math.abs(this.kRoll)>.02;if(w&&!M){const{p:v,r:D}=this.getBoardAngles();m.attitudeMode=!0,m.pitchTargetDeg=this.shapeTilt(v)*((e==null?void 0:e.attPitchMax)??30),m.bankTargetDeg=this.shapeTilt(D)*((e==null?void 0:e.attBankMax)??45),m.source="esp32"}return m}}const nr=s=>440*Math.pow(2,(s-69)/12);class Gv{constructor(){this.ctx=null,this.enabled=!0,this.musicOn=!0,this.flightMusic=!0,this.initialized=!1,this.engine=null,this.engineType=null,this.cockpit=!1,this.voiceCooldown={},this.lastRA=null,this.calloutsDone=new Set,this.toneTimer=0,this.music=null,this.speechVoices={betty:null,gpws:null}}init(){if(this.initialized){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.initialized=!0,this.master=e.createGain(),this.master.gain.value=this.enabled?.9:0;const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,n.attack.value=.005,n.release.value=.25,this.master.connect(n),n.connect(e.destination),this.cabinFilter=e.createBiquadFilter(),this.cabinFilter.type="lowpass",this.cabinFilter.frequency.value=18e3,this.cabinFilter.connect(this.master),this.engineBus=e.createGain(),this.engineBus.gain.value=0,this.engineBus.connect(this.cabinFilter),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.9,this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=.5,this.musicBus.connect(this.master);const i=e.sampleRate;this.white=e.createBuffer(1,i*2,i);const r=this.white.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;this.brown=e.createBuffer(1,i*4,i);const a=this.brown.getChannelData(0);let o=0;for(let l=0;l<a.length;l++)o=(o+.02*(Math.random()*2-1))/1.02,a[l]=o*3.5;this.wind=this.noiseChain(this.white,"bandpass",600,.6,this.cabinFilter),this.roll=this.noiseChain(this.brown,"lowpass",220,.7,this.sfxBus),this.shaker=e.createOscillator(),this.shaker.type="square",this.shaker.frequency.value=26;const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=260,this.shakerGain=e.createGain(),this.shakerGain.gain.value=0,this.shaker.connect(c),c.connect(this.shakerGain),this.shakerGain.connect(this.sfxBus),this.shaker.start(),this.music=new Hv(e,this.musicBus),this.loadVoices(),window.speechSynthesis&&(window.speechSynthesis.onvoiceschanged=()=>this.loadVoices())}loadVoices(){if(!window.speechSynthesis)return;const t=window.speechSynthesis.getVoices().filter(n=>/^en/i.test(n.lang)),e=n=>t.find(i=>n.test(i.name));this.speechVoices.betty=e(/zira|samantha|female|aria|jenny|google us english/i)||t[0]||null,this.speechVoices.gpws=e(/david|mark|guy|male|daniel|google uk english male/i)||t[0]||null}noiseChain(t,e,n,i,r){const a=this.ctx.createBufferSource();a.buffer=t,a.loop=!0;const o=this.ctx.createBiquadFilter();o.type=e,o.frequency.value=n,o.Q.value=i;const c=this.ctx.createGain();return c.gain.value=0,a.connect(o),o.connect(c),c.connect(r),a.start(),{src:a,f:o,g:c}}osc(t,e,n,i=0){const r=this.ctx.createOscillator();r.type=t,r.frequency.value=e;const a=this.ctx.createGain();return a.gain.value=i,r.connect(a),a.connect(n),r.start(),{o:r,g:a}}setEnabled(t){this.enabled=t,this.master&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.05),!t&&window.speechSynthesis&&window.speechSynthesis.cancel()}duck(t){this.master&&this.enabled&&this.master.gain.setTargetAtTime(t?.42:.9,this.ctx.currentTime,.12)}setMusicEnabled(t){this.musicOn=t,this.musicBus&&this.musicBus.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.2)}setAircraft(t){if(!this.initialized)return;if(this.engine){const c=this.engine;c.nodes.forEach(l=>{var h;try{(h=l.stop)==null||h.call(l,this.ctx.currentTime+.3)}catch{}}),setTimeout(()=>c.gains.forEach(l=>l.disconnect()),600)}this.engineType=t;const e=this.ctx,n=this.engineBus,i=[],r=[],a=c=>(c.src&&i.push(c.src),c.o&&i.push(c.o),r.push(c.g),c),o={nodes:i,gains:r};if(t==="jet")o.roar=a(this.noiseChain(this.brown,"lowpass",300,.5,n)),o.hiss=a(this.noiseChain(this.white,"bandpass",2500,.8,n)),o.whine1=a(this.osc("sine",2400,n)),o.whine2=a(this.osc("sine",3600,n)),o.ab=a(this.noiseChain(this.white,"lowpass",700,.7,n)),o.rumble=a(this.osc("sine",42,n));else if(t==="turbofan"){o.roar=a(this.noiseChain(this.brown,"lowpass",200,.5,n)),o.hiss=a(this.noiseChain(this.white,"bandpass",1800,.9,n));const c=e.createOscillator();c.type="sawtooth",c.frequency.value=60;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=900,l.Q.value=1.2;const h=e.createGain();h.gain.value=0,c.connect(l),l.connect(h),h.connect(n),c.start(),o.buzz=a({o:c,f:l,g:h}),o.fanTone=a(this.osc("sine",1800,n)),o.whine=a(this.osc("sine",6500,n))}else{const c=this.noiseChain(this.white,"bandpass",520,.8,n),l=this.noiseChain(this.brown,"lowpass",140,.7,n),h=e.createOscillator();h.type="sawtooth",h.frequency.value=17.2;const u=e.createWaveShaper(),f=new Float32Array(1024);for(let w=0;w<1024;w++){const M=w/1023;f[w]=Math.pow(M,7)}u.curve=f;const p=e.createGain();p.gain.value=.3;const g=e.createGain();g.gain.value=.4,h.connect(u),u.connect(p),u.connect(g),p.connect(c.g.gain),g.connect(l.g.gain),h.start(),i.push(h),o.slap=a(c),o.thump=a(l),o.depthSlap=p,o.depthThump=g,o.lfo=h,o.turbine=a(this.osc("sine",7100,n)),o.turbine2=a(this.osc("sine",5350,n));const _=e.createOscillator();_.type="sawtooth",_.frequency.value=79;const m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=650;const d=e.createGain();d.gain.value=0,_.connect(m),m.connect(d),d.connect(n),_.start(),o.tail=a({o:_,g:d})}this.engine=o,this.calloutsDone.clear(),this.lastRA=null}update(t,e,n){if(!this.initialized)return;const i=this.ctx.currentTime,r=.06,a=n.active&&this.enabled;if(this.engineBus.gain.setTargetAtTime(a?1:0,i,a?.4:.25),!a){this.wind.g.gain.setTargetAtTime(0,i,.2),this.roll.g.gain.setTargetAtTime(0,i,.2),this.shakerGain.gain.setTargetAtTime(0,i,.1);return}const o=n.cockpit;this.cabinFilter.frequency.setTargetAtTime(o?this.engineType==="rotor"?2600:1500:16e3,i,.15);const c=o?.55:1,l=this.engine;if(this.engineType==="jet"){const p=e.spec.idleN,g=Math.max(0,(e.engineN-p)/(1-p)),_=e.engineN,m=e.abLevel;l.roar.f.frequency.setTargetAtTime(220+1500*g+400*m,i,r),l.roar.g.gain.setTargetAtTime((.08+.42*Math.pow(g,1.4))*c,i,r),l.hiss.f.frequency.setTargetAtTime(1800+2200*_,i,r),l.hiss.g.gain.setTargetAtTime(.02+.05*g,i,r),l.whine1.o.frequency.setTargetAtTime(1600+3200*_,i,r),l.whine1.g.gain.setTargetAtTime((.012+.018*_)*(o?1.6:1),i,r),l.whine2.o.frequency.setTargetAtTime(2400+4800*_,i,r),l.whine2.g.gain.setTargetAtTime(.006+.008*_,i,r);const d=m>.1?.75+Math.random()*.5:1;l.ab.g.gain.setTargetAtTime(m*.55*d*c,i,.03),l.ab.f.frequency.setTargetAtTime(500+900*m,i,r),l.rumble.g.gain.setTargetAtTime(m*.35*c,i,r)}else if(this.engineType==="turbofan"){const p=e.spec.idleN,g=Math.max(0,(e.engineN-p)/(1-p)),_=e.engineN;l.roar.f.frequency.setTargetAtTime(160+1200*g,i,r),l.roar.g.gain.setTargetAtTime((.06+.34*g*g)*c,i,r),l.hiss.g.gain.setTargetAtTime(.015+.04*g,i,r),l.buzz.o.frequency.setTargetAtTime(30+62*_,i,r),l.buzz.f.frequency.setTargetAtTime(700+900*_,i,r),l.buzz.g.gain.setTargetAtTime(.03*Math.pow(g,2.5)*(o?.5:1.3),i,r),l.fanTone.o.frequency.setTargetAtTime(700+1800*_,i,r),l.fanTone.g.gain.setTargetAtTime(.008+.014*_,i,r),l.whine.o.frequency.setTargetAtTime(4e3+3500*_,i,r),l.whine.g.gain.setTargetAtTime(.004+.006*_,i,r)}else if(this.engineType==="rotor"){const p=e.collective,g=.35+p*.9+e.vrs*.8+Math.max(0,-e.vs)*.04;l.slap.g.gain.setTargetAtTime(.02,i,r),l.thump.g.gain.setTargetAtTime(.05,i,r),l.depthSlap.gain.setTargetAtTime(.22*g*c,i,r),l.depthThump.gain.setTargetAtTime(.42*g,i,r),l.lfo.frequency.setTargetAtTime(17.2*e.rotorRPM,i,r),l.turbine.g.gain.setTargetAtTime(.006*(o?1.8:1),i,r),l.turbine2.g.gain.setTargetAtTime(.004+.004*p,i,r),l.tail.g.gain.setTargetAtTime(.025*c,i,r)}const h=e.ias;this.wind.f.frequency.setTargetAtTime(300+h*7,i,.1),this.wind.g.gain.setTargetAtTime(Math.min(.32,Math.pow(h/190,2)*.28)*(o?.7:1),i,.1);const u=e.onGround?Math.min(1,e.gs/70):0;this.roll.g.gain.setTargetAtTime(u*.35*(.8+Math.random()*.4),i,.05);let f=0;e.kind==="fixedwing"?(f=e.stallBuffet*.25,e.spec.fbw==="airliner"&&e.warnings.stall&&(f=.3)):f=e.vrs*.15,this.shakerGain.gain.setTargetAtTime(f,i,.05),this.updateWarnings(t,e,n)}speak(t,e,n,i="betty",r=1.05){var l,h;if(!this.enabled||!window.speechSynthesis||(l=this.storyVoice)!=null&&l.speaking&&!/^(pull|stall|terr|low|ra[1-5]0)$/.test(e))return;const a=performance.now();if(this.voiceCooldown[e]&&a-this.voiceCooldown[e]<n*1e3)return;this.voiceCooldown[e]=a,(h=this.storyVoice)!=null&&h.speaking&&this.storyVoice.stop();const o=new SpeechSynthesisUtterance(t),c=this.speechVoices[i];c&&(o.voice=c),o.lang="en-US",o.rate=r,o.pitch=i==="betty"?1.15:.85,o.volume=1,window.speechSynthesis.speak(o)}updateWarnings(t,e,n){const i=e.warnings,r=e.spec.hudStyle;e.crashed||(this.toneTimer-=t,r==="fighter"?(i.pullUp?this.speak("Pull up. Pull up.","pull",2.6):i.altitude?this.speak("Altitude. Altitude.","alt",3):i.overG?this.speak("Over G. Over G.","og",3):i.gearHorn&&this.speak("Landing gear.","gear",6),i.stall&&this.toneTimer<=0&&(this.toneTimer=.18,this.beep(1050,.08,.06,"square"))):r==="airliner"?(i.pullUp?this.speak("Pull up!","pull",1.8,"gpws",1):i.stall?(this.speak("Stall. Stall.","stall",2.2,"gpws",1.1),this.toneTimer<=0&&(this.toneTimer=.25,this.beep(2600,.05,.04,"sine"))):i.terrain?this.speak("Terrain, terrain.","terr",3,"gpws"):i.tooLowGear?this.speak("Too low, gear.","tlg",3,"gpws"):i.tooLowFlaps?this.speak("Too low, flaps.","tlf",3,"gpws"):i.sinkRate?this.speak("Sink rate.","sink",2.2,"gpws"):i.bankAngle&&this.speak("Bank angle, bank angle.","bank",3,"gpws"),i.overspeed&&this.toneTimer<=0&&(this.toneTimer=.09,this.beep(900,.03,.05,"square")),(i.flapOverspeed||i.gearOverspeed)&&this.toneTimer<=0&&(this.toneTimer=1.2,this.beep(1300,.12,.05,"sine")),e.onGround&&e.throttle>.6&&e.flapIndex===0&&e.gs<40&&!e.touchdown&&this.speak("Config. Flaps.","cfg",4,"gpws"),this.radioCallouts(e)):(i.pullUp?this.speak("Low altitude! Low altitude!","low",2.5):i.vrs&&this.speak("Settling.","vrs",3),i.overtorque&&this.toneTimer<=0&&(this.toneTimer=.5,this.beep(800,.15,.05,"square"))))}radioCallouts(t){var i;const e=t.getRadarAltFeet();if(t.onGround||t.vs>0){e>1100&&this.calloutsDone.clear(),this.lastRA=e;return}const n=[[1e3,"One thousand"],[500,"Five hundred"],[200,"Minimums"],[100,"One hundred"],[50,"Fifty"],[40,"Forty"],[30,"Thirty"],[20,t.throttle>.08?"Retard. Retard.":"Twenty"],[10,"Ten"]];if(this.lastRA!==null)for(const[r,a]of n)this.lastRA>r&&e<=r&&!this.calloutsDone.has(r)&&(this.calloutsDone.add(r),window.speechSynthesis&&r<=50&&!((i=this.storyVoice)!=null&&i.speaking)&&window.speechSynthesis.cancel(),this.speak(a,`ra${r}`,1,"gpws",r<=50?1.5:1.15));e>1100&&this.calloutsDone.clear(),this.lastRA=e}beep(t,e=.15,n=.08,i="sine"){if(!this.initialized||!this.enabled)return;const r=this.ctx.currentTime,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=i,a.frequency.value=t,o.gain.setValueAtTime(n,r),o.gain.exponentialRampToValueAtTime(5e-4,r+e),a.connect(o),o.connect(this.sfxBus),a.start(r),a.stop(r+e+.02)}burst({dur:t=.5,vol:e=.4,type:n="lowpass",freq:i=800,freqEnd:r=null,buffer:a="white",attack:o=.005,delay:c=0,dest:l=null}){if(!this.initialized||!this.enabled)return;const h=this.ctx.currentTime+c,u=this.ctx.createBufferSource();u.buffer=a==="brown"?this.brown:this.white;const f=this.ctx.createBiquadFilter();f.type=n,f.frequency.setValueAtTime(i,h),r&&f.frequency.exponentialRampToValueAtTime(r,h+t);const p=this.ctx.createGain();p.gain.setValueAtTime(1e-4,h),p.gain.exponentialRampToValueAtTime(e,h+o),p.gain.exponentialRampToValueAtTime(5e-4,h+t),u.connect(f),f.connect(p),p.connect(l||this.sfxBus),u.start(h,Math.random()),u.stop(h+t+.05)}click(){this.burst({dur:.05,vol:.12,type:"bandpass",freq:2500})}playGear(t){this.burst({dur:.6,vol:.12,type:"lowpass",freq:400,buffer:"brown"}),this.burst({dur:.25,vol:.18,type:"bandpass",freq:600,delay:t?3.8:3.2})}playFlaps(){this.burst({dur:1.6,vol:.05,type:"bandpass",freq:900,attack:.3})}playCatapult(){this.burst({dur:2.4,vol:.6,type:"lowpass",freq:1200,freqEnd:200,buffer:"brown",attack:.05}),this.burst({dur:.35,vol:.5,type:"lowpass",freq:300,buffer:"brown"})}playTouchdown(t){const e=Math.min(.6,.15+t*.06);this.burst({dur:.35,vol:e,type:"lowpass",freq:180,buffer:"brown"}),this.burst({dur:.22,vol:e*.4,type:"bandpass",freq:2400})}playArrest(){this.burst({dur:.18,vol:.5,type:"bandpass",freq:1800}),this.burst({dur:2.2,vol:.35,type:"lowpass",freq:500,freqEnd:120,buffer:"brown",delay:.05}),this.beep(220,.6,.06,"sawtooth")}playCrash(){this.burst({dur:3.2,vol:.9,type:"lowpass",freq:1500,freqEnd:60,buffer:"brown",attack:.01}),this.burst({dur:1.2,vol:.5,type:"lowpass",freq:4e3,freqEnd:300,attack:.005})}playThunder(t){this.burst({dur:4,vol:.55,type:"lowpass",freq:300,freqEnd:50,buffer:"brown",attack:.15,delay:t/1e3})}playGateChime(){this.beep(1320,.09,.06),setTimeout(()=>this.beep(1760,.14,.06),90)}playStageFanfare(){this.beep(880,.1,.05),setTimeout(()=>this.beep(1175,.18,.05),120)}masterCaution(){this.beep(1500,.12,.06,"square"),setTimeout(()=>this.beep(1100,.12,.06,"square"),140)}playMusic(t){this.initialized&&this.music.play(t)}stopMusic(){this.music&&this.music.stop()}}class Hv{constructor(t,e){this.ctx=t,this.out=t.createGain(),this.out.gain.value=0;const n=t.createConvolver(),i=t.sampleRate*3.2,r=t.createBuffer(2,i,t.sampleRate);for(let o=0;o<2;o++){const c=r.getChannelData(o);for(let l=0;l<i;l++)c[l]=(Math.random()*2-1)*Math.pow(1-l/i,2.6)}n.buffer=r;const a=t.createGain();a.gain.value=.45,this.out.connect(e),this.out.connect(n),n.connect(a),a.connect(e),this.timer=null,this.kind=null}play(t){if(this.kind===t)return;this.stop(!0),this.kind=t;const e=this.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setValueAtTime(1e-4,e),this.out.gain.exponentialRampToValueAtTime(t==="flight"?.3:t==="storm"?.42:.55,e+2.5);const n={menu:{bpm:74,chords:[[50,53,57],[46,50,53],[53,57,60],[48,52,55]],bars:2,melody:[62,null,69,null,65,null,67,65,62,null,60,null,62,null,null,null],drums:!0},success:{bpm:88,chords:[[53,57,60],[48,52,55],[50,53,57],[46,50,53]],bars:1,melody:[65,69,72,null,72,70,69,67,69,null,65,null,67,null,null,null],drums:!0},fail:{bpm:56,chords:[[50,53,57],[43,46,50],[45,49,52],[50,53,57]],bars:2,melody:null,drums:!1},storm:{bpm:112,chords:[[50,53,57],[51,55,58],[50,53,57],[48,51,56]],bars:1,melody:[62,null,null,63,null,null,62,null,57,null,null,58,null,57,null,null],drums:!0},flight:{bpm:60,chords:[[50,57,62],[46,53,58],[43,50,55],[45,52,57]],bars:2,melody:null,drums:!1}},i=n[t]||n.menu;this.song=i,this.step=0,this.nextTime=this.ctx.currentTime+.1,this.timer=setInterval(()=>this.schedule(),60)}stop(t=!1){this.timer&&clearInterval(this.timer),this.timer=null;const e=this.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setTargetAtTime(1e-4,e,t?.3:1),this.kind=null}schedule(){const t=this.song,e=60/t.bpm/4,n=16*t.bars;for(;this.nextTime<this.ctx.currentTime+.25;){const i=this.step,r=this.nextTime,a=Math.floor(i/n)%t.chords.length,o=t.chords[a];if(i%n===0&&this.pad(o,r,e*n),i%8===0&&this.bass(o[0]-12,r,e*7),t.drums&&(i%16===0&&this.timpani(o[0]-24,r,.5),i%16===8&&this.timpani(o[0]-24,r,.25),i%(n*t.chords.length)>=n*t.chords.length-4&&this.timpani(o[0]-24,r,.2),(i%4===2||i%16>=12&&i%2===0)&&this.snare(r,i%16>=12?.05:.025)),t.melody&&Math.floor(i/16)%2===1){const l=t.melody[i%16];l&&this.horn(l,r,e*3.5)}this.step++,this.nextTime+=e}}pad(t,e,n){const i=this.ctx,r=i.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(500,e),r.frequency.linearRampToValueAtTime(1300,e+n*.5),r.frequency.linearRampToValueAtTime(600,e+n);const a=i.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.06,e+Math.min(1.6,n*.3)),a.gain.setValueAtTime(.06,e+n*.8),a.gain.linearRampToValueAtTime(1e-4,e+n+.6),r.connect(a),a.connect(this.out);for(const o of t)for(const c of[-7,7]){const l=i.createOscillator();l.type="sawtooth",l.frequency.value=nr(o),l.detune.value=c,l.connect(r),l.start(e),l.stop(e+n+.8)}}bass(t,e,n){const i=this.ctx.createOscillator();i.type="triangle",i.frequency.value=nr(t);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.16,e+.04),r.gain.exponentialRampToValueAtTime(.001,e+n),i.connect(r),r.connect(this.out),i.start(e),i.stop(e+n+.05)}timpani(t,e,n){const i=this.ctx,r=i.createOscillator();r.type="sine",r.frequency.setValueAtTime(nr(t)*1.5,e),r.frequency.exponentialRampToValueAtTime(nr(t),e+.12);const a=i.createGain();a.gain.setValueAtTime(n,e),a.gain.exponentialRampToValueAtTime(.001,e+1.4),r.connect(a),a.connect(this.out),r.start(e),r.stop(e+1.5)}snare(t,e){const n=this.ctx,i=Math.floor(n.sampleRate*.12),r=n.createBuffer(1,i,n.sampleRate),a=r.getChannelData(0);for(let h=0;h<i;h++)a[h]=(Math.random()*2-1)*Math.pow(1-h/i,3);const o=n.createBufferSource();o.buffer=r;const c=n.createBiquadFilter();c.type="bandpass",c.frequency.value=1900,c.Q.value=.7;const l=n.createGain();l.gain.value=e,o.connect(c),c.connect(l),l.connect(this.out),o.start(t)}horn(t,e,n){const i=this.ctx,r=i.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(400,e),r.frequency.linearRampToValueAtTime(1800,e+.15),r.Q.value=2;const a=i.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.07,e+.08),a.gain.setValueAtTime(.06,e+n*.7),a.gain.linearRampToValueAtTime(1e-4,e+n),r.connect(a),a.connect(this.out);for(const o of[-5,5]){const c=i.createOscillator();c.type="sawtooth",c.frequency.value=nr(t),c.detune.value=o,c.connect(r),c.start(e),c.stop(e+n+.05)}}}const Dn=Math.PI/180,qa={fighter:{id:"fighter",kind:"fixedwing",name:"海隼 艦載戰鬥機",short:"海隼",role:"艦載多用途戰鬥機",callsign:"VIPER 11",desc:"雙渦扇引擎（含後燃器），數位線傳飛控（FBW）具 G 力與攻角限制，可航母彈射起飛與攔截索著艦。",specs:["最大起飛重量 29.9 t","推力 2×98 kN（AB）","最大 +7.5 G","進場速度 ≈ 140 kts / AoA 8.1°"],mass:20500,wingArea:46.5,span:13.6,CL0:.12,CLa:4,alphaStall:32*Dn,alphaStallNeg:-16*Dn,CD0:.021,k:.12,waveMach:.9,waveDrag:.035,sideForce:.9,thrustDry:124e3,thrustAB:196e3,hasAB:!0,abDetent:.92,spoolUp:1.4,spoolDown:1,idleN:.62,reverser:!1,flaps:[{name:"AUTO",dCL:0,dCD:0,dAlpha:0,maxKts:999},{name:"HALF",dCL:.3,dCD:.02,dAlpha:0,maxKts:250},{name:"FULL",dCL:.55,dCD:.045,dAlpha:0,maxKts:250}],gearCD:.022,gearMaxKts:250,speedbrakeCD:.06,spoilerCL:0,fbw:"fighter",maxG:7.5,minG:-3,overG:11,aoaLimit:26*Dn,qMax:.55,pMax:3.4,rMax:.35,pitchResp:7,rollResp:9,yawCnb:7,yawDamp:2.2,dihedral:.4,pitchStab:.6,qbarFull:3200,attPitchMax:30,attBankMax:55,kbRollGain:.55,kbPitchGain:.8,gearHeight:2.6,bellyHeight:1,tailStrikePitch:15,maxSinkOk:7.6,maxSinkCrash:9.5,bankStrike:14,brakeMu:.5,steerRate:.6,wheelBase:5.4,hook:!0,catapult:!0,vRefKts:140,onSpeedAoA:8.1,camChase:[0,4.6,21],camCockpit:[0,1.15,-5.1],camHead:0,sound:"jet",hudStyle:"fighter",radius:7},airliner:{id:"airliner",kind:"fixedwing",name:"晴空 雙發客機",short:"晴空",role:"雙發渦扇民航客機",callsign:"SKYVAN 302",desc:"雙高旁通渦扇，慢速引擎反應、襟翼六段、反推力與擾流板；需依速度表操作襟翼並遵循 ILS/PAPI 進場。",specs:["重量 64 t","推力 2×118 kN","巡航 M0.78","Vref ≈ 134 kts（FULL 襟翼）"],mass:64e3,wingArea:122.6,span:34.1,CL0:.28,CLa:5.2,alphaStall:15*Dn,alphaStallNeg:-10*Dn,CD0:.023,k:.043,waveMach:.78,waveDrag:.05,sideForce:.7,thrustDry:236e3,thrustAB:236e3,hasAB:!1,abDetent:2,spoolUp:4.2,spoolDown:3,idleN:.21,reverser:!0,flaps:[{name:"UP",dCL:0,dCD:0,dAlpha:0,maxKts:999},{name:"1",dCL:.22,dCD:.006,dAlpha:-.5*Dn,maxKts:230},{name:"1+F",dCL:.4,dCD:.012,dAlpha:-1*Dn,maxKts:215},{name:"2",dCL:.58,dCD:.022,dAlpha:-1.5*Dn,maxKts:200},{name:"3",dCL:.75,dCD:.032,dAlpha:-2*Dn,maxKts:185},{name:"FULL",dCL:1,dCD:.05,dAlpha:-2.5*Dn,maxKts:177}],gearCD:.018,gearMaxKts:250,speedbrakeCD:.03,spoilerCL:.12,fbw:"airliner",maxG:2.5,minG:-1,overG:3.8,aoaLimit:99,qMax:.13,pMax:.27,rMax:.12,pitchResp:2.6,rollResp:2.4,yawCnb:3.2,yawDamp:1.4,dihedral:1.1,pitchStab:2.2,qbarFull:2600,attPitchMax:15,attBankMax:25,kbRollGain:1,kbPitchGain:.8,gearHeight:3.45,bellyHeight:2,tailStrikePitch:11.5,maxSinkOk:3,maxSinkCrash:5.5,bankStrike:8,brakeMu:.45,steerRate:.35,wheelBase:12.6,hook:!1,catapult:!1,vRefKts:134,vRotateKts:145,camChase:[0,8.5,58],camCockpit:[0,2.15,-16.6],sound:"turbofan",hudStyle:"airliner",radius:17},helicopter:{id:"helicopter",kind:"helicopter",name:"海燕 搜救直昇機",short:"海燕",role:"通用運輸 / 搜救直昇機",callsign:"RESCUE 21",desc:"四葉主旋翼 + 尾旋翼，具地面效應、有效轉換升力（ETL）、渦環狀態（VRS）、扭力限制；集體桿控制升力，週期桿控制姿態。",specs:["重量 8.2 t","旋翼直徑 16.4 m","巡航 150 kts / Vne 193 kts","懸停集體桿 ≈ 60%"],mass:8200,rotorRadius:8.18,maxThrustRatio:1.62,flatPlate:5.2,vertDamp:.48,attPitchMax:24,attBankMax:35,kbRollGain:1,kbPitchGain:1,kbYawGain:1,pedalYawRate:1.35,attResp:3.6,rateResp:8,gearHeight:1.95,maxSinkOk:3,maxSinkCrash:5,bankStrike:12,vneKts:193,camChase:[0,6,26],camCockpit:[0,1,-3.6],sound:"rotor",hudStyle:"helicopter",radius:9}},Vv=["fighter","airliner","helicopter"],Wv={fighter:[{id:"campaign",name:"完整三段式戰役",desc:"航艦彈射起飛 → 雲海穿環 → 峽谷低空突防 → 風暴側風返航 → 攔截索著艦評分"},{id:"carrier",name:"航艦著艦特訓（Case I 直線進場）",desc:"於艦尾後方 2.6 km、3.5° 下滑道開始，依 IFLOLS 光學助降系統（肉球）勾掛 3 號攔截索"},{id:"free",name:"自由飛行",desc:"從彈射器出發，無任務限制，自由練習特技與起降"}],airliner:[{id:"pattern",name:"起落航線（Traffic Pattern）",desc:"跑道 36 起飛 → 右側起落航線（爬升、側風邊、順風邊、基線邊）→ ILS 進場 → 完全停止"},{id:"approach",name:"ILS 最後進場",desc:"距跑道頭 6 km、FULL 襟翼、起落架放下，沿 3° 下滑道參考 PAPI 燈落地並煞停"},{id:"free",name:"自由飛行",desc:"從跑道頭出發，自由飛行與起降練習"}],helicopter:[{id:"rescue",name:"海上平台搜救",desc:"航艦甲板起飛 → 飛往外海鑽油平台 → 降落直昇機坪接運人員 → 返航降落航艦"},{id:"hover",name:"懸停特訓",desc:"於航艦左舷外標示框內穩定懸停 15 秒，再降回甲板"},{id:"free",name:"自由飛行",desc:"從航艦甲板出發，自由練習懸停、轉換飛行與降落"}]},bs={yuan:{name:"沈予安",age:26,role:"戰鬥機飛行員",color:"#5aa9e6",quote:"總要有人先飛進去。",pitch:1.12,rate:1.08,gender:"m"},qing:{name:"林海晴",age:34,role:"搜救直昇機機長",color:"#f08a4b",quote:"這次，我等。",pitch:1,rate:1.02,gender:"f"},ping:{name:"周正平",age:58,role:"客機機長",color:"#d8c38a",quote:"各位旅客，我們要回家了。",pitch:.72,rate:.92,gender:"m"},kun:{name:"周坤",age:29,role:"三號平台工程師",color:"#f2c94c",quote:"這裡還有十二個人。",pitch:.95,rate:1,gender:"m"},narr:{name:"",role:"",color:"#cfe0ee",pitch:1,rate:.95,gender:"f"}},Pt=(s,t,e)=>({id:s,who:t,text:e}),Xv=[Pt("p1","narr","颱風提前轉向，三號鑽油平台來不及撤離。"),Pt("p2","narr","海上只剩一艘船，島上只剩一條跑道。"),Pt("p4","kun","這裡是三號平台，連我，十二個人。有人聽得到嗎？")],In=["fighter","helicopter","airliner"],Oo=s=>{var t;return((t=s.fighter)==null?void 0:t.recon)!=="poor"},Ta=s=>{var t;return((t=s.helicopter)==null?void 0:t.saved)!==11},Tn={fighter:{no:"第一章",title:"探路",who:"yuan",mode:"campaign",intro:"第一次單獨飛進風暴。他要在風暴封住海面之前，替所有人找出一條能走的路。",effect:"穿過 10 個以上導航環，航路才完整；缺口越多，第二章的亂流越強。",brief:()=>[Pt("f_b1","qing","聽到了，三號平台。可是沒有航路資料，我的直昇機出不去。"),Pt("f_b2","yuan","那我先飛一趟，把路找出來。"),Pt("f_b3","qing","予安，風暴離我們只剩四十分鐘。"),Pt("f_b4","yuan","總要有人先飛進去。")],start:()=>[Pt("f_1","qing","甲板淨空。油門推滿，隨時可以彈射。")],steps:{"S1-1":()=>[Pt("f_2","yuan","升空。開始記錄航路。")],"S1-3":()=>[Pt("f_3","kun","我看到你的航跡了！大家都擠到窗邊來了。")],"S2-1":()=>[Pt("f_4","yuan","進峽谷。雷達看不到的路，只能用眼睛找。")],"S2-3":()=>[Pt("f_5","qing","注意兩側岩壁，別貼太近。")],"S3-1":()=>[Pt("f_6","yuan","雲牆就在前面，它來得比預報快。")],"S3-3":()=>[Pt("f_7","kun","如果趕不回來，就別管我們了。"),Pt("f_8","yuan","別說這種話。等我們。")],trap:()=>[Pt("f_9","qing","我看到你了。起落架、尾鉤放下，慢慢來，我在這裡。")]},miss:Pt("f_m","yuan","可惡，這一段沒記錄到。"),bolter:Pt("f_bo","qing","沒勾到！全推力，再來一次。"),win:s=>Oo(s)?[Pt("f_w1","yuan","航路資料傳過去了。海晴，換妳了。")]:[Pt("f_w2","yuan","資料有缺口。海晴，妳那一段會很顛，對不起。")],crash:()=>[Pt("f_x","qing","予安？予安，回答我。")]},helicopter:{no:"第二章",title:"接人",who:"qing",mode:"rescue",intro:"兩年前，她提早起飛，有一個人沒有上來。今天，平台上有十二個人在等。",effect:"要不要等最後一個人，由你決定。等，風暴就會追上來。",brief:s=>[Oo(s)?Pt("h_b1","qing","航路很完整。予安，謝了。"):Pt("h_b1x","qing","航路斷了好幾段，只能邊飛邊猜了。"),Pt("h_b2","yuan","學姊，妳的手在抖。"),Pt("h_b3","qing","兩年前我提早起飛，有一個人沒上來。"),Pt("h_b4","yuan","所以這次？"),Pt("h_b5","qing","這次，我等。")],start:()=>[Pt("h_1","kun","我們都在停機坪旁邊，聽到旋翼聲就出來。")],steps:{"pad:platform":s=>[Pt("h_2","qing","離艦。往東南方，看到井架就是了。"),Oo(s)?Pt("h_3","yuan","沿著我的航路飛，氣流比較穩。"):Pt("h_3x","yuan","那一段我沒探到，小心亂流。")],near:()=>[Pt("h_4","kun","看到妳了！大家，往停機坪走！")],board:()=>[Pt("h_5","qing","艙門開了。一個一個來，別擠。")],wait:()=>[Pt("h_6","kun","十一個都上去了。別等我，我得去關最後一道閥門。"),Pt("h_7","qing","周坤，快跑！")],saved:()=>[Pt("h_8","kun","到了……妳真的等了。"),Pt("h_9","qing","坐好，風暴追上來了。")],left:()=>[Pt("h_10","qing","對不起。我一定會回來。"),Pt("h_11","kun","十一個人，很夠了。快走。")],"pad:carrier":()=>[Pt("h_12","yuan","甲板燈全開了。往有光的地方飛。")]},win:s=>Ta(s)?[Pt("h_w1","qing","十二個人，全員到齊。")]:[Pt("h_w2","qing","十一個人。還差一個。")],crash:()=>[Pt("h_x","yuan","學姊！學姊，回話！")]},airliner:{no:"第三章",title:"回家",who:"ping",mode:"approach",intro:"今天是他退休前的最後一趟。旅客名單上，有一個他沒想到會看見的名字。",effect:"第二章救了幾個人，會決定這趟航班載著誰、天氣如何，以及故事怎麼結束。",brief:s=>Ta(s)?[Pt("a_b1","yuan","周機長，十二位旅客轉到您的班機，這是名單。"),Pt("a_b2","ping","周坤。這是我兒子。"),Pt("a_b3","yuan","要不要換人飛？"),Pt("a_b4","ping","不用。我答應過他，退休以前要載他一次。")]:[Pt("a_b1x","ping","名單上寫十二位，怎麼只有十一位登機？"),Pt("a_b2x","yuan","還有一位留在平台上。他叫周坤。"),Pt("a_b3x","ping","那是我兒子。"),Pt("a_b4x","ping","先把這十一個人送到家。然後，我要回去接他。")],start:()=>[Pt("a_1","ping","各位旅客，我們要回家了。")],steps:{mid:s=>Ta(s)?[Pt("a_2","kun","爸，是你在開嗎？"),Pt("a_3","ping","繫好安全帶。機長在忙。")]:[Pt("a_2x","yuan","機長，平台還有訊號。他還在。"),Pt("a_3x","ping","收到。叫他撐住。")],low:()=>[Pt("a_4","ping","看到跑道燈了。")],touchdown:()=>[Pt("a_5","ping","落地了。")]},win:()=>[Pt("a_w","ping","各位，歡迎回家。")],crash:()=>[Pt("a_x","yuan","機長？有人聽得到嗎？")]}};function Ch(s){var t;if(!((t=s.airliner)!=null&&t.done))return null;if(Ta(s)){const e=s.airliner.soft;return{title:"結局　全員回家",lines:[e?Pt("e_1","kun","爸，你落地好輕。"):Pt("e_1x","kun","爸，你落地有點重。"),e?Pt("e_2","ping","你小時候睡著了，我都是這樣把你放到床上的。"):Pt("e_2x","ping","看到你的名字以後，手就一直抖。"),Pt("e_3","qing","十二個，都到家了。"),Pt("e_4","narr","後來沒有人記得那是什麼飛機。他們只記得，有人來接他們。")]}}return{title:"結局　還差一個",lines:[Pt("e_5","ping","十一位，全員下機。"),Pt("e_6","qing","周機長，風眼天亮會經過平台，只有二十分鐘。"),Pt("e_7","ping","夠了。"),Pt("e_8","qing","這次，我會等到最後。"),Pt("e_9","narr","航線，還沒有結束。")],hint:"回到第二章，這次等他十秒。"}}const qv=""+new URL("kun_0-DifeDiSk.webp",import.meta.url).href,$v=""+new URL("kun_1-CTjsA-vC.webp",import.meta.url).href,Yv=""+new URL("kun_2-DIDPEu9y.webp",import.meta.url).href,Zv=""+new URL("kun_b-DdD4Zl14.webp",import.meta.url).href,Kv=""+new URL("ping_0-CksS8JpL.webp",import.meta.url).href,Jv=""+new URL("ping_1-BBgd0JCs.webp",import.meta.url).href,jv=""+new URL("ping_2-BREQ1MnK.webp",import.meta.url).href,Qv=""+new URL("ping_b-BnymlydK.webp",import.meta.url).href,tx=""+new URL("qing_0-CTSZx-Ar.webp",import.meta.url).href,ex=""+new URL("qing_1-D3qhk2-7.webp",import.meta.url).href,nx=""+new URL("qing_2-DGjIVIho.webp",import.meta.url).href,ix=""+new URL("qing_b-CVlqiMXJ.webp",import.meta.url).href,sx=""+new URL("yuan_0-DMnBSO4Z.webp",import.meta.url).href,rx=""+new URL("yuan_1-BzseD5d7.webp",import.meta.url).href,ax=""+new URL("yuan_2-B0IwonUs.webp",import.meta.url).href,ox=""+new URL("yuan_b-BRi2q0It.webp",import.meta.url).href,Fu=Object.assign({"./characters/kun_0.webp":qv,"./characters/kun_1.webp":$v,"./characters/kun_2.webp":Yv,"./characters/kun_b.webp":Zv,"./characters/ping_0.webp":Kv,"./characters/ping_1.webp":Jv,"./characters/ping_2.webp":jv,"./characters/ping_b.webp":Qv,"./characters/qing_0.webp":tx,"./characters/qing_1.webp":ex,"./characters/qing_2.webp":nx,"./characters/qing_b.webp":ix,"./characters/yuan_0.webp":sx,"./characters/yuan_1.webp":rx,"./characters/yuan_2.webp":ax,"./characters/yuan_b.webp":ox}),ir=(s,t)=>Fu[`./characters/${s}_${t}.webp`];function sr(s,t=""){return ir(s,0)?`<div class="portrait ${t}"><img src="${ir(s,0)}" alt=""><img class="m1" src="${ir(s,1)}" alt=""><img class="m2" src="${ir(s,2)}" alt=""><img class="bl" src="${ir(s,"b")}" alt=""></div>`:""}Object.values(Fu).forEach(s=>{new Image().src=s});const lx=""+new URL("a_1-BWt18AZr.mp3",import.meta.url).href,cx=""+new URL("a_2-Bw0wZ_g3.mp3",import.meta.url).href,hx=""+new URL("a_2x-CzxT6WNY.mp3",import.meta.url).href,ux=""+new URL("a_3-Bs5UTLvJ.mp3",import.meta.url).href,fx=""+new URL("a_3x-CVjBdVSE.mp3",import.meta.url).href,dx=""+new URL("a_4-BrZj9Qbh.mp3",import.meta.url).href,px=""+new URL("a_5-u1N-BaMr.mp3",import.meta.url).href,mx=""+new URL("a_b1-DkAXpOAt.mp3",import.meta.url).href,gx=""+new URL("a_b1x-BthVjAnU.mp3",import.meta.url).href,_x=""+new URL("a_b2-BB7_lXnP.mp3",import.meta.url).href,vx=""+new URL("a_b2x-BRyRXHtN.mp3",import.meta.url).href,xx=""+new URL("a_b3-Dwye5o4M.mp3",import.meta.url).href,Mx=""+new URL("a_b3x-18ysZzG7.mp3",import.meta.url).href,yx=""+new URL("a_b4-BiJ88Q7B.mp3",import.meta.url).href,Sx=""+new URL("a_b4x-CahYBOBV.mp3",import.meta.url).href,bx=""+new URL("a_w-Bom0tDQh.mp3",import.meta.url).href,wx=""+new URL("a_x-CX-6uLXQ.mp3",import.meta.url).href,Tx=""+new URL("e_1-SrQT_bqs.mp3",import.meta.url).href,Ex=""+new URL("e_1x-DUtGuoTY.mp3",import.meta.url).href,Ax=""+new URL("e_2-DKii6OPw.mp3",import.meta.url).href,Rx=""+new URL("e_2x-DGrREDkU.mp3",import.meta.url).href,Cx=""+new URL("e_3-Big8uzjy.mp3",import.meta.url).href,Px=""+new URL("e_4-B91DK3-q.mp3",import.meta.url).href,Lx=""+new URL("e_5-Bca9DGv2.mp3",import.meta.url).href,Dx=""+new URL("e_6-ovy3SHSQ.mp3",import.meta.url).href,Ix=""+new URL("e_7-DM_4ULdU.mp3",import.meta.url).href,Ux=""+new URL("e_8-C7v-S3oi.mp3",import.meta.url).href,Nx=""+new URL("e_9-mxcTVIcZ.mp3",import.meta.url).href,Fx=""+new URL("f_1-BxDi_wIK.mp3",import.meta.url).href,kx=""+new URL("f_2-BV0LIZZb.mp3",import.meta.url).href,Ox=""+new URL("f_3-Ba8YgAO3.mp3",import.meta.url).href,Bx=""+new URL("f_4-CfVFC6Yb.mp3",import.meta.url).href,zx=""+new URL("f_5-UxhjZqV1.mp3",import.meta.url).href,Gx=""+new URL("f_6-vS3yTtJy.mp3",import.meta.url).href,Hx=""+new URL("f_7-DWVixavH.mp3",import.meta.url).href,Vx=""+new URL("f_8-DX11gj-s.mp3",import.meta.url).href,Wx=""+new URL("f_9-D3tX8r8X.mp3",import.meta.url).href,Xx=""+new URL("f_b1-B-uxIlbA.mp3",import.meta.url).href,qx=""+new URL("f_b2-B7XehdYq.mp3",import.meta.url).href,$x=""+new URL("f_b3-Ck3pDwtu.mp3",import.meta.url).href,Yx=""+new URL("f_b4-DofUVjiD.mp3",import.meta.url).href,Zx=""+new URL("f_bo-Cxim6yYp.mp3",import.meta.url).href,Kx=""+new URL("f_m-DSy6wyui.mp3",import.meta.url).href,Jx=""+new URL("f_w1-BDbaJ6FZ.mp3",import.meta.url).href,jx=""+new URL("f_w2-DIbWmWA0.mp3",import.meta.url).href,Qx=""+new URL("f_x-BNoSop-_.mp3",import.meta.url).href,tM=""+new URL("h_1-B4kSBsX5.mp3",import.meta.url).href,eM=""+new URL("h_10-Bska6IVi.mp3",import.meta.url).href,nM=""+new URL("h_11-nzrZP1OF.mp3",import.meta.url).href,iM=""+new URL("h_12-BPNj_xoG.mp3",import.meta.url).href,sM=""+new URL("h_2-BBTKEvW2.mp3",import.meta.url).href,rM=""+new URL("h_3-DrgBQpxO.mp3",import.meta.url).href,aM=""+new URL("h_3x-Cl-yKLMm.mp3",import.meta.url).href,oM=""+new URL("h_4-B56RmcAm.mp3",import.meta.url).href,lM=""+new URL("h_5-BrAnHTit.mp3",import.meta.url).href,cM=""+new URL("h_6-Dl_uE3TU.mp3",import.meta.url).href,hM=""+new URL("h_7-D9XkCIfI.mp3",import.meta.url).href,uM=""+new URL("h_8-CM7pzHQD.mp3",import.meta.url).href,fM=""+new URL("h_9-BvvVrIVk.mp3",import.meta.url).href,dM=""+new URL("h_b1-BgAnR3-M.mp3",import.meta.url).href,pM=""+new URL("h_b1x-DpVMOVEv.mp3",import.meta.url).href,mM=""+new URL("h_b2-CIUO-2Yx.mp3",import.meta.url).href,gM=""+new URL("h_b3-4ulLlIRR.mp3",import.meta.url).href,_M=""+new URL("h_b4-BVkRJ4wT.mp3",import.meta.url).href,vM=""+new URL("h_b5-CRcWOuO2.mp3",import.meta.url).href,xM=""+new URL("h_w1-BkbBYD8d.mp3",import.meta.url).href,MM=""+new URL("h_w2-Bsu15P9t.mp3",import.meta.url).href,yM=""+new URL("h_x-DjW-DjxS.mp3",import.meta.url).href,SM=""+new URL("p1-B90tsFW6.mp3",import.meta.url).href,bM=""+new URL("p2-BNpTXnsN.mp3",import.meta.url).href,wM=""+new URL("p3-HWca471m.mp3",import.meta.url).href,TM=""+new URL("p4-CQNDxxqU.mp3",import.meta.url).href,EM=Object.assign({"./voice/a_1.mp3":lx,"./voice/a_2.mp3":cx,"./voice/a_2x.mp3":hx,"./voice/a_3.mp3":ux,"./voice/a_3x.mp3":fx,"./voice/a_4.mp3":dx,"./voice/a_5.mp3":px,"./voice/a_b1.mp3":mx,"./voice/a_b1x.mp3":gx,"./voice/a_b2.mp3":_x,"./voice/a_b2x.mp3":vx,"./voice/a_b3.mp3":xx,"./voice/a_b3x.mp3":Mx,"./voice/a_b4.mp3":yx,"./voice/a_b4x.mp3":Sx,"./voice/a_w.mp3":bx,"./voice/a_x.mp3":wx,"./voice/e_1.mp3":Tx,"./voice/e_1x.mp3":Ex,"./voice/e_2.mp3":Ax,"./voice/e_2x.mp3":Rx,"./voice/e_3.mp3":Cx,"./voice/e_4.mp3":Px,"./voice/e_5.mp3":Lx,"./voice/e_6.mp3":Dx,"./voice/e_7.mp3":Ix,"./voice/e_8.mp3":Ux,"./voice/e_9.mp3":Nx,"./voice/f_1.mp3":Fx,"./voice/f_2.mp3":kx,"./voice/f_3.mp3":Ox,"./voice/f_4.mp3":Bx,"./voice/f_5.mp3":zx,"./voice/f_6.mp3":Gx,"./voice/f_7.mp3":Hx,"./voice/f_8.mp3":Vx,"./voice/f_9.mp3":Wx,"./voice/f_b1.mp3":Xx,"./voice/f_b2.mp3":qx,"./voice/f_b3.mp3":$x,"./voice/f_b4.mp3":Yx,"./voice/f_bo.mp3":Zx,"./voice/f_m.mp3":Kx,"./voice/f_w1.mp3":Jx,"./voice/f_w2.mp3":jx,"./voice/f_x.mp3":Qx,"./voice/h_1.mp3":tM,"./voice/h_10.mp3":eM,"./voice/h_11.mp3":nM,"./voice/h_12.mp3":iM,"./voice/h_2.mp3":sM,"./voice/h_3.mp3":rM,"./voice/h_3x.mp3":aM,"./voice/h_4.mp3":oM,"./voice/h_5.mp3":lM,"./voice/h_6.mp3":cM,"./voice/h_7.mp3":hM,"./voice/h_8.mp3":uM,"./voice/h_9.mp3":fM,"./voice/h_b1.mp3":dM,"./voice/h_b1x.mp3":pM,"./voice/h_b2.mp3":mM,"./voice/h_b3.mp3":gM,"./voice/h_b4.mp3":_M,"./voice/h_b5.mp3":vM,"./voice/h_w1.mp3":xM,"./voice/h_w2.mp3":MM,"./voice/h_x.mp3":yM,"./voice/p1.mp3":SM,"./voice/p2.mp3":bM,"./voice/p3.mp3":wM,"./voice/p4.mp3":TM}),ku={};for(const[s,t]of Object.entries(EM))ku[s.split("/").pop().replace(/\.\w+$/,"")]=t;const AM=/hsiaochen|hsiaoyu|hanhan|yating|xiaoxiao|曉|雅婷|涵涵|mei-?jia|female|google/i,RM=/yunjhe|zhiwei|yunxi|yunyang|雲|志威|male/i;class CM{constructor(t){var e;this.audio=t,this.speaking=!1,this.token=0,this.speed=1.25;try{this.speed=+localStorage.getItem("grasp_wing_speed")||1.25}catch{}(e=window.speechSynthesis)==null||e.getVoices()}pickVoice(t){var r;const e=((r=window.speechSynthesis)==null?void 0:r.getVoices())||[];let n=e.filter(a=>/zh[-_]TW/i.test(a.lang));n.length||(n=e.filter(a=>/^(zh|cmn)/i.test(a.lang)));const i=t==="f"?AM:RM;return n.find(a=>i.test(a.name)&&(t==="f"||!/female/i.test(a.name)))||n[0]||null}stop(){var t,e,n,i;this.token++,this.speaking=!1,(t=this.finish)==null||t.call(this),this.finish=null,this.el&&(this.el.onended=this.el.onerror=null,this.el.pause()),this.el=null,(e=window.speechSynthesis)==null||e.cancel(),(i=(n=this.audio).duck)==null||i.call(n,!1)}async say(t,{radio:e=!1}={}){var o,c,l,h;this.stop();const n=this.token,i=bs[t.who];this.speaking=!0,(c=(o=this.audio).duck)==null||c.call(o,!0),e&&this.audio.initialized&&this.audio.enabled&&this.audio.burst({dur:.12,vol:.12,type:"bandpass",freq:2200});const r=(700+t.text.length*170)/this.speed,a=ku[t.id];await new Promise(u=>{if(this.finish=u,!this.audio.enabled){setTimeout(u,r);return}if(a){this.playFile(a,e,u,r);return}const f=this.pickVoice(i.gender);if(!f){setTimeout(u,r);return}const p=new SpeechSynthesisUtterance(t.text.replace(/……/g,"，"));p.voice=f,p.lang=f.lang,p.pitch=i.pitch,p.rate=i.rate*this.speed,p.volume=1;const g=performance.now(),_=()=>setTimeout(u,Math.max(0,Math.min(r,1600)-(performance.now()-g)));p.onend=_,p.onerror=()=>setTimeout(u,Math.max(0,r-(performance.now()-g))),this.utter=p,window.speechSynthesis.speak(p),setTimeout(u,r*2+2500)}),n===this.token&&(this.speaking=!1,this.finish=null,(h=(l=this.audio).duck)==null||h.call(l,!1))}cycleSpeed(){const t=[1.25,1.6,2];this.speed=t[(t.indexOf(this.speed)+1)%t.length];try{localStorage.setItem("grasp_wing_speed",this.speed)}catch{}return this.el&&(this.el.playbackRate=this.speed),this.speedLabel}get speedLabel(){return{1.25:"標準",1.6:"1.5 倍",2:"2 倍"}[this.speed]||"標準"}playFile(t,e,n,i){const r=new Audio(t);r.preservesPitch=!0,r.playbackRate=this.speed,this.el=r,r.onended=n,r.onerror=()=>setTimeout(n,i);const a=this.audio.ctx;if(a&&a.state==="running"){let o=a.createMediaElementSource(r);const c=(h,u)=>{const f=a.createBiquadFilter();f.type=h,f.frequency.value=u,o.connect(f),o=f};e&&(c("highpass",380),c("lowpass",3400));const l=a.createGain();l.gain.value=1.4,o.connect(l),l.connect(a.destination)}r.play().catch(()=>setTimeout(n,i))}}const Ph="grasp_wing_story_v1";class PM{constructor(t){this.h=t,this.voice=new CM(t.audio),t.audio.storyVoice=this.voice,this.active=null,this.screen="",this.sel=0,this.queue=[],this.fired=new Set,this.tiltReady=!0,this.load(),this.root=document.createElement("section"),this.root.id="story",document.getElementById("app").appendChild(this.root),this.radio=document.createElement("div"),this.radio.id="radio",this.radio.className="hidden",document.getElementById("app").appendChild(this.radio),window.addEventListener("keydown",e=>this.onKey(e),!0)}load(){this.prog={};try{this.prog=JSON.parse(localStorage.getItem(Ph))||{}}catch{}}save(){try{localStorage.setItem(Ph,JSON.stringify(this.prog))}catch{}}get open(){return!!this.screen}show(t,e){this.screen=t,this.root.className="on s-"+t,this.root.innerHTML=e,document.body.classList.add("in-story")}hide(){this.screen="",this.voice.stop(),this.root.className="",this.root.innerHTML="",document.body.classList.remove("in-story")}on(t,e){this.root.querySelectorAll(t).forEach(n=>n.addEventListener("click",i=>{i.stopPropagation(),e(n)}))}title(){this.active=null,this.scene=null,this.voice.stop();const t=Object.keys(this.prog).length>0;this.show("title",`
      <div class="title-block">
        <h1>握翼航線</h1>
        <p class="tag">握在手裡的不是飛機，是別人回家的路。</p>
        <nav>
          ${t?'<button data-a="go" class="main">繼續故事</button><button data-a="new">重新開始</button>':'<button data-a="new" class="main">開始故事</button>'}
          <button data-a="free">自由挑戰與設定</button>
          <button data-a="usb">連接體感控制器</button>
        </nav>
        <p class="usb-state"></p>
      </div>`),this.on("button",e=>{this.h.audio.init();const n=e.dataset.a;n==="new"&&(this.prog={},this.save(),this.play("prologue",Xv,()=>this.select())),n==="go"&&this.select(),n==="free"&&(this.hide(),this.h.openFree()),n==="usb"&&this.h.connect()})}status(t){const e=this.root.querySelector(".usb-state");e&&(e.textContent=t)}select(t){this.active=null,this.scene=null,this.voice.stop();const e=In.findIndex(i=>{var r;return!((r=this.prog[i])!=null&&r.done)});this.sel=t??(e<0?0:e);const n=Ch(this.prog);this.show("select",`
      <div class="hero"></div>
      <div class="info"></div>
      <div class="bar"><button data-a="back">回首頁</button>
        <div class="thumbs">${In.map((i,r)=>{const a=Tn[i],o=this.prog[i];return`<button class="who" data-i="${r}" style="--c:${bs[a.who].color}">${sr(a.who)}<span>${a.no}${o!=null&&o.done?`<b>${o.grade}</b>`:""}</span></button>`}).join("")}</div>
        ${n?'<button data-a="end">看結局</button>':'<span class="tip">← → 選人物，↑ ↓ 選難度，Enter 出發</span>'}</div>`),this.on(".who",i=>{const r=+i.dataset.i;r===this.sel?this.begin(In[r]):this.highlight(r)}),this.on("[data-a=back]",()=>this.title()),this.on("[data-a=end]",()=>this.ending()),this.highlight(this.sel)}highlight(t){this.sel=(t+In.length)%In.length;const e=In[this.sel],n=Tn[e];this.root.querySelectorAll(".who").forEach((r,a)=>r.classList.toggle("sel",a===this.sel));const i=bs[n.who];this.root.style.setProperty("--c",i.color),this.root.querySelector(".hero").innerHTML=sr(n.who),this.root.querySelector(".info").innerHTML=`
      <div class="role">${i.role}，${i.age} 歲</div>
      <h2>${i.name}</h2>
      <p class="qt">「${i.quote}」</p>
      <div class="ch">${n.no}　${n.title}</div>
      <p>${n.intro}</p>
      <p class="fx">${n.effect}</p>
      <p class="ac">座機：${qa[e].name}</p>
      <div class="diff"><button data-d="easy">簡易</button><button data-d="hard" class="hard">困難</button></div><p class="diff-tip"></p>
      <button class="go">出發</button>`,this.on(".diff button",r=>this.h.setDifficulty(r.dataset.d)),this.h.setDifficulty(this.h.difficulty()),this.on(".go",()=>this.begin(e)),this.h.preview(e)}play(t,e,n,i=""){this.scene={lines:e,i:-1,done:n},this.show("talk",`${i?`<div class="scene-title">${i}</div>`:""}
      <div class="talk"><div class="face"></div><div class="tx"><div class="nm"></div><p></p></div></div>
      <div class="talk-bar"><span>空白鍵、點擊或控制器按鍵繼續</span><button data-a="speed">語速：<b>${this.voice.speedLabel}</b>（X）</button><button data-a="skip">跳過（Esc）</button></div>`),this.root.classList.add("k-"+t),this.on("[data-a=skip]",()=>this.endScene()),this.on("[data-a=speed]",()=>this.speed()),this.root.onclick=()=>this.nextLine(),this.nextLine()}async nextLine(){var a,o;const t=this.scene;if(!t)return;if((o=(a=this.h.audio).click)==null||o.call(a),t.i++,t.i>=t.lines.length)return this.endScene();const e=t.lines[t.i],n=t.i,i=bs[e.who],r=this.root.querySelector(".talk");r.className="talk"+(e.who==="narr"?" narr":" speaking"),r.style.setProperty("--c",i.color),r.querySelector(".face").innerHTML=sr(e.who),r.querySelector(".nm").innerHTML=i.name?`${i.name}<small>${i.role}</small>`:"",r.querySelector("p").textContent=e.text,await this.voice.say(e,{radio:e.who==="kun"}),!(this.scene!==t||t.i!==n)&&(r.classList.remove("speaking"),clearTimeout(this.auto),this.auto=setTimeout(()=>{this.scene===t&&t.i===n&&this.nextLine()},380/this.voice.speed))}speed(){const t=this.voice.cycleSpeed(),e=this.root.querySelector("[data-a=speed] b");e&&(e.textContent=t)}endScene(){var e;const t=this.scene;this.scene=null,clearTimeout(this.auto),this.root.onclick=null,this.voice.stop(),(e=t==null?void 0:t.done)==null||e.call(t)}begin(t){const e=Tn[t];this.h.audio.init(),this.h.preview(t),this.play("brief",e.brief(this.prog),()=>{this.hide(),this.launch(t)},`${e.no}　${e.title}`)}launch(t){var e,n;this.active=t,this.h.start(t,Tn[t].mode,{recon:((e=this.prog.fighter)==null?void 0:e.recon)||"good",saved:((n=this.prog.helicopter)==null?void 0:n.saved)||12})}onStart(){this.queue=[],this.fired=new Set,this.lastStep=null,this.misses=0,this.closeRadio(),this.active&&this.say(Tn[this.active].start(this.prog))}once(t,e){var i;if(this.fired.has(t))return;const n=(i=Tn[this.active])==null?void 0:i.steps[t];n&&(this.fired.add(t),this.say(n(this.prog),e))}say(t,e=!1){e&&(this.queue=[],this.voice.stop(),this.radioBusy=!1),this.queue.push(...t.map(n=>({l:n,t:performance.now()}))),this.pump()}async pump(){if(this.radioBusy||this.paused)return;let t;for(;(t=this.queue.shift())&&performance.now()-t.t>14e3;);if(!t){this.radio.classList.add("hidden");return}this.radioBusy=!0;const e=this.run=(this.run||0)+1,n=bs[t.l.who];this.radio.style.setProperty("--c",n.color),this.radio.className="speaking",this.radio.innerHTML=`<div class="face">${sr(t.l.who)}</div><div class="tx"><div class="nm">${n.name}<i><b></b><b></b><b></b><b></b></i></div><p>${t.l.text}</p></div>`,await this.voice.say(t.l,{radio:!0}),e===this.run&&(this.radio.className="",await new Promise(i=>setTimeout(i,400)),e===this.run&&(this.radioBusy=!1,this.pump()))}closeRadio(){this.run=(this.run||0)+1,this.radioBusy=!1,this.queue=[],this.voice.stop(),this.radio.className="hidden"}setPaused(t){this.paused=t,t?(this.run++,this.radioBusy=!1,this.voice.stop(),this.radio.classList.add("hidden")):this.pump()}update(t,e){if(!this.active||t.phase!=="ACTIVE")return;const n=t.current;if(n&&n!==this.lastStep){this.lastStep=n;const i=n.type==="gate"?n.name:n.type==="pad"?`pad:${n.target}`:n.type;this.once(i,n.type==="wait")}if((n==null?void 0:n.type)==="pad"&&n.target==="platform"){const i=t.getActiveTarget();i&&i.pos.distanceTo(e.position)<650&&this.once("near")}if(this.active==="airliner"){const i=t.getActiveTarget();if(i&&!e.onGround){const r=i.pos.distanceTo(e.position);r<4700&&this.once("mid"),r<1500&&this.once("low")}e.touchdown&&this.once("touchdown",!0)}}onEvent(t,e){if(!this.active)return;const n=Tn[this.active];if(t==="miss"&&n.miss&&++this.misses<=2&&this.say([n.miss]),t==="bolter"&&n.bolter&&this.say([n.bolter],!0),(t==="saved"||t==="left")&&(this.prog.helicopter={...this.prog.helicopter,saved:e.saved},this.once(t,!0)),t==="complete"){const i=this.prog[this.active]={done:!0,grade:e.computeGrade()};this.active==="fighter"&&(i.recon=e.gatesCleared>=10?"good":"poor"),this.active==="helicopter"&&(i.saved=e.saved),this.active==="airliner"&&(i.soft=e.landing&&/BUTTER|SMOOTH/.test(e.landing.quality)),this.save()}t==="crash"&&this.closeRadio()}debrief(t,e){this.closeRadio();const n=document.getElementById("end-story"),i=document.getElementById("btn-next");if(n.innerHTML="",i.classList.add("hidden"),!this.active)return;const r=Tn[this.active],a=(t?r.win(this.prog):r.crash(this.prog))[0],o=bs[a.who];let c="";if(t&&this.active==="fighter"&&(c=this.prog.fighter.recon==="good"?"航路完整：第二章氣流平穩":"航路有缺口：第二章亂流增強"),t&&this.active==="helicopter"&&(c=`救回 ${e.saved} 人：將影響第三章與結局`),n.innerHTML=`<div class="face" style="--c:${o.color}">${sr(a.who,"talking")}</div><div><b>${o.name}</b><p>「${a.text}」</p>${c?`<em>${c}</em>`:""}</div>`,this.voice.say(a,{radio:!0}).then(()=>{var l;return(l=n.querySelector(".portrait"))==null?void 0:l.classList.remove("talking")}),t){const l=In[In.indexOf(this.active)+1];i.textContent=l?`${Tn[l].no}　${Tn[l].title}`:"看結局",i.classList.remove("hidden"),i.onclick=()=>{this.voice.stop(),this.h.leaveEnd(),l?this.begin(l):this.ending()}}}ending(){var n;this.active=null;const t=Ch(this.prog);if(!t)return this.select();this.h.audio.init(),this.h.audio.playMusic(((n=this.prog.helicopter)==null?void 0:n.saved)===11?"fail":"success");const e=In.filter(i=>{var r;return!((r=this.prog[i])!=null&&r.done)});this.play("ending",t.lines,()=>{this.show("credits",`<div class="title-block"><h2>${t.title}</h2>
        <p class="tag">${t.hint||"謝謝你，帶他們回家。"}</p>
        ${e.length?`<p>還沒飛過：${e.map(i=>Tn[i].title).join("、")}</p>`:""}
        <p>修平科技大學電機工程系<br>吳秉憲、鄧宇翔<br>指導老師　吳明學</p>
        <nav><button class="main" data-a="sel">回到人物選擇</button><button data-a="t">回首頁</button></nav></div>`),this.on("[data-a=sel]",()=>this.select(t.hint?1:0)),this.on("[data-a=t]",()=>this.title())},t.title)}confirm(){var t;this.screen==="talk"?this.nextLine():this.screen==="select"?this.begin(In[this.sel]):(t=this.root.querySelector(".main"))==null||t.click()}onKey(t){this.open&&(["F5","F11","F12","Tab","KeyM","KeyR"].includes(t.code)||(t.stopImmediatePropagation(),!t.repeat&&((t.code==="Enter"||t.code==="Space")&&(t.preventDefault(),this.confirm()),t.code==="KeyX"&&this.screen==="talk"&&this.speed(),this.screen==="select"?(t.code==="ArrowLeft"&&this.highlight(this.sel-1),t.code==="ArrowRight"&&this.highlight(this.sel+1),(t.code==="ArrowUp"||t.code==="ArrowDown")&&this.h.setDifficulty(this.h.difficulty()==="easy"?"hard":"easy"),t.code==="Escape"&&this.title()):this.screen==="talk"&&t.code==="Escape"&&this.endScene())))}tilt(t){this.screen==="select"&&(Math.abs(t)<.12?this.tiltReady=!0:this.tiltReady&&Math.abs(t)>.35&&(this.tiltReady=!1,this.highlight(this.sel+Math.sign(t))))}}const ec=180/Math.PI,pr=Math.PI/180,Fe=Me.clamp,yi=(s,t)=>((s-t)%360+540)%360-180,mr=(s,t)=>(Math.atan2(t.x-s.x,-(t.z-s.z))*ec+360)%360,Ps=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z);function Nl(s,t){var c;const e=((c=s.current)==null?void 0:c.type)==="trap",n=e?0:st.x,i=e?It.aimZ:st.thr36Z-st.aimDist,r=(e?It.deckY:st.elev)+t.spec.gearHeight,a=e?It.glideSlope:st.glideSlope,o=t.position.z-i;return{trap:e,d:o,gs:a,dx:t.position.x-n,dy:t.position.y-(r+Math.max(0,o)*Math.tan(a*pr))}}function Ou(s){const t=s.position,e=s.velocity;for(let n=1;n<=4;n+=1){const i=ri(t.x+e.x*n,t.z+e.z*n);if(i.type==="land"&&t.y+e.y*n<i.h+18)return!0}return!1}class LM{reset(){this.thr=null,this.lastKts=0,this.acc=0,this.lost=0}apply(t,e,n,i){return e.kind==="helicopter"?this.heli(t,e,n):this.wing(t,e,n,i)}wing(t,e,n,i){const r=n.current,a=e.spec,o={...t,attitudeMode:!0,throttleDelta:0};let c=t.roll,l=t.source==="gamepad"?t.pitch:-t.pitch;t.source==="esp32"&&(c=t.bankTargetDeg/a.attBankMax,l=t.pitchTargetDeg/a.attPitchMax),c=Fe(c*1.6,-1,1),l=Fe(l*1.4,-1,1);const h=(r==null?void 0:r.type)==="trap"||(r==null?void 0:r.type)==="runway",u=a.hudStyle==="fighter",f=n.getActiveTarget(),p=f?f.pos.distanceTo(e.position):1e9,g=h?Nl(n,e):null,_=g&&g.d<5200;if(!e.onGround&&e.catapult==="none"){const I=h&&_;e.gearDown!==I&&e.radarAlt>15&&(I||e.vs>1)&&(e.gearDown=I),a.hook&&(e.hookDown=(r==null?void 0:r.type)==="trap");const b=a.flaps.length-1;e.flapIndex=h&&_?b:u?1:Math.min(b,2)}this.thr==null&&(this.thr=e.throttle);const m=e.getKnots();this.acc+=((m-this.lastKts)/Math.max(i,.001)-this.acc)*Math.min(1,i*2),this.lastKts=m;let d=h&&_?u?140:136:u?172:165;if(h&&_||(d+=t.throttleDelta*35),this.thr=Fe(this.thr+.004*(d-m)*i,.02,.9),o.throttleAbs=Fe(this.thr+.016*(d-m)-.035*this.acc,0,.9),(r==null?void 0:r.type)==="runway"&&e.radarAlt<14&&(o.throttleAbs=0),e.catapult!=="none"&&(o.throttleAbs=this.thr=.9),e.onGround&&!e.touchdown&&e.catapult==="none"&&(o.throttleAbs=this.thr=1),e.onGround&&e.touchdown)return o.throttleAbs=this.thr=0,o.brake=!0,a.reverser&&!e.reverser&&e.gs>25&&e.toggleReverser(),e.reverser&&e.gs<=25&&(e.reverser=!1),o.pitchTargetDeg=0,o.bankTargetDeg=0,o.yaw=g?Fe(-g.dx*.04-yi(e.heading,0)*.12,-1,1):t.yaw,o;let w=e.track,M=0,v=0;if(h&&g.d>-60)w=Fe(-g.dx*.14,-28,28),g.d>3500&&(w=Fe(-g.dx*.05,-45,45)),v=!g.trap&&g.d>1500?5:24,M=-g.gs-Fe(g.dy*(g.d>500?.09:.28),-4,4),!g.trap&&e.radarAlt<14&&(M=-1.3),g.trap&&g.d<150&&(M=-g.gs),l*=.35,g.trap&&(c*=.5);else if(f){w=mr(e.position,f.pos);const I=r.radius||80,b=Math.abs(Math.sin(yi(w,e.track)*pr))*p;v=p<1300&&b<I*4?50:30,M=Fe(Math.atan2(f.pos.y-e.position.y,Math.max(60,Ps(e.position,f.pos)))*ec,-14,14)}else(r==null?void 0:r.type)==="takeoff"&&(M=8);h&&e.radarAlt<40&&(v=Math.min(v,e.radarAlt<15?2.5:5),c=0);const D=yi(w,e.track);f&&!h&&Math.abs(D)>55?this.lost+=i:this.lost=Math.max(0,this.lost-i*2);const E=Fe(D*1.5,-v,v),R=Math.abs(c);return o.bankTargetDeg=E*(1-R)+c*Math.min(55,a.attBankMax),M+=l*14,!h&&Ou(e)&&(M=Math.max(M,20)),!h&&e.radarAlt<30&&M<2&&(M=4),o.pitchTargetDeg=Fe(e.pitch+(M-e.fpa)*.9,-18,26),o.yaw=0,e.onGround&&e.catapult==="none"&&(o.bankTargetDeg=0,o.pitchTargetDeg=m>138?11:0),o}heli(t,e,n){const i=n.current,r=e.spec,a={...t,attitudeMode:!0};let o=-t.pitch,c=t.roll;t.source==="esp32"&&(o=-t.pitchTargetDeg/r.attPitchMax,c=t.bankTargetDeg/r.attBankMax);const l=n.getActiveTarget(),h=l?Ps(l.pos,e.position):1e9,u=(i==null?void 0:i.type)==="hover";e.altHold=!0,e.hoverHoldMode=!1;const f=e.heading*pr,p=e.velocity;let g=o*Math.max(6,Math.min(60,h*.16)),_=c*9;if(l&&h<70&&Math.abs(o)<.1&&Math.abs(c)<.1){const w=Math.min(.35,5/Math.max(h,1)),M=(l.pos.x-e.position.x)*w,v=(l.pos.z-e.position.z)*w;g=M*Math.sin(f)-v*Math.cos(f),_=M*Math.cos(f)+v*Math.sin(f)}const m=p.x*Math.sin(f)-p.z*Math.cos(f),d=p.x*Math.cos(f)+p.z*Math.sin(f);if(a.pitchTargetDeg=Fe((m-g)*3.2,-20,20),a.bankTargetDeg=Fe((_-d)*3.2,-18,18),l&&h>25&&Math.abs(t.yaw)<.1&&!e.onGround){const w=yi(mr(e.position,l.pos),e.heading);a.yaw=Fe(w/30,-.8,.8)}if(!e.onGround&&(i==null?void 0:i.type)==="pad"){const w=Ps(e.position,vt)<150,M=i.target==="platform"||w?104:84;w&&i.target==="carrier"&&e.position.y<98&&(a.pitchTargetDeg=Fe(m*3.2,-20,20),a.bankTargetDeg=Fe(-d*3.2,-18,18)),h>16&&e.position.y<M?a.throttleDelta=1:h>16&&e.position.y<M+6?a.throttleDelta=Math.max(0,t.throttleDelta):h>16&&e.position.y>M+30?a.throttleDelta=-.6:a.throttleDelta>0&&h<=16&&(a.throttleDelta=.4)}if(u&&!e.onGround&&h<12){const w=10-e.radarAlt;t.throttleDelta||(a.throttleDelta=Math.abs(w)>.8?Fe(w*.12,-.4,.4):0)}return!e.onGround&&a.throttleDelta<-.68&&(a.throttleDelta=-.68),!e.onGround&&a.throttleDelta<0&&e.radarAlt<15&&(a.throttleDelta=Math.max(a.throttleDelta,-.3)),e.onGround&&(a.pitchTargetDeg=0,a.bankTargetDeg=0,(i==null?void 0:i.type)==="board"&&(a.throttleDelta=Math.min(0,a.throttleDelta))),a}rescue(t,e,n){const i=e.current;if(i){if(this.reset(),t.kind==="helicopter"){const r=i.target==="carrier"||i.type==="takeoff"&&e.idx===0||i.type==="hover",a=r?{x:It.heloSpot.x-75,y:92,z:It.heloSpot.z}:{x:vt.pad.x,y:112,z:vt.pad.z+95};t.spawnHover({...a,heading:r?90:0})}else if(i.type==="trap"||i.type==="runway"){const r=Nl(e,{position:{x:0,y:0,z:0},spec:t.spec}),a=r.trap?2600:4500,o=(r.trap?It.aimZ:st.thr36Z-st.aimDist)+a,c=(r.trap?It.deckY:st.elev)+t.spec.gearHeight+a*Math.tan(r.gs*pr);t.spawnTrimmed({x:r.trap?0:st.x,y:c,z:o,heading:0,kts:140,gammaDeg:-3,gear:!0,flapIndex:t.spec.flaps.length-1,hook:r.trap,wind:n})}else{let r=new L(0,130,-500),a=0;if(i.pos){const o=i.normal||i.pos.clone().sub(t.position).setY(0).normalize();r=i.pos.clone().addScaledVector(o,-750),a=mr(r,i.pos),r.y=Math.max(i.pos.y+25,ri(r.x,r.z).h+90)}t.spawnTrimmed({x:r.x,y:r.y,z:r.z,heading:a,kts:t.spec.hudStyle==="fighter"?220:180,gear:!1,flapIndex:t.spec.hudStyle==="fighter"?0:2,wind:n})}e.prevPos.copy(t.position),e.score-=200}}overshot(t,e){const n=e.current;return!n||t.onGround||t.kind==="helicopter"?!1:this.lost>15?!0:n.type==="trap"?t.position.z<It.bowZ-60&&t.position.z>-2500&&Math.abs(t.position.x)<500&&t.time>3:n.type==="runway"?t.position.z<st.thr36Z-1500:!1}}const Ft=(s,t,e="go")=>({act:s,text:t,tone:e});function DM(s,t,e){const n=t.current;return n?s.kind==="helicopter"?UM(s,t,n,e):IM(s,t,n,e):null}function IM(s,t,e,n){const i=s.warnings,r=s.getKnots(),a=s.spec.hudStyle==="fighter",o=n?"up":"pull",c=n?"down":"push";if(s.catapult==="hooked")return!n&&s.engineN<.93?Ft("W","按住，把油門推滿"):Ft("SPACE","按一下，彈射起飛");if(s.catapult==="stroke")return Ft("","坐穩，正在彈射","ok");if(s.onGround)return s.touchdown?s.arrested?Ft("","勾到了！等飛機停下來","ok"):n?Ft("","落地了，自動煞車中","ok"):s.throttle>.1&&!s.reverser?Ft("S","按住，油門收到底"):s.spec.reverser&&!s.reverser&&s.gs>30?Ft("T","按一下，開反推"):Ft("B","按住煞車，直到完全停止"):n?Ft("","加速中，會自動抬頭起飛","ok"):s.throttle<.95?Ft("W","按住，油門推滿"):r>140?Ft("pull","按住，抬起機頭"):Ft("",`加速中，到 145 節再抬頭（現在 ${Math.round(r)}）`,"ok");const l=e.type==="trap"||e.type==="runway";if(i.stall&&!n)return Ft("W","速度太慢要失速了！加油門，同時壓低機頭","bad");if(!l&&(i.pullUp||i.terrain||Ou(s)))return Ft(o,"前面有地形，快往上飛！","bad");if(!l&&s.radarAlt<35&&s.vs<-3)return Ft(o,"太低了，往上飛！","bad");if(!n&&Math.abs(s.bank)>60)return Ft(s.bank>0?"L":"R","機身太斜了，先壓平","bad");if(l){const m=Nl(t,s),d=m.trap?"航艦":"跑道";if(m.d<-40&&!n)return Ft("W","沒落到，油門推滿、拉起來重飛","bad");if(!n&&m.d<4500){if(!s.gearDown)return Ft("G","按一下，放起落架");if(m.trap&&!s.hookDown)return Ft("H","按一下，放尾鉤");const v=s.spec.flaps.length-1;if(s.flapIndex<v&&r<s.spec.flaps[s.flapIndex+1].maxKts)return Ft("F",`按一下，放襟翼（${s.flapName}）`);if(!m.trap&&s.radarAlt<12)return Ft("pull","快落地了，輕輕拉機頭、收油門")}const w=Fe(m.d*.02,6,60);if(Math.abs(yi(s.track,0))>70)return Ft(yi(0,s.track)>0?"R":"L",`轉向，朝${d}飛`);const M=m.dx+s.velocity.x*4;if(Math.abs(M)>w&&Math.abs(m.dx)>4)return Ft(M>0?"L":"R",`往${M>0?"左":"右"}修一點，對準${d}中線`);if(!n){const v=a?140:136;if(r<v-8)return Ft("W",`太慢，補一點油門（${Math.round(r)}／${v} 節）`);const D=m.dy+(s.vs+s.gs*Math.tan(m.gs*pr))*3;if(D<-Fe(m.d*.012,3,25))return Ft("pull","太低，機頭抬高一點");if(D>Fe(m.d*.015,4,30))return Ft("push","太高，機頭壓低一點");if(r>v+14)return Ft("S",`太快，收一點油門（${Math.round(r)}／${v} 節）`)}return Ft("",n?`很好，放手就會自動下降到${d}`:`很好，保持這個角度到${d}`,"ok")}if(!n){if(s.gearDown&&s.vs>2&&s.radarAlt>20)return Ft("G","按一下，收起落架");if(a&&s.flapIndex>0&&r>190)return Ft("V","按一下，收襟翼");if(!a&&s.flapIndex>0&&r>s.spec.flaps[s.flapIndex].maxKts-10)return Ft("V","按一下，收一段襟翼");if(r<(a?190:150))return Ft("W",`速度不夠，加油門（${Math.round(r)} 節）`);if(r>(a?330:250))return Ft("S",`太快不好轉彎，收油門（${Math.round(r)} 節）`)}const h=t.getActiveTarget();if(!h)return e.type==="takeoff"?Ft(n?"":"pull",n?"起飛成功，正在爬升":"繼續往上爬升","ok"):Ft("","自由飛行","ok");const u=e.type==="gate"?"藍色光環":"航點",f=yi(mr(s.position,h.pos),s.track),p=Ps(s.position,h.pos);if(Math.abs(f)>6){const m=f>0?"右":"左";return Math.abs(f)<14&&Math.sign(s.bank)===Math.sign(f)&&Math.abs(s.bank)>25?Ft("","差不多了，放手改平","ok"):Ft(f>0?"R":"L",Math.abs(f)>80?`${u}在後面，按住往${m}轉`:`按住往${m}轉，對準${u}`)}const g=Math.atan2(h.pos.y-s.position.y,Math.max(80,p))*ec-s.fpa,_=n?9:3.5;return g>_?Ft(o,`${u}在上面，往上飛`):g<-_?Ft(c,`${u}在下面，往下飛`):Ft("",`方向正確，保持直飛（還有 ${p>1e3?(p/1e3).toFixed(1)+" 公里":Math.round(p)+" 公尺"}）`,"ok")}function UM(s,t,e,n){const i=s.warnings;if(e.type==="wait")return Ft("WAIT",`等周坤：放手別動（${Math.max(0,Math.ceil(e.time-t.stepTimer))} 秒）。要離開：按住 W`);if(e.type==="board")return Ft("",`別動，人員登機中（${Math.max(0,Math.ceil(e.time-t.stepTimer))} 秒）`,"ok");if(s.onGround)return e.type==="pad"&&s.touchdown&&t.stepTimer>1&&t.getActiveTarget()&&Ps(t.getActiveTarget().pos,s.position)<26?Ft(s.collective>.38?"S":"","停穩，不要動","ok"):Ft("W","按住，垂直起飛");if(i.vrs)return Ft("FWD","下降太快！放開 S，往前飛","bad");if(i.pullUp)return Ft("W","掉太快了，按住往上","bad");if(e.type==="takeoff")return Ft("W","按住，繼續上升");const r=t.getActiveTarget();if(!r)return Ft("","自由飛行","ok");const a=Ps(r.pos,s.position),o=yi(mr(s.position,r.pos),s.heading),c=e.type==="hover"?"目標框":e.target==="platform"?"平台":"航艦 H 點",l=e.type==="hover"?30:e.target==="platform"?100:80,h=s.gs>2&&a/Math.max(s.gs,1)<7;if(a>22)return Math.abs(o)>20?n?Ft("",`機頭自動轉向${c}，等一下`,"ok"):Ft(o>0?"TR":"TL",`機頭轉向${o>0?"右":"左"}邊的${c}`):s.position.y<l&&e.type!=="hover"?n?Ft("FWD",`自動爬升中，按住往前飛（${Math.round(a)} 公尺）`):Ft("W",`先升高到 ${Math.round((l+10)*3.28)} 呎，避開井架`):h&&!n?Ft("BACK",`快到了，減速（${Math.round(a)} 公尺）`):a<60&&n?Ft("",`放手，會自動飛到${c}正上方`,"ok"):Ft("FWD",`按住往前飛到${c}（${Math.round(a)} 公尺）`);if(e.type==="hover"){const u=s.radarAlt;return u<7?Ft("W","太低，上升一點"):u>13?Ft("S","太高，下降一點"):a>6?n?Ft("","放手，自動對準中央","ok"):Ft(Math.abs(o)<60?"FWD":Math.abs(o)>120?"BACK":o>0?"R":"L","慢慢移到框的中央"):Ft("",`很好，保持不動（${Math.min(e.time,t.stepTimer).toFixed(0)}／${e.time} 秒）`,"ok")}return s.gs>4?n?Ft("","放手，自動煞停","ok"):Ft("SPACE","按一下，開自動懸停煞停"):a>14?n?Ft("","放手，自動對準中央","ok"):Ft(Math.abs(o)<60?"FWD":Math.abs(o)>120?"BACK":o>0?"R":"L","慢慢移到停機坪中央"):Ft("S",`到正上方了，按住下降（離地 ${Math.round(s.radarAlt)} 公尺）`)}function NM(s,t){const e={...s},n=(i,r)=>Object.assign(e,{attitudeMode:!1,source:"keyboard",pitch:i,roll:r});switch(t){case"W":e.throttleDelta=1;break;case"S":e.throttleDelta=-1;break;case"B":e.brake=!0;break;case"L":n(0,-.6);break;case"R":n(0,.6);break;case"up":case"FWD":n(-.8,0);break;case"push":n(-.35,0);break;case"down":case"BACK":n(.8,0);break;case"pull":n(.35,0);break;case"TL":e.yaw=-.7;break;case"TR":e.yaw=.7;break}return e}const Bo={SPACE:"Space",G:"KeyG",H:"KeyH",F:"KeyF",V:"KeyV",T:"KeyT"},FM={W:"W",S:"S",SPACE:"空白鍵",G:"G",H:"H",F:"F",V:"V",T:"T",B:"B",L:"←",R:"→",up:"↑",down:"↓",pull:"↓",push:"↑",FWD:"↑",BACK:"↓",TL:"A",TR:"D",WAIT:"放手"},kM={L:"左傾",R:"右傾",up:"後仰",down:"前傾",pull:"後仰",push:"前傾",FWD:"前傾",BACK:"後仰",SPACE:"按鍵"};class OM{constructor(){this.el=document.createElement("div"),this.el.id="coach",this.el.className="hidden",document.getElementById("app").appendChild(this.el),this.hold=0}hide(){this.el.className="hidden",this.last=null}update(t,e,n){if(!e)return this.hide();if(this.hold-=t,this.last&&e.act!==this.last.act&&this.hold>0&&e.tone!=="bad")return;(!this.last||e.act!==this.last.act)&&(this.hold=.5),this.last=e;const i=n&&kM[e.act]||FM[e.act]||"";this.el.className=e.tone,this.el.dataset.act=e.act;const r=`${i?`<kbd>${i}</kbd>`:'<kbd class="okmark">✓</kbd>'}<span>${e.text}${i&&e.act!=="WAIT"?`<small>${n?"或按住控制器 ENTER 照做":"不會按？按住 Enter 照做"}</small>`:""}</span>`;r!==this.html&&(this.el.innerHTML=this.html=r)}}const BM=document.getElementById("scene-canvas"),zM=document.getElementById("hud-canvas"),oi=new __({canvas:BM,antialias:!0,powerPreference:"high-performance",logarithmicDepthBuffer:!0});oi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));oi.setSize(window.innerWidth,window.innerHeight);oi.shadowMap.enabled=!0;oi.shadowMap.type=Oh;oi.toneMapping=zh;oi.toneMappingExposure=.62;const ji=new v_,_e=new _n(60,window.innerWidth/window.innerHeight,.3,4e4),Fn=Sv(ji),Xe=new Av,Xt=new Uv(ji),ks=new Fv(zM),Jt=new zv,kt=new Gv;Fn.onLightning=s=>kt.playThunder(s);let Oe="fighter";const Ua={fighter:"campaign",airliner:"pattern",helicopter:"rescue"};let be=qa[Oe],tt=Uu(be),Pn=Lu(Oe);ji.add(Pn.mesh);function Fl(s){Oe=s,be=qa[s],ji.remove(Pn.mesh),Pn=Lu(s),ji.add(Pn.mesh),tt=Uu(be),$a(),kt.initialized&&kt.setAircraft(be.sound),tf(),Qu()}function $a(){Oe==="fighter"?tt.spawnOnGround({x:0,z:It.catStartZ,heading:0,catapult:!0}):Oe==="airliner"?tt.spawnOnGround({x:st.x,z:st.thr36Z-40,heading:0,flapIndex:2}):tt.spawnOnGround({x:It.heloSpot.x,z:It.heloSpot.z,heading:0}),kl(0,null)}const zo=["chase","cockpit","flyby"];let qi="chase";const Na=new L(0,40,200),Es=new Gn,Lh=new L(0,1,0),ki=new L;let Gi=0;const Bt=s=>document.getElementById(s),Tr=Bt("overlay-start"),Ya=Bt("overlay-end"),nc=Bt("overlay-pause"),$i=Bt("bottom-hints"),GM=Bt("phase-badge"),HM=Bt("objective-text"),fa=Bt("conn-pill"),VM=Bt("hw-status"),da=Bt("hw-raw"),Bu=Bt("btn-top-cam"),zu=Bt("btn-top-audio"),Gu=Bt("btn-top-music");Jt.onStatusChange=(s,t)=>{VM.textContent=`狀態：${t}`,we==null||we.status(t),s==="keyboard"?(fa.textContent="鍵盤模式 KEYBOARD",fa.className="pill pill-kbd"):(fa.textContent=s==="serial"?"ESP32 USB 已連線":"ESP32 WI-FI 已連線",fa.className="pill pill-hw")};Jt.onActionButton=()=>{if(we!=null&&we.open)return we.confirm();if(!(Xt.phase!==Pe.ACTIVE||cn)){if(tt.kind==="helicopter"){tt.toggleAltHold()&&(kt.click(),Xt.showBanner(tt.hoverHoldMode?"自動懸停鎖定：開（放開方向鍵即剎停懸停）":"自動懸停鎖定：關",1.6));return}if(tt.catapult==="hooked"){tt.engineN<.93?tt.throttle=Math.max(tt.throttle,.86):Hu();return}if(tt.onGround&&Oe==="airliner"&&!tt.touchdown){tt.throttle=1,tt.parkingBrake=!1,kt.click();return}tt.onGround||(Vu(),Oe==="fighter"&&tt.gearDown&&!tt.hookDown&&tt.toggleHook())}};Jt.onEnterButton=()=>{we!=null&&we.open&&we.confirm()};function Hu(){tt.launchCatapult()?kt.playCatapult():Xt.showBanner("需先將油門推至軍用推力（RPM ≥ 93%）",2)}function Vu(){tt.toggleGear()&&kt.playGear(tt.gearDown)}Bt("btn-connect-serial").addEventListener("click",()=>Jt.connectSerial());Bt("btn-top-serial").addEventListener("click",()=>Jt.connectSerial());Bt("btn-connect-ws").addEventListener("click",()=>{const s=Bt("ws-url").value.trim();s&&Jt.connectWebSocket(s)});Bt("btn-calibrate").addEventListener("click",()=>Jt.calibrateZero());Bt("btn-top-cal").addEventListener("click",()=>Jt.calibrateZero());const Wu=Bt("chk-swap-axes"),Xu=Bt("chk-invert-pitch"),qu=Bt("chk-invert-roll"),$u=Bt("rng-sensitivity"),Yu=Bt("rng-deadzone"),Zu=Bt("rng-max-tilt");Wu.checked=Jt.swapAxes;Xu.checked=Jt.invertPitch;qu.checked=Jt.invertRoll;$u.value=Jt.sensitivity.toFixed(2);Bt("val-sensitivity").textContent=`${Jt.sensitivity.toFixed(2)}x`;Yu.value=Jt.deadzoneDeg.toFixed(1);Bt("val-deadzone").textContent=`${Jt.deadzoneDeg.toFixed(1)}°`;Zu.value=String(Jt.maxTiltDeg);Bt("val-max-tilt").textContent=`${Jt.maxTiltDeg}°`;Wu.addEventListener("change",s=>{Jt.swapAxes=s.target.checked,Jt.savePrefs()});Xu.addEventListener("change",s=>{Jt.invertPitch=s.target.checked,Jt.savePrefs()});qu.addEventListener("change",s=>{Jt.invertRoll=s.target.checked,Jt.savePrefs()});$u.addEventListener("input",s=>{const t=parseFloat(s.target.value);Jt.sensitivity=t,Bt("val-sensitivity").textContent=`${t.toFixed(2)}x`,Jt.savePrefs()});Yu.addEventListener("input",s=>{const t=parseFloat(s.target.value);Jt.deadzoneDeg=t,Bt("val-deadzone").textContent=`${t.toFixed(1)}°`,Jt.savePrefs()});Zu.addEventListener("input",s=>{const t=parseFloat(s.target.value);Jt.maxTiltDeg=t,Bt("val-max-tilt").textContent=`${t.toFixed(0)}°`,Jt.savePrefs()});function Ku(){qi=zo[(zo.indexOf(qi)+1)%zo.length],Bu.textContent=`視角: ${{chase:"追蹤",cockpit:"駕駛艙",flyby:"定點"}[qi]}`,ki.set(0,-1e9,0)}Bu.addEventListener("click",Ku);function Ju(){kt.setEnabled(!kt.enabled),zu.textContent=kt.enabled?"音效: 開":"音效: 關"}function WM(){kt.init(),kt.setMusicEnabled(!kt.musicOn),Gu.textContent=kt.musicOn?"音樂: 開":"音樂: 關",kt.musicOn&&en==="flight"&&kt.flightMusic&&kt.playMusic("flight")}zu.addEventListener("click",Ju);Gu.addEventListener("click",WM);document.addEventListener("click",s=>{s.target.tagName==="BUTTON"&&s.target.blur()});function Fa(){const s=Bt("aircraft-list");s.innerHTML="";for(const t of Vv){const e=qa[t],n=document.createElement("label");n.className="ac-card"+(t===Oe?" selected":""),n.innerHTML=`
      <input type="radio" name="ac" value="${t}" ${t===Oe?"checked":""} />
      <div class="ac-role">${e.role}</div>
      <div class="ac-name">${e.name}</div>
      <p>${e.desc}</p>
      <ul>${e.specs.map(i=>`<li>${i}</li>`).join("")}</ul>`,n.querySelector("input").addEventListener("change",()=>{kt.init(),kt.click(),Fl(t),Fa(),ka(),Oa()}),s.appendChild(n)}}function ka(){const s=Bt("mode-list");s.innerHTML="";for(const t of Wv[Oe]){const e=document.createElement("label");e.className="mode-option",e.innerHTML=`<input type="radio" name="game-mode" value="${t.id}" ${Ua[Oe]===t.id?"checked":""} />
      <div><strong>${t.name}</strong><p>${t.desc}</p></div>`,e.querySelector("input").addEventListener("change",()=>Ua[Oe]=t.id),s.appendChild(e)}}const ju={fighter:{keys:[["W / S","油門","推過 92% 進入後燃器"],["↓ / ↑","拉起 / 壓低機頭","按住越久桿量越大，輕點為微調"],["← / →","左 / 右滾轉","輕點微調坡度，放開即停止滾轉"],["Q / E","方向舵","地面轉向、空中修正側滑"],["空白鍵","彈射","油門 ≥ 93% 後發射"],["G / H","起落架 / 尾鉤","著艦前兩者都要放下"],["F / V","襟翼放 / 收",""],["B","減速板 / 煞車","空中為減速板，地面為煞車"],["C","切換視角","追蹤 / 駕駛艙 / 定點"]],esp32:"前後傾 = 目標俯仰角，左右傾 = 目標坡度（放平即改平）。短按 KEY_SELECT：甲板上彈射，空中收放起落架與尾鉤。",steps:["按住 W 推油門至 93% 以上，按空白鍵彈射","離艦後飛控自動抬頭 10°，正爬升後按 G 收起落架","依任務箭頭與檢查點飛行（滾轉以輕點為主）","返航：放起落架 (G)、尾鉤 (H)、襟翼 (F)，保持約 140 kts","對準肉球燈（黃燈在綠色基準線中間）下滑，勾住攔截索"]},airliner:{keys:[["W / S","推力","引擎反應較慢，需提早調整"],["↓ / ↑","拉起 / 壓低機頭","輕柔操作，客機俯仰率很低"],["← / →","左 / 右滾轉","放開會自動保持坡度（最大 33°）"],["Q / E","方向舵 / 地面轉向",""],["F / V","襟翼放 / 收","注意速度限制（超速會警告）"],["G","起落架",""],["B","擾流板 / 煞車",""],["T / K","反推 / 停留煞車","反推需先收油門並在地面"],["I","儀表顯示切換","精簡 / 完整 / 最少"],["C","切換視角","駕駛艙視角顯示完整儀表"]],esp32:"前後傾 = 目標俯仰（±15°），左右傾 = 目標坡度（±25°）。短按 KEY_SELECT：地面時推至起飛推力，空中收放起落架。",steps:["按住 W 推至起飛推力（TOGA），直線加速","145 kts 時按住 ↓ 緩慢抬輪至約 10–15° 仰角","正爬升後按 G 收起落架，F/V 依速度收襟翼","進場：放襟翼至 FULL、放起落架，速度約 134 kts","對準 PAPI（2 白 2 紅）與 ILS，著地後收油門、按 T 反推、按住 B 煞車"]},helicopter:{keys:[["W / S","上升 / 下降","AFCS 預設穩高：按住升降、放開自動保持高度"],["↑ / ↓","前進 / 減速後退","前傾加速前飛、後仰煞車或倒飛"],["← / →","左 / 右側傾轉彎","低速左右平移；前飛時自動協調轉彎"],["A / D 或 Q / E","機頭左轉 / 右轉","尾槳原地轉向，對準平台 / 甲板"],["空白鍵","自動懸停鎖定","開啟後放開方向鍵自動剎停於原地"],["H","切換純手動集體桿","進階玩家可關閉 AFCS 自動穩高"],["C","切換視角","追蹤 / 駕駛艙 / 定點"],["I","操作卡顯示切換","左下角操作卡可隱藏"]],esp32:"前後傾 = 前進 / 後退，左右傾 = 平移與協調轉彎，放平 = 改平（配合 A/D 或 Q/E 轉向）。短按 KEY_SELECT：自動懸停鎖定開關。",steps:["按住 W 快速拉起離地，放開 W 後 AFCS 會自動幫您穩住高度","按住 ↑ 前傾往前飛；搭配 ← / → 或 A / D 平順轉彎對準目標","若想調整飛行高度，隨時按 W 上升或 S 下降，放開即鎖定新高度","抵達目標上空時可按空白鍵開啟「自動懸停」，放開方向鍵即自動剎停","確認對準停機坪後按 S 緩慢下降落地（觸地後自動收桿停妥）"]}};function Qu(){$i.innerHTML=ju[Oe].keys.slice(0,9).map(([s,t])=>`<div class="hint-chip"><kbd>${s}</kbd> ${t}</div>`).join("")}function Oa(){const s=ju[Oe];Bt("guide-title").textContent=`4. 操作說明 — ${be.name}`,Bt("guide-keys").innerHTML=s.keys.map(([t,e,n])=>`<tr><td><kbd>${t}</kbd></td><td>${e}</td><td class="dim">${n}</td></tr>`).join(""),Bt("guide-steps").innerHTML=s.steps.map(t=>`<li>${t}</li>`).join(""),Bt("guide-esp32").textContent=s.esp32}function tf(){Bt("callsign").textContent=`${be.callsign} // ${be.short}`}let en="menu",cn=!1,Ba="clear",we=null,Er="easy";try{Er=localStorage.getItem("grasp_wing_diff")||"easy"}catch{}let pa=0;const Ea=new LM,rr=new OM;function Za(s){Er=s;try{localStorage.setItem("grasp_wing_diff",s)}catch{}document.querySelectorAll(".diff button").forEach(t=>t.classList.toggle("on",t.dataset.d===s)),document.querySelectorAll(".diff-tip").forEach(t=>t.textContent=XM[s])}const XM={easy:"無風、自動油門與起落架，撞到會自動救回。只要管方向。",hard:"完整擬真：有風、亂流與失速，全部自己操作。"};let Os=null,Dh=null;function Ka(){kt.init(),kt.setAircraft(be.sound),kt.stopMusic(),kt.musicOn&&kt.flightMusic&&kt.playMusic("flight"),Os&&clearTimeout(Os),Tr.classList.add("hidden"),Ya.classList.add("hidden"),nc.classList.add("hidden"),$i.classList.remove("hidden","faded"),clearTimeout(Dh),be.kind==="helicopter"?$i.classList.add("faded"):Dh=setTimeout(()=>$i.classList.add("faded"),12e3),cn=!1,ks.gPeak=1,we.active||(Xt.story=null),Xt.easy=Er==="easy",Ea.reset(),Xt.start(Oe,Ua[Oe],tt,Xe),Ba="clear",Fn.setWeather(!1),we.onStart(),Es.copy(tt.quaternion),Na.copy(tt.position).add(new L(...be.camChase).applyQuaternion(tt.quaternion)),ti.cat=tt.catapult,ti.td=tt.touchdown,ti.arrested=!1,en="flight"}function Ih(s){var i;en="debrief",Ya.classList.remove("hidden"),$i.classList.add("hidden");const t=Xt.computeGrade(),e=Xt.elapsedTime;Bt("end-eyebrow").textContent=s?"MISSION DEBRIEFING":"ACCIDENT INVESTIGATION",Bt("end-title").textContent=s?`任務完成 — ${be.short}`:`${be.short} 失事・任務中止`,Bt("end-subtitle").textContent=s?Xt.landing?`著陸評定：${Xt.landing.quality}。${Xt.landing.detail}`:"任務目標全部達成。":`失事原因：${tt.crashReason}`;const n=Bt("end-grade");n.textContent=t,n.style.background=s?"linear-gradient(135deg, #fde047, #f59e0b)":"linear-gradient(135deg, #f87171, #b91c1c)",Bt("end-score").textContent=Math.max(0,Xt.score).toLocaleString(),Bt("end-time").textContent=`${String(Math.floor(e/60)).padStart(2,"0")}:${String(Math.floor(e%60)).padStart(2,"0")}`,Xt.gateCount?(Bt("end-gates-label").textContent="通過檢查點 GATES",Bt("end-gates").textContent=`${Xt.gatesCleared} / ${Xt.gateCount}`):(Bt("end-gates-label").textContent="最大 G 力 PEAK G",Bt("end-gates").textContent=ks.gPeak.toFixed(1)),Bt("end-landing").textContent=s?((i=Xt.landing)==null?void 0:i.short)||"OK":"FAILED",kt.playMusic(s?"success":"fail"),we.debrief(s,Xt)}function ef(){Os&&clearTimeout(Os),en="menu",cn=!1,Ya.classList.add("hidden"),nc.classList.add("hidden");const s=!!we.active;we.closeRadio(),s?we.select():Tr.classList.remove("hidden"),$i.classList.add("hidden"),Xt.phase=Pe.MENU,Xt.clearGates(),Fn.setWeather(!1),Xe.setDefault(),$a(),kt.initialized&&kt.playMusic("menu")}Bt("btn-start-mission").addEventListener("click",()=>{we.active=null,Ka()});Bt("btn-retry").addEventListener("click",Ka);Bt("btn-menu").addEventListener("click",ef);Bt("btn-resume").addEventListener("click",nf);Bt("btn-pause-menu").addEventListener("click",ef);function nf(){en==="flight"&&(cn=!cn,nc.classList.toggle("hidden",!cn),we.setPaused(cn),$i.classList.toggle("faded",!cn),kt.ctx&&(cn?kt.ctx.suspend():kt.ctx.resume()))}window.addEventListener("pointerdown",()=>{kt.init(),en==="menu"&&kt.playMusic("menu")},{once:!0});window.addEventListener("keydown",s=>{var e;if(!(s.repeat||((e=s.target)==null?void 0:e.tagName)==="INPUT"&&s.target.type==="text")){if(en==="menu"&&s.code==="Enter")return we.active=null,Ka();switch(s.code){case"KeyC":return Ku();case"KeyR":return Jt.calibrateZero();case"KeyM":return Ju();case"KeyN":kt.flightMusic=!kt.flightMusic,en==="flight"&&(kt.flightMusic?kt.playMusic("flight"):kt.stopMusic()),Xt.showBanner(kt.flightMusic?"飛行配樂：開":"飛行配樂：關（真實模式）",1.5);return;case"Escape":return nf();case"KeyI":en==="flight"&&Xt.showBanner(ks.cyclePanelMode(),1.5);return}if(!(en!=="flight"||cn||Xt.phase!==Pe.ACTIVE))switch(s.code){case"KeyG":Vu();break;case"KeyF":tt.flapsDown&&(tt.flapsDown(),kt.playFlaps());break;case"KeyV":tt.flapsUp&&(tt.flapsUp(),kt.playFlaps());break;case"KeyH":tt.toggleHook&&tt.toggleHook()?kt.click():tt.toggleManualCollective&&tt.toggleManualCollective()&&(kt.click(),Xt.showBanner(tt.altHold?"AFCS 自動穩高：開":"純手動集體桿模式（62% 懸停）",1.8));break;case"KeyT":tt.toggleReverser&&tt.toggleReverser()&&kt.click();break;case"KeyK":tt.kind==="fixedwing"&&(tt.parkingBrake=!tt.parkingBrake,kt.click());break;case"Space":tt.kind==="helicopter"?tt.toggleAltHold()&&(kt.click(),Xt.showBanner(tt.hoverHoldMode?"自動懸停鎖定：開（放開方向鍵即剎停懸停）":"自動懸停鎖定：關",1.6)):tt.catapult==="hooked"&&Hu();break}}});window.addEventListener("resize",()=>{_e.aspect=window.innerWidth/window.innerHeight,_e.updateProjectionMatrix(),oi.setSize(window.innerWidth,window.innerHeight),ks.resize()});let Uh={pitch:0,roll:0,yaw:0};function kl(s,t){Pn.mesh.position.copy(tt.position),Pn.mesh.quaternion.copy(tt.quaternion);const e={pitch:0,roll:0,yaw:0};t&&(t.attitudeMode?(e.pitch=Me.clamp((t.pitchTargetDeg-tt.pitch)/12,-1,1),e.roll=Me.clamp((t.bankTargetDeg-tt.bank)/20,-1,1)):(e.pitch=t.pitch,e.roll=t.roll),e.yaw=t.yaw);const n=be.flaps?be.flaps[be.flaps.length-1].dCL:1;Pn.update(s,{controls:e,flapFrac:tt.flapPos!==void 0?tt.flapPos/n:0,gearPos:tt.gearPos??1,hookDown:!!tt.hookDown,engineN:tt.engineN??0,abLevel:tt.abLevel??0,spoiler:tt.spoilerPos??0,rotorRPM:tt.rotorRPM??1,collective:tt.collective??0},lr)}const ma=new L,Nh=new L,Fh=new Gn,ga=new xn;function qM(s){const t=tt.position;if(qi==="cockpit")ma.set(...be.camCockpit).applyQuaternion(tt.quaternion),_e.position.copy(t).add(ma),_e.quaternion.copy(tt.quaternion),be.kind==="helicopter"&&_e.rotateX(-.12),be.kind==="fixedwing"&&be.fbw==="airliner"&&_e.rotateX(-.08),Pn.mesh.visible=!1,_e.fov=66;else if(qi==="flyby"){if(Pn.mesh.visible=!0,ki.distanceTo(t)>900||ki.y<-1e8){const i=tt.velocity.lengthSq()>4?tt.velocity.clone().normalize():new L(0,0,-1).applyQuaternion(tt.quaternion);ki.copy(t).addScaledVector(i,420).add(new L(i.z,0,-i.x).multiplyScalar(45)),ki.y=Math.max(t.y+8,30)}_e.position.copy(ki),_e.up.set(0,1,0),_e.lookAt(t);const n=ki.distanceTo(t);_e.fov=Me.clamp(2*Math.atan(40/n)*57.3,8,60)}else{Pn.mesh.visible=!0;const n=be.hudStyle==="fighter"?.85:.35,i=be.kind==="helicopter"?.35:1;ga.setFromQuaternion(tt.quaternion,"YXZ"),ga.x*=i,ga.z*=n,Fh.setFromEuler(ga),Es.slerp(Fh,1-Math.exp(-s*(be.hudStyle==="fighter"?5:4))),ma.set(...be.camChase).applyQuaternion(Es);const r=ma.add(t);Na.lerp(r,1-Math.exp(-s*12)),_e.position.copy(Na),Nh.set(0,be.camChase[1]*.35,-30).applyQuaternion(Es).add(t),Lh.set(0,1,0).applyQuaternion(Es),_e.up.copy(Lh),_e.lookAt(Nh),_e.fov=60+Math.min(10,Math.max(0,tt.ias-150)*.05)}let e=Gi;tt.onGround&&(e+=Math.min(.08,tt.gs*.0012)),tt.abLevel&&(e+=tt.abLevel*.02),tt.stallBuffet&&(e+=tt.stallBuffet*.12),tt.vrs&&(e+=tt.vrs*.1),Xe.storm&&(e+=.04),e>.001&&(_e.position.x+=(Math.random()-.5)*e,_e.position.y+=(Math.random()-.5)*e,_e.position.z+=(Math.random()-.5)*e),Gi*=Math.exp(-s*3),_e.updateProjectionMatrix()}const $M=new ov;let lr=0,_a=0;const Go=1/120,ti={cat:"none",td:null,arrested:!1};function YM(s,t){_a+=s;let e=0;const n={wind:Xe,allowArrest:Xt.allowArrest};for(t.turbulence=Xt.easy?0:{storm:1.6,rough:.5,gusty:.5}[Ba]??.15;_a>=Go&&e<12;)tt.kind==="fixedwing"&&(tt.speedbrake=!tt.onGround&&t.brake,tt.brakes=tt.onGround&&t.brake),tt.update(Go,t,n),_a-=Go,e++;e>=12&&(_a=0)}function sf(){requestAnimationFrame(sf);const s=Math.min($M.getDelta(),.1);if(lr+=s,en==="menu"){ZM(),we.open&&Jt.hasFreshSensorData()&&we.tilt(Jt.getShapedCommand().rollCmd);const r=lr*.12,a=be.kind==="helicopter"?38:be.hudStyle==="airliner"?70:34,o=tt.position;_e.position.set(o.x+Math.sin(r)*a,o.y+a*.32,o.z+Math.cos(r)*a),_e.up.set(0,1,0),_e.lookAt(o.x,o.y+1,o.z),_e.fov=50,_e.updateProjectionMatrix(),Pn.mesh.visible=!0,kl(s,null),Xe.update(s),Fn.update(s,lr,_e,o),Fn.updateLens(o,!1),oi.render(ji,_e),ks.render(null),rr.hide(),kt.initialized&&kt.update(s,tt,{active:!1});return}let t=Uh;if(!cn){Xe.update(s);const r=Xt.getWeather();if(r!==Ba&&Xt.phase===Pe.ACTIVE&&(Ba=r,{storm:()=>Xe.setStorm(),rough:()=>Xe.setRough(),gusty:()=>Xe.setGusty(),clear:()=>Xe.setDefault()}[r](),Xt.easy&&Xe.setCalm(),Fn.setWeather(r==="storm"||r==="rough"),kt.musicOn&&kt.flightMusic&&kt.playMusic(r==="storm"||r==="rough"?"storm":"flight")),we.update(Xt,tt),t=Jt.getInput(s,be),Xt.phase===Pe.ACTIVE&&(Jt.keys.has("Enter")||Jt.enterHeld)&&rr.last){const a=rr.last.act;t=NM(t,a),pa-=s,Bo[a]&&pa<=0&&(pa=.7,window.dispatchEvent(new KeyboardEvent("keydown",{code:Bo[a]})),window.dispatchEvent(new KeyboardEvent("keyup",{code:Bo[a]})))}else pa=.15;Xt.easy&&Xt.phase===Pe.ACTIVE&&(t=Ea.apply(t,tt,Xt,s)),Uh=t,YM(s,t),Xt.easy&&Xt.phase===Pe.ACTIVE&&(tt.crashed||Ea.overshot(tt,Xt))&&(Ea.rescue(tt,Xt,Xe),Gi=.2,Na.copy(tt.position),Es.copy(tt.quaternion),Xt.showBanner("沒關係，已帶你回到安全位置，再試一次",3.5)),tt.catapult==="stroke"&&ti.cat!=="stroke"&&(Gi=.25),ti.cat=tt.catapult,tt.touchdown&&tt.touchdown!==ti.td&&(kt.playTouchdown(tt.touchdown.sink),Gi=Math.min(.6,.05+tt.touchdown.sink*.06)),ti.td=tt.touchdown,tt.arrested&&!ti.arrested&&(kt.playArrest(),Gi=.35,Xt.showBanner(`${tt.arrestWire} 號索勾掛成功！`,3)),ti.arrested=tt.arrested,Xt.update(s,tt,a=>{we.onEvent(a,Xt),a==="gate"?kt.playGateChime():a==="miss"?kt.masterCaution():a==="stage"?kt.playStageFanfare():a==="bolter"?kt.masterCaution():a==="complete"?(kt.playStageFanfare(),Os=setTimeout(()=>Ih(!0),2200)):a==="crash"&&(kt.playCrash(),Gi=1.2,Os=setTimeout(()=>Ih(!1),1800))})}en==="flight"&&!cn&&Xt.phase===Pe.ACTIVE?rr.update(s,DM(tt,Xt,Xt.easy),Jt.hasFreshSensorData()):rr.hide(),kl(s,t),qM(s),Fn.update(s,lr,_e,tt.position);const e=Fn.updateLens(tt.position,Oe==="fighter");Fn.updatePapi(tt.position),kt.update(s,tt,{active:en!=="menu"&&!cn&&!(tt.crashed&&tt.time>0),cockpit:qi==="cockpit"}),GM.textContent=Xt.getPhaseLabel(),HM.textContent=Xt.getObjectiveText();const n=tt.warnings;let i="NOMINAL";tt.crashed?i="CRASH":n.pullUp?i="PULL UP!":n.stall?i="STALL!":n.vrs?i="VRS!":n.overG?i="OVER G":n.sinkRate?i="SINK RATE":n.overtorque?i="OVERTORQUE":Xe.storm?i="CROSSWIND":tt.catapult==="hooked"?i="CAT READY":tt.arrested?i=`${tt.arrestWire}-WIRE`:tt.altHold?i="ALT HOLD":!tt.onGround&&tt.kind==="fixedwing"&&(i=tt.gearDown?"GEAR DN":"GEAR UP"),Jt.sendHudTelemetry(Xt.getOledCode(),tt.getKnots(),tt.kind==="helicopter"?tt.getRadarAltFeet():tt.getAltitudeFeet(),i),oi.render(ji,_e),ks.render({active:!0,dt:s,phys:tt,spec:be,mission:Xt,camera:_e,camMode:qi,controller:Jt,lens:e,wind:Xe.describe()})}function ZM(){const{pitchDeg:s,rollDeg:t,pitchCmd:e,rollCmd:n}=Jt.getShapedCommand();Bt("prev-pitch").textContent=`${s.toFixed(1)}°`,Bt("prev-roll").textContent=`${t.toFixed(1)}°`,Bt("prev-g").textContent=`${Jt.totalG.toFixed(2)} G`;const i=Math.max(10,Jt.maxTiltDeg),r=Math.min(.9,Jt.deadzoneDeg/i),a=Bt("tilt-dz-ring");a.style.width=`${(r*100).toFixed(1)}%`,a.style.height=`${(r*100).toFixed(1)}%`;const o=Math.max(-1,Math.min(1,t/i)),c=Math.max(-1,Math.min(1,s/i));Bt("tilt-dot-raw").style.left=`${(50+o*44).toFixed(1)}%`,Bt("tilt-dot-raw").style.top=`${(50+c*44).toFixed(1)}%`;const l=Bt("tilt-dot-cmd");l.style.left=`${(50+n*44).toFixed(1)}%`,l.style.top=`${(50+e*44).toFixed(1)}%`;const h=Math.abs(e)>0||Math.abs(n)>0;l.style.background=h?"#4ade80":"#fbbf24",Jt.source!=="keyboard"?(da.textContent=Jt.lastRawLine?`RX(${Jt.packetCount} pkt): ${Jt.lastRawLine}`:`RX(${Jt.bytesReceived} bytes)：等待資料…（若持續為 0 請按 ESP32 RESET 或確認 COM Port）`,da.style.color=Jt.hasFreshSensorData()?"#4ade80":"#fbbf24"):(da.textContent="RX 監控：尚未連線",da.style.color="#94a3b8")}Fa();ka();Qu();Oa();tf();$a();document.addEventListener("click",s=>{var e,n;const t=(n=(e=s.target).closest)==null?void 0:n.call(e,".diff button");t&&Za(t.dataset.d)});Za(Er);we=new PM({difficulty:()=>Er,setDifficulty:Za,audio:kt,connect:()=>Jt.connectSerial(),preview:s=>{s!==Oe&&(Fl(s),Fa(),ka(),Oa())},start:(s,t,e)=>{s!==Oe&&Fl(s),Ua[s]=t,Fa(),ka(),Oa(),Xt.story=e,Ka()},openFree:()=>Tr.classList.remove("hidden"),leaveEnd:()=>{en="menu",Ya.classList.add("hidden"),Xt.phase=Pe.MENU,Xt.clearGates(),Fn.setWeather(!1),Xe.setDefault(),kt.playMusic("menu"),$a()}});Tr.classList.add("hidden");Bt("btn-story-home").addEventListener("click",()=>{Tr.classList.add("hidden"),we.title()});we.title();sf();window.__sim={story:we,setDifficulty:Za,get phys(){return tt},mission:Xt,wind:Xe,controller:Jt,audio:kt,camera:_e};
