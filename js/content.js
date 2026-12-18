// Loads the library, courses and songs (plain ES modules in /content).
import library from '../content/library.js';
import { store } from './store.js';

export { library };
const cache = new Map();
async function load(path) {
  if (!cache.has(path)) cache.set(path, import(path).then(m => m.default).catch(() => null));
  return cache.get(path);
}
export const getCourse = id => load(`../content/courses/${id}.js`);
export async function getSong(id) {
  if (id.startsWith('my-')) return store.mySongs.find(s => s.id === id) || null;
  return load(`../content/songs/${id}.js`);
}
export const sectionOf = id => library.find(s => s.id === id);
export async function sectionItems(sec) {
  if (sec.songs) return (await Promise.all(sec.songs.map(getSong))).filter(Boolean);
  return (await Promise.all((sec.courses || []).map(getCourse))).filter(Boolean);
}
/** Find which course and section a lesson belongs to. */
export async function findCourseSection(courseId) {
  return library.find(s => (s.courses || []).includes(courseId)) || null;
}
