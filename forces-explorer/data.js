/* Forces & Motion! data (Canadian English, no em or en dashes, ages 4 and 6).
   Each lab: guess (WL.guess, asked before the test), the test is drawn and run
   in index.html, then notice, explain (age4 / age6), a quick check, a sticker
   and a "Your turn, for real!" card. Sticker ids are "forces:<id>".
   guess.answer and check answers are indexes into their own choices list. */
(function () {
  'use strict';

  const LABS = [
    {
      id: 'push', emoji: '🚗', name: 'Push and Pull', colour: '#2563eb',
      sticker: { id: 'push', emoji: '🚗', name: 'Push Pro' },
      home: { id: 'ramp-roll', label: 'Ramp Racers' },
      guess: {
        q4: 'A toy car sits still. You give it a little push, then a big push. Which push makes it go further?',
        q6: 'A toy car sits still. You give it a little push, a middle push and a big push. Which one makes it go furthest?',
        choices: [['💪', 'The big push'], ['🤏', 'The little push'], ['🤝', 'They go the same']], answer: 0
      },
      cue4: 'Push the car! Try the little push and the big push.',
      cue6: 'Push the car! Try all three pushes. Count the blocks to see how far it goes.',
      age4: {
        title: 'Bigger Push, Bigger Change',
        text: 'A push makes things start to move. A bigger push makes the car go faster, so it goes further. A push from the side makes a rolling ball turn!',
        fact: 'Pushes and pulls are called forces. Forces can start things, stop things, speed them up and turn them.'
      },
      age6: {
        title: 'Forces Start, Stop and Turn',
        text: 'A push or a pull is a force. A bigger push makes the car go faster, and a faster car rolls much further before the floor slows it down. A force can also stop something, or push it from the side to change its direction.',
        fact: 'The big push went more than twice as far as the middle push! Going faster means going a lot further before stopping.'
      },
      try4: 'With a grown-up, roll a ball to each other on the floor. Give it a soft push, then a bigger push. Then try to stop it!',
      try6: 'Roll a ball across the floor. Can you make it turn by giving it a gentle push from the side? Can you stop it with one finger?',
      tryEmoji: '⚽'
    },
    {
      id: 'gravity', emoji: '👟', name: 'Drop Test', colour: '#7c3aed',
      sticker: { id: 'gravity', emoji: '🪶', name: 'Drop Detective' },
      home: { id: 'ball-drop', label: 'Heavy or Light Drop Race' },
      guess: {
        q4: 'You hold a heavy shoe and a light ball up high. You let go of both at the same time. Which lands first?',
        q6: 'You hold a heavy shoe and a light ball up high. You let go of both at the same time. Which lands first?',
        choices: [['🤝', 'They land together'], ['👟', 'The heavy shoe'], ['⚽', 'The light ball']], answer: 0
      },
      cue4: 'Pick two things, then let go! Try all three pairs.',
      cue6: 'Drop all three pairs. Then jump on Earth and on the Moon!',
      age4: {
        title: 'Everything Falls Down',
        text: 'Gravity pulls everything down to the ground. Heavy and light things fall together! Air pushes up on a flat sheet of paper, so it floats down slowly. Scrunch it into a ball and it falls fast.',
        fact: 'Heavy things do not fall faster. The shoe and the ball landed together!'
      },
      age6: {
        title: 'Gravity Pulls Everything',
        text: 'Gravity pulls everything toward the Earth. When air does not get in the way, heavy and light things fall at the same speed. A flat sheet of paper is wide and light, so air pushes back on it and it drifts down slowly.',
        fact: 'The Moon has no air. In 1971 an astronaut on the Moon dropped a hammer and a feather, and they landed together! The Moon pulls about 6 times less than Earth, so you could jump about 6 times higher there.'
      },
      try4: 'Drop a flat sheet of paper and a scrunched paper ball at the same time. Which lands first?',
      try6: 'Drop a book and a sheet of paper. Then lay the paper flat on top of the book and drop them together. What happens to the paper?',
      tryEmoji: '📄',
      check4: {
        q: 'Which one falls the slowest?',
        choices: [['📄', 'A flat sheet of paper'], ['⚪', 'A scrunched paper ball'], ['👟', 'A shoe']], answer: 0,
        hint: 'Remember the paper that floated down. Air pushed up on it.'
      },
      check6: {
        q: 'On the Moon there is no air. An astronaut drops a hammer and a feather. What happens?',
        choices: [['🤝', 'They land together'], ['🔨', 'The hammer lands first'], ['🪶', 'The feather floats away']], answer: 0,
        hint: 'With no air in the way, heavy and light things fall at the same speed.'
      }
    },
    {
      id: 'friction', emoji: '🛷', name: 'Slippy or Grippy?', colour: '#0891b2',
      sticker: { id: 'friction', emoji: '🛷', name: 'Slide Scientist' },
      home: { id: 'ramp-roll', label: 'Ramp Racers' },
      guess: {
        q4: 'A toy sled slides down the slide onto the floor. Which floor lets it slide the furthest?',
        q6: 'A toy sled slides down the same slide each time. Only the floor changes. Which floor lets it slide the furthest?',
        choices: [['🧊', 'Ice'], ['🟥', 'Carpet'], ['🟫', 'Sandpaper']], answer: 0
      },
      cue4: 'Pick a floor, then let the sled go! Try all four floors.',
      cue6: 'Fair test: same slide, same sled. Try all four floors and count the blocks.',
      age4: {
        title: 'Smooth Slides, Rough Grabs',
        text: 'On smooth, slippy ice the sled slid all the way to the wall! Rough floors like carpet and sandpaper rub on the sled and slow it down. That rubbing is called friction.',
        fact: 'Rub your hands together fast. Do they get warm? That is friction too!'
      },
      age6: {
        title: 'Friction Slows Things Down',
        text: 'Friction is a force that happens when two things rub. Rough floors have lots of tiny bumps that catch and grab, so friction is big and the sled stops soon. Ice is very smooth, so friction is tiny and the sled keeps sliding.',
        fact: 'Friction is useful too! Without it, your shoes would slip on every floor, and a car could not stop.'
      },
      try4: 'Roll a toy car down a ramp onto the carpet. Then roll it onto the bare floor. Where does it go further?',
      try6: 'Make a ramp with a board and books. Roll a toy car onto the bare floor, a towel and the carpet. Mark where it stops each time with tape.',
      tryEmoji: '🚗',
      check4: {
        q: 'You walk on an icy path. Which boots help you not slip?',
        choices: [['🥾', 'Boots with bumpy, grippy soles'], ['👞', 'Shoes with smooth, flat soles'], ['🩴', 'Flip flops']], answer: 0,
        hint: 'Rough and bumpy means more friction. More friction means more grip.'
      },
      check6: {
        q: 'Why do people sprinkle sand on icy sidewalks?',
        choices: [['🟫', 'Sand makes the ice rough and grippy'], ['🔥', 'Sand melts the ice'], ['💧', 'Sand turns the ice into water']], answer: 0,
        hint: 'Think of the sandpaper floor. Rough things make more friction.'
      }
    },
    {
      id: 'heavy', emoji: '🛒', name: 'Wagon Push', colour: '#ea580c',
      sticker: { id: 'heavy', emoji: '🎃', name: 'Wagon Mover' },
      home: null,
      guess: {
        q4: 'One wagon is empty. One wagon is full of pumpkins. You give each one the same push. Which one is harder to get moving?',
        q6: 'One wagon is empty. One is full of pumpkins. You give each one the same push. Which one is harder to get moving?',
        choices: [['🎃', 'The full wagon'], ['🛒', 'The empty wagon'], ['🤝', 'Both the same']], answer: 0
      },
      cue4: 'Push each wagon. Then stop each wagon!',
      cue6: 'Push each wagon with the same push. Then stop each one. Count the blocks!',
      age4: {
        title: 'Heavy Is Hard to Start and Stop',
        text: 'With the same push, the empty wagon zoomed far and the full wagon moved only a little. Heavy things are harder to get moving. They are harder to stop, too!',
        fact: 'Heavy things do not fall faster. In the Drop Test, heavy and light things land together.'
      },
      age6: {
        title: 'Heavy Things Keep Doing What They Do',
        text: 'Things keep doing what they are doing: staying still, or rolling along. Scientists call this inertia. The more stuff something is made of, the more inertia it has, so it needs a bigger push to start and a bigger push to stop.',
        fact: 'This is why a big truck needs a long way to stop. Always wait on the sidewalk until cars have stopped.'
      },
      try4: 'With a grown-up, push an empty laundry basket across the floor. Now put some books in it. Is it harder to push?',
      try6: 'Push an empty laundry basket, then one with books inside. Which is harder to start? Ask a grown-up to slide each one to you. Which is harder to stop?',
      tryEmoji: '🧺',
      check4: {
        q: 'A beach ball and a bowling ball roll toward you, just as fast. Which one is harder to stop?',
        choices: [['🎳', 'The bowling ball'], ['🏐', 'The beach ball'], ['🤝', 'Both the same']], answer: 0,
        hint: 'The full wagon was harder to stop. Heavy things are harder to stop.'
      },
      check6: {
        q: 'A bicycle and a big truck go the same speed. Which one needs a longer way to stop?',
        choices: [['🚚', 'The big truck'], ['🚲', 'The bicycle'], ['🤝', 'Both the same']], answer: 0,
        hint: 'More stuff means more inertia, so it is harder to stop.'
      }
    },
    {
      id: 'rocket', emoji: '🛹', name: 'Rockets and Skaters', colour: '#db2777',
      sticker: { id: 'rocket', emoji: '🚀', name: 'Push Back Rocket' },
      home: { id: 'balloon-rocket', label: 'Balloon Rocket' },
      guess: {
        q4: 'A child stands on a skateboard and throws a heavy ball forward. What happens to the child?',
        q6: 'A child stands on a skateboard and throws a heavy ball forward. What happens to the child?',
        choices: [['⬅️', 'Rolls backward'], ['➡️', 'Rolls forward after the ball'], ['🧍', 'Stays still']], answer: 0
      },
      cue4: 'First, the skateboard. Throw the ball! Which way will the skater roll?',
      cue6: 'First, the skateboard. Throw the heavy ball, then the light ball. Which one pushes the skater back more?',
      age4: {
        title: 'Every Push Has a Push Back',
        text: 'Throw a ball forward, and you get pushed backward! Air rushes out of a balloon one way, and the balloon zooms the other way. A swimmer pushes water back and glides forward.',
        fact: 'Rockets work like this too. Hot gas blasts down, and the rocket goes up!'
      },
      age6: {
        title: 'Push One Way, Go the Other Way',
        text: 'When you push on something, it pushes back on you just as hard, the opposite way. Throw a heavy ball and it pushes you back a lot. A light ball pushes back only a tiny bit. Swimmers push water back to go forward, and rockets push hot gas down to go up.',
        fact: 'A rocket does not need air to push on. It pushes its own hot gas out, so it works in space too.'
      },
      try4: 'Grown-up job: blow up a balloon and tape it to a straw on a string. Then you let go! Which way does it zoom?',
      try6: 'Make a balloon rocket with a grown-up. Try a long balloon and a round one. Which one zooms further? Count the steps.',
      tryEmoji: '🎈',
      check4: {
        q: 'A rocket blasts hot gas down. Which way does the rocket go?',
        choices: [['⬆️', 'Up'], ['⬇️', 'Down'], ['↔️', 'Sideways']], answer: 0,
        hint: 'The balloon zoomed the opposite way from the air.'
      },
      check6: {
        q: 'How does a swimmer move forward?',
        choices: [['🏊', 'Pushes water backward'], ['💦', 'Pushes water forward'], ['🌊', 'Floats and waits for a wave']], answer: 0,
        hint: 'Push one way, go the other way. Remember the swimmer in the pool.'
      }
    }
  ];

  window.FORCES_DATA = {
    LABS,
    greet4: 'Welcome to Forces and Motion! Push, drop, slide, throw and zoom. Guess first, then test it!',
    greet6: 'Welcome to Forces and Motion! Push a car, drop a shoe and a ball, race a sled on four floors, push heavy wagons and throw from a skateboard. Guess first, then test it!',
    grown: [
      'Every lab asks for a guess first, then the child runs the test on screen. A wrong guess is welcome: "Scientists love surprises."',
      'The sticker comes after the test and a short check question, never from one tap.',
      'For real: balloons are a grown-up job. Burst balloon pieces can choke young children, so pick them up straight away. Drop things from standing height only, never from stairs or windows.',
      'The drop and slide animations follow simple physics: heavy and light things fall together, rough floors stop the sled sooner, the same push moves a heavy wagon less.'
    ]
  };
})();
