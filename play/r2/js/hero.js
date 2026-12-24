import * as THREE from 'three';
// "Padi": a flying robot whose head is a smiling Q, with an indigo adire cape.
function adire() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 384; const g = c.getContext('2d');
  g.fillStyle = '#1d2f7a'; g.fillRect(0, 0, 256, 384); g.strokeStyle = '#dfe8ff'; g.fillStyle = '#dfe8ff'; g.lineWidth = 3;
  for (let y = 0; y < 6; y++) for (let x = 0; x < 4; x++) {
    const X = x * 64 + 32, Y = y * 64 + 32;
    if ((x + y) % 2) { for (let r = 6; r < 30; r += 7) { g.beginPath(); g.arc(X, Y, r, 0, 7); g.stroke(); } }
    else { for (let a = 0; a < 8; a++) { g.beginPath(); g.ellipse(X + Math.cos(a * .785) * 15, Y + Math.sin(a * .785) * 15, 9, 3.4, a * .785, 0, 7); g.fill(); } g.beginPath(); g.arc(X, Y, 4, 0, 7); g.fill(); }
  }
  g.fillStyle = '#ffc53d'; g.fillRect(0, 0, 9, 384); g.fillRect(247, 0, 9, 384); g.fillRect(0, 368, 256, 16);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export function makeHero(scene) {
  const root = new THREE.Group(), roll = new THREE.Group(), body = new THREE.Group(); root.add(roll); roll.add(body); scene.add(root);
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .32, metalness: .15, ...o });
  const white = std('#f3f6f2'), green = std('#19c37d', { roughness: .28 }), dark = std('#0d211b', { roughness: .18, metalness: .4 }), gold = std('#ffc53d', { metalness: .5 });
  const glow = new THREE.MeshBasicMaterial({ color: '#3dffb0' }); glow.color.multiplyScalar(2.1);
  const jet = new THREE.MeshBasicMaterial({ color: '#7dffd0', transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); jet.color.multiplyScalar(1.8);
  const add = (p, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = [1, 1, 1]) => { const k = new THREE.Mesh(geo, m); k.position.set(x, y, z); k.rotation.set(rx, ry, rz); k.scale.set(...s); p.add(k); return k; };
  const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 16), sph = r => new THREE.SphereGeometry(r, 24, 18);
  // body
  add(body, cap(.42, .5), white, 0, .1, 0, 0, 0, 0, [1.12, 1, .86]); add(body, sph(.4), dark, 0, -.46, 0, 0, 0, 0, [1, .7, .85]);
  add(body, new THREE.TorusGeometry(.44, .055, 10, 32), green, 0, -.22, 0, Math.PI / 2, 0, 0, [1.05, .86, 1]);
  add(body, sph(.17), glow, 0, .28, -.31, 0, 0, 0, [1, 1, .5]); add(body, new THREE.TorusGeometry(.19, .04, 10, 24), gold, 0, .28, -.36);
  // jet pack
  add(body, new THREE.BoxGeometry(.5, .6, .24), dark, 0, .18, .4); for (const s of [-1, 1]) add(body, cap(.13, .42), green, s * .27, .14, .46);
  // head: the Q
  const head = new THREE.Group(); head.position.set(0, 1.12, 0); body.add(head);
  add(head, new THREE.TorusGeometry(.47, .14, 18, 44), white); add(head, sph(.45), dark, 0, 0, 0, 0, 0, 0, [1, 1, .42]);
  const eyes = [-1, 1].map(s => add(head, sph(.075), glow, s * .16, .1, -.19, 0, 0, 0, [1, 1.35, .6]));
  add(head, new THREE.TorusGeometry(.2, .036, 8, 24, Math.PI), glow, 0, -.03, -.185, 0, 0, Math.PI);
  add(head, cap(.095, .34), green, -.43, -.43, -.02, 0, 0, .8); add(head, cap(.09, .2), dark, 0, -.6, 0);
  for (const s of [-1, 1]) add(head, sph(.12), green, s * .6, 0, 0, 0, 0, 0, [.6, 1, 1]);
  add(head, new THREE.CylinderGeometry(.022, .022, .26, 8), dark, 0, .7, 0); add(head, sph(.065), glow, 0, .86, 0);
  // limbs
  const limb = (x, y, l1, l2, r, hand) => {
    const a = new THREE.Group(); a.position.set(x, y, 0); body.add(a); add(a, sph(r * 1.5), green); add(a, cap(r * .8, l1), dark, 0, -l1 / 2 - r, 0);
    const b = new THREE.Group(); b.position.y = -l1 - r * 1.6; a.add(b); add(b, cap(r * 1.18, l2), white, 0, -l2 / 2 - r * .4, 0); add(b, new THREE.TorusGeometry(r * 1.2, .03, 8, 20), gold, 0, -l2 - r * .3, 0, Math.PI / 2);
    if (hand) add(b, sph(r * 1.35), green, 0, -l2 - r * 1.8, 0); else add(b, cap(r * 1.35, .2), green, 0, -l2 - r * 1.4, -.08, 1.2);
    return [a, b];
  };
  const [aL, fL] = limb(-.62, .5, .3, .3, .14, 1), [aR, fR] = limb(.62, .5, .3, .3, .14, 1), [lL, sL] = limb(-.24, -.62, .34, .38, .16), [lR, sR] = limb(.24, -.62, .34, .38, .16);
  const jets = [sL, sR].map(p => add(p, new THREE.ConeGeometry(.17, 1, 14, 1, true).translate(0, -.5, 0), jet, 0, -.72, 0));
  // cape
  const W = 8, H = 14, cg = new THREE.PlaneGeometry(1, 1, W, H), cape = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ map: adire(), side: THREE.DoubleSide, roughness: .75 })); body.add(cape); cape.frustumCulled = false;
  add(body, new THREE.TorusGeometry(.36, .1, 10, 28), gold, 0, .56, .04, Math.PI / 2, 0, 0, [1.25, 1, 1]);
  let t = 0, blink = 2, lean = 0, punch = 0, bank = 0, wk = 0, step = 0;
  return {
    root, body, head, muzzle: new THREE.Vector3(),
    fire() { punch = 1; }, walk: -1, spin: 0, barrel: 0, dive: 0, // set by the game each frame; walk is -1 in the air
    // speed 0..1.6, turn -1..1, lift -1..1
    update(dt, speed, turn, lift, calm) {
      t += dt; const k = 1 - Math.exp(-dt * 6), sp = Math.min(speed, 1.6);
      const w = this.walk; wk += ((w >= 0 ? 1 : 0) - wk) * k * 1.4; step += dt * (4 + Math.max(0, w) * 9); const st = Math.sin(step) * Math.min(1, Math.max(0, w) * 1.6) * wk;
      lean += ((w >= 0 ? Math.min(.28, w * .26) : sp > .12 ? Math.min(1.32, .35 + sp * 1.1) : 0) - lean) * k; body.rotation.x = -lean + (sp > .2 ? lift * .35 : 0);
      bank += (-turn * Math.min(1, .35 + sp) * (w >= 0 ? .12 : .75) - bank) * k; roll.rotation.z = bank + this.barrel; roll.rotation.y = this.spin; roll.rotation.x = this.dive * .5; head.rotation.x = lean * .78; head.rotation.y = -turn * .3;
      body.position.y = Math.sin(t * 2.1) * .09 * (1 - Math.min(1, sp)) * (1 - wk) + Math.abs(st) * .16; punch = Math.max(0, punch - dt * 4);
      const f = Math.min(1, sp * 1.2) * (1 - wk), sw = Math.sin(t * 2.1) * .08;
      const to = (g, x, z) => { g.rotation.x += (x - g.rotation.x) * k * 1.6; g.rotation.z += (z - g.rotation.z) * k * 1.6; };
      const arm = Math.max(punch, sp > 1.1 ? 1 : 0); to(aR, arm * 2.9 + (1 - arm) * (f * -.25 + sw - st * .8), (1 - arm) * (.32 - f * .14)); to(aL, f * -.25 - sw + st * .8, -.32 + f * .14);
      to(fR, (1 - arm) * (.5 - f * .4), 0); to(fL, .5 - f * .4, 0); to(lL, (.12 - f * .1 + sw) * (1 - wk) + st * .85, -.05); to(lR, (-.1 + f * .1 - sw) * (1 - wk) - st * .85, .05); to(sL, (-.35 + f * .3) * (1 - wk) - Math.max(0, -st) * 1.1, 0); to(sR, (-.12 + f * .1) * (1 - wk) - Math.max(0, st) * 1.1, 0);
      jets.forEach((j, i) => j.scale.set(1 - wk * .96, (.45 + sp * 1.7 + Math.random() * .25 + Math.max(0, lift) * .5) * (1 - wk) + .02, 1 - wk * .96));
      blink -= dt; const e = blink < .1 ? .15 : 1.35; if (blink < 0) blink = 1.5 + Math.random() * 3.5; eyes.forEach(q => q.scale.y = e);
      const p = cg.attributes.position, amp = calm ? .3 : 1;
      for (let j = 0, n = 0; j <= H; j++) for (let i = 0; i <= W; i++, n++) {
        const v = j / H, u = i / W - .5, w = .82 + v * .75, fl = v * v * amp;
        p.setXYZ(n, u * w + Math.sin(t * 2 + v * 3) * .1 * v + turn * v * .35, .6 - v * 2.05, .3 + v * (.42 - f * .1) + Math.cos(u * 3) * .24 - .1 + Math.sin(t * (3 + sp * 7) - v * 6.5 + u * 3) * (.07 + sp * .13) * fl * 1.8 + (sp > .1 ? v * .12 : 0));
      }
      p.needsUpdate = true; cg.computeVertexNormals();
      root.updateMatrixWorld(); this.muzzle.set(.5, .6, -1.4).applyMatrix4(root.matrixWorld);
    },
  };
}
