/* Dino Roar data module (window.DINO_DATA).
   Canadian English, zero em/en dashes, age 4 and age 6 levels. */
window.DINO_DATA = (function () {
  'use strict';

  const STICKERS = [
    // why: the explanation at the end of the activity. check: the one question
    // before the sticker. real: the "Your turn, for real!" card after it.
    {
      id: 'feed', emoji: '🍽️', name: 'Dino Feeder', hint: 'Feed all 6 dinosaurs the right food!',
      why4: 'You fed all 6 dinosaurs! Their mouths gave you the clue. Sharp teeth bite meat, and a beak snips plants.',
      why6: 'You fed all 6! Mouths match meals: slicing teeth for meat, cone-shaped teeth for gripping fish, beaks and grinding teeth for plants. That is how scientists work out what a dinosaur ate.',
      check4: {
        q: 'How can you tell what a dinosaur ate?',
        choices: [['🦷', 'Look at its mouth'], ['👣', 'Look at its feet'], ['🎨', 'Look at its colour']], answer: 0,
        hint: 'Which part of the body does the eating?'
      },
      check6: {
        q: 'Spinosaurus had cone-shaped teeth. What were they good for?',
        choices: [['🐟', 'Gripping slippery fish'], ['🌿', 'Grinding up ferns'], ['🌰', 'Cracking hard nuts']], answer: 0,
        hint: 'Remember where Spinosaurus went splashing for its dinner.'
      },
      real4: ['🪞', 'Look at your teeth in a mirror. Can you find a pointy one and a flat one?'],
      real6: ['🪞', 'Look at your teeth in a mirror. Which ones bite, and which ones grind? What food is each one good for?']
    },
    {
      id: 'dig', emoji: '⛏️', name: 'Fossil Hunter', hint: 'Dig up all 5 fossils!',
      why4: 'You found all 5 fossils! Long, long ago, mud covered the bones. The mud turned into rock, with the bones safe inside.',
      why6: 'You found all 5 fossils! Mud, sand or ash buried them. Over millions of years the layers were pressed into rock, and minerals hardened the bones. Now scientists brush the rock away.',
      check4: {
        q: 'Where were all the fossils hiding?',
        choices: [['🪨', 'Inside the rock'], ['🌊', 'In the sea water'], ['❄️', 'Under the snow']], answer: 0,
        hint: 'What did you brush away to find them?'
      },
      check6: {
        q: 'How did the bones get inside the rock?',
        choices: [['🟤', 'Mud buried them, then turned to rock'], ['⛏️', 'People long ago put them there'], ['🕳️', 'The dinosaurs dug into the rock']], answer: 0,
        hint: 'The rock was not always hard. What was it like when it was soft?'
      },
      real4: ['🐚', 'Press a shell or a toy into play dough. Lift it out. You made a print, like a fossil!'],
      real6: ['🐚', 'Press a shell and a leaf into play dough. Can someone at home work out what made each print?'],
      home: ['../home-lab/index.html#fossil-prints', '🧪 Make fossil prints']
    },
    {
      id: 'evolve', emoji: '🧬', name: 'Dino Evolver', hint: 'Find a dino that lives, and one that does not!',
      why4: 'Big dinos got too hungry. Small dinos with cozy feathers and seed beaks could stay warm and find food.',
      why6: 'It turned cold and food ran out. Small bodies needed less food, and feathers held in warmth. Scientists think beaks helped too, by cracking seeds buried in the soil.',
      check4: {
        q: 'Which dino lived through the asteroid?',
        choices: [['🦎', 'A small one with feathers'], ['🦕', 'A giant one with a long neck'], ['🐊', 'A big one with scaly skin']], answer: 0,
        hint: 'Who could stay warm, and did not need much food?'
      },
      check6: {
        q: 'Why was it good to be small after the asteroid?',
        choices: [['🍽️', 'Small bodies need less food'], ['🏃', 'Small animals outran the asteroid'], ['🌫️', 'Dust only fell on big animals']], answer: 0,
        hint: 'The plants stopped growing. What ran out?'
      },
      real4: ['🐦', 'Curl up small, like a tiny dino in a cozy burrow. Now stretch up tall, like a giant Long-Neck!'],
      real6: ['🐦', 'Find a bird outside or in a picture book. Does it have teeth or a beak? Count its toes!']
    },
    { id: 'sort', emoji: '☄️', name: 'Asteroid Expert', hint: 'Think it through in a round of the 66M Survival Quiz!' },
    { id: 'track', emoji: '🐾', name: 'Track Detective', hint: 'Solve a round of Mystery Footprints!' }
  ];

  const STAGE_FOSSILS = [
    { id: 'skull', icon: '🦖', label4: 'T. rex Skull!', label6: 'Theropod Skull (68M)' },
    { id: 'bone', icon: '🦴', label4: 'Giant Neck Bone!', label6: 'Sauropod Rib (150M)' },
    { id: 'wing', icon: '🪶', label4: 'Feather Wing!', label6: 'Archaeopteryx (150M)' }
  ];

  const HOTSPOTS = {
    first_dinos: {
      id: 'first_dinos',
      name: 'Ischigualasto Valley, Argentina',
      shortBadge: '📍 Argentina: First Dinosaurs (231M)',
      chip: '🦎 First Dinos (Argentina)',
      mapX: 230, mapY: 232,
      event: 'evolve',
      emoji: '🦎',
      color: '#d97706',
      4: {
        title: 'Crack! The Very First Tiny Dinosaurs!',
        text: 'Long ago, all the land was one giant island called Pangaea. Some of the very first dinosaurs lived there! They were fast, two-legged runners about the size of a dog.',
        geo: 'Scientists found fossils of little Eoraptor in Moon Valley in Argentina. It is one of the oldest dinosaurs ever found!'
      },
      6: {
        title: 'Dawn of the Dinosaurs (Late Triassic, 231 MYA)',
        term: 'Early Archosaurs and Eoraptor',
        text: 'Dinosaurs first evolved on the supercontinent Pangaea as small, fast two-legged animals like Eoraptor. Standing upright with legs straight under their bodies helped them outrun rivals.',
        geo: 'Because South America and Africa were still joined in Pangaea, early dinosaurs could walk all the way from Argentina to southern Africa!'
      }
    },
    sauropods: {
      id: 'sauropods',
      name: 'Tendaguru Beds, Tanzania',
      shortBadge: '📍 East Africa: Giant Long-Necks (150M)',
      chip: '🦕 Giant Long-Necks (Tanzania)',
      mapX: 436, mapY: 176,
      event: 'evolve',
      emoji: '🦕',
      color: '#16a34a',
      4: {
        title: 'Stomp! Towering Jurassic Long-Necks!',
        text: 'Over millions of years, tiny plant-eating dinosaurs grew into giants! Giraffatitan in East Africa had a neck so long it could peek into a 4-storey window.',
        geo: 'Right next door to Zambia in Tanzania, fossil hunters dug up the enormous skeleton of Giraffatitan, one of the tallest dinosaurs ever mounted!'
      },
      6: {
        title: 'Jurassic Sauropod Titans (150 MYA)',
        term: 'Sauropod Gigantism',
        text: 'Warm Jurassic climates grew huge conifer and tree-fern forests. Sauropods like Giraffatitan and Brachiosaurus evolved hollow air-filled neck bones and pillar legs to reach over 12 metres tall.',
        geo: 'Fossils in Tanzania closely match Jurassic fossils in North America, showing that animals could still travel between these lands.'
      }
    },
    hell_creek: {
      id: 'hell_creek',
      name: 'Hell Creek Formation, Montana',
      shortBadge: '📍 Montana: T. rex and Triceratops (68M)',
      chip: '🦖 T. rex and Triceratops',
      mapX: 152, mapY: 70,
      event: 'cretaceous',
      emoji: '🦖',
      color: '#059669',
      4: {
        title: 'Roar! T. rex Meets 3-Horned Triceratops!',
        text: 'In the Cretaceous time, the first flowers bloomed! Mighty T. rex had banana-sized teeth, while brave Triceratops had a giant bony shield and 3 sharp horns.',
        geo: 'T. rex and Triceratops lived at the exact same time, just before the big asteroid arrived 66 million years ago!'
      },
      6: {
        title: 'Late Cretaceous Apex Ecosystem (68 to 66 MYA)',
        term: 'Co-Evolution and Defence',
        text: 'As flowering plants spread across the Cretaceous, plant-eaters evolved heavy armour like Triceratops\'s frill and Ankylosaurus\'s tail club to defend against Tyrannosaurus rex\'s bone-crushing bite.',
        geo: 'Fun timeline fact: T. rex lived closer in time to us (66 million years) than to Jurassic Stegosaurus (about 85 million years earlier)!'
      }
    },
    spinosaurus: {
      id: 'spinosaurus',
      name: 'Kem Kem Beds, Sahara, North Africa',
      shortBadge: '📍 North Africa: Spinosaurus River (95M)',
      chip: '🐊 Spinosaurus (Sahara)',
      mapX: 362, mapY: 112,
      event: 'cretaceous',
      emoji: '🐊',
      color: '#0284c7',
      4: {
        title: 'Splash! Spinosaurus the River Giant!',
        text: 'Long ago, the sandy Sahara Desert in Africa was full of huge rivers! Spinosaurus had a giant sail on its back and hunted giant fish in the rivers, maybe swimming with its paddle tail.',
        geo: 'Spinosaurus was even longer than T. rex and had crocodile-like jaws perfect for snapping up slippery river fish!'
      },
      6: {
        title: 'Spinosaurus: Africa\'s Semi-Aquatic Giant (95 MYA)',
        term: 'Adaptive Radiation',
        text: 'Dinosaurs evolved to live in every habitat. In Cretaceous North Africa\'s Kem Kem rivers, Spinosaurus had dense bones, cone-shaped fish-catching teeth, a huge back sail and a fin-like tail; scientists still debate how well it swam.',
        geo: 'Because continents had drifted apart by 95 million years ago, Africa, South America, Asia, and North America each evolved their own unique giant dinosaurs.'
      }
    },
    chicxulub: {
      id: 'chicxulub',
      name: 'Chicxulub Crater, Yucatan, Mexico',
      shortBadge: '📍 Mexico: Chicxulub Asteroid Impact (66M)',
      chip: '☄️ Chicxulub Crater (Mexico)',
      mapX: 182, mapY: 122,
      event: 'asteroid',
      emoji: '☄️',
      color: '#dc2626',
      4: {
        title: 'Kaboom! The Giant Space Rock!',
        text: '66 million years ago, a mountain-sized rock from space slammed into Mexico! Thick dust clouds hid the Sun, plants stopped growing, and the giant dinosaurs could not find enough food.',
        geo: 'Tiny furry mammals, turtles, crocodiles, and small feathered birds hid safely and survived to start a brand-new chapter on Earth!'
      },
      6: {
        title: 'The K-Pg Chicxulub Asteroid Extinction (66 MYA)',
        term: 'K-Pg Mass Extinction and Iridium',
        text: 'A 10-kilometre asteroid struck Yucatan, Mexico at 20 kilometres per second, blasting a 180-kilometre crater and launching dust high into the sky. Months of dark impact winter collapsed food webs and ended all non-avian dinosaurs.',
        geo: 'All around the world, geologists find a thin grey clay stripe rich in space metal called iridium. Below that stripe are giant dino fossils; above it, they vanish!'
      }
    },
    liaoning: {
      id: 'liaoning',
      name: 'Liaoning Fossil Beds, China',
      shortBadge: '📍 China: Feathered Dinos to Birds (125M)',
      chip: '🪶 Feathered Dinos (China)',
      mapX: 578, mapY: 88,
      event: 'birds',
      emoji: '🪶',
      color: '#db2777',
      4: {
        title: 'Flap, Flap! Dinosaurs Grew Feathers and Flew!',
        text: 'Surprise! Many small dinosaurs were covered in soft, colourful feathers like warm blankets! Slowly their feathered arms became wings, and they flew into the sky as birds.',
        geo: 'Next time you see a chicken, pigeon, or eagle, wave hello! Scientists say birds are real living dinosaurs.'
      },
      6: {
        title: 'Feathered Theropods and the Origin of Birds!',
        term: 'Avian Dinosaurs (Theropoda)',
        text: 'Fine volcanic ash in Liaoning, China preserved exquisite feathers on dinosaurs like Sinosauropteryx and Microraptor. Feathers first evolved for warmth and bright colours before hollow-boned theropods glided and flew.',
        geo: 'When the 66 million year asteroid struck, scientists think small beaked birds survived by eating buried seeds and insects, giving rise to over 10,000 living bird species today!'
      }
    },
    zambia: {
      id: 'zambia',
      name: 'Luangwa Valley, Zambia',
      shortBadge: '📍 Luangwa Valley, Zambia (245M and Today!)',
      chip: '⭐ Luangwa Valley (Zambia)',
      mapX: 417, mapY: 195,
      event: 'birds',
      emoji: '⭐',
      color: '#f59e0b',
      4: {
        title: 'Zambia! Ancient Pangaea Fossils and Living Eagle Dinos!',
        text: 'In Zambia\'s Luangwa Valley, rocks hold super-old fossils from right when the first dinosaurs began on Pangaea! And up in the sky today, the African Fish Eagle is a real living dinosaur.',
        geo: 'Rewind the Time Machine to 245 million years ago and watch the Zambia star! Back then, Zambia was part of the southern half of Pangaea, joined to South America.'
      },
      6: {
        title: 'Zambia\'s Luangwa Fossils and Living Avian Dinosaurs!',
        term: 'Karoo Supergroup and Living Theropods',
        text: 'Zambia\'s Luangwa and Zambezi valleys preserve ancient Permian and Triassic rock layers with early reptiles and relatives of the first dinosaurs, from around 245 million years ago.',
        geo: 'Today, every bird soaring over Zambia, including its national bird the African Fish Eagle, is a direct descendant of feathered theropod dinosaurs!'
      }
    }
  };

  const INTRO_CONTENT = {
    emoji: '🦕',
    place: '📍 7 World Fossil Sites',
    4: {
      title: 'The Amazing 165-Million-Year Dino Story!',
      text: 'Dinosaurs started tiny on giant Pangaea, grew taller than houses, met a huge space asteroid, and their feathered cousins still fly outside your window today!',
      geo: 'Tap the dinosaurs, the volcano, the nest or the asteroid. Tap the big story buttons too, and dig for fossils in the rocks!'
    },
    6: {
      title: 'Evolution and Extinction of the Dinosaurs!',
      term: 'Mesozoic Era (252 to 66 MYA)',
      text: 'For about 165 million years across the Triassic, Jurassic, and Cretaceous periods, dinosaurs evolved into giants, armoured tanks, river swimmers, and feathered flyers until the 66 MYA Chicxulub asteroid reshaped life on Earth.',
      geo: 'Tap the dinosaurs or drag the asteroid to watch each chapter, and excavate the fossils buried in the rock strata!'
    }
  };

  const TIME_ERAS = {
    triassic: {
      emoji: '🦎',
      4: {
        title: 'Triassic (252 to 201M): First Tiny Dinosaurs!',
        text: 'All the continents were glued together into one giant super-island called Pangaea! The very first dinosaurs were small, quick runners the size of dogs.',
        geo: 'Watch the Zambia star in the southern half of Pangaea. Ancient reptiles and early dino cousins lived in Zambia\'s Luangwa Valley right at this time!'
      },
      6: {
        title: 'Triassic Period (252 to 201 MYA): Dawn on Pangaea',
        term: 'Triassic Radiation',
        text: 'On warm, dry supercontinent Pangaea, early two-legged dinosaurs like Eoraptor evolved upright legs and fast bodies, letting them spread across the whole supercontinent.',
        geo: 'At the end of the Triassic around 201 million years ago, huge volcanic eruptions cracked Pangaea open and cleared space for dinosaurs to become giants.'
      }
    },
    jurassic: {
      emoji: '🦕',
      4: {
        title: 'Jurassic (200 to 145M): Giant Long-Necks Rule!',
        text: 'Pangaea cracked apart and warm rain grew giant fern jungles! Long-neck dinosaurs like Brachiosaurus and Giraffatitan grew taller than a 4-storey building.',
        geo: 'Spiky Stegosaurus and one of the first birds, Archaeopteryx, with feathers and wings, also lived during the Jurassic!'
      },
      6: {
        title: 'Jurassic Period (201 to 145 MYA): Age of Giants',
        term: 'Sauropod and Feathered Origins',
        text: 'As Pangaea split into Laurasia and Gondwana, humid climates grew towering conifer forests. Giant sauropods thrived while small feathered theropods like Archaeopteryx took the first glides.',
        geo: 'Look at the map: the young Atlantic Ocean is opening right between North America and Africa!'
      }
    },
    cretaceous: {
      emoji: '🦖',
      4: {
        title: 'Cretaceous (145 to 66M): T. rex, Horns and Flowers!',
        text: 'Earth\'s continents drifted apart, the first flowers bloomed, and superstars like T. rex, Triceratops, and river-hunting Spinosaurus roamed the world!',
        geo: 'Every continent grew its own special dinosaur family because wide oceans separated them.'
      },
      6: {
        title: 'Cretaceous Period (145 to 66 MYA): Peak Diversity',
        term: 'Flowering Plants and Apex Predators',
        text: 'Flowering plants and pollinating insects transformed forests. Dinosaurs were very varied, from North America\'s T. rex and Triceratops to Africa\'s Spinosaurus and China\'s feathered raptors.',
        geo: 'Get ready! Just ahead at 66 million years ago, a 10-kilometre space rock is heading straight for Mexico!'
      }
    },
    impact: {
      emoji: '☄️',
      4: {
        title: '66 Million Years Ago: Kaboom! The Asteroid!',
        text: 'A giant rocky asteroid from space slammed into Mexico! Huge dust clouds turned daytime dark and cold, ending the age of giant dinosaurs.',
        geo: 'Look at the bright orange shockwave on the map! Only small survivors like birds, tiny mammals, frogs, and crocodiles made it through.'
      },
      6: {
        title: '66 MYA: The Chicxulub K-Pg Mass Extinction!',
        term: 'Impact Winter and Extinction',
        text: 'The 10-kilometre Chicxulub asteroid struck Mexico, triggering wildfires, giant tsunamis, and a global dust blanket that stopped plants growing. All non-avian dinosaurs went extinct, while small burrowing mammals and beaked birds survived.',
        geo: 'This moment in rock history is preserved worldwide as the K-Pg iridium boundary layer!'
      }
    },
    cenozoic: {
      emoji: '🐦',
      4: {
        title: 'After the Asteroid: Birds and Mammals Grow!',
        text: 'When the bright Sun came back, tiny furry mammals grew into elephants, lions, and eventually people, while feathered dinosaurs became thousands of colourful birds!',
        geo: 'Look on the map as India zooms into Asia and the continents settle into today\'s shapes!'
      },
      6: {
        title: 'Cenozoic Era (66 to 0 MYA): Age of Mammals and Birds',
        term: 'Adaptive Recovery',
        text: 'With giant dinosaurs gone, surviving mammals rapidly evolved into whales, bats, primates, and savanna wildlife, while surviving avian dinosaurs branched into over 10,000 modern bird species.',
        geo: 'Today, paleontologists dig into Mesozoic rock layers on every continent, even Antarctica, to read the fossil story of dinosaurs!'
      }
    }
  };

  const STAGE_CAPTIONS = {
    evolve: {
      4: [
        'Step 1 (235M): Crack! A tiny, speedy dog-sized dinosaur hatches on Pangaea!',
        'Step 2 (190M): Giant lush fern trees sprout up as dinosaurs grow bigger and stronger!',
        'Step 3 (150M): Stomp! A towering 4-storey Long-Neck Sauropod munches treetop leaves!'
      ],
      6: [
        'Step 1 (231 MYA Triassic): Agile two-legged pioneers like Eoraptor hatch on supercontinent Pangaea!',
        'Step 2 (Jurassic Climate): Warm humid forests fuel rapid evolution of pillar legs and long necks!',
        'Step 3 (150 MYA Sauropod): Giraffatitan towers over 12 metres tall, among Earth\'s largest land plant-eaters!'
      ]
    },
    cretaceous: {
      4: [
        'Step 1 (125M): The first flowers bloom in Cretaceous forests!',
        'Step 2 (68M): Stomp, roar! Giant T. rex shows off its banana-sized teeth!',
        'Step 3: Brave shield! Triceratops lowers its 3 sharp horns to stay safe!'
      ],
      6: [
        'Step 1 (Cretaceous): Flowering plants transform ancient dinosaur forests!',
        'Step 2 (68 MYA): Apex predator Tyrannosaurus rex stomps in with a bone-crushing roar!',
        'Step 3 (Co-Evolution): Triceratops braces its bony frill and three brow horns in defence!'
      ]
    },
    asteroid: {
      4: [
        'Step 1 (66M): Whoosh! A blazing mountain-sized space rock streaks across the sky!',
        'Step 2: Kaboom! The asteroid hits Mexico and shockwaves shake the whole Earth!',
        'Step 3: Dark dust clouds block the Sun. Tiny mammals and birds hide safely in cozy burrows!',
        'Step 4: The Sun returns! Big dinos leave fossils in the rock below while survivors wake up!'
      ],
      6: [
        'Step 1 (66 MYA): A 10-kilometre asteroid enters Earth\'s atmosphere at 20 kilometres per second over Yucatan!',
        'Step 2 (Chicxulub Impact): Shockwaves spread globally and lay down the glowing K-Pg iridium ash layer!',
        'Step 3 (Impact Winter): Dust blocks sunlight and food webs collapse; small mammals and birds shelter in burrows!',
        'Step 4 (Fossil Record): Giant non-avian dinosaurs become fossils below the iridium line. Tap the rocks below to dig!'
      ]
    },
    birds: {
      4: [
        'Step 1 (160M): Surprise! Small dinosaurs have cozy feathers to stay warm and show off!',
        'Step 2 (150M): Flap, flap! Feathered arms stretch into wings so Archaeopteryx can glide!',
        'Step 3 (Today!): Dinosaurs never totally vanished. Eagles and birds are living dinosaurs!'
      ],
      6: [
        'Step 1 (Feathered Theropods): Small two-legged dinosaurs evolve warm and colourful display feathers!',
        'Step 2 (Flight Evolution): Hollow bones and wing feathers power gliding and flapping flight!',
        'Step 3 (Living Avian Dinosaurs): Small beaked birds survived the 66M asteroid. Over 10,000 species fly today!'
      ]
    }
  };

  const CONTINENT_DRIFT = {
    north_america: { cx: 155, cy: 72, kf: [{ mya: 245, tx: 100, ty: 33, rot: 18 }, { mya: 150, tx: 58, ty: 20, rot: 11 }, { mya: 66, tx: 22, ty: 7, rot: 4 }, { mya: 0, tx: 0, ty: 0, rot: 0 }] },
    greenland: { cx: 272, cy: 20, kf: [{ mya: 245, tx: 45, ty: 33, rot: 12 }, { mya: 150, tx: 28, ty: 20, rot: 7 }, { mya: 66, tx: 10, ty: 7, rot: 3 }, { mya: 0, tx: 0, ty: 0, rot: 0 }] },
    south_america: { cx: 240, cy: 205, kf: [{ mya: 245, tx: 67, ty: 0, rot: -14 }, { mya: 150, tx: 56, ty: 2, rot: -11 }, { mya: 66, tx: 24, ty: 1, rot: -4 }, { mya: 0, tx: 0, ty: 0, rot: 0 }] },
    africa: { cx: 395, cy: 155, kf: [{ mya: 245, tx: -21, ty: 12, rot: 6 }, { mya: 150, tx: -15, ty: 9, rot: 4 }, { mya: 66, tx: -6, ty: 4, rot: 2 }, { mya: 0, tx: 0, ty: 0, rot: 0 }] },
    eurasia: { cx: 495, cy: 80, kf: [{ mya: 245, tx: -29, ty: 12, rot: 8 }, { mya: 150, tx: -18, ty: 8, rot: 5 }, { mya: 66, tx: -7, ty: 3, rot: 2 }, { mya: 0, tx: 0, ty: 0, rot: 0 }] },
    india: { cx: 518, cy: 122, kf: [{ mya: 245, tx: -103, ty: 104, rot: -25 }, { mya: 150, tx: -92, ty: 96, rot: -20 }, { mya: 66, tx: -42, ty: 52, rot: -9 }, { mya: 35, tx: -10, ty: 12, rot: -2 }, { mya: 0, tx: 0, ty: 0, rot: 0 }] },
    australia: { cx: 625, cy: 215, kf: [{ mya: 245, tx: -155, ty: 47, rot: 22 }, { mya: 150, tx: -136, ty: 45, rot: 18 }, { mya: 66, tx: -74, ty: 34, rot: 10 }, { mya: 0, tx: 0, ty: 0, rot: 0 }] },
    antarctica: { cx: 360, cy: 306, kf: [{ mya: 245, tx: 10, ty: -8, rot: 0 }, { mya: 150, tx: 7, ty: -6, rot: 0 }, { mya: 66, tx: 3, ty: -3, rot: 0 }, { mya: 0, tx: 0, ty: 0, rot: 0 }] }
  };

  const DETECTIVE_CASES = [
    {
      target: 'evolve',
      screen: 'stage',
      4: {
        clue: 'Case 1: Can you hatch the first tiny dinosaurs and grow a giant Long-Neck?',
        tip: 'Tip: Tap The First Dinos below!',
        win: 'Stomp, stomp! Tiny Pangaea runners evolved into towering 4-storey Long-Necks!'
      },
      6: {
        clue: 'Case 1: Show how small Triassic bipedal dinosaurs evolved into giant Jurassic sauropods!',
        tip: 'Tip: Tap The First Dinos below to watch Eoraptor give way to Giraffatitan!',
        win: 'Brilliant paleontologist! Watch Eoraptor give way to towering Giraffatitan!'
      }
    },
    {
      target: 'cretaceous',
      screen: 'stage',
      4: {
        clue: 'Case 2: Can you show mighty T. rex roaring at 3-horned Triceratops?',
        tip: 'Tip: Tap T. rex Time below!',
        win: 'Roar! Brave Triceratops uses its 3 horns and bony shield to stay safe!'
      },
      6: {
        clue: 'Case 2: Demonstrate Late Cretaceous co-evolution between T. rex and armoured Triceratops!',
        tip: 'Tip: Tap T. rex Time below!',
        win: 'Spot on, Detective! Flowering forests were home to Earth\'s most famous dino duel!'
      }
    },
    {
      target: 'asteroid',
      screen: 'stage',
      4: {
        clue: 'Case 3: What made the giant dinosaurs die out, long, long ago? Show me!',
        tip: 'Tip: Drag the glowing comet down from the sky, or tap Asteroid Boom!',
        win: 'Kaboom! Thick dust hid the Sun. Giant dinos left fossils while tiny burrowers survived!'
      },
      6: {
        clue: 'Case 3: 66 million years ago, the giant dinosaurs died out. Show what scientists think caused it!',
        tip: 'Tip: Pull the space asteroid down into the stage, or tap Asteroid Boom!',
        win: 'Case cracked! Notice the glowing iridium ash stripe and cozy survivor burrow!'
      }
    },
    {
      target: 'birds',
      screen: 'stage',
      4: {
        clue: 'Case 4: Did ALL the dinosaurs disappear? Show me who is still here today!',
        tip: 'Tip: Tap After the Asteroid below!',
        win: 'Flap, flap, hooray! Eagles, chickens, and backyard birds are real living dinosaurs!'
      },
      6: {
        clue: 'Case 4: Some dinosaurs are still alive today. Can you show which ones?',
        tip: 'Tip: Tap After the Asteroid below!',
        win: 'Outstanding! Over 10,000 species of avian dinosaurs still soar over Earth today!'
      }
    },
    {
      target: 'pangaea',
      screen: 'map',
      4: {
        clue: 'Bonus Case 5: Ride the Time Machine back to when the very first dinosaurs lived!',
        tip: 'Tip: Tap 245M First Dinos on the Time Machine!',
        win: 'Super Dino Detective! You solved every dinosaur mystery and won all 5 gold stars!'
      },
      6: {
        clue: 'Final Case 5: Rewind the Time Machine to the Triassic, when all the land was one supercontinent!',
        tip: 'Tip: Tap 245M First Dinos or slide the Time Machine bar all the way left!',
        win: 'Master Paleontologist! You traced 245 million years from Pangaea to living birds!'
      }
    }
  ];

  const FEED_DINOS = [
    {
      id: 'trex', emoji: '🦖', name: 'T. rex', era: 'Late Cretaceous (68M)',
      diet: ['meat'], heightM: 4.0, lengthM: 12.0,
      clue4: 'Clue: Giant banana-sized sharp teeth!',
      clue6: 'Carnivore: Serrated teeth and a bone-crushing jaw!',
      yum4: 'Chomp! T. rex loves meat. It was a giant meat-eater!',
      yum6: 'Carnivore match! Tyrannosaurus rex had a mighty bite force for hunting and scavenging.',
      yuck4: 'Surprise! T. rex has sharp meat teeth. Try another food!',
      yuck6: 'Surprise! T. rex was a meat-eating carnivore with serrated slicing teeth. Try again!',
      size4: 'T. rex stood as tall as a one-storey house, almost 4 kids stacked up!',
      size6: 'At 4 metres tall and 12 metres long, T. rex weighed around 8 tonnes, heavier than an African elephant!'
    },
    {
      id: 'giraffatitan', emoji: '🦕', name: 'Giraffatitan', era: 'Late Jurassic, Tanzania (150M)',
      diet: ['ferns'], heightM: 12.0, lengthM: 22.0,
      clue4: 'Clue: Super-long neck that reaches the highest tree-ferns!',
      clue6: 'High-browser herbivore: Chisel-shaped teeth for stripping treetop conifers and ferns!',
      yum4: 'Munch! Giraffatitan stretches way up high to strip leafy ferns!',
      yum6: 'Sauropod herbivore! It stripped leaves with its chisel-shaped teeth and swallowed them without chewing much.',
      yuck4: 'Surprise! Long-necks were gentle plant-eaters. Try tall green ferns!',
      yuck6: 'Surprise! Jurassic sauropods lived before flowers existed and only ate leafy plants. Try ferns!',
      size4: 'Whoa! Giraffatitan was taller than a 4-storey building, about 11 kids stacked up!',
      size6: 'Towering 12 metres high in East Africa, Giraffatitan is one of the tallest dinosaurs ever discovered!'
    },
    {
      id: 'triceratops', emoji: '🛡️', name: 'Triceratops', era: 'Late Cretaceous (68M)',
      diet: ['ferns', 'flowers'], heightM: 3.0, lengthM: 9.0,
      clue4: 'Clue: Parrot-like beak for snipping low ferns and new flowers!',
      clue6: 'Herbivore: Shearing beak plus hundreds of grinding cheek teeth!',
      yum4: 'Crunch! Triceratops snips tasty ferns and blooming Cretaceous flowers!',
      yum6: 'Herbivore match! Triceratops used its shearing beak and rows of teeth to slice tough plants.',
      yuck4: 'Surprise! Even with 3 big horns, Triceratops only eats plants!',
      yuck6: 'Surprise! Triceratops was a plant-eater. Its horns were for defence against T. rex, not hunting!',
      size4: 'Triceratops was almost as long as a school bus and heavier than a big truck!',
      size6: 'At 9 metres long and 3 metres tall, Triceratops had one of the largest skulls of any land animal!'
    },
    {
      id: 'spinosaurus', emoji: '🐊', name: 'Spinosaurus', era: 'Cretaceous, Sahara Rivers (95M)',
      diet: ['fish', 'meat'], heightM: 4.5, lengthM: 14.0,
      clue4: 'Clue: Long crocodile snout built for snapping slippery river fish!',
      clue6: 'Piscivore: Cone-shaped interlocking teeth for catching river fish!',
      yum4: 'Splash and chomp! Spinosaurus dives in African rivers to catch giant fish!',
      yum6: 'Piscivore match! Spinosaurus had cone-shaped teeth ideal for gripping giant Cretaceous sawfish.',
      yuck4: 'Surprise! Spinosaurus loves splashing in rivers for fish!',
      yuck6: 'Surprise! Try river fish! Spinosaurus was adapted to North Africa\'s ancient Kem Kem rivers.',
      size4: 'Spinosaurus was even longer than T. rex, 14 metres from snout to paddle tail!',
      size6: 'With a sail taller than a grown-up and a long paddle tail, Spinosaurus is one of the longest meat-eating dinosaurs ever found!'
    },
    {
      id: 'eoraptor', emoji: '🦎', name: 'Eoraptor', era: 'Late Triassic, Pangaea (231M)',
      diet: ['seeds', 'ferns', 'meat'], heightM: 0.5, lengthM: 1.0,
      clue4: 'Clue: Tiny speedy runner that nibbled bugs, seeds, and tiny plants!',
      clue6: 'Early omnivore: Mixed leaf-shaped and sharp teeth for flexible eating!',
      yum4: 'Yum! Little Eoraptor could eat bugs, plants, or tiny snacks. That helped early dinos thrive!',
      yum6: 'Omnivore match! Eoraptor had two tooth shapes, letting early Triassic dinosaurs eat both plants and insects.',
      yuck4: 'Surprise! Too big for tiny Eoraptor! Try bugs and seeds or leafy ferns!',
      yuck6: 'Surprise! Eoraptor was only 1 metre long. It preferred insects, small prey, and low Pangaea plants.',
      size4: 'Surprise! The very first dinosaurs were smaller than you, about the size of a dog!',
      size6: 'At just 0.5 metres tall and 10 kilograms, Eoraptor shows how dinosaurs started tiny before evolving into giants.'
    },
    {
      id: 'eagle', emoji: '🦅', name: 'African Fish Eagle', era: 'Today: Living Dinosaur (Zambia!)',
      diet: ['fish'], heightM: 0.75, lengthM: 2.0,
      clue4: 'Clue: Zambia\'s living dinosaur! Swoops over lakes for shiny fish!',
      clue6: 'Living avian dinosaur: Hooked beak and talons evolved for catching freshwater fish!',
      yum4: 'Swoop! Zambia\'s African Fish Eagle catches fresh fish from rivers and lakes!',
      yum6: 'Living theropod! Birds kept hollow bones and feathers. The African Fish Eagle is a master fish hunter!',
      yuck4: 'Surprise! Fish Eagles love swooping down for shiny fish!',
      yuck6: 'Surprise! Try fish! The African Fish Eagle, Zambia\'s national bird, hunts fish in rivers and lakes.',
      size4: 'Smaller than you standing up, with huge 2-metre feathered wings wider than your arms!',
      size6: 'Standing about 0.75 metres tall with a 2-metre wingspan, this living dinosaur rules Zambian skies today!'
    }
  ];

  const DIG_SITES = [
    {
      id: 'trex_skull', name: 'T. rex Skull', emoji: '🦖', location: 'Montana Sandstone (68M)',
      rockColor: '#92400e', strataColor: '#78350f',
      fact4: 'Giant T. rex skull with banana-sized teeth!',
      fact6: 'Late Cretaceous Tyrannosaurus skull, found in rocks from just before the asteroid struck!',
      svg: '<svg viewBox="0 0 220 130" class="dig-svg"><path d="M26,48 Q45,16 112,20 L186,34 Q198,42 192,58 L142,64 L132,54 L118,64 L90,56 L78,74 L178,78 Q182,92 162,98 L68,96 Q36,92 26,48 Z" fill="#fef3c7" stroke="#d97706" stroke-width="3.5" stroke-linejoin="round"/><circle cx="88" cy="40" r="13" fill="#451a03"/><ellipse cx="144" cy="43" rx="14" ry="8" fill="#451a03"/><polygon points="116,64 121,76 127,64 134,77 140,63 148,76 154,62 162,74 168,61" fill="#ffffff" stroke="#b45309" stroke-width="1"/></svg>'
    },
    {
      id: 'trike_horns', name: 'Triceratops Horns', emoji: '🛡️', location: 'Hell Creek Clay (67M)',
      rockColor: '#7c2d12', strataColor: '#57534e',
      fact4: 'Three sturdy curved horns and a giant bony frill!',
      fact6: 'Ceratopsian skull frill and brow horns built to defend against apex predators!',
      svg: '<svg viewBox="0 0 220 130" class="dig-svg"><path d="M98,20 Q158,10 184,54 Q188,92 142,106 L86,98 L72,62 Z" fill="#fef3c7" stroke="#b45309" stroke-width="3.5"/><path d="M92,58 L24,26 L84,72 Z" fill="#fffbeb" stroke="#92400e" stroke-width="2.5"/><path d="M88,72 L28,48 L80,82 Z" fill="#fffbeb" stroke="#92400e" stroke-width="2.5"/><path d="M56,80 L38,66 L64,84 Z" fill="#fffbeb" stroke="#92400e" stroke-width="2"/><circle cx="106" cy="70" r="10" fill="#451a03"/><circle cx="152" cy="44" r="7" fill="#d97706" opacity="0.4"/><circle cx="164" cy="68" r="7" fill="#d97706" opacity="0.4"/></svg>'
    },
    {
      id: 'arch_wing', name: 'Feathered Dino Wing', emoji: '🪶', location: 'Liaoning Ash Bed (125M)',
      rockColor: '#475569', strataColor: '#334155',
      fact4: 'Fossil feather prints proving birds grew from dinosaurs!',
      fact6: 'Fine volcanic ash preserved wing feathers and clawed fingers on Jurassic and Cretaceous theropods!',
      svg: '<svg viewBox="0 0 220 130" class="dig-svg"><path d="M30,96 Q68,36 168,24 Q146,56 124,78 Q84,104 30,96 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.5"/><path d="M46,90 L158,34 M64,92 L152,50 M86,92 L140,66 M106,88 L128,76" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><path d="M36,92 L84,64 L132,48" fill="none" stroke="#fef3c7" stroke-width="6" stroke-linecap="round"/><path d="M132,48 L148,42 M132,48 L150,52" stroke="#fef3c7" stroke-width="3" stroke-linecap="round"/></svg>'
    },
    {
      id: 'luangwa_fossil', name: 'Luangwa Valley Bone', emoji: '⭐', location: 'Zambia Karoo Rocks (245M)',
      rockColor: '#b45309', strataColor: '#92400e',
      fact4: 'Super-old Zambian Pangaea bone from right when dinosaurs began!',
      fact6: 'Triassic fossil from Zambia\'s Luangwa Valley, from an early reptile related to the first dinosaurs!',
      svg: '<svg viewBox="0 0 220 130" class="dig-svg"><path d="M34,64 Q76,42 110,60 Q146,78 186,52" fill="none" stroke="#fef3c7" stroke-width="10" stroke-linecap="round"/><path d="M62,54 L54,96 M84,54 L80,100 M106,60 L108,104 M130,66 L136,102 M154,64 L164,96" stroke="#fde68a" stroke-width="5.5" stroke-linecap="round"/><circle cx="34" cy="64" r="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><text x="110" y="122" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13" font-weight="700" fill="#fde047">★ ZAMBIA TRIASSIC KAROO</text></svg>'
    },
    {
      id: 'sauropod_rib', name: 'Giant Sauropod Spine', emoji: '🦕', location: 'Tendaguru East Africa (150M)',
      rockColor: '#065f46', strataColor: '#3f6212',
      fact4: 'Enormous neck bones from a 4-storey Long-Neck dinosaur!',
      fact6: 'Air-filled Giraffatitan neck bones kept its giant neck light enough to reach 12 metres high!',
      svg: '<svg viewBox="0 0 220 130" class="dig-svg"><g fill="#fef3c7" stroke="#d97706" stroke-width="2.5"><rect x="26" y="46" width="32" height="36" rx="10"/><rect x="64" y="42" width="36" height="42" rx="11"/><rect x="106" y="38" width="38" height="46" rx="12"/><rect x="150" y="44" width="36" height="40" rx="10"/></g><path d="M42,30 L42,46 M82,24 L82,42 M125,20 L125,38 M168,28 L168,44" stroke="#fde68a" stroke-width="7" stroke-linecap="round"/></svg>'
    }
  ];

  const SURVIVAL_CREATURES = [
    {
      emoji: '🦖', name: 'Tyrannosaurus rex', answer: 'extinct',
      clue4: 'Giant meat-eater needing huge meals every day!',
      clue6: '12-metre non-avian apex predator at the top of the Cretaceous food web.',
      why4: 'Giant T. rex went extinct because big dinos could not find enough food when dust hid the Sun!',
      why6: 'Extinct at 66 MYA: Apex predators starved rapidly after impact winter collapsed plant and herbivore food webs.'
    },
    {
      emoji: '🐦', name: 'Small Beaked Bird', answer: 'survived',
      clue4: 'Tiny feathered dino with a hard beak for eating seeds!',
      clue6: 'Small toothless avian theropod able to fly to shelter and eat dormant seeds.',
      why4: 'Survived! Scientists think small beaked birds ate buried seeds, and grew into all the birds alive today!',
      why6: 'Survived! Scientists think toothless beaks let small birds eat buried seeds and insects while non-avian dinosaurs vanished.'
    },
    {
      emoji: '🦕', name: 'Giraffatitan Long-Neck', answer: 'extinct',
      clue4: 'Enormous 4-storey Long-Neck eating truckloads of leaves!',
      clue6: 'Multi-tonne sauropod herbivore needing hundreds of kilograms of fresh plants daily.',
      why4: 'Went extinct! When dark dust stopped tall trees from growing, giant Long-Necks ran out of leaves.',
      why6: 'Extinct at 66 MYA: Giant herbivores could not survive months of darkness without living forests.'
    },
    {
      emoji: '🐭', name: 'Tiny Burrowing Mammal', answer: 'survived',
      clue4: 'Furry mouse-sized creature sleeping safely underground!',
      clue6: 'Small nocturnal mammal that sheltered in burrows and ate roots, seeds, and bugs.',
      why4: 'Survived! Cozy underground burrows protected tiny furry mammals from the fire and cold!',
      why6: 'Survived! Burrowing mammals sheltered from the heat and later evolved into elephants, lions, and humans.'
    },
    {
      emoji: '🐊', name: 'River Crocodile', answer: 'survived',
      clue4: 'Cold-blooded river swimmer that can nap for months without food!',
      clue6: 'Freshwater reptile able to wait out lean seasons in muddy riverbanks.',
      why4: 'Survived! Crocodiles barely need any food when resting in water, so they outlasted the asteroid!',
      why6: 'Survived! Freshwater food webs fed on decaying plants, and cold-blooded crocodiles can fast for months.'
    },
    {
      emoji: '🛡️', name: 'Triceratops', answer: 'extinct',
      clue4: 'Heavy 3-horned plant-eater as big as a bus!',
      clue6: '9-metre Cretaceous horned herbivore dependent on living flowering plants.',
      why4: 'Went extinct! Triceratops left famous horned fossils right below the 66M asteroid ash line.',
      why6: 'Extinct at 66 MYA: Triceratops lived right up to the Chicxulub impact and vanishes above the K-Pg clay.'
    },
    {
      emoji: '🐢', name: 'Pond Turtle', answer: 'survived',
      clue4: 'Armoured water swimmer that hides in mud when it gets cold!',
      clue6: 'Freshwater turtle able to hibernate in pond mud during impact winter.',
      why4: 'Survived! Turtles hid safely in muddy ponds and woke up when the sunshine returned!',
      why6: 'Survived! Freshwater turtles had low energy needs and sheltered beneath water and mud.'
    },
    {
      emoji: '🪽', name: 'Quetzalcoatlus', answer: 'extinct',
      clue4: 'Giant flying reptile with wings as wide as a small airplane!',
      clue6: 'Giant Late Cretaceous pterosaur with a 10-metre wingspan that stalked prey on the ground.',
      why4: 'Went extinct! Giant flying reptiles needed open sunny skies and ocean food webs to survive.',
      why6: 'Extinct at 66 MYA: All pterosaurs vanished alongside non-avian dinosaurs and ocean reptiles.'
    }
  ];

  const TRACK_PADS = [
    {
      id: 'trex', emoji: '🦖', name: 'T. rex', sound: 'roar', size: '90 cm (4 shoes long!)',
      clue4: 'Three huge sharp toes and a deep rumbling roar!',
      clue6: 'Three-toed theropod print nearly 1 metre long!',
      svg: '<svg viewBox="0 0 60 60" class="track-svg"><path d="M30,52 L24,34 L10,16 L24,26 L30,6 L36,26 L50,16 L36,34 Z" fill="#fef08a" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/></svg>'
    },
    {
      id: 'sauropod', emoji: '🦕', name: 'Giraffatitan', sound: 'stomp', size: '110 cm (Bathtub size!)',
      clue4: 'Giant round bowl-shaped footprint that shakes the mud!',
      clue6: 'Massive column-like footprint from a giant sauropod!',
      svg: '<svg viewBox="0 0 60 60" class="track-svg"><ellipse cx="30" cy="34" rx="20" ry="18" fill="#fef08a" stroke="#92400e" stroke-width="2.2"/><circle cx="18" cy="14" r="4" fill="#fef08a"/><circle cx="30" cy="11" r="4.5" fill="#fef08a"/><circle cx="42" cy="14" r="4" fill="#fef08a"/></svg>'
    },
    {
      id: 'triceratops', emoji: '🛡️', name: 'Triceratops', sound: 'clang', size: '65 cm (Sturdy 4 toes)',
      clue4: 'Four stubby toes holding up a heavy horned tank!',
      clue6: 'Broad four-toed horned dinosaur track from Cretaceous plains!',
      svg: '<svg viewBox="0 0 60 60" class="track-svg"><ellipse cx="30" cy="36" rx="17" ry="14" fill="#fef08a" stroke="#92400e" stroke-width="2"/><circle cx="14" cy="20" r="4" fill="#fef08a"/><circle cx="24" cy="14" r="4.5" fill="#fef08a"/><circle cx="36" cy="14" r="4.5" fill="#fef08a"/><circle cx="46" cy="20" r="4" fill="#fef08a"/></svg>'
    },
    {
      id: 'spinosaurus', emoji: '🐊', name: 'Spinosaurus', sound: 'splash', size: '75 cm (Wide mud toes)',
      clue4: 'Wide flat river-walking print with a big splash!',
      clue6: 'Wide riverbank track adapted for soft wet mud!',
      svg: '<svg viewBox="0 0 60 60" class="track-svg"><path d="M30,52 L10,20 Q20,26 24,22 L30,8 L36,22 Q40,26 50,20 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="2" stroke-linejoin="round"/></svg>'
    },
    {
      id: 'eoraptor', emoji: '🦎', name: 'Eoraptor', sound: 'hatch', size: '12 cm (Smaller than you!)',
      clue4: 'Tiny speedy bird-like runner tracks from Pangaea!',
      clue6: 'Small two-legged Triassic trackway with quick running strides!',
      svg: '<svg viewBox="0 0 60 60" class="track-svg"><path d="M30,48 L27,34 L18,22 L27,29 L30,16 L33,29 L42,22 L33,34 Z" fill="#fde68a" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/></svg>'
    },
    {
      id: 'eagle', emoji: '🦅', name: 'African Fish Eagle', sound: 'chirp', size: '10 cm (3 front + 1 back)',
      clue4: '3 front toes, 1 back grabbing toe, and a cheerful bird call!',
      clue6: 'Modern bird print, nearly identical to small theropod dinosaur tracks!',
      svg: '<svg viewBox="0 0 60 60" class="track-svg"><path d="M30,36 L30,54 M30,36 L14,18 M30,36 L30,12 M30,36 L46,18" stroke="#fef08a" stroke-width="4" stroke-linecap="round"/></svg>'
    }
  ];

  return {
    STICKERS,
    STAGE_FOSSILS,
    HOTSPOTS,
    INTRO_CONTENT,
    TIME_ERAS,
    STAGE_CAPTIONS,
    CONTINENT_DRIFT,
    DETECTIVE_CASES,
    FEED_DINOS,
    DIG_SITES,
    SURVIVAL_CREATURES,
    TRACK_PADS
  };
})();
