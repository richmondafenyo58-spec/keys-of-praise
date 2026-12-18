// Music theory engine: note spelling, scales, chords, voicings, chord recognition.
// Everything is generated from formulas so all 12 keys are correct.

export const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const DEG_SEMI = { 1: 0, 2: 2, 3: 4, 4: 5, 5: 7, 6: 9, 7: 11, 8: 12, 9: 14, 10: 16, 11: 17, 12: 19, 13: 21 };

// Keys offered in the app. Name is the usual church spelling; alt is the enharmonic name.
export const KEYS = [
  { name: 'C', alt: '' }, { name: 'Db', alt: 'C#' }, { name: 'D', alt: '' }, { name: 'Eb', alt: '' },
  { name: 'E', alt: '' }, { name: 'F', alt: '' }, { name: 'Gb', alt: 'F#' }, { name: 'G', alt: '' },
  { name: 'Ab', alt: 'G#' }, { name: 'A', alt: '' }, { name: 'Bb', alt: '' }, { name: 'B', alt: '' },
];

/** Pretty print: Eb -> E♭, F# -> F♯, bb -> 𝄫, x -> 𝄪 */
export const pretty = s => String(s)
  .replace(/([A-G])bb/g, '$1𝄫').replace(/([A-G])b/g, '$1♭')
  .replace(/bb(\d)/g, '𝄫$1').replace(/b(\d)/g, '♭$1')
  .replace(/##/g, '𝄪').replace(/#/g, '♯');

/** Parse a note name like 'Eb', 'F#', 'C' (no octave) -> {letter, acc, pc} */
export function parseName(n) {
  const m = /^([A-G])(bb|b|##|#|x)?$/.exec(n);
  if (!m) throw new Error('Bad note name: ' + n);
  const acc = { bb: -2, b: -1, '': 0, '#': 1, '##': 2, x: 2 }[m[2] || ''];
  return { letter: m[1], acc, pc: (LETTER_PC[m[1]] + acc + 12) % 12 };
}
const accStr = a => ({ '-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: '##' })[a];

/** Parse a degree label like '1', 'b3', '#4', 'bb7', '9', '#11' -> {num, acc, semi} */
export function parseDeg(d) {
  const m = /^(bb|b|#|##)?(\d+)$/.exec(String(d));
  if (!m) throw new Error('Bad degree: ' + d);
  const acc = { bb: -2, b: -1, '': 0, '#': 1, '##': 2 }[m[1] || ''];
  const num = +m[2];
  if (!(num in DEG_SEMI)) throw new Error('Bad degree number: ' + d);
  return { num, acc, semi: DEG_SEMI[num] + acc };
}

/** Spell the note that is `deg` above root name. Letter-correct (one letter per degree). */
export function spell(rootName, deg) {
  const r = parseName(rootName), d = parseDeg(deg);
  const letter = LETTERS[(LETTERS.indexOf(r.letter) + d.num - 1) % 7];
  const targetPc = (r.pc + d.semi + 120) % 12;
  let acc = ((targetPc - LETTER_PC[letter]) % 12 + 12) % 12;
  if (acc > 6) acc -= 12;
  return letter + accStr(acc);
}

/** Same as spell, but replaces double sharps/flats with the simpler name. */
export function spellSimple(rootName, deg) {
  const s = spell(rootName, deg);
  if (!/bb|##/.test(s)) return s;
  const pc = parseName(s).pc;
  return (parseName(rootName).acc < 0 ? FLAT : SHARP)[pc];
}
export const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export const midiToName = (m, flats = true) => (flats ? FLAT : SHARP)[m % 12] + (Math.floor(m / 12) - 1);
export function nameToMidi(s) {
  const m = /^([A-G](?:bb|b|##|#|x)?)(-?\d)$/.exec(s);
  if (!m) throw new Error('Bad note: ' + s);
  const p = parseName(m[1]);
  return (+m[2] + 1) * 12 + LETTER_PC[p.letter] + p.acc;
}

// ---------------- Scales ----------------
// Each scale is a list of degree labels from the root. Spelling follows the labels.
export const SCALES = {
  'major': { name: 'Major scale', degs: ['1', '2', '3', '4', '5', '6', '7'] },
  'natural-minor': { name: 'Natural minor', degs: ['1', '2', 'b3', '4', '5', 'b6', 'b7'] },
  'harmonic-minor': { name: 'Harmonic minor', degs: ['1', '2', 'b3', '4', '5', 'b6', '7'] },
  'melodic-minor': { name: 'Melodic minor', degs: ['1', '2', 'b3', '4', '5', '6', '7'] },
  'major-pentatonic': { name: 'Major pentatonic', degs: ['1', '2', '3', '5', '6'] },
  'minor-pentatonic': { name: 'Minor pentatonic', degs: ['1', 'b3', '4', '5', 'b7'] },
  'blues': { name: 'Blues scale (minor blues)', degs: ['1', 'b3', '4', 'b5', '5', 'b7'] },
  'major-blues': { name: 'Major blues (gospel scale)', degs: ['1', '2', 'b3', '3', '5', '6'] },
  'gospel-mixed': { name: 'Gospel mixed blues', degs: ['1', '2', 'b3', '3', '4', 'b5', '5', '6', 'b7'] },
  'ionian': { name: 'Ionian mode', degs: ['1', '2', '3', '4', '5', '6', '7'] },
  'dorian': { name: 'Dorian mode', degs: ['1', '2', 'b3', '4', '5', '6', 'b7'] },
  'phrygian': { name: 'Phrygian mode', degs: ['1', 'b2', 'b3', '4', '5', 'b6', 'b7'] },
  'lydian': { name: 'Lydian mode', degs: ['1', '2', '3', '#4', '5', '6', '7'] },
  'mixolydian': { name: 'Mixolydian mode', degs: ['1', '2', '3', '4', '5', '6', 'b7'] },
  'aeolian': { name: 'Aeolian mode', degs: ['1', '2', 'b3', '4', '5', 'b6', 'b7'] },
  'locrian': { name: 'Locrian mode', degs: ['1', 'b2', 'b3', '4', 'b5', 'b6', 'b7'] },
  'whole-tone': { name: 'Whole-tone scale', degs: ['1', '2', '3', '#4', '#5', 'b7'] },
  'dim-hw': { name: 'Diminished (half-whole)', degs: ['1', 'b2', '#2', '3', '#4', '5', '6', 'b7'] },
  'dim-wh': { name: 'Diminished (whole-half)', degs: ['1', '2', 'b3', '4', 'b5', 'b6', '6', '7'] },
  'chromatic': { name: 'Chromatic scale', degs: ['1', 'b2', '2', 'b3', '3', '4', '#4', '5', 'b6', '6', 'b7', '7'] },
  'bebop-dominant': { name: 'Bebop dominant', degs: ['1', '2', '3', '4', '5', '6', 'b7', '7'] },
  'bebop-major': { name: 'Bebop major', degs: ['1', '2', '3', '4', '5', '#5', '6', '7'] },
  'lydian-dominant': { name: 'Lydian dominant', degs: ['1', '2', '3', '#4', '5', '6', 'b7'] },
  'altered': { name: 'Altered scale (super Locrian)', degs: ['1', 'b2', '#2', '3', '#4', '#5', 'b7'] },
  'phrygian-dominant': { name: 'Phrygian dominant (Hijaz)', degs: ['1', 'b2', '3', '4', '5', 'b6', 'b7'] },
  'harmonic-major': { name: 'Harmonic major', degs: ['1', '2', '3', '4', '5', 'b6', '7'] },
  'arabian': { name: 'Arabian scale (major Locrian)', degs: ['1', '2', '3', '4', 'b5', 'b6', 'b7'] },
  'double-harmonic': { name: 'Double harmonic (Byzantine / "Arabic")', degs: ['1', 'b2', '3', '4', '5', 'b6', '7'] },
  'hungarian-minor': { name: 'Hungarian minor', degs: ['1', '2', 'b3', '#4', '5', 'b6', '7'] },
};

/** Spelled note names of a scale. */
export const scaleNotes = (root, id) => SCALES[id].degs.map(d => spell(root, d));
/** Pitch classes (0-11) of a scale relative to its root. */
export const scaleSemis = id => SCALES[id].degs.map(d => (parseDeg(d).semi + 12) % 12);

/** Midi notes of a scale run: start at startMidi (the root), `octaves`, direction up / updown / down. */
export function scaleRun(rootName, id, startMidi, octaves = 1, direction = 'up') {
  const semis = SCALES[id].degs.map(d => parseDeg(d).semi);
  const up = [];
  for (let o = 0; o < octaves; o++) semis.forEach(s => up.push(startMidi + 12 * o + s));
  up.push(startMidi + 12 * octaves);
  if (direction === 'up') return up;
  if (direction === 'down') return up.slice().reverse();
  return up.concat(up.slice(0, -1).reverse());
}

// ---------------- Chords ----------------
// Chord qualities as degree labels above the chord root (spelled correctly).
export const CHORDS = {
  '': { name: 'major', degs: ['1', '3', '5'] },
  'm': { name: 'minor', degs: ['1', 'b3', '5'] },
  'dim': { name: 'diminished', degs: ['1', 'b3', 'b5'] },
  'aug': { name: 'augmented', degs: ['1', '3', '#5'] },
  'sus2': { name: 'suspended 2nd', degs: ['1', '2', '5'] },
  'sus4': { name: 'suspended 4th', degs: ['1', '4', '5'] },
  '5': { name: 'power chord', degs: ['1', '5'] },
  '6': { name: 'major 6th', degs: ['1', '3', '5', '6'] },
  'm6': { name: 'minor 6th', degs: ['1', 'b3', '5', '6'] },
  '69': { name: '6/9', degs: ['1', '3', '5', '6', '9'] },
  'add9': { name: 'add 9', degs: ['1', '3', '5', '9'] },
  'madd9': { name: 'minor add 9', degs: ['1', 'b3', '5', '9'] },
  'maj7': { name: 'major 7th', degs: ['1', '3', '5', '7'] },
  '7': { name: 'dominant 7th', degs: ['1', '3', '5', 'b7'] },
  'm7': { name: 'minor 7th', degs: ['1', 'b3', '5', 'b7'] },
  'mmaj7': { name: 'minor-major 7th', degs: ['1', 'b3', '5', '7'] },
  'm7b5': { name: 'half-diminished', degs: ['1', 'b3', 'b5', 'b7'] },
  'dim7': { name: 'diminished 7th', degs: ['1', 'b3', 'b5', 'bb7'] },
  '7sus4': { name: '7 sus 4', degs: ['1', '4', '5', 'b7'] },
  'maj9': { name: 'major 9th', degs: ['1', '3', '5', '7', '9'] },
  '9': { name: 'dominant 9th', degs: ['1', '3', '5', 'b7', '9'] },
  'm9': { name: 'minor 9th', degs: ['1', 'b3', '5', 'b7', '9'] },
  '9sus4': { name: '9 sus 4', degs: ['1', '4', '5', 'b7', '9'] },
  'm11': { name: 'minor 11th', degs: ['1', 'b3', '5', 'b7', '9', '11'] },
  '11': { name: '11th', degs: ['1', '5', 'b7', '9', '11'] },
  'maj7#11': { name: 'major 7 sharp 11', degs: ['1', '3', '5', '7', '#11'] },
  '13': { name: 'dominant 13th', degs: ['1', '3', 'b7', '9', '13'] },
  'maj13': { name: 'major 13th', degs: ['1', '3', '7', '9', '13'] },
  'm13': { name: 'minor 13th', degs: ['1', 'b3', 'b7', '9', '13'] },
  '7b9': { name: '7 flat 9', degs: ['1', '3', '5', 'b7', 'b9'] },
  '7#9': { name: '7 sharp 9', degs: ['1', '3', '5', 'b7', '#9'] },
  '7#11': { name: '7 sharp 11', degs: ['1', '3', 'b7', '9', '#11'] },
  '7b13': { name: '7 flat 13', degs: ['1', '3', 'b7', 'b13'] },
  '7#5': { name: '7 sharp 5 (augmented 7)', degs: ['1', '3', '#5', 'b7'] },
  '7alt': { name: 'altered dominant', degs: ['1', '3', 'b7', '#9', 'b13'] },
  '13b9': { name: '13 flat 9', degs: ['1', '3', 'b7', 'b9', '13'] },
};
// How chord symbols are displayed.
export const CHORD_SYMBOL = { '': '', m: 'm', dim: '°', aug: '+', sus2: 'sus2', sus4: 'sus4', '5': '5', '6': '6', m6: 'm6', '69': '6/9', add9: 'add9', madd9: 'm(add9)', maj7: 'maj7', '7': '7', m7: 'm7', mmaj7: 'm(maj7)', m7b5: 'm7♭5', dim7: '°7', '7sus4': '7sus4', maj9: 'maj9', '9': '9', m9: 'm9', '9sus4': '9sus4', m11: 'm11', '11': '11', 'maj7#11': 'maj7♯11', '13': '13', maj13: 'maj13', m13: 'm13', '7b9': '7♭9', '7#9': '7♯9', '7#11': '7♯11', '7b13': '7♭13', '7#5': '7♯5', '7alt': '7alt', '13b9': '13♭9' };

/**
 * Chord token grammar (key-relative, so one lesson works in every key):
 *   "<degree>[:<quality>][/<bass degree>][@<melody degree>]"
 *   degree: 1..7 with optional b / # (e.g. b7, #4)
 *   examples: "1", "6:m7", "5:7", "4/5", "b2:7", "1:maj7@3", "2:m7/5"
 * Absolute chords can be written "C:maj7", "F#:m7b5", "Bb/D".
 */
export function parseToken(t) {
  const [main, mel] = String(t).split('@');
  let [root, q = ''] = main.split(':');
  let bass = null;
  if (root.includes('/')) [root, bass] = root.split('/');
  if (q.includes('/')) [q, bass] = q.split('/');
  if (!(q in CHORDS)) throw new Error(`Unknown chord quality "${q}" in token "${t}"`);
  const absolute = /^[A-G]/.test(root);
  return { root, q, bass, mel: mel || null, absolute };
}

/** Resolve a token in a key -> { rootName, quality, bassName, melodyName, symbol, number } */
export function resolve(token, keyName = 'C') {
  const p = parseToken(token);
  const nameOf = d => (/^[A-G]/.test(d) ? d : spellSimple(keyName, d));
  const rootName = nameOf(p.root);
  const bassName = p.bass ? nameOf(p.bass) : null;
  const melodyName = p.mel ? nameOf(p.mel) : null;
  const symbol = rootName + CHORD_SYMBOL[p.q] + (bassName ? '/' + bassName : '');
  const sup = { '7': '⁷', '9': '⁹', '13': '¹³' };
  const number = p.absolute ? symbol : p.root + (sup[p.q] || CHORD_SYMBOL[p.q]) + (p.bass ? '/' + p.bass : '');
  const tones = CHORDS[p.q].degs.map(d => spell(rootName, d));
  return { ...p, rootName, bassName, melodyName, symbol, number, tones, quality: p.q };
}

/** Pitch classes of a chord's tones. */
export const chordPcs = (token, key) => {
  const r = resolve(token, key);
  const rp = parseName(r.rootName).pc;
  return CHORDS[r.q].degs.map(d => (rp + parseDeg(d).semi + 120) % 12);
};

// ---------------- Voicings ----------------
const pcOf = n => parseName(n).pc;
/** Place a pitch class at or above `floor`. */
const above = (pc, floor) => floor + (((pc - floor) % 12) + 12) % 12;

/**
 * Voice a chord. Returns { left:[midi], right:[midi], melody:midi|null }.
 * styles:
 *  'close'     right hand close position (inversion 0..3), left hand root
 *  'drop2'     4-note close voicing with 2nd-from-top dropped an octave (two hands or one spread hand)
 *  'drop3'     3rd-from-top dropped an octave
 *  'drop24'    2nd and 4th from top dropped
 *  'shell'     left hand root + 3rd + 7th (or 6th)
 *  'rootless-a' left hand 3-5-7-9;  'rootless-b' left hand 7-9-3-5
 *  'spread'    left hand root + 5th (+octave), right hand 3, 7, 9
 *  'gospel'    left hand octave root, right hand full chord with colour on top
 *  'melody'    melody note on top (needs @melody), chord tones under it, root in bass
 */
export function voice(token, key = 'C', style = 'close', opts = {}) {
  const r = resolve(token, key);
  const rootPc = pcOf(r.rootName);
  const bassPc = r.bassName ? pcOf(r.bassName) : rootPc;
  const degs = CHORDS[r.q].degs;
  const pcs = degs.map(d => (rootPc + parseDeg(d).semi + 120) % 12);
  let bass = above(bassPc, 40); // E2..D#3
  const inv = opts.inversion || 0;
  const rhFloor = opts.rhFloor ?? 55; // G3

  const closeFrom = (list, floor) => { // stack pcs upward in order from floor
    const out = []; let f = floor;
    list.forEach(pc => { const m = above(pc, f); out.push(m); f = m + 1; });
    return out;
  };
  // four-note set for drop voicings: 1 3 5 7 (or 6), using 9 instead of 1 when 5+ notes
  const four = () => {
    const ext = pcs.slice();
    if (ext.length >= 5) { // drop root (bass plays it), keep 3, 7, and colour, then 5
      const noRoot = ext.slice(1);
      return noRoot.length > 4 ? [noRoot[0], noRoot[2], noRoot[3], noRoot[1]].slice(0, 4) : noRoot;
    }
    if (ext.length === 3) return [ext[0], ext[1], ext[2], ext[0]];
    return ext;
  };
  const rotate = (a, n) => a.slice(n).concat(a.slice(0, n));

  let left = [bass], right = [], melody = null;
  switch (style) {
    case 'close': right = closeFrom(rotate(pcs.length > 4 ? pcs.slice(1) : pcs, inv % pcs.length), rhFloor); break;
    case 'drop2': case 'drop3': case 'drop24': {
      let c = closeFrom(rotate(four(), inv % 4), opts.topFloor ?? 60).sort((a, b) => a - b); // close, low->high
      const top = c.length - 1;
      const dropIdx = style === 'drop2' ? [top - 1] : style === 'drop3' ? [top - 2] : [top - 1, top - 3];
      c = c.map((m, i) => (dropIdx.includes(i) ? m - 12 : m)).sort((a, b) => a - b);
      right = c; break;
    }
    case 'shell': {
      const third = pcs[1], seventh = pcs.length >= 4 ? pcs[3] : pcs[2];
      left = [bass, above(third, bass + 1), above(seventh, bass + 1)].sort((a, b) => a - b);
      right = []; break;
    }
    case 'rootless-a': case 'rootless-b': {
      const t = pcs[1], f = pcs[2] ?? pcs[1], s = pcs[3] ?? pcs[2], n = (rootPc + 2) % 12;
      const order = style === 'rootless-a' ? [t, f, s, n] : [s, n, t, f];
      left = closeFrom(order, 48); right = []; break;
    }
    case 'spread': {
      left = [bass, above((rootPc + 7) % 12, bass + 1)];
      const t = pcs[1], s = pcs[3] ?? pcs[2], n = degs.includes('9') ? (rootPc + 2) % 12 : pcs[2];
      right = closeFrom([t, s, n], 57); break;
    }
    case 'gospel': {
      left = [bass, bass + 12];
      right = closeFrom(rotate(pcs.length > 4 ? pcs.slice(1) : pcs, inv % pcs.length), 60); break;
    }
    case 'melody': default: {
      if (!r.melodyName) { right = closeFrom(pcs, rhFloor); break; }
      const mp = pcOf(r.melodyName);
      melody = above(mp, 67);
      let rest = [...new Set(pcs)].filter(p => p !== mp && !(p === (mp + 11) % 12 && p !== rootPc));
      if (rest.length >= 4 && !r.bassName) rest = rest.filter(p => p !== rootPc);
      if (rest.length > 3) rest = rest.filter(p => p !== (rootPc + 7) % 12);
      right = rest.map(p => { let m = melody - (((melody - p) % 12) + 12) % 12; if (m === melody) m -= 12; return m; }).filter(m => m > bass);
      right.push(melody); right.sort((a, b) => a - b);
    }
  }
  return { left, right, melody, all: [...left, ...right].sort((a, b) => a - b), symbol: r.symbol, number: r.number };
}

// ---------------- Chord recognition ----------------
/** Name the chord formed by a set of midi notes (lowest note = bass). Returns best guess or null. */
export function recognize(midis) {
  if (!midis.length) return null;
  const sorted = [...midis].sort((a, b) => a - b);
  const set = new Set(sorted.map(m => m % 12));
  const bassPc = sorted[0] % 12;
  let best = null;
  for (let root = 0; root < 12; root++) {
    for (const [q, def] of Object.entries(CHORDS)) {
      if (q === '5') continue;
      const want = new Set(def.degs.map(d => (root + parseDeg(d).semi + 120) % 12));
      if (want.size !== set.size) continue;
      if ([...want].every(p => set.has(p))) {
        const score = (root === bassPc ? 2 : 0) + (def.degs.length <= 4 ? 1 : 0);
        if (!best || score > best.score) best = { root, q, score };
      }
    }
  }
  if (!best) return null;
  const rn = FLAT[best.root];
  return { symbol: rn + CHORD_SYMBOL[best.q] + (best.root !== bassPc ? '/' + FLAT[bassPc] : ''), root: rn, quality: best.q };
}

/** Diatonic chord tokens of a major key (triads or sevenths). */
export const DIATONIC = {
  triads: ['1', '2:m', '3:m', '4', '5', '6:m', '7:dim'],
  sevenths: ['1:maj7', '2:m7', '3:m7', '4:maj7', '5:7', '6:m7', '7:m7b5'],
};

/** Which scales fit a chord quality: safe / colourful / outside, plus avoid notes (degree labels). */
export const SCALE_FOR_CHORD = {
  '': { safe: ['major', 'major-pentatonic'], colour: ['lydian', 'major-blues'], outside: ['mixolydian', 'gospel-mixed'], avoid: ['4'] },
  'maj7': { safe: ['major'], colour: ['lydian', 'bebop-major', 'major-pentatonic'], outside: ['harmonic-major'], avoid: ['4'] },
  'm': { safe: ['dorian', 'minor-pentatonic'], colour: ['natural-minor', 'blues', 'melodic-minor'], outside: ['harmonic-minor'], avoid: [] },
  'm7': { safe: ['dorian', 'minor-pentatonic'], colour: ['aeolian', 'blues'], outside: ['phrygian'], avoid: [] },
  '7': { safe: ['mixolydian'], colour: ['major-pentatonic', 'blues', 'gospel-mixed', 'bebop-dominant', 'lydian-dominant'], outside: ['altered', 'dim-hw', 'whole-tone', 'phrygian-dominant'], avoid: ['4'] },
  'm7b5': { safe: ['locrian'], colour: [], outside: [], avoid: ['b2'] },
  'dim7': { safe: ['dim-wh'], colour: [], outside: [], avoid: [] },
  'sus4': { safe: ['mixolydian'], colour: ['major-pentatonic', 'dorian'], outside: [], avoid: ['3'] },
  '7sus4': { safe: ['mixolydian'], colour: ['dorian', 'major-pentatonic'], outside: [], avoid: ['3'] },
  'aug': { safe: ['whole-tone'], colour: ['altered'], outside: [], avoid: [] },
  '7b9': { safe: ['dim-hw', 'phrygian-dominant'], colour: ['altered'], outside: [], avoid: [] },
  '7#9': { safe: ['dim-hw'], colour: ['altered', 'blues'], outside: [], avoid: [] },
  '7#11': { safe: ['lydian-dominant'], colour: ['whole-tone'], outside: [], avoid: [] },
  '7alt': { safe: ['altered'], colour: ['dim-hw', 'whole-tone'], outside: [], avoid: [] },
};
