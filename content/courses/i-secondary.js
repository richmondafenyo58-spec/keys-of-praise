export default {
  id: 'i-secondary', level: 'intermediate', title: 'Secondary dominants', blurb: 'Play a minor chord as a 7 chord, and it pulls to a new chord. The most-used gospel trick.',
  lessons: [
    { id: 'i-secondary-1', title: 'The "5 of" any chord', minutes: 12, goal: 'Lead into any chord with its own 5⁷.',
      steps: [
        { type: 'read', title: 'Borrow a 5 chord', body: 'Only the 5 chord is a dominant 7 in the key. But any chord can have its own "5⁷" that pulls into it:\n- **6⁷** pulls to **2m** (the 6 chord played major)\n- **7⁷** pulls to **3m**\n- **1⁷** pulls to **4**\n- **2⁷** pulls to **5**\n- **3⁷** pulls to **6m**\n\nThese are called **secondary dominants**. In plain words: play the minor chord as a major 7 chord, and it wants to fall a 5th.' },
        { type: 'see', title: 'Each one and where it goes', body: '6⁷ to 2m, 3⁷ to 6m, 1⁷ to 4, 2⁷ to 5.', show: { progression: ['6:7', '2:m7', '3:7', '6:m7', '1:7', '4:maj7', '2:7', '5:7'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play the chain', body: '3⁷ - 6⁷ - 2⁷ - 5⁷ - 1: each pulls to the next.', hand: 'both', mode: 'wait', target: { chords: ['3:7', '6:7', '2:7', '5:7', '1'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'We Wish You is made of them', body: 'This carol uses 2⁷ (bar 3, going to 5) and 3⁷ (bar 5, going to 6m). Play it and hear each pull.', song: 'we-wish-you', from: 1, to: 8, chords: ['1', '4', '2:7', '5', '3:7', '6:m', [['4', 1], ['5:7', 2]], '1'] },
        { type: 'apply', title: 'Add them to Amazing Grace', body: 'Bar 6: 6⁷ pulls to 2m7/5. Bar 10: 1⁷ pulls to 4.', song: 'amazing-grace', from: 5, to: 11, chords: ['1', '6:7', '2:m7/5', '5:7', '1', '1:7', '4'] },
      ] },
  ],
};
