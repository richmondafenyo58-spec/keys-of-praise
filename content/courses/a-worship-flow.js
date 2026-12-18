export default {
  id: 'a-worship-flow', level: 'advanced', title: 'Worship pads and spontaneous flow', blurb: 'Pads, pedal points and following the Spirit between songs.',
  lessons: [
    { id: 'a-worship-flow-1', title: 'Pads and pedal points', minutes: 12, goal: 'Hold a worship atmosphere and move between songs without stopping.',
      steps: [
        { type: 'read', title: 'Playing underneath prayer', body: '- **Pads**: long, soft chords with open notes: add9, sus2, maj9. Change chords slowly (every 2 to 4 bars).\n- **Pedal point**: keep the same bass note (usually 1) while the right hand moves: 1 → 4/1 → 5/1 → 1. It feels calm and steady.\n- **Flow**: when the leader goes into free worship, loop two chords (1 - 4/1, or 6m7 - 4maj9) and listen. Follow their melody with chords that contain their note.\n- **Between songs**: if the next song is in a new key, slide to its 5 chord (or 4/5) and wait.' },
        { type: 'see', title: 'A pedal-point pad', body: 'The bass stays on 1.', show: { progression: ['1:add9', '4/1', '5/1', '1:add9'], voicing: 'close', beats: 4 } },
        { type: 'play', title: 'Hold the pad', body: 'Slow. Let each chord ring for four beats.', hand: 'both', mode: 'tempo', tempo: 60, target: { chords: ['1:add9', '4/1', '6:m9', '4:maj9', '1:sus2'], voicing: 'close', beats: 4 } },
        { type: 'apply', title: 'Silent Night over a pedal', body: 'Keep the bass on 1 for the first four bars: 1 add9, 1 sus2, 5/1, 1 add9.', song: 'silent-night', from: 1, to: 4, chords: ['1:add9', '1:sus2', '5/1', '1:add9'] },
      ] },
  ],
};
