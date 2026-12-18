export default {
  id: 'pr-12keys', level: 'practice', title: 'Practising in all 12 keys', blurb: 'The circle of 4ths: one drill, every key.',
  lessons: [
    { id: 'pr-12keys-1', title: 'Around the circle', minutes: 15, goal: 'Play any drill through all 12 keys.',
      steps: [
        { type: 'read', title: 'The order', body: 'Go round the **circle of 4ths**: **C, F, B♭, E♭, A♭, D♭, G♭, B, E, A, D, G**, back to C. Each key is the "4" of the one before, which is how songs move most often.\n\nPick one drill (a scale, a 2-5-1, a turnaround, a run) and play it in every key, pressing the key button each time. Do it slowly. A drill you can play in all 12 keys is truly yours.' },
        { type: 'play', title: 'Drill: 2-5-1', body: 'Play it, change key to the next one on the circle, repeat.', hand: 'both', mode: 'wait', target: { chords: ['2:m7', '5:7', '1:maj7'], voicing: 'close', beats: 4 } },
        { type: 'play', title: 'Drill: major scale', body: 'Same idea with the scale.', hand: 'R', mode: 'wait', target: { scale: 'major', root: '1', octaves: 1, direction: 'updown' } },
        { type: 'apply', title: 'Drill: a carol in all keys', body: 'Play the We Wish You chorus, then move one key round the circle and play again.', song: 'we-wish-you', from: 1, to: 8, chords: ['1', '4', '2:7', '5', '3:7', '6:m', [['4', 1], ['5:7', 2]], '1'] },
      ] },
  ],
};
