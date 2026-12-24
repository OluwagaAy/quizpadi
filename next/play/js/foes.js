import * as THREE from 'three';
import { part, box, merge } from './city.js';
const M4 = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), typeof s === 'number' ? new THREE.Vector3(s, s, s) : s);
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// a glitch bug: beetle shell, legs, horns and an angry pair of eyes
export function bugModel() {
  const g = [part(new THREE.SphereGeometry(1.25, 18, 12), '#3b0d1c', M4(0, 0, .3, 0, 0, 0, V(1, .72, 1.25))), part(new THREE.SphereGeometry(.75, 14, 10), '#240811', M4(0, -.05, -1.25)), box(.1, .5, 2.6, 0, .72, .3, '#ff2f4f', 2.2)];
  for (const s of [-1, 1]) {
    g.push(part(new THREE.SphereGeometry(.23, 10, 8), '#ff4a5e', M4(s * .36, .12, -1.86, 0, 0, s * .5, V(1.5, .8, .7)), 3.4), part(new THREE.ConeGeometry(.16, 1.2, 8), '#ff7a4d', M4(s * .5, .75, -1.6, -.5, 0, -s * .55)));
    for (let k = 0; k < 3; k++) { g.push(part(new THREE.CylinderGeometry(.09, .13, 1.5, 6), '#14060b', M4(s * 1.5, -.15, -.6 + k * .85, 0, 0, s * 1.15)), part(new THREE.CylinderGeometry(.04, .09, 1.2, 6), '#ff2f4f', M4(s * 2.15, -.85, -.6 + k * .85, 0, 0, -s * .15), 1.5)); }
    g.push(part(new THREE.CircleGeometry(1.3, 14), '#ff9aa6', M4(s * 1.2, .95, .7, -1.35, 0, s * .3, V(.55, 1.2, 1)), 1.1));
  }
  return merge(g);
}
const bugGeo = { g: null };
export function makeBug(mat) { bugGeo.g ||= bugModel(); return new THREE.Mesh(bugGeo.g, mat); }

// the red beam and spinning core that mark an attacked building
export function makeCore(scene) {
  const g = new THREE.Group(); scene.add(g);
  const red = new THREE.MeshBasicMaterial({ color: '#ff1a38' }); red.color.multiplyScalar(1.5);
  const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(3.4, 1), new THREE.MeshBasicMaterial({ color: '#ff6b7a', wireframe: true, transparent: true, opacity: .85 })), heart = new THREE.Mesh(new THREE.OctahedronGeometry(1.7, 0), red);
  const shield = new THREE.Mesh(new THREE.SphereGeometry(7, 32, 20), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, a: { value: 1 } },
    vertexShader: `varying vec3 n,v,p;void main(){p=position;vec4 w=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-w.xyz;gl_Position=projectionMatrix*w;}`,
    fragmentShader: `uniform float t,a;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.);vec2 q=vec2(atan(p.z,p.x)*6.,p.y*1.4);q.x+=mod(floor(q.y),2.)*.5;vec2 e=abs(fract(q)-.5);float l=smoothstep(.42,.5,max(e.x,e.y));float s=smoothstep(.85,1.,sin(p.y*1.2-t*4.));gl_FragColor=vec4(vec3(1.35,.04,.1),(f*.75+l*.3+s*.22)*a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` }));
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 520, 20, 1, true).translate(0, 260, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { t: shield.material.uniforms.t, a: shield.material.uniforms.a, c: { value: new THREE.Color('#ff1330') } },
    vertexShader: `varying vec3 n,v;varying float y;void main(){y=position.y;vec4 w=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-w.xyz;gl_Position=projectionMatrix*w;}`,
    fragmentShader: `uniform float t;uniform vec3 c;varying vec3 n,v;varying float y;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(c*1.25,f*(.5+.18*sin(y*.12-t*6.))*smoothstep(520.,120.,y));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` }));
  g.add(shell, heart, shield, beam); g.visible = false;
  return { g, shield, heart, beam, update(dt, open) { shield.material.uniforms.t.value += dt; shell.rotation.y += dt * .7; shell.rotation.x += dt * .3; heart.rotation.y -= dt * 2; heart.scale.setScalar(1 + Math.sin(shield.material.uniforms.t.value * 5) * .12); const u = shield.material.uniforms.a; u.value += ((open ? 0 : 1) - u.value) * Math.min(1, dt * 5); } };
}

