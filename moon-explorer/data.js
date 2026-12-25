/* Moon Magic! data (Canadian English, no em or en dashes, ages 4 and 6).
   Four labs share one picture of the Sun, Earth and Moon, and the child moves the Moon.
   Each lab: a guess (WL.guess, before the test), the tests (drawn and run in index.html),
   notice and explain (age4 / age6), one check question (WL.check: check4 / check6), a
   sticker, and a "Your turn, for real!" card. Sticker ids are "moon:<id>".
   STOPS are the eight Moon shapes. TONIGHT says where to look for the real Moon. */
(function () {
  'use strict';

  const LABS = [
    {
      id: 'shapes', emoji: '🌙', name: 'Moon Shapes', colour: '#4338ca', art: ['#1e1b4b', '#6366f1'],
      sticker: { id: 'shapes', emoji: '📷', name: 'Moon Photographer' },
      home: { id: 'moon-craters', label: 'Moon Craters' },
      guess4: {
        q: 'One night the Moon is a thin smile. Another night it is a big round ball. What makes its shape change?',
        choices: [['🔆', 'We see more or less of its bright side'], ['☁️', 'Clouds cover part of it'], ['🎈', 'It shrinks and grows']], answer: 0
      },
      guess6: {
        q: 'Some nights the Moon is round. Some nights it is a thin smile. What makes its shape change?',
        choices: [['🔆', 'We see more or less of its bright side'], ['🌍', 'Earth\'s shadow covers part of it'], ['🎈', 'It really shrinks and grows']], answer: 0
      },
      cue4: 'Tap the Moon! It moves around Earth. What do you see from Zambia?',
      cue6: 'Tap the Moon, or pull it around Earth with your finger. Watch what you see from Zambia!',
      age4: {
        title: 'The Moon Goes Round and Round',
        text: 'The Moon is a ball of grey rock. It has no light of its own. The Sun shines on one side of it. As the Moon goes around Earth, we see a little, or half, or all of the bright side. One trip takes about a month.',
        fact: 'In Zambia a thin Moon often looks like a smile. Far away in Canada, the same Moon often leans over on its side!'
      },
      age6: {
        title: 'Phases of the Moon',
        text: 'These shapes are called phases. The Sun always lights half of the Moon. As the Moon goes around Earth, we see different amounts of that bright half: new, crescent, quarter, gibbous, full, and back again. It takes about 29 and a half days. The word month comes from the word Moon!',
        fact: 'The Moon always shows us the same face. Nobody had seen the far side until a space probe took photos of it in 1959!'
      },
      check4: {
        q: 'What did the Moon do while its shape changed?',
        choices: [['🔄', 'It went around Earth'], ['🛑', 'It stayed still'], ['📏', 'It went far away and came back']], answer: 0,
        hint: 'Think about where you pushed it.'
      },
      check6: {
        q: 'Tonight the Moon is a thin crescent. How much of the whole Moon is the Sun lighting up?',
        choices: [['🔦', 'Half of it'], ['🕯️', 'Only a thin slice of it'], ['💡', 'All of it']], answer: 0,
        hint: 'Look at the Moon in the space picture. The Sun shines on it from one side.'
      },
      tryEmoji: '🌙',
      try4: 'Look for the real Moon with a grown-up. Is it a smile, a half or a ball? Draw it! If you cannot find it, try again tomorrow.',
      try6: 'Make a Moon diary. Draw the real Moon every night for one week. Does the bright part grow or shrink? If you cannot find it in the evening, look early in the morning.'
    },
    {
      id: 'sun', emoji: '☀️', name: 'Sun Hides', colour: '#c2410c', art: ['#0c4a6e', '#fb923c'],
      sticker: { id: 'sun', emoji: '🌑', name: 'Eclipse Chaser' },
      home: { id: 'shadow-tracker', label: 'Shadow Tracker' },
      rule: 'Never look right at the Sun. It can hurt your eyes forever.',
      guess4: {
        q: 'Sometimes the sky goes dark in the middle of the day! What do you think is happening?',
        choices: [['🌑', 'The Moon slides in front of the Sun'], ['☁️', 'A giant storm cloud comes'], ['🌇', 'The Sun goes down early']], answer: 0
      },
      guess6: {
        q: 'The Sun is about 400 times wider than the Moon. But sometimes the Moon hides the whole Sun! How can it?',
        choices: [['📏', 'The Moon is much closer to us'], ['🎈', 'The Moon grows bigger that day'], ['🔅', 'The Sun shrinks that day']], answer: 0
      },
      cue4: 'This Sun is only a picture, so we can play. Let us pretend the Moon is far away, next to the Sun. Tap the Moon to bring it closer!',
      cue6: 'This Sun is only a picture, so we can play. Let us pretend the Moon is far away, next to the Sun. Tap the Moon, or pull it, to bring it closer!',
      age4: {
        title: 'The Moon Hides the Sun',
        text: 'The Sun is giant, but it is far, far away. The Moon is small, but it is close. When the Moon slides right in front, its shadow falls on us. The day goes dark for a few minutes! This is a solar eclipse.',
        fact: 'In June 2001 it happened in Zambia! The sky went dark in the afternoon for about three minutes, and birds flew off to bed.'
      },
      age6: {
        title: 'A Solar Eclipse',
        text: 'The Sun is about 400 times wider than the Moon, but it is also about 400 times further away. So in our sky they look the same size! When the Moon lines up, its shadow makes a small dark spot on Earth. Most months the shadow goes over the top of us or under us, so there is no eclipse.',
        fact: 'In June 2001 the Moon hid the whole Sun over Zambia for about three minutes. One place can wait hundreds of years for its next one!'
      },
      check4: {
        q: 'There is an eclipse today! What is the safe way to see it?',
        choices: [['📄', 'Look at the picture from a tiny hole'], ['😎', 'Look at the Sun with sunglasses'], ['👀', 'Look at the Sun very quickly']], answer: 0,
        hint: 'We never look right at the Sun. Which one looks at something else?'
      },
      check6: {
        q: 'The Moon goes past the Sun every month. Why is there no eclipse in most months?',
        choices: [['📐', 'Its path is tilted, so its shadow misses us'], ['🛑', 'The Moon stops in some months'], ['☁️', 'Clouds get in the way']], answer: 0,
        hint: 'Think about the first five months. Where did the shadow go?'
      },
      tryEmoji: '👍',
      try4: 'Go outside with a grown-up and look at a tree far away. Close one eye and hold up your thumb. Can your little thumb hide the whole tree? Try it with trees and houses, never with the Sun!',
      try6: 'Outside with a grown-up, close one eye and hide a tree with your thumb. Move your thumb closer, then further away. When does it hide the most? Use trees and houses, never the Sun!'
    },
    {
      id: 'red', emoji: '🔴', name: 'Moon Turns Red', colour: '#b91c1c', art: ['#1e1b4b', '#b91c1c'],
      sticker: { id: 'red', emoji: '🔴', name: 'Red Moon Spotter' },
      home: null,
      guess4: {
        q: 'Some nights the full Moon turns dark red! What do you think makes it red?',
        choices: [['🌅', 'Red light from sunsets on Earth'], ['🔥', 'It gets very hot'], ['🌫️', 'Red dust blows over it']], answer: 0
      },
      guess6: {
        q: 'Sometimes a full Moon turns dark red for about an hour. Where does the red light come from?',
        choices: [['🌅', 'From sunsets all around Earth'], ['🌋', 'From hot rocks on the Moon'], ['🪐', 'From the planet Mars']], answer: 0
      },
      cue4: 'It is night, and the Moon is full. Tap the Moon to slide it into Earth\'s big shadow!',
      cue6: 'It is night, and the Moon is full. Tap the Moon, or pull it, to slide it into Earth\'s shadow!',
      age4: {
        title: 'The Moon in Earth\'s Shadow',
        text: 'Earth was in the way of the sunlight, so the Moon was in Earth\'s shadow. But a little light went through our air and bent around to the Moon. Our air lets red light through best, like at sunset. So the Moon glowed red! This is a lunar eclipse.',
        fact: 'It is safe to look at a red Moon with just your eyes. It is only the Sun we must never look at!'
      },
      age6: {
        title: 'A Lunar Eclipse',
        text: 'Earth moved right between the Sun and the Moon, and its shadow covered the Moon. Some sunlight skimmed through our air. The air scattered the blue light away, and bent the red light onto the Moon. It is the light of all the sunrises and sunsets on Earth, all at once!',
        fact: 'The bite always has a round edge. More than 2,000 years ago, Aristotle in Greece saw that and worked out that Earth must be a ball!'
      },
      check4: {
        q: 'Where was the Moon when it turned red?',
        choices: [['🌍', 'In Earth\'s shadow'], ['☀️', 'Next to the Sun'], ['☁️', 'Behind a cloud']], answer: 0,
        hint: 'Think about where you pushed it.'
      },
      check6: {
        q: 'We took Earth\'s air away, and the Moon went black. Why?',
        choices: [['🚫', 'No red light could bend around to it'], ['🧊', 'It got too cold to shine'], ['📏', 'It moved further away']], answer: 0,
        hint: 'Look at the red lines. What did they go through on the way?'
      },
      tryEmoji: '🔦',
      try4: 'In a dark room with a grown-up, shine a flashlight on a ball. Now slide your hand in between. Watch the shadow cover the ball, like Earth\'s shadow on the Moon!',
      try6: 'Be the Earth! In a dark room, a grown-up stands behind you and shines a flashlight over your head. Hold a ball up high in front of you, then lower it. Can you catch it in the shadow of your head?'
    },
    {
      id: 'tides', emoji: '🏖️', name: 'Tides', colour: '#0f766e', art: ['#7dd3fc', '#0f766e'],
      sticker: { id: 'tides', emoji: '🦀', name: 'Tide Keeper' },
      home: { id: 'sink-float', label: 'Sink or Float?' },
      guess4: {
        q: 'The Moon is very, very far away. Can it move the water in the sea?',
        choices: [['🌊', 'Yes, it pulls the water'], ['🔭', 'No, it is too far away'], ['🌧️', 'Only when it rains']], answer: 0
      },
      guess6: {
        q: 'The sea comes up the beach, and then it goes back down. How many times does it come up high in one day, at most beaches?',
        choices: [['✌️', 'Two times'], ['☝️', 'One time'], ['🖐️', 'Five times']], answer: 0
      },
      cue4: 'Let us pretend there is no Moon. The sea is flat and still. Now tap the Moon to bring it back. Watch the sea!',
      cue6: 'Let us pretend there is no Moon. The sea is flat and still. Now tap the Moon to bring it back, and watch the sea in both pictures!',
      age4: {
        title: 'The Moon Pulls the Sea',
        text: 'The Moon pulls on the sea and makes it bulge. One bulge is under the Moon, and one is on the far side. Earth spins once a day, so your beach goes through the deep water. Up comes the sea: high tide! Then down it goes: low tide.',
        fact: 'Zambia has no seaside. But the big Zambezi River runs all the way to the Indian Ocean, and the sea goes up and down there every day.'
      },
      age6: {
        title: 'High Tide and Low Tide',
        text: 'The Moon pulls hardest on the water that is nearest, so the sea bulges there. On the far side it pulls the least. The water there gets left behind, and that makes a second bulge. Earth spins through both bulges, so most beaches get two high tides a day. The Sun pulls too. When the Sun, the Moon and Earth line up, the tides are extra big.',
        fact: 'The biggest tides in the world are in Canada, in the Bay of Fundy. The sea can rise 16 metres. That is about as tall as three giraffes, one on top of the other!'
      },
      check4: {
        q: 'The boat was stuck on the sand. What did it need?',
        choices: [['🌊', 'High tide'], ['🏜️', 'Low tide'], ['💨', 'A big wind']], answer: 0,
        hint: 'Does a boat float on deep water or on dry sand?'
      },
      check6: {
        q: 'Which Moons made the extra high tides?',
        choices: [['🟣', 'New Moon and full Moon'], ['🟠', 'The two half Moons'], ['🟢', 'They were all the same']], answer: 0,
        hint: 'Look at your chart. Which Moons have the tallest bars?'
      },
      tryEmoji: '🏖️',
      try4: 'Make a beach with a grown-up! Put sand at one end of a tray and water at the other. Pour in more water for high tide. Scoop it out for low tide. What gets wet?',
      try6: 'Make a beach in a tray with a grown-up. Stand a ruler in the sand. Pour in water for high tide and read the ruler. Scoop some out for low tide and read it again. How big was your tide?'
    }
  ];

  /* The eight Moon shapes. e: how far round Earth, in degrees (0 = on the Sun's side). */
  const STOPS = [
    { id: 'new', e: 0, day: 0, name4: 'No Moon!', name6: 'New Moon',
      say4: 'Where did it go? Its bright side is facing away from us!',
      say6: 'New Moon. Its bright side faces away from us, so we cannot see it.' },
    { id: 'cres1', e: 45, day: 4, name4: 'A thin smile', name6: 'Crescent, growing',
      say4: 'A thin smile! We see a little bit of the bright side.',
      say6: 'A crescent. We see a thin slice of the bright side. Look for it just after sunset.' },
    { id: 'half1', e: 90, day: 7, name4: 'Half a Moon', name6: 'First quarter',
      say4: 'Half a Moon!',
      say6: 'First quarter. The Moon is a quarter of the way around, and it looks like a half Moon.' },
    { id: 'gib1', e: 135, day: 11, name4: 'Nearly round', name6: 'Gibbous, growing',
      say4: 'Bigger! It is nearly round.',
      say6: 'Gibbous. That means more than half. It is still growing.' },
    { id: 'full', e: 180, day: 15, name4: 'Full Moon', name6: 'Full Moon',
      say4: 'A full Moon! We see all of the bright side. Look at the little picture. The Moon goes just past Earth\'s shadow, so the Sun still lights it up.',
      say6: 'Full Moon! We see all of the bright side. Why does Earth not block the light? The Moon\'s path is tilted, so most months it goes just above or below Earth\'s shadow. When it goes right in, that is an eclipse!' },
    { id: 'gib2', e: 225, day: 18, name4: 'Nearly round', name6: 'Gibbous, shrinking',
      say4: 'Look, now a bit is missing on the other side.',
      say6: 'Gibbous again, but now the bright part is shrinking.' },
    { id: 'half2', e: 270, day: 22, name4: 'Half a Moon', name6: 'Last quarter',
      say4: 'Half a Moon again! The other half is bright this time.',
      say6: 'Last quarter. It looks like a half Moon again, but the other half is bright this time.' },
    { id: 'cres2', e: 315, day: 26, name4: 'A thin smile', name6: 'Crescent, shrinking',
      say4: 'A thin smile again. Nearly gone!',
      say6: 'A thin crescent again. Look for it just before sunrise.' }
  ];

  /* Tonight's real Moon: [up to this many degrees round, name for 4, name for 6, where to look]. */
  const TONIGHT = [
    [15, 'hiding', 'a new Moon', 'It is too close to the Sun to see. Look for a thin smile after sunset in a few days!'],
    [70, 'a thin smile', 'a growing crescent', 'Look with a grown-up just after sunset, on the side where the Sun went down.'],
    [110, 'half a Moon', 'a first quarter Moon', 'Look high up in the evening.'],
    [165, 'nearly round', 'a growing gibbous Moon', 'Look up in the evening. It is nice and bright!'],
    [195, 'a full Moon', 'a full Moon', 'When it is dark, look on the other side of the sky from where the Sun went down.'],
    [250, 'nearly round', 'a shrinking gibbous Moon', 'It comes up after dark. You can also find it early in the morning!'],
    [290, 'half a Moon', 'a last quarter Moon', 'Look high up, early in the morning.'],
    [345, 'a thin smile', 'a shrinking crescent', 'Look with a grown-up just before sunrise, on the side where the Sun comes up.'],
    [361, 'hiding', 'a new Moon', 'It is too close to the Sun to see. Look for a thin smile after sunset in a few days!']
  ];

  window.MOON_DATA = {
    LABS, STOPS, TONIGHT,
    greet4: 'Hello! Today we play with the Moon! Make its shapes, find out why the Sun hides, turn the Moon red, and visit the beach!',
    greet6: 'Hello, Moon scientists! Pull the Moon around Earth, and find out about its shapes, two kinds of eclipse, and the tides!',
    grown: [
      'Eye safety: never let a child look at the Sun, even for a second and even with sunglasses. For a solar eclipse, use undamaged eclipse glasses marked ISO 12312-2, or stand with your back to the Sun and look at the picture that a card with a tiny hole makes on the ground. A lunar eclipse is safe to watch with bare eyes.',
      'The pictures are not to scale. The real Moon is about 30 Earths away from us, and the Sun is about 400 times further away than the Moon.',
      'We look down from above the South Pole, because Zambia is south of the equator. That is why the Moon goes around clockwise here, and why a growing Moon is bright on the left. Books made in the north show it the other way around.',
      'Tonight\'s Moon is worked out from the date on this device, to within about an hour. Its shape is the same all over the world. The tilt is drawn for Zambia.',
      'Eclipses to look for from Zambia: a partial eclipse of the Moon on the evening of 6 July 2028, a total one as the Moon rises on 31 December 2028, and a partial eclipse of the Sun on the morning of 25 November 2030. Check the times nearer the day.',
      'The Sun Hides lab starts with a pretend: the real Moon never sits next to the Sun. It shows why a small thing that is close can hide a big thing that is far away.',
      'Most coasts have two high tides a day, about 12 hours and 25 minutes apart, but some places have only one. The beach in the lab is a pretend one, with made-up heights that show the pattern. On real coasts the biggest tides come a day or two after a new or full Moon. Even with no Moon, the Sun would still make small tides.',
      'Lakes have tides too, but they are too small to notice. Even in the Great Lakes they are less than 5 centimetres.',
      'Stay right beside a child with any water, even a shallow tray. Never shine a flashlight into anyone\'s eyes.',
      'Every lab asks for a guess first, then the child runs every test. The sticker comes after the explanation and one check question, never from one tap.'
    ]
  };
})();
