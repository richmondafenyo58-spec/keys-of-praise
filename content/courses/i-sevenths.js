export default {
  id: 'i-sevenths', level: 'intermediate', title: '7th chords', blurb: 'maj7, m7, 7, m7♭5 and °7: the sound of modern gospel and worship.',
  lessons: [
    { id: 'i-sevenths-1', title: 'The five 7th chords', minutes: 10, goal: 'Build any 7th chord from a triad.',
      steps: [
        { type: 'read', title: 'Add one more 3rd on top', body: 'A **7th chord** is a triad plus the 7th note. Five kinds matter:\n- **maj7** = major triad + major 7th (a half step below the root). Soft, modern. (Cmaj7: C E G B)\n- **7** (dominant 7) = major triad + flat 7th. Pulls strongly to the chord a 5th below. (C7: C E G B♭)\n- **m7** = minor triad + flat 7th. Smooth, warm. (Cm7: C E♭ G B♭)\n- **m7♭5** (half-diminished) = diminished triad + flat 7th. (Cm7♭5: C E♭ G♭ B♭)\n- **°7** (diminished 7) = diminished triad + double-flat 7th; every gap is 3 half steps. (C°7: C E♭ G♭ B𝄫, played as A)' },
        { type: 'see', title: 'Compare them', body: 'All on note 1 of your key.', show: { compare: [{ label: 'maj7', chord: '1:maj7', voicing: 'close' }, { label: '7', chord: '1:7', voicing: 'close' }, { label: 'm7', chord: '1:m7', voicing: 'close' }, { label: 'm7♭5', chord: '1:m7b5', voicing: 'close' }, { label: '°7', chord: '1:dim7', voicing: 'close' }] } },
        { type: 'play', title: 'Play all five', body: 'Right hand, four fingers: 1 2 3 5.', hand: 'R', mode: 'wait', target: { chords: ['1:maj7', '1:7', '1:m7', '1:m7b5', '1:dim7'], voicing: 'close', beats: 2 } },
        { type: 'quiz', title: 'Quick check', question: 'Which chord has a major 3rd and a flat 7th?', options: ['maj7', '7 (dominant)', 'm7'], answer: 1, explain: 'The dominant 7 = major triad + flat 7th. That mix is what makes it pull.' },
      ] },
    { id: 'i-sevenths-2', title: 'The 7th chords of a key', minutes: 10, goal: 'Play the seven 7th chords of any key and use them in a hymn.',
      steps: [
        { type: 'read', title: 'Same numbers, richer chords', body: 'Add the scale\'s 7th to each chord of the key:\n\n**1maj7, 2m7, 3m7, 4maj7, 5⁷, 6m7, 7m7♭5**\n\nOnly the 5 chord is a dominant 7. That is why 5⁷ pulls home so strongly.' },
        { type: 'see', title: 'The 7th chords of the key', body: 'Change the key and listen.', show: { progression: ['1:maj7', '2:m7', '3:m7', '4:maj7', '5:7', '6:m7', '7:m7b5', '1:maj7'], voicing: 'close', beats: 1 } },
        { type: 'play', title: 'Walk up the key in 7ths', body: 'Left hand root, right hand the chord.', hand: 'both', mode: 'wait', target: { chords: ['1:maj7', '2:m7', '3:m7', '4:maj7', '5:7', '6:m7', '7:m7b5', '1:maj7'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Amazing Grace in 7ths', body: 'Every chord now has a 7th, and some are swapped for family members (3m7 for 1, 6m7 for 1). The melody note is inside every chord.', song: 'amazing-grace', from: 1, to: 8, chords: ['1:maj7', '3:m7', '4:maj7', '1:maj7', '6:m7', '3:m7', '2:m7/5', '5:7'] },
      ] },
  ],
};
