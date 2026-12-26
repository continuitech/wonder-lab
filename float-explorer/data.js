/* Float or Sink! data (Canadian English, no em or en dashes, ages 4 and 6).
   Each lab: guess (WL.guess, asked before the test), the test is drawn and run
   in index.html, then notice, explain (age4 / age6), a quick check, a sticker
   and a "Your turn, for real!" card. Sticker ids are "float:<id>".
   guess.choices6 / answer6, when present, replace the choices for age 6. */
(function () {
  'use strict';

  const SAFE4 = 'A grown-up stays right beside you, and use a tub or a bowl, never deep water.';

  const LABS = [
    {
      id: 'sort', emoji: '🍊', name: 'Float or Sink Tank', colour: '#0284c7',
      sticker: { id: 'sort', emoji: '🍊', name: 'Float Sorter' },
      home: { id: 'sink-float', label: 'Sink or Float?' },
      guess: {
        q4: 'An orange floats in water. What will it do if we peel it first?',
        q6: 'An orange floats in water. What will it do if we take its peel off?',
        choices: [['⬇️', 'It sinks'], ['⬆️', 'It floats higher'], ['🟰', 'It floats the same']], answer: 0
      },
      cue4: 'Pick a thing. Guess float or sink, then drop it in!',
      cue6: 'Test every thing. Guess float or sink first, then drop it in. Save the orange for last!',
      age4: {
        title: 'Light for Its Size Floats',
        text: 'Things that are heavy for their size sink, like the key. Things that are light for their size float, like the toy duck. The orange peel is full of tiny air pockets, like a life jacket. Without its peel, the orange sinks!',
        fact: 'Floaters do not all float the same. The duck sits high and the apple sits low.'
      },
      age6: {
        title: 'Heavy for Its Size Sinks',
        text: 'Floating depends on how heavy something is for its size. Scientists call this density. If something is denser than water, it sinks. The orange peel is full of tiny air pockets, so it makes the whole orange less dense than water, like a life jacket.',
        fact: 'Grapes usually sink, but now and then one floats! Fruit can be a little different each time, so scientists test more than once.'
      },
      try4: 'With a grown-up, fill a tub with water. Guess, then drop in a spoon, an apple and a bath toy. Float or sink? ' + SAFE4,
      try6: 'With a grown-up, test an orange in a tub of water. Then peel it and test it again! Draw a chart of your floaters and sinkers. ' + SAFE4,
      tryEmoji: '🛁',
      check4: {
        q: 'Which one will float?',
        choices: [['🪵', 'A wooden block'], ['🥄', 'A metal spoon'], ['🪨', 'A stone']], answer: 0,
        hint: 'Wood is light for its size, like the cork.'
      },
      check6: {
        q: 'A life jacket keeps you floating. What is inside it?',
        choices: [['🫧', 'Foam full of tiny air pockets'], ['💧', 'Water'], ['🏖️', 'Sand']], answer: 0,
        hint: 'Remember the orange peel and its tiny air pockets.'
      }
    },
    {
      id: 'shape', emoji: '🤲', name: 'Clay Shapes', colour: '#ea580c',
      sticker: { id: 'shape', emoji: '⛵', name: 'Shape Shifter' },
      home: { id: 'sink-float', label: 'Sink or Float?' },
      guess: {
        q4: 'A ball of clay sinks. We squish the same clay into a boat shape. What will it do?',
        q6: 'A ball of clay sinks. We shape the very same clay into a boat. What will it do?',
        choices: [['🛟', 'It floats'], ['⬇️', 'It still sinks'], ['⏬', 'It sinks even faster']], answer: 0
      },
      cue4: 'Roll the clay into a ball and test it. Then make a boat!',
      cue6: 'Test the ball, then the boat. Watch the water line each time!',
      age4: {
        title: 'Same Clay, New Shape',
        text: 'The ball sank, but the boat floated! The boat is wide and hollow. It pushes lots of water out of the way, and the water pushes back up on it.',
        fact: 'Big ships are made of heavy steel. They float because of their boat shape!'
      },
      age6: {
        title: 'Shape Can Make Things Float',
        text: 'Anything in water pushes some water aside, and the water pushes back up. The tight ball pushed aside only a little water, less than its own weight, so it sank. The wide, hollow boat pushed aside as much water as its own weight, so it floated.',
        fact: 'Look at the water lines. The floating boat made the water rise higher than the sunken ball did. It was pushing aside more water!'
      },
      try4: 'With a grown-up, drop a ball of modelling clay into a bowl of water. Then make a boat from the same clay. Does it float? ' + SAFE4,
      try6: 'Make a clay boat that floats. Can it carry a few big toy blocks? Make it wider and try again. ' + SAFE4,
      tryEmoji: '🛶',
      check4: {
        q: 'Which clay shape will float?',
        choices: [['🛶', 'A boat shape'], ['⚪', 'A round ball'], ['🐍', 'A long snake']], answer: 0,
        hint: 'The wide, hollow boat floated. The ball sank.'
      },
      check6: {
        q: 'A giant steel ship is very heavy. Why does it float?',
        choices: [['🚢', 'Its wide, hollow shape pushes aside lots of water'], ['🪶', 'Steel is lighter than water'], ['💨', 'It moves fast, so it cannot sink']], answer: 0,
        hint: 'A lump of steel sinks, like the clay ball. The shape makes the difference.'
      }
    },
    {
      id: 'salt', emoji: '🥚', name: 'The Egg Trick', colour: '#7c3aed',
      sticker: { id: 'salt', emoji: '🥚', name: 'Salty Egg Wizard' },
      home: { id: 'sink-float', label: 'Sink or Float?' },
      guess: {
        q4: 'An egg sinks in tap water. Then we stir in lots of salt. What will the egg do?',
        q6: 'An egg sinks in tap water. Then we stir in lots of salt. What will the egg do?',
        choices: [['🎈', 'Float up'], ['⚓', 'Stay at the bottom'], ['🫧', 'Melt away like the salt']], answer: 0
      },
      cue4: 'Put the egg in. Then add salt and stir, again and again!',
      cue6: 'Put the egg in. Add salt one spoon at a time and stir. Count the spoons!',
      age4: {
        title: 'Salty Water Pushes Harder',
        text: 'Salt makes the water heavier, so it pushes up harder. The egg sank in plain water, but it floated in very salty water!',
        fact: 'That is why it is easier to float in the salty sea than in a pool.'
      },
      age6: {
        title: 'Salt Water Is Denser',
        text: 'Salt water is heavier than plain water for its size. Scientists say it is denser. The egg is denser than plain water, so it sinks. It is less dense than very salty water, so it floats. With plain water poured on top, the egg hangs in the middle!',
        fact: 'The Dead Sea is almost 10 times saltier than the ocean. People float there so easily that they can lie back and read!'
      },
      try4: 'Grown-up job: put a raw egg in a glass of tap water. You stir in spoons of salt, one at a time. When does it float? Wash hands after touching raw egg.',
      try6: 'Grown-up job: put a raw egg in a glass of water. Stir in salt one spoon at a time and count. Then pour plain water on top very slowly. Does the egg hang in the middle? Wash hands after.',
      tryEmoji: '🧂',
      check4: {
        q: 'Where is it easiest to float?',
        choices: [['🌊', 'The very salty Dead Sea'], ['🏊', 'A swimming pool'], ['🛁', 'A bathtub']], answer: 0,
        hint: 'Salty water pushes up harder. Which one is saltiest?'
      },
      check6: {
        q: 'The egg hangs in the middle of the glass. Where is the saltiest water?',
        choices: [['⬇️', 'At the bottom'], ['⬆️', 'At the top'], ['🟰', 'The same everywhere']], answer: 0,
        hint: 'Salty water is denser, so it stays under the plain water.'
      }
    },
    {
      id: 'boat', emoji: '⛵', name: 'Foil Boat Challenge', colour: '#16a34a',
      sticker: { id: 'boat', emoji: '🛶', name: 'Boat Builder' },
      home: { id: 'sink-float', label: 'Sink or Float?' },
      guess: {
        q4: 'We make two boats from the same foil: a tall, narrow one and a wide, flat one. Which will hold more coins?',
        q6: 'We make three boats from the same piece of foil. Which will hold the most coins before it sinks?',
        choices: [['🥘', 'The wide, flat boat'], ['🥤', 'The tall, narrow boat'], ['🤝', 'Both the same']], answer: 0,
        choices6: [['🥘', 'The wide, flat boat'], ['🥤', 'The tall, narrow boat'], ['🥣', 'The middle boat']], answer6: 0
      },
      cue4: 'Pick a boat. Add coins one at a time until it sinks. Count them!',
      cue6: 'Test all three boats. Add coins one at a time and count how many each one holds.',
      age4: {
        title: 'Wide Boats Carry More',
        text: 'The wide, flat boat held the most coins! It sinks down only a little with each coin, so it can carry more before water spills over the sides.',
        fact: 'Rafts and barges are wide and flat, so they can carry big, heavy loads.'
      },
      age6: {
        title: 'Spread Out to Carry More',
        text: 'All the boats used the same foil. The wide, flat boat has a big bottom, so each coin pushes it down only a little. It can push aside lots of water before the water spills over its sides. The tall, narrow boat sinks deeper with every coin.',
        fact: 'Not too flat, though! If the walls are too low, water spills in. Boat builders look for the best shape.'
      },
      try4: 'With a grown-up, fold some foil into a boat and float it in a tub. Grown-up job: hand out coins one at a time, and put them all away after. Coins are a choking risk.',
      try6: 'Make two foil boats from two squares of foil the same size: one tall and narrow, one wide and flat. How many coins does each hold? Grown-up job: hand out the coins and put them away after.',
      tryEmoji: '⛵',
      check4: {
        q: 'Which raft can carry the most toys across the pond?',
        choices: [['🛟', 'A wide, flat raft'], ['🗼', 'A tall, narrow raft'], ['🤏', 'A tiny raft']], answer: 0,
        hint: 'The wide, flat boat held the most coins.'
      },
      check6: {
        q: 'Why did the wide boat hold more coins?',
        choices: [['🌊', 'Its big bottom pushes aside more water'], ['🪶', 'It was made of lighter foil'], ['🪙', 'The coins weigh less in it']], answer: 0,
        hint: 'All the boats used the same foil. Look at how far each one sank with every coin.'
      }
    },
    {
      id: 'sub', emoji: '🤿', name: 'Submarine Dive', colour: '#0f766e',
      sticker: { id: 'sub', emoji: '🐟', name: 'Sub Captain' },
      home: { id: 'sink-float', label: 'Sink or Float?' },
      guess: {
        q4: 'A submarine floats at the top of the sea. How does it dive down deep?',
        q6: 'A submarine floats at the top of the sea. How does it dive down deep?',
        choices: [['💧', 'It lets water into its tanks'], ['💨', 'It fills its tanks with more air'], ['⚓', 'It drops a heavy anchor']], answer: 0
      },
      cue4: 'Dive down to visit the octopus. Then come back up to the top!',
      cue6: 'Dive to the octopus. Then stop next to the treasure chest. Then come back up!',
      age4: {
        title: 'Water In to Dive, Air In to Rise',
        text: 'To dive, the submarine lets water into its tanks and gets heavier. To come up, it blows air into the tanks and pushes the water out. Then it floats up! With just the right mix, it hovers in the middle.',
        fact: 'Many fish have a little bag of air inside called a swim bladder. It helps them float at just the right depth.'
      },
      age6: {
        title: 'Ballast Tanks and Swim Bladders',
        text: 'A submarine has big ballast tanks. Water in makes it heavier for its size, so it sinks. Air blown in pushes the water out, so it rises. With the tanks just right, it hovers. Many fish do something similar with a swim bladder, a little bag of gas inside them.',
        fact: 'Sharks have no swim bladder. A big oily liver helps them float, and many keep swimming so they do not sink.'
      },
      try4: 'With a grown-up, put a small plastic bottle with its lid on in a tub of water. Does it float? Now put some water inside. Can you make it sink? ' + SAFE4,
      try6: 'With a grown-up, float a small plastic bottle in a tub. Add water a little at a time, with the lid on each test. Can you make it hang in the middle like a submarine? ' + SAFE4,
      tryEmoji: '🧴',
      check4: {
        q: 'The submarine wants to come back up. What should it do?',
        choices: [['💨', 'Blow air in to push the water out'], ['💧', 'Let more water in'], ['😴', 'Keep the tanks full and wait']], answer: 0,
        hint: 'Air in the tanks made the submarine rise.'
      },
      check6: {
        q: 'A fish wants to hover in one place without sinking. What helps it?',
        choices: [['🫧', 'Its swim bladder'], ['👀', 'Its big eyes'], ['🌊', 'Its gills']], answer: 0,
        hint: 'The swim bladder is a little bag of gas, like the submarine\'s tanks.'
      }
    }
  ];

  window.FLOAT_DATA = {
    LABS,
    greet4: 'Welcome to Float or Sink! Drop things in the water tank, make a clay boat, float an egg, load a foil boat and drive a submarine. Guess first, then test it!',
    greet6: 'Welcome to Float or Sink! Sort floaters and sinkers, change the shape of clay, make an egg float with salt, find the boat that carries the most coins, and dive in a submarine. Guess first, then test it!',
    grown: [
      'Water play: a grown-up stays within arm\'s reach the whole time, even with a bowl or a tub. Use a shallow tub or bowl, never a deep container, and empty it straight after.',
      'Coins and marbles are choking risks for young children. A grown-up hands them out one at a time and puts them all away afterwards.',
      'Raw egg: wash hands after touching it. Salt water stings eyes; do not drink it.',
      'Every lab asks for a guess first, then the child runs the test on screen. The sticker comes after the test and a short check question, never from one tap.',
      'Real objects can differ: most grapes sink but some float, and a peeled orange usually sinks. That is part of the fun: test more than once.'
    ]
  };
})();
