export default {
  id: 'cv-quartal', level: 'chords-voicings', title: 'Quartal voicings', blurb: 'Chords stacked in 4ths: open, modern and mysterious.',
  lessons: [
    { id: 'cv-quartal-1', title: 'Stacking 4ths', minutes: 10, goal: 'Play quartal voicings over minor and 6/9 chords.',
      steps: [
        { type: 'read', title: 'Build with 4ths instead of 3rds', body: 'Normal chords stack 3rds. **Quartal** chords stack **perfect 4ths** (5 half steps each).\n- Over the **2m chord**: the "So What" voicing. From the root: 4th, 4th, 4th, then a major 3rd on top. In C, over Dm: **D G C F A** (m11 sound).\n- Over the **1 chord**: stack 4ths from the 3rd: **3 - 6 - 2 - 5** (in C: E A D G). It sounds like 1 6/9.\n\nQuartal voicings have no clear major or minor 3rd at the bottom, so they float. Great for worship pads and modern gospel.' },
        { type: 'see', title: 'So What voicing over 2m', body: 'Key notes 2, 5, 1, 4, 6.', show: { notes: ['2', '5', '1', '4', '6'] } },
        { type: 'see', title: 'Quartal 6/9 over 1', body: 'Key notes 3, 6, 2, 5 over the root.', show: { notes: ['1', '3', '6', '2', '5'] } },
        { type: 'play', title: 'Play the quartal shapes', body: '2m11, then 1 6/9.', hand: 'both', mode: 'wait', target: { chords: ['2:m11', '1:69', '2:m11', '1:69'], voicing: 'close', beats: 4 } },
        { type: 'apply', title: 'Quartal pads in Silent Night', body: 'Under "All is calm" use the So What shape over 2m11; at the end, a quartal 6/9.', song: 'silent-night', from: 1, to: 4, chords: ['1:69', '1:69', '2:m11', '1:69'] },
      ] },
  ],
};
