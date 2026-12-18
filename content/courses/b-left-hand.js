export default {
  id: 'b-left-hand', level: 'beginner', title: 'Simple left-hand patterns', blurb: 'Root notes, 1-5, 1-5-8 and octaves: a strong left hand under every song.',
  lessons: [
    { id: 'b-left-hand-1', title: 'Root, 1-5 and octaves', minutes: 8, goal: 'Play a steady bass under any chord.',
      steps: [
        { type: 'read', title: 'The left hand plays the foundation', body: 'Start simple. Under each chord the left hand plays:\n- **Root only**: the chord\'s name note, held. (C chord: play C.)\n- **Octave**: the root with thumb and little finger together. Strong and full.\n- **1-5**: the root, then the 5th above it. (C then G.) Gives movement.\n\nKeep the left hand below middle C so it does not crowd the right hand.' },
        { type: 'see', title: 'Root and 5th under each chord', body: 'The left hand plays 1 and 5 of each chord.', show: { progression: ['1', '4', '5', '1'], voicing: 'spread', beats: 4 } },
        { type: 'play', title: 'Octaves under 1 - 4 - 5 - 1', body: 'Left hand octaves on beat 1, right hand chords.', hand: 'both', mode: 'tempo', tempo: 70, target: { chords: ['1', '4', '5', '1'], voicing: 'gospel', beats: 4 } },
        { type: 'apply', title: 'A strong bass for Amazing Grace', body: 'In 3/4 play the root on beat 1 and the 5th on beat 3, or an octave on beat 1.', song: 'amazing-grace', from: 1, to: 8, chords: ['1', '1', '4', '1', '1', '1', '5', '5'] },
      ] },
    { id: 'b-left-hand-2', title: 'The 1-5-8 pattern', minutes: 8, goal: 'Play the flowing 1-5-8 pattern for worship songs.',
      steps: [
        { type: 'read', title: '1-5-8', body: 'Play the root (1), the 5th (5) and the octave (8) one after another, with fingers 5, 2 and 1.\n\nIn 4/4: 1 on beat 1, 5 on beat 2, 8 on beat 3 (hold). Or keep it rolling: 1-5-8-5.\n\nThis is the most-used left-hand pattern in slow worship.' },
        { type: 'see', title: 'The 1-5-8 shape', body: 'Root, 5th, octave.', show: { notes: ['1', '5', '1'] } },
        { type: 'play', title: 'Roll it', body: 'Left hand only: 1-5-8-5 on note 1.', hand: 'L', mode: 'tempo', tempo: 70, target: { notes: [['1', -1, 1], ['5', -1, 1], ['1', 0, 1], ['5', -1, 1], ['1', -1, 1], ['5', -1, 1], ['1', 0, 2]] } },
        { type: 'apply', title: '1-5-8 under Silent Night', body: 'Silent Night is in 6/8: play 1-5-8 as six even notes per bar (1-5-8-5-8-5).', song: 'silent-night', from: 1, to: 4, chords: ['1', '1', '5:7', '1'] },
      ] },
  ],
};
