export default {
  id: 'cv-chord-library', level: 'chords-voicings', title: 'Chord library', blurb: 'Every chord type in the app: its formula, its sound and its job.',
  lessons: [
    { id: 'cv-chord-library-1', title: 'Triads, 6ths and sus chords', minutes: 8, goal: 'Know the formula of every basic chord.',
      steps: [
        { type: 'read', title: 'Formulas', body: '- **Major** 1 3 5 · **minor** 1 ♭3 5 · **diminished** 1 ♭3 ♭5 · **augmented** 1 3 ♯5\n- **sus2** 1 2 5 · **sus4** 1 4 5 · **power chord (5)** 1 5\n- **6** 1 3 5 6 · **m6** 1 ♭3 5 6 · **6/9** 1 3 5 6 9\n- **add9** 1 3 5 9 · **m(add9)** 1 ♭3 5 9' },
        { type: 'see', title: 'Hear them', body: 'All built on note 1.', show: { progression: ['1', '1:m', '1:dim', '1:aug', '1:sus2', '1:sus4', '1:6', '1:m6', '1:69', '1:add9'], voicing: 'close', beats: 1 } },
        { type: 'play', title: 'Play them', body: 'One by one.', hand: 'R', mode: 'wait', target: { chords: ['1', '1:m', '1:sus2', '1:sus4', '1:6', '1:add9'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Use sus and add9 in a carol', body: 'Silent Night with sus and add9 colours.', song: 'silent-night', from: 1, to: 4, chords: ['1:add9', '1:sus2', '5:7sus4', '1:add9'] },
      ] },
    { id: 'cv-chord-library-2', title: '7ths, 9ths, 11ths, 13ths and altered chords', minutes: 10, goal: 'Know the formula of every extended chord.',
      steps: [
        { type: 'read', title: 'Formulas', body: '- **maj7** 1 3 5 7 · **7** 1 3 5 ♭7 · **m7** 1 ♭3 5 ♭7 · **m(maj7)** 1 ♭3 5 7 · **m7♭5** 1 ♭3 ♭5 ♭7 · **°7** 1 ♭3 ♭5 𝄫7\n- **7sus4** 1 4 5 ♭7 · **9sus4** 1 4 5 ♭7 9\n- **maj9** 1 3 5 7 9 · **9** 1 3 5 ♭7 9 · **m9** 1 ♭3 5 ♭7 9 · **m11** 1 ♭3 5 ♭7 9 11 · **11** 1 5 ♭7 9 11\n- **maj7♯11** 1 3 5 7 ♯11 · **13** 1 3 ♭7 9 13 · **maj13** 1 3 7 9 13 · **m13** 1 ♭3 ♭7 9 13\n- **7♭9** 1 3 5 ♭7 ♭9 · **7♯9** 1 3 5 ♭7 ♯9 · **7♯11** 1 3 ♭7 9 ♯11 · **7♭13** 1 3 ♭7 ♭13 · **7♯5** 1 3 ♯5 ♭7 · **7alt** 1 3 ♭7 ♯9 ♭13 · **13♭9** 1 3 ♭7 ♭9 13\n\nIn 9, 11 and 13 chords the 5th (and sometimes the root) is often left out: they are less important than the 3rd, 7th and colour notes.' },
        { type: 'see', title: 'Dominant family', body: 'From plain to fully altered, all resolving to 1.', show: { progression: ['5:7', '5:9', '5:13', '5:7b9', '5:7#9', '5:13b9', '5:7alt', '1:maj9'], voicing: 'close', beats: 1 } },
        { type: 'play', title: 'Play the dominant family', body: 'Each into 1.', hand: 'both', mode: 'wait', target: { chords: ['5:9', '1:maj9', '5:13', '1:maj9', '5:7b9', '1:maj9', '5:7alt', '1:69'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'Altered colour in We Wish You', body: '3⁷♭9 in bar 5 and 5⁷alt in bar 7.', song: 'we-wish-you', from: 5, to: 8, chords: ['3:7b9', '6:m7', [['4:maj7', 1], ['5:9', 1], ['5:7alt', 1]], '1:69'] },
      ] },
  ],
};
