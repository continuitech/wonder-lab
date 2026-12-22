/* Animal Builders! data (window.BUILDERS_DATA).
   Ages 4 and 6, Canadian English, zero em/en dashes.
   5 animal architecture labs (termites, beavers, weavers, spiders, honeycomb) + 5-question Builder Detective quiz. */
window.BUILDERS_DATA = (function () {
  'use strict';

  const BUILDERS = [
    {
      id: 'termites',
      name: 'Termite Towers',
      short: 'Termites',
      emoji: '🐜',
      colour: '#b45309',
      pinX: 112,
      pinY: 82,
      job: 'Tall clay mounds work like giant lungs so the home underground can breathe!',
      where: 'Across sunny fields and woodlands in Zambia and southern Africa',
      secret: 'Tiny holes in the clay walls let stale air out and fresh air in!',
      cool: 'Termite mounds gave architects in Zimbabwe ideas for an office building that stays cool with much less electricity!',
      sticker: { emoji: '🐜', name: 'Mound Engineer', say: 'You discovered how Zambian termite mounds breathe!' },
      predict: {
        q: 'Why do tiny termites in Zambia build clay towers taller than a grown-up?',
        choices: [['🌬️', 'Help the nest breathe'], ['🌧️', 'Keep the rain out'], ['👀', 'A lookout for danger']],
        answer: 0
      },
      age4: {
        title: 'Towers That Breathe!',
        text: 'Have you seen giant red clay towers in Zambia? Millions of tiny termites build them! Their home is underground, below the tower. The tall mound works like a giant lung. Its clay walls are full of tiny holes, so old, stuffy air goes out and fresh air comes in!',
        fact: 'Look at termite mounds with a grown-up, from a few big steps away. Never climb them or put your hands in the holes: snakes and stinging bugs can hide inside!',
        steps: [
          'Deep underground, millions of termites live and grow a tiny fungus food garden that gets warm.',
          'The tall clay mound is full of tunnels and tiny holes. The Sun warms it by day, and it cools down at night.',
          'Warming and cooling make the air inside move. Stale air goes out through the walls, and fresh air comes in!'
        ]
      },
      age6: {
        title: 'How a Termite Mound Breathes!',
        text: 'In Zambia and southern Africa, fungus-farming termites build clay mounds several metres high. Most of the colony lives in a nest at the bottom, not up in the tower. The mound works like a giant lung: as the Sun warms it by day and it cools at night, air moves through its tunnels. Stale air full of carbon dioxide leaks out through the porous walls, and fresh air with oxygen seeps in. Never climb a mound or reach into its holes: snakes can hide there!',
        fact: 'Architects in neighbouring Zimbabwe were inspired by termite mounds when they designed the Eastgate Centre, which uses far less energy than regular air-conditioned buildings!',
        steps: [
          'The colony and its fungus garden use up oxygen and give off carbon dioxide deep beneath the soil.',
          'By day the Sun warms the thin outer walls, and at night they cool faster than the middle, so the air inside flows one way by day and turns around at night.',
          'As the air moves past the porous walls, carbon dioxide leaks out and fresh oxygen seeps in, so the colony can breathe all day and night!'
        ]
      },
      tryEmoji: '🧱',
      check4: { q: 'On the cool night, what did the old, stuffy air do?', choices: [['💨', 'It leaked out'], ['🏠', 'It stayed inside'], ['💧', 'It turned into water']], answer: 0, hint: 'Tap the Moon again and follow the pink arrows.' },
      check6: { q: 'Where do most of the termites live?', choices: [['⬇️', 'In a nest at the bottom'], ['⬆️', 'At the top of the tower'], ['🧱', 'On the outside walls']], answer: 0, hint: 'Look for the dark, round shape in the picture.' },
      try4: 'With a grown-up, spot a tall termite mound from a few big steps away. Never poke it or climb it! Or build your own mini clay tower with playdough!',
      try6: 'In the afternoon, gently touch a wall in the sun and a wall in the shade, with a grown-up. Which one feels warmer? Termite mound walls warm up by day and cool at night, and that makes the air inside move!',
      home: { id: 'bug-hunt', label: 'Try Bug Hunt!' }
    },
    {
      id: 'beavers',
      name: 'Beaver Dams & Lodges',
      short: 'Beavers',
      emoji: '🦫',
      colour: '#0f766e',
      pinX: 268,
      pinY: 82,
      job: 'Beavers stack sticks and mud to turn streams into safe ponds!',
      where: 'Cool forest rivers and creeks across Canada and North America',
      secret: 'Their cozy dome lodge has secret doors hidden underwater!',
      cool: 'Beaver front teeth are orange because tough iron makes them extra strong for chewing wood!',
      sticker: { emoji: '🦫', name: 'Dam Builder', say: 'You engineered a safe beaver pond and lodge!' },
      predict: {
        q: 'Where does a Canadian beaver put the front door to its cozy stick house?',
        choices: [['💧', 'Hidden underwater'], ['🌳', 'High in a tree'], ['🪵', 'On top of dome']],
        answer: 0
      },
      age4: {
        title: 'Nature\'s Pond Builders!',
        text: 'In Canada, furry beavers chew sticks with strong front teeth and pack them with mud to build a dam across a stream! The dam backs up water into a deep, calm pond, and the beaver builds a cozy dome lodge with secret underwater doors!',
        fact: 'Beavers slap their wide flat tails on the water with a big SPLASH to warn their family if danger is near!',
        steps: [
          'A shallow forest stream rushes quickly, too shallow for a beaver family to hide safely.',
          'Beavers stack sticks, rocks, and mud across the stream until a calm, deep pond fills behind the dam!',
          'In the pond, they build a dry cozy stick lodge with secret underwater tunnels that keep wolves and bears out!'
        ]
      },
      age6: {
        title: 'Beavers Build Wetlands!',
        text: 'Beavers are called ecosystem engineers because their stick-and-mud dams transform fast creeks into deep wetlands. The pond protects their dome lodge with underwater entrances and lets beavers swim beneath winter ice to stored branches!',
        fact: 'Beaver ponds do not just help beavers: frogs, ducks, fish, moose, and wildflowers thrive in the calm wetlands beavers create!',
        steps: [
          'A fast, shallow creek offers little shelter from land predators and can freeze solid in Canadian winters.',
          'Interlocked branches sealed with river mud slow the current and pool water into a deep, calm pond.',
          'Inside the lodge, a dry raised floor sits above the waterline while submerged entrances keep predators out!'
        ]
      },
      tryEmoji: '🪵',
      check4: { q: 'What did the dam do to the creek?', choices: [['🌊', 'It made a deep pond'], ['🏜️', 'It dried up the creek'], ['💨', 'It made the water faster']], answer: 0, hint: 'Look at the water beside the dam. Did it go up or down?' },
      check6: { q: 'The door is underwater. Where do the beavers rest?', choices: [['🏠', 'In a dry room above the water'], ['🌊', 'On the bottom of the pond'], ['🪵', 'On top of the dam']], answer: 0, hint: 'Look inside the lodge. Where is the beaver sitting?' },
      try4: 'In a bathtub or backyard water tray with a grown-up, try stacking cups or toy blocks to slow down gentle water!',
      try6: 'Next time you visit a creek or pond in Canada with a grown-up, look for chewed tree stumps or stacked sticks along the bank!',
      home: null
    },
    {
      id: 'weavers',
      name: 'Weaverbird Baskets',
      short: 'Weavers',
      emoji: '🐦',
      colour: '#ca8a04',
      pinX: 190,
      pinY: 152,
      job: 'Tiny birds knot long grass blades into swinging basket nests!',
      where: 'Hanging from thin branch tips across Zambia and Africa',
      secret: 'Hanging from thin bouncy twigs makes it hard for tree snakes to reach the eggs!',
      cool: 'A village weaverbird ties real knots with its beak and feet without using any glue!',
      sticker: { emoji: '🐦', name: 'Nest Weaver', say: 'You wove a swinging weaverbird basket nest!' },
      predict: {
        q: 'Why do African weaverbirds hang their nests from the thin, bouncy tips of branches?',
        choices: [['🐍', 'Safer from snakes'], ['☀️', 'Closer to warm sun'], ['🍃', 'Rocked by the breeze']],
        answer: 0
      },
      age4: {
        title: 'Master Grass Knotters!',
        text: 'Across Zambia, bright yellow weaverbirds pluck long green grass strips and weave them into hanging round baskets using just their beaks and feet! Hanging from a skinny, bouncy branch tip makes it hard for snakes to sneak in!',
        fact: 'Many weaverbird nests have their doorway underneath. Rain runs off the round roof and stays out!',
        steps: [
          'A bright yellow weaverbird picks a thin, bouncy twig stretching out over open air or water.',
          'Using its beak like a needle, it knots long grass blades over and under into a tight ring.',
          'The finished upside-down basket swings safely in the breeze with a secret doorway underneath!'
        ]
      },
      age6: {
        title: 'Hanging Nests Without Glue!',
        text: 'Village weaverbirds across Zambia and Africa construct complex woven baskets by tying real hitches and looping fresh, flexible grass strips over and under. Suspending the nest from a slender branch tip makes it much harder for snakes or monkeys to reach!',
        fact: 'Female weaverbirds inspect the male\'s woven basket very carefully. If no female chooses it, the male often pulls it apart and builds a fresh one!',
        steps: [
          'The weaver ties a strong anchor knot onto a slender drooping twig where hunters find it hard to balance.',
          'Flexible green grass blades are threaded over and under to weave a weatherproof dome.',
          'A downward-facing entrance tube blocks rain and hides the cozy egg chamber safely inside!'
        ]
      },
      tryEmoji: '🧺',
      check4: { q: 'What did the weaverbird use to make its nest?', choices: [['🌿', 'Long green grass'], ['🪵', 'Sticks and mud'], ['🪶', 'Soft feathers']], answer: 0, hint: 'Over, under, knot! What was the bird weaving?' },
      check6: { q: 'How does the nest stay on the thin branch?', choices: [['🪢', 'It is tied on with knots'], ['🟤', 'It is stuck on with mud'], ['🌳', 'It sits on top of the branch']], answer: 0, hint: 'What does the bird do with the long strips of grass?' },
      try4: 'Try weaving strips of colourful paper over, under, over, under with a grown-up to make a mini paper placemat just like a weaverbird!',
      try6: 'Grown-up job: cut 6 slots down a sheet of paper. Then weave paper strips over and under. Do they lock together without tape?',
      home: null
    },
    {
      id: 'spiders',
      name: 'Spider Silk Webs',
      short: 'Spiders',
      emoji: '🕷️',
      colour: '#7c3aed',
      pinX: 112,
      pinY: 222,
      job: 'Spiders spin tough dry frame spokes and stretchy sticky spirals!',
      where: 'Between garden twigs, porch rails, and sunny dewy bushes',
      secret: 'Spiders walk mostly on the dry spokes, and their special non-stick feet help too!',
      cool: 'Weight for weight, spider silk is stronger than steel and stretches without snapping!',
      sticker: { emoji: '🕷️', name: 'Silk Weaver', say: 'You spun a super-strong spider web!' },
      predict: {
        q: 'Why does a spider NOT get stuck on its own sticky web?',
        choices: [['🕸️', 'Walks on dry spokes'], ['🐾', 'Feet are sticky too'], ['🕷️', 'Never touches its web']],
        answer: 0
      },
      age4: {
        title: 'Stronger Than Steel, Light as Air!',
        text: 'A garden orb spider spins TWO different kinds of silk! First it builds dry, super-strong frame spokes like a bicycle wheel. Then it adds stretchy sticky spiral circles to catch bugs. Always look with your eyes, never touch wild spiders!',
        fact: 'Morning dew drops on a spider web sparkle like a diamond necklace!',
        steps: [
          'The spider floats a silk bridge across a gap and anchors sturdy, non-sticky spoke lines.',
          'Next, it spins a stretchy spiral covered in tiny glue droplets to trap flying insects.',
          'The spider tiptoes mostly on its dry spoke lines, and its special feet help it not stick. It feels tiny wiggles when dinner lands!'
        ]
      },
      age6: {
        title: 'Two Silks: Frame and Trap!',
        text: 'Orb-weaver spiders produce multiple specialized proteins from silk glands. Tough dragline silk forms the dry radial spokes, while elastic flagelliform silk dotted with sticky glue forms the capture spiral. Watch wild spiders calmly from a distance!',
        fact: 'Spider silk absorbs the crash of a fast-flying insect by stretching instead of breaking, and many orb spiders eat and recycle their old web silk!',
        steps: [
          'Tough, dry dragline silk forms anchor cables and radial spokes like a suspension bridge.',
          'Elastic capture silk beaded with microscopic glue droplets winds around in a neat spiral.',
          'Walking mostly on dry spokes, with hooked claws and non-stick hairy legs, the spider feels vibrations through the tight strands!'
        ]
      },
      tryEmoji: '🕸️',
      check4: { q: 'What is the sticky silk for?', choices: [['🪰', 'To catch bugs'], ['🧣', 'To keep the spider warm'], ['💧', 'To hold rain water']], answer: 0, hint: 'Why would a spider want part of its web to be sticky?' },
      check6: { q: 'Which part of the web did the spider build first?', choices: [['🚲', 'The dry spokes'], ['🌀', 'The sticky spiral'], ['🤝', 'Both at the same time']], answer: 0, hint: 'The spiral needs something to hold on to.' },
      try4: 'On a sunny morning walk with a grown-up, look carefully between bushes or fence posts to spot a glistening spider web without touching it!',
      try6: 'Draw a wheel of 8 straight spokes on paper, then draw a spiral connecting them: count how many tiny traps you made!',
      home: { id: 'bug-hunt', label: 'Try Bug Hunt!' }
    },
    {
      id: 'honeycomb',
      name: 'Honeycomb Hexagons',
      short: 'Honeycomb',
      emoji: '🐝',
      colour: '#d97706',
      pinX: 268,
      pinY: 222,
      job: 'Six-sided hexagons pack together tightly with zero wasted gaps!',
      where: 'Inside cozy honeybee hives in hollow trees and beekeeper boxes',
      secret: 'Hexagons hold the MOST honey using the LEAST beeswax!',
      cool: 'Engineers use honeycomb hexagon panels inside airplanes and spacecraft because they are super light yet super strong!',
      sticker: { emoji: '🐝', name: 'Hexagon Master', say: 'You discovered why bees love six-sided hexagons!' },
      predict: {
        q: 'Why do honeybees build six-sided hexagons instead of round circles?',
        choices: [['🍯', 'No wasted gaps'], ['🐝', 'Easier shape to make'], ['🧱', 'Hexagons are heavier']],
        answer: 0
      },
      age4: {
        title: 'The Smartest Shape in Nature!',
        text: 'Honeybees work hard to make tiny bits of beeswax, so they never waste a drop! Round circle cups leave empty gaps between them, but six-sided HEXAGONS fit side-by-side like a snug puzzle and hold lots of golden honey!',
        fact: 'Never go near a beehive: bees guard their home and can sting. Watch bees on flowers from far away, with a grown-up.',
        steps: [
          'Try packing round circles side by side: empty gaps appear in every corner between them!',
          'Now lock six-sided hexagons wall-to-wall: every wall is shared with zero wasted space!',
          'Bees fill the super-strong hexagon cells with golden honey and keep baby bees cozy inside!'
        ]
      },
      age6: {
        title: 'Hexagons: Most Honey, Least Wax!',
        text: 'Making beeswax takes a huge amount of honey energy. Mathematicians proved that a grid of regular 6-sided hexagons divides a flat space into equal cells with the shortest total wall length: holding maximum honey using minimum wax!',
        fact: 'Aerospace engineers build honeycomb cores inside airplane parts and satellites because the hexagon cells make a panel very stiff and strong while staying light!',
        steps: [
          'Circular cells waste space in the triangular gaps between every ring.',
          'Six-sided hexagons tessellate seamlessly, sharing every thin wax wall with a neighbour.',
          'The honeycomb holds maximum honey per gram of wax while forming an ultra-strong lightweight grid!'
        ]
      },
      tryEmoji: '🍯',
      check4: { q: 'What did you see between the round cups?', choices: [['🕳️', 'An empty gap'], ['🐝', 'A baby bee'], ['🍯', 'Extra honey']], answer: 0, hint: 'Look for the red spot between the yellow circles.' },
      check6: { q: 'Why is it good for bees to use less wax?', choices: [['🍯', 'Making wax uses up honey'], ['🌧️', 'Wax melts in the rain'], ['🎨', 'Wax is the wrong colour']], answer: 0, hint: 'Making wax takes a lot of energy. Where does a bee get its energy?' },
      try4: 'Turn some round cups upside down on a table so they touch. Can you see the empty gaps between the circles? Hexagons have zero gaps!',
      try6: 'Trace or draw a ring of 6-sided hexagons sharing sides on paper: notice how three walls always meet neatly at each corner!',
      home: { id: 'spaghetti-tower', label: 'Try Spaghetti Tower!' }
    }
  ];

  const QUIZ = [
    {
      target: 'termites',
      choices: ['termites', 'beavers', 'honeycomb'],
      q4: 'Which Zambian builder makes tall red clay towers that help its home breathe?',
      q6: 'Which insects build porous clay mounds that ventilate underground fungus gardens like a giant lung?',
      hint: 'Their tall red clay mounds rise across sunny fields in Zambia!'
    },
    {
      target: 'beavers',
      choices: ['beavers', 'weavers', 'spiders'],
      q4: 'Which Canadian builder stacks sticks and mud to make a pond with underwater lodge doors?',
      q6: 'Which ecosystem engineers dam streams into deep wetlands and enter their dome lodges underwater?',
      hint: 'They have strong orange front teeth and slap their flat tails!'
    },
    {
      target: 'weavers',
      choices: ['weavers', 'termites', 'beavers'],
      q4: 'Which African bird knots long green grass blades into swinging hanging baskets?',
      q6: 'Which birds weave upside-down baskets on slender branch tips so snakes find it hard to reach the eggs?',
      hint: 'They tie real grass knots with just their beaks and feet!'
    },
    {
      target: 'spiders',
      choices: ['spiders', 'honeycomb', 'weavers'],
      q4: 'Which builder spins dry spoke lines to walk on and stretchy sticky circles to catch bugs?',
      q6: 'Which builder combines tough dry dragline silk spokes with an elastic glue-beaded capture spiral?',
      hint: 'Look for their glistening silk webs in the morning dew without touching!'
    },
    {
      target: 'honeycomb',
      choices: ['honeycomb', 'spiders', 'termites'],
      q4: 'Which builder packs six-sided wax shapes together with zero wasted gaps?',
      q6: 'Which structure uses tessellating 6-sided hexagons to store maximum honey with minimum wax?',
      hint: 'Airplanes even use this super-light, six-sided shape!'
    }
  ];

  const QUIZ_ROUND = 5;
  const QUIZ_REAL = ['🐾', 'Next time you go outside with a grown-up, look calmly for signs of an animal builder: a bird nest in a tree, a glistening spider web, or an anthill in the dirt. Look with your eyes, not your hands!'];

  return { BUILDERS, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
