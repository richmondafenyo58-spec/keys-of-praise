export default {
  id: 'b-first-songs', level: 'beginner', title: 'Your first songs: 1-4-5 and 1-5-6m-4', blurb: 'Two chord patterns that play thousands of songs.',
  lessons: [
    { id: 'b-first-songs-1', title: 'Songs with 1, 4 and 5', minutes: 10, goal: 'Play a whole hymn and a carol with three chords.',
      steps: [
        { type: 'read', title: 'Three chords, many songs', body: 'Most hymns, carols and choruses need only **1, 4 and 5**.\n- **1** feels like home.\n- **4** lifts away from home.\n- **5** pulls you back home.\n\nWhen the melody sits on 1, 3 or 5, use the 1 chord. On 4 or 6, try 4. On 2, 5 or 7, try 5.' },
        { type: 'see', title: '1 - 4 - 5 - 1', body: 'Home, lift, pull, home.', show: { progression: ['1', '4', '5', '1'], voicing: 'close', beats: 4 } },
        { type: 'play', title: 'Play Jesus Loves Me: chords', body: 'Play the chords while the app plays the melody.', hand: 'both', mode: 'tempo', tempo: 80, target: { song: 'jesus-loves-me', part: 'chords', from: 1, to: 8 } },
        { type: 'play', title: 'Now the melody', body: 'Right hand melody only.', hand: 'R', mode: 'wait', target: { song: 'jesus-loves-me', part: 'melody', from: 1, to: 8 } },
        { type: 'apply', title: 'A carol with 1, 4, 5', body: 'Deck the Halls, first line. Two bars of 1, then 5⁷ and back to 1.', song: 'deck-the-halls', from: 1, to: 4, chords: ['1', '1', [['5:7', 2], ['1', 2]], [['1', 1], ['5:7', 1], ['1', 2]]] },
      ] },
    { id: 'b-first-songs-2', title: 'The 1-5-6m-4 loop', minutes: 8, goal: 'Play the loop behind many modern worship songs.',
      steps: [
        { type: 'read', title: 'The modern worship loop', body: '**1 - 5 - 6m - 4** (and its cousins 6m - 4 - 1 - 5 and 1 - 4 - 6m - 5) is used in a huge number of modern worship and pop songs. Arrangements vary, so check each song\'s chart, but once your hands know this loop, many songs feel familiar.\n\nTip: play 5 as 5/7 (5 chord with note 7 in the bass) and the bass walks down: 1, 7, 6, 4.' },
        { type: 'see', title: 'The loop', body: 'Then hear it with a walking bass.', show: { progression: ['1', '5/7', '6:m', '4'], voicing: 'close', beats: 4 } },
        { type: 'play', title: 'Loop it', body: 'Four beats each, steady.', hand: 'both', mode: 'tempo', tempo: 72, target: { chords: ['1', '5', '6:m', '4', '1', '5', '6:m', '4'], voicing: 'close', beats: 4 } },
        { type: 'apply', title: 'The loop in a hymn', body: 'The same chords fit the end of Silent Night\'s first half. Try 1 - 5/7 - 6m - 4 feeling under bars 5 to 8.', song: 'silent-night', from: 5, to: 8, chords: ['4', '1/3', '4', [['1', 1.5], ['6:m', 1.5]]] },
      ] },
  ],
};
