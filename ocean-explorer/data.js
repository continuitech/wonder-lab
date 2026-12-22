/* Ocean Deep! data (Canadian English, zero em/en dashes, age 4 and age 6). */
(function () {
  'use strict';

  const ZONES = [
    {
      id: 'sunlight', emoji: '🐠', name: 'Sunlight Zone', short: 'Sunlight', colour: '#0284c7',
      depthLabel: '0 to 200 metres', depthShort: '20 m (Warm Surface)', light: 'Bright', temp: '26 C Warm', pressure: '3 atm (Gentle)',
      subY: 41, frameY: 14, frameH: 54,
      sticker: { id: 'sunlight', emoji: '🐠', name: 'Coral Reef Diver' },
      home: { id: 'sink-float', label: 'Try Sink or Float!' },
      predict: { q: 'Does a whale breathe air or water?', choices: [['🌬️', 'Air, like you'], ['🌊', 'Water, like a fish']], answer: 0 },
      try4: 'At bath time, with a grown-up, find out which toys float and which sink.',
      try6: 'At bath time, with a grown-up, guess first: will each toy sink or float? Then test them. How many guesses were right?',
      tryEmoji: '🛁',
      check4: { q: 'Where does the whale go to breathe?', choices: [['⬆️', 'Up to the top'], ['⬇️', 'Down to the bottom'], ['🪸', 'Into the coral']], answer: 0, hint: 'Whales breathe air, like you. Where is the air?' },
      check6: { q: 'What did the tiny sea plants puff out?', choices: [['🫧', 'Oxygen'], ['🧂', 'Salt'], ['💡', 'Light']], answer: 0, hint: 'You breathe it in every day.' },
      age4: {
        title: 'The Sunny Top of the Sea',
        text: 'Warm sunshine pours into the top of the ocean. Colourful coral reefs, sea turtles, playful fish, and giant blue whales all swim in this bright blue water!',
        fact: 'Blue whales live in the sea, yet they breathe air just like you! They swim up to the top to blow a big misty spout.',
        steps: [
          'Step 1: Warm sunshine pours down into the top 200 metres of the ocean.',
          'Step 2: Tiny green ocean plants soak up sunlight and puff out fresh oxygen bubbles!',
          'Step 3: Coral reefs, sea turtles, and giant blue whales thrive in this sunny home.'
        ]
      },
      age6: {
        title: 'Tiny Sea Plants That Make Oxygen',
        text: 'Sunlight reaches down to about 200 metres, powering photosynthesis in microscopic floating ocean plants and algae called phytoplankton. They feed the ocean food web and make about half of the oxygen produced on Earth!',
        fact: 'A blue whale can grow about 30 metres long. It is the heaviest animal known to have ever lived on Earth, even heavier than the biggest dinosaurs!',
        steps: [
          'Step 1: Sunlight penetrates 0 to 200 metres, warming surface water and fuelling photosynthesis.',
          'Step 2: Microscopic phytoplankton make about half of the oxygen produced on Earth.',
          'Step 3: Most known ocean life, including coral reefs and air-breathing whales, lives in this sunlit zone.'
        ]
      }
    },
    {
      id: 'twilight', emoji: '🦑', name: 'Twilight Zone', short: 'Twilight', colour: '#1d4ed8',
      depthLabel: '200 to 1,000 metres', depthShort: '600 m (Dim Blue)', light: 'Almost None, Faint Blue', temp: '8 C Chilly', pressure: '60 atm (Heavy)',
      subY: 95, frameY: 68, frameH: 54,
      sticker: { id: 'twilight', emoji: '🦑', name: 'Sonar Navigator' },
      home: { id: 'cup-phone', label: 'Explore Sound Waves (Cup Phone)!' },
      predict: { q: 'The submarine sends a PING of sound into the dark. What comes back?', choices: [['🔊', 'An echo'], ['🤫', 'Nothing at all'], ['💡', 'A flash of light']], answer: 0 },
      try4: 'Close your eyes. Ask someone to clap, then point to where the sound came from!',
      try6: 'Close your eyes. Ask someone to clap from different places in the room. Can you point to the sound 5 times out of 5?',
      tryEmoji: '👂',
      check4: { q: 'When do the squid and the fish swim up to eat?', choices: [['🌙', 'At night'], ['☀️', 'In the daytime'], ['🌧️', 'Only when it rains']], answer: 0, hint: 'They like to swim up when it is hard to see them.' },
      check6: { q: 'Why do so many animals swim up at night?', choices: [['🍽️', 'To find food'], ['🌡️', 'To get warm'], ['💤', 'To go to sleep']], answer: 0, hint: 'Think about what you want when your tummy rumbles.' },
      age4: {
        title: 'The Dim Blue Twilight',
        text: 'Down here, sunshine fades into a dim blue twilight. Giant squids have huge eyes, as big as dinner plates! Our yellow submarine pings sound waves to find them.',
        fact: 'Every single night, millions of twilight fish and jellies swim up towards the surface for a midnight snack, then swim back down before sunrise!',
        steps: [
          'Step 1: Sunshine fades to dim blue water, too dark for green plants to grow.',
          'Step 2: Ping! Our yellow submarine sends sonar sound waves that bounce off a giant squid!',
          'Step 3: At night, jellies and fish rise upwards together in the great nightly migration.'
        ]
      },
      age6: {
        title: 'Sonar: Finding Things With Sound',
        text: 'Between 200 and 1,000 metres, faint blue light is too weak for photosynthesis. Submarines map this dim world using sonar (bouncing sound pulses), while giant squids have eyes about 27 centimetres wide, as big as a dinner plate, to spot faint glows in the dark.',
        fact: 'The nightly upward swim of twilight sea creatures to feed near the surface is the largest daily animal migration on planet Earth!',
        steps: [
          'Step 1: Only faint blue wavelengths reach 200 to 1,000 metres; red light fades near the surface.',
          'Step 2: Sonar emits acoustic pings that echo off sea life and rocky ridges in dim water.',
          'Step 3: Under cover of darkness, billions of twilight creatures migrate upwards to feed safely.'
        ]
      }
    },
    {
      id: 'midnight', emoji: '🔦', name: 'Midnight Zone', short: 'Midnight', colour: '#4338ca',
      depthLabel: '1,000 to 4,000 metres', depthShort: '2,500 m (Pitch Black)', light: '0% Pitch Black', temp: '4 C Fridge Cold', pressure: '250 atm (Huge)',
      subY: 149, frameY: 122, frameH: 54,
      sticker: { id: 'midnight', emoji: '🔦', name: 'Glow Explorer' },
      home: { id: 'pinhole-viewer', label: 'Play With Light (Pinhole Viewer)!' },
      predict: { q: 'Turn the lights off deep in the dark sea. What can you see?', choices: [['✨', 'Animals that glow'], ['⬛', 'Nothing at all'], ['☀️', 'Sunlight from above']], answer: 0 },
      try4: 'Go into a dark room with a grown-up and wait. Can you see more after a little while?',
      try6: 'Go into a dark room with a grown-up. Count slowly to 60. What can you see now that you could not see at the start?',
      tryEmoji: '🌑',
      check4: { q: 'What happened when you turned the headlights on?', choices: [['👀', 'The glow was hard to see'], ['✨', 'The glow got brighter'], ['🐟', 'The animals swam away']], answer: 0, hint: 'Think of a tiny night light when the big light is on.' },
      check6: { q: 'Where does the anglerfish get its light?', choices: [['🎣', 'From its own glowing lure'], ['☀️', 'From the Sun far above'], ['🔦', 'From the submarine']], answer: 0, hint: 'The light was still there when the headlights were off.' },
      age4: {
        title: 'Animals That Glow in the Dark',
        text: 'Zero sunlight ever reaches down here. It is pitch black all day and all night! Amazing deep-sea animals like the anglerfish make their own magical glowing light.',
        fact: 'A deep-sea anglerfish dangles a glowing fishing lantern right in front of its nose to attract curious snacks in the dark!',
        steps: [
          'Step 1: Below 1,000 metres, total darkness begins. Not a single sunbeam reaches here.',
          'Step 2: Glow! Deep-sea anglerfish and comb jellies shine with living bioluminescent light!',
          'Step 3: Turn submarine headlights off to watch nature\'s underwater light show sparkle.'
        ]
      },
      age6: {
        title: 'Living Light in the Dark',
        text: 'Below 1,000 metres, zero sunlight penetrates and seawater stays near 4 degrees Celsius. Most animals here use bioluminescence, a chemical light reaction or glowing bacteria inside an anglerfish lure, to hunt or signal.',
        fact: 'Bioluminescent light is cold light: it gives off very little heat, and deep-sea animals mostly glow blue-green because blue travels furthest underwater!',
        steps: [
          'Step 1: Zero sunlight reaches the Bathypelagic Zone (1,000 to 4,000 metres), and water stays cold.',
          'Step 2: Bioluminescence uses special chemistry or glowing bacteria to shine in total darkness.',
          'Step 3: Blue-green glows carry furthest through dark seawater, helping deep animals communicate.'
        ]
      }
    },
    {
      id: 'abyss', emoji: '🌋', name: 'Abyssal Vents', short: 'Abyss', colour: '#ea580c',
      depthLabel: '4,000 to 6,000 metres', depthShort: '4,800 m (Seafloor)', light: '0% Vent Glow Only', temp: '2 C (350 C at Vents!)', pressure: '480 atm (Super Strong!)',
      subY: 203, frameY: 176, frameH: 54,
      sticker: { id: 'abyss', emoji: '🌋', name: 'Vent Scientist' },
      home: { id: 'volcano', label: 'Fizz and Foam Like a Volcano!' },
      predict: { q: 'A foam cup rides deep, deep down. What happens to it?', choices: [['🤏', 'Gets squished tiny'], ['🎈', 'Puffs up huge'], ['➖', 'Stays the same']], answer: 0 },
      try4: 'With a grown-up, squeeze a sponge under water in the bath or a bowl. Watch the bubbles come out!',
      try6: 'With a grown-up, hold a dry sponge under water and squeeze it. Where do the bubbles come from? Squeeze it again: are there more bubbles or fewer?',
      tryEmoji: '🧽',
      check4: { q: 'What made the foam cup so tiny?', choices: [['🌊', 'Deep water pressing on it'], ['🔥', 'Heat from the chimney'], ['❄️', 'The cold water']], answer: 0, hint: 'The deep sea gives everything a giant squeeze.' },
      check6: { q: 'What makes food for the tube worms, far from the Sun?', choices: [['🦠', 'Bacteria at the vents'], ['🌿', 'Green plants'], ['🐟', 'Fish from the top']], answer: 0, hint: 'It is something very tiny, and it uses what comes out of the hot vents.' },
      age4: {
        title: 'Hot Chimneys on the Seafloor',
        text: 'The deep seafloor is dark and cold, and the water presses hard enough to squish a foam cup tiny! Hot chimneys there bubble up mineral soup that feeds giant red tube worms.',
        fact: 'Ocean scientists tie decorated foam cups to deep-sea submarines. When the sub comes back up, crushing water pressure has shrunk them into cute mini cups!',
        steps: [
          'Step 1: On the dark ocean floor, tall black smoker chimneys gush hot mineral-rich water!',
          'Step 2: Giant red tube worms live happily beside the vents without needing any sunlight.',
          'Step 3: Watch the Pressure Lab! Crushing deep-sea water squeezes a foam cup tiny.'
        ]
      },
      age6: {
        title: 'Life Without Sunlight',
        text: 'Where plates pull apart on the seafloor, seawater heated by hot rock above magma shoots out of vents at around 350 degrees Celsius. Most vents are 2,000 to 3,500 metres down; a few are deeper than 4,000 metres. Bacteria there turn vent chemicals into food (chemosynthesis), feeding giant tube worms without sunlight.',
        fact: 'At 480 atmospheres of pressure, air bubbles trapped inside a polystyrene foam cup collapse, shrinking the cup to less than half its original size!',
        steps: [
          'Step 1: Magma beneath spreading seafloor plates heats water inside black smoker chimneys.',
          'Step 2: Chemosynthetic bacteria turn dissolved vent minerals into energy, supporting life with zero sunlight.',
          'Step 3: Around 480 atmospheres of deep pressure crushes air pockets inside foam cups.'
        ]
      }
    },
    {
      id: 'trench', emoji: '🕳️', name: 'Mariana Trench', short: 'Trench', colour: '#7c3aed',
      depthLabel: '6,000 to 10,935 metres', depthShort: '10,935 m (Challenger Deep)', light: '0% Deepest Dark', temp: '2 C Near Freezing', pressure: 'Over 1,000 atm (Extreme!)',
      subY: 258, frameY: 230, frameH: 56,
      sticker: { id: 'trench', emoji: '🕳️', name: 'Trench Champion' },
      home: { id: 'rising-water', label: 'Make the Water Rise with Stones!' },
      predict: { q: 'Put the tallest mountain into the deepest trench. Does its top poke out?', choices: [['🌊', 'No, it stays under water'], ['🏔️', 'Yes, it pokes out']], answer: 0 },
      try4: 'Stack blocks as tall as you can. Count them! How tall is your mountain?',
      try6: 'Build a block tower as tall as you can and count the blocks. Lie down next to it: are you taller than your tower?',
      tryEmoji: '🧱',
      check4: { q: 'Who swims very deep down in the trench?', choices: [['🐟', 'A soft snailfish'], ['🐋', 'A blue whale'], ['🐢', 'A sea turtle']], answer: 0, hint: 'Its body is soft and pink in the picture.' },
      check6: { q: 'How much water was still above Mount Everest?', choices: [['📏', 'More than 2 kilometres'], ['🤏', 'Just a few metres'], ['🏊', 'As deep as a pool']], answer: 0, hint: 'The trench is almost 11 kilometres deep. Everest is almost 9 kilometres tall.' },
      age4: {
        title: 'The Deepest Place on Earth',
        text: 'If you put Mount Everest, the tallest mountain on Earth, into the Mariana Trench, its snowy top would still be more than two kilometres under water! Only super-strong submarines visit the bottom.',
        fact: 'At the bottom of Challenger Deep, the water gives a giant squeeze to everything. That is why brave explorers ride in extra-thick, super-strong submarines!',
        steps: [
          'Step 1: Dive all the way down to Challenger Deep, nearly 11 kilometres below the waves!',
          'Step 2: Even Mount Everest (8,849 metres tall) fits inside with over 2 kilometres of ocean above it.',
          'Step 3: Soft Mariana snailfish swim past 8,000 metres, and thick titanium subs explore the very bottom!'
        ]
      },
      age6: {
        title: 'Life at the Very Bottom',
        text: 'Where the Pacific plate dives under the Mariana plate, Challenger Deep plunges about 10,935 metres: over 2,000 metres deeper than Mount Everest is tall! Snailfish live deeper than 8,000 metres with soft bodies and no air-filled swim bladder, and tiny amphipods live at the very bottom.',
        fact: 'Explorers ride inside thick round titanium spheres because a sphere spreads more than 1,000 atmospheres of pressure evenly all around!',
        steps: [
          'Step 1: Tectonic plate subduction carves the Hadal Trench down to roughly 10,935 metres.',
          'Step 2: Mount Everest (8,849 metres) disappears completely with over 2,000 metres of dark ocean above it.',
          'Step 3: Flexible deep snailfish (past 8,000 m), tiny amphipods, and titanium spheres withstand extreme pressure.'
        ]
      }
    }
  ];

  /* Ocean Detective. Each round plays QUIZ_ROUND of these in a fresh order,
     with the choices shuffled. hint: a short clue after a wrong pick. */
  const QUIZ = [
    { target: 'sunlight', choices: ['sunlight', 'midnight', 'trench'],
      q4: 'Where do tiny sea plants use sunshine to make oxygen?',
      q6: 'In which zone, from 0 to 200 metres, do tiny plankton make oxygen?',
      hint: 'Plants need sunshine. Where is the water brightest?' },
    { target: 'twilight', choices: ['abyss', 'twilight', 'sunlight'],
      q4: 'Where is the water dim and blue, with giant squids?',
      q6: 'In which zone do lots of animals swim up every night to eat?',
      hint: 'It is a little dark, like the sky just after sunset.' },
    { target: 'midnight', choices: ['midnight', 'sunlight', 'abyss'],
      q4: 'Where is it pitch black, so fish make their own light?',
      q6: 'Below 1,000 metres, where do anglerfish glow in the dark?',
      hint: 'Its name is a time of night when it is very dark.' },
    { target: 'abyss', choices: ['twilight', 'abyss', 'trench'],
      q4: 'Where do hot chimneys on the seafloor feed tube worms?',
      q6: 'Where do bacteria make food from vent chemicals, with no sunlight?',
      hint: 'Think of hot chimneys, a bit like little volcanoes.' },
    { target: 'trench', choices: ['sunlight', 'midnight', 'trench'],
      q4: 'Which deep place could hide all of Mount Everest?',
      q6: 'Which trench goes down almost 11 kilometres?',
      hint: 'It is the deepest place of all.' }
  ];
  const QUIZ_ROUND = 5;

  // The end of a quiz round leads with something to do off the screen.
  const QUIZ_REAL = ['🐠', 'Swim like a fish around the room. Now float like a jellyfish, very slowly!'];

  window.OCEAN_DATA = { ZONES, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
