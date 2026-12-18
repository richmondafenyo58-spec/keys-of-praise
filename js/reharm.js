// Reharmonization options (from the key-by-key course), key-relative so they work in every key.
// MEL: melody note degree -> chords that can go under it. CH: chord degree -> what else to play.
// Text may contain {c:TOKEN} (chord name in the key) and {n:DEG} (note name in the key).
import { resolve, spellSimple } from './theory.js';

/* PART 1: melody note -> chords. [token, role of melody note, feeling or why] */
export const MEL={
'1':{key:[['1','root','strong, home'],['4','5th','lifting'],['6:m','3rd','soft, tender']],
 rich:[['1:add9','root','open, worship sound'],['2:m7','7th','smooth'],['6:m7','3rd','warm'],['4:maj9','5th','dreamy lift'],['5:7sus4','4th (sus)','waiting to land on {c:1}'],['2:m9','7th','smooth gospel']],
 special:[['1:7','root','{c:1} played as {c:1:7}: pulls to {c:4}'],['2:7','7th','{n:2} played as major ({c:2:7}) instead of {c:2:m}: pulls to {c:5}'],['4:m6','5th','{c:4} played as minor: the tearful "Amen" sound'],['b6:maj7','3rd','borrowed from minor: big and cinematic'],['b7:add9','9th','borrowed from minor: bright lift'],['b2:maj7','7th','slides down into {c:1}'],['#4:m7b5','♭5','passing chord into {c:1/5}']],
 avoid:['5','3:m']},
'2':{key:[['5','5th','pulling'],['2:m','root','gentle'],['7:dim','3rd','tense, passing']],
 rich:[['1:add9','9th','the worship "pad" sound'],['5:7','5th','strong pull home'],['3:m7','7th','soft'],['4:6','6th','sweet, old gospel'],['2:m7','root','smooth']],
 special:[['2:7','root','{n:2} played as major ({c:2:7}) instead of {c:2:m}: pulls to {c:5}'],['3:7','7th','{n:3} played as major ({c:3:7}) instead of {c:3:m}: pulls to {c:6:m}'],['b7','3rd','borrowed from minor: praise lift'],['5:m7','5th','{c:5} played as minor: leads to {c:1:7}, then {c:4}'],['b3:maj7','7th','borrowed: dreamy'],['4:m6','6th','{c:4} played as minor: the "Amen" sound']],
 avoid:['6:7','b2:maj7']},
'3':{key:[['1','3rd','sweet, home'],['3:m','root','gentle'],['6:m','5th','tender']],
 rich:[['1:maj7','3rd','soft and modern'],['4:maj7','7th','dreamy'],['2:m9','9th','smooth gospel'],['5:13','13th','rich pull home'],['6:m7','5th','warm'],['3:m7','root','calm']],
 special:[['1:7','3rd','{c:1} played as {c:1:7}: pulls to {c:4}'],['3:7','root','{n:3} played as major ({c:3:7}) instead of {c:3:m}: pulls to {c:6:m}'],['6:7','5th','{n:6} played as major ({c:6:7}) instead of {c:6:m}: pulls to {c:2:m}'],['2:9','9th','{n:2} played as major ({c:2:9}) instead of {c:2:m}: pulls to {c:5}'],['#1:dim7','3rd','passing chord from {c:1} to {c:2:m}']],
 avoid:['b6','b3']},
'4':{key:[['4','root','lifting'],['2:m','3rd','gentle'],['7:dim','♭5','tense']],
 rich:[['5:7','7th','strong pull home'],['2:m7','3rd','smooth'],['4:maj7','root','dreamy'],['1:sus4','4th (sus)','waiting to land on {c:1}'],['5:9sus4','7th','the soft gospel 5, same as {c:4/5}']],
 special:[['b7','5th','borrowed from minor: praise lift'],['4:m6','root','{c:4} played as minor: the "Amen" sound'],['b2:7','3rd','tritone slide: replaces {c:5:7} and slides into {c:1}'],['b2:maj7','3rd','gospel slide chord into {c:1}'],['5:m7','7th','{c:5} played as minor: leads to {c:1:7}, then {c:4}']],
 avoid:['1','2:7']},
'5':{key:[['1','5th','open, home'],['3:m','3rd','gentle'],['5','root','strong']],
 rich:[['6:m7','7th','warm, soulful'],['4:add9','9th','worship lift'],['2:m11','11th','gospel colour'],['1:add9','5th','open'],['3:m7','3rd','soft'],['5:7','root','pull']],
 special:[['1:7','5th','{c:1} played as {c:1:7}: pulls to {c:4}'],['6:7','7th','{n:6} played as major ({c:6:7}) instead of {c:6:m}: pulls to {c:2:m}'],['b3','3rd','borrowed from minor: bold, gospel-rock'],['b6:maj7','7th','borrowed: big, cinematic'],['b3:maj7','3rd','borrowed: dreamy'],['#1:dim7','♭5','passing chord into {c:2:m}']],
 avoid:['3:7','#4:m7b5']},
'6':{key:[['6:m','root','tender'],['4','3rd','lifting'],['2:m','5th','gentle']],
 rich:[['1:6','6th','sweet, old gospel'],['5:9','9th','pull with colour'],['4:maj7','3rd','dreamy'],['2:m7','5th','smooth'],['7:m7b5','7th','tense, leads to {c:3:7}'],['6:m7','root','warm']],
 special:[['6:7','root','{n:6} played as major ({c:6:7}) instead of {c:6:m}: pulls to {c:2:m}'],['2:7','5th','{n:2} played as major ({c:2:7}) instead of {c:2:m}: pulls to {c:5}'],['7:7','7th','{n:7} played as major ({c:7:7}): pulls to {c:3:m}'],['#4:m7b5','3rd','passing chord into {c:1/5}']],
 avoid:['b6','4:m']},
'7':{key:[['5','3rd','pulling'],['3:m','5th','gentle'],['7:dim','root','tense']],
 rich:[['1:maj7','7th','dreamy, modern'],['6:m9','9th','soulful'],['5:7','3rd','strong pull'],['3:m7','5th','soft']],
 special:[['3:7','5th','{n:3} played as major ({c:3:7}) instead of {c:3:m}: pulls to {c:6:m}'],['7:7','root','{n:7} played as major ({c:7:7}): pulls to {c:3:m}'],['b2:7','7th','tritone slide: replaces {c:5:7} and slides into {c:1}'],['#5:dim7','3rd','passing chord into {c:6:m}']],
 avoid:['1:7','4','b7']}};

