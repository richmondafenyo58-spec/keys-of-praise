# Content format

All lessons and songs are plain ES modules in `content/`. No build step. The app renders them, makes every example playable, and transposes everything to the key the learner picks. Run `node tools/validate.mjs` after every change: it checks every chord token, scale id, note and step.

Write for a church pianist who is not a theory reader: short sentences, plain words, explain each term the first time, always show it on the keyboard, always end with how to use it in a real song on Sunday.

## Chord tokens (key-relative)

`"<degree>[:<quality>][/<bass degree>][@<melody degree>]"` — see `js/theory.js`.

- degree: `1`..`7` with optional `b`/`#` (`b7`, `#4`). Absolute roots also work (`"C:maj7"`), but prefer degrees so the lesson works in every key.
- quality: a key of `CHORDS` in `js/theory.js`: `''` (major), `m`, `dim`, `aug`, `sus2`, `sus4`, `5`, `6`, `m6`, `69`, `add9`, `madd9`, `maj7`, `7`, `m7`, `mmaj7`, `m7b5`, `dim7`, `7sus4`, `maj9`, `9`, `m9`, `9sus4`, `m11`, `11`, `maj7#11`, `13`, `maj13`, `m13`, `7b9`, `7#9`, `7#11`, `7b13`, `7#5`, `7alt`, `13b9`.
- examples: `"1"`, `"6:m7"`, `"5:7"`, `"4/5"`, `"b2:7"`, `"2:m7/5"`, `"1:maj7@3"` (melody note 3 on top).

Scale ids: keys of `SCALES` in `js/theory.js` (major, natural-minor, harmonic-minor, melodic-minor, major-pentatonic, minor-pentatonic, blues, major-blues, gospel-mixed, the 7 modes, whole-tone, dim-hw, dim-wh, chromatic, bebop-dominant, bebop-major, lydian-dominant, altered, phrygian-dominant, harmonic-major, arabian, double-harmonic, hungarian-minor).

Voicing styles: `close`, `drop2`, `drop3`, `drop24`, `shell`, `rootless-a`, `rootless-b`, `spread`, `gospel`, `melody`.

Melody notes (key-relative): `[degree, octave, beats, lyric?]`, e.g. `['5', -1, 1, 'We']`. Octave 0 is the octave starting on the key's tonic; -1 is below. Use `['r', 0, 1]` for a rest. Degrees may be altered (`'b3'`, `'#4'`).

## Library sections

`content/library.js` lists the sections shown in the app's Library, each with its course ids in order:

```js
export default [
  { id: 'beginner', title: 'Beginner', blurb: '…', courses: ['b-keyboard', 'b-scales', …] },
  …
];
```

Sections: `beginner`, `intermediate`, `advanced`, `pro`, `scales`, `chords-voicings`, `reharm` (key-by-key reharmonization), `songs-hymns`, `songs-christmas`, `songs-worship`, `songs-african`, `practice`.

## Course file: `content/courses/<id>.js`

```js
export default {
  id: 'i-drop2', level: 'intermediate', title: 'Drop 2 voicings', blurb: 'One sentence.',
  lessons: [ { id: 'i-drop2-1', title: '…', minutes: 8, goal: 'One sentence: what you can do after this lesson.', steps: [ … ] } ],
};
```

### Steps

Every step has `type` and `title`. `body` is short text: paragraphs separated by blank lines, `**bold**`, lines starting with `- ` become bullets.

- `{ type: 'read', title, body }` — explanation.
- `{ type: 'see', title, body, show }` — explanation plus an interactive keyboard picture. `show` is one of:
  - `{ chord: '2:m7', voicing: 'drop2' }`
  - `{ scale: 'blues', root: '1', octaves: 1 }`
  - `{ progression: ['2:m7', '5:7', '1:maj7'], voicing: 'drop2', beats: 2 }`
  - `{ notes: ['1', '3', '5'] }` (degrees highlighted)
  - `{ compare: [ { label: 'Close', chord: '1:maj7', voicing: 'close' }, { label: 'Drop 2', chord: '1:maj7', voicing: 'drop2' } ] }`
- `{ type: 'play', title, body, hand: 'R'|'L'|'both', mode: 'wait'|'tempo', tempo: 70, target, pass: 0.8 }` — hands-on exercise, scored. The learner plays on a MIDI keyboard, a real piano (microphone) or the on-screen keys. `target` is one of:
  - `{ scale: 'major', root: '1', octaves: 1, direction: 'updown' }`
  - `{ chords: ['1', '4', '5', '1'], voicing: 'close', beats: 2 }` (each chord must be played together)
  - `{ notes: [['1',0,1], ['3',0,1], ['5',0,2]] }` (melody-note format)
  - `{ song: 'amazing-grace', part: 'melody'|'chords'|'both', from: 1, to: 8 }` (bars)
- `{ type: 'quiz', title, question, show?, options: ['…'], answer: 0, explain }` — `options` may contain chord tokens written as `{chord:'2:m7'}` so they display in the current key.
- `{ type: 'apply', title, body, song: 'amazing-grace', from: 1, to: 8, chords: [ … ] }` — "use it in a song": shows the song bars with the new chords (one token per bar, or `[token, beats]` pairs) over the song's melody, playable and in the current key. THIS IS THE MOST IMPORTANT STEP TYPE: every technique lesson ends with at least one `apply` step in a real song.

## Song file: `content/songs/<id>.js`

```js
export default {
  id: 'amazing-grace', title: 'Amazing Grace', category: 'hymn' | 'christmas' | 'worship' | 'african' | 'gospel',
  rights: 'public-domain' | 'chords-only',
  credit: 'Traditional hymn (John Newton, 1779)',
  key: 'G', time: '3/4', bpm: 72,
  pickup: [['5', -1, 1, 'A-']],             // optional
  bars: [ { chords: [['1', 3]], melody: [['1',0,2,'maz-'],['3',0,0.5],['1',0,0.5,'ing']] }, … ],
  sections: [ { name: 'Verse', from: 1, to: 16 } ],
  levels: { easy: [...chord tokens per bar], gospel: [...] },   // optional alternate chord sets per bar
  tips: ['…'],
};
```

`rights: 'chords-only'` songs (modern copyrighted worship songs) contain NO melody and NO lyrics: only `title`, `credit` (writer), `time`, a `progression` per section (`sections: [{ name: 'Chorus', chords: ['1','5','6:m','4'], bars: 4 }]`) and teaching notes. Never put copyrighted lyrics or melodies in the app. Public-domain hymns, carols and traditional songs may have full melody and lyrics.
