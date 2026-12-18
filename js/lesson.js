// Turns lesson targets and songs into timed note events in any key. Pure functions (tested in node).
import { parseName, parseDeg, scaleRun, voice, resolve, KEYS } from './theory.js';

export const keyPc = key => parseName(key).pc;
/** The tonic (degree 1, octave 0) as midi: C4..F4 for keys C..F, F#3..B3 for higher keys. */
export const tonic = key => { const pc = keyPc(key); return pc <= 5 ? 60 + pc : 48 + pc; };
export const degMidi = (key, d, oct = 0) => tonic(key) + parseDeg(d).semi + 12 * oct;
export const keyNames = () => KEYS.map(k => k.name);

/** Transpose a key name from a song's key to the chosen one (returns the chosen key; degrees do the work). */
const tok = c => (Array.isArray(c) ? c[0] : c);

/**
 * Event = { t: beat, dur: beats, notes: [midi], hand: 'R'|'L', label?: string, lyric?: string, chord?: token }
 */
export function targetEvents(target, key, hand = 'R') {
  const ev = [];
  if (target.scale) {
    const start = hand === 'L' ? tonic(key) - 12 : tonic(key);
    const run = scaleRun(key, target.scale, start, target.octaves || 1, target.direction || 'up');
    run.forEach((m, i) => ev.push({ t: i, dur: 1, notes: [m], hand: hand === 'L' ? 'L' : 'R' }));
    if (hand === 'both') run.forEach((m, i) => ev.push({ t: i, dur: 1, notes: [m - 12], hand: 'L' }));
  } else if (target.chords) {
    const beats = target.beats || 2;
    target.chords.forEach((c, i) => {
      const v = voice(tok(c), key, target.voicing || 'close');
      const b = Array.isArray(c) ? c[1] : beats;
      const t = target.chords.slice(0, i).reduce((a, x) => a + (Array.isArray(x) ? x[1] : beats), 0);
      if (hand === 'R') ev.push({ t, dur: b, notes: v.right.length ? v.right : v.left, hand: 'R', label: v.symbol, chord: tok(c) });
      else if (hand === 'L') ev.push({ t, dur: b, notes: v.right.length ? v.left : v.left, hand: 'L', label: v.symbol, chord: tok(c) });
      else { ev.push({ t, dur: b, notes: v.right, hand: 'R', label: v.symbol, chord: tok(c) }); ev.push({ t, dur: b, notes: v.left, hand: 'L', chord: tok(c) }); }
    });
  } else if (target.notes) {
    let t = 0;
    target.notes.forEach(([d, oct, beats, lyric]) => { if (d !== 'r') ev.push({ t, dur: beats, notes: [degMidi(key, d, oct) - (hand === 'L' ? 12 : 0)], hand: hand === 'L' ? 'L' : 'R', lyric }); t += beats; });
  }
  return ev.filter(e => e.notes.length);
}

export const beatsPerBar = time => { const [n, d] = String(time || '4/4').split('/').map(Number); return d === 8 ? n / 2 : n; };

/** Chords for a bar at a given level: returns [[token, beats], ...]. */
export function barChords(song, i, level) {
  const per = beatsPerBar(song.time);
  const raw = level && song.levels?.[level] ? song.levels[level][i] : song.bars[i].chords;
  if (raw == null) return [];
  if (typeof raw === 'string') return [[raw, per]];
  if (Array.isArray(raw) && typeof raw[0] === 'string' && typeof raw[1] === 'number') return [raw];
  return raw.map(x => (typeof x === 'string' ? [x, per / raw.length] : x));
}

/** Left-hand chord voicing used in song lessons: root in the bass plus a close chord near middle C. */
export function lhVoicing(token, key) {
  const v = voice(token, key, 'close', { rhFloor: 48 });
  const top = v.right.filter(m => m < 64);
  return { notes: [...new Set([v.left[0], ...top])].sort((a, b) => a - b), symbol: v.symbol };
}

/**
 * Song events in a key. part: 'melody' (R), 'chords' (L), 'both'.
 * from/to are 1-based bar numbers. Pickup notes come before bar 1 (negative time).
 */
export function songEvents(song, key, { part = 'both', from = 1, to = song.bars?.length || 0, level = null, rhChords = false } = {}) {
  const per = beatsPerBar(song.time);
  const ev = [];
  if (from === 1 && song.pickup && part !== 'chords') {
    let t = -song.pickup.reduce((a, n) => a + n[2], 0);
    song.pickup.forEach(([d, o, b, ly]) => { if (d !== 'r') ev.push({ t, dur: b, notes: [degMidi(key, d, o)], hand: 'R', lyric: ly }); t += b; });
  }
  for (let i = from - 1; i < to && i < song.bars.length; i++) {
    const t0 = (i - (from - 1)) * per;
    const bar = song.bars[i];
    if (part !== 'chords') {
      let t = t0;
      (bar.melody || []).forEach(([d, o, b, ly]) => { if (d !== 'r') ev.push({ t, dur: b, notes: [degMidi(key, d, o)], hand: 'R', lyric: ly, bar: i + 1 }); t += b; });
    }
    if (part !== 'melody') {
      let t = t0;
      barChords(song, i, level).forEach(([c, b]) => {
        const v = rhChords ? { notes: voice(c, key, 'close').right, symbol: resolve(c, key).symbol } : lhVoicing(c, key);
        ev.push({ t, dur: b, notes: v.notes, hand: rhChords ? 'R' : 'L', label: v.symbol, chord: c, bar: i + 1 });
        t += b;
      });
    }
  }
  return ev.sort((a, b) => a.t - b.t || (a.hand === 'L' ? -1 : 1));
}

/** Group events that start together into steps for "wait" mode. */
export function steps(events) {
  const map = new Map();
  events.forEach(e => { const k = e.t.toFixed(3); if (!map.has(k)) map.set(k, { t: e.t, dur: e.dur, events: [] }); map.get(k).events.push(e); });
  return [...map.values()].sort((a, b) => a.t - b.t).map(s => ({ ...s, notes: [...new Set(s.events.flatMap(e => e.notes))] }));
}

/** Range of keys to draw so every note is visible, snapped to C..B and at least 2 octaves. */
export function rangeFor(events, min = 24) {
  const all = events.flatMap(e => e.notes);
  if (!all.length) return [48, 83];
  let lo = Math.min(...all), hi = Math.max(...all);
  lo = lo - (lo % 12); hi = hi + (11 - (hi % 12));
  while (hi - lo + 1 < min) { if (lo > 36) lo -= 12; else hi += 12; }
  return [lo, hi];
}

/** Stars from a 0..1 score. */
export const stars = s => (s >= 0.9 ? 3 : s >= 0.75 ? 2 : s >= 0.5 ? 1 : 0);
