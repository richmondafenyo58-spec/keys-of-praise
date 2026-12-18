// Built-in piano sound (synthesised, no downloads, works offline).
let ctx = null, master = null, comp = null;

export function audioCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    comp = ctx.createDynamicsCompressor();
    master = ctx.createGain(); master.gain.value = 0.6;
    master.connect(comp).connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setVolume(v) { audioCtx(); master.gain.value = v; }

const hz = m => 440 * 2 ** ((m - 69) / 12);

/** Play one note. when = seconds from now. */
export function playNote(midi, { dur = 1.2, vel = 0.8, when = 0 } = {}) {
  const a = audioCtx();
  const t = a.currentTime + when + 0.01;
  const f = hz(midi);
  const out = a.createGain();
  const lp = a.createBiquadFilter(); lp.type = 'lowpass';
  lp.frequency.setValueAtTime(Math.min(12000, f * 8 + 800 * vel), t);
  lp.frequency.exponentialRampToValueAtTime(Math.max(400, f * 2), t + 1.2);
  const peak = 0.22 * vel * (midi < 48 ? 1.2 : 1);
  out.gain.setValueAtTime(0, t);
  out.gain.linearRampToValueAtTime(peak, t + 0.006);
  out.gain.exponentialRampToValueAtTime(peak * 0.4, t + 0.3);
  out.gain.exponentialRampToValueAtTime(peak * 0.15, t + Math.max(0.4, dur));
  out.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.4, dur) + 0.5);
  lp.connect(out).connect(master);
  [[1, 'triangle', 1], [2, 'sine', 0.35], [3, 'sine', 0.12], [1.003, 'sine', 0.3]].forEach(([h, type, g]) => {
    const o = a.createOscillator(), og = a.createGain();
    o.type = type; o.frequency.value = f * h; og.gain.value = g;
    o.connect(og).connect(lp); o.start(t); o.stop(t + Math.max(0.4, dur) + 0.6);
  });
}

/** Play several notes at once (slightly rolled). */
export function playChord(midis, opts = {}) {
  midis.forEach((m, i) => playNote(m, { ...opts, when: (opts.when || 0) + i * 0.012, vel: (opts.vel || 0.75) * (i === midis.length - 1 ? 1 : 0.85) }));
}

/** Metronome click. */
export function click(accent = false, when = 0) {
  const a = audioCtx(), t = a.currentTime + when + 0.01;
  const o = a.createOscillator(), g = a.createGain();
  o.frequency.value = accent ? 1600 : 1100;
  g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  o.connect(g).connect(master); o.start(t); o.stop(t + 0.06);
}
