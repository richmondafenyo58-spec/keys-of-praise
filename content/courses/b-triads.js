export default {
  id: 'b-triads', level: 'beginner', title: 'Triads and inversions', blurb: 'Your first chords: major, minor, diminished, augmented, and how to turn them upside down.',
  lessons: [
    { id: 'b-triads-1', title: 'The four triads', minutes: 10, goal: 'Build a major, minor, diminished and augmented chord on any note.',
      steps: [
        { type: 'read', title: 'Three notes, skipping one each time', body: 'A **triad** is a chord of three notes: the 1st, 3rd and 5th. Play a note, skip one, play one, skip one, play one.\n\nThe kind of triad depends on the size of the gaps (in half steps):\n- **Major** = 4 + 3. Bright, happy. (C E G)\n- **Minor** = 3 + 4. Soft, sad. (C E♭ G)\n- **Diminished** = 3 + 3. Tense. (C E♭ G♭)\n- **Augmented** = 4 + 4. Floating, unsettled. (C E G♯)' },
        { type: 'see', title: 'Compare them', body: 'All four built on note 1 of your key.', show: { compare: [{ label: 'Major', chord: '1', voicing: 'close' }, { label: 'Minor', chord: '1:m', voicing: 'close' }, { label: 'Diminished', chord: '1:dim', voicing: 'close' }, { label: 'Augmented', chord: '1:aug', voicing: 'close' }] } },
        { type: 'play', title: 'Play all four', body: 'Right hand fingers 1, 3 and 5. Only the middle or top note moves.', hand: 'R', mode: 'wait', target: { chords: ['1', '1:m', '1:dim', '1:aug'], voicing: 'close', beats: 2 } },
        { type: 'quiz', title: 'Quick check', question: 'A minor triad is…', options: ['4 half steps then 3', '3 half steps then 4', '3 then 3'], answer: 1, explain: 'Minor = 3 + 4. Major is the other way round: 4 + 3.' },
        { type: 'apply', title: 'Major and minor in a carol', body: 'We Wish You a Merry Christmas bar 6 uses the minor chord on note 6. Hear how it softens the line, then goes on.', song: 'we-wish-you', from: 5, to: 8, chords: ['3:7', '6:m', [['4', 1], ['5:7', 2]], '1'] },
      ] },
    { id: 'b-triads-2', title: 'Inversions: turning chords upside down', minutes: 10, goal: 'Play any triad in root position, 1st and 2nd inversion, and move between chords smoothly.',
      steps: [
        { type: 'read', title: 'Same notes, different order', body: '- **Root position**: the root is at the bottom (C E G).\n- **1st inversion**: the 3rd is at the bottom (E G C).\n- **2nd inversion**: the 5th is at the bottom (G C E).\n\nWhy bother? Inversions let your hand stay in one place. Instead of jumping from C to F to G, you move one or two fingers.\n\nA **slash chord** like C/E means "C chord with E in the bass". In numbers: 1/3.' },
        { type: 'see', title: 'Smooth 1 - 4 - 5 - 1', body: 'Notice how little the hand moves when inversions are used.', show: { progression: ['1', '4/1', '5/2', '1'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play 1 - 4 - 1 - 5 - 1', body: 'Keep your thumb near note 1. Move only the fingers that must move.', hand: 'R', mode: 'wait', target: { chords: ['1', '4', '1', '5', '1'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Inversions in Jesus Loves Me', body: 'Play the chords with your right hand close together, and the root in your left hand. Your right hand should hardly move.', song: 'jesus-loves-me', from: 1, to: 8, chords: ['1', '1', '4', [['4', 1], ['1', 3]], '1', [['1', 2], ['5:7', 2]], [['4', 2], ['1', 2]], [['1', 1], ['5:7', 1], ['1', 2]]] },
      ] },
  ],
};
