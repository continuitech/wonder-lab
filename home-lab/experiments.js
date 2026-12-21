/* Home Lab experiment data. Ages 4 (little) and 6 (big).
   To add an experiment: copy one block, give it a new unique id, and keep
   kid text short (one idea per sentence; it is read aloud).
   Fields:
     id, cat (key of LAB_CATS), emoji, title, kid (one line, read aloud)
     time, mess (1 to 3)
     mats: [[emoji, name], ...]
     predict: { q, choices: [[emoji, label], ...], answer: index or null (null = open question, no right answer) }
     steps: [[emoji, text, { countdown: n }?], ...]   (kid-facing, read aloud)
     why4, why6: the reason, for each age
     job4, job6: the job for each child
     talk: questions for the grown-up to ask
     safety, more: grown-up notes and a follow-up idea
     hero: id of a Science Hero this links to, or null */
window.LAB_CATS = {
  fizz:   { label: 'Fizz & Colour', emoji: '🫧', color: '#db2777' },
  water:  { label: 'Water',         emoji: '💧', color: '#0284c7' },
  move:   { label: 'Fall & Roll',   emoji: '⚽', color: '#ea580c' },
  fly:    { label: 'Build & Fly',   emoji: '🚀', color: '#7c3aed' },
  light:  { label: 'Light & Zap',   emoji: '🌈', color: '#ca8a04' },
  nature: { label: 'Nature',        emoji: '🌱', color: '#16a34a' }
};

