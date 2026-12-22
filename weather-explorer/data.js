/* Weather Makers! data (Canadian English, zero em/en dashes, age 4 and age 6). */
(function () {
  'use strict';

  const STATIONS = [
    {
      id: 'watercycle', emoji: '💧', name: 'Water Cycle', short: 'Water Cycle', colour: '#0284c7',
      temp: '28 C Warm and Sunny', rain: '65% Vapour Rising!', wind: '14 km/h Gentle Breeze', cloud: 'Cumulus (Fluffy)',
      haloX: 96, haloY: 224,
      sticker: { id: 'watercycle', emoji: '💧', name: 'Water Cycle Wizard' },
      home: { id: 'soil-wash', label: 'Test Rain and Soil Wash-Away!' },
      predict: { q: 'The Sun warms the sea. Which way does the water go?', choices: [['⬆️', 'Up into the sky'], ['⬇️', 'Down to the seafloor'], ['➖', 'Stays in the sea']], answer: 0 },
      try4: 'Look out of the window. Can you see any clouds? What shapes are they?',
      try6: 'Breathe on a cold window or mirror. See the tiny drops? Clouds are made of drops like that. Now draw the clouds you can see outside.',
      tryEmoji: '☁️',
      check4: { q: 'What came down from the heavy cloud?', choices: [['🌧️', 'Rain'], ['🌬️', 'Wind'], ['🍃', 'Leaves']], answer: 0, hint: 'Pitter patter! What makes that sound?' },
      check6: { q: 'High up, the water vapour gets cool. What does it make?', choices: [['☁️', 'Tiny cloud drops'], ['🧂', 'Grains of salt'], ['🌬️', 'Strong wind']], answer: 0, hint: 'Breathe on a cold window. What do you see on the glass?' },
      age4: {
        title: 'Water Goes Up and Comes Down',
        text: 'The warm Sun heats sea water, and invisible water vapour floats up into the sky. High up, it cools into fluffy clouds. When clouds get heavy, rain falls back down!',
        fact: 'Earth recycles the same water over and over, so raindrops on your window could once have been splashed by a dinosaur!',
        steps: [
          'Step 1: Warm sunshine heats ocean water so invisible water vapour floats up into the sky.',
          'Step 2: High up in the cool air, vapour clumps into tiny droplets to build fluffy clouds!',
          'Step 3: Heavy droplets fall as fresh rain and flow down rivers right back to the sea.'
        ]
      },
      age6: {
        title: 'The Round Trip of Water',
        text: 'Solar heat drives Earth\'s water cycle. Warmth evaporates liquid water into invisible water vapour gas. As warm air rises and cools, vapour condenses onto tiny dust specks to form cloud droplets, then falls as precipitation and collects in rivers.',
        fact: 'In Zambia, tropical moisture brings warm afternoon rains from November to April, and bright sunny dry skies from May to October!',
        steps: [
          'Step 1: Evaporation: sunlight turns liquid ocean water into rising invisible water vapour.',
          'Step 2: Condensation: rising vapour cools into millions of microscopic cloud droplets.',
          'Step 3: Precipitation: droplets merge, fall as rain, and flow through rivers back to the ocean.'
        ]
      }
    },
    {
      id: 'thunder', emoji: '⛈️', name: 'Thunder and Lightning', short: 'Lightning', colour: '#4f46e5',
      temp: '24 C Humid Storm Air', rain: '95% Heavy Rain!', wind: '52 km/h Storm Gusts', cloud: 'Cumulonimbus (Anvil)',
      haloX: 209, haloY: 53,
      sticker: { id: 'thunder', emoji: '⛈️', name: 'Storm Tracker' },
      home: { id: 'static-balloon', label: 'Make Static Zaps with a Balloon!' },
      predict: { q: 'Lightning strikes far away. Which do you notice first?', choices: [['⚡', 'The lightning flash'], ['💥', 'The thunder boom'], ['🤝', 'Both at once']], answer: 0 },
      try4: 'Be a storm! Throw your arms up for the flash. Count 1, 2, 3. Then stomp for the boom!',
      try6: 'Next time there is a storm, stay inside and count the seconds from the flash to the boom. Divide by 3: that is about how many kilometres away it is.',
      tryEmoji: '⛈️',
      check4: { q: 'What bumps around inside a storm cloud?', choices: [['🧊', 'Bits of ice'], ['🪨', 'Little stones'], ['🍃', 'Dry leaves']], answer: 0, hint: 'It is very, very cold up there.' },
      check6: { q: 'You hear thunder. What should you do?', choices: [['🏠', 'Go indoors'], ['🌳', 'Stand under a tree'], ['☂️', 'Open an umbrella']], answer: 0, hint: 'Lightning often hits tall things. Where is it safe?' },
      age4: {
        title: 'Flash First, Boom Second!',
        text: 'Inside big storm clouds, tiny bits of ice bump together, like socks rubbing on a carpet. Zap! Lightning flashes, and the hot air makes a booming thunder sound!',
        fact: 'Light travels way faster than sound, so you see the lightning flash first and hear the boom later. Thunder is just a loud noise. Remember: when thunder roars, go indoors, and never stand under a tree!',
        steps: [
          'Step 1: Inside tall storm clouds, swirling ice bits bump and build up electric charges.',
          'Step 2: Zap! A bright lightning spark flashes, and you see the light right away!',
          'Step 3: Boom! Super-hot air spreads out fast and arrives a moment later as rolling thunder.'
        ]
      },
      age6: {
        title: 'Why the Boom Comes Later',
        text: 'Updrafts inside towering cumulonimbus clouds slam ice crystals and hail together, separating positive charges near the top and negative charges near the bottom. Lightning balances that charge, heating air to about 30,000 degrees Celsius so it expands with a sonic boom: thunder!',
        fact: 'Light travels at 300,000 kilometres a second, while sound travels about 0.34 kilometres a second. Count the seconds between flash and boom, then divide by 3 for roughly how many kilometres away the storm is. When you hear thunder, go inside a building or a car. Never shelter under a tree. Wait 30 minutes after the last thunder before going back outside.',
        steps: [
          'Step 1: Ice collisions build positive charges at the cloud top and negative charges at the base.',
          'Step 2: Static discharge! Lightning flashes instantly at the speed of light.',
          'Step 3: Acoustic wave! Expanding hot air reaches your ears later as thunder. When thunder roars, go indoors!'
        ]
      }
    },
    {
      id: 'rainbow', emoji: '🌈', name: 'Rainbow Prism', short: 'Rainbows', colour: '#d97706',
      temp: '22 C Sun Shower', rain: '75% Sparkling Drops', wind: '10 km/h Calm Air', cloud: 'Clearing Showers',
      haloX: 279, haloY: 127,
      sticker: { id: 'rainbow', emoji: '🌈', name: 'Rainbow Maker' },
      home: { id: 'rainbow-glass', label: 'Make a Real Rainbow at Home!' },
      predict: { q: 'White sunlight shines into a raindrop. What comes out?', choices: [['🌈', 'Lots of colours'], ['⚪', 'Just white light'], ['🌑', 'Only a dark shadow']], answer: 0 },
      try4: 'Next time the Sun comes out after rain, stand with the Sun behind you and look for a rainbow. Never look straight at the Sun!',
      try6: 'Next time the Sun comes out after rain, stand with the Sun behind you and look for a rainbow. Which colour is on the top? Never look straight at the Sun!',
      tryEmoji: '🌦️',
      check4: { q: 'You want to see a rainbow. Where should the Sun be?', choices: [['↩️', 'Behind you'], ['👀', 'In front of you'], ['⬆️', 'Right above you']], answer: 0, hint: 'Remember, we never look straight at the Sun.' },
      check6: { q: 'Which colour is at the very bottom of the rainbow?', choices: [['🟣', 'Violet'], ['🔴', 'Red'], ['🟡', 'Yellow']], answer: 0, hint: 'Say the colours in order: red, orange, yellow, green. Keep going to the end!' },
      age4: {
        title: 'Colours Hiding in Sunlight',
        text: 'White sunlight is secretly all seven rainbow colours mixed together! When sunshine passes through falling raindrops, each drop bends the light into a glowing rainbow arc!',
        fact: 'To spot a rainbow outside, stand with the Sun behind your back and look towards the falling rain in front of you. Never look straight at the Sun!',
        steps: [
          'Step 1: White sunlight shines into a falling raindrop with all seven colours hidden inside.',
          'Step 2: The round raindrop acts like a mini glass prism, bending and splitting every colour!',
          'Step 3: Millions of drops paint red, orange, yellow, green, blue, indigo, and violet across the sky!'
        ]
      },
      age6: {
        title: 'How a Raindrop Bends Light',
        text: 'Sunlight is a blend of every colour. In a round raindrop, light bends as it goes in (refraction), bounces off the back, and bends again as it comes out. Each colour bends a little differently, so red ends up on top and violet at the bottom, blending smoothly.',
        fact: 'A rainbow is really a full circle! The ground hides the bottom half, yet pilots in airplanes can sometimes spot a complete 360-degree circular rainbow.',
        steps: [
          'Step 1: White sunlight enters the water drop and refracts into spectral colours.',
          'Step 2: Each colour bends at a slightly different angle and bounces off the drop\'s back.',
          'Step 3: Millions of raindrops with the Sun behind you reveal the full rainbow spectrum!'
        ]
      }
    },
    {
      id: 'wind', emoji: '💨', name: 'Wind and Air Pressure', short: 'Wind', colour: '#0d9488',
      temp: '26 C Warm Land, Cool Sea', rain: '35% Dry and Breezy', wind: '14 km/h Breeze, Gusts to 55 km/h', cloud: 'Moving Trade Clouds',
      haloX: 90, haloY: 125,
      sticker: { id: 'wind', emoji: '💨', name: 'Wind Captain' },
      home: { id: 'floating-ball', label: 'Try the Floating Ball Air Lab!' },
      predict: { q: 'Which wind spins the windmill faster?', choices: [['💨', 'A strong gust'], ['🍃', 'A gentle breeze'], ['🤝', 'Both spin the same']], answer: 0 },
      try4: 'Go outside with a grown-up and feel the wind. Hold up a leaf and let go. Which way does it fly?',
      try6: 'Go outside with a grown-up. Drop a leaf or a tissue and count how many big steps away it lands. Try again on another day!',
      tryEmoji: '🍃',
      check4: { q: 'What is wind made of?', choices: [['〰️', 'Moving air'], ['💧', 'Moving water'], ['🍃', 'Moving leaves']], answer: 0, hint: 'You can feel it, but you cannot see it.' },
      check6: { q: 'Which way did the wind blow?', choices: [['➡️', 'From cool air to warm air'], ['⬅️', 'From warm air to cool air'], ['⬆️', 'Straight up into space']], answer: 0, hint: 'Warm air floats up. Something has to rush in to fill the space.' },
      age4: {
        title: 'What Makes the Wind Blow?',
        text: 'Wind is moving air! Sunshine warms the ground, and warm air floats up like a balloon. Cool air rushes in sideways to fill the space. That rushing air is wind!',
        fact: 'Giant white wind turbines catch rushing wind to spin clean electricity that lights up homes and schools!',
        steps: [
          'Step 1: Sunshine warms the land so warm air becomes light and rises up (Low Pressure).',
          'Step 2: Cool, heavier air (High Pressure) rushes sideways to take its place. Whoosh, wind!',
          'Step 3: Bigger pressure differences blow faster gusts that spin wind turbines swiftly!'
        ]
      },
      age6: {
        title: 'Air Moves From High to Low',
        text: 'Because the Sun heats land, oceans, and Earth\'s equator unevenly, warm air expands and rises to leave Low Pressure (L), while denser cool air sinks to form High Pressure (H). Air moves from High towards Low pressure, creating gentle breezes and strong gusts.',
        fact: 'Cool southeast trade winds blow gently across southern Africa and Zambia during the dry cool months from May to August!',
        steps: [
          'Step 1: Uneven solar heating creates warm rising Low-Pressure zones and cool High-Pressure zones.',
          'Step 2: Air rushes from High towards Low pressure; steeper differences create stronger gusts.',
          'Step 3: Wind turbines turn moving air into clean, renewable electricity!'
        ]
      }
    },
    {
      id: 'snow', emoji: '❄️', name: 'Snowflakes and Ice', short: 'Snow', colour: '#0891b2',
      temp: '-4 C Below Freezing', rain: '90% Soft Snowfall', wind: '18 km/h Chilly Breeze', cloud: 'Nimbostratus (Snow)',
      haloX: 281, haloY: 235,
      sticker: { id: 'snow', emoji: '❄️', name: 'Snowflake Scientist' },
      home: { id: 'ice-melt', label: 'Try the Ice Melt Race at Home!' },
      predict: { q: 'A cloud and the air under it get very, very cold. What falls out?', choices: [['❄️', 'Snow'], ['🌧️', 'Rain'], ['☁️', 'Nothing falls']], answer: 0 },
      try4: 'Ask a grown-up for an ice cube on a plate. Look again after your snack. What happened? Ice is for looking, not for eating.',
      try6: 'Put one ice cube on a plate in a sunny spot and one in the shade. Which one melts first? Check every 10 minutes.',
      tryEmoji: '🧊',
      check4: { q: 'How many sides does a snow crystal have?', choices: [['6️⃣', 'Six'], ['3️⃣', 'Three'], ['🔟', 'Ten']], answer: 0, hint: 'Count the arms on the crystal in the picture.' },
      check6: { q: 'What fell when you made the cloud warmer?', choices: [['🌧️', 'Rain'], ['❄️', 'Snow'], ['➖', 'Nothing at all']], answer: 0, hint: 'Think about what ice turns into when it melts.' },
      age4: {
        title: 'Snowflakes Have Six Sides',
        text: 'When a cloud gets very cold, well below 0 degrees Celsius, water vapour freezes into tiny ice crystals instead of rain. Snow crystals have six sides, and many grow six lacy arms!',
        fact: 'Each tiny ice crystal is actually clear like glass. Bouncing sunlight in every direction is what makes a pile of snow look bright white!',
        steps: [
          'Step 1: In a very cold cloud, below 0 degrees Celsius, a tiny ice crystal starts to grow.',
          'Step 2: Water vapour freezes straight into a tiny six-sided ice crystal!',
          'Step 3: As it tumbles through the cloud, its six sides can grow lacy arms into a one-of-a-kind snowflake!'
        ]
      },
      age6: {
        title: 'How a Snowflake Grows',
        text: 'Snow is not frozen raindrops: those are called ice pellets! A snowflake grows when water vapour turns straight into ice around a tiny speck, such as dust, in air below 0 degrees Celsius. Water molecules lock into a six-sided pattern when they freeze, so snow crystals have six sides.',
        fact: 'Each falling snowflake passes through its own slightly different path of temperature and humidity, so practically no two lacy snowflakes are identical!',
        steps: [
          'Step 1: Cloud temperature drops to 0 degrees Celsius or colder, the freezing threshold.',
          'Step 2: Water molecules bond into a microscopic six-sided hexagonal crystal.',
          'Step 3: Six sides grow, often with six branching arms; if air warms above 0 degrees, snow melts to rain!'
        ]
      }
    }
  ];

  /* Weather Detective. Each round plays QUIZ_ROUND of these in a fresh order,
     with the choices shuffled. hint: a short clue after a wrong pick. */
  const QUIZ = [
    { target: 'watercycle', choices: ['watercycle', 'wind', 'snow'],
      q4: 'What takes sea water up to the clouds and back down as rain?',
      q6: 'Which loop goes: water rises, makes clouds, then rains back into rivers?',
      hint: 'The water goes round and round, like a circle.' },
    { target: 'thunder', choices: ['rainbow', 'thunder', 'watercycle'],
      q4: 'Which storm makes a bright flash, then a loud boom?',
      q6: 'In which storm do you see the flash before you hear the boom?',
      hint: 'Flash and boom come from a big dark storm cloud.' },
    { target: 'rainbow', choices: ['snow', 'wind', 'rainbow'],
      q4: 'What shows lots of colours when the Sun is behind you and rain is in front?',
      q6: 'What do raindrops make when they bend and bounce sunlight?',
      hint: 'Red, orange, yellow, green, blue...' },
    { target: 'wind', choices: ['wind', 'thunder', 'watercycle'],
      q4: 'What do we call air that rushes along and spins windmills?',
      q6: 'What do we call air moving from high pressure to low pressure?',
      hint: 'Whoosh! You can feel it, but you cannot see it.' },
    { target: 'snow', choices: ['rainbow', 'snow', 'wind'],
      q4: 'What falls from a very, very cold cloud?',
      q6: 'What has six sides and grows from water vapour below 0 degrees Celsius?',
      hint: 'It is cold, white and soft.' }
  ];
  const QUIZ_ROUND = 5;

  // The end of a quiz round leads with something to do off the screen.
  const QUIZ_REAL = ['🌤️', 'Look out of the window. What is the weather doing right now? Is it sunny, cloudy, rainy or windy?'];

  window.WEATHER_DATA = { STATIONS, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
