export default {
  id: 'a-modulation', level: 'advanced', title: 'Key changes used in church', blurb: 'The half-step lift, going up a whole step, and pivot chords.',
  lessons: [
    { id: 'a-modulation-1', title: 'Three ways to change key', minutes: 12, goal: 'Lift a song up a half step or whole step smoothly.',
      steps: [
        { type: 'read', title: 'Get to the new key\'s 5 chord', body: 'To change key, play the **5⁷ of the new key**, then its 1. All chords here are written as numbers of the OLD key.\n- **Up a half step** (C → D♭): play ♭6⁷ (A♭7, the 5 of D♭), then ♭2 (D♭). The big "last chorus" lift.\n- **Up a whole step** (C → D): play 6⁷ (A7, the 5 of D), then 2 (D).\n- **Up a 4th** (C → F): play 1⁷, then 4. Gentle and natural.\n- **2-5 into the new key**: ♭3m7 - ♭6⁷ - ♭2 (E♭m7 - A♭7 - D♭) is smoother still.\n- **Pivot chord**: find a chord that is in both keys. 6m in C is also 2m in G: 6m7 → 2⁷ → 5 takes you to G.' },
        { type: 'see', title: 'Half-step lift', body: 'C → (A♭7) → D♭, written in the old key.', show: { progression: ['1', '4/5', 'b3:m7', 'b6:7', 'b2'], voicing: 'close', beats: 2 } },
        { type: 'see', title: 'Whole-step lift and the pivot', body: '1 → 6⁷ → 2 (new key D). Then 6m7 → 2⁷ → 5 (new key G).', show: { progression: ['1', '6:7', '2', '1', '6:m7', '2:7', '5'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play the lifts', body: 'Half step up, then whole step up.', hand: 'both', mode: 'wait', target: { chords: ['1', 'b3:m7', 'b6:7', 'b2', '1', '6:7', '2'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Lift Amazing Grace for the last verse', body: 'Bar 16 is the gap: play ♭6⁷ there and start the next verse in the key a half step up (press the key button up one).', song: 'amazing-grace', from: 13, to: 16, chords: ['1', [['1', 2], ['5:7', 1]], '1', 'b6:7'] },
        { type: 'apply', title: 'Lift Jingle Bells', body: 'Bar 16: 1 then ♭6⁷ takes you up a half step for the repeat (the held melody note is inside ♭6⁷).', song: 'jingle-bells', from: 13, to: 16, chords: ['4', [['4', 1], ['1', 3]], '5:7', [['1', 2], ['b6:7', 2]]] },
      ] },
  ],
};
