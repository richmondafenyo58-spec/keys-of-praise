// Silent Night — public domain (music Franz Gruber 1818, English words John F. Young 1859).
export default {
  id: 'silent-night', title: 'Silent Night', category: 'christmas', rights: 'public-domain',
  credit: 'Traditional carol (Franz Gruber, 1818; English words John F. Young)', key: 'C', time: '6/8', bpm: 60,
  bars: [
    { chords: [['1', 3]], melody: [['5', 0, 0.75, 'Si-'], ['6', 0, 0.25, 'lent'], ['5', 0, 0.5], ['3', 0, 1.5, 'night,']] },
    { chords: [['1', 3]], melody: [['5', 0, 0.75, 'Ho-'], ['6', 0, 0.25, 'ly'], ['5', 0, 0.5], ['3', 0, 1.5, 'night,']] },
    { chords: [['5:7', 3]], melody: [['2', 1, 1, 'All'], ['2', 1, 0.5, 'is'], ['7', 0, 1.5, 'calm,']] },
    { chords: [['1', 3]], melody: [['1', 1, 1, 'All'], ['1', 1, 0.5, 'is'], ['5', 0, 1.5, 'bright,']] },
    { chords: [['4', 3]], melody: [['6', 0, 1, 'Round'], ['6', 0, 0.5, 'yon'], ['1', 1, 0.75, 'Vir-'], ['7', 0, 0.25], ['6', 0, 0.5, 'gin']] },
    { chords: [['1', 3]], melody: [['5', 0, 0.75, 'Mo-'], ['6', 0, 0.25, 'ther'], ['5', 0, 0.5, 'and'], ['3', 0, 1.5, 'child,']] },
    { chords: [['4', 3]], melody: [['6', 0, 1, 'Ho-'], ['6', 0, 0.5, 'ly'], ['1', 1, 0.75, 'In-'], ['7', 0, 0.25, 'fant'], ['6', 0, 0.5, 'so']] },
    { chords: [['1', 3]], melody: [['5', 0, 0.75, 'ten-'], ['6', 0, 0.25, 'der'], ['5', 0, 0.5, 'and'], ['3', 0, 1.5, 'mild,']] },
    { chords: [['5:7', 3]], melody: [['2', 1, 1, 'Sleep'], ['2', 1, 0.5, 'in'], ['4', 1, 0.75, 'heav-'], ['2', 1, 0.25, 'en-'], ['7', 0, 0.5, 'ly']] },
    { chords: [['1', 3]], melody: [['1', 1, 1.5, 'peace,'], ['3', 1, 1.5]] },
    { chords: [['1', 1.5], ['5:7', 1.5]], melody: [['1', 1, 0.75, 'Sleep'], ['5', 0, 0.25, 'in'], ['3', 0, 0.5, 'heav-'], ['5', 0, 0.75, 'en-'], ['4', 0, 0.25], ['2', 0, 0.5, 'ly']] },
    { chords: [['1', 3]], melody: [['1', 0, 3, 'peace.']] },
  ],
  sections: [{ name: 'Verse', from: 1, to: 12 }],
  levels: {
    easy: ['1', '1', '5', '1', '4', '1', '4', '1', '5', '1', [['1', 1.5], ['5', 1.5]], '1'],
    richer: ['1:add9', '1:maj7', '5:7', '1:add9', '4:maj7', '1/3', '4:maj7', '1', '5:9sus4', '1:add9', [['1/5', 1.5], ['5:7', 1.5]], '1:add9'],
    gospel: ['1:add9', '1:maj7', '2:m7/5', '1:add9', '4:maj7', '1/3', '4:maj9', [['1', 1.5], ['6:m7', 1.5]], '5:9sus4', [['1:add9', 1.5], ['1:7', 1.5]], [['1/5', 1.5], ['5:7', 1.5]], [['4:m6', 1.5], ['1:69', 1.5]]],
  },
  tips: ['Count it in 6: ONE two three FOUR five six. The left hand plays the root on 1 and the 5th on 4.', 'For a gentle Christmas Eve feel, play the richer level with a soft sustain pedal.'],
};
