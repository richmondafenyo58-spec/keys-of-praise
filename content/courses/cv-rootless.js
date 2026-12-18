export default {
  id: 'cv-rootless', level: 'chords-voicings', title: 'Rootless voicings', blurb: 'Leave out the root and let the bass player have it: the band sound.',
  lessons: [
    { id: 'cv-rootless-1', title: 'Forms A and B', minutes: 12, goal: 'Play rootless A and B voicings for 2-5-1s.',
      steps: [
        { type: 'read', title: 'No root needed', body: 'With a bass player, your root is not needed. A **rootless voicing** uses 3, 5, 7 and 9:\n- **Form A**: 3 - 5 - 7 - 9 (from the 3rd up)\n- **Form B**: 7 - 9 - 3 - 5 (from the 7th up)\n\nOn a dominant chord, the 13 often replaces the 5.\n\nThe magic: in a 2-5-1, alternate A and B (2 in A, 5 in B, 1 in A) and only one or two notes move each time.' },
        { type: 'see', title: 'Form A vs form B', body: 'The same chord, two shapes.', show: { compare: [{ label: 'Form A', chord: '2:m9', voicing: 'rootless-a' }, { label: 'Form B', chord: '2:m9', voicing: 'rootless-b' }] } },
        { type: 'play', title: 'Rootless 2-5-1', body: 'Around middle C, one hand.', hand: 'L', mode: 'wait', target: { chords: ['2:m9', '5:13', '1:maj9'], voicing: 'rootless-a', beats: 4 } },
        { type: 'play', title: 'Now form B', body: 'Same chords, form B.', hand: 'L', mode: 'wait', target: { chords: ['2:m9', '5:13', '1:maj9'], voicing: 'rootless-b', beats: 4 } },
        { type: 'apply', title: 'Rootless chords in Amazing Grace', body: 'Play these chords rootless with your left hand near middle C and the melody on top in your right hand.', song: 'amazing-grace', from: 13, to: 16, chords: ['6:m9', [['2:m9', 2], ['5:9', 1]], '1:maj9', '1:maj9'] },
      ] },
  ],
};
