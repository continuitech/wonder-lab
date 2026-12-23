/* Body Heroes! data (Canadian English, zero em/en dashes, age 4 and age 6). */
(function () {
  'use strict';

  const ORGANS = [
    {
      id: 'heart', emoji: '❤️', name: 'Heart and Blood', short: 'Heart', colour: '#e11d48',
      sticker: { id: 'heart', emoji: '❤️', name: 'Heart Hero' },
      pinX: 162, pinY: 118,
      home: null,
      predict: { q: 'What does your heart do when you run fast?', choices: [['🐇', 'It beats faster'], ['🐢', 'It beats slower'], ['➖', 'Stays the same']], answer: 0 },
      try4: 'Jump up and down 10 times. Then put your hand on your chest. Can you feel your heart thumping?',
      try6: 'Put your hand on your chest and count the thumps while a grown-up counts slowly to 10. Now jump 20 times and count again. Which number is bigger?',
      tryEmoji: '🤸',
      check4: { q: 'What does your heart push around your body?', choices: [['🩸', 'Blood'], ['🌬️', 'Air'], ['🍎', 'Food']], answer: 0, hint: 'Look at the red lines moving in and out of the heart.' },
      check6: { q: 'Why did the heart pump faster when you tapped Run fast?', choices: [['💪', 'Muscles needed more oxygen'], ['🧊', 'The body was too cold'], ['😴', 'The heart was tired']], answer: 0, hint: 'Think about what hard-working legs need.' },
      age4: {
        title: 'Your Heart Is a Pump',
        text: 'Put your hand on your chest. Feel that thump? Your heart is a strong muscle that pumps red blood all around your body, day and night!',
        fact: 'Your heart is about the same size as your closed fist, and it beats more than 100,000 times every single day!',
        steps: [
          'Step 1: Tired blood visits your lungs to pick up fresh oxygen from the air you breathe.',
          'Step 2: Lub-dub! Your heart squeezes bright red blood out to your whole body.',
          'Step 3: When you run and play, your heart pumps faster to bring your muscles extra oxygen!'
        ]
      },
      age6: {
        title: 'The Four Rooms of Your Heart',
        text: 'Your heart has four rooms called chambers. The right side pumps low-oxygen blood to your lungs for fresh oxygen. The left side pumps bright cherry-red blood full of oxygen out to your brain and muscles.',
        fact: 'Real blood is always red, never blue! Low-oxygen blood is dark red, and oxygen-rich blood is bright red. Pictures only use blue as a map colour.',
        steps: [
          'Step 1: The right side of your heart sends dark-red, low-oxygen blood to the lungs.',
          'Step 2: Blood picks up fresh oxygen in the lungs and turns bright cherry red.',
          'Step 3: The strong left side pumps oxygen-rich blood around your body at about 95 beats a minute at rest, or about 155 when you run!'
        ]
      }
    },
    {
      id: 'lungs', emoji: '🫁', name: 'Lungs and Air', short: 'Lungs', colour: '#0284c7',
      sticker: { id: 'lungs', emoji: '🫁', name: 'Breath Master' },
      pinX: 120, pinY: 118,
      home: { id: 'straw-rocket', label: 'Blow a Straw Rocket!' },
      predict: { q: 'You take a big breath in. What do your lungs do?', choices: [['🎈', 'They get bigger'], ['🥜', 'They get smaller'], ['➖', 'Stay the same']], answer: 0 },
      try4: 'Put your hands on your tummy. Take a big, slow breath in. Feel your tummy puff out!',
      try6: 'Take a big breath and hum. Count how long you can hum before your air runs out. Can you beat it on your next try?',
      tryEmoji: '🌬️',
      check4: { q: 'What went into the lungs when you breathed in?', choices: [['🌬️', 'Air'], ['💧', 'Water'], ['🍎', 'Food']], answer: 0, hint: 'Take a breath. What can you feel on your nose?' },
      check6: { q: 'Which way did the diaphragm move when you breathed in?', choices: [['⬇️', 'Down'], ['⬆️', 'Up'], ['✋', 'It did not move']], answer: 0, hint: 'It has to make more room for your lungs.' },
      age4: {
        title: 'Breathe In, Breathe Out!',
        text: 'Your two pink lungs sit inside your chest like spongy balloons. When you take a big breath in, fresh air rushes down your windpipe to fill them up!',
        fact: 'A big muscle under your lungs, called the diaphragm, flattens and pulls down to help fresh air rush in!',
        steps: [
          'Step 1: Your breathing muscle, the diaphragm, pulls down and your ribs lift out to make room.',
          'Step 2: Whoosh! Fresh air rushes down your windpipe into both spongy lungs.',
          'Step 3: Relax and breathe out gently to let old air float back out!'
        ]
      },
      age6: {
        title: 'Tiny Air Sacs in Your Lungs',
        text: 'Your diaphragm muscle flattens downwards and your ribcage lifts outwards, creating space so air flows into millions of microscopic air sacs called alveoli. Oxygen passes into your blood and carbon dioxide leaves when you exhale.',
        fact: 'Your left lung is slightly smaller than your right lung so there is cozy room for your heart right beside it!',
        steps: [
          'Step 1: Your diaphragm contracts downwards and ribs lift to expand your chest.',
          'Step 2: Inside tiny alveoli sacs, oxygen hops into red blood cells and carbon dioxide hops out.',
          'Step 3: Your diaphragm relaxes upwards so used air flows smoothly back out.'
        ]
      }
    },
    {
      id: 'brain', emoji: '🧠', name: 'Brain and Nerves', short: 'Brain', colour: '#7c3aed',
      sticker: { id: 'brain', emoji: '🧠', name: 'Brain Spark' },
      pinX: 150, pinY: 42,
      home: { id: 'reaction-ruler', label: 'Test Your Reaction Speed!' },
      predict: { q: 'Your finger touches cold ice. Where does the message zoom first?', choices: [['🧠', 'Up to your brain'], ['❤️', 'To your heart'], ['✋', 'Stays in your finger']], answer: 0 },
      try4: 'Stand on one leg like a flamingo. Can you count to 5?',
      try6: 'Stand on one leg next to a grown-up and count how long you can stay up. Now try with your eyes closed. Which is harder?',
      tryEmoji: '🦩',
      check4: { q: 'Who told the hand to catch the ball?', choices: [['🧠', 'The brain'], ['❤️', 'The heart'], ['🫁', 'The lungs']], answer: 0, hint: 'Where did the yellow dot go before it came back to the hand?' },
      check6: { q: 'The signal went up to the brain. What came back down?', choices: [['✋', 'A message to move'], ['🧊', 'A cold feeling'], ['🩸', 'Fresh blood']], answer: 0, hint: 'Think about what the hand did next.' },
      age4: {
        title: 'Your Brain Is the Boss',
        text: 'Inside your hard skull sits your wrinkly brain! It sends super-fast tiny lightning messages along wires called nerves to help you think, laugh, and catch a ball!',
        fact: 'Even while you are fast asleep, your brain stays busy. It helps you remember the cool things you learned today!',
        steps: [
          'Step 1: Your fingers feel cold ice and zip a fast sense message up to your brain!',
          'Step 2: Your brain thinks in a flash and decides what to do.',
          'Step 3: Zip! Your brain sends a move message down to pull your hand back safe!'
        ]
      },
      age6: {
        title: 'Fast Messages Along Your Nerves',
        text: 'Your brain holds about 86 billion nerve cells called neurons. Sensory nerves carry messages from your skin, eyes, and ears to your brain. Touch messages travel up your spinal cord. Motor nerves send movement signals back to your muscles in a split second.',
        fact: 'Your fastest nerve signals zoom along at over 300 kilometres an hour, faster than a car on the highway!',
        steps: [
          'Step 1: Touch signals race up your spinal cord, and sight signals zip along your optic nerve, to your brain.',
          'Step 2: Different brain areas handle thinking, balance, and movement at the same time.',
          'Step 3: Motor nerves fire back down to your hand muscles so you can catch or let go!'
        ]
      }
    },
    {
      id: 'senses', emoji: '👁️', name: 'Eyes and Senses', short: 'Eyes', colour: '#0891b2',
      sticker: { id: 'senses', emoji: '👁️', name: 'Super Senses' },
      pinX: 138, pinY: 54,
      home: { id: 'pinhole-viewer', label: 'Build an Upside-Down Eye Viewer!' },
      predict: { q: 'You walk into a dark room. What does the black dot in your eye do?', choices: [['⚫', 'It opens wide'], ['▪️', 'It shrinks tiny'], ['➖', 'Stays the same']], answer: 0 },
      try4: 'With a grown-up, look at your eyes in a mirror. Cover them with your hands and count to 10. Now peek: watch the black dots shrink!',
      try6: 'Look at your eyes in a mirror in a dim room, then in a bright room. Where are the black dots biggest? Draw what you see.',
      tryEmoji: '👀',
      check4: { q: 'What did the black dot in the eye do in the bright sun?', choices: [['▪️', 'It got small'], ['⚫', 'It got big'], ['➖', 'It stayed the same']], answer: 0, hint: 'The sun was very bright. The eye had to keep some light out.' },
      check6: { q: 'What did your ear catch when the bell rang?', choices: [['〰️', 'Sound waves'], ['💡', 'Rays of light'], ['👃', 'Smells']], answer: 0, hint: 'It wiggled your tiny eardrum.' },
      age4: {
        title: 'The Black Dot in Your Eye',
        text: 'The black dot in your eye is a little window called a pupil! In bright light it shrinks tiny. In a dark room it opens wide to let more light in!',
        fact: 'You have five main senses: sight with your eyes, hearing with your ears, smell with your nose, taste with your tongue, and touch with your skin. You have secret senses too, like balance!',
        steps: [
          'Step 1: Bright light shines in and your pupil shrinks small to keep your eye safe. Never look straight at the Sun!',
          'Step 2: In a dark room, your pupil opens wide to gather every bit of dim light.',
          'Step 3: Your eye sends a picture to your brain, and your ears catch sound waves too!'
        ]
      },
      age6: {
        title: 'How Your Eye Makes a Picture',
        text: 'Light comes in through your clear cornea and the dark pupil. Your cornea and lens bend it onto the retina at the back of your eye. Surprise: the picture lands upside down, and your brain flips it the right way up!',
        fact: 'Sound waves travel into your ear canal and make your tiny eardrum vibrate, just like a cup-and-string telephone!',
        steps: [
          'Step 1: Your coloured iris muscles shrink the pupil in bright light and widen it in the dark.',
          'Step 2: The lens bends light to paint a crisp upside-down image onto the retina.',
          'Step 3: Signals race along the optic nerve so your brain flips the picture upright!'
        ]
      }
    },
    {
      id: 'immune', emoji: '🛡️', name: 'Germ Fighters', short: 'Immune', colour: '#059669',
      sticker: { id: 'immune', emoji: '🛡️', name: 'Germ Fighter' },
      pinX: 112, pinY: 162,
      home: { id: 'glitter-germs', label: 'Try the Glitter Germs Lab!' },
      predict: { q: 'Germs get inside. What do your white blood cells do?', choices: [['⚪', 'Gobble the germs up'], ['💤', 'Wait until you sleep'], ['🩹', 'Turn into a scab']], answer: 0 },
      try4: 'Go and wash your hands with soap. Sing Happy Birthday two times while you scrub!',
      try6: 'Wash your hands with soap. Scrub your thumbs, your nails and between your fingers, and count slowly to 20.',
      tryEmoji: '🧼',
      check4: { q: 'How can you get germs off your hands?', choices: [['🧼', 'Wash with soap and water'], ['👕', 'Wipe them on a shirt'], ['💨', 'Shake them in the air']], answer: 0, hint: 'What went splash and rinsed the germs away?' },
      check6: { q: 'What did the Y-shaped antibodies do to the germs?', choices: [['🏷️', 'They tagged them'], ['🍽️', 'They fed them'], ['🚪', 'They let them out']], answer: 0, hint: 'They stuck onto the germs. How did that help the white blood cells?' },
      age4: {
        title: 'Germ Fighters in Your Blood',
        text: 'Tiny germs sometimes get inside your body. Superhero white blood cells chase them and gobble them up! Washing your hands with soap helps stop germs getting in.',
        fact: 'Scrubbing your hands with soap and water for 20 seconds, as long as singing Happy Birthday twice, washes germs right down the drain!',
        steps: [
          'Step 1: Uh-oh! Some green germs get inside. Your body knows just what to do!',
          'Step 2: Tiny tags stick to the germs while white blood cell heroes gobble them up!',
          'Step 3: Germs cleared! Your immune shield remembers them so it is even faster next time.'
        ]
      },
      age6: {
        title: 'How Your Body Fights Germs',
        text: 'Your immune system guards you 24 hours a day. When germs enter, immune cells release Y-shaped proteins called antibodies that tag the invaders so big white blood cells called macrophages can swallow and clear them away.',
        fact: 'Memory cells remember germs you have fought before, which is also how vaccines safely train your immune team in advance!',
        steps: [
          'Step 1: Immune scouts spot foreign bacteria or viruses and trigger a defence signal.',
          'Step 2: Y-shaped antibodies lock onto the germs while white blood cells engulf them.',
          'Step 3: Memory cells stay on guard, and washing your hands with soap rinses lots of germs away before they get in!'
        ]
      }
    },
    {
      id: 'skin', emoji: '🖐️', name: 'Super Skin', short: 'Skin', colour: '#4f46e5',
      sticker: { id: 'skin', emoji: '🖐️', name: 'Skin Shield' },
      pinX: 194, pinY: 98,
      home: { id: 'glitter-germs', label: 'Glitter Germs: wash your skin shield!' },
      predict: { q: 'You run and play in the hot sun, and you get sweaty. What is sweat for?', choices: [['🌬️', 'It cools you down'], ['🧽', 'It cleans off dirt'], ['🔥', 'It warms you up']], answer: 0 },
      try4: 'Wet the back of one hand. Now blow on both hands. Which hand feels cooler?',
      try6: 'Look at your fingertips with a magnifying glass, or press a clean finger on a mirror to make a print. Can you find a loop, a swirl or an arch? Do any two fingers match?',
      tryEmoji: '🖐️',
      check4: { q: 'A scab is on your knee. What is it for?', choices: [['🩹', 'It covers the scrape'], ['🤏', 'It is there to pick'], ['🧦', 'It keeps your knee warm']], answer: 0, hint: 'A scab is your body\'s own bandage. What does a bandage do?' },
      check6: { q: 'How does sweat cool you down?', choices: [['💨', 'It dries and takes heat away'], ['🧊', 'It comes out icy cold'], ['🧱', 'It blocks the pores']], answer: 0, hint: 'Think about the drops on the skin. Where did they go, and what went with them?' },
      age4: {
        title: 'Your Skin Is a Super Shield',
        text: 'Your skin wraps all around you. It keeps water out and helps keep germs out! When you are hot, sweat comes out of tiny holes called pores. The sweat dries, and that cools you down. A scab is your body\'s own bandage, so do not pick it!',
        fact: 'Skin comes in many shades, and every shade is beautiful! Skin is also the biggest organ in your body. If a germ sneaks past it, your Germ Fighters are ready. You can meet them in the Germ Fighters lab!',
        steps: [
          'Step 1: Your skin wraps all around you, like a super shield.',
          'Step 2: Hot day! Sweat comes out of tiny pores. It dries and cools you down.',
          'Step 3: Got a scrape? A scab covers it like a bandage while your skin heals.'
        ]
      },
      age6: {
        title: 'Skin: Your Biggest Organ',
        text: 'Skin is the biggest organ in your body: a waterproof wrapper that helps keep germs out. When sweat dries, we say it evaporates, and it carries heat away. Under a scab, new skin grows. A colour called melanin gives skin its shade and helps protect it from the Sun. Some people have more melanin and some have less, and every shade is beautiful!',
        fact: 'Your skin keeps making new cells to replace the old ones, so its top layer is new about once a month! If germs get in through a scrape, white blood cells rush to help. Meet them in the Germ Fighters lab!',
        steps: [
          'Step 1: Your skin has three layers, with sweat glands, oil glands and hairs inside.',
          'Step 2: Sweat comes out of your pores and evaporates, and that carries heat away.',
          'Step 3: After a scrape, blood dries into a scab, and new skin grows underneath.'
        ]
      }
    },
    {
      id: 'teeth', emoji: '🦷', name: 'Teeth and Cavities', short: 'Teeth', colour: '#0d9488',
      sticker: { id: 'teeth', emoji: '🦷', name: 'Sparkle Smile' },
      pinX: 150, pinY: 66,
      home: { id: 'glitter-germs', label: 'Glitter Germs: see why scrubbing works!' },
      predict: { q: 'Tiny germs in your mouth eat sugar. What do they make that can wear a hole in your teeth?', choices: [['🧪', 'Sour acid'], ['🍬', 'Sticky sugar crust'], ['🫧', 'Soapy bubbles']], answer: 0 },
      try4: 'Look in a mirror with a grown-up. Can you count your front biting teeth and your flat back chewing teeth?',
      try6: 'Count your teeth in a mirror. How many are baby teeth and how many are bigger grown-up teeth? Then practise brushing every surface for 2 minutes with a grown-up!',
      tryEmoji: '🪞',
      check4: { q: 'What swept the sticky sugar off the teeth?', choices: [['🪥', 'The toothbrush'], ['🕒', 'Waiting a while'], ['🍬', 'More candy']], answer: 0, hint: 'What moved from side to side over the teeth?' },
      check6: { q: 'What did the sour acid do to the tooth?', choices: [['🕳️', 'It made a tiny hole'], ['🪨', 'It made it harder'], ['✨', 'It made it shine']], answer: 0, hint: 'Think about what showed up after you waited a while.' },
      age4: {
        title: 'Why Teeth Get Holes',
        text: 'Shiny white enamel is super-hard armour on your teeth! When sticky sugar stays on teeth, tiny mouth bacteria eat it and make sour acid. Over time, that acid can wear a tiny hole called a cavity! Brushing morning and bedtime sweeps plaque away before a hole can start. Brushing cannot fill a hole, so a dentist fixes it.',
        fact: 'Children grow 20 baby teeth, and grown-ups can have up to 32! A grown-up helps you brush for 2 minutes with a pea-sized dab of fluoride toothpaste, and you spit it out.',
        steps: [
          'Step 1: Sticky snacks leave yellow plaque where tiny mouth bacteria love to eat sugar.',
          'Step 2: Those bacteria make sour acid that softens enamel and can slowly wear a tiny cavity hole!',
          'Step 3: Swish, swish! Brushing for 2 minutes with fluoride toothpaste (spit it out!) sweeps plaque away and helps keep enamel strong. A hole that has started needs a dentist.'
        ]
      },
      age6: {
        title: 'How a Cavity Starts',
        text: 'Tooth enamel is the hardest material in your whole body, even harder than bone. Yet when bacteria living in sticky plaque feed on sugars and starches, they produce acid that pulls minerals out of enamel. Repeated acid attacks wear a tiny hole called a cavity, which can reach softer yellow dentin and sensitive pink pulp if not stopped early.',
        fact: 'Saliva helps wash away acid, and brushing twice a day with a pea-sized dab of fluoride toothpaste (with a grown-up helping, always spitting it out) helps rebuild enamel minerals. Regular dentist visits catch tiny cavities early!',
        steps: [
          'Step 1: Plaque bacteria feed on leftover sugars and starches clinging to tooth surfaces.',
          'Step 2: Acid demineralizes outer enamel, starting a tiny cavity that can deepen towards dentin and pulp.',
          'Step 3: Brushing twice daily with fluoride toothpaste, drinking water, and dentist checkups keep enamel tough. Brushing cannot fill a cavity: a dentist does that.'
        ]
      }
    },
    {
      id: 'stomach', emoji: '🍎', name: 'Digestion Journey', short: 'Digestion', colour: '#ea580c',
      sticker: { id: 'stomach', emoji: '🍎', name: 'Tummy Power' },
      pinX: 164, pinY: 168,
      home: null,
      predict: { q: 'You swallow a bite of apple. Where does it go after your throat?', choices: [['⬇️', 'Down to your belly'], ['🫁', 'Into your lungs'], ['❤️', 'To your heart']], answer: 0 },
      try4: 'Ask a grown-up if you can put your ear on their tummy. Can you hear it gurgle? That is digestion at work!',
      try6: 'At your next snack, count your chews before swallowing and notice how wet saliva softens the bite right in your mouth!',
      tryEmoji: '👂',
      check4: { q: 'What does your stomach do to your food?', choices: [['🥣', 'Mixes it into soup'], ['🧊', 'Keeps it cold'], ['🧱', 'Makes it hard']], answer: 0, hint: 'Slosh and churn! What does food look like after that?' },
      check6: { q: 'Where did the food go right after the stomach?', choices: [['🌀', 'The small intestine'], ['💧', 'The large intestine'], ['👄', 'The mouth']], answer: 0, hint: 'Follow the numbers in the picture. The stomach is number 3.' },
      age4: {
        title: 'The Five-Stop Food Journey',
        text: 'Digestion starts right in your mouth! Teeth chop food and wet spit (saliva) softens it. A food tube squeezes it down to your stretchy tummy, where warm juices mash it into soup. Your small intestine soaks up energy to grow and play, and your large intestine takes water back and packs the leftovers as poo!',
        fact: 'Your stomach sits mostly on the left side under your ribs. Muscles squeeze food down your food tube, so astronauts can swallow even while floating in space!',
        steps: [
          'Step 1: Mouth and food tube! Teeth chop food, saliva softens it, and muscles squeeze it down to your stomach.',
          'Step 2: Stomach and small intestine! Warm juices mix soft soup and your long coiled intestine soaks up energy!',
          'Step 3: Large intestine! Your body takes water back, and the leftovers become poo.'
        ]
      },
      age6: {
        title: 'From Mouth and Saliva to Large Intestine',
        text: 'Digestion is a five-stage assembly line. Teeth grind food while saliva begins breaking down starch. Muscle waves (peristalsis) push chewed food down your esophagus into your stomach, where acid and enzymes churn it into soft chyme. Your 3-to-6-metre small intestine absorbs nutrients into your blood, and your large intestine reabsorbs water and forms solid waste with help from friendly gut bacteria.',
        fact: 'Friendly gut bacteria living in your large intestine help break down tricky plant fibres and even make useful vitamins for your body!',
        steps: [
          'Step 1: Mouth and esophagus: chewing and saliva start digestion; peristalsis pushes food down to the stomach.',
          'Step 2: Stomach and small intestine: stomach acid and enzymes churn food; the small intestine absorbs nutrients into blood.',
          'Step 3: Large intestine: water is absorbed back into the body, and leftover fibre and bacteria leave as waste.'
        ]
      }
    },
    {
      id: 'bones', emoji: '🦴', name: 'Bones and Muscles', short: 'Bones', colour: '#d97706',
      sticker: { id: 'bones', emoji: '🦴', name: 'Muscle Flexer' },
      pinX: 192, pinY: 146,
      home: { id: 'spaghetti-tower', label: 'Build a Strong Skeleton Tower!' },
      predict: { q: 'You bend your arm up. What does the top muscle do?', choices: [['💪', 'Gets short and fat'], ['📏', 'Gets long and thin'], ['➖', 'Stays the same']], answer: 0 },
      try4: 'Bend your arm up and squeeze the top of it. Can you feel your muscle get fat and hard?',
      try6: 'Hold the top of your arm while you bend it and straighten it. Which way makes the muscle hard? Now feel the back of your arm.',
      tryEmoji: '💪',
      check4: { q: 'How do muscles move your bones?', choices: [['🪢', 'They pull them'], ['👐', 'They push them'], ['📏', 'They make them longer']], answer: 0, hint: 'Muscles work like strings on your bones.' },
      check6: { q: 'Which muscle made the arm straight again?', choices: [['🫱', 'The triceps'], ['💪', 'The biceps'], ['🤝', 'Both pulled together']], answer: 0, hint: 'One muscle bent the arm up. Its buddy did this job.' },
      age4: {
        title: 'Muscles Pull Your Bones',
        text: 'Hard bones make a strong frame inside you called a skeleton. Muscles hook onto your bones and pull them like strings, so you can bend, run and hug!',
        fact: 'Muscles can only PULL, never push, so they work in buddy pairs: one pulls your arm up, and its buddy pulls your arm straight!',
        steps: [
          'Step 1: Hard bones hold you up tall, and bendy joints like your elbow let you fold.',
          'Step 2: Flex! Your front biceps muscle pulls short and thick to lift your arm up!',
          'Step 3: Straighten! Your back triceps buddy pulls to stretch your arm back out!'
        ]
      },
      age6: {
        title: 'Muscles Work in Pairs',
        text: 'Your skeleton protects soft organs like your brain and heart and gives muscles sturdy levers to pull on. Because muscles only contract (pull) and cannot push, arm muscles work in pairs: biceps pull the forearm up, and triceps pull it straight again.',
        fact: 'A newborn baby has about 300 bones and soft bendy parts called cartilage! As you grow, many join together into 206 strong grown-up bones.',
        steps: [
          'Step 1: Bones act as rigid levers meeting at hinge joints like your elbow and knee.',
          'Step 2: Your biceps contracts shorter and thicker to pull your forearm upwards.',
          'Step 3: Your biceps relaxes while your triceps contracts to pull your arm straight!'
        ]
      }
    }
  ];

  /* Body Detective. Each round plays QUIZ_ROUND of these in a fresh order,
     with the choices shuffled. hint: a short clue after a wrong pick. */
  const QUIZ = [
    { target: 'heart', choices: ['heart', 'stomach', 'bones'],
      q4: 'Which body hero goes lub-dub and pumps your blood?',
      q6: 'Which muscle has four rooms and pumps blood to your lungs and body?',
      hint: 'Put your hand on your chest. What goes thump, thump?' },
    { target: 'lungs', choices: ['brain', 'lungs', 'teeth'],
      q4: 'Which two spongy balloons fill up when you breathe in?',
      q6: 'Where do tiny air sacs pass oxygen into your blood?',
      hint: 'Take a big breath. What fills up inside your chest?' },
    { target: 'brain', choices: ['heart', 'brain', 'immune'],
      q4: 'Which wrinkly boss inside your head does your thinking?',
      q6: 'Which organ sends messages down your spinal cord to move your muscles?',
      hint: 'It lives inside your hard skull.' },
    { target: 'senses', choices: ['senses', 'lungs', 'stomach'],
      q4: 'Which part of you has a black dot that opens wide in the dark?',
      q6: 'What focuses light upside down, so your brain has to flip the picture?',
      hint: 'You use them to see!' },
    { target: 'immune', choices: ['bones', 'teeth', 'immune'],
      q4: 'Which tiny heroes chase germs and gobble them up?',
      q6: 'Which team uses antibodies to tag germs?',
      hint: 'They fight germs, like a shield.' },
    { target: 'skin', choices: ['skin', 'lungs', 'bones'],
      q4: 'Which stretchy wrapper goes all around you and helps keep germs out?',
      q6: 'Which organ is the biggest one, and has three layers and tiny pores?',
      hint: 'Look at the back of your hand. What covers it?' },
    { target: 'teeth', choices: ['teeth', 'senses', 'heart'],
      q4: 'Which shiny white armour needs brushing morning and night?',
      q6: 'Where is enamel, the hardest stuff in your body?',
      hint: 'You bite with them, and you brush them!' },
    { target: 'stomach', choices: ['lungs', 'stomach', 'brain'],
      q4: 'Which stretchy bag mixes your food into soft soup?',
      q6: 'Which organ churns food with juices before the small intestine?',
      hint: 'It is in your tummy, under your ribs.' },
    { target: 'bones', choices: ['immune', 'bones', 'senses'],
      q4: 'Which hard frame and pulling muscles help you jump?',
      q6: 'Which team uses bones as levers and muscles in pairs?',
      hint: 'Bend your arm. What do you feel working?' }
  ];
  const QUIZ_ROUND = 5;

  // The end of a quiz round leads with something to do off the screen.
  const QUIZ_REAL = ['🤸', 'Do 10 star jumps, then put your hand on your chest. Can you feel your heart?'];

  window.BODY_DATA = { ORGANS, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
