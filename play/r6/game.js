var ef=0,wu=1,tf=2;var Su=1,nf=2,ki=3,la=0,Rn=1,zt=2,Di=0,So=1,bn=2,Tu=3,Eu=4,rf=5,ca=100,sf=101,af=102,of=103,lf=104,cf=200,hf=201,uf=202,df=203,pf=204,ff=205,mf=206,gf=207,vf=208,yf=209,xf=210,_f=211,bf=212,Mf=213,wf=214,gc=0,vc=1,yc=2,To=3,xc=4,_c=5,bc=6,Mc=7,Sf=0,Tf=1,Ef=2,lr=0,wc=1,Sc=2,Tc=3,ha=4,Ec=5,Ac=6,Cc=7;var Au=300,ua=301,ls=302,Rc=303,Ic=304,Eo=306,Pl=1e3,Xs=1001,Ll=1002,zn=1003,Af=1004;var Ao=1005;var ti=1006,Pc=1007;var cs=1008;var Ni=1009,Cu=1010,Ru=1011,da=1012,Lc=1013,hs=1014,yi=1015,fn=1016,kc=1017,Dc=1018,pa=1020,Iu=35902,Pu=35899,Cf=1021,Rf=1022,Wn=1023,Co=1026,Ro=1027,Nc=1028,Uc=1029,If=1030,Lu=1031;var ku=1033,Fc=33776,Bc=33777,Oc=33778,zc=33779,Du=35840,Nu=35841,Uu=35842,Fu=35843,Bu=36196,Ou=37492,zu=37496,Hu=37808,Gu=37809,Vu=37810,Wu=37811,qu=37812,Xu=37813,ju=37814,Yu=37815,Zu=37816,$u=37817,Ku=37818,Ju=37819,Qu=37820,ed=37821,td=36492,nd=36494,id=36495,rd=36283,sd=36284,ad=36285,od=36286;var Za=2300,kl=2301,Il=2302,uu=2400,du=2401,pu=2402;var Pf=3201;var Lf=0,kf=1,us="",dn="srgb",ts="srgb-linear",$a="linear",ft="srgb";var es=7680;var Df=512,Nf=513,Uf=514,ld=515,Ff=516,Bf=517,Of=518,zf=519,fu=35044,cd=35048;var hd="300 es",ir=2e3,Ka=2001;var rr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_p=1234567,Ws=Math.PI/180,js=180/Math.PI;function ds(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(xn[255&i]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[255&e]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[63&t|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[255&n]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function mu(i,e){return(i%e+e)%e}function Xa(i,e,t){return(1-t)*i+t*e}function Vs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function An(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var Hc={DEG2RAD:Ws,RAD2DEG:js,generateUUID:ds,clamp:Qe,euclideanModulo:mu,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:Xa,damp:function(i,e,t,n){return Xa(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(mu(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(_p=i);let e=_p+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*Ws},radToDeg:function(i){return i*js},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:An,denormalize:Vs},ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],g=s[a+2],v=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=g,void(e[t+3]=v);if(u!==v||c!==d||l!==p||h!==g){let m=1-o,y=c*d+l*p+h*g+u*v,x=y>=0?1:-1,f=1-y*y;if(f>Number.EPSILON){let M=Math.sqrt(f),E=Math.atan2(M,y*x);m=Math.sin(m*E)/M,o=Math.sin(o*E)/M}let _=o*x;if(c=c*m+d*_,l=l*m+p*_,h=h*m+g*_,u=u*m+v*_,m===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-o*p,e[t+2]=l*g+h*p+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),u=o(s/2),d=c(n/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fh.copy(this).projectOnVector(e),this.sub(Fh)}reflect(e){return this.sub(Fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fh=new T,bp=new on,$e=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=r[0],m=r[3],y=r[6],x=r[1],f=r[4],_=r[7],M=r[2],E=r[5],R=r[8];return s[0]=a*v+o*x+c*M,s[3]=a*m+o*f+c*E,s[6]=a*y+o*_+c*R,s[1]=l*v+h*x+u*M,s[4]=l*m+h*f+u*E,s[7]=l*y+h*_+u*R,s[2]=d*v+p*x+g*M,s[5]=d*m+p*f+g*E,s[8]=d*y+p*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,g=t*u+n*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*l-h*n)*v,e[2]=(o*n-r*a)*v,e[3]=d*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bh.makeScale(e,t)),this}rotate(e){return this.premultiply(Bh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new $e;function ud(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hf(){let i=Ja("canvas");return i.style.display="block",i}var Mp={};function Ys(i){i in Mp||(Mp[i]=!0,console.warn(i))}function Gf(i,e,t){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var wp=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r0(){let i={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===ft&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=qs(r.r),r.g=qs(r.g),r.b=qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?$a:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ts]:{primaries:e,whitePoint:n,transfer:$a,toXYZ:wp,fromXYZ:Sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:wp,fromXYZ:Sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var ht=r0();function nr(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function qs(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Ps,Dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=Ja("canvas")),Ps.width=e.width,Ps.height=e.height;let r=Ps.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*nr(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*nr(t[n]/255)):t[n]=nr(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s0=0,Zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Oh(r[a].image)):s.push(Oh(r[a]))}else s=Oh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var a0=0,zh=new T,Cn=class i extends rr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,c=1009,l=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ds(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pl:e.x=e.x-Math.floor(e.x);break;case Xs:e.x=e.x<0?0:1;break;case Ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Pl:e.y=e.y-Math.floor(e.y);break;case Xs:e.y=e.y<0?0:1;break;case Ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null,Cn.DEFAULT_MAPPING=Au,Cn.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],v=c[2],m=c[6],y=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let f=(l+1)/2,_=(p+1)/2,M=(y+1)/2,E=(h+d)/4,R=(u+v)/4,k=(g+m)/4;return f>_&&f>M?f<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(f),r=E/n,s=R/n):_>M?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=E/r,s=k/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=R/s,r=k/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends rr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Cn(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends Nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qa=class extends Cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=Xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends Cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=Xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(s,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ba),nl.subVectors(this.max,Ba),Ls.subVectors(e.a,Ba),ks.subVectors(e.b,Ba),Ds.subVectors(e.c,Ba),wr.subVectors(ks,Ls),Sr.subVectors(Ds,ks),$r.subVectors(Ls,Ds);let t=[0,-wr.z,wr.y,0,-Sr.z,Sr.y,0,-$r.z,$r.y,wr.z,0,-wr.x,Sr.z,0,-Sr.x,$r.z,0,-$r.x,-wr.y,wr.x,0,-Sr.y,Sr.x,0,-$r.y,$r.x,0];return!!Hh(t,Ls,ks,Ds,nl)&&(t=[1,0,0,0,1,0,0,0,1],!!Hh(t,Ls,ks,Ds,nl)&&(il.crossVectors(wr,Sr),t=[il.x,il.y,il.z],Hh(t,Ls,ks,Ds,nl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(fi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new T,new T,new T,new T,new T,new T,new T,new T],fi=new T,tl=new ni,Ls=new T,ks=new T,Ds=new T,wr=new T,Sr=new T,$r=new T,Ba=new T,nl=new T,il=new T,Kr=new T;function Hh(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Kr.fromArray(i,s);let o=r.x*Math.abs(Kr.x)+r.y*Math.abs(Kr.y)+r.z*Math.abs(Kr.z),c=e.dot(Kr),l=t.dot(Kr),h=n.dot(Kr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var o0=new ni,Oa=new T,Gh=new T,ii=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):o0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);let t=Oa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Oa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(Gh)),this.expandByPoint(Oa.copy(e.center).sub(Gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$i=new T,Vh=new T,rl=new T,Tr=new T,Wh=new T,sl=new T,qh=new T,ns=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vh.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(Vh);let s=.5*e.distanceTo(t),a=-this.direction.dot(rl),o=Tr.dot(this.direction),c=-Tr.dot(rl),l=Tr.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Vh).addScaledVector(rl,d),p}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),r=$i.dot($i)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>r?null:((o>n||n!=n)&&(n=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,r,s){Wh.subVectors(t,e),sl.subVectors(n,e),qh.crossVectors(Wh,sl);let a,o=this.direction.dot(qh);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Tr.subVectors(this.origin,e);let c=a*this.direction.dot(sl.crossVectors(Tr,sl));if(c<0)return null;let l=a*this.direction.dot(Wh.cross(Tr));if(l<0||c+l>o)return null;let h=-a*Tr.dot(qh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class i{constructor(e,t,n,r,s,a,o,c,l,h,u,d,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,u,d,p,g,v,m)}set(e,t,n,r,s,a,o,c,l,h,u,d,p,g,v,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=c,y[2]=l,y[6]=h,y[10]=u,y[14]=d,y[3]=p,y[7]=g,y[11]=v,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(l0,e,c0)}lookAt(e,t,n){let r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Er.crossVectors(n,Fn),Er.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Er.crossVectors(n,Fn)),Er.normalize(),al.crossVectors(Fn,Er),r[0]=Er.x,r[4]=al.x,r[8]=Fn.x,r[1]=Er.y,r[5]=al.y,r[9]=Fn.y,r[2]=Er.z,r[6]=al.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],y=n[14],x=n[3],f=n[7],_=n[11],M=n[15],E=r[0],R=r[4],k=r[8],P=r[12],G=r[1],H=r[5],F=r[9],$=r[13],V=r[2],X=r[6],j=r[10],ce=r[14],te=r[3],Me=r[7],re=r[11],he=r[15];return s[0]=a*E+o*G+c*V+l*te,s[4]=a*R+o*H+c*X+l*Me,s[8]=a*k+o*F+c*j+l*re,s[12]=a*P+o*$+c*ce+l*he,s[1]=h*E+u*G+d*V+p*te,s[5]=h*R+u*H+d*X+p*Me,s[9]=h*k+u*F+d*j+p*re,s[13]=h*P+u*$+d*ce+p*he,s[2]=g*E+v*G+m*V+y*te,s[6]=g*R+v*H+m*X+y*Me,s[10]=g*k+v*F+m*j+y*re,s[14]=g*P+v*$+m*ce+y*he,s[3]=x*E+f*G+_*V+M*te,s[7]=x*R+f*H+_*X+M*Me,s[11]=x*k+f*F+_*j+M*re,s[15]=x*P+f*$+_*ce+M*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-r*l*u-s*o*d+n*l*d+r*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-r*a*p+r*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+n*a*p+s*o*h-n*l*h)+e[15]*(-r*o*h-t*c*u+t*o*d+r*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],y=e[15],x=u*m*l-v*d*l+v*c*p-o*m*p-u*c*y+o*d*y,f=g*d*l-h*m*l-g*c*p+a*m*p+h*c*y-a*d*y,_=h*v*l-g*u*l+g*o*p-a*v*p-h*o*y+a*u*y,M=g*u*c-h*v*c-g*o*d+a*v*d+h*o*m-a*u*m,E=t*x+n*f+r*_+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=x*R,e[1]=(v*d*s-u*m*s-v*r*p+n*m*p+u*r*y-n*d*y)*R,e[2]=(o*m*s-v*c*s+v*r*l-n*m*l-o*r*y+n*c*y)*R,e[3]=(u*c*s-o*d*s-u*r*l+n*d*l+o*r*p-n*c*p)*R,e[4]=f*R,e[5]=(h*m*s-g*d*s+g*r*p-t*m*p-h*r*y+t*d*y)*R,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*y-t*c*y)*R,e[7]=(a*d*s-h*c*s+h*r*l-t*d*l-a*r*p+t*c*p)*R,e[8]=_*R,e[9]=(g*u*s-h*v*s-g*n*p+t*v*p+h*n*y-t*u*y)*R,e[10]=(a*v*s-g*o*s+g*n*l-t*v*l-a*n*y+t*o*y)*R,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*p-t*o*p)*R,e[12]=M*R,e[13]=(h*v*r-g*u*r+g*n*d-t*v*d-h*n*m+t*u*m)*R,e[14]=(g*o*r-a*v*r-g*n*c+t*v*c+a*n*m-t*o*m)*R,e[15]=(a*u*r-h*o*r+h*n*c-t*u*c-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,g=s*u,v=a*h,m=a*u,y=o*u,x=c*l,f=c*h,_=c*u,M=n.x,E=n.y,R=n.z;return r[0]=(1-(v+y))*M,r[1]=(p+_)*M,r[2]=(g-f)*M,r[3]=0,r[4]=(p-_)*E,r[5]=(1-(d+y))*E,r[6]=(m+x)*E,r[7]=0,r[8]=(g+f)*R,r[9]=(m-x)*R,r[10]=(1-(d+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ns.set(r[0],r[1],r[2]).length(),a=Ns.set(r[4],r[5],r[6]).length(),o=Ns.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],mi.copy(this);let c=1/s,l=1/a,h=1/o;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=l,mi.elements[5]*=l,mi.elements[6]*=l,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),g,v;if(c)g=s/(a-s),v=a*s/(a-s);else if(o===ir)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else{if(o!==Ka)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),v=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),g,v;if(c)g=1/(a-s),v=a/(a-s);else if(o===ir)g=-2/(a-s),v=-(a+s)/(a-s);else{if(o!==Ka)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),v=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ns=new T,mi=new ze,l0=new T(0,0,0),c0=new T(1,1,1),Er=new T,al=new T,Fn=new T,Tp=new ze,Ep=new on,pn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ep.setFromEuler(this),this.setFromQuaternion(Ep,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},h0=0,Ap=new T,Us=new on,Ki=new ze,ol=new T,za=new T,u0=new T,d0=new on,Cp=new T(1,0,0),Rp=new T(0,1,0),Ip=new T(0,0,1),Pp={type:"added"},p0={type:"removed"},Fs={type:"childadded",child:null},Xh={type:"childremoved",child:null},Bt=class i extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new T,t=new pn,n=new on,r=new T(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ze},normalMatrix:{value:new $e}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Cp,e)}rotateY(e){return this.rotateOnAxis(Rp,e)}rotateZ(e){return this.rotateOnAxis(Ip,e)}translateOnAxis(e,t){return Ap.copy(e).applyQuaternion(this.quaternion),this.position.add(Ap.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cp,e)}translateY(e){return this.translateOnAxis(Rp,e)}translateZ(e){return this.translateOnAxis(Ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ol.copy(e):ol.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(za,ol,this.up):Ki.lookAt(ol,za,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Us.setFromRotationMatrix(Ki),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pp),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(p0),Xh.child=e,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pp),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,u0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,d0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Bt.DEFAULT_UP=new T(0,1,0),Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new T,Ji=new T,jh=new T,Qi=new T,Bs=new T,Os=new T,Lp=new T,Yh=new T,Zh=new T,$h=new T,Kh=new mt,Jh=new mt,Qh=new mt,er=class i{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gi.subVectors(e,t),r.cross(gi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){gi.subVectors(r,t),Ji.subVectors(n,t),jh.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(Ji),c=gi.dot(jh),l=Ji.dot(Ji),h=Ji.dot(jh),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qi)!==null&&Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qi.x),c.addScaledVector(a,Qi.y),c.addScaledVector(o,Qi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Kh.setScalar(0),Jh.setScalar(0),Qh.setScalar(0),Kh.fromBufferAttribute(e,t),Jh.fromBufferAttribute(e,n),Qh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kh,s.x),a.addScaledVector(Jh,s.y),a.addScaledVector(Qh,s.z),a}static isFrontFacing(e,t,n,r){return gi.subVectors(n,t),Ji.subVectors(e,t),gi.cross(Ji).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),.5*gi.cross(Ji).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Bs.subVectors(r,n),Os.subVectors(s,n),Yh.subVectors(e,n);let c=Bs.dot(Yh),l=Os.dot(Yh);if(c<=0&&l<=0)return t.copy(n);Zh.subVectors(e,r);let h=Bs.dot(Zh),u=Os.dot(Zh);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Bs,a);$h.subVectors(e,s);let p=Bs.dot($h),g=Os.dot($h);if(g>=0&&p<=g)return t.copy(s);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Os,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Lp.subVectors(s,r),o=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(Lp,o);let y=1/(m+v+d);return a=v*y,o=d*y,t.copy(n).addScaledVector(Bs,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},ll={h:0,s:0,l:0};function eu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=mu(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=eu(a,s,e+1/3),this.g=eu(a,s,e),this.b=eu(a,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=dn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let n=Vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return ht.workingToColorSpace(_n.copy(this),e),65536*Math.round(Qe(255*_n.r,0,255))+256*Math.round(Qe(255*_n.g,0,255))+Math.round(Qe(255*_n.b,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,s=_n.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=dn){ht.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(ll);let n=Xa(Ar.h,ll.h,t),r=Xa(Ar.s,ll.s,t),s=Xa(Ar.l,ll.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ke;ke.NAMES=Vf;var f0=0,Ii=class extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yt=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tr=m0();function m0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,r[c]=24,r[256|c]=24):(n[c]=31744,n[256|c]=64512,r[c]=13,r[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function g0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Qe(i,-65504,65504),tr.floatView[0]=i;let e=tr.uint32View[0],t=e>>23&511;return tr.baseTable[t]+((8388607&e)>>tr.shiftTable[t])}function v0(i){let e=i>>10;return tr.uint32View[0]=tr.mantissaTable[tr.offsetTable[e]+(1023&i)]+tr.exponentTable[e],tr.floatView[0]}var to=class{static toHalfFloat(e){return g0(e)}static fromHalfFloat(e){return v0(e)}},Yt=new T,cl=new ve,y0=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=An(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vs(t,this.array)),t}setX(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vs(t,this.array)),t}setY(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vs(t,this.array)),t}setW(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),n=An(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),n=An(n,this.array),r=An(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),n=An(n,this.array),r=An(r,this.array),s=An(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fu&&(e.usage=this.usage),e}};var no=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var io=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ue=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},x0=0,Qn=new ze,tu=new Bt,zs=new T,Bn=new ni,Ha=new ni,sn=new T,lt=class i extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ud(e)?io:no)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new T,1/0);if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Bn.min,Ha.min),Bn.expandByPoint(sn),sn.addVectors(Bn.max,Ha.max),Bn.expandByPoint(sn)):(Bn.expandByPoint(Ha.min),Bn.expandByPoint(Ha.max))}Bn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)sn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(sn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)sn.fromBufferAttribute(o,l),c&&(zs.fromBufferAttribute(e,l),sn.add(zs)),r=Math.max(r,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let k=0;k<n.count;k++)o[k]=new T,c[k]=new T;let l=new T,h=new T,u=new T,d=new ve,p=new ve,g=new ve,v=new T,m=new T;function y(k,P,G){l.fromBufferAttribute(n,k),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,G),d.fromBufferAttribute(s,k),p.fromBufferAttribute(s,P),g.fromBufferAttribute(s,G),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let H=1/(p.x*g.y-g.x*p.y);isFinite(H)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(H),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(H),o[k].add(v),o[P].add(v),o[G].add(v),c[k].add(m),c[P].add(m),c[G].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let k=0,P=x.length;k<P;++k){let G=x[k],H=G.start;for(let F=H,$=H+G.count;F<$;F+=3)y(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let f=new T,_=new T,M=new T,E=new T;function R(k){M.fromBufferAttribute(r,k),E.copy(M);let P=o[k];f.copy(P),f.sub(M.multiplyScalar(M.dot(P))).normalize(),_.crossVectors(E,P);let G=_.dot(c[k])<0?-1:1;a.setXYZW(k,f.x,f.y,f.z,G)}for(let k=0,P=x.length;k<P;++k){let G=x[k],H=G.start;for(let F=H,$=H+G.count;F<$;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new T,s=new T,a=new T,o=new T,c=new T,l=new T,h=new T,u=new T;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let v=0,m=c.length;v<m;v++){p=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let y=0;y<h;y++)d[g++]=l[p++]}return new Et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kp=new ze,Jr=new ns,hl=new ii,Dp=new T,ul=new T,dl=new T,pl=new T,nu=new T,fl=new T,Np=new T,ml=new T,Ne=class extends Bt{constructor(e=new lt,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){fl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(nu.fromBufferAttribute(u,e),a?fl.addScaledVector(nu,h):fl.addScaledVector(nu.sub(t),h))}t.add(fl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),Jr.copy(e.ray).recast(e.near),hl.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(hl,Dp)===null||Jr.origin.distanceToSquared(Dp)>(e.far-e.near)**2))return;kp.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(kp),n.boundingBox!==null&&Jr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Jr)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],y=a[m.materialIndex];for(let x=Math.max(m.start,p.start),f=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<f;x+=3)r=gl(this,y,e,n,l,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);g<v;g+=3)r=gl(this,a,e,n,l,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),t.push(r));else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],y=a[m.materialIndex];for(let x=Math.max(m.start,p.start),f=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));x<f;x+=3)r=gl(this,y,e,n,l,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);g<v;g+=3)r=gl(this,a,e,n,l,h,u,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}};function gl(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,ul),i.getVertexPosition(c,dl),i.getVertexPosition(l,pl);let h=(function(u,d,p,g,v,m,y,x){let f;if(f=d.side===1?g.intersectTriangle(y,m,v,!0,x):g.intersectTriangle(v,m,y,d.side===0,x),f===null)return null;ml.copy(x),ml.applyMatrix4(u.matrixWorld);let _=p.ray.origin.distanceTo(ml);return _<p.near||_>p.far?null:{distance:_,point:ml.clone(),object:u}})(i,e,t,n,ul,dl,pl,Np);if(h){let u=new T;er.getBarycoord(Np,ul,dl,pl,u),r&&(h.uv=er.getInterpolatedAttribute(r,o,c,l,u,new ve)),s&&(h.uv1=er.getInterpolatedAttribute(s,o,c,l,u,new ve)),a&&(h.normal=er.getInterpolatedAttribute(a,o,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new T,materialIndex:0};er.getNormal(ul,dl,pl,d.normal),h.face=d,h.barycoord=u}return h}var Ln=class i extends lt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function g(v,m,y,x,f,_,M,E,R,k,P){let G=_/R,H=M/k,F=_/2,$=M/2,V=E/2,X=R+1,j=k+1,ce=0,te=0,Me=new T;for(let re=0;re<j;re++){let he=re*H-$;for(let ue=0;ue<X;ue++){let J=ue*G-F;Me[v]=J*x,Me[m]=he*f,Me[y]=V,l.push(Me.x,Me.y,Me.z),Me[v]=0,Me[m]=0,Me[y]=E>0?1:-1,h.push(Me.x,Me.y,Me.z),u.push(ue/R),u.push(1-re/k),ce+=1}}for(let re=0;re<k;re++)for(let he=0;he<R;he++){let ue=d+he+X*re,J=d+he+X*(re+1),ge=d+(he+1)+X*(re+1),K=d+(he+1)+X*re;c.push(ue,J,K),c.push(J,ge,K),te+=6}o.addGroup(p,te,P),p+=te,d+=ce}g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=ps(i[t]);for(let r in n)e[r]=n[r]}return e}function dd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var cr={clone:ps,merge:Mn},gt=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$s=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=ir,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cr=new T,Up=new ve,Fp=new ve,an=class extends $s{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*js*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ws*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*js*Math.atan(Math.tan(.5*Ws*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,Up,Fp),t.subVectors(Fp,Up)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ws*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,Fl=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new an(Hs,1,e,t);r.layers=this.layers,this.add(r);let s=new an(Hs,1,e,t);s.layers=this.layers,this.add(s);let a=new an(Hs,1,e,t);a.layers=this.layers,this.add(a);let o=new an(Hs,1,e,t);o.layers=this.layers,this.add(o);let c=new an(Hs,1,e,t);c.layers=this.layers,this.add(c);let l=new an(Hs,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===ir)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Ka)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ro=class extends Cn{constructor(e=[],t=301,n,r,s,a,o,c,l,h){super(e,t,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bl=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ro(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ln(5,5,5),s=new gt({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Ne(r,s),o=t.minFilter;return t.minFilter===cs&&(t.minFilter=ti),new Fl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},wt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_0={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),y=this._getHandJoint(l,v);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_0)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},so=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Js=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var rx=new T;var sx=new T,ax=new T,ox=new T,lx=new ve,cx=new ve,hx=new ze,ux=new T,dx=new T,px=new T,fx=new ve,mx=new ve,gx=new ve;var vx=new T,yx=new T;var xx=new T,_x=new mt,bx=new mt,Mx=new T,wx=new ze,Sx=new T,Tx=new ii,Ex=new ze,Ax=new ns;var Qs=class extends Cn{constructor(e=null,t=1,n=1,r,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cx=new ze,Rx=new ze;var sr=class extends Et{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gs=new ze,Bp=new ze,vl=[],Op=new ni,b0=new ze,Ga=new Ne,Va=new ii,Hn=class extends Ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,b0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Op.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Va.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Va.copy(this.boundingSphere),Va.applyMatrix4(n),e.ray.intersectsSphere(Va)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Gs),Bp.multiplyMatrices(n,Gs),Ga.matrixWorld=Bp,Ga.raycast(e,vl);for(let a=0,o=vl.length;a<o;a++){let c=vl[a];c.instanceId=s,c.object=this,t.push(c)}vl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(r*this.count),r,this.count,Nc,yi));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},iu=new T,M0=new T,w0=new $e,ei=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=iu.subVectors(n,t).cross(M0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(iu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||w0.getNormalMatrix(e),r=this.coplanarPoint(iu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qr=new ii,S0=new ve(.5,.5),yl=new T,Pr=class{constructor(e=new ei,t=new ei,n=new ei,r=new ei,s=new ei,a=new ei){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],g=s[8],v=s[9],m=s[10],y=s[11],x=s[12],f=s[13],_=s[14],M=s[15];if(r[0].setComponents(l-a,p-h,y-g,M-x).normalize(),r[1].setComponents(l+a,p+h,y+g,M+x).normalize(),r[2].setComponents(l+o,p+u,y+v,M+f).normalize(),r[3].setComponents(l-o,p-u,y-v,M-f).normalize(),n)r[4].setComponents(c,d,m,_).normalize(),r[5].setComponents(l-c,p-d,y-m,M-_).normalize();else if(r[4].setComponents(l-c,p-d,y-m,M-_).normalize(),t===ir)r[5].setComponents(l+c,p+d,y+m,M+_).normalize();else{if(t!==Ka)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(c,d,m,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);let t=S0.distanceTo(e.center);return Qr.radius=.7071067811865476+t,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yl.x=r.normal.x>0?e.max.x:e.min.x,yl.y=r.normal.y>0?e.max.y:e.min.y,yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ai=new ze,Ci=new Pr,Ol=class i{constructor(){this.coordinateSystem=ir}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Ai.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ci.setFromProjectionMatrix(Ai,r.coordinateSystem,r.reversedDepth),Ci.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Ai.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ci.setFromProjectionMatrix(Ai,r.coordinateSystem,r.reversedDepth),Ci.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Ai.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ci.setFromProjectionMatrix(Ai,r.coordinateSystem,r.reversedDepth),Ci.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Ai.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ci.setFromProjectionMatrix(Ai,r.coordinateSystem,r.reversedDepth),Ci.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Ai.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ci.setFromProjectionMatrix(Ai,r.coordinateSystem,r.reversedDepth),Ci.containsPoint(e))return!0}return!1}clone(){return new i}};var gu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Ix=new ze,Px=new ke(1,1,1),Lx=new Pr,kx=new Ol,Dx=new ni,Nx=new ii,Ux=new T,Fx=new T,Bx=new T,Ox=new gu,zx=new Ne;var ea=class extends Ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zl=new T,Hl=new T,zp=new ze,Wa=new ns,xl=new ii,ru=new T,Hp=new T,Gl=class extends Bt{constructor(e=new lt,t=new ea){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)zl.fromBufferAttribute(t,r-1),Hl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=zl.distanceTo(Hl);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(r),xl.radius+=s,e.ray.intersectsSphere(xl)===!1)return;zp.copy(r).invert(),Wa.copy(e.ray).applyMatrix4(zp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,v=p-1;g<v;g+=l){let m=h.getX(g),y=h.getX(g+1),x=_l(this,e,Wa,c,m,y,g);x&&t.push(x)}if(this.isLineLoop){let g=h.getX(p-1),v=h.getX(d),m=_l(this,e,Wa,c,g,v,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,v=p-1;g<v;g+=l){let m=_l(this,e,Wa,c,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=_l(this,e,Wa,c,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _l(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(zl.fromBufferAttribute(o,r),Hl.fromBufferAttribute(o,s),t.distanceSqToSegment(zl,Hl,ru,Hp)>n)return;ru.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ru);return c<e.near||c>e.far?void 0:{distance:c,point:Hp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Gp=new T,Vp=new T,ao=class extends Gl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Gp.fromBufferAttribute(t,r),Vp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Gp.distanceTo(Vp);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vl=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wp=new ze,vu=new ns,bl=new ii,Ml=new T,ar=class extends Bt{constructor(e=new lt,t=new Vl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),bl.radius+=s,e.ray.intersectsSphere(bl)===!1)return;Wp.copy(r).invert(),vu.copy(e.ray).applyMatrix4(Wp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null)for(let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);u<d;u++){let p=l.getX(u);Ml.fromBufferAttribute(h,p),qp(Ml,p,c,r,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Ml.fromBufferAttribute(h,u),qp(Ml,u,c,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qp(i,e,t,n,r,s,a){let o=vu.distanceSqToPoint(i);if(o<t){let c=new T;vu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var is=class extends Cn{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rs=class extends Cn{constructor(e,t,n=1014,r,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==Co&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},oo=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pi=class i extends lt{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,g=2*n+s,v=r+1,m=new T,y=new T;for(let x=0;x<=g;x++){let f=0,_=0,M=0,E=0;if(x<=n){let P=x/n,G=P*Math.PI/2;_=-h-e*Math.cos(G),M=e*Math.sin(G),E=-e*Math.cos(G),f=P*u}else if(x<=n+s){let P=(x-n)/s;_=P*t-h,M=e,E=0,f=u+P*d}else{let P=(x-n-s)/n,G=P*Math.PI/2;_=h+e*Math.sin(G),M=e*Math.cos(G),E=e*Math.sin(G),f=u+d+P*u}let R=Math.max(0,Math.min(1,f/p)),k=0;x===0?k=.5/r:x===g&&(k=-.5/r);for(let P=0;P<=r;P++){let G=P/r,H=G*Math.PI*2,F=Math.sin(H),$=Math.cos(H);y.x=-M*$,y.y=_,y.z=M*F,o.push(y.x,y.y,y.z),m.set(-M*$,E,M*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(G+k,R)}if(x>0){let P=(x-1)*v;for(let G=0;G<r;G++){let H=P+G,F=P+G+1,$=x*v+G,V=x*v+G+1;a.push(H,F,$),a.push(F,V,$)}}}this.setIndex(a),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ta=class i extends lt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new T,h=new ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zt=class i extends lt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],g=0,v=[],m=n/2,y=0;function x(f){let _=g,M=new ve,E=new T,R=0,k=f===!0?e:t,P=f===!0?1:-1;for(let H=1;H<=r;H++)u.push(0,m*P,0),d.push(0,P,0),p.push(.5,.5),g++;let G=g;for(let H=0;H<=r;H++){let F=H/r*c+o,$=Math.cos(F),V=Math.sin(F);E.x=k*V,E.y=m*P,E.z=k*$,u.push(E.x,E.y,E.z),d.push(0,P,0),M.x=.5*$+.5,M.y=.5*V*P+.5,p.push(M.x,M.y),g++}for(let H=0;H<r;H++){let F=_+H,$=G+H;f===!0?h.push($,$+1,F):h.push($+1,$,F),R+=3}l.addGroup(y,R,f===!0?1:2),y+=R}(function(){let f=new T,_=new T,M=0,E=(t-e)/n;for(let R=0;R<=s;R++){let k=[],P=R/s,G=P*(t-e)+e;for(let H=0;H<=r;H++){let F=H/r,$=F*c+o,V=Math.sin($),X=Math.cos($);_.x=G*V,_.y=-P*n+m,_.z=G*X,u.push(_.x,_.y,_.z),f.set(V,E,X).normalize(),d.push(f.x,f.y,f.z),p.push(F,1-P),k.push(g++)}v.push(k)}for(let R=0;R<r;R++)for(let k=0;k<s;k++){let P=v[k][R],G=v[k+1][R],H=v[k+1][R+1],F=v[k][R+1];(e>0||k!==0)&&(h.push(P,G,F),M+=3),(t>0||k!==s-1)&&(h.push(G,H,F),M+=3)}l.addGroup(y,M,0),y+=M})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vi=class i extends Zt{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lr=class i extends lt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(p,g,v,m){let y=m+1,x=[];for(let f=0;f<=y;f++){x[f]=[];let _=p.clone().lerp(v,f/y),M=g.clone().lerp(v,f/y),E=y-f;for(let R=0;R<=E;R++)x[f][R]=R===0&&f===y?_:_.clone().lerp(M,R/E)}for(let f=0;f<y;f++)for(let _=0;_<2*(y-f)-1;_++){let M=Math.floor(_/2);_%2==0?(c(x[f][M+1]),c(x[f+1][M]),c(x[f][M])):(c(x[f][M+1]),c(x[f+1][M+1]),c(x[f+1][M]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,g){let v=3*p;g.x=e[v+0],g.y=e[v+1],g.z=e[v+2]}function h(p,g,v,m){m<0&&p.x===1&&(a[g]=p.x-1),v.x===0&&v.z===0&&(a[g]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let g=new T,v=new T,m=new T;for(let y=0;y<t.length;y+=3)l(t[y+0],g),l(t[y+1],v),l(t[y+2],m),o(g,v,m,p)})(r),(function(p){let g=new T;for(let v=0;v<s.length;v+=3)g.x=s[v+0],g.y=s[v+1],g.z=s[v+2],g.normalize().multiplyScalar(p),s[v+0]=g.x,s[v+1]=g.y,s[v+2]=g.z})(n),(function(){let p=new T;for(let g=0;g<s.length;g+=3){p.x=s[g+0],p.y=s[g+1],p.z=s[g+2];let v=u(p)/2/Math.PI+.5,m=d(p)/Math.PI+.5;a.push(v,1-m)}(function(){let g=new T,v=new T,m=new T,y=new T,x=new ve,f=new ve,_=new ve;for(let M=0,E=0;M<s.length;M+=9,E+=6){g.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),m.set(s[M+6],s[M+7],s[M+8]),x.set(a[E+0],a[E+1]),f.set(a[E+2],a[E+3]),_.set(a[E+4],a[E+5]),y.copy(g).add(v).add(m).divideScalar(3);let R=u(y);h(x,E+0,g,R),h(f,E+2,v,R),h(_,E+4,m,R)}})(),(function(){for(let g=0;g<a.length;g+=6){let v=a[g+0],m=a[g+2],y=a[g+4],x=Math.max(v,m,y),f=Math.min(v,m,y);x>.9&&f<.1&&(v<.2&&(a[g+0]+=1),m<.2&&(a[g+2]+=1),y<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(s.slice(),3)),this.setAttribute("uv",new Ue(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Wl=class i extends Lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wl=new T,Sl=new T,su=new T,Tl=new er,ql=class extends lt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Ws*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:v,b:m,c:y}=Tl;if(v.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),y.fromBufferAttribute(o,l[2]),Tl.getNormal(su),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let f=(x+1)%3,_=u[x],M=u[f],E=Tl[h[x]],R=Tl[h[f]],k=`${_}_${M}`,P=`${M}_${_}`;P in d&&d[P]?(su.dot(d[P].normal)<=s&&(p.push(E.x,E.y,E.z),p.push(R.x,R.y,R.z)),d[P]=null):k in d||(d[k]={index0:l[x],index1:l[f],normal:su.clone()})}}for(let g in d)if(d[g]){let{index0:v,index1:m}=d[g];wl.fromBufferAttribute(o,v),Sl.fromBufferAttribute(o,m),p.push(wl.x,wl.y,wl.z),p.push(Sl.x,Sl.y,Sl.z)}this.setAttribute("position",new Ue(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=n[r]-a,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new ve:new T);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new T,r=[],s=[],a=[],o=new T,c=new ze;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new T)}s[0]=new T,a[0]=new T;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Qe(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Qe(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},na=class extends Gn{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ve){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends na{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pd(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var El=new T,au=new pd,ou=new pd,lu=new pd,jl=class extends Gn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new T){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=r[(l-1)%s]:(El.subVectors(r[0],r[1]).add(r[0]),o=El);let u=r[l%s],d=r[(l+1)%s];if(this.closed||l+2<s?c=r[(l+2)%s]:(El.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=El),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),au.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,g,v,m),ou.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,g,v,m),lu.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,g,v,m)}else this.curveType==="catmullrom"&&(au.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),ou.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),lu.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return n.set(au.calc(h),ou.calc(h),lu.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new T().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xp(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function ja(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function Ya(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var lo=class extends Gn{constructor(e=new ve,t=new ve,n=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ve){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ya(e,r.x,s.x,a.x,o.x),Ya(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yl=class extends Gn{constructor(e=new T,t=new T,n=new T,r=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new T){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ya(e,r.x,s.x,a.x,o.x),Ya(e,r.y,s.y,a.y,o.y),Ya(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},co=class extends Gn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends Gn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends Gn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ja(e,r.x,s.x,a.x),ja(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Gn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ja(e,r.x,s.x,a.x),ja(e,r.y,s.y,a.y),ja(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Xp(o,c.x,l.x,h.x,u.x),Xp(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ve().fromArray(r))}return this}},$l=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:jl,CubicBezierCurve:lo,CubicBezierCurve3:Yl,EllipseCurve:na,LineCurve:co,LineCurve3:Zl,QuadraticBezierCurve:ho,QuadraticBezierCurve3:uo,SplineCurve:po}),Kl=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new $l[r.type]().fromJSON(r))}return this}},fo=class extends Kl{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new co(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ho(this.currentPoint.clone(),new ve(e,t),new ve(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new lo(this.currentPoint.clone(),new ve(e,t),new ve(n,r),new ve(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new po(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new na(e,t,n,r,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ss=class extends fo{constructor(e){super(e),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new fo().fromJSON(r))}return this}};function T0(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=jp(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(h,u,d,p){let g=[];for(let v=0,m=u.length;v<m;v++){let y=jp(h,u[v]*p,v<m-1?u[v+1]*p:h.length,p,!1);y===y.next&&(y.steiner=!0),g.push(k0(y))}g.sort(I0);for(let v=0;v<g.length;v++)d=P0(g[v],d);return d})(i,e,s,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<r;d+=t){let p=i[d],g=i[d+1];p<o&&(o=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return mo(s,a,t,o,c,l,0),a}function jp(i,e,t,n,r){let s;if(r===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Yp(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Yp(a/n|0,i[a],i[a+1],s);return s&&ia(s,s.next)&&(vo(s),s=s.next),s}function as(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!ia(n,n.next)&&Dt(n.prev,n,n.next)!==0)n=n.next;else{if(vo(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function mo(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=yu(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let g,v=1;do{let m,y=p;p=null;let x=null;for(g=0;y;){g++;let f=y,_=0;for(let E=0;E<v&&(_++,f=f.nextZ,f);E++);let M=v;for(;_>0||M>0&&f;)_!==0&&(M===0||!f||y.z<=f.z)?(m=y,y=y.nextZ,_--):(m=f,f=f.nextZ,M--),x?x.nextZ=m:p=m,m.prevZ=x,x=m;y=f}x.nextZ=null,v*=2}while(g>1)})(d)})(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?A0(i,n,r,s):E0(i))e.push(c.i,i.i,l.i),vo(i),i=l.next,o=l.next;else if((i=l)===o){a?a===1?mo(i=C0(as(i),e),e,t,n,r,s,2):a===2&&R0(i,e,t,n,r,s):mo(as(i),e,t,n,r,s,1);break}}}function E0(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(r,s,a),u=Math.min(o,c,l),d=Math.max(r,s,a),p=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&qa(r,o,s,c,a,l,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function A0(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Dt(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,u=s.y,d=a.y,p=Math.min(o,c,l),g=Math.min(h,u,d),v=Math.max(o,c,l),m=Math.max(h,u,d),y=yu(p,g,e,t,n),x=yu(v,m,e,t,n),f=i.prevZ,_=i.nextZ;for(;f&&f.z>=y&&_&&_.z<=x;){if(f.x>=p&&f.x<=v&&f.y>=g&&f.y<=m&&f!==r&&f!==a&&qa(o,h,c,u,l,d,f.x,f.y)&&Dt(f.prev,f,f.next)>=0||(f=f.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&qa(o,h,c,u,l,d,_.x,_.y)&&Dt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;f&&f.z>=y;){if(f.x>=p&&f.x<=v&&f.y>=g&&f.y<=m&&f!==r&&f!==a&&qa(o,h,c,u,l,d,f.x,f.y)&&Dt(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&qa(o,h,c,u,l,d,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function C0(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ia(n,r)&&qf(n,t,t.next,r)&&go(n,r)&&go(r,n)&&(e.push(n.i,t.i,r.i),vo(t),vo(t.next),t=i=r),t=t.next}while(t!==i);return as(t)}function R0(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&D0(a,o)){let c=Xf(a,o);return a=as(a,a.next),c=as(c,c.next),mo(a,e,t,n,r,s,0),void mo(c,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function I0(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function P0(i,e){let t=(function(r,s){let a=s,o=r.x,c=r.y,l,h=-1/0;if(ia(r,a))return a;do{if(ia(r,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let v=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(v<=o&&v>h&&(h=v,l=a.x<a.next.x?a:a.next,v===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,g=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Wf(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let v=Math.abs(c-a.y)/(o-a.x);go(a,r)&&(v<g||v===g&&(a.x>l.x||a.x===l.x&&L0(l,a)))&&(l=a,g=v)}a=a.next}while(a!==u);return l})(i,e);if(!t)return e;let n=Xf(t,i);return as(n,n.next),as(t,t.next)}function L0(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function yu(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function k0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wf(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function qa(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Wf(i,e,t,n,r,s,a,o)}function D0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&qf(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(go(i,e)&&go(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||ia(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ia(i,e){return i.x===e.x&&i.y===e.y}function qf(i,e,t,n){let r=Cl(Dt(i,e,t)),s=Cl(Dt(i,e,n)),a=Cl(Dt(t,n,i)),o=Cl(Dt(t,n,e));return r!==s&&a!==o||!(r!==0||!Al(i,t,e))||!(s!==0||!Al(i,n,e))||!(a!==0||!Al(t,i,n))||!(o!==0||!Al(t,e,n))}function Al(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Cl(i){return i>0?1:i<0?-1:0}function go(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function Xf(i,e){let t=xu(i.i,i.x,i.y),n=xu(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Yp(i,e,t,n){let r=xu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var _u=class{static triangulate(e,t,n=2){return T0(e,t,n)}},Ri=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Zp(e),$p(n,e);let a=e.length;t.forEach(Zp);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,$p(n,t[c]);let o=_u.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Zp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $p(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ra=class i extends lt{constructor(e=new ss([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:N0,f,_,M,E,R,k=!1;y&&(f=y.getSpacedPoints(h),k=!0,d=!1,_=y.computeFrenetFrames(h,!1),M=new T,E=new T,R=new T),d||(m=0,p=0,g=0,v=0);let P=o.extractPoints(l),G=P.shape,H=P.holes;if(!Ri.isClockWise(G)){G=G.reverse();for(let U=0,b=H.length;U<b;U++){let A=H[U];Ri.isClockWise(A)&&(H[U]=A.reverse())}}function F(U){let b=10000000000000001e-36,A=U[0];for(let O=1;O<=U.length;O++){let D=O%U.length,Q=U[D],W=Q.x-A.x,q=Q.y-A.y,_e=W*W+q*q,we=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(A.x),Math.abs(A.y));_e<=b*we*we?(U.splice(D,1),O--):A=Q}}F(G),H.forEach(F);let $=H.length,V=G;for(let U=0;U<$;U++){let b=H[U];G=G.concat(b)}function X(U,b,A){return b||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(b,A)}let j=G.length;function ce(U,b,A){let O,D,Q,W=U.x-b.x,q=U.y-b.y,_e=A.x-U.x,we=A.y-U.y,z=W*W+q*q,pe=W*we-q*_e;if(Math.abs(pe)>Number.EPSILON){let be=Math.sqrt(z),fe=Math.sqrt(_e*_e+we*we),oe=b.x-q/be,Pe=b.y+W/be,Ie=((A.x-we/fe-oe)*we-(A.y+_e/fe-Pe)*_e)/(W*we-q*_e);O=oe+W*Ie-U.x,D=Pe+q*Ie-U.y;let de=O*O+D*D;if(de<=2)return new ve(O,D);Q=Math.sqrt(de/2)}else{let be=!1;W>Number.EPSILON?_e>Number.EPSILON&&(be=!0):W<-Number.EPSILON?_e<-Number.EPSILON&&(be=!0):Math.sign(q)===Math.sign(we)&&(be=!0),be?(O=-q,D=W,Q=Math.sqrt(z)):(O=W,D=q,Q=Math.sqrt(z/2))}return new ve(O/Q,D/Q)}let te=[];for(let U=0,b=V.length,A=b-1,O=U+1;U<b;U++,A++,O++)A===b&&(A=0),O===b&&(O=0),te[U]=ce(V[U],V[A],V[O]);let Me=[],re,he,ue=te.concat();for(let U=0,b=$;U<b;U++){let A=H[U];re=[];for(let O=0,D=A.length,Q=D-1,W=O+1;O<D;O++,Q++,W++)Q===D&&(Q=0),W===D&&(W=0),re[O]=ce(A[O],A[Q],A[W]);Me.push(re),ue=ue.concat(re)}if(m===0)he=Ri.triangulateShape(V,H);else{let U=[],b=[];for(let A=0;A<m;A++){let O=A/m,D=p*Math.cos(O*Math.PI/2),Q=g*Math.sin(O*Math.PI/2)+v;for(let W=0,q=V.length;W<q;W++){let _e=X(V[W],te[W],Q);Ee(_e.x,_e.y,-D),O===0&&U.push(_e)}for(let W=0,q=$;W<q;W++){let _e=H[W];re=Me[W];let we=[];for(let z=0,pe=_e.length;z<pe;z++){let be=X(_e[z],re[z],Q);Ee(be.x,be.y,-D),O===0&&we.push(be)}O===0&&b.push(we)}}he=Ri.triangulateShape(U,b)}let J=he.length,ge=g+v;for(let U=0;U<j;U++){let b=d?X(G[U],ue[U],ge):G[U];k?(E.copy(_.normals[0]).multiplyScalar(b.x),M.copy(_.binormals[0]).multiplyScalar(b.y),R.copy(f[0]).add(E).add(M),Ee(R.x,R.y,R.z)):Ee(b.x,b.y,0)}for(let U=1;U<=h;U++)for(let b=0;b<j;b++){let A=d?X(G[b],ue[b],ge):G[b];k?(E.copy(_.normals[U]).multiplyScalar(A.x),M.copy(_.binormals[U]).multiplyScalar(A.y),R.copy(f[U]).add(E).add(M),Ee(R.x,R.y,R.z)):Ee(A.x,A.y,u/h*U)}for(let U=m-1;U>=0;U--){let b=U/m,A=p*Math.cos(b*Math.PI/2),O=g*Math.sin(b*Math.PI/2)+v;for(let D=0,Q=V.length;D<Q;D++){let W=X(V[D],te[D],O);Ee(W.x,W.y,u+A)}for(let D=0,Q=H.length;D<Q;D++){let W=H[D];re=Me[D];for(let q=0,_e=W.length;q<_e;q++){let we=X(W[q],re[q],O);k?Ee(we.x,we.y+f[h-1].y,f[h-1].x+A):Ee(we.x,we.y,u+A)}}}function K(U,b){let A=U.length;for(;--A>=0;){let O=A,D=A-1;D<0&&(D=U.length-1);for(let Q=0,W=h+2*m;Q<W;Q++){let q=j*Q,_e=j*(Q+1);S(b+O+q,b+D+q,b+D+_e,b+O+_e)}}}function Ee(U,b,A){c.push(U),c.push(b),c.push(A)}function Ae(U,b,A){w(U),w(b),w(A);let O=r.length/3,D=x.generateTopUV(n,r,O-3,O-2,O-1);B(D[0]),B(D[1]),B(D[2])}function S(U,b,A,O){w(U),w(b),w(O),w(b),w(A),w(O);let D=r.length/3,Q=x.generateSideWallUV(n,r,D-6,D-3,D-2,D-1);B(Q[0]),B(Q[1]),B(Q[3]),B(Q[1]),B(Q[2]),B(Q[3])}function w(U){r.push(c[3*U+0]),r.push(c[3*U+1]),r.push(c[3*U+2])}function B(U){s.push(U.x),s.push(U.y)}(function(){let U=r.length/3;if(d){let b=0,A=j*b;for(let O=0;O<J;O++){let D=he[O];Ae(D[2]+A,D[1]+A,D[0]+A)}b=h+2*m,A=j*b;for(let O=0;O<J;O++){let D=he[O];Ae(D[0]+A,D[1]+A,D[2]+A)}}else{for(let b=0;b<J;b++){let A=he[b];Ae(A[2],A[1],A[0])}for(let b=0;b<J;b++){let A=he[b];Ae(A[0]+j*h,A[1]+j*h,A[2]+j*h)}}n.addGroup(U,r.length/3-U,0)})(),(function(){let U=r.length/3,b=0;K(V,b),b+=V.length;for(let A=0,O=H.length;A<O;A++){let D=H[A];K(D,b),b+=D.length}n.addGroup(U,r.length/3-U,1)})()}this.setAttribute("position",new Ue(r,3)),this.setAttribute("uv",new Ue(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new $l[r.type]().fromJSON(r)),new i(n,e.options)}},N0={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*r],h=e[3*r+1];return[new ve(s,a),new ve(o,c),new ve(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],g=e[3*r+2],v=e[3*s],m=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new ve(a,1-c),new ve(l,1-u),new ve(d,1-g),new ve(v,1-y)]:[new ve(o,1-c),new ve(h,1-u),new ve(p,1-g),new ve(m,1-y)]}},Li=class i extends Lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Jl=class i extends lt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Qe(r,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new T,d=new ve,p=new T,g=new T,v=new T,m=0,y=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,y=e[x+1].y-e[x].y,p.x=1*y,p.y=-m,p.z=0*y,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,y=e[x+1].y-e[x].y,p.x=1*y,p.y=-m,p.z=0*y,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(g)}for(let x=0;x<=t;x++){let f=n+x*h*r,_=Math.sin(f),M=Math.cos(f);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*_,u.y=e[E].y,u.z=e[E].x*M,a.push(u.x,u.y,u.z),d.x=x/t,d.y=E/(e.length-1),o.push(d.x,d.y);let R=c[3*E+0]*_,k=c[3*E+1],P=c[3*E+0]*M;l.push(R,k,P)}}for(let x=0;x<t;x++)for(let f=0;f<e.length-1;f++){let _=f+x*e.length,M=_,E=_+e.length,R=_+e.length+1,k=_+1;s.push(M,E,k),s.push(R,k,E)}this.setIndex(s),this.setAttribute("position",new Ue(a,3)),this.setAttribute("uv",new Ue(o,2)),this.setAttribute("normal",new Ue(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},sa=class i extends Lr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ri=class i extends lt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=t/c,p=[],g=[],v=[],m=[];for(let y=0;y<h;y++){let x=y*d-a;for(let f=0;f<l;f++){let _=f*u-s;g.push(_,-x,0),v.push(0,0,1),m.push(f/o),m.push(1-y/c)}}for(let y=0;y<c;y++)for(let x=0;x<o;x++){let f=x+l*y,_=x+l*(y+1),M=x+1+l*(y+1),E=x+1+l*y;p.push(f,_,E),p.push(_,M,E)}this.setIndex(p),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ql=class i extends lt{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new T,g=new ve;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){let y=s+m/n*a;p.x=u*Math.cos(y),p.y=u*Math.sin(y),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<r;v++){let m=v*(n+1);for(let y=0;y<n;y++){let x=y+m,f=x,_=x+n+1,M=x+n+2,E=x+1;o.push(f,_,E),o.push(_,M,E)}}this.setIndex(o),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ec=class i extends lt{constructor(e=new ss([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;Ri.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,y=g.length;m<y;m++){let x=g[m];Ri.isClockWise(x)===!0&&(g[m]=x.reverse())}let v=Ri.triangulateShape(p,g);for(let m=0,y=g.length;m<y;m++){let x=g[m];p=p.concat(x)}for(let m=0,y=p.length;m<y;m++){let x=p[m];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,y=v.length;m<y;m++){let x=v[m],f=x[0]+u,_=x[1]+u,M=x[2]+u;n.push(f,_,M),c+=3}}this.setIndex(n),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(s,3)),this.setAttribute("uv",new Ue(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},xt=class i extends lt{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new T,d=new T,p=[],g=[],v=[],m=[];for(let y=0;y<=n;y++){let x=[],f=y/n,_=0;y===0&&a===0?_=.5/t:y===n&&c===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let E=M/t;u.x=-e*Math.cos(r+E*s)*Math.sin(a+f*o),u.y=e*Math.cos(a+f*o),u.z=e*Math.sin(r+E*s)*Math.sin(a+f*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+_,1-f),x.push(l++)}h.push(x)}for(let y=0;y<n;y++)for(let x=0;x<t;x++){let f=h[y][x+1],_=h[y][x],M=h[y+1][x],E=h[y+1][x+1];(y!==0||a>0)&&p.push(f,_,E),(y!==n-1||c<Math.PI)&&p.push(_,M,E)}this.setIndex(p),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},tc=class i extends Lr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ot=class i extends lt{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new T,u=new T,d=new T;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let v=g/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let v=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,y=(r+1)*(p-1)+g,x=(r+1)*p+g;a.push(v,m,x),a.push(m,y,x)}this.setIndex(a),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},nc=class i extends lt{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],l=[],h=[],u=new T,d=new T,p=new T,g=new T,v=new T,m=new T,y=new T;for(let f=0;f<=n;++f){let _=f/n*s*Math.PI*2;x(_,s,a,e,p),x(_+.01,s,a,e,g),m.subVectors(g,p),y.addVectors(g,p),v.crossVectors(m,y),y.crossVectors(v,m),v.normalize(),y.normalize();for(let M=0;M<=r;++M){let E=M/r*Math.PI*2,R=-t*Math.cos(E),k=t*Math.sin(E);u.x=p.x+(R*y.x+k*v.x),u.y=p.y+(R*y.y+k*v.y),u.z=p.z+(R*y.z+k*v.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(f/n),h.push(M/r)}}for(let f=1;f<=n;f++)for(let _=1;_<=r;_++){let M=(r+1)*(f-1)+(_-1),E=(r+1)*f+(_-1),R=(r+1)*f+_,k=(r+1)*(f-1)+_;o.push(M,E,k),o.push(E,R,k)}function x(f,_,M,E,R){let k=Math.cos(f),P=Math.sin(f),G=M/_*f,H=Math.cos(G);R.x=E*(2+H)*.5*k,R.y=E*(2+H)*P*.5,R.z=E*Math.sin(G)*.5}this.setIndex(o),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ic=class i extends lt{constructor(e=new uo(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new T,c=new T,l=new ve,h=new T,u=[],d=[],p=[],g=[];function v(m){h=e.getPointAt(m/t,h);let y=a.normals[m],x=a.binormals[m];for(let f=0;f<=r;f++){let _=f/r*Math.PI*2,M=Math.sin(_),E=-Math.cos(_);c.x=E*y.x+M*x.x,c.y=E*y.y+M*x.y,c.z=E*y.z+M*x.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let y=0;y<=r;y++)l.x=m/t,l.y=y/r,p.push(l.x,l.y)})(),(function(){for(let m=1;m<=t;m++)for(let y=1;y<=r;y++){let x=(r+1)*(m-1)+(y-1),f=(r+1)*m+(y-1),_=(r+1)*m+y,M=(r+1)*(m-1)+y;g.push(x,f,M),g.push(f,_,M)}})()})(),this.setIndex(g),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $l[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},rc=class extends lt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new T,s=new T;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,g=d+u.count;p<g;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),y=o.getX(p+(v+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,y),Kp(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Kp(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Kp(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var Hx=Object.freeze({__proto__:null,BoxGeometry:Ln,CapsuleGeometry:Pi,CircleGeometry:ta,ConeGeometry:vi,CylinderGeometry:Zt,DodecahedronGeometry:Wl,EdgesGeometry:ql,ExtrudeGeometry:ra,IcosahedronGeometry:Li,LatheGeometry:Jl,OctahedronGeometry:sa,PlaneGeometry:ri,PolyhedronGeometry:Lr,RingGeometry:Ql,ShapeGeometry:ec,SphereGeometry:xt,TetrahedronGeometry:tc,TorusGeometry:Ot,TorusKnotGeometry:nc,TubeGeometry:ic,WireframeGeometry:rc});var yo=class extends gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vn=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xo=class extends Vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var aa=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rl(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function U0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var os=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends os{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case du:s=e,o=2*t-n;break;case pu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case du:a=e,c=2*n-t;break;case pu:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),v=g*g,m=v*g,y=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,f=(-1-p)*m+(1.5+p)*v+.5*g,_=p*m-p*v;for(let M=0;M!==o;++M)s[M]=y*a[h+M]+x*a[l+M]+f*a[c+M]+_*a[u+M];return s}},oc=class extends os{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},lc=class extends os{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rl(t,this.TimeBufferType),this.values=Rl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rl(e.times,Array),values:Rl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ac(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Za:t=this.InterpolantFactoryMethodDiscrete;break;case kl:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&U0(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Il,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[u+p]||g!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};On.prototype.ValueTypeName="",On.prototype.TimeBufferType=Float32Array,On.prototype.ValueBufferType=Float32Array,On.prototype.DefaultInterpolation=kl;var Rr=class extends On{constructor(e,t,n){super(e,t,n)}};Rr.prototype.ValueTypeName="bool",Rr.prototype.ValueBufferType=Array,Rr.prototype.DefaultInterpolation=Za,Rr.prototype.InterpolantFactoryMethodLinear=void 0,Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};cc.prototype.ValueTypeName="color";var hc=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};hc.prototype.ValueTypeName="number";var uc=class extends os{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)on.slerpFlat(s,0,a,l-o,a,l,c);return s}},_o=class extends On{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}};_o.prototype.ValueTypeName="quaternion",_o.prototype.InterpolantFactoryMethodSmooth=void 0;var Ir=class extends On{constructor(e,t,n){super(e,t,n)}};Ir.prototype.ValueTypeName="string",Ir.prototype.ValueBufferType=Array,Ir.prototype.DefaultInterpolation=Za,Ir.prototype.InterpolantFactoryMethodLinear=void 0,Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};dc.prototype.ValueTypeName="vector";var pc=class{constructor(e,t,n){let r=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},jf=new pc,fc=class{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var bo=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Mo=class extends bo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cu=new ze,Jp=new T,Qp=new T,bu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jp),Qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qp),t.updateMatrixWorld(),cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gx=new ze,Vx=new T,Wx=new T;var or=class extends $s{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mu=class extends bu{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Mu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qx=new ze,Xx=new ze,jx=new ze;var mc=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},wo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Yx=new T,Zx=new on,$x=new T,Kx=new T,Jx=new T;var Qx=new T,e1=new on,t1=new T,n1=new T;var fd="\\[\\]\\.:\\/",F0=new RegExp("["+fd+"]","g"),hu="[^"+fd+"]",B0="[^"+fd.replace("\\.","")+"]",O0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",hu)+/(WCOD+)?/.source.replace("WCOD",B0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu)+"$"),z0=["material","materials","bones","map"],Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(e){let t=O0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);z0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=class{constructor(i,e,t){let n=t||Tt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray],Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i1=new Float32Array(1);var r1=new ze;var s1=new ve;var a1=new T,o1=new T,l1=new T,c1=new T,h1=new T,u1=new T,d1=new T;var p1=new T;var f1=new T,m1=new ze,g1=new ze;var v1=new T,y1=new ke,x1=new ke;var _1=new T,b1=new T,M1=new T;var w1=new T,S1=new $s;var T1=new ni;var E1=new T;function md(i,e,t,n){let r=(function(s){switch(s){case Ni:case Cu:return{byteLength:1,components:1};case da:case Ru:case fn:return{byteLength:2,components:1};case kc:case Dc:return{byteLength:2,components:4};case hs:case Lc:case yi:return{byteLength:4,components:1};case Iu:case Pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return i*e;case Nc:case Uc:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case Wn:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function vm(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function j0(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(i.bindBuffer(o,s),l.length===0)i.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];i.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var et={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},Re={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ui={basic:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ke(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Mn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Mn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ke(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Mn([Re.points,Re.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Mn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Mn([Re.common,Re.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Mn([Re.sprite,Re.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Mn([Re.common,Re.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Mn([Re.lights,Re.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Ui.physical={uniforms:Mn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Gc={r:0,b:0,g:0},fs=new pn,Y0=new ze;function Z0(i,e,t,n,r,s,a){let o=new ke(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function g(m){let y=m.isScene===!0?m.background:null;return y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y}function v(m,y){m.getRGB(Gc,dd(i)),n.buffers.color.setClear(Gc.r,Gc.g,Gc.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),h=y,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let y=!1,x=g(m);x===null?v(o,h):x&&x.isColor&&(v(x,1),y=!0);let f=i.xr.getEnvironmentBlendMode();f==="additive"?n.buffers.color.setClear(0,0,0,1,a):f==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(m,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===Eo)?(l===void 0&&(l=new Ne(new Ln(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:ps(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(f,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),fs.copy(y.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(fs)),l.material.toneMapped=ht.getTransfer(x.colorSpace)!==ft,u===x&&d===x.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ne(new ri(2,2),new gt({name:"BackgroundMaterial",uniforms:ps(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:la,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ht.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function $0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=l(null),s=r,a=!1;function o(y){return i.bindVertexArray(y)}function c(y){return i.deleteVertexArray(y)}function l(y){let x=[],f=[],_=[];for(let M=0;M<t;M++)x[M]=0,f[M]=0,_[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:f,attributeDivisors:_,object:y,attributes:{},index:null}}function h(){let y=s.newAttributes;for(let x=0,f=y.length;x<f;x++)y[x]=0}function u(y){d(y,0)}function d(y,x){let f=s.newAttributes,_=s.enabledAttributes,M=s.attributeDivisors;f[y]=1,_[y]===0&&(i.enableVertexAttribArray(y),_[y]=1),M[y]!==x&&(i.vertexAttribDivisor(y,x),M[y]=x)}function p(){let y=s.newAttributes,x=s.enabledAttributes;for(let f=0,_=x.length;f<_;f++)x[f]!==y[f]&&(i.disableVertexAttribArray(f),x[f]=0)}function g(y,x,f,_,M,E,R){R===!0?i.vertexAttribIPointer(y,x,f,M,E):i.vertexAttribPointer(y,x,f,_,M,E)}function v(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(y,x,f,_,M){let E=!1,R=(function(k,P,G){let H=G.wireframe===!0,F=n[k.id];F===void 0&&(F={},n[k.id]=F);let $=F[P.id];$===void 0&&($={},F[P.id]=$);let V=$[H];return V===void 0&&(V=l(i.createVertexArray()),$[H]=V),V})(_,f,x);s!==R&&(s=R,o(s.object)),E=(function(k,P,G,H){let F=s.attributes,$=P.attributes,V=0,X=G.getAttributes();for(let j in X)if(X[j].location>=0){let ce=F[j],te=$[j];if(te===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(te=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(te=k.instanceColor)),ce===void 0||ce.attribute!==te||te&&ce.data!==te.data)return!0;V++}return s.attributesNum!==V||s.index!==H})(y,_,f,M),E&&(function(k,P,G,H){let F={},$=P.attributes,V=0,X=G.getAttributes();for(let j in X)if(X[j].location>=0){let ce=$[j];ce===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(ce=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(ce=k.instanceColor));let te={};te.attribute=ce,ce&&ce.data&&(te.data=ce.data),F[j]=te,V++}s.attributes=F,s.attributesNum=V,s.index=H})(y,_,f,M),M!==null&&e.update(M,i.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,(function(k,P,G,H){h();let F=H.attributes,$=G.getAttributes(),V=P.defaultAttributeValues;for(let X in $){let j=$[X];if(j.location>=0){let ce=F[X];if(ce===void 0&&(X==="instanceMatrix"&&k.instanceMatrix&&(ce=k.instanceMatrix),X==="instanceColor"&&k.instanceColor&&(ce=k.instanceColor)),ce!==void 0){let te=ce.normalized,Me=ce.itemSize,re=e.get(ce);if(re===void 0)continue;let he=re.buffer,ue=re.type,J=re.bytesPerElement,ge=ue===i.INT||ue===i.UNSIGNED_INT||ce.gpuType===Lc;if(ce.isInterleavedBufferAttribute){let K=ce.data,Ee=K.stride,Ae=ce.offset;if(K.isInstancedInterleavedBuffer){for(let S=0;S<j.locationSize;S++)d(j.location+S,K.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let S=0;S<j.locationSize;S++)u(j.location+S);i.bindBuffer(i.ARRAY_BUFFER,he);for(let S=0;S<j.locationSize;S++)g(j.location+S,Me/j.locationSize,ue,te,Ee*J,(Ae+Me/j.locationSize*S)*J,ge)}else{if(ce.isInstancedBufferAttribute){for(let K=0;K<j.locationSize;K++)d(j.location+K,ce.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let K=0;K<j.locationSize;K++)u(j.location+K);i.bindBuffer(i.ARRAY_BUFFER,he);for(let K=0;K<j.locationSize;K++)g(j.location+K,Me/j.locationSize,ue,te,Me*J,Me/j.locationSize*K*J,ge)}}else if(V!==void 0){let te=V[X];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(j.location,te);break;case 3:i.vertexAttrib3fv(j.location,te);break;case 4:i.vertexAttrib4fv(j.location,te);break;default:i.vertexAttrib1fv(j.location,te)}}}}p()})(y,x,f,_),M!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let y in n){let x=n[y];for(let f in x){let _=x[f];for(let M in _)c(_[M].object),delete _[M];delete x[f]}delete n[y]}},releaseStatesOfGeometry:function(y){if(n[y.id]===void 0)return;let x=n[y.id];for(let f in x){let _=x[f];for(let M in _)c(_[M].object),delete _[M];delete x[f]}delete n[y.id]},releaseStatesOfProgram:function(y){for(let x in n){let f=n[x];if(f[y.id]===void 0)continue;let _=f[y.id];for(let M in _)c(_[M].object),delete _[M];delete f[y.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function K0(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)r(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,n,1)}}}function J0(i,e,t,n){let r;function s(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===Wn||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Ni&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==yi&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function Q0(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ei,o=new $e,c={value:null,needsUpdate:!1};function l(h,u,d,p){let g=h!==null?h.length:0,v=null;if(g!==0){if(v=c.value,p!==!0||v===null){let m=d+4*g,y=u.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,f=d;x!==g;++x,f+=4)a.copy(h[x]).applyMatrix4(y,o),a.normal.toArray(v,f),v[f+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,g=h.clipIntersection,v=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!v)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let y=s?0:n,x=4*y,f=m.clippingState||null;c.value=f,f=l(p,u,x,d);for(let _=0;_!==x;++_)f[_]=t[_];m.clippingState=f,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}}}function ev(i){let e=new WeakMap;function t(r,s){return s===Rc?r.mapping=ua:s===Ic&&(r.mapping=ls),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Rc||s===Ic){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Bl(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Yf=[.125,.215,.35,.446,.526,.582],Io=20,gd=new or,Zf=new ke,vd=null,yd=0,xd=0,_d=!1,gs=(1+Math.sqrt(5))/2,fa=1/gs,$f=[new T(-gs,fa,0),new T(gs,fa,0),new T(-fa,0,gs),new T(fa,0,gs),new T(0,gs,-fa),new T(0,gs,fa),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],tv=new T,ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=tv}=s;vd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),_d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vd,yd,xd),this._renderer.xr.enabled=_d,e.scissorTest=!1,Vc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ua||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),_d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:fn,format:Wn,colorSpace:ts,depthBuffer:!1},r=Kf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+Yf.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let g=1/p;d>a-4?g=Yf[d-a+4-1]:d===0&&(g=0),l.push(g);let v=1/(p-2),m=-v,y=1+v,x=[m,m,y,m,y,y,m,m,y,y,m,y],f=6,_=6,M=3,E=2,R=1,k=new Float32Array(M*_*f),P=new Float32Array(E*_*f),G=new Float32Array(R*_*f);for(let F=0;F<f;F++){let $=F%3*2/3-1,V=F>2?0:-1,X=[$,V,0,$+2/3,V,0,$+2/3,V+1,0,$,V,0,$+2/3,V+1,0,$,V+1,0];k.set(X,M*_*F),P.set(x,E*_*F);let j=[F,F,F,F,F,F];G.set(j,R*_*F)}let H=new lt;H.setAttribute("position",new Et(k,M)),H.setAttribute("uv",new Et(P,E)),H.setAttribute("faceIndex",new Et(G,R)),o.push(H),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(Io),h=new T(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:Io,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Id(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,gd)}_sceneToCubeUV(e,t,n,r,s){let a=new an(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(Zf),l.toneMapping=lr,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let d=new yt({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),p=new Ne(new Ln,d),g=!1,v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,g=!0):(d.color.copy(Zf),g=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[m],s.y,s.z)):y===1?(a.up.set(0,0,o[m]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[m],s.z)):(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[m]));let x=this._cubeSize;Vc(r,y*x,m>2?x:0,x,x),l.setRenderTarget(r),g&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ua||e.mapping===ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Vc(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,gd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=$f[(r-s-1)%$f.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ne(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,g=s/p,v=isFinite(s)?1+Math.floor(3*g):Io;v>Io&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],y=0;for(let _=0;_<Io;++_){let M=_/g,E=Math.exp(-M*M/2);m.push(E),_===0?y+=E:_<v&&(y+=2*E)}for(let _=0;_<m.length;_++)m[_]=m[_]/y;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let f=this._sizeLods[r];Vc(t,3*f*(r>x-4?r-x+4:0),4*(this._cubeSize-f),3*f,2*f),c.setRenderTarget(t),c.render(h,gd)}};function Kf(i,e,t){let n=new Vt(i,e,t);return n.texture.mapping=Eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Jf(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Id(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Qf(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Id(){return`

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
	`}function nv(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Rc||s===Ic,o=s===ua||s===ls;if(a||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new ga(i)),c=a?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new ga(i)),c=a?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",n),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function iv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function rv(i,e,t,n){let r={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete r[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,y=v.length;m<y;m+=3){let x=v[m+0],f=v[m+1],_=v[m+2];l.push(x,f,f,_,_,x)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,y=v.length/3-1;m<y;m+=3){let x=m+0,f=m+1,_=m+2;l.push(x,f,f,_,_,x)}}}let p=new(ud(l)?io:no)(l,1);p.version=d;let g=s.get(c);g&&e.remove(g),s.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",a),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function sv(i,e,t){let n,r,s;function a(o,c,l){l!==0&&(i.drawElementsInstanced(n,c,r,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,c){i.drawElements(n,c,r,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,c,0,r,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,n,1)}}}function av(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function ov(i,e,t){let n=new WeakMap,r=new mt;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let k=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),g===!0&&(x=3);let f=a.attributes.position.count*x,_=1;f>e.maxTextureSize&&(_=Math.ceil(f/e.maxTextureSize),f=e.maxTextureSize);let M=new Float32Array(f*_*4*h),E=new Qa(M,f,_,h);E.type=yi,E.needsUpdate=!0;let R=4*x;for(let P=0;P<h;P++){let G=v[P],H=m[P],F=y[P],$=f*_*4*P;for(let V=0;V<G.count;V++){let X=V*R;d===!0&&(r.fromBufferAttribute(G,V),M[$+X+0]=r.x,M[$+X+1]=r.y,M[$+X+2]=r.z,M[$+X+3]=0),p===!0&&(r.fromBufferAttribute(H,V),M[$+X+4]=r.x,M[$+X+5]=r.y,M[$+X+6]=r.z,M[$+X+7]=0),g===!0&&(r.fromBufferAttribute(F,V),M[$+X+8]=r.x,M[$+X+9]=r.y,M[$+X+10]=r.z,M[$+X+11]=F.itemSize===4?r.w:1)}}u={count:h,texture:E,size:new ve(f,_)},n.set(a,u),a.addEventListener("dispose",k)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function lv(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var ym=new Cn,em=new rs(1,1),xm=new Qa,_m=new Ul,bm=new ro,tm=[],nm=[],im=new Float32Array(16),rm=new Float32Array(9),sm=new Float32Array(4);function va(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=tm[r];if(s===void 0&&(s=new Float32Array(r),tm[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xc(i,e){let t=nm[e];t===void 0&&(t=new Int32Array(e),nm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hv(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;sm.set(n),i.uniformMatrix2fv(this.addr,!1,sm),Qt(t,n)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;rm.set(n),i.uniformMatrix3fv(this.addr,!1,rm),Qt(t,n)}}function mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;im.set(n),i.uniformMatrix4fv(this.addr,!1,im),Qt(t,n)}}function gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vv(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function _v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bv(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function Sv(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(em.compareFunction=ld,s=em):s=ym,t.setTexture2D(e||s,r)}function Tv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||_m,r)}function Ev(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bm,r)}function Av(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||xm,r)}function Cv(i,e){i.uniform1fv(this.addr,e)}function Rv(i,e){let t=va(e,this.size,2);i.uniform2fv(this.addr,t)}function Iv(i,e){let t=va(e,this.size,3);i.uniform3fv(this.addr,t)}function Pv(i,e){let t=va(e,this.size,4);i.uniform4fv(this.addr,t)}function Lv(i,e){let t=va(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kv(i,e){let t=va(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dv(i,e){let t=va(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Nv(i,e){i.uniform1iv(this.addr,e)}function Uv(i,e){i.uniform2iv(this.addr,e)}function Fv(i,e){i.uniform3iv(this.addr,e)}function Bv(i,e){i.uniform4iv(this.addr,e)}function Ov(i,e){i.uniform1uiv(this.addr,e)}function zv(i,e){i.uniform2uiv(this.addr,e)}function Hv(i,e){i.uniform3uiv(this.addr,e)}function Gv(i,e){i.uniform4uiv(this.addr,e)}function Vv(i,e,t){let n=this.cache,r=e.length,s=Xc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ym,s[a])}function Wv(i,e,t){let n=this.cache,r=e.length,s=Xc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||_m,s[a])}function qv(i,e,t){let n=this.cache,r=e.length,s=Xc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||bm,s[a])}function Xv(i,e,t){let n=this.cache,r=e.length,s=Xc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||xm,s[a])}var Md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return cv;case 35664:return hv;case 35665:return uv;case 35666:return dv;case 35674:return pv;case 35675:return fv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return vv;case 35668:case 35672:return yv;case 35669:case 35673:return xv;case 5125:return _v;case 36294:return bv;case 36295:return Mv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Av}})(t.type)}},wd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Cv;case 35664:return Rv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return kv;case 35676:return Dv;case 5124:case 35670:return Nv;case 35667:case 35671:return Uv;case 35668:case 35672:return Fv;case 35669:case 35673:return Bv;case 5125:return Ov;case 36294:return zv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Xv}})(t.type)}},Sd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},bd=/(\w+)(\])?(\[|\.)?/g;function am(i,e){i.seq.push(e),i.map[e.id]=e}function jv(i,e,t){let n=i.name,r=n.length;for(bd.lastIndex=0;;){let s=bd.exec(n),a=bd.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===r){am(t,l===void 0?new Md(o,i,e):new wd(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Sd(o),am(t,h)),t=h}}}var ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);jv(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function om(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yv=0,lm=new $e;function cm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let g=p+1;h.push(`${g===c?">":" "} ${g}: ${l[p]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function Zv(i,e){let t=(function(n){ht._getMatrix(lm,ht.workingColorSpace,n);let r=`mat3( ${lm.elements.map(s=>s.toFixed(4))} )`;switch(ht.getTransfer(n)){case $a:return[r,"LinearTransferOETF"];case ft:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $v(i,e){let t;switch(e){case wc:t="Linear";break;case Sc:t="Reinhard";break;case Tc:t="Cineon";break;case ha:t="ACESFilmic";break;case Ac:t="AgX";break;case Cc:t="Neutral";break;case Ec:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wc=new T;function Kv(){return ht.getLuminanceCoefficients(Wc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Wc.x.toFixed(4)}, ${Wc.y.toFixed(4)}, ${Wc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Po(i){return i!==""}function hm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function um(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Td(i){return i.replace(Jv,ey)}var Qv=new Map;function ey(i,e){let t=et[e];if(t===void 0){let n=Qv.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Td(t)}var ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dm(i){return i.replace(ty,ny)}function ny(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function pm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function iy(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(H){let F="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===Su?F="SHADOWMAP_TYPE_PCF":H.shadowMapType===nf?F="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===ki&&(F="SHADOWMAP_TYPE_VSM"),F})(t),l=(function(H){let F="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case ua:case ls:F="ENVMAP_TYPE_CUBE";break;case Eo:F="ENVMAP_TYPE_CUBE_UV"}return F})(t),h=(function(H){let F="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===ls&&(F="ENVMAP_MODE_REFRACTION"),F})(t),u=(function(H){let F="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case Sf:F="ENVMAP_BLENDING_MULTIPLY";break;case Tf:F="ENVMAP_BLENDING_MIX";break;case Ef:F="ENVMAP_BLENDING_ADD"}return F})(t),d=(function(H){let F=H.envMapCubeUVHeight;if(F===null)return null;let $=Math.log2(F)-2,V=1/F;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:V,maxMip:$}})(t),p=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",H.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)})(t),g=(function(H){let F=[];for(let $ in H){let V=H[$];V!==!1&&F.push("#define "+$+" "+V)}return F.join(`
`)})(s),v=r.createProgram(),m,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Po).join(`
`),m.length>0&&(m+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Po).join(`
`),y.length>0&&(y+=`
`)):(m=[pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),y=[pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==lr?"#define TONE_MAPPING":"",t.toneMapping!==lr?et.tonemapping_pars_fragment:"",t.toneMapping!==lr?$v("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Zv("linearToOutputTexel",t.outputColorSpace),Kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),a=Td(a),a=hm(a,t),a=um(a,t),o=Td(o),o=hm(o,t),o=um(o,t),a=dm(a),o=dm(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["#define varying in",t.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let f=x+m+a,_=x+y+o,M=om(r,r.VERTEX_SHADER,f),E=om(r,r.FRAGMENT_SHADER,_);function R(H){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(v)||"",$=r.getShaderInfoLog(M)||"",V=r.getShaderInfoLog(E)||"",X=F.trim(),j=$.trim(),ce=V.trim(),te=!0,Me=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,M,E);else{let re=cm(r,M,"vertex"),he=cm(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+X+`
`+re+`
`+he)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):j!==""&&ce!==""||(Me=!1);Me&&(H.diagnostics={runnable:te,programLog:X,vertexShader:{log:j,prefix:m},fragmentShader:{log:ce,prefix:y}})}r.deleteShader(M),r.deleteShader(E),k=new ma(r,v),P=(function(F,$){let V={},X=F.getProgramParameter($,F.ACTIVE_ATTRIBUTES);for(let j=0;j<X;j++){let ce=F.getActiveAttrib($,j),te=ce.name,Me=1;ce.type===F.FLOAT_MAT2&&(Me=2),ce.type===F.FLOAT_MAT3&&(Me=3),ce.type===F.FLOAT_MAT4&&(Me=4),V[te]={type:ce.type,location:F.getAttribLocation($,te),locationSize:Me}}return V})(r,v)}let k,P;r.attachShader(v,M),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return k===void 0&&R(this),k},this.getAttributes=function(){return P===void 0&&R(this),P};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(v,37297)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=E,this}var ry=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ad(e),t.set(e,n)),n}},Ad=class{constructor(e){this.id=ry++,this.code=e,this.usedTimes=0}};function sy(i,e,t,n,r,s,a){let o=new eo,c=new Ed,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,y,x,f,_){let M=f.fog,E=_.geometry,R=m.isMeshStandardMaterial?f.environment:null,k=(m.isMeshStandardMaterial?t:e).get(m.envMap||R),P=k&&k.mapping===Eo?k.image.height:null,G=g[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let H=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,F=H!==void 0?H.length:0,$,V,X,j,ce=0;if(E.morphAttributes.position!==void 0&&(ce=1),E.morphAttributes.normal!==void 0&&(ce=2),E.morphAttributes.color!==void 0&&(ce=3),G){let pt=Ui[G];$=pt.vertexShader,V=pt.fragmentShader}else $=m.vertexShader,V=m.fragmentShader,c.update(m),X=c.getVertexShaderID(m),j=c.getFragmentShaderID(m);let te=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),re=_.isInstancedMesh===!0,he=_.isBatchedMesh===!0,ue=!!m.map,J=!!m.matcap,ge=!!k,K=!!m.aoMap,Ee=!!m.lightMap,Ae=!!m.bumpMap,S=!!m.normalMap,w=!!m.displacementMap,B=!!m.emissiveMap,U=!!m.metalnessMap,b=!!m.roughnessMap,A=m.anisotropy>0,O=m.clearcoat>0,D=m.dispersion>0,Q=m.iridescence>0,W=m.sheen>0,q=m.transmission>0,_e=A&&!!m.anisotropyMap,we=O&&!!m.clearcoatMap,z=O&&!!m.clearcoatNormalMap,pe=O&&!!m.clearcoatRoughnessMap,be=Q&&!!m.iridescenceMap,fe=Q&&!!m.iridescenceThicknessMap,oe=W&&!!m.sheenColorMap,Pe=W&&!!m.sheenRoughnessMap,Ie=!!m.specularMap,de=!!m.specularColorMap,N=!!m.specularIntensityMap,ee=q&&!!m.transmissionMap,Y=q&&!!m.thicknessMap,ie=!!m.gradientMap,ae=!!m.alphaMap,se=m.alphaTest>0,Ce=!!m.alphaHash,Te=!!m.extensions,L=lr;m.toneMapped&&(te!==null&&te.isXRRenderTarget!==!0||(L=i.toneMapping));let Be={shaderID:G,shaderType:m.type,shaderName:m.name,vertexShader:$,fragmentShader:V,defines:m.defines,customVertexShaderID:X,customFragmentShaderID:j,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:he,batchingColor:he&&_._colorsTexture!==null,instancing:re,instancingColor:re&&_.instanceColor!==null,instancingMorph:re&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ts,alphaToCoverage:!!m.alphaToCoverage,map:ue,matcap:J,envMap:ge,envMapMode:ge&&k.mapping,envMapCubeUVHeight:P,aoMap:K,lightMap:Ee,bumpMap:Ae,normalMap:S,displacementMap:d&&w,emissiveMap:B,normalMapObjectSpace:S&&m.normalMapType===kf,normalMapTangentSpace:S&&m.normalMapType===Lf,metalnessMap:U,roughnessMap:b,anisotropy:A,anisotropyMap:_e,clearcoat:O,clearcoatMap:we,clearcoatNormalMap:z,clearcoatRoughnessMap:pe,dispersion:D,iridescence:Q,iridescenceMap:be,iridescenceThicknessMap:fe,sheen:W,sheenColorMap:oe,sheenRoughnessMap:Pe,specularMap:Ie,specularColorMap:de,specularIntensityMap:N,transmission:q,transmissionMap:ee,thicknessMap:Y,gradientMap:ie,opaque:m.transparent===!1&&m.blending===So&&m.alphaToCoverage===!1,alphaMap:ae,alphaTest:se,alphaHash:Ce,combine:m.combine,mapUv:ue&&v(m.map.channel),aoMapUv:K&&v(m.aoMap.channel),lightMapUv:Ee&&v(m.lightMap.channel),bumpMapUv:Ae&&v(m.bumpMap.channel),normalMapUv:S&&v(m.normalMap.channel),displacementMapUv:w&&v(m.displacementMap.channel),emissiveMapUv:B&&v(m.emissiveMap.channel),metalnessMapUv:U&&v(m.metalnessMap.channel),roughnessMapUv:b&&v(m.roughnessMap.channel),anisotropyMapUv:_e&&v(m.anisotropyMap.channel),clearcoatMapUv:we&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:z&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&v(m.sheenRoughnessMap.channel),specularMapUv:Ie&&v(m.specularMap.channel),specularColorMapUv:de&&v(m.specularColorMap.channel),specularIntensityMapUv:N&&v(m.specularIntensityMap.channel),transmissionMapUv:ee&&v(m.transmissionMap.channel),thicknessMapUv:Y&&v(m.thicknessMap.channel),alphaMapUv:ae&&v(m.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(S||A),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!E.attributes.uv&&(ue||ae),fog:!!M,useFog:m.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:_.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ce,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:L,decodeVideoTexture:ue&&m.map.isVideoTexture===!0&&ht.getTransfer(m.map.colorSpace)===ft,decodeVideoTextureEmissive:B&&m.emissiveMap.isVideoTexture===!0&&ht.getTransfer(m.emissiveMap.colorSpace)===ft,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===zt,flipSided:m.side===Rn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Te&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&m.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be},getProgramCacheKey:function(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)y.push(x),y.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,f){x.push(f.precision),x.push(f.outputColorSpace),x.push(f.envMapMode),x.push(f.envMapCubeUVHeight),x.push(f.mapUv),x.push(f.alphaMapUv),x.push(f.lightMapUv),x.push(f.aoMapUv),x.push(f.bumpMapUv),x.push(f.normalMapUv),x.push(f.displacementMapUv),x.push(f.emissiveMapUv),x.push(f.metalnessMapUv),x.push(f.roughnessMapUv),x.push(f.anisotropyMapUv),x.push(f.clearcoatMapUv),x.push(f.clearcoatNormalMapUv),x.push(f.clearcoatRoughnessMapUv),x.push(f.iridescenceMapUv),x.push(f.iridescenceThicknessMapUv),x.push(f.sheenColorMapUv),x.push(f.sheenRoughnessMapUv),x.push(f.specularMapUv),x.push(f.specularColorMapUv),x.push(f.specularIntensityMapUv),x.push(f.transmissionMapUv),x.push(f.thicknessMapUv),x.push(f.combine),x.push(f.fogExp2),x.push(f.sizeAttenuation),x.push(f.morphTargetsCount),x.push(f.morphAttributeCount),x.push(f.numDirLights),x.push(f.numPointLights),x.push(f.numSpotLights),x.push(f.numSpotLightMaps),x.push(f.numHemiLights),x.push(f.numRectAreaLights),x.push(f.numDirLightShadows),x.push(f.numPointLightShadows),x.push(f.numSpotLightShadows),x.push(f.numSpotLightShadowsWithMaps),x.push(f.numLightProbes),x.push(f.shadowMapType),x.push(f.toneMapping),x.push(f.numClippingPlanes),x.push(f.numClipIntersection),x.push(f.depthPacking)})(y,m),(function(x,f){o.disableAll(),f.supportsVertexTextures&&o.enable(0),f.instancing&&o.enable(1),f.instancingColor&&o.enable(2),f.instancingMorph&&o.enable(3),f.matcap&&o.enable(4),f.envMap&&o.enable(5),f.normalMapObjectSpace&&o.enable(6),f.normalMapTangentSpace&&o.enable(7),f.clearcoat&&o.enable(8),f.iridescence&&o.enable(9),f.alphaTest&&o.enable(10),f.vertexColors&&o.enable(11),f.vertexAlphas&&o.enable(12),f.vertexUv1s&&o.enable(13),f.vertexUv2s&&o.enable(14),f.vertexUv3s&&o.enable(15),f.vertexTangents&&o.enable(16),f.anisotropy&&o.enable(17),f.alphaHash&&o.enable(18),f.batching&&o.enable(19),f.dispersion&&o.enable(20),f.batchingColor&&o.enable(21),f.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),f.fog&&o.enable(0),f.useFog&&o.enable(1),f.flatShading&&o.enable(2),f.logarithmicDepthBuffer&&o.enable(3),f.reversedDepthBuffer&&o.enable(4),f.skinning&&o.enable(5),f.morphTargets&&o.enable(6),f.morphNormals&&o.enable(7),f.morphColors&&o.enable(8),f.premultipliedAlpha&&o.enable(9),f.shadowMapEnabled&&o.enable(10),f.doubleSided&&o.enable(11),f.flipSided&&o.enable(12),f.useDepthPacking&&o.enable(13),f.dithering&&o.enable(14),f.transmission&&o.enable(15),f.sheen&&o.enable(16),f.opaque&&o.enable(17),f.pointsUvs&&o.enable(18),f.decodeVideoTexture&&o.enable(19),f.decodeVideoTextureEmissive&&o.enable(20),f.alphaToCoverage&&o.enable(21),x.push(o.mask)})(y,m),y.push(i.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()},getUniforms:function(m){let y=g[m.type],x;if(y){let f=Ui[y];x=cr.clone(f.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,y){let x;for(let f=0,_=h.length;f<_;f++){let M=h[f];if(M.cacheKey===y){x=M,++x.usedTimes;break}}return x===void 0&&(x=new iy(i,y,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes===0){let y=h.indexOf(m);h[y]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:h,dispose:function(){c.dispose()}}}function ay(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function oy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mm(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,c,l,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let c=i[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||oy),n.length>1&&n.sort(o||fm),r.length>1&&r.sort(o||fm)}}}function ly(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new mm,i.set(e,[r])):t>=n.length?(r=new mm,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function cy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new ke};break;case"SpotLight":t={position:new T,direction:new T,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new T,halfWidth:new T,halfHeight:new T}}return i[e.id]=t,t}}}var hy=0;function uy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dy(i){let e=new cy,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new T);let r=new T,s=new ze,a=new ze;return{setup:function(o){let c=0,l=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let u=0,d=0,p=0,g=0,v=0,m=0,y=0,x=0,f=0,_=0,M=0;o.sort(uy);for(let R=0,k=o.length;R<k;R++){let P=o[R],G=P.color,H=P.intensity,F=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=G.r*H,l+=G.g*H,h+=G.b*H;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],H);M++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,j=t.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.directionalShadow[u]=j,n.directionalShadowMap[u]=$,n.directionalShadowMatrix[u]=P.shadow.matrix,m++}n.directional[u]=V,u++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(G).multiplyScalar(H),V.distance=F,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[p]=V;let X=P.shadow;if(P.map&&(n.spotLightMap[f]=P.map,f++,X.updateMatrices(P),P.castShadow&&_++),n.spotLightMatrix[p]=X.matrix,P.castShadow){let j=t.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.spotShadow[p]=j,n.spotShadowMap[p]=$,x++}p++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(G).multiplyScalar(H),V.halfWidth.set(.5*P.width,0,0),V.halfHeight.set(0,.5*P.height,0),n.rectArea[g]=V,g++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let X=P.shadow,j=t.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,n.pointShadow[d]=j,n.pointShadowMap[d]=$,n.pointShadowMatrix[d]=P.shadow.matrix,y++}n.point[d]=V,d++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(H),V.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[v]=V,v++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let E=n.hash;E.directionalLength===u&&E.pointLength===d&&E.spotLength===p&&E.rectAreaLength===g&&E.hemiLength===v&&E.numDirectionalShadows===m&&E.numPointShadows===y&&E.numSpotShadows===x&&E.numSpotMaps===f&&E.numLightProbes===M||(n.directional.length=u,n.spot.length=p,n.rectArea.length=g,n.point.length=d,n.hemi.length=v,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+f-_,n.spotLightMap.length=f,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=M,E.directionalLength=u,E.pointLength=d,E.spotLength=p,E.rectAreaLength=g,E.hemiLength=v,E.numDirectionalShadows=m,E.numPointShadows=y,E.numSpotShadows=x,E.numSpotMaps=f,E.numLightProbes=M,n.version=hy++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,g=c.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let y=o[v];if(y.isDirectionalLight){let x=n.directional[l];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),l++}else if(y.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(.5*y.width,0,0),x.halfHeight.set(0,.5*y.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(y.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),p++}}},state:n}}function gm(i){let e=new dy(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function py(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new gm(i),e.set(t,[s])):n>=r.length?(s=new gm(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}function fy(i,e,t){let n=new Pr,r=new ve,s=new ve,a=new mt,o=new aa({depthPacking:Pf}),c=new sc,l={},h=t.maxTextureSize,u={[la]:Rn,[Rn]:la,[zt]:zt},d=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new lt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let y=this.type;function x(E,R){let k=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Vt(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,k,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,k,p,v,null)}function f(E,R,k,P){let G=null,H=k.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(H!==void 0)G=H;else if(G=k.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=G.uuid,$=R.uuid,V=l[F];V===void 0&&(V={},l[F]=V);let X=V[$];X===void 0&&(X=G.clone(),V[$]=X,R.addEventListener("dispose",M)),G=X}return G.visible=R.visible,G.wireframe=R.wireframe,G.side=P===ki?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:u[R.side],G.alphaMap=R.alphaMap,G.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,G.map=R.map,G.clipShadows=R.clipShadows,G.clippingPlanes=R.clippingPlanes,G.clipIntersection=R.clipIntersection,G.displacementMap=R.displacementMap,G.displacementScale=R.displacementScale,G.displacementBias=R.displacementBias,G.wireframeLinewidth=R.wireframeLinewidth,G.linewidth=R.linewidth,k.isPointLight===!0&&G.isMeshDistanceMaterial===!0&&(i.properties.get(G).light=k),G}function _(E,R,k,P,G){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&G===ki)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld);let F=e.update(E),$=E.material;if(Array.isArray($)){let V=F.groups;for(let X=0,j=V.length;X<j;X++){let ce=V[X],te=$[ce.materialIndex];if(te&&te.visible){let Me=f(E,te,P,G);E.onBeforeShadow(i,E,R,k,F,Me,ce),i.renderBufferDirect(k,null,F,Me,E,ce),E.onAfterShadow(i,E,R,k,F,Me,ce)}}}else if($.visible){let V=f(E,$,P,G);E.onBeforeShadow(i,E,R,k,F,V,null),i.renderBufferDirect(k,null,F,V,E,null),E.onAfterShadow(i,E,R,k,F,V,null)}}let H=E.children;for(let F=0,$=H.length;F<$;F++)_(H[F],R,k,P,G)}function M(E){E.target.removeEventListener("dispose",M);for(let R in l){let k=l[R],P=E.target.uuid;P in k&&(k[P].dispose(),delete k[P])}}this.render=function(E,R,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let P=i.getRenderTarget(),G=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Di),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let $=y!==ki&&this.type===ki,V=y===ki&&this.type!==ki;for(let X=0,j=E.length;X<j;X++){let ce=E[X],te=ce.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;r.copy(te.mapSize);let Me=te.getFrameExtents();if(r.multiply(Me),s.copy(te.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Me.x),r.x=s.x*Me.x,te.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Me.y),r.y=s.y*Me.y,te.mapSize.y=s.y)),te.map===null||$===!0||V===!0){let he=this.type!==ki?{minFilter:zn,magFilter:zn}:{};te.map!==null&&te.map.dispose(),te.map=new Vt(r.x,r.y,he),te.map.texture.name=ce.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();let re=te.getViewportCount();for(let he=0;he<re;he++){let ue=te.getViewport(he);a.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),F.viewport(a),te.updateMatrices(ce,he),n=te.getFrustum(),_(R,k,te.camera,ce,this.type)}te.isPointLightShadow!==!0&&this.type===ki&&x(te,k),te.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(P,G,H)}}var my={[gc]:vc,[yc]:bc,[xc]:Mc,[To]:_c,[vc]:gc,[bc]:yc,[Mc]:xc,[_c]:To};function gy(i,e){let t=new function(){let b=!1,A=new mt,O=null,D=new mt(0,0,0,0);return{setMask:function(Q){O===Q||b||(i.colorMask(Q,Q,Q,Q),O=Q)},setLocked:function(Q){b=Q},setClear:function(Q,W,q,_e,we){we===!0&&(Q*=_e,W*=_e,q*=_e),A.set(Q,W,q,_e),D.equals(A)===!1&&(i.clearColor(Q,W,q,_e),D.copy(A))},reset:function(){b=!1,O=null,D.set(-1,0,0,0)}}},n=new function(){let b=!1,A=!1,O=null,D=null,Q=null;return{setReversed:function(W){if(A!==W){let q=e.get("EXT_clip_control");W?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),A=W;let _e=Q;Q=null,this.setClear(_e)}},getReversed:function(){return A},setTest:function(W){W?ge(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(W){O===W||b||(i.depthMask(W),O=W)},setFunc:function(W){if(A&&(W=my[W]),D!==W){switch(W){case gc:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case To:i.depthFunc(i.LEQUAL);break;case xc:i.depthFunc(i.EQUAL);break;case _c:i.depthFunc(i.GEQUAL);break;case bc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}D=W}},setLocked:function(W){b=W},setClear:function(W){Q!==W&&(A&&(W=1-W),i.clearDepth(W),Q=W)},reset:function(){b=!1,O=null,D=null,Q=null,A=!1}}},r=new function(){let b=!1,A=null,O=null,D=null,Q=null,W=null,q=null,_e=null,we=null;return{setTest:function(z){b||(z?ge(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(z){A===z||b||(i.stencilMask(z),A=z)},setFunc:function(z,pe,be){O===z&&D===pe&&Q===be||(i.stencilFunc(z,pe,be),O=z,D=pe,Q=be)},setOp:function(z,pe,be){W===z&&q===pe&&_e===be||(i.stencilOp(z,pe,be),W=z,q=pe,_e=be)},setLocked:function(z){b=z},setClear:function(z){we!==z&&(i.clearStencil(z),we=z)},reset:function(){b=!1,A=null,O=null,D=null,Q=null,W=null,q=null,_e=null,we=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,g=null,v=null,m=null,y=null,x=null,f=null,_=new ke(0,0,0),M=0,E=!1,R=null,k=null,P=null,G=null,H=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,V=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(X)[1]),$=V>=1):X.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),$=V>=2);let j=null,ce={},te=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),re=new mt().fromArray(te),he=new mt().fromArray(Me);function ue(b,A,O,D){let Q=new Uint8Array(4),W=i.createTexture();i.bindTexture(b,W),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let q=0;q<O;q++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(A,0,i.RGBA,1,1,D,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(A+q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return W}let J={};function ge(b){o[b]!==!0&&(i.enable(b),o[b]=!0)}function K(b){o[b]!==!1&&(i.disable(b),o[b]=!1)}J[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ge(i.DEPTH_TEST),n.setFunc(To),w(!1),B(wu),ge(i.CULL_FACE),S(Di);let Ee={[ca]:i.FUNC_ADD,[sf]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};Ee[of]=i.MIN,Ee[lf]=i.MAX;let Ae={[cf]:i.ZERO,[hf]:i.ONE,[uf]:i.SRC_COLOR,[pf]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[mf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[ff]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[_f]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[Mf]:i.CONSTANT_ALPHA,[wf]:i.ONE_MINUS_CONSTANT_ALPHA};function S(b,A,O,D,Q,W,q,_e,we,z){if(b!==Di){if(d===!1&&(ge(i.BLEND),d=!0),b===rf)Q=Q||A,W=W||O,q=q||D,A===g&&Q===y||(i.blendEquationSeparate(Ee[A],Ee[Q]),g=A,y=Q),O===v&&D===m&&W===x&&q===f||(i.blendFuncSeparate(Ae[O],Ae[D],Ae[W],Ae[q]),v=O,m=D,x=W,f=q),_e.equals(_)!==!1&&we===M||(i.blendColor(_e.r,_e.g,_e.b,we),_.copy(_e),M=we),p=b,E=!1;else if(b!==p||z!==E){if(g===ca&&y===ca||(i.blendEquation(i.FUNC_ADD),g=ca,y=ca),z)switch(b){case So:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case So:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}v=null,m=null,x=null,f=null,_.set(0,0,0),M=0,p=b,E=z}}else d===!0&&(K(i.BLEND),d=!1)}function w(b){R!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),R=b)}function B(b){b!==ef?(ge(i.CULL_FACE),b!==k&&(b===wu?i.cullFace(i.BACK):b===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),k=b}function U(b,A,O){b?(ge(i.POLYGON_OFFSET_FILL),G===A&&H===O||(i.polygonOffset(A,O),G=A,H=O)):K(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:ge,disable:K,bindFramebuffer:function(b,A){return c[b]!==A&&(i.bindFramebuffer(b,A),c[b]=A,b===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=A),b===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=A),!0)},drawBuffers:function(b,A){let O=h,D=!1;if(b){O=l.get(A),O===void 0&&(O=[],l.set(A,O));let Q=b.textures;if(O.length!==Q.length||O[0]!==i.COLOR_ATTACHMENT0){for(let W=0,q=Q.length;W<q;W++)O[W]=i.COLOR_ATTACHMENT0+W;O.length=Q.length,D=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,D=!0);D&&i.drawBuffers(O)},useProgram:function(b){return u!==b&&(i.useProgram(b),u=b,!0)},setBlending:S,setMaterial:function(b,A){b.side===zt?K(i.CULL_FACE):ge(i.CULL_FACE);let O=b.side===Rn;A&&(O=!O),w(O),b.blending===So&&b.transparent===!1?S(Di):S(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),t.setMask(b.colorWrite);let D=b.stencilWrite;r.setTest(D),D&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),U(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:B,setLineWidth:function(b){b!==P&&($&&i.lineWidth(b),P=b)},setPolygonOffset:U,setScissorTest:function(b){b?ge(i.SCISSOR_TEST):K(i.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=i.TEXTURE0+F-1),j!==b&&(i.activeTexture(b),j=b)},bindTexture:function(b,A,O){O===void 0&&(O=j===null?i.TEXTURE0+F-1:j);let D=ce[O];D===void 0&&(D={type:void 0,texture:void 0},ce[O]=D),D.type===b&&D.texture===A||(j!==O&&(i.activeTexture(O),j=O),i.bindTexture(b,A||J[b]),D.type=b,D.texture=A)},unbindTexture:function(){let b=ce[j];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,A){let O=a.get(A);O===void 0&&(O=new WeakMap,a.set(A,O));let D=O.get(b);D===void 0&&(D=i.getUniformBlockIndex(A,b.name),O.set(b,D))},uniformBlockBinding:function(b,A){let O=a.get(A).get(b);s.get(A)!==O&&(i.uniformBlockBinding(A,O,b.__bindingPointIndex),s.set(A,O))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){re.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),re.copy(b))},viewport:function(b){he.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),he.copy(b))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},j=null,ce={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,g=null,v=null,m=null,y=null,x=null,f=null,_=new ke(0,0,0),M=0,E=!1,R=null,k=null,P=null,G=null,H=null,re.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function vy(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new ve,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,w){return p?new OffscreenCanvas(S,w):Ja("canvas")}function v(S,w,B){let U=1,b=Ae(S);if((b.width>B||b.height>B)&&(U=B/Math.max(b.width,b.height)),U<1){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let A=Math.floor(U*b.width),O=Math.floor(U*b.height);u===void 0&&(u=g(A,O));let D=w?g(A,O):u;return D.width=A,D.height=O,D.getContext("2d").drawImage(S,0,0,A,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+A+"x"+O+")."),D}return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),S}return S}function m(S){return S.generateMipmaps}function y(S){i.generateMipmap(S)}function x(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function f(S,w,B,U,b=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let A=w;if(w===i.RED&&(B===i.FLOAT&&(A=i.R32F),B===i.HALF_FLOAT&&(A=i.R16F),B===i.UNSIGNED_BYTE&&(A=i.R8)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(A=i.R8UI),B===i.UNSIGNED_SHORT&&(A=i.R16UI),B===i.UNSIGNED_INT&&(A=i.R32UI),B===i.BYTE&&(A=i.R8I),B===i.SHORT&&(A=i.R16I),B===i.INT&&(A=i.R32I)),w===i.RG&&(B===i.FLOAT&&(A=i.RG32F),B===i.HALF_FLOAT&&(A=i.RG16F),B===i.UNSIGNED_BYTE&&(A=i.RG8)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(A=i.RG8UI),B===i.UNSIGNED_SHORT&&(A=i.RG16UI),B===i.UNSIGNED_INT&&(A=i.RG32UI),B===i.BYTE&&(A=i.RG8I),B===i.SHORT&&(A=i.RG16I),B===i.INT&&(A=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(A=i.RGB8UI),B===i.UNSIGNED_SHORT&&(A=i.RGB16UI),B===i.UNSIGNED_INT&&(A=i.RGB32UI),B===i.BYTE&&(A=i.RGB8I),B===i.SHORT&&(A=i.RGB16I),B===i.INT&&(A=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(A=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(A=i.RGBA16UI),B===i.UNSIGNED_INT&&(A=i.RGBA32UI),B===i.BYTE&&(A=i.RGBA8I),B===i.SHORT&&(A=i.RGBA16I),B===i.INT&&(A=i.RGBA32I)),w===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(A=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(A=i.R11F_G11F_B10F)),w===i.RGBA){let O=b?$a:ht.getTransfer(U);B===i.FLOAT&&(A=i.RGBA32F),B===i.HALF_FLOAT&&(A=i.RGBA16F),B===i.UNSIGNED_BYTE&&(A=O===ft?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(A=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(A=i.RGB5_A1)}return A!==i.R16F&&A!==i.R32F&&A!==i.RG16F&&A!==i.RG32F&&A!==i.RGBA16F&&A!==i.RGBA32F||e.get("EXT_color_buffer_float"),A}function _(S,w){let B;return S?w===null||w===hs||w===pa?B=i.DEPTH24_STENCIL8:w===yi?B=i.DEPTH32F_STENCIL8:w===da&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hs||w===pa?B=i.DEPTH_COMPONENT24:w===yi?B=i.DEPTH_COMPONENT32F:w===da&&(B=i.DEPTH_COMPONENT16),B}function M(S,w){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==zn&&S.minFilter!==ti?Math.log2(Math.max(w.width,w.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?w.mipmaps.length:1}function E(S){let w=S.target;w.removeEventListener("dispose",E),(function(B){let U=n.get(B);if(U.__webglInit===void 0)return;let b=B.source,A=d.get(b);if(A){let O=A[U.__cacheKey];O.usedTimes--,O.usedTimes===0&&k(B),Object.keys(A).length===0&&d.delete(b)}n.remove(B)})(w),w.isVideoTexture&&h.delete(w)}function R(S){let w=S.target;w.removeEventListener("dispose",R),(function(B){let U=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(U.__webglFramebuffer[A]))for(let O=0;O<U.__webglFramebuffer[A].length;O++)i.deleteFramebuffer(U.__webglFramebuffer[A][O]);else i.deleteFramebuffer(U.__webglFramebuffer[A]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[A])}else{if(Array.isArray(U.__webglFramebuffer))for(let A=0;A<U.__webglFramebuffer.length;A++)i.deleteFramebuffer(U.__webglFramebuffer[A]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let A=0;A<U.__webglColorRenderbuffer.length;A++)U.__webglColorRenderbuffer[A]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[A]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let b=B.textures;for(let A=0,O=b.length;A<O;A++){let D=n.get(b[A]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(b[A])}n.remove(B)})(w)}function k(S){let w=n.get(S);i.deleteTexture(w.__webglTexture);let B=S.source;delete d.get(B)[w.__cacheKey],a.memory.textures--}let P=0;function G(S,w){let B=n.get(S);if(S.isVideoTexture&&(function(U){let b=a.render.frame;h.get(U)!==b&&(h.set(U,b),U.update())})(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&B.__version!==S.version){let U=S.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(U.complete!==!1)return void ce(B,S,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else S.isExternalTexture&&(B.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}let H={[Pl]:i.REPEAT,[Xs]:i.CLAMP_TO_EDGE,[Ll]:i.MIRRORED_REPEAT},F={[zn]:i.NEAREST,[Af]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[Pc]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},$={[Df]:i.NEVER,[zf]:i.ALWAYS,[Nf]:i.LESS,[ld]:i.LEQUAL,[Uf]:i.EQUAL,[Of]:i.GEQUAL,[Ff]:i.GREATER,[Bf]:i.NOTEQUAL};function V(S,w){if(w.type!==yi||e.has("OES_texture_float_linear")!==!1||w.magFilter!==ti&&w.magFilter!==Pc&&w.magFilter!==Ao&&w.magFilter!==cs&&w.minFilter!==ti&&w.minFilter!==Pc&&w.minFilter!==Ao&&w.minFilter!==cs||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,H[w.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,H[w.wrapT]),S!==i.TEXTURE_3D&&S!==i.TEXTURE_2D_ARRAY||i.texParameteri(S,i.TEXTURE_WRAP_R,H[w.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,F[w.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,F[w.minFilter]),w.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,$[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===zn||w.minFilter!==Ao&&w.minFilter!==cs||w.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function X(S,w){let B=!1;S.__webglInit===void 0&&(S.__webglInit=!0,w.addEventListener("dispose",E));let U=w.source,b=d.get(U);b===void 0&&(b={},d.set(U,b));let A=(function(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()})(w);if(A!==S.__cacheKey){b[A]===void 0&&(b[A]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),b[A].usedTimes++;let O=b[S.__cacheKey];O!==void 0&&(b[S.__cacheKey].usedTimes--,O.usedTimes===0&&k(w)),S.__cacheKey=A,S.__webglTexture=b[A].texture}return B}function j(S,w,B){return Math.floor(Math.floor(S/B)/w)}function ce(S,w,B){let U=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(U=i.TEXTURE_3D);let b=X(S,w),A=w.source;t.bindTexture(U,S.__webglTexture,i.TEXTURE0+B);let O=n.get(A);if(A.version!==O.__version||b===!0){t.activeTexture(i.TEXTURE0+B);let D=ht.getPrimaries(ht.workingColorSpace),Q=w.colorSpace===us?null:ht.getPrimaries(w.colorSpace),W=w.colorSpace===us||D===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let q=v(w.image,!1,r.maxTextureSize);q=Ee(w,q);let _e=s.convert(w.format,w.colorSpace),we=s.convert(w.type),z,pe=f(w.internalFormat,_e,we,w.colorSpace,w.isVideoTexture);V(U,w);let be=w.mipmaps,fe=w.isVideoTexture!==!0,oe=O.__version===void 0||b===!0,Pe=A.dataReady,Ie=M(w,q);if(w.isDepthTexture)pe=_(w.format===Ro,w.type),oe&&(fe?t.texStorage2D(i.TEXTURE_2D,1,pe,q.width,q.height):t.texImage2D(i.TEXTURE_2D,0,pe,q.width,q.height,0,_e,we,null));else if(w.isDataTexture)if(be.length>0){fe&&oe&&t.texStorage2D(i.TEXTURE_2D,Ie,pe,be[0].width,be[0].height);for(let de=0,N=be.length;de<N;de++)z=be[de],fe?Pe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,z.width,z.height,_e,we,z.data):t.texImage2D(i.TEXTURE_2D,de,pe,z.width,z.height,0,_e,we,z.data);w.generateMipmaps=!1}else fe?(oe&&t.texStorage2D(i.TEXTURE_2D,Ie,pe,q.width,q.height),Pe&&(function(de,N,ee,Y){let ie=de.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,ee,Y,N.data);else{ie.sort((L,Be)=>L.start-Be.start);let ae=0;for(let L=1;L<ie.length;L++){let Be=ie[ae],pt=ie[L],vt=Be.start+Be.count,Pn=j(pt.start,N.width,4),Tn=j(Be.start,N.width,4);pt.start<=vt+1&&Pn===Tn&&j(pt.start+pt.count-1,N.width,4)===Pn?Be.count=Math.max(Be.count,pt.start+pt.count-Be.start):(++ae,ie[ae]=pt)}ie.length=ae+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,N.width);for(let L=0,Be=ie.length;L<Be;L++){let pt=ie[L],vt=Math.floor(pt.start/4),Pn=Math.ceil(pt.count/4),Tn=vt%N.width,yn=Math.floor(vt/N.width),Xi=Pn;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tn),i.pixelStorei(i.UNPACK_SKIP_ROWS,yn),t.texSubImage2D(i.TEXTURE_2D,0,Tn,yn,Xi,1,ee,Y,N.data)}de.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}})(w,q,_e,we)):t.texImage2D(i.TEXTURE_2D,0,pe,q.width,q.height,0,_e,we,q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){fe&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,pe,be[0].width,be[0].height,q.depth);for(let de=0,N=be.length;de<N;de++)if(z=be[de],w.format!==Wn)if(_e!==null)if(fe){if(Pe)if(w.layerUpdates.size>0){let ee=md(z.width,z.height,w.format,w.type);for(let Y of w.layerUpdates){let ie=z.data.subarray(Y*ee/z.data.BYTES_PER_ELEMENT,(Y+1)*ee/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Y,z.width,z.height,1,_e,ie)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,z.width,z.height,q.depth,_e,z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,pe,z.width,z.height,q.depth,0,z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,z.width,z.height,q.depth,_e,we,z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,pe,z.width,z.height,q.depth,0,_e,we,z.data)}else{fe&&oe&&t.texStorage2D(i.TEXTURE_2D,Ie,pe,be[0].width,be[0].height);for(let de=0,N=be.length;de<N;de++)z=be[de],w.format!==Wn?_e!==null?fe?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,z.width,z.height,_e,z.data):t.compressedTexImage2D(i.TEXTURE_2D,de,pe,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Pe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,z.width,z.height,_e,we,z.data):t.texImage2D(i.TEXTURE_2D,de,pe,z.width,z.height,0,_e,we,z.data)}else if(w.isDataArrayTexture)if(fe){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,pe,q.width,q.height,q.depth),Pe)if(w.layerUpdates.size>0){let de=md(q.width,q.height,w.format,w.type);for(let N of w.layerUpdates){let ee=q.data.subarray(N*de/q.data.BYTES_PER_ELEMENT,(N+1)*de/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,N,q.width,q.height,1,_e,we,ee)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,_e,we,q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,q.width,q.height,q.depth,0,_e,we,q.data);else if(w.isData3DTexture)fe?(oe&&t.texStorage3D(i.TEXTURE_3D,Ie,pe,q.width,q.height,q.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,_e,we,q.data)):t.texImage3D(i.TEXTURE_3D,0,pe,q.width,q.height,q.depth,0,_e,we,q.data);else if(w.isFramebufferTexture){if(oe)if(fe)t.texStorage2D(i.TEXTURE_2D,Ie,pe,q.width,q.height);else{let de=q.width,N=q.height;for(let ee=0;ee<Ie;ee++)t.texImage2D(i.TEXTURE_2D,ee,pe,de,N,0,_e,we,null),de>>=1,N>>=1}}else if(be.length>0){if(fe&&oe){let de=Ae(be[0]);t.texStorage2D(i.TEXTURE_2D,Ie,pe,de.width,de.height)}for(let de=0,N=be.length;de<N;de++)z=be[de],fe?Pe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,_e,we,z):t.texImage2D(i.TEXTURE_2D,de,pe,_e,we,z);w.generateMipmaps=!1}else if(fe){if(oe){let de=Ae(q);t.texStorage2D(i.TEXTURE_2D,Ie,pe,de.width,de.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,we,q)}else t.texImage2D(i.TEXTURE_2D,0,pe,_e,we,q);m(w)&&y(U),O.__version=A.version,w.onUpdate&&w.onUpdate(w)}S.__version=w.version}function te(S,w,B,U,b,A){let O=s.convert(B.format,B.colorSpace),D=s.convert(B.type),Q=f(B.internalFormat,O,D,B.colorSpace),W=n.get(w),q=n.get(B);if(q.__renderTarget=w,!W.__hasExternalTextures){let _e=Math.max(1,w.width>>A),we=Math.max(1,w.height>>A);b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?t.texImage3D(b,A,Q,_e,we,w.depth,0,O,D,null):t.texImage2D(b,A,Q,_e,we,0,O,D,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),K(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,b,q.__webglTexture,0,ge(w)):(b===i.TEXTURE_2D||b>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,b,q.__webglTexture,A),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(S,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,S),w.depthBuffer){let U=w.depthTexture,b=U&&U.isDepthTexture?U.type:null,A=_(w.stencilBuffer,b),O=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=ge(w);K(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D,A,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,D,A,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,A,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,S)}else{let U=w.textures;for(let b=0;b<U.length;b++){let A=U[b],O=s.convert(A.format,A.colorSpace),D=s.convert(A.type),Q=f(A.internalFormat,O,D,A.colorSpace),W=ge(w);B&&K(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,W,Q,w.width,w.height):K(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(S,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(w.depthTexture);B.__renderTarget=w,B.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let U=B.__webglTexture,b=ge(w);if(w.depthTexture.format===Co)K(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,U,0,b):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,U,0);else{if(w.depthTexture.format!==Ro)throw new Error("Unknown depthTexture format");K(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,U,0,b):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,U,0)}}function he(S){let w=n.get(S),B=S.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==S.depthTexture){let U=S.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),U){let b=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,U.removeEventListener("dispose",b)};U.addEventListener("dispose",b),w.__depthDisposeCallback=b}w.__boundDepthTexture=U}if(S.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let U=S.texture.mipmaps;U&&U.length>0?re(w.__webglFramebuffer[0],S):re(w.__webglFramebuffer,S)}else if(B){w.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[U]),w.__webglDepthbuffer[U]===void 0)w.__webglDepthbuffer[U]=i.createRenderbuffer(),Me(w.__webglDepthbuffer[U],S,!1);else{let b=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=w.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,A),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,A)}}else{let U=S.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Me(w.__webglDepthbuffer,S,!1);else{let b=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,A),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,A)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ue=[],J=[];function ge(S){return Math.min(r.maxSamples,S.samples)}function K(S){let w=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ee(S,w){let B=S.colorSpace,U=S.format,b=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||B!==ts&&B!==us&&(ht.getTransfer(B)===ft?U===Wn&&b===Ni||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function Ae(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=function(){let S=P;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),P+=1,S},this.resetTextureUnits=function(){P=0},this.setTexture2D=G,this.setTexture2DArray=function(S,w){let B=n.get(S);S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version?ce(B,S,w):t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)},this.setTexture3D=function(S,w){let B=n.get(S);S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version?ce(B,S,w):t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)},this.setTextureCube=function(S,w){let B=n.get(S);S.version>0&&B.__version!==S.version?(function(U,b,A){if(b.image.length!==6)return;let O=X(U,b),D=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+A);let Q=n.get(D);if(D.version!==Q.__version||O===!0){t.activeTexture(i.TEXTURE0+A);let W=ht.getPrimaries(ht.workingColorSpace),q=b.colorSpace===us?null:ht.getPrimaries(b.colorSpace),_e=b.colorSpace===us||W===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let we=b.isCompressedTexture||b.image[0].isCompressedTexture,z=b.image[0]&&b.image[0].isDataTexture,pe=[];for(let ie=0;ie<6;ie++)pe[ie]=we||z?z?b.image[ie].image:b.image[ie]:v(b.image[ie],!0,r.maxCubemapSize),pe[ie]=Ee(b,pe[ie]);let be=pe[0],fe=s.convert(b.format,b.colorSpace),oe=s.convert(b.type),Pe=f(b.internalFormat,fe,oe,b.colorSpace),Ie=b.isVideoTexture!==!0,de=Q.__version===void 0||O===!0,N=D.dataReady,ee,Y=M(b,be);if(V(i.TEXTURE_CUBE_MAP,b),we){Ie&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Y,Pe,be.width,be.height);for(let ie=0;ie<6;ie++){ee=pe[ie].mipmaps;for(let ae=0;ae<ee.length;ae++){let se=ee[ae];b.format!==Wn?fe!==null?Ie?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae,0,0,se.width,se.height,fe,se.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae,Pe,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae,0,0,se.width,se.height,fe,oe,se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae,Pe,se.width,se.height,0,fe,oe,se.data)}}}else{if(ee=b.mipmaps,Ie&&de){ee.length>0&&Y++;let ie=Ae(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Y,Pe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(z){Ie?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,pe[ie].width,pe[ie].height,fe,oe,pe[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Pe,pe[ie].width,pe[ie].height,0,fe,oe,pe[ie].data);for(let ae=0;ae<ee.length;ae++){let se=ee[ae].image[ie].image;Ie?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae+1,0,0,se.width,se.height,fe,oe,se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae+1,Pe,se.width,se.height,0,fe,oe,se.data)}}else{Ie?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,fe,oe,pe[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Pe,fe,oe,pe[ie]);for(let ae=0;ae<ee.length;ae++){let se=ee[ae];Ie?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae+1,0,0,fe,oe,se.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae+1,Pe,fe,oe,se.image[ie])}}}m(b)&&y(i.TEXTURE_CUBE_MAP),Q.__version=D.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version})(B,S,w):t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)},this.rebindTextures=function(S,w,B){let U=n.get(S);w!==void 0&&te(U.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&he(S)},this.setupRenderTarget=function(S){let w=S.texture,B=n.get(S),U=n.get(w);S.addEventListener("dispose",R);let b=S.textures,A=S.isWebGLCubeRenderTarget===!0,O=b.length>1;if(O||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=w.version,a.memory.textures++),A){B.__webglFramebuffer=[];for(let D=0;D<6;D++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[D]=[];for(let Q=0;Q<w.mipmaps.length;Q++)B.__webglFramebuffer[D][Q]=i.createFramebuffer()}else B.__webglFramebuffer[D]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let D=0;D<w.mipmaps.length;D++)B.__webglFramebuffer[D]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(O)for(let D=0,Q=b.length;D<Q;D++){let W=n.get(b[D]);W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&K(S)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let D=0;D<b.length;D++){let Q=b[D];B.__webglColorRenderbuffer[D]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[D]);let W=s.convert(Q.format,Q.colorSpace),q=s.convert(Q.type),_e=f(Q.internalFormat,W,q,Q.colorSpace,S.isXRRenderTarget===!0),we=ge(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,we,_e,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,B.__webglColorRenderbuffer[D])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(B.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(A){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),V(i.TEXTURE_CUBE_MAP,w);for(let D=0;D<6;D++)if(w.mipmaps&&w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)te(B.__webglFramebuffer[D][Q],S,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,Q);else te(B.__webglFramebuffer[D],S,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);m(w)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(O){for(let D=0,Q=b.length;D<Q;D++){let W=b[D],q=n.get(W),_e=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(_e=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,q.__webglTexture),V(_e,W),te(B.__webglFramebuffer,S,W,i.COLOR_ATTACHMENT0+D,_e,0),m(W)&&y(_e)}t.unbindTexture()}else{let D=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(D=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,U.__webglTexture),V(D,w),w.mipmaps&&w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)te(B.__webglFramebuffer[Q],S,w,i.COLOR_ATTACHMENT0,D,Q);else te(B.__webglFramebuffer,S,w,i.COLOR_ATTACHMENT0,D,0);m(w)&&y(D),t.unbindTexture()}S.depthBuffer&&he(S)},this.updateRenderTargetMipmap=function(S){let w=S.textures;for(let B=0,U=w.length;B<U;B++){let b=w[B];if(m(b)){let A=x(S),O=n.get(b).__webglTexture;t.bindTexture(A,O),y(A),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(K(S)===!1){let w=S.textures,B=S.width,U=S.height,b=i.COLOR_BUFFER_BIT,A=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=n.get(S),D=w.length>1;if(D)for(let W=0;W<w.length;W++)t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer);let Q=S.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let W=0;W<w.length;W++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(b|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(b|=i.STENCIL_BUFFER_BIT)),D){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,O.__webglColorRenderbuffer[W]);let q=n.get(w[W]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,B,U,0,0,B,U,b,i.NEAREST),c===!0&&(ue.length=0,J.length=0,ue.push(i.COLOR_ATTACHMENT0+W),S.depthBuffer&&S.resolveDepthBuffer===!1&&(ue.push(A),J.push(A),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),D)for(let W=0;W<w.length;W++){t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,O.__webglColorRenderbuffer[W]);let q=n.get(w[W]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let w=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=te,this.useMultisampledRTT=K}function yy(i,e){return{convert:function(t,n=us){let r,s=ht.getTransfer(n);if(t===Ni)return i.UNSIGNED_BYTE;if(t===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Cu)return i.BYTE;if(t===Ru)return i.SHORT;if(t===da)return i.UNSIGNED_SHORT;if(t===Lc)return i.INT;if(t===hs)return i.UNSIGNED_INT;if(t===yi)return i.FLOAT;if(t===fn)return i.HALF_FLOAT;if(t===Cf)return i.ALPHA;if(t===Rf)return i.RGB;if(t===Wn)return i.RGBA;if(t===Co)return i.DEPTH_COMPONENT;if(t===Ro)return i.DEPTH_STENCIL;if(t===Nc)return i.RED;if(t===Uc)return i.RED_INTEGER;if(t===If)return i.RG;if(t===Lu)return i.RG_INTEGER;if(t===ku)return i.RGBA_INTEGER;if(t===Fc||t===Bc||t===Oc||t===zc)if(s===ft){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Fc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Fc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Bc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Oc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===zc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Du||t===Nu||t===Uu||t===Fu){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Du)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Nu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Uu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Fu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Bu||t===Ou||t===zu){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Bu||t===Ou)return s===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===zu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Hu||t===Gu||t===Vu||t===Wu||t===qu||t===Xu||t===ju||t===Yu||t===Zu||t===$u||t===Ku||t===Ju||t===Qu||t===ed){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Hu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Gu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Vu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Wu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===qu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Xu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===ju)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Yu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Zu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===$u)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Ku)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Ju)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Qu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===ed)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===td||t===nd||t===id){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===td)return s===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===nd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===id)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===rd||t===sd||t===ad||t===od){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===rd)return r.COMPRESSED_RED_RGTC1_EXT;if(t===sd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ad)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===od)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===pa?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var Cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oo(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rd=class extends rr{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Cd,y={},x=t.getContextAttributes(),f=null,_=null,M=[],E=[],R=new ve,k=null,P=new an;P.viewport=new mt;let G=new an;G.viewport=new mt;let H=[P,G],F=new mc,$=null,V=null;function X(J){let ge=E.indexOf(J.inputSource);if(ge===-1)return;let K=M[ge];K!==void 0&&(K.update(J.inputSource,J.frame,l||a),K.dispatchEvent({type:J.type,data:J.inputSource}))}function j(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",ce);for(let J=0;J<M.length;J++){let ge=E[J];ge!==null&&(E[J]=null,M[J].disconnect(ge))}$=null,V=null,m.reset();for(let J in y)delete y[J];e.setRenderTarget(f),p=null,d=null,u=null,r=null,_=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}function ce(J){for(let ge=0;ge<J.removed.length;ge++){let K=J.removed[ge],Ee=E.indexOf(K);Ee>=0&&(E[Ee]=null,M[Ee].disconnect(K))}for(let ge=0;ge<J.added.length;ge++){let K=J.added[ge],Ee=E.indexOf(K);if(Ee===-1){for(let S=0;S<M.length;S++){if(S>=E.length){E.push(K),Ee=S;break}if(E[S]===null){E[S]=K,Ee=S;break}}if(Ee===-1)break}let Ae=M[Ee];Ae&&Ae.connect(K)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ge=M[J];return ge===void 0&&(ge=new Ks,M[J]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(J){let ge=M[J];return ge===void 0&&(ge=new Ks,M[J]=ge),ge.getGripSpace()},this.getHand=function(J){let ge=M[J];return ge===void 0&&(ge=new Ks,M[J]=ge),ge.getHandSpace()},this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",j),r.addEventListener("inputsourceschange",ce),x.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,K=null,Ee=null;x.depth&&(Ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=x.stencil?Ro:Co,K=x.stencil?pa:hs);let Ae={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ae),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Vt(d.textureWidth,d.textureHeight,{format:Wn,type:Ni,depthTexture:new rs(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Vt(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let te=new T,Me=new T;function re(J,ge){ge===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ge.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ge=J.near,K=J.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(K=m.depthFar)),F.near=G.near=P.near=ge,F.far=G.far=P.far=K,$===F.near&&V===F.far||(r.updateRenderState({depthNear:F.near,depthFar:F.far}),$=F.near,V=F.far),F.layers.mask=6|J.layers.mask,P.layers.mask=3&F.layers.mask,G.layers.mask=5&F.layers.mask;let Ee=J.parent,Ae=F.cameras;re(F,Ee);for(let S=0;S<Ae.length;S++)re(Ae[S],Ee);Ae.length===2?(function(S,w,B){te.setFromMatrixPosition(w.matrixWorld),Me.setFromMatrixPosition(B.matrixWorld);let U=te.distanceTo(Me),b=w.projectionMatrix.elements,A=B.projectionMatrix.elements,O=b[14]/(b[10]-1),D=b[14]/(b[10]+1),Q=(b[9]+1)/b[5],W=(b[9]-1)/b[5],q=(b[8]-1)/b[0],_e=(A[8]+1)/A[0],we=O*q,z=O*_e,pe=U/(-q+_e),be=pe*-q;if(w.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(be),S.translateZ(pe),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),b[10]===-1)S.projectionMatrix.copy(w.projectionMatrix),S.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let fe=O+pe,oe=D+pe,Pe=we-be,Ie=z+(U-be),de=Q*D/oe*fe,N=W*D/oe*fe;S.projectionMatrix.makePerspective(Pe,Ie,de,N,fe,oe),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}})(F,P,G):F.projectionMatrix.copy(P.projectionMatrix),(function(S,w,B){B===null?S.matrix.copy(w.matrixWorld):(S.matrix.copy(B.matrixWorld),S.matrix.invert(),S.matrix.multiply(w.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(w.projectionMatrix),S.projectionMatrixInverse.copy(w.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=2*js*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)})(J,F,Ee)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(J){return y[J]};let he=null,ue=new vm;ue.setAnimationLoop(function(J,ge){if(h=ge.getViewerPose(l||a),g=ge,h!==null){let K=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ee=!1;K.length!==F.cameras.length&&(F.cameras.length=0,Ee=!0);for(let S=0;S<K.length;S++){let w=K[S],B=null;if(p!==null)B=p.getViewport(w);else{let b=u.getViewSubImage(d,w);B=b.viewport,S===0&&(e.setRenderTargetTextures(_,b.colorTexture,b.depthStencilTexture),e.setRenderTarget(_))}let U=H[S];U===void 0&&(U=new an,U.layers.enable(S),U.viewport=new mt,H[S]=U),U.matrix.fromArray(w.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(w.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(B.x,B.y,B.width,B.height),S===0&&(F.matrix.copy(U.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ee===!0&&F.cameras.push(U)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let S=u.getDepthInformation(K[0]);S&&S.isValid&&S.texture&&m.init(S,r.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let S=0;S<K.length;S++){let w=K[S].camera;if(w){let B=y[w];B||(B=new oo,y[w]=B);let U=u.getCameraImage(w);B.sourceTexture=U}}}}for(let K=0;K<M.length;K++){let Ee=E[K],Ae=M[K];Ee!==null&&Ae!==void 0&&Ae.update(Ee,ge,l||a)}he&&he(J,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}),this.setAnimationLoop=function(J){he=J},this.dispose=function(){}}},ms=new pn,xy=new ze;function _y(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===Rn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===Rn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(r.envMap.value=o,ms.copy(c),ms.x*=-1,ms.y*=-1,ms.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),r.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(ms)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,dd(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Rn&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,s,c)):s.isMeshMatcapMaterial?(n(r,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function by(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,g){let v=u.value,m=d+"_"+p;if(g[m]===void 0)return g[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let y=g[m];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return g[m]=v,!0}else if(y.equals(v)===!1)return y.copy(v),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let y=m.uniforms,x=0,f=16;for(let M=0,E=y.length;M<E;M++){let R=Array.isArray(y[M])?y[M]:[y[M]];for(let k=0,P=R.length;k<P;k++){let G=R[k],H=Array.isArray(G.value)?G.value:[G.value];for(let F=0,$=H.length;F<$;F++){let V=l(H[F]),X=x%f,j=X%V.boundary,ce=X+j;x+=j,ce!==0&&f-ce<V.storage&&(x+=f-ce),G.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=V.storage}}}let _=x%f;_>0&&(x+=f-_),m.__size=x,m.__cache={}})(u),p=(function(m){let y=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=y;let x=i.createBuffer(),f=m.__size,_=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,f,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x})(u),r[u.id]=p,u.addEventListener("dispose",h));let g=d.program;n.updateUBOMapping(u,g);let v=e.render.frame;s[u.id]!==v&&((function(m){let y=r[m.id],x=m.uniforms,f=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let _=0,M=x.length;_<M;_++){let E=Array.isArray(x[_])?x[_]:[x[_]];for(let R=0,k=E.length;R<k;R++){let P=E[R];if(c(P,_,R,f)===!0){let G=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],F=0;for(let $=0;$<H.length;$++){let V=H[$],X=l(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,G+F,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var qc=class{constructor(e={}){let{canvas:t=Hf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,y=null,x=[],f=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=dn;let E=0,R=0,k=null,P=-1,G=null,H=new mt,F=new mt,$=null,V=new ke(0),X=0,j=t.width,ce=t.height,te=1,Me=null,re=null,he=new mt(0,0,j,ce),ue=new mt(0,0,j,ce),J=!1,ge=new Pr,K=!1,Ee=!1,Ae=new ze,S=new T,w=new mt,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},U=!1;function b(){return k===null?te:1}let A,O,D,Q,W,q,_e,we,z,pe,be,fe,oe,Pe,Ie,de,N,ee,Y,ie,ae,se,Ce,Te,L=n;function Be(C,Z){return t.getContext(C,Z)}try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Pn,!1),t.addEventListener("webglcontextrestored",Tn,!1),t.addEventListener("webglcontextcreationerror",yn,!1),L===null){let Z="webgl2";if(L=Be(Z,C),L===null)throw Be(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function pt(){A=new iv(L),A.init(),se=new yy(L,A),O=new J0(L,A,e,se),D=new gy(L,A),O.reversedDepthBuffer&&d&&D.buffers.depth.setReversed(!0),Q=new av(L),W=new ay,q=new vy(L,A,D,W,O,se,Q),_e=new ev(_),we=new nv(_),z=new j0(L),Ce=new $0(L,z),pe=new rv(L,z,Q,Ce),be=new lv(L,pe,z,Q),Y=new ov(L,O,q),de=new Q0(W),fe=new sy(_,_e,we,A,O,Ce,de),oe=new _y(_,W),Pe=new ly,Ie=new py(A),ee=new Z0(_,_e,we,D,be,p,c),N=new fy(_,be,O),Te=new by(L,Q,O,D),ie=new K0(L,A,Q),ae=new sv(L,A,Q),Q.programs=fe.programs,_.capabilities=O,_.extensions=A,_.properties=W,_.renderLists=Pe,_.shadowMap=N,_.state=D,_.info=Q}pt();let vt=new Rd(_,L);function Pn(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Tn(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=Q.autoReset,Z=N.enabled,le=N.autoUpdate,xe=N.needsUpdate,ne=N.type;pt(),Q.autoReset=C,N.enabled=Z,N.autoUpdate=le,N.needsUpdate=xe,N.type=ne}function yn(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Xi(C){let Z=C.target;Z.removeEventListener("dispose",Xi),(function(le){(function(xe){let ne=W.get(xe).programs;ne!==void 0&&(ne.forEach(function(Se){fe.releaseProgram(Se)}),xe.isShaderMaterial&&fe.releaseShaderCache(xe))})(le),W.remove(le)})(Z)}function ji(C,Z,le){C.transparent===!0&&C.side===zt&&C.forceSinglePass===!1?(C.side=Rn,C.needsUpdate=!0,Qo(C,Z,le),C.side=la,C.needsUpdate=!0,Qo(C,Z,le),C.side=zt):Qo(C,Z,le)}this.xr=vt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=A.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=A.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(C){C!==void 0&&(te=C,this.setSize(j,ce,!1))},this.getSize=function(C){return C.set(j,ce)},this.setSize=function(C,Z,le=!0){vt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(j=C,ce=Z,t.width=Math.floor(C*te),t.height=Math.floor(Z*te),le===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z))},this.getDrawingBufferSize=function(C){return C.set(j*te,ce*te).floor()},this.setDrawingBufferSize=function(C,Z,le){j=C,ce=Z,te=le,t.width=Math.floor(C*le),t.height=Math.floor(Z*le),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(he)},this.setViewport=function(C,Z,le,xe){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,Z,le,xe),D.viewport(H.copy(he).multiplyScalar(te).round())},this.getScissor=function(C){return C.copy(ue)},this.setScissor=function(C,Z,le,xe){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,Z,le,xe),D.scissor(F.copy(ue).multiplyScalar(te).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(C){D.setScissorTest(J=C)},this.setOpaqueSort=function(C){Me=C},this.setTransparentSort=function(C){re=C},this.getClearColor=function(C){return C.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,le=!0){let xe=0;if(C){let ne=!1;if(k!==null){let Se=k.texture.format;ne=Se===ku||Se===Lu||Se===Uc}if(ne){let Se=k.texture.type,Le=Se===Ni||Se===hs||Se===da||Se===pa||Se===kc||Se===Dc,De=ee.getClearColor(),Oe=ee.getClearAlpha(),qe=De.r,je=De.g,Xe=De.b;Le?(g[0]=qe,g[1]=je,g[2]=Xe,g[3]=Oe,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=qe,v[1]=je,v[2]=Xe,v[3]=Oe,L.clearBufferiv(L.COLOR,0,v))}else xe|=L.COLOR_BUFFER_BIT}Z&&(xe|=L.DEPTH_BUFFER_BIT),le&&(xe|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pn,!1),t.removeEventListener("webglcontextrestored",Tn,!1),t.removeEventListener("webglcontextcreationerror",yn,!1),ee.dispose(),Pe.dispose(),Ie.dispose(),W.dispose(),_e.dispose(),we.dispose(),be.dispose(),Ce.dispose(),Te.dispose(),fe.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",En),vt.removeEventListener("sessionend",hn),Si.stop()},this.renderBufferDirect=function(C,Z,le,xe,ne,Se){Z===null&&(Z=B);let Le=ne.isMesh&&ne.matrixWorld.determinant()<0,De=(function(at,kt,un,it,Ze){kt.isScene!==!0&&(kt=B),q.resetTextureUnits();let ui=kt.fog,Lh=it.isMeshStandardMaterial?kt.environment:null,el=k===null?_.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ts,br=(it.isMeshStandardMaterial?we:_e).get(it.envMap||Lh),Ti=it.vertexColors===!0&&!!un.attributes.color&&un.attributes.color.itemSize===4,Rs=!!un.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Yi=!!un.morphAttributes.position,kh=!!un.morphAttributes.normal,Is=!!un.morphAttributes.color,gp=lr;it.toneMapped&&(k!==null&&k.isXRRenderTarget!==!0||(gp=_.toneMapping));let vp=un.morphAttributes.position||un.morphAttributes.normal||un.morphAttributes.color,t0=vp!==void 0?vp.length:0,ot=W.get(it),n0=y.state.lights;if(K===!0&&(Ee===!0||at!==G)){let Jn=at===G&&it.id===P;de.setState(it,at,Jn)}let di=!1;it.version===ot.__version?ot.needsLights&&ot.lightsStateVersion!==n0.state.version||ot.outputColorSpace!==el||Ze.isBatchedMesh&&ot.batching===!1?di=!0:Ze.isBatchedMesh||ot.batching!==!0?Ze.isBatchedMesh&&ot.batchingColor===!0&&Ze.colorTexture===null||Ze.isBatchedMesh&&ot.batchingColor===!1&&Ze.colorTexture!==null||Ze.isInstancedMesh&&ot.instancing===!1?di=!0:Ze.isInstancedMesh||ot.instancing!==!0?Ze.isSkinnedMesh&&ot.skinning===!1?di=!0:Ze.isSkinnedMesh||ot.skinning!==!0?Ze.isInstancedMesh&&ot.instancingColor===!0&&Ze.instanceColor===null||Ze.isInstancedMesh&&ot.instancingColor===!1&&Ze.instanceColor!==null||Ze.isInstancedMesh&&ot.instancingMorph===!0&&Ze.morphTexture===null||Ze.isInstancedMesh&&ot.instancingMorph===!1&&Ze.morphTexture!==null||ot.envMap!==br||it.fog===!0&&ot.fog!==ui?di=!0:ot.numClippingPlanes===void 0||ot.numClippingPlanes===de.numPlanes&&ot.numIntersection===de.numIntersection?(ot.vertexAlphas!==Ti||ot.vertexTangents!==Rs||ot.morphTargets!==Yi||ot.morphNormals!==kh||ot.morphColors!==Is||ot.toneMapping!==gp||ot.morphTargetsCount!==t0)&&(di=!0):di=!0:di=!0:di=!0:di=!0:(di=!0,ot.__version=it.version);let Zr=ot.currentProgram;di===!0&&(Zr=Qo(it,kt,Ze));let yp=!1,Fa=!1,Dh=!1,jt=Zr.getUniforms(),Mr=ot.uniforms;if(D.useProgram(Zr.program)&&(yp=!0,Fa=!0,Dh=!0),it.id!==P&&(P=it.id,Fa=!0),yp||G!==at){D.buffers.depth.getReversed()&&at.reversedDepth!==!0&&(at._reversedDepth=!0,at.updateProjectionMatrix()),jt.setValue(L,"projectionMatrix",at.projectionMatrix),jt.setValue(L,"viewMatrix",at.matrixWorldInverse);let Jn=jt.map.cameraPosition;Jn!==void 0&&Jn.setValue(L,S.setFromMatrixPosition(at.matrixWorld)),O.logarithmicDepthBuffer&&jt.setValue(L,"logDepthBufFC",2/(Math.log(at.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&jt.setValue(L,"isOrthographic",at.isOrthographicCamera===!0),G!==at&&(G=at,Fa=!0,Dh=!0)}if(Ze.isSkinnedMesh){jt.setOptional(L,Ze,"bindMatrix"),jt.setOptional(L,Ze,"bindMatrixInverse");let Jn=Ze.skeleton;Jn&&(Jn.boneTexture===null&&Jn.computeBoneTexture(),jt.setValue(L,"boneTexture",Jn.boneTexture,q))}Ze.isBatchedMesh&&(jt.setOptional(L,Ze,"batchingTexture"),jt.setValue(L,"batchingTexture",Ze._matricesTexture,q),jt.setOptional(L,Ze,"batchingIdTexture"),jt.setValue(L,"batchingIdTexture",Ze._indirectTexture,q),jt.setOptional(L,Ze,"batchingColorTexture"),Ze._colorsTexture!==null&&jt.setValue(L,"batchingColorTexture",Ze._colorsTexture,q));let Nh=un.morphAttributes;Nh.position===void 0&&Nh.normal===void 0&&Nh.color===void 0||Y.update(Ze,un,Zr),(Fa||ot.receiveShadow!==Ze.receiveShadow)&&(ot.receiveShadow=Ze.receiveShadow,jt.setValue(L,"receiveShadow",Ze.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Mr.envMap.value=br,Mr.flipEnvMap.value=br.isCubeTexture&&br.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&kt.environment!==null&&(Mr.envMapIntensity.value=kt.environmentIntensity),Fa&&(jt.setValue(L,"toneMappingExposure",_.toneMappingExposure),ot.needsLights&&(pi=Dh,(Ei=Mr).ambientLightColor.needsUpdate=pi,Ei.lightProbe.needsUpdate=pi,Ei.directionalLights.needsUpdate=pi,Ei.directionalLightShadows.needsUpdate=pi,Ei.pointLights.needsUpdate=pi,Ei.pointLightShadows.needsUpdate=pi,Ei.spotLights.needsUpdate=pi,Ei.spotLightShadows.needsUpdate=pi,Ei.rectAreaLights.needsUpdate=pi,Ei.hemisphereLights.needsUpdate=pi),ui&&it.fog===!0&&oe.refreshFogUniforms(Mr,ui),oe.refreshMaterialUniforms(Mr,it,te,ce,y.state.transmissionRenderTarget[at.id]),ma.upload(L,fp(ot),Mr,q));var Ei,pi;if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(ma.upload(L,fp(ot),Mr,q),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&jt.setValue(L,"center",Ze.center),jt.setValue(L,"modelViewMatrix",Ze.modelViewMatrix),jt.setValue(L,"normalMatrix",Ze.normalMatrix),jt.setValue(L,"modelMatrix",Ze.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Jn=it.uniformsGroups;for(let Uh=0,i0=Jn.length;Uh<i0;Uh++){let xp=Jn[Uh];Te.update(xp,Zr),Te.bind(xp,Zr)}}return Zr})(C,Z,le,xe,ne);D.setMaterial(xe,Le);let Oe=le.index,qe=1;if(xe.wireframe===!0){if(Oe=pe.getWireframeAttribute(le),Oe===void 0)return;qe=2}let je=le.drawRange,Xe=le.attributes.position,nt=je.start*qe,Ct=(je.start+je.count)*qe;Se!==null&&(nt=Math.max(nt,Se.start*qe),Ct=Math.min(Ct,(Se.start+Se.count)*qe)),Oe!==null?(nt=Math.max(nt,0),Ct=Math.min(Ct,Oe.count)):Xe!=null&&(nt=Math.max(nt,0),Ct=Math.min(Ct,Xe.count));let Ft=Ct-nt;if(Ft<0||Ft===1/0)return;let Xt;Ce.setup(ne,xe,De,le,Oe);let Rt=ie;if(Oe!==null&&(Xt=z.get(Oe),Rt=ae,Rt.setIndex(Xt)),ne.isMesh)xe.wireframe===!0?(D.setLineWidth(xe.wireframeLinewidth*b()),Rt.setMode(L.LINES)):Rt.setMode(L.TRIANGLES);else if(ne.isLine){let at=xe.linewidth;at===void 0&&(at=1),D.setLineWidth(at*b()),ne.isLineSegments?Rt.setMode(L.LINES):ne.isLineLoop?Rt.setMode(L.LINE_LOOP):Rt.setMode(L.LINE_STRIP)}else ne.isPoints?Rt.setMode(L.POINTS):ne.isSprite&&Rt.setMode(L.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let at=ne._multiDrawStarts,kt=ne._multiDrawCounts,un=ne._multiDrawCount,it=Oe?z.get(Oe).bytesPerElement:1,Ze=W.get(xe).currentProgram.getUniforms();for(let ui=0;ui<un;ui++)Ze.setValue(L,"_gl_DrawID",ui),Rt.render(at[ui]/it,kt[ui])}else if(ne.isInstancedMesh)Rt.renderInstances(nt,Ft,ne.count);else if(le.isInstancedBufferGeometry){let at=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,kt=Math.min(le.instanceCount,at);Rt.renderInstances(nt,Ft,kt)}else Rt.render(nt,Ft)},this.compile=function(C,Z,le=null){le===null&&(le=C),y=Ie.get(le),y.init(Z),f.push(y),le.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Z.layers)&&(y.pushLight(ne),ne.castShadow&&y.pushShadow(ne))}),C!==le&&C.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Z.layers)&&(y.pushLight(ne),ne.castShadow&&y.pushShadow(ne))}),y.setupLights();let xe=new Set;return C.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Se=ne.material;if(Se)if(Array.isArray(Se))for(let Le=0;Le<Se.length;Le++){let De=Se[Le];ji(De,le,ne),xe.add(De)}else ji(Se,le,ne),xe.add(Se)}),y=f.pop(),xe},this.compileAsync=function(C,Z,le=null){let xe=this.compile(C,Z,le);return new Promise(ne=>{function Se(){xe.forEach(function(Le){W.get(Le).currentProgram.isReady()&&xe.delete(Le)}),xe.size!==0?setTimeout(Se,10):ne(C)}A.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Kn=null;function En(){Si.stop()}function hn(){Si.start()}let Si=new vm;function _r(C,Z,le,xe){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)le=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ge.intersectsSprite(C)){xe&&w.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ae);let Se=be.update(C),Le=C.material;Le.visible&&m.push(C,Se,Le,le,w.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ge.intersectsObject(C))){let Se=be.update(C),Le=C.material;if(xe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),w.copy(C.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),w.copy(Se.boundingSphere.center)),w.applyMatrix4(C.matrixWorld).applyMatrix4(Ae)),Array.isArray(Le)){let De=Se.groups;for(let Oe=0,qe=De.length;Oe<qe;Oe++){let je=De[Oe],Xe=Le[je.materialIndex];Xe&&Xe.visible&&m.push(C,Se,Xe,le,w.z,je)}}else Le.visible&&m.push(C,Se,Le,le,w.z,null)}}let ne=C.children;for(let Se=0,Le=ne.length;Se<Le;Se++)_r(ne[Se],Z,le,xe)}function Ua(C,Z,le,xe){let ne=C.opaque,Se=C.transmissive,Le=C.transparent;y.setupLightsView(le),K===!0&&de.setGlobalState(_.clippingPlanes,le),xe&&D.viewport(H.copy(xe)),ne.length>0&&Cs(ne,Z,le),Se.length>0&&Cs(Se,Z,le),Le.length>0&&Cs(Le,Z,le),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function Ko(C,Z,le,xe){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[xe.id]===void 0&&(y.state.transmissionRenderTarget[xe.id]=new Vt(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?fn:Ni,minFilter:cs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let ne=y.state.transmissionRenderTarget[xe.id],Se=xe.viewport||H;ne.setSize(Se.z*_.transmissionResolutionScale,Se.w*_.transmissionResolutionScale);let Le=_.getRenderTarget(),De=_.getActiveCubeFace(),Oe=_.getActiveMipmapLevel();_.setRenderTarget(ne),_.getClearColor(V),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),U&&ee.render(le);let qe=_.toneMapping;_.toneMapping=lr;let je=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),y.setupLightsView(xe),K===!0&&de.setGlobalState(_.clippingPlanes,xe),Cs(C,le,xe),q.updateMultisampleRenderTarget(ne),q.updateRenderTargetMipmap(ne),A.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let nt=0,Ct=Z.length;nt<Ct;nt++){let Ft=Z[nt],Xt=Ft.object,Rt=Ft.geometry,at=Ft.material,kt=Ft.group;if(at.side===zt&&Xt.layers.test(xe.layers)){let un=at.side;at.side=Rn,at.needsUpdate=!0,Jo(Xt,le,xe,Rt,at,kt),at.side=un,at.needsUpdate=!0,Xe=!0}}Xe===!0&&(q.updateMultisampleRenderTarget(ne),q.updateRenderTargetMipmap(ne))}_.setRenderTarget(Le,De,Oe),_.setClearColor(V,X),je!==void 0&&(xe.viewport=je),_.toneMapping=qe}function Cs(C,Z,le){let xe=Z.isScene===!0?Z.overrideMaterial:null;for(let ne=0,Se=C.length;ne<Se;ne++){let Le=C[ne],De=Le.object,Oe=Le.geometry,qe=Le.group,je=Le.material;je.allowOverride===!0&&xe!==null&&(je=xe),De.layers.test(le.layers)&&Jo(De,Z,le,Oe,je,qe)}}function Jo(C,Z,le,xe,ne,Se){C.onBeforeRender(_,Z,le,xe,ne,Se),C.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ne.onBeforeRender(_,Z,le,xe,C,Se),ne.transparent===!0&&ne.side===zt&&ne.forceSinglePass===!1?(ne.side=Rn,ne.needsUpdate=!0,_.renderBufferDirect(le,Z,xe,ne,C,Se),ne.side=la,ne.needsUpdate=!0,_.renderBufferDirect(le,Z,xe,ne,C,Se),ne.side=zt):_.renderBufferDirect(le,Z,xe,ne,C,Se),C.onAfterRender(_,Z,le,xe,ne,Se)}function Qo(C,Z,le){Z.isScene!==!0&&(Z=B);let xe=W.get(C),ne=y.state.lights,Se=y.state.shadowsArray,Le=ne.state.version,De=fe.getParameters(C,ne.state,Se,Z,le),Oe=fe.getProgramCacheKey(De),qe=xe.programs;xe.environment=C.isMeshStandardMaterial?Z.environment:null,xe.fog=Z.fog,xe.envMap=(C.isMeshStandardMaterial?we:_e).get(C.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,qe===void 0&&(C.addEventListener("dispose",Xi),qe=new Map,xe.programs=qe);let je=qe.get(Oe);if(je!==void 0){if(xe.currentProgram===je&&xe.lightsStateVersion===Le)return mp(C,De),je}else De.uniforms=fe.getUniforms(C),C.onBeforeCompile(De,_),je=fe.acquireProgram(De,Oe),qe.set(Oe,je),xe.uniforms=De.uniforms;let Xe=xe.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Xe.clippingPlanes=de.uniform),mp(C,De),xe.needsLights=(function(nt){return nt.isMeshLambertMaterial||nt.isMeshToonMaterial||nt.isMeshPhongMaterial||nt.isMeshStandardMaterial||nt.isShadowMaterial||nt.isShaderMaterial&&nt.lights===!0})(C),xe.lightsStateVersion=Le,xe.needsLights&&(Xe.ambientLightColor.value=ne.state.ambient,Xe.lightProbe.value=ne.state.probe,Xe.directionalLights.value=ne.state.directional,Xe.directionalLightShadows.value=ne.state.directionalShadow,Xe.spotLights.value=ne.state.spot,Xe.spotLightShadows.value=ne.state.spotShadow,Xe.rectAreaLights.value=ne.state.rectArea,Xe.ltc_1.value=ne.state.rectAreaLTC1,Xe.ltc_2.value=ne.state.rectAreaLTC2,Xe.pointLights.value=ne.state.point,Xe.pointLightShadows.value=ne.state.pointShadow,Xe.hemisphereLights.value=ne.state.hemi,Xe.directionalShadowMap.value=ne.state.directionalShadowMap,Xe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Xe.spotShadowMap.value=ne.state.spotShadowMap,Xe.spotLightMatrix.value=ne.state.spotLightMatrix,Xe.spotLightMap.value=ne.state.spotLightMap,Xe.pointShadowMap.value=ne.state.pointShadowMap,Xe.pointShadowMatrix.value=ne.state.pointShadowMatrix),xe.currentProgram=je,xe.uniformsList=null,je}function fp(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=ma.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function mp(C,Z){let le=W.get(C);le.outputColorSpace=Z.outputColorSpace,le.batching=Z.batching,le.batchingColor=Z.batchingColor,le.instancing=Z.instancing,le.instancingColor=Z.instancingColor,le.instancingMorph=Z.instancingMorph,le.skinning=Z.skinning,le.morphTargets=Z.morphTargets,le.morphNormals=Z.morphNormals,le.morphColors=Z.morphColors,le.morphTargetsCount=Z.morphTargetsCount,le.numClippingPlanes=Z.numClippingPlanes,le.numIntersection=Z.numClipIntersection,le.vertexAlphas=Z.vertexAlphas,le.vertexTangents=Z.vertexTangents,le.toneMapping=Z.toneMapping}Si.setAnimationLoop(function(C){Kn&&Kn(C)}),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(C){Kn=C,vt.setAnimationLoop(C),C===null?Si.stop():Si.start()},vt.addEventListener("sessionstart",En),vt.addEventListener("sessionend",hn),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(Z),Z=vt.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,Z,k),y=Ie.get(C,f.length),y.init(Z),f.push(y),Ae.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ge.setFromProjectionMatrix(Ae,ir,Z.reversedDepth),Ee=this.localClippingEnabled,K=de.init(this.clippingPlanes,Ee),m=Pe.get(C,x.length),m.init(),x.push(m),vt.enabled===!0&&vt.isPresenting===!0){let Se=_.xr.getDepthSensingMesh();Se!==null&&_r(Se,Z,-1/0,_.sortObjects)}_r(C,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Me,re),U=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,U&&ee.addToRenderList(m,C),this.info.render.frame++,K===!0&&de.beginShadows();let le=y.state.shadowsArray;N.render(le,C,Z),K===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=m.opaque,ne=m.transmissive;if(y.setupLights(),Z.isArrayCamera){let Se=Z.cameras;if(ne.length>0)for(let Le=0,De=Se.length;Le<De;Le++)Ko(xe,ne,C,Se[Le]);U&&ee.render(C);for(let Le=0,De=Se.length;Le<De;Le++){let Oe=Se[Le];Ua(m,C,Oe,Oe.viewport)}}else ne.length>0&&Ko(xe,ne,C,Z),U&&ee.render(C),Ua(m,C,Z);k!==null&&R===0&&(q.updateMultisampleRenderTarget(k),q.updateRenderTargetMipmap(k)),C.isScene===!0&&C.onAfterRender(_,C,Z),Ce.resetDefaultState(),P=-1,G=null,f.pop(),f.length>0?(y=f[f.length-1],K===!0&&de.setGlobalState(_.clippingPlanes,y.state.camera)):y=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(C,Z,le){let xe=W.get(C);xe.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),W.get(C.texture).__webglTexture=Z,W.get(C.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:le,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let le=W.get(C);le.__webglFramebuffer=Z,le.__useDefaultFramebuffer=Z===void 0};let Jg=L.createFramebuffer();this.setRenderTarget=function(C,Z=0,le=0){k=C,E=Z,R=le;let xe=!0,ne=null,Se=!1,Le=!1;if(C){let De=W.get(C);if(De.__useDefaultFramebuffer!==void 0)D.bindFramebuffer(L.FRAMEBUFFER,null),xe=!1;else if(De.__webglFramebuffer===void 0)q.setupRenderTarget(C);else if(De.__hasExternalTextures)q.rebindTextures(C,W.get(C.texture).__webglTexture,W.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let je=C.depthTexture;if(De.__boundDepthTexture!==je){if(je!==null&&W.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(C)}}let Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Le=!0);let qe=W.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(ne=Array.isArray(qe[Z])?qe[Z][le]:qe[Z],Se=!0):ne=C.samples>0&&q.useMultisampledRTT(C)===!1?W.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?qe[le]:qe,H.copy(C.viewport),F.copy(C.scissor),$=C.scissorTest}else H.copy(he).multiplyScalar(te).floor(),F.copy(ue).multiplyScalar(te).floor(),$=J;if(le!==0&&(ne=Jg),D.bindFramebuffer(L.FRAMEBUFFER,ne)&&xe&&D.drawBuffers(C,ne),D.viewport(H),D.scissor(F),D.setScissorTest($),Se){let De=W.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,De.__webglTexture,le)}else if(Le){let De=Z;for(let Oe=0;Oe<C.textures.length;Oe++){let qe=W.get(C.textures[Oe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Oe,qe.__webglTexture,le,De)}}else if(C!==null&&le!==0){let De=W.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,De.__webglTexture,le)}P=-1},this.readRenderTargetPixels=function(C,Z,le,xe,ne,Se,Le,De=0){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=W.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Oe=Oe[Le]),Oe){D.bindFramebuffer(L.FRAMEBUFFER,Oe);try{let qe=C.textures[De],je=qe.format,Xe=qe.type;if(!O.textureFormatReadable(je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Xe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Z>=0&&Z<=C.width-xe&&le>=0&&le<=C.height-ne&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+De),L.readPixels(Z,le,xe,ne,se.convert(je),se.convert(Xe),Se))}finally{let qe=k!==null?W.get(k).__webglFramebuffer:null;D.bindFramebuffer(L.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(C,Z,le,xe,ne,Se,Le,De=0){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=W.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Oe=Oe[Le]),Oe){if(Z>=0&&Z<=C.width-xe&&le>=0&&le<=C.height-ne){D.bindFramebuffer(L.FRAMEBUFFER,Oe);let qe=C.textures[De],je=qe.format,Xe=qe.type;if(!O.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,nt),L.bufferData(L.PIXEL_PACK_BUFFER,Se.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+De),L.readPixels(Z,le,xe,ne,se.convert(je),se.convert(Xe),0);let Ct=k!==null?W.get(k).__webglFramebuffer:null;D.bindFramebuffer(L.FRAMEBUFFER,Ct);let Ft=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Gf(L,Ft,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,nt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Se),L.deleteBuffer(nt),L.deleteSync(Ft),Se}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Z=null,le=0){let xe=Math.pow(2,-le),ne=Math.floor(C.image.width*xe),Se=Math.floor(C.image.height*xe),Le=Z!==null?Z.x:0,De=Z!==null?Z.y:0;q.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,le,0,0,Le,De,ne,Se),D.unbindTexture()};let Qg=L.createFramebuffer(),e0=L.createFramebuffer();this.copyTextureToTexture=function(C,Z,le=null,xe=null,ne=0,Se=null){let Le,De,Oe,qe,je,Xe,nt,Ct,Ft;Se===null&&(ne!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=ne,ne=0):Se=0);let Xt=C.isCompressedTexture?C.mipmaps[Se]:C.image;if(le!==null)Le=le.max.x-le.min.x,De=le.max.y-le.min.y,Oe=le.isBox3?le.max.z-le.min.z:1,qe=le.min.x,je=le.min.y,Xe=le.isBox3?le.min.z:0;else{let Ti=Math.pow(2,-ne);Le=Math.floor(Xt.width*Ti),De=Math.floor(Xt.height*Ti),Oe=C.isDataArrayTexture?Xt.depth:C.isData3DTexture?Math.floor(Xt.depth*Ti):1,qe=0,je=0,Xe=0}xe!==null?(nt=xe.x,Ct=xe.y,Ft=xe.z):(nt=0,Ct=0,Ft=0);let Rt=se.convert(Z.format),at=se.convert(Z.type),kt;Z.isData3DTexture?(q.setTexture3D(Z,0),kt=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(q.setTexture2DArray(Z,0),kt=L.TEXTURE_2D_ARRAY):(q.setTexture2D(Z,0),kt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);let un=L.getParameter(L.UNPACK_ROW_LENGTH),it=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ze=L.getParameter(L.UNPACK_SKIP_PIXELS),ui=L.getParameter(L.UNPACK_SKIP_ROWS),Lh=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Xt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qe),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe);let el=C.isDataArrayTexture||C.isData3DTexture,br=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let Ti=W.get(C),Rs=W.get(Z),Yi=W.get(Ti.__renderTarget),kh=W.get(Rs.__renderTarget);D.bindFramebuffer(L.READ_FRAMEBUFFER,Yi.__webglFramebuffer),D.bindFramebuffer(L.DRAW_FRAMEBUFFER,kh.__webglFramebuffer);for(let Is=0;Is<Oe;Is++)el&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,W.get(C).__webglTexture,ne,Xe+Is),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,W.get(Z).__webglTexture,Se,Ft+Is)),L.blitFramebuffer(qe,je,Le,De,nt,Ct,Le,De,L.DEPTH_BUFFER_BIT,L.NEAREST);D.bindFramebuffer(L.READ_FRAMEBUFFER,null),D.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ne!==0||C.isRenderTargetTexture||W.has(C)){let Ti=W.get(C),Rs=W.get(Z);D.bindFramebuffer(L.READ_FRAMEBUFFER,Qg),D.bindFramebuffer(L.DRAW_FRAMEBUFFER,e0);for(let Yi=0;Yi<Oe;Yi++)el?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ti.__webglTexture,ne,Xe+Yi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ti.__webglTexture,ne),br?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rs.__webglTexture,Se,Ft+Yi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Rs.__webglTexture,Se),ne!==0?L.blitFramebuffer(qe,je,Le,De,nt,Ct,Le,De,L.COLOR_BUFFER_BIT,L.NEAREST):br?L.copyTexSubImage3D(kt,Se,nt,Ct,Ft+Yi,qe,je,Le,De):L.copyTexSubImage2D(kt,Se,nt,Ct,qe,je,Le,De);D.bindFramebuffer(L.READ_FRAMEBUFFER,null),D.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else br?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(kt,Se,nt,Ct,Ft,Le,De,Oe,Rt,at,Xt.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D(kt,Se,nt,Ct,Ft,Le,De,Oe,Rt,Xt.data):L.texSubImage3D(kt,Se,nt,Ct,Ft,Le,De,Oe,Rt,at,Xt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Se,nt,Ct,Le,De,Rt,at,Xt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Se,nt,Ct,Xt.width,Xt.height,Rt,Xt.data):L.texSubImage2D(L.TEXTURE_2D,Se,nt,Ct,Le,De,Rt,at,Xt);L.pixelStorei(L.UNPACK_ROW_LENGTH,un),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,it),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,ui),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Lh),Se===0&&Z.generateMipmaps&&L.generateMipmap(kt),D.unbindTexture()},this.initRenderTarget=function(C){W.get(C).__webglFramebuffer===void 0&&q.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?q.setTextureCube(C,0):C.isData3DTexture?q.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?q.setTexture2DArray(C,0):q.setTexture2D(C,0),D.unbindTexture()},this.resetState=function(){E=0,R=0,k=null,D.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var qn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},My=new or(-1,1,1,-1,0,1),Pd=class extends lt{constructor(){super(),this.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ue([0,2,0,0,2,0],2))}},wy=new Pd,kr=class{constructor(e){this._mesh=new Ne(wy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,My)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xa=class extends qn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cr.clone(e.uniforms),this.material=new gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new kr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Lo=class extends qn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},jc=class extends qn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Yc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ve);this._width=n.width,this._height=n.height,t=new Vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xa(ya),this.copyPass.material.blending=Di,this.clock=new wo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Lo!==void 0&&(a instanceof Lo?n=!0:a instanceof jc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Zc=class extends qn{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ke}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Mm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _a=class i extends qn{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Vt(s,a,{type:fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Vt(s,a,{type:fn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Vt(s,a,{type:fn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=Mm;this.highPassUniforms=cr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ve(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cr.clone(ya.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ke,this._oldClearAlpha=1,this._basic=new yt,this._fsQuad=new kr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ve(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};_a.BlurDirectionX=new ve(1,0);_a.BlurDirectionY=new ve(0,1);var ko={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var $c=class extends qn{constructor(){super(),this.uniforms=cr.clone(ko.uniforms),this.material=new yo({name:ko.name,uniforms:this.uniforms,vertexShader:ko.vertexShader,fragmentShader:ko.fragmentShader}),this._fsQuad=new kr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Sc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Cc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ec&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Sy=1280,Ty=640,Dr=new T(-.86,.4,-.34).normalize(),Do=to.toHalfFloat,DM=Do(1);function wm(i,e){let t=e?512:1024,n=Sy/t,r=new Float32Array(t*t),s=new Float32Array(t*t).fill(-99),a=new Float32Array(t*t),o=new Float32Array(t*t),c=new Float32Array(t*t),l=new Uint16Array(t*t*4),h=R=>(R+Ty)/n,u=new Qs(l,t,t,Wn,fn);u.minFilter=u.magFilter=ti;let d=(R,k=0,P=t)=>Math.max(k,Math.min(P,R)),p=Dr.z/Math.abs(Dr.x),g=Dr.y/Math.abs(Dr.x)*n,v=R=>R.off&&!(R.k&&R.k.f<1)?0:R.h*(1-(R.k?.f||0));function m(R,k,P,G){for(let H=P;H<G;H++)r.fill(0,H*t+R,H*t+k);for(let H of i){let F=d(Math.round(h(H.x0)),R,k),$=d(Math.round(h(H.x1)),R,k),V=d(Math.round(h(H.z0)),P,G),X=d(Math.round(h(H.z1)),P,G);if(F>=$||V>=X)continue;let j=v(H);for(let ce=V;ce<X;ce++)for(let te=F;te<$;te++)j>r[ce*t+te]&&(r[ce*t+te]=j)}}function y(R,k,P,G){for(let H=Math.max(1,R);H<k;H++){let F=P-(H-R)*p,$=d(Math.floor(F-G),1,t-2),V=d(Math.ceil(F+G),1,t-2);for(let X=$;X<V;X++){let j=X+p,ce=Math.floor(j),te=j-ce,Me=d(ce,0,t-1)*t+H-1,re=d(ce+1,0,t-1)*t+H-1;s[X*t+H]=Math.max(-99,Math.max(r[Me],s[Me])*(1-te)+Math.max(r[re],s[re])*te-g)}}}function x(R,k,P,G,H,F,$){let V=2*k+1,X=(j,ce)=>Math.min(P,r[d(ce,0,t-1)*t+d(j,0,t-1)]);for(let j=Math.max(0,F-k);j<Math.min(t,$+k);j++){let ce=0;for(let te=-k;te<=k;te++)ce+=X(G+te,j);for(let te=G;te<H;te++)c[j*t+te]=ce/V,ce+=X(te+k+1,j)-X(te-k,j)}for(let j=G;j<H;j++){let ce=0,te=Me=>c[d(Me,0,t-1)*t+j];for(let Me=-k;Me<=k;Me++)ce+=te(F+Me);for(let Me=F;Me<$;Me++)R[Me*t+j]=ce/V,ce+=te(Me+k+1)-te(Me-k)}}function f(R,k,P,G){for(let H=P;H<G;H++)for(let F=R;F<k;F++){let $=H*t+F,V=$*4,X=F<2||H<2||F>t-3||H>t-3;l[V]=Do(X?-99:s[$]),l[V+1]=Do(r[$]),l[V+2]=Do(a[$]),l[V+3]=Do(o[$])}}let _=Math.max(2,Math.round(9/n)),M=Math.max(1,Math.round(2.6/n));m(0,t,0,t),y(1,t,t/2,t*2),x(a,_,60,0,t,0,t),x(o,M,14,0,t,0,t),f(0,t,0,t),u.needsUpdate=!0;function E(R){let k=Math.max(R.w,R.d)/2+5,P=d(Math.floor(h(R.x-k)),1),G=d(Math.ceil(h(R.x+k))),H=d(Math.floor(h(R.z-k))),F=d(Math.ceil(h(R.z+k))),$=d(Math.ceil(h(R.x+k+R.h/Dr.y*Math.abs(Dr.x)+6)));m(P,G,H,F);let V=k/n+4;y(P,$,h(R.z),V);let X=_+1,j=[d(P-X),d(G+X),d(H-X),d(F+X)];x(a,_,60,...j),x(o,M,14,...j);let ce=($-P)*Math.abs(p);f(P,$,d(Math.floor(h(R.z)-V-1)),d(Math.ceil(h(R.z)+V+ce+1))),f(...j),u.needsUpdate=!0}return{tex:u,redo:E,H:r,N:t}}var It={tMap:{value:null},tDyn:{value:null},tRef:{value:null},uMS:{value:new ze},uMR:{value:new ze},uQ:{value:2},uDyn:{value:0},uRefY:{value:-99},uL:{value:Dr}},Ld=`
uniform sampler2D tMap,tDyn,tRef;uniform mat4 uMS,uMR;uniform float uDyn,uRefY;uniform vec3 uL;
const vec3 SUNC=vec3(3.5,2.35,1.35);
vec3 amb(vec3 n){return mix(vec3(.30,.235,.185),vec3(.36,.47,.62),n.y*.5+.5)*.92;}
float litS(vec3 p,vec3 n){vec2 uv=(p.xz+n.xz*1.8+640.)/1280.;float y=p.y+.3+n.y*.4;
 #define TS(o) smoothstep(-.6,1.,y-texture2D(tMap,uv+o).r)
 if(uQ<1.5)return TS(vec2(0.));return (TS(vec2(0.))+TS(vec2(.0009,.0003))+TS(vec2(-.0003,.0009))+TS(vec2(-.0009,-.0003))+TS(vec2(.0003,-.0009)))*.2;}
float litD(vec3 p,vec3 n){if(uDyn<.5)return 1.;vec3 c=(uMS*vec4(p+n*.16+uL*.12,1.)).xyz;vec2 e=abs(c.xy-.5);if(max(e.x,e.y)>.49||c.z>1.)return 1.;float s=0.,t=1./1024.;
 for(int i=0;i<4;i++){vec2 o=vec2(float(i-(i/2)*2)-.5,float(i/2)-.5)*1.5*t;s+=step(c.z-.0009,texture2D(tDyn,c.xy+o).r);}return mix(s*.25,1.,smoothstep(.4,.49,max(e.x,e.y)));}
float lit(vec3 p,vec3 n){float s=litS(p,n);return s>.01?s*litD(p,n):s;}
float shade(vec3 p){vec2 a=texture2D(tMap,(p.xz+640.)/1280.).ba;return (1.-.62*clamp((a.x-p.y)*.045,0.,1.))*(1.-.42*clamp((a.y-p.y)*.16,0.,1.));}
vec3 bump(vec3 n,vec3 p,float h,float k){vec3 dx=dFdx(p),dy=dFdy(p);vec3 r1=cross(dy,n),r2=cross(n,dx);float d=dot(dx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-k*g+1e-9);}
vec4 mirror(vec3 p,vec2 o){vec4 c=uMR*vec4(p.x,uRefY,p.z,1.);vec2 uv=c.xy/c.w+o;return vec4(clamp(texture2D(tRef,clamp(uv,.002,.998)).rgb,0.,6.),1.);}
`;function ba(i,e,{thin:t=0,edge:n=.5,wear:r=0}={}){return i.onBeforeCompile=s=>{Object.assign(s.uniforms,e.uniforms),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRw,vRl;`).replace("#include <project_vertex>",`#include <project_vertex>
     vec4 rw=vec4(transformed,1.);vRl=transformed;
     #ifdef USE_INSTANCING
     rw=instanceMatrix*rw;
     #endif
     vRw=(modelMatrix*rw).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRw,vRl;
${e.code}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${r?`float rn=fbm(vRl.xy*5.+vRl.z*4.);roughnessFactor=clamp(roughnessFactor+(rn-.45)*${r.toFixed(2)},.05,1.);diffuseColor.rgb*=1.-${(r*.35).toFixed(2)}*smoothstep(.52,.75,rn);`:""}`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
     vec3 rN=inverseTransformDirection(normal,viewMatrix),rV=normalize(cameraPosition-vRw);float rS=lit(vRw,rN*.4);reflectedLight.directDiffuse*=mix(.22,1.,rS);reflectedLight.directSpecular*=mix(.1,1.,rS);
     float rF=pow(abs(1.-max(dot(rN,rV),0.)),3.);totalEmissiveRadiance+=sky(normalize(reflect(-rV,rN)+vec3(0.,.15,0.)))*rF*${n.toFixed(2)}*(.35+.65*rS);
     ${t?`totalEmissiveRadiance+=diffuseColor.rgb*SUNC*max(dot(-rN,uL),0.)*pow(max(dot(-rV,uL),0.)*.7+.3,2.)*${t.toFixed(2)}*rS;`:""}`)},i}function Sm(i,e,t=1024){let n=new Vt(t,t,{minFilter:zn,magFilter:zn});n.depthTexture=new rs(t,t);let r=new or(-62,62,62,-62,1,420),s=new aa({side:zt}),a=new ze().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);r.layers.set(3);let o=new T,c=124/t;return{rt:n,dispose(){n.dispose()},render(l){o.copy(l),o.x=Math.round(o.x/c/8)*c*8,o.z=Math.round(o.z/c/8)*c*8,o.y=Math.round(o.y/c/8)*c*8,r.position.copy(o).addScaledVector(Dr,210),r.lookAt(o),r.updateMatrixWorld();let h=i.overrideMaterial,u=i.background,d=e.autoClear;i.overrideMaterial=s,e.setRenderTarget(n),e.autoClear=!0,e.render(i,r),e.setRenderTarget(null),e.autoClear=d,i.overrideMaterial=h,i.background=u,It.uMS.value.copy(a).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse),It.tDyn.value=n.depthTexture}}}function Tm(i,e,t,n,r){let s=new Vt(t,n,{type:fn}),a=new an,o=new T(0,1,0),c=new T,l=new T,h=new ze,u=new T,d=new T,p=new ei,g=new mt,v=new mt;return{rt:s,dispose(){s.dispose()},render(m,y){c.set(0,y,0),l.subVectors(c,m.position).reflect(o).negate().add(c),h.extractRotation(m.matrixWorld),u.set(0,0,-1).applyMatrix4(h).add(m.position),d.subVectors(c,u).reflect(o).negate().add(c),a.position.copy(l),a.up.set(0,1,0).applyMatrix4(h).reflect(o),a.lookAt(d),a.far=m.far,a.updateMatrixWorld(),a.projectionMatrix.copy(m.projectionMatrix),It.uMR.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),p.setFromNormalAndCoplanarPoint(o,c).applyMatrix4(a.matrixWorldInverse),g.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let x=a.projectionMatrix,f=x.elements;v.set((Math.sign(g.x)+f[8])/f[0],(Math.sign(g.y)+f[9])/f[5],-1,(1+f[10])/f[14]),g.multiplyScalar(2/g.dot(v)),f[2]=g.x,f[6]=g.y,f[10]=g.z+1,f[14]=g.w;let _=It.uQ.value,M=It.uDyn.value,E=r.map(R=>R.visible);It.uQ.value=0,It.uDyn.value=0,It.uRefY.value=-99,It.tRef.value=null,r.forEach(R=>R.visible=!1),e.setRenderTarget(s),e.clear(),e.render(i,a),e.setRenderTarget(null),r.forEach((R,k)=>R.visible=E[k]),It.uQ.value=_,It.uDyn.value=M,It.uRefY.value=y,It.tRef.value=s.texture}}}function Em(i){let e=new xa(new gt({defines:{RAYS:i},uniforms:{tDiffuse:{value:null},uS:{value:new T},uT:{value:0},uA:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform vec3 uS;uniform float uT,uA;varying vec2 u;
    float r(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    void main(){vec4 c=texture2D(tDiffuse,u);if(!(c.r+c.g+c.b<1e4))c=vec4(.6,.5,.4,1.);c=clamp(c,0.,12.);
     #if RAYS>0
     if(uS.z>.01){vec2 d=(uS.xy-u)/float(RAYS)*.92,q=u+d*r(gl_FragCoord.xy+fract(uT)*61.);float w=1.;vec3 s=vec3(0.);for(int i=0;i<RAYS;i++){vec3 k=texture2D(tDiffuse,clamp(q,0.,1.)).rgb;s+=min(k,vec3(2.6))*smoothstep(1.35,3.2,dot(k,vec3(.4,.4,.2)))*w;w*=.955;q+=d;}
      c.rgb+=s/float(RAYS)*vec3(1.,.78,.5)*uS.z*.3;}
     #endif
     vec2 e=u-.5;c.rgb*=1.-dot(e,e)*.52;c.rgb+=c.rgb*(r(gl_FragCoord.xy+fract(uT*7.)*91.)-.5)*.045;gl_FragColor=c;}`})),t=new T,n=new T;return e.aim=(r,s,a)=>{r.getWorldDirection(n);let o=n.dot(s);t.copy(r.position).addScaledVector(s,1e3).project(r),e.uniforms.uS.value.set(t.x*.5+.5,t.y*.5+.5,o>0?Hc.smoothstep(o,.25,.8)*(1-Hc.smoothstep(Math.max(Math.abs(t.x),Math.abs(t.y)),.85,1.35)):0),e.uniforms.uT.value=a},e}function Cm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new lt,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Am(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][d]);let g=Am(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Am(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Et(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){let v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,c);c+=h.count*t}return r!==void 0&&(o.gpuType=r),o}var kd=7,en=()=>(kd=kd*1664525+1013904223>>>0,kd/4294967296),Pt=(i,e)=>i+en()*(e-i),si=(i=0,e=0,t=0,n=1,r=1,s=1,a=0,o=0,c=0)=>new ze().compose(new T(i,e,t),new on().setFromEuler(new pn(a,o,c)),new T(n,r,s));function Ke(i,e,t,n=1){let r=i.index?i.toNonIndexed():i.clone();t&&r.applyMatrix4(t);let s=new ke(e).multiplyScalar(n),a=r.attributes.position.count,o=new Float32Array(a*3);for(let c=0;c<a;c++)o.set([s.r,s.g,s.b],c*3);return r.setAttribute("color",new Et(o,3)),r.deleteAttribute("uv"),r}var $t=i=>Cm(i),Kc=new Ln(1,1,1),st=(i,e,t,n,r,s,a,o,c=0)=>Ke(Kc,a,si(n,r,s,i,e,t,0,c,0),o),Sa=(i,e,t,n,r,s,a,o,c=12,l=0,h=0)=>Ke(new Zt(i,e,t,c),a,si(n,r,s,1,1,1,l,0,h),o),xs={zenith:"#22507c",upper:"#6f9dba",mid:"#e3a27a",horizon:"#ffd3a0",sun:"#ffdca6",fog:"#cfa184",water:"#0b2f38"},Nt={uTime:{value:0},uAtk:{value:new mt(0,0,0,0)},uHeal:{value:new mt(0,0,0,0)},uSun:{value:new T(-.86,.17,-.34).normalize()},cZen:{value:new ke(xs.zenith)},cUp:{value:new ke(xs.upper)},cMid:{value:new ke(xs.mid)},cHor:{value:new ke(xs.horizon)},cSun:{value:new ke(xs.sun)},...It},Rm=`
uniform float uQ;
uniform float uTime; uniform vec3 uSun,cZen,cUp,cMid,cHor,cSun; uniform vec4 uAtk,uHeal;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+17.;a*=.5;}return s;}
vec3 sky(vec3 d){float y=max(d.y,0.);float s=max(dot(normalize(vec3(d.x,0.,d.z)+1e-5),normalize(vec3(uSun.x,0.,uSun.z))),0.);
 vec3 hor=mix(vec3(.62,.60,.60),cHor*1.12,s*s);vec3 c=mix(hor,mix(cUp*.85,mix(cUp,cMid,.55),s*s),smoothstep(0.,.17,y));c=mix(c,cUp*.82,smoothstep(.08,.38,y));return mix(c,cZen*.8,smoothstep(.26,.85,y));}
vec3 haze(vec3 c,vec3 wp){vec3 v=wp-cameraPosition;float d=length(v);v/=d;float hh=exp(-max(wp.y,0.)*.013)*.75+.25;float nn=uQ>.5?.75+.5*ns(wp.xz*.012+vec2(uTime*.05,0.)):1.;float f=1.-exp(-pow(d*.00135*hh*nn,1.25));
 float g=max(dot(v,uSun),0.);vec3 fc=sky(vec3(v.x,abs(v.y)*.12+.02,v.z))*.82+cSun*(pow(g,7.)*.34+pow(g,40.)*.4);return mix(c,fc,clamp(f,0.,.97));}
vec3 atk(vec3 c,vec3 wp){float d=distance(wp.xz,uAtk.xz);float q=smoothstep(uAtk.w,uAtk.w-10.,d);
 float ring=smoothstep(5.,0.,abs(d-uAtk.w))*step(1.,uAtk.w);c=mix(c,c*vec3(1.1,.35,.4)+vec3(.05,0.,.008),q*.75)+vec3(1.5,.1,.16)*ring*.55;
 float hr=smoothstep(14.,0.,abs(distance(wp.xz,uHeal.xz)-uHeal.w));return c+vec3(.12,1.5,.7)*hr*uHeal.y;}
`,Ea={uniforms:Nt,code:Rm+Ld},Ma=`
gl_FragColor.rgb=clamp(gl_FragColor.rgb,0.,12.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,wa=(i,e,t={})=>new gt({uniforms:{...Nt,...t.uniforms||{}},vertexShader:i,fragmentShader:Rm+Ld+e,...t.opt}),xi={x:600,z0:140,z1:590};var Nr=i=>-558+62*i,ys=(i,e)=>i*(183+62*e),Aa=[{id:"phishing",name:"Phishing",place:"Lagoon Bank",line:"Fake emails are fooling the bank's customers.",x:Nr(10),z:ys(1,1),top:172},{id:"ransomware",name:"Ransomware",place:"Harbour Hospital",line:"Patient files are being locked.",x:Nr(4),z:ys(-1,1),top:52},{id:"ddos",name:"DDoS",place:"Skyline Telecoms",line:"A flood of traffic is taking the network down.",x:Nr(14),z:ys(-1,2),top:128},{id:"passwords",name:"Password attack",place:"Bright Star School",line:"Someone is guessing the teachers' passwords.",x:Nr(7),z:ys(-1,3),top:34},{id:"cloud",name:"Cloud leak",place:"City Data Centre",line:"Private files have been left open to everyone.",x:Nr(3),z:ys(1,2),top:40},{id:"wifi",name:"Fake Wi-Fi",place:"Sunrise Market",line:"A fake hotspot is spying on shoppers.",x:Nr(12),z:ys(-1,0),top:30}],kn=null,Im=[],Ta=new Map,Nd=(i,e)=>Math.floor(i/62)+","+Math.floor(e/62);function tn(i,e,t,n,r){let s={x0:i-t/2,x1:i+t/2,z0:e-n/2,z1:e+n/2,h:r,off:!1,k:kn};kn&&kn.sol.push(s),Im.push(s);for(let a=Math.floor((s.x0-3)/62);a<=Math.floor((s.x1+3)/62);a++)for(let o=Math.floor((s.z0-3)/62);o<=Math.floor((s.z1+3)/62);o++){let c=a+","+o;Ta.has(c)||Ta.set(c,[]),Ta.get(c).push(s)}}function Ur(i,e,t=2){let n=0;for(let r of Ta.get(Nd(i,e))||[])!r.off&&i>r.x0-t&&i<r.x1+t&&e>r.z0-t&&e<r.z1+t&&r.h>n&&(n=r.h);return n}var _s=2.15,Pm=(i,e,t)=>{for(let n of Ta.get(Nd(i,t))||[])if(!n.off&&e<n.h&&i>n.x0-.3&&i<n.x1+.3&&t>n.z0-.3&&t<n.z1+.3)return n;return null};function Jc(i,e=1.4,t=_s){let n=null;for(let r of Ta.get(Nd(i.x,i.z))||[]){if(r.off||i.y>=r.h+t||i.x<r.x0-e||i.x>r.x1+e||i.z<r.z0-e||i.z>r.z1+e)continue;let s=[i.x-(r.x0-e),r.x1+e-i.x,i.z-(r.z0-e),r.z1+e-i.z,r.h+t-i.y],a=Math.min(...s),o=s.indexOf(a);o===0?i.x-=a:o===1?i.x+=a:o===2?i.z-=a:o===3?i.z+=a:i.y+=a,n=r}return n}var Fr=(i,e,t)=>e<Ur(i,t,.3);function Dd(i,e,t,n=512,r=256){let s=document.createElement("canvas");s.width=n,s.height=r;let a=s.getContext("2d");a.fillStyle=e,a.fillRect(0,0,n,r),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle";let o=Math.min(r/(i.length*1.25),120);i.forEach((l,h)=>{let u=o;for(a.font=`800 ${u}px Gabarito, sans-serif`;a.measureText(l).width>n*.88;)a.font=`800 ${--u}px Gabarito, sans-serif`;a.fillText(l,n/2,r/2+(h-(i.length-1)/2)*o*1.12)});let c=new is(s);return c.colorSpace=dn,c.anisotropy=4,c}var Lm=(i,e=1.15)=>{let t=new yt({map:i,side:zt});return t.color.setScalar(e),t};function km(i,e){let t=new wt;i.add(t);let n=new Ne(new xt(2400,32,20),wa("varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",`varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=sky(d);float s=max(dot(d,uSun),0.);
     c+=cSun*(smoothstep(.9988,.9994,s)*9.+pow(s,600.)*2.2+pow(s,60.)*.7+pow(s,8.)*.24);
     if(d.y>0.004){vec2 q=d.xz/(d.y+.12);vec2 w=vec2(uTime*.004,uTime*.002);float a=fbm(q*.85+w),b=fbm(q*2.3-w+a*1.4);float cl=a*.68+b*.36;float cov=smoothstep(.5,.78,cl)*smoothstep(0.,.07,d.y)*smoothstep(.95,.3,d.y);
      vec2 to=normalize(uSun.xz)*.16;float a2=fbm(q*.85+w+to),sh=clamp((a-a2)*3.2+.55,0.,1.);
      vec3 cc=mix(vec3(.42,.42,.49),cHor*1.35,sh)+cSun*pow(s,5.)*.9*(1.-cov*.6);c=mix(c,cc,cov*.9);float hi=smoothstep(.45,.9,fbm(vec2(q.x*.5+q.y*.9,q.y*.22)*1.6+9.))*smoothstep(.12,.4,d.y);c=mix(c,cHor*.95,hi*.3);}
     gl_FragColor=vec4(c,1.);${Ma}}`,{opt:{side:Rn,depthWrite:!1}}));n.frustumCulled=!1,n.renderOrder=-1,t.add(n);let r=new Ne(new ri(5200,5200).rotateX(-Math.PI/2),wa("varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying vec3 wp;void main(){vec3 v=normalize(cameraPosition-wp);float dist=distance(cameraPosition,wp);float t=uTime*.35;
     vec2 g=vec2(0.);vec2 p=wp.xz;float am=1.;for(int i=0;i<4;i++){float fr=i==0?.05:i==1?.13:i==2?.37:.95;float fd=smoothstep(i==0?1400.:i==1?600.:i==2?240.:80.,10.,dist);if(fd>0.){vec2 q=mat2(.8,.6,-.6,.8)*p*fr+t*(i==1?vec2(-.8,.5):vec2(.9,.6))*(1.+float(i)*.6);float e=.35;float n0=ns(q);g+=vec2(ns(q+vec2(e,0.))-n0,ns(q+vec2(0.,e))-n0)*am*fd*(i==0?.34:i==1?.26:i==2?.2:.15);}p=p.yx+7.;g=g.yx;}
     vec3 n=normalize(vec3(g.x,1.,g.y));vec3 r=reflect(-v,n);r.y=abs(r.y)+.01;float nv=max(dot(n,v),0.);float f=.025+.975*pow(abs(1.-nv),5.);
     vec3 rf=sky(r);if(uRefY>-50.){float fd=smoothstep(900.,200.,dist);rf=mix(rf,mirror(wp,n.xz*vec2(.16,.22)/(1.+dist*.004)).rgb,fd*.95);}
     float sh=140.-abs(wp.z);float in_=step(abs(wp.x),600.);float dp=mix(30.,clamp(sh*.32+.4,0.,30.),in_);float S=lit(vec3(wp.x,-1.,wp.z),vec3(0.,1.,0.));
     vec3 body=vec3(.012,.06,.062)*(amb(vec3(0.,1.,0.))+SUNC*.3*S);
     if(dp<9.&&uQ>.5&&dist<420.){vec2 bp=wp.xz-v.xz/max(v.y,.2)*dp*.75+g*dp*.8;vec3 sand=vec3(.42,.34,.23)*(.7+.6*fbm(bp*.7));sand*=mix(1.,.55,smoothstep(.55,.7,ns(bp*.35)));
      vec2 cq=bp*.42;float ca=0.;for(int i=0;i<2;i++){vec2 k=cq*(1.+float(i)*.7)+vec2(t*.9,-t*.6)*(i==0?1.:-1.3);k+=vec2(ns(k*1.7+t),ns(k*1.7-t+9.))*1.1;float a=abs(ns(k*1.4)-.5)*2.;ca+=pow(1.-a,9.);}
      vec3 ab=exp(-vec3(.42,.13,.16)*dp*1.6);body=mix(body,sand*(amb(vec3(0.,1.,0.))*.7+SUNC*S*(.32+ca*1.5*exp(-dp*.25)))*ab,exp(-dp*.24));}
     float foam=smoothstep(1.5,.1,abs(sh-1.1-ns(wp.xz*.25+t)*1.6))*smoothstep(.4,.75,ns(wp.xz*1.5+t))*in_;
     vec3 c=mix(body,rf,f);float gl=pow(max(dot(r,uSun),0.),420.);c+=cSun*gl*26.*S;c=mix(c,(amb(vec3(0.,1.,0.))+SUNC*.5*S)*.75,foam*.7);
     gl_FragColor=vec4(haze(atk(c,wp),wp),1.);${Ma}}`));r.position.y=-1.2,t.add(r);let s=wa("varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying vec3 wp;void main(){vec2 q=vec2(wp.x+589.,abs(wp.z)-152.);vec2 m=mod(q,62.);vec2 cell=floor(q/62.);vec3 up=vec3(0.,1.,0.);float dist=distance(cameraPosition,wp);
     bvec2 rd=greaterThan(m,vec2(46.));float road=float(rd.x||rd.y)*step(0.,q.y);float aa=fwidth(wp.x)+fwidth(wp.z);float near=smoothstep(1.1,.12,aa),mid=smoothstep(4.,.6,aa);
     float big=fbm(wp.xz*.045),n1=uQ>.5?fbm(wp.xz*.5):.5,n2=ns(wp.xz*7.)*near+.5*(1.-near);vec2 e=abs(m-54.);float h=0.,wet=0.;
     float park=step(.72,h1(cell));
     vec2 sl=wp.xz/1.6;vec2 sf=abs(fract(sl)-.5);float jw=.018+aa*.35;float joint=(smoothstep(.5-jw*2.,.5-jw*.4,max(sf.x,sf.y)))*smoothstep(.7,.08,aa);vec3 pave=vec3(.40,.365,.32)*(.72+.4*big+.22*(h1(floor(sl))-.5)*mid)*(1.-.45*joint);pave*=.82+.36*n1;
     vec3 grass=mix(vec3(.10,.145,.045),vec3(.21,.22,.085),n1)*(.65+.7*n2);vec3 c=mix(pave,grass,park);h=mix(-joint*.05+n1*.02,n2*.1,park);
     vec2 lane=vec2(rd.x?e.x:e.y,0.);float wear=smoothstep(1.1,.2,abs(abs(lane.x-3.4)-.85));vec3 as=vec3(.092,.09,.092)*(.7+.55*big)*(.8+.4*n1);as*=1.+wear*.22*mid;as+=(n2-.5)*.05*near;
     float cr=abs(fbm(wp.xz*.16+3.)-.5);as*=1.-.55*smoothstep(.012,.0,cr)*mid;float patch_=step(.8,h1(floor(wp.xz/vec2(9.,13.))));as*=1.-.24*patch_*mid;
     bool cross_=rd.x&&rd.y;float paint=0.,pw=smoothstep(.28,.62,ns(wp.xz*2.2)+.3*big);
     if(!cross_){float al=rd.x?wp.z:wp.x,ac=rd.x?m.x-54.:m.y-54.;float am=rd.x?m.y:m.x;paint=(1.-smoothstep(.07,.07+aa*.5,abs(ac)))*step(mod(al,6.),3.);paint=max(paint,1.-smoothstep(.06,.06+aa*.5,abs(abs(ac)-6.7)));float zb=min(am,46.-am);if(zb>1.&&zb<4.4)paint=max(paint,smoothstep(.22,.22-aa*.6,abs(mod(ac+.5,1.4)-.7)));}
     paint*=smoothstep(2.2,.3,aa);as=mix(as,vec3(.62,.60,.55),paint*pw*.8);
     float kerb=(rd.x!=rd.y)?smoothstep(.34,.2,abs((rd.x?e.x:e.y)-7.75)):0.;as=mix(as,vec3(.42,.39,.35),kerb);h=mix(h,n2*.022+n1*.03-.05*smoothstep(.012,.0,cr),road);c=mix(c,as,road);
     vec3 sand=mix(vec3(.50,.41,.28),vec3(.40,.31,.2),n1)*(.8+.4*n2);float shoreZ=step(q.y,0.);c=mix(c,sand,shoreZ);h=mix(h,n1*.12+n2*.03,shoreZ);
     float pn=fbm(wp.xz*.075+20.);float gut=smoothstep(4.6,7.4,rd.x?e.x:e.y)*.05*float(rd.x!=rd.y);float pd=road*(1.-kerb)*smoothstep(.60,.63,pn+gut+n1*.05);float damp=road*smoothstep(.5,.62,pn+gut+n1*.05);
     c*=1.-.5*damp;vec3 n=bump(up,wp,h*near*(1.-pd),1.);float S=lit(wp,up),A=shade(wp);vec3 v=normalize(cameraPosition-wp);
     vec3 col=c*(amb(n)*A+SUNC*max(dot(n,uL),0.)*S*1.25);
     vec3 hv=normalize(uL+v);col+=SUNC*pow(max(dot(n,hv),0.),mix(18.,90.,damp))*mix(.035,.5,damp)*S*road;
     float rp=(sin(length(fract(wp.xz*.21)-.5)*46.-uTime*7.)*.5)*0.;vec2 rn=vec2(ns(wp.xz*1.4+uTime*.7)-.5,ns(wp.xz*1.4-uTime*.6+7.)-.5)*.012;float fr=.03+.97*pow(abs(1.-max(v.y,0.)),4.);
     if(pd>0.){vec3 r=reflect(-v,up);r.y+=.01;vec3 rf=uRefY>-.5?mirror(wp,rn).rgb:sky(normalize(vec3(r.x+rn.x*4.,r.y,r.z+rn.y*4.)))*mix(.45,1.,A);col=mix(col,mix(c*.35*amb(up)*A,rf,clamp(fr*1.25+.06,0.,1.)),pd);}
     else if(damp>0.&&uRefY>-.5)col+=mirror(wp,rn+(n2-.5)*.03).rgb*damp*fr*.35;
     vec2 l=vec2(rd.x?e.x-6.6:mod(wp.x,20.67)-10.3,rd.x?mod(wp.z,20.67)-10.3:e.y-6.6);float lamp=exp(-dot(l,l)*.045)*road;col+=c*vec3(1.,.62,.3)*lamp*1.1*(1.-S*.8);
     gl_FragColor=vec4(haze(atk(col,wp),wp),1.);${Ma}}`);for(let z of[-1,1]){let pe=new Ne(new Ln(xi.x*2,6,xi.z1-xi.z0),s);pe.position.set(0,-3,z*(xi.z0+xi.z1)/2),t.add(pe)}let a=[],o=[],c=[],l=[],h=[],u=new Set(Aa.map(z=>z.x+","+z.z)),d=(z,pe,be,fe,oe,Pe,Ie,de)=>{kn.inst.push(o.length),kn.h=Math.max(kn.h,oe+Pe),o.push([z,oe,pe,be,Pe,fe,Ie,de])},p=(z,pe,be,fe)=>{kn={x:z,z:pe,w:be,d:fe,h:0,inst:[],sol:[],roof:[],ads:[],tip:-1,hurt:0,down:0,state:"up",t:0},a.push(kn)},g=(z,pe,be,fe,oe)=>{en()<.75&&(kn.roof.push(c.length),c.push(st(be*.3,2.6,fe*.3,z+Pt(-.2,.2)*be,oe+1.3,pe+Pt(-.2,.2)*fe,["#8a857b","#6f7476","#9c9484"][c.length%3]))),en()<.5&&(kn.roof.push(c.length),c.push(Sa(1.3,1.3,2.4,z+Pt(-.35,.35)*be,oe+1.2,pe+Pt(-.35,.35)*fe,"#20262b")))};for(let z of[-1,1])for(let pe=0;pe<7;pe++)for(let be=0;be<19;be++){let fe=Nr(be),oe=ys(z,pe);if(u.has(fe+","+oe))continue;let Pe=z>0?Math.exp(-((fe-60)**2/42e3+(oe-270)**2/17e3)):.34*Math.exp(-((fe-60)**2/9e4+(oe+300)**2/4e4));if(!(en()<.07))if(Pe>.3&&en()<.62){let Ie=40+Pe*118*Pt(.6,1.12),de=Pt(25,37),N=Pt(25,37),ee=en(),Y=en();if(p(fe,oe,de,N),en()<.5){let ie=Ie*Pt(.45,.7);d(fe,oe,de,N,0,ie,ee,Y),d(fe,oe,de*.72,N*.72,ie,Ie-ie,ee,Y),tn(fe,oe,de,N,ie),tn(fe,oe,de*.72,N*.72,Ie),g(fe,oe,de*.7,N*.7,Ie)}else d(fe,oe,de,N,0,Ie,ee,Y),tn(fe,oe,de,N,Ie),g(fe,oe,de,N,Ie),d(fe,oe,de+3,N+3,0,7,ee,.99),tn(fe,oe,de+3,N+3,7);Ie>95&&(kn.roof.push(c.length),kn.tip=l.length/3,c.push(Sa(.25,.6,20,fe,Ie+10,oe,"#8a8f92")),l.push(fe,Ie+20.5,oe)),Ie>60&&h.push({x:fe,z:oe,w:de,d:N,h:Ie,k:kn})}else for(let Ie of[-11.7,11.7])for(let de of[-11.7,11.7]){if(en()<.06)continue;let N=Pt(15,21),ee=Pt(15,21),Y=9+en()*17+Pe*62*en(),ie=en();p(fe+Ie,oe+de,N,ee),d(fe+Ie,oe+de,N,ee,0,Y,ie,en()),tn(fe+Ie,oe+de,N,ee,Y),g(fe+Ie,oe+de,N,ee,Y)}}kn=null;let v=Kc.clone().translate(0,.5,0),m=new Hn(v,wa("attribute vec2 aS,aD;varying vec3 wp,vN,vL;flat varying vec2 vS,vD;varying float vH;void main(){vS=aS;vD=aD;vN=normal;vec4 w=instanceMatrix*vec4(position,1.);wp=w.xyz;vL=vec3(position.x*length(instanceMatrix[0].xyz),w.y,position.z*length(instanceMatrix[2].xyz));vH=position.y;gl_Position=projectionMatrix*viewMatrix*w;}",`varying vec3 wp,vN,vL;flat varying vec2 vS,vD;varying float vH;
     vec3 pal(float s){vec3 a=vec3(.58,.49,.38),b=vec3(.38,.40,.41),c=vec3(.70,.67,.61),d=vec3(.40,.19,.125),e=vec3(.34,.42,.38);return s<.25?a:s<.5?b:s<.7?c:s<.84?d:e;}
     void main(){vec3 n=normalize(vN);float S=lit(wp,n),A=shade(wp+n*1.5);vec3 v=normalize(wp-cameraPosition);float glass=step(vS.y,.5),brick=step(.7,vS.x)*step(vS.x,.84)*(1.-glass);vec3 base=pal(vS.x);if(glass>.5)base=mix(base*.5,vec3(.16,.19,.21),.6);
     vec3 c;if(n.y>.5){float g=fbm(wp.xz*.5),gg=ns(wp.xz*9.);vec3 b=mix(vec3(.30,.285,.265),vec3(.19,.18,.175),smoothstep(.35,.65,g))*(.85+.3*gg);vec2 ed=vec2(length(vL.xz),0.);c=b*(amb(n)*A+SUNC*uL.y*S*1.25);}
     else{bool sx=abs(n.x)>.5;float u=sx?vL.z:vL.x,y=wp.y+vD.x;float px=max(fwidth(u),fwidth(wp.y)),near=smoothstep(.16,.03,px),mid=smoothstep(.6,.1,px);
      vec2 sz=vS.y<.5?vec2(2.2,3.5):vS.y<.78?vec2(3.1,3.5):vec2(4.6,3.7);if(vS.y>.985)sz=vec2(5.2,7.);vec2 q=vec2(u,y)/sz;vec2 id=floor(q),f=fract(q);
      vec2 w=fwidth(q);vec2 lo=glass>.5?vec2(.035,.10):vec2(.2,.24),hi=glass>.5?vec2(.965,.90):vec2(.8,.8);
      vec2 mm=smoothstep(lo-w,lo+w,f)*(1.-smoothstep(hi-w,hi+w,f));float far=smoothstep(.35,1.1,max(w.x,w.y));float win=mix(mm.x*mm.y,(hi.x-lo.x)*(hi.y-lo.y),far);
      float side=floor(n.x*3.+n.z*7.+.5);float r=h1(id+floor(vS.x*911.)+side);
      float n1=uQ>.5?fbm(vec2(u,y)*.33+vS.x*50.+side):.5,n2=ns(vec2(u,y)*8.)*near+.5*(1.-near);
      vec3 al=base*(.70+.55*n1)*(.93+.14*n2);float stk=ns(vec2(u*1.4+side*3.,y*.07+vS.x*9.));al*=1.-.34*smoothstep(.5,.85,stk)*(.4+.6*smoothstep(.4,0.,fract(q.y)));al*=1.-.3*exp(-y*.35);
      float hgt=n2*.035+n1*.05;if(glass>.5)al=mix(vec3(.20,.215,.225),vec3(.42,.43,.43),step(.5,fract(vS.x*13.)))*(.85+.25*n1);
      if(brick>.5){vec2 b=vec2(u*3.6,y*9.);b.x+=.5*mod(floor(b.y),2.);vec2 bf=fract(b);float mo=max(smoothstep(.1,.02,bf.x)+smoothstep(.9,.98,bf.x),smoothstep(.16,.04,bf.y)+smoothstep(.86,.97,bf.y))*near;al*=mix(1.,.72+.56*h1(floor(b)),near);al=mix(al,vec3(.46,.42,.37)*(.8+.3*n1),clamp(mo,0.,1.)*.75);hgt-=mo*.05;}
      else if(glass<.5){float sb=smoothstep(.045+w.y,.045-w.y,abs(f.y-.02))*(1.-far);al*=1.+.22*sb;hgt+=sb*.08;}
      float sill=glass<.5?smoothstep(lo.x-.07-w.x,lo.x-.07+w.x,f.x)*(1.-smoothstep(hi.x+.07-w.x,hi.x+.07+w.x,f.x))*smoothstep(.045+w.y,.045-w.y,abs(f.y-lo.y+.05))*(1.-far):0.;al=mix(al,vec3(.72,.69,.63)*(.8+.3*n1),sill*.8);hgt+=sill*.12;
      float drop_=glass<.5?smoothstep(lo.y-.10,lo.y-.34,f.y)*0.+smoothstep(.0,.16,lo.y-.075-f.y)*0.:0.;float under=glass<.5?mm.x*smoothstep(lo.y-.2,lo.y-.08,f.y)*step(f.y,lo.y-.08)*(1.-far):0.;al*=1.-.28*under;
      vec3 bn=mid>0.?bump(n,wp,hgt*mid,near*.9+.1):n;float dif=max(dot(bn,uL),0.);
      c=al*(amb(bn)*A+SUNC*dif*S+vec3(.30,.20,.12)*exp(-wp.y*.05)*max(.2,S)*.5);
      // windows: a real room behind the glass, close up
      float th=mix(.72,.95,fract(vS.x*7.3))+glass*.03;float lit_=mix(step(th,r),1.-th,far*.85);vec3 lc=mix(vec3(1.,.55,.22),vec3(1.,.78,.48),h1(id*1.7+vS.x));lc=mix(lc,vec3(.75,.92,1.),step(.8,h1(id+vS.y*77.)));
      float d=distance(wp.xz,uAtk.xz),inf=smoothstep(uAtk.w,uAtk.w-9.,d);float fl=step(.45,h1(id+floor(uTime*5.+r*9.)));lc=mix(lc,vec3(1.7,.1,.17)*(.35+fl),inf);lit_=max(lit_,inf*fl*.8);
      vec2 tl=(vec2(h1(id+3.1+side),h1(id+8.7+side))-.5)*(glass>.5?.03:.045);vec3 tv=sx?vec3(0.,0.,1.):vec3(1.,0.,0.);vec3 gn=normalize(n+tv*tl.x+vec3(0.,tl.y,0.));vec3 rr=reflect(v,gn);float fz=.05+.95*pow(abs(1.-abs(dot(v,gn))),5.);if(glass>.5)fz=.42+.58*fz;
      vec3 rf=sky(normalize(vec3(rr.x,abs(rr.y)+.02,rr.z)));float sk=smoothstep(.24,.04,rr.y+.10*ns(vec2(atan(rr.x,rr.z)*9.,1.))+.05*ns(vec2(atan(rr.x,rr.z)*31.,3.)));rf=mix(rf,vec3(.20,.17,.16)*(.6+.6*S),sk*.8*step(0.,60.-wp.y+rr.y*200.));
      vec3 room=vec3(.05,.047,.045)*A+lc*.0;vec3 glow=lc*(.35+.85*h1(id*3.1+vS.x));
      if(uQ>1.5&&far<.5){vec3 dr=vec3((sx?v.z:v.x)/sz.x,v.y/sz.y,max(dot(v,-n),.05)/4.5);vec3 p0=vec3(clamp((f-lo)/(hi-lo),.001,.999),0.);dr.xy/=(hi-lo);dr+=(step(vec3(0.),dr)*2.-1.)*1e-3;vec3 tt=(step(vec3(0.),dr)-p0)/dr;float tm=min(min(tt.x,tt.y),tt.z);vec3 hp=clamp(p0+dr*tm,0.,1.);
       vec3 wall=mix(vec3(.75,.66,.52),vec3(.52,.62,.64),h1(id+5.));vec3 rc=tm==tt.z?wall*(.8-.5*step(.22,hp.x)*step(hp.x,.5)*step(hp.y,.62)*step(.4,r)):tm==tt.y?(dr.y>0.?vec3(.95):vec3(.3,.2,.13)):wall*.72;
       rc*=1.-.45*hp.z;float lampd=exp(-length((hp-vec3(.5,1.,.5))*vec3(1.,1.2,1.))*1.6)*2.4+.25;float cw=h1(id+17.)*.36;float cur=max(step(p0.x,cw),step(1.-cw*.8,p0.x))*step(.3,h1(id+2.));rc=mix(rc,vec3(.80,.74,.64)*(.72+.28*sin(p0.x*70.)),cur);lampd=mix(lampd,.75,cur);
       room=rc*(vec3(.07,.075,.085)*A+vec3(.5,.36,.22)*S*dif*exp(-hp.z*3.)*.8);glow=rc*lc*lampd;}
      if(glass>.5){room=mix(room*vec3(.35,.45,.5),vec3(.02,.035,.045),.5);glow*=vec3(.6,.62,.6);}vec3 gw=mix(room,glow,lit_);gw=gw*(1.-fz)+rf*fz*mix(.35,1.,A)*1.1;vec3 r2=reflect(v,normalize(gn+tv*(ns(vec2(u,y)*.9+id)-.5)*.05+vec3(0.,(ns(vec2(u,y)*.8+id.yx)-.5)*.05,0.)));gw+=cSun*pow(max(dot(r2,uSun),0.),1400.)*7.*S*(1.-far*.6);
      float rev=glass<.5?(smoothstep(.13,0.,hi.y-f.y)*.65+smoothstep(.06,0.,min(f.x-lo.x,hi.x-f.x))*.45)*(1.-far):0.;gw*=1.-clamp(rev,0.,.8);
      float mu=glass>.5?0.:(smoothstep(.022+w.x,.022-w.x,abs(f.x-.5))+smoothstep(.02+w.y,.02-w.y,abs(f.y-(lo.y+hi.y)*.55)))*(1.-far);gw=mix(gw,vec3(.55,.53,.49)*(amb(n)*A+SUNC*dif*S)*.8,clamp(mu,0.,1.)*mid);
      c=mix(c,gw,win);
      if(vD.y>.001){float k=ns(vec2(u,wp.y+vD.x)*.33+vS.x*40.);k+=(ns(vec2(u,y)*1.7)-.5)*.12;c*=1.-vD.y*.72*step(.52,k);c+=vec3(1.7,.42,.08)*smoothstep(.04,0.,abs(k-.52))*vD.y;}}
     gl_FragColor=vec4(haze(atk(c,wp),wp),1.);${Ma}}`),o.length),y=new Float32Array(o.length*2);o.forEach((z,pe)=>{m.setMatrixAt(pe,si(z[0],z[1],z[2],z[3],z[4],z[5])),y.set([z[6],z[7]],pe*2)}),v.setAttribute("aS",new sr(y,2)),m.frustumCulled=!1,t.add(m);let x=new sr(new Float32Array(o.length*2),2);x.setUsage(cd),v.setAttribute("aD",x);let f=(z="",pe={})=>wa(`attribute vec3 color;varying vec3 wp,vN,vC;void main(){vC=color;mat4 m=modelMatrix;
     #ifdef USE_INSTANCING
     m=m*instanceMatrix;
     #endif
     vN=normalize(mat3(m)*normal);vec4 w=m*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,`varying vec3 wp,vN,vC;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-wp);if(dot(n,v)<0.)n=-n;float p=max(max(vC.r,vC.g),vC.b);vec3 c;if(p>1.05)c=vC;else{float S=lit(wp,n*.8),A=shade(wp+n*.8);vec3 al=vC;float ro=.6;
     #ifdef STILL
     float n1=uQ>.5?fbm(wp.xz*.35+wp.y*.27):.5,n2=ns((abs(n.y)>.5?wp.xz:vec2(wp.x+wp.z,wp.y))*6.);float near=smoothstep(.2,.04,fwidth(wp.x)+fwidth(wp.y)+fwidth(wp.z));al*=.72+.5*n1;al*=1.-.2*near*(1.-n2);if(near>0.)n=bump(n,wp,(n1*.06+n2*.03)*near,1.);
     #endif
     float d=max(dot(n,uL),0.);c=al*(amb(n)*A+SUNC*d*S);
     #ifdef LEAF
     c+=al*vec3(1.1,1.25,.5)*SUNC*max(dot(-n,uL),0.)*.75*S;
     #endif
     float f=pow(abs(1.-max(dot(n,v),0.)),5.);
     #ifdef SHINY
     vec3 r=reflect(-v,n);vec3 rf=sky(normalize(vec3(r.x,abs(r.y)+.03,r.z)));rf=mix(rf,vec3(.2,.17,.15),smoothstep(.2,.02,r.y)*.7);c=mix(c,rf*mix(.45,1.,A),.05+.8*f+(p<.03?.22:0.));c+=SUNC*pow(max(dot(r,uL),0.),120.)*2.*S;
     #else
     c+=sky(vec3(n.x,.2,n.z))*f*.16*A;
     #endif
     }gl_FragColor=vec4(haze(atk(c,wp),wp),1.);${Ma}}`,{opt:{side:zt,defines:z?{[z]:1}:{},...pe}}),_=f("SHINY"),M=f("STILL"),E=f("LEAF"),R=[],k=0;for(let z of c)R.push([k,z.attributes.position.count]),k+=z.attributes.position.count;let P=new Ne($t(c),M),G=P.geometry.attributes.position,H=G.array.slice();P.frustumCulled=!1,t.add(P),Ay(t,M),Ey(t,M,l);let F=new lt;F.setAttribute("position",new Ue(l,3)),t.add(new ar(F,wa("void main(){vec4 p=viewMatrix*vec4(position,1.);gl_PointSize=clamp(900./-p.z,2.,14.);gl_Position=projectionMatrix*p;}",`void main(){float d=length(gl_PointCoord-.5);float b=.35+.65*step(.5,fract(uTime*.6));gl_FragColor=vec4(vec3(2.4,.25,.2)*b,smoothstep(.5,.1,d));${Ma}}`,{opt:{transparent:!0,depthWrite:!1}})));let $=[];for(let z=0;z<6;z++)$.push(Sa(.2+(5-z)*.022,.25+(5-z)*.03,1.56,Math.sin(z*.5)*.12,.75+z*1.5,0,z%2?"#6a5240":"#5c4636",1,7));let V=e?9:13,X=e?9:16;for(let z=0;z<V;z++){let pe=z*2.39996,be=1.1-z/V*1.5,fe=4.6+z%3*.5,oe=[],Pe=de=>[Math.sin(de*1.4)*1*be+de*.8*be-de*de*(2.6-be*.6),de*fe];for(let de=1;de<=X;de++)for(let N of[-1,1]){let ee=de/X,[Y,ie]=Pe(ee),[ae,se]=Pe(ee-.035),Ce=Math.sin(ee*2.7+.35)*1.35,Te=-.42*Ce;oe.push(0,9.1+ae,se,0,9.1+Y,ie+.06,N*Ce,9.1+Y+Te,ie+.55*Ce)}for(let de=0;de<5;de++){let[N,ee]=Pe(de/5),[Y,ie]=Pe((de+1)/5);oe.push(-.05,9.1+N,ee,.05,9.1+N,ee,0,9.1+Y,ie)}let Ie=new lt;Ie.setAttribute("position",new Ue(oe,3)),Ie.setAttribute("uv",new Ue(new Float32Array(oe.length/3*2),2)),Ie.rotateY(pe),Ie.computeVertexNormals(),$.push(Ke(Ie,["#3f6b2c","#547d33","#4a7430","#7d8a3a"][z>V-3?3:z%3]))}let j=[];for(let z of[-1,1])for(let pe=-590;pe<595;pe+=e?24:13)j.push(si(pe+Pt(-3,3),0,z*(144+Pt(0,4)),1,Pt(.8,1.35),1,Pt(-.05,.05),en()*6,Pt(-.05,.05)));let ce=new Hn($t($),E,j.length);ce.layers.enable(3),j.forEach((z,pe)=>ce.setMatrixAt(pe,z)),ce.frustumCulled=!1,t.add(ce);let te=[[["Think before","you click"],"#19c37d","#06130f"],[["Update your apps","today"],"#ffc53d","#06130f"],[["QuizPadi","quizpadi.com"],"#06130f","#ffffff"],[["Never share","your code"],"#ff6b57","#ffffff"],[["Two-step sign-in:","turn it on"],"#ffffff","#0a3d2c"],[["Back up","your files"],"#0d6e63","#ffffff"]],Me=[];h.sort((z,pe)=>z.z-pe.z).slice(0,12).forEach((z,pe)=>{let[be,fe,oe]=te[pe%te.length],Pe=new Ne(new ri(24,12),Lm(Dd(be,fe,oe))),Ie=z.z-z.d/2-.6;Pe.position.set(z.x,Math.max(20,z.h*.72),Ie),Pe.rotation.y=Math.PI,t.add(Pe),z.k.ads.push([Pe,Pe.position.y]),Me.push(Pe)});let re=(z,pe,be,fe)=>{let oe=Me[z%Me.length];oe&&(oe.material.map?.dispose(),oe.material.map=Dd(pe,be,fe),oe.material.needsUpdate=!0)},he=new ze,ue=F.attributes.position,J=ue.array.slice();function ge(z,pe,be=0,fe=0){let oe=pe*(z.h+9);for(let Ie of z.inst){let de=o[Ie];m.setMatrixAt(Ie,he.copy(si(z.x,-oe,z.z,1,1,1,be*pe,0,fe*pe)).multiply(si(de[0]-z.x,de[1],de[2]-z.z,de[3],de[4],de[5]))),x.setXY(Ie,oe,z.hurt)}m.instanceMatrix.needsUpdate=x.needsUpdate=!0;let Pe=pe>.02;for(let Ie of z.roof)for(let de=R[Ie][0],N=de+R[Ie][1];de<N;de++)G.array[de*3+1]=H[de*3+1]-(Pe?oe+40*Math.min(1,pe*1.5):0);z.roof.length&&pe!==z.f&&(G.needsUpdate=!0);for(let[Ie,de]of z.ads)Ie.position.y=de-oe,Ie.visible=pe<.9;z.tip>=0&&(ue.array[z.tip*3+1]=J[z.tip*3+1]-oe*1.2,ue.needsUpdate=!0),z.f!==pe&&(z.f||pe)&&q.add(z),z.f=pe}let K=(z,pe,be,fe,oe=1,Pe=0)=>{let Ie=new ss(z.map(N=>new ve(N[0],N[1]))),de=new ra(Ie,{depth:pe-be*2,bevelEnabled:be>0,bevelSize:be,bevelThickness:be,bevelSegments:2,steps:1,curveSegments:4});return de.translate(0,0,-pe/2+be),de.rotateY(-Math.PI/2),Ke(de,fe,si(Pe,0,0),oe)},Ee=(z,pe,be,fe)=>[z,pe].flatMap(oe=>[-1,1].flatMap(Pe=>[Sa(fe,fe,.28,Pe*(be/2-.1),fe,oe,"#0d0d0e",1,14,0,Math.PI/2),Sa(fe*.58,fe*.58,.3,Pe*(be/2-.09),fe,oe,"#8f9294",1,10,0,Math.PI/2)])),Ae=$t([K([[-2.95,.5],[-3,1.35],[-2.55,1.6],[-2.1,2.5],[2.85,2.55],[2.98,1.4],[2.95,.5]],2.4,.12,"#e8a80c"),K([[-2.35,1.62],[-1.98,2.3],[2.6,2.34],[2.66,1.62]],2.46,.02,"#07090a"),...[-1,.25,1.5].map(z=>st(2.5,.8,.12,0,1.96,z,"#e8a80c")),st(2.68,.09,5.7,0,1.36,0,"#0d0d0d"),st(2.68,.09,5.7,0,1.12,0,"#0d0d0d"),K([[-2.62,1.66],[-2.2,2.42],[-2.12,2.42],[-2.54,1.66]],2.1,0,"#07090a"),st(1.9,.6,.08,0,2,3.06,"#07090a"),...[-.85,.85].flatMap(z=>[st(.36,.26,.1,z,1,-3.12,"#fff1d6",3),st(.26,.34,.1,z*1.1,1.05,3.08,"#ff2413",1.7)]),st(2.3,.22,.2,0,.55,-3.1,"#1b1b1c"),st(2.3,.22,.2,0,.55,3.05,"#1b1b1c"),...Ee(-1.95,1.95,2.5,.42)]),S=$t([K([[-2.2,.38],[-2.28,.8],[-1.35,1],[1.6,1.02],[2.2,.95],[2.24,.4]],1.86,.14,"#c4c8ca"),K([[-1.15,1.02],[-.45,1.52],[.85,1.54],[1.55,1.04]],1.6,.1,"#c4c8ca"),K([[-.92,1.1],[-.36,1.48],[.78,1.5],[1.28,1.1]],1.84,.02,"#06080a"),K([[-1.26,1.08],[-.56,1.56],[-.46,1.56],[-1.12,1.08]],1.44,0,"#06080a"),K([[1.62,1.1],[.94,1.58],[.84,1.58],[1.46,1.1]],1.44,0,"#06080a"),...[-.68,.68].flatMap(z=>[st(.4,.16,.1,z,.82,-2.38,"#fff1d6",3),st(.4,.15,.1,z,.86,2.34,"#ff2413",1.7)]),...Ee(-1.42,1.38,1.96,.34)]),w=[],B=e?110:230;for(let z=0;z<B;z++){let pe=z%5<2,be=en()<.5?1:-1,fe=Pt(11,21);if(z%6===0)w.push({bus:pe,ax:"z",c:41+be*3.4,a:-580,b:580,dir:be,v:fe,p:Pt(-580,580),br:1});else if(en()<.5){let oe=en()<.5?-1:1,Pe=Math.floor(Pt(0,18));w.push({bus:pe,ax:"z",c:Nr(Pe)+31+be*3.4,a:oe>0?150:-580,b:oe>0?580:-150,dir:be,v:fe,p:Pt(0,400)*oe+oe*160})}else{let oe=en()<.5?-1:1,Pe=Math.floor(Pt(0,6));w.push({bus:pe,ax:"x",c:oe*(214+62*Pe)+be*3.4,a:-585,b:585,dir:be,v:fe,p:Pt(-580,580)})}}let U=w.filter(z=>z.bus).length,b=new Hn(Ae,_,U),A=new Hn(S,_,B-U);[b,A].forEach(z=>z.layers.enable(3)),b.frustumCulled=A.frustumCulled=!1,t.add(b,A);let O=$t([Ke(new xt(1,10,6,0,6.283,1.57,1.57),"#7a3f22",si(0,1,0,1.5,1.2,6)),st(.15,2,.15,0,2,2,"#4b2b18"),Ke(new xt(.4,8,6),"#ffb84d",si(0,3.1,2),3.2)]),D=Array.from({length:16},()=>({x:Pt(-560,560),z:Pt(-105,105),a:en()*6,v:Pt(1,3)})),Q=new Hn(O,M,D.length);Q.frustumCulled=!1,t.add(Q);let W=wm(Im,e),q=new Set,_e=0;Nt.tMap.value=W.tex;let we=new Bt;return{root:t,dome:n,pm:_,water:r,map:W,blds:a,setB:ge,setBoard:re,solidCount:o.length,update(z,pe){if(Nt.uTime.value+=z,n.position.copy(pe.position),q.size&&(_e-=z)<0){_e=.14;for(let oe of q)W.redo(oe);q.clear()}let be=0,fe=0;for(let oe of w){oe.p+=oe.v*oe.dir*z,oe.p>oe.b&&(oe.p=oe.a),oe.p<oe.a&&(oe.p=oe.b);let Pe=oe.br&&Math.abs(oe.p)<176?14*Math.min(1,(176-Math.abs(oe.p))/40):0;oe.ax==="z"?(we.position.set(oe.c,Pe,oe.p),we.rotation.set(0,oe.dir>0?Math.PI:0,0)):(we.position.set(oe.p,0,oe.c),we.rotation.set(0,oe.dir>0?-Math.PI/2:Math.PI/2,0)),we.updateMatrix(),oe.bus?b.setMatrixAt(be++,we.matrix):A.setMatrixAt(fe++,we.matrix)}b.instanceMatrix.needsUpdate=A.instanceMatrix.needsUpdate=!0,D.forEach((oe,Pe)=>{oe.x+=Math.sin(oe.a)*oe.v*z,Math.abs(oe.x)>580&&(oe.a=-oe.a),we.position.set(oe.x,-1.1+Math.sin(Nt.uTime.value+Pe)*.15,oe.z),we.rotation.set(0,Math.sin(oe.a)>0?1.57:-1.57,Math.sin(Nt.uTime.value*.8+Pe)*.05),we.updateMatrix(),Q.setMatrixAt(Pe,we.matrix)}),Q.instanceMatrix.needsUpdate=!0}}}function Ey(i,e,t){let n=[];n.push(st(17,1.6,272,41,13,0,"#6d6a66"),st(.5,1.1,272,41-8.3,14.3,0,"#c9b89f"),st(.5,1.1,272,41+8.3,14.3,0,"#c9b89f"));for(let o of[-1,1]){n.push(Ke(Kc,"#6d6a66",si(41,6.3,o*155.5,17,1.6,42,o*.335)));for(let l=40;l<140;l+=30)n.push(st(11,14,3,41,5,o*(l+18),"#59564f"));let c=o*58;for(let l of[-1,1])n.push(Ke(Kc,"#e9e2d6",si(41+l*5,44,c,2.2,92,3,0,0,l*.095)));n.push(st(19,2.4,3.4,41,24,c,"#e9e2d6"),st(3.4,10,3.4,41,92,c,"#19c37d",1.6)),t.push(41,99,c)}for(let o=-130;o<=130;o+=13)for(let c of[-1,1])n.push(st(.2,5,.2,41+c*7.6,16,o,"#8a8f92"),st(1.1,.3,.5,41+c*7.2,18.5,o,"#ffc27a",3));i.add(new Ne($t(n),e)),tn(41,0,17,300,14.6);for(let o of[-1,1])tn(41,o*58,12,5,98);let s=[];for(let o of[-1,1])for(let c of[-1,1])for(let l=1;l<=11;l++)for(let h of[-1,1]){let u=o*58+h*l*5.6;s.push(41+c*1.2,91-l*1.6,o*58,41+c*8,14,u)}let a=new lt;a.setAttribute("position",new Ue(s,3)),i.add(new ao(a,new ea({color:"#ffe2bd",transparent:!0,opacity:.55})))}function Ay(i,e){let t=Object.fromEntries(Aa.map(l=>[l.id,l])),n=[],r=(l,h)=>h((...u)=>n.push(st(u[0],u[1],u[2],l.x+u[3],u[4],l.z+u[5],u[6],u[7],u[8])),(u,d,p,g,v,m,y,x,f)=>n.push(Sa(u,d,p,l.x+g,v,l.z+m,y,x,f))),s=(l,h,u,d,p,g,v,m,y,x=0)=>{let f=new Ne(new ri(u,d),Lm(Dd(h,m,y,1024,Math.round(1024*d/u))));f.position.set(l.x+p,g,l.z+v),f.rotation.y=x,i.add(f)},a=(l,h,u,d,p,g,v,m)=>[[0,1,0],[0,-1,Math.PI],[1,0,Math.PI/2],[-1,0,-Math.PI/2]].forEach(([y,x,f])=>s(l,h,u,d,y*g,p,x*g,v,m,f)),o=t.phishing;r(o,(l,h)=>{l(44,10,44,0,5,0,"#d8c7a4");for(let u=0;u<5;u++){let d=32-u*4,p=30;l(d,p,d,0,10+u*30+15,0,u%2?"#1d5a50":"#174a43");for(let g of[-1,1])for(let v of[-1,-.33,.33,1])l(.9,p,.5,v*d*.46,25+u*30,g*d/2,"#d9a441",1),l(.5,p,.9,g*d/2,25+u*30,v*d*.46,"#d9a441",1);tn(o.x,o.z,d+1,d+1,40+u*30)}h(0,9,14,0,167,0,"#d9a441",1,4)}),tn(o.x,o.z,44,44,10),a(o,["Lagoon Bank"],26,6,32,17,"#06130f","#ffcf6b"),o=t.ransomware,r(o,l=>{l(44,22,18,0,11,-10,"#e9efec"),l(18,44,18,0,22,8,"#f6f7f4"),l(44,1.2,18.4,0,14,-10,"#19c37d",1.3);for(let h=6;h<42;h+=5)l(18.3,2,18.3,0,h,8,"#2b3a40",1);for(let h=-20;h<=20;h+=5)l(2.6,2.6,18.3,h,8,-10,"#2b3a40",1);for(let h of[-1,1])l(3,10,.5,0,49,8+h*5,"#19c37d",2),l(10,3,.5,0,49,8+h*5,"#19c37d",2)}),tn(o.x,o.z-10,44,18,22),tn(o.x,o.z+8,18,18,44),s(o,["Harbour Hospital"],34,5,0,19,-19.6,"#0a3d2c","#ffffff",Math.PI),s(o,["Harbour Hospital"],17,3.4,0,41,17.4,"#0a3d2c","#ffffff"),o=t.ddos,r(o,(l,h)=>{l(36,12,36,0,6,0,"#cfc7ba"),l(36.4,2,36.4,0,8,0,"#5f8a86",1);for(let u=0;u<9;u++){let d=12+u*12,p=7-u*.62;for(let g of[-1,1])for(let v of[-1,1])l(1,12.4,1,g*p,d+6,v*p,u%2?"#f4f1ea":"#ff5a43");l(p*2,.6,.6,0,d+12,p,"#e8e3da"),l(p*2,.6,.6,0,d+12,-p,"#e8e3da"),l(.6,.6,p*2,p,d+12,0,"#e8e3da"),l(.6,.6,p*2,-p,d+12,0,"#e8e3da")}h(6,6,3,0,98,0,"#f4f1ea",1,16),h(6.2,6.2,.7,0,98,0,"#5ff0d0",2,16)}),tn(o.x,o.z,36,36,12),tn(o.x,o.z,11,11,121),a(o,["Skyline Telecoms"],28,4.6,14.6,17,"#0d6e63","#ffffff");for(let[l,h]of[[70,.6],[84,2.6],[58,4.4]]){let u=new Ne(Ke(new xt(4.4,16,8,0,6.283,0,1.1),"#f2efe8",si(0,0,0,1,.6,1,Math.PI/2*1.02)),e);u.position.set(o.x+Math.sin(h)*6,l,o.z+Math.cos(h)*6),u.rotation.y=h+Math.PI,i.add(u)}o=t.passwords,r(o,l=>{l(44,13,12,0,6.5,-15,"#f2b84b"),l(12,13,30,-16,6.5,6,"#e8a63a"),l(46,1.4,14,0,13.6,-15,"#8a3324"),l(14,1.4,32,-16,13.6,6,"#8a3324");for(let h=-19;h<=19;h+=5.4)for(let u of[4,9.5])l(3,2.4,12.4,h,u,-15,"#24323a",1);for(let h=-3;h<=18;h+=5.2)for(let u of[4,9.5])l(12.4,2.4,3,-16,u,h,"#24323a",1);l(24,.3,26,8,.3,6,"#3f8248"),l(9,21,9,8,10.5,-15,"#f7d48a"),l(.3,14,.3,8,27,-15,"#ffffff")}),tn(o.x,o.z-15,46,14,14),tn(o.x-16,o.z+6,14,32,14),tn(o.x+8,o.z-15,9,9,21),s(o,["Bright Star School"],24,3.8,8,18,-8.5-1.8,"#0a3d2c","#ffffff"),s(o,["Bright Star School"],30,4,0,11,-21.7,"#0a3d2c","#ffffff",Math.PI),o=t.cloud,r(o,(l,h)=>{for(let u of[-12,12]){l(20,20,42,u,10,0,"#26343a");for(let d=3;d<19;d+=2.6)l(20.4,.5,42.4,u,d,0,d%2>1?"#5ff0d0":"#19c37d",1.7);for(let d=-15;d<=15;d+=10)h(3,3,3,u,21.5,d,"#aab2b3",1,14),h(2.4,2.4,.3,u,23.1,d,"#0d1416",1,14)}l(8,26,10,0,13,-14,"#e6e3dc")}),tn(o.x,o.z,44,42,23),tn(o.x,o.z-14,8,10,26),s(o,["City Data Centre"],30,5,0,14,-21.8,"#06130f","#5ff0d0",Math.PI),s(o,["City Data Centre"],30,5,0,14,21.8,"#06130f","#5ff0d0"),o=t.wifi;let c=["#ff6b57","#ffc53d","#19c37d","#f4f1ea","#1f8fa6","#e5518d"];r(o,(l,h)=>{for(let u=0;u<7;u++)for(let d=0;d<7;d++){let p=-20+u*6.7,g=-20+d*6.7;if(u===3)continue;let v=3.4+(u*7+d*3)%4*.35;h(.2,3.5,1.5,p,v+.7,g,c[(u*5+d*2)%6],1,8),l(.16,v,.16,p,v/2,g,"#e8e3da"),l(2.6,1.1,1.8,p,.6,g,c[(u+d*3)%6]),(u+d)%2&&l(.5,.5,.5,p+1.4,v,g,"#ffc27a",3.2)}for(let u of[-1,1])l(1,15,1,u*11,7.5,-23,"#8a3324");l(1.2,18,1.2,0,9,0,"#4b4a4c")}),tn(o.x,o.z,46,46,5),s(o,["Sunrise Market"],24,6,0,13,-23.4,"#ff6b57","#ffffff",Math.PI),s(o,["Sunrise Market"],24,6,0,13,-22.6,"#ff6b57","#ffffff"),i.add(new Ne($t(n),e))}var tt=(i,e)=>i+Math.random()*(e-i),Xn=i=>i[Math.floor(Math.random()*i.length)],Br=(i,e,t)=>Math.min(t,Math.max(e,i)),mn=(i,e,t,n=0,r=0,s=0,a=1,o=1,c=1)=>new ze().compose(new T(i,e,t),new on().setFromEuler(new pn(n,r,s)),new T(a,o,c)),Cy=["Tunde","Amaka","Musa","Bisi","Chidi","Zainab","Emeka","Halima","Kemi","Ibrahim","Ngozi","Sade","Femi","Ada","Yusuf","Bola","Efe","Simi","Uche","Ronke"],Ry=["Padi! My children love you.","I turned on two-step sign-in today.","Those red bots are everywhere. Be careful!","I updated my phone this morning.","Someone called for my code. I said no!","Did you see that building fall? Wow.","My password is long now. I will not tell you.","I back up my photos every week.","Can you teach me to fly?","I lock my laptop when I stand up.","Free Wi-Fi with no name I know? No, thank you.","You walk too? I thought you only fly."],Iy=["#6b4128","#7d4e30","#8f5c3a","#54321f","#a26d47"],Dm=["#ff6b57","#ffc53d","#19c37d","#f4f1ea","#1f8fa6","#e5518d","#5b6ee0","#f08a2e","#2d4fb0","#9a4fd0"],Py=["#1f2a44","#3a2f2a","#26343a","#4a3a6a","#ece4d4"];function Nm({scene:i,city:e,fx:t,sfx:n,small:r,shoot:s,onKill:a,onSmash:o}){let c=new Bt,l=new ke,h=new T,u=r?180:420,d=Array.from({length:u},()=>({l:0})),p=new Hn(new Ln(1,1,1),ba(new Vn({roughness:.95}),Ea,{edge:.15,wear:.6}),u),g=0;p.frustumCulled=!1,i.add(p),c.scale.setScalar(0),c.updateMatrix();for(let N=0;N<u;N++)p.setMatrixAt(N,c.matrix),p.setColorAt(N,l.set("#8a6a52"));function v(N,ee,Y,ie,ae,se,Ce,Te,L=14){let Be=g;g=(g+1)%u,Object.assign(d[Be],{x:N,y:ee,z:Y,vx:ie,vy:ae,vz:se,s:Ce,sy:Ce*tt(.4,.9),sz:Ce*tt(.6,1.2),a:tt(0,6),b:tt(0,6),w:tt(-7,7),l:L,rest:!1}),p.setColorAt(Be,l.set(Te)),p.instanceColor.needsUpdate=!0}let m=r?90:190,y=new Float32Array(m*3),x=new Float32Array(m*2),f=Array.from({length:m},()=>({l:0})),_=new lt,M=0;_.setAttribute("position",new Et(y,3)),_.setAttribute("d",new Et(x,2));let E=new ar(_,new gt({transparent:!0,depthWrite:!1,vertexShader:"attribute vec2 d;varying float a;void main(){a=d.x;vec4 p=viewMatrix*vec4(position,1.);gl_PointSize=a<=0.?0.:min(420.,d.y*620./-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:`varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(.34,.28,.24),vec3(1.05,.84,.64),1.-gl_PointCoord.y),smoothstep(.5,.08,r)*a*.5);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));E.frustumCulled=!1,i.add(E);let R=(N,ee,Y,ie,ae=0,se=3,Ce=0,Te=2.6)=>{let L=f[M];y.set([N,ee,Y],M*3),Object.assign(L,{l:Te,m:Te,s:ie,vx:ae,vy:se,vz:Ce}),M=(M+1)%m},k=new Set,P=["#8c7a68","#5f6f74","#a89a88","#7a4433","#4f6a66"];function G(N,ee,Y){if(!N||N.state!=="up")return!1;if(N.max||=Br(3+N.h*N.w/230,4,14),N.dmg=(N.dmg||0)+ee,N.hurt=Math.min(1,N.dmg/N.max),e.setB(N,0),Y){for(let ie=0;ie<3;ie++)v(Y.x,Y.y,Y.z,tt(-14,14),tt(2,16),tt(-14,14),tt(.4,1.1),Xn(P),5);R(Y.x,Y.y,Y.z,5,0,2,0,1)}return N.dmg<N.max?!1:(N.state="fall",N.t=0,N.ax=tt(-.2,.2),N.az=tt(-.2,.2),N.c=Xn(P),N.sol.forEach(ie=>ie.off=!0),k.add(N),n.play("crash"),O(N.x,N.z,75),o(N),!0)}let H=(N,ee)=>e.blds.filter(Y=>Y.state==="up"&&N.y<Y.h+ee&&Math.abs(N.x-Y.x)<Y.w/2+ee&&Math.abs(N.z-Y.z)<Y.d/2+ee);function F(N,ee){for(let Y of k)if(Y.t+=N,Y.state==="fall"){let ie=.9+Y.h/75,ae=Math.min(1,(Y.t/ie)**1.7);e.setB(Y,ae,Y.ax,Y.az);let se=Math.max(2,Y.h*(1-ae)),Ce=()=>Math.random()<.5?[tt(-.5,.5)*Y.w,Xn([-.5,.5])*Y.d]:[Xn([-.5,.5])*Y.w,tt(-.5,.5)*Y.d],Te=Math.min(5,N*(30+Y.w*Y.h*.035));for(let L=0;L<Te;L++)if(Math.random()<Te-L){let[Be,pt]=Ce();v(Y.x+Be,tt(1,se),Y.z+pt,Be*tt(.3,1),tt(0,15),pt*tt(.3,1),tt(1,3.4),Math.random()<.2?"#c9d6d8":Y.c,tt(9,24))}for(let L=0;L<2;L++){let[Be,pt]=Ce();R(Y.x+Be*1.1,tt(1,Math.min(14,se)),Y.z+pt*1.1,tt(13,24),Be*.9,tt(2,7),pt*.9,tt(2,3.6))}ae>=1&&(Y.state="gone",Y.t=0)}else if(Y.state==="gone")Y.t>40&&(Math.abs(ee.x-Y.x)>Y.w/2+12||Math.abs(ee.z-Y.z)>Y.d/2+12)&&(Y.state="rise",Y.t=0,Y.hurt=Y.dmg=0,t.ring(h.set(Y.x,1,Y.z),"#19c37d",Math.max(Y.w,Y.d),!0));else{let ie=Math.max(0,1-Y.t/2.4);e.setB(Y,ie*ie),Math.random()<.5&&t.spark(Y.x+tt(-.5,.5)*Y.w,tt(0,4),Y.z+Xn([-.52,.52])*Y.d,0,tt(6,16),0,"#3dffb0",.8,1),Math.abs(ee.x-Y.x)<Y.w/2+3&&Math.abs(ee.z-Y.z)<Y.d/2+3&&ee.y<Y.h?(Y.state="gone",Y.t=20,Y.hurt=Y.dmg=0,e.setB(Y,1)):ie||(Y.state="up",Y.sol.forEach(se=>se.off=!1),k.delete(Y))}}function $(){for(let N of k)N.state="up",N.hurt=N.dmg=0,N.sol.forEach(ee=>ee.off=!1),e.setB(N,0);k.clear();for(let N of e.blds)N.dmg&&(N.hurt=N.dmg=0,e.setB(N,0))}let V=r?34:64,X=(N,ee=12,Y=9)=>new xt(N,ee,Y),j=(N,ee)=>new Pi(N,ee,3,9),ce=ba(new Vn({vertexColors:!0,roughness:.72}),Ea,{edge:.28,thin:.1}),te=N=>{let ee=new Hn(N,ce,V);ee.frustumCulled=!1,ee.layers.enable(3),i.add(ee);for(let Y=0;Y<V;Y++)ee.setColorAt(Y,l.set("#fff"));return ee},Me=te($t([Ke(X(.37),"#ffffff",mn(0,2.5,0)),Ke(X(.385),"#1a1210",mn(0,2.6,.07,0,0,0,1,.86,.98)),...[-1,1].map(N=>Ke(X(.052,6,5),"#0b0806",mn(N*.14,2.52,-.355))),Ke(new Zt(.12,.14,.3,8),"#e8e8e8",mn(0,2.12,0))])),re=te($t([Ke(j(.36,.62),"#ffffff",mn(0,1.48,0,0,0,0,1.12,1,.78)),Ke(new Zt(.36,.47,.55,10),"#e2e2e2",mn(0,1.02,0,0,0,0,1,1,.8))])),he=()=>te($t([Ke(j(.15,.62),"#ffffff",mn(0,-.42,0)),st(.26,.16,.46,0,-.9,-.07,"#15110f")])),ue=()=>te($t([Ke(j(.115,.5),"#ffffff",mn(0,-.32,0))])),J=he(),ge=he(),K=ue(),Ee=ue(),Ae=te($t([Ke(new Ot(.3,.16,8,14),"#ffffff",mn(0,2.78,.04,1.3)),Ke(X(.27,9,7),"#d8d8d8",mn(.12,2.95,.1))])),S=new yt({color:"#ffc53d",fog:!1});S.color.multiplyScalar(1.5);let w=new Hn($t([Ke(new Ot(.42,.13,8,16,4.1),"#fff",mn(0,1.05,0,0,0,-1.05)),Ke(new Zt(.13,.13,.5,8),"#fff",mn(.02,.42,0)),Ke(X(.17),"#fff",mn(0,-.1,0))]),S,V);w.frustumCulled=!1,i.add(w);let B=Array.from({length:V},(N,ee)=>({i:ee,x:1e4,z:0,name:Cy[ee%20],v:tt(2.2,3.4),ph:tt(0,6),gele:Math.random()<.38,ask:!1,flee:0,say:0}));B.forEach(N=>{Me.setColorAt(N.i,l.set(Xn(Iy))),re.setColorAt(N.i,l.set(N.c=Xn(Dm)));for(let Y of[K,Ee])Y.setColorAt(N.i,l.set(N.c).multiplyScalar(.86));let ee=Xn(Py);J.setColorAt(N.i,l.set(ee)),ge.setColorAt(N.i,l.set(ee)),Ae.setColorAt(N.i,l.set(Xn(Dm)))});let U=23.7,b=2*U;function A(N,ee){let Y=ee.z>=0?1:-1,ie=r?1.4:2,ae=Br(Math.round((ee.x+558)/62+tt(-ie,ie)),0,18),se=Br(Math.round((Math.abs(ee.z)-183)/62+tt(-ie,ie)),0,6);N.cx=-558+62*ae,N.cz=Y*(183+62*se),N.p=tt(0,4*b),N.d=Xn([-1,1]),N.flee=0,N.say=0,N.done=!1,N.topic=N.q=null,N.adv=Math.random()<.55,N.ask=D&&B.filter(Ce=>Ce!==N&&Ce.ask).length<9}function O(N,ee,Y){for(let ie of B)Math.hypot(ie.x-N,ie.z-ee)<Y&&(ie.flee=tt(3,6),Math.random()<.5&&(ie.d*=-1))}let D=!1,Q=!1,W=!1,q=0;function _e(N,ee,Y){q-=N;let ie=(ae,se,Ce,Te,L,Be,pt,vt=0)=>{c.position.set(Ce,Te,L),c.rotation.set(Be,pt,vt,"YXZ"),c.updateMatrix(),ae.setMatrixAt(se,c.matrix)};c.scale.setScalar(1);for(let ae of B){(ae.x>9e3||Math.hypot(ae.x-ee.x,ae.z-ee.z)>(r?150:200))&&A(ae,ee);let se=Math.hypot(ae.x-ee.x,ae.z-ee.z),Ce=se<11&&ee.y<9&&ae.flee<=0;ae.flee-=N,ae.say-=N,q<=0&&fe.some(_r=>Math.abs(_r.g.position.x-ae.x)+Math.abs(_r.g.position.z-ae.z)<20)&&(ae.flee=Math.max(ae.flee,2));let Te=Ce||ae.ask&&ae.flee<=0?0:ae.v*(ae.flee>0?3.1:1);ae.p=(ae.p+Te*ae.d*N+4*b)%(4*b);let L=Math.floor(ae.p/b),Be=ae.p-L*b-U,[pt,vt,Pn]=[[Be,-U,-Math.PI/2],[U,Be,Math.PI],[-Be,U,Math.PI/2],[-U,-Be,0]][L];ae.x=ae.cx+pt,ae.z=ae.cz+vt;let Tn=ae.d>0?Pn:Pn+Math.PI;Te===0&&(Tn=se<40?Math.atan2(ae.x-ee.x,ae.z-ee.z):Pn),ae.r=ae.r===void 0?Tn:ae.r+Math.atan2(Math.sin(Tn-ae.r),Math.cos(Tn-ae.r))*Math.min(1,N*8),ae.ph+=N*Te*2.6;let yn=Te?Math.sin(ae.ph)*.75:0,Xi=Math.abs(yn)*.1+(ae.say>0?Math.abs(Math.sin(Y*9))*.12:0),ji=Math.cos(ae.r),Kn=Math.sin(ae.r),En=ae.i,hn=(_r,Ua,Ko,Cs,Jo=0)=>ie(_r,En,ae.x+Ua*ji,Xi+Ko,ae.z-Ua*Kn,Cs,ae.r,Jo);hn(Me,0,0,0),hn(re,0,0,0),hn(J,-.19,.98,yn),hn(ge,.19,.98,-yn);let Si=Ce||ae.ask&&se<60;hn(K,-.46,1.86,ae.flee>0?2.8+yn*.3:-yn,-.12),hn(Ee,.46,1.86,ae.flee>0?2.8-yn*.3:Si?0:yn,Si&&ae.flee<=0?2.6+Math.sin(Y*9+En)*.35:.12),ae.gele?hn(Ae,0,0,0):ie(Ae,En,0,-99,0,0,0),ae.ask?(c.scale.setScalar(Br(se/45,1,3)),ie(w,En,ae.x,3.8+Math.sin(Y*3+En)*.2,ae.z,0,Math.atan2(ee.x-ae.x,ee.z-ae.z)),c.scale.setScalar(1)):ie(w,En,0,-99,0,0,0)}for(let ae of[Me,re,J,ge,K,Ee,Ae,w])ae.instanceMatrix.needsUpdate=!0}function we(N){let ee=null,Y=11;if(N.y>12)return null;for(let ie of B){if(ie.flee>0)continue;let ae=Math.hypot(ie.x-N.x,ie.z-N.z)-(ie.ask?3:0);ae<Y&&(Y=ae,ee=ie)}return ee}let z=N=>{let ee=N?"#4a2a08":"#3b0d1c",Y=N?"#ffb02e":"#ff2f4f",ie=[st(2.6,2.2,1.9,0,3.7,0,ee),st(2.9,.5,2.1,0,4.7,0,"#180a10"),st(1.7,1.25,1.5,0,5.6,0,"#240811"),st(1.35,.3,.12,0,5.7,-.8,Y,3.2),st(.1,1.1,.1,.5,6.7,.2,"#888888"),Ke(new xt(.17,8,6),Y,mn(.5,7.3,.2),3),st(1,.16,.1,0,4.1,-1,Y,2.4),st(1,.16,.1,0,3.7,-1,Y,2.4),st(1.5,.5,1.1,0,2.45,0,"#180a10")];for(let ae of[-1,1])ie.push(st(.75,1,1,ae*1.75,4.2,0,ee),Ke(new Zt(.34,.42,2.3,10),"#5a5358",mn(ae*1.75,3.5,-.9,Math.PI/2)),Ke(new Zt(.24,.24,.1,10),Y,mn(ae*1.75,3.5,-2.08,Math.PI/2),3));if(N)for(let ae of[-1,1])ie.push(Ke(new vi(.35,1.5,8),Y,mn(ae*.9,6.6,0,0,0,-ae*.4),1.4));return $t(ie)},pe=$t([st(.7,1.3,.8,0,-.6,0,"#5a5358"),st(.85,1.2,.95,0,-1.65,0,"#240811"),st(1,.35,1.5,0,-2.25,-.15,"#180a10")]),be={},fe=[],oe=2;function Pe(N,ee){let Y=N.z>=0?1:-1,ie,ae,se=0;do ie=Br(Math.round((N.x+527)/62+tt(-2.4,2.4)),0,17)*62-527,ae=Y*(214+62*Br(Math.round((Math.abs(N.z)-214)/62+tt(-2.4,2.4)),0,5));while(Math.hypot(ie-N.x,ae-N.z)<55&&++se<12);let Ce=new wt,Te=new Ne(be[+ee]||=z(ee),e.pm),L=[-1,1].map(Be=>{let pt=new Ne(pe,e.pm);return pt.position.set(Be*.7,2.4,0),pt});Ce.add(Te,...L),[Te,...L].forEach(Be=>Be.layers.enable(3)),Ce.position.set(ie,0,ae),Ce.scale.setScalar(.01),i.add(Ce),fe.push({g:Ce,b:Te,l:L,heavy:ee,hp:ee?18:5,max:ee?18:5,s:ee?1.75:1,t:tt(1.5,3),ph:0,in:0,orb:Xn([-1,1]),kick:0,mid:new T(ie,4,ae),vx:0,vz:0,r:0}),t.ring(h.set(ie,.5,ae),"#ff3552",ee?16:9,!0)}function Ie(N,ee,Y){if(!fe.includes(N)||(N.hp-=N.ice>0?ee*2:ee,N.kick=1,Y&&t.burst(Y,"#ffb08a",9,13,.7),n.play("hit"),N.hp>0))return!1;let ie=N.mid;t.burst(ie,"#ff3552",50,26,1.2),t.burst(ie,"#ffc53d",26,18,1),t.ring(ie,"#ff6b57",N.heavy?26:12);for(let ae=0;ae<(N.heavy?16:8);ae++)v(ie.x,ie.y,ie.z,tt(-16,16),tt(6,22),tt(-16,16),tt(.4,1.1)*N.s,Xn(["#3b0d1c","#5a5358","#ff2f4f"]),7);return n.play("boom"),i.remove(N.g),fe.splice(fe.indexOf(N),1),a(N),!0}function de(N,ee,Y,ie){Q&&(oe-=N)<0&&(oe=Math.max(1.6,5-Y*.4),Math.abs(ee.z)>95&&fe.length<Math.min(r?6:9,2+Y)&&Pe(ee,Y>1&&!fe.some(ae=>ae.heavy)&&Math.random()<.3));for(let ae=fe.length-1;ae>=0;ae--){let se=fe[ae],Ce=se.g.position,Te=ee.x-Ce.x,L=ee.z-Ce.z,Be=Math.hypot(Te,L)||1;if(se.held)continue;if(se.ice>0){se.ice-=N,se.ice<=0&&se.cube&&(se.g.remove(se.cube),se.cube=null),se.t=1.2;continue}if(Be>260){if(W){let Kn=se.heavy;i.remove(se.g),fe.splice(ae,1),Pe(ee,Kn)}else i.remove(se.g),fe.splice(ae,1);continue}se.in=Math.min(1,se.in+N*2),se.kick=Math.max(0,se.kick-N*5);let pt=se.heavy?30:20,vt=se.heavy?6.5:11,Pn=Be>pt+6?1:Be<pt-6?-.7:0,Tn=Be<70?se.orb*.6:0;se.vx+=((Te/Be*Pn-L/Be*Tn)*vt-se.vx)*Math.min(1,N*3),se.vz+=((L/Be*Pn+Te/Be*Tn)*vt-se.vz)*Math.min(1,N*3),Ce.x=Br(Ce.x+se.vx*N,-xi.x+6,xi.x-6),Ce.z+=se.vz*N,Math.abs(Ce.z)<146&&(Ce.z=146*Math.sign(Ce.z||1)),Math.abs(Ce.z)>xi.z1-5&&(Ce.z=(xi.z1-5)*Math.sign(Ce.z)),h.set(Ce.x,2,Ce.z),Jc(h,2*se.s,1)&&(se.stuck=(se.stuck||0)+N,se.stuck>.8&&(se.orb*=-1,se.stuck=0),se.vx+=-L/Be*se.orb*40*N,se.vz+=Te/Be*se.orb*40*N),Ce.x=h.x,Ce.z=h.z;let yn=Math.atan2(-Te,-L);se.r+=Math.atan2(Math.sin(yn-se.r),Math.cos(yn-se.r))*Math.min(1,N*5),se.g.rotation.y=se.r;let Xi=Math.hypot(se.vx,se.vz);se.ph+=N*Xi*.8/se.s;let ji=Math.sin(se.ph)*Math.min(1,Xi/5)*.6;if(se.l[0].rotation.x=ji,se.l[1].rotation.x=-ji,se.b.position.y=Math.abs(ji)*.25,se.b.rotation.x=se.kick*.22,se.g.scale.setScalar(se.s*se.in*(1+se.kick*.06)),se.mid.set(Ce.x,4.2*se.s,Ce.z),se.t-=N,se.t<0&&Be<95&&ie){let Kn=!0;for(let En=1;En<8&&Kn;En++){let hn=En/8;Kn=!Fr(Ce.x+Te*hn,se.mid.y+(ee.y-se.mid.y)*hn,Ce.z+L*hn)}if(se.t=Kn?tt(1.7,3.2):.5,Kn)for(let En of se.heavy?[-.14,0,.14]:[0]){let hn=new T(Ce.x-Math.sin(se.r)*2.4*se.s,3.6*se.s,Ce.z-Math.cos(se.r)*2.4*se.s);s(hn,h.subVectors(ee,hn).normalize().applyAxisAngle(c.up,En).clone(),se.heavy?38:32,se.heavy?1.3:1)}}}}return{ppl:B,bots:fe,hurt:G,near:H,scare:O,hitBot:Ie,spawnBot:Pe,closest:we,chunk:v,puff:R,chat:()=>Xn(Ry),clearBots(){for(;fe.length;)i.remove(fe.pop().g);oe=3},pull(N,ee){for(let Y of d){if(Y.l<=0)continue;let ie=N.x-Y.x,ae=N.y-Y.y,se=N.z-Y.z,Ce=Math.hypot(ie,ae,se);if(Ce>60||Ce<1)continue;Y.rest=!1;let Te=260*ee/Ce;Y.vx+=ie*Te,Y.vy+=ae*Te+42*ee,Y.vz+=se*Te,Ce<5&&(Y.l=Math.min(Y.l,.15))}},reset(N,ee=N,Y=!1){D=N,Q=ee,W=Y,this.clearBots(),$();for(let ie of B)ie.x=1e4,ie.ask=!1;for(let ie of d)ie.l=Math.min(ie.l,.1)},update(N,ee,Y,ie,ae){F(N,ee),_e(N,ee,Y),de(N,ee,ie,ae);let se=!1;for(let Ce=0;Ce<u;Ce++){let Te=d[Ce];if(Te.l<=0)continue;if(se=!0,Te.l-=N,!Te.rest){Te.vy-=42*N,Te.x+=Te.vx*N,Te.y+=Te.vy*N,Te.z+=Te.vz*N,Te.a+=Te.w*N,Te.b+=Te.w*.7*N;let Be=Math.abs(Te.z)>xi.z0?Te.sy*.4:-4;Te.y<Be&&(Te.y=Be,Te.vy>-7&&(Te.rest=!0,Te.a=0),Te.vy*=-.32,Te.vx*=.55,Te.vz*=.55,Te.w*=.5)}let L=Br(Te.l*1.5,0,1);c.position.set(Te.x,Te.y,Te.z),c.rotation.set(Te.a,Te.b,0),c.scale.set(Te.s*L,Te.sy*L,Te.sz*L),c.updateMatrix(),p.setMatrixAt(Ce,c.matrix)}se&&(p.instanceMatrix.needsUpdate=!0),c.scale.setScalar(1);for(let Ce=0;Ce<m;Ce++){let Te=f[Ce];if(Te.l<=0){x[Ce*2]=0;continue}Te.l-=N;let L=1-Te.l/Te.m,Be=Math.exp(-N*1.3);Te.vx*=Be,Te.vz*=Be,y[Ce*3]+=Te.vx*N,y[Ce*3+1]+=Te.vy*N,y[Ce*3+2]+=Te.vz*N,x[Ce*2]=Math.min(1,L*8)*(1-L),x[Ce*2+1]=Te.s*(.6+L)}_.attributes.position.needsUpdate=_.attributes.d.needsUpdate=!0}}}function Ly(){let i=document.createElement("canvas");i.width=256,i.height=384;let e=i.getContext("2d");e.fillStyle="#16225c",e.fillRect(0,0,256,384),e.strokeStyle=e.fillStyle="#aebbe0",e.lineWidth=3;for(let n=0;n<6;n++)for(let r=0;r<4;r++){let s=r*64+32,a=n*64+32;if((r+n)%2)for(let o=6;o<30;o+=7)e.beginPath(),e.arc(s,a,o,0,7),e.stroke();else{for(let o=0;o<8;o++)e.beginPath(),e.ellipse(s+Math.cos(o*.785)*15,a+Math.sin(o*.785)*15,9,3.4,o*.785,0,7),e.fill();e.beginPath(),e.arc(s,a,4,0,7),e.fill()}}e.fillStyle="#ffc53d",e.fillRect(0,0,9,384),e.fillRect(247,0,9,384),e.fillRect(0,368,256,16);for(let n=0;n<9e3;n++){e.fillStyle=n%2?"rgba(8,12,40,.16)":"rgba(190,205,255,.07)";let r=Math.random()*256,s=Math.random()*384;n%3?e.fillRect(r,s,14,1):e.fillRect(r,s,1,14)}let t=new is(i);return t.colorSpace=dn,t.anisotropy=8,t}function Um(i){let e=new wt,t=new wt,n=new wt;e.add(t),t.add(n),i.add(e);let r=(he,ue={})=>ba(new xo({color:he,roughness:.38,metalness:.1,clearcoat:.7,clearcoatRoughness:.16,...ue}),Ea,{edge:.55,wear:.5}),s=r("#dfe2dc"),a=r("#0f9a5f",{roughness:.34}),o=r("#0b1613",{roughness:.22,metalness:.5}),c=r("#d99a22",{metalness:.9,roughness:.28}),l=new yt({color:"#3dffb0"});l.color.multiplyScalar(2.1);let h=new yt({color:"#7dffd0",transparent:!0,opacity:.8,blending:bn,depthWrite:!1,fog:!1});h.color.multiplyScalar(1.8);let u=(he,ue,J,ge=0,K=0,Ee=0,Ae=0,S=0,w=0,B=[1,1,1])=>{let U=new Ne(ue,J);return U.position.set(ge,K,Ee),U.rotation.set(Ae,S,w),U.scale.set(...B),he.add(U),U},d=(he,ue)=>new Pi(he,ue,6,16),p=he=>new xt(he,24,18);u(n,d(.42,.5),s,0,.1,0,0,0,0,[1.12,1,.86]),u(n,p(.4),o,0,-.46,0,0,0,0,[1,.7,.85]),u(n,new Ot(.44,.055,10,32),a,0,-.22,0,Math.PI/2,0,0,[1.05,.86,1]),u(n,p(.17),l,0,.28,-.31,0,0,0,[1,1,.5]),u(n,new Ot(.19,.04,10,24),c,0,.28,-.36),u(n,new Ln(.5,.6,.24),o,0,.18,.4);for(let he of[-1,1])u(n,d(.13,.42),a,he*.27,.14,.46);let g=new wt;g.position.set(0,1.12,0),n.add(g),u(g,new Ot(.47,.14,18,44),s),u(g,p(.45),o,0,0,0,0,0,0,[1,1,.42]);let v=[-1,1].map(he=>u(g,p(.075),l,he*.16,.1,-.19,0,0,0,[1,1.35,.6]));u(g,new Ot(.2,.036,8,24,Math.PI),l,0,-.03,-.185,0,0,Math.PI),u(g,d(.095,.34),a,-.43,-.43,-.02,0,0,.8),u(g,d(.09,.2),o,0,-.6,0);for(let he of[-1,1])u(g,p(.12),a,he*.6,0,0,0,0,0,[.6,1,1]);u(g,new Zt(.022,.022,.26,8),o,0,.7,0),u(g,p(.065),l,0,.86,0);let m=(he,ue,J,ge,K,Ee)=>{let Ae=new wt;Ae.position.set(he,ue,0),n.add(Ae),u(Ae,p(K*1.5),a),u(Ae,d(K*.8,J),o,0,-J/2-K,0);let S=new wt;return S.position.y=-J-K*1.6,Ae.add(S),u(S,d(K*1.18,ge),s,0,-ge/2-K*.4,0),u(S,new Ot(K*1.2,.03,8,20),c,0,-ge-K*.3,0,Math.PI/2),Ee?u(S,p(K*1.35),a,0,-ge-K*1.8,0):u(S,d(K*1.35,.2),a,0,-ge-K*1.4,-.08,1.2),[Ae,S]},[y,x]=m(-.62,.5,.3,.3,.14,1),[f,_]=m(.62,.5,.3,.3,.14,1),[M,E]=m(-.24,-.62,.34,.38,.16),[R,k]=m(.24,-.62,.34,.38,.16),P=[E,k].map(he=>u(he,new vi(.17,1,14,1,!0).translate(0,-.5,0),h,0,-.72,0)),G=8,H=14,F=new ri(1,1,G,H),$=new Ne(F,ba(new Vn({map:Ly(),side:zt,roughness:.85}),Ea,{thin:.55,edge:.25}));n.add($),$.frustumCulled=!1,u(n,new Ot(.36,.1,10,28),c,0,.56,.04,Math.PI/2,0,0,[1.25,1,1]),e.traverse(he=>{he.isMesh&&he.material!==h&&he.layers.enable(3)});let V=0,X=2,j=0,ce=0,te=0,Me=0,re=0;return{root:e,body:n,head:g,muzzle:new T,fire(){ce=1},walk:-1,spin:0,barrel:0,dive:0,update(he,ue,J,ge,K){V+=he;let Ee=1-Math.exp(-he*6),Ae=Math.min(ue,1.6),S=this.walk;Me+=((S>=0?1:0)-Me)*Ee*1.4,re+=he*(4+Math.max(0,S)*9);let w=Math.sin(re)*Math.min(1,Math.max(0,S)*1.6)*Me;j+=((S>=0?Math.min(.28,S*.26):Ae>.12?Math.min(1.32,.35+Ae*1.1):0)-j)*Ee,n.rotation.x=-j+(Ae>.2?ge*.35:0),te+=(-J*Math.min(1,.35+Ae)*(S>=0?.12:.75)-te)*Ee,t.rotation.z=te+this.barrel,t.rotation.y=this.spin,t.rotation.x=this.dive*.5,g.rotation.x=j*.78,g.rotation.y=-J*.3,n.position.y=Math.sin(V*2.1)*.09*(1-Math.min(1,Ae))*(1-Me)+Math.abs(w)*.16,ce=Math.max(0,ce-he*4);let B=Math.min(1,Ae*1.2)*(1-Me),U=Math.sin(V*2.1)*.08,b=(W,q,_e)=>{W.rotation.x+=(q-W.rotation.x)*Ee*1.6,W.rotation.z+=(_e-W.rotation.z)*Ee*1.6},A=Math.max(ce,Ae>1.1?1:0);b(f,A*2.9+(1-A)*(B*-.25+U-w*.8),(1-A)*(.32-B*.14)),b(y,B*-.25-U+w*.8,-.32+B*.14),b(_,(1-A)*(.5-B*.4),0),b(x,.5-B*.4,0),b(M,(.12-B*.1+U)*(1-Me)+w*.85,-.05),b(R,(-.1+B*.1-U)*(1-Me)-w*.85,.05),b(E,(-.35+B*.3)*(1-Me)-Math.max(0,-w)*1.1,0),b(k,(-.12+B*.1)*(1-Me)-Math.max(0,w)*1.1,0),P.forEach((W,q)=>W.scale.set(1-Me*.96,(.45+Ae*1.7+Math.random()*.25+Math.max(0,ge)*.5)*(1-Me)+.02,1-Me*.96)),X-=he;let O=X<.1?.15:1.35;X<0&&(X=1.5+Math.random()*3.5),v.forEach(W=>W.scale.y=O);let D=F.attributes.position,Q=K?.3:1;for(let W=0,q=0;W<=H;W++)for(let _e=0;_e<=G;_e++,q++){let we=W/H,z=_e/G-.5,pe=.82+we*.75,be=we*we*Q;D.setXYZ(q,z*pe+Math.sin(V*2+we*3)*.1*we+J*we*.35,.6-we*2.05,.3+we*(.42-B*.1)+Math.cos(z*3)*.24-.1+Math.sin(V*(3+Ae*7)-we*6.5+z*3)*(.07+Ae*.13)*be*1.8+(Ae>.1?we*.12:0))}D.needsUpdate=!0,F.computeVertexNormals(),e.updateMatrixWorld(),this.muzzle.set(.5,.6,-1.4).applyMatrix4(e.matrixWorld)}}}function Fm(i){let t=new Float32Array(4200),n=new Float32Array(1400*3),r=new Float32Array(1400*2),s=new Float32Array(1400*3),a=new Float32Array(1400),o=new Float32Array(1400).fill(1),c=new Float32Array(1400),l=0,h=new lt;h.setAttribute("position",new Et(t,3)),h.setAttribute("col",new Et(n,3)),h.setAttribute("dat",new Et(r,2));let u=new ar(h,new gt({transparent:!0,depthWrite:!1,blending:bn,vertexShader:"attribute vec3 col;attribute vec2 dat;varying vec3 vC;varying float vA;void main(){vC=col;vA=dat.x;vec4 p=viewMatrix*vec4(position,1.);gl_PointSize=dat.x<=0.?0.:min(90.,dat.y*620./-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vC*vA*1.6,smoothstep(.5,0.,d)*vA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));u.frustumCulled=!1,i.add(u);let d=new ke,p=(v,m,y,x,f,_,M,E,R,k=1.5)=>{let P=l;l=(l+1)%1400,t.set([v,m,y],P*3),s.set([x,f,_],P*3),d.set(M),n.set([d.r,d.g,d.b],P*3),a[P]=o[P]=E,r[P*2+1]=R,c[P]=k},g=Array.from({length:8},()=>{let v=new Ne(new Ot(1,.035,8,64),new yt({transparent:!0,depthWrite:!1,blending:bn,fog:!1}));return v.visible=!1,i.add(v),{m:v,t:1,s:10}});return{spark:p,burst(v,m,y=40,x=22,f=1){for(let _=0;_<y;_++){let M=Math.random()*6.283,E=Math.acos(2*Math.random()-1),R=x*(.25+Math.random());p(v.x,v.y,v.z,Math.sin(E)*Math.cos(M)*R,Math.cos(E)*R,Math.sin(E)*Math.sin(M)*R,m,.5+Math.random()*.8,f*(.4+Math.random()*.9),2.4)}},ring(v,m,y=16,x=!1){let f=g.reduce((_,M)=>M.t>_.t?M:_);f.t=0,f.s=y,f.flat=x,f.m.material.color.set(m).multiplyScalar(2),f.m.position.copy(v),f.m.visible=!0},update(v,m){for(let y=0;y<1400;y++){if(a[y]<=0){r[y*2]=0;continue}a[y]-=v;let x=Math.exp(-c[y]*v);for(let f=0;f<3;f++)s[y*3+f]*=x,t[y*3+f]+=s[y*3+f]*v;r[y*2]=Math.max(0,a[y]/o[y])}h.attributes.position.needsUpdate=h.attributes.col.needsUpdate=h.attributes.dat.needsUpdate=!0;for(let y of g)y.t<1&&(y.t+=v*1.5,y.m.scale.setScalar(y.s*(1-(1-y.t)**3)+.1),y.m.material.opacity=Math.max(0,1-y.t),y.flat?y.m.rotation.set(Math.PI/2,0,0):y.m.quaternion.copy(m.quaternion),y.t>=1&&(y.m.visible=!1))}}}var Fi=(i,e,t,n=0,r=0,s=0,a=1)=>new ze().compose(new T(i,e,t),new on().setFromEuler(new pn(n,r,s)),typeof a=="number"?new T(a,a,a):a),Or=(i,e,t)=>new T(i,e,t);function ky(){let i=[Ke(new xt(1.25,18,12),"#3b0d1c",Fi(0,0,.3,0,0,0,Or(1,.72,1.25))),Ke(new xt(.75,14,10),"#240811",Fi(0,-.05,-1.25)),st(.1,.5,2.6,0,.72,.3,"#ff2f4f",2.2)];for(let e of[-1,1]){i.push(Ke(new xt(.23,10,8),"#ff4a5e",Fi(e*.36,.12,-1.86,0,0,e*.5,Or(1.5,.8,.7)),3.4),Ke(new vi(.16,1.2,8),"#ff7a4d",Fi(e*.5,.75,-1.6,-.5,0,-e*.55)));for(let t=0;t<3;t++)i.push(Ke(new Zt(.09,.13,1.5,6),"#14060b",Fi(e*1.5,-.15,-.6+t*.85,0,0,e*1.15)),Ke(new Zt(.04,.09,1.2,6),"#ff2f4f",Fi(e*2.15,-.85,-.6+t*.85,0,0,-e*.15),1.5));i.push(Ke(new ta(1.3,14),"#ff9aa6",Fi(e*1.2,.95,.7,-1.35,0,e*.3,Or(.55,1.2,1)),1.1))}return $t(i)}var Bm={g:null};function Om(i){return Bm.g||=ky(),new Ne(Bm.g,i)}function zm(i){let e=new wt;i.add(e);let t=new yt({color:"#ff1a38"});t.color.multiplyScalar(1.5);let n=new Ne(new Li(3.4,1),new yt({color:"#ff6b7a",wireframe:!0,transparent:!0,opacity:.85})),r=new Ne(new sa(1.7,0),t),s=new Ne(new xt(7,32,20),new gt({transparent:!0,depthWrite:!1,side:zt,blending:bn,uniforms:{t:{value:0},a:{value:1}},vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 w=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-w.xyz;gl_Position=projectionMatrix*w;}",fragmentShader:`uniform float t,a;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.);vec2 q=vec2(atan(p.z,p.x)*6.,p.y*1.4);q.x+=mod(floor(q.y),2.)*.5;vec2 e=abs(fract(q)-.5);float l=smoothstep(.42,.5,max(e.x,e.y));float s=smoothstep(.85,1.,sin(p.y*1.2-t*4.));gl_FragColor=vec4(vec3(1.35,.04,.1),(f*.75+l*.3+s*.22)*a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),a=new Ne(new Zt(2.2,2.2,520,20,1,!0).translate(0,260,0),new gt({transparent:!0,depthWrite:!1,side:zt,blending:bn,uniforms:{t:s.material.uniforms.t,a:s.material.uniforms.a,c:{value:new ke("#ff1330")}},vertexShader:"varying vec3 n,v;varying float y;void main(){y=position.y;vec4 w=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-w.xyz;gl_Position=projectionMatrix*w;}",fragmentShader:`uniform float t;uniform vec3 c;varying vec3 n,v;varying float y;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(c*1.25,f*(.5+.18*sin(y*.12-t*6.))*smoothstep(520.,120.,y));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return e.add(n,r,s,a),e.visible=!1,{g:e,shield:s,heart:r,beam:a,update(o,c){s.material.uniforms.t.value+=o,n.rotation.y+=o*.7,n.rotation.x+=o*.3,r.rotation.y-=o*2,r.scale.setScalar(1+Math.sin(s.material.uniforms.t.value*5)*.12);let l=s.material.uniforms.a;l.value+=((c?0:1)-l.value)*Math.min(1,o*5)}}}function Hm(i,e){let t=new wt,n=new wt;i.add(t),t.add(n),t.visible=!1;let r=[Ke(new Li(9,3),"#2b0a16")],s=Or(0,1,0);for(let d=0;d<46;d++){let p=1-(d+.5)/23,g=Math.sqrt(1-p*p),v=d*2.39996,m=Or(Math.cos(v)*g,p,Math.sin(v)*g);if(m.z<-.5)continue;let y=new ze().compose(m.clone().multiplyScalar(10.6),new on().setFromUnitVectors(s,m),Or(1,1,1));r.push(Ke(new Zt(.35,.75,4,8),"#5c1428",y)),y.setPosition(m.clone().multiplyScalar(12.8)),r.push(Ke(new xt(1,10,8),"#ff3552",y,d%3?1.3:2.6))}n.add(new Ne($t(r),e));let a=[Ke(new xt(6.2,24,16),"#0d0307",Fi(0,0,-4.6,0,0,0,Or(1,.82,.62)))];for(let d of[-1,1])a.push(Ke(new xt(1.25,16,10),"#ffd23d",Fi(d*2.3,1.1,-7.8,0,0,d*.45,Or(1.35,.62,.5)),2.6));for(let d=0;d<7;d++)a.push(Ke(new vi(.42,1.3,4),"#ff3552",Fi(-2.7+d*.9,-1.7-Math.sin(d/6*3.14)*.7,-7.9,d%2?0:Math.PI),2.4));let o=new Ne($t(a),e);o.scale.setScalar(1.3),o.position.z=-1.6,t.add(o);let c=[];for(let d=0;d<6;d++){let p=[];for(let g=0;g<11;g++){let v=new Ne(new xt(1.35-g*.09,10,8),e);v.geometry=Ke(v.geometry,g%3===2?"#ff3552":"#3b0d1c",null,g%3===2?1.8:1),t.add(v),p.push(v)}c.push(p)}let l=[0,1].map(d=>{let p=new Ne(new Ot(16+d*3,.3,8,80),new yt({color:d?"#ffd23d":"#ff4a5e"}));return p.material.color.multiplyScalar(1.7),t.add(p),p}),h=0,u=0;return{g:t,rings:l,hit(){u=1},update(d,p){if(h+=d,u=Math.max(0,u-d*5),n.rotation.z+=d*.3,t.scale.setScalar(1+Math.sin(h*2)*.012+u*.05),p){let v=Math.atan2(t.position.x-p.x,t.position.z-p.z)-t.rotation.y;v=Math.atan2(Math.sin(v),Math.cos(v)),t.rotation.y+=v*Math.min(1,d*1.6)}c.forEach((g,v)=>{let m=v/6*6.283+.5;g.forEach((y,x)=>{let f=8.5+x*1.55;y.position.set(Math.cos(m)*f+Math.sin(h*1.4+x*.4+v)*x*.3,-5-x*1.5+Math.sin(h*1.8+x*.5+v*2)*x*.38,Math.sin(m)*f*.9+2)})}),l[0].rotation.set(1.2+Math.sin(h*.5)*.3,h*.8,0),l[1].rotation.set(1.7,-h*.6,.4)}}}var Ye=(i,e,t,n,r,s,a)=>({t:i,a:e,why:t,w:[n,r,s],tip:a}),Bi={phishing:{rookie:[Ye("An email says your bank account will be blocked in 1 hour unless you click a link. What should you do first?","Call the bank on the number printed on your card","You contact the bank yourself, using a number you already trust, so a scammer cannot control the conversation.",["Click the link quickly, before the hour runs out","The rush is the trick. The link leads to a fake page."],["Reply to the email and ask if it is real","You would be asking the scammer, and the scammer will say yes."],["Forward it to your friends so that they can check","That only spreads the dangerous link to more people."],"Hurry plus a link is the most common sign of phishing."),Ye("Which web address most likely belongs to the real QuizPadi website?","quizpadi.com/free","The real name comes just before the first single slash. Here that is quizpadi.com.",["quizpadi.com.login-check.net","The real site here is login-check.net. The front part is decoration."],["quizpadl.com/free",'Look closely: the last letter is an "l", not an "i".'],["free-quizpadi.support-team.org","The real site here is support-team.org."],"Read a web address backwards from the first single slash."),Ye("Someone calls, says they are from your bank, and asks for the code just sent to your phone. What is happening?","A scammer is trying to get into your account","The code is the last key to your account. Bank staff never need it.",["The bank is updating your phone number","A bank never needs your one-time code to update records."],["The bank is testing if your line is active","Banks do not test lines by asking for secret codes."],["A network problem sent the code by mistake","The code came because someone tried to log in as you."],"Never read a one-time code to anyone, even someone who knows your name.")],pro:[Ye("An attacker emails only the finance director, using her name, her project and her boss's writing style. Which attack is this?","Whaling","Whaling is targeted phishing aimed at senior people such as directors.",["Vishing","Vishing uses voice calls, not email."],["Smishing","Smishing uses text messages."],["Pharming","Pharming sends users to a fake site by changing DNS or the hosts file."],"Targeted at one person = spear phishing. Targeted at a senior person = whaling."),Ye("Which email control lets a domain owner tell receivers to reject messages that fail SPF and DKIM checks?","DMARC","DMARC builds on SPF and DKIM and publishes a policy: none, quarantine or reject.",["S/MIME","S/MIME signs and encrypts single messages. It sets no domain policy."],["STARTTLS","STARTTLS encrypts the connection between mail servers."],["IMAPS","IMAPS lets a user read mail over an encrypted connection."],"SPF = which servers. DKIM = signature. DMARC = what to do on failure."),Ye("A user typed her password into a fake login page five minutes ago. What should the response team do first?","Reset her password and end her active sessions","This removes the attacker's access right away. The other steps come after.",["Send all staff on a phishing awareness course","Good later on, but it does not stop the attacker now."],["Wipe and rebuild her laptop from a clean image","Only the password was given away. Nothing shows malware on the laptop."],["Block the sender address and close the ticket","The attacker still has a working password."],"Contain first. Clean up and teach after.")]},ransomware:{rookie:[Ye('All the files on a hospital computer now end in ".locked" and a note asks for money. What should staff do first?',"Disconnect that computer from the network","Cutting the connection stops the attack from reaching other computers.",["Pay quickly so that the files come back","Paying gives no promise that files return, and it invites more attacks."],["Restart the computer several times","Restarting does not unlock files and can destroy evidence."],["Copy the files to another computer","This can carry the attack to the second computer."],"Unplug the cable or turn off the Wi-Fi, then call the IT team."),Ye("Which backup is safest from ransomware?","A copy kept on a drive that is unplugged after use","Ransomware cannot reach a drive that is not connected.",["A copy in another folder on the same laptop","Ransomware locks every folder it can reach."],["A copy on a USB drive that is always plugged in","A connected drive gets locked along with the laptop."],["A copy on the desktop with a different name","A new name does not hide a file from ransomware."],"Remember 3-2-1: three copies, two types of storage, one kept away."),Ye("Why should you install updates for your phone and computer soon after they come out?","They close security holes that attackers already know about","Once a fix is public, attackers study it and go after people who have not updated.",["They delete old files that you do not use any more","Updates do not clean up your personal files."],["They make it impossible to download a virus","Updates reduce risk, but nothing makes a device perfect."],["They hide your device from other people online","Updates do not make a device invisible."],"Turn on automatic updates and you will not have to remember.")],pro:[Ye("A company can lose at most 4 hours of data in a disaster. Which value describes this?","RPO of 4 hours","Recovery point objective is how much data, measured in time, you can afford to lose.",["RTO of 4 hours","RTO is how long you can take to get the system working again."],["MTTR of 4 hours","MTTR is the average time a repair takes."],["MTBF of 4 hours","MTBF is the average time between failures."],"P for Point = data. T for Time = downtime."),Ye("Ransomware jumped from a reception PC to the patient database server. Which control would have limited this best?","Network segmentation","Separate network zones stop malware from moving freely from one system to another.",["Full disk encryption","This protects a stolen disk. It does not stop malware on a running PC."],["A longer password policy","Useful, but it does not block traffic between the two machines."],["A web content filter","This controls websites, not movement inside the network."],'The exam phrase for this movement is "lateral movement".'),Ye("During incident response, the team removes the malware and closes the hole it used. Which phase is this?","Eradication","Eradication removes the cause. Recovery comes next, when systems return to normal work.",["Containment","Containment limits the spread. It happens before removal."],["Recovery","Recovery brings clean systems back into use."],["Preparation","Preparation happens before any incident."],"Order: prepare, detect, analyse, contain, eradicate, recover, learn.")]},ddos:{rookie:[Ye("Thousands of hacked devices visit one website at the same time until it stops working. What is this called?","A DDoS attack","DDoS means distributed denial of service: many devices flood one target so real users cannot get in.",["A phishing attack","Phishing tricks people into giving away information."],["A password attack","A password attack tries to log in to an account."],["A software update","An update fixes or improves software."],'"Distributed" means it comes from many places at once.'),Ye("What is a botnet?","A group of hacked devices controlled by one attacker","The owners usually do not know that their devices are part of it.",["A strong network cable used in data centres","It has nothing to do with cables."],["A robot that repairs computers in a company",'The "bot" here is software, not a machine that walks around.'],["A chat program that answers customer questions","That is a chatbot."],"Cameras and routers with default passwords often end up in botnets."),Ye("You bought a new home Wi-Fi router. What should you change first?","The default admin password","Default passwords are published online, so anyone can try them.",["The colour of the lights","This does not affect security."],["The place where it stands","This can improve the signal, not the security."],["The name of your phone","Your phone name does not protect the router."],"Change the Wi-Fi password and the admin password. They are two different things.")],pro:[Ye("A server receives many TCP SYN packets, but the final ACK never arrives. What is most likely happening?","A SYN flood","Half-open connections fill the server's table until it cannot accept real users.",["ARP poisoning","ARP poisoning links the attacker's MAC address to another IP on a local network."],["DNS tunnelling","DNS tunnelling hides data inside DNS queries."],["A replay attack","A replay attack sends captured valid data again."],"Normal handshake: SYN, SYN-ACK, ACK. No final ACK = think SYN flood."),Ye("An attacker sends small DNS queries with the victim's IP as the source, so large replies hit the victim. What is this?","An amplification attack","A small request creates a much larger reply, and the fake source address sends it to the victim.",["A DNS zone transfer","A zone transfer copies DNS records between servers."],["A watering hole attack","That infects a website the victims often visit."],["A brute force attack","Brute force guesses passwords or keys."],"Spoofed source plus large replies = reflection and amplification."),Ye("Which service is the best fit to absorb a large traffic flood before it reaches your web server?","A cloud DDoS protection service with a CDN","It has far more capacity than one site and filters traffic close to where it starts.",["A host-based firewall on the web server itself","By then the flood has already filled your internet link."],["An intrusion detection system on a mirror port","An IDS only alerts. It does not block or absorb."],["A data loss prevention agent on every laptop","DLP watches for sensitive data leaving."],"Large floods must be stopped upstream, before your own link.")]},passwords:{rookie:[Ye("Which password is the hardest to guess?","Mango-Bicycle-Thunder-48-River","Length matters most. Several random words are long and still easy to remember.",["Password123!","This is one of the first passwords attackers try."],["Ayo1998","It is short and uses a name and a year."],["Qwerty@2026","Keyboard patterns and years are in every attacker's list."],"Think passphrase, not password."),Ye("You use one password for email, bank and social media. One small website you use gets hacked. What is the danger?","Attackers will try the same password on your other accounts","This is called credential stuffing, and software does it in seconds.",["Your phone battery will start to run down faster","A leaked password does not affect the battery."],["Only the small website is affected, so nothing changes","Your password is the same everywhere, so every account is at risk."],["Your internet provider will close your connection","Providers do not do this because of a leaked password."],"Use a password manager so every account has its own password."),Ye("What does two-step sign-in (MFA) add to your account?","A second proof, such as a code or a fingerprint","Even if someone steals your password, they still need the second proof.",["A second password that is the same as the first","Two passwords are the same kind of proof."],["A copy of your account on another website","MFA does not copy your account."],["A faster way to log in without any password","MFA adds a check. It does not remove one."],"Start with your email account. It can reset all the others.")],pro:[Ye("An attacker tries one common password against 5,000 accounts, then waits an hour and tries another. What is this?","Password spraying","One password across many accounts avoids the lockout limit on each account.",["A rainbow table attack","That uses pre-computed hashes offline."],["Credential stuffing","That uses real username and password pairs from a leak."],["A dictionary attack","That tries many words against one account or hash."],"Many accounts, few passwords = spraying."),Ye("What does adding a unique salt to each password before hashing prevent?","The use of pre-computed rainbow tables","With a different salt for each user, a ready-made table of hashes is useless.",["The use of stolen session cookies","Session cookies are created after login. Salt does not touch them."],["The theft of the password database","Salt does not stop theft. It makes stolen hashes harder to crack."],["The capture of keys by a keylogger","A keylogger records the password before any hashing."],"Salt also makes two users with the same password have different hashes."),Ye("Which pair is true multifactor authentication?","A PIN and a smart card","A PIN is something you know. A smart card is something you have. Two different factors.",["A password and a PIN","Both are something you know."],["A fingerprint and a face scan","Both are something you are."],["A smart card and a hardware key","Both are something you have."],"Count the types of factor, not the number of steps.")]},cloud:{rookie:[Ye('A worker shares a customer list with "anyone with the link". What is the risk?',"Strangers can open it if the link spreads","The link is the only key, and links get forwarded.",["The file will become too large to open","Sharing settings do not change the size."],["The file will delete itself after a day","Links do not normally delete the file."],["Only the worker's boss will be able to see it","It is the opposite: anyone with the link can."],"Share with named people, and remove access when the work is done."),Ye("A staff member leaves the company today. What should happen to her accounts?","Close her access on the same day","An old account that still works is an open door that nobody is watching.",["Leave them open in case she comes back","This keeps an unwatched door open."],["Give her password to the new staff member","Shared passwords hide who did what."],["Wait until the end of the financial year","That leaves months for misuse."],"Joiners get access, movers change access, leavers lose access."),Ye("How much access should a new cashier get in the company system?","Only what the job needs","This is called least privilege. If the account is stolen, less can go wrong.",["The same access as the manager","That is far more than the job needs."],["Full access for the first month","New staff need less, not more."],["Whatever access the cashier asks for","Access follows the job, not the request."],'The exam name for this idea is "least privilege".')],pro:[Ye("In the shared responsibility model, who secures the data that a customer stores in a SaaS app?","The customer","In every cloud model the customer stays responsible for its own data, accounts and access.",["The cloud provider","The provider runs the app and the platform, but not your data choices."],["The internet provider","It only carries the traffic."],["The software reseller","It sells the licence. It does not run your access."],"Data, identities and devices always stay with the customer."),Ye("A storage bucket was left public and customer files leaked. Which tool is designed to find this kind of mistake?","Cloud security posture management (CSPM)","CSPM checks cloud settings all the time against good practice and flags risky ones.",["Endpoint detection and response (EDR)","EDR watches laptops and servers for bad behaviour."],["A web application firewall (WAF)","A WAF filters attacks against web apps."],["A security awareness platform (SAT)","It trains people. It does not check settings."],"Wrong setting in the cloud = think posture management."),Ye("An admin needs high rights for two hours each month. Which approach is best?","Just-in-time access that expires","The rights exist only when needed, so a stolen account is weaker the rest of the time.",["A permanent global admin role","Standing rights can be abused at any time."],["A shared admin account for the team","You cannot tell who did what."],["A second password for the same account","The account would still hold high rights all month."],"In Microsoft Entra ID, this is Privileged Identity Management (PIM).")]},wifi:{rookie:[Ye('You are at the market and see a free Wi-Fi called "FREE_MARKET_WIFI" with no password. What is safest for mobile banking?',"Use your own mobile data","You control your own connection. You do not know who runs the free one.",["Join it, but only for a few minutes","A few minutes is enough to be tricked."],["Join it, and turn the screen brightness down","Brightness does not protect your traffic."],["Join it, and let a friend log in for you","Now your friend's phone and your password are both at risk."],"Anyone can give a Wi-Fi network any name they like."),Ye('Your browser shows "Your connection is not private" on a shopping site. What should you do?',"Leave the site and do not enter anything","The browser could not confirm that the site is genuine.",["Click through, because it is only a warning","The warning may mean someone is in the middle."],["Enter your card details, but type slowly","Speed makes no difference. The data can be read."],["Turn off the antivirus and load it again","That removes protection and fixes nothing."],"Never ignore this warning on a page that asks for a password or a card."),Ye("What does the padlock (HTTPS) in a browser tell you?","The connection is encrypted","Others on the network cannot easily read what you send to that site.",["The site is honest","Scam sites can also have a padlock."],["The site has no viruses","The padlock says nothing about viruses."],["The site belongs to a bank","Any site can use HTTPS."],"Padlock = private connection. It does not mean trustworthy owner.")],pro:[Ye("An attacker sets up an access point with the same name as the office Wi-Fi so that laptops join it. What is this?","An evil twin","It copies a real network name so that users connect to the attacker.",["A rogue DHCP server","That hands out false IP settings. It does not copy a Wi-Fi name."],["Bluejacking","Bluejacking sends unwanted messages over Bluetooth."],["War driving","War driving is searching for Wi-Fi networks while moving around."],"Rogue AP = any unauthorised one. Evil twin = one that copies a real name."),Ye("Which Wi-Fi setup gives every employee an individual login checked by a RADIUS server?","WPA3-Enterprise","Enterprise mode uses 802.1X, so each person signs in with their own identity.",["WPA3-Personal","Personal mode uses one shared password (with SAE)."],["WPA2-PSK","PSK means pre-shared key: one password for everyone."],["WPS","WPS is a quick-connect feature with known weaknesses."],'See RADIUS or 802.1X in the question? Look for "Enterprise".'),Ye("On a local network, an attacker sends false messages that link his MAC address to the gateway's IP. What is this?","ARP poisoning","Traffic meant for the gateway now passes through the attacker first.",["MAC flooding","MAC flooding fills a switch's address table."],["DNS poisoning","DNS poisoning changes which IP a name points to."],["VLAN hopping","VLAN hopping reaches a VLAN that should be closed."],"ARP links IP to MAC. DNS links name to IP.")]},boss:{rookie:[Ye("You think your work account has been hacked. When should you tell the IT team?","Right away, even if you are not sure","Early reports give the team time to stop the attack while it is small.",["After you have tried to fix it alone for a week","The attacker gets a free week."],["Only when files start to disappear","By then the damage is done."],["Never, because you may get in trouble","Hiding it helps only the attacker."],"A fast report is worth more than a perfect one."),Ye("Someone in a delivery uniform follows you through a locked office door without a card. What is this trick called?","Tailgating","The person uses your access to get in, without any access of their own.",["Phishing","Phishing is done with messages."],["Spamming","Spam is unwanted bulk messages."],["Streaming","Streaming is watching or listening online."],"Be polite: walk visitors to reception."),Ye('You find a USB stick in the car park with "Staff Salaries" written on it. What should you do?',"Hand it to the IT team without plugging it in","Attackers leave sticks like this on purpose. The label is the bait.",["Plug it in at home, where it is safer","Your home computer can be infected too."],["Plug it in quickly, just to find the owner","A second is enough for malware to run."],["Put it on a friend's computer to check","This only moves the risk to your friend."],'The exam name for this trick is "baiting".'),Ye("Which of these should you NOT type into a public AI chatbot?","A customer's name and bank details","You lose control of private data once it leaves your company.",["A request for a cake recipe","There is nothing private in it."],["A question about grammar","There is nothing private in it."],["A list of holiday ideas","There is nothing private in it."],"If you would not post it on a notice board, do not paste it.")],pro:[Ye("Which statement describes Zero Trust best?","Verify every request, wherever it comes from","Being inside the network does not earn trust. Each request is checked.",["Trust devices that are inside the office",'This is the old "castle wall" model.'],["Block all remote access to company apps","Zero Trust allows remote work, with checks."],["Give every user the same level of access","Zero Trust uses least privilege."],"Three ideas: verify explicitly, least privilege, assume breach."),Ye("A device costs 2,000,000 naira. An attack would destroy 25% of its value and is expected twice a year. What is the ALE?","1,000,000 naira","SLE = 2,000,000 x 0.25 = 500,000. ALE = 500,000 x 2 = 1,000,000.",["500,000 naira","This is the SLE, the loss from one event."],["4,000,000 naira","This multiplies the full value by two and ignores the 25%."],["250,000 naira","This divides by two instead of multiplying."],"SLE = asset value x exposure factor. ALE = SLE x ARO."),Ye("The SIEM shows one user logging in from Lagos and, ten minutes later, from Singapore. What does this suggest?","Impossible travel, a sign of a stolen account","No one can move that far in ten minutes, so two people are probably using one account.",["Normal roaming on a mobile phone network","Roaming does not move you to another continent in minutes."],["A time zone error, which is safe to ignore","Check it first. Ignoring it could be costly."],["A backup job that is running late at night","Backups do not log in as a user from another country."],"Also rule out a VPN before you act."),Ye('Which control type is a security camera with a clear sign that says "You are being recorded"?',"Deterrent and detective","The sign discourages people. The camera records what happens.",["Corrective and directive","It fixes nothing and gives no instruction."],["Preventive and corrective","A camera does not physically stop anyone."],["Compensating and directive","It does not replace another control or give an order."],"Ask what the control does: stop, discourage, detect or repair.")]}},No=["A","B","C","D"];var ln=(i,e,t,n,r,s,a)=>({t:i,a:e,why:t,w:[n,r],tip:s,bad:a}),hr=[ln("I found a flash drive at the bus stop. Should I plug it in to see who owns it?","Do not plug it in. Hand it to IT or lost property","A dropped drive can attack a computer the moment it goes in.",["Plug it in quickly, just to check the name, then remove it","The drive installed a virus while the folder was opening."],["Plug it into your friend's laptop instead","Now your friend has the virus."],"A free flash drive can cost you everything on your laptop.","My laptop is acting strange!"),ln("My boss just sent a WhatsApp message from a new number. He wants gift cards urgently. Should I buy them?","Call him on his old number first","A quick call shows the message was not from him.",["Buy them fast, because he is the boss","The cards went to a scammer, and card money cannot come back."],["Reply and ask if it is really him","The scammer said yes, of course."],"New number, urgent, gift cards: that is a scam.","That was not my boss!"),ln("My phone wants to update, but I am busy. Should I skip it?","Update it tonight while it charges","Updates close the holes that hackers already know about.",["Skip it, because the phone works fine","Hackers used an old hole that the update would have closed."],["Turn updates off for good","Now every new hole stays open."],"Let your phone update at night.","Someone got into my phone!"),ln("I have one very strong password. Should I use it everywhere?","Use a different one each time, with a password manager","If one site leaks, your other accounts stay safe.",["Yes. It is very strong, so you can use it everywhere","One small site leaked it, and every account opened."],["Use it everywhere, but add a 1 at the end","Hackers try that first."],"One leaked password should open one door only.","All my accounts are gone!"),ln("A pop-up says my computer has 5 viruses and I must call a number. Should I call?","Close the browser and run your own antivirus","The pop-up is the scam. Your computer was fine.",["Call the number now, before the viruses get worse","They asked for remote control and took the files."],['Click "Remove viruses" on the pop-up',"That button installed the real virus."],"Real warnings do not come with a phone number.","They are moving my mouse!"),ln("The cafe has free Wi-Fi with no password. I need to pay a bill. Should I do it now?","Use your mobile data to pay","Your own data is much harder to spy on.",["Yes, just do it quickly","The network was fake, and it sent you to a fake bank page."],["Ask someone at the next table if it is safe","They do not know either, and one of them may own the fake one."],"Free Wi-Fi is for reading, not for banking.","My bank details!"),ln("My friend says he is stuck abroad and needs money. The message came from his Facebook. Should I send it?","Phone him and hear his voice first","He was at home. His account had been stolen.",["Send a little now, and the rest later","The thief took the little and asked for more."],["Ask him a question on Facebook chat","The thief can read all his old chats, so he knew the answer."],"When money is involved, call.","It was not him!"),ln("An app for editing photos wants my contacts, my messages and my location. Should I allow it?","Say no, and find an app that asks for less","A photo editor does not need your messages.",["Allow everything, because the app is very popular","It copied your contacts and sold them."],["Allow it now and remove it next month","It copied everything on day one."],"Ask: does this app need this to do its job?","My contacts are getting strange messages!"),ln("I am leaving my desk for two minutes. Should I lock my laptop?","Yes, lock it every time","Two minutes is plenty of time for someone to copy files.",["No, two minutes is nothing","Someone sent an email from your account."],["Just turn the screen down","Anyone can turn it back up."],"Windows key and L. It takes one second.","Who sent this from my email?"),ln("A website offers a brand-new phone for 5,000 naira, today only. Should I order?","Leave the site. The price is the warning","Fake shops use tiny prices and a countdown to rush you.",["Order now, before all the phones sell out","No phone came, and they kept the card details."],["Order, but use your office card","Now the office card is stolen too."],"If the price makes no sense, neither does the shop.","My phone never came!"),ln("My school wants me to post my exam result slip online. Should I show the whole thing?","Cover the numbers and the barcode first","People can share good news without sharing the numbers on it.",["Post it all. It is good news","Someone used the numbers to open your result page."],["Post it, then delete it after an hour","Someone had already saved it."],"Cover numbers, barcodes and addresses before you post.","Someone is using my details!"),ln("A caller says he is from my bank and wants to help me block a thief. He needs my PIN. Should I give him?","End the call and dial the number on your card","A bank never asks for your PIN, even to help.",["Give him. He is trying to help","He was the thief."],["Give him the first two numbers and keep the others secret","He tried the rest and got in."],"Nobody honest will ever ask for your PIN.","My money is leaving my account!"),ln("I want to keep my wedding photos safe. They are only on my laptop. Is that enough?","Keep a copy in the cloud and one on a drive","If one copy is lost, two are left.",["Yes, the laptop is new","The laptop was stolen, and the photos went with it."],["Make a second folder on the same laptop, just in case","Both folders were on the same laptop when it broke."],"One copy is no copy.","All my photos are gone!"),ln("Someone on Instagram says I won money and must pay a small fee to collect it. Should I pay?","Block and report the account","Real prizes do not ask you to pay first.",["Pay. The fee is small","Then came another fee, and another."],["Send your bank details, so they can take the fee out","They took much more than the fee."],"If you must pay to win, you have not won.","They keep asking for more!"),ln("My colleague asked for my password so he can finish my report. Should I tell him?","Share the file with him, not the password","He gets the report, and your account stays yours.",["Tell him. We are friends","His phone was stolen with your password inside it."],["Write it on a sticky note for him","Everyone who passes the desk can read it."],"Share the work, never the key.","Someone changed my files!"),ln('A QR code on a street pole says "Free data, scan me". Should I scan it?',"Walk past it","Anyone can print a QR code. You cannot see where it leads.",["Scan it. A code cannot hurt","It opened a fake login page and took your password."],["Scan it, but type a wrong name and number","The page still tried to install a bad app."],"A QR code is a link you cannot read.","My phone keeps opening adverts!"),ln("I am selling my old phone. I deleted my photos. Is that enough?","Do a full factory reset and remove your account","A reset removes your accounts, messages and saved passwords too.",["Yes. The photos were the only private thing on it","The buyer was still logged in to your email."],["Take out the SIM card and sell it","Your accounts live on the phone, not only on the SIM."],"Reset it before you hand it over.","The buyer can read my email!"),ln("My 2-step code came, but I did not try to log in. Should I ignore it?","Change your password now","Someone already has your password. The code is all that stopped them.",["Ignore it. It will stop","They kept trying until you made a mistake."],["Type the code in, to make it go away","You just let them in."],"A code you did not ask for means your password has leaked.","I have been logged out!")];var Je=(i,e,t,n,r,s,a)=>({t:i,a:e,why:t,w:[n,r,s],tip:a}),Dn=(i,e,...t)=>Bi[i][e].push(...t);Dn("phishing","rookie",Je('You get a text: "Your parcel is waiting. Pay 200 naira here." You did not order anything. What do you do?',"Delete it","No order means no parcel. The small fee is bait for your card details.",["Pay, because 200 naira is small","They want your card number, not the 200 naira."],["Click to see what the parcel is","The page can steal your details or install something."],["Reply STOP to end the messages","A reply tells them that your number is active."],"A tiny fee is often a trick to get a card number."),Je('A message from a friend says only "Is this you in the video?" with a link. What is most likely going on?',"Your friend's account was taken over","Thieves use one stolen account to trick all of its contacts.",["Your friend found a funny video of you","He would say more than one strange line. Ask him another way first."],["The app is testing its links","Apps do not test links on users like this."],["Your phone has a virus already","Not yet. It could get one if you tap the link."],"Strange link from a friend? Call the friend."),Je('Which sign best shows that an email from "your bank" may be fake?',"It asks you to type your PIN","No real bank asks for your PIN by email.",["It has the bank's logo","Anyone can copy a logo."],["It arrived on a weekend","Banks send automatic emails every day."],["It is written in good English","Fake emails are often well written now."],"Look at what it asks for, not how good it looks."));Dn("phishing","pro",Je("A caller pretends to be from IT and asks a worker to read out a sign-in code. Which attack is this?","Vishing","Vishing is phishing by voice call.",["Smishing","Smishing uses text messages."],["Pharming","Pharming sends you to a fake site by changing DNS or your computer."],["Tailgating","Tailgating is following someone through a door."],"V for voice, S for SMS."),Je("Which DNS record lists the servers that are allowed to send email for your domain?","SPF","SPF is a TXT record that names the approved sending servers.",["DKIM","DKIM adds a signature to each message."],["MX","MX says where to deliver email that comes to you."],["CNAME","CNAME points one name to another name."],"SPF: who may send. DKIM: signed. DMARC: what to do when they fail."),Je("An attacker infects a news site that the staff of one bank visit every day. What is this called?","Watering hole attack","The attacker waits where the victims already go.",["Spear phishing","Spear phishing sends a message to the target."],["Typosquatting","Typosquatting uses a misspelled web address."],["Shoulder surfing","That is watching someone's screen or keyboard."],"Think of a lion waiting at the water."));Dn("ransomware","rookie",Je("Your screen says all your files are locked and you must pay. What should you do first?","Disconnect from the network","This can stop it from spreading to other computers.",["Pay quickly","Payment does not promise that your files will come back."],["Restart many times","This may do more damage and does not unlock anything."],["Copy the files to a colleague's laptop","You could spread the problem."],"Cut it off first, then call for help."),Je("Which backup is safest from ransomware?","A copy that is kept offline","If it is not connected, the ransomware cannot reach it.",["A folder on the same computer","It gets locked together with everything else."],["A drive that is always plugged in","Ransomware locks connected drives too."],["A second folder on the shared drive","Shared drives are a common target."],"A backup should be somewhere the attacker cannot touch."),Je('An email attachment asks you to click "Enable content" to see a bill. What is the risk?',"It can run hidden harmful code","That button allows macros, a common way for malware to start.",["It will use all your data","Data is not the problem here."],["It will print the bill many times","That is not what the button does."],["There is no risk with Word files","Word files can carry macros."],"Never enable content for a file you did not expect."));Dn("ransomware","pro",Je("Which backup plan follows the 3-2-1 rule?","Three copies, two kinds of storage, one kept elsewhere","If one copy, one device or one building is lost, you can still recover.",["Three servers, two admins, one password","This is not a backup plan."],["Three daily backups on one disk","One broken disk loses everything."],["Three years, two months, one week","That describes how long to keep data."],"3 copies, 2 media, 1 offsite."),Je("Attackers lock the files and also threaten to publish them. What is this called?","Double extortion","The victim is pressed twice: locked files, and a leak.",["Two-factor ransom","This is not a real term."],["Privilege creep","That is when a user slowly collects too many rights."],["Cryptojacking","That uses your computer to mine coins."],"Backups solve the first threat, not the second."),Je("How quickly must a system be working again after a disaster? Which value describes this?","RTO","The recovery time objective is the longest downtime you can accept.",["RPO","RPO is about how much data you can lose."],["MTBF","MTBF is the average time between failures."],["SLE","SLE is the cost of one event."],"RTO is time to return. RPO is the point you go back to."));Dn("ddos","rookie",Je("A shop website is slow only because a famous person shared it. Is this an attack?","No, it is real visitors","Too many real people can slow a site too.",["Yes, always","A crowd is not an attack."],["Yes, because the site is slow","Slow does not always mean attacked."],["No, because websites cannot be attacked","They can. This one just was not."],"Check who the visitors are before you call it an attack."),Je("How can your own home camera become part of an attack on others?","Hackers log in with its default password","Many devices keep the factory password, so hackers collect them.",["It records too many videos","Recording does not give hackers control."],["It is placed near a window","The position does not matter."],["Its battery is low","A weak battery does not let anyone in."],"Change the default password on every smart device."),Je("Why do criminals flood a website with traffic?","So that real customers cannot use it","The goal is to make the service unavailable.",["To make it faster","It does the opposite."],["To help it rank higher on Google","A flood does not help search results."],["To read all its files","A flood blocks the service. It does not open the files."],"DDoS attacks availability."));Dn("ddos","pro",Je("Which part of the CIA triad does a DDoS attack hit most directly?","Availability","The service cannot be reached.",["Confidentiality","A flood does not reveal data."],["Integrity","A flood does not change data."],["Authentication","Authentication is not part of the CIA triad."],"C: secret. I: unchanged. A: reachable."),Je("Which setting limits how many requests one client can make in a minute?","Rate limiting","It slows down any single source that asks too often.",["Port mirroring","Port mirroring copies traffic for monitoring."],["Load balancing","It shares traffic between servers, but does not limit a client."],["Geotagging","Geotagging adds a location to data."],"Limit the source, share the load."),Je("An attack sends slow, half-finished web requests that keep connections open. Which layer does it target?","Layer 7","It abuses HTTP at the application layer.",["Layer 2","Layer 2 is about frames and MAC addresses."],["Layer 1","Layer 1 is cables and signals."],["Layer 3","Layer 3 floods use IP packets, such as ICMP."],"Web requests live at layer 7."));Dn("passwords","rookie",Je("Which is the best way to remember 40 different passwords?","Use a password manager","You remember one strong password, and it remembers the rest.",["Write them in your phone notes","Anyone who opens your phone can read them."],["Use one password for all","One leak opens everything."],["Use your birthday with different endings","Birthdays are easy to find and guess."],"One strong key for one safe box."),Je("A website emails you your old password in plain text. What does that tell you?","The site stores passwords badly","A safe site cannot read your password, so it cannot email it.",["The site has great support","It is a warning, not a service."],["Your password is strong","It says nothing about strength."],["Your email is hacked","Not by itself. The weak point is the site."],"Good sites reset passwords. They never send them."),Je('Which secret answer is safest for "What is your first school?"',"A made-up answer that you save","Real answers can be found on social media.",["Your real first school","Your friends and followers may know it."],['The word "school"',"It is one of the first guesses."],["Your name","Everyone knows it."],"The site does not check if your answer is true."));Dn("passwords","pro",Je("Hackers try username and password pairs leaked from another site. Which attack is this?","Credential stuffing","It works because people reuse passwords.",["Password spraying","Spraying tries one common password on many accounts."],["Rainbow table attack","That looks up stolen hashes."],["Brute force","Brute force tries every combination."],"Stuffing uses real pairs that leaked elsewhere."),Je("Which sign-in method resists phishing best?","A FIDO2 security key","The key checks the real site address, so a fake site gets nothing.",["An SMS code","A fake page can ask for the code."],["A long password","You can still type it into a fake page."],["A push prompt","People can approve it by mistake."],"Passkeys and FIDO2 keys are tied to the real site."),Je("Why is bcrypt better than plain SHA-256 for storing passwords?","It is slow on purpose","Slow hashing makes guessing billions of passwords too costly.",["It can be reversed by the admin","Neither can be reversed."],["It makes shorter hashes","Length is not the reason."],["It does not need a salt","bcrypt uses a salt."],"For passwords, slow is good."));Dn("cloud","rookie",Je("You share a photo album link in a family group. Who can open it if the link is public?","Anyone who gets the link","People can forward it far beyond your family.",["Only your family","The link does not know who your family is."],["Only people with your password","A public link does not ask for one."],["Nobody after one day","It stays open unless you set an end date."],'Share with names, not with "anyone".'),Je("You lose your phone, but your photos are saved in the cloud. What should you do first?","Lock or erase the phone from another device","This keeps strangers out of your accounts and photos.",["Buy a new phone","Do that later. The lost one is still open."],["Delete your cloud photos","That removes your only copy."],["Wait for someone to call","Every minute gives a thief more time."],"Turn on Find My Phone before you need it."),Je("An old app that you no longer use still has access to your Google account. What is best?","Remove its access","If that app is hacked one day, your account stays safe.",["Leave it, because it is old","Old apps are often the least protected."],["Give it more access","That makes it worse."],["Delete the icon from your phone","The access stays in your account."],"Check connected apps twice a year."));Dn("cloud","pro",Je("In IaaS, who must patch the operating system of a virtual machine?","The customer","The provider runs the hardware. You run what is inside the VM.",["The cloud provider","This is true for PaaS and SaaS."],["The internet provider","It only carries the traffic."],["Nobody. It is automatic","Not unless you set it up."],"The more you control, the more you must secure."),Je("An API key was pushed to a public GitHub repository. What do you do first?","Revoke the key and create a new one","Bots find leaked keys in minutes, so the old key must die first.",["Delete the file","The key stays in the history."],["Make the repository private","Someone may already have copied it."],["Rename the key","The value still works."],"A leaked secret is never a secret again. Rotate it."),Je("Which tool sits between users and cloud apps to see and control how data is used?","CASB","A cloud access security broker applies your rules to cloud apps.",["TPM","A TPM is a chip that stores keys."],["NAC","NAC checks devices that join a network."],["RAID","RAID protects against disk failure."],"CASB: the guard between you and SaaS."));Dn("wifi","rookie",Je("Which setting should you turn off when you leave home?","Auto-connect to open Wi-Fi","Your phone could join a fake network without asking you.",["The screen lock","Keep it on, always."],["Automatic updates","They keep you safe."],["Find My Phone","You need it if the phone is stolen."],"Choose your networks yourself."),Je("A visitor asks for your home Wi-Fi. What is the safest way to share it?","Give the guest network","Guests get internet, but not your computers and cameras.",["Give the main password","They and their devices can then reach yours."],["Remove the password for the day","Your neighbours can join too."],["Log in on their phone and save it","This is the same as giving the password."],"Most routers can make a guest network."),Je("Why should you use a VPN on hotel Wi-Fi?","It hides your traffic from others on that Wi-Fi","The VPN wraps your traffic in encryption.",["It makes the internet free","It does not change what you pay."],["It stops all viruses","A VPN is not an antivirus."],["It makes fake sites real","You can still land on a fake site."],"A VPN protects the road, not the place you visit."));Dn("wifi","pro",Je("Which Wi-Fi security standard protects best against offline password guessing?","WPA3","Its SAE handshake stops attackers from testing guesses offline.",["WEP","WEP was broken many years ago."],["WPA2-PSK","A captured handshake can be guessed offline."],["WPS","WPS is a weak way to join, not a standard for protection."],"WPA3 uses SAE."),Je('An attacker sends fake "disconnect" frames so that phones keep dropping off the Wi-Fi. What is this?',"Deauthentication attack","It is often used to push people towards an evil twin.",["Bluejacking","Bluejacking sends messages over Bluetooth."],["War driving","War driving is searching for networks while moving."],["DNS poisoning","That changes the answers for web names."],"Protected management frames help stop it."),Je("Which protocol should replace Telnet for managing a router?","SSH","SSH encrypts the login and the session.",["FTP","FTP moves files and is not encrypted."],["HTTP","HTTP is not encrypted."],["SNMPv1","SNMPv1 sends its community string in clear text."],"Telnet is port 23 and open to read. SSH is port 22 and encrypted."));Dn("boss","rookie",Je("Which habit protects you most if your laptop is stolen?","A screen lock and an encrypted disk","The thief gets a machine, but not your files.",["A nice laptop bag","It may even attract thieves."],["A sticker with your phone number","It may help you get it back, but it protects nothing."],["A louder ringtone","Laptops do not work like that."],"Encrypt it before it is stolen."),Je("A stranger at an event offers to charge your phone from his laptop. What is the risk?","The cable can carry data too","A USB cable can move files as well as power.",["The phone will charge slowly","It may, but that is not the danger."],["Your battery will become his","That cannot happen."],["There is no risk at all","Data can move through the same cable."],"Use your own charger and a wall socket."),Je("Someone sends you a video of your boss asking for a transfer. It looks real. What do you do?","Confirm with him another way","Fake video and voice are easy to make now.",["Send it, because you saw his face","A face on video is no longer proof."],["Send half","Half is still lost."],["Ask for a longer video","They can make a longer one."],"Agree on a way to check before you need it."));Dn("boss","pro",Je("Which document tells staff step by step how to handle one kind of incident?","Playbook","A playbook gives the steps for a specific case, such as phishing.",["Acceptable use policy","It says what users may do."],["Service level agreement","It sets the promised service quality."],["Risk register","It lists risks and their owners."],"Policy says what. Playbook says how."),Je("What must be recorded each time evidence moves from one person to another?","Chain of custody","It proves that nobody changed the evidence along the way.",["Order of volatility","That is the order in which to collect evidence."],["Legal hold","A legal hold tells people to keep data."],["Root cause","That is why the incident happened."],"Who had it, when, and why."),Je("Which evidence should you collect first from a running computer?","Memory (RAM)","It disappears when the power goes off.",["The hard disk","It keeps its data without power."],["Backup tapes","They will still be there next week."],["Printed documents","Paper does not disappear when you shut down."],"Collect what disappears fastest first."));var ai=(i,e,t,n,r,s,a)=>({t:i,a:e,why:t,w:[n,r],tip:s,bad:a});hr.push(ai("A recruiter on WhatsApp offers me a remote job. I must pay for training first. Should I pay?","Do not pay. Look for the job on the company's own site","The company had no such job. Real employers do not charge you to work.",["Pay for the training. It is an investment in your future","The recruiter blocked you after the payment."],["Ask for a discount","You paid less, but you still lost it."],"If you pay to get the job, you are the customer, not the worker.","The recruiter blocked me!"),ai('My neighbour wants my Wi-Fi password for "just one day". Should I give it?',"Give the guest network, and change its password later","She gets online, and your own devices stay separate.",["Give the main password. She is nice","Her son shared it with the whole street."],["Take the password off for the day, then put it back tomorrow","Strangers joined from the road."],"Guests belong on the guest network.","The whole street is on my Wi-Fi!"),ai("An app says I can read my partner's messages if I install it. Should I try it?","No. It is spying, and it may spy on you too","Apps like that often steal from the person who installs them.",["Install it quickly, read the messages, and remove it","It copied your own chats first."],["Install it on an old phone","You signed in with your account, so it got in anyway."],"An app made for spying does not care whom it spies on.","It is reading MY messages!"),ai("I got a job alert email with a file called CV_Form.exe. Should I open it?","Delete it. A form is never an .exe","An .exe file is a program. It would have taken control of your laptop.",["Open it. I need this job","It installed a password thief."],["Change the end of its name to .pdf, then open it","The new name does not make it safe."],"Look at the end of the file name.","My passwords are changing!"),ai("My little brother wants to download a free version of a paid game. Should I allow it?","Get it from the official store, or pick a free game","Cracked games are a common way to spread malware.",["Yes, everyone does it","The game came with a hidden miner, and the laptop now runs hot all day."],["Yes, but turn the antivirus off first so that it installs","That is exactly what the malware needed."],"If you do not pay for the crack, your computer does.","My laptop is so hot and slow!"),ai("An ATM asked me to insert my card, but the slot looks loose. Should I use it?","Use another ATM and tell the bank","A loose slot can be a skimmer that copies your card.",["Use it, but cover my PIN","Your PIN stayed secret, but the card was copied."],["Push the slot back in place and continue","The skimmer was still inside."],"If a machine looks touched, walk away.","Someone used my card in another city!"),ai("A client sent new bank details by email for a big payment. Should I pay to the new account?","Call the client on the number I already have","The client had not changed anything. Someone was in the email thread.",["Pay the new account, because the email came from the client","Their mailbox was hacked, and the money went to a thief."],["Reply to the email and ask","The thief answered."],"New bank details always need a phone call.","The client says no money came!"),ai("I want to post that my family is travelling for two weeks. Should I post it now?","Post the photos when we are back","Nobody needs to know that your house is empty.",["Post it now with the dates","Thieves read the dates too."],["Post it now, but show only the location","The location alone says that you are not at home."],"Share the memory, not the empty house.","Someone has been in my house!"),ai("My laptop says the disk is not encrypted. It holds client files. Should I care?","Turn encryption on today","If the laptop is stolen, the files stay unreadable.",["No, I have a password","A thief can remove the disk and read it elsewhere."],["Hide the client files in a secret folder","Hidden is not the same as protected."],"A login password alone does not protect a stolen disk.","They took my laptop with all the files!"),ai("My son's game friend, whom he has never met, wants our address to send a gift. Should we give it?","No. Block him, and talk with my son about it","You kept your home private, and your son knows he can tell you things.",["Yes, gifts are nice","Now a stranger knows where your child lives."],["Give the school address instead, so that home stays private","That is just as dangerous."],"Online friends do not need to know where a child lives.","He knows where we live!"),ai("I use my office laptop for everything, even my side business. Is that okay?","Keep them apart, on separate devices or accounts","A problem on one side does not reach the other.",["Yes, it saves money","A bad file from the side business reached the office."],["Yes, but use private browsing","Private browsing does not separate files or stop malware."],"One device, one job.","The office says I brought a virus!"),ai("An AI chatbot can write my report if I paste our customer list into it. Should I?","Remove the names and private details first","The chatbot helped, and no customer data left the company.",["Paste it all. It is only a robot","The data went to an outside company without permission."],["Paste it, then delete the chat","It had already been sent."],"Treat a chatbot like a stranger who is good at writing.","My manager is asking who shared the list!"));var Dy="https://fxxnqdrmankpogtuiuqe.supabase.co/rest/v1/rpc/",Ny="sb_publishable_gQV1yRqkXvhnqIzQOS8srQ_vHF7bGYS",Gm=()=>{try{let i=localStorage.getItem("padipatrol.device");return i||localStorage.setItem("padipatrol.device",i=crypto.randomUUID()),i}catch{return null}};async function Ud(i,e={}){let t=new AbortController,n=setTimeout(()=>t.abort(),9e3);try{let r=await fetch(Dy+i,{method:"POST",headers:{apikey:Ny,"Content-Type":"application/json"},body:JSON.stringify(e),signal:t.signal}),s=await r.json().catch(()=>null);if(!r.ok)throw Object.assign(new Error(s?.message||"Something went wrong. Try again."),{known:s?.code==="P0001"});return s}finally{clearTimeout(n)}}var Vm=()=>Ud("qz_game_top").catch(()=>null),Wm=()=>{let i=Gm();return i?Ud("qz_game_start",{p_device:i}).catch(()=>null):Promise.resolve(null)};async function qm(i,e,t){try{return await Ud("qz_game_submit",{p_run:i,p_device:Gm(),p_name:e,p_score:t})}catch(n){throw new Error(n.known?n.message:"Could not send it. Check your network and try again.")}}var Qc=[{id:"mfa",title:"Many sign-in prompts, then a login from abroad",sev:"High",urgent:4,asset:"ada.obi, Finance",about:"The sign-in system says one user refused several phone prompts, then approved one. The login came from a new country.",skills:["Reading sign-in logs","Prompt bombing","Closing stolen sessions"],tabs:[{n:"Sign-in log",lines:["07:58:12  ada.obi  OK        Lagos, NG       192.0.2.14     Office laptop   MFA approved","09:14:03  ada.obi  PASSWORD OK  Bucharest, RO  203.0.113.45  Linux, Chrome  MFA sent","09:14:21  ada.obi  DENIED    Bucharest, RO   203.0.113.45   Linux, Chrome   MFA denied by user","09:15:02  ada.obi  DENIED    Bucharest, RO   203.0.113.45   Linux, Chrome   MFA denied by user","09:15:40  ada.obi  DENIED    Bucharest, RO   203.0.113.45   Linux, Chrome   MFA denied by user","09:16:55  ada.obi  OK        Bucharest, RO   203.0.113.45   Linux, Chrome   MFA approved","09:20:11  ada.obi  OK        Lagos, NG       192.0.2.14     Office laptop   Session still active"]},{n:"Mailbox log",lines:["08:10:44  ada.obi  Send           To: suppliers@corp.example",'09:18:30  ada.obi  Search         "invoice" "bank details"   from 203.0.113.45','09:19:07  ada.obi  New-InboxRule  Move mail with "payment" to RSS Feeds   from 203.0.113.45',"09:21:50  ada.obi  Read           Invoice_4471.pdf   from 192.0.2.14"]},{n:"Call note",text:`Ada, by phone at 09:31:

"My phone kept asking me to approve a login. I pressed No three times. It would not stop, and I was in a meeting, so I pressed Yes. I am at my desk in Lagos. I have not travelled."`}],steps:[{k:"line",tab:0,q:"Click the log line where the attacker got in.",ok:[5],why:"At 09:16:55 the prompt was approved from Bucharest. Ada was in Lagos, so this is the attacker.",no:"Look for a login that worked, from a place where Ada was not."},{k:"one",q:"What do you do first?",o:[["End all her sessions and reset her password",1,"The attacker is logged out now, and the stolen password is useless."],["Reset her password only",0,"The attacker's open session still worked for another hour."],["Email Ada and ask her to be careful",0,"The attacker is reading that mailbox."],["Block Romania for the whole company",0,"They came back through another country."]]},{k:"line",tab:1,q:"The attacker left something behind in the mailbox. Click it.",ok:[2],why:'The rule hides every "payment" email, so Ada would not notice a fake invoice conversation.',no:"Look for something that keeps working after the attacker is gone."},{k:"one",q:"How do you stop this kind of attack next time?",o:[["Make people type a number shown on the login screen",1,'With number matching, a tired "Yes" no longer lets anyone in.'],["Turn the prompts off, because they annoy people",0,"Then a stolen password is enough on its own."],["Ask people to change passwords every week",0,"People choose weaker passwords, and the prompt problem stays."]]}],end:"The attacker already had the password, and kept sending prompts until Ada gave in. This is called MFA fatigue, or prompt bombing."},{id:"ransom",title:"File names changing fast on a shared server",sev:"Critical",urgent:6,asset:"FS-02, shared files",about:"The endpoint tool sees thousands of files being renamed on the file server. Staff say documents will not open.",skills:["Reading process logs","Isolating a machine","Order of response"],tabs:[{n:"Endpoint log",lines:["11:02:10  PC-118  outlook.exe      opened   Delivery_Note.docm","11:02:31  PC-118  winword.exe      started  powershell.exe (hidden window)","11:03:05  PC-118  powershell.exe   network  198.51.100.77:443","11:19:48  PC-118  svc-backup       logon    FS-02 (from PC-118)","11:21:15  FS-02   vssadmin.exe     deleted all shadow copies","11:21:40  FS-02   upd.exe          renamed  2,140 files to *.locked","11:22:40  FS-02   upd.exe          renamed  6,905 files to *.locked"]},{n:"Backup status",lines:["FS-02   Cloud backup   last good copy: today 02:00     separate account, cannot be deleted","FS-02   USB drive      last good copy: today 01:00     plugged in to FS-02","HR-01   Cloud backup   last good copy: today 02:10     separate account, cannot be deleted"]},{n:"Ransom note",text:`READ_ME.txt

Your files are locked. Pay within 48 hours or the price doubles.
Do not call anyone. Do not restart.`}],steps:[{k:"one",q:"Files are being locked right now. What is your first move?",o:[["Cut FS-02 and PC-118 off the network, but leave them on",1,"The locking stopped spreading, and the evidence in memory is safe."],["Switch both machines off at the wall",0,"It stopped, but the memory evidence was lost, and one disk was damaged."],["Run a full antivirus scan",0,"The scan took 40 minutes. The locking did not wait."],["Email everyone to save their work",0,"Another 20,000 files were locked while people read the email."]]},{k:"line",tab:0,q:"Where did it start? Click the first sign of the attack.",ok:[0],why:"A Word file with macros came by email to PC-118. Everything after it follows from that.",no:"Read the times. What came before everything else?"},{k:"line",tab:0,q:"Which line shows the attacker trying to stop you from recovering?",ok:[4],why:"Deleting shadow copies removes the quick way to restore files. It often comes just before the locking.",no:"Which action destroys copies of files?"},{k:"order",q:"Put the recovery in order.",o:["Reset svc-backup and other exposed accounts","Rebuild the infected machines from clean images","Restore from last night's cloud backup","Watch closely for the attacker coming back"],why:"If you restore before you lock the attacker out and clean up, the files get locked again."},{k:"one",q:"Your manager asks: should we just pay?",o:[["Advise against it. We have a clean copy. Tell legal and the police",1,"You restored from 02:00. Paying gives no promise, and marks you as someone who pays."],["Pay quickly, before the price doubles",0,"They took the money, and a third of the files stayed broken."],["Reply and bargain with them yourself",0,"That is a decision for management and legal, not for the desk."]]}],end:"One macro, one shared backup account, and a whole server. The cloud copy that nobody could delete saved the company."},{id:"phish",title:"Staff report a strange payroll email",sev:"Medium",urgent:3,asset:"214 mailboxes",about:"Three people pressed the Report button on an email about a payroll update.",skills:["Reading email headers","Finding who was caught","Cleaning up"],tabs:[{n:"Email",text:`From: HR Payroll <payroll@corp.example>
Subject: ACTION NEEDED: confirm your bank details today

Dear staff,
Salaries for this month are on hold. Confirm your account before 5 pm:
https://corp-payroll.example.net/login

HR Payroll Team`},{n:"Headers",lines:["From: HR Payroll <payroll@corp.example>","Reply-To: hr.payroll.desk@mailbox.example","Return-Path: <bounce@bulk-sender.example.net>","Received: from bulk-sender.example.net (192.0.2.88)","Authentication-Results: spf=fail; dkim=none; dmarc=fail (corp.example)","X-Priority: 1 (Highest)"]},{n:"Web log",lines:["10:06:12  bisi.a     GET   corp-payroll.example.net/login     200","10:06:55  bisi.a     POST  corp-payroll.example.net/login     302","10:09:31  musa.k     GET   corp-payroll.example.net/login     200","10:12:02  chidi.n    GET   corp-payroll.example.net/login     200","10:12:48  chidi.n    POST  corp-payroll.example.net/login     302","10:20:17  zainab.y   GET   corp-payroll.example.net/login     BLOCKED"]}],steps:[{k:"line",tab:1,q:"Click the header line that proves the email did not come from your company.",ok:[4],why:"SPF, DKIM and DMARC all fail for corp.example, so the server was not allowed to send as you.",no:"Anyone can type a From name. Which line is a check done by the mail system?"},{k:"many",q:"Who most likely typed a password into the fake page? Tick everyone.",o:[["bisi.a",1],["musa.k",0],["chidi.n",1],["zainab.y",0]],why:"POST means that something was sent to the page. Musa only opened it, and Zainab was blocked."},{k:"order",q:"Put the clean-up in order.",o:["Block the fake site and the sender","Remove the email from all 214 mailboxes","Reset passwords and end sessions for the people who were caught","Tell all staff what happened, and thank those who reported it"],why:"Stop new victims first, then help the ones who were caught, then teach everyone."},{k:"one",q:'Chidi is afraid and says, "Am I in trouble?" What do you say?',o:[['"No. Thank you for telling us. Let us fix it together"',1,"Next time, he will report in one minute instead of hiding it."],['"Yes, this goes to your manager"',0,"Nobody reported the next phishing email."],["Nothing. Close the ticket",0,"He had used the same password for his bank, and nobody told him to change it."]]}],end:"Opening a page is not the same as giving it a password. The web log told you who really needed help."},{id:"scan",title:"One machine is touching every server",sev:"High",urgent:1,asset:"10.20.0.15",about:"The firewall sees one internal machine trying many ports on 60 servers. It looks like an attacker looking around.",skills:["Checking before acting","False positives","Tuning an alert"],tabs:[{n:"Firewall log",lines:["13:00:01  10.20.0.15  ->  10.20.1.10   ports 1-1024   allowed","13:00:09  10.20.0.15  ->  10.20.1.11   ports 1-1024   allowed","13:00:17  10.20.0.15  ->  10.20.1.12   ports 1-1024   allowed","13:08:22  10.20.0.15  ->  10.20.1.70   ports 1-1024   allowed","13:08:30  10.20.0.15  no further traffic"]},{n:"Asset list",lines:["10.20.0.12   print-01     Printer server          owner: IT Support","10.20.0.15   vulnscan-01  Vulnerability scanner   owner: Security team","10.20.0.19   cctv-01      Camera recorder         owner: Facilities"]},{n:"Change calendar",lines:["Mon 22:00   Router update            approved   Network team","Thu 13:00   Monthly server scan      approved   Security team","Sat 08:00   Power test, Building B   approved   Facilities"]}],steps:[{k:"line",tab:1,q:"What is this machine? Click it in the asset list.",ok:[1],why:"10.20.0.15 is your own vulnerability scanner.",no:"Match the address in the alert."},{k:"line",tab:2,q:"It is Thursday, 13:00. Was this planned? Click the proof.",ok:[1],why:"The monthly scan was approved for exactly this time.",no:"Match the day and the time."},{k:"one",q:"What do you do with the alert?",o:[["Close it as expected activity, and write down why",1,"The next analyst can see your proof in ten seconds."],["Isolate the machine to be safe",0,"The monthly scan failed, and 60 servers went unchecked."],["Close it without a note",0,"The next analyst had to do all the work again."],["Wake the security manager",0,"She was not happy."]]},{k:"one",q:"This alert fires every month. What is the best fix?",o:[["Leave this scanner out of the rule, during its approved window only",1,"Less noise, and you still see it if someone misuses the scanner at 3 am."],["Turn the rule off",0,"Two weeks later, a real attacker scanned the network, and nobody saw it."],["Leave it. Analysts can ignore it",0,"People who ignore alerts every month also ignore the real one."]]}],end:"Not every scary alert is an attack. A good analyst proves it, writes it down, and makes the rule better."},{id:"cloud",title:"Customer files can be read by anyone",sev:"High",urgent:5,asset:"Storage: customer-forms",about:"A cloud check says that a storage folder with customer forms is open to the whole internet.",skills:["Reading cloud logs","Working out what leaked","Who must be told"],tabs:[{n:"Cloud log",lines:["Mon 16:20  dev-contractor  CreateFolder   customer-forms","Mon 16:41  dev-contractor  SetAccess      customer-forms   public = TRUE","Tue 02:13  anonymous       ListFiles      customer-forms   from 198.51.100.9","Tue 02:14  anonymous       GetFile        1,240 files      from 198.51.100.9","Tue 09:05  cloud-check     Alert          customer-forms is public"]},{n:"Sample file",text:`form_00218.pdf

Full name, phone number, home address, date of birth, photo of ID card`},{n:"Chat",text:`dev-contractor, Monday 16:39:
"The website cannot load the forms. I will open the folder so I can test. I will close it later."`}],steps:[{k:"one",q:"What is your first move?",o:[["Make the folder private now, and keep the logs",1,"The leak is closed, and you can still prove what happened."],["Delete the folder",0,"You destroyed the evidence and the customers' forms."],["Message the contractor and wait",0,"He was asleep. The folder stayed open for six more hours."]]},{k:"line",tab:0,q:"Click the line that shows the mistake.",ok:[1],why:'On Monday at 16:41, public access was turned on "to test".',no:"Which action changed who can read the folder?"},{k:"line",tab:0,q:"Did anyone take the files? Click the proof.",ok:[3],why:"Someone unknown downloaded 1,240 files at 02:14. This is a real leak, not only a risk.",no:"Looking at a list is not the same as taking the files."},{k:"many",q:"Who needs to hear about this today? Tick all.",o:[["The data protection officer",1],["Your manager and legal",1],["The public, on Twitter, from your own account",0],["The team that owns the website",1]],why:"ID cards were taken. In Nigeria, a leak that puts people at risk must be reported to the regulator within 72 hours, so the right people need to know today."},{k:"one",q:"How do you stop the next one?",o:[["Block public folders by default for every account",1,"Now one tired person cannot open a folder to the world."],["Ask developers to be more careful",0,"They were careful until the next deadline."],["Stop using the cloud",0,"The same mistake can happen on your own server."]]}],end:'"I will close it later" is how many leaks begin. The bad guys found it in under ten hours.'},{id:"ssh",title:"A web server is talking to an unknown address",sev:"High",urgent:5,asset:"WEB-03, public website",about:"WEB-03 is sending traffic to an address nobody knows, every five minutes.",skills:["Reading Linux logs","Finding what was left behind","Rebuild or clean"],tabs:[{n:"auth.log",lines:["03:11:07  sshd  Failed password for admin from 203.0.113.200","03:11:09  sshd  Failed password for admin from 203.0.113.200","03:11:12  sshd  Failed password for admin from 203.0.113.200","03:26:44  sshd  Accepted password for deploy from 203.0.113.200","03:27:30  sudo  deploy : COMMAND=/usr/bin/crontab -e","08:00:02  sshd  Accepted publickey for tolu from 10.20.4.8"]},{n:"crontab",lines:["0 1 * * *      /opt/site/rotate-logs.sh","30 2 * * 0     /opt/site/weekly-backup.sh","*/5 * * * *    /tmp/.x/sync.sh"]},{n:"Network log",lines:["08:05:00  WEB-03 -> 192.0.2.66:8443     1.2 KB","08:06:41  WEB-03 -> 10.20.1.30:5432     14 KB    (own database)","08:10:00  WEB-03 -> 192.0.2.66:8443     1.2 KB","08:15:00  WEB-03 -> 192.0.2.66:8443     1.2 KB"]}],steps:[{k:"line",tab:0,q:"Click the line where the attacker got in.",ok:[3],why:'After many failures, the same address logged in as "deploy" with a password.',no:"You want a login that worked, from the address that kept failing."},{k:"line",tab:1,q:"Something runs every five minutes. Click it.",ok:[2],why:"A hidden folder in /tmp, run every five minutes. It matches the traffic you saw.",no:"Match it to the times in the network log."},{k:"order",q:"Put your response in order.",o:["Isolate WEB-03 and copy its disk and memory","Move the website to a clean spare server","Change the deploy password and any keys on that server","Rebuild WEB-03 from a clean image"],why:"Cut the attacker off and save the proof, bring the website back for customers, close the door, then start clean."},{k:"one",q:'A colleague says: "Just delete the script, it is faster." What do you say?',o:[['"No. We rebuild. We cannot know what else they changed"',1,"The rebuild took two hours. The attacker had hidden a second way in, and it is gone too."],['"Good idea, delete it"',0,"The second way in was still there. They came back on Friday."],['"Leave it and watch"',0,"They read the customer database while you watched."]]},{k:"one",q:"What would have stopped this?",o:[["Allow keys only for SSH, and only from the office network",1,"There is no password left to guess, and nobody outside can knock."],["Rename the admin account",0,'They got in through "deploy", not "admin".'],["A longer welcome message",0,"Attackers do not read it."]]}],end:"A guessed password at 3 am, one line in crontab, and a quiet beat every five minutes. Small, regular traffic is worth a look."}];var dt,zr,ur,eh,Uo=!0,Uy,th=0,Ca=0,Fo=0,bs=i=>440*2**((i-69)/12);function Ht(i,e,t,n="sine",r=.2,s,a=zr){let o=dt.createOscillator(),c=dt.createGain();o.type=n,o.frequency.setValueAtTime(i,e),s&&o.frequency.exponentialRampToValueAtTime(s,e+t),c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(r,e+.008),c.gain.exponentialRampToValueAtTime(1e-4,e+t),o.connect(c).connect(a),o.start(e),o.stop(e+t+.05)}var nh;function Hr(i,e,t,n,r="highpass",s=zr){let a=dt.createBufferSource(),o=dt.createBiquadFilter(),c=dt.createGain();a.buffer=nh,o.type=r,o.frequency.value=n,c.gain.setValueAtTime(t,i),c.gain.exponentialRampToValueAtTime(1e-4,i+e),a.connect(o).connect(c).connect(s),a.start(i,Math.random()),a.stop(i+e)}var Fy=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],Fd=[0,,,0,,,7,,0,,12,,,10,,7];function By(){for(;Ca<dt.currentTime+.15;){let i=th%16,e=Fy[Math.floor(th/16)%4],t=Ca,n=e[0]-24;i%4===0&&Ht(110,t,.22,"sine",.34,45,ur),Hr(t,.05,i%2?.05:.025,7500,"highpass",ur),(i===4||i===12)&&Hr(t,.12,.06,1800,"bandpass",ur),Fd[i]!==void 0&&(th%64>15||Fo)&&Ht(bs(n+Fd[i]+12),t,.3,"triangle",.3,bs(n+Fd[i]+11.6),ur),(i===0||i===6||i===11)&&e.forEach((r,s)=>Ht(bs(r+(Fo?0:12)),t+s*.012,.5,"triangle",.035,null,ur)),Fo&&i%2===0&&Ht(bs(n+24+(i%8?0:1)),t,.12,"sawtooth",.03,null,ur),Ca+=Fo?.125:.134,th++}}var Fe={start(){if(dt){dt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;dt=new i,zr=dt.createGain(),zr.gain.value=Uo?.7:0;let e=dt.createDynamicsCompressor();zr.connect(e).connect(dt.destination),ur=dt.createGain(),ur.gain.value=.5,ur.connect(zr),nh=dt.createBuffer(1,dt.sampleRate*2,dt.sampleRate);let t=nh.getChannelData(0);for(let a=0;a<t.length;a++)t[a]=Math.random()*2-1;let n=dt.createBufferSource();n.buffer=nh,n.loop=!0;let r=dt.createBiquadFilter();r.type="bandpass",r.frequency.value=500;let s=dt.createGain();s.gain.value=0,n.connect(r).connect(s).connect(zr),n.start(),eh={f:r,g:s},Ca=dt.currentTime+.1,Uy=setInterval(()=>{dt.state==="running"&&(Ca<dt.currentTime-.5&&(Ca=dt.currentTime),By())},50)},pause(i){dt&&(i?dt.suspend():dt.resume())},toggle(){return Uo=!Uo,dt&&zr.gain.setTargetAtTime(Uo?.7:0,dt.currentTime,.05),Uo},tense(i){Fo=i},wind(i){eh&&(eh.g.gain.setTargetAtTime(i*.11,dt.currentTime,.1),eh.f.frequency.setTargetAtTime(350+i*700,dt.currentTime,.1))},play(i){if(!dt||dt.state!=="running")return;let e=dt.currentTime;({shot(){Ht(900,e,.12,"square",.05,260)},hit(){Ht(320,e,.1,"square",.08,90),Hr(e,.08,.1,1500,"bandpass")},boom(){Ht(150,e,.5,"sine",.4,32),Hr(e,.5,.28,700,"lowpass")},hurt(){Ht(200,e,.25,"sawtooth",.12,70)},ring(){Ht(988,e,.1,"triangle",.14),Ht(1319,e+.07,.2,"triangle",.14)},right(){[72,76,79,84].forEach((t,n)=>Ht(bs(t),e+n*.08,.35,"triangle",.2))},wrong(){Ht(233,e,.3,"triangle",.22,175),Ht(185,e+.2,.45,"triangle",.22,130)},open(){[60,67,72].forEach((t,n)=>Ht(bs(t),e+n*.06,.3,"sine",.15))},alarm(){for(let t=0;t<3;t++)Ht(660,e+t*.34,.16,"square",.05),Ht(495,e+t*.34+.17,.16,"square",.05)},win(){[60,64,67,72,76,79,84].forEach((t,n)=>Ht(bs(t),e+n*.1,.7,"triangle",.2))},crash(){Hr(e,1.9,.5,420,"lowpass"),Hr(e+.1,1.1,.16,1400,"bandpass"),Ht(85,e,1.3,"sine",.45,26)},power(){Ht(180,e,.4,"sawtooth",.12,720),Hr(e,.3,.1,900,"bandpass")},dash(){Hr(e,.28,.2,1100,"bandpass"),Ht(300,e,.2,"sine",.1,900)},talk(){[523,659,587].forEach((t,n)=>Ht(t,e+n*.07,.08,"triangle",.12))},click(){Ht(620,e,.06,"sine",.12)}})[i]()}};var He=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},Bd=i=>{i=i.slice();for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i};function Xm(i,{easy:e,onEnd:t,onQuit:n}){let r={score:0,damage:0,first:0,steps:0,done:[],miss:[]},s=Date.now(),a=null,o=0,c=0,l=0,h,u;i.replaceChildren(),i.hidden=!1;let d=He("header","dk-bar"),p=He("b","","Security desk"),g=He("span","dk-time"),v=He("span","dk-sc"),m=He("div","dk-dm"),y=He("button","","Leave");m.innerHTML="<span>Damage</span><div><i></i></div>",d.append(p,g,v,m,y);let x=He("main","dk-main");i.append(d,x),y.onclick=()=>{clearInterval(u),i.hidden=!0,i.replaceChildren(),n()};let f=()=>{let re=Math.floor((Date.now()-s)/1e3);g.textContent=`${String(Math.floor(re/60)).padStart(2,"0")}:${String(re%60).padStart(2,"0")}`};u=setInterval(f,1e3),f();let _=()=>{v.textContent=r.score.toLocaleString("en")+" points",m.querySelector("i").style.width=r.damage+"%",m.classList.toggle("bad",r.damage>=50)},M=()=>Qc.filter(re=>!r.done.includes(re.id));function E(){a=null,_(),x.className="dk-main q",x.replaceChildren();let re=M();if(!re.length)return Me();x.append(He("h2","",r.done.length?`${re.length} alert${re.length>1?"s":""} left`:"Your shift has started"),He("p","",r.done.length?"Which one next? Open the most dangerous one first.":`You are the security analyst on duty. ${re.length} alerts are waiting. Read them all, then open the most dangerous one first.`));let he=He("div","dk-q");(h||=Bd(Qc)).filter(ue=>re.includes(ue)).forEach(ue=>{let J=He("button");J.append(He("span","sev "+ue.sev.toLowerCase(),ue.sev),He("b","",ue.title),He("span","as",ue.asset),He("span","ab",ue.about)),J.onclick=()=>R(ue),he.append(J)}),x.append(he),x.querySelector("button").focus({preventScroll:!0}),i.scrollTop=0}function R(re){let he=Math.max(...M().map(J=>J.urgent)),ue=re.urgent===he;a=re,o=0,c=0,l=0,ue?r.score+=100:r.damage=Math.min(100,r.damage+4),Fe.play(ue?"ring":"click"),G(ue?"Good choice. This is the most urgent alert here. +100":"Another alert was more urgent, so it did some damage while it waited.",ue)}let k,P;function G(re,he){_(),x.className="dk-main c",x.replaceChildren(),k=He("section","dk-ev"),P=He("section","dk-task"),x.append(k,P),i.scrollTop=0;let ue=a.steps[o];ue?.k==="line"&&(c=ue.tab),H(),P.append(He("span","dk-case",`${a.title}`)),re&&P.append(He("p","dk-msg "+(he?"g":"r"),re)),o||P.append(He("p","ab",a.about)),F(ue)}function H(){let re=a.steps[o],he=re?.k==="line";k.replaceChildren();let ue=He("div","dk-tabs");a.tabs.forEach((K,Ee)=>{let Ae=He("button",Ee===c?"on":"",K.n);Ae.onclick=()=>{c=Ee,Fe.play("click"),H()},ue.append(Ae)}),k.append(ue);let J=a.tabs[c],ge=He("div","dk-log"+(J.text?" txt":""));J.text?ge.textContent=J.text:J.lines.forEach((K,Ee)=>{let Ae=He(he&&re.tab===c&&!re.shut?"button":"div","ln");Ae.append(He("i","",String(Ee+1)),He("span","",K)),re?.hit?.includes(Ee)&&re.tab===c&&Ae.classList.add("hit"),Ae.tagName==="BUTTON"&&(Ae.onclick=()=>V(re,Ee,Ae)),ge.append(Ae)}),k.append(ge)}function F(re){delete re.shut,delete re.hit,l=0,P.append(He("small","",`Step ${o+1} of ${a.steps.length}`),He("h2","",re.q));let he=He("div","dk-a");if(P.append(he),re.k==="line"&&he.append(He("p","dk-tip","Pick the line in the evidence.")),H(),re.k==="one"&&Bd(re.o).forEach(ue=>{let J=He("button","",ue[0]);J.onclick=()=>{J.disabled=!0,ue[1]?(J.classList.add("ok"),$(he),ce(re,ue[2])):(J.classList.add("no"),j(re,ue[2],ue[0]))},he.append(J)}),re.k==="many"){let ue=new Set;re.o.forEach((ge,K)=>{let Ee=He("button","tick",ge[0]);Ee.setAttribute("aria-pressed","false"),Ee.onclick=()=>{ue.has(K)?ue.delete(K):ue.add(K),Ee.classList.toggle("on",ue.has(K)),Ee.setAttribute("aria-pressed",ue.has(K))},he.append(Ee)});let J=He("button","main","Confirm");J.onclick=()=>{if(!ue.size)return;if(re.o.every((K,Ee)=>!!K[1]===ue.has(Ee)))[...he.children].forEach((K,Ee)=>re.o[Ee]?.[1]&&K.classList.add("ok")),$(he),ce(re,re.why);else{let K=re.o.some((Ae,S)=>Ae[1]&&!ue.has(S)),Ee=re.o.some((Ae,S)=>!Ae[1]&&ue.has(S));j(re,K&&Ee?"One is missing, and one should not be there.":K?"Someone or something is missing.":"One of these should not be there.")}},he.append(J)}if(re.k==="order"){let ue=[],J=Bd(re.o);J.every((ge,K)=>ge===re.o[K])&&(J=[J[1],J[0],...J.slice(2)]),he.append(He("p","dk-tip","Tap them from first to last.")),J.forEach(ge=>{let K=He("button","ord");K.append(He("i","",""),He("span","",ge)),K.onclick=()=>{re.o[ue.length]===ge?(ue.push(ge),K.firstChild.textContent=ue.length,K.classList.add("ok"),K.disabled=!0,Fe.play("ring"),ue.length===re.o.length&&ce(re,re.why)):(K.classList.add("shake"),setTimeout(()=>K.classList.remove("shake"),400),j(re,"Something else has to happen before that."))},he.append(K)})}}let $=re=>[...re.children].forEach(he=>he.disabled=!0);function V(re,he,ue){re.ok.includes(he)?(re.hit=re.ok,re.shut=!0,H(),ce(re,re.why)):(ue.classList.add("miss"),ue.disabled=!0,j(re,re.no))}function X(re,he){P.querySelector(".dk-note")?.remove();let ue=He("div","dk-note "+(he?"g":"r"));return ue.setAttribute("role","status"),ue.append(He("b","",he?re[0]:"Not quite"),He("p","",re[1])),P.append(ue),ue}function j(re,he,ue){l++,r.damage=Math.min(100,r.damage+(re.k==="one"?9:5)),_(),Fe.play("wrong"),l===1&&r.miss.push({t:re.q,a:ue?`You chose: ${ue}`:"You needed another try",why:he}),X(["",he+(e||l>1?" Try again.":"")],!1).scrollIntoView({block:"nearest",behavior:"smooth"})}function ce(re,he){r.steps++,l||r.first++;let ue=Math.max(50,300-l*100);r.score+=ue,_(),Fe.play("right");let J=X([`Right. +${ue}`,he],!0),ge=He("button","main",o+1<a.steps.length?"Next step":"Close the case");ge.onclick=()=>{o++,o<a.steps.length?G():te()},J.append(ge),ge.focus({preventScroll:!0}),J.scrollIntoView({block:"nearest",behavior:"smooth"})}function te(){r.done.push(a.id),r.score+=200,_(),Fe.play("win"),x.className="dk-main e",x.replaceChildren(He("h2","","Case closed. +200"),He("p","big",a.end));let re=He("div","dk-sk");re.append(He("span","","You practised:")),a.skills.forEach(ge=>re.append(He("b","",ge)));let he=He("button","main",M().length?"Back to the alerts":"End my shift");he.onclick=E;let ue=He("button","","End my shift now");ue.onclick=Me;let J=He("div","go");J.append(he),M().length&&J.append(ue),x.append(re,J),he.focus(),i.scrollTop=0}function Me(){clearInterval(u),r.score+=Math.round((100-r.damage)*5*r.done.length/Qc.length),r.secs=Math.round((Date.now()-s)/1e3),i.hidden=!0,i.replaceChildren(),t(r)}return E(),{S:r,get step(){return a?.steps[o]},close:()=>clearInterval(u)}}var Ra={rush:"2-minute rush",survive:"Survival",daily:"Daily challenge",soc:"Security desk",patrol:"Patrol",open:"Open city"},zd=()=>location.origin+location.pathname.replace(/index\.html$/,""),Bo='Gabarito, "Trebuchet MS", sans-serif',ih=i=>String(i||"").replace(/[^\p{L}\p{N} .'-]/gu,"").trim().slice(0,14),jm=()=>zd().replace(/^https?:\/\//,"").replace(/\/$/,""),Hd=(i,e,t,n,r)=>`${zd()}?m=${i}&s=${e}${r?`&v=${r.right}-${r.adv}-${r.bots}${r.q.length?"&q="+r.q.slice(0,12).join(","):""}`:""}${n==="pro"?"&l=pro":""}${t?"&by="+encodeURIComponent(t):""}`,Zm=i=>`${zd()}?ask=${i}`;function $m(){let i=new URLSearchParams(location.search),e=i.get("m"),t=Math.floor(Number(i.get("s"))),n=/^(\d{1,3})-(\d{1,3})-(\d{1,4})$/.exec(i.get("v")||""),r=(i.get("q")||"").split(",").filter(s=>/^[a-z]+(\.[a-z]+)?\.\d+$/.test(s)).slice(0,12);return{ask:i.get("ask")||"",duel:Ra[e]&&e!=="open"&&t>0&&t<1e7?{m:e,s:t,l:i.get("l")==="pro"?"pro":"rookie",by:ih(i.get("by")),v:n&&{right:+n[1],adv:+n[2],bots:+n[3]},q:r}:null}}var rh=()=>new Date(Date.now()+36e5).toISOString().slice(0,10);function Km(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Ym(i,e,t){let n=[],r="";for(let s of e.split(" "))r&&i.measureText(r+" "+s).width>t?(n.push(r),r=s):r=r?r+" "+s:s;return n.push(r),n}function Jm(i){let e=document.createElement("canvas");e.width=1080,e.height=1920;let t=e.getContext("2d");if(t.fillStyle="#06130f",t.fillRect(0,0,1080,1920),i){let n=Math.max(1080/i.width,1920/i.height);t.drawImage(i,(1080-i.width*n)/2,(1920-i.height*n)/2,i.width*n,i.height*n)}return[e,t]}function Qm(i,e,t,n){i.save(),i.translate(e,t),i.scale(n/100,n/100),i.lineCap=i.lineJoin="round",i.lineWidth=11,i.strokeStyle="#fff",i.beginPath(),i.arc(46,46,30,0,7),i.stroke(),i.fillStyle="#19c37d";for(let r of[37,55])i.beginPath(),i.arc(r,40,4.8,0,7),i.fill();i.strokeStyle="#19c37d",i.lineWidth=9.5,i.stroke(new Path2D("M36 54Q46 64 56 54L82 82")),i.restore()}var Nn=(i,e,t,n,r,s,a=800,o="center")=>{i.font=`${a} ${r}px ${Bo}`,i.fillStyle=s,i.textAlign=o,i.fillText(e,t,n)},Od=(i,e,t,n,r,s,a)=>{i.fillStyle=a,i.beginPath(),i.roundRect(e,t,n,r,s),i.fill()};function eg(i,e){Od(i,90,1640,900,150,44,"#19c37d"),Nn(i,e,540,1708,50,"#04140d",800);let t=46;for(i.font=`800 ${t}px ${Bo}`;i.measureText(jm()).width>820;)i.font=`800 ${--t}px ${Bo}`;Nn(i,jm(),540,1764,t,"#04140d",700)}function tg(i,e){let[t,n]=Jm(i),r=n.createLinearGradient(0,0,0,1920);r.addColorStop(0,"#06130fd9"),r.addColorStop(.3,"#06130f40"),r.addColorStop(.5,"#06130f66"),r.addColorStop(.72,"#06130ff2"),n.fillStyle=r,n.fillRect(0,0,1080,1920),Qm(n,330,96,92),Nn(n,"Padi Patrol",434,164,66,"#fff",900,"left"),Nn(n,Ra[e.mode]+(e.day?`, ${e.day}`:""),540,268,46,"#ffc53d",700),e.name&&Nn(n,`${e.name} scored`,540,1080,58,"#fff",700),n.shadowColor="#000a",n.shadowBlur=30,Nn(n,e.score.toLocaleString("en"),540,1290,230,"#ffc53d",900),n.shadowBlur=0,Nn(n,e.rank,540,1372,54,"#7dffc4",800);let s=900/e.stats.length;return e.stats.forEach(([a,o],c)=>{Nn(n,String(a),90+s*(c+.5),1482,64,"#fff",800),Nn(n,o,90+s*(c+.5),1530,34,"#b9d2c7",500)}),eg(n,"Can you beat me? Play free"),t}function ng(i,e,t){let[n,r]=Jm(i);r.fillStyle="#06130fb8",r.fillRect(0,0,1080,1920),Qm(r,330,96,92),Nn(r,"Padi Patrol",434,164,66,"#fff",900,"left"),Nn(r,"What would you do?",540,280,54,"#ffc53d",800);let s=66,a;do r.font=`800 ${s}px ${Bo}`,a=Ym(r,e.t,880),s-=4;while(a.length*(s+14)>560);s+=4;let o=400;a.forEach(u=>{Nn(r,u,90,o,s,"#fff",800,"left"),o+=s+14});let c=1600-o-20,l=Math.min(210,c/t.length-24),h=["#17728a","#b56a00","#c43d4b","#4b55c4"];return o+=6,t.forEach((u,d)=>{Od(r,80,o,920,l,34,h[d]),Od(r,104,o+l/2-38,76,76,20,"#0003"),Nn(r,"ABCD"[d],142,o+l/2+18,50,"#fff",800);let p=46,g;do r.font=`700 ${p}px ${Bo}`,g=Ym(r,u,760),p-=3;while(g.length*(p+8)>l-24);p+=3,g.forEach((v,m)=>Nn(r,v,210,o+l/2+p*.34+(m-(g.length-1)/2)*(p+6),p,"#fff",700,"left")),o+=l+24}),eg(r,"Tap the link for the answer"),n}var Oy=i=>new Promise(e=>i.toBlob(e,"image/jpeg",.9));async function Gd(i,e,t,n,r){let s=await Oy(e),a=URL.createObjectURL(s),o=new File([s],r,{type:"image/jpeg"}),c=`${t} ${n}`;i.innerHTML='<div class="shr"><img alt="The picture to share"><div class="shb"></div></div>',i.querySelector("img").src=a;let l=i.querySelector(".shb"),h=(g,v,m)=>{let y=document.createElement("button");return y.textContent=g,m&&(y.className="main"),y.onclick=()=>v(y),l.append(y),y},u=async(g,v)=>{let m=g.textContent;try{await navigator.clipboard.writeText(v),g.textContent="Copied"}catch{g.textContent="Could not copy"}setTimeout(()=>g.textContent=m,1800)},d=navigator.canShare?.({files:[o]});d&&h("Share picture",async()=>{try{await navigator.share({files:[o],text:c})}catch{}},!0),h("Save picture",()=>{let g=document.createElement("a");g.href=a,g.download=r,g.click()},!d),h("Send on WhatsApp",()=>window.open("https://wa.me/?text="+encodeURIComponent(c),"_blank","noopener")),h("Copy link",g=>u(g,c));let p=document.createElement("p");p.textContent="For your Status: post the picture, and paste the link as the caption.",l.append(p)}var ye=i=>document.getElementById(i),qt=document.body,Sh=/[?&]test/.test(location.search),Ss=matchMedia("(prefers-reduced-motion:reduce)").matches,Wi=matchMedia("(pointer:coarse)").matches;Wi&&qt.classList.add("touch");var nn=(i,e,t)=>Math.min(t,Math.max(e,i)),Ut=(i=0,e=0,t=0)=>new T(i,e,t),Yd=i=>{for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i},At={get(i){try{return JSON.parse(localStorage.getItem("padipatrol."+i))}catch{return null}},set(i,e){try{localStorage.setItem("padipatrol."+i,JSON.stringify(e))}catch{}}},jn;try{jn=new qc({canvas:ye("view"),antialias:!Wi,powerPreference:"high-performance"})}catch{throw ye("loadt").textContent="This device or browser cannot show 3D graphics. Try the latest Chrome, Edge or Safari, and check that hardware acceleration is on.",new Error("no webgl")}jn.toneMapping=ha;jn.toneMappingExposure=.92;var Mt=new Js,Ge=new an(62,1,.3,5e3);Mt.fog=new so(xs.fog,.0011);var dg=new oa("#ffbd80",4.6);dg.position.copy(It.uL.value).multiplyScalar(100);var pg=new oa("#9fc4e8",.9);pg.position.set(60,40,60);Mt.add(dg,pg,new Mo("#a9c4dd","#8a6a52",.95));var _i,ig,dh,Go,Vo,zy=0,rg=9,ph=0,Sn=At.get("q")??(Wi?1:2);function jo(){let i=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,[1,1.35,1.75][Sn])*(Sn>1?1-.17*ph:1);jn.setPixelRatio(t),jn.setSize(i,e,!1),Ge.aspect=i/e,Ge.updateProjectionMatrix(),_i?.dispose(),_i=null,Go?.dispose(),Vo?.dispose(),Go=Vo=null,It.uQ.value=Sn,It.uDyn.value=0,It.uRefY.value=-99,It.tRef.value=It.tDyn.value=null,Sn&&(Sn>1&&bi&&(Go=Sm(Mt,jn),It.uDyn.value=1,Vo=Tm(Mt,jn,Math.round(i*t*.5),Math.round(e*t*.5),[bi.water,bt.root])),_i=new Yc(jn,new Vt(i*t,e*t,{type:fn,samples:Sn>1?ph?2:4:0})),_i.setPixelRatio(t),_i.setSize(i,e),_i.addPass(new Zc(Mt,Ge)),ig=new _a(new ve(i/2,e/2),.3,.6,1.25),dh=Em(Sn>1?28:12),_i.addPass(dh),_i.addPass(ig),_i.addPass(new $c))}addEventListener("resize",jo);function Th(i){if(Go&&Go.render(me),Vo){let e=me.y<60&&Math.abs(me.z)>146?0:-1.2;Ge.position.y>e+.1&&(++zy%2||e!==rg)&&(Vo.render(Ge,e),rg=e)}dh&&dh.aim(Ge,Nt.uSun.value,Nt.uTime.value),_i?_i.render(i):jn.render(Mt,Ge)}var bi,bt,We,Gi,gn,Zd,ut,rt=[],Ts=[],Un=[],Mi=[],me=Ut(0,90,60),Kt=Ut(),Lt=Math.PI*.15,ci=0,gr=Lt,wi=0,sh=62,Oi=Ut(),I={mode:"menu",lvl:"rookie",idx:-1,order:[],score:0,streak:0,chain:0,chainT:0,bestChain:0,time:120,lives:3,wave:0,gap:0,city:100,shield:100,asked:0,right:0,missed:[],need:2,got:0,used:new Set,bag:[],t:0,best:0,stopped:0},Ve="none",wn=0,Wt=!1,vn=null,rn=Ut(),Hy=1,$n=!1,Pa=0,$d=0,mr=0,Kd=16,Yn={dash:0,spin:0,slam:0,power:0,wall:0,freeze:0,hole:0,drones:0},sp={dash:.9,spin:1.3,slam:2.2,power:3,wall:12,freeze:14,hole:18,drones:22},Es=new Set,li=Ut(0,0,-1),ah=Ut(),pr=0,Vd=0,Oo=0,Ia=!1,oi=!1,cn=null,Jd=1,fg=-9,zi=0,zo=0,Gr=null,Zn=null,Eh=[],In=$m(),Yo=()=>I.mode!=="patrol"&&I.mode!=="menu",ch=()=>I.mode==="rush"||I.mode==="daily",fh=()=>Yo()?1+Math.min(4,Math.floor(I.chain/5))*.5:1;function Qd(i){Yo()&&(I.chain++,I.chainT=4,I.bestChain=Math.max(I.bestChain,I.chain)),I.score+=Math.round(i*fh())}var Ah=(...i)=>{i[0]!=="fly"&&dp(),qt.className=[Wi||qt.classList.contains("touch")?"touch":"",...i].join(" ").trim()},sg,Gt=(i,e="",t=2300)=>{let n=ye("toast");n.textContent=i,n.className="on "+e,clearTimeout(sg),sg=setTimeout(()=>n.className=e,t)},mg=new Pi(.2,2.4,4,8).rotateX(Math.PI/2),ap=new yt({color:"#1f9dff",fog:!1});ap.color.multiplyScalar(2.1);var gg=new xt(.8,12,10),vg=new Vn({color:"#5c0010",emissive:"#ff1030",emissiveIntensity:.75,roughness:.25,fog:!1}),yg=new Ot(4.2,.38,12,44),op=new yt({color:"#ffc53d"});op.color.multiplyScalar(1.6);function Vr(i,e){let t=Om(Zd);t.scale.setScalar(1.35),Mt.add(t),rt.push({m:t,hp:3,a:Math.random()*6.28,r:e*(.8+Math.random()*.5),y:(Math.random()-.5)*13,v:(.35+Math.random()*.4)*(Math.random()<.5?-1:1),t:1.5+Math.random()*3,at:i,in:0})}var xg=(i,e,t=30,n=1,r=4)=>{let s=new Ne(gg,vg);s.position.copy(i),s.scale.setScalar(n),Mt.add(s),Un.push({m:s,d:e,v:t,t:r})},Hi=(i,e)=>{Mt.remove(i[e].m),i.splice(e,1)},_g=()=>{for(let i of[rt,Ts,Un,Mi])for(;i.length;)Hi(i,0)};function Gy(i){for(;Mi.length;)Hi(Mi,0);let e=me.clone(),t=6,n=Ut(i.z-e.z,0,e.x-i.x).normalize();for(let r=1;r<=t;r++){let s=r/(t+1),a=e.clone().lerp(i,s).addScaledVector(n,Math.sin(s*6.28)*30);a.y=Math.max(Ur(a.x,a.z,8)+14,e.y*(1-s)+i.y*s+Math.sin(s*3.14)*24);let o=new Ne(yg,op);o.position.copy(a),o.rotation.y=Math.atan2(i.x-e.x,i.z-e.z),Mt.add(o),Mi.push({m:o})}}function qr(i){let e=i===!0?"open":i||"patrol";i=e!=="patrol",vn=null,Zg(),I.rng=null,I.usedA=new Set,lp(),Fe.start(),_g(),ut.reset(i,i&&e!=="survive",e==="survive"),Ih(),Es.clear();for(let t in Yn)Yn[t]=0;if(Ia=!1,pr=Oo=0,cn=null,gn.g.visible=Gi.g.visible=!1,Nt.uAtk.value.set(0,0,0,0),Nt.uHeal.value.set(0,0,0,0),I.lvl=document.querySelector("[name=lvl]:checked").value,At.set("lvl",I.lvl),Object.assign(I,{mode:e,end:0,goodAdv:0,asks:[],dq:In.duel?.m===e?In.duel.q.slice():[],gi:0,gn:0,lvlN:1,beaten:0,helped:0,smashed:0,squad:14,idx:-1,order:Yd(Aa.map(t=>t.id)).slice(0,5),score:0,streak:0,chain:0,chainT:0,bestChain:0,time:120,lives:3,wave:0,gap:0,city:100,shield:100,asked:0,right:0,missed:[],used:new Set,bag:[],t:0,stopped:0}),me.set(-150,120,40),Kt.set(0,0,0),Lt=gr=-1.9,ci=0,Wt=!1,$n=!1,Hy=1,Ve="none",Kd=16,ye("keys").style.opacity=1,ye("panel").hidden=ye("quiz").hidden=!0,Ah("fly"),Oi.copy(me).add(Ut(0,5,12)),ye("view").focus?.(),ye("guide").hidden=!!i,qt.classList.toggle("open",i),qt.classList.toggle("timed",e==="rush"||e==="daily"),Fe.tense(0),i)if(me.set(-155,26,214),Lt=gr=-Math.PI/2,Oi.copy(me),bg(),e==="open")Gt("Welcome to the open city"),wg(!0);else if(e==="survive")Eg();else{if(Vi=null,e==="rush"){let t=qr.n=(qr.n||0)+1;Wm().then(n=>{t===qr.n&&(Vi=n)})}e==="daily"&&(I.rng=Km("padi "+rh()+I.lvl)),Gt(In.duel?.m===e?`Beat ${In.duel.s.toLocaleString("en")}`:"2 minutes. Go!"),Tg()}else Mg()}function bg(){for(;Mi.length<14;){let i=(Math.random()-.5)*1e3,e=(Math.random()-.5)*1e3,t=new Ne(yg,op);t.position.set(i,Ur(i,e,8)+15+Math.random()*45,e),t.rotation.y=Math.random()*3,Mt.add(t),Mi.push({m:t})}}function Mg(){if(I.idx++,I.got=0,I.need=2,I.idx>=I.order.length)return Lg();vn=Aa.find(i=>i.id===I.order[I.idx]),rn.set(vn.x,vn.top+16,vn.z),Gi.g.position.copy(rn),Gi.g.visible=!0,Gi.shield.visible=!0,Nt.uAtk.value.set(vn.x,0,vn.z,6),Ve="travel",wn=0;for(let i=0;i<3+I.idx;i++)Vr(rn,17);Gy(rn),Fe.play("alarm"),Gt(I.idx?"New attack":"The city is under attack","bad",2200),Xr()}var mh=[["help",i=>1+(i>2),i=>i>1?`Help ${i} people with a ? over their head`:"Help someone with a ? over their head",Wi?"Walk up to them and tap the yellow button":"Walk up to them and press E"],["bot",i=>2+i,i=>`Beat ${i} bad bots`,"They walk the streets. Aim and shoot"],["smash",i=>2+Math.min(4,i),i=>`Smash ${i} buildings`,"Shoot, dash, slam or use Power. Everyone is out, and they grow back"],["ring",i=>3+i,i=>`Fly through ${i} gold rings`,"Yellow dots on the radar"],["heavy",i=>1+(i>4),i=>i>1?`Beat ${i} giant bots`:"Beat a giant bot","It is big, slow and tough. Power works well"]];function wg(i){if(i||(I.gi++,I.lvlN++),I.gn=0,I.need2=mh[I.gi%5][1](I.lvlN),mh[I.gi%5][0]==="heavy")for(let e=0;e<I.need2;e++)ut.spawnBot(me,!0);Sg()}function Sg(){let i=mh[I.gi%5];ye("mname").textContent=i[2](I.need2),ye("mtext").textContent=`${i[3]}. ${I.gn} of ${I.need2}`,ye("mbar").firstElementChild.style.width=I.gn/I.need2*100+"%"}var gh=(i,e)=>{let t=ye(i);t.textContent!==e&&(t.textContent=e)};function Tg(){let i=Math.max(0,Math.ceil(I.time));gh("mname",`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`);let e=In.duel?.m===I.mode&&In.duel;gh("mtext",e?I.score>e.s?`You are beating ${e.by||"your friend"}`:`${(e.s-I.score).toLocaleString("en")} more to beat ${e.by||"your friend"}`:"Right answers add 10 seconds, rings add 3"),ye("mbar").firstElementChild.style.width=nn(I.time/120,0,1)*100+"%",qt.classList.toggle("late",I.time<11)}function Eg(){I.wave++,I.lvlN=I.wave,I.gap=0;let i=I.wave;for(let e=0;e<Math.min(8,i);e++)ut.spawnBot(me,e<Math.floor(i/3));if(i!==1){let e=Ut(me.x+60,Math.max(me.y,30)+14,me.z);for(let t=0;t<Math.min(6,i);t++)Vr(e,12)}Gt(`Wave ${i}`,"bad",1700),Fe.play("alarm"),Ag()}function Ag(){let i=rt.length+ut.bots.length;gh("mname",`Wave ${I.wave}`),gh("mtext",`${i} left. ${I.lives} ${I.lives===1?"life":"lives"}`),ye("mbar").firstElementChild.style.width=nn(i/Math.max(1,Math.min(8,I.wave)+(I.wave>1?Math.min(6,I.wave):0)),0,1)*100+"%"}var Vy=[[0,"Rookie"],[1500,"Street defender"],[4e3,"City guardian"],[8e3,"Cyber hero"],[14e3,"City legend"]],Cg=i=>Vy.filter(e=>i>=e[0]).pop()[1];function Ch(){Ge.view?.enabled&&(Ge.clearViewOffset(),Lt=-1.9),bt.root.rotation.y=Lt;let i=Ge.position.clone(),e=Ge.quaternion.clone(),t=Ge.fov;ct.set(me.x-Math.sin(Lt)*7.4,me.y+.5,me.z-Math.cos(Lt)*7.4),!Fr(ct.x,ct.y,ct.z)&&ct.y>.8&&(Ge.position.copy(ct),Ge.fov=58,Ge.updateProjectionMatrix(),Ge.lookAt(me.x,me.y-.9,me.z)),Ge.updateMatrixWorld(),bt.root.visible=!0,bt.root.position.copy(me),bt.walk=-1,bt.spin=bt.barrel=bt.dive=0;for(let o=0;o<24;o++)bt.update(.05,.04,0,0,Ss);Zn&&(Zn.visible=!1),Eh.forEach(o=>o.visible=!1),Th(.016);let n=jn.domElement,r=document.createElement("canvas"),s=Math.min(1920,n.height),a=Math.min(n.width,Math.round(n.height*.75))*s/n.height;return r.width=a,r.height=s,r.getContext("2d").drawImage(n,(n.width-a*n.height/s)/2,0,a*n.height/s,n.height,0,0,a,s),Ge.position.copy(i),Ge.quaternion.copy(e),Ge.fov=t,Ge.updateProjectionMatrix(),r}var Rg=i=>{let e=[...new Map(I.missed.map(n=>[n.t,n])).values()];if(!e.length)return;let t=document.createElement("details");t.innerHTML="<summary>Go over what you missed</summary><ul></ul>",e.forEach(n=>{let r=document.createElement("li"),s=document.createElement("b");s.textContent=n.a+". ",r.append(n.t+" ",s,n.why),t.lastChild.append(r)}),i.append(t)};function vh(){Ve="done",Wt=!1,$n=!1,qt.classList.remove("late"),Fe.tense(0),Fe.play("win");let i=I.mode,e=I.score,t=Ch(),n=i==="open"?"best.open":`best.${i}.${I.lvl}`,r=At.get(n)||0;e>r&&At.set(n,e),Ah();let s=In.duel?.m===i?In.duel:null,a=`day.${rh()}.${I.lvl}`,o=i==="daily"?At.get(a):null;i==="daily"&&o===null&&At.set(a,e);let c=i==="survive"?[[I.wave,"waves"],[I.beaten,"bots beaten"],[I.right,"right answers"]]:[[I.beaten,"bots beaten"],[I.smashed,"smashed"],[I.right,"right answers"]],l=i==="rush"&&Vi&&e>0&&(Wo.length<3||e>Wo[Wo.length-1].score),h=u=>u===!0?Zo(i,e,c,t,h):qi(s?e>s.s?`You beat ${s.by||"your friend"}`:`${s.by||"Your friend"} is still ahead`:Ra[i],d=>{if(d.innerHTML='<div class="big"></div><p class="rk"></p><p></p><div class="row"></div>',d.children[0].textContent=e.toLocaleString("en"),d.children[1].textContent=Cg(e),d.children[2].textContent=s?`Their score is ${s.s.toLocaleString("en")}.`:o?`Your score for today is ${o.toLocaleString("en")}. The first try counts, so this one was practice.`:e>r?"New best score on this device.":`Your best is ${r.toLocaleString("en")}.`,[...c,[I.bestChain,"best chain"]].forEach(([p,g])=>{let v=document.createElement("span"),m=document.createElement("b");m.textContent=p,v.append(m,g),d.querySelector(".row").append(v)}),s?.v){let p=document.createElement("table");p.className="vs";let g=(m,y,x)=>{let f=p.insertRow();[[y,y>x],[m],[x,x>y]].forEach(([_,M],E)=>{let R=f.insertCell();R.textContent=typeof _=="number"?_.toLocaleString("en"):_,M&&(R.className="w")})},v=p.insertRow();["You","",s.by||"Friend"].forEach(m=>{let y=document.createElement("th");y.textContent=m,v.append(y)}),g("Score",e,s.s),g("Right answers",I.right,s.v.right),g("Good advice",I.goodAdv,s.v.adv),g("Robots beaten",I.beaten,s.v.bots),d.querySelector(".row").replaceWith(p),d.children[2].hidden=!0}Rg(d)},[...l&&Vi?[["Put me in the weekly top 3",()=>Wy(e,h),1]]:[],[i==="rush"?"Challenge a friend":"Share my score",()=>Zo(i,o||e,c,t,h),!(l&&Vi)],["Play again",()=>qr(i)],["Main menu",Rh]]);h()}var Wo=[],Vi=null;function ep(i){if(!Array.isArray(i))return;Wo=i,lp();let e=ye("top3");e.hidden=!1,e.replaceChildren();let t=document.createElement("b");if(t.textContent="Top 3 this week, 2-minute rush",e.append(t),!i.length){let n=document.createElement("span");n.textContent="Nobody yet. The first place is free.",e.append(n)}i.forEach((n,r)=>{let s=document.createElement("span"),a=document.createElement("i");a.textContent=r+1,s.append(a,` ${n.name} `,Object.assign(document.createElement("em"),{textContent:n.score.toLocaleString("en")})),e.append(s)})}function Wy(i,e){let t=Vi;qi("Join the weekly top 3",n=>{n.innerHTML=`<p>Your name and score can show on the boards in everyone's game until Monday. Use a nickname, not your full name.</p><label class="nm">Nickname <input maxlength="14" autocomplete="off"></label><p class="err" role="status"></p>`;let r=n.querySelector("input");r.value=At.get("name")||"",r.onkeydown=s=>{s.stopPropagation(),s.key==="Enter"&&ye("pa").firstElementChild.click()}},[["Send my score",async n=>{let r=ye("pb").querySelector("input"),s=ye("pb").querySelector(".err"),a=ih(r.value),o=n.target;if(a.length<2)return s.textContent="Type a nickname first.",r.focus();o.disabled=!0,o.textContent="Sending\u2026";try{let c=await qm(t,a,i);At.set("name",a),Vi===t&&(Vi=null),ep(c.top),qi(c.rank<=3?`You are number ${c.rank} this week`:"Your score is in",l=>{let h=document.createElement("p");h.textContent=c.rank<=3?"Look up at the boards when you play. Your name is on them.":`You are number ${c.rank} this week. The third place has ${c.top[2]?c.top[2].score.toLocaleString("en"):0} points.`,l.append(h)},[["Share my score",()=>e(!0),1],["Back",()=>e()]])}catch(c){s.textContent=c.message,o.disabled=!1,o.textContent="Send my score"}},1],["Back",()=>e()]])}function lp(){let i=["rush","daily","survive"].map(n=>[n,At.get(`best.${n}.${I.lvl}`)||0]).sort((n,r)=>r[1]-n[1])[0],e=At.get("name")||"You",t=In.duel;[1,5,9].forEach((n,r)=>{let s=Wo[r];bi.setBoard(n,s?[`${["1st","2nd","3rd"][r]} this week`,s.name,s.score.toLocaleString("en")]:["Top 3 this week",`${["1st","2nd","3rd"][r]} place is free`],["#ffc53d","#e8eef0","#f0a365"][r],"#06130f")});for(let n of[2,6,10])bi.setBoard(n,i[1]?[n===6?`Top score: ${e}`:e,i[1].toLocaleString("en")]:["Your name here?","Play the rush"],"#19c37d","#06130f");if(t)for(let n of[0,4,8])bi.setBoard(n,[t.by||"Your friend",t.s.toLocaleString("en"),"Beat it"],"#7a2bd6","#ffffff")}var yh=null;function cp(){Fe.start(),I.lvl=document.querySelector("[name=lvl]:checked").value,At.set("lvl",I.lvl),$n=!0,ye("panel").hidden=!0;let i=()=>{$n=!1,yh=null,Rh()};yh=Xm(ye("desk"),{easy:I.lvl==="rookie",onQuit:i,onEnd:e=>{$n=!1,wh(.016);let t=Ch(),n=`best.soc.${I.lvl}`,r=At.get(n)||0,s=e.score,a=In.duel?.m==="soc"?In.duel:null;s>r&&At.set(n,s),$o(),Fe.play("win");let o=[[e.done.length,"cases closed"],[e.first,"right first time"],[e.damage+"%","damage"]],c=s>=8800&&e.damage<20?"Lead analyst":s>=6e3?"Senior analyst":s>=3e3?"Analyst":"Trainee analyst",l=()=>qi(a?s>a.s?`You beat ${a.by||"your friend"}`:`${a.by||"Your friend"} is still ahead`:"Shift over",h=>{h.innerHTML='<div class="big"></div><p class="rk"></p><p></p><div class="row"></div>',h.children[0].textContent=s.toLocaleString("en"),h.children[1].textContent=c,h.children[2].textContent=s>r?"New best score on this device.":`Your best is ${r.toLocaleString("en")}.`,o.forEach(([u,d])=>{let p=document.createElement("span"),g=document.createElement("b");g.textContent=u,p.append(g,d),h.querySelector(".row").append(p)}),I.missed=e.miss,Rg(h)},[["Share my score",()=>Zo("soc",s,o,t,l,c),1],["New shift",cp],["Main menu",i]]);l()}})}var Ig=i=>i==="soc"?cp():qr(i);function Zo(i,e,t,n,r,s){let a=i==="rush"?{right:I.right,adv:I.goodAdv,bots:I.beaten,q:I.asks}:null;qi("Share your score",o=>{o.innerHTML='<label class="nm">Your name <input maxlength="14" autocomplete="off" placeholder="Optional"></label><div></div>';let c=o.querySelector("input");c.value=At.get("name")||"";let l,h=()=>{let u=ih(c.value);At.set("name",u);let d=tg(n,{mode:i,name:u,score:e,rank:s||Cg(e),stats:t,day:i==="daily"?new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long"}):""});Gd(o.lastElementChild,d,`I scored ${e.toLocaleString("en")} in Padi Patrol (${Ra[i]}). ${i==="rush"?"You get the same questions. ":""}Can you beat me? It is free:`,i==="open"?Hd("rush",1,"").split("?")[0]:Hd(i,e,u,I.lvl,a),"padi-patrol-score.jpg")};c.oninput=()=>{clearTimeout(l),l=setTimeout(h,450)},c.onkeydown=u=>u.stopPropagation(),h()},[["Back",r]])}var Wr=i=>{let e=hr.indexOf(i);if(e>=0)return"advice."+e;for(let t in Bi)for(let n in Bi[t]){let r=Bi[t][n].indexOf(i);if(r>=0)return[t,n,r].join(".")}return""},Pg=i=>{let[e,t,n]=i.split(".");return e==="advice"?hr[+t]:Bi[e]?.[t]?.[+n]};function qy(){let{x:i,list:e}=_t,t=document.createElement("canvas"),n=jn.domElement;Th(.016),t.height=Math.min(1600,n.height),t.width=n.width*t.height/n.height,t.getContext("2d").drawImage(n,0,0,t.width,t.height),qi("Post this question",r=>{let s=ng(t,i,e.map(a=>a.t));Gd(r,s,"What would you do? Get the answer and play Padi Patrol free:",Zm(Wr(i)),"padi-patrol-question.jpg")},[["Back",()=>{ye("panel").hidden=!0,ye("next").focus()}]])}function La(i){if(I.mode==="open"&&mh[I.gi%5][0]===i)if(++I.gn>=I.need2){let e=200+I.lvlN*50;I.score+=e,I.shield=100,Gt(`Goal done. +${e}`,"good",2200),Fe.play("win"),wg()}else Sg()}function Lg(){vn=null,rn.set(-190,88,0),gn.g.position.set(-190,-30,0),gn.g.visible=!0,Gi.g.visible=!1,I.need=3,Ve="boss",wn=0,I.bossHp=16,Nt.uAtk.value.set(-190,0,0,20),Fe.tense(1),Fe.play("alarm"),Gt("The Botmaster is here","bad",3400);for(let i=0;i<3;i++)Vr(rn,30);Xr()}function Xr(){if(Ve==="boss"){ye("mname").textContent="The Botmaster",ye("mtext").textContent=rt.length?`Blast the bugs first. They protect him. ${rt.length} left`:"Blast him until his shield breaks.",ye("mbar").firstElementChild.style.width=I.bossHp/16*100+"%";return}if(!vn)return;let i=3+I.idx;if(Ve==="healed"){ye("mname").textContent=`${vn.place} is safe`,ye("mtext").textContent=`${I.stopped} of 6 attacks stopped`,ye("mbar").firstElementChild.style.width=0;return}ye("mname").textContent=`${vn.name} at ${vn.place}`,ye("mtext").textContent=Ve==="travel"?vn.line:rt.length?`Blast the bugs. ${rt.length} left`:"Shield down. Time for the question.",ye("mbar").firstElementChild.style.width=Math.min(1,rt.length/i)*100+"%"}function kg(){let i=rn.clone();We.burst(i,"#19c37d",110,46,1.5),We.burst(i,"#ffc53d",60,30,1.2),We.ring(i,"#19c37d",60,!0),We.ring(i,"#ffffff",34),Fe.play("win"),I.stopped++,I.score+=300,I.city=Math.min(100,I.city+6),Gi.g.visible=!1,Nt.uHeal.value.set(vn.x,1,vn.z,0),Nt.uAtk.value.w=0,Ve="healed",wn=0,Gt("Attack stopped","good",2600)}function xh(i){Ve="done",Wt=!1,Fe.tense(0);let e=Ch();Ah();let t=I.asked?Math.round(I.right/I.asked*100):0;i&&(I.score+=Math.round(I.city)*5);let n="best."+I.lvl,r=At.get(n)||0,s=I.score>r;s&&At.set(n,I.score);let a=[...new Map(I.missed.map(c=>[c.t,c])).values()],o=()=>qi(i?"The city is safe":"The city went dark",c=>{if(c.innerHTML=`<div class="big"></div><p></p><div class="row"><span><b>${I.right} of ${I.asked}</b>questions right</span><span><b>${I.stopped} of 6</b>attacks stopped</span><span><b>${t}%</b>accuracy</span></div>`,c.querySelector(".big").textContent=I.score.toLocaleString("en"),c.querySelector("p").textContent=s?"New best score on this device.":`Your best is ${r.toLocaleString("en")}.`,a.length){let h=document.createElement("details");h.open=a.length<4,h.innerHTML="<summary>Go over what you missed</summary><ul></ul>",a.forEach(u=>{let d=document.createElement("li"),p=document.createElement("b");p.textContent=u.a+". ",d.append(u.t+" ",p,u.why),h.lastChild.append(d)}),c.append(h)}let l=document.createElement("p");l.innerHTML='Want more practice? <a href="https://quizpadi.com/free" target="_blank" rel="noopener">Try the free questions on QuizPadi</a>',c.append(l)},[["Play again",()=>qr(!1),1],["Share my score",()=>Zo("patrol",I.score,[[I.stopped,"attacks stopped"],[I.right,"right answers"],[t+"%","accuracy"]],e,o)],["Main menu",Rh]]);o()}function Rh(){Zg(),qt.classList.remove("late"),I.mode==="open"&&I.score>(At.get("best.open")||0)&&At.set("best.open",I.score),_g(),ut.reset(!1),I.mode="menu",Ve="none",Wt=!1,$n=!1,Gi.g.visible=gn.g.visible=!1,Nt.uAtk.value.w=0,ye("panel").hidden=ye("quiz").hidden=!0,Fe.tense(0),Ah("menu"),$o()}var $o=()=>{let i=document.querySelector("[name=lvl]:checked").value,e=At.get(`day.${rh()}.${i}`);for(let[t,n]of[["patrol","best."+i],["rush",`best.rush.${i}`],["survive",`best.survive.${i}`],["open","best.open"],["soc",`best.soc.${i}`]]){let r=At.get(n);ye("b-"+t).textContent=r?`Best ${r.toLocaleString("en")}`:""}ye("b-daily").textContent=e?`Today ${e.toLocaleString("en")}`:""};function qi(i,e,t){ye("ph").textContent=i,ye("pb").replaceChildren(),e(ye("pb")),ye("pa").replaceChildren(...t.map(([n,r,s])=>{let a=document.createElement("button");return a.textContent=n,s&&(a.className="main"),a.onclick=o=>{Fe.play("click"),r(o)},a})),ye("panel").hidden=!1,ye("pa").firstElementChild.focus({preventScroll:!0}),ye("panel").scrollTop=0}var Dg=()=>`<dl>${(qt.classList.contains("touch")?[["Left circle","Fly and turn"],["Drag the sky","Look around"],["Up, Down","Climb, or land and walk"],["Blast","Hold it. It helps you aim"],["Dash, Spin, Slam, Power","Special moves"],["Wall, Freeze, Hole, Drones","Block shots, freeze enemies, pull them in, or call helpers"],["Talk button","Shows when you stand near someone"]]:[["Move the mouse","Look and steer"],['<i class="lm"></i> Left click',"Blue shots. Hold it to keep shooting"],['<i class="rm"></i> Right click or <kbd>Z</kbd>',"Orange power shot, a big explosion. It needs a few seconds to fill up again"],["<kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>","Move"],["<kbd>Space</kbd> <kbd>C</kbd>","Go up, go down"],["<kbd>Shift</kbd>","Boost, or run on the ground"],["<kbd>Q</kbd> <kbd>R</kbd> <kbd>X</kbd>","Dash, spin attack, ground slam"],["<kbd>1</kbd> Firewall","A bubble that throws shots back"],["<kbd>2</kbd> Freeze","Frozen enemies take double damage"],["<kbd>3</kbd> Black hole","Pulls everything in, then explodes"],["<kbd>4</kbd> Drones","Two helpers that shoot for you"],["<kbd>E</kbd>","Talk to someone near you"],["<kbd>Esc</kbd> <kbd>M</kbd>","Pause and free the mouse, sound"]]).map(([i,e])=>`<dt>${i}</dt><dd>${e}</dd>`).join("")}</dl><p>Land on a street or a roof to walk. <b>Patrol:</b> clear the bugs at the red beam and answer two questions to stop each attack${Wi?"":" (<kbd>G</kbd> flies you there)"}. <b>Open city:</b> no time limit. Help people, give good advice, fight bots and smash buildings. Bad advice brings bugs. <b>2-minute rush, Daily and Survival:</b> beat enemies quickly, one after another, to multiply your points.</p>`,Wd=()=>{try{return window.parent!==window?window.parent.padi:null}catch{return null}};function ka(i=!$n){if(!(qt.className.indexOf("fly")<0||Ve==="done"||i&&!ye("quiz").hidden)){if($n=i,Fe.pause(i),!i){ye("panel").hidden=!0,Ih();return}dp(),xr.clear(),Yr=!1,qi("Paused",e=>e.innerHTML=Dg(),[["Keep playing",()=>ka(!1),1],[`Graphics: ${["Fast","Balanced","Best"][Sn]}`,e=>{Sn=(Sn+1)%3,At.set("q",Sn),Vg=!1,jo(),e.target.textContent=`Graphics: ${["Fast","Balanced","Best"][Sn]}`}],...Wd()?.canFull?[[Wd().isFull()?"Leave full screen":"Full screen",()=>{Wd().full(),ka(!1)}]]:[],...Yo()?[["Finish and see my score",()=>{$n=!1,Fe.pause(!1),vh()}]]:[],["Main menu",()=>{$n=!1,Fe.pause(!1),Rh()}]])}}var _t=null,fr=At.get("seen")||[];function Ng(i){let e=i==="advice"?hr:Bi[i][I.lvl],t=I.rng||Math.random,n=e.filter(a=>!I.used.has(a)),r=n;if(!I.rng&&(r=n.filter(a=>!fr.includes(Wr(a))),!r.length)){let a=e.map(Wr),o=fr.filter(c=>a.includes(c)).slice(-Math.ceil(e.length/3));fr=fr.filter(c=>!a.includes(c)).concat(o),r=e.filter(c=>!o.includes(Wr(c))&&!I.used.has(c))}r.length||(e.forEach(a=>I.used.delete(a)),r=e.filter(a=>a!==_t?.x));let s=r[Math.floor(t()*r.length)];if(I.used.add(s),!I.rng){let a=Wr(s);fr=fr.filter(o=>o!==a),fr.push(a),At.set("seen",fr)}return s}var ag=Object.keys(Bi).filter(i=>i!=="boss");function qo(i){dp(),Yr=!1;let e=I.rng||Math.random,t=()=>ag[Math.floor(e()*ag.length)],n=i?.q;if(i&&!i.wave&&!i.solo&&I.dq.length&&(!n||!I.asks.includes(Wr(n)))){let c=Pg(I.dq.shift());c&&(n=i.q=c,I.used.add(c))}if(!n){let c=i?i.wave?t():I.rng?e()<.5?"advice":t():i.adv?"advice":i.topic||=t():Ve==="boss"?"boss":vn.id;n=Ng(c),i&&(i.q=n)}let r=hr.includes(n),s=n.w.length,a;do I.bag.length||(I.bag=Yd([0,1,2,3])),a=I.bag.pop();while(a>s);let o=Yd(n.w.slice()).map(c=>({t:c[0],no:c[1]}));if(o.splice(a,0,{t:n.a}),_t={x:n,list:o,spot:a,t:0,done:!1,who:i,adv:r},i&&!i.solo&&!i.wave){let c=Wr(n);I.asks.includes(c)||I.asks.push(c)}ye("quiz").classList.toggle("adv",r),xr.clear(),pp=!1,Wt=!1,qt.classList.add("ask"),Fe.play("open"),ye("qk").textContent=i?i.title||(r?`${i.name} asks for your advice`:`${i.name} needs your help`):Ve==="boss"?"Botmaster question":`${vn.name} question`,ye("qn").textContent=i?"":`${I.got} of ${I.need} solved`,ye("qt").textContent=n.t,ye("fb").replaceChildren(),ye("next").hidden=ye("post").hidden=!0,ye("qtime").hidden=!1,ye("opts").replaceChildren(...o.map((c,l)=>{let h=document.createElement("button"),u=document.createElement("b"),d=document.createElement("span");return u.textContent=No[l],d.textContent=c.t,h.append(u,d),h.onclick=()=>hp(l),h})),ye("quiz").hidden=!1,ye("quiz").scrollTop=0}function hp(i){if(!_t||_t.done)return;_t.done=!0;let e=i===_t.spot,{x:t,list:n}=_t,r=[...ye("opts").children];r.forEach(o=>o.disabled=!0),r[_t.spot].classList.add("ok"),e||r[i].classList.add("no"),I.asked++,ye("qtime").hidden=!0;let s=(o,c,l)=>{let h=document.createElement(o);return l&&(h.className=l),h.textContent=c,h},a=ye("fb");if(e){I.right++,I.got++,I.streak++;let o=Math.max(0,Math.round((1-_t.t/20)*100)),c=Math.min(3,1+(I.streak-1)*.5),l=Math.round((200+o)*c);I.score+=l,a.append(s("strong",`${_t.adv?"Good advice":"Correct"}. +${l}`,"g"),s("p",t.why)),Fe.play("right"),_t.who||(ye("qn").textContent=`${I.got} of ${I.need} solved`)}else{I.streak=0,_t.who||(I.city=Math.max(0,I.city-12)),I.missed.push(t),a.append(s("strong",_t.adv?`That went wrong. ${No[_t.spot]} was the better advice.`:`Not this time. The answer is ${No[_t.spot]}.`,"r"));let o=document.createElement("ul");n.forEach((c,l)=>{let h=document.createElement("li");h.append(s("b",No[l]+". "),l===_t.spot?t.why:c.no),o.append(h)}),a.append(o,s("p","Tip: "+t.tip,"tip")),Fe.play("wrong"),wi=1}ye("post").hidden=!1,ye("next").hidden=!1,ye("next").focus({preventScroll:!0}),(!e||innerHeight<700)&&ye("next").scrollIntoView({block:"nearest",behavior:Ss?"auto":"smooth"})}function Ug(){if(!_t?.done)return;let i=!_t||ye("fb").querySelector(".g");ye("quiz").hidden=!0,qt.classList.remove("ask");let e=_t.who;_t={x:_t.x},I.mode!=="menu"&&Ih();let t=_t.x;if(e?.solo)return ye("quiz").classList.remove("adv"),qi(i?"You got it":"Now you know",n=>n.innerHTML="<p>There is a whole city to save, and people who need good advice. It is free, and you do not need an account.</p>",[["Play the 2-minute rush",()=>{ye("panel").hidden=!0,qr("rush")},1],["See all modes",()=>ye("panel").hidden=!0]]);if(e?.wave){if(i){I.lives=Math.min(5,I.lives+1);for(let n in Yn)Yn[n]=0;Gt("Extra life","good")}return I.shield=100,Eg()}if(e){let n=hr.includes(t);if(e.ask=!1,e.topic=e.q=null,!i&&n){tp(e,t.bad),e.flee=5;let r=Ut(e.x,13,e.z);Vr(r,7),Vr(r,7),We.burst(Ut(e.x,4,e.z),"#ff3552",40,14,1),Fe.play("alarm"),I.chain=0;return}if(tp(e,i?Xy(n?["Good advice. Thank you, Padi!","You saved me there!","I almost did the wrong thing."]:["Thank you, Padi!","Now I understand. Thank you!","I will tell my family too."]):"Ah, so that is the answer. Thank you!"),i){I.helped++,n&&I.goodAdv++,I.shield=100;for(let r in Yn)Yn[r]=Math.min(Yn[r],1);ch()&&(I.time+=10,Gt("+10 seconds","good",1500)),We.burst(Ut(e.x,4,e.z),"#19c37d",50,18,1),We.ring(Ut(e.x,1,e.z),"#19c37d",12,!0),La("help")}return}if(I.city<=0)return xh(!1);if(Ve==="boss"){if(I.got>=I.need)Ve="bossdead",wn=0,Gt("Direct hit","good"),Fe.play("win");else{I.bossHp=16,wn=0,i?(We.burst(rn,"#ff3552",80,40,1.6),Fe.play("boom"),Gt("He is weaker. Hit him again","good")):Gt("His shield is back up","bad");for(let n=0;n<2;n++)Vr(rn,30)}Xr();return}I.got>=I.need?kg():(Ve="open",wn=-.2,i||(Vr(rn,15),Ve="fight",Gt("One more bug got in","bad"))),Xr()}ye("next").onclick=Ug;ye("post").onclick=()=>qy();var Xy=i=>i[Math.floor(Math.random()*i.length)],Ho=null,hh=0;function tp(i,e){Ho=i,hh=4.2,i.say=4.2,ye("say").textContent=e,Fe.play("talk")}function up(){if(!cn||!ye("quiz").hidden||Pa>0)return;let i=cn;if(i.ask)return qo(i);tp(i,ut.chat())}var yr=ye("view"),As=()=>document.pointerLockElement===yr,uh=!1,Fg=-1e9;function Ih(){if(Wi||Sh||qt.classList.contains("touch")||As())return;let i=()=>{try{yr.requestPointerLock?.()?.catch?.(()=>0)}catch{}};i(),setTimeout(()=>{!As()&&Na()&&i()},1400)}function dp(){As()&&(uh=!0,document.exitPointerLock())}var Na=()=>qt.classList.contains("fly")&&!$n&&ye("quiz").hidden&&Ve!=="done";document.addEventListener("pointerlockchange",()=>{if(As()){uh=!1;return}Yr=!1,!uh&&Na()&&(Fg=performance.now(),ka(!0)),uh=!1});try{let i=window.parent!==window&&window.parent.padi;i&&document.addEventListener("focusin",e=>{let t=e.target;t.tagName!=="INPUT"||t.type!=="text"||!i.turned||(t.blur(),i.name(t.value).then(n=>{t.value=n,t.dispatchEvent(new Event("input"))}))})}catch{}var xr=new Set,np={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"tl",KeyD:"r",ArrowRight:"tr",Space:"up",ShiftLeft:"boost",ShiftRight:"boost",KeyC:"down",KeyF:"fire"},og={KeyQ:"dash",KeyR:"spin",KeyX:"slam",KeyZ:"power",Digit1:"wall",Digit2:"freeze",Digit3:"hole",Digit4:"drones"},vr={x:0,y:0,id:null},pp=!1,hi=null,Yr=!1;addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey||yh)return;let e=!ye("quiz").hidden;if(!(e&&!ye("panel").hidden)){if(e){let t={Digit1:0,Digit2:1,Digit3:2,Digit4:3,Numpad1:0,Numpad2:1,Numpad3:2,Numpad4:3,KeyA:0,KeyB:1,KeyC:2,KeyD:3}[i.code];t!==void 0&&t<_t.list.length&&!i.repeat&&_t.t>.35&&hp(t);return}if(i.code==="KeyP"||i.code==="Escape"){!i.repeat&&performance.now()-Fg>400&&ka();return}if(i.code==="KeyM"&&!i.repeat)return Gg();if(!(!qt.classList.contains("fly")||$n)){if(i.code==="KeyG"&&!i.repeat)return Hg();if(i.code==="KeyE"){i.repeat||up();return}if(og[i.code]){i.repeat||Es.add(og[i.code]);return}np[i.code]&&(xr.add(np[i.code]),i.preventDefault(),document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur())}}});addEventListener("keyup",i=>xr.delete(np[i.code]));addEventListener("blur",()=>{xr.clear(),Yr=pp=!1,qt.classList.contains("fly")&&!Sh&&ka(!0)});var Ph=(i,e,t)=>{if(i=nn(i,-160,160),e=nn(e,-160,160),Wt){if((_h+=Math.abs(i))<140)return;Wt=!1}fg=I.t,Lt-=i*t,ci=nn(ci-e*t,-1.25,1.25)},_h=0;yr.addEventListener("mousedown",i=>{!Na()||hi||(i.preventDefault(),As()||Ih(),i.button===0&&(Yr=!0),i.button===2&&Es.add("power"))});addEventListener("mouseup",i=>{i.button===0&&(Yr=!1)});var jr={x:0,y:0},lg=i=>Math.sign(i)*Math.max(0,Math.abs(i)-.55)/.45;addEventListener("mousemove",i=>{!Na()||hi||qt.classList.contains("touch")||(jr.x=i.clientX/innerWidth*2-1,jr.y=i.clientY/innerHeight*2-1,Ph(i.movementX,i.movementY,As()?.0024:.0042))});document.addEventListener("mouseleave",()=>{jr.x=jr.y=0});addEventListener("blur",()=>{jr.x=jr.y=0});function jy(i){if(As()||Sh&&!window.edgeTest||Wi||hi||!Na())return;let e=lg(jr.x),t=lg(jr.y);(e||t)&&Ph(e*i*60,t*i*34,.036)}yr.addEventListener("pointerdown",i=>{i.pointerType!=="mouse"&&(qt.classList.add("touch"),hi={id:i.pointerId,x:i.clientX,y:i.clientY},yr.setPointerCapture(i.pointerId))});yr.addEventListener("pointermove",i=>{!hi||hi.id!==i.pointerId||!Na()||(Ph(i.clientX-hi.x,i.clientY-hi.y,.0062),hi.x=i.clientX,hi.y=i.clientY)});var Bg=i=>{hi?.id===i.pointerId&&(hi=null)};yr.addEventListener("pointerup",Bg);yr.addEventListener("pointercancel",Bg);yr.addEventListener("contextmenu",i=>i.preventDefault());var Da=ye("stick"),Og=Da.firstElementChild,zg=i=>{let e=Da.getBoundingClientRect(),t=e.width*.36,n=i.clientX-e.left-e.width/2,r=i.clientY-e.top-e.height/2,s=Math.hypot(n,r);s>t&&(n*=t/s,r*=t/s),vr.x=n/t,vr.y=-r/t,Og.style.transform=`translate(${n}px,${r}px)`,Wt=!1};Da.addEventListener("pointerdown",i=>{vr.id=i.pointerId,Da.setPointerCapture(i.pointerId),zg(i)});Da.addEventListener("pointermove",i=>i.pointerId===vr.id&&zg(i));for(let i of["pointerup","pointercancel"])Da.addEventListener(i,()=>{vr.id=null,vr.x=vr.y=0,Og.style.transform=""});for(let i of document.querySelectorAll("#btns button, #pbtns button")){let e=i.dataset.k;i.addEventListener("pointerdown",t=>{i.setPointerCapture(t.pointerId),sp[e]?Es.add(e):xr.add(e)});for(let t of["pointerup","pointercancel"])i.addEventListener(t,()=>xr.delete(e))}var Hg=()=>{I.mode!=="patrol"||!["travel","fight","open","boss"].includes(Ve)||(Wt=!Wt,_h=0,Wt&&Gt("Autopilot on","",1200))},Gg=()=>{ye("bsound").textContent=Fe.toggle()?"Sound on":"Sound off"};ye("talk").onclick=i=>{i.currentTarget.blur(),up()};ye("guide").onclick=i=>{i.currentTarget.blur(),Hg()};ye("bpause").onclick=()=>ka(!0);ye("bsound").onclick=i=>{i.currentTarget.blur(),Gg()};document.querySelectorAll("[data-go]").forEach(i=>i.onclick=()=>Ig(i.dataset.go));ye("how").onclick=()=>qi("How to play",i=>i.innerHTML=Dg(),[["Got it",()=>ye("panel").hidden=!0,1]]);document.querySelectorAll("[name=lvl]").forEach(i=>i.onchange=$o);var qd=Ut(),ct=Ut(),dr=Ut(),oh=Ut(),St=Ut(),lh=0,cg=0,Xd=0,Vg=!0,ip=0,hg=0,ws=Ut(),Tw=Ut();function Wg(){let i=null,e=Jd,t=(n,r)=>{ct.subVectors(n,Ge.position);let s=ct.length();if(s>r)return;let a=ct.dot(li)/s-s*(Jd<.7?.0012:4e-5);a>e&&(e=a,i=n)};for(let n of rt)t(n.m.position,175);for(let n of ut.bots)t(n.mid,160);return Ve==="boss"&&!rt.length&&t(gn.g.position,190),i}function qg(){let i=Ge.position.distanceTo(me)+1;for(;i<260&&(ws.copy(Ge.position).addScaledVector(li,i),!(ws.y<0||Fr(ws.x,ws.y,ws.z)));i+=2.5);return ws}function ug(i){let e=Wg();bt.fire();let t=new Ne(mg,i?Xg:ap);i?t.scale.set(5,5,1.1):$d=.13,t.position.copy(bt.muzzle);let n=St.subVectors(e||qg(),bt.muzzle).normalize().clone();t.lookAt(St.copy(t.position).add(n)),Mt.add(t),Ts.push({m:t,d:n,t:1.5,aim:e,big:i}),Fe.play(i?"power":"shot")}var Xg=new yt({color:"#ff4a12",fog:!1});Xg.color.multiplyScalar(1.7);function bh(i){let e=rt[i];We.burst(e.m.position,"#ff3552",46,26,1.1),We.burst(e.m.position,"#ffc53d",20,18,.8),We.ring(e.m.position,"#ff6b57",9),Fe.play("boom"),Hi(rt,i),Qd(50),I.mode==="open"?La("bot"):I.mode==="patrol"&&Xr(),I.beaten++}function jg(i,e){We.burst(e,rt.length?"#6f7a7a":"#ff5a6e",12,18,.9),!(rt.length||wn<1.5)&&(I.bossHp-=i,gn.hit(),Fe.play("hit"),Xr())}function rp(i,e,t,n="#ffc53d"){i=i.clone(),We.burst(i,n,70,e*2.2,1.6),We.burst(i,"#ff6b57",40,e*1.5,1.3),We.ring(i,n,e*1.3),wi=Math.max(wi,nn(1.3-i.distanceTo(me)/120,.2,1)),Fe.play("boom"),ut.scare(i.x,i.z,50);for(let r=rt.length-1;r>=0;r--)rt[r].m.position.distanceTo(i)<e+2&&(rt[r].hp-=t)<=0&&bh(r);for(let r of ut.bots.slice())r.mid.distanceTo(i)<e+2&&ut.hitBot(r,t,r.mid);for(let r of ut.near(i,e*.45))ut.hurt(r,t,i);Ve==="boss"&&gn.g.position.distanceTo(i)<e+12&&jg(Math.ceil(t/4),i);for(let r=Un.length-1;r>=0;r--)Un[r].m.position.distanceTo(i)<e+4&&Hi(Un,r)}function Yy(i){mr>0||zi>0||(I.shield-=i,mr=.5,wi=Math.max(wi,.6),ye("hurt").style.opacity=.8,Fe.play("hurt"),I.shield<=0&&(Pa=2.2,I.shield=100,I.score=Math.max(0,I.score-100),We.burst(me,"#6fe3ff",70,26),Fe.play("boom"),I.chain=0,I.mode==="survive"?(I.lives--,I.lives<=0?(Gt("Out of lives","bad"),I.end=1.4):Gt(`${I.lives} ${I.lives===1?"life":"lives"} left`,"bad")):Gt("Shield broken. Restarting","bad")))}var Zy=new Vn({color:"#bfefff",emissive:"#2f8fb5",emissiveIntensity:.5,transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),$y=new Li(1,0),Yg=new yt({color:"#7dffc4",fog:!1});Yg.color.multiplyScalar(2);function Zg(){if(zi=zo=0,Zn&&(Zn.visible=!1),Eh.forEach(i=>i.visible=!1),Gr){Mt.remove(Gr.g);for(let i of ut.bots)i.held=!1,i.g.position.y=0;Gr=null}}function Ky(){Zn=new wt;let i=new yt({color:"#6fe3ff",wireframe:!0,transparent:!0,opacity:.2,depthWrite:!1,blending:bn}),e=new yt({color:"#1c86a8",transparent:!0,opacity:.16,depthWrite:!1,side:zt,blending:bn});Zn.add(new Ne(new Li(3.6,2),i),new Ne(new xt(3.55,28,18),e)),Zn.visible=!1,Mt.add(Zn);let t=new Vn({color:"#f3f6f2",roughness:.3}),n=new yt({color:"#3dffb0"});n.color.multiplyScalar(1.8),Eh=[0,1].map(()=>{let r=new wt;r.add(new Ne(new xt(.34,18,14),t));let s=new Ne(new Ot(.5,.06,8,28),n);s.rotation.x=1.57;let a=new Ne(new xt(.13,10,8),n);return a.position.z=-.28,r.add(s,a),r.visible=!1,Mt.add(r),r})}var Xo=(i,e)=>[...rt.filter(t=>t.m.position.distanceTo(i)<e).map(t=>({bug:t,p:t.m.position})),...ut.bots.filter(t=>t.mid.distanceTo(i)<e).map(t=>({bot:t,p:t.mid}))].sort((t,n)=>t.p.distanceTo(i)-n.p.distanceTo(i)),Jy=(i,e,t)=>{if(i.bot)ut.hitBot(i.bot,e,t);else{let n=rt.indexOf(i.bug);n>=0&&(i.bug.hp-=i.bug.ice>0?e*2:e)<=0&&bh(n)}};function Qy(i,e){if(e("wall")&&(zi=5,Fe.play("open"),We.ring(me,"#6fe3ff",8)),zi-=i,Zn.visible=zi>0,zi>0&&(Zn.position.copy(me),Zn.rotation.y+=i,Zn.rotation.x+=i*.4,Zn.scale.setScalar(Math.min(1,zi*4,(5-zi)*6+.1))),e("freeze")){Fe.play("power"),We.ring(me,"#bfefff",75,!0),We.ring(me,"#bfefff",40);for(let t of Xo(me,85)){let n=t.bot||t.bug,r=t.bot?n.g:n.m;n.ice=4.5,n.cube||(n.cube=new Ne($y,Zy),n.cube.scale.set(...t.bot?[3,4.6,3]:[2.4,1.9,2.9]),t.bot&&(n.cube.position.y=3.8),r.add(n.cube)),We.burst(t.p,"#bfefff",24,10,.8)}}if(e("hole")){qg();let t=ws.clone();t.distanceTo(me)>62&&t.copy(me).addScaledVector(li,50),t.y=Math.max(t.y,Ur(t.x,t.z,2)+8,10);let n=new wt,r=new Ne(new xt(2.6,28,20),new yt({color:"#020005",fog:!1}));n.add(r);for(let s=0;s<4;s++){let a=new Ne(new Ot(3.2+s*1.15,.3-s*.04,8,60),new yt({color:["#fff0c4","#ffb347","#ff5a9e","#8a5cff"][s],fog:!1}));a.material.color.multiplyScalar(1.7),a.rotation.set(1.15,s*.12,0),n.add(a)}n.position.copy(t),Mt.add(n),Gr={g:n,p:t,t:0},Fe.play("power"),ut.scare(t.x,t.z,60)}if(Gr){let t=Gr;t.t+=i,t.g.scale.setScalar(1.7*Math.min(1,t.t*4)*(t.t>2.6?Math.max(.05,1-(t.t-2.6)*4):1)),t.g.rotation.y+=i*5,ut.pull(t.p,i);for(let n=0;n<4;n++){let r=Math.random()*6.28,s=9+Math.random()*9;We.spark(t.p.x+Math.cos(r)*s,t.p.y+(Math.random()-.5)*8,t.p.z+Math.sin(r)*s,-Math.cos(r)*26,0,-Math.sin(r)*26,n%2?"#ffb347":"#b28cff",.5,.9,.2)}for(let n of Xo(t.p,58)){let r=1-Math.exp(-i*(1.2+t.t*1.6));if(n.bug)n.bug.m.position.lerp(t.p,r),n.bug.ice=Math.max(n.bug.ice||0,.1);else{let s=n.bot;s.held=!0,s.g.position.lerp(ct.set(t.p.x,t.p.y-3.5*s.s,t.p.z),r*(s.heavy?.55:.9)),s.g.rotation.y+=i*6,s.mid.copy(s.g.position).setY(s.g.position.y+4*s.s)}}if(t.t>2.8){Mt.remove(t.g),Gr=null;for(let n of ut.bots)n.held&&(n.held=!1,n.g.position.y=0);rp(t.p,24,16,"#b28cff"),We.ring(t.p,"#ffb347",40,!0)}}e("drones")&&(zo=11,Fe.play("open")),zo-=i,Eh.forEach((t,n)=>{if(t.visible=zo>0,zo<=0)return;let r=I.t*1.8+n*3.14;if(t.position.lerp(St.set(me.x+Math.cos(r)*2.7+li.x*2,me.y+1.7+Math.sin(I.t*3+n)*.3,me.z+Math.sin(r)*2.7+li.z*2),t.fresh?1:Math.min(1,i*9)),t.gun=(t.gun??n*.2)-i,t.gun<0){let s=Xo(t.position,120).find(a=>{for(let o=1;o<8;o++)if(Fr(t.position.x+(a.p.x-t.position.x)*o/8,t.position.y+(a.p.y-t.position.y)*o/8,t.position.z+(a.p.z-t.position.z)*o/8))return!1;return!0});if(t.gun=.34,s){t.lookAt(St.copy(t.position).multiplyScalar(2).sub(s.p));let a=new Ne(mg,ap);a.position.copy(t.position);let o=St.subVectors(s.p,t.position).normalize().clone();a.lookAt(s.p),Mt.add(a),Ts.push({m:a,d:o,t:1.3,aim:s.p})}}})}function ex(i){I.t+=i,wn+=i,$d-=i,mr-=i,Pa-=i;let e=f=>xr.has(f),t=Pa<=0,n=(e("f")?1:0)-(e("b")?1:0)+vr.y,r=(e("tl")?1:0)-(e("tr")?1:0)-vr.x*.95,s=(e("r")?1:0)-(e("l")?1:0),a=(e("up")?1:0)-(e("down")?1:0),o=e("boost");n=nn(n,-1,1),Wt&&(n||r||s)&&(Wt=!1),_h=Math.max(0,_h-i*90),Jd=qt.classList.contains("touch")||Wt?.55:I.t-fg>2.5?.8:.982;let c=Ve==="boss"?gn.g.position:rn;if(Wt){ct.subVectors(c,me);let f=Math.hypot(ct.x,ct.z),_=Math.atan2(-ct.x,-ct.z),M=Math.atan2(Math.sin(_-Lt),Math.cos(_-Lt));r=nn(M*2.2,-1,1);let E=Ve==="boss"?62:36;n=f>E?Math.abs(M)<.7?1:.1:f<E-10?-.5:0,o=f>170&&Math.abs(M)<.3;let R=c.y+3;for(let k=12;k<Math.min(f,120);k+=12)R=Math.max(R,Ur(me.x-Math.sin(Lt)*k,me.z-Math.cos(Lt)*k,5)+12);a=nn((R-me.y)*.12,-1,1),R-me.y>24&&(n*=.25),ci+=(0-ci)*i*3}t||(n=r=a=s=0),Lt+=r*i*1.75,qd.set(-Math.sin(Lt)*Math.cos(ci),Math.sin(ci),-Math.cos(Lt)*Math.cos(ci)),oh.set(Math.cos(Lt),0,-Math.sin(Lt));for(let f in Yn)Yn[f]-=i;let l=f=>t&&Es.has(f)&&Yn[f]<=0&&(Yn[f]=sp[f]);pr-=i,Oo-=i;let h=Ur(me.x,me.z,.5);me.y<h-1&&(h=0);let u=Math.abs(me.z)>139.5||h>0;if(oi=!Ia&&u&&a<=0&&me.y<h+_s+(oi?1.2:.35)&&!Wt&&t,l("dash")&&(ah.copy(qd).multiplyScalar(n||(s?0:1)).addScaledVector(oh,s),oi&&(ah.y=0),ah.normalize(),pr=.24,Vd=-s,mr=Math.max(mr,.45),Fe.play("dash"),We.ring(me,"#6fe3ff",7)),l("spin")){Oo=.55,mr=Math.max(mr,.5),Fe.play("dash"),We.ring(me,"#3dffb0",15,!0);for(let f=rt.length-1;f>=0;f--)rt[f].m.position.distanceTo(me)<15&&(rt[f].hp-=3)<=0&&bh(f);for(let f of ut.bots.slice())f.mid.distanceTo(me)<13*f.s&&ut.hitBot(f,5,f.mid);for(let f=Un.length-1;f>=0;f--)Un[f].m.position.distanceTo(me)<20&&(We.burst(Un[f].m.position,"#3dffb0",8,10,.7),Hi(Un,f))}if(l("slam")&&(Ia=!0,mr=1,Fe.play("dash")),l("power")&&ug(!0),Qy(i,l),Es.clear(),(I.chainT-=i)<0&&(I.chain=0),ch()&&(I.time-=i,I.lvlN=1+Math.floor(I.t/16),Tg(),I.time<=0))return vh();if(I.end&&(I.end-=i)<=0)return I.end=0,vh();if(I.mode==="survive"&&!I.end&&(Ag(),!rt.length&&!ut.bots.length&&(I.gap||(Gt("Wave cleared","good",1500),I.score+=100*I.wave),I.gap+=i,I.gap>1.7)))return qo({wave:!0,title:"Answer for an extra life"});if(oi)dr.set(-Math.sin(Lt),0,-Math.cos(Lt)).multiplyScalar(n).addScaledVector(oh,s),dr.lengthSq()>1&&dr.normalize(),dr.multiplyScalar(o?27:13),Kt.lerp(dr,1-Math.exp(-i*11)),Kt.y=0;else{let f=n>0?o?98:50:24;dr.copy(qd).multiplyScalar(n*f).addScaledVector(oh,s*(o?60:34)),dr.y+=a*34,t||(dr.y=-14),Kt.lerp(dr,1-Math.exp(-i*(n||a||s?3.2:2.6)))}if(pr>0){Kt.copy(ah).multiplyScalar(150);for(let f=0;f<4;f++)We.spark(me.x+(Math.random()-.5)*2,me.y+(Math.random()-.5)*3,me.z+(Math.random()-.5)*2,0,0,0,"#6fe3ff",.4,1.1)}else pr>-i&&Kt.multiplyScalar(.45);if(Ia&&(Kt.set(0,-170,0),We.spark(me.x,me.y+1,me.z,0,10,0,"#ffc53d",.5,1.6),me.y-h-_s<170*i))if(Ia=!1,me.y=h+_s,Kt.set(0,0,0),mr=.4,St.set(me.x,h,me.z),u){for(let f=0;f<12;f++){let _=f/12*6.283;ut.puff(me.x+Math.cos(_)*4,h+1.5,me.z+Math.sin(_)*4,9,Math.cos(_)*26,2,Math.sin(_)*26,1.4)}rp(St,22,9),We.ring(St,"#ffc53d",32,!0)}else We.burst(St,"#bfeef0",90,30,1.4),We.ring(St,"#bfeef0",26,!0),Fe.play("boom");let d=me.y;me.addScaledVector(Kt,i);let p=Jc(me);if(p)if(pr>0&&me.y<p.h){let f=p.k;pr=0,Kt.multiplyScalar(-.15),f&&(ut.hurt(f,6,me),wi=Math.max(wi,.5))}else oi||Kt.multiplyScalar(1-i*3);oi&&!p&&(me.y=Math.max(d-i*9,h+_s)),me.y=nn(me.y,Math.abs(me.z)<140?1.2:_s,290);let g=640;for(let f of["x","z"])Math.abs(me[f])>g&&(me[f]=Math.sign(me[f])*g,Kt[f]*=-.3);bt.walk=oi?Math.hypot(Kt.x,Kt.z)/14:-1,bt.spin=Oo>0?(1-Oo/.55)*12.566:0,bt.barrel=Vd&&pr>-.25?Vd*(1-(pr+.25)/.49)*6.283:0,bt.dive=Ia?1:0,bt.root.position.copy(me),bt.root.rotation.y=Lt;let v=Kt.length()/50;if(bt.update(i,n<0?.1:v,nn(r-s*.8,-1,1),nn(a+ci*n,-1,1),Ss),bt.root.visible=Pa<=0||Math.floor(I.t*12)%2===0,I.shield=Math.min(100,I.shield+i*3),Fe.wind(nn(v,0,2)/2),v>.45&&!oi)for(let f of[-1,1])St.set(f*.3,-.4-Math.random()*.3,2.4).applyMatrix4(bt.root.matrixWorld),We.spark(St.x,St.y,St.z,-Kt.x*.1,-Kt.y*.1,-Kt.z*.1,v>1.4?"#ffd27a":"#3dffb0",.5,.5+v*.3);if(me.y<5&&!oi&&Math.abs(me.z)<138&&v>.3)for(let f=0;f<3;f++)We.spark(me.x+(Math.random()-.5)*3,0,me.z+(Math.random()-.5)*3,(Math.random()-.5)*12,6+Math.random()*9,(Math.random()-.5)*12,"#bfeef0",.7,.7);(e("fire")||Yr||pp)&&$d<=0&&t&&ug(),ut.update(i,me,I.t,I.lvlN,t);let m=cn;if(cn=I.mode==="menu"?null:ut.closest(me),cn&&cn!==m&&cn.ask&&Fe.play("talk"),(I.mode==="open"||ch())&&(I.squad-=i)<0&&(I.squad=26,rt.length<3&&me.y>8)){let f=Math.random()*6.28,_=Ut(me.x+Math.cos(f)*90,Math.max(me.y,30)+12,me.z+Math.sin(f)*90);for(let M=0;M<Math.min(5,2+I.lvlN/3|0);M++)Vr(_,12);Gt("Bug swarm","bad",1400)}if(Yo()&&rt.length){let f=rt[0].at;ct.subVectors(me,f),ct.y=0;let _=ct.length();if(_>34&&f.addScaledVector(ct,Math.min(1,24*i/_)),f.y+=(Math.max(Ur(f.x,f.z,12)+14,me.y+7)-f.y)*i*.8,_>330)if(I.mode==="survive")for(let M of rt)M.at.set(me.x+60,me.y+20,me.z);else for(;rt.length;)Hi(rt,0)}for(let f=Ts.length-1;f>=0;f--){let _=Ts[f];_.t-=i,_.aim&&(St.subVectors(_.aim,_.m.position).normalize(),_.d.lerp(St,Math.min(1,i*9)).normalize(),_.m.lookAt(St.copy(_.m.position).add(_.d)));let M=_.m.position,E=Math.ceil(210*i/3),R=_.t<0;for(let k=0;k<E&&!R;k++){M.addScaledVector(_.d,210*i/E);let P=Pm(M.x,M.y,M.z),G=!!P||M.y<0&&Math.abs(M.z)>140||M.y<-1.2;if(!G){for(let H=rt.length-1;H>=0;H--)if(rt[H].m.position.distanceTo(M)<3.6){if(G=!0,!_.big){let F=rt[H];F.hp-=F.ice>0?2:1,F.kick=1,We.burst(M,"#ff8a5c",10,14,.7),Fe.play("hit"),F.hp<=0&&bh(H)}break}}if(!G){for(let H of ut.bots)if(H.mid.distanceTo(M)<3.1*H.s){G=!0,_.big||ut.hitBot(H,1,M);break}}!G&&Ve==="boss"&&!(rt.length&&_.aim&&_.aim!==gn.g.position)&&gn.g.position.distanceTo(M)<14&&(G=!0,_.big||jg(1,M)),G&&(R=!0,_.big?rp(M,17,12):P&&(We.burst(M,"#ffd9a0",7,10,.6),P.k&&ut.hurt(P.k,1,M)))}R&&Hi(Ts,f)}for(let f of rt){if(f.ice>0){f.ice-=i,f.ice<=0&&f.cube&&(f.m.remove(f.cube),f.cube=null),f.m.scale.setScalar(1.35);continue}f.in=Math.min(1,f.in+i),f.a+=f.v*i*(Ve==="travel"?.7:1),f.kick=Math.max(0,(f.kick||0)-i*4),ct.set(f.at.x+Math.cos(f.a)*f.r,f.at.y+f.y+Math.sin(I.t*1.7+f.a*2)*3,f.at.z+Math.sin(f.a)*f.r);let _=me.distanceTo(f.at)<90;Ve==="travel"?f.m.position.copy(ct):f.m.position.lerp(ct,Math.min(1,i*4)),f.m.position.lengthSq()<1&&f.m.position.copy(ct),_?f.m.lookAt(St.copy(f.m.position).multiplyScalar(2).sub(me)):f.m.rotation.y=-f.a-(f.v>0?Math.PI:0),f.m.rotation.z+=Math.sin(I.t*22+f.a)*.12,f.m.scale.setScalar(1.35*f.in*(1+f.kick*.3)),f.t-=i,_&&f.t<0&&Ve!=="travel"&&(f.t=2.8+Math.random()*3,xg(f.m.position,St.subVectors(me,f.m.position).normalize().clone()))}for(let f=Un.length-1;f>=0;f--){let _=Un[f],M=_.m.position;if(_.t-=i,M.addScaledVector(_.d,_.v*i),zi>0&&!_.mine&&M.distanceTo(me)<6.5){_.mine=!0;let E=Xo(M,130)[0];E?_.d.subVectors(E.p,M).normalize():_.d.negate(),_.v=85,_.t=3,_.m.material=Yg,Fe.play("hit"),We.burst(M,"#6fe3ff",10,10,.6)}if(_.mine){let E=Xo(M,4.5)[0];E&&(Jy(E,5,M.clone()),_.t=-1)}else M.distanceTo(me)<2.4&&Pa<=0&&(Yy(14),_.t=-1);(_.t<0||Fr(M.x,M.y,M.z))&&(We.burst(M,"#ff3552",6,8,.6),Hi(Un,f))}for(let f=Mi.length-1;f>=0;f--){let _=Mi[f].m;_.rotation.z+=i,_.position.distanceTo(me)<6&&(We.burst(_.position,"#ffc53d",26,16,.8),We.ring(_.position,"#ffc53d",9),Fe.play("ring"),La("ring"),I.score+=Math.round(25*fh()),ch()&&(I.time+=3),I.shield=Math.min(100,I.shield+15),Hi(Mi,f),Yo()&&bg())}Gi.update(i,Ve==="open");let y=Nt.uAtk.value,x=Nt.uHeal.value;if(x.y>0&&(x.w+=i*95,x.y=Math.max(0,1-x.w/330)),["travel","fight","open"].includes(Ve)&&(y.w=Math.min(120,y.w+i*(y.w<45?14:.8)),I.city-=i*.07),Ve==="travel"&&me.distanceTo(rn)<85&&(Ve="fight",wn=0,Wt=!1,Gt("Blast the bugs","",1600),Xr()),Ve==="fight"&&!rt.length&&(Ve="open",wn=0,Gt("Shield down","good",900),Fe.play("open"),Xr()),Ve==="open"&&wn>.9)return qo();if(Ve==="healed"&&wn>3.4&&Mg(),Ve==="boss"&&I.bossHp<=0)return We.ring(gn.g.position,"#ffc53d",40),Fe.play("boom"),qo();if(Ve==="boss"){let f=gn.g.position;if(f.y+=(88+Math.sin(I.t*.7)*5-f.y)*Math.min(1,i*.9),rn.copy(f),I.shot=(I.shot??3)-i,I.shot<0&&wn>3&&me.distanceTo(f)<170){I.shot=2.4;for(let _ of[-.16,0,.16]){let M=new Ne(gg,vg);M.scale.setScalar(1.35),St.subVectors(me,f).normalize().applyAxisAngle(Ut(0,1,0),_),M.position.copy(f).addScaledVector(St,13),Mt.add(M),Un.push({m:M,d:St.clone(),v:40,t:5})}}}if(Ve==="bossdead"){let f=gn.g;if(f.rotation.z+=i*1.5,f.position.y-=i*12*wn,Math.random()<i*14&&(St.copy(f.position).add(Ut((Math.random()-.5)*22,(Math.random()-.5)*22,(Math.random()-.5)*22)),We.burst(St,Math.random()<.5?"#ffc53d":"#ff3552",40,26,1.6),Fe.play("boom"),wi=.5),wn>2.8&&f.visible)for(We.burst(f.position,"#ffc53d",200,70,2.4),We.burst(f.position,"#19c37d",160,60,2.2),We.ring(f.position,"#19c37d",130,!0),f.visible=!1,I.stopped++,y.w=0,Nt.uHeal.value.set(-190,1,0,0),Fe.play("win"),Gt("City saved","good",3e3);rt.length;)Hi(rt,0);wn>5.4&&xh(!0)}I.city<=0&&I.mode==="patrol"&&Ve!=="done"&&xh(!1)}var Ms=1;function tx(i){if(I.mode==="menu"){Ge.view?.enabled!==!0&&Oi.copy(me);let l=Nt.uTime.value*.05+2.45,h=Ge.aspect>1;me.set(-96,62,26),bt.root.position.copy(me),bt.root.visible=!0;let u=Math.sin(l*2)*.16+3.42;bt.root.rotation.y=u-Math.PI+Math.PI+.32,bt.update(i,.04,0,0,Ss),Ge.position.set(me.x+Math.sin(u+Math.PI)*6.6,me.y+.1,me.z+Math.cos(u+Math.PI)*6.6),Ge.lookAt(me.x,me.y+.45,me.z),Ge.fov!==48&&(Ge.fov=48,Ge.updateProjectionMatrix()),Ge.setViewOffset(innerWidth,innerHeight,h?-innerWidth*.2:0,h?0:innerHeight*.2,innerWidth,innerHeight);return}Ge.view?.enabled&&Ge.clearViewOffset();let e=!ye("quiz").hidden||Ve==="done",t=Lt-gr;gr+=t*(1-Math.exp(-i*(qt.classList.contains("touch")||Wt?9:40)));let n=Kt.length()/50;e&&(gr=Lt+=i*.06);let r=Math.cos(ci);li.set(-Math.sin(gr)*r,Math.sin(ci),-Math.cos(gr)*r);let s=e?15:oi?8:8.8+Math.min(n,2)*1.2,a=oi?2.6:2.9;Oi.lerp(St.set(me.x,me.y+a,me.z),1-Math.exp(-i*16));let o=1;for(let l=1;l<=10;l++){let h=l/10*s;if(Fr(Oi.x-li.x*h,Oi.y-li.y*h,Oi.z-li.z*h)||Oi.y-li.y*h<.7){o=Math.max(.12,(l-1)/10);break}}Ms=o<Ms?o:Ms+(o-Ms)*Math.min(1,i*5),Ge.position.copy(Oi).addScaledVector(li,-s*Ms),Ms<.5&&(Ge.position.y+=(.5-Ms)*2),Ge.lookAt(ct.copy(Ge.position).addScaledVector(li,50)),wi=Math.max(0,wi-i*2),Ss||Ge.position.add(St.set(Math.random()-.5,Math.random()-.5,0).multiplyScalar(wi*.7));let c=62+nn(n-.7,0,1.3)*14;sh+=(c-sh)*Math.min(1,i*4),Math.abs(Ge.fov-sh)>.05&&(Ge.fov=sh,Ge.updateProjectionMatrix()),Ge.updateMatrixWorld(),ye("speed").style.opacity=Ss?0:nn(n-1.1,0,1)}var nx=[...document.querySelectorAll("[data-m]")],ix=ye("radar").getContext("2d"),Mh={},jd=(i,e)=>{Mh[i]!==e&&(Mh[i]=e,ye(i).textContent=e)};function $g(i){jd("pts",I.score.toLocaleString("en")),jd("combo",I.chain>2?`${I.chain} in a chain${fh()>1?`, x${fh()} points`:""}`:I.streak>1?`${I.streak} right in a row`:"");let e=ye("cityb"),t=ye("shb");e.firstElementChild.style.width=nn(I.city,0,100)+"%",e.classList.toggle("low",I.city<35),t.firstElementChild.style.width=nn(I.shield,0,100)+"%",ye("hurt").style.opacity=Math.max(0,(+ye("hurt").style.opacity||0)-i*2),Kd-=i,Kd<0&&(ye("keys").style.opacity=0),ye("guide").classList.toggle("on",Wt),ye("guide").style.visibility=Ve==="travel"||Ve==="boss"&&me.distanceTo(rn)>120?"":"hidden";let n=ye("mark"),r=["travel","fight","open","boss"].includes(Ve);if(r){ct.copy(rn).project(Ge);let v=innerWidth,m=innerHeight,y=ct.z>1,x=(y?-ct.x:ct.x)*v/2+v/2,f=(y?1:-ct.y)*m/2+m/2,_=y||x<40||x>v-40||f<110||f>m-120,M=me.distanceTo(rn);if(n.style.display=M>(Ve==="boss"?120:60)?"block":"none",_){let E=Math.atan2(f-m/2,x-v/2),R=Math.min((v/2-50)/Math.abs(Math.cos(E)||.001),(m/2-130)/Math.abs(Math.sin(E)||.001));x=v/2+Math.cos(E)*R,f=m/2+Math.sin(E)*R,n.style.setProperty("--a",E+"rad")}n.classList.toggle("edge",_),n.style.transform=`translate(${x|0}px,${f|0}px)`,n.lastElementChild.textContent=Math.round(M)+" m"}else n.style.display="none";let s=!ye("quiz").hidden,a=(v,m,y,x,f)=>{if(ct.set(m,y,x).project(Ge),!f||ct.z>1){v.hidden=!0;return}v.hidden=!1,v.style.transform=`translate(${(ct.x+1)*innerWidth/2|0}px,${(1-ct.y)*innerHeight/2|0}px) translate(-50%,-100%)`};cn&&jd("talkt",cn.ask?`${cn.adv?"Advise":"Help"} ${cn.name}`:`Talk to ${cn.name}`),a(ye("talk"),cn?.x,5,cn?.z,cn&&!s&&!(hh>0&&Ho===cn)),hh-=i,a(ye("say"),Ho?.x,4.4,Ho?.z,Ho&&hh>0&&!s);for(let v of nx){let m=nn(1-Yn[v.dataset.m]/sp[v.dataset.m],0,1).toFixed(2);Mh[v.dataset.m]!==m&&(Mh[v.dataset.m]=m,v.style.setProperty("--v",m),v.classList.toggle("rdy",m==="1.00"),document.querySelector(`#touch [data-k=${v.dataset.m}]`).classList.toggle("wait",m!=="1.00"))}let o=Wg(),c=ye("aim");if(o?(ct.copy(o).project(Ge),c.style.opacity=1,c.style.transform=`translate(${(ct.x+1)*innerWidth/2}px,${(1-ct.y)*innerHeight/2}px) rotate(${I.t*90%360}deg)`):c.style.opacity=0,(hg-=i)>0)return;hg=.05;let l=ix,h=132,u=128/420;l.clearRect(0,0,264,264),l.save(),l.beginPath(),l.arc(h,h,128,0,7),l.clip(),l.fillStyle="#06130fe0",l.fillRect(0,0,264,264),l.translate(h,h),l.rotate(Lt),l.fillStyle="#1f5a63";let d=v=>(v-me.x)*u,p=v=>(v-me.z)*u;l.fillRect(d(-900),p(-900),1800*u,1800*u),l.fillStyle="#17352b";for(let v of[-1,1])l.fillRect(d(-600),p(v>0?140:-590),1200*u,450*u);l.fillStyle="#b9d2c7",l.fillRect(d(33),p(-140),16*u,280*u);let g=(v,m,y,x)=>{let f=d(v),_=p(m),M=Math.hypot(f,_);M>116&&(f*=116/M,_*=116/M),l.fillStyle=x,l.beginPath(),l.arc(f,_,y,0,7),l.fill()};for(let v of Mi)v.m.position.distanceTo(me)<400&&g(v.m.position.x,v.m.position.z,4,"#ffc53d");r&&g(rn.x,rn.z,11+Math.sin(I.t*6)*2,"#ff6474");for(let v of rt)g(v.m.position.x,v.m.position.z,4,"#ff9aa5");for(let v of ut.bots)g(v.mid.x,v.mid.z,v.heavy?9:6,"#ff3552");for(let v of ut.ppl)v.ask&&g(v.x,v.z,6,"#ffffff");l.restore(),l.fillStyle="#fff",l.beginPath(),l.moveTo(h,h-13),l.lineTo(h+9,h+10),l.lineTo(h,h+5),l.lineTo(h-9,h+10),l.fill(),l.strokeStyle="#ffffff66",l.lineWidth=3,l.beginPath(),l.arc(h,h,129,0,7),l.stroke()}function wh(i,e=!0){if(jy(i),$n)return;let t=!ye("quiz").hidden;bi.update(t?i*.35:i,Ge),t?(_t.done||(_t.t+=i,ye("qtime").firstElementChild.style.width=Math.max(0,100-_t.t*5)+"%"),bt.update(i,.05,0,0,Ss),Gi.update(i,!0),ut.update(i*.5,me,Nt.uTime.value,0,!1)):I.mode==="menu"?ut.update(i,me,Nt.uTime.value,0,!1):I.mode!=="menu"&&Ve!=="done"&&ex(i),gn.g.visible&&Ve!=="bossdead"&&gn.update(i,me),We.update(t?i*.35:i,Ge),tx(i),qt.classList.contains("fly")&&$g(i),e&&Th(i)}function Kg(i){requestAnimationFrame(Kg);let e=(i-ip)/1e3;if(ip=i,wh(nn(e,.001,.05)),Vg&&!document.hidden&&e<.5&&I.mode!=="menu"&&(Xd+=e,++cg===90)){let t=90/Xd;cg=Xd=0,lh=t<34?lh+1:0,lh>=2&&Sn>0&&(Sn>1&&ph<2?ph++:Sn--,lh=0,jo())}}(async()=>{try{await Promise.race([document.fonts.load("800 60px Gabarito"),new Promise(r=>setTimeout(r,2500))])}catch{}await new Promise(r=>setTimeout(r,30)),bi=km(Mt,Wi),Zd=bi.pm,bt=Um(Mt),We=Fm(Mt),Gi=zm(Mt),gn=Hm(Mt,Zd),ut=Nm({scene:Mt,city:bi,fx:We,sfx:Fe,small:Wi,shoot:(r,s,a,o)=>xg(r,s,a,o),onKill:r=>{Qd(r.heavy?300:80),I.beaten++,La("bot"),r.heavy&&La("heavy")},onSmash:()=>{Qd(20),I.smashed++,La("smash")}}),Ky(),jo();let i=new ga(jn),e=new Js;e.add(bi.dome.clone()),Mt.environment=i.fromScene(e,0,.1,5e3).texture,Mt.environmentIntensity=.75;let t=At.get("lvl");if(t){let r=document.querySelector(`[name=lvl][value=${t==="pro"?"pro":"rookie"}]`);r.checked=!0}if($o(),lp(),wh(.016),document.querySelectorAll("[data-go]").forEach(r=>r.disabled=!1),Vm().then(ep),In.duel){let r=In.duel;document.querySelector(`[name=lvl][value=${r.l}]`).checked=!0,$o(),ye("duel").hidden=!1,ye("duelt").textContent=`${r.by||"A friend"} scored ${r.s.toLocaleString("en")} in ${Ra[r.m]}${r.v?`, with ${r.v.right} right ${r.v.right===1?"answer":"answers"} and ${r.v.bots} robots beaten`:""}. Can you beat that?`,ye("duelb").onclick=()=>Ig(r.m)}let n=In.ask&&Pg(In.ask);n&&setTimeout(()=>qo({solo:!0,q:n,title:"What would you do?"}),500),ye("load").classList.add("off"),Sh?window.pp={showTop:ep,pick:Ng,get seen(){return fr},get run(){return Vi},set run(r){Vi=r},draw(){Th(.016)},RU:It,U:Nt,hero:bt,startDesk:cp,get desk(){return yh},over:vh,snap:Ch,shareScore:Zo,ADVICE:hr,BANK:Bi,idOf:Wr,hud:$g,fx:We,get hole(){return Gr},get wallT(){return zi},set cy(r){gr=r},S:I,P:me,vel:Kt,world:ut,city:bi,bolts:Ts,orbs:Un,coins:Mi,cd:Yn,mvq:Es,turn:Ph,talk:up,get ground(){return oi},get pal(){return cn},set mf(r){Yr=r},frame:wh,begin:qr,answer:hp,proceed:Ug,keys:xr,bugs:rt,boss:gn,anchor:rn,SITES:Aa,get phase(){return Ve},set phase(r){Ve=r},get cur(){return _t},set auto(r){Wt=r},get auto(){return Wt},look(r,s=0){Lt=gr=r,ci=s},bossTime:Lg,ren:jn,cam:Ge,camP:Oi,solved:kg,finish:xh,set q(r){Sn=r,jo()}}:requestAnimationFrame(r=>{ip=r,Kg(r)})})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
