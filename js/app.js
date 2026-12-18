// App shell: routing and screens.
import { KEYS, resolve, voice, scaleNotes, scaleRun, SCALES, pretty, spellSimple, parseDeg } from './theory.js';
import { targetEvents, songEvents, barChords, tonic, beatsPerBar, degMidi } from './lesson.js';
import { createPlayer } from './player.js';
import { createKeyboard } from './keyboard.js';
import { onNote, connectMidi, midiState, onMidiChange, useMic, micState } from './input.js';
import { playNote, playChord, setVolume, audioCtx } from './audio.js';
import { library, getCourse, getSong, sectionOf, sectionItems, findCourseSection } from './content.js';
import { store } from './store.js';
import { MEL, CH, fillText } from './reharm.js';
import { buildSong } from './mysong.js';

const APP = 'Keys of Praise';
const main = document.getElementById('main');
let cleanup = [];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const P = s => esc(pretty(s));
/** Short text: paragraphs, **bold**, "- " bullets. Escaped. */
function text(s = '') {
  return String(s).split(/\n\s*\n/).map(block => {
    const lines = block.split('\n');
    if (lines.every(l => /^\s*- /.test(l))) return '<ul>' + lines.map(l => `<li>${inline(l.replace(/^\s*- /, ''))}</li>`).join('') + '</ul>';
    return `<p>${inline(block)}</p>`;
  }).join('');
}
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

// ---------- sound for touch / computer keys (and MIDI if asked) ----------
onNote(({ type, midi, vel, source }) => {
  if (type !== 'on') return;
  if (source === 'screen' || source === 'keys' || (source === 'midi' && store.settings.midiSound)) playNote(midi, { vel });
});
setVolume(store.settings.volume ?? 0.6);

// ---------- small shared pieces ----------
let lessonKey = store.settings.key || 'C';
const songKeys = {};
function keyPicker(current, attr = 'data-key') {
  return `<div class="keys" role="group" aria-label="Choose a key">${KEYS.map(k => `<button type="button" ${attr}="${k.name}" aria-pressed="${k.name === current}">${P(k.name)}${k.alt ? `<small>${P(k.alt)}</small>` : ''}</button>`).join('')}</div>`;
}
function chordBtn(token, key, extra = '') {
  const r = resolve(token, key);
  return `<button type="button" class="chip" data-chord="${esc(token)}" data-k="${esc(key)}">${P(r.symbol)}<small>${esc(r.number)}</small>${extra}</button>`;
}
function playToken(token, key, style) {
  const v = voice(token, key, style || (token.includes('@') ? 'melody' : 'close'));
  playChord(v.all, { dur: 1.4 });
  return v;
}
function header(back, title, sub = '') {
  return `<div class="top"><a class="back" href="${back}" aria-label="Back">‹</a><div><h1>${esc(title)}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</div></div>`;
}
const starStr = n => (n ? '★'.repeat(n) + '☆'.repeat(3 - n) : '');

// global click handling for chord chips
document.addEventListener('click', e => {
  const c = e.target.closest('[data-chord]');
  if (c) {
    const v = playToken(c.dataset.chord, c.dataset.k, c.dataset.v);
    const kb = c.closest('.step,.song-sec,.card')?.querySelector('.see-kbd')?._kb;
    if (kb) showOnKeyboard(kb, v);
  }
});
function showOnKeyboard(kb, v) {
  const marks = {}; v.left.forEach(n => (marks[n] = 'l')); v.right.forEach(n => (marks[n] = 'r'));
  kb.setTargets(marks);
}
function seeKeyboard(el, lo = 36, hi = 83) { const kb = createKeyboard(el, lo, hi); el._kb = kb; return kb; }

