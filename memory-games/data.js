/* Memory Games! data (Canadian English, zero em/en dashes, age 4 and age 6). */
(function () {
  'use strict';

  const STICKERS = [
    { id: 'pairs-dino', emoji: '🦖', name: 'Dino and Space Matcher' },
    { id: 'pairs-ocean', emoji: '🐙', name: 'Ocean and Sky Matcher' },
    { id: 'pairs-body', emoji: '🫀', name: 'Body and Nature Matcher' },
    { id: 'echo', emoji: '🎵', name: 'Pattern Echo Pro' },
    { id: 'tray', emoji: '🧺', name: 'Sharp Eyes Explorer' }
  ];

  // Picture Pair Flip decks: Easy uses the first 3 cards (6 tiles), Medium 6 (12 tiles), Hard all 8 (16 tiles)
  const DECKS = [
    {
      id: 'pairs-dino',
      emoji: '🦖',
      title: 'Dinos and Space',
      colour: '#ea580c',
      sticker: STICKERS[0],
      cards: [
        { id: 'trex', emoji: '🦖', name: 'T. rex', fact: 'T. rex had teeth as big as bananas!' },
        { id: 'rocket', emoji: '🚀', name: 'Rocket', fact: 'Rockets push hot gas down to blast up into space!' },
        { id: 'saturn', emoji: '🪐', name: 'Saturn', fact: 'Saturn has icy rings and more than 250 moons!' },
        { id: 'stego', emoji: '🦕', name: 'Long-Neck', fact: 'Long-necked dinosaurs lived millions of years ago!' },
        { id: 'moon', emoji: '🌕', name: 'Moon', fact: 'The Moon has no wind, so astronaut footprints stay!' },
        { id: 'volcano', emoji: '🌋', name: 'Volcano', fact: 'Hot melted rock bursts out of volcanoes as lava!' },
        { id: 'fossil', emoji: '🦴', name: 'Fossil', fact: 'Fossils are the stony remains of plants and animals from long, long ago!' },
        { id: 'comet', emoji: '☄️', name: 'Comet', fact: 'Comets are balls of ice and dust that grow long glowing tails near the Sun!' }
      ]
    },
    {
      id: 'pairs-ocean',
      emoji: '🐙',
      title: 'Ocean and Weather',
      colour: '#0284c7',
      sticker: STICKERS[1],
      cards: [
        { id: 'whale', emoji: '🐋', name: 'Blue Whale', fact: 'A blue whale is the heaviest animal that has ever lived!' },
        { id: 'rainbow', emoji: '🌈', name: 'Rainbow', fact: 'Stand with the Sun behind you and rain in front to spot a rainbow!' },
        { id: 'octopus', emoji: '🐙', name: 'Octopus', fact: 'An octopus has three hearts and blue blood!' },
        { id: 'snow', emoji: '❄️', name: 'Snowflake', fact: 'Snow crystals grow with six sides!' },
        { id: 'turtle', emoji: '🐢', name: 'Sea Turtle', fact: 'Sea turtles breathe air, so they swim up to the surface to take a breath!' },
        { id: 'cloud', emoji: '⛈️', name: 'Storm Cloud', fact: 'Lightning heats the air so fast that it makes thunder!' },
        { id: 'shark', emoji: '🦈', name: 'Shark', fact: 'A shark has no bones: its skeleton is made of bendy cartilage, like the tip of your nose!' },
        { id: 'wave', emoji: '🌊', name: 'Ocean Wave', fact: 'Most ocean waves are made by wind blowing across the water!' }
      ]
    },
    {
      id: 'pairs-body',
      emoji: '🫀',
      title: 'Body and Nature',
      colour: '#e11d48',
      sticker: STICKERS[2],
      cards: [
        { id: 'heart', emoji: '❤️', name: 'Heart', fact: 'Your heart beats more than 100,000 times every day!' },
        { id: 'bee', emoji: '🐝', name: 'Honeybee', fact: 'Honeybees do a waggle dance to show friends where flowers are!' },
        { id: 'tooth', emoji: '🦷', name: 'Tooth', fact: 'Tooth enamel is the hardest part of your whole body!' },
        { id: 'lungs', emoji: '🫁', name: 'Lungs', fact: 'Your two spongy lungs pull fresh oxygen into your body!' },
        { id: 'brain', emoji: '🧠', name: 'Brain', fact: 'Your brain helps you think, imagine, and remember!' },
        { id: 'sunflower', emoji: '🌻', name: 'Sunflower', fact: 'Plants use sunshine, water, and air to make their own food!' },
        { id: 'eye', emoji: '👁️', name: 'Eye', fact: 'The picture inside your eye is upside down, and your brain flips it the right way up!' },
        { id: 'caterpillar', emoji: '🐛', name: 'Caterpillar', fact: 'A caterpillar changes into a butterfly inside a chrysalis!' }
      ]
    }
  ];

  // Sparky's Colour and Sound Echo pads (distinct colours, shapes, names, and gentle C-major notes)
  const ECHO_PADS = [
    { id: 0, name: 'Red Bell', emoji: '🔔', colour: '#ef4444', freq: 523.25 },
    { id: 1, name: 'Yellow Star', emoji: '⭐', colour: '#facc15', freq: 659.25 },
    { id: 2, name: 'Green Frog', emoji: '🐸', colour: '#22c55e', freq: 783.99 },
    { id: 3, name: 'Blue Wave', emoji: '🌊', colour: '#3b82f6', freq: 1046.5 }
  ];

  // What's Missing? Tray pool (real everyday science and nature objects kids can also find at home!)
  const TRAY_ITEMS = [
    { id: 'magnifier', emoji: '🔍', name: 'Magnifying Glass' },
    { id: 'magnet', emoji: '🧲', name: 'Magnet' },
    { id: 'compass', emoji: '🧭', name: 'Compass' },
    { id: 'shell', emoji: '🐚', name: 'Seashell' },
    { id: 'leaf', emoji: '🍃', name: 'Green Leaf' },
    { id: 'feather', emoji: '🪶', name: 'Feather' },
    { id: 'nut', emoji: '🌰', name: 'Nut' },
    { id: 'spoon', emoji: '🥄', name: 'Metal Spoon' },
    { id: 'apple', emoji: '🍎', name: 'Red Apple' },
    { id: 'rock', emoji: '🪨', name: 'Smooth Rock' }
  ];

  window.MEMORY_DATA = { STICKERS, DECKS, ECHO_PADS, TRAY_ITEMS };
})();
