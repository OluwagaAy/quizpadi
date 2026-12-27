/* Padi, live in 3D on the join page: he hovers, waves, follows the pointer, and his cape flaps in the wind.
   Loaded only on big screens (see index.html), so phones on weak data keep the light picture. */
import * as THREE from 'three';
import { makeHero } from '/play/js/hero.js';

export function mount(el) {
  if (!el || el.dataset.live) return;
  let renderer;
  const canvas = document.createElement('canvas');
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' }); } catch (e) { return; }
  el.dataset.live = '1';
  canvas.className = 'padi3d'; canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;z-index:1;opacity:0;transition:opacity .5s';
  document.body.appendChild(canvas);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, .1, 60);
  scene.add(new THREE.HemisphereLight(0xffe6cf, 0x1c3a4a, 1.5));
  const key = new THREE.DirectionalLight(0xffd9b0, 2.6); key.position.set(-3, 4, 6); scene.add(key);          // the sunset
  const rim = new THREE.DirectionalLight(0x6fffd0, 1.8); rim.position.set(4, 2, -5); scene.add(rim);            // cool light from behind
  const hero = makeHero(scene), cape = hero.body.children.find(m => m.geometry && m.geometry.type === 'PlaneGeometry');
  const arms = hero.body.children.filter(c => c.isGroup && Math.abs(Math.abs(c.position.x) - .62) < .01);     // [left, right]
  const W = cape.geometry.parameters.widthSegments, H = cape.geometry.parameters.heightSegments, pos = cape.geometry.attributes.position;

  /* wind: a steady breeze with gusts; moving the pointer fast or clicking Padi adds a gust */
  const ptr = { x: 0, y: 0, vx: 0 }; let gustExtra = 0, spin = 0, hop = 0, waveUntil = 3.2, nextWave = 11, t = 0;
  function flap(dt) {
    const gust = Math.min(1.6, .55 + .45 * Math.sin(t * .7) * Math.sin(t * .31 + 1.3) + gustExtra), side = .5 + ptr.vx * .5 + Math.sin(t * .4) * .16;
    for (let j = 0, n = 0; j <= H; j++) for (let i = 0; i <= W; i++, n++) {
      const v = j / H, u = i / W - .5, w = .86 + v * 1.0, hem = Math.pow(v, 1.4);
      const wave = Math.sin(t * 5.2 - v * 7 + u * 2.5) + Math.sin(t * 8.1 - v * 11 - u * 4 + 1.7) * .45 + Math.sin(t * 13 - v * 16 + u * 7) * .18 * v;
      pos.setXYZ(n,
        u * w + Math.sin(t * 1.7 + v * 3) * .16 * v * gust + side * v * 1.1 + Math.sin(t * 2.3 + u * 6) * .05 * v,
        .6 - v * 2.05 + v * v * .42 * gust + Math.sin(t * 5.2 - v * 7) * .05 * v,
        .2 + Math.cos(u * 3) * .24 + v * (.5 + .62 * gust) + wave * (.05 + .2 * gust) * hem + Math.abs(u) * Math.sin(t * 6.3 - v * 9) * .22 * hem);
    }
    pos.needsUpdate = true; cape.geometry.computeVertexNormals();
    gustExtra = Math.max(0, gustExtra - dt * .9);
  }

  /* things Padi reacts to */
  const onMove = e => { const x = e.clientX / innerWidth * 2 - 1, y = e.clientY / innerHeight * 2 - 1; ptr.vx += (x - ptr.x) * 4; ptr.x = x; ptr.y = y; };
  const onClick = () => { spin = 1; hop = 1; gustExtra = 1; hero.fire(); };
  const onType = e => { if (e.target && e.target.id === 'jc') { gustExtra = Math.max(gustExtra, .5); hop = Math.max(hop, .45); if (e.target.value.replace(/\D/g, '').length === 6) { hero.fire(); waveUntil = t + 2.2; } } };
  addEventListener('pointermove', onMove, { passive: true }); el.addEventListener('click', onClick); document.addEventListener('input', onType);

  let raf = 0, last = performance.now(), shown = false, box = { w: 0, h: 0 };
  function place() {
    const r = el.getBoundingClientRect(), w = Math.round(r.width * 1.9), h = Math.round(r.height * 1.16);
    canvas.style.transform = `translate(${Math.round(r.left + scrollX - (w - r.width) / 2)}px,${Math.round(r.top + scrollY - (h - r.height) * .35)}px)`;
    if (w !== box.w || h !== box.h) { box = { w, h }; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    return r.bottom > 0 && r.top < innerHeight;
  }
  function stop() { cancelAnimationFrame(raf); removeEventListener('pointermove', onMove); document.removeEventListener('input', onType); canvas.remove(); renderer.dispose(); }
  function frame(now) {
    if (!document.body.contains(el)) return stop();
    raf = requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (document.hidden || !place()) return;
    t += dt; ptr.vx *= Math.exp(-dt * 3);
    hero.update(dt, .06, ptr.x * .5, -ptr.y * .4, false);
    /* a proper wave now and then */
    if (t > nextWave) { waveUntil = t + 2.4; nextWave = t + 9 + Math.random() * 5; }
    const wv = Math.min(1, Math.max(0, waveUntil - t) * 2.5) * Math.min(1, t * 2), a = arms[1];
    if (a && wv > 0) { a.rotation.x = a.rotation.x * (1 - wv); a.rotation.z = (1 - wv) * a.rotation.z + wv * (2.55 + Math.sin(t * 9) * .32); if (a.children[2]) a.children[2].rotation.z = wv * Math.sin(t * 9 + .6) * .5; }
    spin = Math.max(0, spin - dt * 1.25); hop = Math.max(0, hop - dt * 1.8);
    const s = spin * spin * (3 - 2 * spin);
    hero.root.rotation.y = Math.PI - .3 + Math.sin(t * .5) * .3 + ptr.x * .35 + s * Math.PI * 2;
    hero.root.position.y = .15 + Math.sin(hop * Math.PI) * .55;
    flap(dt);
    cam.position.set(0, .2, 11.6); cam.lookAt(0, -.2, 0);
    renderer.render(scene, cam);
    if (!shown) { shown = true; canvas.style.opacity = 1; el.classList.add('live3d'); }
  }
  raf = requestAnimationFrame(frame);
}
