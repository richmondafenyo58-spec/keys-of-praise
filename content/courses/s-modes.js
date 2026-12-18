// Generated from piano-course/js/data.js by piano-course/tools/gen-scales.mjs.
export default {
 "id": "s-modes",
 "level": "scales",
 "title": "The 7 modes",
 "blurb": "Ionian to Locrian: the scale of each chord of the key.",
 "lessons": [
  {
   "id": "s-modes-ionian",
   "title": "Ionian (mode 1)",
   "minutes": 8,
   "goal": "Play the ionian (mode 1) in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Ionian (mode 1)",
     "body": "Also called: the major scale.\n\n**Formula (steps):** W W H W W W H (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 3 4 5 6 7\n\n**How it sounds:** Same as the major scale.\n\n**Where to use it:** The major scale started on note 1. It fits the 1 chord. (Over the 4 chord use Lydian instead.)"
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "ionian",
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
      "scale": "ionian",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "see",
     "title": "The chord it goes with: 1maj7",
     "body": "Hold 1maj7 in the left hand while the right hand plays the scale or the lick.",
     "show": {
      "chord": "1:maj7",
      "voicing": "close"
     }
    },
    {
     "type": "play",
     "title": "Learn the lick",
     "body": "A short ionian (mode 1) line: 1 3 5 7 1 7 5 3 1. Play it in time.",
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
     "body": "Play the chords below. Then add the ionian (mode 1) over the last 1 chord, while the singers hold \"see\": play the lick or a few scale notes as a fill, and end on a chord note.",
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
   "id": "s-modes-dorian",
   "title": "Dorian (mode 2)",
   "minutes": 8,
   "goal": "Play the dorian (mode 2) in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Dorian (mode 2)",
     "body": "Also called: minor with a raised 6th.\n\n**Formula (steps):** W H W W W H W (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 ♭3 4 5 6 ♭7\n\n**How it sounds:** Minor but warm and hopeful, not sad.\n\n**Where to use it:** The scale of the 2 chord (Dm7 in C). The favourite scale for minor gospel vamps and neo-soul. Its 6th is what makes it sweet."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "dorian",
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
      "scale": "dorian",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "see",
     "title": "The chord it goes with: 1m7",
     "body": "Hold 1m7 in the left hand while the right hand plays the scale or the lick.",
     "show": {
      "chord": "1:m7",
      "voicing": "close"
     }
    },
    {
     "type": "play",
     "title": "Learn the lick",
     "body": "A short dorian (mode 2) line: 1 2 ♭3 4 5 6 5 ♭3 1. Play it in time.",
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
     "body": "Play the chords below. Then add the dorian (mode 2) over the 6m chord (\"Christ-mas and a\"), starting on note 6: play the lick or a few scale notes as a fill, and end on a chord note.",
     "song": "we-wish-you",
     "from": 6,
     "to": 6,
     "chords": [
      "6:m7"
     ]
    }
   ]
  },
  {
   "id": "s-modes-phrygian",
   "title": "Phrygian (mode 3)",
   "minutes": 8,
   "goal": "Play the phrygian (mode 3) in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Phrygian (mode 3)",
     "body": "Also called: minor with a flat 2nd.\n\n**Formula (steps):** H W W W H W W (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 ♭2 ♭3 4 5 ♭6 ♭7\n\n**How it sounds:** Dark, Spanish, intense.\n\n**Where to use it:** The scale of the 3 chord (Em in C). Use it for dramatic minor moments; the ♭2 is the dark colour."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "phrygian",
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
      "scale": "phrygian",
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
     "body": "A short phrygian (mode 3) line: 1 ♭2 ♭3 ♭2 1 ♭7 1. Play it in time.",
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
        "b2",
        0,
        0.5
       ],
       [
        "b3",
        0,
        0.5
       ],
       [
        "b2",
        0,
        0.5
       ],
       [
        "1",
        0,
        0.5
       ],
       [
        "b7",
        -1,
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
     "body": "Play the chords below. Then add the phrygian (mode 3) over the 6m chord (\"Christ-mas and a\"), starting on note 6: play the lick or a few scale notes as a fill, and end on a chord note.",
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
   "id": "s-modes-lydian",
   "title": "Lydian (mode 4)",
   "minutes": 8,
   "goal": "Play the lydian (mode 4) in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Lydian (mode 4)",
     "body": "Also called: major with a raised 4th.\n\n**Formula (steps):** W W W H W W H (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 3 ♯4 5 6 7\n\n**How it sounds:** Floating, dreamy, \"heavenly\".\n\n**Where to use it:** The scale of the 4 chord (F in C). Worship pads love it: the ♯4 adds light without clashing."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "lydian",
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
      "scale": "lydian",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "see",
     "title": "The chord it goes with: 1maj7",
     "body": "Hold 1maj7 in the left hand while the right hand plays the scale or the lick.",
     "show": {
      "chord": "1:maj7",
      "voicing": "close"
     }
    },
    {
     "type": "play",
     "title": "Learn the lick",
     "body": "A short lydian (mode 4) line: 1 2 3 ♯4 5 7 1. Play it in time.",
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
        "3",
        0,
        0.5
       ],
       [
        "#4",
        0,
        0.5
       ],
       [
        "5",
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
     "title": "Use it in Amazing Grace",
     "body": "Play the chords below. Then add the lydian (mode 4) over the last 1 chord, while the singers hold \"see\": play the lick or a few scale notes as a fill, and end on a chord note.",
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
   "id": "s-modes-mixolydian",
   "title": "Mixolydian (mode 5)",
   "minutes": 8,
   "goal": "Play the mixolydian (mode 5) in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Mixolydian (mode 5)",
     "body": "Also called: major with a flat 7th.\n\n**Formula (steps):** W W H W W H W (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 3 4 5 6 ♭7\n\n**How it sounds:** Bluesy major, strong, \"ready to move\".\n\n**Where to use it:** The scale of the 5 chord (G7 in C) and of every dominant 7 chord. Highlife and praise grooves often sit on it."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "mixolydian",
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
      "scale": "mixolydian",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "see",
     "title": "The chord it goes with: 1⁷",
     "body": "Hold 1⁷ in the left hand while the right hand plays the scale or the lick.",
     "show": {
      "chord": "1:7",
      "voicing": "close"
     }
    },
    {
     "type": "play",
     "title": "Learn the lick",
     "body": "A short mixolydian (mode 5) line: 1 2 3 5 6 ♭7 6 5. Play it in time.",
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
        "6",
        0,
        0.5
       ],
       [
        "b7",
        0,
        0.5
       ],
       [
        "6",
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
     "title": "Use it in Amazing Grace",
     "body": "Play the chords below. Then add the mixolydian (mode 5) over the 5 chord in bar 7 (\"me\", held), starting on note 5: play the lick or a few scale notes as a fill, and end on a chord note.",
     "song": "amazing-grace",
     "from": 7,
     "to": 8,
     "chords": [
      "5:7",
      "5:7"
     ]
    }
   ]
  },
  {
   "id": "s-modes-aeolian",
   "title": "Aeolian (mode 6)",
   "minutes": 8,
   "goal": "Play the aeolian (mode 6) in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Aeolian (mode 6)",
     "body": "Also called: the natural minor scale.\n\n**Formula (steps):** W H W W H W W (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 ♭3 4 5 ♭6 ♭7\n\n**How it sounds:** Sad, serious. Same as natural minor.\n\n**Where to use it:** The scale of the 6 chord (Am in C)."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "aeolian",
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
      "scale": "aeolian",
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
     "body": "A short aeolian (mode 6) line: 5 ♭6 5 4 ♭3 2 1. Play it in time.",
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
        "5",
        0,
        0.5
       ],
       [
        "4",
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
     "body": "Play the chords below. Then add the aeolian (mode 6) over the 6m chord (\"Christ-mas and a\"), starting on note 6: play the lick or a few scale notes as a fill, and end on a chord note.",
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
   "id": "s-modes-locrian",
   "title": "Locrian (mode 7)",
   "minutes": 8,
   "goal": "Play the locrian (mode 7) in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Locrian (mode 7)",
     "body": "Also called: the half-diminished scale.\n\n**Formula (steps):** H W W H W W W (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 ♭2 ♭3 4 ♭5 ♭6 ♭7\n\n**How it sounds:** Unstable, tense, wants to move.\n\n**Where to use it:** The scale of the 7 chord (Bm7♭5 in C) and of the 2 chord in minor keys (Bm7♭5 in A minor)."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "locrian",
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
      "scale": "locrian",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "see",
     "title": "The chord it goes with: 1m7♭5",
     "body": "Hold 1m7♭5 in the left hand while the right hand plays the scale or the lick.",
     "show": {
      "chord": "1:m7b5",
      "voicing": "close"
     }
    },
    {
     "type": "play",
     "title": "Learn the lick",
     "body": "A short locrian (mode 7) line: 1 ♭3 4 ♭5 ♭6 ♭7 ♭6 ♭5 ♭3 1. Play it in time.",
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
        "b5",
        0,
        0.5
       ],
       [
        "b6",
        0,
        0.5
       ],
       [
        "b7",
        0,
        0.5
       ],
       [
        "b6",
        0,
        0.5
       ],
       [
        "b5",
        0,
        0.5
       ],
       [
        "b3",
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
     "body": "Play the chords below. Then add the locrian (mode 7) over the 7m7♭5 chord, starting on note 7: play the lick or a few scale notes as a fill, and end on a chord note.",
     "song": "we-wish-you",
     "from": 3,
     "to": 5,
     "chords": [
      "7:m7b5",
      "3:7",
      "6:m"
     ]
    }
   ]
  }
 ]
};
