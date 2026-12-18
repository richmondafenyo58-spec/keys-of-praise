export default {
  id: 'cv-shells', level: 'chords-voicings', title: 'Shell voicings', blurb: 'Root, 3rd and 7th: the skeleton of every chord.',
  lessons: [
    { id: 'cv-shells-1', title: 'Shells: 1-3-7 and 1-7-3', minutes: 10, goal: 'Play shell voicings in the left hand and colours on top.',
      steps: [
        { type: 'read', title: 'Only the important notes', body: 'The notes that define a chord are the **root**, the **3rd** (major or minor) and the **7th** (major 7 or ♭7). The 5th adds little.\n\nA **shell voicing** plays just those three:\n- **1-3-7**: root, 3rd, 7th.\n- **1-7-3**: root, 7th, then the 3rd an octave up (the gospel "1-7-10").\n\nThe left hand plays the shell; the right hand is free for the melody, colour notes or runs.' },
        { type: 'see', title: 'Shells on a 2-5-1', body: 'Left hand only.', show: { progression: ['2:m7', '5:7', '1:maj7'], voicing: 'shell', beats: 4 } },
        { type: 'play', title: 'Left-hand shells', body: 'Play shells through 1maj7 - 6m7 - 2m7 - 5⁷.', hand: 'L', mode: 'wait', target: { chords: ['1:maj7', '6:m7', '2:m7', '5:7'], voicing: 'shell', beats: 4 } },
        { type: 'apply', title: 'Shells under the melody of Jesus Loves Me', body: 'Left hand shells, right hand melody.', song: 'jesus-loves-me', from: 1, to: 8, chords: ['1:maj7', '1:maj7', '4:maj7', [['4:maj7', 1], ['1:maj7', 3]], '1:maj7', [['1:maj7', 2], ['5:7', 2]], [['4:maj7', 2], ['1:maj7', 2]], [['1:maj7', 1], ['5:7', 1], ['1:maj7', 2]]] },
      ] },
  ],
};
