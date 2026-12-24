import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// ---------- small helpers ----------
let seed = 7;
export const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const rr = (a, b) => a + rnd() * (b - a);
const M = (x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
// one coloured piece of a merged model
export function part(geo, color, m, power = 1) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (m) g.applyMatrix4(m);
  const c = new THREE.Color(color).multiplyScalar(power), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv');
  return g;
}
export const merge = list => mergeGeometries(list);
const BOX = new THREE.BoxGeometry(1, 1, 1);
export const box = (w, h, d, x, y, z, color, power, ry = 0) => part(BOX, color, M(x, y, z, w, h, d, 0, ry, 0), power);
const cyl = (r1, r2, h, x, y, z, color, power, n = 12, rx = 0, rz = 0) => part(new THREE.CylinderGeometry(r1, r2, h, n), color, M(x, y, z, 1, 1, 1, rx, 0, rz), power);

// ---------- palette and shared shader code ----------
export const COL = { zenith: '#0a2a3a', upper: '#2a6072', mid: '#d9705c', horizon: '#ffb871', sun: '#ffd9a0', fog: '#b86a5c', water: '#0b2f38' };
export const U = {
  uTime: { value: 0 }, uAtk: { value: new THREE.Vector4(0, 0, 0, 0) }, uHeal: { value: new THREE.Vector4(0, 0, 0, 0) },
  uSun: { value: new THREE.Vector3(-0.86, 0.13, -0.34).normalize() },
  cZen: { value: new THREE.Color(COL.zenith) }, cUp: { value: new THREE.Color(COL.upper) }, cMid: { value: new THREE.Color(COL.mid) },
  cHor: { value: new THREE.Color(COL.horizon) }, cSun: { value: new THREE.Color(COL.sun) },
};
const COMMON = `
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
`;
const END = `
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;
const mat = (vertexShader, fragmentShader, extra = {}) => new THREE.ShaderMaterial({ uniforms: { ...U, ...(extra.uniforms || {}) }, vertexShader, fragmentShader: COMMON + fragmentShader, ...extra.opt });

// ---------- layout ----------
export const LAND = { x: 600, z0: 140, z1: 590 }, PITCH = 62, BLOCK = 46;
const bx = i => -558 + 62 * i, bz = (s, j) => s * (183 + 62 * j);
export const SITES = [
  { id: 'phishing', name: 'Phishing', place: 'Lagoon Bank', line: 'Fake emails are fooling the bank\'s customers.', x: bx(10), z: bz(1, 1), top: 172 },
  { id: 'ransomware', name: 'Ransomware', place: 'Harbour Hospital', line: 'Patient files are being locked.', x: bx(4), z: bz(-1, 1), top: 52 },
  { id: 'ddos', name: 'DDoS', place: 'Skyline Telecoms', line: 'A flood of traffic is taking the network down.', x: bx(14), z: bz(-1, 2), top: 128 },
  { id: 'passwords', name: 'Password attack', place: 'Bright Star School', line: 'Someone is guessing the teachers\' passwords.', x: bx(7), z: bz(-1, 3), top: 34 },
  { id: 'cloud', name: 'Cloud leak', place: 'City Data Centre', line: 'Private files have been left open to everyone.', x: bx(3), z: bz(1, 2), top: 40 },
  { id: 'wifi', name: 'Fake Wi-Fi', place: 'Sunrise Market', line: 'A fake hotspot is spying on shoppers.', x: bx(12), z: bz(-1, 0), top: 30 },
];

// ---------- collision ----------
let K = null; // the breakable building being laid down
const cells = new Map(), key = (x, z) => Math.floor(x / 62) + ',' + Math.floor(z / 62);
function solid(x, z, w, d, h) {
  const b = { x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, h, off: false, k: K }; if (K) K.sol.push(b);
  for (let i = Math.floor((b.x0 - 3) / 62); i <= Math.floor((b.x1 + 3) / 62); i++) for (let j = Math.floor((b.z0 - 3) / 62); j <= Math.floor((b.z1 + 3) / 62); j++) {
    const k = i + ',' + j; if (!cells.has(k)) cells.set(k, []); cells.get(k).push(b);
  }
}
export function heightAt(x, z, pad = 2) { let h = 0; for (const b of cells.get(key(x, z)) || []) if (!b.off && x > b.x0 - pad && x < b.x1 + pad && z > b.z0 - pad && z < b.z1 + pad && b.h > h) h = b.h; return h; }
export const FEET = 2.15;
export const solidAt = (x, y, z) => { for (const b of cells.get(key(x, z)) || []) if (!b.off && y < b.h && x > b.x0 - .3 && x < b.x1 + .3 && z > b.z0 - .3 && z < b.z1 + .3) return b; return null; };
export function collide(p, r = 1.4, top = FEET) {
  let hit = null;
  for (const b of cells.get(key(p.x, p.z)) || []) {
    if (b.off || p.y >= b.h + top || p.x < b.x0 - r || p.x > b.x1 + r || p.z < b.z0 - r || p.z > b.z1 + r) continue;
    const d = [p.x - (b.x0 - r), b.x1 + r - p.x, p.z - (b.z0 - r), b.z1 + r - p.z, b.h + top - p.y], m = Math.min(...d), i = d.indexOf(m);
    if (i === 0) p.x -= m; else if (i === 1) p.x += m; else if (i === 2) p.z -= m; else if (i === 3) p.z += m; else p.y += m;
    hit = b;
  }
  return hit;
}
export const inside = (x, y, z) => y < heightAt(x, z, .3);

// ---------- text on signs ----------
function sign(lines, bg, ink, w = 512, h = 256) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle';
  const s = Math.min(h / (lines.length * 1.25), 120);
  lines.forEach((t, i) => { let f = s; g.font = `800 ${f}px Gabarito, sans-serif`; while (g.measureText(t).width > w * .88) g.font = `800 ${--f}px Gabarito, sans-serif`; g.fillText(t, w / 2, h / 2 + (i - (lines.length - 1) / 2) * s * 1.12); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const signMat = (tex, p = 1.15) => { const m = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }); m.color.setScalar(p); return m; };

// ---------- build ----------
export function buildCity(scene, small) {
  const root = new THREE.Group(); scene.add(root);
  // sky
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2400, 32, 20), mat(
    `varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
    `varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=sky(d);float s=max(dot(d,uSun),0.);
     c+=cSun*(smoothstep(.9988,.9993,s)*3.2+pow(s,90.)*.55+pow(s,9.)*.2);
     if(d.y>0.005){vec2 q=d.xz/(d.y+.16);float cl=fbm(q*1.25+uTime*.004);cl=smoothstep(.5,.82,cl)*smoothstep(0.,.1,d.y)*smoothstep(.75,.25,d.y);
      vec3 cc=mix(cMid*.5,cHor*1.15,smoothstep(.55,.95,cl)*.5+.5*pow(s,2.));c=mix(c,cc,cl*.62);
      vec2 g=floor(d.xz/(d.y+.4)*190.);float st=step(.9965,h1(g))*smoothstep(.32,.7,d.y);c+=st*(.5+.5*sin(uTime*2.+h1(g+3.)*40.))*.9;}
     gl_FragColor=vec4(c,1.);${END}}`, { opt: { side: THREE.BackSide, depthWrite: false } }));
  dome.frustumCulled = false; dome.renderOrder = -1; root.add(dome);
  // water
  const water = new THREE.Mesh(new THREE.PlaneGeometry(5200, 5200).rotateX(-Math.PI / 2), mat(
    `varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    `varying vec3 wp;void main(){vec3 v=normalize(cameraPosition-wp);float dist=distance(cameraPosition,wp);float a=1./(1.+dist*.006);
     vec2 p=wp.xz*.055;float t=uTime*.35;vec2 g=vec2(ns(p*2.+t)-ns(p*2.+vec2(.6,0.)+t),ns(p*2.3-t)-ns(p*2.3+vec2(0.,.6)-t))*.5*smoothstep(900.,60.,dist)+vec2(ns(p*7.-t*2.)-.5,ns(p*7.+t*2.+9.)-.5)*.13*smoothstep(260.,30.,dist);
     vec3 n=normalize(vec3(g.x*a,1.,g.y*a));vec3 r=reflect(-v,n);r.y=abs(r.y);float f=.12+.88*pow(1.-max(dot(n,v),0.),4.);
     vec3 c=mix(vec3(.006,.045,.055),sky(r),f*.9);c+=cSun*pow(max(dot(r,uSun),0.),160.)*3.;
     float sh=min(abs(abs(wp.z)-140.),260.);float in_=step(abs(wp.x),600.);float col=h1(vec2(floor(wp.x/7.),1.));
     float sway=ns(vec2(wp.x*.35,wp.z*.22+uTime));float streak=smoothstep(.62,1.,col)*exp(-sh*.03)*sway*step(abs(wp.z),140.)*in_;
     c+=mix(vec3(1.,.55,.2),vec3(.3,.9,.8),step(.88,col))*streak*.75;
     gl_FragColor=vec4(haze(atk(c,wp),wp),1.);${END}}`));
  water.position.y = -1.2; root.add(water);
  // ground with roads, pavements and street lights drawn by the shader
  const gm = mat(`varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    `varying vec3 wp;void main(){vec2 q=vec2(wp.x+589.,abs(wp.z)-152.);vec2 m=mod(q,62.);vec2 cell=floor(q/62.);
     bvec2 rd=greaterThan(m,vec2(46.));float road=float(rd.x||rd.y)*step(0.,q.y);float aa=fwidth(wp.x)+fwidth(wp.z);
     vec3 c=mix(vec3(.10,.085,.075),vec3(.045,.085,.05),step(.72,h1(cell)));c*=.8+.4*ns(wp.xz*.6);
     vec3 as=vec3(.028,.03,.036)*(.85+.3*ns(wp.xz*.8));vec2 e=abs(m-54.);
     float dash=0.;if(rd.x&&!rd.y)dash=step(e.x,.22)*step(mod(wp.z,7.),3.6);if(rd.y&&!rd.x)dash=step(e.y,.22)*step(mod(wp.x,7.),3.6);
     as+=dash*.45*smoothstep(1.4,.2,aa);float kerb=(rd.x!=rd.y)?smoothstep(.5,0.,abs((rd.x?e.x:e.y)-7.3)):0.;as+=kerb*.12;
     c=mix(c,as,road);c=mix(c,vec3(.17,.14,.11),step(q.y,0.));
     vec2 l=vec2(rd.x?e.x-6.6:mod(wp.x,20.67)-10.3,rd.x?mod(wp.z,20.67)-10.3:e.y-6.6);float lamp=exp(-dot(l,l)*.035)*road;
     c+=vec3(1.,.6,.25)*lamp*.42;if(q.y<0.){vec2 k=vec2(mod(wp.x,18.)-9.,q.y+3.);c+=vec3(1.,.62,.28)*exp(-dot(k,k)*.05)*.5;}
     float sunl=max(dot(vec3(0,1,0),uSun),0.);c*=1.+sunl*2.;gl_FragColor=vec4(haze(atk(c,wp),wp),1.);${END}}`);
  for (const s of [-1, 1]) {
    const g = new THREE.Mesh(new THREE.BoxGeometry(LAND.x * 2, 6, LAND.z1 - LAND.z0), gm); g.position.set(0, -3, s * (LAND.z0 + LAND.z1) / 2); root.add(g);
  }

  // buildings
  const blds = [], B = [], roofs = [], tips = [], tall = [], reserved = new Set(SITES.map(s => s.x + ',' + s.z));
  const add = (x, z, w, d, y0, h, sd, st) => { K.inst.push(B.length); K.h = Math.max(K.h, y0 + h); B.push([x, y0, z, w, h, d, sd, st]); };
  const start = (x, z, w, d) => { K = { x, z, w, d, h: 0, inst: [], sol: [], roof: [], ads: [], tip: -1, hurt: 0, down: 0, state: 'up', t: 0 }; blds.push(K); };
  const clutter = (x, z, w, d, h) => {
    if (rnd() < .75) K.roof.push(roofs.length), roofs.push(box(w * .3, 2.6, d * .3, x + rr(-.2, .2) * w, h + 1.3, z + rr(-.2, .2) * d, '#4b4a4c'));
    if (rnd() < .5) K.roof.push(roofs.length), roofs.push(cyl(1.3, 1.3, 2.4, x + rr(-.35, .35) * w, h + 1.2, z + rr(-.35, .35) * d, '#20262b'));
  };
  for (const s of [-1, 1]) for (let j = 0; j < 7; j++) for (let i = 0; i < 19; i++) {
    const x = bx(i), z = bz(s, j); if (reserved.has(x + ',' + z)) continue;
    const c = s > 0 ? Math.exp(-((x - 60) ** 2 / 42000 + (z - 270) ** 2 / 17000)) : .34 * Math.exp(-((x - 60) ** 2 / 90000 + (z + 300) ** 2 / 40000));
    if (rnd() < .07) continue; // a small park
    if (c > .3 && rnd() < .62) {
      const h = 40 + c * 118 * rr(.6, 1.12), w = rr(25, 37), d = rr(25, 37), sd = rnd(), st = rnd(); start(x, z, w, d);
      if (rnd() < .5) { const h1 = h * rr(.45, .7); add(x, z, w, d, 0, h1, sd, st); add(x, z, w * .72, d * .72, h1, h - h1, sd, st); solid(x, z, w, d, h1); solid(x, z, w * .72, d * .72, h); clutter(x, z, w * .7, d * .7, h); }
      else { add(x, z, w, d, 0, h, sd, st); solid(x, z, w, d, h); clutter(x, z, w, d, h); add(x, z, w + 3, d + 3, 0, 7, sd, .99); solid(x, z, w + 3, d + 3, 7); }
      if (h > 95) { K.roof.push(roofs.length); K.tip = tips.length / 3; roofs.push(cyl(.25, .6, 20, x, h + 10, z, '#8a8f92')); tips.push(x, h + 20.5, z); }
      if (h > 60) tall.push({ x, z, w, d, h, k: K });
    } else for (const ox of [-11.7, 11.7]) for (const oz of [-11.7, 11.7]) {
      if (rnd() < .06) continue;
      const w = rr(15, 21), d = rr(15, 21), h = (9 + rnd() * 17 + c * 62 * rnd()), sd = rnd(); start(x + ox, z + oz, w, d); add(x + ox, z + oz, w, d, 0, h, sd, rnd()); solid(x + ox, z + oz, w, d, h); clutter(x + ox, z + oz, w, d, h);
    }
  }
  K = null;
  const bg = BOX.clone().translate(0, .5, 0), im = new THREE.InstancedMesh(bg, mat(
    `attribute vec2 aS,aD;varying vec3 wp,vN,vL;flat varying vec2 vS,vD;varying float vH;void main(){vS=aS;vD=aD;vN=normal;vec4 w=instanceMatrix*vec4(position,1.);wp=w.xyz;vL=vec3(position.x*length(instanceMatrix[0].xyz),w.y,position.z*length(instanceMatrix[2].xyz));vH=position.y;gl_Position=projectionMatrix*viewMatrix*w;}`,
    `varying vec3 wp,vN,vL;flat varying vec2 vS,vD;varying float vH;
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
     gl_FragColor=vec4(haze(atk(c,wp),wp),1.);${END}}`), B.length);
  const aS = new Float32Array(B.length * 2);
  B.forEach((b, i) => { im.setMatrixAt(i, M(b[0], b[1], b[2], b[3], b[4], b[5])); aS.set([b[6], b[7]], i * 2); });
  bg.setAttribute('aS', new THREE.InstancedBufferAttribute(aS, 2)); im.frustumCulled = false; root.add(im);
  const aD = new THREE.InstancedBufferAttribute(new Float32Array(B.length * 2), 2); aD.setUsage(THREE.DynamicDrawUsage); bg.setAttribute('aD', aD);

  // plain-coloured props share one hazy lit material
  const prop = (o = {}) => mat(
    `attribute vec3 color;varying vec3 wp,vN,vC;void main(){vC=color;mat4 m=modelMatrix;
     #ifdef USE_INSTANCING
     m=m*instanceMatrix;
     #endif
     vN=normalize(mat3(m)*normal);vec4 w=m*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    `varying vec3 wp,vN,vC;void main(){vec3 n=normalize(vN);float p=max(max(vC.r,vC.g),vC.b);vec3 c;if(p>1.05)c=vC;else{float d=max(dot(n,normalize(vec3(uSun.x,.4,uSun.z))),0.);c=vC*(cUp*.75+cMid*.25+vec3(.05))*(.65+.35*n.y)+vC*cHor*d*1.1;}
     gl_FragColor=vec4(haze(atk(c,wp),wp),1.);${END}}`, { opt: { side: THREE.DoubleSide, ...o } });
  const pm = prop();
  const starts = []; let nv = 0; for (const p of roofs) { starts.push([nv, p.attributes.position.count]); nv += p.attributes.position.count; }
  const roofM = new THREE.Mesh(merge(roofs), pm), roofP = roofM.geometry.attributes.position, roofY = roofP.array.slice(); roofM.frustumCulled = false; root.add(roofM);

  landmarks(root, pm);
  bridge(root, pm, tips);

  // red aircraft lights
  const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(tips, 3));
  root.add(new THREE.Points(tg, mat(`void main(){vec4 p=viewMatrix*vec4(position,1.);gl_PointSize=clamp(900./-p.z,2.,14.);gl_Position=projectionMatrix*p;}`,
    `void main(){float d=length(gl_PointCoord-.5);float b=.35+.65*step(.5,fract(uTime*.6));gl_FragColor=vec4(vec3(2.4,.25,.2)*b,smoothstep(.5,.1,d));${END}}`, { opt: { transparent: true, depthWrite: false } })));

  // palms along both shores
  const pl = [cyl(.22, .42, 9, 0, 4.5, 0, '#5a4433', 1, 6)];
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, g = new THREE.PlaneGeometry(1.1, 5, 1, 4); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const t = (p.getY(k) + 2.5) / 5; p.setXYZ(k, p.getX(k) * (1 - t * .85), 9 + 1.1 * Math.sin(t * 2.4) - t * t * 2.6, t * 4.6); } g.rotateY(a); g.computeVertexNormals(); pl.push(part(g, i % 2 ? '#4c9a55' : '#69b85f')); }
  const palms = []; for (const s of [-1, 1]) for (let x = -590; x < 595; x += small ? 24 : 13) palms.push(M(x + rr(-3, 3), 0, s * (144 + rr(0, 4)), 1, rr(.8, 1.35), 1, 0, rnd() * 6, 0));
  const pi = new THREE.InstancedMesh(merge(pl), pm, palms.length); palms.forEach((m, i) => pi.setMatrixAt(i, m)); pi.frustumCulled = false; root.add(pi);

  // billboards facing the lagoon
  const ads = [[['Think before', 'you click'], '#19c37d', '#06130f'], [['Update your apps', 'today'], '#ffc53d', '#06130f'], [['QuizPadi', 'quizpadi.com'], '#06130f', '#ffffff'], [['Never share', 'your code'], '#ff6b57', '#ffffff'], [['Two-step sign-in:', 'turn it on'], '#ffffff', '#0a3d2c'], [['Back up', 'your files'], '#0d6e63', '#ffffff']];
  const boards = []; tall.sort((a, b) => a.z - b.z).slice(0, 12).forEach((t, i) => {
    const [l, bgc, ink] = ads[i % ads.length], m = new THREE.Mesh(new THREE.PlaneGeometry(24, 12), signMat(sign(l, bgc, ink))); const z = t.z - t.d / 2 - .6;
    m.position.set(t.x, Math.max(20, t.h * .72), z); m.rotation.y = Math.PI; root.add(m); t.k.ads.push([m, m.position.y]); boards.push(m);
  });
  const setBoard = (i, l, bgc, ink) => { const m = boards[i % boards.length]; if (!m) return; m.material.map?.dispose(); m.material.map = sign(l, bgc, ink); m.material.needsUpdate = true; };
  // f: 0 standing, 1 gone. Sinks and leans the building, with its roof bits, sign and light.
  const m1 = new THREE.Matrix4(), tipP = tg.attributes.position, tipY = tipP.array.slice();
  function setB(k, f, ax = 0, az = 0) {
    const drop = f * (k.h + 9); for (const i of k.inst) { const b = B[i]; im.setMatrixAt(i, m1.copy(M(k.x, -drop, k.z, 1, 1, 1, ax * f, 0, az * f)).multiply(M(b[0] - k.x, b[1], b[2] - k.z, b[3], b[4], b[5]))); aD.setXY(i, drop, k.hurt); }
    im.instanceMatrix.needsUpdate = aD.needsUpdate = true; const gone = f > .02;
    for (const i of k.roof) for (let v = starts[i][0], e = v + starts[i][1]; v < e; v++) roofP.array[v * 3 + 1] = roofY[v * 3 + 1] - (gone ? drop + 40 * Math.min(1, f * 1.5) : 0);
    if (k.roof.length && f !== k.f) roofP.needsUpdate = true; for (const [m, y] of k.ads) { m.position.y = y - drop; m.visible = f < .9; } if (k.tip >= 0) { tipP.array[k.tip * 3 + 1] = tipY[k.tip * 3 + 1] - drop * 1.2; tipP.needsUpdate = true; } k.f = f;
  }

  // traffic: yellow danfo buses and cars
  const danfo = merge([box(2.5, 1.9, 6, 0, 1.55, 0, '#f6b81a'), box(2.56, .7, 5.2, 0, 1.95, 0, '#14181a'), box(2.58, .16, 6.02, 0, 1.25, 0, '#111111'), box(2.58, .16, 6.02, 0, .95, 0, '#111111'), box(2, .3, .1, 0, .95, -3.05, '#fff1c9', 3), box(2.2, .25, .1, 0, 1, 3.05, '#ff2a1a', 2.4), box(2.6, .7, 1, 0, .4, -1.9, '#0c0c0c'), box(2.6, .7, 1, 0, .4, 1.9, '#0c0c0c')]);
  const car = merge([box(2.1, .8, 4.6, 0, .85, 0, '#c9cdd0'), box(1.8, .7, 2.4, 0, 1.55, .2, '#14181a'), box(1.8, .25, .1, 0, .9, -2.35, '#fff1c9', 3), box(1.9, .22, .1, 0, .95, 2.35, '#ff2a1a', 2.4)]);
  const cars = [], nT = small ? 110 : 230;
  for (let i = 0; i < nT; i++) {
    const bus = i % 5 < 2, dir = rnd() < .5 ? 1 : -1, v = rr(11, 21);
    if (i % 6 === 0) cars.push({ bus, ax: 'z', c: 41 + dir * 3.4, a: -580, b: 580, dir, v, p: rr(-580, 580), br: 1 });
    else if (rnd() < .5) { const s = rnd() < .5 ? -1 : 1, k = Math.floor(rr(0, 18)); cars.push({ bus, ax: 'z', c: bx(k) + 31 + dir * 3.4, a: s > 0 ? 150 : -580, b: s > 0 ? 580 : -150, dir, v, p: rr(0, 400) * s + s * 160 }); }
    else { const s = rnd() < .5 ? -1 : 1, k = Math.floor(rr(0, 6)); cars.push({ bus, ax: 'x', c: s * (214 + 62 * k) + dir * 3.4, a: -585, b: 585, dir, v, p: rr(-580, 580) }); }
  }
  const nb = cars.filter(c => c.bus).length, dm = new THREE.InstancedMesh(danfo, pm, nb), cm = new THREE.InstancedMesh(car, pm, nT - nb); dm.frustumCulled = cm.frustumCulled = false; root.add(dm, cm);
  // boats with lanterns
  const boat = merge([part(new THREE.SphereGeometry(1, 10, 6, 0, 6.283, 1.57, 1.57), '#7a3f22', M(0, 1, 0, 1.5, 1.2, 6)), box(.15, 2, .15, 0, 2, 2, '#4b2b18'), part(new THREE.SphereGeometry(.4, 8, 6), '#ffb84d', M(0, 3.1, 2), 3.2)]);
  const boats = Array.from({ length: 16 }, () => ({ x: rr(-560, 560), z: rr(-105, 105), a: rnd() * 6, v: rr(1, 3) })), bm = new THREE.InstancedMesh(boat, pm, boats.length); bm.frustumCulled = false; root.add(bm);

  const o = new THREE.Object3D();
  return {
    root, dome, pm, blds, setB, setBoard, solidCount: B.length,
    update(dt, cam) {
      U.uTime.value += dt; dome.position.copy(cam.position);
      let a = 0, b = 0;
      for (const c of cars) {
        c.p += c.v * c.dir * dt; if (c.p > c.b) c.p = c.a; if (c.p < c.a) c.p = c.b;
        const y = c.br && Math.abs(c.p) < 176 ? 14 * Math.min(1, (176 - Math.abs(c.p)) / 40) : 0;
        if (c.ax === 'z') { o.position.set(c.c, y, c.p); o.rotation.set(0, c.dir > 0 ? Math.PI : 0, 0); } else { o.position.set(c.p, 0, c.c); o.rotation.set(0, c.dir > 0 ? -Math.PI / 2 : Math.PI / 2, 0); }
        o.updateMatrix(); c.bus ? dm.setMatrixAt(a++, o.matrix) : cm.setMatrixAt(b++, o.matrix);
      }
      dm.instanceMatrix.needsUpdate = cm.instanceMatrix.needsUpdate = true;
      boats.forEach((k, i) => { k.x += Math.sin(k.a) * k.v * dt; if (Math.abs(k.x) > 580) k.a = -k.a; o.position.set(k.x, -1.1 + Math.sin(U.uTime.value + i) * .15, k.z); o.rotation.set(0, Math.sin(k.a) > 0 ? 1.57 : -1.57, Math.sin(U.uTime.value * .8 + i) * .05); o.updateMatrix(); bm.setMatrixAt(i, o.matrix); }); bm.instanceMatrix.needsUpdate = true;
    },
  };
}

function bridge(root, pm, tips) {
  const g = [], X = 41;
  g.push(box(17, 1.6, 272, X, 13, 0, '#6d6a66'), box(.5, 1.1, 272, X - 8.3, 14.3, 0, '#c9b89f'), box(.5, 1.1, 272, X + 8.3, 14.3, 0, '#c9b89f'));
  for (const s of [-1, 1]) {
    g.push(part(BOX, '#6d6a66', M(X, 6.3, s * 155.5, 17, 1.6, 42, s * .335)));
    for (let z = 40; z < 140; z += 30) g.push(box(11, 14, 3, X, 5, s * (z + 18), '#59564f'));
    const z = s * 58; // tall pylon
    for (const q of [-1, 1]) g.push(part(BOX, '#e9e2d6', M(X + q * 5, 44, z, 2.2, 92, 3, 0, 0, q * .095)));
    g.push(box(19, 2.4, 3.4, X, 24, z, '#e9e2d6'), box(3.4, 10, 3.4, X, 92, z, '#19c37d', 1.6)); tips.push(X, 99, z);
  }
  for (let z = -130; z <= 130; z += 13) for (const q of [-1, 1]) g.push(box(.2, 5, .2, X + q * 7.6, 16, z, '#8a8f92'), box(1.1, .3, .5, X + q * 7.2, 18.5, z, '#ffc27a', 3));
  root.add(new THREE.Mesh(merge(g), pm));
  solid(X, 0, 17, 300, 14.6); for (const s of [-1, 1]) solid(X, s * 58, 12, 5, 98);
  const l = []; for (const s of [-1, 1]) for (const q of [-1, 1]) for (let k = 1; k <= 11; k++) for (const e of [-1, 1]) { const z = s * 58 + e * k * 5.6; l.push(X + q * 1.2, 91 - k * 1.6, s * 58, X + q * 8, 14, z); }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(l, 3));
  root.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: '#ffe2bd', transparent: true, opacity: .55 })));
}

function landmarks(root, pm) {
  const S = Object.fromEntries(SITES.map(s => [s.id, s])), g = [];
  const at = (s, f) => f((...a) => g.push(box(a[0], a[1], a[2], s.x + a[3], a[4], s.z + a[5], a[6], a[7], a[8])), (r1, r2, h, x, y, z, c, p, n) => g.push(cyl(r1, r2, h, s.x + x, y, s.z + z, c, p, n)));
  const label = (s, lines, w, h, x, y, z, bg, ink, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), signMat(sign(lines, bg, ink, 1024, Math.round(1024 * h / w)))); m.position.set(s.x + x, y, s.z + z); m.rotation.y = ry; root.add(m); };
  const four = (s, lines, w, h, y, r, bg, ink) => [[0, 1, 0], [0, -1, Math.PI], [1, 0, Math.PI / 2], [-1, 0, -Math.PI / 2]].forEach(([a, b, ry]) => label(s, lines, w, h, a * r, y, b * r, bg, ink, ry));

  let s = S.phishing; // bank: tapering tower with gold ribs
  at(s, (b, c) => { b(44, 10, 44, 0, 5, 0, '#d8c7a4'); for (let k = 0; k < 5; k++) { const w = 32 - k * 4, h = 30; b(w, h, w, 0, 10 + k * 30 + 15, 0, k % 2 ? '#0f4b42' : '#0c3b35'); for (const e of [-1, 1]) for (const f of [-1, -.33, .33, 1]) { b(.9, h, .5, f * w * .46, 25 + k * 30, e * w / 2, '#ffcf6b', 1.5); b(.5, h, .9, e * w / 2, 25 + k * 30, f * w * .46, '#ffcf6b', 1.5); } solid(s.x, s.z, w + 1, w + 1, 40 + k * 30); } c(0, 9, 14, 0, 167, 0, '#ffcf6b', 1.4, 4); });
  solid(s.x, s.z, 44, 44, 10); four(s, ['Lagoon Bank'], 26, 6, 32, 17, '#06130f', '#ffcf6b');
  s = S.ransomware; // hospital
  at(s, (b) => { b(44, 22, 18, 0, 11, -10, '#e9efec'); b(18, 44, 18, 0, 22, 8, '#f6f7f4'); b(44, 1.2, 18.4, 0, 14, -10, '#19c37d', 1.3); for (let y = 6; y < 42; y += 5) b(18.3, 2, 18.3, 0, y, 8, '#ffe0a8', 1.25); for (let x = -20; x <= 20; x += 5) b(2.6, 2.6, 18.3, x, 8, -10, '#ffe0a8', 1.25); for (const q of [-1, 1]) { b(3, 10, .5, 0, 49, 8 + q * 5, '#19c37d', 2); b(10, 3, .5, 0, 49, 8 + q * 5, '#19c37d', 2); } });
  solid(s.x, s.z - 10, 44, 18, 22); solid(s.x, s.z + 8, 18, 18, 44); label(s, ['Harbour Hospital'], 34, 5, 0, 19, -19.6, '#0a3d2c', '#ffffff', Math.PI); label(s, ['Harbour Hospital'], 17, 3.4, 0, 41, 17.4, '#0a3d2c', '#ffffff');
  s = S.ddos; // telecom mast
  at(s, (b, c) => { b(36, 12, 36, 0, 6, 0, '#cfc7ba'); b(36.4, 2, 36.4, 0, 8, 0, '#bff5e6', 1.3); for (let k = 0; k < 9; k++) { const y = 12 + k * 12, r = 7 - k * .62; for (const p of [-1, 1]) for (const q of [-1, 1]) b(1, 12.4, 1, p * r, y + 6, q * r, k % 2 ? '#f4f1ea' : '#ff5a43'); b(r * 2, .6, .6, 0, y + 12, r, '#e8e3da'); b(r * 2, .6, .6, 0, y + 12, -r, '#e8e3da'); b(.6, .6, r * 2, r, y + 12, 0, '#e8e3da'); b(.6, .6, r * 2, -r, y + 12, 0, '#e8e3da'); } c(6, 6, 3, 0, 98, 0, '#f4f1ea', 1, 16); c(6.2, 6.2, .7, 0, 98, 0, '#5ff0d0', 2, 16); });
  solid(s.x, s.z, 36, 36, 12); solid(s.x, s.z, 11, 11, 121); four(s, ['Skyline Telecoms'], 28, 4.6, 14.6, 17, '#0d6e63', '#ffffff');
  for (const [y, a] of [[70, .6], [84, 2.6], [58, 4.4]]) { const d = new THREE.Mesh(part(new THREE.SphereGeometry(4.4, 16, 8, 0, 6.283, 0, 1.1), '#f2efe8', M(0, 0, 0, 1, .6, 1, Math.PI / 2 * 1.02)), pm); d.position.set(s.x + Math.sin(a) * 6, y, s.z + Math.cos(a) * 6); d.rotation.y = a + Math.PI; root.add(d); }
  s = S.passwords; // school with a yard
  at(s, (b) => { b(44, 13, 12, 0, 6.5, -15, '#f2b84b'); b(12, 13, 30, -16, 6.5, 6, '#e8a63a'); b(46, 1.4, 14, 0, 13.6, -15, '#8a3324'); b(14, 1.4, 32, -16, 13.6, 6, '#8a3324'); for (let x = -19; x <= 19; x += 5.4) for (const y of [4, 9.5]) b(3, 2.4, 12.4, x, y, -15, '#fff0c4', 1.3); for (let z = -3; z <= 18; z += 5.2) for (const y of [4, 9.5]) b(12.4, 2.4, 3, -16, y, z, '#fff0c4', 1.3); b(24, .3, 26, 8, .3, 6, '#3f8248'); b(9, 21, 9, 8, 10.5, -15, '#f7d48a'); b(.3, 14, .3, 8, 27, -15, '#ffffff'); });
  solid(s.x, s.z - 15, 46, 14, 14); solid(s.x - 16, s.z + 6, 14, 32, 14); solid(s.x + 8, s.z - 15, 9, 9, 21); label(s, ['Bright Star School'], 24, 3.8, 8, 18, -8.5 - 1.8, '#0a3d2c', '#ffffff'); label(s, ['Bright Star School'], 30, 4, 0, 11, -21.7, '#0a3d2c', '#ffffff', Math.PI);
  s = S.cloud; // data centre: dark halls, moving light bars
  at(s, (b, c) => { for (const x of [-12, 12]) { b(20, 20, 42, x, 10, 0, '#26343a'); for (let y = 3; y < 19; y += 2.6) b(20.4, .5, 42.4, x, y, 0, y % 2 > 1 ? '#5ff0d0' : '#19c37d', 1.7); for (let z = -15; z <= 15; z += 10) { c(3, 3, 3, x, 21.5, z, '#aab2b3', 1, 14); c(2.4, 2.4, .3, x, 23.1, z, '#0d1416', 1, 14); } } b(8, 26, 10, 0, 13, -14, '#e6e3dc'); });
  solid(s.x, s.z, 44, 42, 23); solid(s.x, s.z - 14, 8, 10, 26); label(s, ['City Data Centre'], 30, 5, 0, 14, -21.8, '#06130f', '#5ff0d0', Math.PI); label(s, ['City Data Centre'], 30, 5, 0, 14, 21.8, '#06130f', '#5ff0d0');
  s = S.wifi; // market: rows of coloured umbrellas
  const cs = ['#ff6b57', '#ffc53d', '#19c37d', '#f4f1ea', '#1f8fa6', '#e5518d'];
  at(s, (b, c) => { for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { const x = -20 + i * 6.7, z = -20 + j * 6.7; if (i === 3) continue; const h = 3.4 + ((i * 7 + j * 3) % 4) * .35; c(.2, 3.5, 1.5, x, h + .7, z, cs[(i * 5 + j * 2) % 6], 1, 8); b(.16, h, .16, x, h / 2, z, '#e8e3da'); b(2.6, 1.1, 1.8, x, .6, z, cs[(i + j * 3) % 6]); if ((i + j) % 2) b(.5, .5, .5, x + 1.4, h, z, '#ffc27a', 3.2); } for (const e of [-1, 1]) b(1, 15, 1, e * 11, 7.5, -23, '#8a3324'); b(1.2, 18, 1.2, 0, 9, 0, '#4b4a4c'); });
  solid(s.x, s.z, 46, 46, 5); label(s, ['Sunrise Market'], 24, 6, 0, 13, -23.4, '#ff6b57', '#ffffff', Math.PI); label(s, ['Sunrise Market'], 24, 6, 0, 13, -22.6, '#ff6b57', '#ffffff');
  root.add(new THREE.Mesh(merge(g), pm));
}
