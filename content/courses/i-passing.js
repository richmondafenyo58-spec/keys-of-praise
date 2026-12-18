export default {
  id: 'i-passing', level: 'intermediate', title: 'Passing chords, walk-ups and turnarounds', blurb: 'The little chords between the big chords.',
  lessons: [
    { id: 'i-passing-1', title: 'Passing diminished chords', minutes: 10, goal: 'Join two chords with a passing °7 chord.',
      steps: [
        { type: 'read', title: 'A half step below the next chord', body: 'A **passing chord** lasts one or two beats and joins two main chords. The favourite is the diminished 7 a half step below the next chord:\n- **1 → ♯1°7 → 2m7** (bass walks up 1, ♯1, 2)\n- **2m7 → ♯2°7 → 3m7** (or 1/3)\n- **4 → ♯4°7 → 1/5** (the classic hymn walk-up)\n- **5 → ♯5°7 → 6m**' },
        { type: 'see', title: '4 → ♯4°7 → 1/5', body: 'The bass climbs 4, ♯4, 5.', show: { progression: ['4', '#4:dim7', '1/5', '5:7', '1'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play the walk-ups', body: '1 - ♯1°7 - 2m7, then 4 - ♯4°7 - 1/5.', hand: 'both', mode: 'wait', target: { chords: ['1', '#1:dim7', '2:m7', '5:7', '4', '#4:dim7', '1/5', '5:7', '1'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'In Amazing Grace', body: 'Bar 11: 4 then ♯4°7 on beat 3, landing on 1/5 in bar 12. Bar 1: 1 then ♯1°7, landing on 2m9.', song: 'amazing-grace', from: 9, to: 12, chords: [[['1', 2], ['#1:dim7', 1]], '2:m9', [['4', 2], ['#4:dim7', 1]], '1/5'] },
      ] },
    { id: 'i-passing-2', title: 'Walk-ups, walk-downs and turnarounds', minutes: 12, goal: 'Move the bass smoothly and turn a song around to the top.',
      steps: [
        { type: 'read', title: 'Walking the bass', body: '- **Walk up**: 1 - 2m7 - 1/3 - 4. The bass climbs 1, 2, 3, 4.\n- **Walk down**: 1 - 5/7 - 6m - 1/5 - 4. The bass falls 1, 7, 6, 5, 4.\n- **Turnaround**: chords at the end of a line that lead back to 1: **1 - 6m - 2m - 5**, or the gospel version with secondary dominants **1 - 6⁷ - 2⁷ - 5⁷**, or **3m7 - 6⁷ - 2m7 - 5⁷**.' },
        { type: 'see', title: 'Walk down', body: 'Listen to the bass falling.', show: { progression: ['1', '5/7', '6:m', '1/5', '4', '1/3', '2:m7', '5:7'], voicing: 'close', beats: 2 } },
        { type: 'see', title: 'Gospel turnaround', body: '1 - 6⁷ - 2⁷ - 5⁷ - 1.', show: { progression: ['1', '6:7', '2:7', '5:7', '1'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play the turnaround', body: 'Two beats each, then try 3m7 - 6⁷ - 2m7 - 5⁷.', hand: 'both', mode: 'tempo', tempo: 80, target: { chords: ['1', '6:7', '2:7', '5:7', '3:m7', '6:7', '2:m7', '5:7', '1'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Walk up in Jingle Bells', body: 'Bars 1 to 5: the bass climbs 1, 2, 3 and the 1⁷/3 pushes into the 4 chord.', song: 'jingle-bells', from: 1, to: 5, chords: ['1', '2:m9', '1/3', '1:7/3', '4'] },
        { type: 'apply', title: 'Turnaround at the end of Amazing Grace', body: 'Bar 15: hold 1 while the singers hold "see". Bar 16 (the gap): 6⁷, 2⁷, 5⁷, one beat each, and you are back at the top for the next verse.', song: 'amazing-grace', from: 15, to: 16, chords: ['1', [['6:7', 1], ['2:7', 1], ['5:7', 1]]] },
      ] },
  ],
};