// The Botmaster: a giant virus with a face, spikes and swinging cables
export function makeBoss(scene, mat) {
  const g = new THREE.Group(), core = new THREE.Group(); scene.add(g); g.add(core); g.visible = false;
  const q = [part(new THREE.IcosahedronGeometry(9, 3), '#2b0a16')], up = V(0, 1, 0);
  for (let i = 0; i < 46; i++) { const y = 1 - (i + .5) / 23, r = Math.sqrt(1 - y * y), a = i * 2.39996, d = V(Math.cos(a) * r, y, Math.sin(a) * r); if (d.z < -.5) continue; const m = new THREE.Matrix4().compose(d.clone().multiplyScalar(10.6), new THREE.Quaternion().setFromUnitVectors(up, d), V(1, 1, 1)); q.push(part(new THREE.CylinderGeometry(.35, .75, 4, 8), '#5c1428', m)); m.setPosition(d.clone().multiplyScalar(12.8)); q.push(part(new THREE.SphereGeometry(1, 10, 8), '#ff3552', m, i % 3 ? 1.3 : 2.6)); }
  core.add(new THREE.Mesh(merge(q), mat));
  const f = [part(new THREE.SphereGeometry(6.2, 24, 16), '#0d0307', M4(0, 0, -4.6, 0, 0, 0, V(1, .82, .62)))];
  for (const s of [-1, 1]) f.push(part(new THREE.SphereGeometry(1.25, 16, 10), '#ffd23d', M4(s * 2.3, 1.1, -7.8, 0, 0, s * .45, V(1.35, .62, .5)), 2.6));
  for (let i = 0; i < 7; i++) f.push(part(new THREE.ConeGeometry(.42, 1.3, 4), '#ff3552', M4(-2.7 + i * .9, -1.7 - Math.sin(i / 6 * 3.14) * .7, -7.9, i % 2 ? 0 : Math.PI), 2.4));
  const face = new THREE.Mesh(merge(f), mat); face.scale.setScalar(1.3); face.position.z = -1.6; g.add(face);
  const arms = []; for (let i = 0; i < 6; i++) { const seg = []; for (let k = 0; k < 11; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1.35 - k * .09, 10, 8), mat); s.geometry = part(s.geometry, k % 3 === 2 ? '#ff3552' : '#3b0d1c', null, k % 3 === 2 ? 1.8 : 1); g.add(s); seg.push(s); } arms.push(seg); }
  const rings = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(16 + i * 3, .3, 8, 80), new THREE.MeshBasicMaterial({ color: i ? '#ffd23d' : '#ff4a5e' })); m.material.color.multiplyScalar(1.7); g.add(m); return m; });
  let t = 0, hurt = 0;
  return { g, rings, hit() { hurt = 1; }, update(dt, look) {
    t += dt; hurt = Math.max(0, hurt - dt * 5); core.rotation.z += dt * .3; g.scale.setScalar(1 + Math.sin(t * 2) * .012 + hurt * .05);
    if (look) { const a = Math.atan2(g.position.x - look.x, g.position.z - look.z); let d = a - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * Math.min(1, dt * 1.6); }
    arms.forEach((s, i) => { const a = i / 6 * 6.283 + .5; s.forEach((m, k) => { const r = 8.5 + k * 1.55; m.position.set(Math.cos(a) * r + Math.sin(t * 1.4 + k * .4 + i) * k * .3, -5 - k * 1.5 + Math.sin(t * 1.8 + k * .5 + i * 2) * k * .38, Math.sin(a) * r * .9 + 2); }); });
    rings[0].rotation.set(1.2 + Math.sin(t * .5) * .3, t * .8, 0); rings[1].rotation.set(1.7, -t * .6, .4);
  } };
}
