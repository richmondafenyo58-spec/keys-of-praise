export default {
  id: 'p-improvise', level: 'pro', title: 'Improvising', blurb: 'Make up melodies and fills that fit the chords.',
  lessons: [
    { id: 'p-improvise-1', title: 'Chord tones, approach notes and motifs', minutes: 15, goal: 'Improvise a short solo over a hymn\'s chords.',
      steps: [
        { type: 'read', title: 'Three rules for good solos', body: '- **Land on chord tones on strong beats.** Over each chord, aim for its 1, 3, 5 or 7 on beat 1.\n- **Approach from a half step.** Slide into a chord tone from the note a half step below or above it.\n- **Repeat a short idea (a motif).** Play a 3 to 5 note idea, then repeat it, moving it to fit the next chord. Listeners follow repetition.\n\nUse the scale that fits each chord (see "Which scale over which chord"). Leave space: silence is part of the solo.' },
        { type: 'play', title: 'A motif over 1 - 4 - 5 - 1', body: 'The same shape: 3 5 6 5, moved to fit each chord.', hand: 'R', mode: 'tempo', tempo: 80, target: { notes: [['3', 0, 0.5], ['5', 0, 0.5], ['6', 0, 0.5], ['5', 0, 1.5], ['6', 0, 0.5], ['1', 1, 0.5], ['2', 1, 0.5], ['1', 1, 1.5], ['7', 0, 0.5], ['2', 1, 0.5], ['4', 1, 0.5], ['2', 1, 1.5], ['3', 1, 2]] } },
        { type: 'play', title: 'Approach notes', body: 'Slide into 3 from ♭3, into 5 from ♯4, into 1 from 7.', hand: 'R', mode: 'tempo', tempo: 70, target: { notes: [['b3', 0, 0.5], ['3', 0, 1.5], ['#4', 0, 0.5], ['5', 0, 1.5], ['7', 0, 0.5], ['1', 1, 1.5]] } },
        { type: 'apply', title: 'Solo over Amazing Grace', body: 'The app plays the chords. You improvise over bars 1 to 8, landing on a chord tone at the start of each bar.', song: 'amazing-grace', from: 1, to: 8, chords: ['1:add9', '3:m7', '4:maj9', '1/5', '6:m7', '3:m7', '4/5', '5:7'] },
        { type: 'apply', title: 'Solo over We Wish You', body: 'Use the mixed blues scale over 1 and the harmonic minor of 6 over 3⁷.', song: 'we-wish-you', from: 1, to: 8, chords: ['1', '4', '2:7', '5', '3:7', '6:m', [['4', 1], ['5:7', 2]], '1'] },
      ] },
  ],
};
