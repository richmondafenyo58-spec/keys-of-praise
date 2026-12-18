export default {
  id: 'i-accompany', level: 'intermediate', title: 'Accompanying singers and playing with a band', blurb: 'Intros, giving the note, following the leader, and staying out of the bass player\'s way.',
  lessons: [
    { id: 'i-accompany-1', title: 'Accompanying a singer or congregation', minutes: 10, goal: 'Start a song, support the singers and follow the leader.',
      steps: [
        { type: 'read', title: 'Your job is to serve the singing', body: '- **Intro**: play the last line of the song. Everyone hears the key, the tune and the speed.\n- **Give the first note**: make the singers\' starting note clear on top of your last intro chord.\n- **Leave space**: when people sing, play less. Fill only in the gaps (the ends of lines).\n- **Follow the leader**: watch for signals (a raised hand = go up a key, a closed fist = stop, a circle = repeat).\n- **Dynamics**: soft for verses, fuller for the chorus, big for the last chorus, soft again for the tag.' },
        { type: 'see', title: 'Intro: last line plus the 5 chord', body: 'The last line of Amazing Grace, then 4/5 and 5⁷ to start.', show: { progression: ['1', '1:7', '4', '1/5', '5:7', '1'], voicing: 'close', beats: 3 } },
        { type: 'play', title: 'Play an intro', body: 'Play the last line of Amazing Grace as an intro.', hand: 'both', mode: 'tempo', tempo: 72, target: { song: 'amazing-grace', part: 'both', from: 13, to: 16 } },
        { type: 'apply', title: 'Intro for Silent Night', body: 'Use the last line (bars 9 to 12) as your intro, then begin the verse. Make sure note 5 (the first melody note) is on top of your last chord.', song: 'silent-night', from: 9, to: 12, chords: ['5:7', '1', [['1', 1.5], ['5:7', 1.5]], '1'] },
      ] },
    { id: 'i-accompany-2', title: 'Playing with a band', minutes: 8, goal: 'Fit in with bass, guitar and drums without crowding them.',
      steps: [
        { type: 'read', title: 'Everyone has a range', body: '- **Bass guitar** plays the low notes. When there is a bass player, your left hand plays lightly, higher, or not at all. Two bass lines fight.\n- **Guitar** sits in the middle, around middle C. Play your chords a little higher or lower than the guitar, or play pads while the guitar strums.\n- **Drums** keep time. Lock your rhythm with the kick drum and snare.\n- **You** fill the space that is left: pads, colour notes, fills at the ends of lines.\n\nRule of thumb: the more players, the less each one plays.' },
        { type: 'see', title: 'Band voicing: right hand only, no root', body: 'With a bass player, try rootless chords in the right hand around middle C.', show: { progression: ['2:m9', '5:13', '1:maj9'], voicing: 'rootless-a', beats: 4 } },
        { type: 'play', title: 'Rootless 2-5-1', body: 'No left-hand root: the bass player has it.', hand: 'L', mode: 'wait', target: { chords: ['2:m9', '5:13', '1:maj9'], voicing: 'rootless-a', beats: 4 } },
        { type: 'apply', title: 'Band version of Jingle Bells', body: 'Imagine the bass plays the roots. You play short chords on the off-beats in the right hand only.', song: 'jingle-bells', from: 9, to: 16, chords: ['1:6', '1:6', '1:6', '1:69', '4:6', [['4:6', 1], ['1:6', 3]], '5:7', '1:69'] },
      ] },
  ],
};
