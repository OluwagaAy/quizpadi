import * as THREE from 'three';
// pooled sparks, energy bolts and shock rings
export function makeFx(scene) {
  const N = 1400, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), dat = new Float32Array(N * 2), vel = new Float32Array(N * 3), life = new Float32Array(N), max = new Float32Array(N).fill(1), drag = new Float32Array(N); let head = 0;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('col', new THREE.BufferAttribute(col, 3)); g.setAttribute('dat', new THREE.BufferAttribute(dat, 2));
  const pts = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 col;attribute vec2 dat;varying vec3 vC;varying float vA;void main(){vC=col;vA=dat.x;vec4 p=viewMatrix*vec4(position,1.);gl_PointSize=dat.x<=0.?0.:min(90.,dat.y*620./-p.z);gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vC*vA*1.6,smoothstep(.5,0.,d)*vA);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` }));
  pts.frustumCulled = false; scene.add(pts);
  const C = new THREE.Color();
  const spark = (x, y, z, vx, vy, vz, c, l, s, dr = 1.5) => { const i = head; head = (head + 1) % N; pos.set([x, y, z], i * 3); vel.set([vx, vy, vz], i * 3); C.set(c); col.set([C.r, C.g, C.b], i * 3); life[i] = max[i] = l; dat[i * 2 + 1] = s; drag[i] = dr; };
  const rings = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .035, 8, 64), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); m.visible = false; scene.add(m); return { m, t: 1, s: 10 }; });
  return {
    spark,
    burst(p, c, n = 40, sp = 22, s = 1) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), v = sp * (.25 + Math.random()); spark(p.x, p.y, p.z, Math.sin(b) * Math.cos(a) * v, Math.cos(b) * v, Math.sin(b) * Math.sin(a) * v, c, .5 + Math.random() * .8, s * (.4 + Math.random() * .9), 2.4); } },
    ring(p, c, s = 16, flat = false) { const r = rings.reduce((a, b) => b.t > a.t ? b : a); r.t = 0; r.s = s; r.flat = flat; r.m.material.color.set(c).multiplyScalar(2); r.m.position.copy(p); r.m.visible = true; },
    update(dt, cam) {
      for (let i = 0; i < N; i++) { if (life[i] <= 0) { dat[i * 2] = 0; continue; } life[i] -= dt; const k = Math.exp(-drag[i] * dt); for (let a = 0; a < 3; a++) { vel[i * 3 + a] *= k; pos[i * 3 + a] += vel[i * 3 + a] * dt; } dat[i * 2] = Math.max(0, life[i] / max[i]); }
      g.attributes.position.needsUpdate = g.attributes.col.needsUpdate = g.attributes.dat.needsUpdate = true;
      for (const r of rings) if (r.t < 1) { r.t += dt * 1.5; r.m.scale.setScalar(r.s * (1 - (1 - r.t) ** 3) + .1); r.m.material.opacity = Math.max(0, 1 - r.t); if (r.flat) r.m.rotation.set(Math.PI / 2, 0, 0); else r.m.quaternion.copy(cam.quaternion); if (r.t >= 1) r.m.visible = false; }
    },
  };
}
