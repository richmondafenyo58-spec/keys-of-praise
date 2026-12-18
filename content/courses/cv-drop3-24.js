export default {
  id: 'cv-drop3-24', level: 'chords-voicings', title: 'Drop 3 and drop 2&4', blurb: 'Even wider voicings for big, open chords.',
  lessons: [
    { id: 'cv-drop3-24-1', title: 'Drop 3 and drop 2&4', minutes: 10, goal: 'Build drop 3 and drop 2&4 voicings from close position.',
      steps: [
        { type: 'read', title: 'Drop a different voice', body: '- **Drop 3**: drop the **third note from the top** an octave. Cmaj7 close C E G B → drop E → **E C G B**. Wide at the bottom, great for a full left hand.\n- **Drop 2&4**: drop the **second and fourth notes from the top**. C E G B → drop G and C → **C G E B**. Very open, like a choir.\n\nAll three (drop 2, drop 3, drop 2&4) contain the same four notes. Only the spacing changes.' },
        { type: 'see', title: 'Compare all four spacings', body: 'Close, drop 2, drop 3, drop 2&4.', show: { compare: [{ label: 'Close', chord: '1:maj7', voicing: 'close' }, { label: 'Drop 2', chord: '1:maj7', voicing: 'drop2' }, { label: 'Drop 3', chord: '1:maj7', voicing: 'drop3' }, { label: 'Drop 2&4', chord: '1:maj7', voicing: 'drop24' }] } },
        { type: 'play', title: 'Drop 3 chords', body: 'Left hand takes the two lowest notes.', hand: 'both', mode: 'wait', target: { chords: ['1:maj7', '4:maj7', '2:m7', '5:7'], voicing: 'drop3', beats: 4 } },
        { type: 'play', title: 'Drop 2&4 chords', body: 'Choir-like and open.', hand: 'both', mode: 'wait', target: { chords: ['1:maj7', '6:m7', '2:m7', '5:7'], voicing: 'drop24', beats: 4 } },
        { type: 'apply', title: 'Open voicings in Deck the Halls', body: 'Use drop 3 or drop 2&4 for these chords to fill the room.', song: 'deck-the-halls', from: 9, to: 12, chords: ['5:7', [['1:maj7', 2], ['5:7', 2]], [['6:m7', 2], ['2:7', 2]], [['5:maj7', 2], ['5:7', 2]]] },
      ] },
  ],
};
