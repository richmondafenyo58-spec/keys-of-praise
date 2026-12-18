// Generated from piano-course/js/data.js by piano-course/tools/gen-scales.mjs.
export default {
 "id": "s-eastern",
 "level": "scales",
 "title": "Middle-Eastern sounds",
 "blurb": "Both \"Arabian\" scales, Hijaz and Hungarian minor.",
 "lessons": [
  {
   "id": "s-eastern-intro",
   "title": "Two scales called \"Arabian\"",
   "minutes": 4,
   "goal": "Know which \"Arabian scale\" someone means.",
   "steps": [
    {
     "type": "read",
     "title": "One name, two scales",
     "body": "People use \"Arabian scale\" for two different scales:\n- **Major Locrian:** 1 2 3 4 ♭5 ♭6 ♭7. Some books and keyboards call this the Arabian scale.\n- **Double harmonic:** 1 ♭2 3 4 5 ♭6 7. This is the \"snake charmer\" sound most people mean.\n\nThe Phrygian dominant (Hijaz) is a third Middle-Eastern sound: 1 ♭2 3 4 5 ♭6 ♭7."
    },
    {
     "type": "see",
     "title": "Compare them",
     "body": "Same root, three different sounds.",
     "show": {
      "compare": [
       {
        "label": "Major Locrian",
        "scale": "arabian"
       },
       {
        "label": "Double harmonic",
        "scale": "double-harmonic"
       },
       {
        "label": "Phrygian dominant",
        "scale": "phrygian-dominant"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the double harmonic",
     "body": "Feel the two 1½-step gaps.",
     "hand": "R",
     "mode": "wait",
     "target": {
      "scale": "double-harmonic",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    }
   ]
  },
  {
   "id": "s-eastern-majlocrian",
   "title": "\"Arabian\" scale, type 1: major Locrian",
   "minutes": 8,
   "goal": "Play the \"arabian\" scale, type 1: major locrian in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "\"Arabian\" scale, type 1: major Locrian",
     "body": "Also called: major Locrian.\n\n**Formula (steps):** W W H H W W W (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 3 4 ♭5 ♭6 ♭7\n\n**How it sounds:** Strange and exotic: major at the bottom, whole steps on top.\n\n**Where to use it:** Some books and keyboards call this the \"Arabian scale\". Over 7♭13 and 7♭5 sounds. Use it sparingly for colour."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "arabian",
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
      "scale": "arabian",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "see",
     "title": "The chord it goes with: 17♭13",
     "body": "Hold 17♭13 in the left hand while the right hand plays the scale or the lick.",
     "show": {
      "chord": "1:7b13",
      "voicing": "close"
     }
    },
    {
     "type": "play",
     "title": "Learn the lick",
     "body": "A short \"arabian\" scale, type 1: major locrian line: 1 2 3 4 ♭5 ♭6 ♭7 1. Play it in time.",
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
     "body": "Play the chords below. Then add the \"arabian\" scale, type 1: major locrian over the 5 chord in bar 7 (\"me\", held), starting on note 5: play the lick or a few scale notes as a fill, and end on a chord note.",
     "song": "amazing-grace",
     "from": 7,
     "to": 8,
     "chords": [
      "5:7b13",
      "5:7"
     ]
    }
   ]
  },
  {
   "id": "s-eastern-dblharm",
   "title": "\"Arabian\" scale, type 2: double harmonic",
   "minutes": 8,
   "goal": "Play the \"arabian\" scale, type 2: double harmonic in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "\"Arabian\" scale, type 2: double harmonic",
     "body": "Also called: Byzantine, \"Arabic\", Hijaz Kar.\n\n**Formula (steps):** H W+H H W H W+H H (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 ♭2 3 4 5 ♭6 7\n\n**How it sounds:** The classic \"snake charmer\" sound: two big 1½-step gaps.\n\n**Where to use it:** This is what most people mean by the \"Arabian\" sound. Use it over a major chord for a Middle-Eastern intro or worship colour."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "double-harmonic",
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
      "scale": "double-harmonic",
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
     "body": "A short \"arabian\" scale, type 2: double harmonic line: 1 ♭2 3 4 5 ♭6 7 1 7 ♭6 5 4 3 ♭2 1. Play it in time.",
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
        "3",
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
        "b2",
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
     "body": "Play the chords below. Then add the \"arabian\" scale, type 2: double harmonic over the last 1 chord, while the singers hold \"see\": play the lick or a few scale notes as a fill, and end on a chord note.",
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
   "id": "s-eastern-phrygdom",
   "title": "Phrygian dominant (Hijaz)",
   "minutes": 8,
   "goal": "Play the phrygian dominant (hijaz) in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Phrygian dominant (Hijaz)",
     "body": "Also called: Spanish Phrygian, Hijaz on piano, 5th mode of harmonic minor.\n\n**Formula (steps):** H W+H H W H W W (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 ♭2 3 4 5 ♭6 ♭7\n\n**How it sounds:** Middle-Eastern, Spanish, dramatic.\n\n**Where to use it:** Over a 7♭9 chord going to a minor chord (E7♭9 to Am). On a piano, the Arabic maqam Hijaz is played with these notes (singers may bend some notes slightly)."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "phrygian-dominant",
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
      "scale": "phrygian-dominant",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "see",
     "title": "The chord it goes with: 17♭9",
     "body": "Hold 17♭9 in the left hand while the right hand plays the scale or the lick.",
     "show": {
      "chord": "1:7b9",
      "voicing": "close"
     }
    },
    {
     "type": "play",
     "title": "Learn the lick",
     "body": "A short phrygian dominant (hijaz) line: 5 ♭6 5 4 3 ♭2 1. Play it in time.",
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
        "3",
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
        1.5
       ]
      ]
     }
    },
    {
     "type": "apply",
     "title": "Use it in Amazing Grace",
     "body": "Play the chords below. Then add the phrygian dominant (hijaz) over the 5 chord in bar 7 (\"me\", held), starting on note 5: play the lick or a few scale notes as a fill, and end on a chord note.",
     "song": "amazing-grace",
     "from": 7,
     "to": 8,
     "chords": [
      "5:7b9",
      "5:7"
     ]
    }
   ]
  },
  {
   "id": "s-eastern-hungarian",
   "title": "Hungarian minor",
   "minutes": 8,
   "goal": "Play the hungarian minor in any key and use it in a song.",
   "steps": [
    {
     "type": "read",
     "title": "Hungarian minor",
     "body": "Also called: gypsy minor.\n\n**Formula (steps):** W H W+H H H W+H H (H = half step, W = whole step, W+H = 1½ steps)\n**Formula (degrees):** 1 2 ♭3 ♯4 5 ♭6 7\n\n**How it sounds:** Dark, dramatic, Eastern European.\n\n**Where to use it:** Harmonic minor with a raised 4th. Use it over a minor chord for a dramatic, \"exotic\" intro."
    },
    {
     "type": "see",
     "title": "See it on the keyboard",
     "body": "Every note is shown in your chosen key. Change key with the key button.",
     "show": {
      "scale": "hungarian-minor",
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
      "scale": "hungarian-minor",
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
     "body": "A short hungarian minor line: 1 2 ♭3 ♯4 5 ♭6 7 1. Play it in time.",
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
        1.5
       ]
      ]
     }
    },
    {
     "type": "apply",
     "title": "Use it in We Wish You a Merry Christmas",
     "body": "Play the chords below. Then add the hungarian minor over the 6m chord (\"Christ-mas and a\"), starting on note 6: play the lick or a few scale notes as a fill, and end on a chord note.",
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
