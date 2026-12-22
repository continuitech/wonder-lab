/* Magnets & Circuits! data (window.MAGNET_DATA).
   Ages 4 and 6, Canadian English, zero em/en dashes.
   5 magnetism & electricity labs (poles, compass, circuit, conductors, electromagnet) + 5-question Magnet Detective quiz.
   Strict child safety: big fridge magnets only (never in mouths); AA batteries with a grown-up only (NEVER wall outlets). */
window.MAGNET_DATA = (function () {
  'use strict';

  const MAGNETS = [
    {
      id: 'poles',
      name: 'Push & Pull Poles',
      short: 'Poles',
      emoji: '🧲',
      colour: '#e11d48',
      pinX: 112,
      pinY: 82,
      job: 'Opposite magnet ends pull together; matching ends push apart!',
      where: 'Big fridge magnets, magnetic train toys, and cupboard latches',
      secret: 'North and South ATTRACT; North and North REPEL!',
      cool: 'Safety rule: only play with big magnets and NEVER put any magnet near your mouth!',
      sticker: { emoji: '🧲', name: 'Pole Pro', say: 'You mastered magnetic push and pull!' },
      predict: {
        q: 'What happens when you bring TWO North poles (N and N) close together?',
        choices: [['↔️', 'Push each other away'], ['🤝', 'Pull together'], ['➖', 'Nothing happens']],
        answer: 0
      },
      age4: {
        title: 'Invisible Push and Pull!',
        text: 'Every magnet has two ends: a North pole and a South pole! Put North next to South and CLICK, they pull together! Put two North ends face-to-face and WHOA, an invisible force pushes them apart!',
        fact: 'Safety rule: play with big magnets, with a grown-up. Magnets never go in your mouth. If one is ever swallowed, tell a grown-up right away!',
        steps: [
          'Two bar magnets rest side by side with North (red) and South (blue) poles.',
          'Bring North near South: opposite poles ATTRACT and snap right together!',
          'Flip one magnet so North faces North: matching poles REPEL and shove each other away!'
        ]
      },
      age6: {
        title: 'Opposites Pull, Matching Ends Push!',
        text: 'Every magnet has an invisible magnetic field looping from its North pole to its South pole. Opposite poles (N and S) pull together (attract), while matching poles (N and N, or S and S) push apart (repel)!',
        fact: 'Safety rule: swallowing magnets is very dangerous. Two swallowed magnets can pinch the inside of your tummy together. Use big magnets with a grown-up, keep them away from mouths, and tell a grown-up right away if one is swallowed.',
        steps: [
          'Invisible field lines flow out of each magnet\'s North pole and curve around to its South pole.',
          'Aligning North to South links their fields together, pulling both magnets snug.',
          'Forcing North toward North pushes their field lines against each other so the magnets repel!'
        ]
      },
      tryEmoji: '🧲',
      check4: { q: 'You put North next to South. What did the magnets do?', choices: [['🤝', 'They pulled together'], ['↔️', 'They pushed apart'], ['😴', 'They stayed still']], answer: 0, hint: 'Did those two ends go click, or did they go boing?' },
      check6: { q: 'Two North ends push apart. How can you make the magnets pull together?', choices: [['🔄', 'Turn one magnet around'], ['💪', 'Push them harder'], ['🐢', 'Move them slowly']], answer: 0, hint: 'Matching ends always push. What could you change about one magnet?' },
      try4: 'With a grown-up, test a big fridge magnet on three things in the kitchen: a fridge door, a wooden spoon, and a plastic cup. Which one sticks?',
      try6: 'With a grown-up, hold two big fridge magnets back-to-back and slowly slide one sideways to feel spots where they pull and spots where they push! Never put magnets in your mouth.',
      home: null
    },
    {
      id: 'compass',
      name: 'Compass and North',
      short: 'Compass',
      emoji: '🧭',
      colour: '#0284c7',
      pinX: 268,
      pinY: 82,
      job: 'Earth acts like a giant bar magnet that guides compasses North!',
      where: 'Hiking compasses, ship navigation, and glowing Northern Lights',
      secret: 'Swirling molten iron deep inside Earth makes a huge magnetic shield!',
      cool: 'Earth\'s magnetic shield also creates dancing green and purple auroras in the northern Canadian sky!',
      sticker: { emoji: '🧭', name: 'Compass Captain', say: 'You navigated with Earth\'s giant magnetic field!' },
      predict: {
        q: 'Why does a tiny compass needle always spin to point toward the North?',
        choices: [['🌍', 'Earth is a magnet'], ['🧊', 'North Pole has iron'], ['⭐', 'Pull from North Star']],
        answer: 0
      },
      age4: {
        title: 'Our Planet Is a Giant Magnet!',
        text: 'Deep down in the middle of Earth, swirling hot liquid iron turns our whole planet into a giant magnet! A compass needle is a tiny floating magnet that feels Earth\'s invisible pull and swings to point North!',
        fact: 'Earth\'s invisible magnetic shield also protects us from space wind and makes glowing green auroras dance in Canada\'s night sky!',
        steps: [
          'Swirling melted iron in Earth\'s outer core creates a giant invisible magnetic bubble around our planet.',
          'A tiny lightweight compass needle floats freely and feels Earth\'s magnetic field.',
          'Even if you turn around in circles, the compass needle spins back to point North!'
        ]
      },
      age6: {
        title: 'How a Compass Finds North',
        text: 'Swirling liquid iron in Earth\'s outer core generates a planet-sized magnetic field. A magnetized compass needle lines up with those field lines to show North, while high above us the field steers solar particles toward the poles to spark glowing auroras!',
        fact: 'Many migrating birds and sea turtles can sense Earth\'s magnetic field to find their way! Fun puzzle: the North end of a compass is pulled toward a south-type magnet pole hiding under the Arctic, because opposites attract.',
        steps: [
          'Churning liquid metal in Earth\'s outer core generates an enormous planetary magnetic field.',
          'Compass needles align along Earth\'s magnetic lines, reliably pointing toward Magnetic North.',
          'Near Canada\'s Arctic skies, the magnetic field channels solar particles into glowing green and violet auroras!'
        ]
      },
      tryEmoji: '🧭',
      check4: { q: 'Where did the red tip of the compass needle stop?', choices: [['⬆️', 'At the letter N'], ['⬇️', 'At the letter S'], ['🌀', 'It never stopped']], answer: 0, hint: 'Look at the compass. Which letter is next to the red tip?' },
      check6: { q: 'What is a compass needle?', choices: [['🧲', 'A tiny magnet'], ['🔋', 'A tiny battery'], ['🪵', 'A tiny stick of wood']], answer: 0, hint: 'The needle feels the pull of our giant Earth. What kind of thing can feel that pull?' },
      try4: 'Ask a grown-up to show you a real compass or phone compass app: spin slowly in a circle and watch the North arrow stay pointing the same way!',
      try6: 'With a grown-up, find North outside with a compass. Then find where the Sun comes up (East) and goes down (West). Point that way, but never look right at the Sun!',
      home: null
    },
    {
      id: 'circuit',
      name: 'Bulb & Switch Loop',
      short: 'Circuit',
      emoji: '💡',
      colour: '#f59e0b',
      pinX: 190,
      pinY: 152,
      job: 'Electricity flows only when the wire path makes a complete circle!',
      where: 'Flashlights, battery-powered toys, and bicycle headlights',
      secret: 'Closing a switch completes the loop; opening it stops the flow!',
      cool: 'Safety rule: only explore AA batteries with a grown-up. NEVER touch wall outlets or plugs!',
      sticker: { emoji: '💡', name: 'Circuit Spark', say: 'You closed the loop and lit up the bulb!' },
      predict: {
        q: 'Why does a flashlight turn OFF the instant you slide its switch open?',
        choices: [['🔓', 'Opens a gap in loop'], ['🔋', 'Drains battery empty'], ['💡', 'Covers the glass bulb']],
        answer: 0
      },
      age4: {
        title: 'Electricity Needs a Full Circle!',
        text: 'Inside a toy flashlight, an AA battery pushes electricity around a wire loop like race cars on a circular track! Close the switch and the bulb glows bright! Open the switch to make a gap, and the cars stop!',
        fact: 'Safety rules: NEVER touch wall outlets or plugs. That power is only for grown-ups. Small round button batteries are never toys: never put one in your mouth, and give any you find to a grown-up!',
        steps: [
          'An AA battery waits with wires leading to a bulb and an open switch gate.',
          'With the switch OPEN, there is a gap in the track, so electricity cannot jump across.',
          'Snap the switch CLOSED: electricity zips all the way around the complete loop and lights the bulb!'
        ]
      },
      age6: {
        title: 'Close the Loop, Light the Bulb!',
        text: 'The word circuit sounds like "circle" for a reason! Electrons pushed by a low-voltage AA battery need a continuous closed path from one battery terminal, through the light, and back to the other terminal. A switch simply opens or closes that path!',
        fact: 'Safety rules: toy labs use 1.5-volt AA batteries, with a grown-up. Never poke anything into a wall outlet. Button batteries are never toys: a swallowed one is an emergency, so tell a grown-up right away!',
        steps: [
          'An AA battery pushes tiny electric charges around a conductive wire loop.',
          'Opening the switch puts an insulating air gap in the loop, halting the current immediately.',
          'Closing the switch restores a complete circuit, sending energy through the lamp so it shines!'
        ]
      },
      tryEmoji: '🔦',
      check4: { q: 'What made the bulb light up?', choices: [['🔘', 'Closing the switch'], ['🚪', 'Opening the switch'], ['👆', 'Touching the bulb']], answer: 0, hint: 'Tap the switch again and watch the bulb.' },
      check6: { q: 'What kind of path does electricity need to light the bulb?', choices: [['⭕', 'A full loop with no gaps'], ['➡️', 'One wire, straight to the bulb'], ['✂️', 'A loop with one small gap']], answer: 0, hint: 'Look at the wire when the bulb is bright. Follow it with your finger.' },
      try4: 'Click a safe battery flashlight ON and OFF with a grown-up! Remember: you are closing and opening a tiny bridge inside!',
      try6: 'With a grown-up, unscrew a battery flashlight cap to spot the metal spring that touches the bottom of the battery to complete the circuit! Never open plugged-in devices.',
      home: { id: 'static-balloon', label: 'Try Static Balloon!' }
    },
    {
      id: 'conductors',
      name: 'Wires & Plastic Coats',
      short: 'Conductors',
      emoji: '🔌',
      colour: '#0d9488',
      pinX: 112,
      pinY: 222,
      job: 'Metals carry electricity easily; plastic and rubber block it safely!',
      where: 'Copper wires wrapped in colourful plastic coats everywhere',
      secret: 'Conductors let current zoom through; insulators keep hands safe!',
      cool: 'Copper metal is hidden inside charging cables, while rubber or plastic on the outside blocks shocks!',
      sticker: { emoji: '🛡️', name: 'Safety Wire Pro', say: 'You sorted conductors from safe insulators!' },
      predict: {
        q: 'Why are metal electrical wires always wrapped in colourful plastic or rubber coats?',
        choices: [['🛡️', 'Plastic blocks shocks'], ['💧', 'Only keeps wires dry'], ['⚡', 'Makes power go faster']],
        answer: 0
      },
      age4: {
        title: 'Metals Carry, Plastic Blocks!',
        text: 'Electricity zooms through metals like copper! We call metals CONDUCTORS. Rubber and plastic block it. We call those INSULATORS, and they coat wires to keep people safe!',
        fact: 'Always tell a grown-up if you ever see a chewed or cracked cord, and never touch bare wires or wall sockets!',
        steps: [
          'Our safe AA battery tester has a gap waiting for a test bridge.',
          'Place a rubber eraser in the gap: rubber is an INSULATOR that blocks electricity, so the bulb stays dark!',
          'Place a metal spoon in the gap: metal is a CONDUCTOR that lets electricity zip across and light the bulb!'
        ]
      },
      age6: {
        title: 'Why Wires Wear Coats',
        text: 'Metals like copper and aluminum have loosely held electrons that flow easily, making them great conductors. Rubber, plastic, glass, and dry wood hold their electrons tightly, making them insulators that wrap wires so electricity stays safely inside!',
        fact: 'Water with dissolved minerals conducts electricity too, which is why we ALWAYS keep wet hands and bathtubs far away from electrical appliances!',
        steps: [
          'A low-voltage AA test circuit has two clips separated by a small gap.',
          'Testing rubber or plastic blocks the current: insulators keep electricity safely contained.',
          'Testing a metal spoon closes the circuit and lights the bulb: conductors carry electricity right where we need it!'
        ]
      },
      tryEmoji: '🔍',
      check4: { q: 'What did you put in the gap to light the bulb?', choices: [['🥄', 'The metal spoon'], ['🧽', 'The rubber'], ['💨', 'Nothing at all']], answer: 0, hint: 'Test them both again and watch the bulb.' },
      check6: { q: 'Rubber kept the bulb dark. Which of these would keep it dark too?', choices: [['🥤', 'A plastic straw'], ['🔑', 'A metal key'], ['🪙', 'A copper coin']], answer: 0, hint: 'Rubber blocks electricity. What did the metal spoon do?' },
      try4: 'Look with your eyes (hands off wall plugs!) at a lamp cord or toy charger with a grown-up: spot the smooth plastic insulator coat protecting the metal wire inside!',
      try6: 'Go on an eyes-only safety check with a grown-up: spot three places where rubber or plastic keeps electricity away from fingers, like a lamp cord, a plug, or a light switch!',
      home: null
    },
    {
      id: 'electromagnet',
      name: 'Magnet Crane',
      short: 'Electromagnet',
      emoji: '🏗️',
      colour: '#7c3aed',
      pinX: 268,
      pinY: 222,
      job: 'Electricity coiled around iron makes a magnet you can turn ON and OFF!',
      where: 'Recycling scrapyard cranes, doorbells, speakers, and fast maglev trains',
      secret: 'Power ON picks up heavy steel; power OFF drops it cleanly!',
      cool: 'Super-fast maglev trains float slightly above their tracks using giant computer-controlled electromagnets!',
      sticker: { emoji: '🏗️', name: 'Magnet Crane Boss', say: 'You switched a giant electromagnet ON and OFF!' },
      predict: {
        q: 'Why do scrapyard cranes use an electromagnet instead of a regular fridge magnet?',
        choices: [['🔘', 'Turn OFF to drop steel'], ['🧲', 'Sticks to plastic too'], ['🔋', 'Works without power']],
        answer: 0
      },
      age4: {
        title: 'A Magnet With an ON/OFF Switch!',
        text: 'How do you make a steel car let go of a giant crane magnet? Use an ELECTROMAGNET! Wrap wire around iron and flip the switch ON to pick up heavy metal. Swing over the truck, flip the switch OFF, and CLANK, it drops cleanly!',
        fact: 'Tiny electromagnets even live inside speakers and headphones, pushing air back and forth to play your favourite songs!',
        steps: [
          'A coiled iron crane disc hangs over scrap metal with its power switch OFF: zero pull!',
          'Flip the switch ON: electricity spirals through the coil, creating a strong magnet that lifts the steel!',
          'Swing over the recycling bin and flip the switch OFF: the magnetism vanishes and the metal drops!'
        ]
      },
      age6: {
        title: 'Electricity Makes a Magnet',
        text: 'Whenever electric current flows through a coil of wire wrapped around an iron core, it creates a magnetic field: an electromagnet! Unlike permanent magnets, you can switch it ON to lift tonnes of scrap steel and OFF to release it instantly!',
        fact: 'Electromagnets power electric motors, doorbells, MRI medical scanners, and floating high-speed maglev trains!',
        steps: [
          'With the circuit open, the iron core has no magnetic field and cannot pick up steel scrap.',
          'Closing the switch sends current spiralling around the iron core, aligning it into a powerful magnet!',
          'Opening the switch collapses the magnetic field immediately, dropping the lifted scrap right on target!'
        ]
      },
      tryEmoji: '🏗️',
      check4: { q: 'When did the steel stick to the crane?', choices: [['⚡', 'When the power was on'], ['💤', 'When the power was off'], ['🕒', 'All the time']], answer: 0, hint: 'Tap the switch again and watch the steel.' },
      check6: { q: 'What turned the crane into a magnet?', choices: [['⚡', 'Electricity in the wire coil'], ['🔩', 'The heavy steel'], ['🏗️', 'The long yellow arm']], answer: 0, hint: 'What starts to flow when you flip the switch?' },
      try4: 'Pretend to be a scrapyard crane! Hold a toy car tight when a grown-up shouts "SWITCH ON!" and gently drop it onto a pillow when they shout "SWITCH OFF!"',
      try6: 'Think of 3 things at home that spin or move with electricity, like a fan or a washing machine. Most of them have an electric motor, and every motor has electromagnets inside!',
      home: null
    }
  ];

  const QUIZ = [
    {
      target: 'poles',
      choices: ['poles', 'circuit', 'conductors'],
      q4: 'Which one pushes two North ends apart and snaps North and South together?',
      q6: 'Which rule explains why opposite magnetic ends attract while matching ends repel?',
      hint: 'Think of two bar magnets with red North and blue South ends!'
    },
    {
      target: 'compass',
      choices: ['compass', 'electromagnet', 'poles'],
      q4: 'Which one feels Earth\'s giant invisible magnet and always points North?',
      q6: 'Which tool aligns with the planetary magnetic field created by swirling liquid iron in Earth\'s core?',
      hint: 'Hikers and ship captains use its spinning needle to find North!'
    },
    {
      target: 'circuit',
      choices: ['circuit', 'compass', 'poles'],
      q4: 'Which one needs a closed circle from an AA battery to make a light bulb shine?',
      q6: 'What must be completely closed by a switch so current can travel from a battery through a lamp and back?',
      hint: 'Its name sounds just like the word circle!'
    },
    {
      target: 'conductors',
      choices: ['conductors', 'electromagnet', 'compass'],
      q4: 'Which lab shows why metal wires wear thick plastic or rubber safety coats?',
      q6: 'Which pair describes metals that let electricity flow easily and rubber or plastic coatings that block it?',
      hint: 'Copper lets electricity zoom; rubber blocks shocks!'
    },
    {
      target: 'electromagnet',
      choices: ['electromagnet', 'circuit', 'conductors'],
      q4: 'Which crane magnet turns ON to lift scrap metal and OFF to drop it into a truck?',
      q6: 'Which switchable magnet uses coiled electric current around an iron core so it can lift and release steel?',
      hint: 'Regular fridge magnets stay stuck forever, but this one has an ON/OFF switch!'
    }
  ];

  const QUIZ_ROUND = 5;
  const QUIZ_REAL = ['🧲', 'Go on an eyes-only Magnet & Safety walk at home with a grown-up: spot one fridge magnet, one battery flashlight, and one plastic-coated power cord (never touch wall outlets)!'];

  return { MAGNETS, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
