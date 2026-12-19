// While Shepherds Watched Their Flocks — public domain. Words Nahum Tate, 1700; music WINCHESTER OLD, from Thomas Este’s Whole Book of Psalms, 1592.
export default {
  id: 'h-while-shepherds-watched', title: "While Shepherds Watched Their Flocks", category: 'christmas', rights: 'public-domain',
  credit: "Words Nahum Tate, 1700; music WINCHESTER OLD, from Thomas Este’s Whole Book of Psalms, 1592",
  source: "Melody and harmony transcribed from the public-domain score and MIDI at the Cyber Hymnal (hymntime.com/tch) (While Shepherds Watched Their Flocks, tune Winchester Old).",
  key: 'F', time: '4/4', bpm: 88,
  pickup: [['1', 0, 1, 'While']],
  bars: [
    { chords: [['1', 2], ['5', 2]], melody: [['3', 0, 1.5, 'shep-'], ['3', 0, 0.5, 'herds'], ['2', 0, 1, 'watched'], ['1', 0, 1, 'their']] },
    { chords: [['4', 2], ['1', 2]], melody: [['4', 0, 1, 'flocks'], ['4', 0, 1, 'by'], ['3', 0, 1, 'night,'], ['2', 0, 1, 'All']] },
    { chords: [['1', 3], ['2:7', 1]], melody: [['3', 0, 1, 'seat-'], ['5', 0, 1, 'ed'], ['5', 0, 1, 'on'], ['#4', 0, 1, 'the']] },
    { chords: [['5', 4]], melody: [['5', 0, 3, 'ground,'], ['3', 0, 1, 'The']] },
    { chords: [['4', 4]], melody: [['6', 0, 1.5, 'an-'], ['5', 0, 0.5, 'gel'], ['4', 0, 1, 'of'], ['3', 0, 1, 'the']] },
    { chords: [['5', 2], ['3', 2]], melody: [['2', 0, 1, 'Lord'], ['1', 0, 1, 'came'], ['7', -1, 1, 'down,'], ['3', 0, 1, 'And']] },
    { chords: [['5', 2], ['4', 1], ['5:7', 1]], melody: [['2', 0, 1, 'glo-'], ['1', 0, 1, 'ry'], ['1', 0, 1, 'shone'], ['7', -1, 1, 'a-']] },
    { chords: [['1', 4]], melody: [['1', 0, 3, 'round.'], ['r', 0, 1]] },
  ],
  sections: [{ name: 'Verse', from: 1, to: 8 }],
  levels: {
    easy: [[['1', 2], ['5', 2]], [['4', 2], ['1', 2]], [['1', 3], ['5', 1]], '5', '4', '5', [['5', 2], ['4', 1], ['5', 1]], '1'],
    gospel: [[['1:add9', 2], ['2:m7/5', 2]], [['4:maj7', 2], ['1:add9', 2]], [['1:add9', 3], ['2:7', 1]], '2:m7/5', '4:maj7', [['2:m7/5', 2], ['3:7', 2]], [['2:m7/5', 2], ['4:maj7', 1], ['5:7', 1]], '1:69'],
  },
  tips: ["This is WINCHESTER OLD, the tune used in Anglican and Methodist hymn books. It is a short Common Metre tune (8.6.8.6).", "Line 2 ends on the 5 chord with a sharp 4 just before it: that is the 2 chord played major (2 or 2⁷).", "Every verse uses the same 8 bars, so learn these well and you can play all six verses."],
};
