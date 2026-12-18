// Hands-on player: falling notes above a keyboard. "Wait for me" mode waits for the right notes;
// "Play in time" mode scrolls with a beat and scores timing. Works with MIDI, microphone and touch.
import { createKeyboard } from './keyboard.js';
import { onNote, held } from './input.js';
import { micState, micHas } from './mic.js';
import { playNote, playChord, click, audioCtx } from './audio.js';
import { steps as toSteps, rangeFor, stars } from './lesson.js';

const COLORS = { R: '#3b82f6', L: '#22a06b' };

/**
 * opts: { events, practice: 'R'|'L'|'both', mode: 'wait'|'tempo', tempo, title, onDone(result), lyrics: true }
 */
export function createPlayer(root, opts) {
  let { events, practice = 'both', mode = 'wait', tempo = 70 } = opts;
  root.innerHTML = `
  <div class="pl">
    <div class="pl-bar">
      <button class="btn primary" data-a="start">Start</button>
      <button class="btn" data-a="listen">Listen first</button>
      <label class="seg"><select data-a="mode"><option value="wait">Wait for me</option><option value="tempo">Play in time</option></select></label>
      <label class="seg"><select data-a="hand"><option value="both">Both hands</option><option value="R">Right hand</option><option value="L">Left hand</option></select></label>
      <label class="tempo">Speed <input type="range" min="30" max="160" step="5" data-a="tempo"><span></span></label>
    </div>
    <div class="pl-now"><span class="pl-chord"></span><span class="pl-lyric"></span><span class="pl-msg"></span></div>
    <div class="pl-stage"><canvas class="pl-fall"></canvas></div>
    <div class="pl-kbd"></div>
    <div class="pl-result" hidden></div>
  </div>`;
  const $ = s => root.querySelector(s);
  const canvas = $('.pl-fall'), g = canvas.getContext('2d');
  $('[data-a=mode]').value = mode; $('[data-a=hand]').value = practice;
  const tempoIn = $('[data-a=tempo]'); tempoIn.value = tempo; $('.tempo span').textContent = tempo;
  const handSel = $('[data-a=hand]');
  if (!events.some(e => e.hand === 'L')) { handSel.value = 'R'; practice = 'R'; handSel.disabled = true; }
  if (!events.some(e => e.hand === 'R')) { handSel.value = 'L'; practice = 'L'; handSel.disabled = true; }

  const [lo, hi] = rangeFor(events);
  const kb = createKeyboard($('.pl-kbd'), lo, hi);
  let running = false, demo = false, raf = 0, timers = [];
  let st = [], idx = 0, viewT = 0, t0 = 0, wrong = 0, hitsOk = 0, firstTry = 0, stepWrong = false, stepStart = 0;
  let pendingTempo = []; // for tempo mode: { e, time, notes:Set, hit }

  const mine = e => practice === 'both' || e.hand === practice;
  const msg = (t, cls = '') => { const m = $('.pl-msg'); m.textContent = t; m.className = 'pl-msg ' + cls; };

  function showStep() {
    const s = st[idx];
    if (!s) return;
    const marks = {}, labels = {};
    s.events.filter(mine).forEach(e => e.notes.forEach(n => { marks[n] = e.hand === 'L' ? 'l' : 'r'; }));
    kb.setTargets(marks, labels);
    const ch = s.events.find(e => e.label)?.label || '';
    const ly = s.events.find(e => e.lyric)?.lyric || '';
    $('.pl-chord').textContent = ch; $('.pl-lyric').textContent = ly;
  }

  function autoOtherHand(s) { // the app plays the hand you are not practising
    s.events.filter(e => !mine(e)).forEach(e => playChord(e.notes, { dur: e.dur * 60 / tempo, vel: 0.5 }));
  }

  // ---------- wait mode ----------
  function startWait() {
    st = toSteps(events).filter(s => s.events.some(mine));
    // steps for other hand only are auto-played when we pass them
    const all = toSteps(events);
    st = all.filter(s => s.events.some(mine)).map(s => ({ ...s, others: all.filter(o => o.t >= s.t && o.t < s.t + 0.001 && !o.events.some(mine)) }));
    idx = 0; wrong = 0; firstTry = 0; stepWrong = false; stepStart = performance.now();
    showStep(); autoOtherHand(st[0]);
    msg('Play the coloured keys', '');
  }
  function targetNotes() { return st[idx] ? st[idx].events.filter(mine).flatMap(e => e.notes) : []; }
  function checkWait(fromMic = false) {
    const tn = targetNotes(); if (!tn.length) return;
    const ok = fromMic ? micHas([...new Set(tn.map(n => n % 12))]) && micState.lastOnset > stepStart
      : tn.every(n => held.has(n));
    if (ok) {
      tn.forEach(n => kb.press(n, 'ok'));
      if (!stepWrong) firstTry++;
      setTimeout(() => kb.clearPress(), 180);
      idx++; stepWrong = false; stepStart = performance.now();
      if (idx >= st.length) return finish();
      showStep(); autoOtherHand(st[idx]);
      msg(['Good!', 'Nice!', 'Yes!', 'Great!'][idx % 4], 'good');
    }
  }

  // ---------- tempo mode ----------
  function startTempo() {
    const spb = 60 / tempo; const lead = 4 * spb;
    const ac = audioCtx(); t0 = ac.currentTime + lead;
    for (let i = 0; i < 4; i++) click(i === 0, i * spb);
    const minT = Math.min(0, ...events.map(e => e.t));
    pendingTempo = events.filter(mine).map(e => ({ e, time: t0 + (e.t - minT) * spb, notes: new Set(e.notes), hit: new Set() }));
    events.filter(e => !mine(e)).forEach(e => playChord(e.notes, { when: lead + (e.t - minT) * spb, dur: e.dur * spb, vel: 0.5 }));
    const lastT = Math.max(...events.map(e => e.t + e.dur)) - minT;
    timers.push(setTimeout(finish, (lead + lastT * spb + 0.8) * 1000));
    wrong = 0; kb.setTargets({});
    msg('Get ready… 4 beats', '');
  }
  function tempoNoteOn(m) {
    const now = audioCtx().currentTime, win = Math.max(0.18, 0.35 * 60 / tempo);
    const p = pendingTempo.find(p => p.notes.has(m) && !p.hit.has(m) && Math.abs(p.time - now) <= win);
    if (p) { p.hit.add(m); kb.press(m, 'ok'); return true; }
    return false;
  }

  function finish() {
    running = false; cancelAnimationFrame(raf); timers.forEach(clearTimeout); timers = [];
    kb.setTargets({}); kb.clearPress();
    let score;
    if (mode === 'wait') score = st.length ? firstTry / st.length : 0;
    else { const tot = pendingTempo.reduce((a, p) => a + p.notes.size, 0); const hit = pendingTempo.reduce((a, p) => a + p.hit.size, 0); score = tot ? Math.max(0, (hit - wrong * 0.25) / tot) : 0; }
    const s = stars(score);
    const r = $('.pl-result');
    r.hidden = false;
    r.innerHTML = `<div class="stars">${'★'.repeat(s)}${'☆'.repeat(3 - s)}</div><b>${Math.round(score * 100)}%</b>
      <p>${s === 3 ? 'Excellent! You can move on.' : s === 2 ? 'Good. One more time for 3 stars?' : s === 1 ? 'Getting there. Try "Wait for me" mode or a slower speed.' : 'Keep practising slowly. Try one hand first.'}</p>
      <button class="btn primary" data-a="again">Try again</button>`;
    $('.pl-bar [data-a=start]').textContent = 'Start';
    opts.onDone?.({ score, stars: s, mode, practice });
  }

  // ---------- drawing ----------
  function resize() { const r = canvas.getBoundingClientRect(); canvas.width = r.width * devicePixelRatio; canvas.height = r.height * devicePixelRatio; }
  function draw() {
    const W = canvas.width, H = canvas.height, dpr = devicePixelRatio; g.clearRect(0, 0, W, H);
    const ppb = 70 * dpr; // pixels per beat
    let now;
    if (mode === 'tempo' && running) { const minT = Math.min(0, ...events.map(e => e.t)); now = (audioCtx().currentTime - t0) * tempo / 60 + minT; }
    else { const target = st[idx]?.t ?? (st[st.length - 1]?.t || 0); viewT += (target - viewT) * 0.2; now = viewT; }
    // beat lines
    g.strokeStyle = 'rgba(128,128,128,.18)'; g.lineWidth = 1;
    for (let b = Math.ceil(now); b < now + H / ppb; b++) { const y = H - (b - now) * ppb; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    events.forEach(e => {
      const y1 = H - (e.t - now) * ppb, y0 = y1 - e.dur * ppb + 3 * dpr;
      if (y1 < -10 || y0 > H) return;
      e.notes.forEach(n => {
        const k = kb.geo[n]; if (!k) return;
        const x = k.left / 100 * W + 1, w = k.width / 100 * W - 2;
        g.globalAlpha = mine(e) ? 1 : 0.28;
        g.fillStyle = COLORS[e.hand] || COLORS.R;
        roundRect(x, y0, w, Math.max(6, y1 - y0), 5 * dpr); g.fill();
      });
      g.globalAlpha = 1;
      if (e.label && mine(e) && y1 > 14 * dpr) { g.fillStyle = getComputedStyle(root).color; g.font = `${600} ${13 * dpr}px Inter, system-ui, sans-serif`; g.fillText(e.label, 6 * dpr, y1 - 4 * dpr); }
    });
    if (running) raf = requestAnimationFrame(draw);
    if (running && mode === 'wait' && micState.on) checkWait(true);
    if (running && mode === 'tempo') { // show upcoming targets on keys
      const tnow = audioCtx().currentTime; const marks = {};
      pendingTempo.filter(p => p.time - tnow < 0.5 && p.time - tnow > -0.3).forEach(p => p.notes.forEach(n => { marks[n] = p.e.hand === 'L' ? 'l' : 'r'; }));
      kb.setTargets(marks);
      const cur = pendingTempo.filter(p => p.time <= tnow + 0.05).pop();
      if (cur) { $('.pl-lyric').textContent = cur.e.lyric || $('.pl-lyric').textContent; const lab = events.filter(e => e.label && e.t <= cur.e.t).pop(); if (lab) $('.pl-chord').textContent = lab.label; }
    }
  }
  function roundRect(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

  function start() {
    stopAll(); $('.pl-result').hidden = true; running = true; resize();
    $('.pl-bar [data-a=start]').textContent = 'Stop';
    if (mode === 'wait') startWait(); else startTempo();
    viewT = st[0]?.t ?? 0; raf = requestAnimationFrame(draw);
  }
  function stopAll() { running = false; demo = false; cancelAnimationFrame(raf); timers.forEach(clearTimeout); timers = []; kb.clearPress(); }
  function listen() {
    stopAll(); resize(); running = true; const spb = 60 / tempo;
    const minT = Math.min(0, ...events.map(e => e.t)); const ac = audioCtx(); t0 = ac.currentTime + 0.3;
    const prevMode = mode; mode = 'tempo'; pendingTempo = [];
    events.forEach(e => playChord(e.notes, { when: 0.3 + (e.t - minT) * spb, dur: e.dur * spb, vel: e.hand === 'L' ? 0.55 : 0.8 }));
    events.forEach(e => timers.push(setTimeout(() => {
      const marks = {}; e.notes.forEach(n => { marks[n] = e.hand === 'L' ? 'l' : 'r'; }); kb.setTargets(marks);
      if (e.label) $('.pl-chord').textContent = e.label; if (e.lyric) $('.pl-lyric').textContent = e.lyric;
    }, (0.3 + (e.t - minT) * spb) * 1000)));
    const end = Math.max(...events.map(e => e.t + e.dur)) - minT;
    timers.push(setTimeout(() => { stopAll(); mode = prevMode; kb.setTargets({}); }, (0.5 + end * spb) * 1000));
    raf = requestAnimationFrame(draw);
  }

  const off = onNote(({ type, midi, source }) => {
    if (type === 'on') {
      if (!running || demo) { kb.press(midi, 'down'); return; }
      if (mode === 'wait') {
        const tn = targetNotes();
        if (tn.includes(midi) || (source === 'mic' && tn.some(n => n % 12 === midi % 12))) { kb.press(midi, 'down'); checkWait(source === 'mic'); }
        else if (source !== 'mic') { kb.press(midi, 'bad'); wrong++; stepWrong = true; msg('Not that one. Look for the coloured key.', 'bad'); }
      } else {
        if (!tempoNoteOn(midi) && source !== 'mic') { kb.press(midi, 'bad'); wrong++; }
      }
    } else if (type === 'off') { if (!running || mode !== 'wait') kb.press(midi, null); else if (!targetNotes().includes(midi)) kb.press(midi, null); }
  });

  root.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'start') { if (running) { stopAll(); $('.pl-bar [data-a=start]').textContent = 'Start'; kb.setTargets({}); } else start(); }
    if (a === 'listen') listen();
    if (a === 'again') start();
  });
  root.addEventListener('change', e => {
    const a = e.target.dataset.a;
    if (a === 'mode') { mode = e.target.value; stopAll(); }
    if (a === 'hand') { practice = e.target.value; stopAll(); }
  });
  tempoIn.addEventListener('input', () => { tempo = +tempoIn.value; $('.tempo span').textContent = tempo; });
  const ro = new ResizeObserver(() => { resize(); if (!running) draw(); }); ro.observe(canvas);
  resize(); st = toSteps(events); idx = 0; draw();
  // preview the first notes
  const first = toSteps(events)[0]; if (first) { const marks = {}; first.events.forEach(e => e.notes.forEach(n => { marks[n] = e.hand === 'L' ? 'l' : 'r'; })); kb.setTargets(marks); }

  return { destroy() { stopAll(); off(); ro.disconnect(); }, setEvents(ev) { stopAll(); events = ev; } };
}
