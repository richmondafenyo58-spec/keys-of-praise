export default {
  id: 'p-jazz-gospel', level: 'pro', title: 'Jazz-gospel harmony', blurb: '9ths, 11ths, 13ths, altered dominants, chord chains and the back door.',
  lessons: [
    { id: 'p-jazz-gospel-1', title: 'Chains of 2-5s', minutes: 14, goal: 'Play 3-6-2-5-1 chains with full extended chords.',
      steps: [
        { type: 'read', title: 'Every chord becomes a 2 or a 5', body: 'Jazz-gospel players chain chords that fall by 5ths: **3m7 → 6⁷ → 2m7 → 5⁷ → 1**. Each chord pulls to the next.\n\nDress them up:\n- minor chords become **m9** or **m11**\n- dominant chords become **9**, **13**, **13♭9** or **7alt** (more tension the closer you are to home)\n- the 1 chord becomes **maj9**, **6/9** or **maj13**\n\nRule of thumb: use an altered dominant (♭9, ♯9, ♭13) when the next chord is minor, and natural 9/13 when it is major.' },
        { type: 'see', title: '3m9 - 6⁷♭9 - 2m9 - 5¹³ - 1maj9', body: 'The 6⁷ gets a ♭9 because it goes to a minor chord.', show: { progression: ['3:m9', '6:7b9', '2:m9', '5:13', '1:maj9'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play the chain', body: 'Left hand roots, right hand the upper notes.', hand: 'both', mode: 'wait', target: { chords: ['3:m9', '6:7b9', '2:m9', '5:13', '1:maj9'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Jazz-gospel ending for Amazing Grace', body: 'Bars 13 to 16 with full extended chords, ending with a 3m7 - 6⁷♭9 turnaround.', song: 'amazing-grace', from: 13, to: 16, chords: ['6:m9', [['2:m9', 2], ['5:9', 1]], '1:maj9', [['3:m7', 1.5], ['6:7b9', 1.5]]] },
      ] },
    { id: 'p-jazz-gospel-2', title: 'The back door and the 1-7-3-6', minutes: 12, goal: 'Use the back-door 2-5 and the gospel 1-7-3-6 move.',
      steps: [
        { type: 'read', title: 'Two favourite moves', body: '- **Back door**: 4m7 → ♭7⁹ → 1. It comes home "through the back door" instead of through 5. Very soulful.\n- **1 - 7m7♭5 - 3⁷ - 6m7**: the gospel move from the 1 chord into the relative minor. The bass falls 1, 7, 3, 6.' },
        { type: 'see', title: 'Back door', body: '4maj7 → 4m7 → ♭7⁹ → 1maj9.', show: { progression: ['4:maj7', '4:m7', 'b7:9', '1:maj9'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play both moves', body: 'Back door, then 1 - 7m7♭5 - 3⁷ - 6m7.', hand: 'both', mode: 'wait', target: { chords: ['4:m7', 'b7:9', '1:maj9', '1:maj7', '7:m7b5', '3:7', '6:m7'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Back door in Jingle Bells', body: 'Bars 13 to 16: 4m7, ♭7⁹, 1/5, home. The melody note is in every chord.', song: 'jingle-bells', from: 13, to: 16, chords: ['4:m7', 'b7:9', '1/5', '1:69'] },
      ] },
  ],
};