// ---------- HOME ----------
async function home() {
  const last = store.last;
  let cont = '';
  if (last) {
    const c = await getCourse(last.course); const l = c?.lessons.find(x => x.id === last.lesson);
    if (l) cont = `<a class="hero-card" href="#/l/${c.id}/${l.id}/0"><small>Continue</small><b>${esc(l.title)}</b><span>${esc(c.title)}</span></a>`;
  }
  const groups = [['Courses', ['beginner', 'intermediate', 'advanced', 'pro']], ['Skills', ['scales', 'chords-voicings', 'reharm', 'practice']], ['Songs', ['songs-worship', 'songs-african', 'songs-gospel', 'songs-hymns', 'songs-christmas']]];
  main.innerHTML = `
  <section class="home-top">
    <h1>${APP}</h1>
    <p>Learn gospel and worship piano step by step, from your first notes to pro, in any key.</p>
    <div class="home-row">${cont || `<a class="hero-card" href="#/s/beginner"><small>Start here</small><b>Beginner course</b><span>Your first notes, scales and chords</span></a>`}
      <a class="hero-card alt" href="#/connect"><small>Your piano</small><b>${midiState.devices.length ? 'MIDI keyboard connected' : micState.on ? 'Listening with microphone' : 'Connect your piano'}</b><span>MIDI keyboard, microphone or screen keys</span></a>
      <div class="hero-card plain"><small>Practice streak</small><b>${store.streak} day${store.streak === 1 ? '' : 's'}</b><span>Practise a little every day</span></div>
    </div>
  </section>
  ${groups.map(([g, ids]) => `<section class="lib"><h2>${g}</h2><div class="grid">${ids.map(id => { const s = sectionOf(id); if (!s) return ''; const n = (s.courses || s.songs || []).length; return `<a class="tile t-${id}" href="#/s/${id}"><b>${esc(s.title)}</b><span>${esc(s.blurb || '')}</span><small>${n ? n + (s.songs ? ' songs' : ' courses') : 'Coming soon'}</small></a>`; }).join('')}</div></section>`).join('')}
  <section class="lib"><a class="btn primary" href="#/songs">Search all songs</a></section>
  <section class="lib"><h2>My songs</h2><div class="grid"><a class="tile t-mine" href="#/my"><b>Songs you add</b><span>Type the chords of any song once (for example Imela) and the app teaches it in all 12 keys.</span><small>${store.mySongs.length} saved</small></a></div></section>`;
}

// ---------- SECTION ----------
async function section(id) {
  const s = sectionOf(id); if (!s) return notFound();
  const items = await sectionItems(s);
  const isSongs = !!s.songs;
  main.innerHTML = header('#/', s.title, esc(s.blurb || '')) + (items.length ? `<div class="list">${items.map((it, i) => {
    if (isSongs) return `<a class="row" href="#/song/${it.id}"><span class="num">${i + 1}</span><div><b>${esc(it.title)}</b><small>${esc(it.credit || '')}${it.rights === 'chords-only' ? ' · chord pattern' : ''}</small></div><span class="go">›</span></a>`;
    const done = it.lessons.filter(l => store.lesson(l.id)).length;
    return `<a class="row" href="#/c/${it.id}"><span class="num">${i + 1}</span><div><b>${esc(it.title)}</b><small>${esc(it.blurb || '')}</small><div class="bar"><i style="width:${(done / it.lessons.length) * 100}%"></i></div></div><span class="go">${done}/${it.lessons.length}</span></a>`;
  }).join('')}</div>` : `<div class="empty"><p>Lessons for this section are being written. Check back soon.</p></div>`);
}

// ---------- COURSE ----------
async function course(id) {
  const c = await getCourse(id); if (!c) return notFound();
  const sec = await findCourseSection(id);
  main.innerHTML = header(sec ? `#/s/${sec.id}` : '#/', c.title, esc(c.blurb || '')) + `<div class="list">${c.lessons.map((l, i) => {
    const p = store.lesson(l.id);
    return `<a class="row" href="#/l/${c.id}/${l.id}/0"><span class="num ${p ? 'done' : ''}">${p ? '✓' : i + 1}</span><div><b>${esc(l.title)}</b><small>${esc(l.goal || '')}${l.minutes ? ' · ' + l.minutes + ' min' : ''}</small></div><span class="go stars">${starStr(p?.stars)}</span></a>`;
  }).join('')}</div>`;
}

// ---------- LESSON ----------
let stepStars = {};
async function lesson(cid, lid, si) {
  const c = await getCourse(cid); const l = c?.lessons.find(x => x.id === lid); if (!l) return notFound();
  const i = Math.max(0, Math.min(+si || 0, l.steps.length - 1));
  const step = l.steps[i];
  store.setLast({ course: cid, lesson: lid });
  const key = lessonKey;
  main.innerHTML = header(`#/c/${cid}`, l.title, `${esc(c.title)} · step ${i + 1} of ${l.steps.length}`) +
    `<div class="progress">${l.steps.map((s, k) => `<a href="#/l/${cid}/${lid}/${k}" class="${k < i ? 'past' : k === i ? 'cur' : ''}" aria-label="Step ${k + 1}"></a>`).join('')}</div>
    <details class="keybox"><summary>Key: <b>${P(key)}</b> <small>(change the key for this whole lesson)</small></summary>${keyPicker(key)}</details>
    <article class="step card"><h2>${esc(step.title)}</h2>${step.goal || (i === 0 && l.goal) ? `<p class="goal">Goal: ${esc(i === 0 ? l.goal : step.goal)}</p>` : ''}<div class="step-body"></div></article>
    <div class="nav"><a class="btn" href="#/l/${cid}/${lid}/${Math.max(0, i - 1)}" ${i === 0 ? 'aria-disabled="true"' : ''}>Back</a>
    ${i < l.steps.length - 1 ? `<a class="btn primary" href="#/l/${cid}/${lid}/${i + 1}">Next</a>` : `<button class="btn primary" data-finish>Finish lesson</button>`}</div>`;
  const body = main.querySelector('.step-body');
  await renderStep(step, body, key, `${lid}:${i}`);
  main.querySelector('.keybox').addEventListener('click', e => { const b = e.target.closest('[data-key]'); if (b) { lessonKey = b.dataset.key; store.set('key', lessonKey); route(); } });
  main.querySelector('[data-finish]')?.addEventListener('click', () => {
    const got = Object.entries(stepStars).filter(([k]) => k.startsWith(lid + ':')).map(([, v]) => v);
    const s = got.length ? Math.max(1, Math.round(got.reduce((a, b) => a + b, 0) / got.length)) : 3;
    store.done(lid, s);
    const next = c.lessons[c.lessons.indexOf(l) + 1];
    main.querySelector('.nav').innerHTML = `<div class="done-box"><div class="stars big">${starStr(s)}</div><b>Lesson complete!</b>${next ? `<a class="btn primary" href="#/l/${cid}/${next.id}/0">Next lesson: ${esc(next.title)}</a>` : `<a class="btn primary" href="#/c/${cid}">Back to the course</a>`}</div>`;
  });
}

