// Generated from piano-course/js/data.js by piano-course/tools/gen-scales.mjs.
export default {
 "id": "s-pent-blues",
 "level": "scales",
 "title": "Pentatonic and blues",
 "blurb": "The five-note scales and the blues and gospel scales behind every run.",
 "lessons": [
  {
   "id": "s-pent-blues-majpent",
   "title": "Major pentatonic",
   "minutes": 8,
   "goal": "Play the major pentatonic in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Major pentatonic",
     "body": "Also called: 5-note major.\n\n**Formula (steps):** W W W+H W W+H (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 3 5 6\n\n**How it sounds:** Open, joyful, impossible to sound wrong over the major chord.\n\n**Where to use it:** The number one scale for gospel runs and fills over the 1 chord. Many African melodies use only these five notes."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "major-pentatonic",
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
      "scale": "major-pentatonic",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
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
     "body": "A short major pentatonic line: 1 6 5 3 2 1 6 1. Play it in time.",
     "hand": "R",
     "mode": "tempo",
     "tempo": 70,
     "target": {
      "notes": [
       [
        "1",
        1,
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
        0.5
       ],
       [
        "6",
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
     "title": "Use it in Amazing Grace",
     "body": "Play the chords below. Then add the major pentatonic over the last 1 chord, while the singers hold \"see\": play the lick or a few scale notes as a fill, and end on a chord note.",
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
   "id": "s-pent-blues-minpent",
   "title": "Minor pentatonic",
   "minutes": 8,
   "goal": "Play the minor pentatonic in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Minor pentatonic",
     "body": "Also called: 5-note minor.\n\n**Formula (steps):** W+H W W W+H W (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 ♭3 4 5 ♭7\n\n**How it sounds:** Soulful, strong, bluesy.\n\n**Where to use it:** Over minor chords and minor vamps, and the base of the blues scale. Same notes as the major pentatonic three half steps higher (A minor pentatonic = C major pentatonic)."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "minor-pentatonic",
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
      "scale": "minor-pentatonic",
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
     "body": "A short minor pentatonic line: 1 ♭3 4 5 ♭7 1 ♭7 5 4 ♭3 1. Play it in time.",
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
        "5",
        0,
        0.5
       ],
       [
        "b7",
        0,
        0.5
       ],
       [
        "1",
        1,
        0.5
       ],
       [
        "b7",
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
     "body": "Play the chords below. Then add the minor pentatonic over the 6m chord (\"Christ-mas and a\"), starting on note 6: play the lick or a few scale notes as a fill, and end on a chord note.",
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
   "id": "s-pent-blues-minblues",
   "title": "Blues scale (minor blues)",
   "minutes": 8,
   "goal": "Play the blues scale (minor blues) in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Blues scale (minor blues)",
     "body": "Also called: the blues scale.\n\n**Formula (steps):** W+H W H H W+H W (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 ♭3 4 ♭5 5 ♭7\n\n**How it sounds:** Gritty, churchy, the \"blue note\" (♭5) cries.\n\n**Where to use it:** Fills over the 1 chord in gospel and over minor vamps. Over a major or 7 chord its ♭3 rubs against the chord's 3rd on purpose: that rub is the blues."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "blues",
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
      "scale": "blues",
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
     "body": "A short blues scale (minor blues) line: 1 ♭3 4 ♭5 5 ♭7 5 ♭5 4 ♭3 1. Play it in time.",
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
        "5",
        0,
        0.5
       ],
       [
        "b7",
        0,
        0.5
       ],
       [
        "5",
        0,
        0.5
       ],
       [
        "b5",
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
     "body": "Play the chords below. Then add the blues scale (minor blues) over the 5 chord in bar 7 (\"me\", held), starting on note 5: play the lick or a few scale notes as a fill, and end on a chord note.",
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
   "id": "s-pent-blues-majblues",
   "title": "Major blues scale",
   "minutes": 8,
   "goal": "Play the major blues scale in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Major blues scale",
     "body": "**Formula (steps):** W H H W+H W W+H (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 ♭3 3 5 6\n\n**How it sounds:** Happy blues, old-time gospel and country.\n\n**Where to use it:** Major pentatonic plus the ♭3 as a \"crush\" note that slides into the 3rd. Great for runs over the 1 chord."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "major-blues",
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
      "scale": "major-blues",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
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
     "body": "A short major blues scale line: 1 2 ♭3 3 5 6 5 3 1. Play it in time.",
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
     "body": "Play the chords below. Then add the major blues scale over the last 1 chord, while the singers hold \"see\": play the lick or a few scale notes as a fill, and end on a chord note.",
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
   "id": "s-pent-blues-mixedblues",
   "title": "Gospel blues scale (mixed blues)",
   "minutes": 8,
   "goal": "Play the gospel blues scale (mixed blues) in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Gospel blues scale (mixed blues)",
     "body": "Also called: major + minor blues combined.\n\n**Formula (steps):** W H H H H H W H W (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 ♭3 3 4 ♭5 5 6 ♭7\n\n**How it sounds:** The full gospel sound: happy and bluesy at once.\n\n**Where to use it:** Combine the major and minor blues scales and you get the notes most gospel runs are made from. Use it over the 1 chord and over 7 chords. Resolve to chord notes (1, 3, 5)."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "gospel-mixed",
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
      "scale": "gospel-mixed",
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
     "body": "A short gospel blues scale (mixed blues) line: 1 ♭7 6 5 ♭5 4 3 ♭3 2 1. Play it in time.",
     "hand": "R",
     "mode": "tempo",
     "tempo": 70,
     "target": {
      "notes": [
       [
        "1",
        1,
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
        0.5
       ],
       [
        "b5",
        0,
        0.5
       ],
       [
        "4",
        0,
        0.5
       ],
       [
        "3",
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
     "title": "Use it in Amazing Grace",
     "body": "Play the chords below. Then add the gospel blues scale (mixed blues) over the 5 chord in bar 7 (\"me\", held), starting on note 5: play the lick or a few scale notes as a fill, and end on a chord note.",
     "song": "amazing-grace",
     "from": 7,
     "to": 8,
     "chords": [
      "5:7",
      "5:7"
     ]
    }
   ]
  }
 ]
};
