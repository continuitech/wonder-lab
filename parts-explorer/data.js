/* Tiny Parts! data (Canadian English, no em or en dashes, ages 4 and 6).
   One idea runs through the world: small parts join to make something new. Atoms join to make
   molecules; word parts (root words) join to make words. Every word part is shown with a
   picture and read aloud, so a child who cannot read yet can play every lab.
   Each lab: guess, test (drawn and run in index.html), notice and explain, one check, sticker,
   "Your turn, for real!". Sticker ids are "parts:<id>". */
(function () {
  'use strict';
  const LABS = [
    {
      id: 'molecule', emoji: '⚛️', name: 'Build a Molecule', colour: '#0284c7', art: ['#bae6fd', '#0284c7'],
      sticker: { id: 'molecule', emoji: '⚛️', name: 'Molecule Maker' }, home: null,
      guess4: { q: 'Everything is made of tiny bits called atoms. What happens when atoms join together?', choices: [['✨', 'They make something new'], ['🫥', 'They disappear'], ['😴', 'Nothing changes']], answer: 0 },
      guess6: { q: 'A molecule is a team of atoms joined together. How many kinds of atom are in water?', choices: [['✌️', 'Two kinds'], ['☝️', 'Just one kind'], ['🔟', 'Ten kinds']], answer: 0 },
      cue4: 'Let\'s build water! Tap an atom that fits in the picture.', cue6: 'Let\'s build water! Tap the atoms that fit in the picture.',
      age4: {
        title: 'Atoms Join to Make Molecules',
        text: 'Atoms are tiny, tiny bits. When atoms join up, they make a molecule. Two hydrogen atoms and one oxygen atom make water! Use different atoms, and you make something different.',
        fact: 'Atoms are much too small to see. Even one drop of water has more molecules in it than you could ever count!'
      },
      age6: {
        title: 'Same Atoms, New Teams',
        text: 'A molecule is two or more atoms joined together. Scientists write water as H2O: two hydrogen atoms and one oxygen atom. There are only just over 100 kinds of atom, but they join in millions of different ways, a bit like letters making words.',
        fact: 'Atoms do not really have these colours. Scientists use the same colours in their models: red for oxygen, white for hydrogen and black for carbon.'
      },
      check4: { q: 'Two white atoms join one red atom. What did they make?', choices: [['💧', 'Water'], ['🏖️', 'Sand'], ['☀️', 'Sunshine']], answer: 0, hint: 'It was the first one you built. You can drink it!' },
      check6: { q: 'Di means two. How many oxygen atoms are in carbon dioxide?', choices: [['✌️', 'Two'], ['☝️', 'One'], ['🖐️', 'Five']], answer: 0, hint: 'Listen to the name: carbon DI oxide.' },
      tryEmoji: '🟠',
      try4: 'Make a water molecule with playdough! Roll one big ball and two small balls, and stick the small ones on top like ears. A grown-up helps, and nobody eats it.',
      try6: 'Make water, oxygen and carbon dioxide from playdough balls. Use one colour for each kind of atom. Can a grown-up guess which is which?'
    },
    {
      id: 'smell', emoji: '👃', name: 'Smelly Molecules', colour: '#ea580c', art: ['#fed7aa', '#ea580c'],
      sticker: { id: 'smell', emoji: '👃', name: 'Super Sniffer' }, home: null,
      guess4: { q: 'You peel an orange, and a friend across the room can smell it! How does the smell get there?', choices: [['🫧', 'Tiny bits float in the air'], ['💡', 'It rides on the light'], ['👃', 'Noses stretch out to it']], answer: 0 },
      guess6: { q: 'You peel an orange, and a friend across the room smells it. What reached their nose?', choices: [['⚛️', 'Molecules from the orange'], ['💡', 'Light from the orange'], ['🔊', 'Sound from the orange']], answer: 0 },
      cue4: 'Tap the orange to peel it. Watch the tiny bits!', cue6: 'Tap the orange to peel it. Watch where the molecules go!',
      age4: {
        title: 'Smells Are Tiny Bits in the Air',
        text: 'When you peel an orange, tiny molecules float off into the air. They spread out and bump around. When some of them go up your nose, you smell orange! A breeze carries them faster, and a lid keeps them in.',
        fact: 'Dogs are smell champions. They can sniff out smells that are far too faint for us!'
      },
      age6: {
        title: 'Molecules Spread Out',
        text: 'Smelly molecules drift off the orange and spread through the air, bumping as they go. This spreading out is called diffusion. Moving air helps a lot, so a breeze carries them much faster. When they land inside your nose, it sends a message to your brain: orange!',
        fact: 'Hot food often smells stronger than cold food, because heat helps more molecules escape into the air.'
      },
      check4: { q: 'Why could nobody smell the orange with the lid on?', choices: [['🫙', 'The tiny bits were stuck inside'], ['😴', 'The orange was asleep'], ['🌙', 'It was too dark']], answer: 0, hint: 'Where did the little orange dots go?' },
      check6: { q: 'Which one gets the smell across the room soonest?', choices: [['🌬️', 'A breeze blowing that way'], ['🫙', 'A lid on the bowl'], ['🙈', 'Closing your eyes']], answer: 0, hint: 'Which test moved the dots the fastest?' },
      tryEmoji: '🍊',
      try4: 'Close your eyes while a grown-up peels an orange across the room. Put your hand up when you smell it!',
      try6: 'Sit across the room with your eyes closed while a grown-up peels an orange. Count the seconds until you smell it. Then try from closer. Is it quicker?'
    },
    {
      id: 'number', emoji: '🚲', name: 'Number Words', colour: '#16a34a', art: ['#bbf7d0', '#16a34a'],
      sticker: { id: 'number', emoji: '🚲', name: 'Number Word Finder' }, home: null,
      guess4: { q: 'There is a number hiding in the word tricycle. Which number is it?', choices: [['3️⃣', 'Three'], ['1️⃣', 'One'], ['🔟', 'Ten']], answer: 0 },
      guess6: { q: 'Unicorn and unicycle both start with uni. What do you think uni means?', choices: [['1️⃣', 'One'], ['2️⃣', 'Two'], ['💨', 'Fast']], answer: 0 },
      cue4: 'Cycle means wheel. Tap a word part to stick it on!', cue6: 'Cycle means wheel, or circle. Tap a word part to join it on, and count the wheels!',
      age4: {
        title: 'Numbers Hide in Words',
        text: 'Words are made of parts, too! Uni means one. Bi means two. Tri means three. Cycle means wheel. So a tricycle is a three wheeler!',
        fact: 'A triangle has three corners, and a unicorn has one horn. The number is right there in the name!'
      },
      age6: {
        title: 'Root Words Are Building Blocks',
        text: 'Many words are built from old Greek and Latin parts. We often call them root words, or word parts. Uni is one, bi is two, tri is three and octo is eight. If you know the parts, you can work out new words all by yourself.',
        fact: 'Octopus means eight feet in Greek, even though we say an octopus has eight arms!'
      },
      check4: { q: 'Triceratops starts just like tricycle. How many horns does it have?', choices: [['3️⃣', 'Three'], ['1️⃣', 'One'], ['0️⃣', 'None']], answer: 0, hint: 'How many wheels did the tricycle have?' },
      check6: { q: 'A biplane is an old kind of airplane. What does it have two of?', choices: [['🛩️', 'Wings on each side'], ['👃', 'Noses'], ['🌍', 'Planets to visit']], answer: 0, hint: 'Bi means two, and plane is the flying part.' },
      tryEmoji: '🔺',
      try4: 'Go on a tri hunt! Find three things with three corners or three legs. A triangle counts!',
      try6: 'Make up your own number words. What would a tri-sandwich be? What about an octo-hat? Draw one and tell a grown-up what the parts mean.'
    },
    {
      id: 'tools', emoji: '🔭', name: 'The Word Machine', colour: '#7c3aed', art: ['#ddd6fe', '#7c3aed'],
      sticker: { id: 'tools', emoji: '🔭', name: 'Word Inventor' }, home: { id: 'cup-phone', label: 'Cup Phone' },
      guess4: { q: 'Tele means far, and scope means look. What does a telescope help you do?', choices: [['🔭', 'Look at far away things'], ['👂', 'Hear quiet things'], ['👃', 'Smell nice things']], answer: 0 },
      guess6: { q: 'Tele means far, and phone means sound. What does telephone mean?', choices: [['☎️', 'Sound from far away'], ['🤏', 'A very small sound'], ['🔦', 'A light far away']], answer: 0 },
      cue4: 'Tap a blue or yellow part, and then a green or pink part. What do they make?', cue6: 'Tap a first part and a last part. Can you make all four words?',
      age4: {
        title: 'Swap a Part, Make a New Word',
        text: 'Tele means far. Micro means small. Scope means look. Phone means sound. Swap one part, and you get a new word, just like swapping an atom makes a new molecule!',
        fact: 'Four little parts made four big words. Now you know a secret about science words!'
      },
      age6: {
        title: 'Four Parts, Four Words',
        text: 'Tele, micro, scope and phone all come from Greek. A telescope looks far, and a microscope looks at small things. A telephone brings sound from far away, and a microphone picks up sound, even small sounds. If you know the parts, long words get easy.',
        fact: 'The word atom is built from Greek parts too: a means not, and tom means cut. People once thought an atom could never be cut!'
      },
      check4: { q: 'Micro means small. Which tool helps you see very small things?', choices: [['🔬', 'A microscope'], ['🔭', 'A telescope'], ['☎️', 'A telephone']], answer: 0, hint: 'Listen for the part that says micro.' },
      check6: { q: 'Micro means small. What do you think a microbe is?', choices: [['🦠', 'A tiny living thing'], ['🐘', 'A giant animal'], ['📣', 'A loud noise']], answer: 0, hint: 'You need a microscope to see one!' },
      tryEmoji: '🔎',
      try4: 'Be a telescope! Make a tube with your hands and look at something far away. Then be a microscope: look very closely at a leaf. Never look at the Sun!',
      try6: 'Look round your home for words with tele, micro, scope or phone in them. How many can you find in ten minutes? Write them down or draw them.'
    },
    {
      id: 'dinos', emoji: '🦕', name: 'Dinosaur Names', colour: '#b45309', art: ['#fde68a', '#b45309'],
      sticker: { id: 'dinos', emoji: '🦕', name: 'Dino Name Decoder' }, home: null,
      guess4: { q: 'Lots of dinosaur names end in saurus. What does saurus mean?', choices: [['🦎', 'Lizard'], ['🦷', 'Teeth'], ['🌋', 'Volcano']], answer: 0 },
      guess6: { q: 'Stegosaurus means roof lizard. Which part of it looked like a roof?', choices: [['🛡️', 'The plates on its back'], ['🐾', 'Its feet'], ['👅', 'Its tongue']], answer: 0 },
      cue4: 'Saurus means lizard. Tap a word part to make a dinosaur!', cue6: 'Tap each word part. What does the name tell you about the dinosaur?',
      age4: {
        title: 'Dinosaur Names Tell a Story',
        text: 'Saurus means lizard. Stego means roof, so Stegosaurus is the roof lizard! Brachio means arm, for its long front legs. Tyranno means a bossy king. Now you can read dinosaur names like a scientist!',
        fact: 'Dinosaur means terrible lizard. But dinosaurs were not really lizards, and birds are their closest family today!'
      },
      age6: {
        title: 'Decode the Name',
        text: 'Scientists build names from Greek and Latin parts. Stego means roof, brachio means arm, and tyranno means tyrant, a cruel king. Triceratops has three parts: tri for three, cerat for horn, and ops for face. Three horned face!',
        fact: 'It works for animals today, too. Rhinoceros means nose horn, and hippopotamus means river horse!'
      },
      check4: { q: 'Brachio means arm. Which dinosaur has long front legs, like long arms?', choices: [['🦕', 'Brachiosaurus'], ['🛡️', 'Stegosaurus'], ['👑', 'Tyrannosaurus']], answer: 0, hint: 'Listen for the part that says brachio.' },
      check6: { q: 'Rhino means nose, and cerat means horn. So what does rhinoceros mean?', choices: [['🦏', 'Nose horn'], ['🐟', 'River fish'], ['🏠', 'Roof lizard']], answer: 0, hint: 'Cerat is in Triceratops too. What did it mean there?' },
      tryEmoji: '🖍️',
      try4: 'Invent a dinosaur! Draw it, and give it a name that ends in saurus. Is it a Jumposaurus? A Sockosaurus?',
      try6: 'Invent a dinosaur and build its name from parts: tri for three, micro for small, brachio for arm, cerat for horn, saurus for lizard. Draw it and see if a grown-up can decode it.'
    }
  ];

  /* The molecules, in building order. slots: [atom, x, y] around the middle of the ring; bonds join
     slot numbers (2 = a double bond). */
  const MOLECULES = [
    { key: 'water', emoji: '💧', name: 'Water', formula: 'H₂O', slots: [['O', 0, 14], ['H', -62, -40], ['H', 62, -40]], bonds: [[0, 1, 1], [0, 2, 1]],
      ask: 'Water needs one red oxygen and two white hydrogens.', say4: 'Snap! You made water!', say6: 'Snap! H 2 O. Two hydrogens and one oxygen make water!' },
    { key: 'oxygen', emoji: '🌬️', name: 'Oxygen', formula: 'O₂', slots: [['O', -44, 0], ['O', 44, 0]], bonds: [[0, 1, 2]],
      ask: 'Now build oxygen, from the air we breathe. It needs two red oxygens.', say4: 'Snap! That is oxygen. You breathe it in!', say6: 'Snap! O 2. Two oxygen atoms make the oxygen gas that you breathe in.' },
    { key: 'co2', emoji: '🫧', name: 'Carbon dioxide', formula: 'CO₂', slots: [['C', 0, 0], ['O', -92, 0], ['O', 92, 0]], bonds: [[0, 1, 2], [0, 2, 2]],
      ask: 'Now build carbon dioxide, the gas in fizzy drinks. It needs one black carbon and two red oxygens.', say4: 'Snap! Carbon dioxide! It makes the bubbles in fizzy drinks, and you breathe it out.', say6: 'Snap! C O 2. Di means two, so carbon dioxide has two oxygens. You breathe it out.' },
    { key: 'methane', six: true, emoji: '🐄', name: 'Methane', formula: 'CH₄', slots: [['C', 0, 0], ['H', -72, -46], ['H', 72, -46], ['H', -72, 46], ['H', 72, 46]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
      ask: 'One more! Methane needs one black carbon and four white hydrogens.', say4: '', say6: 'Snap! Methane! Cows burp it out. One carbon holds on to four hydrogens.' }
  ];

  window.PARTS_DATA = {
    LABS, MOLECULES,
    greet4: 'Small parts can join to make something new! Atoms join to make molecules, and word parts join to make words. Let\'s build!',
    greet6: 'Small parts join to make something new! Build molecules out of atoms, and build science words out of root words. Then you can decode long words by yourself!',
    grown: [
      'The idea that ties this world together: a few small parts make a huge number of new things. Just over 100 kinds of atom make millions of molecules, and a small set of Greek and Latin word parts makes thousands of science words.',
      'Atoms have no colour. The colours follow the usual model colours: oxygen red, hydrogen white, carbon black. The sizes and distances are not to scale.',
      'Word parts are sometimes called root words, roots or combining forms. Strictly, uni, bi and tri are prefixes. For children, "word part" is enough.',
      'A child who cannot read yet can play every lab: each part has a picture and is read aloud. Ask "What does that part mean?" when you meet a long word in a book.',
      'Dinosaur names: stego is from the Greek for roof or cover, brachio from arm, tyranno from tyrant, saurus from lizard. Dinosaurs were reptiles but not lizards.',
      'Peeled orange test: check for allergies first. Small balls of playdough are not food; keep them away from younger children.',
      'Every lab asks for a guess first, then the child runs every test. The sticker comes after the explanation and one check question.'
    ]
  };
})();
