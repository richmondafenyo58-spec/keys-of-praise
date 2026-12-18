// Generated from piano-course/js/data.js by piano-course/tools/gen-scales.mjs.
export default {
 "id": "s-chord-scale",
 "level": "scales",
 "title": "Which scale over which chord",
 "blurb": "The chord is X: safe, colourful and outside scales, and the notes to avoid.",
 "lessons": [
  {
   "id": "s-cs-maj",
   "title": "Over a major chord",
   "minutes": 8,
   "goal": "Choose scales that fit a major chord and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is Major chord. Which scales fit?",
     "body": "**Safe (always works):**\n- **Major scale**: The scale of the key. The 4th is the only note to treat carefully. Pass quickly over: 11 (4th).\n- **Major pentatonic**: No clashing notes at all. The first choice for runs.\n\n**Colourful:**\n- **Lydian (mode 4)**: Raises the 4th, so nothing clashes; dreamy.\n- **Major pentatonic started on the 5 of the chord**: The pentatonic started on the 5th gives 5, 6, 7, 9, 3: modern and open.\n\n**Special or outside sounds:**\n- **Major blues scale**: Old gospel sound. Clashes on purpose: ♯9/♭3: blue note: slide it up into the 3rd.\n- **Gospel blues scale (mixed blues)**: The full gospel run sound. Pass quickly over: 11 (4th). Clashes on purpose: ♯9/♭3: blue note: slide it into the 3rd; ♭7: makes the chord sound like a 7 chord.\n- **Mixolydian (mode 5)**: Use when this chord is about to move to its 4 (C going to F). Pass quickly over: 11 (4th). Clashes on purpose: ♭7: turns the chord into a 7 chord.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Major scale",
        "scale": "major",
        "root": "1"
       },
       {
        "label": "Major pentatonic",
        "scale": "major-pentatonic",
        "root": "1"
       },
       {
        "label": "Lydian (mode 4)",
        "scale": "lydian",
        "root": "1"
       },
       {
        "label": "Major pentatonic (from 5)",
        "scale": "major-pentatonic",
        "root": "5"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Major scale",
     "body": "Right hand, one octave up and down.",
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
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the last 1 chord, while the singers hold \"see\", play the major scale as a fill, then try a colourful one.",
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
   "id": "s-cs-min",
   "title": "Over a minor chord",
   "minutes": 8,
   "goal": "Choose scales that fit a minor chord and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is Minor chord. Which scales fit?",
     "body": "**Safe (always works):**\n- **Natural minor scale**: The plain minor scale. Pass quickly over the ♭6. Pass quickly over: ♭13/♯5.\n- **Dorian (mode 2)**: Minor with a sweet 6th; nothing clashes.\n- **Minor pentatonic**: No clashing notes. First choice for runs.\n\n**Colourful:**\n- **Melodic minor scale**: Smooth, modern minor.\n- **Harmonic minor scale**: Dramatic; best when the chord is the 1 of a minor key. Pass quickly over: ♭13/♯5.\n\n**Special or outside sounds:**\n- **Blues scale (minor blues)**: Gospel and blues grit. Clashes on purpose: ♯11/♭5: blue note: pass through it.\n- **Phrygian (mode 3)**: Dark, Spanish colour. Pass quickly over: ♭9, ♭13/♯5.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:m",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Natural minor scale",
        "scale": "natural-minor",
        "root": "1"
       },
       {
        "label": "Dorian (mode 2)",
        "scale": "dorian",
        "root": "1"
       },
       {
        "label": "Minor pentatonic",
        "scale": "minor-pentatonic",
        "root": "1"
       },
       {
        "label": "Melodic minor scale",
        "scale": "melodic-minor",
        "root": "1"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Natural minor scale",
     "body": "Right hand, one octave up and down.",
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
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the 6m chord (\"Christ-mas and a\"), starting on note 6, play the natural minor scale as a fill, then try a colourful one.",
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
   "id": "s-cs-maj7",
   "title": "Over a major 7 (maj7)",
   "minutes": 8,
   "goal": "Choose scales that fit a major 7 (maj7) and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is Major 7 (maj7). Which scales fit?",
     "body": "**Safe (always works):**\n- **Major scale**: Treat the 4th as a passing note. Pass quickly over: 11 (4th).\n- **Major pentatonic**: Never clashes.\n\n**Colourful:**\n- **Lydian (mode 4)**: The dreamy worship sound; nothing to avoid.\n- **Major pentatonic started on the 5 of the chord**: 5, 6, 7, 9, 3: open and modern.\n- **Major pentatonic started on the 2 of the chord**: 9, 3, ♯11, 13, 7: the Lydian sound in five notes.\n- **Bebop major scale**: Smooth runs. Pass quickly over: 11 (4th). Clashes on purpose: ♭13/♯5: passing note between 5 and 6: play it off the beat.\n\n**Special or outside sounds:**\n- **Harmonic major scale**: Major with a tear; the ♭6 leans down to 5. Pass quickly over: 11 (4th), ♭13/♯5.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:maj7",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Major scale",
        "scale": "major",
        "root": "1"
       },
       {
        "label": "Major pentatonic",
        "scale": "major-pentatonic",
        "root": "1"
       },
       {
        "label": "Lydian (mode 4)",
        "scale": "lydian",
        "root": "1"
       },
       {
        "label": "Major pentatonic (from 5)",
        "scale": "major-pentatonic",
        "root": "5"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Major scale",
     "body": "Right hand, one octave up and down.",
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
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the last 1 chord, while the singers hold \"see\", play the major scale as a fill, then try a colourful one.",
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
   "id": "s-cs-dom7",
   "title": "Over a dominant 7 (7)",
   "minutes": 8,
   "goal": "Choose scales that fit a dominant 7 (7) and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is Dominant 7 (7). Which scales fit?",
     "body": "**Safe (always works):**\n- **Mixolydian (mode 5)**: The home scale of a 7 chord. Pass quickly over the 4th. Pass quickly over: 11 (4th).\n- **Major pentatonic**: No clashing notes.\n\n**Colourful:**\n- **Bebop dominant scale**: Swinging runs. Pass quickly over: 11 (4th). Clashes on purpose: 7: passing note between ♭7 and 1: play it off the beat.\n- **Lydian dominant**: Bright and modern, nothing to avoid.\n- **Gospel blues scale (mixed blues)**: The gospel run sound. Its ♭3 is really the ♯9. Pass quickly over: 11 (4th).\n- **Blues scale (minor blues)**: Bluesy; the ♭3 works as the ♯9. Pass quickly over: 11 (4th).\n\n**Special or outside sounds:**\n- **Altered scale**: Only when the chord is about to resolve (G7 going to C).\n- **Diminished scale (half-whole)**: Slick tension; very common in gospel.\n- **Whole-tone scale**: Floating, dreamy tension.\n- **Phrygian dominant (Hijaz)**: When the 7 chord goes to a minor chord (E7 to Am). Pass quickly over: 11 (4th).\n- **Minor pentatonic started on the ♭3 of the chord**: Trick: the minor pentatonic a minor 3rd up gives ♯9, ♯11, ♭13, ♭7, ♭9: an \"altered\" sound with five easy notes.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:7",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Mixolydian (mode 5)",
        "scale": "mixolydian",
        "root": "1"
       },
       {
        "label": "Major pentatonic",
        "scale": "major-pentatonic",
        "root": "1"
       },
       {
        "label": "Bebop dominant scale",
        "scale": "bebop-dominant",
        "root": "1"
       },
       {
        "label": "Lydian dominant",
        "scale": "lydian-dominant",
        "root": "1"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Mixolydian (mode 5)",
     "body": "Right hand, one octave up and down.",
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
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the 5 chord in bar 7 (\"me\", held), starting on note 5, play the mixolydian (mode 5) as a fill, then try a colourful one.",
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
   "id": "s-cs-m7",
   "title": "Over a minor 7 (m7)",
   "minutes": 8,
   "goal": "Choose scales that fit a minor 7 (m7) and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is Minor 7 (m7). Which scales fit?",
     "body": "**Safe (always works):**\n- **Dorian (mode 2)**: The usual choice, especially for the 2 chord.\n- **Minor pentatonic**: Never clashes.\n- **Aeolian (mode 6)**: For the 6 chord or a sad sound. Pass quickly over the ♭6. Pass quickly over: ♭13/♯5.\n\n**Colourful:**\n- **Major pentatonic started on the 4 of the chord**: The major pentatonic on the 4th gives 11, 5, 13, 1, 9: the Dorian sound.\n- **Blues scale (minor blues)**: Gospel grit. Clashes on purpose: ♯11/♭5: blue note: pass through it.\n\n**Special or outside sounds:**\n- **Phrygian (mode 3)**: Dark: for the 3 chord (Em7 in C). Pass quickly over: ♭9, ♭13/♯5.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:m7",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Dorian (mode 2)",
        "scale": "dorian",
        "root": "1"
       },
       {
        "label": "Minor pentatonic",
        "scale": "minor-pentatonic",
        "root": "1"
       },
       {
        "label": "Aeolian (mode 6)",
        "scale": "aeolian",
        "root": "1"
       },
       {
        "label": "Major pentatonic (from 4)",
        "scale": "major-pentatonic",
        "root": "4"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Dorian (mode 2)",
     "body": "Right hand, one octave up and down.",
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
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the 6m chord (\"Christ-mas and a\"), starting on note 6, play the dorian (mode 2) as a fill, then try a colourful one.",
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
   "id": "s-cs-m7b5",
   "title": "Over a half-diminished (m7♭5)",
   "minutes": 8,
   "goal": "Choose scales that fit a half-diminished (m7♭5) and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is Half-diminished (m7♭5). Which scales fit?",
     "body": "**Safe (always works):**\n- **Locrian (mode 7)**: The usual choice. Pass quickly over the ♭2. Pass quickly over: ♭9.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:m7b5",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Locrian (mode 7)",
        "scale": "locrian",
        "root": "1"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Locrian (mode 7)",
     "body": "Right hand, one octave up and down.",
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
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the 7m7♭5 chord, starting on note 7, play the locrian (mode 7) as a fill, then try a colourful one.",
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
  },
  {
   "id": "s-cs-dim7",
   "title": "Over a diminished 7 (°7)",
   "minutes": 8,
   "goal": "Choose scales that fit a diminished 7 (°7) and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is Diminished 7 (°7). Which scales fit?",
     "body": "**Safe (always works):**\n- **Diminished scale (whole-half)**: Every chord note has a note a whole step above it. Nothing clashes.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:dim7",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Diminished scale (whole-half)",
        "scale": "dim-wh",
        "root": "1"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Diminished scale (whole-half)",
     "body": "Right hand, one octave up and down.",
     "hand": "R",
     "mode": "wait",
     "target": {
      "scale": "dim-wh",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the passing ♯1°7 chord, starting on ♯1, play the diminished scale (whole-half) as a fill, then try a colourful one.",
     "song": "jingle-bells",
     "from": 9,
     "to": 10,
     "chords": [
      "1",
      [
       [
        "1",
        2
       ],
       [
        "#1:dim7",
        2
       ]
      ]
     ]
    }
   ]
  },
  {
   "id": "s-cs-sus",
   "title": "Over a sus chord (7sus4)",
   "minutes": 8,
   "goal": "Choose scales that fit a sus chord (7sus4) and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is Sus chord (7sus4). Which scales fit?",
     "body": "**Safe (always works):**\n- **Mixolydian (mode 5)**: Treat the 3rd as a passing note. Pass quickly over: 3 (fights the sus 4th: only as a quick passing note).\n- **Major pentatonic started on the ♭7 of the chord**: The major pentatonic a whole step down gives ♭7, 1, 9, 4, 5: the perfect sus sound.\n\n**Colourful:**\n- **Dorian (mode 2)**: Its ♭3 sounds like a ♯9 over the sus chord: bluesy. Clashes on purpose: ♯9/♭3: bluesy ♯9 colour.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:7sus4",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Mixolydian (mode 5)",
        "scale": "mixolydian",
        "root": "1"
       },
       {
        "label": "Major pentatonic (from ♭7)",
        "scale": "major-pentatonic",
        "root": "b7"
       },
       {
        "label": "Dorian (mode 2)",
        "scale": "dorian",
        "root": "1"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Mixolydian (mode 5)",
     "body": "Right hand, one octave up and down.",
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
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the 5 chord in bar 7 (\"me\", held), starting on note 5, play the mixolydian (mode 5) as a fill, then try a colourful one.",
     "song": "amazing-grace",
     "from": 7,
     "to": 8,
     "chords": [
      "5:7sus4",
      "5:7"
     ]
    }
   ]
  },
  {
   "id": "s-cs-alt",
   "title": "Over a altered dominant (7alt)",
   "minutes": 8,
   "goal": "Choose scales that fit a altered dominant (7alt) and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is Altered dominant (7alt). Which scales fit?",
     "body": "**Safe (always works):**\n- **Altered scale**: Made for this chord.\n\n**Colourful:**\n- **Minor pentatonic started on the ♭3 of the chord**: Five-note shortcut to the altered sound.\n\n**Special or outside sounds:**\n- **Diminished scale (half-whole)**: Mixes ♭9 and ♯9 with the natural 13. Clashes on purpose: 5: the natural 5th fights the chord's ♭13; 13 (6th): the natural 13 fights the chord's ♭13.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:7alt",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Altered scale",
        "scale": "altered",
        "root": "1"
       },
       {
        "label": "Minor pentatonic (from ♭3)",
        "scale": "minor-pentatonic",
        "root": "b3"
       },
       {
        "label": "Diminished scale (half-whole)",
        "scale": "dim-hw",
        "root": "1"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Altered scale",
     "body": "Right hand, one octave up and down.",
     "hand": "R",
     "mode": "wait",
     "target": {
      "scale": "altered",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the 5 chord in bar 7 (\"me\", held), starting on note 5, play the altered scale as a fill, then try a colourful one.",
     "song": "amazing-grace",
     "from": 7,
     "to": 8,
     "chords": [
      "5:7alt",
      "5:7"
     ]
    }
   ]
  },
  {
   "id": "s-cs-7b9",
   "title": "Over a 7 flat 9 (7♭9)",
   "minutes": 8,
   "goal": "Choose scales that fit a 7 flat 9 (7♭9) and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is 7 flat 9 (7♭9). Which scales fit?",
     "body": "**Safe (always works):**\n- **Diminished scale (half-whole)**: The standard choice: half-whole diminished.\n\n**Colourful:**\n- **Phrygian dominant (Hijaz)**: When the chord goes to a minor chord. Pass quickly over: 11 (4th).\n\n**Special or outside sounds:**\n- **Altered scale**: Even more tension; drops the natural 5th.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:7b9",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Diminished scale (half-whole)",
        "scale": "dim-hw",
        "root": "1"
       },
       {
        "label": "Phrygian dominant (Hijaz)",
        "scale": "phrygian-dominant",
        "root": "1"
       },
       {
        "label": "Altered scale",
        "scale": "altered",
        "root": "1"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Diminished scale (half-whole)",
     "body": "Right hand, one octave up and down.",
     "hand": "R",
     "mode": "wait",
     "target": {
      "scale": "dim-hw",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the 5 chord in bar 7 (\"me\", held), starting on note 5, play the diminished scale (half-whole) as a fill, then try a colourful one.",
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
   "id": "s-cs-7s9",
   "title": "Over a 7 sharp 9 (7♯9)",
   "minutes": 8,
   "goal": "Choose scales that fit a 7 sharp 9 (7♯9) and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is 7 sharp 9 (7♯9). Which scales fit?",
     "body": "**Safe (always works):**\n- **Diminished scale (half-whole)**: Contains both ♭9 and ♯9.\n- **Altered scale**: All the altered notes.\n\n**Colourful:**\n- **Blues scale (minor blues)**: The ♯9 is the blues scale's ♭3: the \"gospel 7♯9\". Pass quickly over: 11 (4th).\n- **Gospel blues scale (mixed blues)**: Gospel runs over the 7♯9. Pass quickly over: 11 (4th). Clashes on purpose: 9: the natural 9 rubs against the ♯9: pass through it.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:7#9",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Diminished scale (half-whole)",
        "scale": "dim-hw",
        "root": "1"
       },
       {
        "label": "Altered scale",
        "scale": "altered",
        "root": "1"
       },
       {
        "label": "Blues scale (minor blues)",
        "scale": "blues",
        "root": "1"
       },
       {
        "label": "Gospel blues scale (mixed blues)",
        "scale": "gospel-mixed",
        "root": "1"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Diminished scale (half-whole)",
     "body": "Right hand, one octave up and down.",
     "hand": "R",
     "mode": "wait",
     "target": {
      "scale": "dim-hw",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the 5 chord in bar 7 (\"me\", held), starting on note 5, play the diminished scale (half-whole) as a fill, then try a colourful one.",
     "song": "amazing-grace",
     "from": 7,
     "to": 8,
     "chords": [
      "5:7#9",
      "5:7"
     ]
    }
   ]
  },
  {
   "id": "s-cs-7s11",
   "title": "Over a 7 sharp 11 (7♯11)",
   "minutes": 8,
   "goal": "Choose scales that fit a 7 sharp 11 (7♯11) and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is 7 sharp 11 (7♯11). Which scales fit?",
     "body": "**Safe (always works):**\n- **Lydian dominant**: Made for this chord. Pass quickly over: 5.\n\n**Colourful:**\n- **Whole-tone scale**: Adds the ♭13 for a dreamier sound.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:7#11",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Lydian dominant",
        "scale": "lydian-dominant",
        "root": "1"
       },
       {
        "label": "Whole-tone scale",
        "scale": "whole-tone",
        "root": "1"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Lydian dominant",
     "body": "Right hand, one octave up and down.",
     "hand": "R",
     "mode": "wait",
     "target": {
      "scale": "lydian-dominant",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the 5 chord in bar 7 (\"me\", held), starting on note 5, play the lydian dominant as a fill, then try a colourful one.",
     "song": "amazing-grace",
     "from": 7,
     "to": 8,
     "chords": [
      "5:7#11",
      "5:7"
     ]
    }
   ]
  },
  {
   "id": "s-cs-aug",
   "title": "Over a augmented (+)",
   "minutes": 8,
   "goal": "Choose scales that fit a augmented (+) and use one in a song.",
   "steps": [
    {
     "type": "read",
     "title": "The chord is Augmented (+). Which scales fit?",
     "body": "**Safe (always works):**\n- **Whole-tone scale**: Fits perfectly; nothing clashes.\n\n**Colourful:**\n- **Altered scale**: When the + chord acts like a 7 chord going somewhere.\n\nA note to \"pass quickly over\" is an avoid note: it sits a half step above a chord note, so it clashes if you hold it."
    },
    {
     "type": "see",
     "title": "The chord",
     "body": "Left hand holds this chord while the right hand plays the scale.",
     "show": {
      "chord": "1:aug",
      "voicing": "close"
     }
    },
    {
     "type": "see",
     "title": "Compare the scales",
     "body": "Each scale shown on the same root, in your key.",
     "show": {
      "compare": [
       {
        "label": "Whole-tone scale",
        "scale": "whole-tone",
        "root": "1"
       },
       {
        "label": "Altered scale",
        "scale": "altered",
        "root": "1"
       }
      ]
     }
    },
    {
     "type": "play",
     "title": "Play the safe scale: Whole-tone scale",
     "body": "Right hand, one octave up and down.",
     "hand": "R",
     "mode": "wait",
     "target": {
      "scale": "whole-tone",
      "root": "1",
      "octaves": 1,
      "direction": "updown"
     }
    },
    {
     "type": "apply",
     "title": "Use it in a song",
     "body": "Play the chords. Over the 5 chord in bar 7 (\"me\", held), starting on note 5, play the whole-tone scale as a fill, then try a colourful one.",
     "song": "amazing-grace",
     "from": 7,
     "to": 8,
     "chords": [
      "5:aug",
      "5:7"
     ]
    }
   ]
  }
 ]
};
