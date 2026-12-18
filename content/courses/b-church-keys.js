export default {
  id: 'b-church-keys', level: 'beginner', title: 'Common church keys', blurb: 'C, D♭, E♭, F, G, A♭ and B♭: the keys singers love.',
  lessons: [
    { id: 'b-church-keys-1', title: 'The seven keys you will play most', minutes: 12, goal: 'Play 1, 4, 5 and 6m in the most common church keys.',
      steps: [
        { type: 'read', title: 'Why flat keys?', body: 'Church singers and horn players are most comfortable in **C, D♭, E♭, F, G, A♭ and B♭**. Many gospel pianists actually prefer the black-key keys (D♭, E♭, A♭): the hand sits nicely on the black keys and runs feel natural.\n\nLearn 1, 4, 5 and 6m in each of these keys first.' },
        { type: 'see', title: '1 - 4 - 5 - 6m', body: 'Change the key button to C, D♭, E♭, F, G, A♭ and B♭ in turn.', show: { progression: ['1', '4', '5', '6:m'], voicing: 'close', beats: 2 } },
        { type: 'play', title: 'Play it in a new key each day', body: 'Choose today\'s key with the key button.', hand: 'both', mode: 'wait', target: { chords: ['1', '4', '5', '6:m', '4', '5', '1'], voicing: 'close', beats: 2 } },
        { type: 'quiz', title: 'Quick check', question: 'In the key of A♭, the 4 chord is…', options: ['D♭', 'E♭', 'B♭m'], answer: 0, explain: 'Count up the A♭ scale: A♭ B♭ C D♭. The 4th note is D♭, so the 4 chord is D♭.' },
        { type: 'apply', title: 'Amazing Grace in A♭', body: 'Set the key to A♭ and play Amazing Grace with 1, 4 and 5. Then try E♭.', song: 'amazing-grace', from: 9, to: 16, chords: ['1', '1', '4', '1', '1', [['1', 2], ['5:7', 1]], '1', '1'] },
      ] },
  ],
};
