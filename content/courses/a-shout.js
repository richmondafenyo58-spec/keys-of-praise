export default {
  id: 'a-shout', level: 'advanced', title: 'Shout music and praise breaks', blurb: 'Fast vamps for praise breaks and celebration.',
  lessons: [
    { id: 'a-shout-1', title: 'Vamps for a praise break', minutes: 12, goal: 'Keep a fast praise vamp going with a strong left hand.',
      steps: [
        { type: 'read', title: 'What a vamp is', body: 'A **vamp** is a short chord loop repeated while the church dances, claps or the leader exhorts.\n\nCommon shout vamps:\n- **1 - 4/1**: the right hand rocks between the 1 and 4 chords over a steady 1 in the bass.\n- **1 - 4 - 5 - 4**: highlife and praise.\n- **Minor shout**: 6m7 - 2m7 (or 1m7 - 4⁷ in a minor key) with driving octaves.\n\nLeft hand: octaves on every beat. Right hand: short chords on the off-beats. Keep the tempo steady and let the drums lead.' },
        { type: 'see', title: '1 - 4/1 rock', body: 'The bass stays on 1.', show: { progression: ['1', '4/1', '1', '4/1'], voicing: 'gospel', beats: 2 } },
        { type: 'see', title: 'Minor shout', body: '6m7 to 2m7, over and over.', show: { progression: ['6:m7', '2:m7', '6:m7', '2:m7'], voicing: 'gospel', beats: 4 } },
        { type: 'play', title: 'Vamp it', body: 'Left hand octaves, right hand chords. Fast and steady.', hand: 'both', mode: 'tempo', tempo: 120, target: { chords: ['1', '4/1', '1', '4/1', '1', '4', '5', '4'], voicing: 'gospel', beats: 2 } },
        { type: 'apply', title: 'Deck the Halls as a praise vamp', body: 'Turn bars 1 and 2 into 1 then 4/1, with octaves in the left hand, for a Christmas praise break.', song: 'deck-the-halls', from: 1, to: 4, chords: ['1', '4/1', [['5:7', 2], ['1', 2]], [['1', 1], ['5:7', 1], ['1', 2]]] },
      ] },
  ],
};
