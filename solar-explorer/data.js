/* Solar Zoom data module (window.SOLAR_DATA).
   Canadian English, zero em/en dashes, fact-checked astronomy, age 4 and age 6 levels. */
window.SOLAR_DATA = (function () {
  'use strict';

  const STICKERS = [
    // why: the explanation at the end of the lab. check: the one question
    // before the sticker. real: the "Your turn, for real!" card after it.
    {
      id: 'jump', emoji: '🦘', name: 'Gravity Jumper', hint: 'Guess, then jump on all 4 worlds!',
      why4: 'The Moon is small, so it pulls on you gently. You jump highest there, and float down slowly! Giant Jupiter pulls hardest, so you barely hop.',
      why6: 'Smaller worlds pull more gently. The Moon pulls with one-sixth of Earth\'s gravity, so the same jump goes 6 times higher and lasts 6 times longer. Jupiter pulls 2.5 times harder than Earth.',
      check4: {
        q: 'Where did you make the tiniest hop?',
        choices: [['🟠', 'Jupiter'], ['🌕', 'The Moon'], ['🔴', 'Mars']], answer: 0,
        hint: 'Which world pulled you down the hardest?'
      },
      check6: {
        q: 'Why can you jump so high on the Moon?',
        choices: [['🌕', 'It pulls on you more gently'], ['💨', 'The wind there lifts you up'], ['👟', 'Moon boots have springs in them']], answer: 0,
        hint: 'Think about gravity. Is the Moon bigger or smaller than Earth?'
      },
      real4: ['🦘', 'Jump as high as you can, 5 times! On the Moon, every jump would go 6 times higher.'],
      real6: ['🦘', 'Ask a grown-up to stick a note on the wall at the top of your best jump. On the Moon, the same jump would lift you 6 times higher!']
    },
    {
      id: 'rocket', emoji: '🚀', name: 'Rocket Builder', hint: 'Test a rocket that flops, and one that flies!',
      why4: 'A rocket needs a big push to go up, a pointy nose to slip through the air, and a heat shield to come home safely.',
      why6: 'Strong engines push the rocket up. A pointy nose cuts through the air. A heat shield blocks the fiery heat of coming home.',
      check4: {
        q: 'What keeps the rocket safe when it comes home?',
        choices: [['🛡️', 'The heat shield'], ['🎈', 'The party balloon'], ['📦', 'The flat box nose']], answer: 0,
        hint: 'Rushing home through the air makes the rocket very, very hot.'
      },
      check6: {
        q: 'Why is a pointy nose better than a flat box?',
        choices: [['🔺', 'It slips through the air'], ['⚖️', 'It makes the rocket heavier'], ['🔥', 'It makes the engines hotter']], answer: 0,
        hint: 'The flat nose pushed against something, like a wall. What was it?'
      },
      real4: ['🎈', 'Ask a grown-up to blow up a balloon, then let it go. Whoosh! Air rushing out the back pushes it forward, just like a rocket.'],
      real6: ['🎯', 'Make a real straw rocket with a grown-up. Does a pointy paper nose fly farther than a flat one?'],
      home: ['../home-lab/index.html#balloon-rocket', '🧪 Do it for real'],
      home6: ['../home-lab/index.html#straw-rocket', '🧪 Do it for real']
    },
    {
      id: 'moon', emoji: '🌗', name: 'Moon Watcher', hint: 'Visit all 4 Moon shapes yourself!',
      why4: 'You found all 4 shapes! The Moon does not really change. The Sun always lights half of it. As the Moon goes around Earth, we see more or less of the bright half.',
      why6: 'You found all 4 shapes! The Sun always lights half of the Moon. As the Moon orbits Earth, about once a month, we see different amounts of that sunlit half: new, crescent, full, and back again.',
      check4: {
        q: 'What makes the Moon shine?',
        choices: [['☀️', 'Light from the Sun'], ['⭐', 'Light from the stars'], ['🔥', 'A fire on the Moon']], answer: 0,
        hint: 'It is big and bright, and it lights up our day too.'
      },
      check6: {
        q: 'How much of the Moon does the Sun light up?',
        choices: [['🔦', 'Always half of it'], ['💡', 'Always all of it'], ['🕯️', 'Only a thin slice']], answer: 0,
        hint: 'Shine a light on a ball. Can the light reach the back of it?'
      },
      real4: ['🌙', 'Tonight, look for the Moon with a grown-up. What shape is it? Draw it! If it is hiding, try the next night.'],
      real6: ['🌙', 'Look for the Moon tonight and draw its shape. Look again in 3 nights. Did the bright part grow or shrink? If it is hiding, try the next night.']
    },
    { id: 'temp', emoji: '🌡️', name: 'Planet Weather Pro', hint: 'Think it through in a round of the Temperature Quiz!' },
    { id: 'size', emoji: '📏', name: 'Space Size Expert', hint: 'Solve a round of Space Size Riddles!' }
  ];

  const PLANETS = {
    sun: {
      id: 'sun', name: 'The Sun', short: 'Sun', emoji: '☀️',
      badge: '📍 Center Star (150M km away)', color: '#f59e0b',
      rx: 0, ry: 0, r: 28, speed: 0, angle: 0,
      4: {
        title: 'The Giant Glowing Sun!',
        text: 'Our Sun is a huge fiery star right in the middle of our Solar System! Its warm light helps plants grow and gives Earth daytime.',
        fact: 'Over one million Earths could fit inside the Sun, and its gravity keeps all 8 planets circling safely around it!'
      },
      6: {
        title: 'The Sun: Our Glowing Star',
        term: 'Nuclear Fusion',
        text: 'The Sun holds about 99.8 percent of all the mass in the Solar System. Deep inside its core, hydrogen fuses into helium and shines light and heat across space.',
        fact: 'Sunlight takes about 8 minutes and 20 seconds to travel 150 million kilometres from the Sun to Earth!'
      }
    },
    mercury: {
      id: 'mercury', name: 'Mercury', short: 'Mercury', emoji: '🪨',
      badge: '📍 Planet 1: Closest to Sun', color: '#94a3b8',
      rx: 56, ry: 26, r: 7, speed: 1.9, angle: 0.4,
      4: {
        title: 'Mercury: Speedy Little Rocky Planet!',
        text: 'Mercury is the smallest and fastest planet! It zooms all the way around the Sun in just 88 Earth days.',
        fact: 'Mercury has almost no air blanket, so daytime is roasting hot and nighttime is freezing cold!'
      },
      6: {
        title: 'Mercury: Fastest Orbiting Planet',
        term: 'Rocky Inner Planet',
        text: 'As the closest rocky planet to the Sun, Mercury races along its orbit at about 47 kilometres per second and is covered in impact craters like our Moon.',
        fact: 'Even though Mercury is closest to the Sun, Venus is hotter because Venus traps heat under thick clouds!'
      }
    },
    venus: {
      id: 'venus', name: 'Venus', short: 'Venus', emoji: '✨',
      badge: '📍 Planet 2: Brightest Planet', color: '#fbbf24',
      rx: 84, ry: 40, r: 9.5, speed: 1.35, angle: 2.1,
      4: {
        title: 'Venus: The Super-Bright Planet!',
        text: 'Venus is wrapped in thick bright clouds and heavy air that trap heat like a giant oven. That makes Venus the hottest planet of all!',
        fact: 'Venus is so bright that from Zambia you can sometimes see it low in the sky just after sunset, and at other times of the year just before sunrise!'
      },
      6: {
        title: 'Venus: Runaway Greenhouse World',
        term: 'Greenhouse Effect',
        text: 'Nearly Earth\'s twin in size, Venus has a thick carbon dioxide atmosphere that traps heat at about 465 degrees Celsius, hot enough to melt lead.',
        fact: 'Venus spins backwards compared with most other planets, so the Sun rises in the west there!'
      }
    },
    earth: {
      id: 'earth', name: 'Earth (Home!)', short: 'Earth', emoji: '🌍',
      badge: '📍 Planet 3: Our Living Home', color: '#0ea5e9',
      rx: 116, ry: 56, r: 10.5, speed: 1.0, angle: 3.9,
      4: {
        title: 'Earth: Our Perfect Blue Marble!',
        text: 'Earth sits in the Just Right Goldilocks Zone: not too hot and not too cold! It has blue oceans, fresh air, trees, and Zambia.',
        fact: 'On clear nights from Zambia you can sometimes spot bright planets like Venus, Mars and Jupiter, and the glowing Milky Way!'
      },
      6: {
        title: 'Earth: The Goldilocks Habitable Zone',
        term: 'Atmosphere and Liquid Water',
        text: 'Earth is the only known world with oceans of liquid water, oxygen-rich air, plate tectonics, and a magnetic shield protecting life from space radiation.',
        fact: 'Earth takes 365.25 days to orbit the Sun and spins once every 24 hours, giving Zambia sunny days and starry nights!'
      }
    },
    mars: {
      id: 'mars', name: 'Mars', short: 'Mars', emoji: '🔴',
      badge: '📍 Planet 4: The Red Planet', color: '#ea580c',
      rx: 148, ry: 72, r: 8.5, speed: 0.72, angle: 5.2,
      4: {
        title: 'Mars: The Dusty Red Planet!',
        text: 'Mars is covered in rusty red dust! Real robot rovers are rolling over Martian rocks right now taking pictures for scientists.',
        fact: 'Mars has the biggest volcano in the Solar System. Olympus Mons is nearly three times taller than Mount Everest!'
      },
      6: {
        title: 'Mars: Rusty Desert and Robot Explorers',
        term: 'Iron Oxide and Rovers',
        text: 'Rusty iron-oxide dust gives Mars its red colour. Ancient dry riverbeds and lake basins show liquid water once flowed on Mars billions of years ago.',
        fact: 'NASA rovers Perseverance and Curiosity drive across Mars today searching for clues of ancient tiny life!'
      }
    },
    jupiter: {
      id: 'jupiter', name: 'Jupiter', short: 'Jupiter', emoji: '🟠',
      badge: '📍 Planet 5: Giant Gas King', color: '#f97316',
      rx: 205, ry: 96, r: 18, speed: 0.42, angle: 1.1,
      4: {
        title: 'Jupiter: Biggest Planet of All!',
        text: 'Jupiter is a giant swirling ball of colourful clouds with a huge storm called the Great Red Spot that is bigger than Earth!',
        fact: 'Jupiter is so huge that about 1,300 Earths could fit inside it, and it has more than 100 moons!'
      },
      6: {
        title: 'Jupiter: King of the Gas Giants',
        term: 'Gas Giant and Great Red Spot',
        text: 'Made mostly of hydrogen and helium with no solid ground, Jupiter spins in under 10 hours, whipping up giant striped cloud bands and storms.',
        fact: 'Jupiter\'s icy moon Europa hides a salty liquid ocean under its frozen crust, a top place scientists look for life!'
      }
    },
    saturn: {
      id: 'saturn', name: 'Saturn', short: 'Saturn', emoji: '🪐',
      badge: '📍 Planet 6: Sparkling Icy Rings', color: '#eab308',
      rx: 254, ry: 118, r: 15, speed: 0.3, angle: 3.1, rings: true,
      4: {
        title: 'Saturn: Dazzling Icy Rings!',
        text: 'Saturn wears wide sparkling rings made of billions of floating ice chunks and shiny snowballs!',
        fact: 'Saturn is made of super-light gas. It is less dense than water, so it would float in a giant bathtub!'
      },
      6: {
        title: 'Saturn: Ringed Gas Giant',
        term: 'Planetary Ring System',
        text: 'Saturn\'s wide, thin rings span about 282,000 kilometres across and are made of water-ice chunks and rocky dust orbiting together.',
        fact: 'Saturn has more than 250 known moons, more than any other planet. Its biggest moon, Titan, has a thick hazy sky and lakes of liquid methane!'
      }
    },
    uranus: {
      id: 'uranus', name: 'Uranus', short: 'Uranus', emoji: '🩵',
      badge: '📍 Planet 7: Sideways Ice Giant', color: '#38bdf8',
      rx: 296, ry: 136, r: 11.5, speed: 0.21, angle: 4.7,
      4: {
        title: 'Uranus: The Rolling Sideways Planet!',
        text: 'Uranus is a pale blue icy planet tipped right onto its side! It rolls around the Sun like a giant marble.',
        fact: 'Uranus also has faint dark rings and chilly methane gas that gives it a soft blue colour!'
      },
      6: {
        title: 'Uranus: Tilted Ice Giant',
        term: '98-Degree Axial Tilt',
        text: 'Unlike gas giants Jupiter and Saturn, Uranus is an Ice Giant rich in water, ammonia, and methane ices, tilted 98 degrees on its side.',
        fact: 'Because Uranus rolls sideways, each pole gets about 42 Earth years of sunlight followed by 42 years of darkness!'
      }
    },
    neptune: {
      id: 'neptune', name: 'Neptune', short: 'Neptune', emoji: '🔵',
      badge: '📍 Planet 8: Windiest Ice Giant', color: '#2563eb',
      rx: 332, ry: 150, r: 11.2, speed: 0.16, angle: 0.8,
      4: {
        title: 'Neptune: Deep Blue and Super Windy!',
        text: 'Neptune is the farthest big planet from our Sun! It is freezing cold with roaring winds faster than a jet airliner!',
        fact: 'Neptune is so far away that one single year on Neptune takes 165 Earth years!'
      },
      6: {
        title: 'Neptune: Supersonic Ice Giant',
        term: 'Outer Solar System',
        text: 'Orbiting about 4.5 billion kilometres from the Sun, deep-blue Neptune whips up winds reaching around 2,000 kilometres per hour.',
        fact: 'Neptune was the first planet predicted using math before anyone ever saw it through a telescope!'
      }
    }
  };

  const MISSION_CAPTIONS = {
    launch: {
      4: [
        'Step 1: 3, 2, 1, blast off! Rocket boosters roar with bright orange flames!',
        'Step 2: Whoosh! The rocket zooms past the fluffy clouds into starry space!',
        'Step 3: Floating in space! The astronaut and the rocket are falling around Earth together, so everything floats!'
      ],
      6: [
        'Step 1: Ignition! Twin boosters push upward to beat Earth\'s gravity!',
        'Step 2: Climbing fast! Rockets reach about 28,000 kilometres per hour to enter orbit!',
        'Step 3: Microgravity! The spacecraft orbits smoothly above Earth\'s atmosphere!'
      ]
    },
    mars: {
      4: [
        'Step 1: Approaching the dusty Red Planet, Mars!',
        'Step 2: Touchdown! Rockets land gently in the rusty red Martian dust!',
        'Step 3: Beep beep! Our Mars Rover rolls out to explore red rocks!'
      ],
      6: [
        'Step 1: Atmospheric entry! A special heat shield protects the Mars lander!',
        'Step 2: Powered descent! Thrusters settle safely onto Martian iron-oxide soil!',
        'Step 3: Surface science! The robotic rover scans ancient dry riverbeds!'
      ]
    },
    saturn: {
      4: [
        'Step 1: Zooming past giant planets toward golden Saturn!',
        'Step 2: Sparkle! Flying safely beside billions of glittering ice rings!',
        'Step 3: Make a wish! Sparkling ice crystals shimmer like shooting stars!'
      ],
      6: [
        'Step 1: Outer Solar System flyby! Crossing past the Asteroid Belt and Jupiter!',
        'Step 2: Saturn ring encounter! Studying water-ice ring chunks in orbit!',
        'Step 3: Deep space radio! Sending dazzling ring pictures back to Earth!'
      ]
    },
    earth: {
      4: [
        'Step 1: Looking back at our bright Blue Marble home, Planet Earth!',
        'Step 2: Earth\'s cozy air and oceans keep people, animals, and birds safe!',
        'Step 3: Look at Africa! Zambia shines right beneath the starry night sky!'
      ],
      6: [
        'Step 1: Overview effect! Viewing Earth\'s oceans, continents, and swirling clouds!',
        'Step 2: Earth\'s atmosphere and magnetic field shield our Goldilocks planet!',
        'Step 3: Southern sky! On clear nights, spot bright planets and the Milky Way from Zambia!'
      ]
    }
  };

  const DETECTIVE_CASES = [
    {
      target: 'launch',
      screen: 'stage',
      4: {
        clue: 'Mission 1: Count down 3, 2, 1 and blast off a rocket into outer space!',
        tip: 'Tip: Tap Blast Off below!',
        win: 'Whoosh! You blasted right past the clouds into starry space!'
      },
      6: {
        clue: 'Mission 1: Launch a spacecraft through Earth\'s atmosphere into low Earth orbit!',
        tip: 'Tip: Tap Blast Off below!',
        win: 'Orbit achieved! Welcome to microgravity above Earth!'
      }
    },
    {
      target: 'mars',
      screen: 'stage',
      4: {
        clue: 'Mission 2: Can you land a shiny robot rover on dusty red Mars?',
        tip: 'Tip: Tap Mars Rover below!',
        win: 'Beep beep! Your Mars Rover landed safely on the Red Planet!'
      },
      6: {
        clue: 'Mission 2: Land a robotic explorer on the rusty iron-oxide surface of Mars!',
        tip: 'Tip: Tap Mars Rover below!',
        win: 'Touchdown confirmed! Scanning ancient Martian riverbeds!'
      }
    },
    {
      target: 'saturn',
      screen: 'stage',
      4: {
        clue: 'Mission 3: Fly to the dazzling planet with sparkling icy rings!',
        tip: 'Tip: Tap Saturn Rings below!',
        win: 'Sparkle! Billions of icy snowballs orbit around Saturn!'
      },
      6: {
        clue: 'Mission 3: Conduct a flyby of the ringed gas giant Saturn!',
        tip: 'Tip: Tap Saturn Rings below!',
        win: 'Brilliant flying! Saturn\'s water-ice rings are sparkling on camera!'
      }
    },
    {
      target: 'earth',
      screen: 'stage',
      4: {
        clue: 'Mission 4: Zoom back to our Goldilocks Blue Marble home with Zambia!',
        tip: 'Tip: Tap Earth and Stars below!',
        win: 'Home sweet home! Earth is just right for oceans, trees, and you!'
      },
      6: {
        clue: 'Mission 4: Return to Planet 3 in the Goldilocks Habitable Zone!',
        tip: 'Tip: Tap Earth and Stars below!',
        win: 'Mission complete! Earth\'s atmosphere and magnetic field protect all life!'
      }
    },
    {
      target: 'jump',
      screen: 'jump',
      4: {
        clue: 'Bonus Mission 5: On which world can you jump the very highest? Find it in the Gravity Jump Lab!',
        tip: 'Tip: Tap Jump on This World with The Moon picked!',
        win: 'Super Astronaut! You earned all 5 cosmic gold stars!'
      },
      6: {
        clue: 'Final Mission 5: Find the world with the weakest gravity in the Gravity Jump Lab, and jump there!',
        tip: 'Tip: Pick The Moon and tap Jump on This World!',
        win: 'Master Astronomer! You completed all 5 Solar System missions!'
      }
    }
  ];

  // px: jump height on screen, in proportion to the real height (118 px = 3 m).
  // hang: time in the air in ms, true in proportion (same push off the ground:
  // time in the air grows as gravity shrinks; a 0.5 m hop on Earth lasts about 0.64 s).
  // ground: what the astronaut stands on (Jupiter has no solid surface).
  const JUMP_WORLDS = [
    {
      id: 'moon', emoji: '🌕', name: 'The Moon', meters: '3.0 m (6 times higher!)', px: 118, hang: 3840, ground: 'moon',
      t4: 'The Moon is small, so its gravity is 6 times weaker! You could leap as high as a basketball hoop!',
      t6: 'With one-sixth of Earth\'s gravity, a 0.5-metre Earth hop becomes a giant 3-metre lunar leap!'
    },
    {
      id: 'mars', emoji: '🔴', name: 'Mars', meters: '1.3 m (2.6 times higher!)', px: 51, hang: 1690, ground: 'mars',
      t4: 'Mars has gentler gravity than Earth, so you could jump more than twice as high!',
      t6: 'Mars has about 38 percent of Earth\'s gravity, letting future astronauts jump more than twice as high!'
    },
    {
      id: 'earth', emoji: '🌍', name: 'Earth', meters: '0.5 m (Normal hop)', px: 20, hang: 640, ground: 'earth',
      t4: 'Right here at home on Earth, gravity pulls you gently back down to the grass!',
      t6: 'Earth\'s gravity holds our oceans, air, and feet firmly on the ground!'
    },
    {
      id: 'jupiter', emoji: '🟠', name: 'Jupiter', meters: '0.2 m (Super heavy!)', px: 8, hang: 250, ground: 'jupiter',
      t4: 'Jupiter has no ground, only deep clouds! On a pretend cloud platform, giant Jupiter pulls so hard that you would feel super heavy and barely hop!',
      t6: 'Jupiter is a gas giant with no solid ground, but at its cloud tops gravity is about 2.5 times stronger than Earth!'
    }
  ];

  const TEMP_WORLDS = [
    { emoji: '✨', name: 'Venus', ans: 'hot', clue4: 'Thick cloud blanket traps heat like a giant oven!', clue6: 'Thick carbon dioxide atmosphere traps solar heat.', why: 'Venus is the hottest planet at about 465 degrees Celsius!' },
    { emoji: '🌍', name: 'Earth', ans: 'right', clue4: 'Home to blue oceans, green trees, and Zambia!', clue6: 'Orbits right inside the Sun\'s habitable Goldilocks Zone.', why: 'Earth sits right in the Goldilocks Zone, not too hot and not too cold!' },
    { emoji: '🔵', name: 'Neptune', ans: 'cold', clue4: 'Farthest big planet, way out in dark icy space!', clue6: 'Orbits about 4.5 billion kilometres from the Sun.', why: 'Neptune is freezing cold at around minus 200 degrees Celsius!' },
    { emoji: '☀️', name: 'The Sun', ans: 'hot', clue4: 'Giant glowing star powering the whole Solar System!', clue6: 'A blazing ball of hot glowing gas in the center.', why: 'The Sun\'s surface blazes at about 5,500 degrees Celsius!' },
    { emoji: '🪐', name: 'Saturn', ans: 'cold', clue4: 'Surrounded by billions of frozen water-ice rings!', clue6: 'A giant ringed planet far past the Asteroid Belt.', why: 'Saturn is super chilly, around minus 140 degrees Celsius!' },
    { emoji: '🔴', name: 'Mars', ans: 'cold', clue4: 'Dusty red planet farther from the Sun than Earth!', clue6: 'Thin atmosphere and frozen polar ice caps.', why: 'Mars is mostly freezing cold, with an average temperature around minus 60 degrees Celsius!' },
    { emoji: '🩵', name: 'Uranus', ans: 'cold', clue4: 'Sideways-rolling Ice Giant far out in space!', clue6: 'An outer Ice Giant with super-chilly methane clouds.', why: 'Uranus is the coldest planet, reaching about minus 224 degrees Celsius!' }
  ];

  const SIZE_CARDS = [
    { emoji: '☀️', name: 'The Sun', scale: 'Over 1 million Earths fit inside!', sizePx: 88, color: '#f59e0b' },
    { emoji: '🟠', name: 'Jupiter', scale: 'About 1,300 Earths fit inside!', sizePx: 66, color: '#f97316' },
    { emoji: '🪐', name: 'Saturn', scale: 'Huge rings, lighter than water!', sizePx: 58, color: '#eab308' },
    { emoji: '🌍', name: 'Earth', scale: 'Our Just Right home!', sizePx: 30, color: '#0ea5e9' },
    { emoji: '🪨', name: 'Mercury', scale: 'Smallest planet!', sizePx: 20, color: '#94a3b8' }
  ];

  const SIZE_RIDDLES = [
    {
      q: 'Which ringed planet is lighter than water and would float in a giant bathtub?',
      opts: [['🪐', 'Saturn'], ['🪨', 'Mercury'], ['🔴', 'Mars']],
      ans: 0,
      ok: 'Yes! Saturn is made of light gas and dazzling icy rings!',
      hint: 'Look at the size cards. Which planet has big rings?'
    },
    {
      q: 'Which huge planet could fit about 1,300 Earths inside it?',
      opts: [['✨', 'Venus'], ['🟠', 'Jupiter'], ['🔵', 'Neptune']],
      ans: 1,
      ok: 'Yes! Giant Jupiter is the biggest planet in our Solar System!',
      hint: 'It is the biggest planet of all. Find it in the size cards!'
    },
    {
      q: 'Which glowing star in the middle could fit over one million Earths inside?',
      opts: [['🌕', 'The Moon'], ['☀️', 'The Sun'], ['🩵', 'Uranus']],
      ans: 1,
      ok: 'Spot on! Our Sun is enormous and gives Earth light and warmth!',
      hint: 'It is not a planet. It shines in the middle and gives us daytime.'
    },
    {
      q: 'Which planet is the smallest and zooms fastest around the Sun?',
      opts: [['🪨', 'Mercury'], ['🪐', 'Saturn'], ['🔵', 'Neptune']],
      ans: 0,
      ok: 'Right! Speedy little Mercury races around the Sun in just 88 days!',
      hint: 'Look for the tiniest world in the size cards.'
    }
  ];

  return {
    STICKERS,
    PLANETS,
    MISSION_CAPTIONS,
    DETECTIVE_CASES,
    JUMP_WORLDS,
    TEMP_WORLDS,
    SIZE_CARDS,
    SIZE_RIDDLES
  };
})();
