/* One World, Many Lights! World Religions data from a Bahai perspective
   (Canadian English, zero em/en dashes, age 4 and age 6). */
(function () {
  'use strict';

  // check4, check6: the one gentle question before the sticker, about what the
  // chapter said. It never ranks faiths and never asks what the child believes.
  const FAITHS = [
    {
      id: 'bahai', emoji: '🌟', name: 'Baháʼí Faith', short: 'Baháʼí', colour: '#b45309',
      chapter: 'The Báb and Baháʼuʼlláh',
      worship: '9-Door House of Worship (All Welcome!)',
      festival: 'Naw-Rúz (New Year in March) and Riḍván (Garden Festival)',
      golden: 'Wish not for others what ye wish not for yourselves.',
      sticker: { id: 'bahai', emoji: '🌟', name: 'Unity Star' },
      home: { id: 'rainbow-glass', label: 'Make One Sunlight Into Many Colours!' },
      deed: ['🤝', 'Play with someone new today, or say something kind to a friend.'],
      check4: { q: 'How many doors does a Baháʼí House of Worship have?', choices: [['🚪', 'Nine doors'], ['🏠', 'Two doors'], ['🔑', 'One door']], answer: 0,
        hint: 'There are doors on every side, so friends can come in from every direction.' },
      check6: { q: 'Baháʼís say science and religion are like what?', choices: [['🕊️', 'Two wings of one bird'], ['⛰️', 'Two tall mountains'], ['🌊', 'Two deep rivers']], answer: 0,
        hint: 'It is something that needs both sides to work.' },
      age4: {
        title: 'One Big Loving Family',
        text: 'The Baháʼí Faith teaches that everyone on Earth belongs to one big family, like colourful flowers in one garden! Baháʼís believe God sent loving Teachers, like Moses, Jesus, Muhammad and the Buddha, to help everyone learn to be kind.',
        fact: 'Baháʼí Houses of Worship have 9 doors facing every direction so friends from every religion can walk right inside together to pray and sing!'
      },
      age6: {
        title: 'The Oneness of Humanity',
        text: 'Baháʼuʼlláh founded the Baháʼí Faith in the 1800s, after the Báb prepared the way. It teaches the oneness of God, the oneness of religion and the oneness of humanity. Baháʼís believe God sends Teachers again and again, which they call Progressive Revelation. It also teaches the equality of women and men, education for everyone, and the harmony of science and religion.',
        fact: 'Baháʼís teach that science and religion are the two wings of one bird, and Baháʼí Houses of Worship include the Lotus Temple in New Delhi and Africa\'s Mother Temple in Kampala, Uganda!'
      }
    },
    {
      id: 'hinduism', emoji: '🕉️', name: 'Hinduism', short: 'Hinduism', colour: '#ea580c',
      chapter: 'Ancient India',
      worship: 'Mandir (Hindu Temple)',
      festival: 'Diwali (Festival of Lights!)',
      golden: 'Do not do to others what would cause you pain if done to you.',
      sticker: { id: 'hinduism', emoji: '🕉️', name: 'Diwali Light' },
      home: { id: 'bean-jar', label: 'Care for Living Plants (Bean Jar)!' },
      deed: ['🪴', 'Be gentle with living things today. Give a plant a drink of water!'],
      check4: { q: 'What do Hindu families light at Diwali?', choices: [['🪔', 'Little clay lamps'], ['🔥', 'One big campfire'], ['🔦', 'Flashlights']], answer: 0,
        hint: 'They are small, and they glow in a row.' },
      check6: { q: 'What does Ahimsa mean?', choices: [['🌱', 'Gentle care for all living things'], ['🎶', 'Singing songs together'], ['📚', 'Reading a book each day']], answer: 0,
        hint: 'It is about how to treat people, animals and trees.' },
      age4: {
        title: 'Bright Lamps and Kind Hearts',
        text: 'Hinduism is one of the oldest faiths in the world! It teaches people to be gentle to every person, animal and tree. At Diwali, families light little clay lamps to celebrate light winning over darkness!',
        fact: 'Baháʼís believe Krishna was one of God\'s great early Teachers who brought bright spiritual light to ancient India. Many Hindus worship Krishna as God and love Him very much!'
      },
      age6: {
        title: 'Ahimsa: Gentle With All Life',
        text: 'Hinduism began in ancient India thousands of years ago. It honours Dharma (doing what is right) and Ahimsa (non-violence and gentle care for all living creatures). Hindus honour the Divine in many forms, and many love Krishna deeply. Baháʼís believe Krishna was one of God\'s great Teachers.',
        fact: 'During Diwali, the Festival of Lights, families create colourful doorway patterns called rangoli and light clay lamps (diyas) to celebrate light winning over darkness!'
      }
    },
    {
      id: 'judaism', emoji: '✡️', name: 'Judaism', short: 'Judaism', colour: '#2563eb',
      chapter: 'Abraham and Moses',
      worship: 'Synagogue',
      festival: 'Shabbat (Weekly Peace) and Hanukkah',
      golden: 'Love your neighbour as yourself.',
      sticker: { id: 'judaism', emoji: '✡️', name: 'Shabbat Peace' },
      home: { id: 'rainbow-glass', label: 'Explore Light and Colours!' },
      deed: ['🏠', 'Be a good neighbour: help someone at home today without being asked.'],
      check4: { q: 'What do many Jewish families light for Shabbat?', choices: [['🕯️', 'Candles'], ['🏮', 'Paper lanterns'], ['🎆', 'Fireworks']], answer: 0,
        hint: 'They glow softly at home on Friday evening.' },
      check6: { q: 'What does Tikkun Olam mean?', choices: [['🌍', 'Repairing the world'], ['😌', 'Resting on Shabbat'], ['📜', 'Reading the Torah']], answer: 0,
        hint: 'People do it through kindness and justice.' },
      age4: {
        title: 'Love Your Neighbour',
        text: 'Judaism teaches love of one caring God, telling the truth, and looking after our neighbours! On Friday evenings, many Jewish families light warm Shabbat candles, share sweet bread, and rest together in peace.',
        fact: 'Baháʼís deeply honour Abraham and Moses as great Messengers of God whose lessons of justice and caring still shine brightly today!'
      },
      age6: {
        title: 'Repairing the World',
        text: 'Guided by Abraham and Moses, Judaism follows the Torah. It teaches worship of One loving Creator, the Ten Commandments, and Shabbat rest. Many Jews also speak of Tikkun Olam, repairing the world through kindness and justice. In the Baháʼí view of Progressive Revelation, Moses opened a vital chapter in humanity\'s spiritual education.',
        fact: 'The Hebrew greeting Shalom means peace, wholeness, and harmony, closely kin to the Arabic greeting Salám!'
      }
    },
    {
      id: 'zoroastrianism', emoji: '🔥', name: 'Zoroastrian Faith', short: 'Zoroastrian', colour: '#be123c',
      chapter: 'Zoroaster in Ancient Persia',
      worship: 'Fire Temple',
      festival: 'Nowruz (New Year in March)',
      golden: 'Do not do to others what is not good for yourself.',
      sticker: { id: 'zoroastrianism', emoji: '🔥', name: 'Good Deeds Flame' },
      home: { id: 'shadow-tracker', label: 'Watch the Sun Move Across the Sky!' },
      deed: ['✨', 'Do one good deed today, then tell a grown-up about it.'],
      check4: { q: 'Good thoughts, good words, and good what?', choices: [['🤲', 'Good deeds'], ['🎵', 'Good songs'], ['🌙', 'Good dreams']], answer: 0,
        hint: 'It is something you do to help.' },
      check6: { q: 'Why do Zoroastrians keep a flame in a fire temple?', choices: [['✨', 'It is a sign of God\'s light'], ['🍲', 'It cooks the food'], ['🧣', 'It keeps the room warm']], answer: 0,
        hint: 'The flame stands for something they love.' },
      age4: {
        title: 'Good Thoughts, Good Words, Good Deeds',
        text: 'Long ago in Persia, the land now called Iran, a teacher named Zoroaster taught people to choose what is good: good thoughts, good words and good deeds! Zoroastrians pray near a clean, bright flame, a sign of God\'s pure light.',
        fact: 'Baháʼís believe Zoroaster was one of God\'s great Teachers. Zoroastrians and Baháʼís both celebrate the New Year, Nowruz, in March!'
      },
      age6: {
        title: 'Choosing What Is Good',
        text: 'Zoroaster, also called Zarathustra, taught in ancient Persia, perhaps 3,000 years ago or more. Zoroastrians worship one God, Ahura Mazda, the Wise Lord, and follow Asha: truth and what is right. Their holy book is the Avesta, and their motto is good thoughts, good words, good deeds. Baháʼís believe Zoroaster was a Manifestation of God.',
        fact: 'Zoroastrians do not worship fire: a flame kept burning in a fire temple is a sign of purity and of God\'s light. Zoroastrians look forward to a promised Saviour. Baháʼís believe Baháʼuʼlláh is that promised One, called Sháh Bahrám. Shoghi Effendi wrote that Baháʼuʼlláh descended from Zoroaster.'
      }
    },
    {
      id: 'buddhism', emoji: '☸️', name: 'Buddhism', short: 'Buddhism', colour: '#d97706',
      chapter: 'The Buddha (Siddhartha)',
      worship: 'Buddhist Temple or Pagoda',
      festival: 'Vesak (Lights and Lanterns for the Buddha)',
      golden: 'Hurt not others in ways you would find hurtful.',
      sticker: { id: 'buddhism', emoji: '☸️', name: 'Lotus Peace' },
      home: { id: 'bug-hunt', label: 'Observe Tiny Creatures Gently!' },
      deed: ['🧘', 'Sit very still and take 5 slow, calm breaths. How do you feel now?'],
      check4: { q: 'Which flower rises clean from muddy water?', choices: [['🪷', 'The lotus'], ['🌻', 'The sunflower'], ['🌹', 'The rose']], answer: 0,
        hint: 'It grows in ponds, not in a garden bed.' },
      check6: { q: 'What does Metta mean?', choices: [['💛', 'Loving-kindness'], ['🤫', 'Staying silent'], ['🥾', 'Going on a long walk']], answer: 0,
        hint: 'It is something to feel for all living beings.' },
      age4: {
        title: 'A Calm and Gentle Heart',
        text: 'The Buddha taught people how to grow a calm, peaceful heart and be kind to every creature, even tiny ants! Like a clean lotus flower rising from muddy water, our hearts can stay bright and gentle.',
        fact: 'Buddhists remember the Buddha as the Awakened One, a wise teacher who showed the way to peace. Baháʼís honour him as a great Teacher sent by God.'
      },
      age6: {
        title: 'Loving-Kindness for All',
        text: 'Siddhartha Gautama, the Buddha ("The Awakened One"), taught mindfulness, letting go of greed and anger, and Metta (loving-kindness) towards all living beings. Buddhists honour the Buddha as an awakened teacher and do not usually speak of a creator God. Baháʼís believe the Buddha was a Manifestation of God.',
        fact: 'The lotus blossom is a treasured symbol of purity and peace across Asia, and inspired the famous Baháʼí Lotus Temple in New Delhi!'
      }
    },
    {
      id: 'christianity', emoji: '✝️', name: 'Christianity', short: 'Christianity', colour: '#7c3aed',
      chapter: 'Jesus Christ',
      worship: 'Church',
      festival: 'Christmas and Easter (Love and Hope!)',
      golden: 'Treat others the way you want to be treated.',
      sticker: { id: 'christianity', emoji: '✝️', name: 'Golden Rule Dove' },
      home: { id: 'rainbow-glass', label: 'See One Sunlight Become Many Colours!' },
      deed: ['🎁', 'Share something you like with someone today.'],
      check4: { q: 'How did Jesus teach people to treat others?', choices: [['🤝', 'The way you want to be treated'], ['🧍', 'Be kind only to your friends'], ['⏳', 'Wait for them to be kind first']], answer: 0,
        hint: 'Think of the Golden Rule.' },
      check6: { q: 'Where do Christians read about the life of Jesus?', choices: [['📖', 'In the Gospels'], ['📜', 'In the Avesta'], ['🗺️', 'In an atlas']], answer: 0,
        hint: 'You heard its name in this chapter, and it begins with G.' },
      age4: {
        title: 'Love One Another',
        text: 'Jesus taught people to love one another, forgive friends when mistakes happen, and share with anyone who is hungry or sad! He taught the famous Golden Rule: treat everyone the way you want to be treated.',
        fact: 'Baháʼís love and honour Jesus deeply as a great Messenger of God whose message of love still inspires billions of people!'
      },
      age6: {
        title: 'Love and Forgiveness',
        text: 'Christians follow Jesus Christ, who they believe is the Son of God, and read about his life in the Gospels. Christianity highlights unconditional love, humility, forgiveness, and serving the poor and sick. Baháʼís revere Jesus as a Manifestation of God whose message of love transformed hearts and prepared humanity for wider unity.',
        fact: 'The Golden Rule taught by Jesus echoes a very similar loving spirit found in Hinduism, Judaism, the Zoroastrian faith, Buddhism, Islam, Sikhism, and the Baháʼí Faith!'
      }
    },
    {
      id: 'islam', emoji: '☪️', name: 'Islam', short: 'Islam', colour: '#059669',
      chapter: 'Prophet Muhammad',
      worship: 'Mosque (Masjid)',
      festival: 'Eid al-Fitr (Joyful Sharing!)',
      golden: 'Wish for others what you wish for yourself.',
      sticker: { id: 'islam', emoji: '☪️', name: 'Crescent Peace' },
      home: { id: 'pinhole-viewer', label: 'Try Ibn al-Haytham\'s Light Viewer!' },
      deed: ['🕊️', 'Greet someone with a warm, kind hello, and help a friend today.'],
      check4: { q: 'What do families share at Eid?', choices: [['🎁', 'Meals and gifts'], ['🥚', 'Painted eggs'], ['🎃', 'Carved pumpkins']], answer: 0,
        hint: 'Eid is a happy time for eating together and giving.' },
      check6: { q: 'What is Zakat?', choices: [['🤲', 'Giving to people in need'], ['✈️', 'Going on a long trip'], ['🌙', 'Watching the Moon']], answer: 0,
        hint: 'It is a way to be generous.' },
      age4: {
        title: 'Peace and Sharing',
        text: 'Islam means giving your heart to God. It comes from the same family of Arabic words as Salám, which means peace! Muslims greet each other with "Peace be with you!" Prophet Muhammad taught people to thank God every day and care for their neighbours. At happy Eid celebrations, families share meals and gifts.',
        fact: 'Baháʼís honour Prophet Muhammad as a Messenger of God. Muslims believe he is the last Prophet. Friends can hold different beliefs and still be good friends!'
      },
      age6: {
        title: 'Peace and Giving',
        text: 'Muslims believe God revealed the Qur\'an to Prophet Muhammad. Islam teaches devotion to One compassionate God, daily prayer, generosity to people in need (Zakat), and seeking knowledge. Baháʼís believe Prophet Muhammad was a Messenger of God, as part of Progressive Revelation; Muslims believe he was the final Prophet.',
        fact: 'During the Islamic Golden Age, scholars like Ibn al-Haytham (featured in Science Heroes!) studied light and optics, showing faith and science flourishing together!'
      }
    },
    {
      id: 'sikhism', emoji: '🪯', name: 'Sikhism', short: 'Sikhism', colour: '#0284c7',
      chapter: 'Guru Nanak and the Ten Gurus',
      worship: 'Gurdwara (Free Langar Kitchen!)',
      festival: 'Vaisakhi and Guru Nanak Gurpurab',
      golden: 'No one is my enemy, and no one is a stranger. I get along with everyone.',
      sticker: { id: 'sikhism', emoji: '🪯', name: 'Langar Friend' },
      home: { id: 'bean-jar', label: 'Grow and Share From One Garden!' },
      deed: ['🍽️', 'Help set the table, then share the meal together.'],
      check4: { q: 'What do Sikhs share at a langar?', choices: [['🍲', 'A free meal'], ['🧸', 'Toys'], ['📚', 'Storybooks']], answer: 0,
        hint: 'Everyone sits side by side to enjoy it.' },
      check6: { q: 'What does Seva mean?', choices: [['🤝', 'Serving others'], ['🏛️', 'A place to pray'], ['📖', 'A holy book']], answer: 0,
        hint: 'It is something you do, and you ask for nothing back.' },
      age4: {
        title: 'Everyone Eats Together',
        text: 'Guru Nanak taught that every boy, girl, grown-up and neighbour is equal! Every Sikh Gurdwara has a free kitchen called Langar, where anyone from anywhere can sit side by side and share a warm meal.',
        fact: 'Baháʼís joyfully admire Sikhism\'s wonderful message of One God, human equality, and loving service to all people!'
      },
      age6: {
        title: 'Seva: Serving Others',
        text: 'Founded by Guru Nanak in Punjab, Sikhism teaches Ik Onkar ("There is One Creator"). Sikhs follow the teachings of ten Gurus and their holy scripture, the Guru Granth Sahib, which they honour as their living Guru. Sikhism teaches the equality of all people, honest work and Seva (selfless service). Baháʼís deeply honour Guru Nanak\'s message of unity and service.',
        fact: 'The Golden Temple in Amritsar serves warm, free Langar meals to tens of thousands of visitors of every background every single day!'
      }
    }
  ];

  /* Unity Detective. Each round plays QUIZ_ROUND of these in a fresh order,
     with the choices shuffled. hint: a short clue after a wrong pick. */
  const QUIZ = [
    { target: 'bahai', choices: ['bahai', 'hinduism', 'judaism'],
      q4: 'Which faith builds Houses of Worship with 9 doors, open to everyone?',
      q6: 'Which faith teaches that science and religion are like two wings of one bird?',
      hint: 'It began in the 1800s, with the Báb and Baháʼuʼlláh.' },
    { target: 'hinduism', choices: ['christianity', 'hinduism', 'sikhism'],
      q4: 'In which faith do families light little clay lamps for Diwali?',
      q6: 'Which very old faith teaches Dharma and Ahimsa, being gentle to all life?',
      hint: 'It is one of the oldest faiths, from India.' },
    { target: 'judaism', choices: ['judaism', 'buddhism', 'islam'],
      q4: 'In which faith do families light Shabbat candles on Friday evening?',
      q6: 'Which faith follows the Torah and speaks of repairing the world?',
      hint: 'Its holy book is the Torah, and its day of rest is Shabbat.' },
    { target: 'zoroastrianism', choices: ['buddhism', 'zoroastrianism', 'islam'],
      q4: 'Which faith says: good thoughts, good words, good deeds?',
      q6: 'Which faith from ancient Persia worships Ahura Mazda, the Wise Lord?',
      hint: 'Its people pray near a clean, bright flame.' },
    { target: 'buddhism', choices: ['islam', 'buddhism', 'bahai'],
      q4: 'Which faith teaches a calm mind, like a lotus flower?',
      q6: 'Which faith teaches mindfulness and loving-kindness to all living beings?',
      hint: 'Its great teacher is called the Awakened One.' },
    { target: 'christianity', choices: ['christianity', 'sikhism', 'hinduism'],
      q4: 'In which faith did Jesus teach people to forgive?',
      q6: 'Which faith follows Jesus Christ and reads the Gospels?',
      hint: 'Its festivals include Christmas and Easter.' },
    { target: 'islam', choices: ['judaism', 'islam', 'buddhism'],
      q4: 'In which faith do friends say Peace be with you, and share Eid?',
      q6: 'Which faith reads the Qur\'an and teaches Zakat, giving to people in need?',
      hint: 'Prophet Muhammad brought it.' },
    { target: 'sikhism', choices: ['sikhism', 'bahai', 'christianity'],
      q4: 'Where can anyone share a free meal at a kitchen called Langar?',
      q6: 'Which faith, begun by Guru Nanak, teaches that all people are equal?',
      hint: 'Its place of worship is called a Gurdwara.' }
  ];
  const QUIZ_ROUND = 5;

  // The end of a quiz round leads with something to do off the screen.
  const QUIZ_REAL = ['💛', 'Do one kind thing for someone today, the way you would like them to be kind to you.'];

  window.FAITHS_DATA = { FAITHS, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
