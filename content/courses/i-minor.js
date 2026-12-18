export default {
  id: 'i-minor', level: 'intermediate', title: 'Minor keys', blurb: 'Natural, harmonic and melodic minor, and the chords that come from them.',
  lessons: [
    { id: 'i-minor-1', title: 'Three minor scales', minutes: 12, goal: 'Play the three minor scales and know when each is used.',
      steps: [
        { type: 'read', title: 'Relative minor', body: 'Every major key has a **relative minor** that uses the same notes: start on note 6. C major and A minor share all their notes.\n\nThere are three minor scales (written from their own root):\n- **Natural minor**: 1 2 ♭3 4 5 ♭6 ♭7.\n- **Harmonic minor**: raise the 7th: 1 2 ♭3 4 5 ♭6 7. It makes the 5 chord major, so it pulls home.\n- **Melodic minor**: raise the 6th and 7th: 1 2 ♭3 4 5 6 7. Smooth and modern.' },
        { type: 'see', title: 'Compare them', body: 'All three on note 1 of your key.', show: { compare: [{ label: 'Natural minor', scale: 'natural-minor' }, { label: 'Harmonic minor', scale: 'harmonic-minor' }, { label: 'Melodic minor', scale: 'melodic-minor' }] } },
        { type: 'play', title: 'Play harmonic minor', body: 'Feel the big 1½-step jump from ♭6 to 7.', hand: 'R', mode: 'wait', target: { scale: 'harmonic-minor', root: '1', octaves: 1, direction: 'updown' } },
        { type: 'apply', title: 'Harmonic minor in a carol', body: 'In We Wish You bar 5, the 3⁷ chord pulls to 6m. Over 3⁷ play the harmonic minor scale of note 6 (it has the raised note that 3⁷ needs).', song: 'we-wish-you', from: 5, to: 6, chords: ['3:7', '6:m'] },
      ] },
    { id: 'i-minor-2', title: 'Chords and progressions in minor', minutes: 12, goal: 'Play the common minor-key progressions.',
      steps: [
        { type: 'read', title: 'Chords of a minor key', body: 'Using the key\'s own root as 1, the main chords of a minor key are:\n\n**1m, 2m7♭5, ♭3, 4m, 5⁷ (from harmonic minor), ♭6, ♭7**\n\nCommon minor progressions:\n- **1m - 4m - 5⁷ - 1m**\n- **1m - ♭6 - ♭7 - 1m** (powerful, used in many worship songs)\n- **1m - ♭7 - ♭6 - 5⁷** (the falling minor line)\n- **2m7♭5 - 5⁷ - 1m** (the minor 2-5-1)' },
        { type: 'see', title: '1m - ♭6 - ♭7 - 1m', body: 'The big, powerful minor sound.', show: { progression: ['1:m', 'b6', 'b7', '1:m'], voicing: 'close', beats: 4 } },
        { type: 'play', title: 'Play two minor progressions', body: 'Think of the key button as the minor key\'s root (choose A for A minor).', hand: 'both', mode: 'wait', target: { chords: ['1:m', '4:m', '5:7', '1:m', '1:m', 'b7', 'b6', '5:7', '1:m'], voicing: 'close', beats: 2 } },
        { type: 'apply', title: 'The relative minor inside a major song', body: 'Major songs visit their relative minor (6m) all the time. In We Wish You, bars 5 and 6 are a little minor 5-1 into 6m.', song: 'we-wish-you', from: 3, to: 6, chords: ['7:m7b5', '3:7', '3:7b9', '6:m'] },
      ] },
  ],
};
