// Progress, settings and the teacher's own songs, saved on this device (localStorage).
const KEY = 'gp-app-v1';
const blank = () => ({ progress: {}, last: null, settings: { key: 'C', midiSound: false, volume: 0.6, name: '' }, mySongs: [], streak: { day: '', count: 0 } });
let data;
try { data = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { data = blank(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage full or blocked */ } };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

export const store = {
  get settings() { return data.settings; },
  set(k, v) { data.settings[k] = v; save(); },
  lesson(id) { return data.progress[id] || null; },
  /** Record a finished lesson or exercise; keeps the best stars. */
  done(id, stars = 3) {
    const p = data.progress[id] || { stars: 0 };
    data.progress[id] = { stars: Math.max(p.stars, stars), at: Date.now() };
    const t = today();
    if (data.streak.day !== t) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      const yest = `${y.getFullYear()}-${y.getMonth() + 1}-${y.getDate()}`;
      data.streak = { day: t, count: data.streak.day === yest ? data.streak.count + 1 : 1 };
    }
    save();
  },
  get streak() { return data.streak.count; },
  setLast(v) { data.last = v; save(); },
  get last() { return data.last; },
  get mySongs() { return data.mySongs; },
  saveSong(s) { const i = data.mySongs.findIndex(x => x.id === s.id); if (i >= 0) data.mySongs[i] = s; else data.mySongs.push(s); save(); },
  deleteSong(id) { data.mySongs = data.mySongs.filter(s => s.id !== id); save(); },
};
