/* Simple Machines! data (Levers, Pulleys, Gears, Ramps, and Airplane Wings).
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
      predict: { q: 'You want to lift a heavy rock with a lever bar. Where should you push to make it easier?', choices: [['✋', 'Far from pivot'], ['👇', 'Right by pivot']], answer: 0 },
      try4: 'Place a wooden spoon across a marker like a tiny seesaw. Push the far end to pop a soft pom-pom or paper ball up!',
      try6: 'Try opening a door by pushing right near the hinges, then pushing at the far handle! Notice how much easier the far end feels: a door is a lever!',
      tryEmoji: '🚪',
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
        title: 'Fulcrums and Mechanical Advantage',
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
      cool: 'Adding extra pulley wheels splits the weight across more ropes!',
      sticker: { id: 'pulleys', emoji: '🪣', name: 'Crane Captain' },
      home: null,
      predict: { q: 'You loop a rope over a spinning pulley wheel. Which way do you pull to lift a bucket up?', choices: [['⬇️', 'Pull down'], ['⬆️', 'Pull up']], answer: 0 },
      try4: 'Drape a scarf or piece of string over a smooth doorknob with a grown-up, tie a light toy on one end, and pull down on the other end to watch it rise!',
      try6: 'Next time you see a flagpole, blinds on a window, or a crane outside, look up at the top for the grooved wheel guiding the rope or cable!',
      tryEmoji: '🪣',
      age4: {
        title: 'Pull Down to Lift Up!',
        text: 'A pulley is a wheel with a groove that holds a rope. When you pull DOWN on the rope, the wheel spins and lifts a heavy bucket UP! Using two wheels together shares the weight so heavy things feel much lighter!',
        fact: 'Construction cranes use sets of strong pulleys and steel cables to hoist giant beams to the tops of skyscrapers!',
        steps: [
          'Step 1: A rope loops over a smooth grooved pulley wheel fixed high above the bucket.',
          'Step 2: Pull down on your end, and the spinning wheel redirects your pull to lift the bucket up!',
          'Step 3: Add a second pulley wheel so two ropes share the weight and lifting feels twice as easy!'
        ]
      },
      age6: {
        title: 'Redirecting Force and Splitting the Load',
        text: 'A single fixed pulley makes lifting comfortable because pulling downward lets gravity and your own body weight help. Adding a movable pulley wheel splits the load across multiple lengths of rope: you pull more rope, yet each pull takes far less force!',
        fact: 'Elevators, sailing ship riggings, and rescue cranes combine multiple pulleys into a block-and-tackle system to lift huge loads smoothly.',
        steps: [
          'Step 1: A single fixed pulley wheel redirects downward pull into upward lift.',
          'Step 2: Adding a movable pulley divides the crate weight across supporting rope sections.',
          'Step 3: You pull twice as much rope, yet the crate lifts smoothly with roughly half the force!'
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
      try4: 'Interlock the fingers of your two hands like gear teeth! Slowly turn one hand and watch how the other hand has to turn the opposite way.',
      try6: 'Look closely at a bicycle chain and gear wheels with a grown-up (hands away from moving chains!). Count the teeth on a small gear and compare it with the big front ring!',
      tryEmoji: '🚲',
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
        title: 'Gear Direction and Speed Ratios',
        text: 'Meshing gears transfer rotational motion cleanly without slipping. Because teeth push downward on one side and upward on the other, touching gears always rotate in opposite directions. A large driving gear turning a smaller gear increases speed, while a small gear turning a large gear boosts turning force (torque)!',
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
      predict: { q: 'You need to roll a heavy box up onto a truck. Which ramp takes LESS pushing force?', choices: [['📐', 'Gentle long ramp'], ['🧗', 'Steep short ramp']], answer: 0 },
      try4: 'Prop a book or flat board on a pillow and roll a toy car up it! Now make the ramp steeper. Which one is easier to push up?',
      try6: 'Build a gentle ramp and a steep ramp using a tray and books. Roll a toy car down both and measure how far it rolls across the floor!',
      tryEmoji: '🚗',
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
        title: 'Inclined Planes: Trading Distance for Force',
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
      id: 'wings', emoji: '✈️', name: 'Wings & Flight', short: 'Wings', colour: '#0891b2',
      pinX: 190, pinY: 250,
      job: 'Deflects rushing air down to push a plane up',
      where: 'Airplanes, gliders, birds, and spinning helicopter blades',
      secret: 'Curved, slightly tilted wings push fast air downward to create lift!',
      cool: 'Airplanes race fast down a runway first so plenty of air rushes over the wings!',
      sticker: { id: 'wings', emoji: '✈️', name: 'Flight Engineer' },
      home: { id: 'paper-planes', label: 'Fold and Test Paper Plane Pilots!' },
      predict: { q: 'How do airplane wings lift a heavy plane high up into the sky?', choices: [['💨', 'Fast air lifts wings'], ['🎈', 'Filled with helium']], answer: 0 },
      try4: 'Hold a strip of paper right under your bottom lip and blow smoothly across the top! Watch the paper lift up as fast air rushes over it!',
      try6: 'Try the paper-strip lift test, then fold a paper airplane and bend the back wing edges slightly up or down to see how air steers the plane!',
      tryEmoji: '✈️',
      age4: {
        title: 'How Rushing Air Lifts Heavy Planes!',
        text: 'An airplane is super heavy, yet it flies like a bird! Engines zoom the plane fast down the runway so air rushes past its curved, slightly tilted wings. The wings push air downwards, and the air pushes the wings UP into the sky!',
        fact: 'Helicopter blades are spinning wings! They whirl through the air so a helicopter can lift straight up without needing a runway!',
        steps: [
          'Step 1: Sitting still on the runway, there is no rushing wind over the wings yet.',
          'Step 2: Engines push the plane fast forward so air zooms over and under the curved wing shape.',
          'Step 3: The wing tilts and curves air downwards, creating strong upward LIFT so the plane soars!'
        ]
      },
      age6: {
        title: 'Airfoils, Airflow, and Lift',
        text: 'Airplane wings have a curved cross-section called an airfoil set at a slight upward tilt. As engines accelerate the plane forward, rushing air flows faster over the curved top (lowering air pressure above) and gets deflected downward off the back edge. Together, lower pressure above and downward air deflection push the wing strongly upward: that force is lift!',
        fact: 'Four forces act on every flying airplane: thrust pushes it forward, drag pulls it back, gravity pulls it down, and wing lift holds it in the sky!',
        steps: [
          'Step 1: Thrust from engines accelerates the airplane along the runway to build fast airflow.',
          'Step 2: Air rushes over the curved airfoil, creating lower pressure on top and deflecting air downward.',
          'Step 3: Once upward lift exceeds gravity, the heavy airplane climbs smoothly into the clouds!'
        ]
      }
    }
  ];

  const QUIZ = [
    { target: 'levers', choices: ['levers', 'gears', 'wings'],
      q4: 'Which simple machine works like a seesaw to lift heavy rocks with a long bar?',
      q6: 'Which machine uses a fulcrum and a long beam to multiply your pushing force?',
      hint: 'Push out at the far end to lift a heavy rock on the short end!' },
    { target: 'pulleys', choices: ['pulleys', 'ramps', 'levers'],
      q4: 'Which wheel-and-rope helper lets you pull DOWN to lift a heavy bucket UP?',
      q6: 'Which machine redirects downward pull and splits weight across extra ropes?',
      hint: 'Look at the top of a flagpole or a tall building crane.' },
    { target: 'gears', choices: ['gears', 'pulleys', 'wings'],
      q4: 'Which toothed wheels lock together and make each neighbour spin the opposite way?',
      q6: 'Which interlocking wheels trade speed and turning power inside bicycles and clocks?',
      hint: 'They have little teeth all around the rim.' },
    { target: 'ramps', choices: ['ramps', 'levers', 'gears'],
      q4: 'Which gentle slope makes rolling a heavy box up onto a truck much easier?',
      q6: 'Which inclined plane spreads a vertical climb over a longer distance to cut effort?',
      hint: 'Think of a wheelchair slope or a winding mountain road.' },
    { target: 'wings', choices: ['wings', 'ramps', 'pulleys'],
      q4: 'What uses fast rushing air to push a heavy airplane up into the sky?',
      q6: 'Which curved airfoil creates upward lift by lowering pressure above and deflecting air down?',
      hint: 'Both birds and airplanes need a pair of these!' }
  ];
  const QUIZ_ROUND = 5;
  const QUIZ_REAL = ['⚙️', 'Go on a Simple Machine Hunt around your home with a grown-up! Spot one lever (door handle or scissors), one ramp (slope or slide), and one wheel or gear!'];

  window.MACHINES_DATA = { MACHINES, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
