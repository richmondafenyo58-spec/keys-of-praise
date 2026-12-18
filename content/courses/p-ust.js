export default {
  id: 'p-ust', level: 'pro', title: 'Upper-structure triads', blurb: 'A simple triad in the right hand over a 7th chord makes a rich jazz-gospel sound.',
  lessons: [
    { id: 'p-ust-1', title: 'Triads over the 5 chord', minutes: 15, goal: 'Play five upper-structure triads over a dominant 7 and resolve them.',
      steps: [
        { type: 'read', title: 'Shell below, triad above', body: 'Left hand: a **shell** of the 7 chord (root, 3rd, 7th). Right hand: a plain **major triad** built on another note. Together they make a big extended chord. Over 5⁷ (in C: G7, left hand G B F):\n- triad on the **2 of the chord** (A major) → 13♯11, bright\n- triad on the **6 of the chord** (E major) → 13♭9, sweet and tense\n- triad on the **♭3 of the chord** (B♭ major) → 7♯9, bluesy\n- triad on the **♭5 of the chord** (D♭ major) → 7♭9♯11\n- triad on the **♭6 of the chord** (E♭ major) → 7♯5♯9 (altered), dark\n\nOver 1maj7: a triad on 2 gives maj13♯11 (Lydian); a triad on 5 gives maj9. Over 2m7: a triad on its 4 gives m13; on its ♭7 gives m11.' },
        { type: 'see', title: 'Over 5⁷: triad on the 6 of the chord', body: 'The shell 5 - 7 - 4 with the triad 3 - ♯5 - 7 (key notes) on top: 13♭9.', show: { notes: ['5', '7', '4', '3', '#5'] } },
        { type: 'see', title: 'Five upper structures, one after another', body: '13♭9, 7♯9, 7alt, then resolve.', show: { progression: ['5:13b9', '5:7#9', '5:7alt', '1:maj9'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play them into 1', body: 'Each one resolves to 1maj9.', hand: 'both', mode: 'wait', target: { chords: ['5:13b9', '1:maj9', '5:7#9', '1:maj9', '5:7alt', '1:69'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Upper structures on "me" in Amazing Grace', body: 'Bar 7: altered (the held melody note is the root of the 5 chord). Bar 8: 13♭9, which also contains the melody note on "I" (its 13th).', song: 'amazing-grace', from: 5, to: 9, chords: ['6:m9', '3:m7', '5:7alt', '5:13b9', '1:maj9'] },
        { type: 'apply', title: 'In We Wish You a Merry Christmas', body: 'Bar 5 (3⁷ going to 6m) becomes 3 13♭9. Bar 7 ends on 5 7alt.', song: 'we-wish-you', from: 5, to: 8, chords: ['3:13b9', '6:m9', [['4:maj7', 1], ['5:9', 1], ['5:7alt', 1]], '1:69'] },
      ] },
  ],
};
