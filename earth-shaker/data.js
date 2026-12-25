/* Earth Shaker! data module (window.EARTH_DATA).
   Canadian English, zero em/en dashes, age 4 (pre-reader) & age 6 (early reader). */
window.EARTH_DATA = (function () {
  'use strict';

  const STICKERS = [
    // why: the explanation at the end of the lab. check: the one question
    // before the sticker. real: the "Your turn, for real!" card after it.
    {
      id: 'house', emoji: '🏗️', name: 'Quake Engineer', desc4: 'Find a house that falls, and one that stands!', desc6: 'Test a house that falls and one that rides out the shaking!',
      why4: 'Soft mud wobbles, and a heavy roof swings. A steady base, strong walls and a light roof help a house stand up.',
      why6: 'A steady base, walls that are tied together and a light roof let a house sway without breaking.',
      check4: {
        q: 'Which roof is safer when the ground shakes?',
        choices: [['🏠', 'A light metal roof'], ['🪨', 'A heavy stone roof'], ['🧱', 'A thick brick roof']], answer: 0,
        hint: 'Something heavy up high swings and pulls the house over.'
      },
      check6: {
        q: 'What helps walls ride out the shaking?',
        choices: [['🔗', 'They are tied together and can sway'], ['🧱', 'Their bricks are loose'], ['🎨', 'They have thick paint']], answer: 0,
        hint: 'The walls that broke came apart. What did the strong ones do?'
      },
      real4: ['🛡️', 'Practise with a grown-up: DROP to your knees, COVER under a strong table, and HOLD ON to a table leg!'],
      real6: ['🛡️', 'Practise DROP, COVER and HOLD ON with a grown-up. Which table in your home is the strongest one to hide under?']
    },
    {
      id: 'volcano', emoji: '🌋', name: 'Volcano Scientist', desc4: 'Test all 4 volcano mixes!', desc6: 'Test all 4 mixes of magma and gas!',
      why4: 'Sticky magma traps the gas bubbles. The gas pushes and pushes until BOOM! Runny lava lets the gas out gently. It spreads into a wide, low hill.',
      why6: 'Thick, sticky magma traps gas inside. Pressure builds until it blasts out. Runny lava lets gas escape easily, so it flows out more gently.',
      check4: {
        q: 'What shape does runny lava make?',
        choices: [['⛰️', 'A wide, low hill'], ['🗼', 'A tall, steep cone'], ['🕳️', 'A deep, dark hole']], answer: 0,
        hint: 'Runny lava spreads far before it stops.'
      },
      check6: {
        q: 'Why does sticky magma make a bigger blast?',
        choices: [['🔒', 'It traps the gas inside'], ['🏃', 'It flows away faster'], ['🫙', 'It has no gas in it']], answer: 0,
        hint: 'What happens to the bubbles when they cannot get out?'
      },
      real4: ['🥤', 'Blow bubbles through a straw into a cup of water. Pop, pop! The bubbles get out easily, like gas in runny lava.'],
      real6: ['🥤', 'Blow gently through a straw into water, then into thick yogurt. Which one holds the bubbles in, like sticky magma?'],
      home: ['../home-lab/index.html#volcano', '🧪 Make a fizzing volcano']
    },
    {
      id: 'layers', emoji: '🌍', name: 'Earth Explorer', desc4: 'Tap all 4 layers inside Earth!', desc6: 'Explore crust, mantle and core!',
      why4: 'The deeper you go, the hotter it gets. The very centre is the hottest place of all, about as hot as the outside of the Sun!',
      why6: 'Earth gets hotter the deeper you go. The inner core, right at the centre, is the hottest layer: roughly as hot as the surface of the Sun.',
      check4: {
        q: 'Which layer do we walk on?',
        choices: [['🟢', 'The crust'], ['🟠', 'The mantle'], ['⚪', 'The inner core']], answer: 0,
        hint: 'It is as thin as an apple skin.'
      },
      check6: {
        q: 'The inner core is super hot. Why is it still solid?',
        choices: [['🌍', 'The whole planet squeezes it'], ['❄️', 'It is colder than the mantle'], ['🌊', 'Sea water cools it down']], answer: 0,
        hint: 'Think about all the weight pressing in from every side.'
      },
      real4: ['🍎', 'Ask a grown-up to cut an apple in half. The skin is thin like the crust, and the core is in the middle!'],
      real6: ['🍎', 'Ask a grown-up to cut an apple in half. Which part is like the crust, the mantle and the core?']
    },
    { id: 'zone',    emoji: '🔥', name: 'Quake Zone Pro',    desc4: 'Spot shaky edges and calm middles!', desc6: 'Sort plate edges and safe interiors!' },
    { id: 'puzzle',  emoji: '🧩', name: 'Pangaea Detective', desc4: 'Match the drifting continents!',     desc6: 'Solve Pangaea drift clues!' }
  ];

  const INTRO_CONTENT = {
    emoji: '🧩',
    place: '📍 Giant Earth Puzzle',
    4: {
      title: 'Earth\'s Giant Puzzle Pieces!',
      text: 'All the land and oceans ride on giant rocky puzzle pieces! Tap a picture or a button, or drag the plates to move them!',
      geo: 'Earth\'s rocky outer shell is cracked into giant plates that creep as slowly as your fingernails grow!'
    },
    6: {
      title: 'Plate Tectonics: Earth\'s Moving Crust!',
      term: 'Lithosphere',
      text: 'Earth\'s outer shell is broken into huge tectonic plates resting on hot, slow-flowing mantle rock. Tap a picture or a button, or drag the plates, to test a boundary!',
      geo: 'Where two plates meet, they build towering mountains, spark earthquakes, feed volcanoes, or make brand-new ocean floor!'
    }
  };

  const HOTSPOTS = {
    himalayas: {
      key: 'himalayas',
      label: 'Himalayas (Everest)',
      shortBadge: '📍 Himalayas (India + Asia)',
      emoji: '🏔️',
      event: 'mountains',
      divingSide: 'left',
      mapX: 525, mapY: 112,
      leftPlate:  { name4: '🐘 India Land', name6: 'Indian Plate', crust: 'land' },
      rightPlate: { name4: '🏔️ Asia Land', name6: 'Eurasian Plate', crust: 'land' },
      4: {
        title: 'Giant Snowy Mountains!',
        text: 'India and Asia crash into each other! Both land pieces are super thick, so the rock wrinkles up into snowy mountains!',
        geo: 'The Himalayas have Mount Everest, the tallest mountain on land! It still grows a tiny bit taller every year!'
      },
      6: {
        title: 'Himalayas: Continental Collision!',
        term: 'Convergent Collision',
        text: 'Two thick continental plates collide head-on! Because neither light land plate wants to sink, the rock folds skyward into mountain ranges.',
        geo: 'India slammed into Eurasia around 50 million years ago! Mount Everest is 8,849 metres tall and still rises a few millimetres every year!'
      }
    },
    san_andreas: {
      key: 'san_andreas',
      label: 'California (San Andreas)',
      shortBadge: '📍 California (San Andreas)',
      emoji: '〰️',
      event: 'earthquake',
      divingSide: 'left',
      mapX: 110, mapY: 110,
      leftPlate:  { name4: '🌊 Pacific Side', name6: 'Pacific Plate', crust: 'land' },
      rightPlate: { name4: '🌉 California Side', name6: 'North American Plate', crust: 'land' },
      4: {
        title: 'Wiggle, Wiggle, Earthquake!',
        text: 'Two giant plates try to slide past each other, get stuck, and SNAP! Everything shakes and wobbles!',
        geo: 'California\'s San Andreas crack is a famous earthquake zone where the ground shakes when the stuck plates slip!'
      },
      6: {
        title: 'San Andreas: Transform Earthquake!',
        term: 'Transform Fault',
        text: 'The Pacific and North American plates grind sideways past each other. Friction locks the rough edges until pressure snaps, sending seismic waves!',
        geo: 'The San Andreas Fault stretches about 1,200 kilometres across California! The two sides creep past each other about 2 to 3 centimetres a year, about as fast as fingernails grow.'
      }
    },
    japan: {
      key: 'japan',
      label: 'Japan (Ring of Fire)',
      shortBadge: '📍 Japan (Ring of Fire)',
      emoji: '🌋',
      event: 'volcano',
      divingSide: 'right',
      mapX: 625, mapY: 108,
      leftPlate:  { name4: '🗾 Japan (Asia)', name6: 'Eurasian Plate', crust: 'land' },
      rightPlate: { name4: '🌊 Pacific Ocean', name6: 'Pacific Plate', crust: 'ocean' },
      4: {
        title: 'Volcano Boom in Japan!',
        text: 'The heavy Pacific Ocean floor dives under Japan! Deep down, water and heat help melt rock into magma that bubbles up as volcanoes!',
        geo: 'Japan sits right on the Pacific Ring of Fire, a giant volcano ring around the Pacific Ocean! Mount Fuji is a famous volcano there.'
      },
      6: {
        title: 'Japan: Ring of Fire Subduction!',
        term: 'Subduction Zone',
        text: 'The dense Pacific oceanic plate dives beneath Japan! Water squeezed from the sinking slab lowers the melting point of mantle rock, feeding stratovolcanoes!',
        geo: 'The Pacific Ring of Fire stretches 40,000 kilometres and hosts about 75% of Earth\'s active volcanoes and 90% of its earthquakes!'
      }
    },
    andes: {
      key: 'andes',
      label: 'Andes (South America)',
      shortBadge: '📍 Andes (South America)',
      emoji: '🦙',
      event: 'volcano',
      divingSide: 'left',
      mapX: 196, mapY: 222,
      leftPlate:  { name4: '🌊 Nazca Ocean', name6: 'Nazca Plate', crust: 'ocean' },
      rightPlate: { name4: '🦙 South America', name6: 'South American Plate', crust: 'land' },
      4: {
        title: 'Andes Volcano Mountains!',
        text: 'The heavy ocean floor dives under South America! It pushes up giant mountains and fires up fiery volcanoes along the coast!',
        geo: 'The Andes Mountains are the longest mountain chain on land! Llamas live high up near these volcano peaks.'
      },
      6: {
        title: 'Andes: Ocean-Continent Subduction!',
        term: 'Volcanic Arc',
        text: 'The dense oceanic Nazca Plate subducts beneath South America, crumpling the coast into the 7,000-kilometre Andes and feeding tall volcanoes!',
        geo: 'This subduction zone triggered the strongest earthquake ever recorded on a seismograph: Chile\'s magnitude 9.5 quake in 1960!'
      }
    },
    iceland: {
      key: 'iceland',
      label: 'Iceland (Atlantic Ridge)',
      shortBadge: '📍 Iceland (Atlantic Ridge)',
      emoji: '🌊',
      event: 'rift',
      divingSide: 'left',
      mapX: 332, mapY: 50,
      leftPlate:  { name4: '🗽 America Side', name6: 'North American Plate', crust: 'ocean' },
      rightPlate: { name4: '🏰 Europe Side', name6: 'Eurasian Plate', crust: 'ocean' },
      4: {
        title: 'Brand-New Ocean Floor!',
        text: 'America and Europe slowly pull apart! Hot glowing rock oozes up into the gap and cools into brand-new dark rock!',
        geo: 'Iceland sits right on this giant ocean crack! Every year, the Atlantic Ocean gets a tiny bit wider!'
      },
      6: {
        title: 'Mid-Atlantic Ridge: Seafloor Spreading!',
        term: 'Divergent Boundary',
        text: 'North America and Eurasia drift apart by about 2.5 centimetres a year! Magma wells up from the mantle and cools into fresh basaltic crust.',
        geo: 'The Mid-Atlantic Ridge runs roughly 16,000 kilometres down the middle of the ocean. Iceland is a rare place where this rift rises above the sea!'
      }
    },
    zambia: {
      key: 'zambia',
      label: 'Zambia',
      shortBadge: '📍 Zambia (Calm Plate)',
      emoji: '⭐',
      event: 'intro',
      divingSide: 'left',
      mapX: 406, mapY: 205,
      leftPlate:  { name4: '🦓 Zambia Land', name6: 'African (Nubian) Plate', crust: 'land' },
      rightPlate: { name4: '🦁 Southern Africa', name6: 'Ancient Continental Crust', crust: 'land' },
      4: {
        title: 'Home Sweet Zambia!',
        text: 'Zambia sits safely in the middle of the giant African puzzle piece! Because it is far from the crashing edges, Zambia has no erupting volcanoes!',
        geo: 'Sometimes we feel a tiny gentle rumble from deep cracks in eastern Zambia, like the Luangwa Valley, but most of Zambia is nice and calm!'
      },
      6: {
        title: 'Zambia: Calm Interior of Africa!',
        term: 'Stable Continental Crust',
        text: 'Zambia rests on thick, ancient continental crust in the middle of the African Plate, far away from crashing subduction zones!',
        geo: 'Zambia has no active volcanoes! Mild tremors occasionally occur along the southwestern branches of the East African Rift, like the Luangwa and Zambezi valleys.'
      }
    },
    africa_rift: {
      key: 'africa_rift',
      label: 'East African Rift',
      shortBadge: '📍 East African Rift',
      emoji: '🦒',
      event: 'rift',
      divingSide: 'left',
      mapX: 432, mapY: 184,
      leftPlate:  { name4: '🦓 Big Africa Piece', name6: 'African (Nubian) Plate', crust: 'land' },
      rightPlate: { name4: '🦒 East Africa Piece', name6: 'Somali Plate', crust: 'land' },
      4: {
        title: 'Africa Slowly Stretches Apart!',
        text: 'Right next to Zambia, East Africa is slowly pulling away! It makes giant valleys, huge deep lakes, and tall mountains like Kilimanjaro!',
        geo: 'In millions of years, ocean water may rush into this giant crack and make a brand-new sea!'
      },
      6: {
        title: 'East African Rift: A Continent Splitting!',
        term: 'Continental Rift',
        text: 'The Somali Plate is slowly pulling east away from the Nubian Plate by a few millimetres a year, stretching the crust into deep rift valleys!',
        geo: 'This active rift created deep Lake Tanganyika, huge valleys stretching toward Zambia, and Africa\'s tallest peak, Mount Kilimanjaro at 5,895 metres!'
      }
    }
  };

  const STAGE_CAPTIONS = {
    mountains: {
      4: [
        '1. Watch! Two giant land plates push slowly toward each other!',
        '2. SQUEEZE! The rocky layers bend, crumple, and fold up into hills!',
        '3. WOW! Tall snowy peaks like Mount Everest rise high into the cold sky!'
      ],
      6: [
        '1. Convergent plates move toward each other over millions of years.',
        '2. Neither thick continental plate sinks, so rock layers buckle and fold upward!',
        '3. Crustal thickening lifts Mount Everest to 8,849 metres, still growing a few millimetres a year!'
      ]
    },
    earthquake: {
      4: [
        '1. UH-OH! Two rough plates press together and get STUCK! Pressure builds up!',
        '2. SNAP!! The stuck rocks break free and shake the ground with shockwaves!',
        '3. Phew! The shaking calms down. Look how far the two plates shifted!'
      ],
      6: [
        '1. Friction locks the jagged transform fault while tectonic stress builds silently.',
        '2. RUPTURE! The locked rock snaps free, sending seismic shockwaves outward!',
        '3. Gentle aftershocks fade, leaving the landscape permanently shifted along the fault!'
      ]
    },
    volcano: {
      4: [
        '1. DIVE! The heavy ocean floor bends and sinks under the thick land!',
        '2. SIZZLE! Deep down, water and heat help melt rock into hot rising magma!',
        '3. RISING UP! Glowing magma climbs up through the volcano\'s chimney pipe!',
        '4. KABOOM!! Lava and smoke blast out of the volcano\'s glowing crater!'
      ],
      6: [
        '1. Dense oceanic crust bends and subducts beneath lighter continental crust.',
        '2. Water squeezed from the sinking slab helps melt mantle rock into rising magma!',
        '3. Magma collects in the chamber and climbs up the conduit, building pressure.',
        '4. ERUPTION! Pressurized gas blasts glowing lava and ash from the stratovolcano!'
      ]
    },
    rift: {
      4: [
        '1. PULL APART! Two giant plates slowly drift away from each other!',
        '2. OOZE UP! Hot glowing magma rises from deep below to fill the crack!',
        '3. COOL DOWN! The lava cools and hardens into brand-new dark rock!'
      ],
      6: [
        '1. Divergent plates pull apart along a spreading ridge, thinning the crust.',
        '2. Hot mantle rock melts as pressure drops, rising as magma into the rift!',
        '3. Cold seawater quenches the lava into brand-new dark basaltic ocean floor!'
      ]
    }
  };

  const TIME_ERAS = {
    pangaea: {
      emoji: '🦕',
      4: {
        title: '250 Million Years Ago: Giant Pangaea!',
        text: 'Long ago, EVERY continent snuggled together in ONE giant land puzzle! Early reptiles could walk from South America straight to Africa!',
        geo: 'Look how South America\'s nose fits right into Africa\'s belly, and India snuggles way down south near Africa and Antarctica!'
      },
      6: {
        title: 'Triassic Period: Supercontinent Pangaea!',
        term: '250 MYA',
        text: 'Almost all of Earth\'s land formed one supercontinent called Pangaea, surrounded by the vast Panthalassa Ocean and the warm Tethys Sea.',
        geo: 'Scientists proved Pangaea existed by matching jigsaw coastlines and finding fossils of the same ancient animals in both South America and Africa!'
      }
    },
    jurassic: {
      emoji: '🦖',
      4: {
        title: '150 Million Years Ago: The Atlantic Opens!',
        text: 'CRACK! Giant puzzle pieces start pulling apart! North America drifts away from Africa and the baby Atlantic Ocean fills with water!',
        geo: 'This was the Jurassic Age of giant dinosaurs like Stegosaurus and Diplodocus!'
      },
      6: {
        title: 'Jurassic Breakup: Laurasia & Gondwana!',
        term: '150 MYA',
        text: 'Deep mantle rifting unzipped Pangaea into northern Laurasia and southern Gondwana, giving birth to the young North Atlantic Ocean.',
        geo: 'Meanwhile, the southern lands of Gondwana were starting to crack apart too!'
      }
    },
    cretaceous: {
      emoji: '🚀',
      4: {
        title: '66 Million Years Ago: India Races North!',
        text: 'South America and Africa split wide open! And look at India: it broke loose as a giant island and zooms north across the ocean!',
        geo: 'Australia is just starting to wave goodbye to Antarctica and drift north!'
      },
      6: {
        title: 'Cretaceous Drift: India\'s Fast Sprint!',
        term: '66 MYA',
        text: 'The Mid-Atlantic Ridge pushed the Americas west while the Indian Plate raced north at roughly 15 to 20 centimetres per year, super fast for a tectonic plate!',
        geo: 'Follow the glowing dotted wake behind India as it crossed the shrinking Tethys Sea toward Eurasia!'
      }
    },
    collision: {
      emoji: '💥',
      4: {
        title: '32 Million Years Ago: India Pushes Into Asia!',
        text: 'BAM! India crashed into Asia about 50 million years ago, and it is still pushing! The crash crumples up the giant snowy Himalayas and Mount Everest!',
        geo: 'Australia drifts north towards its modern spot. Later, volcanic Iceland will rise out of the Atlantic Ocean!'
      },
      6: {
        title: 'Cenozoic Collision: Birth of the Himalayas!',
        term: '32 MYA',
        text: 'India collided with Eurasia, closing the Tethys Sea and folding up the Himalayan mountain chain and Tibetan Plateau!',
        geo: 'Later, Iceland emerges along the Mid-Atlantic Ridge (its oldest rocks are about 16 million years old) as Earth reaches its modern map!'
      }
    }
  };

  const CONTINENT_DRIFT = {
    na: {
      cx: 155, cy: 95,
      kf: [
        { mya: 250, tx: 145, ty: 26, rot: 13 },
        { mya: 150, tx: 105, ty: 18, rot: 9 },
        { mya: 66,  tx: 48,  ty: 8,  rot: 4 },
        { mya: 0,   tx: 0,   ty: 0,  rot: 0 }
      ]
    },
    sa: {
      cx: 215, cy: 205,
      kf: [
        { mya: 250, tx: 130, ty: -6, rot: -15 },
        { mya: 150, tx: 120, ty: -5, rot: -13 },
        { mya: 66,  tx: 56,  ty: -2, rot: -6 },
        { mya: 0,   tx: 0,   ty: 0,  rot: 0 }
      ]
    },
    africa: {
      cx: 392, cy: 178,
      kf: [
        { mya: 250, tx: -12, ty: 18, rot: -6 },
        { mya: 150, tx: -9,  ty: 13, rot: -4 },
        { mya: 66,  tx: -4,  ty: 6,  rot: -2 },
        { mya: 0,   tx: 0,   ty: 0,  rot: 0 }
      ]
    },
    eurasia: {
      cx: 500, cy: 85,
      kf: [
        { mya: 250, tx: -30, ty: 12, rot: 8 },
        { mya: 150, tx: -18, ty: 8,  rot: 5 },
        { mya: 66,  tx: -7,  ty: 3,  rot: 2 },
        { mya: 0,   tx: 0,   ty: 0,  rot: 0 }
      ]
    },
    india: {
      cx: 518, cy: 122,
      kf: [
        { mya: 250, tx: -105, ty: 106, rot: -25 },
        { mya: 150, tx: -92,  ty: 96,  rot: -20 },
        { mya: 66,  tx: -42,  ty: 52,  rot: -9 },
        { mya: 35,  tx: -10,  ty: 12,  rot: -2 },
        { mya: 0,   tx: 0,    ty: 0,   rot: 0 }
      ]
    },
    australia: {
      cx: 625, cy: 215,
      kf: [
        { mya: 250, tx: -158, ty: 48, rot: 22 },
        { mya: 150, tx: -136, ty: 45, rot: 18 },
        { mya: 66,  tx: -74,  ty: 34, rot: 10 },
        { mya: 0,   tx: 0,    ty: 0,  rot: 0 }
      ]
    },
    antarctica: {
      cx: 360, cy: 306,
      kf: [
        { mya: 250, tx: 10, ty: -8, rot: 0 },
        { mya: 150, tx: 7,  ty: -6, rot: 0 },
        { mya: 66,  tx: 3,  ty: -3, rot: 0 },
        { mya: 0,   tx: 0,  ty: 0,  rot: 0 }
      ]
    }
  };

  const DETECTIVE_CASES = [
    {
      target: 'mountains',
      screen: 'stage',
      4: {
        clue: 'Case 1: Can you build tall snowy mountains like Mount Everest?',
        tip: 'Tap Push Together, drag the plates together, or pick Himalayas!',
        win: 'You did it! Crashing land plates wrinkle up into snowy mountains!'
      },
      6: {
        clue: 'Case 1: Create a convergent mountain range like the Himalayas!',
        tip: 'Tap Push Together, push the plates inward, or pick Himalayas!',
        win: 'Brilliant geology! Continental collision folds rock into towering peaks!'
      }
    },
    {
      target: 'earthquake',
      screen: 'stage',
      4: {
        clue: 'Case 2: Uh-oh! Can you make the ground shake like California?',
        tip: 'Tap Slide Past, drag a plate up or down, or pick California!',
        win: 'Shaky job! Sliding plates get stuck, snap free, and make earthquakes!'
      },
      6: {
        clue: 'Case 2: Trigger a transform fault earthquake like the San Andreas Fault!',
        tip: 'Tap Slide Past, slide a plate up or down, or pick California!',
        win: 'Spot on! Locked friction along a transform fault snaps and sends seismic waves!'
      }
    },
    {
      target: 'volcano',
      screen: 'stage',
      4: {
        clue: 'Case 3: Make a fiery Ring of Fire volcano erupt in Japan or the Andes!',
        tip: 'Tap Dive Under, or pick Japan or Andes!',
        win: 'Kaboom! The diving ocean plate helps melt rock into rising volcano lava!'
      },
      6: {
        clue: 'Case 3: Form a subduction zone volcano along the Pacific Ring of Fire!',
        tip: 'Tap Dive Under, or pick Japan or the Andes!',
        win: 'Awesome! Dense oceanic crust dives under land, feeding explosive volcanoes!'
      }
    },
    {
      target: 'rift',
      screen: 'stage',
      4: {
        clue: 'Case 4: Where does brand-new ocean floor come from? Show me!',
        tip: 'Tap Pull Apart, drag a plate outward, or pick Iceland!',
        win: 'Splash! Hot magma oozes into the gap and cools into new rock!'
      },
      6: {
        clue: 'Case 4: Show seafloor spreading at a divergent boundary like Iceland!',
        tip: 'Tap Pull Apart, drag a plate outward, or pick Iceland!',
        win: 'Fantastic! Upwelling magma cools against ocean water into brand-new basaltic crust!'
      }
    },
    {
      target: 'pangaea',
      screen: 'map',
      4: {
        clue: 'Final Case 5: Use the Time Machine to visit giant Pangaea!',
        tip: 'Open the World Map and tap 250M Pangaea, or slide Time all the way left!',
        win: 'Super Detective! 250 million years ago, all continents snuggled together in Pangaea!'
      },
      6: {
        clue: 'Final Case 5: Rewind the Time Machine 250 million years back to Pangaea!',
        tip: 'Open the World Map and tap 250M Pangaea, or slide Time back to 250 million years ago!',
        win: 'Master Geologist! You traced continental drift all the way back to Pangaea!'
      }
    }
  ];

  const EARTH_LAYERS = {
    crust: {
      name: 'Crust',
      emoji: '⛰️',
      color: '#16a34a',
      title4: '⛰️ Earth\'s Crust (Thin Outer Shell)',
      text4: 'This is the cool rocky ground we walk on! All our houses, trees, and oceans sit right on top of the crust. It is as thin as an apple skin!',
      title6: '⛰️ Earth\'s Crust (5 to 70 Kilometres Thick)',
      text6: 'Earth\'s solid outer shell is broken into giant tectonic plates. Ocean crust is thin and dense (about 5 to 10 kilometres), while land crust under tall mountains can be 70 kilometres thick!'
    },
    mantle: {
      name: 'Mantle',
      emoji: '🟠',
      color: '#ea580c',
      title4: '🟠 The Mantle (Hot Slow-Flowing Rock)',
      text4: 'Under the crust is a huge, super-hot layer of rock! It is solid, yet so hot and squeezed that it creeps slowly like warm taffy and pushes the puzzle plates around!',
      title6: '🟠 The Mantle (2,900 Kilometres of Creeping Rock)',
      text6: 'Earth\'s thickest layer is hot solid rock that flows very slowly over millions of years! Rising warm rock and sinking cool rock act like a giant conveyor belt moving the tectonic plates.'
    },
    outer: {
      name: 'Outer Core',
      emoji: '🟡',
      color: '#f59e0b',
      title4: '🟡 Outer Core (Swirling Liquid Metal)',
      text4: 'Way down deep is a glowing ocean of melted iron metal! As it swirls around, it turns Earth into a giant magnet that helps compasses point north!',
      title6: '🟡 Outer Core (Liquid Iron and Nickel)',
      text6: 'At 4,000 to 5,000 degrees Celsius, the outer core is liquid iron and nickel! Its swirling currents generate Earth\'s magnetic field, which shields our air from solar wind!'
    },
    inner: {
      name: 'Inner Core',
      emoji: '⚪',
      color: '#eab308',
      title4: '⚪ Inner Core (Super-Hot Solid Metal Ball)',
      text4: 'Right at the very centre of Earth is a giant solid metal ball! It is about as hot as the outside of the Sun, squeezed solid by the whole planet pressing down on it!',
      title6: '⚪ Inner Core (Solid Iron Ball, ~5,400°C)',
      text6: 'Even though the inner core is roughly as hot as the Sun\'s surface, the crushing pressure of Earth\'s gravity squeezes the iron and nickel atoms tightly into a solid metal sphere!'
    }
  };

  const ZONE_PLACES = [
    {
      name: '🗾 Japan',
      shaky: true,
      fact4: 'Japan sits right on the Ring of Fire! Plates crash and dive there, so Japan gets lots of earthquakes and volcanoes!',
      fact6: 'Japan sits where the Pacific Plate subducts beneath Eurasia along the Ring of Fire, making it one of Earth\'s most active seismic zones.'
    },
    {
      name: '⭐ Zambia',
      shaky: false,
      fact4: 'Zambia sits safely in the middle of the big African plate! So it has no erupting volcanoes and stays nice and calm!',
      fact6: 'Zambia rests on ancient, stable continental crust inside the African Plate, far from crashing plate boundaries.'
    },
    {
      name: '🌉 California, USA',
      shaky: true,
      fact4: 'California sits right on the San Andreas crack! Two giant plates slide past each other there and shake the ground!',
      fact6: 'California straddles the San Andreas Transform Fault, where the Pacific and North American plates grind sideways past each other.'
    },
    {
      name: '🦘 Central Australia',
      shaky: false,
      fact4: 'Central Australia is right in the middle of a giant plate, far away from crashing plate edges, so big earthquakes are rare!',
      fact6: 'Australia sits in the interior of the Indo-Australian Plate, far from active subduction zones and mid-ocean ridges.'
    },
    {
      name: '🦙 Andes, Chile',
      shaky: true,
      fact4: 'In Chile, the heavy ocean plate dives under South America! That builds giant volcanoes and triggers big earthquakes!',
      fact6: 'Along Chile\'s coast, the Nazca Plate subducts under South America, causing the Andes volcanic arc and the 1960 magnitude 9.5 earthquake.'
    },
    {
      name: '❄️ Central Canada',
      shaky: false,
      fact4: 'Central Canada sits on thick, super-old solid rock right in the middle of North America. Very calm and steady!',
      fact6: 'Central Canada rests on the Canadian Shield, billions-of-years-old continental crust far from active tectonic plate boundaries.'
    }
  ];

  const PANGAEA_QUIZ = [
    {
      emoji: '🧩',
      q4: 'Look at the world map! Which two continents fit together like jigsaw puzzle pieces?',
      q6: 'Which two continents share matching jigsaw coastlines AND fossils of the same ancient reptiles from Pangaea?',
      choices: [
        ['🌎', 'South America & Africa'],
        ['🦘', 'Australia & Canada'],
        ['❄️', 'Antarctica & Europe']
      ],
      answer: 0,
      hint4: 'Look for a pointy coast that fits snugly into a curvy one.',
      hint6: 'Look for a pointy coast that fits a curvy one, across the Atlantic Ocean.',
      win4: 'Yes! South America\'s pointy nose snuggles right into Africa\'s curved side! They were joined in Pangaea!',
      win6: 'Spot on! South America and Africa fit together tightly and share fossils of Mesosaurus, proving they were once joined in Pangaea!'
    },
    {
      emoji: '🚀',
      q4: 'Which giant land piece raced north across the ocean and crashed into Asia to build Mount Everest?',
      q6: 'Which fast-moving tectonic plate sprinted across the Tethys Sea and collided with Eurasia to fold up the Himalayas?',
      choices: [
        ['🐘', 'India'],
        ['❄️', 'Greenland'],
        ['🦙', 'South America']
      ],
      answer: 0,
      hint4: 'This land is home to tigers and elephants. It is joined to Asia now.',
      hint6: 'This land started near Africa and Antarctica, then moved all the way north to Asia.',
      win4: 'Zoom! India broke away down south, raced across the sea, and slammed into Asia to push up the snowy Himalayas!',
      win6: 'Correct! The Indian Plate raced north at up to 15 to 20 centimetres per year before slamming into Eurasia about 50 million years ago!'
    },
    {
      emoji: '🦕',
      q4: 'What was the name of the ONE giant super-continent when all land was joined together 250 million years ago?',
      q6: 'What do geologists call the supercontinent that held almost all of Earth\'s land 250 million years ago?',
      choices: [
        ['🌍', 'Pangaea'],
        ['🌋', 'Ring of Fire'],
        ['🌊', 'Atlantis']
      ],
      answer: 0,
      hint4: 'Its name means All Earth.',
      hint6: 'Its name comes from Greek words that mean All Earth.',
      win4: 'Pangaea! It means "All Earth" because every continent was snuggled together in one giant puzzle!',
      win6: 'Pangaea! From the ancient Greek words for "All Earth", surrounded by the giant Panthalassa Ocean!'
    },
    {
      emoji: '🌊',
      q4: 'Which ocean is slowly getting WIDER every year as America and Europe pull apart?',
      q6: 'Which ocean grows roughly 2.5 centimetres wider each year thanks to seafloor spreading along its middle ridge?',
      choices: [
        ['🌊', 'Atlantic Ocean'],
        ['🏜️', 'Sahara Desert'],
        ['🐳', 'Pacific Ocean']
      ],
      answer: 0,
      hint4: 'Look for the ocean between America and Europe.',
      hint6: 'It is the ocean between the Americas and Europe and Africa, with a long ridge down its middle.',
      win4: 'The Atlantic Ocean! It started as a tiny crack in Pangaea and grows a tiny bit wider every single year!',
      win6: 'The Atlantic Ocean! New basaltic crust forms at the Mid-Atlantic Ridge, slowly pushing the Americas farther from Europe and Africa!'
    }
  ];

  const HOUSE_PARTS = {
    base: [
      { id: 'mud',      emoji: '🟤', label: 'Soft Mud',        safe: false },
      { id: 'concrete', emoji: '🪨', label: 'Solid Rock Base', safe: true  },
      { id: 'springs',  emoji: '🌀', label: 'Base Springs',    safe: true  }
    ],
    walls: [
      { id: 'bricks', emoji: '🧱', label: 'Loose Bricks',    safe: false },
      { id: 'wood',   emoji: '🪵', label: 'Bendable Wood',   safe: true  },
      { id: 'steel',  emoji: '✖️', label: 'X-Braced Steel',  safe: true  }
    ],
    roof: [
      { id: 'heavy', emoji: '🪨', label: 'Heavy Stone Roof', safe: false },
      { id: 'light', emoji: '🏠', label: 'Light Metal Roof', safe: true  }
    ]
  };

  return {
    STICKERS,
    INTRO_CONTENT,
    HOTSPOTS,
    STAGE_CAPTIONS,
    TIME_ERAS,
    CONTINENT_DRIFT,
    DETECTIVE_CASES,
    EARTH_LAYERS,
    ZONE_PLACES,
    PANGAEA_QUIZ,
    HOUSE_PARTS
  };
})();
