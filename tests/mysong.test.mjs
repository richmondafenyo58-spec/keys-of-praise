import assert from 'node:assert/strict';
import { chordToToken, buildSong } from '../js/mysong.js';
import { songEvents } from '../js/lesson.js';
import { resolve } from '../js/theory.js';
assert.equal(chordToToken('Am','C'),'6:m'); assert.equal(chordToToken('F/A','C'),'4/6'); assert.equal(chordToToken('Bbmaj7','F'),'4:maj7');
assert.equal(chordToToken('E7','C'),'3:7'); assert.equal(chordToToken('Db7','C'),'b2:7'); assert.equal(chordToToken('C#m7','A'),'3:m7');
assert.throws(()=>chordToToken('Hm','C'));
const s=buildSong({id:'my-1',title:'Test',key:'C',time:'4/4',sections:[{name:'Chorus',chords:'C | Am F | G7 | C',melody:'E4:2=Ho G4:2=ly | A4:4 | G4:2 F4:2 | E4:4'}]});
assert.equal(s.bars.length,4); assert.deepEqual(s.bars[1].chords,[['6:m',2],['4',2]]);
assert.deepEqual(s.bars[0].melody[0],['3',0,2,'Ho']);
// transpose: in key G the first chord is G, melody starts on B
assert.equal(resolve(s.bars[0].chords[0][0],'G').symbol,'G');
const ev=songEvents(s,'G',{part:'melody'}); assert.equal(ev[0].notes[0],59);
console.log('my-song tests passed');
