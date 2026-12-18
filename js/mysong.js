// Turns a song typed by the teacher (chord names and optional melody, in its own key)
// into a key-relative song, so the app can teach it in all 12 keys.
import { parseName, nameToMidi } from './theory.js';
import { tonic } from './lesson.js';

const SEMI_DEG = ['1', 'b2', '2', 'b3', '3', '4', '#4', '5', 'b6', '6', 'b7', '7'];
const QUAL = {
  '': '', M: '', maj: '', m: 'm', min: 'm', '-': 'm', maj7: 'maj7', M7: 'maj7', 'Δ': 'maj7', 'Δ7': 'maj7', '7': '7', m7: 'm7', min7: 'm7', '-7': 'm7',
  dim: 'dim', '°': 'dim', o: 'dim', dim7: 'dim7', '°7': 'dim7', o7: 'dim7', m7b5: 'm7b5', 'ø': 'm7b5', 'ø7': 'm7b5', aug: 'aug', '+': 'aug',
  sus: 'sus4', sus4: 'sus4', sus2: 'sus2', '6': '6', m6: 'm6', '6/9': '69', '69': '69', add9: 'add9', add2: 'add9', '2': 'add9', madd9: 'madd9', 'm(add9)': 'madd9',
  maj9: 'maj9', '9': '9', m9: 'm9', '11': '11', m11: 'm11', '13': '13', maj13: 'maj13', m13: 'm13', '7sus4': '7sus4', '7sus': '7sus4', '9sus4': '9sus4', '9sus': '9sus4',
  '7b9': '7b9', '7#9': '7#9', '7#5': '7#5', '7+': '7#5', 'maj7#11': 'maj7#11', '7#11': '7#11', '7b13': '7b13', mmaj7: 'mmaj7', 'm(maj7)': 'mmaj7', '7alt': '7alt', '5': '5',
};
const degOf = (keyPc, name) => SEMI_DEG[(parseName(name).pc - keyPc + 12) % 12];

/** "F#m7/C#" in key -> token like "6:m7/3". Throws a readable error if it can't read it. */
export function chordToToken(sym, key) {
  const m = /^([A-G](?:b|#)?)([^/]*)(?:\/([A-G](?:b|#)?))?$/.exec(sym.trim().replace('♭', 'b').replace('♯', '#'));
  if (!m) throw new Error(`I can't read the chord "${sym}". Write it like C, Am, F/A, G7, Dm7, Bbmaj7.`);
  const q = QUAL[m[2]];
  if (q === undefined) throw new Error(`I don't know the chord type "${m[2]}" in "${sym}".`);
  const kp = parseName(key).pc;
  return degOf(kp, m[1]) + (q ? ':' + q : '') + (m[3] ? '/' + degOf(kp, m[3]) : '');
}

/** Parse "C | Am F | G7 | C" -> bars of [[token, beats]] */
export function parseChordLine(text, key, beatsPerBar) {
  return text.split('|').map(s => s.trim()).filter(Boolean).map(bar => {
    const syms = bar.split(/\s+/).filter(Boolean);
    return syms.map(s => [chordToToken(s, key), beatsPerBar / syms.length]);
  });
}

/** Parse melody "E4:1=Ime G4:2=la | ..." -> bars of [deg, oct, beats, lyric] */
export function parseMelodyLine(text, key) {
  const t = tonic(key);
  return text.split('|').map(s => s.trim()).filter(Boolean).map(bar => bar.split(/\s+/).filter(Boolean).map(tok => {
    const mm = /^([A-Ga-g](?:b|#)?\d|r)(?::([\d.]+))?(?:=(.*))?$/.exec(tok);
    if (!mm) throw new Error(`I can't read the melody note "${tok}". Write it like E4:1 or G4:2=word (r:1 is a rest).`);
    const beats = mm[2] ? +mm[2] : 1;
    if (mm[1] === 'r') return ['r', 0, beats];
    const midi = nameToMidi(mm[1][0].toUpperCase() + mm[1].slice(1));
    const semis = midi - t, oct = Math.floor(semis / 12);
    return [SEMI_DEG[((semis % 12) + 12) % 12], oct, beats, mm[3] || undefined].filter(x => x !== undefined);
  }));
}

/** Build a song object from the editor form. */
export function buildSong({ id, title, credit = '', key = 'C', time = '4/4', bpm = 70, sections = [] }) {
  const per = time.endsWith('/8') ? +time.split('/')[0] / 2 : +time.split('/')[0];
  const bars = [], outSections = [];
  sections.forEach(sec => {
    const chords = parseChordLine(sec.chords || '', key, per);
    const melody = sec.melody?.trim() ? parseMelodyLine(sec.melody, key) : [];
    const from = bars.length + 1;
    const n = Math.max(chords.length, melody.length);
    for (let i = 0; i < n; i++) bars.push({ chords: chords[i] || [], ...(melody[i] ? { melody: melody[i] } : {}) });
    if (n) outSections.push({ name: sec.name || 'Section', from, to: bars.length });
  });
  return { id, title, credit, key, time, bpm: +bpm || 70, category: 'mine', rights: 'mine', bars, sections: outSections, source: { sections } };
}
