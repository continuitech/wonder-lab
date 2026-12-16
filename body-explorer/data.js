/* Body Heroes! data (Canadian English, zero em/en dashes, age 4 and age 6). */
(function () {
  'use strict';

  const ORGANS = [
    {
      id: 'heart', emoji: '❤️', name: 'Heart and Blood', short: 'Heart', colour: '#e11d48',
      sticker: { id: 'heart', emoji: '❤️', name: 'Heart Hero' },
      pinX: 162, pinY: 118,
      home: null,
      age4: {
        title: 'Lub-dub! Your Super Pump!',
        text: 'Put your hand on your chest. Feel that thump? Your heart is a strong muscle that pumps red blood all around your body, day and night!',
        fact: 'Your heart is about the same size as your closed fist, and it beats more than 100,000 times every single day!',
        steps: [
          'Step 1: Tired blood visits your lungs to pick up fresh oxygen from the air you breathe.',
          'Step 2: Lub-dub! Your heart squeezes bright red blood out to your whole body.',
          'Step 3: When you run and play, your heart pumps faster to bring your muscles extra oxygen!'
        ]
      },
      age6: {
        title: 'Four Chambers and the Blood Highway',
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
        title: 'Diaphragm, Ribs and Tiny Air Sacs',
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
      age4: {
        title: 'Zip! Your Thinking Boss!',
        text: 'Inside your hard skull sits your wrinkly brain! It sends super-fast tiny lightning messages along wires called nerves to help you think, laugh, and catch a ball!',
        fact: 'Even while you are fast asleep, your brain stays busy. It helps you remember the cool things you learned today!',
        steps: [
          'Step 1: Your fingers feel cold ice and zip a fast sense message up to your brain!',
          'Step 2: Your brain thinks in a flash and decides what to do.',
          'Step 3: Zip! Your brain sends a move message down to pull your hand back safe!'
        ]
      },
      age6: {
        title: 'Billions of Neurons and Lightning Messages',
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
      age4: {
        title: 'Window to the World!',
        text: 'The black dot in your eye is a little window called a pupil! In bright light it shrinks tiny to protect your eyes, and in a dark room it opens wide to let more light in!',
        fact: 'You have five main senses: sight with your eyes, hearing with your ears, smell with your nose, taste with your tongue, and touch with your skin. You have secret senses too, like balance!',
        steps: [
          'Step 1: Bright light shines in and your pupil shrinks small to keep your eye safe. Never look straight at the Sun!',
          'Step 2: In a dark room, your pupil opens wide to gather every bit of dim light.',
          'Step 3: Your eye sends a picture to your brain, and your ears catch sound waves too!'
        ]
      },
      age6: {
        title: 'Cornea, Dynamic Pupil, Lens and Retina',
        text: 'Light enters through your clear cornea and dark pupil opening, then your cornea and flexible lens bend it to focus on the retina at the back of your eye. Funny surprise: the picture lands upside down on your retina, and your brain flips it right side up!',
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
      age4: {
        title: 'Superhero White Blood Cells!',
        text: 'Tiny invisible germs sometimes get inside your body. Good news: superhero white blood cells patrol your blood to chase and gobble them up! Washing your hands with soap helps wash germs away before they get in!',
        fact: 'Scrubbing your hands with soap and water for 20 seconds, as long as singing Happy Birthday twice, washes germs right down the drain!',
        steps: [
          'Step 1: Uh-oh! Some green germs get inside. Your body knows just what to do!',
          'Step 2: Tiny tags stick to the germs while white blood cell heroes gobble them up!',
          'Step 3: Germs cleared! Your immune shield remembers them so it is even faster next time.'
        ]
      },
      age6: {
        title: 'White Blood Cells, Antibodies and Memory Shield',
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
      id: 'teeth', emoji: '🦷', name: 'Teeth and Brushing', short: 'Teeth', colour: '#0d9488',
      sticker: { id: 'teeth', emoji: '🦷', name: 'Sparkle Smile' },
      pinX: 150, pinY: 66,
      home: { id: 'glitter-germs', label: 'Glitter Germs: see why scrubbing works!' },
      age4: {
        title: 'Super-Hard Shiny Tooth Armour!',
        text: 'The shiny white outside of your teeth is super-hard armour called enamel! Sharp front teeth bite crunchy apples, flat back teeth squish veggies, and brushing morning and night sweeps sticky sugar bugs away!',
        fact: 'Children grow 20 wiggly baby teeth. They fall out one by one to make room for bigger grown-up teeth growing underneath. Grown-ups can have up to 32!',
        steps: [
          'Step 1: Strong white enamel covers every tooth, protecting the dentin and soft pink pulp inside.',
          'Step 2: Sticky snacks leave yellow plaque where tiny sugar bugs like to hide.',
          'Step 3: Swish, swish! A grown-up helps you brush for 2 minutes, morning and bedtime. Use a pea-sized dab of toothpaste and spit it out!'
        ]
      },
      age6: {
        title: 'Enamel, Dentin, Pulp and Plaque Defence',
        text: 'Tooth enamel is the hardest substance in the entire human body, even harder than bone! Front incisors slice food while wide back molars grind it. Bacteria feed on leftover sugar to make acid, so brushing twice a day with a pea-sized dab of fluoride toothpaste protects your enamel shield. Spit it out, and ask a grown-up to help.',
        fact: 'Beneath the white enamel sits yellow dentin, and right in the middle sits living pink pulp with tiny nerves and blood vessels!',
        steps: [
          'Step 1: Every tooth has three layers: outer enamel armour, middle dentin, and living pulp inside.',
          'Step 2: Sugar feeds plaque bacteria on teeth, which can soften enamel if not brushed away.',
          'Step 3: Two minutes of gentle brushing morning and night clears plaque and keeps gums healthy!'
        ]
      }
    },
    {
      id: 'stomach', emoji: '🍎', name: 'Stomach and Food', short: 'Tummy', colour: '#ea580c',
      sticker: { id: 'stomach', emoji: '🍎', name: 'Tummy Power' },
      pinX: 164, pinY: 168,
      home: null,
      age4: {
        title: 'Slosh! Your Tummy Food Mixer!',
        text: 'After you chew a yummy apple, it slides down a food tube into your stretchy tummy! Your tummy mixes it into warm smoothie soup so your body gets energy to jump and play!',
        fact: 'Your stomach sits mostly on the left side under your ribs, and it stretches bigger like a pouch when you eat lunch!',
        steps: [
          'Step 1: Chomp, chomp! Teeth mash food and it slides down your food tube into your tummy.',
          'Step 2: Slosh and churn! Warm tummy juices mix the food into energy soup.',
          'Step 3: Your long, twisty intestines soak up the good stuff from your food, so you can grow and play!'
        ]
      },
      age6: {
        title: 'Esophagus, Stomach Acid and Nutrient Absorption',
        text: 'Chewed food travels down your esophagus, through your chest, into your stomach on the left side. Muscular walls churn it with digestive juices, then your coiled small intestine absorbs nutrients into your bloodstream to fuel every cell.',
        fact: 'Unrolled from end to end, a grown-up small intestine is about 3 to 6 metres long, folded neatly inside your belly!',
        steps: [
          'Step 1: Waves of muscle squeeze chewed food down the esophagus into your stomach.',
          'Step 2: Digestive juices break food down into tiny nutrient pieces.',
          'Step 3: The small intestine absorbs fuel into your blood, filling your body energy tank!'
        ]
      }
    },
    {
      id: 'bones', emoji: '🦴', name: 'Bones and Muscles', short: 'Bones', colour: '#d97706',
      sticker: { id: 'bones', emoji: '🦴', name: 'Muscle Flexer' },
      pinX: 192, pinY: 146,
      home: { id: 'spaghetti-tower', label: 'Build a Strong Skeleton Tower!' },
      age4: {
        title: 'Strong Bones and Pulling Muscles!',
        text: 'Hard white bones inside you make a strong frame called a skeleton! Soft stretchy muscles hook onto your bones and pull them like strings so you can bend your arms, run, and hug!',
        fact: 'Muscles can only PULL, never push, so they work in buddy pairs: one pulls your arm up, and its buddy pulls your arm straight!',
        steps: [
          'Step 1: Hard bones hold you up tall, and bendy joints like your elbow let you fold.',
          'Step 2: Flex! Your front biceps muscle pulls short and thick to lift your arm up!',
          'Step 3: Straighten! Your back triceps buddy pulls to stretch your arm back out!'
        ]
      },
      age6: {
        title: 'Skeleton Framework and Paired Antagonist Muscles',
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

  const QUIZ = [
    {
      target: 'heart',
      q4: 'Which body hero goes lub-dub and pumps red blood to your fingers and toes?',
      q6: 'Which four-chambered muscle pumps low-oxygen blood to your lungs and oxygen-rich blood to your body?',
      choices: ['heart', 'stomach', 'bones']
    },
    {
      target: 'lungs',
      q4: 'Which two pink spongy balloons fill up when you take a deep breath in?',
      q6: 'Where do tiny air sacs called alveoli pass fresh oxygen into your blood?',
      choices: ['brain', 'lungs', 'teeth']
    },
    {
      target: 'brain',
      q4: 'Which wrinkly thinking boss inside your skull sends super-fast nerve sparks?',
      q6: 'Which organ uses 86 billion neurons to send movement commands down your spinal cord?',
      choices: ['heart', 'brain', 'immune']
    },
    {
      target: 'senses',
      q4: 'Which body window shrinks tiny in bright sun and opens wide in a dark room?',
      q6: 'Which organ focuses light upside down onto a retina so your brain can flip it upright?',
      choices: ['senses', 'lungs', 'stomach']
    },
    {
      target: 'immune',
      q4: 'Which superhero white blood cells chase and gobble up sneaky germs?',
      q6: 'Which body defence team uses Y-shaped antibodies and memory cells to fight germs?',
      choices: ['bones', 'teeth', 'immune']
    },
    {
      target: 'teeth',
      q4: 'Which shiny white armour needs brushing morning and bedtime to sweep sugar bugs away?',
      q6: 'Where is enamel, the hardest substance in the entire human body, found?',
      choices: ['teeth', 'senses', 'heart']
    },
    {
      target: 'stomach',
      q4: 'Which stretchy tummy mixer turns crunchy apples into warm energy soup?',
      q6: 'Which organ sits on your left side and churns food before the small intestine absorbs nutrients?',
      choices: ['lungs', 'stomach', 'brain']
    },
    {
      target: 'bones',
      q4: 'Which hard white frame and pulling buddy muscles help you lift your arm and jump?',
      q6: 'Which system uses rigid bone levers and paired biceps and triceps muscles to move?',
      choices: ['immune', 'bones', 'senses']
    }
  ];

  window.BODY_DATA = { ORGANS, QUIZ };
})();