window.EXPERIMENTS = [
{
  id: 'volcano', cat: 'fizz', emoji: '🌋', title: 'Fizzing Volcano',
  kid: 'Build a little volcano from a cup. What will baking soda and vinegar do?',
  time: '15 min', mess: 3,
  mats: [['🥄', 'Baking soda'], ['🍶', 'Vinegar'], ['🥤', 'A cup or small bottle'], ['🧴', 'Dish soap'], ['🎨', 'Food colouring'], ['🍽️', 'A tray']],
  predict: { q: 'What will happen when we pour vinegar on the baking soda?', choices: [['🫧', 'Big foamy bubbles'], ['💧', 'Nothing, just wet'], ['🪨', 'Turns hard like dough']], answer: 0 },
  steps: [
    ['🍽️', 'Put the cup on a tray. This is our volcano.'],
    ['🥄', 'Scoop two spoons of baking soda into the cup.'],
    ['🎨', 'Add a squirt of soap and some drops of colour.'],
    ['🔢', 'Get ready. Count down with me!', { countdown: 5 }],
    ['🍶', 'Pour in the vinegar. Stand back!'],
    ['👀', 'Watch it fizz! Shall we try again with more baking soda?']
  ],
  why4: 'Baking soda and vinegar make lots of tiny gas bubbles. The soap turns the bubbles into foam!',
  why6: 'Vinegar is an acid and baking soda is a base. When they mix, they make a gas called carbon dioxide, the same gas that makes fizzy drinks bubble. The soap traps the gas as foam.',
  job4: 'Scoop the baking soda and do the big pour after the countdown.',
  job6: 'Change one thing each time, more soda or more vinegar, and find out which makes the biggest eruption.',
  talk: ['Where did the bubbles come from?', 'What else fizzes?', 'Why should we change only one thing at a time?'],
  safety: 'Do it on a tray or outside. Never put a lid or cork on the cup or bottle. Vinegar stings eyes: sunglasses make great lab goggles.',
  more: 'Build a mountain around the cup with playdough or wet sand.', hero: null
},
{
  id: 'raisins', cat: 'fizz', emoji: '🍇', title: 'Dancing Raisins',
  kid: 'Can raisins dance? Try them in fizzy water and in plain water!',
  time: '10 min', mess: 1,
  mats: [['🥛', 'Two clear glasses'], ['🫧', 'Fizzy water or clear soda'], ['🍇', 'Raisins'], ['💧', 'Plain water']],
  predict: { q: 'Which glass will make the raisins dance?', choices: [['🫧', 'The fizzy water'], ['💧', 'The plain water'], ['🤝', 'Both the same']], answer: 0 },
  steps: [
    ['🥛', 'Fill one glass with fizzy water and one with plain water.'],
    ['🍇', 'Drop five raisins into each glass.'],
    ['👀', 'Watch the fizzy glass. What are the raisins doing?'],
    ['🔢', 'Count how many times one raisin goes up!'],
    ['🍝', 'Try a few short pieces of dry spaghetti too. Do they dance?']
  ],
  why4: 'Bubbles stick to the raisins like tiny balloons and lift them up. At the top the bubbles pop, and down they go!',
  why6: 'Gas bubbles grab onto the wrinkly raisin. Together they are lighter than the water, so they rise. At the top the bubbles pop and the raisin sinks again, round and round.',
  job4: 'Drop in the raisins and count the trips up.',
  job6: 'Test four small things, like a raisin, pasta, corn and rice, and rank the best dancers.',
  talk: ['Why didn\'t they dance in plain water?', 'What happens when the fizz runs out?'],
  safety: 'Raisins and small pieces are a choking risk for toddlers. Nobody drinks the test water.',
  more: 'Leave the glass for an hour. Are they still dancing?', hero: null
},
{
  id: 'magic-milk', cat: 'fizz', emoji: '🎆', title: 'Magic Milk Fireworks',
  kid: 'Drop colours into milk, then touch it with soap. What will happen?',
  time: '10 min', mess: 2,
  mats: [['🥛', 'Whole milk'], ['🍽️', 'A plate'], ['🎨', 'Food colouring'], ['🧴', 'Dish soap'], ['🖌️', 'A cotton swab or paintbrush']],
  predict: { q: 'What will the colours do when soap touches the milk?', choices: [['🎆', 'Zoom and swirl'], ['😴', 'Stay still'], ['⬇️', 'Sink to the bottom']], answer: 0 },
  steps: [
    ['🥛', 'Pour milk into the plate, just enough to cover it.'],
    ['🎨', 'Add drops of different colours near the middle.'],
    ['🧴', 'Dip the cotton swab in soap.'],
    ['🔢', 'Ready? Countdown!', { countdown: 3 }],
    ['👆', 'Touch the middle of the milk and hold it still.'],
    ['🎆', 'Wow! Watch the colour fireworks!']
  ],
  why4: 'The soap pushes the milk around and makes the colours dance.',
  why6: 'Milk has fat in it. Soap grabs the fat and breaks the stretchy skin on top of the milk, so the milk rushes away and carries the colours with it.',
  job4: 'Drop in the colours and do the soap touch.',
  job6: 'Try skim milk too. Which milk makes bigger fireworks? Why might that be?',
  talk: ['Why did the colours move without stirring?', 'What does soap do to greasy plates?'],
  safety: 'Nobody drinks the milk after the test.',
  more: 'Touch with soap again in a new place. Do the fireworks start again?', hero: null
},
{
  id: 'invisible-ink', cat: 'fizz', emoji: '🕵️', title: 'Secret Agent Ink',
  kid: 'Write a secret message with lemon juice. Then a grown-up warms it. What will happen?',
  time: '20 min', mess: 1,
  mats: [['🍋', 'Lemon juice'], ['🖌️', 'A cotton swab or paintbrush'], ['📄', 'White paper'], ['♨️', 'An iron (or a hair dryer), for the grown-up']],
  predict: { q: 'What will happen to the lemon writing when a grown-up warms it?', choices: [['🟫', 'Turns brown and appears'], ['🫥', 'It stays invisible'], ['⬜', 'Turns bright white']], answer: 0 },
  steps: [
    ['🍋', 'Dip the cotton swab in lemon juice.'],
    ['✍️', 'Draw a secret picture or write your name.'],
    ['⏳', 'Let it dry. It disappears!'],
    ['🧑', 'Grown-up job: warm the paper. A warm iron works best. A hair dryer on hot, held close, is slower and fainter.'],
    ['🕵️', 'Look! Your secret message appears!']
  ],
  why4: 'Lemon juice is invisible when it dries. Heat turns it brown, so your secret shows up!',
  why6: 'Lemon juice has sugars and acid in it. Heat turns them brown before the plain paper, a bit like toast. Real spies used tricks like this.',
  job4: 'Draw a treasure map or your name. Watch the reveal.',
  job6: 'Write a secret word, or a number code where A is 1 and B is 2, for your brother to solve.',
  talk: ['Why did it turn brown?', 'How else could you send a secret message?'],
  safety: 'Grown-ups do all the heating, and the iron stays with the grown-up. Never use a flame, candle or stove, and never leave paper on something hot.',
  more: 'Make a treasure hunt with secret clues. A grown-up warms each clue to show the next one.', hero: null
},
{
  id: 'walking-water', cat: 'water', emoji: '🧻', title: 'Walking Water',
  kid: 'Join cups of coloured water with paper towel bridges. What will happen to the empty cups?',
  time: '10 min, then watch', mess: 2,
  mats: [['🥛', 'Five clear cups'], ['🧻', 'Paper towels'], ['🎨', 'Red, yellow and blue colouring'], ['💧', 'Water']],
  predict: { q: 'What will happen to the empty cups?', choices: [['🌈', 'New colours fill them'], ['🫙', 'They stay empty'], ['💧', 'Only clear water moves']], answer: 0 },
  steps: [
    ['🥛', 'Line up the cups. Fill every other cup with water.'],
    ['🎨', 'Make one red, one yellow and one blue.'],
    ['🧻', 'Fold paper towels into bridges from cup to cup.'],
    ['⏰', 'Now wait and watch. Check again after lunch!'],
    ['👀', 'What colours appeared in the empty cups?']
  ],
  why4: 'Water can climb up through tiny holes in the paper. When two colours meet, they mix!',
  why6: 'Water creeps through the tiny gaps in paper. This is called capillary action. Plants also pull water up through tiny tubes, from their roots all the way up to their leaves.',
  job4: 'Name the colours and guess the mixes: red and yellow make what?',
  job6: 'Draw the cups at the start, after one hour, and the next morning.',
  talk: ['How do plants drink?', 'Would thick paper be faster or slower?'],
  safety: 'Food colouring stains. Put a towel underneath.',
  more: 'Put a white flower or a celery stick in coloured water overnight.', hero: null
},
{
  id: 'sink-float', cat: 'water', emoji: '🛁', title: 'Sink or Float?',
  kid: 'Guess which things sink and which float, then test them!',
  time: '20 min', mess: 2,
  mats: [['🪣', 'A big bowl of water'], ['🍎', 'An apple'], ['🪨', 'A small stone'], ['🥄', 'A spoon'], ['🧽', 'A sponge'], ['🧸', 'Bath toys'], ['🪙', 'Coins'], ['📃', 'Kitchen foil']],
  predict: { q: 'Will a big apple sink or float?', choices: [['🛟', 'Float'], ['⬇️', 'Sink']], answer: 0 },
  steps: [
    ['🪣', 'Fill a big bowl or the bath with water.'],
    ['🤔', 'Hold up each thing. Sink or float? Everyone guesses!'],
    ['💦', 'Drop it in gently. Were you right?'],
    ['🍎', 'Now test the apple!'],
    ['⛵', 'Squeeze foil into a tight, hard ball. Does it sink or float? Now shape a new piece into a boat. Does the boat float?']
  ],
  why4: 'Some things are heavy for their size and sink. A boat shape pushes lots of water away, and the water pushes it back up!',
  why6: 'Floating depends on how heavy something is for its size, and on its shape. A boat spreads out and pushes away lots of water, and the water pushes back up. That is how giant steel ships float.',
  job4: 'Sort everything into a sink pile and a float pile.',
  job6: 'Count how many coins your foil boat holds before it sinks. Try to beat your record.',
  talk: ['Why does a giant ship float but a tiny coin sinks?', 'Is heavy always the same as sinking?'],
  safety: 'Always stay with children near water, even a bowl or a bath. Coins are a choking risk for toddlers.',
  more: 'Try an egg in plain water, then in very salty water.', hero: 'archimedes'
},
{
  id: 'rising-water', cat: 'water', emoji: '🥤', title: 'Stone Drop Challenge',
  kid: 'Drop stones into a glass of water, just like Archimedes. What will the water do?',
  time: '10 min', mess: 2,
  mats: [['🥛', 'A tall clear glass'], ['💧', 'Water'], ['🪨', 'Small stones'], ['🏷️', 'Tape'], ['🍽️', 'A tray']],
  predict: { q: 'When we drop stones in, what will the water do?', choices: [['⬆️', 'Go up'], ['⬇️', 'Go down'], ['😐', 'Stay the same']], answer: 0 },
  steps: [
    ['🥛', 'Fill the glass half full and stand it on a tray.'],
    ['🏷️', 'Put a piece of tape where the water is.'],
    ['🪨', 'Drop in one stone. Did the water move?'],
    ['🔢', 'Keep adding stones, and count them.'],
    ['🌊', 'How many stones until it spills over?']
  ],
  why4: 'The stones push the water out of the way, so the water climbs up!',
  why6: 'Two things can\'t be in the same place at once. Each stone pushes away its own size of water. The story says Archimedes used this idea to test a king\'s crown.',
  job4: 'Drop the stones in one by one and count out loud.',
  job6: 'Guess how many stones it takes to overflow, then test. Mark each new level with tape.',
  talk: ['What happens to the bath water when you climb in?', 'Does a big stone push the water up more than a small one?'],
  safety: 'Small stones are a choking risk for toddlers. Wipe up spills so nobody slips.',
  more: 'Try one big stone and one small stone. Which makes the water jump more?', hero: 'archimedes'
},
{
  id: 'scaredy-pepper', cat: 'water', emoji: '🧂', title: 'Scaredy Pepper',
  kid: 'Shake pepper on water. Then touch it with a clean finger, and with a soapy finger!',
  time: '5 min', mess: 1,
  mats: [['🍽️', 'A plate'], ['💧', 'Water'], ['🧂', 'Black pepper'], ['🧴', 'Dish soap']],
  predict: { q: 'Which finger will make the pepper rush away?', choices: [['🧴', 'The soapy finger'], ['👆', 'The clean finger'], ['🤝', 'Both of them']], answer: 0 },
  steps: [
    ['🍽️', 'Put a little water on the plate.'],
    ['🧂', 'Shake pepper all over the top.'],
    ['👆', 'Touch it with a clean finger. Did anything happen?'],
    ['🧴', 'Now dip your finger in soap.'],
    ['🔢', 'Countdown!', { countdown: 3 }],
    ['👆', 'Touch the middle. Whoosh!']
  ],
  why4: 'Soap breaks the skin on top of the water, and the pepper zooms away. Soap also grabs the dirt and germs on your hands so water can wash them off!',
  why6: 'Water has a stretchy skin on top called surface tension. Soap breaks it in the middle, so the water at the edges pulls the pepper away, like a trampoline snapping back.',
  job4: 'Be the soap finger. Pretend the pepper is germs running away!',
  job6: 'Explain why we wash hands with soap. Test cinnamon or glitter instead of pepper.',
  talk: ['Why does soap help clean dirty hands?', 'Have you seen bugs that can walk on water?'],
  safety: 'Keep pepper away from eyes and noses.',
  more: 'Float a paperclip carefully on water, then add a drop of soap.', hero: 'fleming'
},
{
  id: 'glitter-germs', cat: 'water', emoji: '✨', title: 'Glitter Germs',
  kid: 'Pretend glitter is germs, then find out what really washes them off!',
  time: '15 min', mess: 2,
  mats: [['✨', 'Glitter'], ['🧴', 'Hand lotion or a little cooking oil'], ['🧼', 'Soap'], ['🚰', 'A sink']],
  predict: { q: 'Will plain water wash all the glitter germs off?', choices: [['💧', 'Yes, all gone'], ['🧼', 'No, we need soap']], answer: 1 },
  steps: [
    ['🧴', 'Rub a little lotion on your hands.'],
    ['✨', 'Sprinkle a pinch of glitter germs on your hands.'],
    ['🤝', 'Shake hands with a grown-up. Did the germs jump across?'],
    ['💧', 'Wash with water only. Look closely: are the germs gone?'],
    ['🧼', 'Now wash with soap, and count to twenty. What happened?']
  ],
  why4: 'Water alone slides off. Soap grabs the sticky germs so the water can wash them away. Real germs are too tiny to see, so we wash with soap!',
  why6: 'Germs stick to the oils on our skin, and water alone cannot lift oil. Soap grabs oil with one end and water with the other, so it pulls the germs off and down the drain. Louis Pasteur helped show that germs cause spoiled food and sickness.',
  job4: 'Be the germ spreader: shake hands and touch a toy, then look for glitter.',
  job6: 'Count how many places the glitter germs spread to in one minute.',
  talk: ['Where did the glitter germs go when you shook hands?', 'Why do we wash hands before eating?'],
  safety: 'Use a tiny pinch, never blow on it, and keep it away from eyes and mouths. Wipe up spills so nobody slips.',
  more: 'Sneeze-test: spray a little water from a spray bottle and see how far the drops go. That is why we sneeze into our elbows!', hero: 'pasteur'
},
{
  id: 'ice-melt', cat: 'water', emoji: '🧊', title: 'Ice Melt Race',
  kid: 'Race two ice cubes. Can salt make ice melt faster?',
  time: '20 min', mess: 1,
  mats: [['🧊', 'Ice cubes'], ['🍽️', 'Two plates'], ['🧂', 'Salt'], ['⏱️', 'A clock or timer']],
  predict: { q: 'Which ice cube will melt faster?', choices: [['🧊', 'The plain one'], ['🧂', 'The salty one'], ['🤝', 'Both melt the same']], answer: 1 },
  steps: [
    ['🍽️', 'Put one ice cube on each plate.'],
    ['🧂', 'Sprinkle salt on one ice cube. Leave the other plain.'],
    ['👀', 'Watch closely. Can you hear any crackles?'],
    ['⏱️', 'Check every five minutes. Which one is getting smaller?'],
    ['🏆', 'Which ice cube won the melting race?']
  ],
  why4: 'Salt helps ice melt, even when it is cold. That is why trucks put salt on icy roads in winter!',
  why6: 'Salt mixes into the thin layer of water on the ice and stops it from freezing again, so the ice keeps melting even though it is cold. In Canada, salt trucks spread salt on icy roads to make them safer.',
  job4: 'Do the salt sprinkle and check the race.',
  job6: 'Try sugar on a third ice cube. Does it work like salt?',
  talk: ['Why do roads get salted in winter?', 'What else could make ice melt faster?'],
  safety: 'Salty ice gets very cold: don\'t hold it for long. Not for eating.',
  more: 'Float an ice cube in a glass of water, lay a wet string on top, sprinkle salt over it, wait a minute or two, then lift the cube with the string!', hero: null
},
{
  id: 'ball-drop', cat: 'move', emoji: '⚖️', title: 'Heavy or Light Drop Race',
  kid: 'Drop a heavy bottle and a light bottle together. Which lands first?',
  time: '10 min', mess: 1,
  mats: [['🧴', 'Two same plastic bottles with lids'], ['💧', 'Water'], ['📄', 'Two sheets of paper']],
  predict: { q: 'Which bottle will land first?', choices: [['🏋️', 'The full, heavy one'], ['🪶', 'The empty, light one'], ['🤝', 'Both together']], answer: 2 },
  steps: [
    ['💧', 'Fill one bottle with water. Leave one empty. Put the lids on tight.'],
    ['🙌', 'Hold them up high, side by side.'],
    ['🔢', 'Countdown, then let go together!', { countdown: 3 }],
    ['👂', 'Listen. Did they land at the same time?'],
    ['📄', 'Now try paper: one flat sheet, and one scrunched into a ball. What happens?']
  ],
  why4: 'Heavy and light things fall together! But air can push on a flat sheet of paper and make it float down slowly.',
  why6: 'Gravity pulls heavy and light things down at the same speed. Air pushes back on things that are wide and light, like flat paper. Galileo worked this out more than 400 years ago.',
  job4: 'Be the dropper or the listener. Shout together, or not together!',
  job6: 'Do three drops and ask a grown-up to film in slow motion. Then explain why the flat paper was slower.',
  talk: ['Why was the flat paper slow?', 'What would happen on the Moon, where there is no air?'],
  safety: 'Drop from standing height only, never from stairs or windows. Keep toes clear.',
  more: 'Lay the flat paper on top of a book and drop them together. What happens to the paper?', hero: 'galileo'
},
{
  id: 'ramp-roll', cat: 'move', emoji: '🛝', title: 'Ramp Racers',
  kid: 'Roll a ball down a ramp. Does a higher ramp make it go further?',
  time: '20 min', mess: 1,
  mats: [['🪵', 'A board or tray'], ['📚', 'Some books'], ['⚽', 'A small ball or toy car'], ['🏷️', 'Tape']],
  predict: { q: 'If we make the ramp higher, how far will the ball go?', choices: [['🚀', 'Further'], ['🐢', 'Not as far'], ['🤝', 'The same']], answer: 0 },
  steps: [
    ['📚', 'Put the board on one book to make a ramp.'],
    ['⚽', 'Let the ball go from the top. No pushing!'],
    ['🏷️', 'Put tape where it stops.'],
    ['📚', 'Add another book and try again.'],
    ['📏', 'Which tape is furthest away?']
  ],
  why4: 'A higher ramp makes the ball go faster, so it rolls further!',
  why6: 'Higher up means more stored energy. As the ball rolls down, that energy turns into speed. Kicking a ball harder works the same way.',
  job4: 'Stack the books and let the ball go.',
  job6: 'Measure each distance with your feet or a tape measure, and make a little chart.',
  talk: ['What makes the ball stop in the end?', 'Would it roll further on carpet or on tiles?'],
  safety: 'Keep the books low so they can\'t fall on toes.',
  more: 'Race a toy car, a ball and a spool of thread. Which goes furthest?', hero: null
},
{
  id: 'bounce-test', cat: 'move', emoji: '🏀', title: 'Bounciest Ground',
  kid: 'Drop a ball on grass, carpet and the floor. Where does it bounce highest?',
  time: '20 min', mess: 1,
  mats: [['⚽', 'A ball'], ['🏷️', 'Tape on a wall'], ['🏠', 'Different grounds to test']],
  predict: { q: 'Where will the ball bounce highest?', choices: [['🟫', 'A hard floor'], ['🌱', 'Grass'], ['🟥', 'Carpet']], answer: 0 },
  steps: [
    ['🏷️', 'Stick tape on a wall to show how high to hold the ball.'],
    ['⚽', 'Drop the ball. Don\'t throw it!'],
    ['👀', 'Watch how high it bounces.'],
    ['🌱', 'Now try on grass, on carpet and on the floor.'],
    ['🏆', 'Which ground was the bounciest?']
  ],
  why4: 'Hard ground pushes the ball back up. Soft grass and carpet squish and soak up the bounce.',
  why6: 'When the ball hits hard ground, most of its energy springs it back up. Soft ground soaks up the energy, so the bounce is lower. That is why soccer fields play differently.',
  job4: 'Drop the ball and shout high, or low!',
  job6: 'Do three drops on each ground and remember the best bounce for each.',
  talk: ['Why do we drop it three times, not once?', 'Does a flat ball bounce well?'],
  safety: 'Test away from windows and anything breakable.',
  more: 'Test a slightly flat ball against a fully pumped one.', hero: null
},
{
  id: 'reaction-ruler', cat: 'move', emoji: '🧤', title: 'Goalkeeper Reflex Test',
  kid: 'Catch a falling ruler as fast as you can, like a goalkeeper!',
  time: '10 min', mess: 1,
  mats: [['📏', 'A metre ruler, or a long paper strip with numbers'], ['🧑', 'A grown-up to drop it']],
  predict: { q: 'If you practise, will your catches get faster?', choices: [['⚡', 'Yes, faster'], ['🐢', 'No, the same']], answer: null },
  steps: [
    ['🧑', 'Grown-up job: hold the ruler at the top, hanging down, with the 0 end at the bottom.'],
    ['👌', 'Open your finger and thumb around the bottom. Don\'t touch it!'],
    ['👀', 'Watch the ruler very closely.'],
    ['⚡', 'When it drops, pinch it fast!'],
    ['🔢', 'Read the number where you caught it. A smaller number means a faster catch!']
  ],
  why4: 'Your eyes see it fall, your brain shouts catch, and your fingers squeeze. That takes a tiny bit of time!',
  why6: 'Your eyes send a message to your brain, and your brain sends a message to your fingers. That trip takes time, called reaction time. Goalkeepers practise to make it faster.',
  job4: 'Be the catcher. Cheer every catch!',
  job6: 'Do five tries and see if your numbers change. Then try your other hand.',
  talk: ['Why do goalkeepers need fast reactions?', 'Is your strong hand faster?'],
  safety: 'Use a plastic or wooden ruler, or a paper strip. Small children react more slowly, so a long ruler (a metre) gives them a fair chance to catch it.',
  more: 'Try while someone counts out loud to distract you. Is it harder?', hero: null
},
{
  id: 'paper-planes', cat: 'fly', emoji: '✈️', title: 'Paper Plane Test Pilots',
  kid: 'Fold paper planes and find out which one flies furthest!',
  time: '30 min', mess: 1,
  mats: [['📄', 'Paper'], ['📎', 'Paperclips'], ['👣', 'Your feet for measuring']],
  predict: { q: 'If we add a paperclip to the nose, what will the plane do?', choices: [['🚀', 'Fly further'], ['🐢', 'Not fly as far'], ['🔄', 'Do a loop']], answer: null },
  steps: [
    ['📄', 'Fold a simple dart plane with a grown-up.'],
    ['✈️', 'Throw it three times from the same line.'],
    ['👣', 'Count your steps to where it landed.'],
    ['📎', 'Add a paperclip to the nose and try again.'],
    ['🏆', 'Which plane flew furthest?']
  ],
  why4: 'Air pushes up under the wings and holds the plane up. Changing the plane changes how it flies!',
  why6: 'Air pushing up under the wings is called lift. Weight and shape change how the air moves around the plane. The Wright brothers tested and changed their gliders again and again before their first flight.',
  job4: 'Decorate the plane, throw it, and count the steps.',
  job6: 'Change one thing at a time, like a paperclip, bent-up wing tips or wider wings, and remember which flew best.',
  talk: ['What made the best plane better?', 'Why do real planes have tails?'],
  safety: 'Never throw planes at faces. Paperclips are small: count them all back at the end.',
  more: 'Put a towel across the room as a landing target.', hero: 'wright'
},
{
  id: 'balloon-rocket', cat: 'fly', emoji: '🚀', title: 'Balloon Rocket',
  kid: 'Make a rocket from a balloon, a straw and a string. Which way will it go?',
  time: '15 min', mess: 1,
  mats: [['🧵', 'Long string'], ['🥤', 'A drinking straw'], ['🎈', 'A balloon'], ['🩹', 'Tape'], ['🪑', 'Two chairs']],
  predict: { q: 'The air rushes out of the back. Which way will the balloon go?', choices: [['⏩', 'Forward, the other way'], ['⏪', 'Backward, with the air'], ['🛑', 'Nowhere']], answer: 0 },
  steps: [
    ['🧵', 'Thread the string through the straw.'],
    ['🪑', 'Tie the string tight between two chairs, at waist height.'],
    ['🧑', 'Grown-up job: blow up the balloon and pinch the end.'],
    ['🩹', 'Tape the balloon to the straw.'],
    ['🔢', 'Countdown!', { countdown: 5 }],
    ['🚀', 'Let go! Zoom!']
  ],
  why4: 'The air whooshes out of the back and pushes the balloon forward, like a rocket!',
  why6: 'When air rushes out one way, the balloon is pushed the other way. Real rockets work like this: hot gas blasts down, and the rocket goes up.',
  job4: 'Do the countdown and let go.',
  job6: 'Try a long balloon and a round one. Which goes further? Count the steps.',
  talk: ['Why did it go the opposite way?', 'How do real rockets fly in space?'],
  safety: 'Grown-ups blow up balloons. Burst balloon pieces can choke children under 8: pick them up straight away. Check for latex allergy (latex-free balloons exist). Take the string down afterwards.',
  more: 'Tie the string on a slope. Can your rocket fly uphill?', hero: 'apollo'
},
{
  id: 'spaghetti-tower', cat: 'fly', emoji: '🏗️', title: 'Tallest Tower Challenge',
  kid: 'Build a tower from spaghetti and marshmallows. How tall can it go?',
  time: '30 min', mess: 2,
  mats: [['🍝', 'Dry spaghetti'], ['🍡', 'Mini marshmallows or playdough'], ['🧸', 'A small toy']],
  predict: { q: 'Which shape will be stronger?', choices: [['🔺', 'A triangle'], ['⬛', 'A square'], ['🤝', 'Both are equal']], answer: 0 },
  steps: [
    ['⬛', 'Make a square with four spaghetti sticks and four marshmallows.'],
    ['🔺', 'Now make a triangle.'],
    ['👆', 'Push each one gently. Which one wobbles?'],
    ['🏗️', 'Now build up as high as you can!'],
    ['🧸', 'Can your tower hold a toy on top?']
  ],
  why4: 'Triangles are super strong. They don\'t squish when you push!',
  why6: 'A triangle can\'t change shape unless a side breaks, so it stays stiff. That is why bridges, cranes and roofs are full of triangles.',
  job4: 'Build triangles and squares and do the push test.',
  job6: 'Draw a plan first, then build and measure your tower.',
  talk: ['Why did the square wobble?', 'Where can you see triangles on bridges or cranes?'],
  safety: 'Mini marshmallows can choke young children and are not for eating here: playdough balls work well instead. Broken spaghetti can poke. Check for wheat allergy.',
  more: 'Build a bridge between two chairs that can hold a toy car.', hero: null
},
{
  id: 'paper-bridge', cat: 'fly', emoji: '🌉', title: 'Paper Bridge Challenge',
  kid: 'Make a bridge from one sheet of paper. How many coins can it hold?',
  time: '20 min', mess: 1,
  mats: [['📄', 'Paper'], ['📚', 'Two books'], ['🪙', 'Coins or blocks']],
  predict: { q: 'Will a folded zigzag bridge hold more than a flat one?', choices: [['💪', 'Yes, more'], ['📉', 'No, less'], ['🤝', 'Both hold the same']], answer: 0 },
  steps: [
    ['📚', 'Put two books a little bit apart.'],
    ['📄', 'Lay a flat sheet across. Add coins one at a time.'],
    ['🔢', 'Count until it falls!'],
    ['🪗', 'Now fold the paper like a fan, zigzag.'],
    ['🪙', 'Try again. How many coins now?']
  ],
  why4: 'Folds make paper strong and stiff!',
  why6: 'Folds stop the paper from bending. Roofs, boxes and some bridges use zigzag shapes to be strong without being heavy.',
  job4: 'Add the coins one at a time and count out loud.',
  job6: 'Invent three bridge shapes and remember the coin score for each.',
  talk: ['Why is the zigzag stronger?', 'Where have you seen wavy metal?'],
  safety: 'Coins are a choking risk for toddlers. Count them all back at the end.',
  more: 'Move the books further apart. Does the winner still win?', hero: null
},
{
  id: 'balloon-bottle', cat: 'fly', emoji: '🎈', title: 'Balloon on a Bottle',
  kid: 'Stretch a balloon over an empty bottle. What will warm water do to it?',
  time: '15 min', mess: 1,
  mats: [['🧴', 'A big empty plastic bottle (2 litres works best)'], ['🎈', 'A balloon'], ['🥣', 'A bowl of hot tap water, for the grown-up'], ['🧊', 'A bowl of cold water']],
  predict: { q: 'When the bottle sits in warm water, what will the balloon do?', choices: [['🎈', 'Puff up'], ['🫥', 'Stay flat'], ['🤏', 'Pull inside bottle']], answer: 0 },
  steps: [
    ['🎈', 'Stretch the balloon over the top of the empty bottle.'],
    ['🧑', 'Grown-up job: fill a bowl with hot tap water.'],
    ['🥣', 'Stand the bottle in the warm water.'],
    ['👀', 'Watch the balloon. What is happening?'],
    ['🧊', 'Now move it into cold water. What happens now?']
  ],
  why4: 'Warm air gets bigger and needs more room, so it puffs up the balloon! Cold air shrinks again.',
  why6: 'When air warms up, it spreads out and takes up more space, so it pushes into the balloon. Warm air is also lighter than cool air, which is why hot-air balloons float. The Montgolfier brothers used this in 1783.',
  job4: 'Watch the balloon and tell everyone when it starts to grow.',
  job6: 'Swap between the hot and cold bowls three times. Explain what the air is doing.',
  talk: ['Why does a hot-air balloon need a fire?', 'What might happen to a balloon left in a hot car?'],
  safety: 'Grown-ups handle the water: warm enough to feel hot, but a grown-up can keep a hand in it. Never boiling. Balloon pieces are a choking risk; check for latex allergy.',
  more: 'Put the bottle in the freezer for ten minutes first, then into the warm water.', hero: 'montgolfier'
},
{
  id: 'straw-rocket', cat: 'fly', emoji: '🎯', title: 'Straw Rocket Launch',
  kid: 'Blow paper rockets off a straw. Which way should you aim to go furthest?',
  time: '25 min', mess: 1,
  mats: [['🥤', 'Drinking straws'], ['📄', 'Paper'], ['✏️', 'A pencil'], ['🩹', 'Tape']],
  predict: { q: 'Which way should we aim the rocket to make it fly furthest?', choices: [['⬆️', 'Straight up'], ['↗️', 'Halfway up'], ['➡️', 'Flat']], answer: 1 },
  steps: [
    ['📄', 'Roll a strip of paper around a pencil and tape it into a tube.'],
    ['🩹', 'Fold over and tape one end shut. That is the rocket nose.'],
    ['🥤', 'Slide the rocket onto a straw.'],
    ['🔢', 'Aim, then countdown and blow hard!', { countdown: 3 }],
    ['📐', 'Try aiming straight up, flat, and halfway. Which went furthest?']
  ],
  why4: 'Aim too high and the rocket comes straight back down. Aim too low and it hits the ground fast. Halfway up goes furthest!',
  why6: 'A rocket needs to go up, to stay in the air longer, and forward, to travel far. Aiming about halfway up shares your puff between the two. Katherine Johnson worked out paths like this for real spaceships.',
  job4: 'Blow the rocket and fetch it. Shout where it lands!',
  job6: 'Mark each landing spot with a sock and measure which angle wins.',
  talk: ['Why did the straight-up rocket not go far?', 'Does a bigger puff always win?'],
  safety: 'Never aim rockets at faces or eyes. Only blow out, never suck in, and everyone uses their own straw. One person launches at a time.',
  more: 'Add paper fins to the back. Does the rocket fly straighter?', hero: 'johnson'
},
{
  id: 'cup-phone', cat: 'fly', emoji: '📞', title: 'Cup and String Phone',
  kid: 'Make a telephone from two cups and a string!',
  time: '20 min', mess: 1,
  mats: [['🥤', 'Two paper cups'], ['🧵', 'A long piece of string'], ['📎', 'Two paperclips'], ['📌', 'A pencil, for the grown-up']],
  predict: { q: 'Will you hear better with the string tight, or loose?', choices: [['📏', 'Tight'], ['〰️', 'Loose'], ['🤝', 'Both sound the same']], answer: 0 },
  steps: [
    ['🧑', 'Grown-up job: poke a small hole in the bottom of each cup with a pencil.'],
    ['🧵', 'Push the string through each hole and tie it to a paperclip inside the cup.'],
    ['🚶', 'Walk apart until the string is tight.'],
    ['🗣️', 'One person whispers into a cup. The other listens!'],
    ['〰️', 'Now let the string go loose. Can you still hear?']
  ],
  why4: 'Your voice makes the cup shake a tiny bit. The tight string carries the shake to the other cup, and it turns back into sound!',
  why6: 'Sound is a vibration. Your voice makes the cup bottom vibrate, and a tight string carries the vibration better than air does. A loose string wobbles and loses it, so you hear less.',
  job4: 'Be the listener. Tell everyone what you heard.',
  job6: 'Try different strings, like wool or fishing line. Which one sounds clearest?',
  talk: ['How did your voice get through a string?', 'What happens if someone pinches the string?'],
  safety: 'Grown-ups make the holes. Keep long string away from necks, and put it away afterwards.',
  more: 'Join three cups to one middle point. Can you make a party line?', hero: null
},
{
  id: 'floating-ball', cat: 'fly', emoji: '🏓', title: 'The Hair Dryer Ball',
  kid: 'Hold a ping-pong ball in the air from a hair dryer. What will it do?',
  time: '10 min', mess: 1,
  mats: [['💨', 'A hair dryer, for the grown-up'], ['🏓', 'A ping-pong ball']],
  predict: { q: 'What will the ball do in the stream of air?', choices: [['🎈', 'Float and wobble'], ['🚀', 'Fly away'], ['⬇️', 'Fall down']], answer: 0 },
  steps: [
    ['🧑', 'Grown-up job: switch the hair dryer to the cool setting and point it up.'],
    ['🏓', 'Hold the ball in the air stream and let go.'],
    ['👀', 'Watch it float and wobble!'],
    ['↗️', 'Grown-up job: tilt the dryer a little. Does the ball stay?'],
    ['🤔', 'Can you pull the ball out gently? How does it feel?']
  ],
  why4: 'The air pushes the ball up. If the ball wobbles to the side, the moving air pulls it back into the middle!',
  why6: 'The fast air pushes up on the ball and holds it against gravity. Moving air also has lower pressure than the still air around it, so when the ball drifts to the edge, it gets pulled back into the stream. Airplane wings use moving air too.',
  job4: 'Let go of the ball and count how long it floats.',
  job6: 'Try a scrunched-up paper ball or a small foam ball. Which floats best, and why?',
  talk: ['Why does the ball not fly away?', 'Where else does moving air lift things?'],
  safety: 'Grown-ups hold the hair dryer, on the cool setting, far from water and sinks. Small balls can choke toddlers.',
  more: 'Hold a sheet of paper under your lip and blow across the top. Which way does it move?', hero: null
},
{
  id: 'rainbow-glass', cat: 'light', emoji: '🥛', title: 'Sunshine in a Glass',
  kid: 'Shine sunlight through a glass of water. What will you see?',
  time: '10 min', mess: 1,
  mats: [['🥛', 'A clear glass of water'], ['☀️', 'A sunny window'], ['📄', 'White paper']],
  predict: { q: 'Sunlight goes through the water. What will we see on the paper?', choices: [['🌈', 'A rainbow'], ['⬜', 'Just white light'], ['🌑', 'A dark shadow']], answer: 0 },
  steps: [
    ['☀️', 'Find a sunny window.'],
    ['🥛', 'Put the glass of water on the windowsill.'],
    ['📄', 'Put white paper on the floor where the light lands.'],
    ['↔️', 'Grown-up job: slide the glass so it sticks out a little over the edge of the sill, and keep a hand on it. Move the paper until you see colours.'],
    ['🌈', 'Count the colours you can see!']
  ],
  why4: 'Sunlight has all the colours hiding inside it. Water bends the light and spreads the colours out.',
  why6: 'White light is all the colours mixed together. Water bends each colour by a different amount, so they spread out into a rainbow. Isaac Newton did this with a glass prism.',
  job4: 'Find the rainbow and name the colours.',
  job6: 'Draw the rainbow with the colours in order. Is red always on the same side?',
  talk: ['Where do real rainbows come from?', 'Why do we see rainbows after rain?'],
  safety: 'Never look straight at the Sun. Water in sunshine can focus light like a magnifying glass: keep the glass away from curtains and paper, and put it away when you finish.',
  more: 'With the Sun behind you, spray a fine mist from a garden hose. Can you make a rainbow outside?', hero: 'newton'
},
{
  id: 'pinhole-viewer', cat: 'light', emoji: '📽️', title: 'Pinhole Viewer',
  kid: 'Make a viewer from a paper cup. What will the world look like inside it?',
  time: '20 min', mess: 1,
  mats: [['🥤', 'A paper cup'], ['📌', 'A pin, for the grown-up'], ['🧻', 'Baking paper'], ['🩹', 'Tape or a rubber band']],
  predict: { q: 'What will the picture inside the viewer look like?', choices: [['🙂', 'The right way up'], ['🙃', 'Upside down']], answer: 1 },
  steps: [
    ['🧑', 'Grown-up job: poke a tiny hole in the bottom of the cup.'],
    ['🧻', 'Cover the open end with baking paper and tape it tight.'],
    ['🪟', 'Go into a dark room and point the hole at a bright window.'],
    ['👀', 'Look at the baking paper. A towel over your head makes it darker.'],
    ['🙃', 'Is the picture upside down?']
  ],
  why4: 'Light travels in straight lines. Light from the top goes through the hole and ends up at the bottom, so the picture flips!',
  why6: 'Light moves in straight lines. Rays from the top of a tree cross through the tiny hole and land at the bottom of the screen, so the picture flips. Ibn al-Haytham explained this about a thousand years ago. Your eye works the same way!',
  job4: 'Look through the viewer and find something moving outside.',
  job6: 'Make the hole a little bigger. Is the picture brighter, or blurrier?',
  talk: ['Why does the picture flip?', 'Your eye has a tiny hole too. Can you find it in a mirror?'],
  safety: 'Grown-ups make the hole. Never point the viewer at the Sun.',
  more: 'Make a bigger viewer from a shoebox with a pinhole at one end.', hero: 'alhaytham'
},
{
  id: 'mirror-peek', cat: 'light', emoji: '🪞', title: 'Mirror Peek',
  kid: 'Stand behind a door with a mirror. What can a mirror help you see?',
  time: '10 min', mess: 0,
  mats: [['🪞', 'A small plastic mirror, or a glass one the grown-up holds'], ['🧸', 'A toy'], ['🚪', 'An open doorway']],
  predict: { q: 'You stay behind the door and hold the mirror past the edge. What will you see in it?', choices: [['🧸', 'The toy round the corner'], ['🙂', 'Only my own face'], ['⬛', 'Nothing at all']], answer: 0 },
  steps: [
    ['🧸', 'A grown-up puts a toy in the next room, where you cannot see it.'],
    ['🚪', 'Stand behind the door frame. No peeking round it!'],
    ['🪞', 'Hold the mirror just past the edge of the door frame.'],
    ['↔️', 'Slowly tilt the mirror until you can see the toy.'],
    ['👋', 'Ask the grown-up to wave. Can you see the wave in the mirror?']
  ],
  why4: 'Light bounces off a mirror like a ball bouncing off a wall. Light from the toy bounces off the mirror and into your eyes, so you can see round the corner!',
  why6: 'Light travels in straight lines, and a mirror bounces it away at the same angle it came in, like a ball off a wall. Tilt the mirror and you choose where the light goes. A periscope uses two mirrors to see over a wall. Ibn al-Haytham studied how mirrors bounce light about a thousand years ago.',
  job4: 'Tell your grown-up what the toy is, without looking round the door.',
  job6: 'Draw the doorway, the mirror and the toy. Add arrows for the light: from the toy, to the mirror, to your eye.',
  talk: ['Where do people use mirrors to see round corners?', 'Why do cars have mirrors?'],
  safety: 'Use a plastic mirror, or a grown-up holds a glass one. Never point a mirror at the Sun or shine bright light into anyone\'s eyes.',
  more: 'With a grown-up, look at the mirrors on a parked car. What can the driver see in them?', hero: 'alhaytham'
},
{
  id: 'static-balloon', cat: 'light', emoji: '⚡', title: 'Balloon Zap Magic',
  kid: 'Rub a balloon on your hair. What can it do to tiny bits of paper?',
  time: '15 min', mess: 1,
  mats: [['🎈', 'A balloon'], ['📄', 'Tiny bits of tissue paper'], ['🚰', 'A tap'], ['🥫', 'An empty can']],
  predict: { q: 'After rubbing, what will the balloon do to tiny bits of paper?', choices: [['🧲', 'Pick them up'], ['💨', 'Blow them away'], ['😴', 'Nothing']], answer: 0 },
  steps: [
    ['🧑', 'Grown-up job: blow up the balloon and tie it.'],
    ['💇', 'Rub it fast on your hair. Count to ten!'],
    ['📄', 'Hold it near the paper bits. They jump!'],
    ['🚰', 'Hold it near a thin stream of tap water. The water bends!'],
    ['🥫', 'Roll an empty can along the floor without touching it!']
  ],
  why4: 'Rubbing gives the balloon invisible zappy power. It pulls on paper, hair and even water!',
  why6: 'Rubbing moves tiny bits called electrons onto the balloon. Now it is charged, and it pulls on things nearby. Lightning is the same kind of energy, but much, much bigger.',
  job4: 'Do the hair rub in front of a mirror. Count the paper bits it picks up.',
  job6: 'Test which rub is strongest: hair, a sweater, or a sock.',
  talk: ['Have you felt a little zap touching a door?', 'Where else is there electricity?'],
  safety: 'Grown-ups blow up balloons. Burst balloon pieces can choke children under 8: pick them up straight away. Check for latex allergy.',
  more: 'Stick the balloon to a wall. How long does it stay up?', hero: null
},
{
  id: 'shadow-tracker', cat: 'light', emoji: '🌞', title: 'Shadow Tracker',
  kid: 'Trace a toy\'s shadow in the morning and again later. Does it move?',
  time: '5 min, three times a day', mess: 1,
  mats: [['🧸', 'A toy that stands up'], ['📄', 'Big paper or the pavement'], ['🖍️', 'Chalk or a crayon'], ['☀️', 'A sunny day']],
  predict: { q: 'Will the shadow stay still, or move during the day?', choices: [['🛑', 'Stay still'], ['🔄', 'Move']], answer: 1 },
  steps: [
    ['🧸', 'In the morning, stand the toy on paper or the pavement in the sun.'],
    ['🖍️', 'Draw around the toy\'s feet, and trace its shadow.'],
    ['🕛', 'Come back at lunchtime. Trace the shadow again in a new colour.'],
    ['🌇', 'Come back in the afternoon and trace it once more.'],
    ['👀', 'Look at your three shadows. Which one is shortest?']
  ],
  why4: 'The Sun seems to move across the sky, so the shadow moves too. At lunchtime the Sun is high, and the shadow is short!',
  why6: 'The Earth spins round once a day, so the Sun seems to travel across the sky. When the Sun is low, shadows are long; at midday it is highest, and shadows are shortest. In Zambia in December, the midday Sun is very high in the sky, so shadows get tiny!',
  job4: 'Find the toy\'s shadow each time and colour it in.',
  job6: 'Measure each shadow with your feet or a ruler and say which is shortest.',
  talk: ['Where is the Sun when the shadow is longest?', 'Could you tell the time with shadows?'],
  safety: 'Never look straight at the Sun. Wear a hat and sunscreen.',
  more: 'Make a sundial: a stick in the ground, with a stone at the tip of the shadow every hour.', hero: null
},
{
  id: 'bean-jar', cat: 'nature', emoji: '🌱', title: 'Bean in a Jar',
  kid: 'Grow a bean in a jar and watch the roots and shoot appear!',
  time: '10 min, then 2 weeks', mess: 1,
  mats: [['🫙', 'A clear jar'], ['🧻', 'Paper towels'], ['🫘', 'Dried beans'], ['💧', 'Water']],
  predict: { q: 'Which way will the roots grow?', choices: [['⬇️', 'Down'], ['⬆️', 'Up'], ['↔️', 'Sideways']], answer: 0 },
  steps: [
    ['🧻', 'Stuff damp paper towels into the jar.'],
    ['🫘', 'Push three beans between the paper and the glass.'],
    ['🪟', 'Put the jar by a window.'],
    ['💧', 'Keep the paper damp every day.'],
    ['📅', 'Look every morning. Draw what you see!']
  ],
  why4: 'Seeds have a tiny baby plant inside. Roots grow down, and the shoot grows up to find the light!',
  why6: 'A seed holds a baby plant and its packed lunch. Roots grow down, pulled by gravity, and the shoot grows up toward the light. Turn the jar on its side after a week and see what happens!',
  job4: 'Water it each morning and draw a picture.',
  job6: 'Measure the shoot each day with a ruler and make a growth chart.',
  talk: ['What does the bean need to grow?', 'What will happen if we turn the jar on its side?'],
  safety: 'Raw dried beans are not for eating, and they can choke toddlers. Wash hands afterwards. Throw the paper away if it goes mouldy.',
  more: 'Grow one bean in a dark cupboard and one by the window. Compare them!', hero: null
},
{
  id: 'bug-hunt', cat: 'nature', emoji: '🐞', title: 'Bug Detective',
  kid: 'Hunt for tiny creatures and look at them up close, like a real scientist!',
  time: '30 min', mess: 1,
  mats: [['🔍', 'A magnifying glass'], ['🧵', 'String or four sticks'], ['🖍️', 'Paper and crayons']],
  predict: { q: 'How many legs does an ant have?', choices: [['6️⃣', 'Six'], ['8️⃣', 'Eight'], ['🔟', 'Ten']], answer: 0 },
  steps: [
    ['🧵', 'Make a small square on the ground with string or sticks.'],
    ['🔍', 'Look very slowly: under leaves, in the grass, on stones.'],
    ['🐜', 'Count every creature you find.'],
    ['🦵', 'Count their legs! Insects have six. Spiders have eight.'],
    ['🖍️', 'Draw your favourite creature.']
  ],
  why4: 'Tiny creatures are everywhere! Looking slowly and closely is what scientists do.',
  why6: 'Scientists count creatures in little squares to find out how healthy nature is. Insects have six legs and spiders have eight, so a spider is not an insect!',
  job4: 'Be the spotter and count the legs.',
  job6: 'Try a sunny square and a shady square. Which has more creatures?',
  talk: ['Why might some bugs like the shade?', 'Is a spider an insect?'],
  safety: 'Look, don\'t touch: some creatures bite or sting. Grown-ups lift any stone or log (scorpions and snakes can hide underneath) and put it back. Wear closed shoes. Never look at the Sun through a magnifying glass, or leave the glass lying in the sun.',
  more: 'Sit very still for five minutes, like Jane Goodall, and watch one creature. What does it do?', hero: 'hooke'
},
{
  id: 'fossil-prints', cat: 'nature', emoji: '🦕', title: 'Make Your Own Fossils',
  kid: 'Press toy dinosaurs and shells into dough to make fossils!',
  time: '20 min, then dry', mess: 2,
  mats: [['🍪', 'Playdough or salt dough'], ['🦖', 'Toy dinosaurs'], ['🐚', 'Shells and leaves']],
  predict: { q: 'We press a shell into the dough and lift it off. What will we see?', choices: [['🐚', 'Its sunken shape'], ['🫥', 'Nothing'], ['⚪', 'A raised bump']], answer: 0 },
  steps: [
    ['🍪', 'Roll the dough into flat circles.'],
    ['🦖', 'Press a dinosaur\'s feet or a shell into the dough.'],
    ['⬆️', 'Lift it off carefully. Look at the print!'],
    ['⏳', 'Let salt dough dry for a day or two. Now it is hard, like a fossil.'],
    ['🕵️', 'Swap fossils. Can you guess which toy made each one?']
  ],
  why4: 'Long ago, animals left shapes in mud. The mud turned into rock and kept the shapes for millions of years!',
  why6: 'A fossil forms when a plant or animal, or even a footprint, is buried in mud or sand. Over millions of years the mud turns to rock and keeps the shape. Mary Anning found amazing fossils in the cliffs by the sea.',
  job4: 'Press the toys and guess the prints.',
  job6: 'Bury your dried fossils in a sandpit and dig them out with a brush, like a real fossil hunter.',
  talk: ['How do we know what dinosaurs looked like?', 'Can you make a footprint trail in the dough?'],
  safety: 'Salt dough: 1 cup flour, half a cup of salt, half a cup of water. Not for eating, and keep it away from pets (salt is harmful to dogs). Contains wheat.',
  more: 'Make a dinosaur footprint trail. Was the dinosaur walking or running?', hero: 'anning'
},
{
  id: 'moon-craters', cat: 'nature', emoji: '🌕', title: 'Moon Craters',
  kid: 'Drop balls into flour and make craters like the Moon!',
  time: '20 min', mess: 3,
  mats: [['🍽️', 'A deep tray'], ['🍚', 'Flour'], ['🍫', 'Cocoa powder'], ['⚾', 'Balls or round stones']],
  predict: { q: 'If we drop the ball from higher up, the crater will be...', choices: [['⭕', 'Bigger'], ['🔹', 'Smaller'], ['🤝', 'The same size']], answer: 0 },
  steps: [
    ['🍚', 'Fill the tray with flour, about as deep as your finger.'],
    ['🍫', 'Sprinkle cocoa powder on top.'],
    ['⚾', 'Drop a ball from low down.'],
    ['🙌', 'Now drop one from high up!'],
    ['🌕', 'Lift the balls out gently. Look at the craters and the splash lines!']
  ],
  why4: 'When space rocks hit the Moon, they make round holes called craters. A faster rock makes a bigger crater!',
  why6: 'Space rocks hit the Moon very fast and blast out round craters. The Moon has no air and no rain, so craters, and the astronauts\' footprints, stay there for a very long time.',
  job4: 'Drop the balls and spot the cocoa splash lines.',
  job6: 'Drop from three heights and compare the crater sizes with a ruler.',
  talk: ['Why don\'t craters on the Moon get washed away?', 'What made the splash lines?'],
  safety: 'Do it outside or on a big sheet, and try not to breathe in flour dust. Flour contains wheat. Small balls and marbles are a choking risk. No throwing at people.',
  more: 'Look at the Moon with binoculars tonight, and never point them at the Sun. Can you see craters?', hero: 'apollo'
},
{
  id: 'soil-wash', cat: 'nature', emoji: '🌳', title: 'Soil Wash-Away',
  kid: 'Make rain fall on bare soil and on soil with plants. Which one washes away?',
  time: '20 min', mess: 3,
  mats: [['🪴', 'Two trays or cut-open plastic bottles'], ['🟫', 'Soil'], ['🌱', 'A patch of grass or plants'], ['🚿', 'A watering can'], ['🥛', 'Two clear cups']],
  predict: { q: 'Which water will come out muddier?', choices: [['🟫', 'From the bare soil'], ['🌱', 'From soil with plants'], ['🤝', 'Both look the same']], answer: 0 },
  steps: [
    ['🟫', 'Fill one tray with bare soil.'],
    ['🌱', 'Fill the other with soil and a patch of grass or plants, roots and all.'],
    ['📐', 'Tilt both trays a little, with a cup at the low end of each.'],
    ['🚿', 'Make it rain! Pour the same amount of water on each.'],
    ['🥛', 'Look at the two cups. Which water is muddier?']
  ],
  why4: 'Plant roots hold the soil like fingers, so the rain cannot wash it away!',
  why6: 'Roots grip the soil, and leaves soften the falling rain. Bare soil gets washed away into rivers and makes them muddy. Wangari Maathai helped people plant millions of trees in Kenya to protect their soil and water.',
  job4: 'Be the rain cloud and pour the water.',
  job6: 'Compare the two cups and draw how much soil washed away from each.',
  talk: ['Why do rivers turn brown after a big storm?', 'Where could we plant a tree?'],
  safety: 'Do it outside. Wash hands after touching soil.',
  more: 'Plant a seed in a cup and look after it. One day it could be a tree!', hero: 'maathai'
}
];