async function renderStep(step, el, key, sid) {
  let h = text(step.body || '');
  const sh = step.show || {};
  if (step.type === 'see') {
    h += `<div class="see"><div class="see-kbd"></div><div class="see-info"></div></div>`;
    el.innerHTML = h;
    const kb = seeKeyboard(el.querySelector('.see-kbd'));
    const info = el.querySelector('.see-info');
    if (sh.chord) {
      const v = voice(sh.chord, key, sh.voicing || 'close'); showOnKeyboard(kb, v);
      const r = resolve(sh.chord, key);
      info.innerHTML = `<b class="big">${P(r.symbol)}</b> <span class="muted">${esc(r.number)} · ${esc(sh.voicing || 'close')} voicing</span><p>Notes: ${r.tones.map(P).join(' · ')}</p>${chordBtn(sh.chord, key)}`;
      info.querySelector('[data-chord]').dataset.v = sh.voicing || 'close';
    } else if (sh.scale) {
      const root = sh.root ? spellSimple(key, sh.root) : key;
      const run = scaleRun(root, sh.scale, tonic(key) + (sh.root ? parseDeg(sh.root).semi : 0), sh.octaves || 1, 'up');
      const marks = {}; run.forEach(n => (marks[n] = 'r')); kb.setTargets(marks);
      info.innerHTML = `<b class="big">${P(root)} ${esc(SCALES[sh.scale].name)}</b><p>${scaleNotes(root, sh.scale).map(P).join(' · ')}</p><p class="muted">Steps: ${SCALES[sh.scale].degs.map(P).join(' ')}</p><button class="btn" data-run>Play it up and down</button>`;
      info.querySelector('[data-run]').onclick = () => { const all = run.concat(run.slice(0, -1).reverse()); all.forEach((n, k) => playNote(n, { when: k * 0.3, dur: 0.35 })); };
    } else if (sh.progression) {
      info.innerHTML = `<div class="chips">${sh.progression.map(t => chordBtn(t, key)).join('')}</div><button class="btn" data-prog>Play all</button>`;
      info.querySelectorAll('[data-chord]').forEach(b => (b.dataset.v = sh.voicing || 'close'));
      info.querySelector('[data-prog]').onclick = () => sh.progression.forEach((t, k) => setTimeout(() => showOnKeyboard(kb, playToken(t, key, sh.voicing)), k * 1100 * (sh.beats || 2) / 2));
    } else if (sh.notes) {
      const marks = {}; sh.notes.forEach(d => (marks[degMidi(key, d)] = 'r')); kb.setTargets(marks);
      info.innerHTML = `<p>${sh.notes.map(d => `${P(spellSimple(key, d))} <small class="muted">(${P(d)})</small>`).join(' · ')}</p>`;
    } else if (sh.compare) {
      el.querySelector('.see').innerHTML = `<div class="compare">${sh.compare.map((x, k) => `<div class="cmp"><b>${esc(x.label || '')}</b><div class="see-kbd" id="cmp${k}"></div><div>${x.chord ? chordBtn(x.chord, key) : ''}</div></div>`).join('')}</div>`;
      sh.compare.forEach((x, k) => {
        const kbx = seeKeyboard(el.querySelector('#cmp' + k), 36, 83);
        if (x.chord) { showOnKeyboard(kbx, voice(x.chord, key, x.voicing || 'close')); el.querySelector(`#cmp${k}`).parentElement.querySelector('[data-chord]').dataset.v = x.voicing || 'close'; }
        if (x.scale) { const run = scaleRun(key, x.scale, tonic(key), 1); const m = {}; run.forEach(n => (m[n] = 'r')); kbx.setTargets(m); }
      });
    }
    return;
  }
  if (step.type === 'quiz') {
    el.innerHTML = h + `<p class="q">${inline(step.question)}</p><div class="opts">${step.options.map((o, k) => `<button class="btn opt" data-o="${k}">${o && o.chord ? P(resolve(o.chord, key).symbol) : inline(o)}</button>`).join('')}</div><div class="fb"></div>`;
    el.querySelector('.opts').addEventListener('click', e => {
      const b = e.target.closest('[data-o]'); if (!b) return;
      const ok = +b.dataset.o === step.answer;
      b.classList.add(ok ? 'right' : 'wrong');
      if (ok) el.querySelectorAll('.opt').forEach(x => (x.disabled = true));
      el.querySelector('.fb').innerHTML = (ok ? '<b class="good">Correct!</b> ' : '<b class="bad">Not quite. Try again.</b> ') + (ok ? inline(step.explain || '') : '');
    });
    return;
  }
  if (step.type === 'play') {
    el.innerHTML = h + `<div class="player"></div>`;
    const t = step.target || {};
    let events;
    if (t.song) { const s = await getSong(t.song); events = s ? songEvents(s, key, { part: t.part || 'both', from: t.from, to: t.to }) : []; }
    else events = targetEvents(t, key, step.hand || 'R');
    mountPlayer(el.querySelector('.player'), events, { practice: step.hand || 'both', mode: step.mode || 'wait', tempo: step.tempo || 70, onDone: r => { stepStars[sid] = r.stars; } });
    return;
  }
  if (step.type === 'apply') {
    const s = await getSong(step.song);
    if (!s) { el.innerHTML = h; return; }
    const from = step.from || 1, to = step.to || Math.min(s.bars.length, from + (step.chords?.length || 8) - 1);
    const custom = { ...s, bars: s.bars.map((b, k) => (k >= from - 1 && k < to && step.chords?.[k - from + 1] != null ? { ...b, chords: normBar(step.chords[k - from + 1], s) } : b)) };
    el.innerHTML = h + `<p class="muted">From <a href="#/song/${s.id}">${esc(s.title)}</a>, bars ${from}–${to}, in ${P(key)}.</p>${barsChart(custom, key, from, to)}<div class="player"></div>`;
    mountPlayer(el.querySelector('.player'), songEvents(custom, key, { part: 'both', from, to }), { practice: 'L', mode: 'wait', tempo: s.bpm || 70, onDone: r => { stepStars[sid] = r.stars; } });
    return;
  }
  el.innerHTML = h;
}
const normBar = (c, song) => { const per = beatsPerBar(song.time); if (typeof c === 'string') return [[c, per]]; if (typeof c[0] === 'string' && typeof c[1] === 'number') return [c]; return c.map(x => (typeof x === 'string' ? [x, per / c.length] : x)); };

