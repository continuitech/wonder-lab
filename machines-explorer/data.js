/* Simple Machines! data (Levers, Pulleys, Gears, Ramps, and the Wheel and Axle).
   Canadian English, zero em/en dashes, age 4 and age 6, Scientist Loop. */
(function () {
  'use strict';

  const MACHINES = [
    {
      id: 'levers', emoji: '⚖️', name: 'Levers & Seesaws', short: 'Levers', colour: '#d97706',
      pinX: 96, pinY: 62,
      job: 'Multiplies your push using a pivot point',
      where: 'Seesaws, wheelbarrows, scissors, and bottle openers',
      secret: 'Pushing farther from the fulcrum makes heavy loads feel lighter!',
      cool: 'Even your own arm bones work like levers at your elbow!',
      sticker: { id: 'levers', emoji: '⚖️', name: 'Lever Lifter' },
      home: null,
      predict: { q: 'You want to lift a heavy rock with a lever bar. Where should you push to make it easier?', choices: [['✋', 'Far from pivot'], ['👇', 'Right by pivot'], ['🤝', 'Both feel the same']], answer: 0 },
      try4: 'Place a wooden spoon across a marker like a tiny seesaw. Push the far end to pop a soft pom-pom or paper ball up!',
      try6: 'With a grown-up, push a door open with one finger at the handle side. Then try with one finger in the middle. Which is easier? A door is a lever! Keep fingers away from the hinge side.',
      tryEmoji: '🚪',
      check4: { q: 'You pushed close to the pivot. What did the rock do?', choices: [['🪨', 'It hardly moved'], ['⬆️', 'It lifted up high'], ['🛞', 'It rolled away']], answer: 0, hint: 'Think about that push. Was it easy, or was it hard?' },
      check6: { q: 'The far end push lifted the rock easily. What did your hand have to do?', choices: [['📏', 'Move a longer way'], ['🤏', 'Move a shorter way'], ['💪', 'Push much harder']], answer: 0, hint: 'Look at the far end of the bar. How far did it travel when it went down?' },
      age4: {
        title: 'A Long Bar Makes You Stronger',
        text: 'A lever is a strong bar resting on a turning point called a pivot, just like a playground seesaw! When you push way out at the long end, even a small push can lift a super heavy rock on the short end!',
        fact: 'Wheelbarrows, scissors, and playground seesaws are all clever levers hiding in plain sight!',
        steps: [
          'Step 1: A sturdy lever bar balances across a solid turning point called the pivot (fulcrum).',
          'Step 2: Pushing close to the pivot feels super hard, and the heavy rock barely moves.',
          'Step 3: Push out at the far end and pop! Your push trades a longer push for huge lifting power!'
        ]
      },
      age6: {
        title: 'Push Far, Lift More',
        text: 'A lever uses a rigid beam turning on a fulcrum to trade distance for force. When your pushing hand is much farther from the fulcrum than the heavy load, you push a longer distance with far less force, lifting loads much heavier than you could lift by hand!',
        fact: 'Ancient scientist Archimedes famously studied levers, and everyday tools like pliers, crowbars, and wheelbarrows use the exact same physics.',
        steps: [
          'Step 1: Place the fulcrum close to the heavy boulder so your side of the lever beam is long.',
          'Step 2: Pushing near the fulcrum gives little leverage; moving your hand farther multiplies force.',
          'Step 3: Pushing down farther lifts the heavy load smoothly with a smaller effort!'
        ]
      }
    },
    {
      id: 'pulleys', emoji: '🪣', name: 'Pulleys & Cranes', short: 'Pulleys', colour: '#0284c7',
      pinX: 282, pinY: 62,
      job: 'Changes pull direction and shares heavy weight',
      where: 'Flagpoles, water wells, elevators, and tall cranes',
      secret: 'Pulling down lets your body weight help lift loads straight up!',
      cool: 'A wheel that moves up with the load splits the weight across two ropes!',
      sticker: { id: 'pulleys', emoji: '🪣', name: 'Crane Captain' },
      home: null,
      predict: { q: 'A rope goes over a pulley wheel. You pull your end DOWN. Which way does the bucket go?', choices: [['⬆️', 'Up'], ['⬇️', 'Down']], answer: 0 },
      try4: 'Drape a scarf or piece of string over a smooth doorknob with a grown-up, tie a light toy on one end, and pull down on the other end to watch it rise!',
      try6: 'Next time you see a flagpole or a crane, look up at the top for the grooved wheel guiding the rope or cable!',
      tryEmoji: '🪣',
      check4: { q: 'You added a moving wheel. How did the pulling feel?', choices: [['😊', 'Easier'], ['😣', 'Harder'], ['😐', 'Just the same']], answer: 0, hint: 'Test both again and count the strong arms in the picture.' },
      check6: { q: 'Why did the moving wheel make the bucket easier to lift?', choices: [['🪢', 'Two ropes shared the weight'], ['🪣', 'The bucket got emptier'], ['✂️', 'The rope got shorter']], answer: 0, hint: 'Look at the bucket on its moving wheel. What is holding it up on each side?' },
      age4: {
        title: 'Pull Down to Lift Up!',
        text: 'A pulley is a wheel with a groove that holds a rope. When you pull DOWN on the rope, the wheel spins and lifts a heavy bucket UP! Hang the bucket on a second wheel that rides up with it, and two ropes share the weight!',
        fact: 'Construction cranes use sets of strong pulleys and steel cables to hoist giant beams to the tops of skyscrapers!',
        steps: [
          'Step 1: A rope loops over a smooth grooved pulley wheel fixed high above the bucket.',
          'Step 2: Pull down on your end, and the spinning wheel redirects your pull to lift the bucket up!',
          'Step 3: Hang the bucket on a second wheel that moves up with it. Now two ropes share the weight, so lifting feels about twice as easy!'
        ]
      },
      age6: {
        title: 'How Pulleys Share the Load',
        text: 'A single fixed pulley only changes direction: you pull down, the load goes up, and your own body weight can help. Adding a movable pulley wheel that rides with the load splits it across two lengths of rope: you pull twice as much rope, yet with about half the force!',
        fact: 'Sailing ships and cranes combine several pulleys into a block and tackle to lift huge loads smoothly.',
        steps: [
          'Step 1: A single fixed pulley wheel redirects downward pull into upward lift.',
          'Step 2: Adding a movable pulley divides the bucket\'s weight between two rope sections.',
          'Step 3: You pull twice as much rope, yet the bucket lifts smoothly with about half the force!'
        ]
      }
    },
    {
      id: 'gears', emoji: '⚙️', name: 'Spinning Gears', short: 'Gears', colour: '#7c3aed',
      pinX: 96, pinY: 162,
      job: 'Passes spin from one wheel to another',
      where: 'Bicycles, clocks, eggbeaters, and car engines',
      secret: 'Meshing teeth make neighbouring gears spin opposite ways!',
      cool: 'A big gear turning a tiny gear makes the tiny gear spin super fast!',
      sticker: { id: 'gears', emoji: '⚙️', name: 'Gear Master' },
      home: null,
      predict: { q: 'Two toothed gears touch each other. The left gear spins clockwise. Which way does the right gear spin?', choices: [['🔄', 'Opposite way'], ['➡️', 'Same way']], answer: 0 },
      try4: 'With a grown-up, press two jar lids with bumpy edges together on a table. Hold the middle of one lid lightly. Slowly turn the other lid. Which way does your lid spin?',
      try6: 'Look closely at a bicycle chain and gear wheels with a grown-up (hands away from moving chains!). Count the teeth on a small gear and compare it with the big front ring!',
      tryEmoji: '🚲',
      check4: { q: 'Which gear spins faster?', choices: [['🔵', 'The small gear'], ['🟡', 'The big gear'], ['🤝', 'Both the same']], answer: 0, hint: 'Watch the little line on each gear. Which line goes around more often?' },
      check6: { q: 'The big gear turns once. What does the small gear do?', choices: [['🌀', 'It turns almost two times'], ['☝️', 'It turns just once'], ['🌓', 'It turns only half way']], answer: 0, hint: 'The big gear has 12 teeth and the small gear has 7. Which one runs out of teeth first?' },
      age4: {
        title: 'Teeth That Pass the Spin!',
        text: 'Gears are wheels with little teeth around the edge! When one gear spins, its teeth push the next gear and make it spin the opposite way. A big gear spinning a small gear makes the small one zip around super fast!',
        fact: 'Hand-crank eggbeaters and bicycles use gears so one slow turn of your hand or feet makes things spin really fast!',
        steps: [
          'Step 1: Two toothed gears interlock so their teeth push against each other without slipping.',
          'Step 2: Turn the big gear clockwise, and its teeth push the touching small gear counter-clockwise!',
          'Step 3: Because the small gear has fewer teeth, it completes several fast spins for every one big turn!'
        ]
      },
      age6: {
        title: 'Big Gears and Small Gears',
        text: 'Meshing gears transfer rotational motion cleanly without slipping. Where two gears touch, their teeth move together the same way, so the two wheels turn in opposite directions. A large driving gear turning a smaller gear increases speed, while a small gear turning a large gear boosts turning force (torque)!',
        fact: 'A bicycle uses low gears (small front, big back) to climb steep hills easily, and high gears (big front, small back) to zoom fast on flat roads!',
        steps: [
          'Step 1: Interlocking gear teeth transfer rotation directly from a driving gear to a driven gear.',
          'Step 2: Touching gears reverse direction every time: clockwise drives counter-clockwise.',
          'Step 3: Different tooth counts trade speed for turning power, just like bicycle gears!'
        ]
      }
    },
    {
      id: 'ramps', emoji: '📐', name: 'Ramps & Slopes', short: 'Ramps', colour: '#059669',
      pinX: 282, pinY: 162,
      job: 'Spreads a steep climb over a longer easy path',
      where: 'Wheelchair ramps, mountain roads, slides, and truck loaders',
      secret: 'A longer, gentler slope needs less push to reach the same height!',
      cool: 'Winding mountain roads are giant ramps wrapping up steep peaks!',
      sticker: { id: 'ramps', emoji: '📐', name: 'Ramp Racer' },
      home: { id: 'ramp-roll', label: 'Test Slopes with Ramp Racers!' },
      predict: { q: 'You need to roll a heavy box up onto a truck. Which ramp takes LESS pushing force?', choices: [['📐', 'Gentle long ramp'], ['🧗', 'Steep short ramp'], ['🤝', 'Both take same push']], answer: 0 },
      try4: 'Prop a book or flat board on a pillow and roll a toy car up it! Now make the ramp steeper. Which one is easier to push up?',
      try6: 'Build a gentle ramp and a steep ramp using a tray and books. Roll a toy car down both and measure how far it rolls across the floor!',
      tryEmoji: '🚗',
      check4: { q: 'The gentle ramp was easier. How was it different from the steep ramp?', choices: [['📏', 'It was longer'], ['🗼', 'It was taller'], ['🧊', 'It was icy']], answer: 0, hint: 'Look at the two ramps. How much ground does each one cover?' },
      check6: { q: 'Both ramps reach the same truck. What do you trade for the easier push?', choices: [['🛣️', 'You push a longer way'], ['🏔️', 'You lift the box higher'], ['🪶', 'You make the box lighter']], answer: 0, hint: 'Follow each ramp with your finger, from the bottom to the top.' },
      age4: {
        title: 'Gentle Slopes Make Climbing Easy!',
        text: 'Lifting a heavy box straight up is super hard! A ramp (an inclined plane) lets you roll the box up bit by bit. A long, gentle ramp takes a longer roll, yet every single push feels much easier!',
        fact: 'Wheelchair ramps and stroller slopes help everyone roll smoothly up into buildings without needing stairs!',
        steps: [
          'Step 1: Lifting a heavy crate straight up onto a truck takes one huge heave.',
          'Step 2: A short, steep ramp helps a little, yet still takes a tough uphill push.',
          'Step 3: A long, gentle ramp spreads the climb out so the box rolls up smoothly and easily!'
        ]
      },
      age6: {
        title: 'Longer Ramp, Easier Push',
        text: 'An inclined plane (ramp) does the exact same total work of raising a load to a height, yet spreads that climb across a longer horizontal distance. Because the slope is gentler, you only push against a fraction of the object\'s weight at any moment!',
        fact: 'Even a screw is secretly a tiny inclined plane wrapped around a cylinder, and a knife or axe wedge is two tiny ramps back to back!',
        steps: [
          'Step 1: Vertical lifting fights 100 percent of gravity all at once.',
          'Step 2: A steep ramp reduces the force slightly over a short distance.',
          'Step 3: A long, gentle ramp cuts pushing force dramatically, just like switchback mountain roads!'
        ]
      }
    },
    {
      id: 'wheel', emoji: '🎡', name: 'Wheel & Axle', short: 'Wheel', colour: '#0891b2',
      pinX: 190, pinY: 250,
      job: 'A big wheel turns a thin rod with a strong twist',
      where: 'Door knobs, taps, steering wheels, bicycle pedals, and well handles',
      secret: 'The bigger the wheel, the smaller the push you need to turn the axle!',
      cool: 'A screwdriver is a wheel and axle too: its fat handle is the wheel and its thin metal rod is the axle!',
      sticker: { id: 'wheel', emoji: '🎡', name: 'Wheel Winder' },
      home: null,
      predict: { q: 'A heavy bucket hangs on a rope in a well. Which is easier to turn to lift it up?', choices: [['🎡', 'The big wheel'], ['✏️', 'The thin axle'], ['🤝', 'Both feel the same']], answer: 0 },
      try4: 'With a grown-up, turn a round door knob by holding the big knob. Then pinch only its thin neck, close to the door, and turn. Which is easier? Keep fingers away from the door edge.',
      try6: 'With a grown-up, hunt for wheels and axles at home: door knobs, tap handles, a bicycle pedal (hands away from the chain). Count how many you find! On a door knob, turn the big round part, then pinch its thin neck. Which is easier?',
      tryEmoji: '🚪',
      check4: { q: 'You turned the big wheel. How far did your hand go?', choices: [['⭕', 'A long way round'], ['🔘', 'A short way round'], ['✋', 'It did not move']], answer: 0, hint: 'Turn the big wheel again and watch the hand.' },
      check6: { q: 'Why was the thin axle so hard to turn?', choices: [['🤏', 'Your hand went only a short way'], ['🪣', 'The bucket got heavier'], ['🪢', 'The rope got longer']], answer: 0, hint: 'It was the same bucket both times. Turn both again and watch the hand.' },
      age4: {
        title: 'Big Wheel, Easy Turn',
        text: 'A wheel and axle is a big wheel on a thin rod. Turn the big wheel: your hand goes a long way round, and lifting feels easy!',
        fact: 'In Zambia, some wells have a handle you turn round and round to wind up the water bucket. In Canada and everywhere, cars have big steering wheels. Both are wheels and axles!',
        steps: [
          'Step 1: A heavy bucket hangs on a rope. The rope wraps around a thin rod called the axle.',
          'Step 2: Grab the thin axle and turn. Your hand goes only a short way round, and it is really hard work!',
          'Step 3: Turn the big wheel instead. Your hand goes a long way round, and the bucket comes up with a small push!'
        ]
      },
      age6: {
        title: 'Small Push, Long Way Round',
        text: 'A wheel and axle is a big wheel fixed to a thin rod, so both turn together. On the big rim, your hand travels a long way each turn, but the rope on the axle only moves a short way. So a small push can lift a heavy bucket!',
        fact: 'A well handle in a Zambian village and a car steering wheel in Canada work the same way: the bigger the wheel, the smaller the push you need!',
        steps: [
          'Step 1: The big wheel is fixed to the thin axle, so they always turn together, and the rope winds onto the axle.',
          'Step 2: Turn the axle itself: your hand travels a short way, but you must pull as hard as the bucket is heavy.',
          'Step 3: Turn the big wheel: your hand travels much farther each turn, so a much smaller push lifts the same bucket!'
        ]
      }
    }
  ];

  const QUIZ = [
    { target: 'levers', choices: ['levers', 'gears', 'wheel'],
      q4: 'Which simple machine works like a seesaw to lift heavy rocks with a long bar?',
      q6: 'Which machine uses a fulcrum and a long beam to multiply your pushing force?',
      hint: 'Push out at the far end to lift a heavy rock on the short end!' },
    { target: 'pulleys', choices: ['pulleys', 'ramps', 'levers'],
      q4: 'Which wheel-and-rope helper lets you pull DOWN to lift a heavy bucket UP?',
      q6: 'Which machine redirects downward pull and splits weight across extra ropes?',
      hint: 'Look at the top of a flagpole or a tall building crane.' },
    { target: 'gears', choices: ['gears', 'pulleys', 'ramps'],
      q4: 'Which toothed wheels lock together and make each neighbour spin the opposite way?',
      q6: 'Which interlocking wheels trade speed and turning power inside bicycles and clocks?',
      hint: 'They have little teeth all around the rim.' },
    { target: 'ramps', choices: ['ramps', 'levers', 'gears'],
      q4: 'Which gentle slope makes rolling a heavy box up onto a truck much easier?',
      q6: 'Which inclined plane spreads a vertical climb over a longer distance to cut effort?',
      hint: 'Think of a wheelchair slope or a winding mountain road.' },
    { target: 'wheel', choices: ['wheel', 'levers', 'ramps'],
      q4: 'Which machine helps you turn a door knob or wind a bucket up from a well?',
      q6: 'Which machine turns a small push on a big rim into a strong twist on a thin rod?',
      hint: 'It has a big round part fixed to a thin rod in the middle.' }
  ];
  const QUIZ_ROUND = 5;
  const QUIZ_REAL = ['⚙️', 'Go on a Simple Machine Hunt around your home with a grown-up! Spot one lever (door handle or scissors), one ramp (slope or slide), and one wheel or gear!'];

  window.MACHINES_DATA = { MACHINES, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
