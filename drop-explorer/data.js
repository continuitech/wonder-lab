/* Follow the Drop! data (Canadian English, no em or en dashes, ages 4 and 6).
   The child is a water drop. Each lab: a guess (WL.guess, before the test), the test
   (drawn and run in index.html), notice and explain (age4 / age6), one check question
   (WL.check: check4 / check6), a sticker, and a "Your turn, for real!" card.
   Sticker ids are "drop:<id>". PLACES is the journey map: for each place, where a drop
   can really go next (go), what it says there, and about how long water stays (stay). */
(function () {
  'use strict';

  const LABS = [
    {
      id: 'sea', emoji: '🌊', name: 'Out of the Sea', colour: '#0284c7', art: ['#7dd3fc', '#0369a1'],
      sticker: { id: 'sea', emoji: '🌊', name: 'Sea Leaper' },
      home: null,
      guess4: {
        q: 'The Sun warms the salty sea, and water goes up into the air. What does the salt do?',
        choices: [['🌊', 'It stays in the sea'], ['☁️', 'It all goes up too'], ['🤏', 'Half of it goes up']], answer: 0
      },
      guess6: {
        q: 'You are a drop in the salty sea. The Sun warms you and you float up into the air. What does the salt do?',
        choices: [['🌊', 'It stays in the sea'], ['☁️', 'It all goes up with you'], ['🤏', 'Half of it goes up']], answer: 0
      },
      cue4: 'You are the drop! Tap the Sun to warm the sea.',
      cue6: 'You are the drop! Tap the Sun to warm the sea. Then test the sea and the rain for salt.',
      age4: {
        title: 'Up Goes the Water, Not the Salt',
        text: 'The Sun warmed the sea. Some water turned into vapour and floated up. You cannot see vapour, so we drew arrows to help. Salt cannot turn into vapour. It stayed behind, so rain is not salty!',
        fact: 'A drop of water you drink today could have been drunk by a dinosaur long ago. The same water goes round and round!'
      },
      age6: {
        title: 'Evaporation Leaves the Salt Behind',
        text: 'Sunshine gives water the energy to turn into a gas called water vapour. That is evaporation. You cannot see vapour, so we drew arrows to help. Only the water floats away. The salt stays in the sea, and that is why rain is fresh.',
        fact: 'A big bottle of sea water, one litre, has about 35 grams of salt in it. Most rain has hardly any. Wind helps water evaporate too.'
      },
      check4: {
        q: 'The water floated up from the sea. What did it turn into?',
        choices: [['💨', 'Vapour you cannot see'], ['🔥', 'White smoke'], ['🧂', 'Tiny bits of salt']], answer: 0,
        hint: 'We had to draw arrows to show where it was.'
      },
      check6: {
        q: 'A salty pool on a rock dries up in the hot sunshine. What is left on the rock?',
        choices: [['⚪', 'White salt'], ['🧼', 'Nothing at all'], ['🥛', 'Fresh water']], answer: 0,
        hint: 'Think about what floated away from the sea, and what could not.'
      },
      tryEmoji: '🖍️',
      try4: 'With a grown-up, find a puddle on a sunny day and draw round it with chalk. Look again in one hour. Did the puddle shrink? Where did the water go?',
      try6: 'Stir one spoon of salt into a little warm water with a grown-up. Pour a thin puddle onto a dark plate and leave it in a sunny window. Look each day. When the water is gone, what is left?'
    },
    {
      id: 'cloud', emoji: '☁️', name: 'Make a Cloud', colour: '#4f46e5', art: ['#c7d2fe', '#4f46e5'],
      sticker: { id: 'cloud', emoji: '☁️', name: 'Cloud Builder' },
      home: null,
      guess4: {
        q: 'A cloud looks soft and fluffy. What is it really made of?',
        choices: [['💧', 'Tiny drops of water'], ['🌫️', 'Smoke'], ['🧶', 'Something soft, like wool']], answer: 0
      },
      guess6: {
        q: 'High in the cold air, vapour turns back into tiny drops. What does it gather on?',
        choices: [['🔎', 'Tiny specks of dust'], ['🌞', 'Rays of sunshine'], ['🫙', 'Nothing, just empty air']], answer: 0
      },
      cue4: 'You are vapour now! Tap the wind to rise up high.',
      cue6: 'You are vapour now! Tap the wind to rise, and watch the thermometer.',
      age4: {
        title: 'Tiny Drops Join Up',
        text: 'High up, the air is cold. The vapour gathered on tiny specks of dust and made tiny drops. Lots of tiny drops make a cloud! The drops bumped and joined until they were too heavy to float. Down they came. In cool air it rained. In freezing air it snowed.',
        fact: 'Fog is a cloud that sits on the ground. If you walk in fog, you are walking in a cloud!'
      },
      age6: {
        title: 'Condensation, Then Precipitation',
        text: 'Rising air gets colder. Cold vapour turns back into liquid drops on tiny specks of dust, smoke or sea salt. That is condensation. The droplets bump and join until they are heavy enough to fall. In a freezing cloud, ice crystals grow into snowflakes. Rain and snow are both called precipitation.',
        fact: 'It takes about a million cloud droplets to make one raindrop! A lot of rain starts as snow high up, and melts on the way down.'
      },
      check4: {
        q: 'What do the tiny cloud drops do before they fall as rain?',
        choices: [['🤝', 'Join up and get heavy'], ['🎈', 'Get lighter and lighter'], ['🌵', 'Dry up']], answer: 0,
        hint: 'Remember what happened each time they bumped.'
      },
      check6: {
        q: 'Vapour turns back into tiny drops of water. What is that called?',
        choices: [['🟣', 'Condensation'], ['🟠', 'Evaporation'], ['🟢', 'Precipitation']], answer: 0,
        hint: 'One word is for water going up. One is for rain and snow coming down. Which one is left?'
      },
      tryEmoji: '🧊',
      try4: 'With a grown-up, put ice and water in a dry cup. Wait five minutes, then touch the outside. It is wet! That water came out of the air, just like a cloud.',
      try6: 'With a grown-up, put a little water in a clear bag, zip it shut and tape it to a sunny window. Look every few hours. Can you find drops up high, running down like rain? A grown-up puts the bag away after.'
    },
    {
      id: 'ground', emoji: '⛏️', name: 'Under the Ground', colour: '#b45309', art: ['#fde68a', '#92400e'],
      sticker: { id: 'ground', emoji: '⛲', name: 'Underground Explorer' },
      home: { id: 'soil-wash', label: 'Soil Wash-Away' },
      guess4: {
        q: 'The same rain falls on sand, on clay and on a road. Where will the most water soak in?',
        choices: [['🏖️', 'The sand'], ['🏺', 'The clay'], ['🛣️', 'The road']], answer: 0
      },
      guess6: {
        q: 'There is lots of water under the ground. Where is most of it?',
        choices: [['🫘', 'In tiny gaps between grains'], ['🏞️', 'In underground rivers'], ['🕳️', 'In big underground lakes']], answer: 0
      },
      cue4: 'Pour the same rain on each one. Tap the sand, the clay and the road!',
      cue6: 'Pour 10 cups of rain on each one. How many soak in, and how many run off?',
      age4: {
        title: 'Some Soaks In, Some Runs Off',
        text: 'Sand has roomy gaps, so lots of water soaked in. Clay has teeny gaps, so only a little got in. A road has almost no gaps, so the water ran off. Under the ground, you squeezed slowly from gap to gap, and then you came out again!',
        fact: 'Under the ground, water is mostly in tiny gaps, like water in a wet sponge. It is not usually a big river or a lake.'
      },
      age6: {
        title: 'Groundwater and Aquifers',
        text: 'Water that soaks in is called groundwater. It fills the tiny gaps between grains of sand and the cracks in rock. A layer that holds lots of water like that is called an aquifer. The water creeps along slowly, and comes back out at a spring, a river, the sea or a well.',
        fact: 'Water in an aquifer often moves less than one metre in a whole day. A few caves do have underground rivers, but most groundwater is in tiny gaps.'
      },
      check4: {
        q: 'Rain falls on a hard road. Where does most of it go?',
        choices: [['🏃', 'It runs off the road'], ['🔽', 'It soaks into the road'], ['🔼', 'It bounces back to the cloud']], answer: 0,
        hint: 'Think about the bucket at the end of the road. Was it full?'
      },
      check6: {
        q: 'Why does water move so slowly under the ground?',
        choices: [['🤏', 'It squeezes through tiny gaps'], ['❄️', 'It is frozen hard'], ['⛰️', 'It has to flow uphill']], answer: 0,
        hint: 'Remember how you got past the grains of sand.'
      },
      tryEmoji: '🏖️',
      try4: 'With a grown-up, pour one cup of water on sand or grass, and one cup on a path. Which water disappears first? Where does the other one go?',
      try6: 'Grown-up job: fill a clear cup with clean gravel. Pour in water until it reaches the top. How much water was hiding in the gaps? Small stones are a choking risk, so a grown-up puts them away after.'
    },
    {
      id: 'tree', emoji: '🌳', name: 'Up the Tree', colour: '#15803d', art: ['#bbf7d0', '#15803d'],
      sticker: { id: 'tree', emoji: '🍃', name: 'Tree Climber' },
      home: { id: 'walking-water', label: 'Walking Water' },
      guess4: {
        q: 'A tree drinks a lot of water with its roots. Where does most of that water go?',
        choices: [['🍃', 'Out of its leaves, into the air'], ['🪵', 'It stays in the trunk'], ['🍎', 'It goes into the fruit']], answer: 0
      },
      guess6: {
        q: 'A tree drinks with its roots. How much of that water goes back out through its leaves?',
        choices: [['🌕', 'Almost all of it'], ['🌗', 'About half of it'], ['🌘', 'Hardly any of it']], answer: 0
      },
      cue4: 'Tap the roots to drink. Then try the Sun and the wind!',
      cue6: 'Tap the roots to drink. Then test the Sun, the wind and the night. Count the puffs!',
      age4: {
        title: 'Trees Puff Out Water',
        text: 'The roots drank, and you climbed all the way up to a leaf. Then you floated out of a tiny hole in the leaf as vapour! When it was sunny and windy, the tree puffed out the most water.',
        fact: 'Lots of trees together puff out so much water that they help to make rain!'
      },
      age6: {
        title: 'Transpiration',
        text: 'Leaves have tiny holes that let water vapour out. This is called transpiration. Sunshine and wind make it faster. In the dark, most trees close their tiny holes. The tree uses only a little of the water it drinks. Almost all of it goes back to the air.',
        fact: 'One large oak tree can send up about 150,000 litres of water in a year. In the Amazon rainforest, trees help to make some of their own rain.'
      },
      check4: {
        q: 'When does the tree puff out the most water?',
        choices: [['🎏', 'When it is sunny and windy'], ['🌥️', 'When it is cloudy and still'], ['🟰', 'It is always the same']], answer: 0,
        hint: 'Think about when you saw the most puffs.'
      },
      check6: {
        q: 'A very big forest is cut down. What might happen to the rain nearby?',
        choices: [['📉', 'There may be less rain'], ['📈', 'There will be much more rain'], ['🧂', 'The rain will turn salty']], answer: 0,
        hint: 'Think about what the trees were sending up to the cloud.'
      },
      tryEmoji: '🌿',
      try4: 'Grown-up job: tie a clear bag round a leafy twig in the sun. Look after lunch. Can you see the drops the leaves gave out? A grown-up takes the bag away after.',
      try6: 'Grown-up job: tie one clear bag round a leafy twig in the sun, and one round a twig in the shade. Look after three hours. Which bag has more water? A grown-up takes the bags away after.'
    },
    {
      id: 'ice', emoji: '🏔️', name: 'Glacier Sleep', colour: '#0e7490', art: ['#e0f2fe', '#0891b2'],
      sticker: { id: 'ice', emoji: '🏔️', name: 'Glacier Rider' },
      home: { id: 'ice-melt', label: 'Ice Melt Race' },
      guess4: {
        q: 'On a high, cold mountain, new snow falls on old snow, year after year. What happens to the snow at the bottom?',
        choices: [['🧊', 'It gets squashed into ice'], ['🌨️', 'It stays soft and fluffy'], ['🌱', 'It turns into soil']], answer: 0
      },
      guess6: {
        q: 'A glacier is a giant, heavy river of ice on a mountain. How does it move?',
        choices: [['🐌', 'Very slowly downhill'], ['🗿', 'It never moves at all'], ['🐎', 'Fast, like a river of water']], answer: 0
      },
      cue4: 'You are a snowflake! Tap the cloud to pile more snow on top.',
      cue6: 'You are a snowflake! Tap the cloud to pile up the years of snow.',
      age4: {
        title: 'Snow Squashed into Ice',
        text: 'Snow piled up on top of you and squashed you into hard, blue ice. That is a glacier! It slid down the mountain very, very slowly. When it got warm, the ice melted and ran into the river.',
        fact: 'Water can sleep in ice for a very long time. Some ice is thousands of years old!'
      },
      age6: {
        title: 'Glaciers Store Water',
        text: 'Each year of new snow pressed down on the old snow until it turned into solid ice. A glacier flows slowly downhill because it is so heavy. The oldest ice is at the bottom. Where it is warm enough, the ice melts and feeds rivers.',
        fact: 'More than half of all the fresh water on Earth is frozen in ice. In Antarctica, scientists drilled up ice that is more than one million years old!'
      },
      check4: {
        q: 'The glacier got warm. Where did the melted water go?',
        choices: [['🏞️', 'Down into the river'], ['⛰️', 'Up to the mountain top'], ['🚫', 'It was gone for ever']], answer: 0,
        hint: 'Think about where the little drop slid to at the end.'
      },
      check6: {
        q: 'Scientists drill deep down into a thick sheet of ice. Where is the oldest ice?',
        choices: [['⬇️', 'Near the bottom'], ['⬆️', 'At the very top'], ['🟰', 'It is all the same age']], answer: 0,
        hint: 'Which snow fell first: the snow underneath, or the snow on top?'
      },
      tryEmoji: '🍽️',
      try4: 'With a grown-up, put an ice cube on a plate in a warm, sunny spot. Watch the little river of melted water. Which way does it run?',
      try6: 'With a grown-up, fill a cup with snow, or with crushed ice. Press it down hard with a spoon and fill it up again. How many times can you do it? You are making a tiny glacier! Stop when your hands feel cold.'
    },
    {
      id: 'journey', emoji: '🗺️', name: 'The Big Journey', colour: '#be185d', art: ['#fbcfe8', '#be185d'],
      sticker: { id: 'journey', emoji: '🗺️', name: 'World Traveller' },
      home: null,
      guess4: {
        q: 'A water drop goes on a trip round the world. Does it always go the same way?',
        choices: [['🔀', 'No, there are lots of ways'], ['🔁', 'Yes, always the same way'], ['🛑', 'It goes one time, then it stops']], answer: 0
      },
      guess6: {
        q: 'Water goes round and round between the sea, the sky and the land. Does every drop take the same way round?',
        choices: [['🔀', 'No, there are lots of ways'], ['🔁', 'Yes, always the same circle'], ['🛑', 'Each drop goes round one time, then it stops']], answer: 0
      },
      cue4: 'You are in the sea. Where will you go next? Tap a glowing place on the map!',
      cue6: 'You are in the sea. Where will you go next? Tap a glowing place on the map, and see how long water stays there!',
      age4: {
        title: 'So Many Ways to Go!',
        text: 'Every trip was different! A drop can rain on the sea, sleep in the ice, hide under the ground, climb a tree or visit an elephant. But water is never used up. Sooner or later it goes back to the air, the land or the sea, and off it goes again.',
        fact: 'The water in your cup has been on trips like these. Some of it could have been inside a dinosaur!'
      },
      age6: {
        title: 'Not One Circle, but Many Paths',
        text: 'The water cycle is not one neat circle. Water can take many paths, and it stays longer in some places than in others. It is in the air for only about 9 days, and in a river for weeks or months. In the ocean it is about 3,000 years, and in a giant ice sheet it can be many thousands of years.',
        fact: 'Those times are averages. One drop may leave tomorrow, and the drop next to it may stay for ages! Mosi-oa-Tunya means The Smoke That Thunders, and its river, the Zambezi, flows to the Indian Ocean.'
      },
      check4: {
        q: 'An elephant drinks the drop. What happens to the drop after that?',
        choices: [['🌍', 'It goes back to the air or the ground'], ['🚫', 'It is gone for ever'], ['🐘', 'It stays in the elephant for ever']], answer: 0,
        hint: 'Water is never used up. It always gets out again!'
      },
      check6: {
        q: 'In which of these places does a drop usually stay the longest?',
        choices: [['🧊', 'A giant ice sheet'], ['🏞️', 'A river'], ['💨', 'The air']], answer: 0,
        hint: 'The air is about 9 days. Which place is water frozen in?'
      },
      tryEmoji: '🚰',
      try4: 'Next time you drink some water, tell a grown-up a story: where has this water been? A cloud? A river? A tree? An elephant?',
      try6: 'With a grown-up, find out where your tap water comes from: a river, a lake or a well? Then draw a map of its trip, from a cloud to your cup, and where it goes next.'
    }
  ];

  /* The journey map. go: [place, what the button says, how the drop travels, what Sparky says]. */
  const PLACES = {
    sea: { name: 'the sea', label: 'Sea', emoji: '🌊', hello: 'Splash! You are in the sea.', stay: 'about 3,000 years',
      go: [['cloud', 'Float up to the sky', 'vapour', 'The Sun warms you. Up you float as vapour, and you gather in a cloud!'],
        ['deep', 'Sink into the deep sea', 'sink', 'Down, down, down. Cold, salty water sinks to the deep, dark sea.']] },
    deep: { name: 'the deep sea', label: 'Deep sea', emoji: '🐙', hello: 'Hello, octopus! It is dark down here.', stay: 'up to about 1,000 years',
      go: [['sea', 'Drift back to the top', 'flow', 'Slowly, slowly, you drift back up to the top of the sea.'],
        ['cloud', 'Rise by a warm shore, then float up', 'vapour', 'You rise up by a warm shore. The Sun warms you, and off you float to the sky!']] },
    cloud: { name: 'the cloud', label: 'Cloud', emoji: '☁️', hello: 'You are in a cloud, with lots of other tiny drops.', stay: 'about 9 days',
      go: [['snow', 'Snow on the mountain', 'snow', 'Brr! You turn into a snowflake and float down to the mountain.'],
        ['soil', 'Rain on the ground', 'rain', 'Plip, plop! You fall as rain and land on the ground.'],
        ['sea', 'Rain on the sea', 'rain', 'Most rain falls right back on the sea. Splash!']] },
    snow: { name: 'the snowy mountain', label: 'Snow', emoji: '❄️', hello: 'You are sitting on a snowy mountain.', stay: 'about 2 to 6 months',
      go: [['glacier', 'Get squashed into ice', 'ice', 'More snow piles on top. Squash! You are part of a glacier.'],
        ['stream', 'Melt into a stream', 'flow', 'Spring is here! You melt and tumble into an icy stream.'],
        ['cloud', 'Float off in the dry wind', 'vapour', 'A dry wind turns you from snow straight into vapour. Up you go!']] },
    glacier: { name: 'the glacier', label: 'Glacier', emoji: '🧊', hello: 'You are ice in a glacier, sliding very, very slowly.', stay: 'about 20 to 100 years, or many thousands in a giant ice sheet',
      go: [['stream', 'Melt into a stream', 'flow', 'The ice melts at the edge. Off you run, down the icy stream!'],
        ['under', 'Trickle under the ground', 'soak', 'You melt, and trickle down into cracks under the ground.']] },
    stream: { name: 'the icy stream', label: 'Icy stream', emoji: '🏔️', hello: 'Brr! You are racing down an icy stream.', stay: 'weeks to months',
      go: [['sea', 'Run all the way to the sea', 'flow', 'Down, down, down the hills, all the way to the sea!'],
        ['town', 'Go in a pipe to the town', 'flow', 'You go into a pipe. You get cleaned, and you come out of a tap!'],
        ['cloud', 'Float up in the sunshine', 'vapour', 'The Sun warms the stream. Up you float as vapour!']] },
    soil: { name: 'the wet ground', label: 'Ground', emoji: '🌱', hello: 'You landed in a puddle on the ground.', stay: 'about 1 to 2 months',
      go: [['under', 'Soak down deep', 'soak', 'You squeeze down between the grains. It is slow and dark.'],
        ['tree', 'Get sipped up by a tree', 'soak', 'Slurp! A root sips you up, and you climb to a leaf.'],
        ['river', 'Run off into the river', 'flow', 'You run over the top of the ground, and slide into the big river.']] },
    under: { name: 'under the ground', label: 'Underground', emoji: '⛏️', hello: 'You are in a tiny gap between grains of sand.', stay: 'weeks to thousands of years',
      go: [['spring', 'Bubble out at a spring', 'soak', 'Bubble, bubble! You pop out of the ground at a spring.'],
        ['town', 'Get pumped up a well', 'flow', 'A pump pulls you up a well. Out of the town tap you come!'],
        ['sea', 'Seep out into the sea', 'soak', 'You creep along for ages, and seep out under the sea.']] },
    spring: { name: 'the spring', label: 'Spring', emoji: '⛲', hello: 'Pop! You are back in the sunshine at a spring.', stay: '',
      go: [['river', 'Trickle to the big river', 'flow', 'You trickle down the hill and join the big Zambezi River.'],
        ['animal', 'Get slurped by an elephant', 'flow', 'Sluuurp! Up the trunk you go!']] },
    river: { name: 'the Zambezi River', label: 'Big river', emoji: '🏞️', hello: 'You are floating down the big Zambezi River.', stay: 'weeks to months',
      go: [['falls', 'Go over the waterfall', 'flow', 'Hold on tight. Here comes the edge. Wheee!'],
        ['animal', 'Get slurped by an elephant', 'flow', 'Sluuurp! Up the trunk you go!'],
        ['cloud', 'Float up in the sunshine', 'vapour', 'The Sun warms the river. Up you float as vapour!']] },
    falls: { name: 'the great waterfall, Mosi-oa-Tunya', label: 'Mosi-oa-Tunya', emoji: '💦', hello: 'Boom! This is Mosi-oa-Tunya, a giant waterfall!', stay: 'just a few seconds',
      go: [['sea', 'Ride the river to the sea', 'flow', 'The Zambezi carries you far, far away, to the Indian Ocean.'],
        ['tree', 'Land on the forest as spray', 'rain', 'You fly up in the spray, and land on the rainforest by the falls.'],
        ['cloud', 'Float up from the mist', 'vapour', 'The mist dries in the Sun. Up you float as vapour!']] },
    tree: { name: 'the forest', label: 'Forest', emoji: '🌳', hello: 'You are in a green, leafy tree.', stay: 'hours to days',
      go: [['cloud', 'Puff out of a leaf', 'vapour', 'Puff! You float out of a tiny hole in a leaf, up to the sky.'],
        ['animal', 'Get munched by an elephant', 'flow', 'Munch, munch! An elephant eats your juicy leaf.']] },
    animal: { name: 'the elephant', label: 'Elephant', emoji: '🐘', hello: 'You are inside an elephant. It is warm in here!', stay: 'a few days',
      go: [['cloud', 'Get breathed out', 'vapour', 'Hahhh! You go out in a big warm breath, and up into the sky.'],
        ['soil', 'Come out in a wee', 'rain', 'Psssss! You come out in a big elephant wee. Hee hee!'],
        ['river', 'Get squirted in the river', 'rain', 'Whoosh! The elephant squirts you back into the river.']] },
    town: { name: 'the town tap', label: 'Town', emoji: '🚰', hello: 'Drip, drop! You came out of a tap in town.', stay: '',
      go: [['sea', 'Down the drain, get cleaned', 'flow', 'Down the drain you go. You get cleaned, and you flow out to the sea.'],
        ['soil', 'Water the garden', 'rain', 'Sprinkle, sprinkle! You water the garden.'],
        ['cloud', 'Dry off the washing', 'vapour', 'You were in a wet sock on the line. The Sun dries it, and up you float!']] }
  };

  window.DROP_DATA = {
    LABS, PLACES,
    MIN_HOPS: 4, TRIPS4: 2, TRIPS6: 3,
    greet4: 'Hello! Today you are a water drop! Float out of the sea, make a cloud, go under the ground, climb a tree and sleep in ice. Then go on the Big Journey!',
    greet6: 'Hello! Today you are a water drop! Leave the salt behind, build a cloud, squeeze through the ground, climb a tree, ride a glacier, and then plan your own Big Journey round the world!',
    grown: [
      'Water safety: a grown-up stays right beside a child with any water, hot or cold, even a cup or a puddle. Never play in or near storm drains, rivers, ponds or ice.',
      'Plastic bags are a suffocation risk. A grown-up ties them on, and takes them away afterwards. Pick a plant you know is not poisonous.',
      'Gravel and small stones are a choking risk. A grown-up fills the cup and puts them away.',
      'Every lab asks for a guess first, then the child runs every test. The sticker comes after the explanation and one check question, never from one tap.',
      'The journey map squeezes places from all over the world into one picture. In real life the glacier and the Zambezi River are far apart, so on the map the glacier feeds its own icy stream.',
      'Stay times are rough averages, and scientists give different numbers. For rivers, sources range from about two weeks to six months. A small mountain glacier keeps water for about 20 to 100 years, and the great ice sheets for many thousands.',
      'The soaking test (cups in and cups off) shows a typical order, not a measurement. Real soil depends on how wet, packed and sloped it is. Wet sand can hold no more, and cracked, dry clay can swallow a lot.',
      'Water is not made or used up in these journeys. Plants do split a little water to make sugar, and living things make a little water again, so the amount stays close to steady.'
    ]
  };
})();
