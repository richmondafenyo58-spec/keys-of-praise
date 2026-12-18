export default {
  id: 'cv-spread', level: 'chords-voicings', title: 'Spread and gospel voicings', blurb: 'Big two-hand chords for worship and gospel.',
  lessons: [
    { id: 'cv-spread-1', title: 'Spread voicings and the gospel stack', minutes: 10, goal: 'Play full two-hand voicings for slow worship.',
      steps: [
        { type: 'read', title: 'Use the whole keyboard', body: '- **Spread**: left hand root and 5th (or root and 7th), right hand 3rd, 7th and 9th. Wide and warm.\n- **Gospel stack**: left hand an octave on the root, right hand the full chord with a colour note on top.\n\nKeep the 3rd out of the very low register, and keep the right hand around or above middle C.' },
        { type: 'see', title: 'Spread vs gospel', body: 'Same chord, two big voicings.', show: { compare: [{ label: 'Spread', chord: '1:maj9', voicing: 'spread' }, { label: 'Gospel', chord: '1:maj9', voicing: 'gospel' }] } },
        { type: 'play', title: 'Spread worship loop', body: '1maj9 - 6m9 - 4maj9 - 5 9sus4.', hand: 'both', mode: 'tempo', tempo: 65, target: { chords: ['1:maj9', '6:m9', '4:maj9', '5:9sus4'], voicing: 'spread', beats: 4 } },
        { type: 'apply', title: 'Spread chords under Silent Night', body: 'Big, slow, warm chords.', song: 'silent-night', from: 5, to: 12, chords: ['4:maj9', '1:add9', '4:maj9', '1:69', '5:9sus4', '1:add9', [['1/5', 1.5], ['5:7', 1.5]], '1:69'] },
      ] },
  ],
};
