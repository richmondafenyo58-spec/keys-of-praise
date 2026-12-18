export default {
  id: 'a-endings', level: 'advanced', title: 'Endings and tags', blurb: 'Finish a song so the church says "Amen".',
  lessons: [
    { id: 'a-endings-1', title: 'Five church endings', minutes: 12, goal: 'End any song with a tag and a strong final chord.',
      steps: [
        { type: 'read', title: 'Endings', body: '- **The walk-up**: 4 - ♯4°7 - 1/5 - 5⁷ - 1.\n- **The tag**: repeat the last line two or three times, changing the chords each time: 3m7 - 6⁷ - 2m7 - 5⁷ - 1.\n- **The "Amen"**: 4 - 4m6 - 1.\n- **The triumphant**: ♭6 - ♭7 - 1.\n- **The slide**: ♭2maj7 - 1maj7 (or ♭7 - ♭2maj7 - 1).\n\nOn the very last chord, try 1 6/9 or 1 add9 with a big octave bass.' },
        { type: 'see', title: 'Tag and walk-up', body: '3m7 - 6⁷ - 2m7 - 5⁷, then 4 - ♯4°7 - 1/5 - 5⁷ - 1.', show: { progression: ['3:m7', '6:7', '2:m7', '5:7', '4', '#4:dim7', '1/5', '5:7', '1:69'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play the five endings', body: 'One after another.', hand: 'both', mode: 'wait', target: { chords: ['4', '#4:dim7', '1/5', '5:7', '1', '4', '4:m6', '1', 'b6', 'b7', '1', 'b2:maj7', '1:maj7'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'End Amazing Grace', body: 'Bar 11: 4 then ♯4°7 (the melody note is inside it). Bar 12: 1/5. Bar 14: 1/3 then 2m7. Bar 16: 5⁷ to 1 6/9.', song: 'amazing-grace', from: 11, to: 16, chords: [[['4', 2], ['#4:dim7', 1]], '1/5', '1', [['1/3', 2], ['2:m7', 1]], '1', [['5:7', 1.5], ['1:69', 1.5]]] },
        { type: 'apply', title: 'A tag for We Wish You', body: 'Repeat the last two bars with the tag chords: 6m7 then 2⁷, 5⁷, and 1.', song: 'we-wish-you', from: 6, to: 8, chords: ['6:m7', [['2:7', 1], ['5:7', 2]], '1:69'] },
      ] },
  ],
};
