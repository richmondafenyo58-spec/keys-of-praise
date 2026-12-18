export default {
  id: 'i-voicing-basics', level: 'intermediate', title: 'Voicings: close, open and two-handed', blurb: 'How to spread a chord across both hands so it sounds full, not muddy.',
  lessons: [
    { id: 'i-voicing-basics-1', title: 'Close vs open, and the left hand', minutes: 12, goal: 'Choose a full, clear voicing for any chord.',
      steps: [
        { type: 'read', title: 'What a voicing is', body: 'A **voicing** is how you arrange a chord\'s notes on the keyboard.\n- **Close**: all notes within one octave, in one hand. Easy, but can sound thin.\n- **Open / spread**: notes spread over both hands. Full and rich.\n\nThree rules for a clear sound:\n- Below the C under middle C, use only roots, 5ths and octaves. 3rds down there sound muddy.\n- Put the 3rd and 7th (the notes that say major, minor or dominant) in the middle.\n- Put colour notes (9, 13) or the melody on top.' },
        { type: 'see', title: 'Same chord, three voicings', body: '1maj7 close, spread, and in gospel style (octave bass).', show: { compare: [{ label: 'Close', chord: '1:maj7', voicing: 'close' }, { label: 'Spread', chord: '1:maj9', voicing: 'spread' }, { label: 'Gospel', chord: '1:maj7', voicing: 'gospel' }] } },
        { type: 'read', title: 'Left-hand shapes', body: '- **1-5-8**: root, 5th, octave. Strong and open.\n- **1-7-10**: root, 7th, and the 3rd an octave up (a "10th"). The classic gospel left hand. If your hand is small, roll it from the bottom.\n- **Shell**: root + 3rd + 7th, or root + 7th + 3rd. See the Chords and voicings section for more.' },
        { type: 'play', title: 'Spread voicings', body: 'Left hand root and 5th, right hand 3rd, 7th and 9th.', hand: 'both', mode: 'wait', target: { chords: ['1:maj9', '6:m9', '2:m9', '5:9'], voicing: 'spread', beats: 4 } },
        { type: 'apply', title: 'Deck the Halls, spread out', body: 'Play the gospel chords with the left hand on root and 5th and the right hand on top. Notice how much fuller it sounds.', song: 'deck-the-halls', from: 1, to: 4, chords: ['1:6', [['1', 2], ['6:m7', 2]], [['2:m7/5', 2], ['1/3', 2]], [['1', 1], ['5:7', 1], ['1:69', 2]]] },
      ] },
  ],
};
