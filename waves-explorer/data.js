/* Sound & Light! data (window.WAVES_DATA).
   Ages 4 and 6, Canadian English, zero em/en dashes.
   5 wave labs (pitch, volume, shadows, mirrors, colourlight) + 5-question Wave Detective quiz. */
window.WAVES_DATA = (function () {
  'use strict';

  const WAVES = [
    {
      id: 'pitch',
      name: 'Strings & Pitch',
      short: 'Pitch',
      emoji: '🎸',
      colour: '#7c3aed',
      pinX: 112,
      pinY: 82,
      job: 'Fast wiggles make high notes; slow wiggles make low notes!',
      where: 'Guitars, pianos, mbira thumb pianos, and singing voices',
      secret: 'Short, tight strings vibrate faster for a higher pitch!',
      cool: 'An African mbira thumb piano uses shorter metal keys for high notes and longer keys for low notes!',
      sticker: { emoji: '🎸', name: 'Pitch Player', say: 'You discovered how vibrations make high and low notes!' },
      predict: {
        q: 'Which guitar string makes a HIGHER, squeakier musical note?',
        choices: [['🎻', 'Short tight string'], ['🎸', 'Long loose string'], ['🤝', 'Both sound the same']],
        answer: 0
      },
      age4: {
        title: 'Fast Wiggles Make High Notes!',
        text: 'Every sound starts with something wiggling back and forth! A long, loose string wiggles slowly and makes a deep LOW note. A short, tight string wiggles super fast and makes a bright HIGH note!',
        fact: 'Put your fingers gently on your throat while you hum: you can feel your vocal cords wiggling!',
        steps: [
          'A silent string stays completely still, so the air around it does not wiggle.',
          'Pluck the long string: it vibrates slowly and sings a deep, low note!',
          'Pluck the short string: it vibrates super fast and sings a bright, high note!'
        ]
      },
      age6: {
        title: 'Vibration Speed Controls Pitch!',
        text: 'Sound travels as waves made by vibrating objects. Pitch depends on frequency, or how many vibrations happen each second. Shorter, tighter strings vibrate at higher frequencies, making higher notes than long, loose strings!',
        fact: 'An African mbira thumb piano and a xylophone both follow the same rule: shorter bars or tines vibrate faster to play higher pitches!',
        steps: [
          'Without vibration, air molecules stay calm and no sound wave travels to your ears.',
          'The long string vibrates at a lower frequency, pushing slow, wide sound waves.',
          'The short string vibrates at a much higher frequency, creating rapid waves we hear as a high pitch!'
        ]
      },
      tryEmoji: '🥣',
      check4: { q: 'How did the long string wiggle?', choices: [['🐢', 'Slowly'], ['🐇', 'Very fast'], ['🛑', 'Not at all']], answer: 0, hint: 'Tap both strings again and watch them wiggle.' },
      check6: { q: 'What makes a note sound higher?', choices: [['⚡', 'Faster wiggles'], ['🐘', 'Bigger wiggles'], ['📏', 'A longer string']], answer: 0, hint: 'Tap both strings again. What is different about the wiggles?' },
      try4: 'Hum a deep bear note, then a high bird note with two fingers gently on your throat! Feel the wiggles change!',
      try6: 'Grown-up job: set out two glasses with different amounts of water. Tap each one gently with a wooden spoon. Which one rings higher?',
      home: { id: 'cup-phone', label: 'Try Cup Phone!' }
    },
    {
      id: 'volume',
      name: 'Loud & Quiet Drums',
      short: 'Volume',
      emoji: '🥁',
      colour: '#ec4899',
      pinX: 268,
      pinY: 82,
      job: 'Bigger vibrations push bigger air waves for louder sounds!',
      where: 'Drums, thunder, whispers, and clapping hands',
      secret: 'Hard hits make tall sound waves; gentle taps make tiny waves!',
      cool: 'Protecting your ears from very loud noises keeps the tiny sound sensors inside your ears healthy!',
      sticker: { emoji: '🥁', name: 'Wave Drummer', say: 'You mastered loud and quiet sound waves!' },
      predict: {
        q: 'What changes when you tap a drum HARD instead of gently?',
        choices: [['🌊', 'Bigger taller waves'], ['📏', 'Same wave height'], ['🎵', 'Only changes the note']],
        answer: 0
      },
      age4: {
        title: 'Big Wiggles Make Loud Sounds!',
        text: 'Tap a drum softly and its skin wiggles just a tiny bit, sending small quiet waves through the air. Hit it harder and the drum skin bounces WAY out, sending big booming waves to your ears!',
        fact: 'Keep music and headphones gentle: our ears have super tiny delicate parts that love calm, safe volume!',
        steps: [
          'A quiet drum rests calmly with flat, still air right next to it.',
          'A gentle tap makes small wiggles and short, soft sound waves.',
          'A strong hit sends big bounces through the drum skin, creating tall, booming sound waves!'
        ]
      },
      age6: {
        title: 'Amplitude: Wave Height Means Volume!',
        text: 'A sound wave\'s height is called its amplitude. A soft tap gives the drum little energy, creating short, quiet waves. A harder hit adds more energy, creating tall, high-amplitude waves that sound much louder!',
        fact: 'Scientists measure loudness in decibels. Whispers are around 30 decibels, while thunder right overhead can top 110 decibels!',
        steps: [
          'A resting drum transfers zero energy to the surrounding air.',
          'A light tap transfers a small push, making low-amplitude waves that sound soft.',
          'A big strike transfers lots of energy, making high-amplitude waves that carry much farther!'
        ]
      },
      tryEmoji: '👏',
      check4: { q: 'Which drum hit made the loud sound?', choices: [['💪', 'The big hit'], ['🤏', 'The gentle tap'], ['🤝', 'Both the same']], answer: 0, hint: 'Try both drum sounds again and listen.' },
      check6: { q: 'What did the wave from the gentle tap look like?', choices: [['🐜', 'Short and small'], ['🦒', 'Tall and big'], ['➖', 'Flat, with no wave']], answer: 0, hint: 'Do the gentle tap again and look at the blue wave.' },
      try4: 'Clap once as softly as a mouse, then clap firmly once! Feel how much harder your hands push the air!',
      try6: 'Grown-up job: stretch plastic wrap tight over a bowl. Put a few grains of dry rice on top, then tap softly and then firmly. When do the grains jump higher? Rice stays on the drum, not in mouths!',
      home: { id: 'cup-phone', label: 'Try Cup Phone!' }
    },
    {
      id: 'shadows',
      name: 'Growing Shadows',
      short: 'Shadows',
      emoji: '🔦',
      colour: '#f59e0b',
      pinX: 190,
      pinY: 152,
      job: 'Light travels straight, so blocking it makes a shadow!',
      where: 'Sunny sidewalks, shadow puppets, and sundials',
      secret: 'Low light stretches shadows LONG; high light shrinks them SHORT!',
      cool: 'Never look straight at the Sun: sunlight is so bright it can hurt your eyes!',
      sticker: { emoji: '🔦', name: 'Shadow Shaper', say: 'You stretched and shrank shadows with light!' },
      predict: {
        q: 'When is your outdoor shadow the LONGEST on a sunny day?',
        choices: [['🌅', 'Sun low in sky'], ['🕛', 'Sun right overhead'], ['🤝', 'Same length all day']],
        answer: 0
      },
      age4: {
        title: 'Light Goes Straight, Shadows Stretch!',
        text: 'Light zooms in super straight lines and cannot bend around you! When a flashlight or the Sun sits LOW, your shadow stretches super LONG. When the light moves HIGH above, your shadow shrinks tiny!',
        fact: 'Remember: never look straight at the bright Sun, and never shine flashlights into anyone\'s eyes!',
        steps: [
          'Light rays travel in straight arrows from the lamp toward our toy tree.',
          'Move the light LOW to the side: the blocked light stretches a giant LONG shadow!',
          'Move the light HIGH overhead: the shadow shrinks right underneath the tree!'
        ]
      },
      age6: {
        title: 'Straight Light Rays Shape Every Shadow!',
        text: 'Because light rays travel in straight lines, opaque objects block the rays and cast a dark shadow behind them. A low angle of light (morning or late afternoon) casts a long shadow, while high noon light casts a short shadow!',
        fact: 'Long ago, people built sundials that told the time of day just by watching a stick\'s shadow move and change length! Never look straight at the Sun.',
        steps: [
          'Light rays shoot outward in straight lines until an opaque object blocks their path.',
          'At a low angle, rays skim the top of the tree and hit the ground far away, making a long shadow.',
          'Directly overhead, rays shine straight down so only a short shadow sits beneath the tree!'
        ]
      },
      tryEmoji: '🖐️',
      check4: { q: 'The light was high above the tree. What did the shadow look like?', choices: [['🤏', 'Short'], ['📏', 'Very long'], ['❌', 'There was no shadow']], answer: 0, hint: 'Put the light up high again and look at the ground.' },
      check6: { q: 'Why does the tree make a shadow?', choices: [['✋', 'It blocks the light'], ['💧', 'The ground is wet'], ['🍃', 'Its leaves are dark']], answer: 0, hint: 'Light goes in straight lines. What is standing in its way?' },
      try4: 'In a dim room with a grown-up, shine a flashlight at your hand near a wall. Move your hand closer to the light to make a giant hand shadow!',
      try6: 'Check your shadow outside in the morning and again near lunchtime (never look at the Sun!). Measure how many footsteps long each shadow is!',
      home: { id: 'shadow-tracker', label: 'Try Shadow Tracker!' }
    },
    {
      id: 'mirrors',
      name: 'Mirrors & Periscopes',
      short: 'Mirrors',
      emoji: '🪞',
      colour: '#0284c7',
      pinX: 112,
      pinY: 222,
      job: 'Shiny mirrors bounce light straight around corners!',
      where: 'Bathroom mirrors, submarine periscopes, and bike reflectors',
      secret: 'Two angled mirrors bounce light twice so you can peek over walls!',
      cool: 'Light bounces off a flat mirror at the exact same angle it arrived, just like a bouncy ball!',
      sticker: { emoji: '🪞', name: 'Light Bouncer', say: 'You bounced light through a periscope!' },
      predict: {
        q: 'Light from the ship hits the top mirror inside the periscope tube. Where does the light go next?',
        choices: [['⬇️', 'Down the tube'], ['⬅️', 'Back to the ship'], ['🛑', 'It stops there']],
        answer: 0
      },
      age4: {
        title: 'Bouncing Light Around Corners!',
        text: 'Light loves to travel straight, unless it hits a shiny mirror! A flat mirror bounces light just like a ball bouncing off a wall. Put two tilted mirrors inside a tube to make a periscope that peeks over tall walls!',
        fact: 'Bike reflectors and road signs have tiny corner shapes inside that bounce car headlights right back so drivers can spot you!',
        steps: [
          'A boat floats above a tall wall where eyes down below cannot look straight through.',
          'Light from the boat hits the top tilted mirror and bounces straight down the periscope tube!',
          'The bottom tilted mirror bounces that light sideways right into the explorer\'s eye!'
        ]
      },
      age6: {
        title: 'Reflection: Equal-Angle Light Bounces!',
        text: 'When light strikes a smooth mirror, it reflects at the exact same angle it came in. A periscope places two mirrors at 45-degree angles so light turns two sharp 90-degree corners, letting you see over obstacles!',
        fact: 'Giant space telescopes use huge curved mirrors instead of glass lenses to collect faint starlight from across the universe!',
        steps: [
          'Straight light rays from the ship travel horizontally into the top window of the periscope.',
          'A 45-degree top mirror reflects the rays straight downward inside the dark tube.',
          'A matching 45-degree bottom mirror reflects the image right into your eye around the corner!'
        ]
      },
      tryEmoji: '🪞',
      check4: { q: 'How many mirrors did the light bounce off?', choices: [['2️⃣', 'Two'], ['1️⃣', 'One'], ['0️⃣', 'None']], answer: 0, hint: 'Follow the yellow line with your finger. Count every corner.' },
      check6: { q: 'A wall was in the way. How could you still see the ship?', choices: [['🪞', 'Mirrors bounced the light'], ['🧱', 'Light went through the wall'], ['🌈', 'Light bent around the wall']], answer: 0, hint: 'Follow the yellow line from the ship. What is at each corner?' },
      try4: 'Hold a small unbreakable hand mirror with a grown-up and peek around the corner of a doorway without stepping out! Never point a mirror at the Sun.',
      try6: 'Stand beside a mirror with a friend or grown-up: move until you can see their eyes in the mirror. Can they see your eyes at the exact same moment? Yes, because light bounces both ways along the same path!',
      home: { id: 'mirror-peek', label: 'Try Mirror Peek at Home!' }
    },
    {
      id: 'colourlight',
      name: 'Mixing Coloured Light',
      short: 'Light Colours',
      emoji: '🌈',
      colour: '#e11d48',
      pinX: 268,
      pinY: 222,
      job: 'Red, green, and blue light mix together to shine bright white!',
      where: 'TVs, tablets, stage spotlights, and sunny rainbows',
      secret: 'Mixing coloured light adds brightness, unlike mixing dark paint!',
      cool: 'Look super closely at a colour screen: tiny red, green, and blue dots blend into every colour!',
      sticker: { emoji: '🌈', name: 'Light Mixer', say: 'You mixed red, green, and blue light into white!' },
      predict: {
        q: 'What colour do you get when you shine RED, GREEN, and BLUE spotlights on the exact same spot?',
        choices: [['⬜', 'Bright white light'], ['⬛', 'Muddy dark brown'], ['🩶', 'Plain grey']],
        answer: 0
      },
      age4: {
        title: 'Coloured Light Mixes Into White!',
        text: 'Mixing red, green, and blue paint makes dark brown, but mixing LIGHT is totally different! Shine red, green, and blue flashlights on the same white wall, and they add together into bright glowing WHITE light!',
        fact: 'Red + green light makes glowing yellow! Never shine flashlights or lasers into anyone\'s eyes.',
        steps: [
          'Shine red and green spotlights together: where they overlap, glowing yellow appears!',
          'Add the blue spotlight: green + blue makes cyan, and red + blue makes bright magenta!',
          'Where all three beams meet in the middle, red + green + blue shine pure bright WHITE!'
        ]
      },
      age6: {
        title: 'Additive Colour: How Screens Make Every Colour!',
        text: 'Sunlight looks white because it blends all colours of the rainbow. Light uses additive colour mixing: combining primary red, green, and blue (RGB) light adds wavelengths together, creating yellow, cyan, magenta, and pure white in the centre!',
        fact: 'Every pixel on a TV or tablet is made of microscopic red, green, and blue lights glowing at different brightnesses to trick your eyes into seeing millions of colours!',
        steps: [
          'Red and green light combine additively into bright yellow.',
          'Adding blue light creates cyan with green and magenta with red.',
          'All three RGB beams overlapping at full strength add up to brilliant white light!'
        ]
      },
      tryEmoji: '🌈',
      check4: { q: 'What colour did red light and green light make?', choices: [['🟡', 'Yellow'], ['🟤', 'Brown'], ['🟣', 'Purple']], answer: 0, hint: 'Mix red and green again. Look where they overlap.' },
      check6: { q: 'Red and green light were already mixed. Which light did you add to make white?', choices: [['🔵', 'Blue'], ['🟡', 'Yellow'], ['🟠', 'Orange']], answer: 0, hint: 'You had three lights. Which one was still waiting?' },
      try4: 'Look for a rainbow sparkle on a soap bubble or a sunny window prism with a grown-up: white sunlight hides every colour inside!',
      try6: 'Try splitting white sunlight through a clear glass of water onto white paper with a grown-up to prove white light really holds a rainbow inside! Never look at the Sun.',
      home: { id: 'rainbow-glass', label: 'Try Rainbow in a Glass!' }
    }
  ];

  const QUIZ = [
    {
      target: 'pitch',
      choices: ['pitch', 'shadows', 'colourlight'],
      q4: 'Which one uses fast wiggles on a short string to make a high musical note?',
      q6: 'Which property of sound gets higher when a shorter, tighter string vibrates at a greater frequency?',
      hint: 'Think of plucking a short guitar string or an mbira key!'
    },
    {
      target: 'volume',
      choices: ['volume', 'mirrors', 'pitch'],
      q4: 'Which one makes tall, booming sound waves when you hit a drum harder?',
      q6: 'Which wave feature grows taller (higher amplitude) when you strike a drum with more energy?',
      hint: 'Gentle taps are quiet, big hits are loud!'
    },
    {
      target: 'shadows',
      choices: ['shadows', 'volume', 'mirrors'],
      q4: 'Which one stretches super long when the light is low and shrinks short when the light is high?',
      q6: 'What forms behind an opaque object because light rays travel in straight lines?',
      hint: 'Block a flashlight beam and watch the dark shape behind it!'
    },
    {
      target: 'mirrors',
      choices: ['mirrors', 'colourlight', 'shadows'],
      q4: 'Which one bounces light around two corners so a submarine can peek above the sea?',
      q6: 'Which device uses two 45-degree reflective surfaces to bounce light around an obstacle?',
      hint: 'Light bounces off a shiny mirror at the exact matching angle!'
    },
    {
      target: 'colourlight',
      choices: ['colourlight', 'pitch', 'volume'],
      q4: 'Which one mixes red, green, and blue spotlights to shine bright white?',
      q6: 'Where does additive RGB mixing turn red, green, and blue beams into yellow, cyan, magenta, and white?',
      hint: 'Think of glowing TV screens and overlapping stage spotlights!'
    }
  ];

  const QUIZ_ROUND = 5;
  const QUIZ_REAL = ['🎵', 'Try a Sound & Light scavenger hunt at home with a grown-up: find one thing that vibrates to make sound, one shiny mirror, and one shadow on the floor!'];

  return { WAVES, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
