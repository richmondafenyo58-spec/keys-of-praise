export default {
  id: 'i-transpose', level: 'intermediate', title: 'Transposing', blurb: 'Move any song to any key in seconds by thinking in numbers.',
  lessons: [
    { id: 'i-transpose-1', title: 'Change the key, keep the numbers', minutes: 10, goal: 'Move a song to a new key for the singer.',
      steps: [
        { type: 'read', title: 'Why transpose?', body: 'A song may be too high or low for your singer. **Transposing** moves every chord by the same distance.\n\nThe easy way: turn the chart into numbers first (C = 1, F = 4, G = 5, Am = 6m). Then play the numbers in the new key.\n\nTo move by ear: if the singer says "a bit lower", try a whole step down (from G to F). "Much lower": a 4th down (G to D).' },
        { type: 'quiz', title: 'Translate', question: 'A chart in G says G - Em - C - D. What is it in numbers?', options: ['1 - 6m - 4 - 5', '1 - 3m - 4 - 5', '1 - 6m - 5 - 4'], answer: 0, explain: 'In G: G = 1, Em = 6m, C = 4, D = 5.' },
        { type: 'quiz', title: 'Now move it', question: '1 - 6m - 4 - 5 in the key of E♭ is…', options: ['E♭ - Cm - A♭ - B♭', 'E♭ - Gm - A♭ - B♭', 'E♭ - Cm - B♭ - A♭'], answer: 0, explain: 'E♭ scale: E♭ F G A♭ B♭ C D. 1 = E♭, 6 = C (minor), 4 = A♭, 5 = B♭.' },
        { type: 'play', title: 'Same chords, new key', body: 'Play 1 - 6m - 4 - 5. Then change the key button three times and play it again.', hand: 'both', mode: 'wait', target: { chords: ['1', '6:m', '4', '5', '1'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Transpose Silent Night', body: 'Play line 1 in C. Then move it to B♭ (lower) and D (higher) with the key button and play again.', song: 'silent-night', from: 1, to: 4, chords: ['1', '1', '5:7', '1'] },
      ] },
  ],
};
