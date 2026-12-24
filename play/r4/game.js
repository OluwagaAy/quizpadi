var Np=0,su=1,Up=2;var au=1,Fp=2,Pi=3,js=0,En=1,Xt=2,Li=0,ro=1,xn=2,ou=3,lu=4,Bp=5,Ys=100,Op=101,zp=102,Hp=103,Gp=104,Vp=200,Wp=201,qp=202,Xp=203,jp=204,Yp=205,Zp=206,$p=207,Kp=208,Jp=209,Qp=210,ef=211,tf=212,nf=213,rf=214,nc=0,ic=1,rc=2,so=3,sc=4,ac=5,oc=6,lc=7,sf=0,af=1,of=2,ir=0,cc=1,hc=2,uc=3,Zs=4,dc=5,pc=6,fc=7;var cu=300,$s=301,ns=302,mc=303,gc=304,ao=306,pl=1e3,Ns=1001,fl=1002,Ei=1003,lf=1004;var oo=1005;var Ai=1006,vc=1007;var is=1008;var ki=1009,hu=1010,uu=1011,Ks=1012,yc=1013,rs=1014,ui=1015,Pn=1016,xc=1017,_c=1018,Js=1020,du=35902,pu=35899,cf=1021,hf=1022,di=1023,lo=1026,co=1027,bc=1028,Mc=1029,uf=1030,fu=1031;var mu=1033,wc=33776,Sc=33777,Tc=33778,Ec=33779,gu=35840,vu=35841,yu=35842,xu=35843,_u=36196,bu=37492,Mu=37496,wu=37808,Su=37809,Tu=37810,Eu=37811,Au=37812,Cu=37813,Ru=37814,Iu=37815,Pu=37816,Lu=37817,ku=37818,Du=37819,Nu=37820,Uu=37821,Fu=36492,Bu=36494,Ou=36495,zu=36283,Hu=36284,Gu=36285,Vu=36286;var Ia=2300,ml=2301,ul=2302,Yh=2400,Zh=2401,$h=2402;var df=3201;var pf=0,ff=1,ss="",hn="srgb",$r="srgb-linear",Pa="linear",ft="srgb";var Zr=7680;var mf=512,gf=513,vf=514,Wu=515,yf=516,xf=517,_f=518,bf=519,Kh=35044,qu=35048;var Xu="300 es",Qi=2e3,La=2001;var er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dl=Math.PI/180,gl=180/Math.PI;function Qs(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(gn[255&i]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[255&e]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[63&t|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[255&n]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Pg(i,e){return(i%e+e)%e}function xh(i,e,t){return(1-t)*i+t*e}function xa(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],g=s[a+2],v=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=g,void(e[t+3]=v);if(u!==v||c!==d||l!==p||h!==g){let f=1-o,y=c*d+l*p+h*g+u*v,x=y>=0?1:-1,m=1-y*y;if(m>Number.EPSILON){let M=Math.sqrt(m),E=Math.atan2(M,y*x);f=Math.sin(f*E)/M,o=Math.sin(o*E)/M}let b=o*x;if(c=c*f+d*b,l=l*f+p*b,h=h*f+g*b,u=u*f+v*b,f===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-o*p,e[t+2]=l*g+h*p+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),u=o(s/2),d=c(n/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(np.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(np.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new A,np=new rn,je=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=r[0],f=r[3],y=r[6],x=r[1],m=r[4],b=r[7],M=r[2],E=r[5],D=r[8];return s[0]=a*v+o*x+c*M,s[3]=a*f+o*m+c*E,s[6]=a*y+o*b+c*D,s[1]=l*v+h*x+u*M,s[4]=l*f+h*m+u*E,s[7]=l*y+h*b+u*D,s[2]=d*v+p*x+g*M,s[5]=d*f+p*m+g*E,s[8]=d*y+p*b+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,g=t*u+n*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*l-h*n)*v,e[2]=(o*n-r*a)*v,e[3]=d*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bh.makeScale(e,t)),this}rotate(e){return this.premultiply(bh.makeRotation(-e)),this}translate(e,t){return this.premultiply(bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bh=new je;function ju(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=ka("canvas");return i.style.display="block",i}var ip={};function Us(i){i in ip||(ip[i]=!0,console.warn(i))}function wf(i,e,t){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var rp=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sp=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lg(){let i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===ft&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=Ds(r.r),r.g=Ds(r.g),r.b=Ds(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Pa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:e,whitePoint:n,transfer:Pa,toXYZ:rp,fromXYZ:sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:rp,fromXYZ:sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var lt=Lg();function Ji(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Ds(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Ms,vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ms===void 0&&(Ms=ka("canvas")),Ms.width=e.width,Ms.height=e.height;let r=Ms.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ka("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Ji(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ji(t[n]/255)):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kg=0,Fs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Mh(r[a].image)):s.push(Mh(r[a]))}else s=Mh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dg=0,wh=new A,Tn=class i extends er{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,c=1009,l=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Qs(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pl:e.x=e.x-Math.floor(e.x);break;case Ns:e.x=e.x<0?0:1;break;case fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case pl:e.y=e.y-Math.floor(e.y);break;case Ns:e.y=e.y<0?0:1;break;case fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null,Tn.DEFAULT_MAPPING=cu,Tn.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],v=c[2],f=c[6],y=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+f)<.1&&Math.abs(l+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(l+1)/2,b=(p+1)/2,M=(y+1)/2,E=(h+d)/4,D=(u+v)/4,z=(g+f)/4;return m>b&&m>M?m<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(m),r=E/n,s=D/n):b>M?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=E/r,s=z/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=D/s,r=z/s),this.set(n,r,s,t),this}let x=Math.sqrt((f-g)*(f-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends er{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Tn(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Da=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(s,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),Fo.subVectors(this.max,_a),ws.subVectors(e.a,_a),Ss.subVectors(e.b,_a),Ts.subVectors(e.c,_a),_r.subVectors(Ss,ws),br.subVectors(Ts,Ss),qr.subVectors(ws,Ts);let t=[0,-_r.z,_r.y,0,-br.z,br.y,0,-qr.z,qr.y,_r.z,0,-_r.x,br.z,0,-br.x,qr.z,0,-qr.x,-_r.y,_r.x,0,-br.y,br.x,0,-qr.y,qr.x,0];return!!Sh(t,ws,Ss,Ts,Fo)&&(t=[1,0,0,0,1,0,0,0,1],!!Sh(t,ws,Ss,Ts,Fo)&&(Bo.crossVectors(_r,br),t=[Bo.x,Bo.y,Bo.z],Sh(t,ws,Ss,Ts,Fo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(oi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new A,new A,new A,new A,new A,new A,new A,new A],oi=new A,Uo=new Jn,ws=new A,Ss=new A,Ts=new A,_r=new A,br=new A,qr=new A,_a=new A,Fo=new A,Bo=new A,Xr=new A;function Sh(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Xr.fromArray(i,s);let o=r.x*Math.abs(Xr.x)+r.y*Math.abs(Xr.y)+r.z*Math.abs(Xr.z),c=e.dot(Xr),l=t.dot(Xr),h=n.dot(Xr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ng=new Jn,ba=new A,Th=new A,Qn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ng.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);let t=ba.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(ba,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(Th)),this.expandByPoint(ba.copy(e.center).sub(Th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ji=new A,Eh=new A,Oo=new A,Mr=new A,Ah=new A,zo=new A,Ch=new A,Kr=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Eh.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(Eh);let s=.5*e.distanceTo(t),a=-this.direction.dot(Oo),o=Mr.dot(this.direction),c=-Mr.dot(Oo),l=Mr.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Eh).addScaledVector(Oo,d),p}intersectSphere(e,t){ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),r=ji.dot(ji)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>r?null:((o>n||n!=n)&&(n=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,r,s){Ah.subVectors(t,e),zo.subVectors(n,e),Ch.crossVectors(Ah,zo);let a,o=this.direction.dot(Ch);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Mr.subVectors(this.origin,e);let c=a*this.direction.dot(zo.crossVectors(Mr,zo));if(c<0)return null;let l=a*this.direction.dot(Ah.cross(Mr));if(l<0||c+l>o)return null;let h=-a*Mr.dot(Ch);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(e,t,n,r,s,a,o,c,l,h,u,d,p,g,v,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,u,d,p,g,v,f)}set(e,t,n,r,s,a,o,c,l,h,u,d,p,g,v,f){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=c,y[2]=l,y[6]=h,y[10]=u,y[14]=d,y[3]=p,y[7]=g,y[11]=v,y[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Es.setFromMatrixColumn(e,0).length(),s=1/Es.setFromMatrixColumn(e,1).length(),a=1/Es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ug,e,Fg)}lookAt(e,t,n){let r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),wr.crossVectors(n,Fn),wr.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),wr.crossVectors(n,Fn)),wr.normalize(),Ho.crossVectors(Fn,wr),r[0]=wr.x,r[4]=Ho.x,r[8]=Fn.x,r[1]=wr.y,r[5]=Ho.y,r[9]=Fn.y,r[2]=wr.z,r[6]=Ho.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],f=n[10],y=n[14],x=n[3],m=n[7],b=n[11],M=n[15],E=r[0],D=r[4],z=r[8],N=r[12],V=r[1],W=r[5],G=r[9],re=r[13],q=r[2],Y=r[6],ee=r[10],ge=r[14],ce=r[3],Me=r[7],te=r[11],le=r[15];return s[0]=a*E+o*V+c*q+l*ce,s[4]=a*D+o*W+c*Y+l*Me,s[8]=a*z+o*G+c*ee+l*te,s[12]=a*N+o*re+c*ge+l*le,s[1]=h*E+u*V+d*q+p*ce,s[5]=h*D+u*W+d*Y+p*Me,s[9]=h*z+u*G+d*ee+p*te,s[13]=h*N+u*re+d*ge+p*le,s[2]=g*E+v*V+f*q+y*ce,s[6]=g*D+v*W+f*Y+y*Me,s[10]=g*z+v*G+f*ee+y*te,s[14]=g*N+v*re+f*ge+y*le,s[3]=x*E+m*V+b*q+M*ce,s[7]=x*D+m*W+b*Y+M*Me,s[11]=x*z+m*G+b*ee+M*te,s[15]=x*N+m*re+b*ge+M*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-r*l*u-s*o*d+n*l*d+r*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-r*a*p+r*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+n*a*p+s*o*h-n*l*h)+e[15]*(-r*o*h-t*c*u+t*o*d+r*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],f=e[14],y=e[15],x=u*f*l-v*d*l+v*c*p-o*f*p-u*c*y+o*d*y,m=g*d*l-h*f*l-g*c*p+a*f*p+h*c*y-a*d*y,b=h*v*l-g*u*l+g*o*p-a*v*p-h*o*y+a*u*y,M=g*u*c-h*v*c-g*o*d+a*v*d+h*o*f-a*u*f,E=t*x+n*m+r*b+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/E;return e[0]=x*D,e[1]=(v*d*s-u*f*s-v*r*p+n*f*p+u*r*y-n*d*y)*D,e[2]=(o*f*s-v*c*s+v*r*l-n*f*l-o*r*y+n*c*y)*D,e[3]=(u*c*s-o*d*s-u*r*l+n*d*l+o*r*p-n*c*p)*D,e[4]=m*D,e[5]=(h*f*s-g*d*s+g*r*p-t*f*p-h*r*y+t*d*y)*D,e[6]=(g*c*s-a*f*s-g*r*l+t*f*l+a*r*y-t*c*y)*D,e[7]=(a*d*s-h*c*s+h*r*l-t*d*l-a*r*p+t*c*p)*D,e[8]=b*D,e[9]=(g*u*s-h*v*s-g*n*p+t*v*p+h*n*y-t*u*y)*D,e[10]=(a*v*s-g*o*s+g*n*l-t*v*l-a*n*y+t*o*y)*D,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*p-t*o*p)*D,e[12]=M*D,e[13]=(h*v*r-g*u*r+g*n*d-t*v*d-h*n*f+t*u*f)*D,e[14]=(g*o*r-a*v*r-g*n*c+t*v*c+a*n*f-t*o*f)*D,e[15]=(a*u*r-h*o*r+h*n*c-t*u*c-a*n*d+t*o*d)*D,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,g=s*u,v=a*h,f=a*u,y=o*u,x=c*l,m=c*h,b=c*u,M=n.x,E=n.y,D=n.z;return r[0]=(1-(v+y))*M,r[1]=(p+b)*M,r[2]=(g-m)*M,r[3]=0,r[4]=(p-b)*E,r[5]=(1-(d+y))*E,r[6]=(f+x)*E,r[7]=0,r[8]=(g+m)*D,r[9]=(f-x)*D,r[10]=(1-(d+v))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Es.set(r[0],r[1],r[2]).length(),a=Es.set(r[4],r[5],r[6]).length(),o=Es.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],li.copy(this);let c=1/s,l=1/a,h=1/o;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=l,li.elements[5]*=l,li.elements[6]*=l,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,t.setFromRotationMatrix(li),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),g,v;if(c)g=s/(a-s),v=a*s/(a-s);else if(o===Qi)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else{if(o!==La)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),v=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),g,v;if(c)g=1/(a-s),v=a/(a-s);else if(o===Qi)g=-2/(a-s),v=-(a+s)/(a-s);else{if(o!==La)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),v=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Es=new A,li=new Fe,Ug=new A(0,0,0),Fg=new A(1,1,1),wr=new A,Ho=new A,Fn=new A,ap=new Fe,op=new rn,un=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ap,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return op.setFromEuler(this),this.setFromQuaternion(op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Bg=0,lp=new A,As=new rn,Yi=new Fe,Go=new A,Ma=new A,Og=new A,zg=new rn,cp=new A(1,0,0),hp=new A(0,1,0),up=new A(0,0,1),dp={type:"added"},Hg={type:"removed"},Cs={type:"childadded",child:null},Rh={type:"childremoved",child:null},Nt=class i extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new un,n=new rn,r=new A(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Fe},normalMatrix:{value:new je}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(cp,e)}rotateY(e){return this.rotateOnAxis(hp,e)}rotateZ(e){return this.rotateOnAxis(up,e)}translateOnAxis(e,t){return lp.copy(e).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cp,e)}translateY(e){return this.translateOnAxis(hp,e)}translateZ(e){return this.translateOnAxis(up,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Go.copy(e):Go.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Ma,Go,this.up):Yi.lookAt(Go,Ma,this.up),this.quaternion.setFromRotationMatrix(Yi),r&&(Yi.extractRotation(r.matrixWorld),As.setFromRotationMatrix(Yi),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dp),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hg),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dp),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,Og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,zg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Nt.DEFAULT_UP=new A(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new A,Zi=new A,Ih=new A,$i=new A,Rs=new A,Is=new A,pp=new A,Ph=new A,Lh=new A,kh=new A,Dh=new _t,Nh=new _t,Uh=new _t,Ki=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ci.subVectors(e,t),r.cross(ci);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ci.subVectors(r,t),Zi.subVectors(n,t),Ih.subVectors(e,t);let a=ci.dot(ci),o=ci.dot(Zi),c=ci.dot(Ih),l=Zi.dot(Zi),h=Zi.dot(Ih),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,$i)!==null&&$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,$i.x),c.addScaledVector(a,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Dh.setScalar(0),Nh.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(e,t),Nh.fromBufferAttribute(e,n),Uh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Dh,s.x),a.addScaledVector(Nh,s.y),a.addScaledVector(Uh,s.z),a}static isFrontFacing(e,t,n,r){return ci.subVectors(n,t),Zi.subVectors(e,t),ci.cross(Zi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),.5*ci.cross(Zi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Rs.subVectors(r,n),Is.subVectors(s,n),Ph.subVectors(e,n);let c=Rs.dot(Ph),l=Is.dot(Ph);if(c<=0&&l<=0)return t.copy(n);Lh.subVectors(e,r);let h=Rs.dot(Lh),u=Is.dot(Lh);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Rs,a);kh.subVectors(e,s);let p=Rs.dot(kh),g=Is.dot(kh);if(g>=0&&p<=g)return t.copy(s);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Is,o);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return pp.subVectors(s,r),o=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(pp,o);let y=1/(f+v+d);return a=v*y,o=d*y,t.copy(n).addScaledVector(Rs,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function Fh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=Pg(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Fh(a,s,e+1/3),this.g=Fh(a,s,e),this.b=Fh(a,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=hn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Sf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return lt.workingToColorSpace(vn.copy(this),e),65536*Math.round(it(255*vn.r,0,255))+256*Math.round(it(255*vn.g,0,255))+Math.round(it(255*vn.b,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(vn.copy(this),t);let n=vn.r,r=vn.g,s=vn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=hn){lt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,r=vn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Vo);let n=xh(Sr.h,Vo.h,t),r=xh(Sr.s,Vo.s,t),s=xh(Sr.l,Vo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Pe;Pe.NAMES=Sf;var Gg=0,Ci=class extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gt=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ay=Vg();function Vg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,r[c]=24,r[256|c]=24):(n[c]=31744,n[256|c]=64512,r[c]=13,r[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var Wt=new A,Wo=new fe,Wg=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kh,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix3(e),this.setXY(t,Wo.x,Wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xa(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xa(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xa(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xa(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),n=Rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),n=Rn(n,this.array),r=Rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),n=Rn(n,this.array),r=Rn(r,this.array),s=Rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kh&&(e.usage=this.usage),e}};var Ua=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fa=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var De=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},qg=0,Kn=new Fe,Bh=new Nt,Ps=new A,Bn=new Jn,wa=new Jn,nn=new A,ct=class i extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ju(e)?Fa:Ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];wa.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Bn.min,wa.min),Bn.expandByPoint(nn),nn.addVectors(Bn.max,wa.max),Bn.expandByPoint(nn)):(Bn.expandByPoint(wa.min),Bn.expandByPoint(wa.max))}Bn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)nn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(nn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)nn.fromBufferAttribute(o,l),c&&(Ps.fromBufferAttribute(e,l),nn.add(Ps)),r=Math.max(r,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let z=0;z<n.count;z++)o[z]=new A,c[z]=new A;let l=new A,h=new A,u=new A,d=new fe,p=new fe,g=new fe,v=new A,f=new A;function y(z,N,V){l.fromBufferAttribute(n,z),h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,V),d.fromBufferAttribute(s,z),p.fromBufferAttribute(s,N),g.fromBufferAttribute(s,V),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let W=1/(p.x*g.y-g.x*p.y);isFinite(W)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(W),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(W),o[z].add(v),o[N].add(v),o[V].add(v),c[z].add(f),c[N].add(f),c[V].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let z=0,N=x.length;z<N;++z){let V=x[z],W=V.start;for(let G=W,re=W+V.count;G<re;G+=3)y(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let m=new A,b=new A,M=new A,E=new A;function D(z){M.fromBufferAttribute(r,z),E.copy(M);let N=o[z];m.copy(N),m.sub(M.multiplyScalar(M.dot(N))).normalize(),b.crossVectors(E,N);let V=b.dot(c[z])<0?-1:1;a.setXYZW(z,m.x,m.y,m.z,V)}for(let z=0,N=x.length;z<N;++z){let V=x[z],W=V.start;for(let G=W,re=W+V.count;G<re;G+=3)D(e.getX(G+0)),D(e.getX(G+1)),D(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new A,s=new A,a=new A,o=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let v=0,f=c.length;v<f;v++){p=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let y=0;y<h;y++)d[g++]=l[p++]}return new Et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fp=new Fe,jr=new Kr,qo=new Qn,mp=new A,Xo=new A,jo=new A,Yo=new A,Oh=new A,Zo=new A,gp=new A,$o=new A,Le=class extends Nt{constructor(e=new ct,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Zo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Oh.fromBufferAttribute(u,e),a?Zo.addScaledVector(Oh,h):Zo.addScaledVector(Oh.sub(t),h))}t.add(Zo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),jr.copy(e.ray).recast(e.near),qo.containsPoint(jr.origin)===!1&&(jr.intersectSphere(qo,mp)===null||jr.origin.distanceToSquared(mp)>(e.far-e.near)**2))return;fp.copy(s).invert(),jr.copy(e.ray).applyMatrix4(fp),n.boundingBox!==null&&jr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,jr)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let f=d[g],y=a[f.materialIndex];for(let x=Math.max(f.start,p.start),m=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));x<m;x+=3)r=Ko(this,y,e,n,l,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);g<v;g+=3)r=Ko(this,a,e,n,l,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),t.push(r));else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let f=d[g],y=a[f.materialIndex];for(let x=Math.max(f.start,p.start),m=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));x<m;x+=3)r=Ko(this,y,e,n,l,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);g<v;g+=3)r=Ko(this,a,e,n,l,h,u,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}};function Ko(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Xo),i.getVertexPosition(c,jo),i.getVertexPosition(l,Yo);let h=(function(u,d,p,g,v,f,y,x){let m;if(m=d.side===1?g.intersectTriangle(y,f,v,!0,x):g.intersectTriangle(v,f,y,d.side===0,x),m===null)return null;$o.copy(x),$o.applyMatrix4(u.matrixWorld);let b=p.ray.origin.distanceTo($o);return b<p.near||b>p.far?null:{distance:b,point:$o.clone(),object:u}})(i,e,t,n,Xo,jo,Yo,gp);if(h){let u=new A;Ki.getBarycoord(gp,Xo,jo,Yo,u),r&&(h.uv=Ki.getInterpolatedAttribute(r,o,c,l,u,new fe)),s&&(h.uv1=Ki.getInterpolatedAttribute(s,o,c,l,u,new fe)),a&&(h.normal=Ki.getInterpolatedAttribute(a,o,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new A,materialIndex:0};Ki.getNormal(Xo,jo,Yo,d.normal),h.face=d,h.barycoord=u}return h}var In=class i extends ct{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function g(v,f,y,x,m,b,M,E,D,z,N){let V=b/D,W=M/z,G=b/2,re=M/2,q=E/2,Y=D+1,ee=z+1,ge=0,ce=0,Me=new A;for(let te=0;te<ee;te++){let le=te*W-re;for(let ae=0;ae<Y;ae++){let j=ae*V-G;Me[v]=j*x,Me[f]=le*m,Me[y]=q,l.push(Me.x,Me.y,Me.z),Me[v]=0,Me[f]=0,Me[y]=E>0?1:-1,h.push(Me.x,Me.y,Me.z),u.push(ae/D),u.push(1-te/z),ge+=1}}for(let te=0;te<z;te++)for(let le=0;le<D;le++){let ae=d+le+Y*te,j=d+le+Y*(te+1),he=d+(le+1)+Y*(te+1),$=d+(le+1)+Y*te;c.push(ae,j,$),c.push(j,he,$),ce+=6}o.addGroup(p,ce,N),p+=ce,d+=ge}g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function as(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=as(i[t]);for(let r in n)e[r]=n[r]}return e}function Yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var rr={clone:as,merge:_n},vt=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Bs=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Tr=new A,vp=new fe,yp=new fe,yn=class extends Bs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*gl*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*dl*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*gl*Math.atan(Math.tan(.5*dl*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,vp,yp),t.subVectors(yp,vp)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*dl*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ls=-90,_l=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yn(Ls,1,e,t);r.layers=this.layers,this.add(r);let s=new yn(Ls,1,e,t);s.layers=this.layers,this.add(s);let a=new yn(Ls,1,e,t);a.layers=this.layers,this.add(a);let o=new yn(Ls,1,e,t);o.layers=this.layers,this.add(o);let c=new yn(Ls,1,e,t);c.layers=this.layers,this.add(c);let l=new yn(Ls,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==La)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ba=class extends Tn{constructor(e=[],t=301,n,r,s,a,o,c,l,h){super(e,t,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bl=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ba(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new In(5,5,5),s=new vt({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Le(r,s),o=t.minFilter;return t.minFilter===is&&(t.minFilter=Ai),new _l(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},wt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,n),y=this._getHandJoint(l,v);f!==null&&(y.matrix.fromArray(f.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=f.radius),y.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Oa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zs=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Cy=new A;var Ry=new A,Iy=new A,Py=new A,Ly=new fe,ky=new fe,Dy=new Fe,Ny=new A,Uy=new A,Fy=new A,By=new fe,Oy=new fe,zy=new fe;var Hy=new A,Gy=new A;var Vy=new A,Wy=new _t,qy=new _t,Xy=new A,jy=new Fe,Yy=new A,Zy=new Qn,$y=new Fe,Ky=new Kr;var Ml=class extends Tn{constructor(e=null,t=1,n=1,r,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jy=new Fe,Qy=new Fe;var tr=class extends Et{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ks=new Fe,xp=new Fe,Jo=[],_p=new Jn,jg=new Fe,Sa=new Le,Ta=new Qn,zn=class extends Le{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,jg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),_p.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(_p)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),Ta.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(n),e.ray.intersectsSphere(Ta)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ks),xp.multiplyMatrices(n,ks),Sa.matrixWorld=xp,Sa.raycast(e,Jo);for(let a=0,o=Jo.length;a<o;a++){let c=Jo[a];c.instanceId=s,c.object=this,t.push(c)}Jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ml(new Float32Array(r*this.count),r,this.count,bc,ui));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zh=new A,Yg=new A,Zg=new je,Si=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=zh.subVectors(n,t).cross(Yg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zg.getNormalMatrix(e),r=this.coplanarPoint(zh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yr=new Qn,$g=new fe(.5,.5),Qo=new A,Cr=class{constructor(e=new Si,t=new Si,n=new Si,r=new Si,s=new Si,a=new Si){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],g=s[8],v=s[9],f=s[10],y=s[11],x=s[12],m=s[13],b=s[14],M=s[15];if(r[0].setComponents(l-a,p-h,y-g,M-x).normalize(),r[1].setComponents(l+a,p+h,y+g,M+x).normalize(),r[2].setComponents(l+o,p+u,y+v,M+m).normalize(),r[3].setComponents(l-o,p-u,y-v,M-m).normalize(),n)r[4].setComponents(c,d,f,b).normalize(),r[5].setComponents(l-c,p-d,y-f,M-b).normalize();else if(r[4].setComponents(l-c,p-d,y-f,M-b).normalize(),t===Qi)r[5].setComponents(l+c,p+d,y+f,M+b).normalize();else{if(t!==La)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(c,d,f,b).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);let t=$g.distanceTo(e.center);return Yr.radius=.7071067811865476+t,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Qo.x=r.normal.x>0?e.max.x:e.min.x,Qo.y=r.normal.y>0?e.max.y:e.min.y,Qo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mi=new Fe,wi=new Cr,wl=class i{constructor(){this.coordinateSystem=Qi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Mi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),wi.setFromProjectionMatrix(Mi,r.coordinateSystem,r.reversedDepth),wi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Mi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),wi.setFromProjectionMatrix(Mi,r.coordinateSystem,r.reversedDepth),wi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Mi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),wi.setFromProjectionMatrix(Mi,r.coordinateSystem,r.reversedDepth),wi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Mi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),wi.setFromProjectionMatrix(Mi,r.coordinateSystem,r.reversedDepth),wi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Mi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),wi.setFromProjectionMatrix(Mi,r.coordinateSystem,r.reversedDepth),wi.containsPoint(e))return!0}return!1}clone(){return new i}};var Jh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},ex=new Fe,tx=new Pe(1,1,1),nx=new Cr,ix=new wl,rx=new Jn,sx=new Qn,ax=new A,ox=new A,lx=new A,cx=new Jh,hx=new Le;var Hs=class extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sl=new A,Tl=new A,bp=new Fe,Ea=new Kr,el=new Qn,Hh=new A,Mp=new A,El=class extends Nt{constructor(e=new ct,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Sl.fromBufferAttribute(t,r-1),Tl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Sl.distanceTo(Tl);e.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),el.radius+=s,e.ray.intersectsSphere(el)===!1)return;bp.copy(r).invert(),Ea.copy(e.ray).applyMatrix4(bp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,v=p-1;g<v;g+=l){let f=h.getX(g),y=h.getX(g+1),x=tl(this,e,Ea,c,f,y,g);x&&t.push(x)}if(this.isLineLoop){let g=h.getX(p-1),v=h.getX(d),f=tl(this,e,Ea,c,g,v,p-1);f&&t.push(f)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,v=p-1;g<v;g+=l){let f=tl(this,e,Ea,c,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){let g=tl(this,e,Ea,c,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tl(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Sl.fromBufferAttribute(o,r),Tl.fromBufferAttribute(o,s),t.distanceSqToSegment(Sl,Tl,Hh,Mp)>n)return;Hh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Hh);return c<e.near||c>e.far?void 0:{distance:c,point:Mp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var wp=new A,Sp=new A,za=class extends El{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)wp.fromBufferAttribute(t,r),Sp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+wp.distanceTo(Sp);e.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Al=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tp=new Fe,Qh=new Kr,nl=new Qn,il=new A,nr=class extends Nt{constructor(e=new ct,t=new Al){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(r),nl.radius+=s,e.ray.intersectsSphere(nl)===!1)return;Tp.copy(r).invert(),Qh.copy(e.ray).applyMatrix4(Tp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null)for(let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);u<d;u++){let p=l.getX(u);il.fromBufferAttribute(h,p),Ep(il,p,c,r,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)il.fromBufferAttribute(h,u),Ep(il,u,c,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ep(i,e,t,n,r,s,a){let o=Qh.distanceSqToPoint(i);if(o<t){let c=new A;Qh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jr=class extends Tn{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ha=class extends Tn{constructor(e,t,n=1014,r,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==lo&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ga=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ri=class i extends ct{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,g=2*n+s,v=r+1,f=new A,y=new A;for(let x=0;x<=g;x++){let m=0,b=0,M=0,E=0;if(x<=n){let N=x/n,V=N*Math.PI/2;b=-h-e*Math.cos(V),M=e*Math.sin(V),E=-e*Math.cos(V),m=N*u}else if(x<=n+s){let N=(x-n)/s;b=N*t-h,M=e,E=0,m=u+N*d}else{let N=(x-n-s)/n,V=N*Math.PI/2;b=h+e*Math.sin(V),M=e*Math.cos(V),E=e*Math.sin(V),m=u+d+N*u}let D=Math.max(0,Math.min(1,m/p)),z=0;x===0?z=.5/r:x===g&&(z=-.5/r);for(let N=0;N<=r;N++){let V=N/r,W=V*Math.PI*2,G=Math.sin(W),re=Math.cos(W);y.x=-M*re,y.y=b,y.z=M*G,o.push(y.x,y.y,y.z),f.set(-M*re,E,M*G),f.normalize(),c.push(f.x,f.y,f.z),l.push(V+z,D)}if(x>0){let N=(x-1)*v;for(let V=0;V<r;V++){let W=N+V,G=N+V+1,re=x*v+V,q=x*v+V+1;a.push(W,G,re),a.push(G,q,re)}}}this.setIndex(a),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Gs=class i extends ct{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new A,h=new fe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qt=class i extends ct{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],g=0,v=[],f=n/2,y=0;function x(m){let b=g,M=new fe,E=new A,D=0,z=m===!0?e:t,N=m===!0?1:-1;for(let W=1;W<=r;W++)u.push(0,f*N,0),d.push(0,N,0),p.push(.5,.5),g++;let V=g;for(let W=0;W<=r;W++){let G=W/r*c+o,re=Math.cos(G),q=Math.sin(G);E.x=z*q,E.y=f*N,E.z=z*re,u.push(E.x,E.y,E.z),d.push(0,N,0),M.x=.5*re+.5,M.y=.5*q*N+.5,p.push(M.x,M.y),g++}for(let W=0;W<r;W++){let G=b+W,re=V+W;m===!0?h.push(re,re+1,G):h.push(re+1,re,G),D+=3}l.addGroup(y,D,m===!0?1:2),y+=D}(function(){let m=new A,b=new A,M=0,E=(t-e)/n;for(let D=0;D<=s;D++){let z=[],N=D/s,V=N*(t-e)+e;for(let W=0;W<=r;W++){let G=W/r,re=G*c+o,q=Math.sin(re),Y=Math.cos(re);b.x=V*q,b.y=-N*n+f,b.z=V*Y,u.push(b.x,b.y,b.z),m.set(q,E,Y).normalize(),d.push(m.x,m.y,m.z),p.push(G,1-N),z.push(g++)}v.push(z)}for(let D=0;D<r;D++)for(let z=0;z<s;z++){let N=v[z][D],V=v[z+1][D],W=v[z+1][D+1],G=v[z][D+1];(e>0||z!==0)&&(h.push(N,V,G),M+=3),(t>0||z!==s-1)&&(h.push(V,W,G),M+=3)}l.addGroup(y,M,0),y+=M})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hi=class i extends qt{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rr=class i extends ct{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(p,g,v,f){let y=f+1,x=[];for(let m=0;m<=y;m++){x[m]=[];let b=p.clone().lerp(v,m/y),M=g.clone().lerp(v,m/y),E=y-m;for(let D=0;D<=E;D++)x[m][D]=D===0&&m===y?b:b.clone().lerp(M,D/E)}for(let m=0;m<y;m++)for(let b=0;b<2*(y-m)-1;b++){let M=Math.floor(b/2);b%2==0?(c(x[m][M+1]),c(x[m+1][M]),c(x[m][M])):(c(x[m][M+1]),c(x[m+1][M+1]),c(x[m+1][M]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,g){let v=3*p;g.x=e[v+0],g.y=e[v+1],g.z=e[v+2]}function h(p,g,v,f){f<0&&p.x===1&&(a[g]=p.x-1),v.x===0&&v.z===0&&(a[g]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let g=new A,v=new A,f=new A;for(let y=0;y<t.length;y+=3)l(t[y+0],g),l(t[y+1],v),l(t[y+2],f),o(g,v,f,p)})(r),(function(p){let g=new A;for(let v=0;v<s.length;v+=3)g.x=s[v+0],g.y=s[v+1],g.z=s[v+2],g.normalize().multiplyScalar(p),s[v+0]=g.x,s[v+1]=g.y,s[v+2]=g.z})(n),(function(){let p=new A;for(let g=0;g<s.length;g+=3){p.x=s[g+0],p.y=s[g+1],p.z=s[g+2];let v=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(v,1-f)}(function(){let g=new A,v=new A,f=new A,y=new A,x=new fe,m=new fe,b=new fe;for(let M=0,E=0;M<s.length;M+=9,E+=6){g.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),f.set(s[M+6],s[M+7],s[M+8]),x.set(a[E+0],a[E+1]),m.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),y.copy(g).add(v).add(f).divideScalar(3);let D=u(y);h(x,E+0,g,D),h(m,E+2,v,D),h(b,E+4,f,D)}})(),(function(){for(let g=0;g<a.length;g+=6){let v=a[g+0],f=a[g+2],y=a[g+4],x=Math.max(v,f,y),m=Math.min(v,f,y);x>.9&&m<.1&&(v<.2&&(a[g+0]+=1),f<.2&&(a[g+2]+=1),y<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Cl=class i extends Rr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},rl=new A,sl=new A,Gh=new A,al=new Ki,Rl=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(dl*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:v,b:f,c:y}=al;if(v.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),y.fromBufferAttribute(o,l[2]),al.getNormal(Gh),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let m=(x+1)%3,b=u[x],M=u[m],E=al[h[x]],D=al[h[m]],z=`${b}_${M}`,N=`${M}_${b}`;N in d&&d[N]?(Gh.dot(d[N].normal)<=s&&(p.push(E.x,E.y,E.z),p.push(D.x,D.y,D.z)),d[N]=null):z in d||(d[z]={index0:l[x],index1:l[m],normal:Gh.clone()})}}for(let g in d)if(d[g]){let{index0:v,index1:f}=d[g];rl.fromBufferAttribute(o,v),sl.fromBufferAttribute(o,f),p.push(rl.x,rl.y,rl.z),p.push(sl.x,sl.y,sl.z)}this.setAttribute("position",new De(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=n[r]-a,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new fe:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,r=[],s=[],a=[],o=new A,c=new Fe;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new A)}s[0]=new A,a[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(it(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(it(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vs=class extends Hn{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new fe){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Il=class extends Vs{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var ol=new A,Vh=new Zu,Wh=new Zu,qh=new Zu,Pl=class extends Hn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new A){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=r[(l-1)%s]:(ol.subVectors(r[0],r[1]).add(r[0]),o=ol);let u=r[l%s],d=r[(l+1)%s];if(this.closed||l+2<s?c=r[(l+2)%s]:(ol.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=ol),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),Vh.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,g,v,f),Wh.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,g,v,f),qh.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,g,v,f)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),Wh.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),qh.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return n.set(Vh.calc(h),Wh.calc(h),qh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ap(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function Ca(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function Ra(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var Va=class extends Hn{constructor(e=new fe,t=new fe,n=new fe,r=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new fe){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ra(e,r.x,s.x,a.x,o.x),Ra(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends Hn{constructor(e=new A,t=new A,n=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new A){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ra(e,r.x,s.x,a.x,o.x),Ra(e,r.y,s.y,a.y,o.y),Ra(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends Hn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends Hn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Hn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ca(e,r.x,s.x,a.x),Ca(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Hn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ca(e,r.x,s.x,a.x),Ca(e,r.y,s.y,a.y),Ca(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ap(o,c.x,l.x,h.x,u.x),Ap(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new fe().fromArray(r))}return this}},Dl=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:Pl,CubicBezierCurve:Va,CubicBezierCurve3:Ll,EllipseCurve:Vs,LineCurve:Wa,LineCurve3:kl,QuadraticBezierCurve:qa,QuadraticBezierCurve3:Xa,SplineCurve:ja}),Nl=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Dl[r.type]().fromJSON(r))}return this}},Ya=class extends Nl{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wa(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new qa(this.currentPoint.clone(),new fe(e,t),new fe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Va(this.currentPoint.clone(),new fe(e,t),new fe(n,r),new fe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ja(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new Vs(e,t,n,r,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Za=class extends Ya{constructor(e){super(e),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ya().fromJSON(r))}return this}};function Kg(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Cp(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(h,u,d,p){let g=[];for(let v=0,f=u.length;v<f;v++){let y=Cp(h,u[v]*p,v<f-1?u[v+1]*p:h.length,p,!1);y===y.next&&(y.steiner=!0),g.push(s0(y))}g.sort(n0);for(let v=0;v<g.length;v++)d=i0(g[v],d);return d})(i,e,s,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<r;d+=t){let p=i[d],g=i[d+1];p<o&&(o=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return $a(s,a,t,o,c,l,0),a}function Cp(i,e,t,n,r){let s;if(r===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Rp(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Rp(a/n|0,i[a],i[a+1],s);return s&&Ws(s,s.next)&&(Ja(s),s=s.next),s}function Qr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Ws(n,n.next)&&Lt(n.prev,n,n.next)!==0)n=n.next;else{if(Ja(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function $a(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=eu(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let g,v=1;do{let f,y=p;p=null;let x=null;for(g=0;y;){g++;let m=y,b=0;for(let E=0;E<v&&(b++,m=m.nextZ,m);E++);let M=v;for(;b>0||M>0&&m;)b!==0&&(M===0||!m||y.z<=m.z)?(f=y,y=y.nextZ,b--):(f=m,m=m.nextZ,M--),x?x.nextZ=f:p=f,f.prevZ=x,x=f;y=m}x.nextZ=null,v*=2}while(g>1)})(d)})(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Qg(i,n,r,s):Jg(i))e.push(c.i,i.i,l.i),Ja(i),i=l.next,o=l.next;else if((i=l)===o){a?a===1?$a(i=e0(Qr(i),e),e,t,n,r,s,2):a===2&&t0(i,e,t,n,r,s):$a(Qr(i),e,t,n,r,s,1);break}}}function Jg(i){let e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(r,s,a),u=Math.min(o,c,l),d=Math.max(r,s,a),p=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Aa(r,o,s,c,a,l,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qg(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Lt(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,u=s.y,d=a.y,p=Math.min(o,c,l),g=Math.min(h,u,d),v=Math.max(o,c,l),f=Math.max(h,u,d),y=eu(p,g,e,t,n),x=eu(v,f,e,t,n),m=i.prevZ,b=i.nextZ;for(;m&&m.z>=y&&b&&b.z<=x;){if(m.x>=p&&m.x<=v&&m.y>=g&&m.y<=f&&m!==r&&m!==a&&Aa(o,h,c,u,l,d,m.x,m.y)&&Lt(m.prev,m,m.next)>=0||(m=m.prevZ,b.x>=p&&b.x<=v&&b.y>=g&&b.y<=f&&b!==r&&b!==a&&Aa(o,h,c,u,l,d,b.x,b.y)&&Lt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;m&&m.z>=y;){if(m.x>=p&&m.x<=v&&m.y>=g&&m.y<=f&&m!==r&&m!==a&&Aa(o,h,c,u,l,d,m.x,m.y)&&Lt(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;b&&b.z<=x;){if(b.x>=p&&b.x<=v&&b.y>=g&&b.y<=f&&b!==r&&b!==a&&Aa(o,h,c,u,l,d,b.x,b.y)&&Lt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function e0(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ws(n,r)&&Ef(n,t,t.next,r)&&Ka(n,r)&&Ka(r,n)&&(e.push(n.i,t.i,r.i),Ja(t),Ja(t.next),t=i=r),t=t.next}while(t!==i);return Qr(t)}function t0(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&a0(a,o)){let c=Af(a,o);return a=Qr(a,a.next),c=Qr(c,c.next),$a(a,e,t,n,r,s,0),void $a(c,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function n0(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function i0(i,e){let t=(function(r,s){let a=s,o=r.x,c=r.y,l,h=-1/0;if(Ws(r,a))return a;do{if(Ws(r,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let v=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(v<=o&&v>h&&(h=v,l=a.x<a.next.x?a:a.next,v===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,g=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Tf(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let v=Math.abs(c-a.y)/(o-a.x);Ka(a,r)&&(v<g||v===g&&(a.x>l.x||a.x===l.x&&r0(l,a)))&&(l=a,g=v)}a=a.next}while(a!==u);return l})(i,e);if(!t)return e;let n=Af(t,i);return Qr(n,n.next),Qr(t,t.next)}function r0(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function eu(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function s0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tf(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Aa(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Tf(i,e,t,n,r,s,a,o)}function a0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&Ef(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(Ka(i,e)&&Ka(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||Ws(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ws(i,e){return i.x===e.x&&i.y===e.y}function Ef(i,e,t,n){let r=cl(Lt(i,e,t)),s=cl(Lt(i,e,n)),a=cl(Lt(t,n,i)),o=cl(Lt(t,n,e));return r!==s&&a!==o||!(r!==0||!ll(i,t,e))||!(s!==0||!ll(i,n,e))||!(a!==0||!ll(t,i,n))||!(o!==0||!ll(t,e,n))}function ll(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function cl(i){return i>0?1:i<0?-1:0}function Ka(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function Af(i,e){let t=tu(i.i,i.x,i.y),n=tu(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Rp(i,e,t,n){let r=tu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var nu=class{static triangulate(e,t,n=2){return Kg(e,t,n)}},Ti=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Ip(e),Pp(n,e);let a=e.length;t.forEach(Ip);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,Pp(n,t[c]);let o=nu.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Ip(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ul=class i extends ct{constructor(e=new Za([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:o0,m,b,M,E,D,z=!1;y&&(m=y.getSpacedPoints(h),z=!0,d=!1,b=y.computeFrenetFrames(h,!1),M=new A,E=new A,D=new A),d||(f=0,p=0,g=0,v=0);let N=o.extractPoints(l),V=N.shape,W=N.holes;if(!Ti.isClockWise(V)){V=V.reverse();for(let P=0,_=W.length;P<_;P++){let w=W[P];Ti.isClockWise(w)&&(W[P]=w.reverse())}}function G(P){let _=10000000000000001e-36,w=P[0];for(let L=1;L<=P.length;L++){let R=L%P.length,U=P[R],F=U.x-w.x,H=U.y-w.y,J=F*F+H*H,ve=Math.max(Math.abs(U.x),Math.abs(U.y),Math.abs(w.x),Math.abs(w.y));J<=_*ve*ve?(P.splice(R,1),L--):w=U}}G(V),W.forEach(G);let re=W.length,q=V;for(let P=0;P<re;P++){let _=W[P];V=V.concat(_)}function Y(P,_,w){return _||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(_,w)}let ee=V.length;function ge(P,_,w){let L,R,U,F=P.x-_.x,H=P.y-_.y,J=w.x-P.x,ve=w.y-P.y,de=F*F+H*H,Te=F*ve-H*J;if(Math.abs(Te)>Number.EPSILON){let Ae=Math.sqrt(de),Re=Math.sqrt(J*J+ve*ve),$e=_.x-H/Ae,rt=_.y+F/Ae,ht=((w.x-ve/Re-$e)*ve-(w.y+J/Re-rt)*J)/(F*ve-H*J);L=$e+F*ht-P.x,R=rt+H*ht-P.y;let Ee=L*L+R*R;if(Ee<=2)return new fe(L,R);U=Math.sqrt(Ee/2)}else{let Ae=!1;F>Number.EPSILON?J>Number.EPSILON&&(Ae=!0):F<-Number.EPSILON?J<-Number.EPSILON&&(Ae=!0):Math.sign(H)===Math.sign(ve)&&(Ae=!0),Ae?(L=-H,R=F,U=Math.sqrt(de)):(L=F,R=H,U=Math.sqrt(de/2))}return new fe(L/U,R/U)}let ce=[];for(let P=0,_=q.length,w=_-1,L=P+1;P<_;P++,w++,L++)w===_&&(w=0),L===_&&(L=0),ce[P]=ge(q[P],q[w],q[L]);let Me=[],te,le,ae=ce.concat();for(let P=0,_=re;P<_;P++){let w=W[P];te=[];for(let L=0,R=w.length,U=R-1,F=L+1;L<R;L++,U++,F++)U===R&&(U=0),F===R&&(F=0),te[L]=ge(w[L],w[U],w[F]);Me.push(te),ae=ae.concat(te)}if(f===0)le=Ti.triangulateShape(q,W);else{let P=[],_=[];for(let w=0;w<f;w++){let L=w/f,R=p*Math.cos(L*Math.PI/2),U=g*Math.sin(L*Math.PI/2)+v;for(let F=0,H=q.length;F<H;F++){let J=Y(q[F],ce[F],U);xe(J.x,J.y,-R),L===0&&P.push(J)}for(let F=0,H=re;F<H;F++){let J=W[F];te=Me[F];let ve=[];for(let de=0,Te=J.length;de<Te;de++){let Ae=Y(J[de],te[de],U);xe(Ae.x,Ae.y,-R),L===0&&ve.push(Ae)}L===0&&_.push(ve)}}le=Ti.triangulateShape(P,_)}let j=le.length,he=g+v;for(let P=0;P<ee;P++){let _=d?Y(V[P],ae[P],he):V[P];z?(E.copy(b.normals[0]).multiplyScalar(_.x),M.copy(b.binormals[0]).multiplyScalar(_.y),D.copy(m[0]).add(E).add(M),xe(D.x,D.y,D.z)):xe(_.x,_.y,0)}for(let P=1;P<=h;P++)for(let _=0;_<ee;_++){let w=d?Y(V[_],ae[_],he):V[_];z?(E.copy(b.normals[P]).multiplyScalar(w.x),M.copy(b.binormals[P]).multiplyScalar(w.y),D.copy(m[P]).add(E).add(M),xe(D.x,D.y,D.z)):xe(w.x,w.y,u/h*P)}for(let P=f-1;P>=0;P--){let _=P/f,w=p*Math.cos(_*Math.PI/2),L=g*Math.sin(_*Math.PI/2)+v;for(let R=0,U=q.length;R<U;R++){let F=Y(q[R],ce[R],L);xe(F.x,F.y,u+w)}for(let R=0,U=W.length;R<U;R++){let F=W[R];te=Me[R];for(let H=0,J=F.length;H<J;H++){let ve=Y(F[H],te[H],L);z?xe(ve.x,ve.y+m[h-1].y,m[h-1].x+w):xe(ve.x,ve.y,u+w)}}}function $(P,_){let w=P.length;for(;--w>=0;){let L=w,R=w-1;R<0&&(R=P.length-1);for(let U=0,F=h+2*f;U<F;U++){let H=ee*U,J=ee*(U+1);T(_+L+H,_+R+H,_+R+J,_+L+J)}}}function xe(P,_,w){c.push(P),c.push(_),c.push(w)}function _e(P,_,w){S(P),S(_),S(w);let L=r.length/3,R=x.generateTopUV(n,r,L-3,L-2,L-1);B(R[0]),B(R[1]),B(R[2])}function T(P,_,w,L){S(P),S(_),S(L),S(_),S(w),S(L);let R=r.length/3,U=x.generateSideWallUV(n,r,R-6,R-3,R-2,R-1);B(U[0]),B(U[1]),B(U[3]),B(U[1]),B(U[2]),B(U[3])}function S(P){r.push(c[3*P+0]),r.push(c[3*P+1]),r.push(c[3*P+2])}function B(P){s.push(P.x),s.push(P.y)}(function(){let P=r.length/3;if(d){let _=0,w=ee*_;for(let L=0;L<j;L++){let R=le[L];_e(R[2]+w,R[1]+w,R[0]+w)}_=h+2*f,w=ee*_;for(let L=0;L<j;L++){let R=le[L];_e(R[0]+w,R[1]+w,R[2]+w)}}else{for(let _=0;_<j;_++){let w=le[_];_e(w[2],w[1],w[0])}for(let _=0;_<j;_++){let w=le[_];_e(w[0]+ee*h,w[1]+ee*h,w[2]+ee*h)}}n.addGroup(P,r.length/3-P,0)})(),(function(){let P=r.length/3,_=0;$(q,_),_+=q.length;for(let w=0,L=W.length;w<L;w++){let R=W[w];$(R,_),_+=R.length}n.addGroup(P,r.length/3-P,1)})()}this.setAttribute("position",new De(r,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Dl[r.type]().fromJSON(r)),new i(n,e.options)}},o0={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*r],h=e[3*r+1];return[new fe(s,a),new fe(o,c),new fe(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],g=e[3*r+2],v=e[3*s],f=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new fe(a,1-c),new fe(l,1-u),new fe(d,1-g),new fe(v,1-y)]:[new fe(o,1-c),new fe(h,1-u),new fe(p,1-g),new fe(f,1-y)]}},Ii=class i extends Rr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fl=class i extends ct{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=it(r,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new A,d=new fe,p=new A,g=new A,v=new A,f=0,y=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,y=e[x+1].y-e[x].y,p.x=1*y,p.y=-f,p.z=0*y,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:f=e[x+1].x-e[x].x,y=e[x+1].y-e[x].y,p.x=1*y,p.y=-f,p.z=0*y,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(g)}for(let x=0;x<=t;x++){let m=n+x*h*r,b=Math.sin(m),M=Math.cos(m);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*b,u.y=e[E].y,u.z=e[E].x*M,a.push(u.x,u.y,u.z),d.x=x/t,d.y=E/(e.length-1),o.push(d.x,d.y);let D=c[3*E+0]*b,z=c[3*E+1],N=c[3*E+0]*M;l.push(D,z,N)}}for(let x=0;x<t;x++)for(let m=0;m<e.length-1;m++){let b=m+x*e.length,M=b,E=b+e.length,D=b+e.length+1,z=b+1;s.push(M,E,z),s.push(D,z,E)}this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},qs=class i extends Rr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Gn=class i extends ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=t/c,p=[],g=[],v=[],f=[];for(let y=0;y<h;y++){let x=y*d-a;for(let m=0;m<l;m++){let b=m*u-s;g.push(b,-x,0),v.push(0,0,1),f.push(m/o),f.push(1-y/c)}}for(let y=0;y<c;y++)for(let x=0;x<o;x++){let m=x+l*y,b=x+l*(y+1),M=x+1+l*(y+1),E=x+1+l*y;p.push(m,b,E),p.push(b,M,E)}this.setIndex(p),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Bl=class i extends ct{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new A,g=new fe;for(let v=0;v<=r;v++){for(let f=0;f<=n;f++){let y=s+f/n*a;p.x=u*Math.cos(y),p.y=u*Math.sin(y),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<r;v++){let f=v*(n+1);for(let y=0;y<n;y++){let x=y+f,m=x,b=x+n+1,M=x+n+2,E=x+1;o.push(m,b,E),o.push(b,M,E)}}this.setIndex(o),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ol=class i extends ct{constructor(e=new Za([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;Ti.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,y=g.length;f<y;f++){let x=g[f];Ti.isClockWise(x)===!0&&(g[f]=x.reverse())}let v=Ti.triangulateShape(p,g);for(let f=0,y=g.length;f<y;f++){let x=g[f];p=p.concat(x)}for(let f=0,y=p.length;f<y;f++){let x=p[f];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let f=0,y=v.length;f<y;f++){let x=v[f],m=x[0]+u,b=x[1]+u,M=x[2]+u;n.push(m,b,M),c+=3}}this.setIndex(n),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(s,3)),this.setAttribute("uv",new De(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},yt=class i extends ct{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new A,d=new A,p=[],g=[],v=[],f=[];for(let y=0;y<=n;y++){let x=[],m=y/n,b=0;y===0&&a===0?b=.5/t:y===n&&c===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let E=M/t;u.x=-e*Math.cos(r+E*s)*Math.sin(a+m*o),u.y=e*Math.cos(a+m*o),u.z=e*Math.sin(r+E*s)*Math.sin(a+m*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(E+b,1-m),x.push(l++)}h.push(x)}for(let y=0;y<n;y++)for(let x=0;x<t;x++){let m=h[y][x+1],b=h[y][x],M=h[y+1][x],E=h[y+1][x+1];(y!==0||a>0)&&p.push(m,b,E),(y!==n-1||c<Math.PI)&&p.push(b,M,E)}this.setIndex(p),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},zl=class i extends Rr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ut=class i extends ct{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new A,u=new A,d=new A;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let v=g/r*s,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let v=(r+1)*p+g-1,f=(r+1)*(p-1)+g-1,y=(r+1)*(p-1)+g,x=(r+1)*p+g;a.push(v,f,x),a.push(f,y,x)}this.setIndex(a),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Hl=class i extends ct{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],l=[],h=[],u=new A,d=new A,p=new A,g=new A,v=new A,f=new A,y=new A;for(let m=0;m<=n;++m){let b=m/n*s*Math.PI*2;x(b,s,a,e,p),x(b+.01,s,a,e,g),f.subVectors(g,p),y.addVectors(g,p),v.crossVectors(f,y),y.crossVectors(v,f),v.normalize(),y.normalize();for(let M=0;M<=r;++M){let E=M/r*Math.PI*2,D=-t*Math.cos(E),z=t*Math.sin(E);u.x=p.x+(D*y.x+z*v.x),u.y=p.y+(D*y.y+z*v.y),u.z=p.z+(D*y.z+z*v.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(m/n),h.push(M/r)}}for(let m=1;m<=n;m++)for(let b=1;b<=r;b++){let M=(r+1)*(m-1)+(b-1),E=(r+1)*m+(b-1),D=(r+1)*m+b,z=(r+1)*(m-1)+b;o.push(M,E,z),o.push(E,D,z)}function x(m,b,M,E,D){let z=Math.cos(m),N=Math.sin(m),V=M/b*m,W=Math.cos(V);D.x=E*(2+W)*.5*z,D.y=E*(2+W)*N*.5,D.z=E*Math.sin(V)*.5}this.setIndex(o),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Gl=class i extends ct{constructor(e=new Xa(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,c=new A,l=new fe,h=new A,u=[],d=[],p=[],g=[];function v(f){h=e.getPointAt(f/t,h);let y=a.normals[f],x=a.binormals[f];for(let m=0;m<=r;m++){let b=m/r*Math.PI*2,M=Math.sin(b),E=-Math.cos(b);c.x=E*y.x+M*x.x,c.y=E*y.y+M*x.y,c.z=E*y.z+M*x.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let y=0;y<=r;y++)l.x=f/t,l.y=y/r,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let y=1;y<=r;y++){let x=(r+1)*(f-1)+(y-1),m=(r+1)*f+(y-1),b=(r+1)*f+y,M=(r+1)*(f-1)+y;g.push(x,m,M),g.push(m,b,M)}})()})(),this.setIndex(g),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Vl=class extends ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,g=d+u.count;p<g;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),y=o.getX(p+(v+1)%3);r.fromBufferAttribute(a,f),s.fromBufferAttribute(a,y),Lp(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Lp(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Lp(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var ux=Object.freeze({__proto__:null,BoxGeometry:In,CapsuleGeometry:Ri,CircleGeometry:Gs,ConeGeometry:hi,CylinderGeometry:qt,DodecahedronGeometry:Cl,EdgesGeometry:Rl,ExtrudeGeometry:Ul,IcosahedronGeometry:Ii,LatheGeometry:Fl,OctahedronGeometry:qs,PlaneGeometry:Gn,PolyhedronGeometry:Rr,RingGeometry:Bl,ShapeGeometry:Ol,SphereGeometry:yt,TetrahedronGeometry:zl,TorusGeometry:Ut,TorusKnotGeometry:Hl,TubeGeometry:Gl,WireframeGeometry:Vl});var Qa=class extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vn=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wl=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ql=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hl(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function l0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var es=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xl=class extends es{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zh:s=e,o=2*t-n;break;case $h:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zh:a=e,c=2*n-t;break;case $h:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),v=g*g,f=v*g,y=-d*f+2*d*v-d*g,x=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*g+1,m=(-1-p)*f+(1.5+p)*v+.5*g,b=p*f-p*v;for(let M=0;M!==o;++M)s[M]=y*a[h+M]+x*a[l+M]+m*a[c+M]+b*a[u+M];return s}},jl=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Yl=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hl(t,this.TimeBufferType),this.values=hl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hl(e.times,Array),values:hl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case ml:t=this.InterpolantFactoryMethodLinear;break;case ul:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&l0(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ul,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[u+p]||g!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};On.prototype.ValueTypeName="",On.prototype.TimeBufferType=Float32Array,On.prototype.ValueBufferType=Float32Array,On.prototype.DefaultInterpolation=ml;var Er=class extends On{constructor(e,t,n){super(e,t,n)}};Er.prototype.ValueTypeName="bool",Er.prototype.ValueBufferType=Array,Er.prototype.DefaultInterpolation=Ia,Er.prototype.InterpolantFactoryMethodLinear=void 0,Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};Zl.prototype.ValueTypeName="color";var $l=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};$l.prototype.ValueTypeName="number";var Kl=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)rn.slerpFlat(s,0,a,l-o,a,l,c);return s}},eo=class extends On{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion",eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends On{constructor(e,t,n){super(e,t,n)}};Ar.prototype.ValueTypeName="string",Ar.prototype.ValueBufferType=Array,Ar.prototype.DefaultInterpolation=Ia,Ar.prototype.InterpolantFactoryMethodLinear=void 0,Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends On{constructor(e,t,n,r){super(e,t,n,r)}};Jl.prototype.ValueTypeName="vector";var Ql=class{constructor(e,t,n){let r=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cf=new Ql,ec=class{constructor(e){this.manager=e!==void 0?e:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},no=class extends to{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xh=new Fe,kp=new A,Dp=new A,iu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=ki,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(kp),Dp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dp),t.updateMatrixWorld(),Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var dx=new Fe,px=new A,fx=new A;var ts=class extends Bs{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ru=class extends iu{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends to{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new ru}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var mx=new Fe,gx=new Fe,vx=new Fe;var tc=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},io=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},yx=new A,xx=new rn,_x=new A,bx=new A,Mx=new A;var wx=new A,Sx=new rn,Tx=new A,Ex=new A;var $u="\\[\\]\\.:\\/",c0=new RegExp("["+$u+"]","g"),jh="[^"+$u+"]",h0="[^"+$u.replace("\\.","")+"]",u0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",jh)+/(WCOD+)?/.source.replace("WCOD",h0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh)+"$"),d0=["material","materials","bones","map"],Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(e){let t=u0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);d0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=class{constructor(i,e,t){let n=t||Tt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray],Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ax=new Float32Array(1);var Cx=new Fe;var Rx=new fe;var Ix=new A,Px=new A,Lx=new A,kx=new A,Dx=new A,Nx=new A,Ux=new A;var Fx=new A;var Bx=new A,Ox=new Fe,zx=new Fe;var Hx=new A,Gx=new Pe,Vx=new Pe;var Wx=new A,qx=new A,Xx=new A;var jx=new A,Yx=new Bs;var Zx=new Jn;var $x=new A;function Ku(i,e,t,n){let r=(function(s){switch(s){case ki:case hu:return{byteLength:1,components:1};case Ks:case uu:case Pn:return{byteLength:2,components:1};case xc:case _c:return{byteLength:2,components:4};case rs:case yc:case ui:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return i*e;case bc:case Mc:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case di:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Jf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function x0(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(i.bindBuffer(o,s),l.length===0)i.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];i.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Ke={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Se={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Di={basic:{uniforms:_n([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:_n([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:_n([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:_n([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:_n([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:_n([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:_n([Se.points,Se.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:_n([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:_n([Se.common,Se.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:_n([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:_n([Se.sprite,Se.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:_n([Se.common,Se.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:_n([Se.lights,Se.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Di.physical={uniforms:_n([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Ac={r:0,b:0,g:0},os=new un,_0=new Fe;function b0(i,e,t,n,r,s,a){let o=new Pe(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function g(f){let y=f.isScene===!0?f.background:null;return y&&y.isTexture&&(y=(f.backgroundBlurriness>0?t:e).get(y)),y}function v(f,y){f.getRGB(Ac,Yu(i)),n.buffers.color.setClear(Ac.r,Ac.g,Ac.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(f,y=1){o.set(f),h=y,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let y=!1,x=g(f);x===null?v(o,h):x&&x.isColor&&(v(x,1),y=!0);let m=i.xr.getEnvironmentBlendMode();m==="additive"?n.buffers.color.setClear(0,0,0,1,a):m==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(f,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===ao)?(l===void 0&&(l=new Le(new In(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:as(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(m,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),os.copy(y.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(os)),l.material.toneMapped=lt.getTransfer(x.colorSpace)!==ft,u===x&&d===x.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Le(new Gn(2,2),new vt({name:"BackgroundMaterial",uniforms:as(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=lt.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function M0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=l(null),s=r,a=!1;function o(y){return i.bindVertexArray(y)}function c(y){return i.deleteVertexArray(y)}function l(y){let x=[],m=[],b=[];for(let M=0;M<t;M++)x[M]=0,m[M]=0,b[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:m,attributeDivisors:b,object:y,attributes:{},index:null}}function h(){let y=s.newAttributes;for(let x=0,m=y.length;x<m;x++)y[x]=0}function u(y){d(y,0)}function d(y,x){let m=s.newAttributes,b=s.enabledAttributes,M=s.attributeDivisors;m[y]=1,b[y]===0&&(i.enableVertexAttribArray(y),b[y]=1),M[y]!==x&&(i.vertexAttribDivisor(y,x),M[y]=x)}function p(){let y=s.newAttributes,x=s.enabledAttributes;for(let m=0,b=x.length;m<b;m++)x[m]!==y[m]&&(i.disableVertexAttribArray(m),x[m]=0)}function g(y,x,m,b,M,E,D){D===!0?i.vertexAttribIPointer(y,x,m,M,E):i.vertexAttribPointer(y,x,m,b,M,E)}function v(){f(),a=!0,s!==r&&(s=r,o(s.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(y,x,m,b,M){let E=!1,D=(function(z,N,V){let W=V.wireframe===!0,G=n[z.id];G===void 0&&(G={},n[z.id]=G);let re=G[N.id];re===void 0&&(re={},G[N.id]=re);let q=re[W];return q===void 0&&(q=l(i.createVertexArray()),re[W]=q),q})(b,m,x);s!==D&&(s=D,o(s.object)),E=(function(z,N,V,W){let G=s.attributes,re=N.attributes,q=0,Y=V.getAttributes();for(let ee in Y)if(Y[ee].location>=0){let ge=G[ee],ce=re[ee];if(ce===void 0&&(ee==="instanceMatrix"&&z.instanceMatrix&&(ce=z.instanceMatrix),ee==="instanceColor"&&z.instanceColor&&(ce=z.instanceColor)),ge===void 0||ge.attribute!==ce||ce&&ge.data!==ce.data)return!0;q++}return s.attributesNum!==q||s.index!==W})(y,b,m,M),E&&(function(z,N,V,W){let G={},re=N.attributes,q=0,Y=V.getAttributes();for(let ee in Y)if(Y[ee].location>=0){let ge=re[ee];ge===void 0&&(ee==="instanceMatrix"&&z.instanceMatrix&&(ge=z.instanceMatrix),ee==="instanceColor"&&z.instanceColor&&(ge=z.instanceColor));let ce={};ce.attribute=ge,ge&&ge.data&&(ce.data=ge.data),G[ee]=ce,q++}s.attributes=G,s.attributesNum=q,s.index=W})(y,b,m,M),M!==null&&e.update(M,i.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,(function(z,N,V,W){h();let G=W.attributes,re=V.getAttributes(),q=N.defaultAttributeValues;for(let Y in re){let ee=re[Y];if(ee.location>=0){let ge=G[Y];if(ge===void 0&&(Y==="instanceMatrix"&&z.instanceMatrix&&(ge=z.instanceMatrix),Y==="instanceColor"&&z.instanceColor&&(ge=z.instanceColor)),ge!==void 0){let ce=ge.normalized,Me=ge.itemSize,te=e.get(ge);if(te===void 0)continue;let le=te.buffer,ae=te.type,j=te.bytesPerElement,he=ae===i.INT||ae===i.UNSIGNED_INT||ge.gpuType===yc;if(ge.isInterleavedBufferAttribute){let $=ge.data,xe=$.stride,_e=ge.offset;if($.isInstancedInterleavedBuffer){for(let T=0;T<ee.locationSize;T++)d(ee.location+T,$.meshPerAttribute);z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let T=0;T<ee.locationSize;T++)u(ee.location+T);i.bindBuffer(i.ARRAY_BUFFER,le);for(let T=0;T<ee.locationSize;T++)g(ee.location+T,Me/ee.locationSize,ae,ce,xe*j,(_e+Me/ee.locationSize*T)*j,he)}else{if(ge.isInstancedBufferAttribute){for(let $=0;$<ee.locationSize;$++)d(ee.location+$,ge.meshPerAttribute);z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let $=0;$<ee.locationSize;$++)u(ee.location+$);i.bindBuffer(i.ARRAY_BUFFER,le);for(let $=0;$<ee.locationSize;$++)g(ee.location+$,Me/ee.locationSize,ae,ce,Me*j,Me/ee.locationSize*$*j,he)}}else if(q!==void 0){let ce=q[Y];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(ee.location,ce);break;case 3:i.vertexAttrib3fv(ee.location,ce);break;case 4:i.vertexAttrib4fv(ee.location,ce);break;default:i.vertexAttrib1fv(ee.location,ce)}}}}p()})(y,x,m,b),M!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let y in n){let x=n[y];for(let m in x){let b=x[m];for(let M in b)c(b[M].object),delete b[M];delete x[m]}delete n[y]}},releaseStatesOfGeometry:function(y){if(n[y.id]===void 0)return;let x=n[y.id];for(let m in x){let b=x[m];for(let M in b)c(b[M].object),delete b[M];delete x[m]}delete n[y.id]},releaseStatesOfProgram:function(y){for(let x in n){let m=n[x];if(m[y.id]===void 0)continue;let b=m[y.id];for(let M in b)c(b[M].object),delete b[M];delete m[y.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function w0(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)r(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,n,1)}}}function S0(i,e,t,n){let r;function s(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===di||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==ki&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==ui&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function T0(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Si,o=new je,c={value:null,needsUpdate:!1};function l(h,u,d,p){let g=h!==null?h.length:0,v=null;if(g!==0){if(v=c.value,p!==!0||v===null){let f=d+4*g,y=u.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<f)&&(v=new Float32Array(f));for(let x=0,m=d;x!==g;++x,m+=4)a.copy(h[x]).applyMatrix4(y,o),a.normal.toArray(v,m),v[m+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,g=h.clipIntersection,v=h.clipShadows,f=i.get(h);if(!r||p===null||p.length===0||s&&!v)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let y=s?0:n,x=4*y,m=f.clippingState||null;c.value=m,m=l(p,u,x,d);for(let b=0;b!==x;++b)m[b]=t[b];f.clippingState=m,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}}}function E0(i){let e=new WeakMap;function t(r,s){return s===mc?r.mapping=$s:s===gc&&(r.mapping=ns),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===mc||s===gc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new bl(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Rf=[.125,.215,.35,.446,.526,.582],ho=20,Ju=new ts,If=new Pe,Qu=null,ed=0,td=0,nd=!1,cs=(1+Math.sqrt(5))/2,ea=1/cs,Pf=[new A(-cs,ea,0),new A(cs,ea,0),new A(-ea,0,cs),new A(ea,0,cs),new A(0,cs,-ea),new A(0,cs,ea),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],A0=new A,na=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=A0}=s;Qu=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qu,ed,td),this._renderer.xr.enabled=nd,e.scissorTest=!1,Cc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qu=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:Pn,format:di,colorSpace:$r,depthBuffer:!1},r=Lf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+Rf.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let g=1/p;d>a-4?g=Rf[d-a+4-1]:d===0&&(g=0),l.push(g);let v=1/(p-2),f=-v,y=1+v,x=[f,f,y,f,y,y,f,f,y,y,f,y],m=6,b=6,M=3,E=2,D=1,z=new Float32Array(M*b*m),N=new Float32Array(E*b*m),V=new Float32Array(D*b*m);for(let G=0;G<m;G++){let re=G%3*2/3-1,q=G>2?0:-1,Y=[re,q,0,re+2/3,q,0,re+2/3,q+1,0,re,q,0,re+2/3,q+1,0,re,q+1,0];z.set(Y,M*b*G),N.set(x,E*b*G);let ee=[G,G,G,G,G,G];V.set(ee,D*b*G)}let W=new ct;W.setAttribute("position",new Et(z,M)),W.setAttribute("uv",new Et(N,E)),W.setAttribute("faceIndex",new Et(V,D)),o.push(W),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(ho),h=new A(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:ho,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:dd(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Le(this._lodPlanes[0],e);this._renderer.compile(t,Ju)}_sceneToCubeUV(e,t,n,r,s){let a=new yn(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(If),l.toneMapping=ir,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let d=new gt({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),p=new Le(new In,d),g=!1,v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,g=!0):(d.color.copy(If),g=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[f],s.y,s.z)):y===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[f]));let x=this._cubeSize;Cc(r,y*x,f>2?x:0,x,x),l.setRenderTarget(r),g&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===$s||e.mapping===ns;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kf());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Cc(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Ju)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Pf[(r-s-1)%Pf.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Le(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,g=s/p,v=isFinite(s)?1+Math.floor(3*g):ho;v>ho&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],y=0;for(let b=0;b<ho;++b){let M=b/g,E=Math.exp(-M*M/2);f.push(E),b===0?y+=E:b<v&&(y+=2*E)}for(let b=0;b<f.length;b++)f[b]=f[b]/y;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let m=this._sizeLods[r];Cc(t,3*m*(r>x-4?r-x+4:0),4*(this._cubeSize-m),3*m,2*m),c.setRenderTarget(t),c.render(h,Ju)}};function Lf(i,e,t){let n=new sn(i,e,t);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function kf(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Df(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function dd(){return`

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
	`}function C0(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===mc||s===gc,o=s===$s||s===ns;if(a||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new na(i)),c=a?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new na(i)),c=a?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",n),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function R0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function I0(i,e,t,n){let r={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete r[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let f=0,y=v.length;f<y;f+=3){let x=v[f+0],m=v[f+1],b=v[f+2];l.push(x,m,m,b,b,x)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let f=0,y=v.length/3-1;f<y;f+=3){let x=f+0,m=f+1,b=f+2;l.push(x,m,m,b,b,x)}}}let p=new(ju(l)?Fa:Ua)(l,1);p.version=d;let g=s.get(c);g&&e.remove(g),s.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",a),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function P0(i,e,t){let n,r,s;function a(o,c,l){l!==0&&(i.drawElementsInstanced(n,c,r,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,c){i.drawElements(n,c,r,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,c,0,r,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,n,1)}}}function L0(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function k0(i,e,t){let n=new WeakMap,r=new _t;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let z=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),g===!0&&(x=3);let m=a.attributes.position.count*x,b=1;m>e.maxTextureSize&&(b=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let M=new Float32Array(m*b*4*h),E=new Da(M,m,b,h);E.type=ui,E.needsUpdate=!0;let D=4*x;for(let N=0;N<h;N++){let V=v[N],W=f[N],G=y[N],re=m*b*4*N;for(let q=0;q<V.count;q++){let Y=q*D;d===!0&&(r.fromBufferAttribute(V,q),M[re+Y+0]=r.x,M[re+Y+1]=r.y,M[re+Y+2]=r.z,M[re+Y+3]=0),p===!0&&(r.fromBufferAttribute(W,q),M[re+Y+4]=r.x,M[re+Y+5]=r.y,M[re+Y+6]=r.z,M[re+Y+7]=0),g===!0&&(r.fromBufferAttribute(G,q),M[re+Y+8]=r.x,M[re+Y+9]=r.y,M[re+Y+10]=r.z,M[re+Y+11]=G.itemSize===4?r.w:1)}}u={count:h,texture:E,size:new fe(m,b)},n.set(a,u),a.addEventListener("dispose",z)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function D0(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var Qf=new Tn,Nf=new Ha(1,1),em=new Da,tm=new xl,nm=new Ba,Uf=[],Ff=[],Bf=new Float32Array(16),Of=new Float32Array(9),zf=new Float32Array(4);function ia(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Uf[r];if(s===void 0&&(s=new Float32Array(r),Uf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pc(i,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function N0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function F0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function B0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function O0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),$t(t,n)}}function z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),$t(t,n)}}function H0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),$t(t,n)}}function G0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function X0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function j0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function $0(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(Nf.compareFunction=Wu,s=Nf):s=Qf,t.setTexture2D(e||s,r)}function K0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||tm,r)}function J0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||nm,r)}function Q0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||em,r)}function ev(i,e){i.uniform1fv(this.addr,e)}function tv(i,e){let t=ia(e,this.size,2);i.uniform2fv(this.addr,t)}function nv(i,e){let t=ia(e,this.size,3);i.uniform3fv(this.addr,t)}function iv(i,e){let t=ia(e,this.size,4);i.uniform4fv(this.addr,t)}function rv(i,e){let t=ia(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sv(i,e){let t=ia(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function av(i,e){let t=ia(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ov(i,e){i.uniform1iv(this.addr,e)}function lv(i,e){i.uniform2iv(this.addr,e)}function cv(i,e){i.uniform3iv(this.addr,e)}function hv(i,e){i.uniform4iv(this.addr,e)}function uv(i,e){i.uniform1uiv(this.addr,e)}function dv(i,e){i.uniform2uiv(this.addr,e)}function pv(i,e){i.uniform3uiv(this.addr,e)}function fv(i,e){i.uniform4uiv(this.addr,e)}function mv(i,e,t){let n=this.cache,r=e.length,s=Pc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Qf,s[a])}function gv(i,e,t){let n=this.cache,r=e.length,s=Pc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||tm,s[a])}function vv(i,e,t){let n=this.cache,r=e.length,s=Pc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||nm,s[a])}function yv(i,e,t){let n=this.cache,r=e.length,s=Pc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||em,s[a])}var rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return N0;case 35664:return U0;case 35665:return F0;case 35666:return B0;case 35674:return O0;case 35675:return z0;case 35676:return H0;case 5124:case 35670:return G0;case 35667:case 35671:return V0;case 35668:case 35672:return W0;case 35669:case 35673:return q0;case 5125:return X0;case 36294:return j0;case 36295:return Y0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return Q0}})(t.type)}},sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return ev;case 35664:return tv;case 35665:return nv;case 35666:return iv;case 35674:return rv;case 35675:return sv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return dv;case 36295:return pv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}})(t.type)}},ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function Hf(i,e){i.seq.push(e),i.map[e.id]=e}function xv(i,e,t){let n=i.name,r=n.length;for(id.lastIndex=0;;){let s=id.exec(n),a=id.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===r){Hf(t,l===void 0?new rd(o,i,e):new sd(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new ad(o),Hf(t,h)),t=h}}}var ta=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);xv(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Gf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _v=0,Vf=new je;function Wf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let g=p+1;h.push(`${g===c?">":" "} ${g}: ${l[p]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function bv(i,e){let t=(function(n){lt._getMatrix(Vf,lt.workingColorSpace,n);let r=`mat3( ${Vf.elements.map(s=>s.toFixed(4))} )`;switch(lt.getTransfer(n)){case Pa:return[r,"LinearTransferOETF"];case ft:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mv(i,e){let t;switch(e){case cc:t="Linear";break;case hc:t="Reinhard";break;case uc:t="Cineon";break;case Zs:t="ACESFilmic";break;case pc:t="AgX";break;case fc:t="Neutral";break;case dc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new A;function wv(){return lt.getLuminanceCoefficients(Rc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Rc.x.toFixed(4)}, ${Rc.y.toFixed(4)}, ${Rc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uo(i){return i!==""}function qf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function od(i){return i.replace(Sv,Ev)}var Tv=new Map;function Ev(i,e){let t=Ke[e];if(t===void 0){let n=Tv.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return od(t)}var Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(i){return i.replace(Av,Cv)}function Cv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Rv(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(W){let G="SHADOWMAP_TYPE_BASIC";return W.shadowMapType===au?G="SHADOWMAP_TYPE_PCF":W.shadowMapType===Fp?G="SHADOWMAP_TYPE_PCF_SOFT":W.shadowMapType===Pi&&(G="SHADOWMAP_TYPE_VSM"),G})(t),l=(function(W){let G="ENVMAP_TYPE_CUBE";if(W.envMap)switch(W.envMapMode){case $s:case ns:G="ENVMAP_TYPE_CUBE";break;case ao:G="ENVMAP_TYPE_CUBE_UV"}return G})(t),h=(function(W){let G="ENVMAP_MODE_REFLECTION";return W.envMap&&W.envMapMode===ns&&(G="ENVMAP_MODE_REFRACTION"),G})(t),u=(function(W){let G="ENVMAP_BLENDING_NONE";if(W.envMap)switch(W.combine){case sf:G="ENVMAP_BLENDING_MULTIPLY";break;case af:G="ENVMAP_BLENDING_MIX";break;case of:G="ENVMAP_BLENDING_ADD"}return G})(t),d=(function(W){let G=W.envMapCubeUVHeight;if(G===null)return null;let re=Math.log2(G)-2,q=1/G;return{texelWidth:1/(3*Math.max(Math.pow(2,re),112)),texelHeight:q,maxMip:re}})(t),p=(function(W){return[W.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",W.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)})(t),g=(function(W){let G=[];for(let re in W){let q=W[re];q!==!1&&G.push("#define "+re+" "+q)}return G.join(`
`)})(s),v=r.createProgram(),f,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),f.length>0&&(f+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),y.length>0&&(y+=`
`)):(f=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),y=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ir?Mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,bv("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),a=od(a),a=qf(a,t),a=Xf(a,t),o=od(o),o=qf(o,t),o=Xf(o,t),a=jf(a),o=jf(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["#define varying in",t.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let m=x+f+a,b=x+y+o,M=Gf(r,r.VERTEX_SHADER,m),E=Gf(r,r.FRAGMENT_SHADER,b);function D(W){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(v)||"",re=r.getShaderInfoLog(M)||"",q=r.getShaderInfoLog(E)||"",Y=G.trim(),ee=re.trim(),ge=q.trim(),ce=!0,Me=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(ce=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,M,E);else{let te=Wf(r,M,"vertex"),le=Wf(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+Y+`
`+te+`
`+le)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):ee!==""&&ge!==""||(Me=!1);Me&&(W.diagnostics={runnable:ce,programLog:Y,vertexShader:{log:ee,prefix:f},fragmentShader:{log:ge,prefix:y}})}r.deleteShader(M),r.deleteShader(E),z=new ta(r,v),N=(function(G,re){let q={},Y=G.getProgramParameter(re,G.ACTIVE_ATTRIBUTES);for(let ee=0;ee<Y;ee++){let ge=G.getActiveAttrib(re,ee),ce=ge.name,Me=1;ge.type===G.FLOAT_MAT2&&(Me=2),ge.type===G.FLOAT_MAT3&&(Me=3),ge.type===G.FLOAT_MAT4&&(Me=4),q[ce]={type:ge.type,location:G.getAttribLocation(re,ce),locationSize:Me}}return q})(r,v)}let z,N;r.attachShader(v,M),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return z===void 0&&D(this),z},this.getAttributes=function(){return N===void 0&&D(this),N};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=r.getProgramParameter(v,37297)),V},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_v++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=E,this}var Iv=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cd(e),t.set(e,n)),n}},cd=class{constructor(e){this.id=Iv++,this.code=e,this.usedTimes=0}};function Pv(i,e,t,n,r,s,a){let o=new Na,c=new ld,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,y,x,m,b){let M=m.fog,E=b.geometry,D=f.isMeshStandardMaterial?m.environment:null,z=(f.isMeshStandardMaterial?t:e).get(f.envMap||D),N=z&&z.mapping===ao?z.image.height:null,V=g[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let W=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,G=W!==void 0?W.length:0,re,q,Y,ee,ge=0;if(E.morphAttributes.position!==void 0&&(ge=1),E.morphAttributes.normal!==void 0&&(ge=2),E.morphAttributes.color!==void 0&&(ge=3),V){let pt=Di[V];re=pt.vertexShader,q=pt.fragmentShader}else re=f.vertexShader,q=f.fragmentShader,c.update(f),Y=c.getVertexShaderID(f),ee=c.getFragmentShaderID(f);let ce=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),te=b.isInstancedMesh===!0,le=b.isBatchedMesh===!0,ae=!!f.map,j=!!f.matcap,he=!!z,$=!!f.aoMap,xe=!!f.lightMap,_e=!!f.bumpMap,T=!!f.normalMap,S=!!f.displacementMap,B=!!f.emissiveMap,P=!!f.metalnessMap,_=!!f.roughnessMap,w=f.anisotropy>0,L=f.clearcoat>0,R=f.dispersion>0,U=f.iridescence>0,F=f.sheen>0,H=f.transmission>0,J=w&&!!f.anisotropyMap,ve=L&&!!f.clearcoatMap,de=L&&!!f.clearcoatNormalMap,Te=L&&!!f.clearcoatRoughnessMap,Ae=U&&!!f.iridescenceMap,Re=U&&!!f.iridescenceThicknessMap,$e=F&&!!f.sheenColorMap,rt=F&&!!f.sheenRoughnessMap,ht=!!f.specularMap,Ee=!!f.specularColorMap,O=!!f.specularIntensityMap,oe=H&&!!f.transmissionMap,Z=H&&!!f.thicknessMap,se=!!f.gradientMap,ne=!!f.alphaMap,Q=f.alphaTest>0,we=!!f.alphaHash,be=!!f.extensions,k=ir;f.toneMapped&&(ce!==null&&ce.isXRRenderTarget!==!0||(k=i.toneMapping));let Ne={shaderID:V,shaderType:f.type,shaderName:f.name,vertexShader:re,fragmentShader:q,defines:f.defines,customVertexShaderID:Y,customFragmentShaderID:ee,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:le,batchingColor:le&&b._colorsTexture!==null,instancing:te,instancingColor:te&&b.instanceColor!==null,instancingMorph:te&&b.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:$r,alphaToCoverage:!!f.alphaToCoverage,map:ae,matcap:j,envMap:he,envMapMode:he&&z.mapping,envMapCubeUVHeight:N,aoMap:$,lightMap:xe,bumpMap:_e,normalMap:T,displacementMap:d&&S,emissiveMap:B,normalMapObjectSpace:T&&f.normalMapType===ff,normalMapTangentSpace:T&&f.normalMapType===pf,metalnessMap:P,roughnessMap:_,anisotropy:w,anisotropyMap:J,clearcoat:L,clearcoatMap:ve,clearcoatNormalMap:de,clearcoatRoughnessMap:Te,dispersion:R,iridescence:U,iridescenceMap:Ae,iridescenceThicknessMap:Re,sheen:F,sheenColorMap:$e,sheenRoughnessMap:rt,specularMap:ht,specularColorMap:Ee,specularIntensityMap:O,transmission:H,transmissionMap:oe,thicknessMap:Z,gradientMap:se,opaque:f.transparent===!1&&f.blending===ro&&f.alphaToCoverage===!1,alphaMap:ne,alphaTest:Q,alphaHash:we,combine:f.combine,mapUv:ae&&v(f.map.channel),aoMapUv:$&&v(f.aoMap.channel),lightMapUv:xe&&v(f.lightMap.channel),bumpMapUv:_e&&v(f.bumpMap.channel),normalMapUv:T&&v(f.normalMap.channel),displacementMapUv:S&&v(f.displacementMap.channel),emissiveMapUv:B&&v(f.emissiveMap.channel),metalnessMapUv:P&&v(f.metalnessMap.channel),roughnessMapUv:_&&v(f.roughnessMap.channel),anisotropyMapUv:J&&v(f.anisotropyMap.channel),clearcoatMapUv:ve&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:rt&&v(f.sheenRoughnessMap.channel),specularMapUv:ht&&v(f.specularMap.channel),specularColorMapUv:Ee&&v(f.specularColorMap.channel),specularIntensityMapUv:O&&v(f.specularIntensityMap.channel),transmissionMapUv:oe&&v(f.transmissionMap.channel),thicknessMapUv:Z&&v(f.thicknessMap.channel),alphaMapUv:ne&&v(f.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(T||w),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!E.attributes.uv&&(ae||ne),fog:!!M,useFog:f.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:b.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ge,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:k,decodeVideoTexture:ae&&f.map.isVideoTexture===!0&&lt.getTransfer(f.map.colorSpace)===ft,decodeVideoTextureEmissive:B&&f.emissiveMap.isVideoTexture===!0&&lt.getTransfer(f.emissiveMap.colorSpace)===ft,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Xt,flipSided:f.side===En,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:be&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&f.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne},getProgramCacheKey:function(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let x in f.defines)y.push(x),y.push(f.defines[x]);return f.isRawShaderMaterial===!1&&((function(x,m){x.push(m.precision),x.push(m.outputColorSpace),x.push(m.envMapMode),x.push(m.envMapCubeUVHeight),x.push(m.mapUv),x.push(m.alphaMapUv),x.push(m.lightMapUv),x.push(m.aoMapUv),x.push(m.bumpMapUv),x.push(m.normalMapUv),x.push(m.displacementMapUv),x.push(m.emissiveMapUv),x.push(m.metalnessMapUv),x.push(m.roughnessMapUv),x.push(m.anisotropyMapUv),x.push(m.clearcoatMapUv),x.push(m.clearcoatNormalMapUv),x.push(m.clearcoatRoughnessMapUv),x.push(m.iridescenceMapUv),x.push(m.iridescenceThicknessMapUv),x.push(m.sheenColorMapUv),x.push(m.sheenRoughnessMapUv),x.push(m.specularMapUv),x.push(m.specularColorMapUv),x.push(m.specularIntensityMapUv),x.push(m.transmissionMapUv),x.push(m.thicknessMapUv),x.push(m.combine),x.push(m.fogExp2),x.push(m.sizeAttenuation),x.push(m.morphTargetsCount),x.push(m.morphAttributeCount),x.push(m.numDirLights),x.push(m.numPointLights),x.push(m.numSpotLights),x.push(m.numSpotLightMaps),x.push(m.numHemiLights),x.push(m.numRectAreaLights),x.push(m.numDirLightShadows),x.push(m.numPointLightShadows),x.push(m.numSpotLightShadows),x.push(m.numSpotLightShadowsWithMaps),x.push(m.numLightProbes),x.push(m.shadowMapType),x.push(m.toneMapping),x.push(m.numClippingPlanes),x.push(m.numClipIntersection),x.push(m.depthPacking)})(y,f),(function(x,m){o.disableAll(),m.supportsVertexTextures&&o.enable(0),m.instancing&&o.enable(1),m.instancingColor&&o.enable(2),m.instancingMorph&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),m.dispersion&&o.enable(20),m.batchingColor&&o.enable(21),m.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.reversedDepthBuffer&&o.enable(4),m.skinning&&o.enable(5),m.morphTargets&&o.enable(6),m.morphNormals&&o.enable(7),m.morphColors&&o.enable(8),m.premultipliedAlpha&&o.enable(9),m.shadowMapEnabled&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),m.decodeVideoTextureEmissive&&o.enable(20),m.alphaToCoverage&&o.enable(21),x.push(o.mask)})(y,f),y.push(i.outputColorSpace)),y.push(f.customProgramCacheKey),y.join()},getUniforms:function(f){let y=g[f.type],x;if(y){let m=Di[y];x=rr.clone(m.uniforms)}else x=f.uniforms;return x},acquireProgram:function(f,y){let x;for(let m=0,b=h.length;m<b;m++){let M=h[m];if(M.cacheKey===y){x=M,++x.usedTimes;break}}return x===void 0&&(x=new Rv(i,y,f,s),h.push(x)),x},releaseProgram:function(f){if(--f.usedTimes===0){let y=h.indexOf(f);h[y]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function Lv(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function kv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $f(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,c,l,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let c=i[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||kv),n.length>1&&n.sort(o||Zf),r.length>1&&r.sort(o||Zf)}}}function Dv(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new $f,i.set(e,[r])):t>=n.length?(r=new $f,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function Nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Pe};break;case"SpotLight":t={position:new A,direction:new A,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new A,halfWidth:new A,halfHeight:new A}}return i[e.id]=t,t}}}var Uv=0;function Fv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bv(i){let e=new Nv,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new A);let r=new A,s=new Fe,a=new Fe;return{setup:function(o){let c=0,l=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let u=0,d=0,p=0,g=0,v=0,f=0,y=0,x=0,m=0,b=0,M=0;o.sort(Fv);for(let D=0,z=o.length;D<z;D++){let N=o[D],V=N.color,W=N.intensity,G=N.distance,re=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)c+=V.r*W,l+=V.g*W,h+=V.b*W;else if(N.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(N.sh.coefficients[q],W);M++}else if(N.isDirectionalLight){let q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,ee=t.get(N);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.directionalShadow[u]=ee,n.directionalShadowMap[u]=re,n.directionalShadowMatrix[u]=N.shadow.matrix,f++}n.directional[u]=q,u++}else if(N.isSpotLight){let q=e.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(V).multiplyScalar(W),q.distance=G,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,n.spot[p]=q;let Y=N.shadow;if(N.map&&(n.spotLightMap[m]=N.map,m++,Y.updateMatrices(N),N.castShadow&&b++),n.spotLightMatrix[p]=Y.matrix,N.castShadow){let ee=t.get(N);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.spotShadow[p]=ee,n.spotShadowMap[p]=re,x++}p++}else if(N.isRectAreaLight){let q=e.get(N);q.color.copy(V).multiplyScalar(W),q.halfWidth.set(.5*N.width,0,0),q.halfHeight.set(0,.5*N.height,0),n.rectArea[g]=q,g++}else if(N.isPointLight){let q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),q.distance=N.distance,q.decay=N.decay,N.castShadow){let Y=N.shadow,ee=t.get(N);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,n.pointShadow[d]=ee,n.pointShadowMap[d]=re,n.pointShadowMatrix[d]=N.shadow.matrix,y++}n.point[d]=q,d++}else if(N.isHemisphereLight){let q=e.get(N);q.skyColor.copy(N.color).multiplyScalar(W),q.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[v]=q,v++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let E=n.hash;E.directionalLength===u&&E.pointLength===d&&E.spotLength===p&&E.rectAreaLength===g&&E.hemiLength===v&&E.numDirectionalShadows===f&&E.numPointShadows===y&&E.numSpotShadows===x&&E.numSpotMaps===m&&E.numLightProbes===M||(n.directional.length=u,n.spot.length=p,n.rectArea.length=g,n.point.length=d,n.hemi.length=v,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+m-b,n.spotLightMap.length=m,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=M,E.directionalLength=u,E.pointLength=d,E.spotLength=p,E.rectAreaLength=g,E.hemiLength=v,E.numDirectionalShadows=f,E.numPointShadows=y,E.numSpotShadows=x,E.numSpotMaps=m,E.numLightProbes=M,n.version=Uv++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,g=c.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let y=o[v];if(y.isDirectionalLight){let x=n.directional[l];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),l++}else if(y.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(.5*y.width,0,0),x.halfHeight.set(0,.5*y.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(y.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),p++}}},state:n}}function Kf(i){let e=new Bv(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Ov(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new Kf(i),e.set(t,[s])):n>=r.length?(s=new Kf(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}function zv(i,e,t){let n=new Cr,r=new fe,s=new fe,a=new _t,o=new Wl({depthPacking:df}),c=new ql,l={},h=t.maxTextureSize,u={[js]:En,[En]:js,[Xt]:Xt},d=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Le(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let y=this.type;function x(E,D){let z=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new sn(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(D,null,z,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(D,null,z,p,v,null)}function m(E,D,z,N){let V=null,W=z.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(W!==void 0)V=W;else if(V=z.isPointLight===!0?c:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let G=V.uuid,re=D.uuid,q=l[G];q===void 0&&(q={},l[G]=q);let Y=q[re];Y===void 0&&(Y=V.clone(),q[re]=Y,D.addEventListener("dispose",M)),V=Y}return V.visible=D.visible,V.wireframe=D.wireframe,V.side=N===Pi?D.shadowSide!==null?D.shadowSide:D.side:D.shadowSide!==null?D.shadowSide:u[D.side],V.alphaMap=D.alphaMap,V.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,V.map=D.map,V.clipShadows=D.clipShadows,V.clippingPlanes=D.clippingPlanes,V.clipIntersection=D.clipIntersection,V.displacementMap=D.displacementMap,V.displacementScale=D.displacementScale,V.displacementBias=D.displacementBias,V.wireframeLinewidth=D.wireframeLinewidth,V.linewidth=D.linewidth,z.isPointLight===!0&&V.isMeshDistanceMaterial===!0&&(i.properties.get(V).light=z),V}function b(E,D,z,N,V){if(E.visible===!1)return;if(E.layers.test(D.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&V===Pi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld);let G=e.update(E),re=E.material;if(Array.isArray(re)){let q=G.groups;for(let Y=0,ee=q.length;Y<ee;Y++){let ge=q[Y],ce=re[ge.materialIndex];if(ce&&ce.visible){let Me=m(E,ce,N,V);E.onBeforeShadow(i,E,D,z,G,Me,ge),i.renderBufferDirect(z,null,G,Me,E,ge),E.onAfterShadow(i,E,D,z,G,Me,ge)}}}else if(re.visible){let q=m(E,re,N,V);E.onBeforeShadow(i,E,D,z,G,q,null),i.renderBufferDirect(z,null,G,q,E,null),E.onAfterShadow(i,E,D,z,G,q,null)}}let W=E.children;for(let G=0,re=W.length;G<re;G++)b(W[G],D,z,N,V)}function M(E){E.target.removeEventListener("dispose",M);for(let D in l){let z=l[D],N=E.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}this.render=function(E,D,z){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;let N=i.getRenderTarget(),V=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Li),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let re=y!==Pi&&this.type===Pi,q=y===Pi&&this.type!==Pi;for(let Y=0,ee=E.length;Y<ee;Y++){let ge=E[Y],ce=ge.shadow;if(ce===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(ce.autoUpdate===!1&&ce.needsUpdate===!1)continue;r.copy(ce.mapSize);let Me=ce.getFrameExtents();if(r.multiply(Me),s.copy(ce.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Me.x),r.x=s.x*Me.x,ce.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Me.y),r.y=s.y*Me.y,ce.mapSize.y=s.y)),ce.map===null||re===!0||q===!0){let le=this.type!==Pi?{minFilter:Ei,magFilter:Ei}:{};ce.map!==null&&ce.map.dispose(),ce.map=new sn(r.x,r.y,le),ce.map.texture.name=ge.name+".shadowMap",ce.camera.updateProjectionMatrix()}i.setRenderTarget(ce.map),i.clear();let te=ce.getViewportCount();for(let le=0;le<te;le++){let ae=ce.getViewport(le);a.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),G.viewport(a),ce.updateMatrices(ge,le),n=ce.getFrustum(),b(D,z,ce.camera,ge,this.type)}ce.isPointLightShadow!==!0&&this.type===Pi&&x(ce,z),ce.needsUpdate=!1}y=this.type,f.needsUpdate=!1,i.setRenderTarget(N,V,W)}}var Hv={[nc]:ic,[rc]:oc,[sc]:lc,[so]:ac,[ic]:nc,[oc]:rc,[lc]:sc,[ac]:so};function Gv(i,e){let t=new function(){let _=!1,w=new _t,L=null,R=new _t(0,0,0,0);return{setMask:function(U){L===U||_||(i.colorMask(U,U,U,U),L=U)},setLocked:function(U){_=U},setClear:function(U,F,H,J,ve){ve===!0&&(U*=J,F*=J,H*=J),w.set(U,F,H,J),R.equals(w)===!1&&(i.clearColor(U,F,H,J),R.copy(w))},reset:function(){_=!1,L=null,R.set(-1,0,0,0)}}},n=new function(){let _=!1,w=!1,L=null,R=null,U=null;return{setReversed:function(F){if(w!==F){let H=e.get("EXT_clip_control");F?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),w=F;let J=U;U=null,this.setClear(J)}},getReversed:function(){return w},setTest:function(F){F?he(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(F){L===F||_||(i.depthMask(F),L=F)},setFunc:function(F){if(w&&(F=Hv[F]),R!==F){switch(F){case nc:i.depthFunc(i.NEVER);break;case ic:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case so:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case ac:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}R=F}},setLocked:function(F){_=F},setClear:function(F){U!==F&&(w&&(F=1-F),i.clearDepth(F),U=F)},reset:function(){_=!1,L=null,R=null,U=null,w=!1}}},r=new function(){let _=!1,w=null,L=null,R=null,U=null,F=null,H=null,J=null,ve=null;return{setTest:function(de){_||(de?he(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(de){w===de||_||(i.stencilMask(de),w=de)},setFunc:function(de,Te,Ae){L===de&&R===Te&&U===Ae||(i.stencilFunc(de,Te,Ae),L=de,R=Te,U=Ae)},setOp:function(de,Te,Ae){F===de&&H===Te&&J===Ae||(i.stencilOp(de,Te,Ae),F=de,H=Te,J=Ae)},setLocked:function(de){_=de},setClear:function(de){ve!==de&&(i.clearStencil(de),ve=de)},reset:function(){_=!1,w=null,L=null,R=null,U=null,F=null,H=null,J=null,ve=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,g=null,v=null,f=null,y=null,x=null,m=null,b=new Pe(0,0,0),M=0,E=!1,D=null,z=null,N=null,V=null,W=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,q=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),re=q>=1):Y.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),re=q>=2);let ee=null,ge={},ce=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),te=new _t().fromArray(ce),le=new _t().fromArray(Me);function ae(_,w,L,R){let U=new Uint8Array(4),F=i.createTexture();i.bindTexture(_,F),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let H=0;H<L;H++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(w,0,i.RGBA,1,1,R,0,i.RGBA,i.UNSIGNED_BYTE,U):i.texImage2D(w+H,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,U);return F}let j={};function he(_){o[_]!==!0&&(i.enable(_),o[_]=!0)}function $(_){o[_]!==!1&&(i.disable(_),o[_]=!1)}j[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),he(i.DEPTH_TEST),n.setFunc(so),S(!1),B(su),he(i.CULL_FACE),T(Li);let xe={[Ys]:i.FUNC_ADD,[Op]:i.FUNC_SUBTRACT,[zp]:i.FUNC_REVERSE_SUBTRACT};xe[Hp]=i.MIN,xe[Gp]=i.MAX;let _e={[Vp]:i.ZERO,[Wp]:i.ONE,[qp]:i.SRC_COLOR,[jp]:i.SRC_ALPHA,[Qp]:i.SRC_ALPHA_SATURATE,[Kp]:i.DST_COLOR,[Zp]:i.DST_ALPHA,[Xp]:i.ONE_MINUS_SRC_COLOR,[Yp]:i.ONE_MINUS_SRC_ALPHA,[Jp]:i.ONE_MINUS_DST_COLOR,[$p]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[tf]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function T(_,w,L,R,U,F,H,J,ve,de){if(_!==Li){if(d===!1&&(he(i.BLEND),d=!0),_===Bp)U=U||w,F=F||L,H=H||R,w===g&&U===y||(i.blendEquationSeparate(xe[w],xe[U]),g=w,y=U),L===v&&R===f&&F===x&&H===m||(i.blendFuncSeparate(_e[L],_e[R],_e[F],_e[H]),v=L,f=R,x=F,m=H),J.equals(b)!==!1&&ve===M||(i.blendColor(J.r,J.g,J.b,ve),b.copy(J),M=ve),p=_,E=!1;else if(_!==p||de!==E){if(g===Ys&&y===Ys||(i.blendEquation(i.FUNC_ADD),g=Ys,y=Ys),de)switch(_){case ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",_)}else switch(_){case ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",_)}v=null,f=null,x=null,m=null,b.set(0,0,0),M=0,p=_,E=de}}else d===!0&&($(i.BLEND),d=!1)}function S(_){D!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),D=_)}function B(_){_!==Np?(he(i.CULL_FACE),_!==z&&(_===su?i.cullFace(i.BACK):_===Up?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),z=_}function P(_,w,L){_?(he(i.POLYGON_OFFSET_FILL),V===w&&W===L||(i.polygonOffset(w,L),V=w,W=L)):$(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:he,disable:$,bindFramebuffer:function(_,w){return c[_]!==w&&(i.bindFramebuffer(_,w),c[_]=w,_===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=w),_===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=w),!0)},drawBuffers:function(_,w){let L=h,R=!1;if(_){L=l.get(w),L===void 0&&(L=[],l.set(w,L));let U=_.textures;if(L.length!==U.length||L[0]!==i.COLOR_ATTACHMENT0){for(let F=0,H=U.length;F<H;F++)L[F]=i.COLOR_ATTACHMENT0+F;L.length=U.length,R=!0}}else L[0]!==i.BACK&&(L[0]=i.BACK,R=!0);R&&i.drawBuffers(L)},useProgram:function(_){return u!==_&&(i.useProgram(_),u=_,!0)},setBlending:T,setMaterial:function(_,w){_.side===Xt?$(i.CULL_FACE):he(i.CULL_FACE);let L=_.side===En;w&&(L=!L),S(L),_.blending===ro&&_.transparent===!1?T(Li):T(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),n.setFunc(_.depthFunc),n.setTest(_.depthTest),n.setMask(_.depthWrite),t.setMask(_.colorWrite);let R=_.stencilWrite;r.setTest(R),R&&(r.setMask(_.stencilWriteMask),r.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),r.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),P(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:S,setCullFace:B,setLineWidth:function(_){_!==N&&(re&&i.lineWidth(_),N=_)},setPolygonOffset:P,setScissorTest:function(_){_?he(i.SCISSOR_TEST):$(i.SCISSOR_TEST)},activeTexture:function(_){_===void 0&&(_=i.TEXTURE0+G-1),ee!==_&&(i.activeTexture(_),ee=_)},bindTexture:function(_,w,L){L===void 0&&(L=ee===null?i.TEXTURE0+G-1:ee);let R=ge[L];R===void 0&&(R={type:void 0,texture:void 0},ge[L]=R),R.type===_&&R.texture===w||(ee!==L&&(i.activeTexture(L),ee=L),i.bindTexture(_,w||j[_]),R.type=_,R.texture=w)},unbindTexture:function(){let _=ge[ee];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}},updateUBOMapping:function(_,w){let L=a.get(w);L===void 0&&(L=new WeakMap,a.set(w,L));let R=L.get(_);R===void 0&&(R=i.getUniformBlockIndex(w,_.name),L.set(_,R))},uniformBlockBinding:function(_,w){let L=a.get(w).get(_);s.get(w)!==L&&(i.uniformBlockBinding(w,L,_.__bindingPointIndex),s.set(w,L))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}},scissor:function(_){te.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),te.copy(_))},viewport:function(_){le.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),le.copy(_))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},ee=null,ge={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,g=null,v=null,f=null,y=null,x=null,m=null,b=new Pe(0,0,0),M=0,E=!1,D=null,z=null,N=null,V=null,W=null,te.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function Vv(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new fe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return p?new OffscreenCanvas(T,S):ka("canvas")}function v(T,S,B){let P=1,_=_e(T);if((_.width>B||_.height>B)&&(P=B/Math.max(_.width,_.height)),P<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let w=Math.floor(P*_.width),L=Math.floor(P*_.height);u===void 0&&(u=g(w,L));let R=S?g(w,L):u;return R.width=w,R.height=L,R.getContext("2d").drawImage(T,0,0,w,L),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_.width+"x"+_.height+") to ("+w+"x"+L+")."),R}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_.width+"x"+_.height+")."),T}return T}function f(T){return T.generateMipmaps}function y(T){i.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function m(T,S,B,P,_=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let w=S;if(S===i.RED&&(B===i.FLOAT&&(w=i.R32F),B===i.HALF_FLOAT&&(w=i.R16F),B===i.UNSIGNED_BYTE&&(w=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(w=i.R8UI),B===i.UNSIGNED_SHORT&&(w=i.R16UI),B===i.UNSIGNED_INT&&(w=i.R32UI),B===i.BYTE&&(w=i.R8I),B===i.SHORT&&(w=i.R16I),B===i.INT&&(w=i.R32I)),S===i.RG&&(B===i.FLOAT&&(w=i.RG32F),B===i.HALF_FLOAT&&(w=i.RG16F),B===i.UNSIGNED_BYTE&&(w=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(w=i.RG8UI),B===i.UNSIGNED_SHORT&&(w=i.RG16UI),B===i.UNSIGNED_INT&&(w=i.RG32UI),B===i.BYTE&&(w=i.RG8I),B===i.SHORT&&(w=i.RG16I),B===i.INT&&(w=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(w=i.RGB8UI),B===i.UNSIGNED_SHORT&&(w=i.RGB16UI),B===i.UNSIGNED_INT&&(w=i.RGB32UI),B===i.BYTE&&(w=i.RGB8I),B===i.SHORT&&(w=i.RGB16I),B===i.INT&&(w=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(w=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(w=i.RGBA16UI),B===i.UNSIGNED_INT&&(w=i.RGBA32UI),B===i.BYTE&&(w=i.RGBA8I),B===i.SHORT&&(w=i.RGBA16I),B===i.INT&&(w=i.RGBA32I)),S===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(w=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(w=i.R11F_G11F_B10F)),S===i.RGBA){let L=_?Pa:lt.getTransfer(P);B===i.FLOAT&&(w=i.RGBA32F),B===i.HALF_FLOAT&&(w=i.RGBA16F),B===i.UNSIGNED_BYTE&&(w=L===ft?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(w=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(w=i.RGB5_A1)}return w!==i.R16F&&w!==i.R32F&&w!==i.RG16F&&w!==i.RG32F&&w!==i.RGBA16F&&w!==i.RGBA32F||e.get("EXT_color_buffer_float"),w}function b(T,S){let B;return T?S===null||S===rs||S===Js?B=i.DEPTH24_STENCIL8:S===ui?B=i.DEPTH32F_STENCIL8:S===Ks&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===rs||S===Js?B=i.DEPTH_COMPONENT24:S===ui?B=i.DEPTH_COMPONENT32F:S===Ks&&(B=i.DEPTH_COMPONENT16),B}function M(T,S){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ei&&T.minFilter!==Ai?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function E(T){let S=T.target;S.removeEventListener("dispose",E),(function(B){let P=n.get(B);if(P.__webglInit===void 0)return;let _=B.source,w=d.get(_);if(w){let L=w[P.__cacheKey];L.usedTimes--,L.usedTimes===0&&z(B),Object.keys(w).length===0&&d.delete(_)}n.remove(B)})(S),S.isVideoTexture&&h.delete(S)}function D(T){let S=T.target;S.removeEventListener("dispose",D),(function(B){let P=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(P.__webglFramebuffer[w]))for(let L=0;L<P.__webglFramebuffer[w].length;L++)i.deleteFramebuffer(P.__webglFramebuffer[w][L]);else i.deleteFramebuffer(P.__webglFramebuffer[w]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[w])}else{if(Array.isArray(P.__webglFramebuffer))for(let w=0;w<P.__webglFramebuffer.length;w++)i.deleteFramebuffer(P.__webglFramebuffer[w]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let w=0;w<P.__webglColorRenderbuffer.length;w++)P.__webglColorRenderbuffer[w]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[w]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let _=B.textures;for(let w=0,L=_.length;w<L;w++){let R=n.get(_[w]);R.__webglTexture&&(i.deleteTexture(R.__webglTexture),a.memory.textures--),n.remove(_[w])}n.remove(B)})(S)}function z(T){let S=n.get(T);i.deleteTexture(S.__webglTexture);let B=T.source;delete d.get(B)[S.__cacheKey],a.memory.textures--}let N=0;function V(T,S){let B=n.get(T);if(T.isVideoTexture&&(function(P){let _=a.render.frame;h.get(P)!==_&&(h.set(P,_),P.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let P=T.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(P.complete!==!1)return void ge(B,T,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}let W={[pl]:i.REPEAT,[Ns]:i.CLAMP_TO_EDGE,[fl]:i.MIRRORED_REPEAT},G={[Ei]:i.NEAREST,[lf]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[Ai]:i.LINEAR,[vc]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},re={[mf]:i.NEVER,[bf]:i.ALWAYS,[gf]:i.LESS,[Wu]:i.LEQUAL,[vf]:i.EQUAL,[_f]:i.GEQUAL,[yf]:i.GREATER,[xf]:i.NOTEQUAL};function q(T,S){if(S.type!==ui||e.has("OES_texture_float_linear")!==!1||S.magFilter!==Ai&&S.magFilter!==vc&&S.magFilter!==oo&&S.magFilter!==is&&S.minFilter!==Ai&&S.minFilter!==vc&&S.minFilter!==oo&&S.minFilter!==is||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,W[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,W[S.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,W[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,G[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,G[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,re[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ei||S.minFilter!==oo&&S.minFilter!==is||S.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Y(T,S){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",E));let P=S.source,_=d.get(P);_===void 0&&(_={},d.set(P,_));let w=(function(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()})(S);if(w!==T.__cacheKey){_[w]===void 0&&(_[w]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),_[w].usedTimes++;let L=_[T.__cacheKey];L!==void 0&&(_[T.__cacheKey].usedTimes--,L.usedTimes===0&&z(S)),T.__cacheKey=w,T.__webglTexture=_[w].texture}return B}function ee(T,S,B){return Math.floor(Math.floor(T/B)/S)}function ge(T,S,B){let P=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(P=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(P=i.TEXTURE_3D);let _=Y(T,S),w=S.source;t.bindTexture(P,T.__webglTexture,i.TEXTURE0+B);let L=n.get(w);if(w.version!==L.__version||_===!0){t.activeTexture(i.TEXTURE0+B);let R=lt.getPrimaries(lt.workingColorSpace),U=S.colorSpace===ss?null:lt.getPrimaries(S.colorSpace),F=S.colorSpace===ss||R===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let H=v(S.image,!1,r.maxTextureSize);H=xe(S,H);let J=s.convert(S.format,S.colorSpace),ve=s.convert(S.type),de,Te=m(S.internalFormat,J,ve,S.colorSpace,S.isVideoTexture);q(P,S);let Ae=S.mipmaps,Re=S.isVideoTexture!==!0,$e=L.__version===void 0||_===!0,rt=w.dataReady,ht=M(S,H);if(S.isDepthTexture)Te=b(S.format===co,S.type),$e&&(Re?t.texStorage2D(i.TEXTURE_2D,1,Te,H.width,H.height):t.texImage2D(i.TEXTURE_2D,0,Te,H.width,H.height,0,J,ve,null));else if(S.isDataTexture)if(Ae.length>0){Re&&$e&&t.texStorage2D(i.TEXTURE_2D,ht,Te,Ae[0].width,Ae[0].height);for(let Ee=0,O=Ae.length;Ee<O;Ee++)de=Ae[Ee],Re?rt&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,J,ve,de.data):t.texImage2D(i.TEXTURE_2D,Ee,Te,de.width,de.height,0,J,ve,de.data);S.generateMipmaps=!1}else Re?($e&&t.texStorage2D(i.TEXTURE_2D,ht,Te,H.width,H.height),rt&&(function(Ee,O,oe,Z){let se=Ee.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,O.width,O.height,oe,Z,O.data);else{se.sort((k,Ne)=>k.start-Ne.start);let ne=0;for(let k=1;k<se.length;k++){let Ne=se[ne],pt=se[k],mt=Ne.start+Ne.count,Cn=ee(pt.start,O.width,4),wn=ee(Ne.start,O.width,4);pt.start<=mt+1&&Cn===wn&&ee(pt.start+pt.count-1,O.width,4)===Cn?Ne.count=Math.max(Ne.count,pt.start+pt.count-Ne.start):(++ne,se[ne]=pt)}se.length=ne+1;let Q=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,O.width);for(let k=0,Ne=se.length;k<Ne;k++){let pt=se[k],mt=Math.floor(pt.start/4),Cn=Math.ceil(pt.count/4),wn=mt%O.width,mn=Math.floor(mt/O.width),Vi=Cn;i.pixelStorei(i.UNPACK_SKIP_PIXELS,wn),i.pixelStorei(i.UNPACK_SKIP_ROWS,mn),t.texSubImage2D(i.TEXTURE_2D,0,wn,mn,Vi,1,oe,Z,O.data)}Ee.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Q),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}})(S,H,J,ve)):t.texImage2D(i.TEXTURE_2D,0,Te,H.width,H.height,0,J,ve,H.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Re&&$e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Te,Ae[0].width,Ae[0].height,H.depth);for(let Ee=0,O=Ae.length;Ee<O;Ee++)if(de=Ae[Ee],S.format!==di)if(J!==null)if(Re){if(rt)if(S.layerUpdates.size>0){let oe=Ku(de.width,de.height,S.format,S.type);for(let Z of S.layerUpdates){let se=de.data.subarray(Z*oe/de.data.BYTES_PER_ELEMENT,(Z+1)*oe/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,Z,de.width,de.height,1,J,se)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,H.depth,J,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,Te,de.width,de.height,H.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?rt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,H.depth,J,ve,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,Te,de.width,de.height,H.depth,0,J,ve,de.data)}else{Re&&$e&&t.texStorage2D(i.TEXTURE_2D,ht,Te,Ae[0].width,Ae[0].height);for(let Ee=0,O=Ae.length;Ee<O;Ee++)de=Ae[Ee],S.format!==di?J!==null?Re?rt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,J,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,Te,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?rt&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,J,ve,de.data):t.texImage2D(i.TEXTURE_2D,Ee,Te,de.width,de.height,0,J,ve,de.data)}else if(S.isDataArrayTexture)if(Re){if($e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Te,H.width,H.height,H.depth),rt)if(S.layerUpdates.size>0){let Ee=Ku(H.width,H.height,S.format,S.type);for(let O of S.layerUpdates){let oe=H.data.subarray(O*Ee/H.data.BYTES_PER_ELEMENT,(O+1)*Ee/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,O,H.width,H.height,1,J,ve,oe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,J,ve,H.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,H.width,H.height,H.depth,0,J,ve,H.data);else if(S.isData3DTexture)Re?($e&&t.texStorage3D(i.TEXTURE_3D,ht,Te,H.width,H.height,H.depth),rt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,J,ve,H.data)):t.texImage3D(i.TEXTURE_3D,0,Te,H.width,H.height,H.depth,0,J,ve,H.data);else if(S.isFramebufferTexture){if($e)if(Re)t.texStorage2D(i.TEXTURE_2D,ht,Te,H.width,H.height);else{let Ee=H.width,O=H.height;for(let oe=0;oe<ht;oe++)t.texImage2D(i.TEXTURE_2D,oe,Te,Ee,O,0,J,ve,null),Ee>>=1,O>>=1}}else if(Ae.length>0){if(Re&&$e){let Ee=_e(Ae[0]);t.texStorage2D(i.TEXTURE_2D,ht,Te,Ee.width,Ee.height)}for(let Ee=0,O=Ae.length;Ee<O;Ee++)de=Ae[Ee],Re?rt&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,J,ve,de):t.texImage2D(i.TEXTURE_2D,Ee,Te,J,ve,de);S.generateMipmaps=!1}else if(Re){if($e){let Ee=_e(H);t.texStorage2D(i.TEXTURE_2D,ht,Te,Ee.width,Ee.height)}rt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,J,ve,H)}else t.texImage2D(i.TEXTURE_2D,0,Te,J,ve,H);f(S)&&y(P),L.__version=w.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ce(T,S,B,P,_,w){let L=s.convert(B.format,B.colorSpace),R=s.convert(B.type),U=m(B.internalFormat,L,R,B.colorSpace),F=n.get(S),H=n.get(B);if(H.__renderTarget=S,!F.__hasExternalTextures){let J=Math.max(1,S.width>>w),ve=Math.max(1,S.height>>w);_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?t.texImage3D(_,w,U,J,ve,S.depth,0,L,R,null):t.texImage2D(_,w,U,J,ve,0,L,R,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),$(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,P,_,H.__webglTexture,0,he(S)):(_===i.TEXTURE_2D||_>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,P,_,H.__webglTexture,w),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(T,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){let P=S.depthTexture,_=P&&P.isDepthTexture?P.type:null,w=b(S.stencilBuffer,_),L=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=he(S);$(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,R,w,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,R,w,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,w,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,T)}else{let P=S.textures;for(let _=0;_<P.length;_++){let w=P[_],L=s.convert(w.format,w.colorSpace),R=s.convert(w.type),U=m(w.internalFormat,L,R,w.colorSpace),F=he(S);B&&$(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,F,U,S.width,S.height):$(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F,U,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,U,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!S.depthTexture||!S.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(S.depthTexture);B.__renderTarget=S,B.__webglTexture&&S.depthTexture.image.width===S.width&&S.depthTexture.image.height===S.height||(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let P=B.__webglTexture,_=he(S);if(S.depthTexture.format===lo)$(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0,_):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0);else{if(S.depthTexture.format!==co)throw new Error("Unknown depthTexture format");$(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0,_):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0)}}function le(T){let S=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let P=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),P){let _=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,P.removeEventListener("dispose",_)};P.addEventListener("dispose",_),S.__depthDisposeCallback=_}S.__boundDepthTexture=P}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let P=T.texture.mipmaps;P&&P.length>0?te(S.__webglFramebuffer[0],T):te(S.__webglFramebuffer,T)}else if(B){S.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[P]),S.__webglDepthbuffer[P]===void 0)S.__webglDepthbuffer[P]=i.createRenderbuffer(),Me(S.__webglDepthbuffer[P],T,!1);else{let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=S.__webglDepthbuffer[P];i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,_,i.RENDERBUFFER,w)}}else{let P=T.texture.mipmaps;if(P&&P.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Me(S.__webglDepthbuffer,T,!1);else{let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,_,i.RENDERBUFFER,w)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ae=[],j=[];function he(T){return Math.min(r.maxSamples,T.samples)}function $(T){let S=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xe(T,S){let B=T.colorSpace,P=T.format,_=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==$r&&B!==ss&&(lt.getTransfer(B)===ft?P===di&&_===ki||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function _e(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=function(){let T=N;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),N+=1,T},this.resetTextureUnits=function(){N=0},this.setTexture2D=V,this.setTexture2DArray=function(T,S){let B=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version?ge(B,T,S):t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)},this.setTexture3D=function(T,S){let B=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version?ge(B,T,S):t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)},this.setTextureCube=function(T,S){let B=n.get(T);T.version>0&&B.__version!==T.version?(function(P,_,w){if(_.image.length!==6)return;let L=Y(P,_),R=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+w);let U=n.get(R);if(R.version!==U.__version||L===!0){t.activeTexture(i.TEXTURE0+w);let F=lt.getPrimaries(lt.workingColorSpace),H=_.colorSpace===ss?null:lt.getPrimaries(_.colorSpace),J=_.colorSpace===ss||F===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ve=_.isCompressedTexture||_.image[0].isCompressedTexture,de=_.image[0]&&_.image[0].isDataTexture,Te=[];for(let se=0;se<6;se++)Te[se]=ve||de?de?_.image[se].image:_.image[se]:v(_.image[se],!0,r.maxCubemapSize),Te[se]=xe(_,Te[se]);let Ae=Te[0],Re=s.convert(_.format,_.colorSpace),$e=s.convert(_.type),rt=m(_.internalFormat,Re,$e,_.colorSpace),ht=_.isVideoTexture!==!0,Ee=U.__version===void 0||L===!0,O=R.dataReady,oe,Z=M(_,Ae);if(q(i.TEXTURE_CUBE_MAP,_),ve){ht&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,rt,Ae.width,Ae.height);for(let se=0;se<6;se++){oe=Te[se].mipmaps;for(let ne=0;ne<oe.length;ne++){let Q=oe[ne];_.format!==di?Re!==null?ht?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne,0,0,Q.width,Q.height,Re,Q.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne,rt,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne,0,0,Q.width,Q.height,Re,$e,Q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne,rt,Q.width,Q.height,0,Re,$e,Q.data)}}}else{if(oe=_.mipmaps,ht&&Ee){oe.length>0&&Z++;let se=_e(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,rt,se.width,se.height)}for(let se=0;se<6;se++)if(de){ht?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Te[se].width,Te[se].height,Re,$e,Te[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,rt,Te[se].width,Te[se].height,0,Re,$e,Te[se].data);for(let ne=0;ne<oe.length;ne++){let Q=oe[ne].image[se].image;ht?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne+1,0,0,Q.width,Q.height,Re,$e,Q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne+1,rt,Q.width,Q.height,0,Re,$e,Q.data)}}else{ht?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Re,$e,Te[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,rt,Re,$e,Te[se]);for(let ne=0;ne<oe.length;ne++){let Q=oe[ne];ht?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne+1,0,0,Re,$e,Q.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne+1,rt,Re,$e,Q.image[se])}}}f(_)&&y(i.TEXTURE_CUBE_MAP),U.__version=R.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version})(B,T,S):t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)},this.rebindTextures=function(T,S,B){let P=n.get(T);S!==void 0&&ce(P.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&le(T)},this.setupRenderTarget=function(T){let S=T.texture,B=n.get(T),P=n.get(S);T.addEventListener("dispose",D);let _=T.textures,w=T.isWebGLCubeRenderTarget===!0,L=_.length>1;if(L||(P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture()),P.__version=S.version,a.memory.textures++),w){B.__webglFramebuffer=[];for(let R=0;R<6;R++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[R]=[];for(let U=0;U<S.mipmaps.length;U++)B.__webglFramebuffer[R][U]=i.createFramebuffer()}else B.__webglFramebuffer[R]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let R=0;R<S.mipmaps.length;R++)B.__webglFramebuffer[R]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(L)for(let R=0,U=_.length;R<U;R++){let F=n.get(_[R]);F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&$(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let R=0;R<_.length;R++){let U=_[R];B.__webglColorRenderbuffer[R]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[R]);let F=s.convert(U.format,U.colorSpace),H=s.convert(U.type),J=m(U.internalFormat,F,H,U.colorSpace,T.isXRRenderTarget===!0),ve=he(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,J,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.RENDERBUFFER,B.__webglColorRenderbuffer[R])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(w){t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture),q(i.TEXTURE_CUBE_MAP,S);for(let R=0;R<6;R++)if(S.mipmaps&&S.mipmaps.length>0)for(let U=0;U<S.mipmaps.length;U++)ce(B.__webglFramebuffer[R][U],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+R,U);else ce(B.__webglFramebuffer[R],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);f(S)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(L){for(let R=0,U=_.length;R<U;R++){let F=_[R],H=n.get(F),J=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,H.__webglTexture),q(J,F),ce(B.__webglFramebuffer,T,F,i.COLOR_ATTACHMENT0+R,J,0),f(F)&&y(J)}t.unbindTexture()}else{let R=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(R=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,P.__webglTexture),q(R,S),S.mipmaps&&S.mipmaps.length>0)for(let U=0;U<S.mipmaps.length;U++)ce(B.__webglFramebuffer[U],T,S,i.COLOR_ATTACHMENT0,R,U);else ce(B.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,R,0);f(S)&&y(R),t.unbindTexture()}T.depthBuffer&&le(T)},this.updateRenderTargetMipmap=function(T){let S=T.textures;for(let B=0,P=S.length;B<P;B++){let _=S[B];if(f(_)){let w=x(T),L=n.get(_).__webglTexture;t.bindTexture(w,L),y(w),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if($(T)===!1){let S=T.textures,B=T.width,P=T.height,_=i.COLOR_BUFFER_BIT,w=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=n.get(T),R=S.length>1;if(R)for(let F=0;F<S.length;F++)t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,L.__webglMultisampledFramebuffer);let U=T.texture.mipmaps;U&&U.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglFramebuffer);for(let F=0;F<S.length;F++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(_|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(_|=i.STENCIL_BUFFER_BIT)),R){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,L.__webglColorRenderbuffer[F]);let H=n.get(S[F]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,B,P,0,0,B,P,_,i.NEAREST),c===!0&&(ae.length=0,j.length=0,ae.push(i.COLOR_ATTACHMENT0+F),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ae.push(w),j.push(w),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),R)for(let F=0;F<S.length;F++){t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,L.__webglColorRenderbuffer[F]);let H=n.get(S[F]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.TEXTURE_2D,H,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=$}function Wv(i,e){return{convert:function(t,n=ss){let r,s=lt.getTransfer(n);if(t===ki)return i.UNSIGNED_BYTE;if(t===xc)return i.UNSIGNED_SHORT_4_4_4_4;if(t===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(t===du)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===hu)return i.BYTE;if(t===uu)return i.SHORT;if(t===Ks)return i.UNSIGNED_SHORT;if(t===yc)return i.INT;if(t===rs)return i.UNSIGNED_INT;if(t===ui)return i.FLOAT;if(t===Pn)return i.HALF_FLOAT;if(t===cf)return i.ALPHA;if(t===hf)return i.RGB;if(t===di)return i.RGBA;if(t===lo)return i.DEPTH_COMPONENT;if(t===co)return i.DEPTH_STENCIL;if(t===bc)return i.RED;if(t===Mc)return i.RED_INTEGER;if(t===uf)return i.RG;if(t===fu)return i.RG_INTEGER;if(t===mu)return i.RGBA_INTEGER;if(t===wc||t===Sc||t===Tc||t===Ec)if(s===ft){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===wc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===wc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Sc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===gu||t===vu||t===yu||t===xu){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===gu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===vu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===yu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===xu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===_u||t===bu||t===Mu){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===_u||t===bu)return s===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Mu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===wu||t===Su||t===Tu||t===Eu||t===Au||t===Cu||t===Ru||t===Iu||t===Pu||t===Lu||t===ku||t===Du||t===Nu||t===Uu){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===wu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Su)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Tu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Eu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Au)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Cu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ru)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Iu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Pu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Lu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ku)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Du)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Nu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Uu)return s===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Fu||t===Bu||t===Ou){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Fu)return s===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===zu||t===Hu||t===Gu||t===Vu){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===zu)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Hu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Gu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Js?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ga(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Le(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends er{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",f=new hd,y={},x=t.getContextAttributes(),m=null,b=null,M=[],E=[],D=new fe,z=null,N=new yn;N.viewport=new _t;let V=new yn;V.viewport=new _t;let W=[N,V],G=new tc,re=null,q=null;function Y(j){let he=E.indexOf(j.inputSource);if(he===-1)return;let $=M[he];$!==void 0&&($.update(j.inputSource,j.frame,l||a),$.dispatchEvent({type:j.type,data:j.inputSource}))}function ee(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",ee),r.removeEventListener("inputsourceschange",ge);for(let j=0;j<M.length;j++){let he=E[j];he!==null&&(E[j]=null,M[j].disconnect(he))}re=null,q=null,f.reset();for(let j in y)delete y[j];e.setRenderTarget(m),p=null,d=null,u=null,r=null,b=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}function ge(j){for(let he=0;he<j.removed.length;he++){let $=j.removed[he],xe=E.indexOf($);xe>=0&&(E[xe]=null,M[xe].disconnect($))}for(let he=0;he<j.added.length;he++){let $=j.added[he],xe=E.indexOf($);if(xe===-1){for(let T=0;T<M.length;T++){if(T>=E.length){E.push($),xe=T;break}if(E[T]===null){E[T]=$,xe=T;break}}if(xe===-1)break}let _e=M[xe];_e&&_e.connect($)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=M[j];return he===void 0&&(he=new Os,M[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=M[j];return he===void 0&&(he=new Os,M[j]=he),he.getGripSpace()},this.getHand=function(j){let he=M[j];return he===void 0&&(he=new Os,M[j]=he),he.getHandSpace()},this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",ee),r.addEventListener("inputsourceschange",ge),x.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(D),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,$=null,xe=null;x.depth&&(xe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?co:lo,$=x.stencil?Js:rs);let _e={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(_e),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new sn(d.textureWidth,d.textureHeight,{format:di,type:ki,depthTexture:new Ha(d.textureWidth,d.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new sn(p.framebufferWidth,p.framebufferHeight,{format:di,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let ce=new A,Me=new A;function te(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let he=j.near,$=j.far;f.texture!==null&&(f.depthNear>0&&(he=f.depthNear),f.depthFar>0&&($=f.depthFar)),G.near=V.near=N.near=he,G.far=V.far=N.far=$,re===G.near&&q===G.far||(r.updateRenderState({depthNear:G.near,depthFar:G.far}),re=G.near,q=G.far),G.layers.mask=6|j.layers.mask,N.layers.mask=3&G.layers.mask,V.layers.mask=5&G.layers.mask;let xe=j.parent,_e=G.cameras;te(G,xe);for(let T=0;T<_e.length;T++)te(_e[T],xe);_e.length===2?(function(T,S,B){ce.setFromMatrixPosition(S.matrixWorld),Me.setFromMatrixPosition(B.matrixWorld);let P=ce.distanceTo(Me),_=S.projectionMatrix.elements,w=B.projectionMatrix.elements,L=_[14]/(_[10]-1),R=_[14]/(_[10]+1),U=(_[9]+1)/_[5],F=(_[9]-1)/_[5],H=(_[8]-1)/_[0],J=(w[8]+1)/w[0],ve=L*H,de=L*J,Te=P/(-H+J),Ae=Te*-H;if(S.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(Ae),T.translateZ(Te),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),_[10]===-1)T.projectionMatrix.copy(S.projectionMatrix),T.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let Re=L+Te,$e=R+Te,rt=ve-Ae,ht=de+(P-Ae),Ee=U*R/$e*Re,O=F*R/$e*Re;T.projectionMatrix.makePerspective(rt,ht,Ee,O,Re,$e),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(G,N,V):G.projectionMatrix.copy(N.projectionMatrix),(function(T,S,B){B===null?T.matrix.copy(S.matrixWorld):(T.matrix.copy(B.matrixWorld),T.matrix.invert(),T.matrix.multiply(S.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(S.projectionMatrix),T.projectionMatrixInverse.copy(S.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*gl*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(j,G,xe)},this.getCamera=function(){return G},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(G)},this.getCameraTexture=function(j){return y[j]};let le=null,ae=new Jf;ae.setAnimationLoop(function(j,he){if(h=he.getViewerPose(l||a),g=he,h!==null){let $=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let xe=!1;$.length!==G.cameras.length&&(G.cameras.length=0,xe=!0);for(let T=0;T<$.length;T++){let S=$[T],B=null;if(p!==null)B=p.getViewport(S);else{let _=u.getViewSubImage(d,S);B=_.viewport,T===0&&(e.setRenderTargetTextures(b,_.colorTexture,_.depthStencilTexture),e.setRenderTarget(b))}let P=W[T];P===void 0&&(P=new yn,P.layers.enable(T),P.viewport=new _t,W[T]=P),P.matrix.fromArray(S.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(S.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(B.x,B.y,B.width,B.height),T===0&&(G.matrix.copy(P.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),xe===!0&&G.cameras.push(P)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let T=u.getDepthInformation($[0]);T&&T.isValid&&T.texture&&f.init(T,r.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let T=0;T<$.length;T++){let S=$[T].camera;if(S){let B=y[S];B||(B=new Ga,y[S]=B);let P=u.getCameraImage(S);B.sourceTexture=P}}}}for(let $=0;$<M.length;$++){let xe=E[$],_e=M[$];xe!==null&&_e!==void 0&&_e.update(xe,he,l||a)}le&&le(j,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),g=null}),this.setAnimationLoop=function(j){le=j},this.dispose=function(){}}},ls=new un,qv=new Fe;function Xv(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===En&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===En&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(r.envMap.value=o,ls.copy(c),ls.x*=-1,ls.y*=-1,ls.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),r.envMapRotation.value.setFromMatrix4(qv.makeRotationFromEuler(ls)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Yu(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===En&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,s,c)):s.isMeshMatcapMaterial?(n(r,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function jv(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,g){let v=u.value,f=d+"_"+p;if(g[f]===void 0)return g[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let y=g[f];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return g[f]=v,!0}else if(y.equals(v)===!1)return y.copy(v),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(f){let y=f.uniforms,x=0,m=16;for(let M=0,E=y.length;M<E;M++){let D=Array.isArray(y[M])?y[M]:[y[M]];for(let z=0,N=D.length;z<N;z++){let V=D[z],W=Array.isArray(V.value)?V.value:[V.value];for(let G=0,re=W.length;G<re;G++){let q=l(W[G]),Y=x%m,ee=Y%q.boundary,ge=Y+ee;x+=ee,ge!==0&&m-ge<q.storage&&(x+=m-ge),V.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=q.storage}}}let b=x%m;b>0&&(x+=m-b),f.__size=x,f.__cache={}})(u),p=(function(f){let y=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=y;let x=i.createBuffer(),m=f.__size,b=f.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,m,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x})(u),r[u.id]=p,u.addEventListener("dispose",h));let g=d.program;n.updateUBOMapping(u,g);let v=e.render.frame;s[u.id]!==v&&((function(f){let y=r[f.id],x=f.uniforms,m=f.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,M=x.length;b<M;b++){let E=Array.isArray(x[b])?x[b]:[x[b]];for(let D=0,z=E.length;D<z;D++){let N=E[D];if(c(N,b,D,m)===!0){let V=N.__offset,W=Array.isArray(N.value)?N.value:[N.value],G=0;for(let re=0;re<W.length;re++){let q=W[re],Y=l(q);typeof q=="number"||typeof q=="boolean"?(N.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,V+G,N.__data)):q.isMatrix3?(N.__data[0]=q.elements[0],N.__data[1]=q.elements[1],N.__data[2]=q.elements[2],N.__data[3]=0,N.__data[4]=q.elements[3],N.__data[5]=q.elements[4],N.__data[6]=q.elements[5],N.__data[7]=0,N.__data[8]=q.elements[6],N.__data[9]=q.elements[7],N.__data[10]=q.elements[8],N.__data[11]=0):(q.toArray(N.__data,G),G+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var Ic=class{constructor(e={}){let{canvas:t=Mf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),f=null,y=null,x=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,M=!1;this._outputColorSpace=hn;let E=0,D=0,z=null,N=-1,V=null,W=new _t,G=new _t,re=null,q=new Pe(0),Y=0,ee=t.width,ge=t.height,ce=1,Me=null,te=null,le=new _t(0,0,ee,ge),ae=new _t(0,0,ee,ge),j=!1,he=new Cr,$=!1,xe=!1,_e=new Fe,T=new A,S=new _t,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function _(){return z===null?ce:1}let w,L,R,U,F,H,J,ve,de,Te,Ae,Re,$e,rt,ht,Ee,O,oe,Z,se,ne,Q,we,be,k=n;function Ne(C,X){return t.getContext(C,X)}try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Cn,!1),t.addEventListener("webglcontextrestored",wn,!1),t.addEventListener("webglcontextcreationerror",mn,!1),k===null){let X="webgl2";if(k=Ne(X,C),k===null)throw Ne(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function pt(){w=new R0(k),w.init(),Q=new Wv(k,w),L=new S0(k,w,e,Q),R=new Gv(k,w),L.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),U=new L0(k),F=new Lv,H=new Vv(k,w,R,F,L,Q,U),J=new E0(b),ve=new C0(b),de=new x0(k),we=new M0(k,de),Te=new I0(k,de,U,we),Ae=new D0(k,Te,de,U),Z=new k0(k,L,H),Ee=new T0(F),Re=new Pv(b,J,ve,w,L,we,Ee),$e=new Xv(b,F),rt=new Dv,ht=new Ov(w),oe=new b0(b,J,ve,R,Ae,p,c),O=new zv(b,Ae,L),be=new jv(k,U,L,R),se=new w0(k,w,U),ne=new P0(k,w,U),U.programs=Re.programs,b.capabilities=L,b.extensions=w,b.properties=F,b.renderLists=rt,b.shadowMap=O,b.state=R,b.info=U}pt();let mt=new ud(b,k);function Cn(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function wn(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=U.autoReset,X=O.enabled,ie=O.autoUpdate,pe=O.needsUpdate,K=O.type;pt(),U.autoReset=C,O.enabled=X,O.autoUpdate=ie,O.needsUpdate=pe,O.type=K}function mn(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Vi(C){let X=C.target;X.removeEventListener("dispose",Vi),(function(ie){(function(pe){let K=F.get(pe).programs;K!==void 0&&(K.forEach(function(ye){Re.releaseProgram(ye)}),pe.isShaderMaterial&&Re.releaseShaderCache(pe))})(ie),F.remove(ie)})(X)}function Wi(C,X,ie){C.transparent===!0&&C.side===Xt&&C.forceSinglePass===!1?(C.side=En,C.needsUpdate=!0,Do(C,X,ie),C.side=js,C.needsUpdate=!0,Do(C,X,ie),C.side=Xt):Do(C,X,ie)}this.xr=mt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=w.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=w.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(C){C!==void 0&&(ce=C,this.setSize(ee,ge,!1))},this.getSize=function(C){return C.set(ee,ge)},this.setSize=function(C,X,ie=!0){mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ee=C,ge=X,t.width=Math.floor(C*ce),t.height=Math.floor(X*ce),ie===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X))},this.getDrawingBufferSize=function(C){return C.set(ee*ce,ge*ce).floor()},this.setDrawingBufferSize=function(C,X,ie){ee=C,ge=X,ce=ie,t.width=Math.floor(C*ie),t.height=Math.floor(X*ie),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(W)},this.getViewport=function(C){return C.copy(le)},this.setViewport=function(C,X,ie,pe){C.isVector4?le.set(C.x,C.y,C.z,C.w):le.set(C,X,ie,pe),R.viewport(W.copy(le).multiplyScalar(ce).round())},this.getScissor=function(C){return C.copy(ae)},this.setScissor=function(C,X,ie,pe){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,X,ie,pe),R.scissor(G.copy(ae).multiplyScalar(ce).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(C){R.setScissorTest(j=C)},this.setOpaqueSort=function(C){Me=C},this.setTransparentSort=function(C){te=C},this.getClearColor=function(C){return C.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,ie=!0){let pe=0;if(C){let K=!1;if(z!==null){let ye=z.texture.format;K=ye===mu||ye===fu||ye===Mc}if(K){let ye=z.texture.type,Ce=ye===ki||ye===rs||ye===Ks||ye===Js||ye===xc||ye===_c,Ie=oe.getClearColor(),Ue=oe.getClearAlpha(),Ge=Ie.r,We=Ie.g,Ve=Ie.b;Ce?(g[0]=Ge,g[1]=We,g[2]=Ve,g[3]=Ue,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=Ge,v[1]=We,v[2]=Ve,v[3]=Ue,k.clearBufferiv(k.COLOR,0,v))}else pe|=k.COLOR_BUFFER_BIT}X&&(pe|=k.DEPTH_BUFFER_BIT),ie&&(pe|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Cn,!1),t.removeEventListener("webglcontextrestored",wn,!1),t.removeEventListener("webglcontextcreationerror",mn,!1),oe.dispose(),rt.dispose(),ht.dispose(),F.dispose(),J.dispose(),ve.dispose(),Ae.dispose(),we.dispose(),be.dispose(),Re.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Sn),mt.removeEventListener("sessionend",ln),xi.stop()},this.renderBufferDirect=function(C,X,ie,pe,K,ye){X===null&&(X=B);let Ce=K.isMesh&&K.matrixWorld.determinant()<0,Ie=(function(st,Pt,cn,et,Xe){Pt.isScene!==!0&&(Pt=B),H.resetTextureUnits();let ri=Pt.fog,fh=et.isMeshStandardMaterial?Pt.environment:null,No=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:$r,yr=(et.isMeshStandardMaterial?ve:J).get(et.envMap||fh),_i=et.vertexColors===!0&&!!cn.attributes.color&&cn.attributes.color.itemSize===4,_s=!!cn.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),qi=!!cn.morphAttributes.position,mh=!!cn.morphAttributes.normal,bs=!!cn.morphAttributes.color,Jd=ir;et.toneMapped&&(z!==null&&z.isXRRenderTarget!==!0||(Jd=b.toneMapping));let Qd=cn.morphAttributes.position||cn.morphAttributes.normal||cn.morphAttributes.color,Cg=Qd!==void 0?Qd.length:0,at=F.get(et),Rg=y.state.lights;if($===!0&&(xe===!0||st!==V)){let $n=st===V&&et.id===N;Ee.setState(et,st,$n)}let si=!1;et.version===at.__version?at.needsLights&&at.lightsStateVersion!==Rg.state.version||at.outputColorSpace!==No||Xe.isBatchedMesh&&at.batching===!1?si=!0:Xe.isBatchedMesh||at.batching!==!0?Xe.isBatchedMesh&&at.batchingColor===!0&&Xe.colorTexture===null||Xe.isBatchedMesh&&at.batchingColor===!1&&Xe.colorTexture!==null||Xe.isInstancedMesh&&at.instancing===!1?si=!0:Xe.isInstancedMesh||at.instancing!==!0?Xe.isSkinnedMesh&&at.skinning===!1?si=!0:Xe.isSkinnedMesh||at.skinning!==!0?Xe.isInstancedMesh&&at.instancingColor===!0&&Xe.instanceColor===null||Xe.isInstancedMesh&&at.instancingColor===!1&&Xe.instanceColor!==null||Xe.isInstancedMesh&&at.instancingMorph===!0&&Xe.morphTexture===null||Xe.isInstancedMesh&&at.instancingMorph===!1&&Xe.morphTexture!==null||at.envMap!==yr||et.fog===!0&&at.fog!==ri?si=!0:at.numClippingPlanes===void 0||at.numClippingPlanes===Ee.numPlanes&&at.numIntersection===Ee.numIntersection?(at.vertexAlphas!==_i||at.vertexTangents!==_s||at.morphTargets!==qi||at.morphNormals!==mh||at.morphColors!==bs||at.toneMapping!==Jd||at.morphTargetsCount!==Cg)&&(si=!0):si=!0:si=!0:si=!0:si=!0:(si=!0,at.__version=et.version);let Wr=at.currentProgram;si===!0&&(Wr=Do(et,Pt,Xe));let ep=!1,ya=!1,gh=!1,Vt=Wr.getUniforms(),xr=at.uniforms;if(R.useProgram(Wr.program)&&(ep=!0,ya=!0,gh=!0),et.id!==N&&(N=et.id,ya=!0),ep||V!==st){R.buffers.depth.getReversed()&&st.reversedDepth!==!0&&(st._reversedDepth=!0,st.updateProjectionMatrix()),Vt.setValue(k,"projectionMatrix",st.projectionMatrix),Vt.setValue(k,"viewMatrix",st.matrixWorldInverse);let $n=Vt.map.cameraPosition;$n!==void 0&&$n.setValue(k,T.setFromMatrixPosition(st.matrixWorld)),L.logarithmicDepthBuffer&&Vt.setValue(k,"logDepthBufFC",2/(Math.log(st.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Vt.setValue(k,"isOrthographic",st.isOrthographicCamera===!0),V!==st&&(V=st,ya=!0,gh=!0)}if(Xe.isSkinnedMesh){Vt.setOptional(k,Xe,"bindMatrix"),Vt.setOptional(k,Xe,"bindMatrixInverse");let $n=Xe.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),Vt.setValue(k,"boneTexture",$n.boneTexture,H))}Xe.isBatchedMesh&&(Vt.setOptional(k,Xe,"batchingTexture"),Vt.setValue(k,"batchingTexture",Xe._matricesTexture,H),Vt.setOptional(k,Xe,"batchingIdTexture"),Vt.setValue(k,"batchingIdTexture",Xe._indirectTexture,H),Vt.setOptional(k,Xe,"batchingColorTexture"),Xe._colorsTexture!==null&&Vt.setValue(k,"batchingColorTexture",Xe._colorsTexture,H));let vh=cn.morphAttributes;vh.position===void 0&&vh.normal===void 0&&vh.color===void 0||Z.update(Xe,cn,Wr),(ya||at.receiveShadow!==Xe.receiveShadow)&&(at.receiveShadow=Xe.receiveShadow,Vt.setValue(k,"receiveShadow",Xe.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(xr.envMap.value=yr,xr.flipEnvMap.value=yr.isCubeTexture&&yr.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&Pt.environment!==null&&(xr.envMapIntensity.value=Pt.environmentIntensity),ya&&(Vt.setValue(k,"toneMappingExposure",b.toneMappingExposure),at.needsLights&&(ai=gh,(bi=xr).ambientLightColor.needsUpdate=ai,bi.lightProbe.needsUpdate=ai,bi.directionalLights.needsUpdate=ai,bi.directionalLightShadows.needsUpdate=ai,bi.pointLights.needsUpdate=ai,bi.pointLightShadows.needsUpdate=ai,bi.spotLights.needsUpdate=ai,bi.spotLightShadows.needsUpdate=ai,bi.rectAreaLights.needsUpdate=ai,bi.hemisphereLights.needsUpdate=ai),ri&&et.fog===!0&&$e.refreshFogUniforms(xr,ri),$e.refreshMaterialUniforms(xr,et,ce,ge,y.state.transmissionRenderTarget[st.id]),ta.upload(k,$d(at),xr,H));var bi,ai;if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ta.upload(k,$d(at),xr,H),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Vt.setValue(k,"center",Xe.center),Vt.setValue(k,"modelViewMatrix",Xe.modelViewMatrix),Vt.setValue(k,"normalMatrix",Xe.normalMatrix),Vt.setValue(k,"modelMatrix",Xe.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let $n=et.uniformsGroups;for(let yh=0,Ig=$n.length;yh<Ig;yh++){let tp=$n[yh];be.update(tp,Wr),be.bind(tp,Wr)}}return Wr})(C,X,ie,pe,K);R.setMaterial(pe,Ce);let Ue=ie.index,Ge=1;if(pe.wireframe===!0){if(Ue=Te.getWireframeAttribute(ie),Ue===void 0)return;Ge=2}let We=ie.drawRange,Ve=ie.attributes.position,Qe=We.start*Ge,Ct=(We.start+We.count)*Ge;ye!==null&&(Qe=Math.max(Qe,ye.start*Ge),Ct=Math.min(Ct,(ye.start+ye.count)*Ge)),Ue!==null?(Qe=Math.max(Qe,0),Ct=Math.min(Ct,Ue.count)):Ve!=null&&(Qe=Math.max(Qe,0),Ct=Math.min(Ct,Ve.count));let Dt=Ct-Qe;if(Dt<0||Dt===1/0)return;let Gt;we.setup(K,pe,Ie,ie,Ue);let Rt=se;if(Ue!==null&&(Gt=de.get(Ue),Rt=ne,Rt.setIndex(Gt)),K.isMesh)pe.wireframe===!0?(R.setLineWidth(pe.wireframeLinewidth*_()),Rt.setMode(k.LINES)):Rt.setMode(k.TRIANGLES);else if(K.isLine){let st=pe.linewidth;st===void 0&&(st=1),R.setLineWidth(st*_()),K.isLineSegments?Rt.setMode(k.LINES):K.isLineLoop?Rt.setMode(k.LINE_LOOP):Rt.setMode(k.LINE_STRIP)}else K.isPoints?Rt.setMode(k.POINTS):K.isSprite&&Rt.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(w.get("WEBGL_multi_draw"))Rt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let st=K._multiDrawStarts,Pt=K._multiDrawCounts,cn=K._multiDrawCount,et=Ue?de.get(Ue).bytesPerElement:1,Xe=F.get(pe).currentProgram.getUniforms();for(let ri=0;ri<cn;ri++)Xe.setValue(k,"_gl_DrawID",ri),Rt.render(st[ri]/et,Pt[ri])}else if(K.isInstancedMesh)Rt.renderInstances(Qe,Dt,K.count);else if(ie.isInstancedBufferGeometry){let st=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Pt=Math.min(ie.instanceCount,st);Rt.renderInstances(Qe,Dt,Pt)}else Rt.render(Qe,Dt)},this.compile=function(C,X,ie=null){ie===null&&(ie=C),y=ht.get(ie),y.init(X),m.push(y),ie.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),C!==ie&&C.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights();let pe=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ye=K.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){let Ie=ye[Ce];Wi(Ie,ie,K),pe.add(Ie)}else Wi(ye,ie,K),pe.add(ye)}),y=m.pop(),pe},this.compileAsync=function(C,X,ie=null){let pe=this.compile(C,X,ie);return new Promise(K=>{function ye(){pe.forEach(function(Ce){F.get(Ce).currentProgram.isReady()&&pe.delete(Ce)}),pe.size!==0?setTimeout(ye,10):K(C)}w.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Zn=null;function Sn(){xi.stop()}function ln(){xi.start()}let xi=new Jf;function vr(C,X,ie,pe){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||he.intersectsSprite(C)){pe&&S.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_e);let ye=Ae.update(C),Ce=C.material;Ce.visible&&f.push(C,ye,Ce,ie,S.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||he.intersectsObject(C))){let ye=Ae.update(C),Ce=C.material;if(pe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),S.copy(C.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),S.copy(ye.boundingSphere.center)),S.applyMatrix4(C.matrixWorld).applyMatrix4(_e)),Array.isArray(Ce)){let Ie=ye.groups;for(let Ue=0,Ge=Ie.length;Ue<Ge;Ue++){let We=Ie[Ue],Ve=Ce[We.materialIndex];Ve&&Ve.visible&&f.push(C,ye,Ve,ie,S.z,We)}}else Ce.visible&&f.push(C,ye,Ce,ie,S.z,null)}}let K=C.children;for(let ye=0,Ce=K.length;ye<Ce;ye++)vr(K[ye],X,ie,pe)}function va(C,X,ie,pe){let K=C.opaque,ye=C.transmissive,Ce=C.transparent;y.setupLightsView(ie),$===!0&&Ee.setGlobalState(b.clippingPlanes,ie),pe&&R.viewport(W.copy(pe)),K.length>0&&xs(K,X,ie),ye.length>0&&xs(ye,X,ie),Ce.length>0&&xs(Ce,X,ie),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Lo(C,X,ie,pe){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[pe.id]===void 0&&(y.state.transmissionRenderTarget[pe.id]=new sn(1,1,{generateMipmaps:!0,type:w.has("EXT_color_buffer_half_float")||w.has("EXT_color_buffer_float")?Pn:ki,minFilter:is,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let K=y.state.transmissionRenderTarget[pe.id],ye=pe.viewport||W;K.setSize(ye.z*b.transmissionResolutionScale,ye.w*b.transmissionResolutionScale);let Ce=b.getRenderTarget(),Ie=b.getActiveCubeFace(),Ue=b.getActiveMipmapLevel();b.setRenderTarget(K),b.getClearColor(q),Y=b.getClearAlpha(),Y<1&&b.setClearColor(16777215,.5),b.clear(),P&&oe.render(ie);let Ge=b.toneMapping;b.toneMapping=ir;let We=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),y.setupLightsView(pe),$===!0&&Ee.setGlobalState(b.clippingPlanes,pe),xs(C,ie,pe),H.updateMultisampleRenderTarget(K),H.updateRenderTargetMipmap(K),w.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Qe=0,Ct=X.length;Qe<Ct;Qe++){let Dt=X[Qe],Gt=Dt.object,Rt=Dt.geometry,st=Dt.material,Pt=Dt.group;if(st.side===Xt&&Gt.layers.test(pe.layers)){let cn=st.side;st.side=En,st.needsUpdate=!0,ko(Gt,ie,pe,Rt,st,Pt),st.side=cn,st.needsUpdate=!0,Ve=!0}}Ve===!0&&(H.updateMultisampleRenderTarget(K),H.updateRenderTargetMipmap(K))}b.setRenderTarget(Ce,Ie,Ue),b.setClearColor(q,Y),We!==void 0&&(pe.viewport=We),b.toneMapping=Ge}function xs(C,X,ie){let pe=X.isScene===!0?X.overrideMaterial:null;for(let K=0,ye=C.length;K<ye;K++){let Ce=C[K],Ie=Ce.object,Ue=Ce.geometry,Ge=Ce.group,We=Ce.material;We.allowOverride===!0&&pe!==null&&(We=pe),Ie.layers.test(ie.layers)&&ko(Ie,X,ie,Ue,We,Ge)}}function ko(C,X,ie,pe,K,ye){C.onBeforeRender(b,X,ie,pe,K,ye),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(b,X,ie,pe,C,ye),K.transparent===!0&&K.side===Xt&&K.forceSinglePass===!1?(K.side=En,K.needsUpdate=!0,b.renderBufferDirect(ie,X,pe,K,C,ye),K.side=js,K.needsUpdate=!0,b.renderBufferDirect(ie,X,pe,K,C,ye),K.side=Xt):b.renderBufferDirect(ie,X,pe,K,C,ye),C.onAfterRender(b,X,ie,pe,K,ye)}function Do(C,X,ie){X.isScene!==!0&&(X=B);let pe=F.get(C),K=y.state.lights,ye=y.state.shadowsArray,Ce=K.state.version,Ie=Re.getParameters(C,K.state,ye,X,ie),Ue=Re.getProgramCacheKey(Ie),Ge=pe.programs;pe.environment=C.isMeshStandardMaterial?X.environment:null,pe.fog=X.fog,pe.envMap=(C.isMeshStandardMaterial?ve:J).get(C.envMap||pe.environment),pe.envMapRotation=pe.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",Vi),Ge=new Map,pe.programs=Ge);let We=Ge.get(Ue);if(We!==void 0){if(pe.currentProgram===We&&pe.lightsStateVersion===Ce)return Kd(C,Ie),We}else Ie.uniforms=Re.getUniforms(C),C.onBeforeCompile(Ie,b),We=Re.acquireProgram(Ie,Ue),Ge.set(Ue,We),pe.uniforms=Ie.uniforms;let Ve=pe.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Ve.clippingPlanes=Ee.uniform),Kd(C,Ie),pe.needsLights=(function(Qe){return Qe.isMeshLambertMaterial||Qe.isMeshToonMaterial||Qe.isMeshPhongMaterial||Qe.isMeshStandardMaterial||Qe.isShadowMaterial||Qe.isShaderMaterial&&Qe.lights===!0})(C),pe.lightsStateVersion=Ce,pe.needsLights&&(Ve.ambientLightColor.value=K.state.ambient,Ve.lightProbe.value=K.state.probe,Ve.directionalLights.value=K.state.directional,Ve.directionalLightShadows.value=K.state.directionalShadow,Ve.spotLights.value=K.state.spot,Ve.spotLightShadows.value=K.state.spotShadow,Ve.rectAreaLights.value=K.state.rectArea,Ve.ltc_1.value=K.state.rectAreaLTC1,Ve.ltc_2.value=K.state.rectAreaLTC2,Ve.pointLights.value=K.state.point,Ve.pointLightShadows.value=K.state.pointShadow,Ve.hemisphereLights.value=K.state.hemi,Ve.directionalShadowMap.value=K.state.directionalShadowMap,Ve.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ve.spotShadowMap.value=K.state.spotShadowMap,Ve.spotLightMatrix.value=K.state.spotLightMatrix,Ve.spotLightMap.value=K.state.spotLightMap,Ve.pointShadowMap.value=K.state.pointShadowMap,Ve.pointShadowMatrix.value=K.state.pointShadowMatrix),pe.currentProgram=We,pe.uniformsList=null,We}function $d(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=ta.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Kd(C,X){let ie=F.get(C);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}xi.setAnimationLoop(function(C){Zn&&Zn(C)}),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(C){Zn=C,mt.setAnimationLoop(C),C===null?xi.stop():xi.start()},mt.addEventListener("sessionstart",Sn),mt.addEventListener("sessionend",ln),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(X),X=mt.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,X,z),y=ht.get(C,m.length),y.init(X),m.push(y),_e.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),he.setFromProjectionMatrix(_e,Qi,X.reversedDepth),xe=this.localClippingEnabled,$=Ee.init(this.clippingPlanes,xe),f=rt.get(C,x.length),f.init(),x.push(f),mt.enabled===!0&&mt.isPresenting===!0){let ye=b.xr.getDepthSensingMesh();ye!==null&&vr(ye,X,-1/0,b.sortObjects)}vr(C,X,0,b.sortObjects),f.finish(),b.sortObjects===!0&&f.sort(Me,te),P=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,P&&oe.addToRenderList(f,C),this.info.render.frame++,$===!0&&Ee.beginShadows();let ie=y.state.shadowsArray;O.render(ie,C,X),$===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let pe=f.opaque,K=f.transmissive;if(y.setupLights(),X.isArrayCamera){let ye=X.cameras;if(K.length>0)for(let Ce=0,Ie=ye.length;Ce<Ie;Ce++)Lo(pe,K,C,ye[Ce]);P&&oe.render(C);for(let Ce=0,Ie=ye.length;Ce<Ie;Ce++){let Ue=ye[Ce];va(f,C,Ue,Ue.viewport)}}else K.length>0&&Lo(pe,K,C,X),P&&oe.render(C),va(f,C,X);z!==null&&D===0&&(H.updateMultisampleRenderTarget(z),H.updateRenderTargetMipmap(z)),C.isScene===!0&&C.onAfterRender(b,C,X),we.resetDefaultState(),N=-1,V=null,m.pop(),m.length>0?(y=m[m.length-1],$===!0&&Ee.setGlobalState(b.clippingPlanes,y.state.camera)):y=null,x.pop(),f=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,X,ie){let pe=F.get(C);pe.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,pe.__autoAllocateDepthBuffer===!1&&(pe.__useRenderToTexture=!1),F.get(C.texture).__webglTexture=X,F.get(C.depthTexture).__webglTexture=pe.__autoAllocateDepthBuffer?void 0:ie,pe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let ie=F.get(C);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0};let Tg=k.createFramebuffer();this.setRenderTarget=function(C,X=0,ie=0){z=C,E=X,D=ie;let pe=!0,K=null,ye=!1,Ce=!1;if(C){let Ie=F.get(C);if(Ie.__useDefaultFramebuffer!==void 0)R.bindFramebuffer(k.FRAMEBUFFER,null),pe=!1;else if(Ie.__webglFramebuffer===void 0)H.setupRenderTarget(C);else if(Ie.__hasExternalTextures)H.rebindTextures(C,F.get(C.texture).__webglTexture,F.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(Ie.__boundDepthTexture!==We){if(We!==null&&F.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(C)}}let Ue=C.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ce=!0);let Ge=F.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(K=Array.isArray(Ge[X])?Ge[X][ie]:Ge[X],ye=!0):K=C.samples>0&&H.useMultisampledRTT(C)===!1?F.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?Ge[ie]:Ge,W.copy(C.viewport),G.copy(C.scissor),re=C.scissorTest}else W.copy(le).multiplyScalar(ce).floor(),G.copy(ae).multiplyScalar(ce).floor(),re=j;if(ie!==0&&(K=Tg),R.bindFramebuffer(k.FRAMEBUFFER,K)&&pe&&R.drawBuffers(C,K),R.viewport(W),R.scissor(G),R.setScissorTest(re),ye){let Ie=F.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ie.__webglTexture,ie)}else if(Ce){let Ie=X;for(let Ue=0;Ue<C.textures.length;Ue++){let Ge=F.get(C.textures[Ue]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ue,Ge.__webglTexture,ie,Ie)}}else if(C!==null&&ie!==0){let Ie=F.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ie.__webglTexture,ie)}N=-1},this.readRenderTargetPixels=function(C,X,ie,pe,K,ye,Ce,Ie=0){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=F.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){R.bindFramebuffer(k.FRAMEBUFFER,Ue);try{let Ge=C.textures[Ie],We=Ge.format,Ve=Ge.type;if(!L.textureFormatReadable(We))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!L.textureTypeReadable(Ve))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");X>=0&&X<=C.width-pe&&ie>=0&&ie<=C.height-K&&(C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ie),k.readPixels(X,ie,pe,K,Q.convert(We),Q.convert(Ve),ye))}finally{let Ge=z!==null?F.get(z).__webglFramebuffer:null;R.bindFramebuffer(k.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,X,ie,pe,K,ye,Ce,Ie=0){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=F.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){if(X>=0&&X<=C.width-pe&&ie>=0&&ie<=C.height-K){R.bindFramebuffer(k.FRAMEBUFFER,Ue);let Ge=C.textures[Ie],We=Ge.format,Ve=Ge.type;if(!L.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!L.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Qe),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ie),k.readPixels(X,ie,pe,K,Q.convert(We),Q.convert(Ve),0);let Ct=z!==null?F.get(z).__webglFramebuffer:null;R.bindFramebuffer(k.FRAMEBUFFER,Ct);let Dt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await wf(k,Dt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Qe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.deleteBuffer(Qe),k.deleteSync(Dt),ye}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,X=null,ie=0){let pe=Math.pow(2,-ie),K=Math.floor(C.image.width*pe),ye=Math.floor(C.image.height*pe),Ce=X!==null?X.x:0,Ie=X!==null?X.y:0;H.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,ie,0,0,Ce,Ie,K,ye),R.unbindTexture()};let Eg=k.createFramebuffer(),Ag=k.createFramebuffer();this.copyTextureToTexture=function(C,X,ie=null,pe=null,K=0,ye=null){let Ce,Ie,Ue,Ge,We,Ve,Qe,Ct,Dt;ye===null&&(K!==0?(Us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=K,K=0):ye=0);let Gt=C.isCompressedTexture?C.mipmaps[ye]:C.image;if(ie!==null)Ce=ie.max.x-ie.min.x,Ie=ie.max.y-ie.min.y,Ue=ie.isBox3?ie.max.z-ie.min.z:1,Ge=ie.min.x,We=ie.min.y,Ve=ie.isBox3?ie.min.z:0;else{let _i=Math.pow(2,-K);Ce=Math.floor(Gt.width*_i),Ie=Math.floor(Gt.height*_i),Ue=C.isDataArrayTexture?Gt.depth:C.isData3DTexture?Math.floor(Gt.depth*_i):1,Ge=0,We=0,Ve=0}pe!==null?(Qe=pe.x,Ct=pe.y,Dt=pe.z):(Qe=0,Ct=0,Dt=0);let Rt=Q.convert(X.format),st=Q.convert(X.type),Pt;X.isData3DTexture?(H.setTexture3D(X,0),Pt=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(H.setTexture2DArray(X,0),Pt=k.TEXTURE_2D_ARRAY):(H.setTexture2D(X,0),Pt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);let cn=k.getParameter(k.UNPACK_ROW_LENGTH),et=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Xe=k.getParameter(k.UNPACK_SKIP_PIXELS),ri=k.getParameter(k.UNPACK_SKIP_ROWS),fh=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Gt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Gt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),k.pixelStorei(k.UNPACK_SKIP_ROWS,We),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ve);let No=C.isDataArrayTexture||C.isData3DTexture,yr=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let _i=F.get(C),_s=F.get(X),qi=F.get(_i.__renderTarget),mh=F.get(_s.__renderTarget);R.bindFramebuffer(k.READ_FRAMEBUFFER,qi.__webglFramebuffer),R.bindFramebuffer(k.DRAW_FRAMEBUFFER,mh.__webglFramebuffer);for(let bs=0;bs<Ue;bs++)No&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,F.get(C).__webglTexture,K,Ve+bs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,F.get(X).__webglTexture,ye,Dt+bs)),k.blitFramebuffer(Ge,We,Ce,Ie,Qe,Ct,Ce,Ie,k.DEPTH_BUFFER_BIT,k.NEAREST);R.bindFramebuffer(k.READ_FRAMEBUFFER,null),R.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||F.has(C)){let _i=F.get(C),_s=F.get(X);R.bindFramebuffer(k.READ_FRAMEBUFFER,Eg),R.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ag);for(let qi=0;qi<Ue;qi++)No?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_i.__webglTexture,K,Ve+qi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_i.__webglTexture,K),yr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_s.__webglTexture,ye,Dt+qi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_s.__webglTexture,ye),K!==0?k.blitFramebuffer(Ge,We,Ce,Ie,Qe,Ct,Ce,Ie,k.COLOR_BUFFER_BIT,k.NEAREST):yr?k.copyTexSubImage3D(Pt,ye,Qe,Ct,Dt+qi,Ge,We,Ce,Ie):k.copyTexSubImage2D(Pt,ye,Qe,Ct,Ge,We,Ce,Ie);R.bindFramebuffer(k.READ_FRAMEBUFFER,null),R.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else yr?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Pt,ye,Qe,Ct,Dt,Ce,Ie,Ue,Rt,st,Gt.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(Pt,ye,Qe,Ct,Dt,Ce,Ie,Ue,Rt,Gt.data):k.texSubImage3D(Pt,ye,Qe,Ct,Dt,Ce,Ie,Ue,Rt,st,Gt):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,Qe,Ct,Ce,Ie,Rt,st,Gt.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,Qe,Ct,Gt.width,Gt.height,Rt,Gt.data):k.texSubImage2D(k.TEXTURE_2D,ye,Qe,Ct,Ce,Ie,Rt,st,Gt);k.pixelStorei(k.UNPACK_ROW_LENGTH,cn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,et),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),k.pixelStorei(k.UNPACK_SKIP_ROWS,ri),k.pixelStorei(k.UNPACK_SKIP_IMAGES,fh),ye===0&&X.generateMipmaps&&k.generateMipmap(Pt),R.unbindTexture()},this.initRenderTarget=function(C){F.get(C).__webglFramebuffer===void 0&&H.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?H.setTextureCube(C,0):C.isData3DTexture?H.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?H.setTexture2DArray(C,0):H.setTexture2D(C,0),R.unbindTexture()},this.resetState=function(){E=0,D=0,z=null,R.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var sa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Yv=new ts(-1,1,1,-1,0,1),pd=class extends ct{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}},Zv=new pd,Ir=class{constructor(e){this._mesh=new Le(Zv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Yv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Lc=class extends Wn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rr.clone(e.uniforms),this.material=new vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ir(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var po=class extends Wn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},kc=class extends Wn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Dc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new fe);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lc(sa),this.copyPass.material.blending=Li,this.clock=new io}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}po!==void 0&&(a instanceof po?n=!0:a instanceof kc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Nc=class extends Wn{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Pe}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var im={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var aa=class i extends Wn{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new Pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(s,a,{type:Pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new sn(s,a,{type:Pn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new sn(s,a,{type:Pn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=im;this.highPassUniforms=rr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new fe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=rr.clone(sa.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader,blending:xn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pe,this._oldClearAlpha=1,this._basic=new gt,this._fsQuad=new Ir(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new fe(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};aa.BlurDirectionX=new fe(1,0);aa.BlurDirectionY=new fe(0,1);var fo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Uc=class extends Wn{constructor(){super(),this.uniforms=rr.clone(fo.uniforms),this.material=new Qa({name:fo.name,uniforms:this.uniforms,vertexShader:fo.vertexShader,fragmentShader:fo.fragmentShader}),this._fsQuad=new Ir(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===cc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===dc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function sm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new ct,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=rm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][d]);let g=rm(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function rm(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Et(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){let v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,c);c+=h.count*t}return r!==void 0&&(o.gpuType=r),o}var fd=7,Kt=()=>(fd=fd*1664525+1013904223>>>0,fd/4294967296),Ft=(i,e)=>i+Kt()*(e-i),pi=(i=0,e=0,t=0,n=1,r=1,s=1,a=0,o=0,c=0)=>new Fe().compose(new A(i,e,t),new rn().setFromEuler(new un(a,o,c)),new A(n,r,s));function Ze(i,e,t,n=1){let r=i.index?i.toNonIndexed():i.clone();t&&r.applyMatrix4(t);let s=new Pe(e).multiplyScalar(n),a=r.attributes.position.count,o=new Float32Array(a*3);for(let c=0;c<a;c++)o.set([s.r,s.g,s.b],c*3);return r.setAttribute("color",new Et(o,3)),r.deleteAttribute("uv"),r}var jt=i=>sm(i),Bc=new In(1,1,1),tt=(i,e,t,n,r,s,a,o,c=0)=>Ze(Bc,a,pi(n,r,s,i,e,t,0,c,0),o),Fc=(i,e,t,n,r,s,a,o,c=12,l=0,h=0)=>Ze(new qt(i,e,t,c),a,pi(n,r,s,1,1,1,l,0,h),o),us={zenith:"#0a2a3a",upper:"#2a6072",mid:"#d9705c",horizon:"#ffb871",sun:"#ffd9a0",fog:"#b86a5c",water:"#0b2f38"},Qt={uTime:{value:0},uAtk:{value:new _t(0,0,0,0)},uHeal:{value:new _t(0,0,0,0)},uSun:{value:new A(-.86,.13,-.34).normalize()},cZen:{value:new Pe(us.zenith)},cUp:{value:new Pe(us.upper)},cMid:{value:new Pe(us.mid)},cHor:{value:new Pe(us.horizon)},cSun:{value:new Pe(us.sun)}},$v=`
uniform float uTime; uniform vec3 uSun,cZen,cUp,cMid,cHor,cSun; uniform vec4 uAtk,uHeal;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+17.;a*=.5;}return s;}
vec3 sky(vec3 d){float y=max(d.y,0.);float s=max(dot(normalize(vec3(d.x,0.,d.z)+1e-5),normalize(vec3(uSun.x,0.,uSun.z))),0.);
 vec3 hor=mix(cMid*.62,cHor,s*s);vec3 c=mix(hor,mix(cMid*.55,cMid,s),smoothstep(0.,.13,y));c=mix(c,cUp,smoothstep(.07,.34,y));return mix(c,cZen,smoothstep(.28,.85,y));}
vec3 haze(vec3 c,vec3 wp){vec3 v=wp-cameraPosition;float d=length(v);float f=1.-exp(-pow(d*.00115,1.55));f*=mix(1.,.55,clamp(wp.y/170.,0.,1.));return mix(c,sky(vec3(v.x,abs(v.y)*.15,v.z)/d)*.86,clamp(f,0.,.97));}
vec3 atk(vec3 c,vec3 wp){float d=distance(wp.xz,uAtk.xz);float q=smoothstep(uAtk.w,uAtk.w-10.,d);
 float ring=smoothstep(5.,0.,abs(d-uAtk.w))*step(1.,uAtk.w);c=mix(c,c*vec3(1.1,.35,.4)+vec3(.05,0.,.008),q*.75)+vec3(1.5,.1,.16)*ring*.55;
 float hr=smoothstep(14.,0.,abs(distance(wp.xz,uHeal.xz)-uHeal.w));return c+vec3(.12,1.5,.7)*hr*uHeal.y;}
`,oa=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,la=(i,e,t={})=>new vt({uniforms:{...Qt,...t.uniforms||{}},vertexShader:i,fragmentShader:$v+e,...t.opt}),fi={x:600,z0:140,z1:590};var Pr=i=>-558+62*i,hs=(i,e)=>i*(183+62*e),ha=[{id:"phishing",name:"Phishing",place:"Lagoon Bank",line:"Fake emails are fooling the bank's customers.",x:Pr(10),z:hs(1,1),top:172},{id:"ransomware",name:"Ransomware",place:"Harbour Hospital",line:"Patient files are being locked.",x:Pr(4),z:hs(-1,1),top:52},{id:"ddos",name:"DDoS",place:"Skyline Telecoms",line:"A flood of traffic is taking the network down.",x:Pr(14),z:hs(-1,2),top:128},{id:"passwords",name:"Password attack",place:"Bright Star School",line:"Someone is guessing the teachers' passwords.",x:Pr(7),z:hs(-1,3),top:34},{id:"cloud",name:"Cloud leak",place:"City Data Centre",line:"Private files have been left open to everyone.",x:Pr(3),z:hs(1,2),top:40},{id:"wifi",name:"Fake Wi-Fi",place:"Sunrise Market",line:"A fake hotspot is spying on shoppers.",x:Pr(12),z:hs(-1,0),top:30}],Ln=null,ca=new Map,gd=(i,e)=>Math.floor(i/62)+","+Math.floor(e/62);function Jt(i,e,t,n,r){let s={x0:i-t/2,x1:i+t/2,z0:e-n/2,z1:e+n/2,h:r,off:!1,k:Ln};Ln&&Ln.sol.push(s);for(let a=Math.floor((s.x0-3)/62);a<=Math.floor((s.x1+3)/62);a++)for(let o=Math.floor((s.z0-3)/62);o<=Math.floor((s.z1+3)/62);o++){let c=a+","+o;ca.has(c)||ca.set(c,[]),ca.get(c).push(s)}}function Lr(i,e,t=2){let n=0;for(let r of ca.get(gd(i,e))||[])!r.off&&i>r.x0-t&&i<r.x1+t&&e>r.z0-t&&e<r.z1+t&&r.h>n&&(n=r.h);return n}var ds=2.15,am=(i,e,t)=>{for(let n of ca.get(gd(i,t))||[])if(!n.off&&e<n.h&&i>n.x0-.3&&i<n.x1+.3&&t>n.z0-.3&&t<n.z1+.3)return n;return null};function Oc(i,e=1.4,t=ds){let n=null;for(let r of ca.get(gd(i.x,i.z))||[]){if(r.off||i.y>=r.h+t||i.x<r.x0-e||i.x>r.x1+e||i.z<r.z0-e||i.z>r.z1+e)continue;let s=[i.x-(r.x0-e),r.x1+e-i.x,i.z-(r.z0-e),r.z1+e-i.z,r.h+t-i.y],a=Math.min(...s),o=s.indexOf(a);o===0?i.x-=a:o===1?i.x+=a:o===2?i.z-=a:o===3?i.z+=a:i.y+=a,n=r}return n}var kr=(i,e,t)=>e<Lr(i,t,.3);function md(i,e,t,n=512,r=256){let s=document.createElement("canvas");s.width=n,s.height=r;let a=s.getContext("2d");a.fillStyle=e,a.fillRect(0,0,n,r),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle";let o=Math.min(r/(i.length*1.25),120);i.forEach((l,h)=>{let u=o;for(a.font=`800 ${u}px Gabarito, sans-serif`;a.measureText(l).width>n*.88;)a.font=`800 ${--u}px Gabarito, sans-serif`;a.fillText(l,n/2,r/2+(h-(i.length-1)/2)*o*1.12)});let c=new Jr(s);return c.colorSpace=hn,c.anisotropy=4,c}var om=(i,e=1.15)=>{let t=new gt({map:i,side:Xt});return t.color.setScalar(e),t};function lm(i,e){let t=new wt;i.add(t);let n=new Le(new yt(2400,32,20),la("varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",`varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=sky(d);float s=max(dot(d,uSun),0.);
     c+=cSun*(smoothstep(.9988,.9993,s)*3.2+pow(s,90.)*.55+pow(s,9.)*.2);
     if(d.y>0.005){vec2 q=d.xz/(d.y+.16);float cl=fbm(q*1.25+uTime*.004);cl=smoothstep(.5,.82,cl)*smoothstep(0.,.1,d.y)*smoothstep(.75,.25,d.y);
      vec3 cc=mix(cMid*.5,cHor*1.15,smoothstep(.55,.95,cl)*.5+.5*pow(s,2.));c=mix(c,cc,cl*.62);
      vec2 g=floor(d.xz/(d.y+.4)*190.);float st=step(.9965,h1(g))*smoothstep(.32,.7,d.y);c+=st*(.5+.5*sin(uTime*2.+h1(g+3.)*40.))*.9;}
     gl_FragColor=vec4(c,1.);${oa}}`,{opt:{side:En,depthWrite:!1}}));n.frustumCulled=!1,n.renderOrder=-1,t.add(n);let r=new Le(new Gn(5200,5200).rotateX(-Math.PI/2),la("varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying vec3 wp;void main(){vec3 v=normalize(cameraPosition-wp);float dist=distance(cameraPosition,wp);float a=1./(1.+dist*.006);
     vec2 p=wp.xz*.055;float t=uTime*.35;vec2 g=vec2(ns(p*2.+t)-ns(p*2.+vec2(.6,0.)+t),ns(p*2.3-t)-ns(p*2.3+vec2(0.,.6)-t))*.5*smoothstep(900.,60.,dist)+vec2(ns(p*7.-t*2.)-.5,ns(p*7.+t*2.+9.)-.5)*.13*smoothstep(260.,30.,dist);
     vec3 n=normalize(vec3(g.x*a,1.,g.y*a));vec3 r=reflect(-v,n);r.y=abs(r.y);float f=.12+.88*pow(1.-max(dot(n,v),0.),4.);
     vec3 c=mix(vec3(.006,.045,.055),sky(r),f*.9);c+=cSun*pow(max(dot(r,uSun),0.),160.)*3.;
     float sh=min(abs(abs(wp.z)-140.),260.);float in_=step(abs(wp.x),600.);float col=h1(vec2(floor(wp.x/7.),1.));
     float sway=ns(vec2(wp.x*.35,wp.z*.22+uTime));float streak=smoothstep(.62,1.,col)*exp(-sh*.03)*sway*step(abs(wp.z),140.)*in_;
     c+=mix(vec3(1.,.55,.2),vec3(.3,.9,.8),step(.88,col))*streak*.75;
     gl_FragColor=vec4(haze(atk(c,wp),wp),1.);${oa}}`));r.position.y=-1.2,t.add(r);let s=la("varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying vec3 wp;void main(){vec2 q=vec2(wp.x+589.,abs(wp.z)-152.);vec2 m=mod(q,62.);vec2 cell=floor(q/62.);
     bvec2 rd=greaterThan(m,vec2(46.));float road=float(rd.x||rd.y)*step(0.,q.y);float aa=fwidth(wp.x)+fwidth(wp.z);
     vec3 c=mix(vec3(.10,.085,.075),vec3(.045,.085,.05),step(.72,h1(cell)));c*=.8+.4*ns(wp.xz*.6);
     vec3 as=vec3(.028,.03,.036)*(.85+.3*ns(wp.xz*.8));vec2 e=abs(m-54.);
     float dash=0.;if(rd.x&&!rd.y)dash=step(e.x,.22)*step(mod(wp.z,7.),3.6);if(rd.y&&!rd.x)dash=step(e.y,.22)*step(mod(wp.x,7.),3.6);
     as+=dash*.45*smoothstep(1.4,.2,aa);float kerb=(rd.x!=rd.y)?smoothstep(.5,0.,abs((rd.x?e.x:e.y)-7.3)):0.;as+=kerb*.12;
     c=mix(c,as,road);c=mix(c,vec3(.17,.14,.11),step(q.y,0.));
     vec2 l=vec2(rd.x?e.x-6.6:mod(wp.x,20.67)-10.3,rd.x?mod(wp.z,20.67)-10.3:e.y-6.6);float lamp=exp(-dot(l,l)*.035)*road;
     c+=vec3(1.,.6,.25)*lamp*.42;if(q.y<0.){vec2 k=vec2(mod(wp.x,18.)-9.,q.y+3.);c+=vec3(1.,.62,.28)*exp(-dot(k,k)*.05)*.5;}
     float sunl=max(dot(vec3(0,1,0),uSun),0.);c*=1.+sunl*2.;gl_FragColor=vec4(haze(atk(c,wp),wp),1.);${oa}}`);for(let _ of[-1,1]){let w=new Le(new In(fi.x*2,6,fi.z1-fi.z0),s);w.position.set(0,-3,_*(fi.z0+fi.z1)/2),t.add(w)}let a=[],o=[],c=[],l=[],h=[],u=new Set(ha.map(_=>_.x+","+_.z)),d=(_,w,L,R,U,F,H,J)=>{Ln.inst.push(o.length),Ln.h=Math.max(Ln.h,U+F),o.push([_,U,w,L,F,R,H,J])},p=(_,w,L,R)=>{Ln={x:_,z:w,w:L,d:R,h:0,inst:[],sol:[],roof:[],ads:[],tip:-1,hurt:0,down:0,state:"up",t:0},a.push(Ln)},g=(_,w,L,R,U)=>{Kt()<.75&&(Ln.roof.push(c.length),c.push(tt(L*.3,2.6,R*.3,_+Ft(-.2,.2)*L,U+1.3,w+Ft(-.2,.2)*R,"#4b4a4c"))),Kt()<.5&&(Ln.roof.push(c.length),c.push(Fc(1.3,1.3,2.4,_+Ft(-.35,.35)*L,U+1.2,w+Ft(-.35,.35)*R,"#20262b")))};for(let _ of[-1,1])for(let w=0;w<7;w++)for(let L=0;L<19;L++){let R=Pr(L),U=hs(_,w);if(u.has(R+","+U))continue;let F=_>0?Math.exp(-((R-60)**2/42e3+(U-270)**2/17e3)):.34*Math.exp(-((R-60)**2/9e4+(U+300)**2/4e4));if(!(Kt()<.07))if(F>.3&&Kt()<.62){let H=40+F*118*Ft(.6,1.12),J=Ft(25,37),ve=Ft(25,37),de=Kt(),Te=Kt();if(p(R,U,J,ve),Kt()<.5){let Ae=H*Ft(.45,.7);d(R,U,J,ve,0,Ae,de,Te),d(R,U,J*.72,ve*.72,Ae,H-Ae,de,Te),Jt(R,U,J,ve,Ae),Jt(R,U,J*.72,ve*.72,H),g(R,U,J*.7,ve*.7,H)}else d(R,U,J,ve,0,H,de,Te),Jt(R,U,J,ve,H),g(R,U,J,ve,H),d(R,U,J+3,ve+3,0,7,de,.99),Jt(R,U,J+3,ve+3,7);H>95&&(Ln.roof.push(c.length),Ln.tip=l.length/3,c.push(Fc(.25,.6,20,R,H+10,U,"#8a8f92")),l.push(R,H+20.5,U)),H>60&&h.push({x:R,z:U,w:J,d:ve,h:H,k:Ln})}else for(let H of[-11.7,11.7])for(let J of[-11.7,11.7]){if(Kt()<.06)continue;let ve=Ft(15,21),de=Ft(15,21),Te=9+Kt()*17+F*62*Kt(),Ae=Kt();p(R+H,U+J,ve,de),d(R+H,U+J,ve,de,0,Te,Ae,Kt()),Jt(R+H,U+J,ve,de,Te),g(R+H,U+J,ve,de,Te)}}Ln=null;let v=Bc.clone().translate(0,.5,0),f=new zn(v,la("attribute vec2 aS,aD;varying vec3 wp,vN,vL;flat varying vec2 vS,vD;varying float vH;void main(){vS=aS;vD=aD;vN=normal;vec4 w=instanceMatrix*vec4(position,1.);wp=w.xyz;vL=vec3(position.x*length(instanceMatrix[0].xyz),w.y,position.z*length(instanceMatrix[2].xyz));vH=position.y;gl_Position=projectionMatrix*viewMatrix*w;}",`varying vec3 wp,vN,vL;flat varying vec2 vS,vD;varying float vH;
     vec3 pal(float s){vec3 a=vec3(.40,.35,.30),b=vec3(.13,.24,.29),c=vec3(.60,.57,.52),d=vec3(.34,.15,.10),e=vec3(.10,.26,.25);return s<.25?a:s<.5?b:s<.7?c:s<.84?d:e;}
     void main(){vec3 n=normalize(vN);vec3 base=pal(vS.x);float glass=step(vS.y,.5);if(glass>.5)base=mix(base,vec3(.05,.15,.18),.72);
     vec3 v=normalize(wp-cameraPosition);float dif=max(dot(n,normalize(vec3(uSun.x,.38,uSun.z))),0.);
     vec3 c=base*(cUp*.55+cMid*.16+vec3(.03))*(.45+.55*smoothstep(-4.,42.,wp.y))+base*cHor*dif*1.35;
     if(n.y>.5){c*=.62;}
     else{float u=abs(n.x)>.5?vL.z:vL.x;vec2 sz=vS.y<.5?vec2(2.2,3.5):vS.y<.78?vec2(3.1,3.5):vec2(4.6,3.7);if(vS.y>.985)sz=vec2(5.2,7.);vec2 q=vec2(u,wp.y+vD.x)/sz;vec2 id=floor(q),f=fract(q);
      vec2 w=fwidth(q);vec2 lo=glass>.5?vec2(.07,.12):vec2(.2,.24),hi=glass>.5?vec2(.93,.86):vec2(.8,.8);
      vec2 mm=smoothstep(lo-w,lo+w,f)*(1.-smoothstep(hi-w,hi+w,f));float far=smoothstep(.35,1.1,max(w.x,w.y));float win=mix(mm.x*mm.y,(hi.x-lo.x)*(hi.y-lo.y),far);
      float side=floor(n.x*3.+n.z*7.+.5);float r=h1(id+floor(vS.x*911.)+side);float lit=mix(step(mix(.56,.86,fract(vS.x*7.3)),r),.26,far*.85);
      vec3 lc=mix(vec3(1.,.42,.10),vec3(1.,.70,.34),h1(id*1.7+vS.x));lc=mix(lc,vec3(.45,.95,.95),step(.9,h1(id+vS.y*77.)));
      float d=distance(wp.xz,uAtk.xz),inf=smoothstep(uAtk.w,uAtk.w-9.,d);float fl=step(.45,h1(id+floor(uTime*5.+r*9.)));lc=mix(lc,vec3(1.7,.1,.17)*(.35+fl),inf);lit=max(lit,inf*fl*.8);
      vec3 rf=sky(reflect(v,n));vec3 dark=mix(vec3(.012,.02,.025),rf*.8,glass>.5?.6+.4*pow(1.-abs(dot(v,n)),3.):.2);
      c=mix(c,mix(dark,lc*(.35+.95*h1(id*3.1+vS.x)),lit),win);c+=vec3(1.,.6,.3)*exp(-wp.y*.16)*.16;
      if(vD.y>.001){float k=ns(vec2(u,wp.y+vD.x)*.33+vS.x*40.);c*=1.-vD.y*.6*step(.52,k);c+=vec3(1.5,.42,.08)*smoothstep(.045,0.,abs(k-.52))*vD.y;}}
     gl_FragColor=vec4(haze(atk(c,wp),wp),1.);${oa}}`),o.length),y=new Float32Array(o.length*2);o.forEach((_,w)=>{f.setMatrixAt(w,pi(_[0],_[1],_[2],_[3],_[4],_[5])),y.set([_[6],_[7]],w*2)}),v.setAttribute("aS",new tr(y,2)),f.frustumCulled=!1,t.add(f);let x=new tr(new Float32Array(o.length*2),2);x.setUsage(qu),v.setAttribute("aD",x);let b=((_={})=>la(`attribute vec3 color;varying vec3 wp,vN,vC;void main(){vC=color;mat4 m=modelMatrix;
     #ifdef USE_INSTANCING
     m=m*instanceMatrix;
     #endif
     vN=normalize(mat3(m)*normal);vec4 w=m*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,`varying vec3 wp,vN,vC;void main(){vec3 n=normalize(vN);float p=max(max(vC.r,vC.g),vC.b);vec3 c;if(p>1.05)c=vC;else{float d=max(dot(n,normalize(vec3(uSun.x,.4,uSun.z))),0.);c=vC*(cUp*.75+cMid*.25+vec3(.05))*(.65+.35*n.y)+vC*cHor*d*1.1;}
     gl_FragColor=vec4(haze(atk(c,wp),wp),1.);${oa}}`,{opt:{side:Xt,..._}}))(),M=[],E=0;for(let _ of c)M.push([E,_.attributes.position.count]),E+=_.attributes.position.count;let D=new Le(jt(c),b),z=D.geometry.attributes.position,N=z.array.slice();D.frustumCulled=!1,t.add(D),Jv(t,b),Kv(t,b,l);let V=new ct;V.setAttribute("position",new De(l,3)),t.add(new nr(V,la("void main(){vec4 p=viewMatrix*vec4(position,1.);gl_PointSize=clamp(900./-p.z,2.,14.);gl_Position=projectionMatrix*p;}",`void main(){float d=length(gl_PointCoord-.5);float b=.35+.65*step(.5,fract(uTime*.6));gl_FragColor=vec4(vec3(2.4,.25,.2)*b,smoothstep(.5,.1,d));${oa}}`,{opt:{transparent:!0,depthWrite:!1}})));let W=[Fc(.22,.42,9,0,4.5,0,"#5a4433",1,6)];for(let _=0;_<8;_++){let w=_/8*6.283,L=new Gn(1.1,5,1,4),R=L.attributes.position;for(let U=0;U<R.count;U++){let F=(R.getY(U)+2.5)/5;R.setXYZ(U,R.getX(U)*(1-F*.85),9+1.1*Math.sin(F*2.4)-F*F*2.6,F*4.6)}L.rotateY(w),L.computeVertexNormals(),W.push(Ze(L,_%2?"#4c9a55":"#69b85f"))}let G=[];for(let _ of[-1,1])for(let w=-590;w<595;w+=e?24:13)G.push(pi(w+Ft(-3,3),0,_*(144+Ft(0,4)),1,Ft(.8,1.35),1,0,Kt()*6,0));let re=new zn(jt(W),b,G.length);G.forEach((_,w)=>re.setMatrixAt(w,_)),re.frustumCulled=!1,t.add(re);let q=[[["Think before","you click"],"#19c37d","#06130f"],[["Update your apps","today"],"#ffc53d","#06130f"],[["QuizPadi","quizpadi.com"],"#06130f","#ffffff"],[["Never share","your code"],"#ff6b57","#ffffff"],[["Two-step sign-in:","turn it on"],"#ffffff","#0a3d2c"],[["Back up","your files"],"#0d6e63","#ffffff"]],Y=[];h.sort((_,w)=>_.z-w.z).slice(0,12).forEach((_,w)=>{let[L,R,U]=q[w%q.length],F=new Le(new Gn(24,12),om(md(L,R,U))),H=_.z-_.d/2-.6;F.position.set(_.x,Math.max(20,_.h*.72),H),F.rotation.y=Math.PI,t.add(F),_.k.ads.push([F,F.position.y]),Y.push(F)});let ee=(_,w,L,R)=>{let U=Y[_%Y.length];U&&(U.material.map?.dispose(),U.material.map=md(w,L,R),U.material.needsUpdate=!0)},ge=new Fe,ce=V.attributes.position,Me=ce.array.slice();function te(_,w,L=0,R=0){let U=w*(_.h+9);for(let H of _.inst){let J=o[H];f.setMatrixAt(H,ge.copy(pi(_.x,-U,_.z,1,1,1,L*w,0,R*w)).multiply(pi(J[0]-_.x,J[1],J[2]-_.z,J[3],J[4],J[5]))),x.setXY(H,U,_.hurt)}f.instanceMatrix.needsUpdate=x.needsUpdate=!0;let F=w>.02;for(let H of _.roof)for(let J=M[H][0],ve=J+M[H][1];J<ve;J++)z.array[J*3+1]=N[J*3+1]-(F?U+40*Math.min(1,w*1.5):0);_.roof.length&&w!==_.f&&(z.needsUpdate=!0);for(let[H,J]of _.ads)H.position.y=J-U,H.visible=w<.9;_.tip>=0&&(ce.array[_.tip*3+1]=Me[_.tip*3+1]-U*1.2,ce.needsUpdate=!0),_.f=w}let le=jt([tt(2.5,1.9,6,0,1.55,0,"#f6b81a"),tt(2.56,.7,5.2,0,1.95,0,"#14181a"),tt(2.58,.16,6.02,0,1.25,0,"#111111"),tt(2.58,.16,6.02,0,.95,0,"#111111"),tt(2,.3,.1,0,.95,-3.05,"#fff1c9",3),tt(2.2,.25,.1,0,1,3.05,"#ff2a1a",2.4),tt(2.6,.7,1,0,.4,-1.9,"#0c0c0c"),tt(2.6,.7,1,0,.4,1.9,"#0c0c0c")]),ae=jt([tt(2.1,.8,4.6,0,.85,0,"#c9cdd0"),tt(1.8,.7,2.4,0,1.55,.2,"#14181a"),tt(1.8,.25,.1,0,.9,-2.35,"#fff1c9",3),tt(1.9,.22,.1,0,.95,2.35,"#ff2a1a",2.4)]),j=[],he=e?110:230;for(let _=0;_<he;_++){let w=_%5<2,L=Kt()<.5?1:-1,R=Ft(11,21);if(_%6===0)j.push({bus:w,ax:"z",c:41+L*3.4,a:-580,b:580,dir:L,v:R,p:Ft(-580,580),br:1});else if(Kt()<.5){let U=Kt()<.5?-1:1,F=Math.floor(Ft(0,18));j.push({bus:w,ax:"z",c:Pr(F)+31+L*3.4,a:U>0?150:-580,b:U>0?580:-150,dir:L,v:R,p:Ft(0,400)*U+U*160})}else{let U=Kt()<.5?-1:1,F=Math.floor(Ft(0,6));j.push({bus:w,ax:"x",c:U*(214+62*F)+L*3.4,a:-585,b:585,dir:L,v:R,p:Ft(-580,580)})}}let $=j.filter(_=>_.bus).length,xe=new zn(le,b,$),_e=new zn(ae,b,he-$);xe.frustumCulled=_e.frustumCulled=!1,t.add(xe,_e);let T=jt([Ze(new yt(1,10,6,0,6.283,1.57,1.57),"#7a3f22",pi(0,1,0,1.5,1.2,6)),tt(.15,2,.15,0,2,2,"#4b2b18"),Ze(new yt(.4,8,6),"#ffb84d",pi(0,3.1,2),3.2)]),S=Array.from({length:16},()=>({x:Ft(-560,560),z:Ft(-105,105),a:Kt()*6,v:Ft(1,3)})),B=new zn(T,b,S.length);B.frustumCulled=!1,t.add(B);let P=new Nt;return{root:t,dome:n,pm:b,blds:a,setB:te,setBoard:ee,solidCount:o.length,update(_,w){Qt.uTime.value+=_,n.position.copy(w.position);let L=0,R=0;for(let U of j){U.p+=U.v*U.dir*_,U.p>U.b&&(U.p=U.a),U.p<U.a&&(U.p=U.b);let F=U.br&&Math.abs(U.p)<176?14*Math.min(1,(176-Math.abs(U.p))/40):0;U.ax==="z"?(P.position.set(U.c,F,U.p),P.rotation.set(0,U.dir>0?Math.PI:0,0)):(P.position.set(U.p,0,U.c),P.rotation.set(0,U.dir>0?-Math.PI/2:Math.PI/2,0)),P.updateMatrix(),U.bus?xe.setMatrixAt(L++,P.matrix):_e.setMatrixAt(R++,P.matrix)}xe.instanceMatrix.needsUpdate=_e.instanceMatrix.needsUpdate=!0,S.forEach((U,F)=>{U.x+=Math.sin(U.a)*U.v*_,Math.abs(U.x)>580&&(U.a=-U.a),P.position.set(U.x,-1.1+Math.sin(Qt.uTime.value+F)*.15,U.z),P.rotation.set(0,Math.sin(U.a)>0?1.57:-1.57,Math.sin(Qt.uTime.value*.8+F)*.05),P.updateMatrix(),B.setMatrixAt(F,P.matrix)}),B.instanceMatrix.needsUpdate=!0}}}function Kv(i,e,t){let n=[];n.push(tt(17,1.6,272,41,13,0,"#6d6a66"),tt(.5,1.1,272,41-8.3,14.3,0,"#c9b89f"),tt(.5,1.1,272,41+8.3,14.3,0,"#c9b89f"));for(let o of[-1,1]){n.push(Ze(Bc,"#6d6a66",pi(41,6.3,o*155.5,17,1.6,42,o*.335)));for(let l=40;l<140;l+=30)n.push(tt(11,14,3,41,5,o*(l+18),"#59564f"));let c=o*58;for(let l of[-1,1])n.push(Ze(Bc,"#e9e2d6",pi(41+l*5,44,c,2.2,92,3,0,0,l*.095)));n.push(tt(19,2.4,3.4,41,24,c,"#e9e2d6"),tt(3.4,10,3.4,41,92,c,"#19c37d",1.6)),t.push(41,99,c)}for(let o=-130;o<=130;o+=13)for(let c of[-1,1])n.push(tt(.2,5,.2,41+c*7.6,16,o,"#8a8f92"),tt(1.1,.3,.5,41+c*7.2,18.5,o,"#ffc27a",3));i.add(new Le(jt(n),e)),Jt(41,0,17,300,14.6);for(let o of[-1,1])Jt(41,o*58,12,5,98);let s=[];for(let o of[-1,1])for(let c of[-1,1])for(let l=1;l<=11;l++)for(let h of[-1,1]){let u=o*58+h*l*5.6;s.push(41+c*1.2,91-l*1.6,o*58,41+c*8,14,u)}let a=new ct;a.setAttribute("position",new De(s,3)),i.add(new za(a,new Hs({color:"#ffe2bd",transparent:!0,opacity:.55})))}function Jv(i,e){let t=Object.fromEntries(ha.map(l=>[l.id,l])),n=[],r=(l,h)=>h((...u)=>n.push(tt(u[0],u[1],u[2],l.x+u[3],u[4],l.z+u[5],u[6],u[7],u[8])),(u,d,p,g,v,f,y,x,m)=>n.push(Fc(u,d,p,l.x+g,v,l.z+f,y,x,m))),s=(l,h,u,d,p,g,v,f,y,x=0)=>{let m=new Le(new Gn(u,d),om(md(h,f,y,1024,Math.round(1024*d/u))));m.position.set(l.x+p,g,l.z+v),m.rotation.y=x,i.add(m)},a=(l,h,u,d,p,g,v,f)=>[[0,1,0],[0,-1,Math.PI],[1,0,Math.PI/2],[-1,0,-Math.PI/2]].forEach(([y,x,m])=>s(l,h,u,d,y*g,p,x*g,v,f,m)),o=t.phishing;r(o,(l,h)=>{l(44,10,44,0,5,0,"#d8c7a4");for(let u=0;u<5;u++){let d=32-u*4,p=30;l(d,p,d,0,10+u*30+15,0,u%2?"#0f4b42":"#0c3b35");for(let g of[-1,1])for(let v of[-1,-.33,.33,1])l(.9,p,.5,v*d*.46,25+u*30,g*d/2,"#ffcf6b",1.5),l(.5,p,.9,g*d/2,25+u*30,v*d*.46,"#ffcf6b",1.5);Jt(o.x,o.z,d+1,d+1,40+u*30)}h(0,9,14,0,167,0,"#ffcf6b",1.4,4)}),Jt(o.x,o.z,44,44,10),a(o,["Lagoon Bank"],26,6,32,17,"#06130f","#ffcf6b"),o=t.ransomware,r(o,l=>{l(44,22,18,0,11,-10,"#e9efec"),l(18,44,18,0,22,8,"#f6f7f4"),l(44,1.2,18.4,0,14,-10,"#19c37d",1.3);for(let h=6;h<42;h+=5)l(18.3,2,18.3,0,h,8,"#ffe0a8",1.25);for(let h=-20;h<=20;h+=5)l(2.6,2.6,18.3,h,8,-10,"#ffe0a8",1.25);for(let h of[-1,1])l(3,10,.5,0,49,8+h*5,"#19c37d",2),l(10,3,.5,0,49,8+h*5,"#19c37d",2)}),Jt(o.x,o.z-10,44,18,22),Jt(o.x,o.z+8,18,18,44),s(o,["Harbour Hospital"],34,5,0,19,-19.6,"#0a3d2c","#ffffff",Math.PI),s(o,["Harbour Hospital"],17,3.4,0,41,17.4,"#0a3d2c","#ffffff"),o=t.ddos,r(o,(l,h)=>{l(36,12,36,0,6,0,"#cfc7ba"),l(36.4,2,36.4,0,8,0,"#bff5e6",1.3);for(let u=0;u<9;u++){let d=12+u*12,p=7-u*.62;for(let g of[-1,1])for(let v of[-1,1])l(1,12.4,1,g*p,d+6,v*p,u%2?"#f4f1ea":"#ff5a43");l(p*2,.6,.6,0,d+12,p,"#e8e3da"),l(p*2,.6,.6,0,d+12,-p,"#e8e3da"),l(.6,.6,p*2,p,d+12,0,"#e8e3da"),l(.6,.6,p*2,-p,d+12,0,"#e8e3da")}h(6,6,3,0,98,0,"#f4f1ea",1,16),h(6.2,6.2,.7,0,98,0,"#5ff0d0",2,16)}),Jt(o.x,o.z,36,36,12),Jt(o.x,o.z,11,11,121),a(o,["Skyline Telecoms"],28,4.6,14.6,17,"#0d6e63","#ffffff");for(let[l,h]of[[70,.6],[84,2.6],[58,4.4]]){let u=new Le(Ze(new yt(4.4,16,8,0,6.283,0,1.1),"#f2efe8",pi(0,0,0,1,.6,1,Math.PI/2*1.02)),e);u.position.set(o.x+Math.sin(h)*6,l,o.z+Math.cos(h)*6),u.rotation.y=h+Math.PI,i.add(u)}o=t.passwords,r(o,l=>{l(44,13,12,0,6.5,-15,"#f2b84b"),l(12,13,30,-16,6.5,6,"#e8a63a"),l(46,1.4,14,0,13.6,-15,"#8a3324"),l(14,1.4,32,-16,13.6,6,"#8a3324");for(let h=-19;h<=19;h+=5.4)for(let u of[4,9.5])l(3,2.4,12.4,h,u,-15,"#fff0c4",1.3);for(let h=-3;h<=18;h+=5.2)for(let u of[4,9.5])l(12.4,2.4,3,-16,u,h,"#fff0c4",1.3);l(24,.3,26,8,.3,6,"#3f8248"),l(9,21,9,8,10.5,-15,"#f7d48a"),l(.3,14,.3,8,27,-15,"#ffffff")}),Jt(o.x,o.z-15,46,14,14),Jt(o.x-16,o.z+6,14,32,14),Jt(o.x+8,o.z-15,9,9,21),s(o,["Bright Star School"],24,3.8,8,18,-8.5-1.8,"#0a3d2c","#ffffff"),s(o,["Bright Star School"],30,4,0,11,-21.7,"#0a3d2c","#ffffff",Math.PI),o=t.cloud,r(o,(l,h)=>{for(let u of[-12,12]){l(20,20,42,u,10,0,"#26343a");for(let d=3;d<19;d+=2.6)l(20.4,.5,42.4,u,d,0,d%2>1?"#5ff0d0":"#19c37d",1.7);for(let d=-15;d<=15;d+=10)h(3,3,3,u,21.5,d,"#aab2b3",1,14),h(2.4,2.4,.3,u,23.1,d,"#0d1416",1,14)}l(8,26,10,0,13,-14,"#e6e3dc")}),Jt(o.x,o.z,44,42,23),Jt(o.x,o.z-14,8,10,26),s(o,["City Data Centre"],30,5,0,14,-21.8,"#06130f","#5ff0d0",Math.PI),s(o,["City Data Centre"],30,5,0,14,21.8,"#06130f","#5ff0d0"),o=t.wifi;let c=["#ff6b57","#ffc53d","#19c37d","#f4f1ea","#1f8fa6","#e5518d"];r(o,(l,h)=>{for(let u=0;u<7;u++)for(let d=0;d<7;d++){let p=-20+u*6.7,g=-20+d*6.7;if(u===3)continue;let v=3.4+(u*7+d*3)%4*.35;h(.2,3.5,1.5,p,v+.7,g,c[(u*5+d*2)%6],1,8),l(.16,v,.16,p,v/2,g,"#e8e3da"),l(2.6,1.1,1.8,p,.6,g,c[(u+d*3)%6]),(u+d)%2&&l(.5,.5,.5,p+1.4,v,g,"#ffc27a",3.2)}for(let u of[-1,1])l(1,15,1,u*11,7.5,-23,"#8a3324");l(1.2,18,1.2,0,9,0,"#4b4a4c")}),Jt(o.x,o.z,46,46,5),s(o,["Sunrise Market"],24,6,0,13,-23.4,"#ff6b57","#ffffff",Math.PI),s(o,["Sunrise Market"],24,6,0,13,-22.6,"#ff6b57","#ffffff"),i.add(new Le(jt(n),e))}var Je=(i,e)=>i+Math.random()*(e-i),qn=i=>i[Math.floor(Math.random()*i.length)],Dr=(i,e,t)=>Math.min(t,Math.max(e,i)),dn=(i,e,t,n=0,r=0,s=0,a=1,o=1,c=1)=>new Fe().compose(new A(i,e,t),new rn().setFromEuler(new un(n,r,s)),new A(a,o,c)),Qv=["Tunde","Amaka","Musa","Bisi","Chidi","Zainab","Emeka","Halima","Kemi","Ibrahim","Ngozi","Sade","Femi","Ada","Yusuf","Bola","Efe","Simi","Uche","Ronke"],ey=["Padi! My children love you.","I turned on two-step sign-in today.","Those red bots are everywhere. Be careful!","I updated my phone this morning.","Someone called for my code. I said no!","Did you see that building fall? Wow.","My password is long now. I will not tell you.","I back up my photos every week.","Can you teach me to fly?","I lock my laptop when I stand up.","Free Wi-Fi with no name I know? No, thank you.","You walk too? I thought you only fly."],ty=["#6b4128","#7d4e30","#8f5c3a","#54321f","#a26d47"],cm=["#ff6b57","#ffc53d","#19c37d","#f4f1ea","#1f8fa6","#e5518d","#5b6ee0","#f08a2e","#2d4fb0","#9a4fd0"],ny=["#1f2a44","#3a2f2a","#26343a","#4a3a6a","#ece4d4"];function hm({scene:i,city:e,fx:t,sfx:n,small:r,shoot:s,onKill:a,onSmash:o}){let c=new Nt,l=new Pe,h=new A,u=r?180:420,d=Array.from({length:u},()=>({l:0})),p=new zn(new In(1,1,1),new Vn({roughness:.9}),u),g=0;p.frustumCulled=!1,i.add(p),c.scale.setScalar(0),c.updateMatrix();for(let O=0;O<u;O++)p.setMatrixAt(O,c.matrix),p.setColorAt(O,l.set("#8a6a52"));function v(O,oe,Z,se,ne,Q,we,be,k=14){let Ne=g;g=(g+1)%u,Object.assign(d[Ne],{x:O,y:oe,z:Z,vx:se,vy:ne,vz:Q,s:we,sy:we*Je(.4,.9),sz:we*Je(.6,1.2),a:Je(0,6),b:Je(0,6),w:Je(-7,7),l:k,rest:!1}),p.setColorAt(Ne,l.set(be)),p.instanceColor.needsUpdate=!0}let f=r?90:190,y=new Float32Array(f*3),x=new Float32Array(f*2),m=Array.from({length:f},()=>({l:0})),b=new ct,M=0;b.setAttribute("position",new Et(y,3)),b.setAttribute("d",new Et(x,2));let E=new nr(b,new vt({transparent:!0,depthWrite:!1,vertexShader:"attribute vec2 d;varying float a;void main(){a=d.x;vec4 p=viewMatrix*vec4(position,1.);gl_PointSize=a<=0.?0.:min(420.,d.y*620./-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:`varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(.30,.19,.15),vec3(.72,.47,.34),1.-gl_PointCoord.y),smoothstep(.5,.08,r)*a*.5);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));E.frustumCulled=!1,i.add(E);let D=(O,oe,Z,se,ne=0,Q=3,we=0,be=2.6)=>{let k=m[M];y.set([O,oe,Z],M*3),Object.assign(k,{l:be,m:be,s:se,vx:ne,vy:Q,vz:we}),M=(M+1)%f},z=new Set,N=["#8c7a68","#5f6f74","#a89a88","#7a4433","#4f6a66"];function V(O,oe,Z){if(!O||O.state!=="up")return!1;if(O.max||=Dr(3+O.h*O.w/230,4,14),O.dmg=(O.dmg||0)+oe,O.hurt=Math.min(1,O.dmg/O.max),e.setB(O,0),Z){for(let se=0;se<3;se++)v(Z.x,Z.y,Z.z,Je(-14,14),Je(2,16),Je(-14,14),Je(.4,1.1),qn(N),5);D(Z.x,Z.y,Z.z,5,0,2,0,1)}return O.dmg<O.max?!1:(O.state="fall",O.t=0,O.ax=Je(-.2,.2),O.az=Je(-.2,.2),O.c=qn(N),O.sol.forEach(se=>se.off=!0),z.add(O),n.play("crash"),L(O.x,O.z,75),o(O),!0)}let W=(O,oe)=>e.blds.filter(Z=>Z.state==="up"&&O.y<Z.h+oe&&Math.abs(O.x-Z.x)<Z.w/2+oe&&Math.abs(O.z-Z.z)<Z.d/2+oe);function G(O,oe){for(let Z of z)if(Z.t+=O,Z.state==="fall"){let se=.9+Z.h/75,ne=Math.min(1,(Z.t/se)**1.7);e.setB(Z,ne,Z.ax,Z.az);let Q=Math.max(2,Z.h*(1-ne)),we=()=>Math.random()<.5?[Je(-.5,.5)*Z.w,qn([-.5,.5])*Z.d]:[qn([-.5,.5])*Z.w,Je(-.5,.5)*Z.d],be=Math.min(5,O*(30+Z.w*Z.h*.035));for(let k=0;k<be;k++)if(Math.random()<be-k){let[Ne,pt]=we();v(Z.x+Ne,Je(1,Q),Z.z+pt,Ne*Je(.3,1),Je(0,15),pt*Je(.3,1),Je(1,3.4),Math.random()<.2?"#c9d6d8":Z.c,Je(9,24))}for(let k=0;k<2;k++){let[Ne,pt]=we();D(Z.x+Ne*1.1,Je(1,Math.min(14,Q)),Z.z+pt*1.1,Je(13,24),Ne*.9,Je(2,7),pt*.9,Je(2,3.6))}ne>=1&&(Z.state="gone",Z.t=0)}else if(Z.state==="gone")Z.t>40&&(Math.abs(oe.x-Z.x)>Z.w/2+12||Math.abs(oe.z-Z.z)>Z.d/2+12)&&(Z.state="rise",Z.t=0,Z.hurt=Z.dmg=0,t.ring(h.set(Z.x,1,Z.z),"#19c37d",Math.max(Z.w,Z.d),!0));else{let se=Math.max(0,1-Z.t/2.4);e.setB(Z,se*se),Math.random()<.5&&t.spark(Z.x+Je(-.5,.5)*Z.w,Je(0,4),Z.z+qn([-.52,.52])*Z.d,0,Je(6,16),0,"#3dffb0",.8,1),Math.abs(oe.x-Z.x)<Z.w/2+3&&Math.abs(oe.z-Z.z)<Z.d/2+3&&oe.y<Z.h?(Z.state="gone",Z.t=20,Z.hurt=Z.dmg=0,e.setB(Z,1)):se||(Z.state="up",Z.sol.forEach(Q=>Q.off=!1),z.delete(Z))}}function re(){for(let O of z)O.state="up",O.hurt=O.dmg=0,O.sol.forEach(oe=>oe.off=!1),e.setB(O,0);z.clear();for(let O of e.blds)O.dmg&&(O.hurt=O.dmg=0,e.setB(O,0))}let q=r?34:64,Y=(O,oe=12,Z=9)=>new yt(O,oe,Z),ee=(O,oe)=>new Ri(O,oe,3,9),ge=new Vn({vertexColors:!0,roughness:.8}),ce=O=>{let oe=new zn(O,ge,q);oe.frustumCulled=!1,i.add(oe);for(let Z=0;Z<q;Z++)oe.setColorAt(Z,l.set("#fff"));return oe},Me=ce(jt([Ze(Y(.37),"#ffffff",dn(0,2.5,0)),Ze(Y(.385),"#1a1210",dn(0,2.6,.07,0,0,0,1,.86,.98)),...[-1,1].map(O=>Ze(Y(.052,6,5),"#0b0806",dn(O*.14,2.52,-.355))),Ze(new qt(.12,.14,.3,8),"#e8e8e8",dn(0,2.12,0))])),te=ce(jt([Ze(ee(.36,.62),"#ffffff",dn(0,1.48,0,0,0,0,1.12,1,.78)),Ze(new qt(.36,.47,.55,10),"#e2e2e2",dn(0,1.02,0,0,0,0,1,1,.8))])),le=()=>ce(jt([Ze(ee(.15,.62),"#ffffff",dn(0,-.42,0)),tt(.26,.16,.46,0,-.9,-.07,"#15110f")])),ae=()=>ce(jt([Ze(ee(.115,.5),"#ffffff",dn(0,-.32,0))])),j=le(),he=le(),$=ae(),xe=ae(),_e=ce(jt([Ze(new Ut(.3,.16,8,14),"#ffffff",dn(0,2.78,.04,1.3)),Ze(Y(.27,9,7),"#d8d8d8",dn(.12,2.95,.1))])),T=new gt({color:"#ffc53d",fog:!1});T.color.multiplyScalar(1.5);let S=new zn(jt([Ze(new Ut(.42,.13,8,16,4.1),"#fff",dn(0,1.05,0,0,0,-1.05)),Ze(new qt(.13,.13,.5,8),"#fff",dn(.02,.42,0)),Ze(Y(.17),"#fff",dn(0,-.1,0))]),T,q);S.frustumCulled=!1,i.add(S);let B=Array.from({length:q},(O,oe)=>({i:oe,x:1e4,z:0,name:Qv[oe%20],v:Je(2.2,3.4),ph:Je(0,6),gele:Math.random()<.38,ask:!1,flee:0,say:0}));B.forEach(O=>{Me.setColorAt(O.i,l.set(qn(ty))),te.setColorAt(O.i,l.set(O.c=qn(cm)));for(let Z of[$,xe])Z.setColorAt(O.i,l.set(O.c).multiplyScalar(.86));let oe=qn(ny);j.setColorAt(O.i,l.set(oe)),he.setColorAt(O.i,l.set(oe)),_e.setColorAt(O.i,l.set(qn(cm)))});let P=23.7,_=2*P;function w(O,oe){let Z=oe.z>=0?1:-1,se=r?1.4:2,ne=Dr(Math.round((oe.x+558)/62+Je(-se,se)),0,18),Q=Dr(Math.round((Math.abs(oe.z)-183)/62+Je(-se,se)),0,6);O.cx=-558+62*ne,O.cz=Z*(183+62*Q),O.p=Je(0,4*_),O.d=qn([-1,1]),O.flee=0,O.say=0,O.done=!1,O.topic=O.q=null,O.adv=Math.random()<.55,O.ask=R&&B.filter(we=>we!==O&&we.ask).length<9}function L(O,oe,Z){for(let se of B)Math.hypot(se.x-O,se.z-oe)<Z&&(se.flee=Je(3,6),Math.random()<.5&&(se.d*=-1))}let R=!1,U=!1,F=!1,H=0;function J(O,oe,Z){H-=O;let se=(ne,Q,we,be,k,Ne,pt,mt=0)=>{c.position.set(we,be,k),c.rotation.set(Ne,pt,mt,"YXZ"),c.updateMatrix(),ne.setMatrixAt(Q,c.matrix)};c.scale.setScalar(1);for(let ne of B){(ne.x>9e3||Math.hypot(ne.x-oe.x,ne.z-oe.z)>(r?150:200))&&w(ne,oe);let Q=Math.hypot(ne.x-oe.x,ne.z-oe.z),we=Q<11&&oe.y<9&&ne.flee<=0;ne.flee-=O,ne.say-=O,H<=0&&Re.some(vr=>Math.abs(vr.g.position.x-ne.x)+Math.abs(vr.g.position.z-ne.z)<20)&&(ne.flee=Math.max(ne.flee,2));let be=we||ne.ask&&ne.flee<=0?0:ne.v*(ne.flee>0?3.1:1);ne.p=(ne.p+be*ne.d*O+4*_)%(4*_);let k=Math.floor(ne.p/_),Ne=ne.p-k*_-P,[pt,mt,Cn]=[[Ne,-P,-Math.PI/2],[P,Ne,Math.PI],[-Ne,P,Math.PI/2],[-P,-Ne,0]][k];ne.x=ne.cx+pt,ne.z=ne.cz+mt;let wn=ne.d>0?Cn:Cn+Math.PI;be===0&&(wn=Q<40?Math.atan2(ne.x-oe.x,ne.z-oe.z):Cn),ne.r=ne.r===void 0?wn:ne.r+Math.atan2(Math.sin(wn-ne.r),Math.cos(wn-ne.r))*Math.min(1,O*8),ne.ph+=O*be*2.6;let mn=be?Math.sin(ne.ph)*.75:0,Vi=Math.abs(mn)*.1+(ne.say>0?Math.abs(Math.sin(Z*9))*.12:0),Wi=Math.cos(ne.r),Zn=Math.sin(ne.r),Sn=ne.i,ln=(vr,va,Lo,xs,ko=0)=>se(vr,Sn,ne.x+va*Wi,Vi+Lo,ne.z-va*Zn,xs,ne.r,ko);ln(Me,0,0,0),ln(te,0,0,0),ln(j,-.19,.98,mn),ln(he,.19,.98,-mn);let xi=we||ne.ask&&Q<60;ln($,-.46,1.86,ne.flee>0?2.8+mn*.3:-mn,-.12),ln(xe,.46,1.86,ne.flee>0?2.8-mn*.3:xi?0:mn,xi&&ne.flee<=0?2.6+Math.sin(Z*9+Sn)*.35:.12),ne.gele?ln(_e,0,0,0):se(_e,Sn,0,-99,0,0,0),ne.ask?(c.scale.setScalar(Dr(Q/45,1,3)),se(S,Sn,ne.x,3.8+Math.sin(Z*3+Sn)*.2,ne.z,0,Math.atan2(oe.x-ne.x,oe.z-ne.z)),c.scale.setScalar(1)):se(S,Sn,0,-99,0,0,0)}for(let ne of[Me,te,j,he,$,xe,_e,S])ne.instanceMatrix.needsUpdate=!0}function ve(O){let oe=null,Z=11;if(O.y>12)return null;for(let se of B){if(se.flee>0)continue;let ne=Math.hypot(se.x-O.x,se.z-O.z)-(se.ask?3:0);ne<Z&&(Z=ne,oe=se)}return oe}let de=O=>{let oe=O?"#4a2a08":"#3b0d1c",Z=O?"#ffb02e":"#ff2f4f",se=[tt(2.6,2.2,1.9,0,3.7,0,oe),tt(2.9,.5,2.1,0,4.7,0,"#180a10"),tt(1.7,1.25,1.5,0,5.6,0,"#240811"),tt(1.35,.3,.12,0,5.7,-.8,Z,3.2),tt(.1,1.1,.1,.5,6.7,.2,"#888888"),Ze(new yt(.17,8,6),Z,dn(.5,7.3,.2),3),tt(1,.16,.1,0,4.1,-1,Z,2.4),tt(1,.16,.1,0,3.7,-1,Z,2.4),tt(1.5,.5,1.1,0,2.45,0,"#180a10")];for(let ne of[-1,1])se.push(tt(.75,1,1,ne*1.75,4.2,0,oe),Ze(new qt(.34,.42,2.3,10),"#5a5358",dn(ne*1.75,3.5,-.9,Math.PI/2)),Ze(new qt(.24,.24,.1,10),Z,dn(ne*1.75,3.5,-2.08,Math.PI/2),3));if(O)for(let ne of[-1,1])se.push(Ze(new hi(.35,1.5,8),Z,dn(ne*.9,6.6,0,0,0,-ne*.4),1.4));return jt(se)},Te=jt([tt(.7,1.3,.8,0,-.6,0,"#5a5358"),tt(.85,1.2,.95,0,-1.65,0,"#240811"),tt(1,.35,1.5,0,-2.25,-.15,"#180a10")]),Ae={},Re=[],$e=2;function rt(O,oe){let Z=O.z>=0?1:-1,se,ne,Q=0;do se=Dr(Math.round((O.x+527)/62+Je(-2.4,2.4)),0,17)*62-527,ne=Z*(214+62*Dr(Math.round((Math.abs(O.z)-214)/62+Je(-2.4,2.4)),0,5));while(Math.hypot(se-O.x,ne-O.z)<55&&++Q<12);let we=new wt,be=new Le(Ae[+oe]||=de(oe),e.pm),k=[-1,1].map(Ne=>{let pt=new Le(Te,e.pm);return pt.position.set(Ne*.7,2.4,0),pt});we.add(be,...k),we.position.set(se,0,ne),we.scale.setScalar(.01),i.add(we),Re.push({g:we,b:be,l:k,heavy:oe,hp:oe?18:5,max:oe?18:5,s:oe?1.75:1,t:Je(1.5,3),ph:0,in:0,orb:qn([-1,1]),kick:0,mid:new A(se,4,ne),vx:0,vz:0,r:0}),t.ring(h.set(se,.5,ne),"#ff3552",oe?16:9,!0)}function ht(O,oe,Z){if(!Re.includes(O)||(O.hp-=O.ice>0?oe*2:oe,O.kick=1,Z&&t.burst(Z,"#ffb08a",9,13,.7),n.play("hit"),O.hp>0))return!1;let se=O.mid;t.burst(se,"#ff3552",50,26,1.2),t.burst(se,"#ffc53d",26,18,1),t.ring(se,"#ff6b57",O.heavy?26:12);for(let ne=0;ne<(O.heavy?16:8);ne++)v(se.x,se.y,se.z,Je(-16,16),Je(6,22),Je(-16,16),Je(.4,1.1)*O.s,qn(["#3b0d1c","#5a5358","#ff2f4f"]),7);return n.play("boom"),i.remove(O.g),Re.splice(Re.indexOf(O),1),a(O),!0}function Ee(O,oe,Z,se){U&&($e-=O)<0&&($e=Math.max(1.6,5-Z*.4),Math.abs(oe.z)>95&&Re.length<Math.min(r?6:9,2+Z)&&rt(oe,Z>1&&!Re.some(ne=>ne.heavy)&&Math.random()<.3));for(let ne=Re.length-1;ne>=0;ne--){let Q=Re[ne],we=Q.g.position,be=oe.x-we.x,k=oe.z-we.z,Ne=Math.hypot(be,k)||1;if(Q.held)continue;if(Q.ice>0){Q.ice-=O,Q.ice<=0&&Q.cube&&(Q.g.remove(Q.cube),Q.cube=null),Q.t=1.2;continue}if(Ne>260){if(F){let Zn=Q.heavy;i.remove(Q.g),Re.splice(ne,1),rt(oe,Zn)}else i.remove(Q.g),Re.splice(ne,1);continue}Q.in=Math.min(1,Q.in+O*2),Q.kick=Math.max(0,Q.kick-O*5);let pt=Q.heavy?30:20,mt=Q.heavy?6.5:11,Cn=Ne>pt+6?1:Ne<pt-6?-.7:0,wn=Ne<70?Q.orb*.6:0;Q.vx+=((be/Ne*Cn-k/Ne*wn)*mt-Q.vx)*Math.min(1,O*3),Q.vz+=((k/Ne*Cn+be/Ne*wn)*mt-Q.vz)*Math.min(1,O*3),we.x=Dr(we.x+Q.vx*O,-fi.x+6,fi.x-6),we.z+=Q.vz*O,Math.abs(we.z)<146&&(we.z=146*Math.sign(we.z||1)),Math.abs(we.z)>fi.z1-5&&(we.z=(fi.z1-5)*Math.sign(we.z)),h.set(we.x,2,we.z),Oc(h,2*Q.s,1)&&(Q.stuck=(Q.stuck||0)+O,Q.stuck>.8&&(Q.orb*=-1,Q.stuck=0),Q.vx+=-k/Ne*Q.orb*40*O,Q.vz+=be/Ne*Q.orb*40*O),we.x=h.x,we.z=h.z;let mn=Math.atan2(-be,-k);Q.r+=Math.atan2(Math.sin(mn-Q.r),Math.cos(mn-Q.r))*Math.min(1,O*5),Q.g.rotation.y=Q.r;let Vi=Math.hypot(Q.vx,Q.vz);Q.ph+=O*Vi*.8/Q.s;let Wi=Math.sin(Q.ph)*Math.min(1,Vi/5)*.6;if(Q.l[0].rotation.x=Wi,Q.l[1].rotation.x=-Wi,Q.b.position.y=Math.abs(Wi)*.25,Q.b.rotation.x=Q.kick*.22,Q.g.scale.setScalar(Q.s*Q.in*(1+Q.kick*.06)),Q.mid.set(we.x,4.2*Q.s,we.z),Q.t-=O,Q.t<0&&Ne<95&&se){let Zn=!0;for(let Sn=1;Sn<8&&Zn;Sn++){let ln=Sn/8;Zn=!kr(we.x+be*ln,Q.mid.y+(oe.y-Q.mid.y)*ln,we.z+k*ln)}if(Q.t=Zn?Je(1.7,3.2):.5,Zn)for(let Sn of Q.heavy?[-.14,0,.14]:[0]){let ln=new A(we.x-Math.sin(Q.r)*2.4*Q.s,3.6*Q.s,we.z-Math.cos(Q.r)*2.4*Q.s);s(ln,h.subVectors(oe,ln).normalize().applyAxisAngle(c.up,Sn).clone(),Q.heavy?38:32,Q.heavy?1.3:1)}}}}return{ppl:B,bots:Re,hurt:V,near:W,scare:L,hitBot:ht,spawnBot:rt,closest:ve,chunk:v,puff:D,chat:()=>qn(ey),clearBots(){for(;Re.length;)i.remove(Re.pop().g);$e=3},pull(O,oe){for(let Z of d){if(Z.l<=0)continue;let se=O.x-Z.x,ne=O.y-Z.y,Q=O.z-Z.z,we=Math.hypot(se,ne,Q);if(we>60||we<1)continue;Z.rest=!1;let be=260*oe/we;Z.vx+=se*be,Z.vy+=ne*be+42*oe,Z.vz+=Q*be,we<5&&(Z.l=Math.min(Z.l,.15))}},reset(O,oe=O,Z=!1){R=O,U=oe,F=Z,this.clearBots(),re();for(let se of B)se.x=1e4,se.ask=!1;for(let se of d)se.l=Math.min(se.l,.1)},update(O,oe,Z,se,ne){G(O,oe),J(O,oe,Z),Ee(O,oe,se,ne);let Q=!1;for(let we=0;we<u;we++){let be=d[we];if(be.l<=0)continue;if(Q=!0,be.l-=O,!be.rest){be.vy-=42*O,be.x+=be.vx*O,be.y+=be.vy*O,be.z+=be.vz*O,be.a+=be.w*O,be.b+=be.w*.7*O;let Ne=Math.abs(be.z)>fi.z0?be.sy*.4:-4;be.y<Ne&&(be.y=Ne,be.vy>-7&&(be.rest=!0,be.a=0),be.vy*=-.32,be.vx*=.55,be.vz*=.55,be.w*=.5)}let k=Dr(be.l*1.5,0,1);c.position.set(be.x,be.y,be.z),c.rotation.set(be.a,be.b,0),c.scale.set(be.s*k,be.sy*k,be.sz*k),c.updateMatrix(),p.setMatrixAt(we,c.matrix)}Q&&(p.instanceMatrix.needsUpdate=!0),c.scale.setScalar(1);for(let we=0;we<f;we++){let be=m[we];if(be.l<=0){x[we*2]=0;continue}be.l-=O;let k=1-be.l/be.m,Ne=Math.exp(-O*1.3);be.vx*=Ne,be.vz*=Ne,y[we*3]+=be.vx*O,y[we*3+1]+=be.vy*O,y[we*3+2]+=be.vz*O,x[we*2]=Math.min(1,k*8)*(1-k),x[we*2+1]=be.s*(.6+k)}b.attributes.position.needsUpdate=b.attributes.d.needsUpdate=!0}}}function iy(){let i=document.createElement("canvas");i.width=256,i.height=384;let e=i.getContext("2d");e.fillStyle="#1d2f7a",e.fillRect(0,0,256,384),e.strokeStyle="#dfe8ff",e.fillStyle="#dfe8ff",e.lineWidth=3;for(let n=0;n<6;n++)for(let r=0;r<4;r++){let s=r*64+32,a=n*64+32;if((r+n)%2)for(let o=6;o<30;o+=7)e.beginPath(),e.arc(s,a,o,0,7),e.stroke();else{for(let o=0;o<8;o++)e.beginPath(),e.ellipse(s+Math.cos(o*.785)*15,a+Math.sin(o*.785)*15,9,3.4,o*.785,0,7),e.fill();e.beginPath(),e.arc(s,a,4,0,7),e.fill()}}e.fillStyle="#ffc53d",e.fillRect(0,0,9,384),e.fillRect(247,0,9,384),e.fillRect(0,368,256,16);let t=new Jr(i);return t.colorSpace=hn,t.anisotropy=8,t}function um(i){let e=new wt,t=new wt,n=new wt;e.add(t),t.add(n),i.add(e);let r=(le,ae={})=>new Vn({color:le,roughness:.32,metalness:.15,...ae}),s=r("#f3f6f2"),a=r("#19c37d",{roughness:.28}),o=r("#0d211b",{roughness:.18,metalness:.4}),c=r("#ffc53d",{metalness:.5}),l=new gt({color:"#3dffb0"});l.color.multiplyScalar(2.1);let h=new gt({color:"#7dffd0",transparent:!0,opacity:.8,blending:xn,depthWrite:!1,fog:!1});h.color.multiplyScalar(1.8);let u=(le,ae,j,he=0,$=0,xe=0,_e=0,T=0,S=0,B=[1,1,1])=>{let P=new Le(ae,j);return P.position.set(he,$,xe),P.rotation.set(_e,T,S),P.scale.set(...B),le.add(P),P},d=(le,ae)=>new Ri(le,ae,6,16),p=le=>new yt(le,24,18);u(n,d(.42,.5),s,0,.1,0,0,0,0,[1.12,1,.86]),u(n,p(.4),o,0,-.46,0,0,0,0,[1,.7,.85]),u(n,new Ut(.44,.055,10,32),a,0,-.22,0,Math.PI/2,0,0,[1.05,.86,1]),u(n,p(.17),l,0,.28,-.31,0,0,0,[1,1,.5]),u(n,new Ut(.19,.04,10,24),c,0,.28,-.36),u(n,new In(.5,.6,.24),o,0,.18,.4);for(let le of[-1,1])u(n,d(.13,.42),a,le*.27,.14,.46);let g=new wt;g.position.set(0,1.12,0),n.add(g),u(g,new Ut(.47,.14,18,44),s),u(g,p(.45),o,0,0,0,0,0,0,[1,1,.42]);let v=[-1,1].map(le=>u(g,p(.075),l,le*.16,.1,-.19,0,0,0,[1,1.35,.6]));u(g,new Ut(.2,.036,8,24,Math.PI),l,0,-.03,-.185,0,0,Math.PI),u(g,d(.095,.34),a,-.43,-.43,-.02,0,0,.8),u(g,d(.09,.2),o,0,-.6,0);for(let le of[-1,1])u(g,p(.12),a,le*.6,0,0,0,0,0,[.6,1,1]);u(g,new qt(.022,.022,.26,8),o,0,.7,0),u(g,p(.065),l,0,.86,0);let f=(le,ae,j,he,$,xe)=>{let _e=new wt;_e.position.set(le,ae,0),n.add(_e),u(_e,p($*1.5),a),u(_e,d($*.8,j),o,0,-j/2-$,0);let T=new wt;return T.position.y=-j-$*1.6,_e.add(T),u(T,d($*1.18,he),s,0,-he/2-$*.4,0),u(T,new Ut($*1.2,.03,8,20),c,0,-he-$*.3,0,Math.PI/2),xe?u(T,p($*1.35),a,0,-he-$*1.8,0):u(T,d($*1.35,.2),a,0,-he-$*1.4,-.08,1.2),[_e,T]},[y,x]=f(-.62,.5,.3,.3,.14,1),[m,b]=f(.62,.5,.3,.3,.14,1),[M,E]=f(-.24,-.62,.34,.38,.16),[D,z]=f(.24,-.62,.34,.38,.16),N=[E,z].map(le=>u(le,new hi(.17,1,14,1,!0).translate(0,-.5,0),h,0,-.72,0)),V=8,W=14,G=new Gn(1,1,V,W),re=new Le(G,new Vn({map:iy(),side:Xt,roughness:.75}));n.add(re),re.frustumCulled=!1,u(n,new Ut(.36,.1,10,28),c,0,.56,.04,Math.PI/2,0,0,[1.25,1,1]);let q=0,Y=2,ee=0,ge=0,ce=0,Me=0,te=0;return{root:e,body:n,head:g,muzzle:new A,fire(){ge=1},walk:-1,spin:0,barrel:0,dive:0,update(le,ae,j,he,$){q+=le;let xe=1-Math.exp(-le*6),_e=Math.min(ae,1.6),T=this.walk;Me+=((T>=0?1:0)-Me)*xe*1.4,te+=le*(4+Math.max(0,T)*9);let S=Math.sin(te)*Math.min(1,Math.max(0,T)*1.6)*Me;ee+=((T>=0?Math.min(.28,T*.26):_e>.12?Math.min(1.32,.35+_e*1.1):0)-ee)*xe,n.rotation.x=-ee+(_e>.2?he*.35:0),ce+=(-j*Math.min(1,.35+_e)*(T>=0?.12:.75)-ce)*xe,t.rotation.z=ce+this.barrel,t.rotation.y=this.spin,t.rotation.x=this.dive*.5,g.rotation.x=ee*.78,g.rotation.y=-j*.3,n.position.y=Math.sin(q*2.1)*.09*(1-Math.min(1,_e))*(1-Me)+Math.abs(S)*.16,ge=Math.max(0,ge-le*4);let B=Math.min(1,_e*1.2)*(1-Me),P=Math.sin(q*2.1)*.08,_=(F,H,J)=>{F.rotation.x+=(H-F.rotation.x)*xe*1.6,F.rotation.z+=(J-F.rotation.z)*xe*1.6},w=Math.max(ge,_e>1.1?1:0);_(m,w*2.9+(1-w)*(B*-.25+P-S*.8),(1-w)*(.32-B*.14)),_(y,B*-.25-P+S*.8,-.32+B*.14),_(b,(1-w)*(.5-B*.4),0),_(x,.5-B*.4,0),_(M,(.12-B*.1+P)*(1-Me)+S*.85,-.05),_(D,(-.1+B*.1-P)*(1-Me)-S*.85,.05),_(E,(-.35+B*.3)*(1-Me)-Math.max(0,-S)*1.1,0),_(z,(-.12+B*.1)*(1-Me)-Math.max(0,S)*1.1,0),N.forEach((F,H)=>F.scale.set(1-Me*.96,(.45+_e*1.7+Math.random()*.25+Math.max(0,he)*.5)*(1-Me)+.02,1-Me*.96)),Y-=le;let L=Y<.1?.15:1.35;Y<0&&(Y=1.5+Math.random()*3.5),v.forEach(F=>F.scale.y=L);let R=G.attributes.position,U=$?.3:1;for(let F=0,H=0;F<=W;F++)for(let J=0;J<=V;J++,H++){let ve=F/W,de=J/V-.5,Te=.82+ve*.75,Ae=ve*ve*U;R.setXYZ(H,de*Te+Math.sin(q*2+ve*3)*.1*ve+j*ve*.35,.6-ve*2.05,.3+ve*(.42-B*.1)+Math.cos(de*3)*.24-.1+Math.sin(q*(3+_e*7)-ve*6.5+de*3)*(.07+_e*.13)*Ae*1.8+(_e>.1?ve*.12:0))}R.needsUpdate=!0,G.computeVertexNormals(),e.updateMatrixWorld(),this.muzzle.set(.5,.6,-1.4).applyMatrix4(e.matrixWorld)}}}function dm(i){let t=new Float32Array(4200),n=new Float32Array(1400*3),r=new Float32Array(1400*2),s=new Float32Array(1400*3),a=new Float32Array(1400),o=new Float32Array(1400).fill(1),c=new Float32Array(1400),l=0,h=new ct;h.setAttribute("position",new Et(t,3)),h.setAttribute("col",new Et(n,3)),h.setAttribute("dat",new Et(r,2));let u=new nr(h,new vt({transparent:!0,depthWrite:!1,blending:xn,vertexShader:"attribute vec3 col;attribute vec2 dat;varying vec3 vC;varying float vA;void main(){vC=col;vA=dat.x;vec4 p=viewMatrix*vec4(position,1.);gl_PointSize=dat.x<=0.?0.:min(90.,dat.y*620./-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vC*vA*1.6,smoothstep(.5,0.,d)*vA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));u.frustumCulled=!1,i.add(u);let d=new Pe,p=(v,f,y,x,m,b,M,E,D,z=1.5)=>{let N=l;l=(l+1)%1400,t.set([v,f,y],N*3),s.set([x,m,b],N*3),d.set(M),n.set([d.r,d.g,d.b],N*3),a[N]=o[N]=E,r[N*2+1]=D,c[N]=z},g=Array.from({length:8},()=>{let v=new Le(new Ut(1,.035,8,64),new gt({transparent:!0,depthWrite:!1,blending:xn,fog:!1}));return v.visible=!1,i.add(v),{m:v,t:1,s:10}});return{spark:p,burst(v,f,y=40,x=22,m=1){for(let b=0;b<y;b++){let M=Math.random()*6.283,E=Math.acos(2*Math.random()-1),D=x*(.25+Math.random());p(v.x,v.y,v.z,Math.sin(E)*Math.cos(M)*D,Math.cos(E)*D,Math.sin(E)*Math.sin(M)*D,f,.5+Math.random()*.8,m*(.4+Math.random()*.9),2.4)}},ring(v,f,y=16,x=!1){let m=g.reduce((b,M)=>M.t>b.t?M:b);m.t=0,m.s=y,m.flat=x,m.m.material.color.set(f).multiplyScalar(2),m.m.position.copy(v),m.m.visible=!0},update(v,f){for(let y=0;y<1400;y++){if(a[y]<=0){r[y*2]=0;continue}a[y]-=v;let x=Math.exp(-c[y]*v);for(let m=0;m<3;m++)s[y*3+m]*=x,t[y*3+m]+=s[y*3+m]*v;r[y*2]=Math.max(0,a[y]/o[y])}h.attributes.position.needsUpdate=h.attributes.col.needsUpdate=h.attributes.dat.needsUpdate=!0;for(let y of g)y.t<1&&(y.t+=v*1.5,y.m.scale.setScalar(y.s*(1-(1-y.t)**3)+.1),y.m.material.opacity=Math.max(0,1-y.t),y.flat?y.m.rotation.set(Math.PI/2,0,0):y.m.quaternion.copy(f.quaternion),y.t>=1&&(y.m.visible=!1))}}}var Ni=(i,e,t,n=0,r=0,s=0,a=1)=>new Fe().compose(new A(i,e,t),new rn().setFromEuler(new un(n,r,s)),typeof a=="number"?new A(a,a,a):a),Nr=(i,e,t)=>new A(i,e,t);function ry(){let i=[Ze(new yt(1.25,18,12),"#3b0d1c",Ni(0,0,.3,0,0,0,Nr(1,.72,1.25))),Ze(new yt(.75,14,10),"#240811",Ni(0,-.05,-1.25)),tt(.1,.5,2.6,0,.72,.3,"#ff2f4f",2.2)];for(let e of[-1,1]){i.push(Ze(new yt(.23,10,8),"#ff4a5e",Ni(e*.36,.12,-1.86,0,0,e*.5,Nr(1.5,.8,.7)),3.4),Ze(new hi(.16,1.2,8),"#ff7a4d",Ni(e*.5,.75,-1.6,-.5,0,-e*.55)));for(let t=0;t<3;t++)i.push(Ze(new qt(.09,.13,1.5,6),"#14060b",Ni(e*1.5,-.15,-.6+t*.85,0,0,e*1.15)),Ze(new qt(.04,.09,1.2,6),"#ff2f4f",Ni(e*2.15,-.85,-.6+t*.85,0,0,-e*.15),1.5));i.push(Ze(new Gs(1.3,14),"#ff9aa6",Ni(e*1.2,.95,.7,-1.35,0,e*.3,Nr(.55,1.2,1)),1.1))}return jt(i)}var pm={g:null};function fm(i){return pm.g||=ry(),new Le(pm.g,i)}function mm(i){let e=new wt;i.add(e);let t=new gt({color:"#ff1a38"});t.color.multiplyScalar(1.5);let n=new Le(new Ii(3.4,1),new gt({color:"#ff6b7a",wireframe:!0,transparent:!0,opacity:.85})),r=new Le(new qs(1.7,0),t),s=new Le(new yt(7,32,20),new vt({transparent:!0,depthWrite:!1,side:Xt,blending:xn,uniforms:{t:{value:0},a:{value:1}},vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 w=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-w.xyz;gl_Position=projectionMatrix*w;}",fragmentShader:`uniform float t,a;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.);vec2 q=vec2(atan(p.z,p.x)*6.,p.y*1.4);q.x+=mod(floor(q.y),2.)*.5;vec2 e=abs(fract(q)-.5);float l=smoothstep(.42,.5,max(e.x,e.y));float s=smoothstep(.85,1.,sin(p.y*1.2-t*4.));gl_FragColor=vec4(vec3(1.35,.04,.1),(f*.75+l*.3+s*.22)*a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),a=new Le(new qt(2.2,2.2,520,20,1,!0).translate(0,260,0),new vt({transparent:!0,depthWrite:!1,side:Xt,blending:xn,uniforms:{t:s.material.uniforms.t,a:s.material.uniforms.a,c:{value:new Pe("#ff1330")}},vertexShader:"varying vec3 n,v;varying float y;void main(){y=position.y;vec4 w=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-w.xyz;gl_Position=projectionMatrix*w;}",fragmentShader:`uniform float t;uniform vec3 c;varying vec3 n,v;varying float y;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(c*1.25,f*(.5+.18*sin(y*.12-t*6.))*smoothstep(520.,120.,y));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return e.add(n,r,s,a),e.visible=!1,{g:e,shield:s,heart:r,beam:a,update(o,c){s.material.uniforms.t.value+=o,n.rotation.y+=o*.7,n.rotation.x+=o*.3,r.rotation.y-=o*2,r.scale.setScalar(1+Math.sin(s.material.uniforms.t.value*5)*.12);let l=s.material.uniforms.a;l.value+=((c?0:1)-l.value)*Math.min(1,o*5)}}}function gm(i,e){let t=new wt,n=new wt;i.add(t),t.add(n),t.visible=!1;let r=[Ze(new Ii(9,3),"#2b0a16")],s=Nr(0,1,0);for(let d=0;d<46;d++){let p=1-(d+.5)/23,g=Math.sqrt(1-p*p),v=d*2.39996,f=Nr(Math.cos(v)*g,p,Math.sin(v)*g);if(f.z<-.5)continue;let y=new Fe().compose(f.clone().multiplyScalar(10.6),new rn().setFromUnitVectors(s,f),Nr(1,1,1));r.push(Ze(new qt(.35,.75,4,8),"#5c1428",y)),y.setPosition(f.clone().multiplyScalar(12.8)),r.push(Ze(new yt(1,10,8),"#ff3552",y,d%3?1.3:2.6))}n.add(new Le(jt(r),e));let a=[Ze(new yt(6.2,24,16),"#0d0307",Ni(0,0,-4.6,0,0,0,Nr(1,.82,.62)))];for(let d of[-1,1])a.push(Ze(new yt(1.25,16,10),"#ffd23d",Ni(d*2.3,1.1,-7.8,0,0,d*.45,Nr(1.35,.62,.5)),2.6));for(let d=0;d<7;d++)a.push(Ze(new hi(.42,1.3,4),"#ff3552",Ni(-2.7+d*.9,-1.7-Math.sin(d/6*3.14)*.7,-7.9,d%2?0:Math.PI),2.4));let o=new Le(jt(a),e);o.scale.setScalar(1.3),o.position.z=-1.6,t.add(o);let c=[];for(let d=0;d<6;d++){let p=[];for(let g=0;g<11;g++){let v=new Le(new yt(1.35-g*.09,10,8),e);v.geometry=Ze(v.geometry,g%3===2?"#ff3552":"#3b0d1c",null,g%3===2?1.8:1),t.add(v),p.push(v)}c.push(p)}let l=[0,1].map(d=>{let p=new Le(new Ut(16+d*3,.3,8,80),new gt({color:d?"#ffd23d":"#ff4a5e"}));return p.material.color.multiplyScalar(1.7),t.add(p),p}),h=0,u=0;return{g:t,rings:l,hit(){u=1},update(d,p){if(h+=d,u=Math.max(0,u-d*5),n.rotation.z+=d*.3,t.scale.setScalar(1+Math.sin(h*2)*.012+u*.05),p){let v=Math.atan2(t.position.x-p.x,t.position.z-p.z)-t.rotation.y;v=Math.atan2(Math.sin(v),Math.cos(v)),t.rotation.y+=v*Math.min(1,d*1.6)}c.forEach((g,v)=>{let f=v/6*6.283+.5;g.forEach((y,x)=>{let m=8.5+x*1.55;y.position.set(Math.cos(f)*m+Math.sin(h*1.4+x*.4+v)*x*.3,-5-x*1.5+Math.sin(h*1.8+x*.5+v*2)*x*.38,Math.sin(f)*m*.9+2)})}),l[0].rotation.set(1.2+Math.sin(h*.5)*.3,h*.8,0),l[1].rotation.set(1.7,-h*.6,.4)}}}var qe=(i,e,t,n,r,s,a)=>({t:i,a:e,why:t,w:[n,r,s],tip:a}),Ui={phishing:{rookie:[qe("An email says your bank account will be blocked in 1 hour unless you click a link. What should you do first?","Call the bank on the number printed on your card","You contact the bank yourself, using a number you already trust, so a scammer cannot control the conversation.",["Click the link quickly, before the hour runs out","The rush is the trick. The link leads to a fake page."],["Reply to the email and ask if it is real","You would be asking the scammer, and the scammer will say yes."],["Forward it to your friends so that they can check","That only spreads the dangerous link to more people."],"Hurry plus a link is the most common sign of phishing."),qe("Which web address most likely belongs to the real QuizPadi website?","quizpadi.com/free","The real name comes just before the first single slash. Here that is quizpadi.com.",["quizpadi.com.login-check.net","The real site here is login-check.net. The front part is decoration."],["quizpadl.com/free",'Look closely: the last letter is an "l", not an "i".'],["free-quizpadi.support-team.org","The real site here is support-team.org."],"Read a web address backwards from the first single slash."),qe("Someone calls, says they are from your bank, and asks for the code just sent to your phone. What is happening?","A scammer is trying to get into your account","The code is the last key to your account. Bank staff never need it.",["The bank is updating your phone number","A bank never needs your one-time code to update records."],["The bank is testing if your line is active","Banks do not test lines by asking for secret codes."],["A network problem sent the code by mistake","The code came because someone tried to log in as you."],"Never read a one-time code to anyone, even someone who knows your name.")],pro:[qe("An attacker emails only the finance director, using her name, her project and her boss's writing style. Which attack is this?","Whaling","Whaling is targeted phishing aimed at senior people such as directors.",["Vishing","Vishing uses voice calls, not email."],["Smishing","Smishing uses text messages."],["Pharming","Pharming sends users to a fake site by changing DNS or the hosts file."],"Targeted at one person = spear phishing. Targeted at a senior person = whaling."),qe("Which email control lets a domain owner tell receivers to reject messages that fail SPF and DKIM checks?","DMARC","DMARC builds on SPF and DKIM and publishes a policy: none, quarantine or reject.",["S/MIME","S/MIME signs and encrypts single messages. It sets no domain policy."],["STARTTLS","STARTTLS encrypts the connection between mail servers."],["IMAPS","IMAPS lets a user read mail over an encrypted connection."],"SPF = which servers. DKIM = signature. DMARC = what to do on failure."),qe("A user typed her password into a fake login page five minutes ago. What should the response team do first?","Reset her password and end her active sessions","This removes the attacker's access right away. The other steps come after.",["Send all staff on a phishing awareness course","Good later on, but it does not stop the attacker now."],["Wipe and rebuild her laptop from a clean image","Only the password was given away. Nothing shows malware on the laptop."],["Block the sender address and close the ticket","The attacker still has a working password."],"Contain first. Clean up and teach after.")]},ransomware:{rookie:[qe('All the files on a hospital computer now end in ".locked" and a note asks for money. What should staff do first?',"Disconnect that computer from the network","Cutting the connection stops the attack from reaching other computers.",["Pay quickly so that the files come back","Paying gives no promise that files return, and it invites more attacks."],["Restart the computer several times","Restarting does not unlock files and can destroy evidence."],["Copy the files to another computer","This can carry the attack to the second computer."],"Unplug the cable or turn off the Wi-Fi, then call the IT team."),qe("Which backup is safest from ransomware?","A copy kept on a drive that is unplugged after use","Ransomware cannot reach a drive that is not connected.",["A copy in another folder on the same laptop","Ransomware locks every folder it can reach."],["A copy on a USB drive that is always plugged in","A connected drive gets locked along with the laptop."],["A copy on the desktop with a different name","A new name does not hide a file from ransomware."],"Remember 3-2-1: three copies, two types of storage, one kept away."),qe("Why should you install updates for your phone and computer soon after they come out?","They close security holes that attackers already know about","Once a fix is public, attackers study it and go after people who have not updated.",["They delete old files that you do not use any more","Updates do not clean up your personal files."],["They make it impossible to download a virus","Updates reduce risk, but nothing makes a device perfect."],["They hide your device from other people online","Updates do not make a device invisible."],"Turn on automatic updates and you will not have to remember.")],pro:[qe("A company can lose at most 4 hours of data in a disaster. Which value describes this?","RPO of 4 hours","Recovery point objective is how much data, measured in time, you can afford to lose.",["RTO of 4 hours","RTO is how long you can take to get the system working again."],["MTTR of 4 hours","MTTR is the average time a repair takes."],["MTBF of 4 hours","MTBF is the average time between failures."],"P for Point = data. T for Time = downtime."),qe("Ransomware jumped from a reception PC to the patient database server. Which control would have limited this best?","Network segmentation","Separate network zones stop malware from moving freely from one system to another.",["Full disk encryption","This protects a stolen disk. It does not stop malware on a running PC."],["A longer password policy","Useful, but it does not block traffic between the two machines."],["A web content filter","This controls websites, not movement inside the network."],'The exam phrase for this movement is "lateral movement".'),qe("During incident response, the team removes the malware and closes the hole it used. Which phase is this?","Eradication","Eradication removes the cause. Recovery comes next, when systems return to normal work.",["Containment","Containment limits the spread. It happens before removal."],["Recovery","Recovery brings clean systems back into use."],["Preparation","Preparation happens before any incident."],"Order: prepare, detect, analyse, contain, eradicate, recover, learn.")]},ddos:{rookie:[qe("Thousands of hacked devices visit one website at the same time until it stops working. What is this called?","A DDoS attack","DDoS means distributed denial of service: many devices flood one target so real users cannot get in.",["A phishing attack","Phishing tricks people into giving away information."],["A password attack","A password attack tries to log in to an account."],["A software update","An update fixes or improves software."],'"Distributed" means it comes from many places at once.'),qe("What is a botnet?","A group of hacked devices controlled by one attacker","The owners usually do not know that their devices are part of it.",["A strong network cable used in data centres","It has nothing to do with cables."],["A robot that repairs computers in a company",'The "bot" here is software, not a machine that walks around.'],["A chat program that answers customer questions","That is a chatbot."],"Cameras and routers with default passwords often end up in botnets."),qe("You bought a new home Wi-Fi router. What should you change first?","The default admin password","Default passwords are published online, so anyone can try them.",["The colour of the lights","This does not affect security."],["The place where it stands","This can improve the signal, not the security."],["The name of your phone","Your phone name does not protect the router."],"Change the Wi-Fi password and the admin password. They are two different things.")],pro:[qe("A server receives many TCP SYN packets, but the final ACK never arrives. What is most likely happening?","A SYN flood","Half-open connections fill the server's table until it cannot accept real users.",["ARP poisoning","ARP poisoning links the attacker's MAC address to another IP on a local network."],["DNS tunnelling","DNS tunnelling hides data inside DNS queries."],["A replay attack","A replay attack sends captured valid data again."],"Normal handshake: SYN, SYN-ACK, ACK. No final ACK = think SYN flood."),qe("An attacker sends small DNS queries with the victim's IP as the source, so large replies hit the victim. What is this?","An amplification attack","A small request creates a much larger reply, and the fake source address sends it to the victim.",["A DNS zone transfer","A zone transfer copies DNS records between servers."],["A watering hole attack","That infects a website the victims often visit."],["A brute force attack","Brute force guesses passwords or keys."],"Spoofed source plus large replies = reflection and amplification."),qe("Which service is the best fit to absorb a large traffic flood before it reaches your web server?","A cloud DDoS protection service with a CDN","It has far more capacity than one site and filters traffic close to where it starts.",["A host-based firewall on the web server itself","By then the flood has already filled your internet link."],["An intrusion detection system on a mirror port","An IDS only alerts. It does not block or absorb."],["A data loss prevention agent on every laptop","DLP watches for sensitive data leaving."],"Large floods must be stopped upstream, before your own link.")]},passwords:{rookie:[qe("Which password is the hardest to guess?","Mango-Bicycle-Thunder-48-River","Length matters most. Several random words are long and still easy to remember.",["Password123!","This is one of the first passwords attackers try."],["Ayo1998","It is short and uses a name and a year."],["Qwerty@2026","Keyboard patterns and years are in every attacker's list."],"Think passphrase, not password."),qe("You use one password for email, bank and social media. One small website you use gets hacked. What is the danger?","Attackers will try the same password on your other accounts","This is called credential stuffing, and software does it in seconds.",["Your phone battery will start to run down faster","A leaked password does not affect the battery."],["Only the small website is affected, so nothing changes","Your password is the same everywhere, so every account is at risk."],["Your internet provider will close your connection","Providers do not do this because of a leaked password."],"Use a password manager so every account has its own password."),qe("What does two-step sign-in (MFA) add to your account?","A second proof, such as a code or a fingerprint","Even if someone steals your password, they still need the second proof.",["A second password that is the same as the first","Two passwords are the same kind of proof."],["A copy of your account on another website","MFA does not copy your account."],["A faster way to log in without any password","MFA adds a check. It does not remove one."],"Start with your email account. It can reset all the others.")],pro:[qe("An attacker tries one common password against 5,000 accounts, then waits an hour and tries another. What is this?","Password spraying","One password across many accounts avoids the lockout limit on each account.",["A rainbow table attack","That uses pre-computed hashes offline."],["Credential stuffing","That uses real username and password pairs from a leak."],["A dictionary attack","That tries many words against one account or hash."],"Many accounts, few passwords = spraying."),qe("What does adding a unique salt to each password before hashing prevent?","The use of pre-computed rainbow tables","With a different salt for each user, a ready-made table of hashes is useless.",["The use of stolen session cookies","Session cookies are created after login. Salt does not touch them."],["The theft of the password database","Salt does not stop theft. It makes stolen hashes harder to crack."],["The capture of keys by a keylogger","A keylogger records the password before any hashing."],"Salt also makes two users with the same password have different hashes."),qe("Which pair is true multifactor authentication?","A PIN and a smart card","A PIN is something you know. A smart card is something you have. Two different factors.",["A password and a PIN","Both are something you know."],["A fingerprint and a face scan","Both are something you are."],["A smart card and a hardware key","Both are something you have."],"Count the types of factor, not the number of steps.")]},cloud:{rookie:[qe('A worker shares a customer list with "anyone with the link". What is the risk?',"Strangers can open it if the link spreads","The link is the only key, and links get forwarded.",["The file will become too large to open","Sharing settings do not change the size."],["The file will delete itself after a day","Links do not normally delete the file."],["Only the worker's boss will be able to see it","It is the opposite: anyone with the link can."],"Share with named people, and remove access when the work is done."),qe("A staff member leaves the company today. What should happen to her accounts?","Close her access on the same day","An old account that still works is an open door that nobody is watching.",["Leave them open in case she comes back","This keeps an unwatched door open."],["Give her password to the new staff member","Shared passwords hide who did what."],["Wait until the end of the financial year","That leaves months for misuse."],"Joiners get access, movers change access, leavers lose access."),qe("How much access should a new cashier get in the company system?","Only what the job needs","This is called least privilege. If the account is stolen, less can go wrong.",["The same access as the manager","That is far more than the job needs."],["Full access for the first month","New staff need less, not more."],["Whatever access the cashier asks for","Access follows the job, not the request."],'The exam name for this idea is "least privilege".')],pro:[qe("In the shared responsibility model, who secures the data that a customer stores in a SaaS app?","The customer","In every cloud model the customer stays responsible for its own data, accounts and access.",["The cloud provider","The provider runs the app and the platform, but not your data choices."],["The internet provider","It only carries the traffic."],["The software reseller","It sells the licence. It does not run your access."],"Data, identities and devices always stay with the customer."),qe("A storage bucket was left public and customer files leaked. Which tool is designed to find this kind of mistake?","Cloud security posture management (CSPM)","CSPM checks cloud settings all the time against good practice and flags risky ones.",["Endpoint detection and response (EDR)","EDR watches laptops and servers for bad behaviour."],["A web application firewall (WAF)","A WAF filters attacks against web apps."],["A security awareness platform (SAT)","It trains people. It does not check settings."],"Wrong setting in the cloud = think posture management."),qe("An admin needs high rights for two hours each month. Which approach is best?","Just-in-time access that expires","The rights exist only when needed, so a stolen account is weaker the rest of the time.",["A permanent global admin role","Standing rights can be abused at any time."],["A shared admin account for the team","You cannot tell who did what."],["A second password for the same account","The account would still hold high rights all month."],"In Microsoft Entra ID, this is Privileged Identity Management (PIM).")]},wifi:{rookie:[qe('You are at the market and see a free Wi-Fi called "FREE_MARKET_WIFI" with no password. What is safest for mobile banking?',"Use your own mobile data","You control your own connection. You do not know who runs the free one.",["Join it, but only for a few minutes","A few minutes is enough to be tricked."],["Join it, and turn the screen brightness down","Brightness does not protect your traffic."],["Join it, and let a friend log in for you","Now your friend's phone and your password are both at risk."],"Anyone can give a Wi-Fi network any name they like."),qe('Your browser shows "Your connection is not private" on a shopping site. What should you do?',"Leave the site and do not enter anything","The browser could not confirm that the site is genuine.",["Click through, because it is only a warning","The warning may mean someone is in the middle."],["Enter your card details, but type slowly","Speed makes no difference. The data can be read."],["Turn off the antivirus and load it again","That removes protection and fixes nothing."],"Never ignore this warning on a page that asks for a password or a card."),qe("What does the padlock (HTTPS) in a browser tell you?","The connection is encrypted","Others on the network cannot easily read what you send to that site.",["The site is honest","Scam sites can also have a padlock."],["The site has no viruses","The padlock says nothing about viruses."],["The site belongs to a bank","Any site can use HTTPS."],"Padlock = private connection. It does not mean trustworthy owner.")],pro:[qe("An attacker sets up an access point with the same name as the office Wi-Fi so that laptops join it. What is this?","An evil twin","It copies a real network name so that users connect to the attacker.",["A rogue DHCP server","That hands out false IP settings. It does not copy a Wi-Fi name."],["Bluejacking","Bluejacking sends unwanted messages over Bluetooth."],["War driving","War driving is searching for Wi-Fi networks while moving around."],"Rogue AP = any unauthorised one. Evil twin = one that copies a real name."),qe("Which Wi-Fi setup gives every employee an individual login checked by a RADIUS server?","WPA3-Enterprise","Enterprise mode uses 802.1X, so each person signs in with their own identity.",["WPA3-Personal","Personal mode uses one shared password (with SAE)."],["WPA2-PSK","PSK means pre-shared key: one password for everyone."],["WPS","WPS is a quick-connect feature with known weaknesses."],'See RADIUS or 802.1X in the question? Look for "Enterprise".'),qe("On a local network, an attacker sends false messages that link his MAC address to the gateway's IP. What is this?","ARP poisoning","Traffic meant for the gateway now passes through the attacker first.",["MAC flooding","MAC flooding fills a switch's address table."],["DNS poisoning","DNS poisoning changes which IP a name points to."],["VLAN hopping","VLAN hopping reaches a VLAN that should be closed."],"ARP links IP to MAC. DNS links name to IP.")]},boss:{rookie:[qe("You think your work account has been hacked. When should you tell the IT team?","Right away, even if you are not sure","Early reports give the team time to stop the attack while it is small.",["After you have tried to fix it alone for a week","The attacker gets a free week."],["Only when files start to disappear","By then the damage is done."],["Never, because you may get in trouble","Hiding it helps only the attacker."],"A fast report is worth more than a perfect one."),qe("Someone in a delivery uniform follows you through a locked office door without a card. What is this trick called?","Tailgating","The person uses your access to get in, without any access of their own.",["Phishing","Phishing is done with messages."],["Spamming","Spam is unwanted bulk messages."],["Streaming","Streaming is watching or listening online."],"Be polite: walk visitors to reception."),qe('You find a USB stick in the car park with "Staff Salaries" written on it. What should you do?',"Hand it to the IT team without plugging it in","Attackers leave sticks like this on purpose. The label is the bait.",["Plug it in at home, where it is safer","Your home computer can be infected too."],["Plug it in quickly, just to find the owner","A second is enough for malware to run."],["Put it on a friend's computer to check","This only moves the risk to your friend."],'The exam name for this trick is "baiting".'),qe("Which of these should you NOT type into a public AI chatbot?","A customer's name and bank details","You lose control of private data once it leaves your company.",["A request for a cake recipe","There is nothing private in it."],["A question about grammar","There is nothing private in it."],["A list of holiday ideas","There is nothing private in it."],"If you would not post it on a notice board, do not paste it.")],pro:[qe("Which statement describes Zero Trust best?","Verify every request, wherever it comes from","Being inside the network does not earn trust. Each request is checked.",["Trust devices that are inside the office",'This is the old "castle wall" model.'],["Block all remote access to company apps","Zero Trust allows remote work, with checks."],["Give every user the same level of access","Zero Trust uses least privilege."],"Three ideas: verify explicitly, least privilege, assume breach."),qe("A device costs 2,000,000 naira. An attack would destroy 25% of its value and is expected twice a year. What is the ALE?","1,000,000 naira","SLE = 2,000,000 x 0.25 = 500,000. ALE = 500,000 x 2 = 1,000,000.",["500,000 naira","This is the SLE, the loss from one event."],["4,000,000 naira","This multiplies the full value by two and ignores the 25%."],["250,000 naira","This divides by two instead of multiplying."],"SLE = asset value x exposure factor. ALE = SLE x ARO."),qe("The SIEM shows one user logging in from Lagos and, ten minutes later, from Singapore. What does this suggest?","Impossible travel, a sign of a stolen account","No one can move that far in ten minutes, so two people are probably using one account.",["Normal roaming on a mobile phone network","Roaming does not move you to another continent in minutes."],["A time zone error, which is safe to ignore","Check it first. Ignoring it could be costly."],["A backup job that is running late at night","Backups do not log in as a user from another country."],"Also rule out a VPN before you act."),qe('Which control type is a security camera with a clear sign that says "You are being recorded"?',"Deterrent and detective","The sign discourages people. The camera records what happens.",["Corrective and directive","It fixes nothing and gives no instruction."],["Preventive and corrective","A camera does not physically stop anyone."],["Compensating and directive","It does not replace another control or give an order."],"Ask what the control does: stop, discourage, detect or repair.")]}},mo=["A","B","C","D"];var an=(i,e,t,n,r,s,a)=>({t:i,a:e,why:t,w:[n,r],tip:s,bad:a}),sr=[an("I found a flash drive at the bus stop. Should I plug it in to see who owns it?","Do not plug it in. Hand it to IT or lost property","A dropped drive can attack a computer the moment it goes in.",["Plug it in quickly, just to check the name, then remove it","The drive installed a virus while the folder was opening."],["Plug it into your friend's laptop instead","Now your friend has the virus."],"A free flash drive can cost you everything on your laptop.","My laptop is acting strange!"),an("My boss just sent a WhatsApp message from a new number. He wants gift cards urgently. Should I buy them?","Call him on his old number first","A quick call shows the message was not from him.",["Buy them fast, because he is the boss","The cards went to a scammer, and card money cannot come back."],["Reply and ask if it is really him","The scammer said yes, of course."],"New number, urgent, gift cards: that is a scam.","That was not my boss!"),an("My phone wants to update, but I am busy. Should I skip it?","Update it tonight while it charges","Updates close the holes that hackers already know about.",["Skip it, because the phone works fine","Hackers used an old hole that the update would have closed."],["Turn updates off for good","Now every new hole stays open."],"Let your phone update at night.","Someone got into my phone!"),an("I have one very strong password. Should I use it everywhere?","Use a different one each time, with a password manager","If one site leaks, your other accounts stay safe.",["Yes. It is very strong, so you can use it everywhere","One small site leaked it, and every account opened."],["Use it everywhere, but add a 1 at the end","Hackers try that first."],"One leaked password should open one door only.","All my accounts are gone!"),an("A pop-up says my computer has 5 viruses and I must call a number. Should I call?","Close the browser and run your own antivirus","The pop-up is the scam. Your computer was fine.",["Call the number now, before the viruses get worse","They asked for remote control and took the files."],['Click "Remove viruses" on the pop-up',"That button installed the real virus."],"Real warnings do not come with a phone number.","They are moving my mouse!"),an("The cafe has free Wi-Fi with no password. I need to pay a bill. Should I do it now?","Use your mobile data to pay","Your own data is much harder to spy on.",["Yes, just do it quickly","The network was fake, and it sent you to a fake bank page."],["Ask someone at the next table if it is safe","They do not know either, and one of them may own the fake one."],"Free Wi-Fi is for reading, not for banking.","My bank details!"),an("My friend says he is stuck abroad and needs money. The message came from his Facebook. Should I send it?","Phone him and hear his voice first","He was at home. His account had been stolen.",["Send a little now, and the rest later","The thief took the little and asked for more."],["Ask him a question on Facebook chat","The thief can read all his old chats, so he knew the answer."],"When money is involved, call.","It was not him!"),an("An app for editing photos wants my contacts, my messages and my location. Should I allow it?","Say no, and find an app that asks for less","A photo editor does not need your messages.",["Allow everything, because the app is very popular","It copied your contacts and sold them."],["Allow it now and remove it next month","It copied everything on day one."],"Ask: does this app need this to do its job?","My contacts are getting strange messages!"),an("I am leaving my desk for two minutes. Should I lock my laptop?","Yes, lock it every time","Two minutes is plenty of time for someone to copy files.",["No, two minutes is nothing","Someone sent an email from your account."],["Just turn the screen down","Anyone can turn it back up."],"Windows key and L. It takes one second.","Who sent this from my email?"),an("A website offers a brand-new phone for 5,000 naira, today only. Should I order?","Leave the site. The price is the warning","Fake shops use tiny prices and a countdown to rush you.",["Order now, before all the phones sell out","No phone came, and they kept the card details."],["Order, but use your office card","Now the office card is stolen too."],"If the price makes no sense, neither does the shop.","My phone never came!"),an("My school wants me to post my exam result slip online. Should I show the whole thing?","Cover the numbers and the barcode first","People can share good news without sharing the numbers on it.",["Post it all. It is good news","Someone used the numbers to open your result page."],["Post it, then delete it after an hour","Someone had already saved it."],"Cover numbers, barcodes and addresses before you post.","Someone is using my details!"),an("A caller says he is from my bank and wants to help me block a thief. He needs my PIN. Should I give him?","End the call and dial the number on your card","A bank never asks for your PIN, even to help.",["Give him. He is trying to help","He was the thief."],["Give him the first two numbers and keep the others secret","He tried the rest and got in."],"Nobody honest will ever ask for your PIN.","My money is leaving my account!"),an("I want to keep my wedding photos safe. They are only on my laptop. Is that enough?","Keep a copy in the cloud and one on a drive","If one copy is lost, two are left.",["Yes, the laptop is new","The laptop was stolen, and the photos went with it."],["Make a second folder on the same laptop, just in case","Both folders were on the same laptop when it broke."],"One copy is no copy.","All my photos are gone!"),an("Someone on Instagram says I won money and must pay a small fee to collect it. Should I pay?","Block and report the account","Real prizes do not ask you to pay first.",["Pay. The fee is small","Then came another fee, and another."],["Send your bank details, so they can take the fee out","They took much more than the fee."],"If you must pay to win, you have not won.","They keep asking for more!"),an("My colleague asked for my password so he can finish my report. Should I tell him?","Share the file with him, not the password","He gets the report, and your account stays yours.",["Tell him. We are friends","His phone was stolen with your password inside it."],["Write it on a sticky note for him","Everyone who passes the desk can read it."],"Share the work, never the key.","Someone changed my files!"),an('A QR code on a street pole says "Free data, scan me". Should I scan it?',"Walk past it","Anyone can print a QR code. You cannot see where it leads.",["Scan it. A code cannot hurt","It opened a fake login page and took your password."],["Scan it, but type a wrong name and number","The page still tried to install a bad app."],"A QR code is a link you cannot read.","My phone keeps opening adverts!"),an("I am selling my old phone. I deleted my photos. Is that enough?","Do a full factory reset and remove your account","A reset removes your accounts, messages and saved passwords too.",["Yes. The photos were the only private thing on it","The buyer was still logged in to your email."],["Take out the SIM card and sell it","Your accounts live on the phone, not only on the SIM."],"Reset it before you hand it over.","The buyer can read my email!"),an("My 2-step code came, but I did not try to log in. Should I ignore it?","Change your password now","Someone already has your password. The code is all that stopped them.",["Ignore it. It will stop","They kept trying until you made a mistake."],["Type the code in, to make it go away","You just let them in."],"A code you did not ask for means your password has leaked.","I have been logged out!")];var Ye=(i,e,t,n,r,s,a)=>({t:i,a:e,why:t,w:[n,r,s],tip:a}),kn=(i,e,...t)=>Ui[i][e].push(...t);kn("phishing","rookie",Ye('You get a text: "Your parcel is waiting. Pay 200 naira here." You did not order anything. What do you do?',"Delete it","No order means no parcel. The small fee is bait for your card details.",["Pay, because 200 naira is small","They want your card number, not the 200 naira."],["Click to see what the parcel is","The page can steal your details or install something."],["Reply STOP to end the messages","A reply tells them that your number is active."],"A tiny fee is often a trick to get a card number."),Ye('A message from a friend says only "Is this you in the video?" with a link. What is most likely going on?',"Your friend's account was taken over","Thieves use one stolen account to trick all of its contacts.",["Your friend found a funny video of you","He would say more than one strange line. Ask him another way first."],["The app is testing its links","Apps do not test links on users like this."],["Your phone has a virus already","Not yet. It could get one if you tap the link."],"Strange link from a friend? Call the friend."),Ye('Which sign best shows that an email from "your bank" may be fake?',"It asks you to type your PIN","No real bank asks for your PIN by email.",["It has the bank's logo","Anyone can copy a logo."],["It arrived on a weekend","Banks send automatic emails every day."],["It is written in good English","Fake emails are often well written now."],"Look at what it asks for, not how good it looks."));kn("phishing","pro",Ye("A caller pretends to be from IT and asks a worker to read out a sign-in code. Which attack is this?","Vishing","Vishing is phishing by voice call.",["Smishing","Smishing uses text messages."],["Pharming","Pharming sends you to a fake site by changing DNS or your computer."],["Tailgating","Tailgating is following someone through a door."],"V for voice, S for SMS."),Ye("Which DNS record lists the servers that are allowed to send email for your domain?","SPF","SPF is a TXT record that names the approved sending servers.",["DKIM","DKIM adds a signature to each message."],["MX","MX says where to deliver email that comes to you."],["CNAME","CNAME points one name to another name."],"SPF: who may send. DKIM: signed. DMARC: what to do when they fail."),Ye("An attacker infects a news site that the staff of one bank visit every day. What is this called?","Watering hole attack","The attacker waits where the victims already go.",["Spear phishing","Spear phishing sends a message to the target."],["Typosquatting","Typosquatting uses a misspelled web address."],["Shoulder surfing","That is watching someone's screen or keyboard."],"Think of a lion waiting at the water."));kn("ransomware","rookie",Ye("Your screen says all your files are locked and you must pay. What should you do first?","Disconnect from the network","This can stop it from spreading to other computers.",["Pay quickly","Payment does not promise that your files will come back."],["Restart many times","This may do more damage and does not unlock anything."],["Copy the files to a colleague's laptop","You could spread the problem."],"Cut it off first, then call for help."),Ye("Which backup is safest from ransomware?","A copy that is kept offline","If it is not connected, the ransomware cannot reach it.",["A folder on the same computer","It gets locked together with everything else."],["A drive that is always plugged in","Ransomware locks connected drives too."],["A second folder on the shared drive","Shared drives are a common target."],"A backup should be somewhere the attacker cannot touch."),Ye('An email attachment asks you to click "Enable content" to see a bill. What is the risk?',"It can run hidden harmful code","That button allows macros, a common way for malware to start.",["It will use all your data","Data is not the problem here."],["It will print the bill many times","That is not what the button does."],["There is no risk with Word files","Word files can carry macros."],"Never enable content for a file you did not expect."));kn("ransomware","pro",Ye("Which backup plan follows the 3-2-1 rule?","Three copies, two kinds of storage, one kept elsewhere","If one copy, one device or one building is lost, you can still recover.",["Three servers, two admins, one password","This is not a backup plan."],["Three daily backups on one disk","One broken disk loses everything."],["Three years, two months, one week","That describes how long to keep data."],"3 copies, 2 media, 1 offsite."),Ye("Attackers lock the files and also threaten to publish them. What is this called?","Double extortion","The victim is pressed twice: locked files, and a leak.",["Two-factor ransom","This is not a real term."],["Privilege creep","That is when a user slowly collects too many rights."],["Cryptojacking","That uses your computer to mine coins."],"Backups solve the first threat, not the second."),Ye("How quickly must a system be working again after a disaster? Which value describes this?","RTO","The recovery time objective is the longest downtime you can accept.",["RPO","RPO is about how much data you can lose."],["MTBF","MTBF is the average time between failures."],["SLE","SLE is the cost of one event."],"RTO is time to return. RPO is the point you go back to."));kn("ddos","rookie",Ye("A shop website is slow only because a famous person shared it. Is this an attack?","No, it is real visitors","Too many real people can slow a site too.",["Yes, always","A crowd is not an attack."],["Yes, because the site is slow","Slow does not always mean attacked."],["No, because websites cannot be attacked","They can. This one just was not."],"Check who the visitors are before you call it an attack."),Ye("How can your own home camera become part of an attack on others?","Hackers log in with its default password","Many devices keep the factory password, so hackers collect them.",["It records too many videos","Recording does not give hackers control."],["It is placed near a window","The position does not matter."],["Its battery is low","A weak battery does not let anyone in."],"Change the default password on every smart device."),Ye("Why do criminals flood a website with traffic?","So that real customers cannot use it","The goal is to make the service unavailable.",["To make it faster","It does the opposite."],["To help it rank higher on Google","A flood does not help search results."],["To read all its files","A flood blocks the service. It does not open the files."],"DDoS attacks availability."));kn("ddos","pro",Ye("Which part of the CIA triad does a DDoS attack hit most directly?","Availability","The service cannot be reached.",["Confidentiality","A flood does not reveal data."],["Integrity","A flood does not change data."],["Authentication","Authentication is not part of the CIA triad."],"C: secret. I: unchanged. A: reachable."),Ye("Which setting limits how many requests one client can make in a minute?","Rate limiting","It slows down any single source that asks too often.",["Port mirroring","Port mirroring copies traffic for monitoring."],["Load balancing","It shares traffic between servers, but does not limit a client."],["Geotagging","Geotagging adds a location to data."],"Limit the source, share the load."),Ye("An attack sends slow, half-finished web requests that keep connections open. Which layer does it target?","Layer 7","It abuses HTTP at the application layer.",["Layer 2","Layer 2 is about frames and MAC addresses."],["Layer 1","Layer 1 is cables and signals."],["Layer 3","Layer 3 floods use IP packets, such as ICMP."],"Web requests live at layer 7."));kn("passwords","rookie",Ye("Which is the best way to remember 40 different passwords?","Use a password manager","You remember one strong password, and it remembers the rest.",["Write them in your phone notes","Anyone who opens your phone can read them."],["Use one password for all","One leak opens everything."],["Use your birthday with different endings","Birthdays are easy to find and guess."],"One strong key for one safe box."),Ye("A website emails you your old password in plain text. What does that tell you?","The site stores passwords badly","A safe site cannot read your password, so it cannot email it.",["The site has great support","It is a warning, not a service."],["Your password is strong","It says nothing about strength."],["Your email is hacked","Not by itself. The weak point is the site."],"Good sites reset passwords. They never send them."),Ye('Which secret answer is safest for "What is your first school?"',"A made-up answer that you save","Real answers can be found on social media.",["Your real first school","Your friends and followers may know it."],['The word "school"',"It is one of the first guesses."],["Your name","Everyone knows it."],"The site does not check if your answer is true."));kn("passwords","pro",Ye("Hackers try username and password pairs leaked from another site. Which attack is this?","Credential stuffing","It works because people reuse passwords.",["Password spraying","Spraying tries one common password on many accounts."],["Rainbow table attack","That looks up stolen hashes."],["Brute force","Brute force tries every combination."],"Stuffing uses real pairs that leaked elsewhere."),Ye("Which sign-in method resists phishing best?","A FIDO2 security key","The key checks the real site address, so a fake site gets nothing.",["An SMS code","A fake page can ask for the code."],["A long password","You can still type it into a fake page."],["A push prompt","People can approve it by mistake."],"Passkeys and FIDO2 keys are tied to the real site."),Ye("Why is bcrypt better than plain SHA-256 for storing passwords?","It is slow on purpose","Slow hashing makes guessing billions of passwords too costly.",["It can be reversed by the admin","Neither can be reversed."],["It makes shorter hashes","Length is not the reason."],["It does not need a salt","bcrypt uses a salt."],"For passwords, slow is good."));kn("cloud","rookie",Ye("You share a photo album link in a family group. Who can open it if the link is public?","Anyone who gets the link","People can forward it far beyond your family.",["Only your family","The link does not know who your family is."],["Only people with your password","A public link does not ask for one."],["Nobody after one day","It stays open unless you set an end date."],'Share with names, not with "anyone".'),Ye("You lose your phone, but your photos are saved in the cloud. What should you do first?","Lock or erase the phone from another device","This keeps strangers out of your accounts and photos.",["Buy a new phone","Do that later. The lost one is still open."],["Delete your cloud photos","That removes your only copy."],["Wait for someone to call","Every minute gives a thief more time."],"Turn on Find My Phone before you need it."),Ye("An old app that you no longer use still has access to your Google account. What is best?","Remove its access","If that app is hacked one day, your account stays safe.",["Leave it, because it is old","Old apps are often the least protected."],["Give it more access","That makes it worse."],["Delete the icon from your phone","The access stays in your account."],"Check connected apps twice a year."));kn("cloud","pro",Ye("In IaaS, who must patch the operating system of a virtual machine?","The customer","The provider runs the hardware. You run what is inside the VM.",["The cloud provider","This is true for PaaS and SaaS."],["The internet provider","It only carries the traffic."],["Nobody. It is automatic","Not unless you set it up."],"The more you control, the more you must secure."),Ye("An API key was pushed to a public GitHub repository. What do you do first?","Revoke the key and create a new one","Bots find leaked keys in minutes, so the old key must die first.",["Delete the file","The key stays in the history."],["Make the repository private","Someone may already have copied it."],["Rename the key","The value still works."],"A leaked secret is never a secret again. Rotate it."),Ye("Which tool sits between users and cloud apps to see and control how data is used?","CASB","A cloud access security broker applies your rules to cloud apps.",["TPM","A TPM is a chip that stores keys."],["NAC","NAC checks devices that join a network."],["RAID","RAID protects against disk failure."],"CASB: the guard between you and SaaS."));kn("wifi","rookie",Ye("Which setting should you turn off when you leave home?","Auto-connect to open Wi-Fi","Your phone could join a fake network without asking you.",["The screen lock","Keep it on, always."],["Automatic updates","They keep you safe."],["Find My Phone","You need it if the phone is stolen."],"Choose your networks yourself."),Ye("A visitor asks for your home Wi-Fi. What is the safest way to share it?","Give the guest network","Guests get internet, but not your computers and cameras.",["Give the main password","They and their devices can then reach yours."],["Remove the password for the day","Your neighbours can join too."],["Log in on their phone and save it","This is the same as giving the password."],"Most routers can make a guest network."),Ye("Why should you use a VPN on hotel Wi-Fi?","It hides your traffic from others on that Wi-Fi","The VPN wraps your traffic in encryption.",["It makes the internet free","It does not change what you pay."],["It stops all viruses","A VPN is not an antivirus."],["It makes fake sites real","You can still land on a fake site."],"A VPN protects the road, not the place you visit."));kn("wifi","pro",Ye("Which Wi-Fi security standard protects best against offline password guessing?","WPA3","Its SAE handshake stops attackers from testing guesses offline.",["WEP","WEP was broken many years ago."],["WPA2-PSK","A captured handshake can be guessed offline."],["WPS","WPS is a weak way to join, not a standard for protection."],"WPA3 uses SAE."),Ye('An attacker sends fake "disconnect" frames so that phones keep dropping off the Wi-Fi. What is this?',"Deauthentication attack","It is often used to push people towards an evil twin.",["Bluejacking","Bluejacking sends messages over Bluetooth."],["War driving","War driving is searching for networks while moving."],["DNS poisoning","That changes the answers for web names."],"Protected management frames help stop it."),Ye("Which protocol should replace Telnet for managing a router?","SSH","SSH encrypts the login and the session.",["FTP","FTP moves files and is not encrypted."],["HTTP","HTTP is not encrypted."],["SNMPv1","SNMPv1 sends its community string in clear text."],"Telnet is port 23 and open to read. SSH is port 22 and encrypted."));kn("boss","rookie",Ye("Which habit protects you most if your laptop is stolen?","A screen lock and an encrypted disk","The thief gets a machine, but not your files.",["A nice laptop bag","It may even attract thieves."],["A sticker with your phone number","It may help you get it back, but it protects nothing."],["A louder ringtone","Laptops do not work like that."],"Encrypt it before it is stolen."),Ye("A stranger at an event offers to charge your phone from his laptop. What is the risk?","The cable can carry data too","A USB cable can move files as well as power.",["The phone will charge slowly","It may, but that is not the danger."],["Your battery will become his","That cannot happen."],["There is no risk at all","Data can move through the same cable."],"Use your own charger and a wall socket."),Ye("Someone sends you a video of your boss asking for a transfer. It looks real. What do you do?","Confirm with him another way","Fake video and voice are easy to make now.",["Send it, because you saw his face","A face on video is no longer proof."],["Send half","Half is still lost."],["Ask for a longer video","They can make a longer one."],"Agree on a way to check before you need it."));kn("boss","pro",Ye("Which document tells staff step by step how to handle one kind of incident?","Playbook","A playbook gives the steps for a specific case, such as phishing.",["Acceptable use policy","It says what users may do."],["Service level agreement","It sets the promised service quality."],["Risk register","It lists risks and their owners."],"Policy says what. Playbook says how."),Ye("What must be recorded each time evidence moves from one person to another?","Chain of custody","It proves that nobody changed the evidence along the way.",["Order of volatility","That is the order in which to collect evidence."],["Legal hold","A legal hold tells people to keep data."],["Root cause","That is why the incident happened."],"Who had it, when, and why."),Ye("Which evidence should you collect first from a running computer?","Memory (RAM)","It disappears when the power goes off.",["The hard disk","It keeps its data without power."],["Backup tapes","They will still be there next week."],["Printed documents","Paper does not disappear when you shut down."],"Collect what disappears fastest first."));var ei=(i,e,t,n,r,s,a)=>({t:i,a:e,why:t,w:[n,r],tip:s,bad:a});sr.push(ei("A recruiter on WhatsApp offers me a remote job. I must pay for training first. Should I pay?","Do not pay. Look for the job on the company's own site","The company had no such job. Real employers do not charge you to work.",["Pay for the training. It is an investment in your future","The recruiter blocked you after the payment."],["Ask for a discount","You paid less, but you still lost it."],"If you pay to get the job, you are the customer, not the worker.","The recruiter blocked me!"),ei('My neighbour wants my Wi-Fi password for "just one day". Should I give it?',"Give the guest network, and change its password later","She gets online, and your own devices stay separate.",["Give the main password. She is nice","Her son shared it with the whole street."],["Take the password off for the day, then put it back tomorrow","Strangers joined from the road."],"Guests belong on the guest network.","The whole street is on my Wi-Fi!"),ei("An app says I can read my partner's messages if I install it. Should I try it?","No. It is spying, and it may spy on you too","Apps like that often steal from the person who installs them.",["Install it quickly, read the messages, and remove it","It copied your own chats first."],["Install it on an old phone","You signed in with your account, so it got in anyway."],"An app made for spying does not care whom it spies on.","It is reading MY messages!"),ei("I got a job alert email with a file called CV_Form.exe. Should I open it?","Delete it. A form is never an .exe","An .exe file is a program. It would have taken control of your laptop.",["Open it. I need this job","It installed a password thief."],["Change the end of its name to .pdf, then open it","The new name does not make it safe."],"Look at the end of the file name.","My passwords are changing!"),ei("My little brother wants to download a free version of a paid game. Should I allow it?","Get it from the official store, or pick a free game","Cracked games are a common way to spread malware.",["Yes, everyone does it","The game came with a hidden miner, and the laptop now runs hot all day."],["Yes, but turn the antivirus off first so that it installs","That is exactly what the malware needed."],"If you do not pay for the crack, your computer does.","My laptop is so hot and slow!"),ei("An ATM asked me to insert my card, but the slot looks loose. Should I use it?","Use another ATM and tell the bank","A loose slot can be a skimmer that copies your card.",["Use it, but cover my PIN","Your PIN stayed secret, but the card was copied."],["Push the slot back in place and continue","The skimmer was still inside."],"If a machine looks touched, walk away.","Someone used my card in another city!"),ei("A client sent new bank details by email for a big payment. Should I pay to the new account?","Call the client on the number I already have","The client had not changed anything. Someone was in the email thread.",["Pay the new account, because the email came from the client","Their mailbox was hacked, and the money went to a thief."],["Reply to the email and ask","The thief answered."],"New bank details always need a phone call.","The client says no money came!"),ei("I want to post that my family is travelling for two weeks. Should I post it now?","Post the photos when we are back","Nobody needs to know that your house is empty.",["Post it now with the dates","Thieves read the dates too."],["Post it now, but show only the location","The location alone says that you are not at home."],"Share the memory, not the empty house.","Someone has been in my house!"),ei("My laptop says the disk is not encrypted. It holds client files. Should I care?","Turn encryption on today","If the laptop is stolen, the files stay unreadable.",["No, I have a password","A thief can remove the disk and read it elsewhere."],["Hide the client files in a secret folder","Hidden is not the same as protected."],"A login password alone does not protect a stolen disk.","They took my laptop with all the files!"),ei("My son's game friend, whom he has never met, wants our address to send a gift. Should we give it?","No. Block him, and talk with my son about it","You kept your home private, and your son knows he can tell you things.",["Yes, gifts are nice","Now a stranger knows where your child lives."],["Give the school address instead, so that home stays private","That is just as dangerous."],"Online friends do not need to know where a child lives.","He knows where we live!"),ei("I use my office laptop for everything, even my side business. Is that okay?","Keep them apart, on separate devices or accounts","A problem on one side does not reach the other.",["Yes, it saves money","A bad file from the side business reached the office."],["Yes, but use private browsing","Private browsing does not separate files or stop malware."],"One device, one job.","The office says I brought a virus!"),ei("An AI chatbot can write my report if I paste our customer list into it. Should I?","Remove the names and private details first","The chatbot helped, and no customer data left the company.",["Paste it all. It is only a robot","The data went to an outside company without permission."],["Paste it, then delete the chat","It had already been sent."],"Treat a chatbot like a stranger who is good at writing.","My manager is asking who shared the list!"));var sy="https://fxxnqdrmankpogtuiuqe.supabase.co/rest/v1/rpc/",ay="sb_publishable_gQV1yRqkXvhnqIzQOS8srQ_vHF7bGYS",vm=()=>{try{let i=localStorage.getItem("padipatrol.device");return i||localStorage.setItem("padipatrol.device",i=crypto.randomUUID()),i}catch{return null}};async function vd(i,e={}){let t=new AbortController,n=setTimeout(()=>t.abort(),9e3);try{let r=await fetch(sy+i,{method:"POST",headers:{apikey:ay,"Content-Type":"application/json"},body:JSON.stringify(e),signal:t.signal}),s=await r.json().catch(()=>null);if(!r.ok)throw Object.assign(new Error(s?.message||"Something went wrong. Try again."),{known:s?.code==="P0001"});return s}finally{clearTimeout(n)}}var ym=()=>vd("qz_game_top").catch(()=>null),xm=()=>{let i=vm();return i?vd("qz_game_start",{p_device:i}).catch(()=>null):Promise.resolve(null)};async function _m(i,e,t){try{return await vd("qz_game_submit",{p_run:i,p_device:vm(),p_name:e,p_score:t})}catch(n){throw new Error(n.known?n.message:"Could not send it. Check your network and try again.")}}var zc=[{id:"mfa",title:"Many sign-in prompts, then a login from abroad",sev:"High",urgent:4,asset:"ada.obi, Finance",about:"The sign-in system says one user refused several phone prompts, then approved one. The login came from a new country.",skills:["Reading sign-in logs","Prompt bombing","Closing stolen sessions"],tabs:[{n:"Sign-in log",lines:["07:58:12  ada.obi  OK        Lagos, NG       102.0.2.14     Office laptop   MFA approved","09:14:03  ada.obi  PASSWORD OK  Bucharest, RO  203.0.113.45  Linux, Chrome  MFA sent","09:14:21  ada.obi  DENIED    Bucharest, RO   203.0.113.45   Linux, Chrome   MFA denied by user","09:15:02  ada.obi  DENIED    Bucharest, RO   203.0.113.45   Linux, Chrome   MFA denied by user","09:15:40  ada.obi  DENIED    Bucharest, RO   203.0.113.45   Linux, Chrome   MFA denied by user","09:16:55  ada.obi  OK        Bucharest, RO   203.0.113.45   Linux, Chrome   MFA approved","09:20:11  ada.obi  OK        Lagos, NG       102.0.2.14     Office laptop   Session still active"]},{n:"Mailbox log",lines:["08:10:44  ada.obi  Send           To: suppliers@corp.example",'09:18:30  ada.obi  Search         "invoice" "bank details"   from 203.0.113.45','09:19:07  ada.obi  New-InboxRule  Move mail with "payment" to RSS Feeds   from 203.0.113.45',"09:21:50  ada.obi  Read           Invoice_4471.pdf   from 102.0.2.14"]},{n:"Call note",text:`Ada, by phone at 09:31:

"My phone kept asking me to approve a login. I pressed No three times. It would not stop, and I was in a meeting, so I pressed Yes. I am at my desk in Lagos. I have not travelled."`}],steps:[{k:"line",tab:0,q:"Click the log line where the attacker got in.",ok:[5],why:"At 09:16:55 the prompt was approved from Bucharest. Ada was in Lagos, so this is the attacker.",no:"Look for a login that worked, from a place where Ada was not."},{k:"one",q:"What do you do first?",o:[["End all her sessions and reset her password",1,"The attacker is logged out now, and the stolen password is useless."],["Reset her password only",0,"The attacker's open session still worked for another hour."],["Email Ada and ask her to be careful",0,"The attacker is reading that mailbox."],["Block Romania for the whole company",0,"They came back through another country."]]},{k:"line",tab:1,q:"The attacker left something behind in the mailbox. Click it.",ok:[2],why:'The rule hides every "payment" email, so Ada would not notice a fake invoice conversation.',no:"Look for something that keeps working after the attacker is gone."},{k:"one",q:"How do you stop this kind of attack next time?",o:[["Make people type a number shown on the login screen",1,'With number matching, a tired "Yes" no longer lets anyone in.'],["Turn the prompts off, because they annoy people",0,"Then a stolen password is enough on its own."],["Ask people to change passwords every week",0,"People choose weaker passwords, and the prompt problem stays."]]}],end:"The attacker already had the password, and kept sending prompts until Ada gave in. This is called MFA fatigue, or prompt bombing."},{id:"ransom",title:"File names changing fast on a shared server",sev:"Critical",urgent:6,asset:"FS-02, shared files",about:"The endpoint tool sees thousands of files being renamed on the file server. Staff say documents will not open.",skills:["Reading process logs","Isolating a machine","Order of response"],tabs:[{n:"Endpoint log",lines:["11:02:10  PC-118  outlook.exe      opened   Delivery_Note.docm","11:02:31  PC-118  winword.exe      started  powershell.exe (hidden window)","11:03:05  PC-118  powershell.exe   network  198.51.100.77:443","11:19:48  PC-118  svc-backup       logon    FS-02 (from PC-118)","11:21:15  FS-02   vssadmin.exe     deleted all shadow copies","11:21:40  FS-02   upd.exe          renamed  2,140 files to *.locked","11:22:40  FS-02   upd.exe          renamed  6,905 files to *.locked"]},{n:"Backup status",lines:["FS-02   Cloud backup   last good copy: today 02:00     separate account, cannot be deleted","FS-02   USB drive      last good copy: today 01:00     plugged in to FS-02","HR-01   Cloud backup   last good copy: today 02:10     separate account, cannot be deleted"]},{n:"Ransom note",text:`READ_ME.txt

Your files are locked. Pay within 48 hours or the price doubles.
Do not call anyone. Do not restart.`}],steps:[{k:"one",q:"Files are being locked right now. What is your first move?",o:[["Cut FS-02 and PC-118 off the network, but leave them on",1,"The locking stopped spreading, and the evidence in memory is safe."],["Switch both machines off at the wall",0,"It stopped, but the memory evidence was lost, and one disk was damaged."],["Run a full antivirus scan",0,"The scan took 40 minutes. The locking did not wait."],["Email everyone to save their work",0,"Another 20,000 files were locked while people read the email."]]},{k:"line",tab:0,q:"Where did it start? Click the first sign of the attack.",ok:[0],why:"A Word file with macros came by email to PC-118. Everything after it follows from that.",no:"Read the times. What came before everything else?"},{k:"line",tab:0,q:"Which line shows the attacker trying to stop you from recovering?",ok:[4],why:"Deleting shadow copies removes the quick way to restore files. It often comes just before the locking.",no:"Which action destroys copies of files?"},{k:"order",q:"Put the recovery in order.",o:["Reset svc-backup and other exposed accounts","Rebuild the infected machines from clean images","Restore from last night's cloud backup","Watch closely for the attacker coming back"],why:"If you restore before you lock the attacker out and clean up, the files get locked again."},{k:"one",q:"Your manager asks: should we just pay?",o:[["Advise against it. We have a clean copy. Tell legal and the police",1,"You restored from 02:00. Paying gives no promise, and marks you as someone who pays."],["Pay quickly, before the price doubles",0,"They took the money, and a third of the files stayed broken."],["Reply and bargain with them yourself",0,"That is a decision for management and legal, not for the desk."]]}],end:"One macro, one shared backup account, and a whole server. The cloud copy that nobody could delete saved the company."},{id:"phish",title:"Staff report a strange payroll email",sev:"Medium",urgent:3,asset:"214 mailboxes",about:"Three people pressed the Report button on an email about a payroll update.",skills:["Reading email headers","Finding who was caught","Cleaning up"],tabs:[{n:"Email",text:`From: HR Payroll <payroll@corp.example>
Subject: ACTION NEEDED: confirm your bank details today

Dear staff,
Salaries for this month are on hold. Confirm your account before 5 pm:
https://corp-payroll.example.net/login

HR Payroll Team`},{n:"Headers",lines:["From: HR Payroll <payroll@corp.example>","Reply-To: hr.payroll.desk@mailbox.example","Return-Path: <bounce@bulk-sender.example.net>","Received: from bulk-sender.example.net (192.0.2.88)","Authentication-Results: spf=fail; dkim=none; dmarc=fail (corp.example)","X-Priority: 1 (Highest)"]},{n:"Web log",lines:["10:06:12  bisi.a     GET   corp-payroll.example.net/login     200","10:06:55  bisi.a     POST  corp-payroll.example.net/login     302","10:09:31  musa.k     GET   corp-payroll.example.net/login     200","10:12:02  chidi.n    GET   corp-payroll.example.net/login     200","10:12:48  chidi.n    POST  corp-payroll.example.net/login     302","10:20:17  zainab.y   GET   corp-payroll.example.net/login     BLOCKED"]}],steps:[{k:"line",tab:1,q:"Click the header line that proves the email did not come from your company.",ok:[4],why:"SPF, DKIM and DMARC all fail for corp.example, so the server was not allowed to send as you.",no:"Anyone can type a From name. Which line is a check done by the mail system?"},{k:"many",q:"Who most likely typed a password into the fake page? Tick everyone.",o:[["bisi.a",1],["musa.k",0],["chidi.n",1],["zainab.y",0]],why:"POST means that something was sent to the page. Musa only opened it, and Zainab was blocked."},{k:"order",q:"Put the clean-up in order.",o:["Block the fake site and the sender","Remove the email from all 214 mailboxes","Reset passwords and end sessions for the people who were caught","Tell all staff what happened, and thank those who reported it"],why:"Stop new victims first, then help the ones who were caught, then teach everyone."},{k:"one",q:'Chidi is afraid and says, "Am I in trouble?" What do you say?',o:[['"No. Thank you for telling us. Let us fix it together"',1,"Next time, he will report in one minute instead of hiding it."],['"Yes, this goes to your manager"',0,"Nobody reported the next phishing email."],["Nothing. Close the ticket",0,"He had used the same password for his bank, and nobody told him to change it."]]}],end:"Opening a page is not the same as giving it a password. The web log told you who really needed help."},{id:"scan",title:"One machine is touching every server",sev:"High",urgent:1,asset:"10.20.0.15",about:"The firewall sees one internal machine trying many ports on 60 servers. It looks like an attacker looking around.",skills:["Checking before acting","False positives","Tuning an alert"],tabs:[{n:"Firewall log",lines:["13:00:01  10.20.0.15  ->  10.20.1.10   ports 1-1024   allowed","13:00:09  10.20.0.15  ->  10.20.1.11   ports 1-1024   allowed","13:00:17  10.20.0.15  ->  10.20.1.12   ports 1-1024   allowed","13:08:22  10.20.0.15  ->  10.20.1.70   ports 1-1024   allowed","13:08:30  10.20.0.15  no further traffic"]},{n:"Asset list",lines:["10.20.0.12   print-01     Printer server          owner: IT Support","10.20.0.15   vulnscan-01  Vulnerability scanner   owner: Security team","10.20.0.19   cctv-01      Camera recorder         owner: Facilities"]},{n:"Change calendar",lines:["Mon 22:00   Router update            approved   Network team","Thu 13:00   Monthly server scan      approved   Security team","Sat 08:00   Power test, Building B   approved   Facilities"]}],steps:[{k:"line",tab:1,q:"What is this machine? Click it in the asset list.",ok:[1],why:"10.20.0.15 is your own vulnerability scanner.",no:"Match the address in the alert."},{k:"line",tab:2,q:"It is Thursday, 13:00. Was this planned? Click the proof.",ok:[1],why:"The monthly scan was approved for exactly this time.",no:"Match the day and the time."},{k:"one",q:"What do you do with the alert?",o:[["Close it as expected activity, and write down why",1,"The next analyst can see your proof in ten seconds."],["Isolate the machine to be safe",0,"The monthly scan failed, and 60 servers went unchecked."],["Close it without a note",0,"The next analyst had to do all the work again."],["Wake the security manager",0,"She was not happy."]]},{k:"one",q:"This alert fires every month. What is the best fix?",o:[["Leave this scanner out of the rule, during its approved window only",1,"Less noise, and you still see it if someone misuses the scanner at 3 am."],["Turn the rule off",0,"Two weeks later, a real attacker scanned the network, and nobody saw it."],["Leave it. Analysts can ignore it",0,"People who ignore alerts every month also ignore the real one."]]}],end:"Not every scary alert is an attack. A good analyst proves it, writes it down, and makes the rule better."},{id:"cloud",title:"Customer files can be read by anyone",sev:"High",urgent:5,asset:"Storage: customer-forms",about:"A cloud check says that a storage folder with customer forms is open to the whole internet.",skills:["Reading cloud logs","Working out what leaked","Who must be told"],tabs:[{n:"Cloud log",lines:["Mon 16:20  dev-contractor  CreateFolder   customer-forms","Mon 16:41  dev-contractor  SetAccess      customer-forms   public = TRUE","Tue 02:13  anonymous       ListFiles      customer-forms   from 198.51.100.9","Tue 02:14  anonymous       GetFile        1,240 files      from 198.51.100.9","Tue 09:05  cloud-check     Alert          customer-forms is public"]},{n:"Sample file",text:`form_00218.pdf

Full name, phone number, home address, date of birth, photo of ID card`},{n:"Chat",text:`dev-contractor, Monday 16:39:
"The website cannot load the forms. I will open the folder so I can test. I will close it later."`}],steps:[{k:"one",q:"What is your first move?",o:[["Make the folder private now, and keep the logs",1,"The leak is closed, and you can still prove what happened."],["Delete the folder",0,"You destroyed the evidence and the customers' forms."],["Message the contractor and wait",0,"He was asleep. The folder stayed open for six more hours."]]},{k:"line",tab:0,q:"Click the line that shows the mistake.",ok:[1],why:'On Monday at 16:41, public access was turned on "to test".',no:"Which action changed who can read the folder?"},{k:"line",tab:0,q:"Did anyone take the files? Click the proof.",ok:[3],why:"Someone unknown downloaded 1,240 files at 02:14. This is a real leak, not only a risk.",no:"Looking at a list is not the same as taking the files."},{k:"many",q:"Who needs to hear about this today? Tick all.",o:[["The data protection officer",1],["Your manager and legal",1],["The public, on Twitter, from your own account",0],["The team that owns the website",1]],why:"ID cards were taken. In Nigeria, a leak that puts people at risk must be reported to the regulator within 72 hours, so the right people need to know today."},{k:"one",q:"How do you stop the next one?",o:[["Block public folders by default for every account",1,"Now one tired person cannot open a folder to the world."],["Ask developers to be more careful",0,"They were careful until the next deadline."],["Stop using the cloud",0,"The same mistake can happen on your own server."]]}],end:'"I will close it later" is how many leaks begin. The bad guys found it in under ten hours.'},{id:"ssh",title:"A web server is talking to an unknown address",sev:"High",urgent:5,asset:"WEB-03, public website",about:"WEB-03 is sending traffic to an address nobody knows, every five minutes.",skills:["Reading Linux logs","Finding what was left behind","Rebuild or clean"],tabs:[{n:"auth.log",lines:["03:11:07  sshd  Failed password for admin from 203.0.113.200","03:11:09  sshd  Failed password for admin from 203.0.113.200","03:11:12  sshd  Failed password for admin from 203.0.113.200","03:26:44  sshd  Accepted password for deploy from 203.0.113.200","03:27:30  sudo  deploy : COMMAND=/usr/bin/crontab -e","08:00:02  sshd  Accepted publickey for tolu from 10.20.4.8"]},{n:"crontab",lines:["0 1 * * *      /opt/site/rotate-logs.sh","30 2 * * 0     /opt/site/weekly-backup.sh","*/5 * * * *    /tmp/.x/sync.sh"]},{n:"Network log",lines:["08:05:00  WEB-03 -> 192.0.2.66:8443     1.2 KB","08:06:41  WEB-03 -> 10.20.1.30:5432     14 KB    (own database)","08:10:00  WEB-03 -> 192.0.2.66:8443     1.2 KB","08:15:00  WEB-03 -> 192.0.2.66:8443     1.2 KB"]}],steps:[{k:"line",tab:0,q:"Click the line where the attacker got in.",ok:[3],why:'After many failures, the same address logged in as "deploy" with a password.',no:"You want a login that worked, from the address that kept failing."},{k:"line",tab:1,q:"Something runs every five minutes. Click it.",ok:[2],why:"A hidden folder in /tmp, run every five minutes. It matches the traffic you saw.",no:"Match it to the times in the network log."},{k:"order",q:"Put your response in order.",o:["Move the website to a clean spare server","Isolate WEB-03 and copy its disk and memory","Change the deploy password and any keys on that server","Rebuild WEB-03 from a clean image"],why:"Keep customers online, cut the attacker off and save the proof, close the door, then start clean."},{k:"one",q:'A colleague says: "Just delete the script, it is faster." What do you say?',o:[['"No. We rebuild. We cannot know what else they changed"',1,"The rebuild took two hours. The attacker had hidden a second way in, and it is gone too."],['"Good idea, delete it"',0,"The second way in was still there. They came back on Friday."],['"Leave it and watch"',0,"They read the customer database while you watched."]]},{k:"one",q:"What would have stopped this?",o:[["Allow keys only for SSH, and only from the office network",1,"There is no password left to guess, and nobody outside can knock."],["Rename the admin account",0,'They got in through "deploy", not "admin".'],["A longer welcome message",0,"Attackers do not read it."]]}],end:"A guessed password at 3 am, one line in crontab, and a quiet beat every five minutes. Small, regular traffic is worth a look."}];var dt,Ur,ar,Hc,go=!0,oy,Gc=0,ua=0,vo=0,ps=i=>440*2**((i-69)/12);function Bt(i,e,t,n="sine",r=.2,s,a=Ur){let o=dt.createOscillator(),c=dt.createGain();o.type=n,o.frequency.setValueAtTime(i,e),s&&o.frequency.exponentialRampToValueAtTime(s,e+t),c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(r,e+.008),c.gain.exponentialRampToValueAtTime(1e-4,e+t),o.connect(c).connect(a),o.start(e),o.stop(e+t+.05)}var Vc;function Fr(i,e,t,n,r="highpass",s=Ur){let a=dt.createBufferSource(),o=dt.createBiquadFilter(),c=dt.createGain();a.buffer=Vc,o.type=r,o.frequency.value=n,c.gain.setValueAtTime(t,i),c.gain.exponentialRampToValueAtTime(1e-4,i+e),a.connect(o).connect(c).connect(s),a.start(i,Math.random()),a.stop(i+e)}var ly=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],yd=[0,,,0,,,7,,0,,12,,,10,,7];function cy(){for(;ua<dt.currentTime+.15;){let i=Gc%16,e=ly[Math.floor(Gc/16)%4],t=ua,n=e[0]-24;i%4===0&&Bt(110,t,.22,"sine",.34,45,ar),Fr(t,.05,i%2?.05:.025,7500,"highpass",ar),(i===4||i===12)&&Fr(t,.12,.06,1800,"bandpass",ar),yd[i]!==void 0&&(Gc%64>15||vo)&&Bt(ps(n+yd[i]+12),t,.3,"triangle",.3,ps(n+yd[i]+11.6),ar),(i===0||i===6||i===11)&&e.forEach((r,s)=>Bt(ps(r+(vo?0:12)),t+s*.012,.5,"triangle",.035,null,ar)),vo&&i%2===0&&Bt(ps(n+24+(i%8?0:1)),t,.12,"sawtooth",.03,null,ar),ua+=vo?.125:.134,Gc++}}var ke={start(){if(dt){dt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;dt=new i,Ur=dt.createGain(),Ur.gain.value=go?.7:0;let e=dt.createDynamicsCompressor();Ur.connect(e).connect(dt.destination),ar=dt.createGain(),ar.gain.value=.5,ar.connect(Ur),Vc=dt.createBuffer(1,dt.sampleRate*2,dt.sampleRate);let t=Vc.getChannelData(0);for(let a=0;a<t.length;a++)t[a]=Math.random()*2-1;let n=dt.createBufferSource();n.buffer=Vc,n.loop=!0;let r=dt.createBiquadFilter();r.type="bandpass",r.frequency.value=500;let s=dt.createGain();s.gain.value=0,n.connect(r).connect(s).connect(Ur),n.start(),Hc={f:r,g:s},ua=dt.currentTime+.1,oy=setInterval(()=>{dt.state==="running"&&(ua<dt.currentTime-.5&&(ua=dt.currentTime),cy())},50)},pause(i){dt&&(i?dt.suspend():dt.resume())},toggle(){return go=!go,dt&&Ur.gain.setTargetAtTime(go?.7:0,dt.currentTime,.05),go},tense(i){vo=i},wind(i){Hc&&(Hc.g.gain.setTargetAtTime(i*.11,dt.currentTime,.1),Hc.f.frequency.setTargetAtTime(350+i*700,dt.currentTime,.1))},play(i){if(!dt||dt.state!=="running")return;let e=dt.currentTime;({shot(){Bt(900,e,.12,"square",.05,260)},hit(){Bt(320,e,.1,"square",.08,90),Fr(e,.08,.1,1500,"bandpass")},boom(){Bt(150,e,.5,"sine",.4,32),Fr(e,.5,.28,700,"lowpass")},hurt(){Bt(200,e,.25,"sawtooth",.12,70)},ring(){Bt(988,e,.1,"triangle",.14),Bt(1319,e+.07,.2,"triangle",.14)},right(){[72,76,79,84].forEach((t,n)=>Bt(ps(t),e+n*.08,.35,"triangle",.2))},wrong(){Bt(233,e,.3,"triangle",.22,175),Bt(185,e+.2,.45,"triangle",.22,130)},open(){[60,67,72].forEach((t,n)=>Bt(ps(t),e+n*.06,.3,"sine",.15))},alarm(){for(let t=0;t<3;t++)Bt(660,e+t*.34,.16,"square",.05),Bt(495,e+t*.34+.17,.16,"square",.05)},win(){[60,64,67,72,76,79,84].forEach((t,n)=>Bt(ps(t),e+n*.1,.7,"triangle",.2))},crash(){Fr(e,1.9,.5,420,"lowpass"),Fr(e+.1,1.1,.16,1400,"bandpass"),Bt(85,e,1.3,"sine",.45,26)},power(){Bt(180,e,.4,"sawtooth",.12,720),Fr(e,.3,.1,900,"bandpass")},dash(){Fr(e,.28,.2,1100,"bandpass"),Bt(300,e,.2,"sine",.1,900)},talk(){[523,659,587].forEach((t,n)=>Bt(t,e+n*.07,.08,"triangle",.12))},click(){Bt(620,e,.06,"sine",.12)}})[i]()}};var Be=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},xd=i=>{i=i.slice();for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i};function bm(i,{easy:e,onEnd:t,onQuit:n}){let r={score:0,damage:0,first:0,steps:0,done:[],miss:[]},s=Date.now(),a=null,o=0,c=0,l=0,h,u;i.replaceChildren(),i.hidden=!1;let d=Be("header","dk-bar"),p=Be("b","","Security desk"),g=Be("span","dk-time"),v=Be("span","dk-sc"),f=Be("div","dk-dm"),y=Be("button","","Leave");f.innerHTML="<span>Damage</span><div><i></i></div>",d.append(p,g,v,f,y);let x=Be("main","dk-main");i.append(d,x),y.onclick=()=>{clearInterval(u),i.hidden=!0,i.replaceChildren(),n()};let m=()=>{let te=Math.floor((Date.now()-s)/1e3);g.textContent=`${String(Math.floor(te/60)).padStart(2,"0")}:${String(te%60).padStart(2,"0")}`};u=setInterval(m,1e3),m();let b=()=>{v.textContent=r.score.toLocaleString("en")+" points",f.querySelector("i").style.width=r.damage+"%",f.classList.toggle("bad",r.damage>=50)},M=()=>zc.filter(te=>!r.done.includes(te.id));function E(){a=null,b(),x.className="dk-main q",x.replaceChildren();let te=M();if(!te.length)return Me();x.append(Be("h2","",r.done.length?`${te.length} alert${te.length>1?"s":""} left`:"Your shift has started"),Be("p","",r.done.length?"Which one next? Open the most dangerous one first.":`You are the security analyst on duty. ${te.length} alerts are waiting. Read them all, then open the most dangerous one first.`));let le=Be("div","dk-q");(h||=xd(zc)).filter(ae=>te.includes(ae)).forEach(ae=>{let j=Be("button");j.append(Be("span","sev "+ae.sev.toLowerCase(),ae.sev),Be("b","",ae.title),Be("span","as",ae.asset),Be("span","ab",ae.about)),j.onclick=()=>D(ae),le.append(j)}),x.append(le),x.querySelector("button").focus({preventScroll:!0}),i.scrollTop=0}function D(te){let le=Math.max(...M().map(j=>j.urgent)),ae=te.urgent===le;a=te,o=0,c=0,l=0,ae?r.score+=100:r.damage=Math.min(100,r.damage+4),ke.play(ae?"ring":"click"),V(ae?"Good choice. This is the most urgent alert here. +100":"Another alert was more urgent, so it did some damage while it waited.",ae)}let z,N;function V(te,le){b(),x.className="dk-main c",x.replaceChildren(),z=Be("section","dk-ev"),N=Be("section","dk-task"),x.append(z,N),i.scrollTop=0;let ae=a.steps[o];ae?.k==="line"&&(c=ae.tab),W(),N.append(Be("span","dk-case",`${a.title}`)),te&&N.append(Be("p","dk-msg "+(le?"g":"r"),te)),o||N.append(Be("p","ab",a.about)),G(ae)}function W(){let te=a.steps[o],le=te?.k==="line";z.replaceChildren();let ae=Be("div","dk-tabs");a.tabs.forEach(($,xe)=>{let _e=Be("button",xe===c?"on":"",$.n);_e.onclick=()=>{c=xe,ke.play("click"),W()},ae.append(_e)}),z.append(ae);let j=a.tabs[c],he=Be("div","dk-log"+(j.text?" txt":""));j.text?he.textContent=j.text:j.lines.forEach(($,xe)=>{let _e=Be(le&&te.tab===c&&!te.shut?"button":"div","ln");_e.append(Be("i","",String(xe+1)),Be("span","",$)),te?.hit?.includes(xe)&&te.tab===c&&_e.classList.add("hit"),_e.tagName==="BUTTON"&&(_e.onclick=()=>q(te,xe,_e)),he.append(_e)}),z.append(he)}function G(te){delete te.shut,delete te.hit,l=0,N.append(Be("small","",`Step ${o+1} of ${a.steps.length}`),Be("h2","",te.q));let le=Be("div","dk-a");if(N.append(le),te.k==="line"&&le.append(Be("p","dk-tip","Pick the line in the evidence.")),W(),te.k==="one"&&xd(te.o).forEach(ae=>{let j=Be("button","",ae[0]);j.onclick=()=>{j.disabled=!0,ae[1]?(j.classList.add("ok"),re(le),ge(te,ae[2])):(j.classList.add("no"),ee(te,ae[2],ae[0]))},le.append(j)}),te.k==="many"){let ae=new Set;te.o.forEach((he,$)=>{let xe=Be("button","tick",he[0]);xe.setAttribute("aria-pressed","false"),xe.onclick=()=>{ae.has($)?ae.delete($):ae.add($),xe.classList.toggle("on",ae.has($)),xe.setAttribute("aria-pressed",ae.has($))},le.append(xe)});let j=Be("button","main","Confirm");j.onclick=()=>{if(!ae.size)return;if(te.o.every(($,xe)=>!!$[1]===ae.has(xe)))[...le.children].forEach(($,xe)=>te.o[xe]?.[1]&&$.classList.add("ok")),re(le),ge(te,te.why);else{let $=te.o.some((_e,T)=>_e[1]&&!ae.has(T)),xe=te.o.some((_e,T)=>!_e[1]&&ae.has(T));ee(te,$&&xe?"One is missing, and one should not be there.":$?"Someone or something is missing.":"One of these should not be there.")}},le.append(j)}if(te.k==="order"){let ae=[],j=xd(te.o);j.every((he,$)=>he===te.o[$])&&(j=[j[1],j[0],...j.slice(2)]),le.append(Be("p","dk-tip","Tap them from first to last.")),j.forEach(he=>{let $=Be("button","ord");$.append(Be("i","",""),Be("span","",he)),$.onclick=()=>{te.o[ae.length]===he?(ae.push(he),$.firstChild.textContent=ae.length,$.classList.add("ok"),$.disabled=!0,ke.play("ring"),ae.length===te.o.length&&ge(te,te.why)):($.classList.add("shake"),setTimeout(()=>$.classList.remove("shake"),400),ee(te,"Something else has to happen before that."))},le.append($)})}}let re=te=>[...te.children].forEach(le=>le.disabled=!0);function q(te,le,ae){te.ok.includes(le)?(te.hit=te.ok,te.shut=!0,W(),ge(te,te.why)):(ae.classList.add("miss"),ae.disabled=!0,ee(te,te.no))}function Y(te,le){N.querySelector(".dk-note")?.remove();let ae=Be("div","dk-note "+(le?"g":"r"));return ae.setAttribute("role","status"),ae.append(Be("b","",le?te[0]:"Not quite"),Be("p","",te[1])),N.append(ae),ae}function ee(te,le,ae){l++,r.damage=Math.min(100,r.damage+(te.k==="one"?9:5)),b(),ke.play("wrong"),l===1&&r.miss.push({t:te.q,a:ae?`You chose: ${ae}`:"You needed another try",why:le}),Y(["",le+(e||l>1?" Try again.":"")],!1).scrollIntoView({block:"nearest",behavior:"smooth"})}function ge(te,le){r.steps++,l||r.first++;let ae=Math.max(50,300-l*100);r.score+=ae,b(),ke.play("right");let j=Y([`Right. +${ae}`,le],!0),he=Be("button","main",o+1<a.steps.length?"Next step":"Close the case");he.onclick=()=>{o++,o<a.steps.length?V():ce()},j.append(he),he.focus({preventScroll:!0}),j.scrollIntoView({block:"nearest",behavior:"smooth"})}function ce(){r.done.push(a.id),r.score+=200,b(),ke.play("win"),x.className="dk-main e",x.replaceChildren(Be("h2","","Case closed. +200"),Be("p","big",a.end));let te=Be("div","dk-sk");te.append(Be("span","","You practised:")),a.skills.forEach(he=>te.append(Be("b","",he)));let le=Be("button","main",M().length?"Back to the alerts":"End my shift");le.onclick=E;let ae=Be("button","","End my shift now");ae.onclick=Me;let j=Be("div","go");j.append(le),M().length&&j.append(ae),x.append(te,j),le.focus(),i.scrollTop=0}function Me(){clearInterval(u),r.score+=Math.round((100-r.damage)*5*r.done.length/zc.length),r.secs=Math.round((Date.now()-s)/1e3),i.hidden=!0,i.replaceChildren(),t(r)}return E(),{S:r,get step(){return a?.steps[o]},close:()=>clearInterval(u)}}var da={rush:"2-minute rush",survive:"Survival",daily:"Daily challenge",soc:"Security desk",patrol:"Patrol",open:"Open city"},bd=()=>location.origin+location.pathname.replace(/index\.html$/,""),yo='Gabarito, "Trebuchet MS", sans-serif',Wc=i=>String(i||"").replace(/[^\p{L}\p{N} .'-]/gu,"").trim().slice(0,14),Mm=()=>bd().replace(/^https?:\/\//,"").replace(/\/$/,""),Md=(i,e,t,n,r)=>`${bd()}?m=${i}&s=${e}${r?`&v=${r.right}-${r.adv}-${r.bots}${r.q.length?"&q="+r.q.slice(0,12).join(","):""}`:""}${n==="pro"?"&l=pro":""}${t?"&by="+encodeURIComponent(t):""}`,Sm=i=>`${bd()}?ask=${i}`;function Tm(){let i=new URLSearchParams(location.search),e=i.get("m"),t=Math.floor(Number(i.get("s"))),n=/^(\d{1,3})-(\d{1,3})-(\d{1,4})$/.exec(i.get("v")||""),r=(i.get("q")||"").split(",").filter(s=>/^[a-z]+(\.[a-z]+)?\.\d+$/.test(s)).slice(0,12);return{ask:i.get("ask")||"",duel:da[e]&&e!=="open"&&t>0&&t<1e7?{m:e,s:t,l:i.get("l")==="pro"?"pro":"rookie",by:Wc(i.get("by")),v:n&&{right:+n[1],adv:+n[2],bots:+n[3]},q:r}:null}}var qc=()=>new Date(Date.now()+36e5).toISOString().slice(0,10);function Em(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function wm(i,e,t){let n=[],r="";for(let s of e.split(" "))r&&i.measureText(r+" "+s).width>t?(n.push(r),r=s):r=r?r+" "+s:s;return n.push(r),n}function Am(i){let e=document.createElement("canvas");e.width=1080,e.height=1920;let t=e.getContext("2d");if(t.fillStyle="#06130f",t.fillRect(0,0,1080,1920),i){let n=Math.max(1080/i.width,1920/i.height);t.drawImage(i,(1080-i.width*n)/2,(1920-i.height*n)/2,i.width*n,i.height*n)}return[e,t]}function Cm(i,e,t,n){i.save(),i.translate(e,t),i.scale(n/100,n/100),i.lineCap=i.lineJoin="round",i.lineWidth=11,i.strokeStyle="#fff",i.beginPath(),i.arc(46,46,30,0,7),i.stroke(),i.fillStyle="#19c37d";for(let r of[37,55])i.beginPath(),i.arc(r,40,4.8,0,7),i.fill();i.strokeStyle="#19c37d",i.lineWidth=9.5,i.stroke(new Path2D("M36 54Q46 64 56 54L82 82")),i.restore()}var Dn=(i,e,t,n,r,s,a=800,o="center")=>{i.font=`${a} ${r}px ${yo}`,i.fillStyle=s,i.textAlign=o,i.fillText(e,t,n)},_d=(i,e,t,n,r,s,a)=>{i.fillStyle=a,i.beginPath(),i.roundRect(e,t,n,r,s),i.fill()};function Rm(i,e){_d(i,90,1640,900,150,44,"#19c37d"),Dn(i,e,540,1708,50,"#04140d",800);let t=46;for(i.font=`800 ${t}px ${yo}`;i.measureText(Mm()).width>820;)i.font=`800 ${--t}px ${yo}`;Dn(i,Mm(),540,1764,t,"#04140d",700)}function Im(i,e){let[t,n]=Am(i),r=n.createLinearGradient(0,0,0,1920);r.addColorStop(0,"#06130fd9"),r.addColorStop(.3,"#06130f40"),r.addColorStop(.5,"#06130f66"),r.addColorStop(.72,"#06130ff2"),n.fillStyle=r,n.fillRect(0,0,1080,1920),Cm(n,330,96,92),Dn(n,"Padi Patrol",434,164,66,"#fff",900,"left"),Dn(n,da[e.mode]+(e.day?`, ${e.day}`:""),540,268,46,"#ffc53d",700),e.name&&Dn(n,`${e.name} scored`,540,1080,58,"#fff",700),n.shadowColor="#000a",n.shadowBlur=30,Dn(n,e.score.toLocaleString("en"),540,1290,230,"#ffc53d",900),n.shadowBlur=0,Dn(n,e.rank,540,1372,54,"#7dffc4",800);let s=900/e.stats.length;return e.stats.forEach(([a,o],c)=>{Dn(n,String(a),90+s*(c+.5),1482,64,"#fff",800),Dn(n,o,90+s*(c+.5),1530,34,"#b9d2c7",500)}),Rm(n,"Can you beat me? Play free"),t}function Pm(i,e,t){let[n,r]=Am(i);r.fillStyle="#06130fb8",r.fillRect(0,0,1080,1920),Cm(r,330,96,92),Dn(r,"Padi Patrol",434,164,66,"#fff",900,"left"),Dn(r,"What would you do?",540,280,54,"#ffc53d",800);let s=66,a;do r.font=`800 ${s}px ${yo}`,a=wm(r,e.t,880),s-=4;while(a.length*(s+14)>560);s+=4;let o=400;a.forEach(u=>{Dn(r,u,90,o,s,"#fff",800,"left"),o+=s+14});let c=1600-o-20,l=Math.min(210,c/t.length-24),h=["#17728a","#b56a00","#c43d4b","#4b55c4"];return o+=6,t.forEach((u,d)=>{_d(r,80,o,920,l,34,h[d]),_d(r,104,o+l/2-38,76,76,20,"#0003"),Dn(r,"ABCD"[d],142,o+l/2+18,50,"#fff",800);let p=46,g;do r.font=`700 ${p}px ${yo}`,g=wm(r,u,760),p-=3;while(g.length*(p+8)>l-24);p+=3,g.forEach((v,f)=>Dn(r,v,210,o+l/2+p*.34+(f-(g.length-1)/2)*(p+6),p,"#fff",700,"left")),o+=l+24}),Rm(r,"Tap the link for the answer"),n}var hy=i=>new Promise(e=>i.toBlob(e,"image/jpeg",.9));async function wd(i,e,t,n,r){let s=await hy(e),a=URL.createObjectURL(s),o=new File([s],r,{type:"image/jpeg"}),c=`${t} ${n}`;i.innerHTML='<div class="shr"><img alt="The picture to share"><div class="shb"></div></div>',i.querySelector("img").src=a;let l=i.querySelector(".shb"),h=(g,v,f)=>{let y=document.createElement("button");return y.textContent=g,f&&(y.className="main"),y.onclick=()=>v(y),l.append(y),y},u=async(g,v)=>{let f=g.textContent;try{await navigator.clipboard.writeText(v),g.textContent="Copied"}catch{g.textContent="Could not copy"}setTimeout(()=>g.textContent=f,1800)},d=navigator.canShare?.({files:[o]});d&&h("Share picture",async()=>{try{await navigator.share({files:[o],text:c})}catch{}},!0),h("Save picture",()=>{let g=document.createElement("a");g.href=a,g.download=r,g.click()},!d),h("Send on WhatsApp",()=>window.open("https://wa.me/?text="+encodeURIComponent(c),"_blank","noopener")),h("Copy link",g=>u(g,c));let p=document.createElement("p");p.textContent="For your Status: post the picture, and paste the link as the caption.",l.append(p)}var me=i=>document.getElementById(i),Ht=document.body,Od=/[?&]test/.test(location.search),gs=matchMedia("(prefers-reduced-motion:reduce)").matches,fr=matchMedia("(pointer:coarse)").matches;fr&&Ht.classList.add("touch");var en=(i,e,t)=>Math.min(t,Math.max(e,i)),kt=(i=0,e=0,t=0)=>new A(i,e,t),Cd=i=>{for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i},At={get(i){try{return JSON.parse(localStorage.getItem("padipatrol."+i))}catch{return null}},set(i,e){try{localStorage.setItem("padipatrol."+i,JSON.stringify(e))}catch{}}},Un;try{Un=new Ic({canvas:me("view"),antialias:!fr,powerPreference:"high-performance"})}catch{throw me("loadt").textContent="This device or browser cannot show 3D graphics. Try the latest Chrome, Edge or Safari, and check that hardware acceleration is on.",new Error("no webgl")}Un.toneMapping=Zs;Un.toneMappingExposure=1.12;var bt=new zs,Oe=new yn(62,1,.3,5e3);bt.fog=new Oa(us.fog,.0011);var Om=new Xs("#ffc48a",3.1);Om.position.copy(Qt.uSun.value).multiplyScalar(100).setY(45);var zm=new Xs("#7fd6e8",1.5);zm.position.set(60,40,60);bt.add(Om,zm,new no("#8fb9c4","#7a4a3c",1.25));var Mn,Lm,gi=At.get("q")??(fr?1:2);function To(){let i=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,[1,1.35,1.75][gi]);Un.setPixelRatio(t),Un.setSize(i,e,!1),Oe.aspect=i/e,Oe.updateProjectionMatrix(),Mn?.dispose(),Mn=null,gi&&(Mn=new Dc(Un,new sn(i*t,e*t,{type:Pn,samples:gi>1?4:0})),Mn.setPixelRatio(t),Mn.setSize(i,e),Mn.addPass(new Nc(bt,Oe)),Lm=new aa(new fe(i/2,e/2),.42,.55,.92),Mn.addPass(Lm),Mn.addPass(new Uc))}addEventListener("resize",To);var ur,Mt,He,zi,pn,Rd,ut,nt=[],vs=[],Nn=[],vi=[],ue=kt(0,90,60),Yt=kt(),It=Math.PI*.15,ii=0,dr=It,yi=0,Xc=62,Fi=kt(),I={mode:"menu",lvl:"rookie",idx:-1,order:[],score:0,streak:0,chain:0,chainT:0,bestChain:0,time:120,lives:3,wave:0,gap:0,city:100,shield:100,asked:0,right:0,missed:[],need:2,got:0,used:new Set,bag:[],t:0,best:0,stopped:0},ze="none",bn=0,zt=!1,fn=null,tn=kt(),uy=1,Yn=!1,fa=0,Id=0,hr=0,Pd=16,Xn={dash:0,spin:0,slam:0,power:0,wall:0,freeze:0,hole:0,drones:0},zd={dash:.9,spin:1.3,slam:2.2,power:3,wall:12,freeze:14,hole:18,drones:22},ys=new Set,ni=kt(0,0,-1),jc=kt(),lr=0,Sd=0,xo=0,pa=!1,ti=!1,on=null,Ld=1,Hm=-9,Bi=0,_o=0,Br=null,jn=null,ch=[],An=Tm(),Eo=()=>I.mode!=="patrol"&&I.mode!=="menu",$c=()=>I.mode==="rush"||I.mode==="daily",Qc=()=>Eo()?1+Math.min(4,Math.floor(I.chain/5))*.5:1;function kd(i){Eo()&&(I.chain++,I.chainT=4,I.bestChain=Math.max(I.bestChain,I.chain)),I.score+=Math.round(i*Qc())}var hh=(...i)=>{i[0]!=="fly"&&jd(),Ht.className=[fr||Ht.classList.contains("touch")?"touch":"",...i].join(" ").trim()},km,Ot=(i,e="",t=2300)=>{let n=me("toast");n.textContent=i,n.className="on "+e,clearTimeout(km),km=setTimeout(()=>n.className=e,t)},Gm=new Ri(.2,2.4,4,8).rotateX(Math.PI/2),Hd=new gt({color:"#3dffb0",fog:!1});Hd.color.multiplyScalar(2.6);var Vm=new yt(.8,12,10),Wm=new Vn({color:"#5c0010",emissive:"#ff1030",emissiveIntensity:.75,roughness:.25,fog:!1}),qm=new Ut(4.2,.38,12,44),Gd=new gt({color:"#ffc53d"});Gd.color.multiplyScalar(1.6);function Or(i,e){let t=fm(Rd);t.scale.setScalar(1.35),bt.add(t),nt.push({m:t,hp:3,a:Math.random()*6.28,r:e*(.8+Math.random()*.5),y:(Math.random()-.5)*13,v:(.35+Math.random()*.4)*(Math.random()<.5?-1:1),t:1.5+Math.random()*3,at:i,in:0})}var Xm=(i,e,t=30,n=1,r=4)=>{let s=new Le(Vm,Wm);s.position.copy(i),s.scale.setScalar(n),bt.add(s),Nn.push({m:s,d:e,v:t,t:r})},Oi=(i,e)=>{bt.remove(i[e].m),i.splice(e,1)},jm=()=>{for(let i of[nt,vs,Nn,vi])for(;i.length;)Oi(i,0)};function dy(i){for(;vi.length;)Oi(vi,0);let e=ue.clone(),t=6,n=kt(i.z-e.z,0,e.x-i.x).normalize();for(let r=1;r<=t;r++){let s=r/(t+1),a=e.clone().lerp(i,s).addScaledVector(n,Math.sin(s*6.28)*30);a.y=Math.max(Lr(a.x,a.z,8)+14,e.y*(1-s)+i.y*s+Math.sin(s*3.14)*24);let o=new Le(qm,Gd);o.position.copy(a),o.rotation.y=Math.atan2(i.x-e.x,i.z-e.z),bt.add(o),vi.push({m:o})}}function Hr(i){let e=i===!0?"open":i||"patrol";i=e!=="patrol",fn=null,Mg(),I.rng=null,I.usedA=new Set,Vd(),ke.start(),jm(),ut.reset(i,i&&e!=="survive",e==="survive"),ph(),ys.clear();for(let t in Xn)Xn[t]=0;if(pa=!1,lr=xo=0,on=null,pn.g.visible=zi.g.visible=!1,Qt.uAtk.value.set(0,0,0,0),Qt.uHeal.value.set(0,0,0,0),I.lvl=document.querySelector("[name=lvl]:checked").value,At.set("lvl",I.lvl),Object.assign(I,{mode:e,end:0,goodAdv:0,asks:[],dq:An.duel?.m===e?An.duel.q.slice():[],gi:0,gn:0,lvlN:1,beaten:0,helped:0,smashed:0,squad:14,idx:-1,order:Cd(ha.map(t=>t.id)).slice(0,5),score:0,streak:0,chain:0,chainT:0,bestChain:0,time:120,lives:3,wave:0,gap:0,city:100,shield:100,asked:0,right:0,missed:[],used:new Set,bag:[],t:0,stopped:0}),ue.set(-150,120,40),Yt.set(0,0,0),It=dr=-1.9,ii=0,zt=!1,Yn=!1,uy=1,ze="none",Pd=16,me("keys").style.opacity=1,me("panel").hidden=me("quiz").hidden=!0,hh("fly"),Fi.copy(ue).add(kt(0,5,12)),me("view").focus?.(),me("guide").hidden=!!i,Ht.classList.toggle("open",i),Ht.classList.toggle("timed",e==="rush"||e==="daily"),ke.tense(0),i)if(ue.set(-155,26,214),It=dr=-Math.PI/2,Fi.copy(ue),Ym(),e==="open")Ot("Welcome to the open city"),$m(!0);else if(e==="survive")Qm();else{if(Hi=null,e==="rush"){let t=Hr.n=(Hr.n||0)+1;xm().then(n=>{t===Hr.n&&(Hi=n)})}e==="daily"&&(I.rng=Em("padi "+qc()+I.lvl)),Ot(An.duel?.m===e?`Beat ${An.duel.s.toLocaleString("en")}`:"2 minutes. Go!"),Jm()}else Zm()}function Ym(){for(;vi.length<14;){let i=(Math.random()-.5)*1e3,e=(Math.random()-.5)*1e3,t=new Le(qm,Gd);t.position.set(i,Lr(i,e,8)+15+Math.random()*45,e),t.rotation.y=Math.random()*3,bt.add(t),vi.push({m:t})}}function Zm(){if(I.idx++,I.got=0,I.need=2,I.idx>=I.order.length)return sg();fn=ha.find(i=>i.id===I.order[I.idx]),tn.set(fn.x,fn.top+16,fn.z),zi.g.position.copy(tn),zi.g.visible=!0,zi.shield.visible=!0,Qt.uAtk.value.set(fn.x,0,fn.z,6),ze="travel",bn=0;for(let i=0;i<3+I.idx;i++)Or(tn,17);dy(tn),ke.play("alarm"),Ot(I.idx?"New attack":"The city is under attack","bad",2200),Gr()}var eh=[["help",i=>1+(i>2),i=>i>1?`Help ${i} people with a ? over their head`:"Help someone with a ? over their head",fr?"Walk up to them and tap the yellow button":"Walk up to them and press E"],["bot",i=>2+i,i=>`Beat ${i} bad bots`,"They walk the streets. Aim and shoot"],["smash",i=>2+Math.min(4,i),i=>`Smash ${i} buildings`,"Shoot, dash, slam or use Power. Everyone is out, and they grow back"],["ring",i=>3+i,i=>`Fly through ${i} gold rings`,"Yellow dots on the radar"],["heavy",i=>1+(i>4),i=>i>1?`Beat ${i} giant bots`:"Beat a giant bot","It is big, slow and tough. Power works well"]];function $m(i){if(i||(I.gi++,I.lvlN++),I.gn=0,I.need2=eh[I.gi%5][1](I.lvlN),eh[I.gi%5][0]==="heavy")for(let e=0;e<I.need2;e++)ut.spawnBot(ue,!0);Km()}function Km(){let i=eh[I.gi%5];me("mname").textContent=i[2](I.need2),me("mtext").textContent=`${i[3]}. ${I.gn} of ${I.need2}`,me("mbar").firstElementChild.style.width=I.gn/I.need2*100+"%"}var th=(i,e)=>{let t=me(i);t.textContent!==e&&(t.textContent=e)};function Jm(){let i=Math.max(0,Math.ceil(I.time));th("mname",`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`);let e=An.duel?.m===I.mode&&An.duel;th("mtext",e?I.score>e.s?`You are beating ${e.by||"your friend"}`:`${(e.s-I.score).toLocaleString("en")} more to beat ${e.by||"your friend"}`:"Right answers add 10 seconds, rings add 3"),me("mbar").firstElementChild.style.width=en(I.time/120,0,1)*100+"%",Ht.classList.toggle("late",I.time<11)}function Qm(){I.wave++,I.lvlN=I.wave,I.gap=0;let i=I.wave;for(let e=0;e<Math.min(8,i);e++)ut.spawnBot(ue,e<Math.floor(i/3));if(i!==1){let e=kt(ue.x+60,Math.max(ue.y,30)+14,ue.z);for(let t=0;t<Math.min(6,i);t++)Or(e,12)}Ot(`Wave ${i}`,"bad",1700),ke.play("alarm"),eg()}function eg(){let i=nt.length+ut.bots.length;th("mname",`Wave ${I.wave}`),th("mtext",`${i} left. ${I.lives} ${I.lives===1?"life":"lives"}`),me("mbar").firstElementChild.style.width=en(i/Math.max(1,Math.min(8,I.wave)+(I.wave>1?Math.min(6,I.wave):0)),0,1)*100+"%"}var py=[[0,"Rookie"],[1500,"Street defender"],[4e3,"City guardian"],[8e3,"Cyber hero"],[14e3,"City legend"]],tg=i=>py.filter(e=>i>=e[0]).pop()[1];function uh(){Oe.view?.enabled&&(Oe.clearViewOffset(),It=-1.9),Mt.root.rotation.y=It;let i=Oe.position.clone(),e=Oe.quaternion.clone(),t=Oe.fov;ot.set(ue.x-Math.sin(It)*7.4,ue.y+.5,ue.z-Math.cos(It)*7.4),!kr(ot.x,ot.y,ot.z)&&ot.y>.8&&(Oe.position.copy(ot),Oe.fov=58,Oe.updateProjectionMatrix(),Oe.lookAt(ue.x,ue.y-.9,ue.z)),Oe.updateMatrixWorld(),Mt.root.visible=!0,Mt.root.position.copy(ue),Mt.walk=-1,Mt.spin=Mt.barrel=Mt.dive=0;for(let o=0;o<24;o++)Mt.update(.05,.04,0,0,gs);jn&&(jn.visible=!1),ch.forEach(o=>o.visible=!1),Mn?Mn.render(.016):Un.render(bt,Oe);let n=Un.domElement,r=document.createElement("canvas"),s=Math.min(1920,n.height),a=Math.min(n.width,Math.round(n.height*.75))*s/n.height;return r.width=a,r.height=s,r.getContext("2d").drawImage(n,(n.width-a*n.height/s)/2,0,a*n.height/s,n.height,0,0,a,s),Oe.position.copy(i),Oe.quaternion.copy(e),Oe.fov=t,Oe.updateProjectionMatrix(),r}var ng=i=>{let e=[...new Map(I.missed.map(n=>[n.t,n])).values()];if(!e.length)return;let t=document.createElement("details");t.innerHTML="<summary>Go over what you missed</summary><ul></ul>",e.forEach(n=>{let r=document.createElement("li"),s=document.createElement("b");s.textContent=n.a+". ",r.append(n.t+" ",s,n.why),t.lastChild.append(r)}),i.append(t)};function nh(){ze="done",zt=!1,Yn=!1,Ht.classList.remove("late"),ke.tense(0),ke.play("win");let i=I.mode,e=I.score,t=uh(),n=i==="open"?"best.open":`best.${i}.${I.lvl}`,r=At.get(n)||0;e>r&&At.set(n,e),hh();let s=An.duel?.m===i?An.duel:null,a=`day.${qc()}.${I.lvl}`,o=i==="daily"?At.get(a):null;i==="daily"&&o===null&&At.set(a,e);let c=i==="survive"?[[I.wave,"waves"],[I.beaten,"bots beaten"],[I.right,"right answers"]]:[[I.beaten,"bots beaten"],[I.smashed,"smashed"],[I.right,"right answers"]],l=i==="rush"&&Hi&&e>0&&(Mo.length<3||e>Mo[Mo.length-1].score),h=u=>u===!0?Ao(i,e,c,t,h):Gi(s?e>s.s?`You beat ${s.by||"your friend"}`:`${s.by||"Your friend"} is still ahead`:da[i],d=>{if(d.innerHTML='<div class="big"></div><p class="rk"></p><p></p><div class="row"></div>',d.children[0].textContent=e.toLocaleString("en"),d.children[1].textContent=tg(e),d.children[2].textContent=s?`Their score is ${s.s.toLocaleString("en")}.`:o?`Your score for today is ${o.toLocaleString("en")}. The first try counts, so this one was practice.`:e>r?"New best score on this device.":`Your best is ${r.toLocaleString("en")}.`,[...c,[I.bestChain,"best chain"]].forEach(([p,g])=>{let v=document.createElement("span"),f=document.createElement("b");f.textContent=p,v.append(f,g),d.querySelector(".row").append(v)}),s?.v){let p=document.createElement("table");p.className="vs";let g=(f,y,x)=>{let m=p.insertRow();[[y,y>x],[f],[x,x>y]].forEach(([b,M],E)=>{let D=m.insertCell();D.textContent=typeof b=="number"?b.toLocaleString("en"):b,M&&(D.className="w")})},v=p.insertRow();["You","",s.by||"Friend"].forEach(f=>{let y=document.createElement("th");y.textContent=f,v.append(y)}),g("Score",e,s.s),g("Right answers",I.right,s.v.right),g("Good advice",I.goodAdv,s.v.adv),g("Robots beaten",I.beaten,s.v.bots),d.querySelector(".row").replaceWith(p),d.children[2].hidden=!0}ng(d)},[...l&&Hi?[["Put me in the weekly top 3",()=>fy(e,h),1]]:[],[i==="rush"?"Challenge a friend":"Share my score",()=>Ao(i,o||e,c,t,h),!(l&&Hi)],["Play again",()=>Hr(i)],["Main menu",dh]]);h()}var Mo=[],Hi=null;function Dd(i){if(!Array.isArray(i))return;Mo=i,Vd();let e=me("top3");e.hidden=!1,e.replaceChildren();let t=document.createElement("b");if(t.textContent="Top 3 this week, 2-minute rush",e.append(t),!i.length){let n=document.createElement("span");n.textContent="Nobody yet. The first place is free.",e.append(n)}i.forEach((n,r)=>{let s=document.createElement("span"),a=document.createElement("i");a.textContent=r+1,s.append(a,` ${n.name} `,Object.assign(document.createElement("em"),{textContent:n.score.toLocaleString("en")})),e.append(s)})}function fy(i,e){let t=Hi;Gi("Join the weekly top 3",n=>{n.innerHTML=`<p>Your name and score can show on the boards in everyone's game until Monday. Use a nickname, not your full name.</p><label class="nm">Nickname <input maxlength="14" autocomplete="off"></label><p class="err" role="status"></p>`;let r=n.querySelector("input");r.value=At.get("name")||"",r.onkeydown=s=>{s.stopPropagation(),s.key==="Enter"&&me("pa").firstElementChild.click()}},[["Send my score",async n=>{let r=me("pb").querySelector("input"),s=me("pb").querySelector(".err"),a=Wc(r.value),o=n.target;if(a.length<2)return s.textContent="Type a nickname first.",r.focus();o.disabled=!0,o.textContent="Sending\u2026";try{let c=await _m(t,a,i);At.set("name",a),Hi===t&&(Hi=null),Dd(c.top),Gi(c.rank<=3?`You are number ${c.rank} this week`:"Your score is in",l=>{let h=document.createElement("p");h.textContent=c.rank<=3?"Look up at the boards when you play. Your name is on them.":`You are number ${c.rank} this week. The third place has ${c.top[2]?c.top[2].score.toLocaleString("en"):0} points.`,l.append(h)},[["Share my score",()=>e(!0),1],["Back",()=>e()]])}catch(c){s.textContent=c.message,o.disabled=!1,o.textContent="Send my score"}},1],["Back",()=>e()]])}function Vd(){let i=["rush","daily","survive"].map(n=>[n,At.get(`best.${n}.${I.lvl}`)||0]).sort((n,r)=>r[1]-n[1])[0],e=At.get("name")||"You",t=An.duel;[1,5,9].forEach((n,r)=>{let s=Mo[r];ur.setBoard(n,s?[`${["1st","2nd","3rd"][r]} this week`,s.name,s.score.toLocaleString("en")]:["Top 3 this week",`${["1st","2nd","3rd"][r]} place is free`],["#ffc53d","#e8eef0","#f0a365"][r],"#06130f")});for(let n of[2,6,10])ur.setBoard(n,i[1]?[n===6?`Top score: ${e}`:e,i[1].toLocaleString("en")]:["Your name here?","Play the rush"],"#19c37d","#06130f");if(t)for(let n of[0,4,8])ur.setBoard(n,[t.by||"Your friend",t.s.toLocaleString("en"),"Beat it"],"#7a2bd6","#ffffff")}var ih=null;function Wd(){ke.start(),I.lvl=document.querySelector("[name=lvl]:checked").value,At.set("lvl",I.lvl),Yn=!0,me("panel").hidden=!0;let i=()=>{Yn=!1,ih=null,dh()};ih=bm(me("desk"),{easy:I.lvl==="rookie",onQuit:i,onEnd:e=>{Yn=!1,lh(.016);let t=uh(),n=`best.soc.${I.lvl}`,r=At.get(n)||0,s=e.score,a=An.duel?.m==="soc"?An.duel:null;s>r&&At.set(n,s),Co(),ke.play("win");let o=[[e.done.length,"cases closed"],[e.first,"right first time"],[e.damage+"%","damage"]],c=s>=8800&&e.damage<20?"Lead analyst":s>=6e3?"Senior analyst":s>=3e3?"Analyst":"Trainee analyst",l=()=>Gi(a?s>a.s?`You beat ${a.by||"your friend"}`:`${a.by||"Your friend"} is still ahead`:"Shift over",h=>{h.innerHTML='<div class="big"></div><p class="rk"></p><p></p><div class="row"></div>',h.children[0].textContent=s.toLocaleString("en"),h.children[1].textContent=c,h.children[2].textContent=s>r?"New best score on this device.":`Your best is ${r.toLocaleString("en")}.`,o.forEach(([u,d])=>{let p=document.createElement("span"),g=document.createElement("b");g.textContent=u,p.append(g,d),h.querySelector(".row").append(p)}),I.missed=e.miss,ng(h)},[["Share my score",()=>Ao("soc",s,o,t,l,c),1],["New shift",Wd],["Main menu",i]]);l()}})}var ig=i=>i==="soc"?Wd():Hr(i);function Ao(i,e,t,n,r,s){let a=i==="rush"?{right:I.right,adv:I.goodAdv,bots:I.beaten,q:I.asks}:null;Gi("Share your score",o=>{o.innerHTML='<label class="nm">Your name <input maxlength="14" autocomplete="off" placeholder="Optional"></label><div></div>';let c=o.querySelector("input");c.value=At.get("name")||"";let l,h=()=>{let u=Wc(c.value);At.set("name",u);let d=Im(n,{mode:i,name:u,score:e,rank:s||tg(e),stats:t,day:i==="daily"?new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long"}):""});wd(o.lastElementChild,d,`I scored ${e.toLocaleString("en")} in Padi Patrol (${da[i]}). ${i==="rush"?"You get the same questions. ":""}Can you beat me? It is free:`,i==="open"?Md("rush",1,"").split("?")[0]:Md(i,e,u,I.lvl,a),"padi-patrol-score.jpg")};c.oninput=()=>{clearTimeout(l),l=setTimeout(h,450)},c.onkeydown=u=>u.stopPropagation(),h()},[["Back",r]])}var zr=i=>{let e=sr.indexOf(i);if(e>=0)return"advice."+e;for(let t in Ui)for(let n in Ui[t]){let r=Ui[t][n].indexOf(i);if(r>=0)return[t,n,r].join(".")}return""},rg=i=>{let[e,t,n]=i.split(".");return e==="advice"?sr[+t]:Ui[e]?.[t]?.[+n]};function my(){let{x:i,list:e}=xt,t=document.createElement("canvas"),n=Un.domElement;Mn?Mn.render(.016):Un.render(bt,Oe),t.height=Math.min(1600,n.height),t.width=n.width*t.height/n.height,t.getContext("2d").drawImage(n,0,0,t.width,t.height),Gi("Post this question",r=>{let s=Pm(t,i,e.map(a=>a.t));wd(r,s,"What would you do? Get the answer and play Padi Patrol free:",Sm(zr(i)),"padi-patrol-question.jpg")},[["Back",()=>{me("panel").hidden=!0,me("next").focus()}]])}function ma(i){if(I.mode==="open"&&eh[I.gi%5][0]===i)if(++I.gn>=I.need2){let e=200+I.lvlN*50;I.score+=e,I.shield=100,Ot(`Goal done. +${e}`,"good",2200),ke.play("win"),$m()}else Km()}function sg(){fn=null,tn.set(-190,88,0),pn.g.position.set(-190,-30,0),pn.g.visible=!0,zi.g.visible=!1,I.need=3,ze="boss",bn=0,I.bossHp=16,Qt.uAtk.value.set(-190,0,0,20),ke.tense(1),ke.play("alarm"),Ot("The Botmaster is here","bad",3400);for(let i=0;i<3;i++)Or(tn,30);Gr()}function Gr(){if(ze==="boss"){me("mname").textContent="The Botmaster",me("mtext").textContent=nt.length?`Blast the bugs first. They protect him. ${nt.length} left`:"Blast him until his shield breaks.",me("mbar").firstElementChild.style.width=I.bossHp/16*100+"%";return}if(!fn)return;let i=3+I.idx;if(ze==="healed"){me("mname").textContent=`${fn.place} is safe`,me("mtext").textContent=`${I.stopped} of 6 attacks stopped`,me("mbar").firstElementChild.style.width=0;return}me("mname").textContent=`${fn.name} at ${fn.place}`,me("mtext").textContent=ze==="travel"?fn.line:nt.length?`Blast the bugs. ${nt.length} left`:"Shield down. Time for the question.",me("mbar").firstElementChild.style.width=Math.min(1,nt.length/i)*100+"%"}function ag(){let i=tn.clone();He.burst(i,"#19c37d",110,46,1.5),He.burst(i,"#ffc53d",60,30,1.2),He.ring(i,"#19c37d",60,!0),He.ring(i,"#ffffff",34),ke.play("win"),I.stopped++,I.score+=300,I.city=Math.min(100,I.city+6),zi.g.visible=!1,Qt.uHeal.value.set(fn.x,1,fn.z,0),Qt.uAtk.value.w=0,ze="healed",bn=0,Ot("Attack stopped","good",2600)}function rh(i){ze="done",zt=!1,ke.tense(0);let e=uh();hh();let t=I.asked?Math.round(I.right/I.asked*100):0;i&&(I.score+=Math.round(I.city)*5);let n="best."+I.lvl,r=At.get(n)||0,s=I.score>r;s&&At.set(n,I.score);let a=[...new Map(I.missed.map(c=>[c.t,c])).values()],o=()=>Gi(i?"The city is safe":"The city went dark",c=>{if(c.innerHTML=`<div class="big"></div><p></p><div class="row"><span><b>${I.right} of ${I.asked}</b>questions right</span><span><b>${I.stopped} of 6</b>attacks stopped</span><span><b>${t}%</b>accuracy</span></div>`,c.querySelector(".big").textContent=I.score.toLocaleString("en"),c.querySelector("p").textContent=s?"New best score on this device.":`Your best is ${r.toLocaleString("en")}.`,a.length){let h=document.createElement("details");h.open=a.length<4,h.innerHTML="<summary>Go over what you missed</summary><ul></ul>",a.forEach(u=>{let d=document.createElement("li"),p=document.createElement("b");p.textContent=u.a+". ",d.append(u.t+" ",p,u.why),h.lastChild.append(d)}),c.append(h)}let l=document.createElement("p");l.innerHTML='Want more practice? <a href="https://quizpadi.com/free" target="_blank" rel="noopener">Try the free questions on QuizPadi</a>',c.append(l)},[["Play again",()=>Hr(!1),1],["Share my score",()=>Ao("patrol",I.score,[[I.stopped,"attacks stopped"],[I.right,"right answers"],[t+"%","accuracy"]],e,o)],["Main menu",dh]]);o()}function dh(){Mg(),Ht.classList.remove("late"),I.mode==="open"&&I.score>(At.get("best.open")||0)&&At.set("best.open",I.score),jm(),ut.reset(!1),I.mode="menu",ze="none",zt=!1,Yn=!1,zi.g.visible=pn.g.visible=!1,Qt.uAtk.value.w=0,me("panel").hidden=me("quiz").hidden=!0,ke.tense(0),hh("menu"),Co()}var Co=()=>{let i=document.querySelector("[name=lvl]:checked").value,e=At.get(`day.${qc()}.${i}`);for(let[t,n]of[["patrol","best."+i],["rush",`best.rush.${i}`],["survive",`best.survive.${i}`],["open","best.open"],["soc",`best.soc.${i}`]]){let r=At.get(n);me("b-"+t).textContent=r?`Best ${r.toLocaleString("en")}`:""}me("b-daily").textContent=e?`Today ${e.toLocaleString("en")}`:""};function Gi(i,e,t){me("ph").textContent=i,me("pb").replaceChildren(),e(me("pb")),me("pa").replaceChildren(...t.map(([n,r,s])=>{let a=document.createElement("button");return a.textContent=n,s&&(a.className="main"),a.onclick=o=>{ke.play("click"),r(o)},a})),me("panel").hidden=!1,me("pa").firstElementChild.focus()}var og=()=>`<dl>${(Ht.classList.contains("touch")?[["Left circle","Fly and turn"],["Drag the sky","Look around"],["Up, Down","Climb, or land and walk"],["Blast","Hold it. It helps you aim"],["Dash, Spin, Slam, Power","Special moves"],["Wall, Freeze, Hole, Drones","Block shots, freeze enemies, pull them in, or call helpers"],["Talk button","Shows when you stand near someone"]]:[["Move the mouse","Look and steer"],["Left click","Shoot. Hold it to keep shooting"],["Right click or <kbd>Z</kbd>","Power shot, a big explosion"],["<kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>","Move"],["<kbd>Space</kbd> <kbd>C</kbd>","Go up, go down"],["<kbd>Shift</kbd>","Boost, or run on the ground"],["<kbd>Q</kbd> <kbd>R</kbd> <kbd>X</kbd>","Dash, spin attack, ground slam"],["<kbd>1</kbd> Firewall","A bubble that throws shots back"],["<kbd>2</kbd> Freeze","Frozen enemies take double damage"],["<kbd>3</kbd> Black hole","Pulls everything in, then explodes"],["<kbd>4</kbd> Drones","Two helpers that shoot for you"],["<kbd>E</kbd>","Talk to someone near you"],["<kbd>Esc</kbd> <kbd>M</kbd>","Pause and free the mouse, sound"]]).map(([i,e])=>`<dt>${i}</dt><dd>${e}</dd>`).join("")}</dl><p>Land on a street or a roof to walk. <b>Patrol:</b> clear the bugs at the red beam and answer two questions to stop each attack${fr?"":" (<kbd>G</kbd> flies you there)"}. <b>Open city:</b> no time limit. Help people, give good advice, fight bots and smash buildings. Bad advice brings bugs. <b>2-minute rush, Daily and Survival:</b> beat enemies quickly, one after another, to multiply your points.</p>`;function Io(i=!Yn){if(!(Ht.className.indexOf("fly")<0||ze==="done"||i&&!me("quiz").hidden)){if(Yn=i,ke.pause(i),!i){me("panel").hidden=!0,ph();return}jd(),gr.clear(),Vr=!1,Gi("Paused",e=>e.innerHTML=og(),[["Keep playing",()=>Io(!1),1],[`Graphics: ${["Fast","Balanced","Best"][gi]}`,e=>{gi=(gi+1)%3,At.set("q",gi),gg=!1,To(),e.target.textContent=`Graphics: ${["Fast","Balanced","Best"][gi]}`}],...Eo()?[["Finish and see my score",()=>{Yn=!1,ke.pause(!1),nh()}]]:[],["Main menu",()=>{Yn=!1,ke.pause(!1),dh()}]])}}var xt=null,cr=At.get("seen")||[];function lg(i){let e=i==="advice"?sr:Ui[i][I.lvl],t=I.rng||Math.random,n=e.filter(a=>!I.used.has(a)),r=n;if(!I.rng&&(r=n.filter(a=>!cr.includes(zr(a))),!r.length)){let a=e.map(zr),o=cr.filter(c=>a.includes(c)).slice(-Math.ceil(e.length/3));cr=cr.filter(c=>!a.includes(c)).concat(o),r=e.filter(c=>!o.includes(zr(c))&&!I.used.has(c))}r.length||(e.forEach(a=>I.used.delete(a)),r=e.filter(a=>a!==xt?.x));let s=r[Math.floor(t()*r.length)];if(I.used.add(s),!I.rng){let a=zr(s);cr=cr.filter(o=>o!==a),cr.push(a),At.set("seen",cr)}return s}var Dm=Object.keys(Ui).filter(i=>i!=="boss");function wo(i){jd(),Vr=!1;let e=I.rng||Math.random,t=()=>Dm[Math.floor(e()*Dm.length)],n=i?.q;if(i&&!i.wave&&!i.solo&&I.dq.length&&(!n||!I.asks.includes(zr(n)))){let c=rg(I.dq.shift());c&&(n=i.q=c,I.used.add(c))}if(!n){let c=i?i.wave?t():I.rng?e()<.5?"advice":t():i.adv?"advice":i.topic||=t():ze==="boss"?"boss":fn.id;n=lg(c),i&&(i.q=n)}let r=sr.includes(n),s=n.w.length,a;do I.bag.length||(I.bag=Cd([0,1,2,3])),a=I.bag.pop();while(a>s);let o=Cd(n.w.slice()).map(c=>({t:c[0],no:c[1]}));if(o.splice(a,0,{t:n.a}),xt={x:n,list:o,spot:a,t:0,done:!1,who:i,adv:r},i&&!i.solo&&!i.wave){let c=zr(n);I.asks.includes(c)||I.asks.push(c)}me("quiz").classList.toggle("adv",r),gr.clear(),Yd=!1,zt=!1,Ht.classList.add("ask"),ke.play("open"),me("qk").textContent=i?i.title||(r?`${i.name} asks for your advice`:`${i.name} needs your help`):ze==="boss"?"Botmaster question":`${fn.name} question`,me("qn").textContent=i?"":`${I.got} of ${I.need} solved`,me("qt").textContent=n.t,me("fb").replaceChildren(),me("next").hidden=me("post").hidden=!0,me("qtime").hidden=!1,me("opts").replaceChildren(...o.map((c,l)=>{let h=document.createElement("button"),u=document.createElement("b"),d=document.createElement("span");return u.textContent=mo[l],d.textContent=c.t,h.append(u,d),h.onclick=()=>qd(l),h})),me("quiz").hidden=!1,me("quiz").scrollTop=0}function qd(i){if(!xt||xt.done)return;xt.done=!0;let e=i===xt.spot,{x:t,list:n}=xt,r=[...me("opts").children];r.forEach(o=>o.disabled=!0),r[xt.spot].classList.add("ok"),e||r[i].classList.add("no"),I.asked++,me("qtime").hidden=!0;let s=(o,c,l)=>{let h=document.createElement(o);return l&&(h.className=l),h.textContent=c,h},a=me("fb");if(e){I.right++,I.got++,I.streak++;let o=Math.max(0,Math.round((1-xt.t/20)*100)),c=Math.min(3,1+(I.streak-1)*.5),l=Math.round((200+o)*c);I.score+=l,a.append(s("strong",`${xt.adv?"Good advice":"Correct"}. +${l}`,"g"),s("p",t.why)),ke.play("right"),xt.who||(me("qn").textContent=`${I.got} of ${I.need} solved`)}else{I.streak=0,xt.who||(I.city=Math.max(0,I.city-12)),I.missed.push(t),a.append(s("strong",xt.adv?`That went wrong. ${mo[xt.spot]} was the better advice.`:`Not this time. The answer is ${mo[xt.spot]}.`,"r"));let o=document.createElement("ul");n.forEach((c,l)=>{let h=document.createElement("li");h.append(s("b",mo[l]+". "),l===xt.spot?t.why:c.no),o.append(h)}),a.append(o,s("p","Tip: "+t.tip,"tip")),ke.play("wrong"),yi=1}me("post").hidden=!1,me("next").hidden=!1,me("next").focus({preventScroll:!0}),(!e||innerHeight<700)&&me("next").scrollIntoView({block:"nearest",behavior:gs?"auto":"smooth"})}function cg(){if(!xt?.done)return;let i=!xt||me("fb").querySelector(".g");me("quiz").hidden=!0,Ht.classList.remove("ask");let e=xt.who;xt={x:xt.x},I.mode!=="menu"&&ph();let t=xt.x;if(e?.solo)return me("quiz").classList.remove("adv"),Gi(i?"You got it":"Now you know",n=>n.innerHTML="<p>There is a whole city to save, and people who need good advice. It is free, and you do not need an account.</p>",[["Play the 2-minute rush",()=>{me("panel").hidden=!0,Hr("rush")},1],["See all modes",()=>me("panel").hidden=!0]]);if(e?.wave){if(i){I.lives=Math.min(5,I.lives+1);for(let n in Xn)Xn[n]=0;Ot("Extra life","good")}return I.shield=100,Qm()}if(e){let n=sr.includes(t);if(e.ask=!1,e.topic=e.q=null,!i&&n){Nd(e,t.bad),e.flee=5;let r=kt(e.x,13,e.z);Or(r,7),Or(r,7),He.burst(kt(e.x,4,e.z),"#ff3552",40,14,1),ke.play("alarm"),I.chain=0;return}if(Nd(e,i?gy(n?["Good advice. Thank you, Padi!","You saved me there!","I almost did the wrong thing."]:["Thank you, Padi!","Now I understand. Thank you!","I will tell my family too."]):"Ah, so that is the answer. Thank you!"),i){I.helped++,n&&I.goodAdv++,I.shield=100;for(let r in Xn)Xn[r]=Math.min(Xn[r],1);$c()&&(I.time+=10,Ot("+10 seconds","good",1500)),He.burst(kt(e.x,4,e.z),"#19c37d",50,18,1),He.ring(kt(e.x,1,e.z),"#19c37d",12,!0),ma("help")}return}if(I.city<=0)return rh(!1);if(ze==="boss"){if(I.got>=I.need)ze="bossdead",bn=0,Ot("Direct hit","good"),ke.play("win");else{I.bossHp=16,bn=0,i?(He.burst(tn,"#ff3552",80,40,1.6),ke.play("boom"),Ot("He is weaker. Hit him again","good")):Ot("His shield is back up","bad");for(let n=0;n<2;n++)Or(tn,30)}Gr();return}I.got>=I.need?ag():(ze="open",bn=-.2,i||(Or(tn,15),ze="fight",Ot("One more bug got in","bad"))),Gr()}me("next").onclick=cg;me("post").onclick=()=>my();var gy=i=>i[Math.floor(Math.random()*i.length)],bo=null,Kc=0;function Nd(i,e){bo=i,Kc=4.2,i.say=4.2,me("say").textContent=e,ke.play("talk")}function Xd(){if(!on||!me("quiz").hidden||fa>0)return;let i=on;if(i.ask)return wo(i);Nd(i,ut.chat())}var mr=me("view"),Ro=()=>document.pointerLockElement===mr,Jc=!1,hg=-1e9;function ph(){if(fr||Od||Ht.classList.contains("touch")||Ro())return;let i=()=>{try{mr.requestPointerLock?.()?.catch?.(()=>0)}catch{}};i(),setTimeout(()=>{!Ro()&&Po()&&i()},1400)}function jd(){Ro()&&(Jc=!0,document.exitPointerLock())}var Po=()=>Ht.classList.contains("fly")&&!Yn&&me("quiz").hidden&&ze!=="done";document.addEventListener("pointerlockchange",()=>{if(Ro()){Jc=!1;return}Vr=!1,!Jc&&Po()&&(hg=performance.now(),Io(!0)),Jc=!1});var gr=new Set,Ud={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"tl",KeyD:"r",ArrowRight:"tr",Space:"up",ShiftLeft:"boost",ShiftRight:"boost",KeyC:"down",KeyF:"fire"},Nm={KeyQ:"dash",KeyR:"spin",KeyX:"slam",KeyZ:"power",Digit1:"wall",Digit2:"freeze",Digit3:"hole",Digit4:"drones"},pr={x:0,y:0,id:null},Yd=!1,mi=null,Vr=!1;addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey||ih)return;let e=!me("quiz").hidden;if(!(e&&!me("panel").hidden)){if(e){let t={Digit1:0,Digit2:1,Digit3:2,Digit4:3,Numpad1:0,Numpad2:1,Numpad3:2,Numpad4:3,KeyA:0,KeyB:1,KeyC:2,KeyD:3}[i.code];t!==void 0&&t<xt.list.length&&!i.repeat&&xt.t>.35&&qd(t);return}if(i.code==="KeyP"||i.code==="Escape"){!i.repeat&&performance.now()-hg>400&&Io();return}if(i.code==="KeyM"&&!i.repeat)return mg();if(!(!Ht.classList.contains("fly")||Yn)){if(i.code==="KeyG"&&!i.repeat)return fg();if(i.code==="KeyE"){i.repeat||Xd();return}if(Nm[i.code]){i.repeat||ys.add(Nm[i.code]);return}Ud[i.code]&&(gr.add(Ud[i.code]),i.preventDefault(),document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur())}}});addEventListener("keyup",i=>gr.delete(Ud[i.code]));addEventListener("blur",()=>{gr.clear(),Vr=Yd=!1,Ht.classList.contains("fly")&&!Od&&Io(!0)});var Zd=(i,e,t)=>{if(i=en(i,-160,160),e=en(e,-160,160),zt){if((sh+=Math.abs(i))<140)return;zt=!1}Hm=I.t,It-=i*t,ii=en(ii-e*t,-1.25,1.25)},sh=0;mr.addEventListener("mousedown",i=>{!Po()||mi||(i.preventDefault(),Ro()||ph(),i.button===0&&(Vr=!0),i.button===2&&ys.add("power"))});addEventListener("mouseup",i=>{i.button===0&&(Vr=!1)});addEventListener("mousemove",i=>{!Po()||mi||Ht.classList.contains("touch")||Zd(i.movementX,i.movementY,.0024)});mr.addEventListener("pointerdown",i=>{i.pointerType!=="mouse"&&(Ht.classList.add("touch"),mi={id:i.pointerId,x:i.clientX,y:i.clientY},mr.setPointerCapture(i.pointerId))});mr.addEventListener("pointermove",i=>{!mi||mi.id!==i.pointerId||!Po()||(Zd(i.clientX-mi.x,i.clientY-mi.y,.0062),mi.x=i.clientX,mi.y=i.clientY)});var ug=i=>{mi?.id===i.pointerId&&(mi=null)};mr.addEventListener("pointerup",ug);mr.addEventListener("pointercancel",ug);mr.addEventListener("contextmenu",i=>i.preventDefault());var ga=me("stick"),dg=ga.firstElementChild,pg=i=>{let e=ga.getBoundingClientRect(),t=e.width*.36,n=i.clientX-e.left-e.width/2,r=i.clientY-e.top-e.height/2,s=Math.hypot(n,r);s>t&&(n*=t/s,r*=t/s),pr.x=n/t,pr.y=-r/t,dg.style.transform=`translate(${n}px,${r}px)`,zt=!1};ga.addEventListener("pointerdown",i=>{pr.id=i.pointerId,ga.setPointerCapture(i.pointerId),pg(i)});ga.addEventListener("pointermove",i=>i.pointerId===pr.id&&pg(i));for(let i of["pointerup","pointercancel"])ga.addEventListener(i,()=>{pr.id=null,pr.x=pr.y=0,dg.style.transform=""});for(let i of document.querySelectorAll("#btns button, #pbtns button")){let e=i.dataset.k;i.addEventListener("pointerdown",t=>{i.setPointerCapture(t.pointerId),zd[e]?ys.add(e):gr.add(e)});for(let t of["pointerup","pointercancel"])i.addEventListener(t,()=>gr.delete(e))}var fg=()=>{I.mode!=="patrol"||!["travel","fight","open","boss"].includes(ze)||(zt=!zt,sh=0,zt&&Ot("Autopilot on","",1200))},mg=()=>{me("bsound").textContent=ke.toggle()?"Sound on":"Sound off"};me("talk").onclick=i=>{i.currentTarget.blur(),Xd()};me("guide").onclick=i=>{i.currentTarget.blur(),fg()};me("bpause").onclick=()=>Io(!0);me("bsound").onclick=i=>{i.currentTarget.blur(),mg()};document.querySelectorAll("[data-go]").forEach(i=>i.onclick=()=>ig(i.dataset.go));me("how").onclick=()=>Gi("How to play",i=>i.innerHTML=og(),[["Got it",()=>me("panel").hidden=!0,1]]);document.querySelectorAll("[name=lvl]").forEach(i=>i.onchange=Co);var Td=kt(),ot=kt(),or=kt(),Yc=kt(),St=kt(),Zc=0,Um=0,Ed=0,gg=!0,Fd=0,Fm=0,ms=kt(),WM=kt();function vg(){let i=null,e=Ld,t=(n,r)=>{ot.subVectors(n,Oe.position);let s=ot.length();if(s>r)return;let a=ot.dot(ni)/s-s*(Ld<.7?.0012:4e-5);a>e&&(e=a,i=n)};for(let n of nt)t(n.m.position,175);for(let n of ut.bots)t(n.mid,160);return ze==="boss"&&!nt.length&&t(pn.g.position,190),i}function yg(){let i=Oe.position.distanceTo(ue)+1;for(;i<260&&(ms.copy(Oe.position).addScaledVector(ni,i),!(ms.y<0||kr(ms.x,ms.y,ms.z)));i+=2.5);return ms}function Bm(i){let e=vg();Mt.fire();let t=new Le(Gm,i?xg:Hd);i?t.scale.set(5,5,1.1):Id=.13,t.position.copy(Mt.muzzle);let n=St.subVectors(e||yg(),Mt.muzzle).normalize().clone();t.lookAt(St.copy(t.position).add(n)),bt.add(t),vs.push({m:t,d:n,t:1.5,aim:e,big:i}),ke.play(i?"power":"shot")}var xg=new gt({color:"#ffc53d",fog:!1});xg.color.multiplyScalar(2.4);function ah(i){let e=nt[i];He.burst(e.m.position,"#ff3552",46,26,1.1),He.burst(e.m.position,"#ffc53d",20,18,.8),He.ring(e.m.position,"#ff6b57",9),ke.play("boom"),Oi(nt,i),kd(50),I.mode==="open"?ma("bot"):I.mode==="patrol"&&Gr(),I.beaten++}function _g(i,e){He.burst(e,nt.length?"#6f7a7a":"#ff5a6e",12,18,.9),!(nt.length||bn<1.5)&&(I.bossHp-=i,pn.hit(),ke.play("hit"),Gr())}function Bd(i,e,t,n="#ffc53d"){i=i.clone(),He.burst(i,n,70,e*2.2,1.6),He.burst(i,"#ff6b57",40,e*1.5,1.3),He.ring(i,n,e*1.3),yi=Math.max(yi,en(1.3-i.distanceTo(ue)/120,.2,1)),ke.play("boom"),ut.scare(i.x,i.z,50);for(let r=nt.length-1;r>=0;r--)nt[r].m.position.distanceTo(i)<e+2&&(nt[r].hp-=t)<=0&&ah(r);for(let r of ut.bots.slice())r.mid.distanceTo(i)<e+2&&ut.hitBot(r,t,r.mid);for(let r of ut.near(i,e*.45))ut.hurt(r,t,i);ze==="boss"&&pn.g.position.distanceTo(i)<e+12&&_g(Math.ceil(t/4),i);for(let r=Nn.length-1;r>=0;r--)Nn[r].m.position.distanceTo(i)<e+4&&Oi(Nn,r)}function vy(i){hr>0||Bi>0||(I.shield-=i,hr=.5,yi=Math.max(yi,.6),me("hurt").style.opacity=.8,ke.play("hurt"),I.shield<=0&&(fa=2.2,I.shield=100,I.score=Math.max(0,I.score-100),He.burst(ue,"#6fe3ff",70,26),ke.play("boom"),I.chain=0,I.mode==="survive"?(I.lives--,I.lives<=0?(Ot("Out of lives","bad"),I.end=1.4):Ot(`${I.lives} ${I.lives===1?"life":"lives"} left`,"bad")):Ot("Shield broken. Restarting","bad")))}var yy=new Vn({color:"#bfefff",emissive:"#2f8fb5",emissiveIntensity:.5,transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),xy=new Ii(1,0),bg=new gt({color:"#7dffc4",fog:!1});bg.color.multiplyScalar(2);function Mg(){if(Bi=_o=0,jn&&(jn.visible=!1),ch.forEach(i=>i.visible=!1),Br){bt.remove(Br.g);for(let i of ut.bots)i.held=!1,i.g.position.y=0;Br=null}}function _y(){jn=new wt;let i=new gt({color:"#6fe3ff",wireframe:!0,transparent:!0,opacity:.2,depthWrite:!1,blending:xn}),e=new gt({color:"#1c86a8",transparent:!0,opacity:.16,depthWrite:!1,side:Xt,blending:xn});jn.add(new Le(new Ii(3.6,2),i),new Le(new yt(3.55,28,18),e)),jn.visible=!1,bt.add(jn);let t=new Vn({color:"#f3f6f2",roughness:.3}),n=new gt({color:"#3dffb0"});n.color.multiplyScalar(1.8),ch=[0,1].map(()=>{let r=new wt;r.add(new Le(new yt(.34,18,14),t));let s=new Le(new Ut(.5,.06,8,28),n);s.rotation.x=1.57;let a=new Le(new yt(.13,10,8),n);return a.position.z=-.28,r.add(s,a),r.visible=!1,bt.add(r),r})}var So=(i,e)=>[...nt.filter(t=>t.m.position.distanceTo(i)<e).map(t=>({bug:t,p:t.m.position})),...ut.bots.filter(t=>t.mid.distanceTo(i)<e).map(t=>({bot:t,p:t.mid}))].sort((t,n)=>t.p.distanceTo(i)-n.p.distanceTo(i)),by=(i,e,t)=>{if(i.bot)ut.hitBot(i.bot,e,t);else{let n=nt.indexOf(i.bug);n>=0&&(i.bug.hp-=i.bug.ice>0?e*2:e)<=0&&ah(n)}};function My(i,e){if(e("wall")&&(Bi=5,ke.play("open"),He.ring(ue,"#6fe3ff",8)),Bi-=i,jn.visible=Bi>0,Bi>0&&(jn.position.copy(ue),jn.rotation.y+=i,jn.rotation.x+=i*.4,jn.scale.setScalar(Math.min(1,Bi*4,(5-Bi)*6+.1))),e("freeze")){ke.play("power"),He.ring(ue,"#bfefff",75,!0),He.ring(ue,"#bfefff",40);for(let t of So(ue,85)){let n=t.bot||t.bug,r=t.bot?n.g:n.m;n.ice=4.5,n.cube||(n.cube=new Le(xy,yy),n.cube.scale.set(...t.bot?[3,4.6,3]:[2.4,1.9,2.9]),t.bot&&(n.cube.position.y=3.8),r.add(n.cube)),He.burst(t.p,"#bfefff",24,10,.8)}}if(e("hole")){yg();let t=ms.clone();t.distanceTo(ue)>62&&t.copy(ue).addScaledVector(ni,50),t.y=Math.max(t.y,Lr(t.x,t.z,2)+8,10);let n=new wt,r=new Le(new yt(2.6,28,20),new gt({color:"#020005",fog:!1}));n.add(r);for(let s=0;s<4;s++){let a=new Le(new Ut(3.2+s*1.15,.3-s*.04,8,60),new gt({color:["#fff0c4","#ffb347","#ff5a9e","#8a5cff"][s],fog:!1}));a.material.color.multiplyScalar(1.7),a.rotation.set(1.15,s*.12,0),n.add(a)}n.position.copy(t),bt.add(n),Br={g:n,p:t,t:0},ke.play("power"),ut.scare(t.x,t.z,60)}if(Br){let t=Br;t.t+=i,t.g.scale.setScalar(1.7*Math.min(1,t.t*4)*(t.t>2.6?Math.max(.05,1-(t.t-2.6)*4):1)),t.g.rotation.y+=i*5,ut.pull(t.p,i);for(let n=0;n<4;n++){let r=Math.random()*6.28,s=9+Math.random()*9;He.spark(t.p.x+Math.cos(r)*s,t.p.y+(Math.random()-.5)*8,t.p.z+Math.sin(r)*s,-Math.cos(r)*26,0,-Math.sin(r)*26,n%2?"#ffb347":"#b28cff",.5,.9,.2)}for(let n of So(t.p,58)){let r=1-Math.exp(-i*(1.2+t.t*1.6));if(n.bug)n.bug.m.position.lerp(t.p,r),n.bug.ice=Math.max(n.bug.ice||0,.1);else{let s=n.bot;s.held=!0,s.g.position.lerp(ot.set(t.p.x,t.p.y-3.5*s.s,t.p.z),r*(s.heavy?.55:.9)),s.g.rotation.y+=i*6,s.mid.copy(s.g.position).setY(s.g.position.y+4*s.s)}}if(t.t>2.8){bt.remove(t.g),Br=null;for(let n of ut.bots)n.held&&(n.held=!1,n.g.position.y=0);Bd(t.p,24,16,"#b28cff"),He.ring(t.p,"#ffb347",40,!0)}}e("drones")&&(_o=11,ke.play("open")),_o-=i,ch.forEach((t,n)=>{if(t.visible=_o>0,_o<=0)return;let r=I.t*1.8+n*3.14;if(t.position.lerp(St.set(ue.x+Math.cos(r)*2.7+ni.x*2,ue.y+1.7+Math.sin(I.t*3+n)*.3,ue.z+Math.sin(r)*2.7+ni.z*2),t.fresh?1:Math.min(1,i*9)),t.gun=(t.gun??n*.2)-i,t.gun<0){let s=So(t.position,120).find(a=>{for(let o=1;o<8;o++)if(kr(t.position.x+(a.p.x-t.position.x)*o/8,t.position.y+(a.p.y-t.position.y)*o/8,t.position.z+(a.p.z-t.position.z)*o/8))return!1;return!0});if(t.gun=.34,s){t.lookAt(St.copy(t.position).multiplyScalar(2).sub(s.p));let a=new Le(Gm,Hd);a.position.copy(t.position);let o=St.subVectors(s.p,t.position).normalize().clone();a.lookAt(s.p),bt.add(a),vs.push({m:a,d:o,t:1.3,aim:s.p})}}})}function wy(i){I.t+=i,bn+=i,Id-=i,hr-=i,fa-=i;let e=m=>gr.has(m),t=fa<=0,n=(e("f")?1:0)-(e("b")?1:0)+pr.y,r=(e("tl")?1:0)-(e("tr")?1:0)-pr.x*.95,s=(e("r")?1:0)-(e("l")?1:0),a=(e("up")?1:0)-(e("down")?1:0),o=e("boost");n=en(n,-1,1),zt&&(n||r||s)&&(zt=!1),sh=Math.max(0,sh-i*90),Ld=Ht.classList.contains("touch")||zt?.55:I.t-Hm>2.5?.8:.982;let c=ze==="boss"?pn.g.position:tn;if(zt){ot.subVectors(c,ue);let m=Math.hypot(ot.x,ot.z),b=Math.atan2(-ot.x,-ot.z),M=Math.atan2(Math.sin(b-It),Math.cos(b-It));r=en(M*2.2,-1,1);let E=ze==="boss"?62:36;n=m>E?Math.abs(M)<.7?1:.1:m<E-10?-.5:0,o=m>170&&Math.abs(M)<.3;let D=c.y+3;for(let z=12;z<Math.min(m,120);z+=12)D=Math.max(D,Lr(ue.x-Math.sin(It)*z,ue.z-Math.cos(It)*z,5)+12);a=en((D-ue.y)*.12,-1,1),D-ue.y>24&&(n*=.25),ii+=(0-ii)*i*3}t||(n=r=a=s=0),It+=r*i*1.75,Td.set(-Math.sin(It)*Math.cos(ii),Math.sin(ii),-Math.cos(It)*Math.cos(ii)),Yc.set(Math.cos(It),0,-Math.sin(It));for(let m in Xn)Xn[m]-=i;let l=m=>t&&ys.has(m)&&Xn[m]<=0&&(Xn[m]=zd[m]);lr-=i,xo-=i;let h=Lr(ue.x,ue.z,.5);ue.y<h-1&&(h=0);let u=Math.abs(ue.z)>139.5||h>0;if(ti=!pa&&u&&a<=0&&ue.y<h+ds+(ti?1.2:.35)&&!zt&&t,l("dash")&&(jc.copy(Td).multiplyScalar(n||(s?0:1)).addScaledVector(Yc,s),ti&&(jc.y=0),jc.normalize(),lr=.24,Sd=-s,hr=Math.max(hr,.45),ke.play("dash"),He.ring(ue,"#6fe3ff",7)),l("spin")){xo=.55,hr=Math.max(hr,.5),ke.play("dash"),He.ring(ue,"#3dffb0",15,!0);for(let m=nt.length-1;m>=0;m--)nt[m].m.position.distanceTo(ue)<15&&(nt[m].hp-=3)<=0&&ah(m);for(let m of ut.bots.slice())m.mid.distanceTo(ue)<13*m.s&&ut.hitBot(m,5,m.mid);for(let m=Nn.length-1;m>=0;m--)Nn[m].m.position.distanceTo(ue)<20&&(He.burst(Nn[m].m.position,"#3dffb0",8,10,.7),Oi(Nn,m))}if(l("slam")&&(pa=!0,hr=1,ke.play("dash")),l("power")&&Bm(!0),My(i,l),ys.clear(),(I.chainT-=i)<0&&(I.chain=0),$c()&&(I.time-=i,I.lvlN=1+Math.floor(I.t/16),Jm(),I.time<=0))return nh();if(I.end&&(I.end-=i)<=0)return I.end=0,nh();if(I.mode==="survive"&&!I.end&&(eg(),!nt.length&&!ut.bots.length&&(I.gap||(Ot("Wave cleared","good",1500),I.score+=100*I.wave),I.gap+=i,I.gap>1.7)))return wo({wave:!0,title:"Answer for an extra life"});if(ti)or.set(-Math.sin(It),0,-Math.cos(It)).multiplyScalar(n).addScaledVector(Yc,s),or.lengthSq()>1&&or.normalize(),or.multiplyScalar(o?27:13),Yt.lerp(or,1-Math.exp(-i*11)),Yt.y=0;else{let m=n>0?o?98:50:24;or.copy(Td).multiplyScalar(n*m).addScaledVector(Yc,s*(o?60:34)),or.y+=a*34,t||(or.y=-14),Yt.lerp(or,1-Math.exp(-i*(n||a||s?3.2:2.6)))}if(lr>0){Yt.copy(jc).multiplyScalar(150);for(let m=0;m<4;m++)He.spark(ue.x+(Math.random()-.5)*2,ue.y+(Math.random()-.5)*3,ue.z+(Math.random()-.5)*2,0,0,0,"#6fe3ff",.4,1.1)}else lr>-i&&Yt.multiplyScalar(.45);if(pa&&(Yt.set(0,-170,0),He.spark(ue.x,ue.y+1,ue.z,0,10,0,"#ffc53d",.5,1.6),ue.y-h-ds<170*i))if(pa=!1,ue.y=h+ds,Yt.set(0,0,0),hr=.4,St.set(ue.x,h,ue.z),u){for(let m=0;m<12;m++){let b=m/12*6.283;ut.puff(ue.x+Math.cos(b)*4,h+1.5,ue.z+Math.sin(b)*4,9,Math.cos(b)*26,2,Math.sin(b)*26,1.4)}Bd(St,22,9),He.ring(St,"#ffc53d",32,!0)}else He.burst(St,"#bfeef0",90,30,1.4),He.ring(St,"#bfeef0",26,!0),ke.play("boom");let d=ue.y;ue.addScaledVector(Yt,i);let p=Oc(ue);if(p)if(lr>0&&ue.y<p.h){let m=p.k;lr=0,Yt.multiplyScalar(-.15),m&&(ut.hurt(m,6,ue),yi=Math.max(yi,.5))}else ti||Yt.multiplyScalar(1-i*3);ti&&!p&&(ue.y=Math.max(d-i*9,h+ds)),ue.y=en(ue.y,Math.abs(ue.z)<140?1.2:ds,290);let g=640;for(let m of["x","z"])Math.abs(ue[m])>g&&(ue[m]=Math.sign(ue[m])*g,Yt[m]*=-.3);Mt.walk=ti?Math.hypot(Yt.x,Yt.z)/14:-1,Mt.spin=xo>0?(1-xo/.55)*12.566:0,Mt.barrel=Sd&&lr>-.25?Sd*(1-(lr+.25)/.49)*6.283:0,Mt.dive=pa?1:0,Mt.root.position.copy(ue),Mt.root.rotation.y=It;let v=Yt.length()/50;if(Mt.update(i,n<0?.1:v,en(r-s*.8,-1,1),en(a+ii*n,-1,1),gs),Mt.root.visible=fa<=0||Math.floor(I.t*12)%2===0,I.shield=Math.min(100,I.shield+i*3),ke.wind(en(v,0,2)/2),v>.45&&!ti)for(let m of[-1,1])St.set(m*.3,-.4-Math.random()*.3,2.4).applyMatrix4(Mt.root.matrixWorld),He.spark(St.x,St.y,St.z,-Yt.x*.1,-Yt.y*.1,-Yt.z*.1,v>1.4?"#ffd27a":"#3dffb0",.5,.5+v*.3);if(ue.y<5&&!ti&&Math.abs(ue.z)<138&&v>.3)for(let m=0;m<3;m++)He.spark(ue.x+(Math.random()-.5)*3,0,ue.z+(Math.random()-.5)*3,(Math.random()-.5)*12,6+Math.random()*9,(Math.random()-.5)*12,"#bfeef0",.7,.7);(e("fire")||Vr||Yd)&&Id<=0&&t&&Bm(),ut.update(i,ue,I.t,I.lvlN,t);let f=on;if(on=I.mode==="menu"?null:ut.closest(ue),on&&on!==f&&on.ask&&ke.play("talk"),(I.mode==="open"||$c())&&(I.squad-=i)<0&&(I.squad=26,nt.length<3&&ue.y>8)){let m=Math.random()*6.28,b=kt(ue.x+Math.cos(m)*90,Math.max(ue.y,30)+12,ue.z+Math.sin(m)*90);for(let M=0;M<Math.min(5,2+I.lvlN/3|0);M++)Or(b,12);Ot("Bug swarm","bad",1400)}if(Eo()&&nt.length){let m=nt[0].at;ot.subVectors(ue,m),ot.y=0;let b=ot.length();if(b>34&&m.addScaledVector(ot,Math.min(1,24*i/b)),m.y+=(Math.max(Lr(m.x,m.z,12)+14,ue.y+7)-m.y)*i*.8,b>330)if(I.mode==="survive")for(let M of nt)M.at.set(ue.x+60,ue.y+20,ue.z);else for(;nt.length;)Oi(nt,0)}for(let m=vs.length-1;m>=0;m--){let b=vs[m];b.t-=i,b.aim&&(St.subVectors(b.aim,b.m.position).normalize(),b.d.lerp(St,Math.min(1,i*9)).normalize(),b.m.lookAt(St.copy(b.m.position).add(b.d)));let M=b.m.position,E=Math.ceil(210*i/3),D=b.t<0;for(let z=0;z<E&&!D;z++){M.addScaledVector(b.d,210*i/E);let N=am(M.x,M.y,M.z),V=!!N||M.y<0&&Math.abs(M.z)>140||M.y<-1.2;if(!V){for(let W=nt.length-1;W>=0;W--)if(nt[W].m.position.distanceTo(M)<3.6){if(V=!0,!b.big){let G=nt[W];G.hp-=G.ice>0?2:1,G.kick=1,He.burst(M,"#ff8a5c",10,14,.7),ke.play("hit"),G.hp<=0&&ah(W)}break}}if(!V){for(let W of ut.bots)if(W.mid.distanceTo(M)<3.1*W.s){V=!0,b.big||ut.hitBot(W,1,M);break}}!V&&ze==="boss"&&!(nt.length&&b.aim&&b.aim!==pn.g.position)&&pn.g.position.distanceTo(M)<14&&(V=!0,b.big||_g(1,M)),V&&(D=!0,b.big?Bd(M,17,12):N&&(He.burst(M,"#ffd9a0",7,10,.6),N.k&&ut.hurt(N.k,1,M)))}D&&Oi(vs,m)}for(let m of nt){if(m.ice>0){m.ice-=i,m.ice<=0&&m.cube&&(m.m.remove(m.cube),m.cube=null),m.m.scale.setScalar(1.35);continue}m.in=Math.min(1,m.in+i),m.a+=m.v*i*(ze==="travel"?.7:1),m.kick=Math.max(0,(m.kick||0)-i*4),ot.set(m.at.x+Math.cos(m.a)*m.r,m.at.y+m.y+Math.sin(I.t*1.7+m.a*2)*3,m.at.z+Math.sin(m.a)*m.r);let b=ue.distanceTo(m.at)<90;ze==="travel"?m.m.position.copy(ot):m.m.position.lerp(ot,Math.min(1,i*4)),m.m.position.lengthSq()<1&&m.m.position.copy(ot),b?m.m.lookAt(St.copy(m.m.position).multiplyScalar(2).sub(ue)):m.m.rotation.y=-m.a-(m.v>0?Math.PI:0),m.m.rotation.z+=Math.sin(I.t*22+m.a)*.12,m.m.scale.setScalar(1.35*m.in*(1+m.kick*.3)),m.t-=i,b&&m.t<0&&ze!=="travel"&&(m.t=2.8+Math.random()*3,Xm(m.m.position,St.subVectors(ue,m.m.position).normalize().clone()))}for(let m=Nn.length-1;m>=0;m--){let b=Nn[m],M=b.m.position;if(b.t-=i,M.addScaledVector(b.d,b.v*i),Bi>0&&!b.mine&&M.distanceTo(ue)<6.5){b.mine=!0;let E=So(M,130)[0];E?b.d.subVectors(E.p,M).normalize():b.d.negate(),b.v=85,b.t=3,b.m.material=bg,ke.play("hit"),He.burst(M,"#6fe3ff",10,10,.6)}if(b.mine){let E=So(M,4.5)[0];E&&(by(E,5,M.clone()),b.t=-1)}else M.distanceTo(ue)<2.4&&fa<=0&&(vy(14),b.t=-1);(b.t<0||kr(M.x,M.y,M.z))&&(He.burst(M,"#ff3552",6,8,.6),Oi(Nn,m))}for(let m=vi.length-1;m>=0;m--){let b=vi[m].m;b.rotation.z+=i,b.position.distanceTo(ue)<6&&(He.burst(b.position,"#ffc53d",26,16,.8),He.ring(b.position,"#ffc53d",9),ke.play("ring"),ma("ring"),I.score+=Math.round(25*Qc()),$c()&&(I.time+=3),I.shield=Math.min(100,I.shield+15),Oi(vi,m),Eo()&&Ym())}zi.update(i,ze==="open");let y=Qt.uAtk.value,x=Qt.uHeal.value;if(x.y>0&&(x.w+=i*95,x.y=Math.max(0,1-x.w/330)),["travel","fight","open"].includes(ze)&&(y.w=Math.min(120,y.w+i*(y.w<45?14:.8)),I.city-=i*.07),ze==="travel"&&ue.distanceTo(tn)<85&&(ze="fight",bn=0,zt=!1,Ot("Blast the bugs","",1600),Gr()),ze==="fight"&&!nt.length&&(ze="open",bn=0,Ot("Shield down","good",900),ke.play("open"),Gr()),ze==="open"&&bn>.9)return wo();if(ze==="healed"&&bn>3.4&&Zm(),ze==="boss"&&I.bossHp<=0)return He.ring(pn.g.position,"#ffc53d",40),ke.play("boom"),wo();if(ze==="boss"){let m=pn.g.position;if(m.y+=(88+Math.sin(I.t*.7)*5-m.y)*Math.min(1,i*.9),tn.copy(m),I.shot=(I.shot??3)-i,I.shot<0&&bn>3&&ue.distanceTo(m)<170){I.shot=2.4;for(let b of[-.16,0,.16]){let M=new Le(Vm,Wm);M.scale.setScalar(1.35),St.subVectors(ue,m).normalize().applyAxisAngle(kt(0,1,0),b),M.position.copy(m).addScaledVector(St,13),bt.add(M),Nn.push({m:M,d:St.clone(),v:40,t:5})}}}if(ze==="bossdead"){let m=pn.g;if(m.rotation.z+=i*1.5,m.position.y-=i*12*bn,Math.random()<i*14&&(St.copy(m.position).add(kt((Math.random()-.5)*22,(Math.random()-.5)*22,(Math.random()-.5)*22)),He.burst(St,Math.random()<.5?"#ffc53d":"#ff3552",40,26,1.6),ke.play("boom"),yi=.5),bn>2.8&&m.visible)for(He.burst(m.position,"#ffc53d",200,70,2.4),He.burst(m.position,"#19c37d",160,60,2.2),He.ring(m.position,"#19c37d",130,!0),m.visible=!1,I.stopped++,y.w=0,Qt.uHeal.value.set(-190,1,0,0),ke.play("win"),Ot("City saved","good",3e3);nt.length;)Oi(nt,0);bn>5.4&&rh(!0)}I.city<=0&&I.mode==="patrol"&&ze!=="done"&&rh(!1)}var fs=1;function Sy(i){if(I.mode==="menu"){Oe.view?.enabled!==!0&&Fi.copy(ue);let l=Qt.uTime.value*.05+2.45,h=Oe.aspect>1;ue.set(-96,62,26),Mt.root.position.copy(ue),Mt.root.visible=!0;let u=Math.sin(l*2)*.16+3.42;Mt.root.rotation.y=u-Math.PI+Math.PI+.32,Mt.update(i,.04,0,0,gs),Oe.position.set(ue.x+Math.sin(u+Math.PI)*6.6,ue.y+.1,ue.z+Math.cos(u+Math.PI)*6.6),Oe.lookAt(ue.x,ue.y+.45,ue.z),Oe.fov!==48&&(Oe.fov=48,Oe.updateProjectionMatrix()),Oe.setViewOffset(innerWidth,innerHeight,h?-innerWidth*.2:0,h?0:innerHeight*.2,innerWidth,innerHeight);return}Oe.view?.enabled&&Oe.clearViewOffset();let e=!me("quiz").hidden||ze==="done",t=It-dr;dr+=t*(1-Math.exp(-i*(Ht.classList.contains("touch")||zt?9:40)));let n=Yt.length()/50;e&&(dr=It+=i*.06);let r=Math.cos(ii);ni.set(-Math.sin(dr)*r,Math.sin(ii),-Math.cos(dr)*r);let s=e?15:ti?8:8.8+Math.min(n,2)*1.2,a=ti?2.6:2.9;Fi.lerp(St.set(ue.x,ue.y+a,ue.z),1-Math.exp(-i*16));let o=1;for(let l=1;l<=10;l++){let h=l/10*s;if(kr(Fi.x-ni.x*h,Fi.y-ni.y*h,Fi.z-ni.z*h)||Fi.y-ni.y*h<.7){o=Math.max(.12,(l-1)/10);break}}fs=o<fs?o:fs+(o-fs)*Math.min(1,i*5),Oe.position.copy(Fi).addScaledVector(ni,-s*fs),fs<.5&&(Oe.position.y+=(.5-fs)*2),Oe.lookAt(ot.copy(Oe.position).addScaledVector(ni,50)),yi=Math.max(0,yi-i*2),gs||Oe.position.add(St.set(Math.random()-.5,Math.random()-.5,0).multiplyScalar(yi*.7));let c=62+en(n-.7,0,1.3)*14;Xc+=(c-Xc)*Math.min(1,i*4),Math.abs(Oe.fov-Xc)>.05&&(Oe.fov=Xc,Oe.updateProjectionMatrix()),Oe.updateMatrixWorld(),me("speed").style.opacity=gs?0:en(n-1.1,0,1)}var Ty=[...document.querySelectorAll("[data-m]")],Ey=me("radar").getContext("2d"),oh={},Ad=(i,e)=>{oh[i]!==e&&(oh[i]=e,me(i).textContent=e)};function wg(i){Ad("pts",I.score.toLocaleString("en")),Ad("combo",I.chain>2?`${I.chain} in a chain${Qc()>1?`, x${Qc()} points`:""}`:I.streak>1?`${I.streak} right in a row`:"");let e=me("cityb"),t=me("shb");e.firstElementChild.style.width=en(I.city,0,100)+"%",e.classList.toggle("low",I.city<35),t.firstElementChild.style.width=en(I.shield,0,100)+"%",me("hurt").style.opacity=Math.max(0,(+me("hurt").style.opacity||0)-i*2),Pd-=i,Pd<0&&(me("keys").style.opacity=0),me("guide").classList.toggle("on",zt),me("guide").style.visibility=ze==="travel"||ze==="boss"&&ue.distanceTo(tn)>120?"":"hidden";let n=me("mark"),r=["travel","fight","open","boss"].includes(ze);if(r){ot.copy(tn).project(Oe);let v=innerWidth,f=innerHeight,y=ot.z>1,x=(y?-ot.x:ot.x)*v/2+v/2,m=(y?1:-ot.y)*f/2+f/2,b=y||x<40||x>v-40||m<110||m>f-120,M=ue.distanceTo(tn);if(n.style.display=M>(ze==="boss"?120:60)?"block":"none",b){let E=Math.atan2(m-f/2,x-v/2),D=Math.min((v/2-50)/Math.abs(Math.cos(E)||.001),(f/2-130)/Math.abs(Math.sin(E)||.001));x=v/2+Math.cos(E)*D,m=f/2+Math.sin(E)*D,n.style.setProperty("--a",E+"rad")}n.classList.toggle("edge",b),n.style.transform=`translate(${x|0}px,${m|0}px)`,n.lastElementChild.textContent=Math.round(M)+" m"}else n.style.display="none";let s=!me("quiz").hidden,a=(v,f,y,x,m)=>{if(ot.set(f,y,x).project(Oe),!m||ot.z>1){v.hidden=!0;return}v.hidden=!1,v.style.transform=`translate(${(ot.x+1)*innerWidth/2|0}px,${(1-ot.y)*innerHeight/2|0}px) translate(-50%,-100%)`};on&&Ad("talkt",on.ask?`${on.adv?"Advise":"Help"} ${on.name}`:`Talk to ${on.name}`),a(me("talk"),on?.x,5,on?.z,on&&!s&&!(Kc>0&&bo===on)),Kc-=i,a(me("say"),bo?.x,4.4,bo?.z,bo&&Kc>0&&!s);for(let v of Ty){let f=en(1-Xn[v.dataset.m]/zd[v.dataset.m],0,1).toFixed(2);oh[v.dataset.m]!==f&&(oh[v.dataset.m]=f,v.style.setProperty("--v",f),v.classList.toggle("rdy",f==="1.00"),document.querySelector(`#touch [data-k=${v.dataset.m}]`).classList.toggle("wait",f!=="1.00"))}let o=vg(),c=me("aim");if(o?(ot.copy(o).project(Oe),c.style.opacity=1,c.style.transform=`translate(${(ot.x+1)*innerWidth/2}px,${(1-ot.y)*innerHeight/2}px) rotate(${I.t*90%360}deg)`):c.style.opacity=0,(Fm-=i)>0)return;Fm=.05;let l=Ey,h=132,u=128/420;l.clearRect(0,0,264,264),l.save(),l.beginPath(),l.arc(h,h,128,0,7),l.clip(),l.fillStyle="#06130fe0",l.fillRect(0,0,264,264),l.translate(h,h),l.rotate(It),l.fillStyle="#1f5a63";let d=v=>(v-ue.x)*u,p=v=>(v-ue.z)*u;l.fillRect(d(-900),p(-900),1800*u,1800*u),l.fillStyle="#17352b";for(let v of[-1,1])l.fillRect(d(-600),p(v>0?140:-590),1200*u,450*u);l.fillStyle="#b9d2c7",l.fillRect(d(33),p(-140),16*u,280*u);let g=(v,f,y,x)=>{let m=d(v),b=p(f),M=Math.hypot(m,b);M>116&&(m*=116/M,b*=116/M),l.fillStyle=x,l.beginPath(),l.arc(m,b,y,0,7),l.fill()};for(let v of vi)v.m.position.distanceTo(ue)<400&&g(v.m.position.x,v.m.position.z,4,"#ffc53d");r&&g(tn.x,tn.z,11+Math.sin(I.t*6)*2,"#ff6474");for(let v of nt)g(v.m.position.x,v.m.position.z,4,"#ff9aa5");for(let v of ut.bots)g(v.mid.x,v.mid.z,v.heavy?9:6,"#ff3552");for(let v of ut.ppl)v.ask&&g(v.x,v.z,6,"#ffffff");l.restore(),l.fillStyle="#fff",l.beginPath(),l.moveTo(h,h-13),l.lineTo(h+9,h+10),l.lineTo(h,h+5),l.lineTo(h-9,h+10),l.fill(),l.strokeStyle="#ffffff66",l.lineWidth=3,l.beginPath(),l.arc(h,h,129,0,7),l.stroke()}function lh(i,e=!0){if(Yn)return;let t=!me("quiz").hidden;ur.update(t?i*.35:i,Oe),t?(xt.done||(xt.t+=i,me("qtime").firstElementChild.style.width=Math.max(0,100-xt.t*5)+"%"),Mt.update(i,.05,0,0,gs),zi.update(i,!0),ut.update(i*.5,ue,Qt.uTime.value,0,!1)):I.mode==="menu"?ut.update(i,ue,Qt.uTime.value,0,!1):I.mode!=="menu"&&ze!=="done"&&wy(i),pn.g.visible&&ze!=="bossdead"&&pn.update(i,ue),He.update(t?i*.35:i,Oe),Sy(i),Ht.classList.contains("fly")&&wg(i),e&&(Mn?Mn.render(i):Un.render(bt,Oe))}function Sg(i){requestAnimationFrame(Sg);let e=(i-Fd)/1e3;if(Fd=i,lh(en(e,.001,.05)),gg&&!document.hidden&&e<.5&&I.mode!=="menu"&&(Ed+=e,++Um===90)){let t=90/Ed;Um=Ed=0,Zc=t<36?Zc+1:0,Zc>=2&&gi>0&&(gi--,Zc=0,To())}}(async()=>{try{await Promise.race([document.fonts.load("800 60px Gabarito"),new Promise(r=>setTimeout(r,2500))])}catch{}await new Promise(r=>setTimeout(r,30)),ur=lm(bt,fr),Rd=ur.pm,Mt=um(bt),He=dm(bt),zi=mm(bt),pn=gm(bt,Rd),ut=hm({scene:bt,city:ur,fx:He,sfx:ke,small:fr,shoot:(r,s,a,o)=>Xm(r,s,a,o),onKill:r=>{kd(r.heavy?300:80),I.beaten++,ma("bot"),r.heavy&&ma("heavy")},onSmash:()=>{kd(20),I.smashed++,ma("smash")}}),_y(),To();let i=new na(Un),e=new zs;e.add(ur.dome.clone()),bt.environment=i.fromScene(e,0,.1,5e3).texture,bt.environmentIntensity=.55;let t=At.get("lvl");if(t){let r=document.querySelector(`[name=lvl][value=${t==="pro"?"pro":"rookie"}]`);r.checked=!0}if(Co(),Vd(),lh(.016),document.querySelectorAll("[data-go]").forEach(r=>r.disabled=!1),ym().then(Dd),An.duel){let r=An.duel;document.querySelector(`[name=lvl][value=${r.l}]`).checked=!0,Co(),me("duel").hidden=!1,me("duelt").textContent=`${r.by||"A friend"} scored ${r.s.toLocaleString("en")} in ${da[r.m]}${r.v?`, with ${r.v.right} right ${r.v.right===1?"answer":"answers"} and ${r.v.bots} robots beaten`:""}. Can you beat that?`,me("duelb").onclick=()=>ig(r.m)}let n=An.ask&&rg(An.ask);n&&setTimeout(()=>wo({solo:!0,q:n,title:"What would you do?"}),500),me("load").classList.add("off"),Od?window.pp={showTop:Dd,pick:lg,get seen(){return cr},get run(){return Hi},set run(r){Hi=r},draw(){Mn?Mn.render(.016):Un.render(bt,Oe)},hero:Mt,startDesk:Wd,get desk(){return ih},over:nh,snap:uh,shareScore:Ao,ADVICE:sr,BANK:Ui,idOf:zr,hud:wg,fx:He,get hole(){return Br},get wallT(){return Bi},set cy(r){dr=r},S:I,P:ue,vel:Yt,world:ut,city:ur,bolts:vs,orbs:Nn,coins:vi,cd:Xn,mvq:ys,turn:Zd,talk:Xd,get ground(){return ti},get pal(){return on},set mf(r){Vr=r},frame:lh,begin:Hr,answer:qd,proceed:cg,keys:gr,bugs:nt,boss:pn,anchor:tn,SITES:ha,get phase(){return ze},set phase(r){ze=r},get cur(){return xt},set auto(r){zt=r},get auto(){return zt},look(r,s=0){It=dr=r,ii=s},bossTime:sg,ren:Un,cam:Oe,camP:Fi,solved:ag,finish:rh,set q(r){gi=r,To()}}:requestAnimationFrame(r=>{Fd=r,Sg(r)})})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
