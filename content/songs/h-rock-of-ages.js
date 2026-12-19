// Rock of Ages — public domain. Words Augustus M. Toplady, 1776; music TOPLADY, Thomas Hastings, 1830.
export default {
  id: 'h-rock-of-ages', title: "Rock of Ages", category: 'hymn', rights: 'public-domain',
  credit: "Words Augustus M. Toplady, 1776; music TOPLADY, Thomas Hastings, 1830",
  source: "Melody and harmony transcribed from the public-domain score and MIDI at the Cyber Hymnal (hymntime.com/tch) (Rock of Ages, tune Toplady). The hymn book writes it in 3/2; here every note value is halved into 3/4 so it reads more easily.",
  key: 'Bb', time: '3/4', bpm: 80,
  bars: [
    { chords: [['1', 3]], melody: [['5', -1, 0.75, 'Rock'], ['6', -1, 0.25, 'of'], ['5', -1, 1, 'A-'], ['3', -1, 1, 'ges,']] },
    { chords: [['1/3', 1], ['1', 2]], melody: [['1', 0, 0.75, 'cleft'], ['6', -1, 0.25, 'for'], ['5', -1, 2, 'me,']] },
    { chords: [['1/3', 1], ['1', 2]], melody: [['1', 0, 0.5, 'Let'], ['2', 0, 0.5, 'me'], ['3', 0, 1.5, 'hide'], ['2', 0, 0.5, 'my-']] },
    { chords: [['1/5', 1], ['1', 2]], melody: [['1', 0, 0.5, 'self'], ['7', -1, 0.5, 'in'], ['1', 0, 2, 'Thee;']] },
    { chords: [['5', 1], ['5:7', 2]], melody: [['7', -1, 0.75, 'Let'], ['1', 0, 0.25, 'the'], ['2', 0, 1.5, 'wa-'], ['2', 0, 0.5, 'ter']] },
    { chords: [['5:7', 1], ['1', 2]], melody: [['7', -1, 0.5, 'and'], ['5', -1, 0.5, 'the'], ['1', 0, 2, 'blood,']] },
    { chords: [['5', 1], ['5:7', 2]], melody: [['7', -1, 0.75, 'From'], ['1', 0, 0.25, 'Thy'], ['2', 0, 1.5, 'wound-'], ['2', 0, 0.5, 'ed']] },
    { chords: [['5:7', 1], ['1', 2]], melody: [['7', -1, 0.5, 'side'], ['5', -1, 0.5, 'which'], ['1', 0, 2, 'flowed,']] },
    { chords: [['1', 3]], melody: [['5', -1, 0.75, 'Be'], ['6', -1, 0.25, 'of'], ['5', -1, 1, 'sin'], ['3', -1, 1, 'the']] },
    { chords: [['1/3', 1], ['1', 2]], melody: [['1', 0, 0.75, 'dou-'], ['6', -1, 0.25, 'ble'], ['5', -1, 2, 'cure;']] },
    { chords: [['6:m', 1], ['1', 2]], melody: [['1', 0, 0.5, 'Save'], ['2', 0, 0.5, 'from'], ['3', 0, 1.5, 'wrath'], ['2', 0, 0.5, 'and']] },
    { chords: [['1/5', 1], ['1', 2]], melody: [['1', 0, 0.5, 'make'], ['7', -1, 0.5, 'me'], ['1', 0, 2, 'pure.']] },
  ],
  sections: [{ name: 'Verse', from: 1, to: 12 }],
  levels: {
    easy: ['1', '1', '1', '1', '5', [['5', 1], ['1', 2]], '5', [['5', 1], ['1', 2]], '1', '1', '1', '1'],
    gospel: ['1:add9', [['1/3', 1], ['1:add9', 2]], [['1/3', 1], ['1:add9', 2]], [['1/5', 1], ['1:add9', 1], ['4/5', 1]], [['5:7', 1], ['2:m7/5', 2]], [['5:7', 1], ['1:add9', 1], ['4/5', 1]], [['5:7', 1], ['2:m7/5', 2]], [['5:7', 1], ['1:add9', 2]], '1:add9', [['1/3', 1], ['1:add9', 2]], [['6:m7', 1], ['1:add9', 2]], [['1/5', 1], ['1:69', 2]]],
  },
  tips: ["A slow hymn in 3. Bars 5-8 are the same phrase twice, resting on the 5 chord.", "Use the sustain pedal, changing it on every new chord.", "For a richer sound, put 4/5 (the \"gospel 5\") just before you return to the 1 chord."],
};
