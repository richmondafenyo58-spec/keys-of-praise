// We Wish You a Merry Christmas — public domain (traditional English carol).
export default {
  id: 'we-wish-you', title: 'We Wish You a Merry Christmas', category: 'christmas', rights: 'public-domain',
  credit: 'Traditional English carol', key: 'G', time: '3/4', bpm: 132,
  pickup: [['5', -1, 1, 'We']],
  bars: [
    { chords: [['1', 3]], melody: [['1', 0, 1, 'wish'], ['1', 0, 0.5, 'you'], ['2', 0, 0.5, 'a'], ['1', 0, 0.5, 'mer-'], ['7', -1, 0.5, 'ry']] },
    { chords: [['4', 3]], melody: [['6', -1, 1, 'Christ-'], ['6', -1, 1, 'mas, we'], ['6', -1, 1]] },
    { chords: [['2:7', 3]], melody: [['2', 0, 1, 'wish'], ['2', 0, 0.5, 'you'], ['3', 0, 0.5, 'a'], ['2', 0, 0.5, 'mer-'], ['1', 0, 0.5, 'ry']] },
    { chords: [['5', 3]], melody: [['7', -1, 1, 'Christ-'], ['5', -1, 1, 'mas, we'], ['5', -1, 1]] },
    { chords: [['3:7', 3]], melody: [['3', 0, 1, 'wish'], ['3', 0, 0.5, 'you'], ['4', 0, 0.5, 'a'], ['3', 0, 0.5, 'mer-'], ['2', 0, 0.5, 'ry']] },
    { chords: [['6:m', 3]], melody: [['1', 0, 1, 'Christ-'], ['6', -1, 1, 'mas and'], ['5', -1, 0.5, 'a'], ['5', -1, 0.5]] },
    { chords: [['4', 1], ['5:7', 2]], melody: [['6', -1, 1, 'hap-'], ['2', 0, 1, 'py New'], ['7', -1, 1]] },
    { chords: [['1', 3]], melody: [['1', 0, 3, 'Year!']] },
  ],
  sections: [{ name: 'Chorus', from: 1, to: 8 }],
  levels: {
    easy: ['1', '4', '2', '5', '3', '6:m', [['4', 1], ['5', 2]], '1'],
    gospel: ['1:6', '4:maj7', '2:9', '5:13', '3:7b9', '6:m7', [['4:maj7', 1], ['5:9', 1], ['5:7b9', 1]], '1:69'],
  },
  tips: ['This carol is a chain of "special case" chords: 2⁷ pulls to 5, and 3⁷ pulls to 6m. Each chord pulls to the next.'],
};