/* PART 2: chord -> options */
export const CH={
'1':{name:'1',rich:['1','1:add9','1:maj7','1:6','1:maj9','1:69','1/3','1/5'],
 swap:[['6:m7','shares 2 notes with {c:1}; softer'],['3:m7','shares 2 notes with {c:1}; gentler']],
 special:[['1:7','{c:1} played as {c:1:7}: now it pulls to {c:4}'],['1:7sus4','the same pull, with a "waiting" sound']],
 into:[['5:7','1'],['2:m7','5:7','1'],['b2:7','1:maj9'],['4','4:m6','1'],['b6','b7','1'],['4/5','1:add9']]},
'2':{name:'2:m',rich:['2:m','2:m7','2:m9','2:m11'],
 swap:[['4','shares 2 notes with {c:2:m}'],['4:maj7','shares 3 notes; dreamier']],
 special:[['2','{n:2} played as MAJOR: pulls to {c:5}'],['2:7','a stronger pull to {c:5}'],['2:9','a richer pull to {c:5}'],['2:7sus4','the "waiting" version'],['2:m7b5','minor-key version: leads to {c:5:7}']],
 into:[['6:7','2:m7'],['b3:7','2:m7'],['#1:dim7','2:m7'],['3:m7','6:7','2:m7']]},
'3':{name:'3:m',rich:['3:m','3:m7','1/3'],
 swap:[['1','shares 2 notes with {c:3:m}; the home sound'],['5','shares 2 notes with {c:3:m}; the pull sound']],
 special:[['3','{n:3} played as MAJOR: pulls to {c:6:m}'],['3:7','a stronger pull to {c:6:m}, very common in gospel'],['3:7b9','a dramatic pull to {c:6:m}'],['3:7sus4','the "waiting" version']],
 into:[['7:7','3:m7'],['#2:dim7','3:m7'],['#4:m7b5','7:7','3:m7']]},
'4':{name:'4',rich:['4','4:add9','4:maj7','4:maj9','4:6','4/1'],
 swap:[['2:m7','shares 3 notes with {c:4}'],['6:m','shares 2 notes; sadder']],
 special:[['4:m','{n:4} played as MINOR (borrowed): tearful'],['4:m6','the "Amen" chord: play it, then {c:1}'],['4:7','{c:4} played as {c:4:7}: bluesy, pulls to {c:b7}']],
 into:[['1:7','4'],['1/3','4'],['5:m7','1:7','4:maj7'],['b5:7','4']]},
'5':{name:'5',rich:['5','5:7','5:9','5:13','5:sus4','5:7sus4','4/5','2:m7/5'],
 swap:[['7:m7b5','shares 3 notes with {c:5:7}'],['3:m','shares 2 notes; softer']],
 special:[['5:m7','{n:5} played as MINOR: then go {c:1:7} to {c:4}'],['b2:7','tritone slide: replaces {c:5:7}, slides into {c:1}'],['5:7b9','a dramatic pull'],['5:7#5','rising tension']],
 into:[['2:7','5'],['b6:7','5'],['2:m7','5:7'],['#4:dim7','5'],['6:m7','2:m7','5:7']]},
'6':{name:'6:m',rich:['6:m','6:m7','6:m9','6:m11'],
 swap:[['1','shares 2 notes with {c:6:m}; brighter'],['4:maj7','shares 3 notes; dreamier']],
 special:[['6','{n:6} played as MAJOR: pulls to {c:2:m}'],['6:7','a stronger pull to {c:2:m}, very common'],['6:7b9','a dramatic pull to {c:2:m}'],['6:7sus4','the "waiting" version']],
 into:[['3:7','6:m7'],['b7:7','6:m7'],['#5:dim7','6:m7'],['7:m7b5','3:7','6:m7']]},
'7':{name:'7:dim',rich:['7:dim','7:m7b5'],
 swap:[['5:7','{c:7:dim} works like {c:5:7}, so play {c:5:7}'],['5/7','{c:5} with {n:7} in the bass: same bass, fuller sound']],
 special:[['7','{n:7} played as MAJOR: pulls to {c:3:m}'],['7:7','a stronger pull to {c:3:m}'],['b7','borrowed {c:b7}: a lift, then go to {c:1}']],
 into:[['4','7:m7b5','3:7','6:m'],['#4:m7b5','7:7','3:m7']]}};


/** Fill {c:..} and {n:..} placeholders for a key. */
export const fillText = (s, key) => s.replace(/\{c:([^}]+)\}/g, (_, t) => resolve(t, key).symbol).replace(/\{n:([^}]+)\}/g, (_, d) => spellSimple(key, d));
