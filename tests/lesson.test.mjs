import assert from 'node:assert/strict';
import * as L from '../js/lesson.js';
import song from '../content/songs/amazing-grace.js';
assert.equal(L.tonic('C'),60); assert.equal(L.tonic('G'),55); assert.equal(L.tonic('Ab'),56);
const ev=L.targetEvents({scale:'major',octaves:1,direction:'up'},'D','R');
assert.deepEqual(ev.map(e=>e.notes[0]),[62,64,66,67,69,71,73,74]);
const ch=L.targetEvents({chords:['1','4','5'],beats:2},'C','both');
assert.equal(ch.length,6);
const se=L.songEvents(song,'G',{part:'both',from:1,to:2});
assert.equal(se[0].t,-1); assert.equal(se[0].notes[0],50); // pickup D3 (5 below G3)
// melody on beat 0 bar 1 is G3 (55), chord G with bass
const b1=se.filter(e=>e.t===0); assert.ok(b1.some(e=>e.hand==='R'&&e.notes[0]===55)); assert.ok(b1.some(e=>e.hand==='L'));
// transposing keeps intervals
const inC=L.songEvents(song,'C',{part:'melody'}).map(e=>e.notes[0]); const inD=L.songEvents(song,'D',{part:'melody'}).map(e=>e.notes[0]);
assert.deepEqual(inD.map(m=>m-2),inC);
// gospel level parses
const g=L.songEvents(song,'A',{part:'chords',level:'gospel'}); assert.ok(g.length>=16);
const st=L.steps(se); assert.ok(st.length>3);
assert.deepEqual(L.rangeFor(se),[36,71]);
console.log('lesson tests passed');
