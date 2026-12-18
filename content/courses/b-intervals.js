export default {
  id: 'b-intervals', level: 'beginner', title: 'Intervals', blurb: 'The distance between two notes, and how to hear it.',
  lessons: [
    { id: 'b-intervals-1', title: 'Counting the distance', minutes: 10, goal: 'Name and hear the intervals from 1 to 8.',
      steps: [
        { type: 'read', title: 'What an interval is', body: 'An **interval** is the distance between two notes. Count the scale notes from the bottom note to the top note.\n- 1 to 2: a **2nd** (2 half steps)\n- 1 to 3: a **major 3rd** (4 half steps). One half step smaller is a **minor 3rd** (3 half steps).\n- 1 to 4: a **perfect 4th** (5 half steps)\n- 1 to 5: a **perfect 5th** (7 half steps)\n- 1 to 6: a **major 6th** (9 half steps)\n- 1 to 7: a **major 7th** (11 half steps). One half step smaller is a **minor 7th** (10).\n- 1 to 8: an **octave** (12 half steps)' },
        { type: 'read', title: 'Songs that help you hear them', body: '- **2nd**: "Hap-py birth-day" (the first two different notes)\n- **Major 3rd**: "Oh when the saints" (Oh-when)\n- **Minor 3rd, going down**: "Je-sus loves me" (Je-sus)\n- **Perfect 4th**: "A-maz-ing grace" (A-maz)\n- **Perfect 5th**: "Twin-kle twin-kle" (the second twin-kle)\n- **Major 6th**: "My Bon-nie lies o-ver the o-cean" (My Bon-)' },
        { type: 'see', title: 'Major 3rd and perfect 5th', body: 'The two intervals inside every major chord.', show: { compare: [{ label: 'Major 3rd (1 to 3)', notes: ['1', '3'] }, { label: 'Perfect 5th (1 to 5)', notes: ['1', '5'] }, { label: 'Perfect 4th (1 to 4)', notes: ['1', '4'] }] } },
        { type: 'play', title: 'Play the intervals from 1', body: 'Play note 1, then each note above it: 2, 3, 4, 5, 6, 7, 8. Listen to each distance.', hand: 'R', mode: 'wait', target: { notes: [['1', 0, 1], ['2', 0, 1], ['1', 0, 1], ['3', 0, 1], ['1', 0, 1], ['4', 0, 1], ['1', 0, 1], ['5', 0, 1], ['1', 0, 1], ['6', 0, 1], ['1', 0, 1], ['7', 0, 1], ['1', 0, 1], ['1', 1, 1]] } },
        { type: 'quiz', title: 'Quick check', question: 'How many half steps are in a perfect 5th?', options: ['5', '7', '4'], answer: 1, explain: 'A perfect 5th is 7 half steps, for example C up to G.' },
        { type: 'apply', title: 'The 4th that opens Amazing Grace', body: '"A-maz-ing" jumps from note 5 below up to note 1: a perfect 4th. Play the pickup and bar 1 and hear it.', song: 'amazing-grace', from: 1, to: 2, chords: ['1', '1'] },
      ] },
  ],
};
