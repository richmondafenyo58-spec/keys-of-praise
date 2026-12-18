export default {
  id: 'b-key-chords', level: 'beginner', title: 'The chords of a key (Nashville numbers)', blurb: 'Seven chords live in every key. Learn them by number and you can play in any key.',
  lessons: [
    { id: 'b-key-chords-1', title: 'Chords 1 to 7', minutes: 10, goal: 'Play the seven chords of any key and name them by number.',
      steps: [
        { type: 'read', title: 'One chord on each scale note', body: 'Build a triad on each note of the major scale, using only notes of the scale. You get seven chords:\n\n**1** major, **2m** minor, **3m** minor, **4** major, **5** major, **6m** minor, **7°** diminished.\n\nThis pattern is the same in every key. Musicians call these the **Nashville numbers**. If the band says "go to the 4", everybody knows the chord, whatever the key.\n\nThe three most important are **1, 4 and 5**. Next is **6m**.' },
        { type: 'see', title: 'The seven chords', body: 'Change the key: the chord names change, the numbers stay.', show: { progression: ['1', '2:m', '3:m', '4', '5', '6:m', '7:dim', '1'], voicing: 'close', beats: 1 } },
        { type: 'play', title: 'Walk up the key', body: 'Right hand triads on every scale note, left hand plays each root.', hand: 'both', mode: 'wait', target: { chords: ['1', '2:m', '3:m', '4', '5', '6:m', '7:dim', '1'], voicing: 'close', beats: 2 } },
        { type: 'quiz', title: 'Quick check', question: 'In any major key, which chord is minor?', options: [{ chord: '4' }, { chord: '6:m' }, { chord: '5' }], answer: 1, explain: 'Chords 2, 3 and 6 are minor. 1, 4 and 5 are major.' },
        { type: 'apply', title: 'Numbers in Jingle Bells', body: 'The Jingle Bells chorus in numbers: | 1 | 1 | 1 | 1 | 4 | 4 1 | 1 2⁷ | 5⁷ |. Play it in C, then change to G, F and D♭. Same numbers, new keys.', song: 'jingle-bells', from: 1, to: 8, chords: ['1', '1', '1', '1', '4', [['4', 1], ['1', 3]], [['1', 2], ['2:7', 2]], '5:7'] },
      ] },
    { id: 'b-key-chords-2', title: 'Reading chord charts', minutes: 8, goal: 'Read letter charts and number charts.',
      steps: [
        { type: 'read', title: 'Chord symbols', body: '- **C** = C major. **Cm** = C minor. **C°** or Cdim = diminished. **C+** or Caug = augmented.\n- **C7** = C major with a flat 7th (dominant 7). **Cmaj7** = C major with a major 7th.\n- **Csus4** = the 3rd replaced by the 4th. **Cadd9** = C major plus the 9th (the 2nd, higher).\n- **C/E** = C chord with E in the bass.' },
        { type: 'read', title: 'Number charts', body: 'A number chart writes chords as numbers: **1 4 5 6m** (or 6- for minor).\n- Each number usually lasts one bar unless the chart shows more.\n- Two numbers in one bar share it: "4 1" means half a bar each.\n- 4/5 means the 4 chord with note 5 in the bass.\n- 5⁷ means the 5 chord with a 7th added.\n\nThe great thing: the same chart works in every key.' },
        { type: 'see', title: 'A chart you can hear', body: 'This is 1 - 6m - 4 - 5, the most common chord loop in church music.', show: { progression: ['1', '6:m', '4', '5'], voicing: 'close', beats: 4 } },
        { type: 'play', title: 'Read and play', body: 'Play the chart: 1 | 6m | 4 | 5 | 1.', hand: 'both', mode: 'tempo', tempo: 70, target: { chords: ['1', '6:m', '4', '5', '1'], voicing: 'close', beats: 4 } },
        { type: 'apply', title: 'Read a hymn chart', body: 'Amazing Grace in numbers (3/4 time, one chord per bar): | 1 | 1 | 4 | 1 | 1 | 1 | 5 | 5 |. Read it and play along.', song: 'amazing-grace', from: 1, to: 8, chords: ['1', '1', '4', '1', '1', '1', '5', '5'] },
      ] },
  ],
};
