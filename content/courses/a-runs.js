export default {
  id: 'a-runs', level: 'advanced', title: 'Gospel runs and fills', blurb: 'The runs at the ends of lines that make it sound like church.',
  lessons: [
    { id: 'a-runs-1', title: 'Pentatonic and blues runs', minutes: 15, goal: 'Play three classic gospel runs and place them in a song.',
      steps: [
        { type: 'read', title: 'Where runs go', body: 'A **run** is a quick line of notes in the gaps: when the singers hold a long note or breathe. Never run over the words.\n\nThe scales behind most runs:\n- **Major pentatonic** (1 2 3 5 6): sweet runs over the 1 chord.\n- **Gospel mixed blues** (1 2 ♭3 3 4 ♭5 5 6 ♭7): the classic gospel run.\n- **Major blues** (1 2 ♭3 3 5 6): the ♭3 slides into 3.\n\nEnd every run on a chord note (1, 3 or 5) on a strong beat.' },
        { type: 'see', title: 'Gospel mixed blues', body: 'The notes most gospel runs come from.', show: { scale: 'gospel-mixed', root: '1', octaves: 1 } },
        { type: 'play', title: 'Run 1: pentatonic down', body: '1 6 5 3 2 1 (from the top), fast and light.', hand: 'R', mode: 'tempo', tempo: 80, target: { notes: [['1', 1, 0.5], ['6', 0, 0.5], ['5', 0, 0.5], ['3', 0, 0.5], ['2', 0, 0.5], ['1', 0, 0.5], ['6', -1, 0.5], ['1', 0, 1.5]] } },
        { type: 'play', title: 'Run 2: the gospel blues run', body: '1 ♭7 6 5 ♭5 4 3 ♭3 2 1: down the mixed blues scale.', hand: 'R', mode: 'tempo', tempo: 70, target: { notes: [['1', 1, 0.5], ['b7', 0, 0.5], ['6', 0, 0.5], ['5', 0, 0.5], ['b5', 0, 0.5], ['4', 0, 0.5], ['3', 0, 0.5], ['b3', 0, 0.5], ['2', 0, 0.5], ['1', 0, 1.5]] } },
        { type: 'play', title: 'Run 3: the blues crush up', body: '5 6 ♭3 3 5 6 1: the ♭3 slides into 3.', hand: 'R', mode: 'tempo', tempo: 70, target: { notes: [['5', -1, 0.5], ['6', -1, 0.5], ['b3', 0, 0.25], ['3', 0, 0.75], ['5', 0, 0.5], ['6', 0, 0.5], ['1', 1, 1.5]] } },
        { type: 'apply', title: 'Fill the gap in Amazing Grace', body: 'Bar 16 is empty: the singers breathe. Play run 1 or run 2 over the 1 chord there.', song: 'amazing-grace', from: 15, to: 16, chords: ['1:add9', '1:69'] },
        { type: 'apply', title: 'Fill in Silent Night', body: 'Bar 10 ("peace") is held: play a soft pentatonic run over the 1 chord.', song: 'silent-night', from: 9, to: 10, chords: ['5:9sus4', '1:add9'] },
      ] },
  ],
};
