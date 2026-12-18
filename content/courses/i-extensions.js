export default {
  id: 'i-extensions', level: 'intermediate', title: 'Extensions: 9, 11, 13, add9, 6, 6/9, sus', blurb: 'Colour notes that make chords sound like church.',
  lessons: [
    { id: 'i-extensions-1', title: 'Colour notes', minutes: 12, goal: 'Add 9ths, 6ths, sus and 13ths to the chords you know.',
      steps: [
        { type: 'read', title: 'Notes above the octave', body: 'Count past 8: the **9** is note 2, the **11** is note 4, the **13** is note 6, just an octave higher.\n- **add9**: triad + 9 (no 7th). The open worship sound. (Cadd9: C E G D)\n- **6**: triad + 6. Sweet, old gospel. (C6: C E G A). **6/9** adds both: C E A D.\n- **9**, **m9**, **maj9**: a 7th chord + 9.\n- **13**: a dominant 7 + 13 (usually 1, 3, ♭7 and 13 on top). Rich pull home.\n- **sus4**: the 3rd replaced by the 4th: it "waits" to resolve. **sus2**: the 3rd replaced by the 2nd.\n- **9sus4** on the 5 chord is the famous gospel "4 over 5".' },
        { type: 'see', title: 'The 1 chord, five colours', body: 'Same job, different colour.', show: { compare: [{ label: 'add9', chord: '1:add9', voicing: 'close' }, { label: '6', chord: '1:6', voicing: 'close' }, { label: '6/9', chord: '1:69', voicing: 'close' }, { label: 'maj9', chord: '1:maj9', voicing: 'close' }, { label: 'sus2', chord: '1:sus2', voicing: 'close' }] } },
        { type: 'see', title: 'The 5 chord, four colours', body: 'From plain to full gospel.', show: { progression: ['5:7', '5:9', '5:13', '5:9sus4', '1:69'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play the colours', body: 'Play each chord, then resolve to 1.', hand: 'both', mode: 'wait', target: { chords: ['1:add9', '4:maj9', '5:9sus4', '5:13', '1:69'], voicing: 'close', beats: 2 } },
        { type: 'quiz', title: 'Quick check', question: 'The 9th is the same letter as which note?', options: ['Note 2', 'Note 4', 'Note 6'], answer: 0, explain: '9 = 8 + 1, so it is note 2 an octave up.' },
        { type: 'apply', title: 'Silent Night with colours', body: 'add9, 6, 9sus4, maj9 and 6/9: the melody note is inside each chord.', song: 'silent-night', from: 1, to: 8, chords: ['1:add9', '1:6', '5:9sus4', '1:add9', '4:maj9', '1:69', '4:6', '1:sus2'] },
      ] },
  ],
};
