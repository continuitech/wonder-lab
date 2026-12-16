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
      age4: {
        title: 'Up, Up and Rain! The Giant Water Cycle!',
        text: 'The warm Sun heats ocean water so invisible water vapour floats up into the sky! High up, it cools into fluffy clouds. When clouds get heavy, fresh rain falls back down!',
        fact: 'Earth recycles the same water over and over, so raindrops on your window could once have been splashed by a dinosaur!',
        steps: [
          'Step 1: Warm sunshine heats ocean water so invisible water vapour floats up into the sky.',
          'Step 2: High up in the cool air, vapour clumps into tiny droplets to build fluffy clouds!',
          'Step 3: Heavy droplets fall as fresh rain and flow down rivers right back to the sea.'
        ]
      },
      age6: {
        title: 'Evaporation, Condensation and Precipitation',
        text: 'Solar heat drives Earth\'s water cycle. Warmth evaporates liquid water into invisible water vapour gas. As warm air rises and cools, vapour condenses onto tiny dust specks to form cloud droplets, then falls as precipitation and collects in rivers.',
        fact: 'In Lusaka, Zambia, tropical moisture brings warm afternoon rains from November to April, and bright sunny dry skies from May to October!',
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
      age4: {
        title: 'Flash First, Boom Second!',
        text: 'Inside giant dark storm clouds, tiny icy bits bump together like socks rubbing on a carpet! Zap goes a bright spark of lightning, and fast hot air makes a booming thunder sound!',
        fact: 'Light travels way faster than sound, so you see the lightning flash first and hear the boom later. Thunder is just a loud noise. Remember: when thunder roars, go indoors, and never stand under a tree!',
        steps: [
          'Step 1: Inside tall storm clouds, swirling ice bits bump and build up electric charges.',
          'Step 2: Zap! A bright lightning spark flashes, and you see the light right away!',
          'Step 3: Boom! Super-hot air spreads out fast and arrives a moment later as rolling thunder.'
        ]
      },
      age6: {
        title: 'Static Charge, Lightning and the Speed of Sound',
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
      age4: {
        title: 'Seven Secret Colours in Sunlight!',
        text: 'White sunlight is secretly all seven rainbow colours mixed together! When sunshine passes through falling raindrops, each drop bends the light into a glowing rainbow arc!',
        fact: 'To spot a rainbow outside, stand with the Sun behind your back and look towards the falling rain in front of you. Never look straight at the Sun!',
        steps: [
          'Step 1: White sunlight shines into a falling raindrop with all seven colours hidden inside.',
          'Step 2: The round raindrop acts like a mini glass prism, bending and splitting every colour!',
          'Step 3: Millions of drops paint red, orange, yellow, green, blue, indigo, and violet across the sky!'
        ]
      },
      age6: {
        title: 'Refraction, Reflection and the Light Spectrum',
        text: 'Sunlight blends every colour of the visible spectrum. When light enters a round raindrop, it slows down and bends (refraction), bounces off the back wall (internal reflection), and bends again as it leaves, spreading red on top down to violet on the bottom. The colours really blend smoothly, and rainbows are easiest to see when the Sun is low, in the morning or late afternoon.',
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
      temp: '26 C Warm Land, Cool Sea', rain: '35% Dry and Breezy', wind: '36 km/h Steady Wind', cloud: 'Moving Trade Clouds',
      haloX: 90, haloY: 125,
      sticker: { id: 'wind', emoji: '💨', name: 'Wind Captain' },
      home: { id: 'floating-ball', label: 'Try the Floating Ball Air Lab!' },
      age4: {
        title: 'Whoosh! What Makes the Wind Blow?',
        text: 'Wind is simply moving air! When sunshine warms the ground, warm light air floats upwards like a balloon. Cool air rushes in sideways to fill the spot, and that rushing air is wind!',
        fact: 'Giant white wind turbines catch rushing wind to spin clean electricity that lights up homes and schools!',
        steps: [
          'Step 1: Sunshine warms the land so warm air becomes light and rises up (Low Pressure).',
          'Step 2: Cool, heavier air (High Pressure) rushes sideways to take its place. Whoosh, wind!',
          'Step 3: Bigger pressure differences blow faster gusts that spin wind turbines swiftly!'
        ]
      },
      age6: {
        title: 'Air Pressure Gradients and Clean Wind Energy',
        text: 'Because the Sun heats land, oceans, and Earth\'s equator unevenly, warm air expands and rises to leave Low Pressure (L), while denser cool air sinks to form High Pressure (H). Air moves from High towards Low pressure, creating gentle breezes and strong gusts.',
        fact: 'Cool southeast trade winds blow gently across southern Africa and Lusaka during the dry cool months from May to August!',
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
      age4: {
        title: 'Freezing Sparkle! Six-Sided Snowflakes!',
        text: 'When a cloud gets very, very cold, well below 0 degrees Celsius, water vapour freezes into icy crystals instead of rain! Snow crystals grow six sides, and many grow six lacy arms like a tiny star!',
        fact: 'Each tiny ice crystal is actually clear like glass. Bouncing sunlight in every direction is what makes a pile of snow look bright white!',
        steps: [
          'Step 1: In a very cold cloud, below 0 degrees Celsius, a tiny ice crystal starts to grow.',
          'Step 2: Water vapour freezes straight into a tiny six-sided ice crystal!',
          'Step 3: As it tumbles through the cloud, its six sides can grow lacy arms into a one-of-a-kind snowflake!'
        ]
      },
      age6: {
        title: 'Zero Degrees Celsius and Hexagonal Ice Crystals',
        text: 'Real snow is not frozen raindrops (those are called ice pellets!). Snowflakes form by deposition, when water vapour turns directly into solid ice around a tiny speck, such as dust, in air below 0 degrees Celsius. Water molecules lock together in a six-sided pattern when they freeze, so snow crystals have six-sided symmetry.',
        fact: 'Each falling snowflake passes through its own slightly different path of temperature and humidity, so practically no two lacy snowflakes are identical!',
        steps: [
          'Step 1: Cloud temperature drops to 0 degrees Celsius or colder, the freezing threshold.',
          'Step 2: Water molecules bond into a microscopic six-sided hexagonal crystal.',
          'Step 3: Six sides grow, often with six branching arms; if air warms above 0 degrees, snow melts to rain!'
        ]
      }
    }
  ];

  const QUIZ = [
    {
      target: 'watercycle',
      q4: 'Which weather maker heats ocean water into rising invisible vapour to build rainclouds?',
      q6: 'Which process links evaporation, condensation into clouds, and precipitation back to rivers?',
      choices: ['watercycle', 'wind', 'snow']
    },
    {
      target: 'thunder',
      q4: 'Which big dark storm cloud makes a bright electric flash first and a loud boom second?',
      q6: 'In which cumulonimbus event does 30,000-degree lightning travel far faster than its thunder wave?',
      choices: ['rainbow', 'thunder', 'watercycle']
    },
    {
      target: 'rainbow',
      q4: 'What splits white sunshine into seven glowing colours when the Sun is behind you and rain is in front?',
      q6: 'Which optical effect uses refraction and internal reflection inside raindrops to reveal the spectrum?',
      choices: ['snow', 'wind', 'rainbow']
    },
    {
      target: 'wind',
      q4: 'What happens when cool heavy air rushes sideways towards warm rising air and spins big white turbines?',
      q6: 'What is created when air accelerates from High Pressure (H) towards Low Pressure (L)?',
      choices: ['wind', 'thunder', 'watercycle']
    },
    {
      target: 'snow',
      q4: 'Which icy six-sided sky stars grow when a cloud gets very, very cold?',
      q6: 'Which weather phenomenon forms by deposition into six-sided hexagonal crystals below 0 degrees Celsius?',
      choices: ['rainbow', 'snow', 'wind']
    }
  ];

  window.WEATHER_DATA = { STATIONS, QUIZ };
})();
