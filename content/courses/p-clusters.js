export default {
  id: 'p-clusters', level: 'pro', title: 'Clusters and modern colours', blurb: 'Notes a step apart: the modern worship and neo-soul sound.',
  lessons: [
    { id: 'p-clusters-1', title: 'Clusters', minutes: 10, goal: 'Play cluster voicings with 2nds inside the chord.',
      steps: [
        { type: 'read', title: 'Put two notes side by side', body: 'A **cluster** puts notes a step apart inside a chord. It sounds warm and modern.\n- **2-3-5** over the root: the add9 cluster (in C: D E G over C).\n- **5-6-1** or **3-5-6**: the 6/9 cluster.\n- **7-1-3** over 1: the maj7 rub (B C E). Beautiful at the top of a pad.\n- On minor chords: **♭3-4-5** (the m11 cluster).\n\nKeep the cluster in the middle of the keyboard (around middle C). Too low and it turns to mud.' },
        { type: 'see', title: 'The add9 cluster', body: 'Notes 2, 3 and 5 together over 1.', show: { notes: ['1', '2', '3', '5'] } },
        { type: 'see', title: 'Cluster chords', body: 'add9, 6/9, maj9, m11.', show: { progression: ['1:add9', '1:69', '4:maj9', '6:m11'], voicing: 'close', beats: 4 } },
        { type: 'play', title: 'Play cluster pads', body: 'Slow, letting each ring.', hand: 'both', mode: 'tempo', tempo: 60, target: { chords: ['1:add9', '4:maj9', '6:m11', '5:9sus4'], voicing: 'close', beats: 4 } },
        { type: 'apply', title: 'Cluster pads under Silent Night', body: 'add9 and maj9 clusters for a soft Christmas Eve sound.', song: 'silent-night', from: 1, to: 8, chords: ['1:add9', '1:69', '5:9sus4', '1:add9', '4:maj9', '1:add9', '4:maj9', '1:69'] },
      ] },
  ],
};
