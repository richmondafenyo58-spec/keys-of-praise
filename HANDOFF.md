# Handoff — paused 2026-12-18

Paused at the owner's request until usage resets. The app is live at https://richmondafenyo58-spec.github.io/keys-of-praise/ and the repo is fully pushed.

## Done
- App shell: lesson player (falling notes, wait/tempo modes, stars), MIDI, microphone and touch input, 12-key transposition, My songs editor, offline/install support.
- 54 courses and 125 lessons (beginner to pro, scales, voicings, key-by-key reharm, practice).
- 6 songs: Amazing Grace, Silent Night, Jingle Bells (chorus), Deck the Halls, We Wish You (chorus), Jesus Loves Me (verse).
- Songs screen with search and filters (`#/songs`); chords-only songs support `easy`, `richer` and `gospel` rows.

## Next: the big song expansion (not started; no song files written yet)
Four batches. Each was briefed to research chord charts or public-domain scores online, write one file per song in `content/songs/`, and pass `node tools/validate.mjs`. After each batch, register the ids in `content/library.js`, then test, commit and push.

| Prefix | Batch | Section | Rights |
|---|---|---|---|
| `w-` | Worldwide worship: 10,000 Reasons, Oceans, Goodness of God, Holy Forever, What a Beautiful Name, Build My Life, Graves into Gardens, Jireh, King of Kings, Cornerstone, Here I Am to Worship… (30+) | `songs-worship` | chords-only |
| `af-` | African: Way Maker, Imela, Onise Iyanu, Excess Love, Obinasom, Ekwueme, Adom, Mo Ne Yo, Onwanwani, Thuma Mina, Benjamin Dube, Mercy Masika… (30+) | `songs-african` | chords-only |
| `g-` | Gospel: Total Praise, I Smile, Break Every Chain, Every Praise, You Deserve It, Never Would Have Made It, Intentional… (25+); `chords` = real chart, `easy` = simplified | `songs-gospel` | chords-only |
| `h-` | Public domain with full melody: carols (Joy to the World, O Come All Ye Faithful, Hark the Herald…), hymns (It Is Well, Blessed Assurance, What a Friend…), spirituals (Swing Low, This Little Light…); also finish the Jingle Bells and We Wish You verses and the Jesus Loves Me chorus | `songs-hymns`, `songs-christmas`, `songs-gospel` | public-domain |

Rules:
- **Copyrighted songs:** never include lyrics or melody, only chord-number tokens, key, time and tips.
- **Public-domain melodies:** transcribe from a public-domain score, never from memory.
- **Not public domain:** Great Is Thy Faithfulness, How Great Thou Art, Old Rugged Cross and I'll Fly Away.

## Known follow-ups
- Offline mode is unverified: service-worker registration could not be tested in the built-in browser pane.
- The keyboard is narrow on phones; consider fewer octaves on small screens.
- The mic chord detection has not been tested with a real piano yet.
- `../piano-course/` holds an abandoned standalone course and can be deleted.