function mountPlayer(el, events, o) {
  if (!events.length) { el.innerHTML = '<p class="muted">Nothing to play here.</p>'; return; }
  const p = createPlayer(el, { events, ...o, onDone: r => { o.onDone?.(r); } });
  cleanup.push(() => p.destroy());
}

function barsChart(song, key, from, to, level) {
  const rows = [];
  for (let i = from - 1; i < to && i < song.bars.length; i++) {
    const b = song.bars[i];
    const ch = barChords(song, i, level).map(([t]) => chordBtn(t, key)).join('');
    const ly = (b.melody || []).map(n => n[3]).filter(Boolean).join(' ').replace(/- /g, '-');
    rows.push(`<div class="barc"><span class="bn">${i + 1}</span><div class="chips">${ch}</div><div class="ly">${esc(ly)}</div></div>`);
  }
  return `<div class="bars">${rows.join('')}</div>`;
}

// ---------- SONG ----------
async function song(id) {
  const s = await getSong(id); if (!s) return notFound();
  const key = songKeys[id] || s.key || 'C';
  const levels = s.levels ? Object.keys(s.levels) : [];
  const level = songKeys[id + ':level'] || (levels[0] || null);
  const back = s.rights === 'mine' ? '#/my' : `#/s/${library.find(x => (x.songs || []).includes(id))?.id || ''}`;
  const chordsOnly = s.rights === 'chords-only';
  let h = header(back, s.title, esc(s.credit || '') + (chordsOnly ? ' · chord pattern only' : s.rights === 'mine' ? ' · your song' : '')) +
    `<div class="card"><b>Key</b>${keyPicker(key)}${levels.length ? `<div class="lv"><b>Chords</b> ${levels.map(l => `<button class="btn ${l === level ? 'primary' : ''}" data-level="${l}">${esc(l[0].toUpperCase() + l.slice(1))}</button>`).join('')}</div>` : ''}</div>`;

  if (chordsOnly) {
    h += `<div class="card song-sec"><h2>The chords</h2><p class="muted">This song is copyrighted, so the app shows its chord pattern only. Sing or hum the melody you know while you play.</p>
      ${(s.sections || []).map((sec, k) => `<div class="secp"><h3>${esc(sec.name)}</h3>${[['easy', 'Easy'], ['chords', 'Chords'], ['richer', 'Richer'], ['gospel', 'Gospel']].filter(([v]) => sec[v]).map(([v, lab]) => `<div class="ver"><b>${lab}</b><div class="chips">${sec[v].map(t => chordBtn(Array.isArray(t) ? t[0] : t, key)).join('')}</div><button class="btn" data-practice="${k}" data-ver="${v}">Practise</button></div>`).join('')}</div>`).join('')}
      <div class="see-kbd"></div></div><div class="card"><div class="player"></div></div>`;
  } else {
    h += `<div class="card song-sec"><h2>1. The chords${s.bars.some(b => b.melody) ? ' and words' : ''}</h2><p class="muted">Tap a chord to hear it. Numbers under each chord stay the same in every key.</p>${barsChart(s, key, 1, s.bars.length, level)}<div class="see-kbd"></div></div>
      <div class="card"><h2>2. Learn it step by step</h2><p class="muted">Pick a part. The coloured notes fall onto the keys: blue is the right hand, green is the left hand.</p>
      <div class="partbtns">${s.bars.some(b => b.melody) ? `<button class="btn" data-part="melody">Right hand: melody</button>` : ''}<button class="btn" data-part="chords">Left hand: chords</button>${s.bars.some(b => b.melody) ? `<button class="btn primary" data-part="both">Both hands</button>` : `<button class="btn" data-part="rh">Right hand: chords</button>`}</div>
      ${(s.sections || []).length > 1 ? `<label class="secsel">Part of the song <select data-sec>${s.sections.map((x, k) => `<option value="${k}">${esc(x.name)} (bars ${x.from}–${x.to})</option>`).join('')}<option value="all">Whole song</option></select></label>` : ''}
      <div class="player"></div></div>`;
  }
  // other chords you can use
  h += `<div class="card song-sec"><h2>${chordsOnly ? '' : '3. '}Other chords you can use</h2><p class="muted">Ideas to make the song richer. Tap to hear them in ${P(key)}.</p><div class="alts">${altChords(s, key, level)}</div><div class="see-kbd"></div></div>`;
  if (s.tips?.length) h += `<div class="card"><h2>Tips</h2><ul>${s.tips.map(t => `<li>${inline(t)}</li>`).join('')}</ul></div>`;
  if (s.rights === 'mine') h += `<div class="nav"><a class="btn" href="#/my/edit/${s.id}">Edit this song</a></div>`;
  main.innerHTML = h;
  main.querySelectorAll('.see-kbd').forEach(x => seeKeyboard(x, 36, 83));

  main.addEventListener('click', e => {
    const k = e.target.closest('[data-key]'); if (k && main.contains(k)) { songKeys[id] = k.dataset.key; route(); return; }
    const lv = e.target.closest('[data-level]'); if (lv) { songKeys[id + ':level'] = lv.dataset.level; route(); return; }
    const pt = e.target.closest('[data-part]');
    if (pt) {
      cleanup.forEach(f => f()); cleanup = [];
      const sel = main.querySelector('[data-sec]'); const sv = sel?.value; const sec = sv && sv !== 'all' ? s.sections[+sv] : null;
      const part = pt.dataset.part === 'rh' ? 'chords' : pt.dataset.part;
      const ev = songEvents(s, key, { part, from: sec?.from || 1, to: sec?.to || s.bars.length, level, rhChords: pt.dataset.part === 'rh' });
      mountPlayer(main.querySelector('.player'), ev, { practice: part === 'melody' ? 'R' : part === 'chords' && pt.dataset.part !== 'rh' ? 'L' : 'both', mode: 'wait', tempo: s.bpm || 70 });
      main.querySelector('.player').scrollIntoView({ block: 'nearest' });
    }
    const pr = e.target.closest('[data-practice]');
    if (pr) {
      cleanup.forEach(f => f()); cleanup = [];
      const sec = s.sections[+pr.dataset.practice];
      mountPlayer(main.querySelector('.player'), targetEvents({ chords: sec[pr.dataset.ver || 'chords'], beats: 4, voicing: 'close' }, key, 'both'), { practice: 'both', mode: 'wait', tempo: s.bpm || 70 });
      main.querySelector('.player').scrollIntoView({ block: 'nearest' });
    }
  }, { signal: routeAbort.signal });
}

