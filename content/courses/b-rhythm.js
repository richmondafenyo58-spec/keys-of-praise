export default {
  id: 'b-rhythm', level: 'beginner', title: 'Rhythm and time signatures', blurb: '4/4, 3/4, 6/8 and the highlife feel.',
  lessons: [
    { id: 'b-rhythm-1', title: '4/4, 3/4 and 6/8', minutes: 10, goal: 'Count and feel the three time signatures used in church.',
      steps: [
        { type: 'read', title: 'Counting beats', body: 'The **time signature** tells you how many beats are in each bar.\n- **4/4**: count 1 2 3 4. Most worship and gospel songs.\n- **3/4**: count 1 2 3. The waltz feel of many hymns (Amazing Grace). Bass on 1, chord on 2 and 3.\n- **6/8**: count 1 2 3 4 5 6, with strong beats on 1 and 4. It feels like two big swaying beats. Silent Night and many slow gospel songs. (Slow gospel in **12/8** is the same feel with four big beats.)' },
        { type: 'see', title: 'Hymn waltz in 3/4', body: 'Bass on 1, chord on 2 and 3.', show: { progression: ['1', '4', '5', '1'], voicing: 'close', beats: 3 } },
        { type: 'play', title: 'Play 3/4', body: 'Left hand root on beat 1, right hand chord on beats 2 and 3.', hand: 'both', mode: 'tempo', tempo: 90, target: { song: 'amazing-grace', part: 'chords', from: 1, to: 8 } },
        { type: 'apply', title: '6/8 in Silent Night', body: 'Count 1-2-3-4-5-6. Left hand on 1 and 4, right hand gently on the other beats.', song: 'silent-night', from: 1, to: 8, chords: ['1', '1', '5:7', '1', '4', '1', '4', '1'] },
      ] },
    { id: 'b-rhythm-2', title: 'The highlife praise feel', minutes: 10, goal: 'Play a simple highlife praise groove.',
      steps: [
        { type: 'read', title: 'Highlife on keys', body: 'Highlife is the happy Ghanaian dance rhythm heard in praise songs. Feels vary from band to band; here is a common starting point in 4/4:\n- **Left hand**: bass on beat 1, on the "and" of 2, and on beat 4. (Count "1 and 2 AND 3 and 4": hit 1, the AND after 2, and 4.)\n- **Right hand**: short, bouncy chords on the "and" of every beat, off the beat, like a guitar.\n\nKeep the right hand light and short. The bass and drums carry the beat.' },
        { type: 'see', title: 'A typical praise loop', body: 'Highlife praise often sits on 1, 4 and 5, or loops 1 - 4 - 5 - 4.', show: { progression: ['1', '4', '5', '4'], voicing: 'close', beats: 4 } },
        { type: 'play', title: 'Groove on 1 - 4 - 5 - 4', body: 'Play steady chords first, then add the off-beat bounce.', hand: 'both', mode: 'tempo', tempo: 100, target: { chords: ['1', '4', '5', '4', '1', '4', '5', '1'], voicing: 'close', beats: 4 } },
        { type: 'apply', title: 'Highlife Jingle Bells', body: 'Play the Jingle Bells chorus with the highlife bass and off-beat chords. Children love it at a Christmas service.', song: 'jingle-bells', from: 1, to: 8, chords: ['1', '1', '1', '1', '4', [['4', 1], ['1', 3]], [['1', 2], ['2:7', 2]], '5:7'] },
      ] },
  ],
};
