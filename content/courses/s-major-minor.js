// Generated from piano-course/js/data.js by piano-course/tools/gen-scales.mjs.
export default {
 "id": "s-major-minor",
 "level": "scales",
 "title": "Major and minor",
 "blurb": "The major scale and the three minor scales.",
 "lessons": [
  {
   "id": "s-major-minor-major",
   "title": "Major scale",
   "minutes": 8,
   "goal": "Play the major scale in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Major scale",
     "body": "Also called: Ionian, \"do re mi\".\n\n**Formula (steps):** W W H W W W H (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 3 4 5 6 7\n\n**How it sounds:** Bright, settled, \"home\".\n\n**Where to use it:** Almost every hymn and worship melody. The chords of a key (1 to 7) are built from it. Learn it in all 12 keys before anything else."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "major",
      "root": "1",
      "octaves": 1
     }
    },
    {
     "type": "play",
     "title": "Play it up and down",
     "body": "Use the fingering in the next step. Slowly and evenly.",
     "hand": "R",
     "mode": "wait",
     "target": {
      "scale": "major",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "read",
     "title": "Fingering for all 12 major scales",
     "body": "Numbers are fingers: 1 = thumb, 5 = little finger. One octave going up.\n\n- **C, D, E, G, A**: right hand 1 2 3 1 2 3 4 5; left hand 5 4 3 2 1 3 2 1\n- **D♭**: right hand 2 3 1 2 3 4 1 2; left hand 3 2 1 4 3 2 1 3\n- **E♭**: right hand 3 1 2 3 4 1 2 3; left hand 3 2 1 4 3 2 1 3\n- **F**: right hand 1 2 3 4 1 2 3 4; left hand 5 4 3 2 1 3 2 1\n- **G♭**: right hand 2 3 4 1 2 3 1 2; left hand 4 3 2 1 3 2 1 4\n- **A♭**: right hand 3 4 1 2 3 1 2 3; left hand 3 2 1 4 3 2 1 3\n- **B♭**: right hand 4 1 2 3 1 2 3 4; left hand 3 2 1 4 3 2 1 3\n- **B**: right hand 1 2 3 1 2 3 4 5; left hand 4 3 2 1 4 3 2 1"
    },
    {
     "type": "see",
     "title": "The chord it goes with: 1",
     "body": "Hold 1 in the left hand while the right hand plays the scale or the lick.",
     "show": {
      "chord": "1",
      "voicing": "close"
     }
    },
    {
     "type": "play",
     "title": "Learn the lick",
     "body": "A short major scale line: 5 6 7 1 2 3 5 3 2 1. Play it in time.",
     "hand": "R",
     "mode": "tempo",
     "tempo": 70,
     "target": {
      "notes": [
       [
        "5",
        -1,
        0.5
       ],
       [
        "6",
        -1,
        0.5
       ],
       [
        "7",
        -1,
        0.5
       ],
       [
        "1",
        0,
        0.5
       ],
       [
        "2",
        0,
        0.5
       ],
       [
        "3",
        0,
        0.5
       ],
       [
        "5",
        0,
        0.5
       ],
       [
        "3",
        0,
        0.5
       ],
       [
        "2",
        0,
        0.5
       ],
       [
        "1",
        0,
        1.5
       ]
      ]
     }
    },
    {
     "type": "apply",
     "title": "Use it in Amazing Grace",
     "body": "Play the chords below. Then add the major scale over the last 1 chord, while the singers hold \"see\": play the lick or a few scale notes as a fill, and end on a chord note.",
     "song": "amazing-grace",
     "from": 15,
     "to": 16,
     "chords": [
      "1:maj7",
      "1"
     ]
    }
   ]
  },
  {
   "id": "s-major-minor-natminor",
   "title": "Natural minor scale",
   "minutes": 8,
   "goal": "Play the natural minor scale in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Natural minor scale",
     "body": "Also called: Aeolian, relative minor.\n\n**Formula (steps):** W H W W H W W (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 ♭3 4 5 ♭6 ♭7\n\n**How it sounds:** Sad, serious, prayerful.\n\n**Where to use it:** Minor worship songs, laments, many African and gospel minor grooves. It has the same notes as the major scale three half steps higher (A minor = C major notes)."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "natural-minor",
      "root": "1",
      "octaves": 1
     }
    },
    {
     "type": "play",
     "title": "Play it up and down",
     "body": "Right hand, one octave, slowly. Keep the thumb on white keys where you can.",
     "hand": "R",
     "mode": "wait",
     "target": {
      "scale": "natural-minor",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "see",
     "title": "The chord it goes with: 1m",
     "body": "Hold 1m in the left hand while the right hand plays the scale or the lick.",
     "show": {
      "chord": "1:m",
      "voicing": "close"
     }
    },
    {
     "type": "play",
     "title": "Learn the lick",
     "body": "A short natural minor scale line: 1 2 ♭3 4 5 ♭3 2 1. Play it in time.",
     "hand": "R",
     "mode": "tempo",
     "tempo": 70,
     "target": {
      "notes": [
       [
        "1",
        0,
        0.5
       ],
       [
        "2",
        0,
        0.5
       ],
       [
        "b3",
        0,
        0.5
       ],
       [
        "4",
        0,
        0.5
       ],
       [
        "5",
        0,
        0.5
       ],
       [
        "b3",
        0,
        0.5
       ],
       [
        "2",
        0,
        0.5
       ],
       [
        "1",
        0,
        1.5
       ]
      ]
     }
    },
    {
     "type": "apply",
     "title": "Use it in We Wish You a Merry Christmas",
     "body": "Play the chords below. Then add the natural minor scale over the 6m chord (\"Christ-mas and a\"), starting on note 6: play the lick or a few scale notes as a fill, and end on a chord note.",
     "song": "we-wish-you",
     "from": 6,
     "to": 6,
     "chords": [
      "6:m"
     ]
    }
   ]
  },
  {
   "id": "s-major-minor-harmminor",
   "title": "Harmonic minor scale",
   "minutes": 8,
   "goal": "Play the harmonic minor scale in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Harmonic minor scale",
     "body": "**Formula (steps):** W H W W H W+H H (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 ♭3 4 5 ♭6 7\n\n**How it sounds:** Dramatic, a little \"Eastern\", with a big jump between ♭6 and 7.\n\n**Where to use it:** Gives the 5 chord of a minor key its major 3rd, so the 5 chord (E7 in A minor) pulls hard home. Use it over the 5 chord in minor songs."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "harmonic-minor",
      "root": "1",
      "octaves": 1
     }
    },
    {
     "type": "play",
     "title": "Play it up and down",
     "body": "Right hand, one octave, slowly. Keep the thumb on white keys where you can.",
     "hand": "R",
     "mode": "wait",
     "target": {
      "scale": "harmonic-minor",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "see",
     "title": "The chord it goes with: 5⁷",
     "body": "Played over the 5 chord of the minor key (for A harmonic minor that is E7).",
     "show": {
      "chord": "5:7",
      "voicing": "close"
     }
    },
    {
     "type": "play",
     "title": "Learn the lick",
     "body": "A short harmonic minor scale line: 5 ♭6 7 1 7 ♭6 5. Play it in time.",
     "hand": "R",
     "mode": "tempo",
     "tempo": 70,
     "target": {
      "notes": [
       [
        "5",
        0,
        0.5
       ],
       [
        "b6",
        0,
        0.5
       ],
       [
        "7",
        0,
        0.5
       ],
       [
        "1",
        1,
        0.5
       ],
       [
        "7",
        0,
        0.5
       ],
       [
        "b6",
        0,
        0.5
       ],
       [
        "5",
        0,
        1.5
       ]
      ]
     }
    },
    {
     "type": "apply",
     "title": "Use it in We Wish You a Merry Christmas",
     "body": "Play the chords below. Then add the harmonic minor scale over the 3⁷ chord that pulls to 6m, using the harmonic minor of note 6: play the lick or a few scale notes as a fill, and end on a chord note.",
     "song": "we-wish-you",
     "from": 5,
     "to": 6,
     "chords": [
      "3:7",
      "6:m"
     ]
    }
   ]
  },
  {
   "id": "s-major-minor-melminor",
   "title": "Melodic minor scale",
   "minutes": 8,
   "goal": "Play the melodic minor scale in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Melodic minor scale",
     "body": "Also called: jazz minor.\n\n**Formula (steps):** W H W W W W H (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 ♭3 4 5 6 7\n\n**How it sounds:** Smooth, hopeful minor, a bit mysterious.\n\n**Where to use it:** Over a minor chord at the end of a line (minor 6 or minor-major 7). In classical music it is played this way going up and as natural minor coming down; in jazz and gospel it is the same both ways."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "melodic-minor",
      "root": "1",
      "octaves": 1
     }
    },
    {
     "type": "play",
     "title": "Play it up and down",
     "body": "Right hand, one octave, slowly. Keep the thumb on white keys where you can.",
     "hand": "R",
     "mode": "wait",
     "target": {
      "scale": "melodic-minor",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "see",
     "title": "The chord it goes with: 1m(maj7)",
     "body": "Hold 1m(maj7) in the left hand while the right hand plays the scale or the lick.",
     "show": {
      "chord": "1:mmaj7",
      "voicing": "close"
     }
    },
    {
     "type": "play",
     "title": "Learn the lick",
     "body": "A short melodic minor scale line: 1 2 ♭3 4 5 6 7 1. Play it in time.",
     "hand": "R",
     "mode": "tempo",
     "tempo": 70,
     "target": {
      "notes": [
       [
        "1",
        0,
        0.5
       ],
       [
        "2",
        0,
        0.5
       ],
       [
        "b3",
        0,
        0.5
       ],
       [
        "4",
        0,
        0.5
       ],
       [
        "5",
        0,
        0.5
       ],
       [
        "6",
        0,
        0.5
       ],
       [
        "7",
        0,
        0.5
       ],
       [
        "1",
        1,
        1.5
       ]
      ]
     }
    },
    {
     "type": "apply",
     "title": "Use it in We Wish You a Merry Christmas",
     "body": "Play the chords below. Then add the melodic minor scale over the 6m chord (\"Christ-mas and a\"), starting on note 6: play the lick or a few scale notes as a fill, and end on a chord note.",
     "song": "we-wish-you",
     "from": 6,
     "to": 6,
     "chords": [
      "6:mmaj7"
     ]
    }
   ]
  }
 ]
};
