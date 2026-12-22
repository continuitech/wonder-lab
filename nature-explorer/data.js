/* Nature's Teams! data (Natural Phenomena & Collective Behaviour).
   Canadian English, zero em/en dashes, age 4 and age 6, Scientist Loop. */
(function () {
  'use strict';

  const PHENOMENA = [
    {
      id: 'vflight', emoji: '🦢', name: 'Birds in a V', short: 'V-Flight', colour: '#0284c7',
      pinX: 96, pinY: 56,
      power: 'Free lift from wingtip upwash',
      boss: 'They take turns leading!',
      signal: 'Watching wingbeats + feeling rising air',
      cool: 'Ibises even time their flaps to catch the rising air!',
      sticker: { id: 'vflight', emoji: '🦢', name: 'Sky Flock Pilot' },
      home: { id: 'paper-planes', label: 'Test Gliding Wings with Paper Planes!' },
      predict: { q: 'Why do big birds like geese fly in a V shape on long trips?', choices: [['💨', 'Save energy riding air'], ['👀', 'Follow one boss bird'], ['🦅', 'Look bigger to predators']], answer: 0 },
      try4: 'Spread your arms like big goose wings and walk behind someone in a V shape! Then trade places so someone else gets to be the front leader.',
      try6: 'Watch the sky on a clear day or try walking into a breeze: notice how walking behind a tall grown-up blocks the wind, then swap leaders just like migrating geese!',
      tryEmoji: '🦢',
      check4: { q: 'What happens when the front goose gets tired?', choices: [['🔄', 'Another goose leads'], ['🛑', 'They all stop flying'], ['🐌', 'They all fly slowly']], answer: 0, hint: 'Who was at the front after you switched?' },
      check6: { q: 'Which goose works the hardest?', choices: [['🥇', 'The one in front'], ['🔚', 'The one at the back'], ['🤝', 'They all work the same']], answer: 0, hint: 'The other geese ride on rising air. Who has no goose ahead?' },
      age4: {
        title: 'Surfing Invisible Wing Wind!',
        text: 'When a big bird flaps down, swirling air curls up off its wingtips like a tiny invisible ramp! The bird flying just behind rides that rising air so flapping feels much easier. When the front bird gets tired, they trade places!',
        fact: 'Scientists think a V shape also helps every bird see ahead, so nobody bumps wings!',
        steps: [
          'Step 1: The front bird flaps down and pushes swirling air upward off both wingtips.',
          'Step 2: Birds flying slightly behind and to the side surf that rising upwash to save energy!',
          'Step 3: When the front leader gets tired, it glides back to rest and a fresh bird takes the lead!'
        ]
      },
      age6: {
        title: 'Riding the Air and Taking Turns',
        text: 'As a large bird flaps downward, air curling off its wingtips creates rising vortices called upwash. A bird flying just behind and slightly outboard catches that rising air for free lift. Scientists tracking northern bald ibises even found they time their wingbeats to match the upwash wave!',
        fact: 'Because the front bird gets no upwash lift, it works the hardest. Flockmates regularly rotate leaders so the whole flock can migrate thousands of kilometres together.',
        steps: [
          'Step 1: Downward wingbeats create swirling upwash lift curling off each wingtip.',
          'Step 2: Trailing birds position themselves slightly to the side to ride the rising air.',
          'Step 3: Leaders rotate so no single bird carries the hardest workload for the whole migration!'
        ]
      }
    },
    {
      id: 'fish', emoji: '🐟', name: 'Fish Schools', short: 'Fish School', colour: '#0891b2',
      pinX: 96, pinY: 238,
      power: 'Instant turns confuse big predators',
      boss: 'No boss! Every fish copies neighbours',
      signal: 'Eyes + vibration-sensing lateral line',
      cool: 'Thousands of sardines can turn in less than a blink!',
      sticker: { id: 'fish', emoji: '🐟', name: 'School Swimmer' },
      home: { id: 'reaction-ruler', label: 'Test Your Fast Reflexes at Home!' },
      predict: { q: 'A huge school of fish turns all at once! Who guides the turn?', choices: [['🐟', 'Copy close neighbours'], ['🐠', 'Follow biggest fish ahead'], ['📣', 'Hear one loud signal']], answer: 0 },
      try4: 'Play Mirror Fish with a friend or grown-up! Face each other and sway left and right at the exact same time, without saying a word.',
      try6: 'Try a 3-person Mirror School: stand in a small group, silently match whoever moves first, and notice how fast a turn ripples from one side to the other!',
      tryEmoji: '🐟',
      check4: { q: 'What did the fish do when the shark came?', choices: [['↩️', 'They turned together'], ['🛑', 'They stopped still'], ['🫧', 'They swam up for air']], answer: 0, hint: 'Think of the shiny wave that went across the school.' },
      check6: { q: 'Which fish turned first?', choices: [['📍', 'The ones near the shark'], ['👑', 'The biggest ones'], ['🔚', 'The ones far away']], answer: 0, hint: 'Who would notice the shark before the others?' },
      age4: {
        title: 'Turning Together Without a Boss!',
        text: 'Thousands of silvery fish swim and turn together like one giant shimmering cloud, with no boss fish at all! Each little fish watches its closest neighbours and feels tiny water ripples along its sides.',
        fact: 'When a hungry shark swoops in, seeing hundreds of flashing fish dart at once makes it super hard to catch just one!',
        steps: [
          'Step 1: Each fish follows simple rules: stay close, match speed, and do not bump!',
          'Step 2: A special vibration strip along each fish\'s side feels water ripples instantly.',
          'Step 3: When a predator approaches, a sudden turn ripples through the whole school at once!'
        ]
      },
      age6: {
        title: 'How a Fish Feels the Water',
        text: 'A school of sardines or herring moves as one organism without any leader. Scientists explain it with three simple rules: stay near neighbours, align with their direction, and avoid collisions. Alongside sharp eyes, a sensory strip called the lateral line detects tiny pressure ripples in water faster than blinking!',
        fact: 'Scientists call the shimmering safety trick the confusion effect: when hundreds of identical fish flash and split together, a predator struggles to lock onto a single target.',
        steps: [
          'Step 1: Local rules: every fish watches and aligns only with its closest neighbours.',
          'Step 2: Lateral line organs along each fish\'s flank feel pressure ripples instantaneously.',
          'Step 3: A turn wave sweeps across thousands of fish, confusing swooping ocean predators!'
        ]
      }
    },
    {
      id: 'murmuration', emoji: '🐦', name: 'Sky Swirls', short: 'Murmuration', colour: '#6366f1',
      pinX: 282, pinY: 56,
      power: 'Liquid-like ripples dodge diving hawks',
      boss: 'No boss! Each bird watches 6 or 7 neighbours',
      signal: 'Fast visual turn waves across the flock',
      cool: 'Called a murmuration for the soft whoosh of thousands of wings!',
      sticker: { id: 'murmuration', emoji: '🐦', name: 'Flock Watcher' },
      home: { id: 'shadow-tracker', label: 'Watch Evening Sky Light with Shadow Tracker!' },
      predict: { q: 'In a giant swirling cloud of starlings, how many birds does each starling watch?', choices: [['👀', 'Just 6 or 7 neighbours'], ['☁️', 'Every bird in sky'], ['🐦', 'Only the front bird']], answer: 0 },
      try4: 'Hold up 6 fingers! Now flap your hands fast and swoop up and down like a swirling evening flock of birds.',
      try6: 'Look outside just before sunset to see if birds gather and fly together towards their sleeping trees. Count how many fly past in 30 seconds!',
      tryEmoji: '🐦',
      check4: { q: 'What made the whole flock bend away?', choices: [['🦅', 'A diving falcon'], ['🌧️', 'Some heavy rain'], ['🌳', 'A tall tree']], answer: 0, hint: 'Who swooped in very fast?' },
      check6: { q: 'How did the turn move through the flock?', choices: [['🌊', 'From bird to bird'], ['📣', 'One bird called to all'], ['🎲', 'Each bird turned by luck']], answer: 0, hint: 'In slow motion, did every bird turn at the same moment?' },
      age4: {
        title: 'Dancing Clouds in the Evening Sky!',
        text: 'Just before bedtime, thousands of starlings swoop and swirl across the sky like a giant ribbon! Nobody is the boss. Each bird simply watches its six or seven closest neighbours and turns the moment they turn!',
        fact: 'This magical sky dance is called a murmuration, named after the soft murmuring whoosh of thousands of flapping wings!',
        steps: [
          'Step 1: At dusk, thousands of starlings gather high in the sky before bedtime.',
          'Step 2: Each bird watches just its 6 or 7 closest neighbours, never needing a leader!',
          'Step 3: When a hawk swoops near, one turn ripples across the whole flock like a wave!'
        ]
      },
      age6: {
        title: 'How Seven Neighbours Move Thousands of Birds',
        text: 'Using high-speed 3D cameras, scientists discovered that each starling in a murmuration tracks roughly its 6 or 7 nearest neighbours, whether the flock is packed tight or stretched wide. That simple local rule transmits a turn across thousands of birds in a fraction of a second!',
        fact: 'Murmurations help keep starlings safe from fast-diving falcons and hawks, and they help birds gather into big warm sleeping roosts for the night.',
        steps: [
          'Step 1: Thousands of starlings gather at twilight before settling into warm sleeping roosts.',
          'Step 2: Each starling matches the direction of its 6 or 7 closest neighbours.',
          'Step 3: Information waves sweep across the flock in milliseconds, creating twisting sky ribbons!'
        ]
      }
    },
    {
      id: 'ants', emoji: '🐜', name: 'Ant Highways', short: 'Ant Trails', colour: '#b45309',
      pinX: 96, pinY: 148,
      power: 'Colony finds the shortest path automatically',
      boss: 'No boss! Scent drops guide everyone',
      signal: 'Invisible scent drops called pheromones',
      cool: 'Shorter paths get more trips faster, so their scent wins!',
      sticker: { id: 'ants', emoji: '🐜', name: 'Trail Tracker' },
      home: { id: 'bug-hunt', label: 'Watch Real Outdoor Trails on Bug Detective!' },
      predict: { q: 'How do hundreds of ants march along the exact same path to a dropped crumb?', choices: [['👃', 'Follow invisible scent trails'], ['🐜', 'Follow one leader ant'], ['👀', 'See food far away']], answer: 0 },
      try4: 'Go outside with a grown-up and look quietly on the ground for ants. Watch them, but never touch: some ants bite! Are they walking in a neat line?',
      try6: 'Find an outdoor ant trail with a grown-up and watch quietly for one minute. Do ants walk in BOTH directions on the highway? Stand back, because some ants bite!',
      tryEmoji: '🐜',
      check4: { q: 'The rock blocked the road. What did the ants do?', choices: [['🔀', 'They went around it'], ['🏠', 'They all went home'], ['💪', 'They pushed it away']], answer: 0, hint: 'Look at the green path in the picture.' },
      check6: { q: 'Why did the shorter path win?', choices: [['👃', 'Its scent got strong faster'], ['🍪', 'It had more food'], ['👑', 'The queen picked it']], answer: 0, hint: 'Ants on a short path can make more trips. What do they leave behind each time?' },
      age4: {
        title: 'Invisible Scent Roads!',
        text: 'When a tiny scout ant finds yummy food, it taps invisible scent drops along the ground all the way home! Other ants sniff the scent with their feelers, follow the trail, and add more drops too!',
        fact: 'Many ants walk in two-way lanes, tapping feelers as they pass to say hello and check the scent!',
        steps: [
          'Step 1: A scout ant finds a tasty crumb and leaves invisible scent drops on its way home.',
          'Step 2: Other ants sniff the scent with their antennae and follow the trail, adding more scent!',
          'Step 3: Shorter paths get stronger scent faster, so the colony builds a neat ant highway!'
        ]
      },
      age6: {
        title: 'Scent Trails Find the Shortest Way',
        text: 'Foraging ants solve mazes without any traffic boss. A scout returning with food deposits tiny chemical scent markers called pheromones. Because ants finish a shorter route sooner, scent builds up faster there than on a long detour, pulling the whole colony onto the shortest path!',
        fact: 'When the food is all carried home, ants stop laying new pheromones, the scent evaporates into the air, and the highway naturally disappears.',
        steps: [
          'Step 1: Returning scouts deposit invisible pheromone scent markers from food back to the nest.',
          'Step 2: Positive feedback: ants finish shorter paths sooner, making their scent strongest.',
          'Step 3: Once the food is gone, scent evaporates so scouts go explore fresh areas!'
        ]
      }
    },
    {
      id: 'bees', emoji: '🐝', name: 'Bee Waggle Dance', short: 'Bee Dance', colour: '#d97706',
      pinX: 282, pinY: 148,
      power: 'A dance map showing direction AND distance',
      boss: 'Forager bees share flower news with sisters',
      signal: 'Figure-eight waggle angle + dance length',
      cool: 'Longer waggles mean flowers are farther from the hive!',
      sticker: { id: 'bees', emoji: '🐝', name: 'Waggle Dancer' },
      home: { id: 'bug-hunt', label: 'Spot Pollinators Safely on Bug Detective!' },
      predict: { q: 'A honeybee waggles for a LONG time during her dance. What is she telling the hive?', choices: [['📏', 'Flowers are far away'], ['🌸', 'Flowers are very big'], ['💐', 'Lots of flowers nearby']], answer: 0 },
      try4: 'Do a bee waggle dance! Wiggle straight ahead in a little line, loop around left, wiggle again, then loop around right! Remember: watch real bees calmly from a distance, and never go near a beehive.',
      try6: 'Hide a toy in the room and give a friend a waggle clue: point your waggle line towards the toy, and waggle 2 seconds if it is close or 6 seconds if it is far!',
      tryEmoji: '🐝',
      check4: { q: 'How does a bee tell her friends where the flowers are?', choices: [['💃', 'She does a dance'], ['🎵', 'She sings a song'], ['🎨', 'She draws a picture']], answer: 0, hint: 'Think about how she moved in the hive.' },
      check6: { q: 'What does the angle of the dance tell the other bees?', choices: [['🧭', 'Which way to fly'], ['📏', 'How far to fly'], ['🌈', 'What colour to look for']], answer: 0, hint: 'Long or short tells how far. The angle tells something else.' },
      age4: {
        title: 'A Secret Map Made of Dancing!',
        text: 'Inside a dark beehive, a honeybee tells her friends where yummy flowers are by doing a figure-eight waggle dance! The way she waggles points the direction, and a longer wiggle means the flowers are farther away!',
        fact: 'Bees are gentle garden helpers that help flowers grow fruit and seeds. Watch them calmly from a safe distance, never swat at them, and never go near a hive!',
        steps: [
          'Step 1: A scout honeybee finds bright flowers full of sweet nectar and flies home.',
          'Step 2: Inside the dark hive, she dances a figure-eight and waggles down the middle.',
          'Step 3: Her angle tells which way to fly from the Sun, and her waggle length tells how far!'
        ]
      },
      age6: {
        title: 'Direction by the Sun, Distance by Time',
        text: 'Scientist Karl von Frisch discovered that honeybees communicate flower locations with a figure-eight waggle dance on the vertical honeycomb. The angle of the waggle run from straight up matches the angle from the Sun outside, and a longer waggle duration signals a farther patch of flowers!',
        fact: 'Listening bees touch the dancer with their antennae in the dark to feel her vibrations and smell the flower pollen on her fuzzy body before flying out.',
        steps: [
          'Step 1: A returning honeybee carries flower scent and dances a figure-eight on the comb.',
          'Step 2: The waggle angle relative to straight up shows the flight angle relative to the Sun.',
          'Step 3: Longer waggle runs mean farther flowers, guiding sisters straight to the nectar patch!'
        ]
      }
    },
    {
      id: 'fireflies', emoji: '✨', name: 'Synced Fireflies', short: 'Fireflies', colour: '#059669',
      pinX: 282, pinY: 238,
      power: 'Thousands of forest lights blink on the exact same beat',
      boss: 'No conductor! Each nudges its own tiny clock',
      signal: 'Cold glowing tail flashes in the night',
      cool: 'Firefly light is cold chemical glow, never hot like a bulb!',
      sticker: { id: 'fireflies', emoji: '✨', name: 'Night Light Sync' },
      home: null,
      predict: { q: 'Fireflies start blinking at mixed-up times. How do thousands end up flashing on the same beat?', choices: [['✨', 'Nudge to match neighbours'], ['💡', 'Biggest sets the beat'], ['🌅', 'Start at sunset together']], answer: 0 },
      try4: 'Play Firefly Clap with a grown-up! Start clapping at different speeds, then listen closely and slowly match your claps until you clap at the exact same beat!',
      try6: 'Try Firefly Sync with 2 or 3 people: each person starts tapping their knees at a different rhythm, then watches neighbours and gently nudges their beat until everyone locks in sync!',
      tryEmoji: '✨',
      check4: { q: 'When the fireflies started, how did they blink?', choices: [['🎲', 'At mixed-up times'], ['🤝', 'All together'], ['🌑', 'They did not blink']], answer: 0, hint: 'Think about the forest before they matched.' },
      check6: { q: 'What did each firefly change to match its neighbours?', choices: [['⏱️', 'When it blinked'], ['🎨', 'Its colour'], ['📍', 'Where it sat']], answer: 0, hint: 'They stayed in the same place, and their light stayed yellow.' },
      age4: {
        title: 'A Whole Forest Blinking Together!',
        text: 'Fireflies make cool glowing light right inside their tails! In a few special forests, thousands of fireflies start blinking at different times, then watch their neighbours and slowly match beats until the whole forest flashes ON and OFF together!',
        fact: 'Firefly light is called cold light because almost none of its energy turns into heat!',
        steps: [
          'Step 1: At twilight, fireflies make cool chemical light in their tails at mixed-up times.',
          'Step 2: Each firefly watches nearby flashes and nudges its own blink slightly earlier or later.',
          'Step 3: Soon thousands of fireflies lock into one dazzling forest heartbeat, ON and OFF together!'
        ]
      },
      age6: {
        title: 'Blinking in Time With No Leader',
        text: 'Fireflies glow using bioluminescence, a cool chemical reaction in their abdomen. In rare species such as Southeast Asian mangrove fireflies and Smoky Mountain fireflies, each insect resets its own internal rhythm slightly whenever it sees neighbours flash, pulling thousands into lockstep synchronization!',
        fact: 'Scientists study synchronized fireflies to understand how other rhythms lock together too, including pacemaker cells keeping your own heart beating steadily!',
        steps: [
          'Step 1: Bioluminescent chemical reactions create cool, efficient light flashes in each firefly.',
          'Step 2: Neighbouring flashes gently nudge each firefly\'s internal biological clock.',
          'Step 3: With zero conductor, the entire forest synchronizes into wave-like simultaneous pulses!'
        ]
      }
    }
  ];

  const QUIZ = [
    { target: 'vflight', choices: ['vflight', 'murmuration', 'bees'],
      q4: 'Which big birds surf rising air off each other\'s wingtips and take turns leading?',
      q6: 'Which group rides wingtip upwash vortices and rotates leaders on long migrations?',
      hint: 'Look up for a giant V shape gliding across the sky!' },
    { target: 'fish', choices: ['fish', 'ants', 'fireflies'],
      q4: 'Which ocean team feels tiny water ripples along their sides to turn all at once?',
      q6: 'Which synchronized group uses a vibration-sensing lateral line and the confusion effect?',
      hint: 'They shimmer together underwater to trick big sharks.' },
    { target: 'murmuration', choices: ['murmuration', 'vflight', 'fireflies'],
      q4: 'Which evening sky cloud of birds watches just 6 or 7 neighbours to swirl together?',
      q6: 'Which twisting twilight flock ripples a turn across thousands of birds in milliseconds?',
      hint: 'It is named after the soft murmuring whoosh of thousands of wings.' },
    { target: 'ants', choices: ['ants', 'bees', 'fish'],
      q4: 'Which tiny insects follow invisible scent drops to build neat food highways?',
      q6: 'Which colony uses pheromone trails so shorter paths naturally win over longer detours?',
      hint: 'They sniff the ground with their antennae while carrying crumbs.' },
    { target: 'bees', choices: ['bees', 'ants', 'vflight'],
      q4: 'Which helpers do a figure-eight wiggle dance to share where yummy flowers are?',
      q6: 'Which insects encode flight direction by angle from the Sun and distance by waggle duration?',
      hint: 'They live in a hive and carry sweet nectar and yellow pollen.' },
    { target: 'fireflies', choices: ['fireflies', 'murmuration', 'fish'],
      q4: 'Which glowing night bugs match beats until a whole forest flashes ON and OFF together?',
      q6: 'Which bioluminescent insects synchronize their flashes with zero conductor by nudging internal clocks?',
      hint: 'They carry cool glowing lanterns in their tails at night.' }
  ];
  const QUIZ_ROUND = 5;
  const QUIZ_REAL = ['🌳', 'Step outside with a grown-up and look for one real nature team: birds gliding in the sky, ants marching on the ground, or bees visiting flowers from a safe distance!'];

  window.NATURE_DATA = { PHENOMENA, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
