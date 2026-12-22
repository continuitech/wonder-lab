/* Radar & Sonar! data (Radio Waves, Sound Waves, Depth Mapping, and Echolocation).
   Canadian English, zero em/en dashes, age 4 and age 6, Scientist Loop. */
(function () {
  'use strict';

  const SCANNERS = [
    {
      id: 'planes', emoji: '✈️', name: 'Airplane Radar', short: 'Plane Radar', colour: '#0284c7',
      pinX: 96, pinY: 56,
      wave: 'Invisible radio waves (speed of light!)',
      where: 'Through clouds, fog, and night skies',
      speed: 'About 300,000 km/s in air',
      cool: 'Air traffic controllers guide hundreds of planes safely apart!',
      sticker: { id: 'planes', emoji: '✈️', name: 'Sky Radar Controller' },
      home: null,
      predict: { q: 'An airplane is hidden inside thick grey clouds. How does airport radar find it?', choices: [['📡', 'Radio waves'], ['🔭', 'Big telescopes'], ['🔊', 'Sound echoes']], answer: 0 },
      try4: 'Stand in a hallway or beside a big outside wall with a grown-up and give one loud clap! Listen closely. Can you hear a tiny echo bounce back?',
      try6: 'With a grown-up, find a safe open space about 50 big steps from a big flat wall, like a school wall. Clap once and listen for the echo. Then walk up close and clap again. Close up, the echo comes back so fast it blends into your clap!',
      tryEmoji: '👏',
      check4: { q: 'What did the radio waves do when they hit the airplane?', choices: [['↩️', 'They bounced back'], ['🛑', 'They stopped there'], ['💨', 'They pushed the plane']], answer: 0, hint: 'A dot lit up on the round screen. How did the tower find out?' },
      check6: { q: 'The airplane flew farther away. What happened to its echo?', choices: [['🐢', 'It took longer to come back'], ['🐇', 'It came back sooner'], ['❌', 'It never came back']], answer: 0, hint: 'The wave goes out to the plane and back again. Was that trip longer or shorter?' },
      age4: {
        title: 'Finding Planes Inside the Clouds',
        text: 'Even when thick clouds hide an airplane from our eyes, a spinning airport radar dish sends out invisible radio waves! The waves bounce off the plane and zoom back so the plane pops up as a glowing dot on the tower screen.',
        fact: 'Radar stands for RAdio Detection And Ranging. Ranging just means measuring how far away something is!',
        steps: [
          'Step 1: A spinning airport radar dish sweeps invisible radio waves across the sky.',
          'Step 2: When the radio waves hit a metal airplane, a faint echo bounces straight back!',
          'Step 3: The radar computer times the echo and draws the airplane as a bright blip on the screen.'
        ]
      },
      age6: {
        title: 'How Airport Radar Measures Distance',
        text: 'Airport radar sends short pulses of invisible radio waves (a form of light travelling at about 300,000 kilometres a second). When a pulse hits an airplane, a tiny radio echo reflects back to the spinning antenna. Measuring the round-trip time reveals the exact distance, while the dish angle reveals direction.',
        fact: 'Modern passenger airplanes also carry a transponder that replies with their flight number and altitude, helping air traffic controllers keep every plane safely separated.',
        steps: [
          'Step 1: The radar antenna sends focused pulses of radio waves at the speed of light.',
          'Step 2: Radio waves reflect off an airplane even in dense clouds, rain, or pitch darkness.',
          'Step 3: Round-trip echo time gives distance, and antenna direction places the aircraft on the radar scope!'
        ]
      }
    },
    {
      id: 'weather-radar', emoji: '⛈️', name: 'Weather Radar', short: 'Storm Radar', colour: '#4f46e5',
      pinX: 282, pinY: 56,
      wave: 'Radio pulses bouncing off raindrops',
      where: 'Inside clouds, rain showers, and hailstorms',
      speed: 'Tracks storm direction and rain strength',
      cool: 'Big white golf-ball domes hide spinning weather radar dishes!',
      sticker: { id: 'weather-radar', emoji: '⛈️', name: 'Storm Scanner' },
      home: null,
      predict: { q: 'Weather radar scans two clouds. Which one sends back a stronger echo?', choices: [['⛈️', 'Heavy storm rain'], ['🌦️', 'Light drizzle'], ['🤝', 'Both the same']], answer: 0 },
      try4: 'Look up at the clouds outside with a grown-up. Do they look thin and fluffy, or dark and heavy with rain?',
      try6: 'Ask a grown-up to show you a weather radar map next time rain is near. Look at the colours: green usually means light rain, and yellow or red means heavy downpours!',
      tryEmoji: '🌦️',
      check4: { q: 'What colour was in the middle of the big storm on the map?', choices: [['🔴', 'Red'], ['🔵', 'Blue'], ['🟣', 'Purple']], answer: 0, hint: 'Scan the storm cloud again and look at the map.' },
      check6: { q: 'The map shows only green. What kind of weather is it?', choices: [['🌦️', 'Light drizzle'], ['⛈️', 'Heavy rain and hail'], ['☀️', 'No rain at all']], answer: 0, hint: 'Scan both clouds again and watch the colours on the map.' },
      age4: {
        title: 'Spotting Rain Before It Arrives',
        text: 'Giant white balls on hills hide spinning weather radar dishes! They bounce invisible radio waves right off falling raindrops inside clouds. Little rain makes a gentle green spot on the map, and big heavy rain makes bright red!',
        fact: 'Weather radar helps families know when a big storm is coming so everyone can get safely indoors!',
        steps: [
          'Step 1: A spinning weather radar inside a protective dome sends pulses towards clouds.',
          'Step 2: Light drizzle bounces back a weak green echo; heavy rain and hail bounce back bright red!',
          'Step 3: Forecasters watch the echoes move to warn towns before storms arrive.'
        ]
      },
      age6: {
        title: 'How Radar Tracks a Storm',
        text: 'Weather radar bounces radio pulses off precipitation: raindrops, snowflakes, and hail. Bigger drops reflect stronger echoes, which maps show from light green to heavy orange and red. Using the Doppler shift in the returning wave, radar also detects whether rain is blowing towards or away from the station.',
        fact: 'The big white sphere covering a weather radar is called a radome. It shields the spinning dish from wind and rain while letting radio waves pass straight through!',
        steps: [
          'Step 1: Radio pulses leave the radome and strike raindrops or hail inside distant clouds.',
          'Step 2: Echo strength reveals how heavy the rainfall is (green for light, red for heavy).',
          'Step 3: Doppler shifts measure wind movement inside storms so meteorologists can track rotation and speed.'
        ]
      }
    },
    {
      id: 'depth-sonar', emoji: '🚢', name: 'Ocean Depth Sonar', short: 'Depth Sonar', colour: '#0891b2',
      pinX: 96, pinY: 162,
      wave: 'Sound pings travelling through seawater',
      where: 'Underwater, down to the deepest seafloor',
      speed: 'About 1,500 metres per second in seawater',
      cool: 'Quick echoes mean shallow hills; slow echoes mean deep valleys!',
      sticker: { id: 'depth-sonar', emoji: '🚢', name: 'Seafloor Mapper' },
      home: { id: 'cup-phone', label: 'Hear Sound Travel with a Cup Phone!' },
      predict: { q: 'A ship sends a sonar ping straight down. Which spot sends the echo back FASTER?', choices: [['⛰️', 'Shallow hill'], ['🕳️', 'Deep trench'], ['🤝', 'Both take same time']], answer: 0 },
      try4: 'With a grown-up, fill a zip bag with water and close it tight. Lay it on a table, put your ear on it, and gently tap the table. Sound travels well through water!',
      try6: 'Time a slow walk across the room and back, then half-way across and back. Just like sonar, a shorter round trip takes less time and tells you the wall is closer!',
      tryEmoji: '🚢',
      check4: { q: 'Why did the echo from the deep valley take longer?', choices: [['📏', 'It had farther to go'], ['🚢', 'The ship was too small'], ['🧊', 'The water was too cold']], answer: 0, hint: 'Look at the line from the ship to the bottom. Is it short or long?' },
      check6: { q: 'Why does the ship use sound and not radio waves?', choices: [['📻', 'Radio waves fade away in seawater'], ['🏎️', 'Sound is faster than radio waves'], ['🐟', 'Radio waves scare the fish']], answer: 0, hint: 'Think about what the sea does to radio waves.' },
      age4: {
        title: 'Drawing Maps of the Hidden Seafloor',
        text: 'Radio waves do not travel far underwater, so ocean ships use sound instead! A ship sends a ping down through the sea. If the seafloor is close, the echo bounces back fast. If the sea is super deep, the echo takes longer!',
        fact: 'Sonar helped scientists discover giant underwater mountain chains that nobody could ever see from a boat!',
        steps: [
          'Step 1: A survey ship sends a downward sound ping through the ocean water.',
          'Step 2: Over a shallow underwater hill, the sound hits bottom quickly and echoes right back!',
          'Step 3: Over a deep seafloor valley, the echo takes longer, letting computers draw an underwater map!'
        ]
      },
      age6: {
        title: 'Mapping the Deep With Sound',
        text: 'Because seawater quickly absorbs radio waves, oceanographers use SONAR (Sound Navigation And Ranging). Sound travels through seawater at roughly 1,500 metres per second, over four times faster than in air. Timing how long a ping takes to bounce off the seabed lets multibeam sonar draw detailed 3D maps of trenches, reefs, and wrecks.',
        fact: 'Because the echo travels down AND back up, scientists divide the round-trip time in half before multiplying by sound speed to get the exact water depth!',
        steps: [
          'Step 1: Transducers under the ship hull emit crisp sound pulses straight towards the seabed.',
          'Step 2: Sound travels about 1,500 m/s in seawater and reflects off underwater hills, wrecks, or plains.',
          'Step 3: Half the round-trip time times sound speed reveals exact depth, building a full seafloor profile.'
        ]
      }
    },
    {
      id: 'whales', emoji: '🐬', name: 'Dolphin & Whale Sonar', short: 'Dolphin Sonar', colour: '#0d9488',
      pinX: 282, pinY: 162,
      wave: 'Focused underwater click beams',
      where: 'Murky rivers and the pitch-black deep sea',
      speed: 'Clicks beamed from forehead melon, heard via jaw',
      cool: 'Toothed whales had living sonar millions of years before ships!',
      sticker: { id: 'whales', emoji: '🐬', name: 'Ocean Echo Listener' },
      home: { id: 'cup-phone', label: 'Feel Sound Vibrations with a Cup Phone!' },
      predict: { q: 'How does a dolphin find a hidden fish in dark, muddy ocean water?', choices: [['🔊', 'Click echoes'], ['👀', 'Big bright eyes'], ['👃', 'Smell in the water']], answer: 0 },
      try4: 'Make gentle dolphin clicks with your tongue! Click, click, click! Remember: dolphins use echoes to picture fish in the dark sea.',
      try6: 'Close your eyes in a safe room while a grown-up gently claps in front, left, or right of you. Point where the sound came from! Dolphins do this with echoes underwater.',
      tryEmoji: '🐬',
      check4: { q: 'Which part of the dolphin sent out the clicks?', choices: [['🧠', 'Its forehead'], ['🐋', 'Its tail'], ['👇', 'Its tummy']], answer: 0, hint: 'Send the clicks again and watch which part glows.' },
      check6: { q: 'Which part of the dolphin catches the echo?', choices: [['🦷', 'Its lower jaw'], ['🔺', 'Its top fin'], ['🐋', 'Its tail']], answer: 0, hint: 'Catch the echo again and look for the part that glows yellow.' },
      age4: {
        title: 'Seeing With Sound Underwater',
        text: 'Dolphins, orcas, and sperm whales have built-in living sonar called echolocation! They make quick clicks in their head and listen closely as the echoes bounce off swimming fish, painting a picture of the ocean in sound!',
        fact: 'Sperm whales can make some of the loudest clicks of any animal on Earth so they can find giant squid in the pitch-black deep sea!',
        steps: [
          'Step 1: A dolphin sends rapid clicks forward through a rounded cushion in its forehead.',
          'Step 2: The sound beam travels through dark or murky water and bounces right off a fish!',
          'Step 3: The dolphin catches the echo through its lower jawbone to tell the fish\'s size and distance.'
        ]
      },
      age6: {
        title: 'How Dolphins See With Sound',
        text: 'Toothed whales (like bottlenose dolphins, belugas, orcas, and sperm whales) generate high-frequency clicks near their blowhole. A rounded fatty organ in the forehead called the melon focuses those clicks into a narrow beam. Returning echoes travel through fat-filled channels in the lower jaw straight to the inner ear!',
        fact: 'Baleen whales (like humpbacks and blue whales) sing low songs across oceans instead, while toothed whales are the champions of sharp click echolocation!',
        steps: [
          'Step 1: Nasal structures create crisp clicks focused forward by the forehead melon.',
          'Step 2: Sound waves bounce off prey, rocks, or seafloor features in murky or pitch-black water.',
          'Step 3: Acoustic fat channels in the lower jawbone guide faint echoes straight to the inner ears.'
        ]
      }
    },
    {
      id: 'bats', emoji: '🦇', name: 'Bat Night Echoes', short: 'Bat Echoes', colour: '#6366f1',
      pinX: 190, pinY: 250,
      wave: 'Ultrasonic sound calls in night air',
      where: 'Dark night skies, caves, and forest edges',
      speed: 'Speeds up clicks to pinpoint flying bugs',
      cool: 'Bats are NOT blind: they use both their eyes and echoes!',
      sticker: { id: 'bats', emoji: '🦇', name: 'Night Echo Tracker' },
      home: null,
      predict: { q: 'Why do insect-eating bats make super-fast clicks as they fly in the dark?', choices: [['🦟', 'Find bugs to eat'], ['💨', 'Push air to fly'], ['🌡️', 'Keep warm at night']], answer: 0 },
      try4: 'Cup your hands behind your ears like big bat ears! Listen to the room. Does cupping your hands make quiet sounds easier to hear?',
      try6: 'Try cupping your hands behind your ears facing forward, then backwards, while a grown-up whispers or snaps. Big curved ears help bats catch tiny echoes! Remember: never touch a wild bat.',
      tryEmoji: '🦇',
      check4: { q: 'What did the bat do when the bug was close?', choices: [['⚡', 'It clicked faster'], ['🤫', 'It stopped clicking'], ['🐢', 'It clicked slower']], answer: 0, hint: 'Tap the night bug again and watch the rings around the bat.' },
      check6: { q: 'How does the bat know where the bug is?', choices: [['👂', 'An echo bounces back to its ears'], ['👃', 'It smells the bug'], ['💡', 'The bug lights up']], answer: 0, hint: 'The bat sends out a sound. What happens when the sound hits the bug?' },
      age4: {
        title: 'Listening for Flying Bugs in the Dark',
        text: 'Many bats fly at night hunting tiny moths and mosquitoes! They send out super-high squeaks that most human ears cannot hear, and their big curved ears catch the tiny echoes bouncing off flying bugs!',
        fact: 'Bats are NOT blind at all! They can see with their eyes, and echoes help them find tiny snacks in the dark. Always watch wild bats quietly from far away and never touch one.',
        steps: [
          'Step 1: At twilight, an insect-eating bat sends high-pitched sound calls into the night air.',
          'Step 2: A tiny echo bounces back off a flying bug straight into the bat\'s big ears!',
          'Step 3: As the bat gets closer, it clicks faster and faster to track every zigzag in mid-air!'
        ]
      },
      age6: {
        title: 'How Bats Hunt With Echoes',
        text: 'Most insect-eating bats emit ultrasonic calls too high in pitch for human ears. By comparing when and how loudly an echo hits their left and right ears, a bat maps the exact 3D position of a moth. Right before catching prey, it fires a rapid "feeding buzz" of calls to track sudden turns.',
        fact: 'Not all bats echolocate the same way: many large fruit bats have big eyes and rely mostly on sight and smell! Safety note: wild bats are helpful bug-eaters, but never pick up or touch a wild bat.',
        steps: [
          'Step 1: The bat emits high-frequency ultrasonic pulses into the dark air.',
          'Step 2: Tiny echoes reflect off a flying insect back to the bat\'s finely shaped outer ears.',
          'Step 3: Pulse rate accelerates into a rapid feeding buzz to pinpoint moving prey in pitch darkness.'
        ]
      }
    }
  ];

  const QUIZ = [
    { target: 'planes', choices: ['planes', 'depth-sonar', 'bats'],
      q4: 'What spins at an airport and bounces invisible radio waves off airplanes in the clouds?',
      q6: 'Which system uses radio waves at the speed of light to track aircraft through thick clouds?',
      hint: 'Look up at the tall control tower beside an airport runway!' },
    { target: 'weather-radar', choices: ['weather-radar', 'whales', 'planes'],
      q4: 'What hides inside a big white ball and bounces radio waves off raindrops in storm clouds?',
      q6: 'Which Doppler system shows light rain in green and heavy downpours in red on storm maps?',
      hint: 'It helps weather forecasters spot rainstorms before they reach town.' },
    { target: 'depth-sonar', choices: ['depth-sonar', 'weather-radar', 'bats'],
      q4: 'What sends sound pings down from a boat to find out how deep the ocean floor is?',
      q6: 'Which underwater system times sound echoes at about 1,500 m/s to map seamounts and trenches?',
      hint: 'A quick echo means shallow water; a slow echo means super deep!' },
    { target: 'whales', choices: ['whales', 'planes', 'weather-radar'],
      q4: 'Which ocean animals beam clicks from their forehead to find fish in dark water?',
      q6: 'Which aquatic mammals focus clicks through a forehead melon and receive echoes via their jawbone?',
      hint: 'Think of bottlenose dolphins, orcas, and deep-diving sperm whales!' },
    { target: 'bats', choices: ['bats', 'depth-sonar', 'whales'],
      q4: 'Which flying night animals use super-high squeaks and big ears to spot moths in the dark?',
      q6: 'Which animals speed up ultrasonic calls into a rapid feeding buzz to track flying insects?',
      hint: 'They swoop through the night sky and eat lots of mosquitoes!' }
  ];
  const QUIZ_ROUND = 5;
  const QUIZ_REAL = ['👏', 'Find a big bare hallway or stand outside near a tall flat wall with a grown-up. Clap once and listen closely for a real echo bouncing back!'];

  window.ECHO_DATA = { SCANNERS, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
