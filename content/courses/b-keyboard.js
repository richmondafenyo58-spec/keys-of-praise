export default {
  id: 'b-keyboard', level: 'beginner', title: 'The keyboard', blurb: 'Find every note, and learn sharps, flats, half steps and whole steps.',
  lessons: [
    { id: 'b-keyboard-1', title: 'Find any note', minutes: 6, goal: 'Find any white key by name, anywhere on the keyboard.',
      steps: [
        { type: 'read', title: 'Seven letters, again and again', body: 'The white keys use only seven letters: **C D E F G A B**. After B comes C again.\n\nLook at the black keys. They come in groups of **two** and groups of **three**.\n- **C** is the white key just left of the two black keys.\n- **F** is the white key just left of the three black keys.\n\nFrom C to the next C is called an **octave** (8 white keys).' },
        { type: 'see', title: 'The white keys in C', body: 'Choose the key of C with the key button. These are the white keys from C to B. The C nearest the middle of your keyboard is "middle C".', show: { notes: ['1', '2', '3', '4', '5', '6', '7'] } },
        { type: 'play', title: 'Play C to C', body: 'Right hand. Play every white key from C up to the next C. Say the names out loud.', hand: 'R', mode: 'wait', target: { notes: [['1', 0, 1], ['2', 0, 1], ['3', 0, 1], ['4', 0, 1], ['5', 0, 1], ['6', 0, 1], ['7', 0, 1], ['1', 1, 2]] } },
        { type: 'quiz', title: 'Quick check', question: 'Which white key sits just left of the group of THREE black keys?', options: ['C', 'F', 'G'], answer: 1, explain: 'F is left of the three black keys. C is left of the two black keys.' },
        { type: 'apply', title: 'Your first melody', body: 'In the key of C, Jesus Loves Me starts on G and E: "Je-sus loves me". Listen, then find the melody notes with one finger. The chords are shown above.', song: 'jesus-loves-me', from: 1, to: 2, chords: ['1', '1'] },
      ] },
    { id: 'b-keyboard-2', title: 'Sharps, flats, half steps and whole steps', minutes: 8, goal: 'Name the black keys and count half and whole steps.',
      steps: [
        { type: 'read', title: 'The black keys have two names', body: '**Sharp (♯)** means one key higher. **Flat (♭)** means one key lower.\n\nThe black key between C and D is **C♯** (C made higher) and also **D♭** (D made lower). Same key, two names.\n\nWatch out: E and F have no black key between them, and neither do B and C. So E♯ is the same key as F, and C♭ is the same key as B.' },
        { type: 'read', title: 'Half steps and whole steps', body: 'A **half step** is the very next key, black or white. C to C♯ is a half step. E to F is also a half step (no black key between).\n\nA **whole step** is two half steps: skip one key. C to D is a whole step. E to F♯ is a whole step.\n\nEvery scale and chord in this app is built from half and whole steps.' },
        { type: 'see', title: 'A half step and a whole step', body: 'Note 3 to note 4 is a half step. Note 1 to note 2 is a whole step.', show: { compare: [{ label: 'Half step (3 to 4)', notes: ['3', '4'] }, { label: 'Whole step (1 to 2)', notes: ['1', '2'] }] } },
        { type: 'play', title: 'Walk in half steps', body: 'Play every key, black and white, from note 1 up to note 5.', hand: 'R', mode: 'wait', target: { notes: [['1', 0, 1], ['b2', 0, 1], ['2', 0, 1], ['b3', 0, 1], ['3', 0, 1], ['4', 0, 1], ['#4', 0, 1], ['5', 0, 2]] } },
        { type: 'quiz', title: 'Quick check', question: 'E to F is a…', options: ['Half step', 'Whole step', 'Octave'], answer: 0, explain: 'There is no black key between E and F, so they are a half step apart.' },
        { type: 'apply', title: 'Half steps in a carol', body: 'Jingle Bells bars 5 and 6 go from note 4 down to note 3: a half step. Find it as you play along.', song: 'jingle-bells', from: 5, to: 6, chords: ['4', [['4', 1], ['1', 3]]] },
      ] },
  ],
};
