// Validates every content file against CONTENT.md. Run: node tools/validate.mjs
import { readdirSync, existsSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { parseToken, parseDeg, SCALES, CHORDS, chordPcs, resolve, parseName } from '../js/theory.js';
const tonesWithBass = t => { const r = resolve(t, 'C'); const pcs = chordPcs(t, 'C'); if (r.bassName) pcs.push(parseName(r.bassName).pc); return pcs; };

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [], warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);
const VOICINGS = ['close', 'drop2', 'drop3', 'drop24', 'shell', 'rootless-a', 'rootless-b', 'spread', 'gospel', 'melody'];
const STEP_TYPES = ['read', 'see', 'play', 'quiz', 'apply'];
const CATS = ['hymn', 'christmas', 'worship', 'african', 'gospel'];

const tok = (where, t) => { try { parseToken(Array.isArray(t) ? t[0] : t); } catch (e) { err(where, e.message); } };
const deg = (where, d) => { try { if (d !== 'r') parseDeg(d); } catch (e) { err(where, e.message); } };
const scale = (where, s) => { if (!(s in SCALES)) err(where, `unknown scale "${s}"`); };
const voicing = (where, v) => { if (v && !VOICINGS.includes(v)) err(where, `unknown voicing "${v}"`); };
const mel = (where, n) => {
  if (!Array.isArray(n) || n.length < 3) return err(where, `melody note must be [degree, octave, beats, lyric?], got ${JSON.stringify(n)}`);
  deg(where, n[0]); if (typeof n[1] !== 'number' || typeof n[2] !== 'number' || n[2] <= 0) err(where, `bad octave/beats ${JSON.stringify(n)}`);
};
const load = async f => (await import(pathToFileURL(f).href)).default;
const files = d => (existsSync(join(root, d)) ? readdirSync(join(root, d)).filter(f => f.endsWith('.js')).map(f => join(root, d, f)) : []);

const songs = {};
for (const f of files('content/songs')) {
  const s = await load(f); const w = `song ${s?.id || f}`;
  if (!s?.id || !s.title) { err(w, 'missing id/title'); continue; }
  songs[s.id] = s;
  if (!CATS.includes(s.category)) err(w, `category must be one of ${CATS}`);
  if (!['public-domain', 'chords-only'].includes(s.rights)) err(w, 'rights must be public-domain or chords-only');
  if (s.rights === 'chords-only') {
    if (s.bars?.some(b => b.melody?.length) || s.pickup) err(w, 'chords-only song must not contain melody or lyrics');
    if (!s.key || !s.time) err(w, 'chords-only song needs key and time');
    if (!s.source) err(w, 'chords-only song needs source (where the chart was checked)');
    if (!(s.sections || []).length) err(w, 'chords-only song needs sections');
    (s.sections || []).forEach((sec, i) => {
      const sw = `${w} section ${i + 1}`;
      if (!sec.name || !(sec.chords || []).length) err(sw, 'needs name and chords');
      (sec.chords || []).forEach(t => tok(sw, t));
      ['easy', 'richer', 'gospel'].forEach(v => { if (sec[v]) { if (sec[v].length !== sec.chords.length) err(sw, `${v} must have the same number of chords as chords`); sec[v].forEach(t => tok(`${sw} ${v}`, t)); } });
      if (sec.lyrics || sec.melody) err(sw, 'no lyrics or melody allowed in chords-only songs');
    });
  } else {
    const per = +String(s.time || '4/4').split('/')[0] * (String(s.time).endsWith('/8') ? 0.5 : 1);
    (s.bars || []).forEach((b, i) => {
      const bw = `${w} bar ${i + 1}`;
      (b.chords || []).forEach(c => tok(bw, c));
      (b.melody || []).forEach(n => mel(bw, n));
      const mb = (b.melody || []).reduce((a, n) => a + (n[2] || 0), 0);
      if (b.melody && Math.abs(mb - per) > 0.01) warn(bw, `melody has ${mb} beats, bar has ${per}`);
      const cb = (b.chords || []).reduce((a, c) => a + (Array.isArray(c) ? c[1] : per), 0);
      if (b.chords && Math.abs(cb - per) > 0.01) warn(bw, `chords have ${cb} beats, bar has ${per}`);
      // first melody note should be in the first chord
      const first = b.melody?.find(n => n[0] !== 'r'), c0 = b.chords?.[0];
      if (first && c0) { const pcs = tonesWithBass(Array.isArray(c0) ? c0[0] : c0); const mp = (parseDeg(first[0]).semi + 120) % 12; if (!pcs.includes(mp)) warn(bw, `downbeat melody ${first[0]} not in chord ${Array.isArray(c0) ? c0[0] : c0}`); }
    });
    (s.pickup || []).forEach(n => mel(`${w} pickup`, n));
    Object.entries(s.levels || {}).forEach(([lv, arr]) => {
      if (arr.length !== (s.bars || []).length) err(`${w} level ${lv}`, `has ${arr.length} entries, song has ${(s.bars || []).length} bars`);
      arr.forEach((c, i) => (Array.isArray(c) && Array.isArray(c[0]) ? c : [c]).forEach(x => tok(`${w} level ${lv} bar ${i + 1}`, x)));
    });
  }
}

