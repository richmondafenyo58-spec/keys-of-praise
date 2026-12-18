export default {
  id: 'a-borrowed', level: 'advanced', title: 'Borrowed chords (modal interchange)', blurb: 'Chords from the minor key that add emotion and power to a major song.',
  lessons: [
    { id: 'a-borrowed-1', title: '4m, ♭6, ♭7, ♭3 and friends', minutes: 12, goal: 'Borrow chords from the parallel minor for emotional moments.',
      steps: [
        { type: 'read', title: 'Borrow from the minor key with the same root', body: 'C major and C minor share the same root. You can borrow C minor\'s chords inside C major:\n- **4m** or **4m6**: the tearful "Amen" chord. 4 → 4m6 → 1.\n- **♭6** and **♭7**: big and triumphant. ♭6 → ♭7 → 1 is a classic ending.\n- **♭3**: bold, gospel-rock.\n- **5m7**: 5 played minor, then 1⁷ → 4. A smooth way to reach the 4 chord.\n- **2m7♭5**: the minor key\'s 2 chord, sadder than 2m7.\n- **♭2maj7**: slides down into 1.' },
        { type: 'see', title: 'The "Amen" and the triumphant ending', body: '4 → 4m6 → 1, then ♭6 → ♭7 → 1.', show: { progression: ['4', '4:m6', '1', 'b6', 'b7', '1'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play them', body: 'Then 5m7 → 1⁷ → 4maj7.', hand: 'both', mode: 'wait', target: { chords: ['4', '4:m6', '1', 'b6', 'b7', '1', '5:m7', '1:7', '4:maj7'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: '5m7 to 1⁷ to 4 in Amazing Grace', body: 'Bars 9 to 11: 5m7, 1⁷, 4.', song: 'amazing-grace', from: 9, to: 11, chords: ['5:m7', '1:7', '4'] },
        { type: 'apply', title: 'The "Amen" ending', body: 'Bar 15: 4m6 then 1. The melody note (1) is inside 4m6.', song: 'amazing-grace', from: 13, to: 15, chords: ['6:m7', [['2:m9', 2], ['5:9', 1]], [['4:m6', 1.5], ['1', 1.5]]] },
        { type: 'apply', title: '♭6 - ♭7 - 1 at the end of Silent Night', body: 'Bar 11: ♭6 then ♭7 (with an added 6th, which is the melody note). Bar 12: home.', song: 'silent-night', from: 9, to: 12, chords: ['5:9sus4', '1:add9', [['b6', 1.5], ['b7:6', 1.5]], '1:add9'] },
      ] },
  ],
};
