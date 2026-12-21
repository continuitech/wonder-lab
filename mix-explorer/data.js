/* Mix & Fizz! data (window.MIX_DATA).
   Five labs of kitchen chemistry: paint colour mixing; what dissolves in water;
   oil and water (and soap); baking soda and vinegar (a chemical change); red
   cabbage juice, a colour changer for acids and bases.
   Ages 4 and 6, Canadian English, no em or en dashes.
   Only kitchen things are used. Grown-up text says: never mix household cleaners.
   Fields of a lab: the same as melt-explorer/data.js (see its header). */
window.MIX_DATA = (function () {
  'use strict';

  const LABS = [
    {
      id: 'colours',
      name: 'Paint Mixer',
      emoji: '🎨',
      colour: '#f59e0b',
      predict4: {
        q: 'We mix red paint and yellow paint. What colour will we get?',
        choices: [['🟠', 'Orange'], ['🟢', 'Green'], ['🟣', 'Purple']],
        answer: 0
      },
      predict6: {
        q: 'We mix red, yellow and blue paint, all three together. What colour will we get?',
        choices: [['🟤', 'Muddy brown'], ['⚪', 'White'], ['🌈', 'Rainbow stripes']],
        answer: 0
      },
      age4: {
        title: 'Two Colours Make a New One',
        text: 'Red and yellow make orange. Blue and yellow make green. Red and blue make purple. Mixing paint makes new colours!',
        fact: 'Paint is not food. Wash your hands after painting.'
      },
      age6: {
        title: 'Primary and Secondary Colours',
        text: 'Red, yellow and blue are the primary colours of paint. Mix two of them and you get a secondary colour: orange, green or purple. Mix all three and they cover each other up, so you get a dark, muddy brown. Paint makes colour by soaking up light, so the more paints you mix, the darker it gets.',
        fact: 'Coloured LIGHTS mix differently from paint: red, green and blue light together make white! You can try that in Sound and Light.'
      },
      check4: {
        q: 'Blue paint and yellow paint make which colour?',
        choices: [['🟢', 'Green'], ['🟠', 'Orange'], ['🟣', 'Purple']],
        answer: 0,
        hint: 'Look at your colour cards: which one did blue and yellow make?'
      },
      check6: {
        q: 'Which two paints make purple?',
        choices: [['🔴🔵', 'Red and blue'], ['🔴🟡', 'Red and yellow'], ['🔵🟡', 'Blue and yellow']],
        answer: 0,
        hint: 'Look at your colour cards: which two made purple?'
      },
      sticker: { emoji: '🎨', name: 'Colour Mixer' },
      tryEmoji: '🖌️',
      try4: 'With a grown-up, put a blob of red paint and a blob of yellow paint on paper. Mix them with your finger. What colour did you make?',
      try6: 'Paint a colour wheel: red, yellow and blue, with each pair mixed in between. Then add a tiny bit of white to one colour. What happens?',
      home: 'walking-water',
      homeLabel: 'Walking Water',
      grown: 'This is paint (pigment) mixing, where each colour absorbs part of the light, so mixing makes darker colours and all three primaries give a dark brown. Light mixing works the other way (red, green and blue light add up to white), which is in the Sound & Light world. Washable children\'s paint is best; keep it away from mouths.'
    },
    {
      id: 'dissolve',
      name: 'Stir It In',
      emoji: '🥄',
      colour: '#0ea5e9',
      predict4: {
        q: 'We stir sugar into water. What will happen to the sugar?',
        choices: [['🫥', 'It disappears'], ['⬇️', 'It stays on the bottom'], ['⬆️', 'It floats on top']],
        answer: 0
      },
      predict6: {
        q: 'Will a sugar cube dissolve faster in warm water or in cold water?',
        choices: [['♨️', 'Warm water'], ['🧊', 'Cold water'], ['🤝', 'Both the same']],
        answer: 0
      },
      age4: {
        title: 'Some Things Disappear in Water',
        text: 'Sugar and salt broke into bits too tiny to see. We say they dissolve. Sand and rice do not dissolve. They sink to the bottom.',
        fact: 'The sugar is still there: sugar water tastes sweet! Only taste food things, and only with a grown-up.'
      },
      age6: {
        title: 'Dissolving',
        text: 'When you stir sugar into water, the water particles pull the sugar apart into pieces far too small to see, and they spread all through the water. That is dissolving. Warm water particles move faster, so they pull the sugar apart faster. Sand and rice do not dissolve: they just sink.',
        fact: 'The sugar did not vanish. Leave a plate of salty water in the sun until the water dries up, and the salt comes back as tiny crystals!'
      },
      check4: {
        q: 'Which one will NOT dissolve in water?',
        choices: [['🏖️', 'Sand'], ['🍬', 'Sugar'], ['🧂', 'Salt']],
        answer: 0,
        hint: 'Look at the glasses again: which one still has bits on the bottom?'
      },
      check6: {
        q: 'Sugar dissolved in water. Where did it go?',
        choices: [['🔬', 'Into tiny bits all through the water'], ['💨', 'Up into the air'], ['🫥', 'It is gone forever']],
        answer: 0,
        hint: 'Remember the zoom circle: where were the sugar bits?'
      },
      sticker: { emoji: '🥄', name: 'Dissolve Detective' },
      tryEmoji: '🥄',
      try4: 'With a grown-up, stir a spoon of sugar into a cup of water. Can you still see it? Take a tiny sip: is it sweet? Only taste food things!',
      try6: 'With a grown-up, drop a sugar cube into cold water and one into warm tap water. Stir each one the same way and count your stirs. Which one disappears first?',
      home: null,
      homeLabel: '',
      grown: 'Use warm tap water, not hot or boiling water. Tasting is only for food (sugar or salt water) and only with you; nothing else in a science test is tasted. Sand, rice and small grains are a choking risk for young children. Dissolved sugar and salt are still present as molecules and ions; evaporating salt water leaves salt crystals.'
    },
    {
      id: 'oil',
      name: 'Oil and Water',
      emoji: '🫒',
      colour: '#ca8a04',
      predict4: {
        q: 'We pour oil into water and shake it hard. Then we wait. What happens?',
        choices: [['⬆️', 'The oil goes back to the top'], ['🤝', 'They stay mixed'], ['⬇️', 'The oil sinks to the bottom']],
        answer: 0
      },
      predict6: {
        q: 'We pour oil into water and shake it hard. Then we wait. What happens?',
        choices: [['⬆️', 'The oil goes back to the top'], ['🤝', 'They stay mixed'], ['⬇️', 'The oil sinks to the bottom']],
        answer: 0
      },
      age4: {
        title: 'Oil and Water Do Not Mix',
        text: 'Oil and water do not want to mix. Shake them, and the oil floats back up to the top. A drop of soap helps them mix!',
        fact: 'Soap grabs oil. That is how soap washes greasy hands!'
      },
      age6: {
        title: 'Oil Floats, Soap Helps',
        text: 'Water particles hold on tight to each other and squeeze the oil out, so oil and water separate. Oil is lighter for its size than water, so it floats on top. Soap particles have one end that likes water and one end that likes oil, so they hold tiny oil drops in the water. That is how soap washes greasy plates.',
        fact: 'In the lava bottle, the fizzy tablet made bubbles of gas that carried blobs of coloured water up through the oil. At the top the bubbles popped and the blobs sank down. Fizzy tablets are medicine: that part is a grown-up job.'
      },
      check4: {
        q: 'Oil and water are in a bottle. Which one floats on top?',
        choices: [['🫒', 'The oil'], ['💧', 'The water'], ['🤝', 'They mix together']],
        answer: 0,
        hint: 'Look at the bottle again: which colour is on top?'
      },
      check6: {
        q: 'Which one helps oil and water mix?',
        choices: [['🧴', 'A drop of soap'], ['🧂', 'A pinch of salt'], ['🧊', 'An ice cube']],
        answer: 0,
        hint: 'Remember the last shake: what did we add that made it stay cloudy?'
      },
      sticker: { emoji: '🫒', name: 'Oil and Water Boss' },
      tryEmoji: '🧴',
      try4: 'With a grown-up, put water and a spoon of cooking oil in a small plastic bottle. Close the lid tight and shake! Watch the oil float back up.',
      try6: 'Shake water and oil in a closed plastic bottle and count how long the oil takes to go back to the top. Then add one drop of dish soap and shake again. Count again!',
      home: 'magic-milk',
      homeLabel: 'Magic Milk',
      grown: 'Use a small plastic bottle with the lid on tight, over a tray: spilled oil makes floors slippery. Soap is an emulsifier: its molecules have a water-loving end and an oil-loving end. The lava bottle (oil over coloured water, plus a piece of an effervescent antacid tablet) is a grown-up job: the tablet is medicine, keep the packet away from children, and no one drinks the bottle.'
    },
    {
      id: 'fizz',
      name: 'Fizz Lab',
      emoji: '🫧',
      colour: '#16a34a',
      predict4: {
        q: 'We pour vinegar on baking soda again and again. Will it fizz every time?',
        choices: [['🛑', 'No, it stops'], ['✅', 'Yes, every time'], ['⬆️', 'It gets bigger each time']],
        answer: 0
      },
      predict6: {
        q: 'One spoon of baking soda. We keep adding vinegar. What happens to the fizz?',
        choices: [['🛑', 'It stops when the baking soda is used up'], ['♾️', 'It fizzes forever'], ['⬆️', 'It gets bigger and bigger']],
        answer: 0
      },
      age4: {
        title: 'Making a New Gas!',
        text: 'Baking soda and vinegar make a gas. The gas makes the bubbles! When all the baking soda is used up, the fizzing stops. Add more baking soda, and it fizzes again!',
        fact: 'Vinegar stings eyes. Wear sunglasses as lab goggles, and keep your hands away from your eyes.'
      },
      age6: {
        title: 'A Chemical Change',
        text: 'Vinegar is an acid and baking soda is a base. When they meet, they make something new: a gas called carbon dioxide, plus water and a kind of salt. Each pour of vinegar used up some baking soda, until there was none left. That is a chemical change: new stuff is made. Melting is different: melted ice can freeze back into ice.',
        fact: 'The balloon filled up with carbon dioxide, the same gas that makes fizzy drinks bubble. Never put a lid on a fizzing bottle.'
      },
      check4: {
        q: 'Why did the fizzing stop?',
        choices: [['🥄', 'The baking soda ran out'], ['🧊', 'The cup got cold'], ['🥤', 'The cup was too small']],
        answer: 0,
        hint: 'Remember: what did we add to make it fizz again?'
      },
      check6: {
        q: 'Which one is a chemical change that makes something new?',
        choices: [['🫧', 'Baking soda and vinegar fizzing'], ['🧊', 'Ice melting'], ['🍫', 'Chocolate melting']],
        answer: 0,
        hint: 'Melted ice can freeze back. Which one made a brand new gas?'
      },
      sticker: { emoji: '🫧', name: 'Fizz Chemist' },
      tryEmoji: '🌋',
      try4: 'With a grown-up, put a spoon of baking soda in a cup on a tray. Add vinegar, a little at a time. When does the fizz stop? Sunglasses on!',
      try6: 'With a grown-up, try one spoon of baking soda, then two spoons, with the same vinegar each time. Which one fizzes longer? Sunglasses on!',
      home: 'volcano',
      homeLabel: 'Fizzing Volcano',
      grown: 'Baking soda (sodium bicarbonate) and vinegar (acetic acid) react to make carbon dioxide, water and sodium acetate. Vinegar stings eyes: sunglasses or goggles, and hands washed after. Never cap a fizzing bottle. A balloon over a bottle is fine; balloons are a choking risk for young children, so the balloon is a grown-up job. Only kitchen ingredients: never mix household cleaners (some, such as bleach with vinegar or with ammonia, give off poisonous gas).'
    },
    {
      id: 'cabbage',
      name: 'Cabbage Colours',
      emoji: '🟣',
      colour: '#7c3aed',
      predict4: {
        q: 'We add lemon juice to purple cabbage juice. What will happen?',
        choices: [['🩷', 'It turns pink'], ['🟣', 'It stays purple'], ['🔵', 'It turns blue']],
        answer: 0
      },
      predict6: {
        q: 'What will baking soda water do to purple cabbage juice?',
        choices: [['🔵', 'Turn it blue or green'], ['🩷', 'Turn it pink'], ['🟣', 'Nothing at all']],
        answer: 0
      },
      age4: {
        title: 'A Colour Changer!',
        text: 'Red cabbage juice is a colour changer. Lemon juice and vinegar are sour: they turn it pink. Baking soda water turns it blue or green. Plain water does not change it.',
        fact: 'Cutting the cabbage and pouring hot water are grown-up jobs.'
      },
      age6: {
        title: 'Acids and Bases',
        text: 'Red cabbage has a natural colour that changes with what you add. Sour things like lemon juice and vinegar are acids: they turn it pink or red. Baking soda is a base: it turns it blue or green. Plain water is neither, so it stays purple. When you added baking soda to the lemon cup, the base used up the acid. It fizzed, and the colour moved back towards blue!',
        fact: 'Scientists call a colour changer like this an indicator. Only use kitchen things for it, never cleaners.'
      },
      check4: {
        q: 'Which one turned the cabbage juice pink?',
        choices: [['🍋', 'Lemon juice'], ['💧', 'Plain water'], ['🥄', 'Baking soda water']],
        answer: 0,
        hint: 'Look at the cups again: which cup is pink?'
      },
      check6: {
        q: 'A mystery drink turns cabbage juice pink. What is it?',
        choices: [['🍋', 'An acid'], ['🥄', 'A base'], ['💧', 'Plain water']],
        answer: 0,
        hint: 'Lemon and vinegar turned it pink. Are they acids or bases?'
      },
      sticker: { emoji: '🟣', name: 'Colour Changer' },
      tryEmoji: '🥬',
      try4: 'Grown-up job: chop some red cabbage, cover it with hot water, let it cool, and pour off the purple juice. Then you add lemon juice to one cup and baking soda to another!',
      try6: 'Make cabbage juice with a grown-up (cutting and hot water are grown-up jobs). Test five kitchen things, like lemon, vinegar, milk, baking soda and plain water. Line the cups up from pinkest to bluest!',
      home: null,
      homeLabel: '',
      grown: 'Making the juice: an adult chops a few red cabbage leaves, covers them with hot water, waits until it is cool, then strains it. It stains clothes and counters. Use kitchen items only (lemon juice, vinegar, baking soda, milk, water). Never use household cleaners for this, and never mix cleaners: bleach mixed with vinegar or with ammonia gives off poisonous gas. The colour comes from anthocyanins: red or pink in acids, purple near neutral, blue and then green in bases.'
    }
  ];

  return { LABS };
})();
