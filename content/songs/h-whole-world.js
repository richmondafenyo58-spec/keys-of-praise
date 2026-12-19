// He's Got the Whole World in His Hands — public domain. African-American spiritual, first printed 1927.
export default {
  id: 'h-whole-world', title: "He's Got the Whole World in His Hands", category: 'gospel', rights: 'public-domain',
  credit: "African-American spiritual, first printed 1927",
  source: "Melody and harmony transcribed from the public-domain score and MIDI at the Cyber Hymnal (hymntime.com/tch) (He's Got the Whole World in His Hands). Melody transcribed from that score.",
  key: 'F', time: '4/4', bpm: 100,
  pickup: [['5', 0, 0.5, "He's"], ['5', 0, 0.5, 'got'], ['3', 0, 0.5, 'the']],
  bars: [
    { chords: [['1', 4]], melody: [['5', 0, 0.5, 'whole'], ['5', 0, 0.5], ['5', 0, 0.5, 'wide'], ['5', 0, 0.5], ['3', 0, 0.5, 'world'], ['1', 0, 1.5]] },
    { chords: [['1', 4]], melody: [['3', 0, 0.5, 'in'], ['5', 0, 1, 'His'], ['5', 0, 0.5, 'hands,'], ['5', 0, 0.5], ['5', 0, 0.5, "He's"], ['5', 0, 0.5, 'got'], ['5', 0, 0.5, 'the']] },
    { chords: [['5:7', 4]], melody: [['4', 0, 0.5, 'whole'], ['4', 0, 0.5], ['4', 0, 0.5, 'wide'], ['4', 0, 0.5], ['4', 0, 0.5, 'world'], ['2', 0, 1.5]] },
    { chords: [['5:7', 4]], melody: [['4', 0, 0.5, 'in'], ['6', 0, 1, 'His'], ['6', 0, 0.5, 'hands,'], ['6', 0, 0.5], ['5', 0, 0.5, "He's"], ['5', 0, 0.5, 'got'], ['3', 0, 0.5, 'the']] },
    { chords: [['1', 4]], melody: [['5', 0, 0.5, 'whole'], ['5', 0, 0.5], ['5', 0, 0.5, 'wide'], ['5', 0, 0.5], ['3', 0, 0.5, 'world'], ['1', 0, 1.5]] },
    { chords: [['1', 4]], melody: [['3', 0, 0.5, 'in'], ['5', 0, 1, 'His'], ['5', 0, 0.5, 'hands,'], ['5', 0, 0.5], ['3', 0, 0.5, "He's"], ['5', 0, 0.5, 'got'], ['3', 0, 0.5, 'the']] },
    { chords: [['5:7', 4]], melody: [['5', 0, 1, 'whole'], ['5', 0, 1, 'world'], ['4', 0, 0.5, 'in'], ['2', 0, 1.5, 'His']] },
    { chords: [['1', 4]], melody: [['1', 0, 2.5, 'hands.'], ['r', 0, 1.5]] },
  ],
  sections: [{ name: 'Verse', from: 1, to: 8 }],
  levels: {
    easy: ['1', '1', '5', '5', '1', '1', '5', '1'],
    gospel: ['1:add9', [['1:add9', 3], ['4/5', 1]], '2:m7/5', '2:m7/5', '1:add9', [['1:add9', 3], ['4/5', 1]], '2:m7/5', '1:69'],
  },
  tips: ["Only two chords: 1 and 5⁷. A perfect first gospel song.", "Make up more verses: \"He's got the wind and the rain\", \"the little bitty baby\", \"you and me, brother\".", "Each verse can go up a key (F, then G, then A-flat) to build excitement."],
};
