export default {
  id: 'a-ear', level: 'advanced', title: 'Ear training basics', blurb: 'Find the key, hear the bass, and catch songs by ear.',
  lessons: [
    { id: 'a-ear-1', title: 'Hearing chords and bass lines', minutes: 12, goal: 'Find the key and the main chords of a song by ear.',
      steps: [
        { type: 'read', title: 'How to catch a song', body: '1. **Find the key**: hum the note the song ends on. Find it on the keyboard: that is usually note 1.\n\n2. **Follow the bass**: the bass note tells you the chord number most of the time.\n\n3. **Hear the quality**: major sounds bright, minor sounds soft, 7 sounds like it wants to move.\n\n4. **Guess with the numbers**: most songs use 1, 4, 5 and 6m. Try those first.' },
        { type: 'quiz', title: 'Listen', question: 'Listen to this chord. Major or minor?', show: { chord: '1:m', voicing: 'close' }, options: ['Major', 'Minor'], answer: 1, explain: 'It is minor: the 3rd is a half step lower, so it sounds soft.' },
        { type: 'quiz', title: 'Listen', question: 'Which chord wants to move home?', show: { progression: ['1', '5:7'], voicing: 'close', beats: 2 }, options: ['The first', 'The second'], answer: 1, explain: 'The second is 5⁷. The 7th makes it pull back to 1.' },
        { type: 'play', title: 'Play by ear: Jesus Loves Me', body: 'Hum the first line, then find the melody notes. It starts on note 5.', hand: 'R', mode: 'wait', target: { song: 'jesus-loves-me', part: 'melody', from: 1, to: 4 } },
        { type: 'apply', title: 'Find the chords of Silent Night', body: 'Before looking at the chords, hum the line and guess: 1, 4 or 5? Then check.', song: 'silent-night', from: 1, to: 8, chords: ['1', '1', '5:7', '1', '4', '1', '4', '1'] },
      ] },
  ],
};