function altChords(s, key, level) {
  const out = [];
  if (s.rights === 'chords-only' || !s.bars.some(b => b.melody)) {
    const seen = new Set();
    const toks = (s.rights === 'chords-only' ? s.sections.flatMap(x => x.chords) : s.bars.flatMap(b => b.chords)).map(c => (Array.isArray(c) ? c[0] : c));
    toks.forEach(t => {
      const d = t.split(/[:/@]/)[0]; if (!CH[d] || seen.has(d)) return; seen.add(d);
      const x = CH[d];
      out.push(`<div class="alt"><b>Instead of ${P(resolve(x.name, key).symbol)}</b><div class="chips">${x.rich.slice(1, 4).map(t2 => chordBtn(t2, key)).join('')}${x.swap.map(([t2]) => chordBtn(t2, key)).join('')}${x.special.slice(0, 2).map(([t2]) => chordBtn(t2, key)).join('')}</div><small class="muted">${esc(fillText(x.special[0][1], key))}</small></div>`);
    });
    return out.join('');
  }
  s.bars.forEach((b, i) => {
    const first = b.melody?.find(n => n[0] !== 'r'); if (!first) return;
    const d = first[0]; const M = MEL[d]; if (!M) return;
    const opts = [...M.rich.slice(0, 2), ...M.special.slice(0, 2)].map(([t, role]) => chordBtn(t + '@' + d, key, `<em>${esc(spellSimple(key, d))} = ${esc(role)}</em>`)).join('');
    out.push(`<div class="alt"><b>Bar ${i + 1}</b> <span class="muted">melody on ${P(spellSimple(key, d))}${first[3] ? ` ("${esc(first[3])}")` : ''}, chord ${P(resolve(barChords(s, i, level)[0][0], key).symbol)}</span><div class="chips">${opts}</div></div>`);
  });
  return out.join('');
}

