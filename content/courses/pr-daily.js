export default {
  id: 'pr-daily', level: 'practice', title: 'Daily practice plans', blurb: 'A 20-30 minute plan for each level.',
  lessons: [
    { id: 'pr-daily-beginner', title: 'Beginner: 20 minutes a day', minutes: 20, goal: 'Build the basics a little every day.',
      steps: [
        { type: 'read', title: 'The plan', body: '- **5 min**: the major scale of today\'s key, hands separately, then together.\n- **5 min**: the 7 chords of the key (1, 2m, 3m, 4, 5, 6m, 7°).\n- **5 min**: 1-4-5 and 1-5-6m-4 with a left-hand pattern.\n- **5 min**: one song, melody then chords.\n\nChange key every day: C, G, F, D, B♭, E♭, A♭, then the rest.' },
        { type: 'play', title: 'Scale', body: 'Today\'s key, two octaves.', hand: 'both', mode: 'tempo', tempo: 60, target: { scale: 'major', root: '1', octaves: 2, direction: 'updown' } },
        { type: 'play', title: 'Chords of the key', body: 'Triads up the key.', hand: 'both', mode: 'wait', target: { chords: ['1', '2:m', '3:m', '4', '5', '6:m', '7:dim', '1'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Song of the day', body: 'Play Jesus Loves Me in today\'s key.', song: 'jesus-loves-me', from: 1, to: 8, chords: ['1', '1', '4', [['4', 1], ['1', 3]], '1', [['1', 2], ['5:7', 2]], [['4', 2], ['1', 2]], [['1', 1], ['5:7', 1], ['1', 2]]] },
      ] },
    { id: 'pr-daily-intermediate', title: 'Intermediate: 25 minutes a day', minutes: 25, goal: 'Make 7th chords, 2-5-1s and voicings automatic.',
      steps: [
        { type: 'read', title: 'The plan', body: '- **5 min**: one scale or mode (rotate through the Scales section).\n- **5 min**: 7th chords of today\'s key.\n- **5 min**: 2-5-1 in three keys, each a 4th apart (C, F, B♭…).\n- **5 min**: drop 2 or shell voicings on 1 - 6m - 2m - 5.\n- **5 min**: reharmonize one hymn line with secondary dominants and the 4/5.' },
        { type: 'play', title: '2-5-1', body: 'Today\'s key in drop 2.', hand: 'both', mode: 'wait', target: { chords: ['2:m7', '5:7', '1:maj7'], voicing: 'drop2', beats: 4 } },
        { type: 'play', title: 'Turnaround', body: '1 - 6⁷ - 2m7 - 5⁷.', hand: 'both', mode: 'tempo', tempo: 80, target: { chords: ['1:maj7', '6:7', '2:m7', '5:7', '1:maj7'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Reharmonize', body: 'Amazing Grace bars 5 to 11 with secondary dominants.', song: 'amazing-grace', from: 5, to: 11, chords: ['1', '6:7', '2:m7/5', '5:7', '1', '1:7', '4'] },
      ] },
    { id: 'pr-daily-advanced', title: 'Advanced: 30 minutes a day', minutes: 30, goal: 'Keep runs, reharmonization and key changes fresh.',
      steps: [
        { type: 'read', title: 'The plan', body: '- **5 min**: gospel runs (pentatonic and mixed blues) in today\'s key.\n- **5 min**: tritone subs and borrowed chords.\n- **10 min**: one "Melody on note…" lesson from the key-by-key section, in today\'s key.\n- **5 min**: a modulation (half-step lift) and an ending.\n- **5 min**: play by ear: pick a song and find its chords.' },
        { type: 'play', title: 'Gospel run', body: 'Down the mixed blues scale.', hand: 'R', mode: 'tempo', tempo: 80, target: { notes: [['1', 1, 0.5], ['b7', 0, 0.5], ['6', 0, 0.5], ['5', 0, 0.5], ['b5', 0, 0.5], ['4', 0, 0.5], ['3', 0, 0.5], ['b3', 0, 0.5], ['2', 0, 0.5], ['1', 0, 1.5]] } },
        { type: 'apply', title: 'Ending', body: 'End Amazing Grace with the walk-up.', song: 'amazing-grace', from: 11, to: 16, chords: [[['4', 2], ['#4:dim7', 1]], '1/5', '1', [['1/3', 2], ['2:m7', 1]], '1', [['5:7', 1.5], ['1:69', 1.5]]] },
      ] },
    { id: 'pr-daily-pro', title: 'Pro: 30 minutes a day', minutes: 30, goal: 'Grow your harmonic vocabulary and improvisation.',
      steps: [
        { type: 'read', title: 'The plan', body: '- **5 min**: altered, diminished and Lydian dominant scales over 5⁷.\n- **5 min**: upper-structure triads over 5⁷ in two keys.\n- **10 min**: arrange one carol or hymn verse three ways.\n- **10 min**: improvise over a hymn, using motifs and approach notes.' },
        { type: 'play', title: 'Upper structures', body: 'Each into 1.', hand: 'both', mode: 'wait', target: { chords: ['5:13b9', '1:maj9', '5:7#9', '1:maj9', '5:7alt', '1:69'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Arrange a carol', body: 'Deck the Halls with approach chords and a gospel ending.', song: 'deck-the-halls', from: 13, to: 16, chords: ['1:6', [['1', 2], ['1:7', 2]], [['4:maj7', 2], ['1/5', 2]], [['1', 1], ['5:7', 1], ['1:69', 2]]] },
      ] },
  ],
};
