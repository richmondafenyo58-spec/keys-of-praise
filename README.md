# Keys of Praise

A web app that teaches gospel and worship piano, from beginner to pro, in any key. It works on phones, tablets and laptops (Android, iPhone, Windows, Mac) in the browser, and can be installed to the home screen.

- **Hands-on lessons:** notes fall onto the keys. "Wait for me" mode waits for the right notes; "Play in time" mode scores timing. You get stars.
- **Three ways to play:** a MIDI keyboard (USB or Bluetooth, in Chrome or Edge), a real piano through the microphone, or the on-screen keys.
- **Library:** Beginner, Intermediate, Advanced and Pro courses; scales; chords and voicings; key-by-key reharmonization; hymns, Christmas songs, worship and African praise songs.
- **Song lessons in all 12 keys:** chord chart, right hand, left hand, both hands, and other chords you can use.
- **My songs:** type any song's chords (and, if you like, its melody) once, and the app teaches it in every key. Saved on the device only.

## Run it locally

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173. The microphone and MIDI keyboards need `https://` (or `localhost`), so host it on an https site for phones.

## Checks

```bash
node tests/theory.test.mjs && node tests/lesson.test.mjs && node tests/mysong.test.mjs && node tools/validate.mjs
```

## Adding lessons and songs

See [CONTENT.md](CONTENT.md). Everything is written with key-relative numbers, so it works in every key. Copyrighted songs may only be added as chord patterns, without lyrics or melody.

## Limits

- **iPhone and iPad:** Safari cannot use MIDI keyboards, so use the microphone there.
- **Microphone:** it hears single notes reliably. For chords it checks that the expected notes are sounding, so it works best in a quiet room.
