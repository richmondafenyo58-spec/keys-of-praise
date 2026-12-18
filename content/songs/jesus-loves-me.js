// Jesus Loves Me — public domain (music William B. Bradbury 1862, words Anna B. Warner 1860). Verse.
export default {
  id: 'jesus-loves-me', title: 'Jesus Loves Me (verse)', category: 'hymn', rights: 'public-domain',
  credit: 'Traditional hymn (William B. Bradbury, 1862; words Anna B. Warner)', key: 'D', time: '4/4', bpm: 92,
  bars: [
    { chords: [['1', 4]], melody: [['5', 0, 1, 'Je-'], ['3', 0, 1, 'sus'], ['3', 0, 1, 'loves'], ['2', 0, 1, 'me!']] },
    { chords: [['1', 4]], melody: [['3', 0, 1, 'this'], ['5', 0, 1, 'I'], ['5', 0, 2, 'know,']] },
    { chords: [['4', 4]], melody: [['6', 0, 1, 'For'], ['6', 0, 1, 'the'], ['1', 1, 1, 'Bi-'], ['6', 0, 1, 'ble']] },
    { chords: [['4', 1], ['1', 3]], melody: [['6', 0, 1, 'tells'], ['5', 0, 1, 'me'], ['5', 0, 2, 'so.']] },
    { chords: [['1', 4]], melody: [['5', 0, 1, 'Lit-'], ['3', 0, 1, 'tle'], ['3', 0, 1, 'ones'], ['2', 0, 1, 'to']] },
    { chords: [['1', 2], ['5:7', 2]], melody: [['3', 0, 1, 'Him'], ['5', 0, 1, 'be-'], ['5', 0, 2, 'long;']] },
    { chords: [['4', 2], ['1', 2]], melody: [['6', 0, 1, 'They'], ['6', 0, 1, 'are'], ['5', 0, 1, 'weak,'], ['1', 0, 1, 'but']] },
    { chords: [['1', 1], ['5:7', 1], ['1', 2]], melody: [['3', 0, 1, 'He'], ['2', 0, 1, 'is'], ['1', 0, 2, 'strong.']] },
  ],
  sections: [{ name: 'Verse', from: 1, to: 8 }],
  levels: {
    easy: ['1', '1', '4', [['4', 1], ['1', 3]], '1', [['1', 2], ['5', 2]], [['4', 2], ['1', 2]], [['1', 1], ['5', 1], ['1', 2]]],
    gospel: ['1:6', '1:add9', '4:maj7', [['2:m7', 1], ['1/3', 3]], '1:6', [['1/3', 2], ['5:9sus4', 2]], [['4:maj7', 2], ['1/5', 2]], [['6:m7', 1], ['2:m7', 0.5], ['5:7', 0.5], ['1:69', 2]]],
  },
  tips: ['A perfect first song: only the 1, 4 and 5 chords.'],
};
