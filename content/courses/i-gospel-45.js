export default {
  id: 'i-gospel-45', level: 'intermediate', title: 'The gospel 4/5', blurb: 'The soft, churchy 5 chord: 4 over 5.',
  lessons: [
    { id: 'i-gospel-45-1', title: '4 over 5', minutes: 8, goal: 'Replace the 5 chord with 4/5 and resolve it home.',
      steps: [
        { type: 'read', title: 'The softest way home', body: 'Play the **4 chord in the right hand** and **note 5 in the left hand**. That is **4/5** ("4 over 5").\n\nIt is really a 5 chord with a 9 and a sus4 (5 9sus4). It does the job of 5 but floats instead of pushing. You hear it at the end of almost every gospel and worship line.\n\nCousins: **2m7/5** (2m7 over 5) and **5 9sus4** sound almost the same. After 4/5 you can go straight to 1, or to 5⁷ first.' },
        { type: 'see', title: '4/5 → 1', body: 'Then 4/5 → 5⁷ → 1.', show: { progression: ['4/5', '1', '4/5', '5:7', '1'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play it', body: 'Left hand note 5, right hand the 4 chord, then 1.', hand: 'both', mode: 'wait', target: { chords: ['4/5', '1', '2:m7/5', '1', '5:9sus4', '1:add9'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'At the end of Amazing Grace line 1', body: 'Bar 7: 4/5 under "me", bar 8: 5⁷, then home.', song: 'amazing-grace', from: 5, to: 9, chords: ['6:m7', '3:m7', '4/5', '5:7', '1'] },
        { type: 'apply', title: 'In Jesus Loves Me', body: 'Bar 6: 1 then 4/5 on "be-long".', song: 'jesus-loves-me', from: 5, to: 8, chords: ['1', [['1', 2], ['4/5', 2]], [['4', 2], ['1', 2]], [['1', 1], ['5:7', 1], ['1', 2]]] },
      ] },
  ],
};
