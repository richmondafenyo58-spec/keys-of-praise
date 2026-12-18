// Library sections, in the order shown in the app. Courses and songs are listed by id.
export default [
  { id: 'beginner', title: 'Beginner', blurb: 'Start here: the keyboard, scales, your first chords and songs.', courses: ['b-keyboard', 'b-major-scale', 'b-intervals', 'b-triads', 'b-key-chords', 'b-left-hand', 'b-first-songs', 'b-rhythm', 'b-church-keys'] },
  { id: 'intermediate', title: 'Intermediate', blurb: '7th chords, voicings, 2-5-1s and the gospel sound.', courses: ['i-sevenths', 'i-extensions', 'i-voicing-basics', 'i-251', 'i-secondary', 'i-passing', 'i-gospel-45', 'i-minor', 'i-transpose', 'i-accompany'] },
  { id: 'advanced', title: 'Advanced', blurb: 'Reharmonization, runs, modulations and church flow.', courses: ['a-reharm-basics', 'a-tritone', 'a-borrowed', 'a-runs', 'a-chromatic', 'a-modulation', 'a-endings', 'a-shout', 'a-worship-flow', 'a-ear'] },
  { id: 'pro', title: 'Pro', blurb: 'Jazz-gospel harmony, upper structures and full arrangements.', courses: ['p-jazz-gospel', 'p-ust', 'p-clusters', 'p-reharm-pro', 'p-arranging', 'p-improvise'] },
  { id: 'scales', title: 'Scales', blurb: 'Every scale, how it sounds, and where to use it.', courses: ['s-major-minor', 's-pent-blues', 's-modes', 's-jazz', 's-symmetric', 's-eastern', 's-chord-scale'] },
  { id: 'chords-voicings', title: 'Chords and voicings', blurb: 'Drop 2, shells, rootless, spread and more.', courses: ['cv-chord-library', 'cv-shells', 'cv-drop2', 'cv-drop3-24', 'cv-rootless', 'cv-spread', 'cv-quartal'] },
  { id: 'reharm', title: 'Reharmonization, key by key', blurb: 'Every chord for every melody note, in all 12 keys.', courses: ['r-melody', 'r-chord', 'r-song'] },
  { id: 'songs-hymns', title: 'Hymns', blurb: 'Classic hymns, step by step in any key.', songs: ['amazing-grace', 'jesus-loves-me'] },
  { id: 'songs-christmas', title: 'Christmas songs', blurb: 'Carols in any key, from easy to gospel.', songs: ['silent-night', 'jingle-bells', 'deck-the-halls', 'we-wish-you'] },
  { id: 'songs-worship', title: 'Worship songs', blurb: 'Chord patterns of popular worship songs.', songs: [] },
  { id: 'songs-african', title: 'African praise and worship', blurb: 'Highlife praise grooves and African worship patterns.', songs: [] },
  { id: 'songs-gospel', title: 'Gospel songs', blurb: 'Choir and contemporary gospel: chord charts and how to play them.', songs: [] },
  { id: 'practice', title: 'Daily practice', blurb: 'Short drills for every level.', courses: ['pr-daily', 'pr-12keys'] },
];
