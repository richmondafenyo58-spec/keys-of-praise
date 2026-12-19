// Adds every song file in content/songs/ to its library section (by category), keeping existing order. Run after adding songs.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const SEC = { hymn: 'songs-hymns', christmas: 'songs-christmas', worship: 'songs-worship', african: 'songs-african', gospel: 'songs-gospel' };
const lib = (await import(pathToFileURL('content/library.js') + '?' + Date.now())).default;
let src = readFileSync('content/library.js', 'utf8'), added = 0;
for (const f of readdirSync('content/songs').filter(f => f.endsWith('.js')).sort()) {
  const s = (await import(pathToFileURL('content/songs/' + f))).default;
  const sec = lib.find(x => x.id === SEC[s.category]);
  if (!sec) { console.log('no section for', f, s.category); continue; }
  if (!sec.songs.includes(s.id)) { sec.songs.push(s.id); added++; }
}
for (const sec of lib.filter(x => x.songs)) {
  src = src.replace(new RegExp(`(id: '${sec.id}'[^\\n]*?songs: )\\[[^\\]]*\\]`), `$1${JSON.stringify(sec.songs).replace(/"/g, "'").replace(/,/g, ', ')}`);
}
writeFileSync('content/library.js', src);
console.log('added', added, lib.filter(x => x.songs).map(x => `${x.id}:${x.songs.length}`).join(' '));
