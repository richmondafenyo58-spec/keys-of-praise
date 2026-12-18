export default {
  id: 'p-arranging', level: 'pro', title: 'Arranging a song', blurb: 'Plan intros, verses, choruses, lifts and endings so a song tells a story.',
  lessons: [
    { id: 'p-arranging-1', title: 'Build a full arrangement', minutes: 15, goal: 'Arrange a hymn or carol from soft intro to big ending.',
      steps: [
        { type: 'read', title: 'An arrangement is a journey', body: 'Plan the song before you play it:\n\n1. **Intro**: last line, soft, with pads (richer chords).\n\n2. **Verse 1**: simple chords (easy level). Leave space for the words.\n\n3. **Verse 2**: richer chords, a moving bass, small fills.\n\n4. **Verse 3**: gospel chords, runs at the ends of lines.\n\n5. **Lift**: half step up (♭6⁷ of the old key) for the last verse.\n\n6. **Tag and ending**: repeat the last line with a turnaround, end on 4m6 → 1 6/9.\n\nChange one thing at a time: chords, rhythm, register or volume.' },
        { type: 'apply', title: 'Silent Night: verse 1 (simple)', body: 'Easy chords, soft and sparse.', song: 'silent-night', from: 1, to: 12, chords: ['1', '1', '5', '1', '4', '1', '4', '1', '5', '1', [['1', 1.5], ['5', 1.5]], '1'] },
        { type: 'apply', title: 'Silent Night: verse 2 (richer)', body: 'Colour notes and a moving bass.', song: 'silent-night', from: 1, to: 12, chords: ['1:add9', '1:maj7', '5:7', '1:add9', '4:maj7', '1/3', '4:maj7', '1', '5:9sus4', '1:add9', [['1/5', 1.5], ['5:7', 1.5]], [['1:add9', 1.5], ['b6:7', 1.5]]] },
        { type: 'apply', title: 'Silent Night: verse 3 (gospel, after the lift)', body: 'Press the key button up a half step first. Full gospel chords and the "Amen" ending.', song: 'silent-night', from: 1, to: 12, chords: ['1:add9', '1:maj7', '2:m7/5', '1:add9', '4:maj7', '1/3', '4:maj9', [['1', 1.5], ['6:m7', 1.5]], '5:9sus4', [['1:add9', 1.5], ['1:7', 1.5]], [['1/5', 1.5], ['5:7', 1.5]], [['4:m6', 1.5], ['1:69', 1.5]]] },
        { type: 'play', title: 'Play the whole song', body: 'Melody and chords together.', hand: 'both', mode: 'tempo', tempo: 60, target: { song: 'silent-night', part: 'both', from: 1, to: 12 } },
      ] },
  ],
};
