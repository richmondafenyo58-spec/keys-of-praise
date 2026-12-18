export default {
  id: 'p-reharm-pro', level: 'pro', title: 'Advanced reharmonization', blurb: 'A new chord on every melody note, approach chords and constant structures.',
  lessons: [
    { id: 'p-reharm-pro-1', title: 'Busy reharmonization', minutes: 15, goal: 'Reharmonize a full hymn with moving chords that still fit the melody.',
      steps: [
        { type: 'read', title: 'Three pro techniques', body: '- **Approach chords**: before any target chord, play the chord a half step above or below it with the same shape (♭2maj7 → 1maj7, or ♭3m7 → 2m7).\n- **Dominant approach**: before any chord, play its 5⁷ or its tritone sub. Every chord can have its own lead-in.\n- **Constant structure**: move one chord shape (for example maj7) down by steps while the melody holds a note that fits each one.\n\nAlways check: the melody note on the strong beat must be in the chord.' },
        { type: 'see', title: 'Approach chords', body: '♭3m7 → 2m7, ♭2⁷ → 1maj7.', show: { progression: ['b3:m7', '2:m7', 'b2:7', '1:maj7'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play the approaches', body: 'Then ♭7maj7 → ♭6maj7 → 1 for a constant-structure slide.', hand: 'both', mode: 'wait', target: { chords: ['b3:m7', '2:m7', 'b2:7', '1:maj7', 'b7:maj7', 'b6:maj7', '1:maj7'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Jesus Loves Me, fully reharmonized', body: 'Every bar has new chords, and the melody note sung on each bar\'s first beat is inside its chord.', song: 'jesus-loves-me', from: 1, to: 8, chords: ['1:maj9', '6:m9', '4:maj7', [['2:m9', 1], ['5:13', 1], ['1:maj7', 2]], '3:m7', [['6:m7', 2], ['5:7sus4', 2]], [['4:maj9', 2], ['3:m7', 2]], [['6:m9', 1], ['2:m9', 0.5], ['5:9', 0.5], ['1:69', 2]]] },
        { type: 'apply', title: 'Deck the Halls with approach chords', body: 'Bar 2: 1, then ♭3¹³ on beat 4 (the tritone sub of 6⁷, with the melody note as its 13th) sliding into 2m7/5 in bar 3.', song: 'deck-the-halls', from: 1, to: 4, chords: ['1:6', [['1', 3], ['b3:13', 1]], [['2:m7/5', 2], ['1/3', 2]], [['1', 1], ['b2:7', 1], ['1:69', 2]]] },
      ] },
  ],
};