// ---------- ALL SONGS (search + filter) ----------
const CATS = [['all', 'All'], ['worship', 'Worship'], ['african', 'African'], ['gospel', 'Gospel'], ['hymn', 'Hymns'], ['christmas', 'Christmas'], ['mine', 'My songs']];
let songFilter = { cat: 'all', q: '' };
async function allSongs() {
  const ids = [...new Set(library.flatMap(s => s.songs || []))];
  const songs = [...(await Promise.all(ids.map(getSong))).filter(Boolean), ...store.mySongs];
  main.innerHTML = header('#/', 'Songs', `${songs.length} songs. Every song works in all 12 keys.`) +
    `<div class="card"><label class="search"><span>Search</span><input id="sq" type="search" placeholder="Song title or artist" value="${esc(songFilter.q)}" autocomplete="off"></label>
    <div class="filters" role="group" aria-label="Song type">${CATS.map(([c, l]) => `<button class="btn ${songFilter.cat === c ? 'primary' : ''}" data-cat="${c}">${l}</button>`).join('')}</div></div><div class="list" id="songlist"></div>`;
  const draw = () => {
    const q = songFilter.q.toLowerCase().trim();
    const list = songs.filter(s => (songFilter.cat === 'all' || s.category === songFilter.cat) && (!q || (s.title + ' ' + (s.credit || '')).toLowerCase().includes(q)))
      .sort((a, b) => a.title.localeCompare(b.title));
    main.querySelector('#songlist').innerHTML = list.length ? list.map(s => `<a class="row" href="#/song/${s.id}"><span class="num">♪</span><div><b>${esc(s.title)}</b><small>${esc(s.credit || '')} · ${s.rights === 'public-domain' ? 'full lesson with melody' : s.rights === 'mine' ? 'your song' : 'chord pattern'} · key ${P(s.key || 'C')}</small></div><span class="go">›</span></a>`).join('')
      : `<div class="empty"><p>No songs match. Try another word, or <a href="#/my/edit/new">add it yourself</a>.</p></div>`;
  };
  draw();
  main.querySelector('#sq').addEventListener('input', e => { songFilter.q = e.target.value; draw(); });
  main.querySelector('.filters').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; songFilter.cat = b.dataset.cat; main.querySelectorAll('[data-cat]').forEach(x => x.classList.toggle('primary', x === b)); draw(); });
}

