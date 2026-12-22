/* Plant Magic! data (window.PLANT_DATA).
   Ages 4 and 6, Canadian English, zero em/en dashes.
   5 plant labs (seeds, roots, leaves, pollinators, compost) + 5-question Plant Detective quiz. */
window.PLANT_DATA = (function () {
  'use strict';

  const PLANTS = [
    {
      id: 'seeds',
      name: 'Waking Seeds',
      short: 'Seeds',
      emoji: '🌱',
      colour: '#16a34a',
      pinX: 112,
      pinY: 82,
      job: 'A seed holds a sleeping baby plant and its starter lunch!',
      where: 'Inside apples, beans, sunflowers, and pinecones',
      secret: 'Water and warmth wake the seed: root grows down, shoot grows up!',
      cool: 'In most seeds, the root pokes out first so the baby plant can drink and hold on.',
      sticker: { emoji: '🌱', name: 'Seed Waker', say: 'You woke up a sleeping seed!' },
      predict: {
        q: 'When a wet seed wakes up in warm soil, which part pokes out first?',
        choices: [['🌱', 'Root down first'], ['🌿', 'Green leaf up first'], ['🌸', 'Little flower first']],
        answer: 0
      },
      age4: {
        title: 'Root Down, Shoot Up!',
        text: 'Inside every seed is a tiny sleeping baby plant! Add water and warmth, and it wakes up. First a little root pokes down to drink, then a green shoot stretches up to find the Sun!',
        fact: 'Even if you plant a seed upside down, its root still curls down into the dirt and its shoot curls up toward the sky!',
        steps: [
          'A dry seed sleeps quietly in the soil with a tiny snack packed inside.',
          'Water soaks in and warmth wakes the seed: a root pushes down first to drink!',
          'Next, a green stem and baby leaves push up toward the warm sunshine!'
        ]
      },
      age6: {
        title: 'Germination: Waking a Seed!',
        text: 'A seed packs a tiny embryo plant and stored food inside a tough coat. Water and warmth trigger germination: the coat softens, the primary root grows downward by gravity to absorb water, and the shoot rises toward sunlight.',
        fact: 'Some tough seeds can sleep safely for years until rain and warm soil tell them it is time to sprout.',
        steps: [
          'Inside the seed coat sits a sleeping embryo plant with stored food for its first days.',
          'Moisture and warmth start germination: the primary root breaks out downward to anchor and drink.',
          'Once anchored, the shoot climbs upward and unfolds its first green leaves to catch sunlight!'
        ]
      },
      tryEmoji: '🫘',
      check4: { q: 'Which way did the green shoot grow?', choices: [['⬆️', 'Up'], ['⬇️', 'Down'], ['➡️', 'Sideways']], answer: 0, hint: 'Find the green shoot in the picture. Is it above the seed or below it?' },
      check6: { q: 'What woke up the sleeping seed?', choices: [['💧', 'Water and warmth'], ['🌙', 'A dark night'], ['💨', 'A strong wind']], answer: 0, hint: 'What did you add just before the root came out?' },
      try4: 'Look at a dry bean or apple seed with a grown-up. Can you spot the smooth coat that keeps the baby plant safe? Seeds are for looking, not for your mouth.',
      try6: 'Soak a dried bean in water overnight with a grown-up, then gently peek inside the softened coat to spot the tiny baby plant! Do not eat the bean.',
      home: { id: 'bean-jar', label: 'Try Bean in a Jar!' }
    },
    {
      id: 'roots',
      name: 'Drinking Trees',
      short: 'Roots',
      emoji: '🌳',
      colour: '#0d9488',
      pinX: 268,
      pinY: 82,
      job: 'Roots drink soil water and send it up tiny trunk tubes!',
      where: 'Giant Zambian baobabs, tall Canadian maples, and garden flowers',
      secret: 'Tiny straw-like xylem tubes pull water all the way to the top leaves!',
      cool: 'A giant Zambian baobab tree stores thousands of litres of water inside its thick trunk!',
      sticker: { emoji: '🌳', name: 'Tree Drinker', say: 'You discovered how tall trees drink!' },
      predict: {
        q: 'How does water travel from the soil all the way to the top of a tall tree?',
        choices: [['🥤', 'Tiny trunk straws'], ['🌧️', 'Only rain on leaves'], ['🧽', 'Soaks up like sponge']],
        answer: 0
      },
      age4: {
        title: 'Trees Drink Through Tiny Straws!',
        text: 'Roots reach deep into the soil to drink water and hold the tree steady in the wind. Inside the trunk are thousands of tiny straws that pull water all the way up to every thirsty leaf!',
        fact: 'In Zambia, giant baobab trees drink up rain and store huge amounts of water right inside their wide trunks for the dry season!',
        steps: [
          'Spreading roots underground soak up water and anchor the tree tightly.',
          'Water climbs up thousands of tiny straw-like tubes hidden inside the tree trunk.',
          'Water reaches the highest leaves, keeping Zambian baobabs and Canadian maples green and strong!'
        ]
      },
      age6: {
        title: 'Xylem Tubes: Nature\'s Tallest Straws!',
        text: 'Root hairs absorb soil water and minerals, pushing them into bundles of microscopic tubes called xylem. As water evaporates from tiny pores in the leaves, it pulls a continuous chain of water right up the trunk!',
        fact: 'Zambian baobab trunks can store thousands of litres of water for dry months, while Canadian maple trees draw sweet watery sap upward each spring!',
        steps: [
          'Fine root hairs soak up groundwater and anchor the tree against strong storms.',
          'Water molecules stick together and climb upward through microscopic xylem tubes in the trunk.',
          'Water evaporating from sunlit leaves creates a gentle pull that keeps water flowing to the treetop!'
        ]
      },
      tryEmoji: '🥬',
      check4: { q: 'Which part of the tree drinks water from the ground?', choices: [['⬇️', 'The roots'], ['🍃', 'The leaves'], ['🌸', 'The flowers']], answer: 0, hint: 'Which part is down in the soil?' },
      check6: { q: 'What does the baobab do with lots of water?', choices: [['🛢️', 'Stores it in its trunk'], ['🌧️', 'Drips it like rain'], ['🟤', 'Pours it back into the soil']], answer: 0, hint: 'The baobab is very, very wide. What could all that room be for?' },
      try4: 'Look closely at a leaf or piece of celery with a grown-up. Can you trace the little veins that carry water?',
      try6: 'Place a stalk of celery in a cup of water with food colouring with a grown-up and check after a few hours to see the dyed xylem tubes!',
      home: { id: 'walking-water', label: 'Try Walking Water!' }
    },
    {
      id: 'leaves',
      name: 'Hungry Green Leaves',
      short: 'Leaves',
      emoji: '🍃',
      colour: '#65a30d',
      pinX: 190,
      pinY: 152,
      job: 'Green leaves use sunlight to cook food and make fresh air!',
      where: 'Every green leaf on trees, grass, ferns, and garden plants',
      secret: 'Sunlight + water + air make sweet sugar food and oxygen!',
      cool: 'Photosynthesis makes the oxygen gas that people and animals breathe!',
      sticker: { emoji: '🍃', name: 'Sun Chef', say: 'You cooked with sunlight like a leaf!' },
      predict: {
        q: 'How do green plants get the food they need to grow big?',
        choices: [['☀️', 'Cook it with sunlight'], ['🪴', 'Drink food from soil'], ['🌧️', 'From rain on leaves']],
        answer: 0
      },
      age4: {
        title: 'Leaves Are Tiny Sun Kitchens!',
        text: 'Plants do not have mouths! Instead, their green leaves catch warm sunlight, mix it with water from the roots and air around them, and cook their own sweet food while giving us fresh air to breathe!',
        fact: 'Green leaves are green because of a special sun-catching helper inside them called chlorophyll!',
        steps: [
          'A leaf sits in the shade: without sunlight, its tiny food kitchen stays asleep.',
          'Bright sunshine hits the green leaf and mixes with water from the roots and air.',
          'The leaf cooks sweet plant food to grow and puffs out fresh oxygen for us to breathe!'
        ]
      },
      age6: {
        title: 'Photosynthesis: Sunlight Into Food!',
        text: 'Inside green leaves, a pigment called chlorophyll captures energy from sunlight. The leaf uses that energy to turn water and carbon dioxide from the air into sugar for growth, and it gives off oxygen into the air!',
        fact: 'The word photosynthesis comes from Greek words meaning "putting together with light"!',
        steps: [
          'Without light, chlorophyll cannot power the leaf kitchen.',
          'Sunlight powers chlorophyll to combine water from the roots with carbon dioxide taken in through tiny leaf pores.',
          'The leaf makes sugar to grow new branches and gives off fresh oxygen for animals and people!'
        ]
      },
      tryEmoji: '☀️',
      check4: { q: 'What did the leaf do in the shade?', choices: [['😴', 'It rested and waited'], ['🍬', 'It made lots of food'], ['🌸', 'It grew a flower']], answer: 0, hint: 'The leaf kitchen needs sunlight. Was there sunlight in the shade?' },
      check6: { q: 'The leaf made plant food. What else did it give off?', choices: [['💨', 'Oxygen'], ['🌫️', 'Smoke'], ['🧂', 'Salt']], answer: 0, hint: 'Turn on the sunlight again and look for the blue circle.' },
      try4: 'Take a deep breath near a leafy tree or houseplant! Thank the green leaves for helping make fresh air.',
      try6: 'Notice how houseplants lean their leaves toward a sunny window: plants turn their solar panels to catch the brightest light!',
      home: null
    },
    {
      id: 'pollinators',
      name: 'Busy Pollinators',
      short: 'Pollinators',
      emoji: '🐝',
      colour: '#d97706',
      pinX: 112,
      pinY: 222,
      job: 'Bees, butterflies, and sunbirds carry pollen so fruit can grow!',
      where: 'Bright flower gardens, orchards, and wild meadows',
      secret: 'Yellow pollen sticks to fuzzy visitors and rides to the next flower!',
      cool: 'Without pollinators, we would have far fewer apples, mangoes, berries, and pumpkins!',
      sticker: { emoji: '🐝', name: 'Pollen Helper', say: 'You helped flowers make fruit and seeds!' },
      predict: {
        q: 'Why do flowers grow bright petals and sweet nectar for bees and birds?',
        choices: [['🌼', 'Share pollen dust'], ['🌧️', 'Catch extra rainwater'], ['☀️', 'Stay warm in sun']],
        answer: 0
      },
      age4: {
        title: 'Pollen Delivery Helpers!',
        text: 'Flowers make bright petals and sweet nectar juice to invite bees, butterflies, and tiny birds! As they drink, yellow pollen dust sticks to them and rubs off on the next flower so yummy fruit and new seeds can grow!',
        fact: 'Watch bees from a few big steps away. Never touch a bee, and never go near a beehive!',
        steps: [
          'A bright flower opens wide with sweet nectar inside and yellow pollen dust on top.',
          'A fuzzy bee sips nectar and accidentally dusts its legs with golden pollen.',
          'When the bee visits the next flower, pollen rubs off and the flower grows into juicy fruit!'
        ]
      },
      age6: {
        title: 'Pollination: How Flowers Make Fruit!',
        text: 'Flowering plants rely on pollinators like bees, butterflies, sunbirds, and hummingbirds to carry pollen grains from one blossom to another. Once pollinated, the flower can develop seeds wrapped in fruit!',
        fact: 'About three quarters of the world\'s main food crops get help from animal pollinators! Watch bees and wasps from a distance, and never go near a hive or nest.',
        steps: [
          'Bright colours and sweet scents signal a nectar snack to passing bees and birds.',
          'Pollen clings to the visitor\'s fuzzy body while it drinks deep inside the blossom.',
          'Pollen transfers to the next matching flower, fertilizing it so fruit and seeds can form!'
        ]
      },
      tryEmoji: '🌼',
      check4: { q: 'What did the bee carry to Flower 2?', choices: [['🟡', 'Yellow pollen'], ['💧', 'A drop of rain'], ['🍃', 'A green leaf']], answer: 0, hint: 'Look for the tiny dot that stuck to the bee.' },
      check6: { q: 'Pollen reached Flower 2. What happened next?', choices: [['🍎', 'A fruit began to grow'], ['🌙', 'The flower closed up'], ['🍂', 'The petals fell off']], answer: 0, hint: 'Look beside Flower 2. What is new?' },
      try4: 'Next time you see flowers outside, stand quietly a few big steps away with a grown-up. Count how many bees or butterflies visit in one minute!',
      try6: 'With a grown-up, look closely at two different flowers that have no bees on them. Can you spot the powdery yellow anthers where pollen waits? Look, but never pick or taste.',
      home: { id: 'bug-hunt', label: 'Try Bug Hunt!' }
    },
    {
      id: 'compost',
      name: 'Worms & Living Soil',
      short: 'Soil',
      emoji: '🪱',
      colour: '#92400e',
      pinX: 268,
      pinY: 222,
      job: 'Worms and tiny helpers turn dead leaves into rich plant soil!',
      where: 'Under fallen leaves, compost bins, and garden beds',
      secret: 'Worm tunnels let rain and air soak in while compost feeds new roots!',
      cool: 'One handful of healthy garden soil holds more living microbes than people on Earth!',
      sticker: { emoji: '🪱', name: 'Soil Friend', say: 'You discovered how worms build living soil!' },
      predict: {
        q: 'What happens to dead leaves that fall on the forest floor every year?',
        choices: [['🪱', 'Recycled into soil'], ['🍂', 'They just dry up'], ['🪨', 'Stay rubbish forever']],
        answer: 0
      },
      age4: {
        title: 'Nature\'s Underground Recyclers!',
        text: 'Fallen leaves do not pile up forever! Hungry earthworms, roly-polies, and tiny soil helpers nibble dead leaves and turn them into dark, rich soil. Worm tunnels also let rain soak right down to thirsty roots!',
        fact: 'Earthworms do not have eyes or teeth, yet they help build the healthy dirt that grows our food!',
        steps: [
          'Dry brown leaves fall onto the ground and cover the soil like a blanket.',
          'Earthworms wiggle up, pull leaf bits underground, and dig airy rain tunnels.',
          'Worms and soil helpers recycle the leaves into rich dark compost that feeds brand new sprouts!'
        ]
      },
      age6: {
        title: 'Decomposers & Living Soil!',
        text: 'Earthworms, beetles, fungi, and microscopic bacteria are decomposers. They break down dead leaves into nutrient-rich humus (compost), while worm burrows loosen packed dirt so water and oxygen reach plant roots!',
        fact: 'Healthy soil with roots and compost holds onto rain like a sponge instead of washing away in a big storm!',
        steps: [
          'Fallen leaves and twigs lock away nutrients on top of packed ground.',
          'Earthworms aerate the earth with tunnels while decomposers break leaf litter into tiny pieces.',
          'Rich compost returns minerals to the soil, helping new seedlings grow lush and strong!'
        ]
      },
      tryEmoji: '🍂',
      check4: { q: 'What did the worms dig in the soil?', choices: [['🕳️', 'Tunnels'], ['💧', 'A pond'], ['⛰️', 'A hill']], answer: 0, hint: 'Look under the ground. What did the worms leave behind them?' },
      check6: { q: 'How do worm tunnels help plants?', choices: [['🌧️', 'Rain and air reach the roots'], ['🧱', 'They make the soil hard'], ['🌰', 'They hide the seeds']], answer: 0, hint: 'Roots need to drink and breathe. How could that happen deep in the soil?' },
      try4: 'After a rain, look on a garden path with a grown-up to see if any wiggly earthworms came up for a peek. Be gentle and wash hands after touching dirt!',
      try6: 'Ask a grown-up to lift a damp fallen leaf with a stick. Look for pill bugs or worms at work, then put the leaf back gently and wash your hands!',
      home: { id: 'soil-wash', label: 'Try Soil Wash-Away!' }
    }
  ];

  const QUIZ = [
    {
      target: 'seeds',
      choices: ['seeds', 'leaves', 'compost'],
      q4: 'Which one wakes up with water and sends a tiny root down first?',
      q6: 'Which one has a tough coat that protects an embryo plant until moisture and warmth start germination?',
      hint: 'It sleeps inside an apple or bean pod until water arrives!'
    },
    {
      target: 'roots',
      choices: ['roots', 'pollinators', 'seeds'],
      q4: 'Which plant part drinks water from the ground and sends it up tiny straws?',
      q6: 'Which system absorbs groundwater and pulls it up microscopic xylem tubes to tall treetops like baobabs and maples?',
      hint: 'They reach underground to hold the tree steady and drink!'
    },
    {
      target: 'leaves',
      choices: ['leaves', 'roots', 'compost'],
      q4: 'Which green plant part uses bright sunshine to cook food and make fresh air?',
      q6: 'Where does chlorophyll power photosynthesis, turning sunlight, water, and carbon dioxide into sugar and oxygen?',
      hint: 'Think of green solar kitchens growing on every branch!'
    },
    {
      target: 'pollinators',
      choices: ['pollinators', 'seeds', 'leaves'],
      q4: 'Who carries yellow dust from flower to flower so juicy fruit can grow?',
      q6: 'Which helpful animals transfer pollen between blossoms while sipping sweet nectar?',
      hint: 'Think of fuzzy bees, butterflies, and sunbirds!'
    },
    {
      target: 'compost',
      choices: ['compost', 'pollinators', 'roots'],
      q4: 'Who digs rain tunnels and recycles dead leaves into rich dark dirt?',
      q6: 'Which decomposers aerate the ground and break down fallen leaves into nutrient-rich humus?',
      hint: 'They wiggle underground and love munching damp leaves!'
    }
  ];

  const QUIZ_ROUND = 5;
  const QUIZ_REAL = ['🌱', 'Step outside or look out a window with a grown-up! Can you spot three parts of a plant: roots or trunk, green leaves, and a flower or seed?'];

  return { PLANTS, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
