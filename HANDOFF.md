# Handoff — updated 2026-12-19

The app is live at https://richmondafenyo58-spec.github.io/keys-of-praise/ and the repo is fully pushed.

## Done
- App shell: lesson player (falling notes, wait/tempo modes, stars), MIDI, microphone and touch input, 12-key transposition, My songs editor, offline/install support.
- 54 courses and 125 lessons (beginner to pro, scales, voicings, key-by-key reharm, practice).
- 6 songs: Amazing Grace, Silent Night, Jingle Bells (chorus), Deck the Halls, We Wish You (chorus), Jesus Loves Me (verse).
- Songs screen with search and filters (`#/songs`); chords-only songs support `easy`, `richer` and `gospel` rows.

## Song expansion (done 2026-12-19)
134 songs: 35 worldwide worship (`w-`), 33 African (`af-`), 25 gospel (`g-`) as chord charts with easy/richer/gospel rows; 35 public-domain hymns, carols and spirituals with full melody (`h-`), plus the original 6.
Add new song files to `content/songs/`, then run `node tools/register-songs.mjs` (adds them to their library section by category) and `node tools/validate.mjs`.

Rules:
- **Copyrighted songs:** never include lyrics or melody, only chord-number tokens, key, time, source and tips.
- **Public-domain melodies:** transcribe from a public-domain score, never from memory.
- **Not public domain:** Great Is Thy Faithfulness, How Great Thou Art, Old Rugged Cross and I'll Fly Away.

Skipped because no two charts agreed (could be added later): Ekwueme, Adom, Mo Ne Yo, Thuma Mina, Too Faithful, Nara, Baba, Won't He Do It, Encourage Yourself, This Little Light of Mine.

## Known follow-ups
- Offline mode is unverified: service-worker registration could not be tested in the built-in browser pane.
- The keyboard is narrow on phones; consider fewer octaves on small screens.
- The mic chord detection has not been tested with a real piano yet.
- `../piano-course/` holds an abandoned standalone course and can be deleted.
