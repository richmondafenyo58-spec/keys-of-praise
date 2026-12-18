export default {
  id: 'a-tritone', level: 'advanced', title: 'Tritone substitution', blurb: 'Swap a 7 chord for the one a ♭5 away, and the bass slides by half steps.',
  lessons: [
    { id: 'a-tritone-1', title: '♭2⁷ instead of 5⁷', minutes: 10, goal: 'Use tritone substitutes for the 5 chord and for secondary dominants.',
      steps: [
        { type: 'read', title: 'Why it works', body: 'The two most important notes of a 7 chord are its **3rd and 7th**. G7 has B and F. D♭7 has F and C♭ (= B). Same two notes!\n\nSo D♭7 can replace G7. It is 6 half steps (a **tritone**) away. Instead of the bass jumping G → C, it slides D♭ → C.\n\nIt works for any 7 chord: replace **2⁷ with ♭6⁷**, **6⁷ with ♭3⁷**, **3⁷ with ♭7⁷**, **1⁷ with ♭5⁷**.' },
        { type: 'see', title: '2m7 - 5⁷ - 1 vs 2m7 - ♭2⁷ - 1', body: 'Listen to the bass slide down by half steps: 2, ♭2, 1.', show: { progression: ['2:m7', '5:7', '1:maj7', '2:m7', 'b2:7', '1:maj7'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play both', body: 'Then try ♭2 9 or ♭2 7♯11 for more colour.', hand: 'both', mode: 'wait', target: { chords: ['2:m7', 'b2:7', '1:maj7', '6:m7', 'b6:7', '5:7', 'b2:9', '1:69'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'End of Jingle Bells', body: 'Bar 15: 5⁷, then ♭2⁷♯11 on beat 3 (the melody note is its 3rd) slides down into 1.', song: 'jingle-bells', from: 15, to: 16, chords: [[['5:7', 2], ['b2:7#11', 2]], '1:69'] },
        { type: 'apply', title: 'Tritone sub for 2⁷ in We Wish You', body: 'Bar 3: ♭6 7♯11 replaces 2⁷ (the melody note is its ♯11). It slides down into the 5 chord.', song: 'we-wish-you', from: 1, to: 4, chords: ['1', '4', 'b6:7#11', '5'] },
      ] },
  ],
};
