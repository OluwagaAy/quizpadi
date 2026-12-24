// All sound is made in the browser; there are no audio files.
let ac, out, mus, wind, on = true, timer, step = 0, next = 0, tense = 0;
const freq = n => 440 * 2 ** ((n - 69) / 12);
function tone(f, t, d, type = 'sine', v = .2, to, dest = out) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(dest); o.start(t); o.stop(t + d + .05); }
let nb; function noise(t, d, v, f, type = 'highpass', dest = out) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; b.type = type; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(g).connect(dest); s.start(t, Math.random()); s.stop(t + d); }
const CH = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]], LOG = [0, , , 0, , , 7, , 0, , 12, , , 10, , 7];
function beat() { // a light amapiano-style loop
  while (next < ac.currentTime + .15) {
    const s = step % 16, c = CH[Math.floor(step / 16) % 4], t = next, r = c[0] - 24;
    if (s % 4 === 0) tone(110, t, .22, 'sine', .34, 45, mus); noise(t, .05, s % 2 ? .05 : .025, 7500, 'highpass', mus); if (s === 4 || s === 12) noise(t, .12, .06, 1800, 'bandpass', mus);
    if (LOG[s] !== undefined && (step % 64 > 15 || tense)) tone(freq(r + LOG[s] + 12), t, .3, 'triangle', .3, freq(r + LOG[s] + 11.6), mus);
    if (s === 0 || s === 6 || s === 11) c.forEach((n, i) => tone(freq(n + (tense ? 0 : 12)), t + i * .012, .5, 'triangle', .035, null, mus));
    if (tense && s % 2 === 0) tone(freq(r + 24 + (s % 8 ? 0 : 1)), t, .12, 'sawtooth', .03, null, mus);
    next += tense ? .125 : .134; step++;
  }
}
export const sfx = {
  start() {
    if (ac) { ac.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); out = ac.createGain(); out.gain.value = on ? .7 : 0; const cp = ac.createDynamicsCompressor(); out.connect(cp).connect(ac.destination); mus = ac.createGain(); mus.gain.value = .5; mus.connect(out);
    nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const w = ac.createBufferSource(); w.buffer = nb; w.loop = true; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 500; const g = ac.createGain(); g.gain.value = 0; w.connect(f).connect(g).connect(out); w.start(); wind = { f, g };
    next = ac.currentTime + .1; timer = setInterval(() => { if (ac.state === 'running') { if (next < ac.currentTime - .5) next = ac.currentTime; beat(); } }, 50);
  },
  pause(p) { if (ac) p ? ac.suspend() : ac.resume(); },
  toggle() { on = !on; if (ac) out.gain.setTargetAtTime(on ? .7 : 0, ac.currentTime, .05); return on; },
  tense(v) { tense = v; }, wind(v) { if (wind) { wind.g.gain.setTargetAtTime(v * .11, ac.currentTime, .1); wind.f.frequency.setTargetAtTime(350 + v * 700, ac.currentTime, .1); } },
  play(n) {
    if (!ac || ac.state !== 'running') return; const t = ac.currentTime;
    ({ shot() { tone(900, t, .12, 'square', .05, 260); }, hit() { tone(320, t, .1, 'square', .08, 90); noise(t, .08, .1, 1500, 'bandpass'); }, boom() { tone(150, t, .5, 'sine', .4, 32); noise(t, .5, .28, 700, 'lowpass'); }, hurt() { tone(200, t, .25, 'sawtooth', .12, 70); },
      ring() { tone(988, t, .1, 'triangle', .14); tone(1319, t + .07, .2, 'triangle', .14); }, right() { [72, 76, 79, 84].forEach((n, i) => tone(freq(n), t + i * .08, .35, 'triangle', .2)); }, wrong() { tone(233, t, .3, 'triangle', .22, 175); tone(185, t + .2, .45, 'triangle', .22, 130); },
      open() { [60, 67, 72].forEach((n, i) => tone(freq(n), t + i * .06, .3, 'sine', .15)); }, alarm() { for (let i = 0; i < 3; i++) { tone(660, t + i * .34, .16, 'square', .05); tone(495, t + i * .34 + .17, .16, 'square', .05); } }, win() { [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => tone(freq(n), t + i * .1, .7, 'triangle', .2)); }, crash() { noise(t, 1.9, .5, 420, 'lowpass'); noise(t + .1, 1.1, .16, 1400, 'bandpass'); tone(85, t, 1.3, 'sine', .45, 26); }, power() { tone(180, t, .4, 'sawtooth', .12, 720); noise(t, .3, .1, 900, 'bandpass'); }, dash() { noise(t, .28, .2, 1100, 'bandpass'); tone(300, t, .2, 'sine', .1, 900); }, talk() { [523, 659, 587].forEach((f, i) => tone(f, t + i * .07, .08, 'triangle', .12)); }, click() { tone(620, t, .06, 'sine', .12); } }[n])();
  },
};
