// Listen to a real piano through the microphone.
// Uses a harmonic-sum pitch detector over the spectrum, so it can hear single notes and chords.
// It also exposes a 12-note "chroma" so the lesson player can check expected notes directly,
// which is more reliable than naming every note of a chord from audio alone.
import { audioCtx } from './audio.js';

export const micState = { on: false, level: 0, error: '', chroma: new Float32Array(12), lastOnset: 0, sensitivity: 1, notes: [] };

let stream = null, analyser = null, timer = null, freq = null, time = null, sr = 44100;
let floor = 0.002, prevRms = 0, sounding = new Set(), pendingOnset = 0, emitFn = null;

const binOf = f => Math.round(f / (sr / analyser.fftSize));

function salienceAll(mag) {
  const sal = new Float32Array(128);
  for (let m = 33; m <= 100; m++) {
    const f0 = 440 * 2 ** ((m - 69) / 12);
    let s = 0;
    for (let h = 1; h <= 6; h++) {
      const b = binOf(f0 * h); if (b + 1 >= mag.length) break;
      s += Math.max(mag[b - 1] || 0, mag[b], mag[b + 1]) / Math.sqrt(h);
    }
    sal[m] = s;
  }
  return sal;
}

function pickNotes(sal) {
  let max = 0; for (let m = 33; m <= 100; m++) max = Math.max(max, sal[m]);
  if (max <= 0) return [];
  const thr = max * 0.32 / micState.sensitivity;
  let cands = [];
  for (let m = 33; m <= 100; m++) if (sal[m] >= thr && sal[m] >= sal[m - 1] && sal[m] >= sal[m + 1]) cands.push(m);
  // remove notes explained as overtones (octave and 12th above a stronger candidate)
  cands = cands.filter(m => !cands.some(n => (m - n === 12 || m - n === 19 || m - n === 24) && sal[n] * 0.9 >= sal[m] * 0.6));
  return cands.sort((a, b) => sal[b] - sal[a]).slice(0, 6);
}

function frame() {
  analyser.getFloatTimeDomainData(time);
  let rms = 0; for (let i = 0; i < time.length; i++) rms += time[i] * time[i];
  rms = Math.sqrt(rms / time.length);
  micState.level = Math.min(1, rms * 20);
  if (!sounding.size) floor = floor * 0.98 + rms * 0.02; // slowly learn the room's noise

  analyser.getFloatFrequencyData(freq);
  const mag = new Float32Array(freq.length);
  for (let i = 0; i < freq.length; i++) mag[i] = 10 ** (freq[i] / 20);
  const sal = salienceAll(mag);

  // chroma for the player
  const ch = new Float32Array(12); let cmax = 0;
  for (let m = 36; m <= 96; m++) { ch[m % 12] += sal[m]; }
  for (let i = 0; i < 12; i++) cmax = Math.max(cmax, ch[i]);
  const loud = rms > Math.max(floor * 3, 0.004 / micState.sensitivity);
  for (let i = 0; i < 12; i++) micState.chroma[i] = loud && cmax ? ch[i] / cmax : 0;

  const now = performance.now();
  if (loud && rms > prevRms * 1.5 + 0.002) { pendingOnset = now; micState.lastOnset = now; }
  prevRms = prevRms * 0.6 + rms * 0.4;

  // Wait ~50ms after an onset for the spectrum to settle, then report the notes.
  if (pendingOnset && now - pendingOnset > 50) {
    pendingOnset = 0;
    const notes = loud ? pickNotes(sal) : [];
    sounding.forEach(m => emitFn('off', m, 0)); sounding.clear();
    notes.forEach(m => { sounding.add(m); emitFn('on', m, Math.min(1, rms * 10)); });
    micState.notes = notes;
  } else if (!loud && sounding.size) {
    sounding.forEach(m => emitFn('off', m, 0)); sounding.clear(); micState.notes = [];
  }
}

export async function startMic(cb) {
  emitFn = cb;
  if (micState.on) return true;
  if (!navigator.mediaDevices?.getUserMedia) { micState.error = 'This browser cannot use the microphone. Open the app from its https:// address in Chrome, Safari or Edge.'; return false; }
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  } catch (e) { micState.error = 'Microphone permission was refused. Allow it in your browser settings and try again.'; return false; }
  const a = audioCtx(); sr = a.sampleRate;
  const src = a.createMediaStreamSource(stream);
  analyser = a.createAnalyser(); analyser.fftSize = 8192; analyser.smoothingTimeConstant = 0;
  src.connect(analyser);
  freq = new Float32Array(analyser.frequencyBinCount); time = new Float32Array(analyser.fftSize);
  timer = setInterval(frame, 25);
  micState.on = true; micState.error = '';
  return true;
}

export function stopMic() {
  clearInterval(timer); timer = null;
  stream?.getTracks().forEach(t => t.stop()); stream = null;
  micState.on = false; micState.level = 0; micState.chroma.fill(0);
  sounding.forEach(m => emitFn && emitFn('off', m, 0)); sounding.clear();
}

/** True if every pitch class in `pcs` is clearly present right now (octave does not matter). */
export function micHas(pcs, strict = 0.3) {
  if (!micState.on) return false;
  return pcs.every(pc => micState.chroma[pc] >= strict);
}
