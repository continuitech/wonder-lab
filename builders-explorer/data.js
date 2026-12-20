/* Animal Builders! data (window.BUILDERS_DATA).
   Ages 4 and 6, Canadian English, zero em/en dashes.
   5 animal architecture labs (termites, beavers, weavers, spiders, honeycomb) + 5-question Builder Detective quiz. */
window.BUILDERS_DATA = (function () {
  'use strict';

  const BUILDERS = [
    {
      id: 'termites',
      name: 'Termite Air Towers',
      short: 'Termites',
      emoji: '🐜',
      colour: '#b45309',
      pinX: 112,
      pinY: 82,
      job: 'Tall clay mounds work like giant lungs to keep underground homes cool!',
      where: 'Across sunny fields and woodlands in Zambia and southern Africa',
      secret: 'Tiny wall pores and air tunnels swap warm stale air for cool fresh air!',
      cool: 'Human architects studied African termite mounds to design office buildings that stay cool with much less electricity!',
      sticker: { emoji: '🐜', name: 'Mound Engineer', say: 'You discovered how Zambian termite mounds breathe!' },
      predict: {
        q: 'Why do tiny termites in Zambia build clay towers taller than a grown-up?',
        choices: [['🌬️', 'Keep home cool & airy'], ['🔭', 'Look at the Moon'], ['🛝', 'Build giant slides']],
        answer: 0
      },
      age4: {
        title: 'Giant Natural Air Conditioners!',
        text: 'Have you seen giant red clay towers in Zambia? Millions of tiny termites build them! The tall mound acts like a giant lung full of air tunnels that let hot, stuffy air float out and fresh cool air drift down to their underground home!',
        fact: 'Always look at termite mounds from the outside with your eyes so you do not disturb the busy builders inside!',
        steps: [
          'Deep underground, millions of termites live and grow a tiny fungus food garden that gets warm.',
          'The tall clay mound is packed with tiny air tunnels and pores that catch the breeze and sun.',
          'Warm stale air rises and escapes while cool fresh air circulates right back down to the nest!'
        ]
      },
      age6: {
        title: 'Termite Mounds: Living Ventilation Towers!',
        text: 'In Zambia and southern Africa, fungus-farming termites build towering clay mounds up to several metres high. Rather than living inside the tower, termites live underground and use the mound\'s porous walls and air chimneys like a giant lung to swap warm CO2 for cool O2!',
        fact: 'Architects in neighbouring Zimbabwe copied termite mound ventilation to design the Eastgate Centre, using far less energy than regular air-conditioned buildings!',
        steps: [
          'The colony and its underground fungus garden produce heat and stale CO2 deep beneath the soil.',
          'Daily sun warmth and breezes drive gentle air currents through thousands of porous tunnels in the clay tower.',
          'Stale warm air vents outward and fresh oxygenated air flows down, keeping the nest steady all day and night!'
        ]
      },
      tryEmoji: '🧱',
      try4: 'Spot a tall anthill or termite mound outside from a safe distance with a grown-up, or build your own mini clay tower with playdough!',
      try6: 'Try building a playdough or cardboard tower with tiny side holes and a top chimney: blow gently across the top to see how wind helps pull air upward!',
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
        choices: [['💧', 'Hidden underwater'], ['🌳', 'High in a tree'], ['🚪', 'Right on the road']],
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
        title: 'Ecosystem Engineers of Canadian Streams!',
        text: 'Beavers are called ecosystem engineers because their stick-and-mud dams transform fast creeks into deep wetlands. The pond protects their dome lodge with underwater entrances and lets beavers swim beneath winter ice to stored branches!',
        fact: 'Beaver ponds do not just help beavers: frogs, ducks, fish, moose, and wildflowers thrive in the calm wetlands beavers create!',
        steps: [
          'A fast, shallow creek offers little shelter from land predators and can freeze solid in Canadian winters.',
          'Interlocked branches sealed with river mud slow the current and pool water into a deep, calm pond.',
          'Inside the lodge, a dry raised floor sits above the waterline while submerged entrances keep predators out!'
        ]
      },
      tryEmoji: '🪵',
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
      secret: 'Hanging over thin bouncy twigs keeps tree snakes far away!',
      cool: 'A village weaverbird ties real knots with its beak and feet without using any glue!',
      sticker: { emoji: '🐦', name: 'Nest Weaver', say: 'You wove a swinging weaverbird basket nest!' },
      predict: {
        q: 'Why do African weaverbirds hang their nests from the thin, bouncy tips of branches?',
        choices: [['🐍', 'Keep snakes away'], ['✈️', 'Catch airplanes'], ['❄️', 'Hide in snow']],
        answer: 0
      },
      age4: {
        title: 'Master Grass Knotters!',
        text: 'Across Zambia, bright yellow weaverbirds pluck long green grass strips and weave them into hanging round baskets using just their beaks and feet! Hanging from a skinny, bouncy branch tip keeps heavy snakes from sneaking in!',
        fact: 'Many weaverbird nests even have a bottom tunnel doorway so rain pours right off the rounded roof!',
        steps: [
          'A bright yellow weaverbird picks a thin, bouncy twig stretching out over open air or water.',
          'Using its beak like a needle, it knots long grass blades over and under into a tight ring.',
          'The finished upside-down basket swings safely in the breeze with a secret doorway underneath!'
        ]
      },
      age6: {
        title: 'Suspended Engineering Without Glue!',
        text: 'Village weaverbirds across Zambia and Africa construct complex woven baskets by tying real hitches and looping fresh, flexible grass strips over and under. Suspending the nest from a slender branch tip makes it almost impossible for snakes or monkeys to reach!',
        fact: 'Female weaverbirds inspect the male\'s woven basket very carefully before choosing it: if the weaving is messy, the male often pulls it apart and starts fresh!',
        steps: [
          'The weaver ties a strong anchor knot onto a slender drooping twig where heavy predators cannot balance.',
          'Flexible green grass blades are threaded over and under to weave a weatherproof dome.',
          'A downward-facing entrance tube blocks rain and hides the cozy egg chamber safely inside!'
        ]
      },
      tryEmoji: '🧺',
      try4: 'Try weaving strips of colourful paper over, under, over, under with a grown-up to make a mini paper placemat just like a weaverbird!',
      try6: 'Cut 6 vertical slots in a paper sheet (grown-up job) and weave paper strips over and under to test how interlocking strips lock together without tape!',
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
      secret: 'Spiders walk on dry spoke lines so they never stick to their own web!',
      cool: 'Weight for weight, spider silk is stronger than steel and stretches without snapping!',
      sticker: { emoji: '🕷️', name: 'Silk Weaver', say: 'You spun a super-strong spider web!' },
      predict: {
        q: 'Why does a spider NOT get stuck on its own sticky web?',
        choices: [['🕸️', 'Walks on dry spokes'], ['⛸️', 'Wears tiny skates'], ['🧼', 'Uses soap bubbles']],
        answer: 0
      },
      age4: {
        title: 'Stronger Than Steel, Light as Air!',
        text: 'A garden orb spider spins TWO different kinds of silk! First it builds dry, super-strong frame spokes like a bicycle wheel. Then it adds stretchy sticky spiral circles to catch bugs. Always look with your eyes, never touch wild spiders!',
        fact: 'Morning dew drops on a spider web sparkle like a diamond necklace!',
        steps: [
          'The spider floats a silk bridge across a gap and anchors sturdy, non-sticky spoke lines.',
          'Next, it spins a stretchy spiral covered in tiny glue droplets to trap flying insects.',
          'The spider tiptoes safely on its dry spoke lines and feels tiny wiggles whenever dinner lands!'
        ]
      },
      age6: {
        title: 'Two-Silk Engineering: Frame & Trap!',
        text: 'Orb-weaver spiders produce multiple specialized proteins from silk glands. Tough dragline silk forms the dry radial spokes, while elastic flagelliform silk dotted with sticky glue forms the capture spiral. Watch wild spiders calmly from a distance!',
        fact: 'Spider silk absorbs the crash of a fast-flying insect by stretching instead of breaking, and many orb spiders eat and recycle their old web silk!',
        steps: [
          'Tough, dry dragline silk forms anchor cables and radial spokes like a suspension bridge.',
          'Elastic capture silk beaded with microscopic glue droplets winds around in a neat spiral.',
          'Walking on dry spokes with hooked claws, the spider senses vibrations through the tight strands!'
        ]
      },
      tryEmoji: '🕸️',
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
        q: 'Why do honeybees build six-sided HEXAGONS instead of round circles?',
        choices: [['🍯', 'No wasted gaps'], ['🎲', 'They like rolling'], ['❄️', 'Circles melt faster']],
        answer: 0
      },
      age4: {
        title: 'The Smartest Shape in Nature!',
        text: 'Honeybees work hard to make tiny bits of beeswax, so they never waste a drop! Round circle cups leave empty gaps between them, but six-sided HEXAGONS fit side-by-side like a snug puzzle and hold tons of golden honey!',
        fact: 'Watch honeybees calmly from a distance: bees are super busy making honey and helping flowers grow!',
        steps: [
          'Try packing round circles side by side: empty gaps appear in every corner between them!',
          'Now lock six-sided hexagons wall-to-wall: every wall is shared with zero wasted space!',
          'Bees fill the super-strong hexagon cells with golden honey and keep baby bees cozy inside!'
        ]
      },
      age6: {
        title: 'Hexagonal Geometry: Maximum Space, Minimum Wax!',
        text: 'Making beeswax takes a huge amount of honey energy. Mathematicians proved that a grid of regular 6-sided hexagons divides a flat space into equal cells with the shortest total wall length: holding maximum honey using minimum wax!',
        fact: 'Aerospace engineers build lightweight honeycomb cores inside airplane wings and satellites because the hexagon pattern spreads weight evenly in every direction!',
        steps: [
          'Circular cells waste space in the triangular gaps between every ring.',
          'Six-sided hexagons tessellate seamlessly, sharing every thin wax wall with a neighbour.',
          'The honeycomb holds maximum honey per gram of wax while forming an ultra-strong lightweight grid!'
        ]
      },
      tryEmoji: '🍯',
      try4: 'Lay round coins flat on a table touching each other: can you see the empty gaps between the circles? Hexagons have zero gaps!',
      try6: 'Trace or draw a ring of 6-sided hexagons sharing sides on paper: notice how three walls always meet neatly at each corner!',
      home: { id: 'spaghetti-tower', label: 'Try Spaghetti Tower!' }
    }
  ];

  const QUIZ = [
    {
      target: 'termites',
      choices: ['termites', 'beavers', 'honeycomb'],
      q4: 'Which Zambian builder makes tall red clay towers that work like air conditioners?',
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
      q6: 'Which birds weave upside-down baskets on slender branch tips so heavy snakes cannot reach the eggs?',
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
      hint: 'Airplane wings even copy this super-light, six-sided shape!'
    }
  ];

  const QUIZ_ROUND = 5;
  const QUIZ_REAL = ['🐾', 'Next time you go outside with a grown-up, look calmly for signs of an animal builder: a bird nest in a tree, a glistening spider web, or an anthill in the dirt!'];

  return { BUILDERS, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