const courses = {};
for (const f of files('content/courses')) {
  const c = await load(f); const w = `course ${c?.id || f}`;
  if (!c?.id || !Array.isArray(c.lessons)) { err(w, 'missing id or lessons'); continue; }
  courses[c.id] = c;
  c.lessons.forEach(l => {
    const lw = `${w} > ${l.id}`;
    if (!l.id || !l.title || !l.goal || !Array.isArray(l.steps) || !l.steps.length) err(lw, 'lesson needs id, title, goal, steps');
    if (!l.steps?.some(s => s.type === 'play' || s.type === 'apply') && c.level !== 'reference') warn(lw, 'no hands-on (play) or apply step');
    (l.steps || []).forEach((s, i) => {
      const sw = `${lw} step ${i + 1}`;
      if (!STEP_TYPES.includes(s.type)) return err(sw, `unknown step type "${s.type}"`);
      if (!s.title) err(sw, 'missing title');
      const sh = s.show || {};
      if (sh.chord) tok(sw, sh.chord); if (sh.scale) scale(sw, sh.scale); voicing(sw, sh.voicing);
      (sh.progression || []).forEach(t => tok(sw, t)); (sh.notes || []).forEach(d => deg(sw, d));
      (sh.compare || []).forEach(x => { if (x.chord) tok(sw, x.chord); if (x.scale) scale(sw, x.scale); voicing(sw, x.voicing); });
      if (s.type === 'play') {
        const t = s.target || {};
        if (!['R', 'L', 'both'].includes(s.hand)) err(sw, 'hand must be R, L or both');
        if (t.scale) scale(sw, t.scale); else if (t.chords) { t.chords.forEach(x => tok(sw, x)); voicing(sw, t.voicing); }
        else if (t.notes) t.notes.forEach(n => mel(sw, n)); else if (t.song) { if (!songs[t.song]) err(sw, `unknown song "${t.song}"`); }
        else err(sw, 'play target needs scale, chords, notes or song');
      }
      if (s.type === 'quiz') {
        if (!Array.isArray(s.options) || typeof s.answer !== 'number' || s.answer < 0 || s.answer >= s.options.length) err(sw, 'quiz needs options and a valid answer index');
        (s.options || []).forEach(o => { if (o && o.chord) tok(sw, o.chord); });
      }
      if (s.type === 'apply') {
        const song = songs[s.song];
        if (!song) return err(sw, `unknown song "${s.song}"`);
        (s.chords || []).forEach(c => (Array.isArray(c) && Array.isArray(c[0]) ? c : [c]).forEach(x => tok(sw, x)));
        if (song.rights === 'public-domain' && s.chords) {
          s.chords.forEach((c, k) => {
            const bar = song.bars[(s.from || 1) - 1 + k]; if (!bar) return err(sw, `bar ${(s.from || 1) + k} does not exist in ${s.song}`);
            const first = bar.melody?.find(n => n[0] !== 'r'); const c0 = Array.isArray(c) ? (Array.isArray(c[0]) ? c[0][0] : c[0]) : c;
            if (first) { const pcs = tonesWithBass(c0); const mp = (parseDeg(first[0]).semi + 120) % 12; if (!pcs.includes(mp)) warn(sw, `bar ${(s.from || 1) + k}: melody ${first[0]} is not a tone of ${c0}`); }
          });
        }
      }
    });
  });
}

if (existsSync(join(root, 'content/library.js'))) {
  const lib = await load(join(root, 'content/library.js'));
  lib.forEach(sec => (sec.courses || []).forEach(id => { if (!courses[id]) err(`library ${sec.id}`, `unknown course "${id}"`); }));
  (lib.flatMap(s => s.songs || [])).forEach(id => { if (!songs[id]) err('library', `unknown song "${id}"`); });
}

console.log(`Checked ${Object.keys(courses).length} courses, ${Object.values(courses).reduce((a, c) => a + c.lessons.length, 0)} lessons, ${Object.keys(songs).length} songs.`);
warnings.forEach(w => console.log('WARN ' + w));
errors.forEach(e => console.log('ERROR ' + e));
console.log(errors.length ? `${errors.length} errors` : 'No errors.');
process.exit(errors.length ? 1 : 0);
