export default {
  id: 'cv-drop2', level: 'chords-voicings', title: 'Drop 2 voicings', blurb: 'The wide, smooth two-hand sound of gospel and jazz, built step by step.',
  lessons: [
    { id: 'cv-drop2-1', title: 'Building a drop 2', minutes: 12, goal: 'Turn any close-position 7th chord into a drop 2 voicing.',
      steps: [
        { type: 'read', title: 'Two steps', body: '1. Play a 4-note chord in **close position** (all notes inside one octave). Example in C: Cmaj7 = C E G B.\n\n2. Find the **second note from the top** (here G). **Drop it down an octave.**\n\nResult: G - C - E - B. The left hand plays the low G, the right hand plays C E B. The chord is spread out, so it sounds wider and clearer, but your hands stay comfortable.\n\nThe name says it: you **drop** voice **2** (counting from the top).' },
        { type: 'see', title: 'Close position → drop 2', body: 'Same notes, one moved down an octave.', show: { compare: [{ label: 'Close', chord: '1:maj7', voicing: 'close' }, { label: 'Drop 2', chord: '1:maj7', voicing: 'drop2' }] } },
        { type: 'read', title: 'Every inversion (in C, Cmaj7)', body: 'Start from each close inversion and drop the second note from the top:\n- **Root position** C E G B → drop G → **G C E B**\n- **1st inversion** E G B C → drop B → **B E G C**\n- **2nd inversion** G B C E → drop C → **C G B E**\n- **3rd inversion** B C E G → drop E → **E B C G**\n\nThe top note tells you which one to use: pick the drop 2 that puts the melody note on top.' },
        { type: 'play', title: 'Play drop 2 chords', body: 'Left hand plays the lowest note, right hand the other three.', hand: 'both', mode: 'wait', target: { chords: ['1:maj7', '6:m7', '2:m7', '5:7'], voicing: 'drop2', beats: 4 } },
        { type: 'see', title: 'Drop 2 on a 2-5-1', body: 'Notice how little each voice moves.', show: { progression: ['2:m7', '5:7', '1:maj7'], voicing: 'drop2', beats: 4 } },
        { type: 'apply', title: 'Drop 2 in Amazing Grace', body: 'Play these 7th chords as drop 2 voicings: left hand the low note, right hand the rest.', song: 'amazing-grace', from: 1, to: 8, chords: ['1:maj7', '3:m7', '4:maj7', '1:maj7', '6:m7', '3:m7', '2:m7/5', '5:7'] },
        { type: 'apply', title: 'Drop 2 in Silent Night', body: 'A warm, wide Christmas sound.', song: 'silent-night', from: 1, to: 4, chords: ['1:maj7', '6:m7', '5:7', '1:maj7'] },
      ] },
  ],
};
