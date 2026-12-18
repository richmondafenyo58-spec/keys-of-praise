export default {
  id: 'i-251', level: 'intermediate', title: 'The 2-5-1', blurb: 'The most important chord move in gospel and jazz, in all 12 keys.',
  lessons: [
    { id: 'i-251-1', title: '2-5-1 in major', minutes: 12, goal: 'Play 2m7 - 5⁷ - 1maj7 smoothly in any key.',
      steps: [
        { type: 'read', title: 'Why 2-5-1 is everywhere', body: 'The roots fall by 5ths: 2 to 5 to 1. Each chord pulls to the next.\n\n**2m7 → 5⁷ → 1maj7**\n\nSmooth trick: from 2m7 to 5⁷, the 7th of 2m7 drops a half step to become the 3rd of 5⁷ (in C: C drops to B). From 5⁷ to 1maj7, the 7th of 5⁷ drops a half step to the 3rd of 1 (F drops to E). Your hand barely moves.' },
        { type: 'see', title: '2-5-1', body: 'Listen for the one note that moves down each time.', show: { progression: ['2:m7', '5:7', '1:maj7'], voicing: 'drop2', beats: 4 } },
        { type: 'play', title: 'Play it, then change key', body: 'Play it in C, then F, B♭, E♭, A♭, D♭ (each a 4th up). Use the key button.', hand: 'both', mode: 'wait', target: { chords: ['2:m7', '5:7', '1:maj7'], voicing: 'close', beats: 4 } },
        { type: 'play', title: 'Richer: 2m9 - 5¹³ - 1maj9', body: 'The gospel version.', hand: 'both', mode: 'wait', target: { chords: ['2:m9', '5:13', '1:maj9'], voicing: 'close', beats: 4 } },
        { type: 'apply', title: '2-5-1 at the end of Amazing Grace', body: 'Bars 13 to 15: 6m7, then 2m9 to 5⁹, then home on 1maj7. Play the turnaround (2m7 - 5⁷) in bar 16 to go round again.', song: 'amazing-grace', from: 13, to: 16, chords: ['6:m7', [['2:m9', 2], ['5:9', 1]], '1:maj7', [['2:m7', 1.5], ['5:7', 1.5]]] },
      ] },
    { id: 'i-251-2', title: '2-5-1 in minor', minutes: 10, goal: 'Play the minor 2-5-1: 2m7♭5 - 5⁷ - 1m.',
      steps: [
        { type: 'read', title: 'The minor version', body: 'In a minor key the 2 chord is half-diminished and the 5 chord is a dominant 7 (often with a ♭9):\n\n**2m7♭5 → 5⁷(♭9) → 1m**\n\nInside a major key you can use it to go to the 6m chord: **7m7♭5 → 3⁷ → 6m**.' },
        { type: 'see', title: 'Minor 2-5-1 to the 6m chord', body: 'This is the sad, beautiful gospel move into 6m.', show: { progression: ['7:m7b5', '3:7b9', '6:m7'], voicing: 'close', beats: 4 } },
        { type: 'play', title: 'Play it', body: 'Slowly, then in other keys.', hand: 'both', mode: 'wait', target: { chords: ['7:m7b5', '3:7', '6:m7'], voicing: 'close', beats: 4 } },
        { type: 'apply', title: 'In We Wish You a Merry Christmas', body: 'Bars 3 to 5 become 7m7♭5 - 3⁷♭9 - 6m7.', song: 'we-wish-you', from: 3, to: 5, chords: ['7:m7b5', '3:7b9', '6:m7'] },
      ] },
  ],
};
