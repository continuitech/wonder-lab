/* Hot, Cold & Melting! data (window.MELT_DATA).
   Five labs about heat: solid, liquid and gas; an ice melting race; the sock
   surprise (insulation); freezing and floating; what melts and what does not.
   Ages 4 and 6, Canadian English, no em or en dashes.
   Fields of a lab:
     id, name (the tile and header: never the answer), emoji, colour
     predict4, predict6: the guess before the test { q, choices: [[emoji, label]], answer }
     age4, age6: the explanation after the test { title, text, fact }
     check4, check6: the short check that earns the sticker { q, choices, answer, hint }
     sticker { emoji, name }, tryEmoji, try4, try6 (the "Your turn, for real!" card)
     home: a Home Lab experiment id (or null), homeLabel
     grown: a note for grown-ups (safety and background) */
window.MELT_DATA = (function () {
  'use strict';

  const LABS = [
    {
      id: 'states',
      name: 'Heat It Up',
      emoji: '🌡️',
      colour: '#f97316',
      predict4: {
        q: 'We warm up a block of ice. What will it turn into?',
        choices: [['💧', 'Water'], ['☁️', 'Steam, straight away'], ['🧊', 'It stays ice']],
        answer: 0
      },
      predict6: {
        q: 'Water boils in a pot. What is the white cloud above it made of?',
        choices: [['💧', 'Tiny drops of water'], ['🌫️', 'Smoke'], ['💨', 'Hot air']],
        answer: 0
      },
      age4: {
        title: 'Ice, Water, Steam!',
        text: 'Warm ice and it melts into water. Heat water a lot and it boils into steam. Cool it down and it turns back! Ice is a solid. Water is a liquid. Steam is a gas.',
        fact: 'Boiling water and steam can burn. Boiling is always a grown-up job.'
      },
      age6: {
        title: 'Solid, Liquid, Gas',
        text: 'Water is made of tiny particles, far too small to see. In ice they hold on tight and only jiggle. Warm them and they jiggle faster, slip free and slide around: that is water. Heat them more and they fly apart into water vapour, a gas you cannot see. The white cloud is not the gas. It is tiny drops of water, made when the vapour meets cooler air.',
        fact: 'Did you see the thermometer stay at 0 degrees while the ice melted? The heat was busy pulling the ice apart. Steam can burn: boiling is a grown-up job.'
      },
      check4: {
        q: 'We put water in the freezer. What will it turn into?',
        choices: [['🧊', 'Ice'], ['☁️', 'Steam'], ['🍯', 'Honey']],
        answer: 0,
        hint: 'Remember: when we cooled the water down, what came back?'
      },
      check6: {
        q: 'When water gets hotter, what do its tiny particles do?',
        choices: [['⚡', 'Jiggle faster'], ['🐢', 'Slow down'], ['🛑', 'Stop moving']],
        answer: 0,
        hint: 'Look at the zoom circle again: hot particles were zooming about!'
      },
      sticker: { emoji: '🌡️', name: 'Heat Wizard' },
      tryEmoji: '🧊',
      try4: 'Put an ice cube in a bowl and watch it turn into water. Then ask a grown-up to put the bowl in the freezer. Is it ice again tomorrow?',
      try6: 'With a grown-up, watch a kettle boil from a safe distance. Look for the clear gap just above the spout, before the white cloud starts. That gap is the invisible water vapour! Never touch steam.',
      home: 'ice-melt',
      homeLabel: 'Ice Melt Race',
      grown: 'Steam and boiling water scald: any heating is a grown-up job, with children at a distance. The white "steam" cloud is condensed droplets; true water vapour is invisible, which is why there is a clear gap just above a kettle spout. Water boils at about 100 degrees C at sea level (a little lower at altitude). The temperature stays at 0 degrees C while ice melts, because the heat goes into breaking the ice apart.'
    },
    {
      id: 'race',
      name: 'Ice Melt Race',
      emoji: '🏁',
      colour: '#0ea5e9',
      predict4: {
        q: 'An ice cube on a metal tray, and one on a plastic plate, in the same room. Which one melts faster?',
        choices: [['🔩', 'The metal tray'], ['🥏', 'The plastic plate'], ['🤝', 'Both the same']],
        answer: 0
      },
      predict6: {
        q: 'A metal tray and a plastic plate sit in the same room. Which one will melt an ice cube faster?',
        choices: [['🔩', 'The metal tray'], ['🥏', 'The plastic plate'], ['🤝', 'Both the same']],
        answer: 0
      },
      age4: {
        title: 'Metal Moves Heat Fast!',
        text: 'Your warm hand melted the ice first, then the metal tray! Metal is great at moving heat into the ice. The plastic plate is slow at it. The cool shade had the least warmth to give, so it was slowest.',
        fact: 'Ice is very cold on your skin. Hold it for a little while only.'
      },
      age6: {
        title: 'Metal Moves Heat Fast',
        text: 'The tray and the plate were both at room temperature. But metal is a conductor: it moves heat from the room into the ice very fast. Plastic is an insulator: it moves heat slowly. That is also why metal FEELS cold. It pulls heat out of your warm hand fast, even though it is no colder than the plastic.',
        fact: 'Your hand was the warmest spot, so it won. The cool shade had the least heat to give, so it came last.'
      },
      check4: {
        q: 'Where would an ice cube melt the slowest?',
        choices: [['🌳', 'In the cool shade'], ['✋', 'In a warm hand'], ['🔩', 'On a metal tray']],
        answer: 0,
        hint: 'Look at the race again: which ice cube was still big at the end?'
      },
      check6: {
        q: 'A metal spoon and a plastic spoon sit in the same room. Why does the metal one feel colder?',
        choices: [['✋', 'It pulls heat from your hand faster'], ['❄️', 'It really is much colder'], ['🧲', 'Metal makes cold']],
        answer: 0,
        hint: 'Remember the touch test: both thermometers said the same number!'
      },
      sticker: { emoji: '🏁', name: 'Melt Race Champ' },
      tryEmoji: '🧊',
      try4: 'With a grown-up, put one ice cube on a metal pan and one on a plastic plate. Which one makes a puddle first?',
      try6: 'Race three ice cubes: on a metal pan, on a plastic plate and on a wooden board. Check every 5 minutes and write down the order they finish in.',
      home: 'ice-melt',
      homeLabel: 'Ice Melt Race',
      grown: 'The race is sped up and the order is what you would typically see; exact times depend on the tray, the room and the size of the cubes. A thick aluminium pan shows the effect best (this is the classic "ice melting blocks" demonstration). Metal and plastic at room temperature are at the same temperature; metal only feels colder because it conducts heat away from skin faster.'
    },
    {
      id: 'wrap',
      name: 'Ice in a Sock',
      emoji: '🧦',
      colour: '#a855f7',
      predict4: {
        q: 'One ice cube goes in a wool sock. One stays bare. Which one will last longer?',
        choices: [['🧦', 'The one in the sock'], ['🧊', 'The bare one'], ['🤝', 'Both the same']],
        answer: 0
      },
      predict6: {
        q: 'One ice cube goes in a warm wool sock. One stays bare. Which one will last longer?',
        choices: [['🧦', 'The one in the sock'], ['🧊', 'The bare one'], ['🤝', 'Both the same']],
        answer: 0
      },
      age4: {
        title: 'The Sock Kept It Cold!',
        text: 'The ice in the sock lasted longer! A sock does not make heat. It keeps the warm air away from the ice, so the ice melts slowly.',
        fact: 'On a cold day your coat keeps YOUR warmth in. Here the sock kept the warm room out!'
      },
      age6: {
        title: 'Wraps Slow Heat Down',
        text: 'A wool sock is full of tiny pockets of still air. Heat moves very slowly through still air, so the warmth of the room could hardly reach the ice. Things that slow heat down are called insulators. The sock makes no heat at all: the thermometer in the empty sock said the same as the room.',
        fact: 'A picnic cooler, a winter coat and a thermos all work this way. They slow heat down, going in or coming out.'
      },
      check4: {
        q: 'Why did the ice in the sock last longer?',
        choices: [['🧦', 'The sock kept the warm air out'], ['🔥', 'The sock made heat'], ['❄️', 'The sock is made of snow']],
        answer: 0,
        hint: 'Remember: a sock does not make heat. What did it keep away from the ice?'
      },
      check6: {
        q: 'What does a winter coat do on a cold day?',
        choices: [['🧥', 'Keeps your body heat in'], ['🔥', 'Makes heat for you'], ['🧊', 'Lets the cold in']],
        answer: 0,
        hint: 'The empty sock made no heat. A coat is the same: whose heat does it keep?'
      },
      sticker: { emoji: '🧦', name: 'Sock Surprise' },
      tryEmoji: '🧦',
      try4: 'With a grown-up, wrap one ice cube in a clean sock and put it in a bowl. Put another ice cube in a bowl with no sock. After 30 minutes, peek! Which one is bigger?',
      try6: 'Test three wraps: a sock, a piece of foil and a paper towel, plus one bare cube. Peek every 15 minutes. Which wrap wins?',
      home: 'ice-melt',
      homeLabel: 'Ice Melt Race',
      grown: 'This surprises many adults too: insulation slows heat flow in both directions. Wool works well because it traps still air. A dry sock works best; once it is soaked with meltwater it insulates less. Use a clean sock and a bowl to catch the drips.'
    },
    {
      id: 'freeze',
      name: 'Ice Pop Freezer',
      emoji: '🍧',
      colour: '#ec4899',
      predict4: {
        q: 'We fill ice pop moulds right to the top with juice and freeze them. What will they look like?',
        choices: [['⬆️', 'Poking out the top'], ['⬇️', 'Shrunk down lower'], ['➖', 'Just the same']],
        answer: 0
      },
      predict6: {
        q: 'We fill ice pop moulds exactly to the top with juice and freeze them. What happens?',
        choices: [['⬆️', 'The ice pokes out the top'], ['⬇️', 'The ice shrinks down'], ['➖', 'It stays level']],
        answer: 0
      },
      age4: {
        title: 'Ice Takes More Room!',
        text: 'When water freezes, it gets a little bigger. So the ice pops grew out of the top! Ice is light for its size, so it floats on water.',
        fact: 'Grown-up rule: never freeze a full glass bottle. The ice grows and can crack the glass.'
      },
      age6: {
        title: 'Water Grows When It Freezes',
        text: 'Most things shrink when they freeze, but water is special. As it freezes, its particles line up in a roomy pattern with gaps, so ice takes up almost one tenth more space than the water did. The same stuff spread into more space makes ice lighter for its size than water, so it floats.',
        fact: 'Ice floats, so ponds and lakes freeze on top first, and fish keep swimming in the water below. Grown-up rule: never freeze a full glass bottle, because the growing ice can crack it.'
      },
      check4: {
        q: 'Water freezes into ice. What happens to its size?',
        choices: [['⬆️', 'It gets bigger'], ['⬇️', 'It gets smaller'], ['➖', 'It stays the same']],
        answer: 0,
        hint: 'Look at the ice pops again: where is the top of the ice now?'
      },
      check6: {
        q: 'Why must you never freeze a full glass bottle of water?',
        choices: [['💥', 'The ice grows and can crack it'], ['🫠', 'The cold melts the glass'], ['☁️', 'The water turns into gas']],
        answer: 0,
        hint: 'Think of the ice pops: what did the ice do when it froze?'
      },
      sticker: { emoji: '🍧', name: 'Ice Pop Maker' },
      tryEmoji: '🍧',
      try4: 'With a grown-up, make juice ice pops! Fill the mould almost to the top. Tomorrow, look at the top. Did the ice grow?',
      try6: 'Fill a plastic cup with water and draw a line at the top of the water with a marker. Freeze it. Tomorrow, is the ice above your line? Then drop an ice cube in a glass of water: how much of it sticks out?',
      home: 'sink-float',
      homeLabel: 'Sink or Float?',
      grown: 'Water expands by about 9 percent when it freezes, which is why a full glass bottle or a sealed can can burst in the freezer. Leave room at the top of moulds and containers. Ice is less dense than liquid water (about 0.92 times), so most of a floating ice cube sits below the surface.'
    },
    {
      id: 'melt-it',
      name: 'Will It Melt?',
      emoji: '🫠',
      colour: '#b45309',
      predict4: {
        q: 'Which one will melt in your warm hand?',
        choices: [['🍫', 'Chocolate'], ['🪨', 'A stone'], ['🥄', 'A spoon']],
        answer: 0
      },
      predict6: {
        q: 'We warm a tray of things, little by little. Which one needs the MOST heat to melt?',
        choices: [['🖍️', 'A crayon'], ['🧈', 'Butter'], ['🧊', 'Ice']],
        answer: 0
      },
      age4: {
        title: 'Some Things Melt, Some Do Not',
        text: 'Ice melts with just a little warmth. Chocolate and butter melt in a warm hand. A crayon needs much more heat. The stone, the spoon and the wood did not melt at all!',
        fact: 'Ovens and melting pots are hot. Melting things is a grown-up job.'
      },
      age6: {
        title: 'Every Melt Has Its Number',
        text: 'Everything has its own melting temperature. Ice melts at 0 degrees. Chocolate melts at about 30 to 34 degrees, just under your body temperature, so it melts in your hand. Crayon wax needs much more heat, like a warm oven. Stone and steel melt only when it is hotter than any kitchen: rock melts into lava, deep inside the Earth.',
        fact: 'Wood never melts. With too much heat it burns instead. That is why fire is a grown-up job.'
      },
      check4: {
        q: 'Which one melts in a warm room?',
        choices: [['🧊', 'Ice'], ['🥄', 'A spoon'], ['🪨', 'A stone']],
        answer: 0,
        hint: 'Look at the tray again: which one made a puddle first?'
      },
      check6: {
        q: 'Why does chocolate melt in your hand but not on the shelf?',
        choices: [['✋', 'Your hand is warmer than the room'], ['💧', 'Your hand is wet'], ['🍫', 'Chocolate is soft']],
        answer: 0,
        hint: 'Look at the thermometer numbers again: room, then warm hand.'
      },
      sticker: { emoji: '🫠', name: 'Melt Detective' },
      tryEmoji: '🍫',
      try4: 'Hold one chocolate button in your closed hand. Count slowly to 60. Open your hand. Is it melting? Then you may eat it!',
      try6: 'With a grown-up, put an ice cube, a square of chocolate and a little butter on a plate in a sunny window. Which one melts first? Check every 10 minutes.',
      home: null,
      homeLabel: '',
      grown: 'Melting points (approximate): ice 0 degrees C; chocolate (cocoa butter) about 30 to 34; butter about 32 to 35; crayon wax roughly 40 to 65; rock 700 to over 1,200; steel about 1,400. Wood does not melt; it chars and burns. Crayon melting for crafts is done by an adult in a low oven, with the crayons in a tray, never in a microwave or on a stove.'
    }
  ];

  return { LABS };
})();
