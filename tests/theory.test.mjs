import assert from 'node:assert/strict';
import * as T from '../js/theory.js';
const eq=(a,b,m)=>assert.deepEqual(a,b,m);
eq(T.scaleNotes('C','major'),['C','D','E','F','G','A','B']);
eq(T.scaleNotes('Gb','major'),['Gb','Ab','Bb','Cb','Db','Eb','F']);
eq(T.scaleNotes('F#','major'),['F#','G#','A#','B','C#','D#','E#']);
eq(T.scaleNotes('C','blues'),['C','Eb','F','Gb','G','Bb']);
eq(T.scaleNotes('A','minor-pentatonic'),['A','C','D','E','G']);
eq(T.scaleNotes('C','major-blues'),['C','D','Eb','E','G','A']);
eq(T.scaleNotes('C','arabian'),['C','D','E','F','Gb','Ab','Bb']);
eq(T.scaleNotes('C','double-harmonic'),['C','Db','E','F','G','Ab','B']);
eq(T.scaleNotes('D','dorian'),['D','E','F','G','A','B','C']);
eq(T.scaleNotes('C','altered'),['C','Db','D#','E','F#','G#','Bb']);
eq(T.scaleNotes('C','dim-hw'),['C','Db','D#','E','F#','G','A','Bb']);
// every 7-note scale uses each letter once
for (const [id,s] of Object.entries(T.SCALES)) if (s.degs.length===7 && id!=='altered') for (const k of T.KEYS){const n=T.scaleNotes(k.name,id).map(x=>x[0]);assert.equal(new Set(n).size,7,id+' '+k.name)}
// interval sets match formulas in every key
for (const [id] of Object.entries(T.SCALES)) for (const k of T.KEYS){const r=T.parseName(k.name).pc;const pcs=T.scaleNotes(k.name,id).map(n=>(T.parseName(n).pc-r+12)%12);eq(pcs,T.scaleSemis(id),id+k.name)}
// chords
eq(T.resolve('2:m7','C').symbol,'Dm7'); eq(T.resolve('5:7','Eb').symbol,'Bb7'); eq(T.resolve('4/5','Ab').symbol,'Db/Eb');
eq(T.resolve('b7','C').symbol,'Bb'); eq(T.resolve('#4:m7b5','C').symbol,'F#m7♭5'); eq(T.resolve('7:dim7','C').tones,['B','D','F','Ab']);
eq(T.resolve('5:7','C').number,'5⁷');
// drop2: Cmaj7 close C E G B (top B), 2nd from top G drops -> G C E B
const d2=T.voice('1:maj7','C','drop2');const pcs=d2.right.map(m=>m%12);
assert.equal(d2.right.length,4); eq(pcs,[7,0,4,11],'drop2 order '+d2.right);
// melody voicing keeps melody on top and in chord
for (const t of ['6:m9@1','4:maj7@3','2:m11@5']){const v=T.voice(t,'G','melody');assert.equal(Math.max(...v.all),v.melody,t)}
// recognition
eq(T.recognize([48,52,55,59]).symbol,'Cmaj7'); eq(T.recognize([50,53,57,60]).symbol,'Dm7'); eq(T.recognize([52,55,60]).symbol,'C/E');
assert.equal(T.pretty('Eb b3 F#'),'E♭ ♭3 F♯');
// scale-for-chord: safe scales contain the chord tones (C root)
for (const [q,v] of Object.entries(T.SCALE_FOR_CHORD)) for (const s of v.safe){const sc=new Set(T.scaleSemis(s));const ct=T.CHORDS[q].degs.map(d=>(T.parseDeg(d).semi+12)%12);assert.ok(ct.every(p=>sc.has(p)),`${s} over ${q||'maj'} missing chord tone`)}
console.log('theory tests passed');