// ---------- MY SONGS ----------
function mySongs() {
  const list = store.mySongs;
  main.innerHTML = header('#/', 'My songs', 'Songs you add stay on this device.') +
    `<div class="card"><p>Type a song's chords once, in the key you know it in. The app turns it into a lesson in all 12 keys: chord chart, left and right hand practice, and other chords you can use. Add the melody too, if you want the right hand taught.</p><p class="muted">Add only songs you are allowed to use for teaching.</p><a class="btn primary" href="#/my/edit/new">Add a song</a></div>` +
    (list.length ? `<div class="list">${list.map(s => `<a class="row" href="#/song/${s.id}"><span class="num">♪</span><div><b>${esc(s.title)}</b><small>${esc(s.credit || '')} · written in ${P(s.key)}</small></div><span class="go">›</span></a>`).join('')}</div>` : '');
}
function editSong(id) {
  const existing = store.mySongs.find(s => s.id === id);
  const src = existing?.source?.sections || [{ name: 'Verse', chords: '', melody: '' }, { name: 'Chorus', chords: '', melody: '' }];
  main.innerHTML = header('#/my', existing ? 'Edit song' : 'Add a song') + `<form class="card form" id="sf" novalidate>
    <label>Song title<input id="f-title" required value="${esc(existing?.title || '')}" placeholder="Imela"></label>
    <label>Writer or artist<input id="f-credit" value="${esc(existing?.credit || '')}" placeholder="Nathaniel Bassey"></label>
    <div class="cols3"><label>Key you wrote it in<select id="f-key">${KEYS.map(k => `<option ${k.name === (existing?.key || 'C') ? 'selected' : ''}>${k.name}</option>`).join('')}</select></label>
    <label>Time<select id="f-time">${['4/4', '3/4', '6/8', '12/8'].map(t => `<option ${t === (existing?.time || '4/4') ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
    <label>Speed (beats per minute)<input id="f-bpm" type="number" min="30" max="200" value="${existing?.bpm || 70}"></label></div>
    <div class="help"><b>How to type chords:</b> one bar between each <code>|</code>. Two chords in a bar share it. Example: <code>C | Am F | Dm7 G7 | C</code>. You can write C, Am, F/A, G7, Dm7, Bbmaj7, Csus4, Cadd9, F#m7b5, Bdim and more.<br><b>Melody (optional):</b> note, octave, beats and word, for example <code>E4:1=I G4:2=me A4:1=la | …</code> (middle C is C4, <code>r:1</code> is a rest).</div>
    <div id="secs">${src.map((x, k) => secForm(x, k)).join('')}</div>
    <button type="button" class="btn" id="addsec">Add a section</button>
    <p class="err" id="ferr" role="alert"></p>
    <div class="nav">${existing ? `<button type="button" class="btn" id="del">Delete song</button>` : ''}<button class="btn primary" type="submit">Save and open lesson</button></div></form>`;
  const f = main.querySelector('#sf');
  main.querySelector('#addsec').onclick = () => main.querySelector('#secs').insertAdjacentHTML('beforeend', secForm({ name: 'Bridge', chords: '', melody: '' }, main.querySelectorAll('.secf').length));
  main.querySelector('#del')?.addEventListener('click', () => { if (main.querySelector('#del').dataset.sure) { store.deleteSong(id); location.hash = '#/my'; } else { main.querySelector('#del').dataset.sure = 1; main.querySelector('#del').textContent = 'Tap again to delete'; } });
  f.addEventListener('input', () => (main.querySelector('#ferr').textContent = ''));
  f.addEventListener('submit', e => {
    e.preventDefault();
    const title = f.querySelector('#f-title').value.trim();
    if (!title) { main.querySelector('#ferr').textContent = 'Enter the song title.'; return; }
    const sections = [...f.querySelectorAll('.secf')].map(x => ({ name: x.querySelector('[name=n]').value.trim(), chords: x.querySelector('[name=c]').value, melody: x.querySelector('[name=m]').value })).filter(x => x.chords.trim());
    if (!sections.length) { main.querySelector('#ferr').textContent = 'Type the chords of at least one section.'; return; }
    try {
      const s = buildSong({ id: existing?.id || 'my-' + Date.now().toString(36), title, credit: f.querySelector('#f-credit').value.trim(), key: f.querySelector('#f-key').value, time: f.querySelector('#f-time').value, bpm: f.querySelector('#f-bpm').value, sections });
      store.saveSong(s); location.hash = '#/song/' + s.id;
    } catch (err) { main.querySelector('#ferr').textContent = err.message; }
  });
}
const secForm = (x, k) => `<fieldset class="secf"><legend>Section ${k + 1}</legend><label>Name<input name="n" value="${esc(x.name)}"></label><label>Chords<textarea name="c" rows="3" placeholder="C | Am F | Dm7 G7 | C">${esc(x.chords)}</textarea></label><label>Melody (optional)<textarea name="m" rows="2" placeholder="E4:1=I G4:2=me">${esc(x.melody)}</textarea></label></fieldset>`;

// ---------- CONNECT ----------
function connect() {
  main.innerHTML = header('#/', 'Connect your piano') + `
  <div class="card"><h2>MIDI keyboard (most accurate)</h2><p>Plug your keyboard into the phone or laptop with a USB cable (phones need a USB OTG adapter), or pair it by Bluetooth MIDI, then tap Connect.</p>
    <button class="btn primary" id="midi">Connect MIDI keyboard</button><p id="midist" class="muted"></p>
    <label class="tog"><input type="checkbox" id="msound" ${store.settings.midiSound ? 'checked' : ''}> Play the app's piano sound for my MIDI keyboard (turn on if your keyboard has no speakers)</label></div>
  <div class="card"><h2>Microphone (any real piano)</h2><p>Put the phone or laptop near your piano in a quiet room. Single notes are heard best; chords work when every note is clear.</p>
    <button class="btn primary" id="mic">${micState.on ? 'Stop listening' : 'Start listening'}</button>
    <div class="meter"><i id="lvl"></i></div><p id="micst" class="muted">${esc(micState.error)}</p>
    <label>Sensitivity <input type="range" id="sens" min="0.5" max="2" step="0.1" value="${micState.sensitivity}"></label></div>
  <div class="card"><h2>Test: play anything</h2><p>Keys you play light up here. You can also tap these keys, or use your computer keyboard (A W S E D F T G Y H U J K).</p><div class="see-kbd" id="testkb"></div><p id="heard" class="big"></p>
    <label>Volume <input type="range" id="vol" min="0" max="1" step="0.05" value="${store.settings.volume ?? 0.6}"></label></div>`;
  const kb = createKeyboard(main.querySelector('#testkb'), 36, 95);
  const mst = () => { main.querySelector('#midist').textContent = midiState.error || (midiState.devices.length ? 'Connected: ' + midiState.devices.join(', ') : midiState.supported ? 'No keyboard found yet. Plug it in, then tap Connect again.' : 'This browser cannot use MIDI keyboards. On iPhone and iPad, use the microphone.'); };
  mst(); cleanup.push(onMidiChange(mst));
  main.querySelector('#midi').onclick = async () => { await connectMidi(); mst(); };
  main.querySelector('#msound').onchange = e => store.set('midiSound', e.target.checked);
  main.querySelector('#mic').onclick = async () => { audioCtx(); const on = !micState.on; const ok = await useMic(on); main.querySelector('#mic').textContent = micState.on ? 'Stop listening' : 'Start listening'; main.querySelector('#micst').textContent = ok ? (micState.on ? 'Listening… play a note.' : '') : micState.error; };
  main.querySelector('#sens').oninput = e => (micState.sensitivity = +e.target.value);
  main.querySelector('#vol').oninput = e => { setVolume(+e.target.value); store.set('volume', +e.target.value); };
  const heard = new Set();
  cleanup.push(onNote(({ type, midi }) => { kb.press(midi, type === 'on' ? 'down' : null); if (type === 'on') heard.add(midi); else heard.delete(midi); main.querySelector('#heard').textContent = [...heard].sort((a, b) => a - b).map(m => pretty(['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'][m % 12]) + (Math.floor(m / 12) - 1)).join('  '); }));
  const tick = setInterval(() => { const l = main.querySelector('#lvl'); if (l) l.style.width = micState.level * 100 + '%'; }, 60);
  cleanup.push(() => clearInterval(tick));
}

function notFound() { main.innerHTML = header('#/', 'Not found') + '<div class="card"><p>That page does not exist. <a href="#/">Go home</a>.</p></div>'; }

// ---------- router ----------
let routeAbort = new AbortController();
async function route() {
  cleanup.forEach(f => f()); cleanup = []; routeAbort.abort(); routeAbort = new AbortController();
  const p = (location.hash.replace(/^#\/?/, '') || '').split('/').map(decodeURIComponent);
  window.scrollTo(0, 0);
  document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === (p[0] || 'home')));
  try {
    if (!p[0]) await home();
    else if (p[0] === 's') await section(p[1]);
    else if (p[0] === 'c') await course(p[1]);
    else if (p[0] === 'l') await lesson(p[1], p[2], p[3]);
    else if (p[0] === 'songs') await allSongs();
    else if (p[0] === 'song') await song(p[1]);
    else if (p[0] === 'my' && p[1] === 'edit') editSong(p[2]);
    else if (p[0] === 'my') mySongs();
    else if (p[0] === 'connect') connect();
    else notFound();
  } catch (e) { console.error(e); main.innerHTML = header('#/', 'Something went wrong') + `<div class="card"><p>${esc(e.message)}</p></div>`; }
  main.focus({ preventScroll: true });
}
addEventListener('hashchange', route);
route();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
