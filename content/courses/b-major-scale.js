export default {
  id: 'b-major-scale', level: 'beginner', title: 'The major scale', blurb: 'The formula behind every key, in all 12 keys.',
  lessons: [
    { id: 'b-major-scale-1', title: 'The major scale formula', minutes: 8, goal: 'Build the major scale from any note.',
      steps: [
        { type: 'read', title: 'Do re mi', body: 'The major scale is the "do re mi" sound. It has 7 notes, numbered **1 to 7**, then 1 again.\n\nThe pattern of steps is always the same:\n\n**W W H W W W H** (W = whole step, H = half step)\n\nStart on any key, follow the pattern, and you get that key\'s major scale. That is how every key works.' },
        { type: 'see', title: 'The major scale in your key', body: 'Change the key and watch the pattern stay the same.', show: { scale: 'major', root: '1', octaves: 1 } },
        { type: 'play', title: 'Play it', body: 'Right hand, up and down. In C: thumb on C, D, E (1 2 3), cross the thumb under to F, then 1 2 3 4 5.', hand: 'R', mode: 'wait', target: { scale: 'major', root: '1', octaves: 1, direction: 'updown' } },
        { type: 'play', title: 'Left hand too', body: 'Left hand in C: 5 4 3 2 1 (C to G), cross finger 3 over to A, then 2 1.', hand: 'L', mode: 'wait', target: { scale: 'major', root: '1', octaves: 1, direction: 'updown' } },
        { type: 'quiz', title: 'Quick check', question: 'Where are the half steps in a major scale?', options: ['Between notes 3-4 and 7-8', 'Between notes 1-2 and 5-6', 'There are none'], answer: 0, explain: 'W W H W W W H: the half steps are 3 to 4 and 7 to 1.' },
        { type: 'apply', title: 'The scale is the melody', body: 'Hymn melodies are made of scale notes. Amazing Grace uses notes 5, 1, 2, 3 and 6. Play the melody of line 1 over the chords.', song: 'amazing-grace', from: 1, to: 4, chords: ['1', '1', '4', '1'] },
      ] },
    { id: 'b-major-scale-2', title: 'All 12 major scales', minutes: 15, goal: 'Play the major scale in every key, with good fingering.',
      steps: [
        { type: 'read', title: 'Sharp keys and flat keys', body: 'Each key has its own set of black keys (its **key signature**).\n- Sharp keys, adding one sharp each time: G (1), D (2), A (3), E (4), B (5), F♯ (6).\n- Flat keys, adding one flat each time: F (1), B♭ (2), E♭ (3), A♭ (4), D♭ (5), G♭ (6).\n\nThe order sharps are added: F C G D A E B. Flats: B E A D G C F.' },
        { type: 'read', title: 'Fingering for every key', body: '1 = thumb, 5 = little finger. One octave going up.\n- **C, G, D, A, E**: right 1 2 3 1 2 3 4 5; left 5 4 3 2 1 3 2 1\n- **B**: right 1 2 3 1 2 3 4 5; left 4 3 2 1 4 3 2 1\n- **F**: right 1 2 3 4 1 2 3 4; left 5 4 3 2 1 3 2 1\n- **B♭**: right 4 1 2 3 1 2 3 4; left 3 2 1 4 3 2 1 3\n- **E♭**: right 3 1 2 3 4 1 2 3; left 3 2 1 4 3 2 1 3\n- **A♭**: right 3 4 1 2 3 1 2 3; left 3 2 1 4 3 2 1 3\n- **D♭**: right 2 3 1 2 3 4 1 2; left 3 2 1 4 3 2 1 3\n- **G♭ / F♯**: right 2 3 4 1 2 3 1 2; left 4 3 2 1 3 2 1 4\n\nThe rule behind it: the thumb stays on white keys.' },
        { type: 'see', title: 'Try different keys', body: 'Pick a key with the key button and look at which black keys it uses.', show: { scale: 'major', root: '1', octaves: 1 } },
        { type: 'play', title: 'Two octaves', body: 'Choose a new key each day. Two octaves, hands separately, then together.', hand: 'both', mode: 'tempo', tempo: 60, target: { scale: 'major', root: '1', octaves: 2, direction: 'updown' } },
        { type: 'apply', title: 'Play a carol in a new key', body: 'Change the key, then play Silent Night line 1. The numbers stay the same in every key: only the keys you press change.', song: 'silent-night', from: 1, to: 4, chords: ['1', '1', '5:7', '1'] },
      ] },
  ],
};
