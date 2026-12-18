export default {
  id: 'a-reharm-basics', level: 'advanced', title: 'Reharmonization: the moves', blurb: 'Keep the melody, change the chord. The eight moves every gospel pianist uses.',
  lessons: [
    { id: 'a-reharm-basics-1', title: 'The one rule and the safe moves', minutes: 12, goal: 'Reharmonize a hymn line using richer chords and family swaps.',
      steps: [
        { type: 'read', title: 'The one rule', body: '**Reharmonizing** means keeping the melody the same and changing the chord underneath it.\n\nThe one rule: **the melody note must belong to the new chord**, as its root, 3rd, 5th, 7th, 9th, 11th or 13th.\n\nThe safe moves:\n- **Same chord, richer**: add colour (add9, maj7, 6, 9, sus). Its job stays the same.\n- **Swap for a family member**: chords that share two notes can stand in for each other. 1 can become 3m or 6m. 4 can become 2m. 5 can become 7m7♭5 or 3m.' },
        { type: 'see', title: 'One melody note, many chords', body: 'Melody on note 1 with the 1, 4, 6m, 2m7 and 4maj9 chords under it.', show: { progression: ['1@1', '4@1', '6:m@1', '2:m7@1', '4:maj9@1', 'b6:maj7@1'], voicing: 'melody', beats: 2 } },
        { type: 'play', title: 'Play them', body: 'Keep note 1 on top with your little finger.', hand: 'both', mode: 'wait', target: { chords: ['1@1', '4@1', '6:m@1', '2:m7@1', '4:maj9@1'], voicing: 'melody', beats: 2 } },
        { type: 'apply', title: 'Family swaps in Amazing Grace', body: 'Bar 2 uses 3m (family of 1), bar 4 uses 1/5, bar 5 uses 6m.', song: 'amazing-grace', from: 1, to: 8, chords: ['1', '3:m', '4', '1/5', '6:m', '3:m', '5', '5'] },
      ] },
    { id: 'a-reharm-basics-2', title: 'The special moves', minutes: 14, goal: 'Use minor-as-major, borrowed chords, tritone slides, passing diminished and lead-ins.',
      steps: [
        { type: 'read', title: 'Six special moves', body: '- **Minor played as major**: 2m → 2⁷ (pulls to 5), 3m → 3⁷ (pulls to 6m), 6m → 6⁷ (pulls to 2m). The most common gospel trick.\n- **Major played as 7**: 1 → 1⁷ pulls to 4.\n- **Borrowed from minor**: 4m6 (the "Amen" sound), ♭6, ♭7, ♭3.\n- **Tritone slide**: replace 5⁷ with ♭2⁷. The bass slides down a half step into 1.\n- **Passing diminished**: a °7 chord a half step below the next chord.\n- **Lead-in (2-5)**: before any chord, play its own 2 and 5.\n\nThe full key-by-key lists are in the section "Reharmonization, key by key".' },
        { type: 'see', title: 'Hear each move', body: '6⁷ → 2m7, 4m6 → 1, ♭2⁷ → 1, ♯4°7 → 1/5.', show: { progression: ['6:7', '2:m7', '4:m6', '1', 'b2:7', '1', '#4:dim7', '1/5'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play the moves', body: 'Two beats each.', hand: 'both', mode: 'wait', target: { chords: ['1', '6:7', '2:m7', '5:7', 'b2:7', '1', '4', '4:m6', '1'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Amazing Grace, gospel style', body: 'Bar 2: 1⁷/3. Bar 6: 3m7 then 6⁷sus4. Bar 7: 2m11. Bar 8: 5 9sus4.', song: 'amazing-grace', from: 1, to: 8, chords: ['1:add9', '1:7/3', '4:maj9', '1/5', '6:m9', [['3:m7', 2], ['6:7sus4', 1]], '2:m11', '5:9sus4'] },
        { type: 'apply', title: 'Silent Night, gospel style', body: 'Notice 2m7/5 under "All is calm" and 4m6 to 6/9 at the very end.', song: 'silent-night', from: 1, to: 12, chords: ['1:add9', '1:maj7', '2:m7/5', '1:add9', '4:maj7', '1/3', '4:maj9', [['1', 1.5], ['6:m7', 1.5]], '5:9sus4', [['1:add9', 1.5], ['1:7', 1.5]], [['1/5', 1.5], ['5:7', 1.5]], [['4:m6', 1.5], ['1:69', 1.5]]] },
      ] },
  ],
};
