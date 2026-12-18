// Unified note input: MIDI keyboard, microphone (real piano), on-screen keys, computer keyboard.
// Listeners receive { type: 'on'|'off', midi, vel, source }.
import { startMic, stopMic, micState } from './mic.js';

const listeners = new Set();
export const held = new Set();
export function onNote(fn) { listeners.add(fn); return () => listeners.delete(fn); }
export function emit(type, midi, vel = 0.8, source = 'screen') {
  if (type === 'on') held.add(midi); else held.delete(midi);
  listeners.forEach(fn => fn({ type, midi, vel, source }));
}

// ---- MIDI ----
export const midiState = { supported: 'requestMIDIAccess' in navigator, devices: [], error: '' };
let midiAccess = null;
const midiChange = new Set();
export function onMidiChange(fn) { midiChange.add(fn); return () => midiChange.delete(fn); }

function bindInputs() {
  midiState.devices = [];
  midiAccess.inputs.forEach(inp => {
    midiState.devices.push(inp.name || 'MIDI keyboard');
    inp.onmidimessage = e => {
      const [st, note, vel] = e.data; const cmd = st & 0xf0;
      if (cmd === 0x90 && vel > 0) emit('on', note, vel / 127, 'midi');
      else if (cmd === 0x80 || (cmd === 0x90 && vel === 0)) emit('off', note, 0, 'midi');
    };
  });
  midiChange.forEach(fn => fn());
}
export async function connectMidi() {
  if (!midiState.supported) { midiState.error = 'This browser cannot use MIDI keyboards. Use Chrome or Edge on Android, Windows or Mac, or use the microphone.'; midiChange.forEach(fn => fn()); return false; }
  try {
    midiAccess = await navigator.requestMIDIAccess();
    midiAccess.onstatechange = bindInputs; bindInputs(); midiState.error = '';
    return true;
  } catch (e) { midiState.error = 'MIDI permission was refused.'; midiChange.forEach(fn => fn()); return false; }
}

// ---- Microphone ----
export { micState };
export async function useMic(on) {
  if (on) return startMic((type, midi, vel) => emit(type, midi, vel, 'mic'));
  stopMic(); return true;
}

// ---- Computer keyboard: A W S E D F T G Y H U J K = C4..C5, Z/X shift octave ----
const KEYMAP = 'awsedftgyhujkolp;'.split('');
let octaveShift = 0;
const down = new Set();
addEventListener('keydown', e => {
  if (e.repeat || e.metaKey || e.ctrlKey || /input|textarea|select/i.test(e.target.tagName)) return;
  const k = e.key.toLowerCase();
  if (k === 'z') { octaveShift -= 12; return; } if (k === 'x') { octaveShift += 12; return; }
  const i = KEYMAP.indexOf(k); if (i < 0) return;
  const m = 60 + i + octaveShift; down.add(k + m); emit('on', m, 0.8, 'keys');
});
addEventListener('keyup', e => {
  const k = e.key.toLowerCase(); const i = KEYMAP.indexOf(k); if (i < 0) return;
  [...down].filter(x => x.startsWith(k)).forEach(x => { down.delete(x); emit('off', +x.slice(k.length), 0, 'keys'); });
});
