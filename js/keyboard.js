// On-screen piano keyboard: touch/mouse playable, marks target / correct / wrong keys.
import { emit } from './input.js';
import { FLAT, SHARP } from './theory.js';

const BLACK = [1, 3, 6, 8, 10];
export const isBlack = m => BLACK.includes(m % 12);

/**
 * Creates a keyboard in `el` covering lo..hi (midi). Returns an API.
 * opts.flats: name black keys with flats; opts.playable: touching keys sends notes.
 */
export function createKeyboard(el, lo, hi, opts = {}) {
  el.classList.add('kbd'); el.innerHTML = '';
  const whites = []; for (let m = lo; m <= hi; m++) if (!isBlack(m)) whites.push(m);
  const W = 100 / whites.length;
  const keys = {}, geo = {};
  let wi = 0;
  for (let m = lo; m <= hi; m++) {
    const k = document.createElement('div');
    const black = isBlack(m);
    k.className = black ? 'key black' : 'key white';
    const left = black ? wi * W - W * 0.32 : wi * W;
    const width = black ? W * 0.64 : W;
    k.style.left = left + '%'; k.style.width = width + '%';
    k.dataset.midi = m;
    k.innerHTML = `<span class="fing"></span><span class="lab">${!black && m % 12 === 0 ? 'C' + (m / 12 - 1) : ''}</span>`;
    geo[m] = { left, width, black };
    keys[m] = k; el.appendChild(k);
    if (!black) wi++;
  }
  if (opts.playable !== false) {
    const active = new Map();
    el.addEventListener('pointerdown', e => {
      const k = e.target.closest('.key'); if (!k) return;
      e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
      const m = +k.dataset.midi; active.set(e.pointerId, m); emit('on', m, 0.8, 'screen');
    });
    const up = e => { const m = active.get(e.pointerId); if (m != null) { emit('off', m, 0, 'screen'); active.delete(e.pointerId); } };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }
  const names = opts.flats === false ? SHARP : FLAT;
  return {
    lo, hi, geo, el,
    /** marks: { midi: 'r' | 'l' } targets; labels: { midi: text } (note name or finger) */
    setTargets(marks = {}, labels = {}) {
      Object.entries(keys).forEach(([m, k]) => {
        k.classList.toggle('t-r', marks[m] === 'r'); k.classList.toggle('t-l', marks[m] === 'l');
        k.querySelector('.fing').textContent = labels[m] ?? (marks[m] ? names[m % 12].replace('b', '♭').replace('#', '♯') : '');
      });
    },
    press(m, state) { // state: 'down' | 'ok' | 'bad' | null
      const k = keys[m]; if (!k) return;
      k.classList.remove('down', 'ok', 'bad'); if (state) k.classList.add(state);
    },
    clearPress() { Object.values(keys).forEach(k => k.classList.remove('down', 'ok', 'bad')); },
  };
}
