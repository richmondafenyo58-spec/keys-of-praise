export default {
  id: 'a-chromatic', level: 'advanced', title: 'Chromatic movement', blurb: 'Slides, moving inner voices and chromatic bass lines.',
  lessons: [
    { id: 'a-chromatic-1', title: 'Slides and moving lines', minutes: 12, goal: 'Add chromatic slides and moving inner lines to held chords.',
      steps: [
        { type: 'read', title: 'Three chromatic tricks', body: '- **Half-step slide**: play the chord a half step above (or below) the target for a split second, then slide into it. ♭2maj7 → 1 is the most common.\n- **Moving inner line (line cliché)**: hold a chord and move one note up by half steps: 1 → 1+ (♯5) → 1⁶ → 1⁷. It brings a long chord to life and leads into the 4 chord.\n- **Chromatic bass**: walk the bass by half steps between chords: 1 → 1/3... or 4 → ♯4°7 → 1/5.' },
        { type: 'see', title: 'Line cliché on the 1 chord', body: 'The 5th rises: 5, ♯5, 6, ♭7. Then the 4 chord.', show: { progression: ['1', '1:aug', '1:6', '1:7', '4'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play the line cliché', body: 'Keep the root and 3rd still. Only one finger moves.', hand: 'both', mode: 'wait', target: { chords: ['1', '1:aug', '1:6', '1:7', '4'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Half-step slides', body: '♭2maj7 → 1maj7, then ♭6⁷ → 5⁷ → 1.', hand: 'both', mode: 'wait', target: { chords: ['b2:maj7', '1:maj7', 'b6:7', '5:7', '1'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Line cliché in Amazing Grace', body: 'Bars 1 to 4 hold the 1 chord shape while one note climbs: 1, 1+, 1⁶, 1⁷. Each chord still contains the melody note.', song: 'amazing-grace', from: 1, to: 4, chords: ['1', '1:aug', '1:6', '1:7'] },
        { type: 'apply', title: 'Chromatic slide in Jingle Bells', body: 'Bar 16: 1, then a quick ♭2maj7 slide, then home.', song: 'jingle-bells', from: 15, to: 16, chords: [[['5:9sus4', 2], ['5:7', 2]], [['1:69', 2], ['b2:maj7', 1], ['1:69', 1]]] },
      ] },
  ],
};
