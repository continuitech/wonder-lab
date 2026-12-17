/* One World, Many Lights! World Religions data from a Bahai perspective
   (Canadian English, zero em/en dashes, age 4 and age 6). */
(function () {
  'use strict';

  const FAITHS = [
    {
      id: 'bahai', emoji: '🌟', name: 'Baháʼí Faith', short: 'Baháʼí', colour: '#b45309',
      chapter: 'The Báb and Baháʼuʼlláh',
      worship: '9-Door House of Worship (All Welcome!)',
      festival: 'Naw-Rúz (New Year in March) and Riḍván (Garden Festival)',
      golden: 'Wish not for others what ye wish not for yourselves.',
      sticker: { id: 'bahai', emoji: '🌟', name: 'Unity Star' },
      home: { id: 'rainbow-glass', label: 'Make One Sunlight Into Many Colours!' },
      age4: {
        title: 'One Big Loving Family! The Baháʼí Faith!',
        text: 'The Baháʼí Faith teaches that everyone on Earth belongs to one big loving family, like colourful flowers growing together in one garden! Baháʼís believe God sent loving Teachers, like Moses, Jesus, Muhammad and the Buddha, to help everyone learn to be kind.',
        fact: 'Baháʼí Houses of Worship have 9 doors facing every direction so friends from every religion can walk right inside together to pray and sing!'
      },
      age6: {
        title: 'Progressive Revelation and the Oneness of Humanity',
        text: 'Founded by Baháʼuʼlláh (heralded by the Báb) in the 1800s, the Baháʼí Faith teaches three core unities: the Oneness of God, the Oneness of Religion (Progressive Revelation: one unfolding school of guidance across history), and the Oneness of Humanity. It also teaches the equality of women and men, universal education, and the harmony of science and religion.',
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
      age4: {
        title: 'Bright Lamps and Kind Hearts! Hinduism!',
        text: 'Hinduism is one of the oldest faiths in the world, full of love and wisdom! It teaches us to be gentle to every person, animal, and tree. During Diwali, families light glowing little clay lamps to celebrate light winning over darkness!',
        fact: 'Baháʼís believe Krishna was one of God\'s great early Teachers who brought bright spiritual light to ancient India. Hindus love Krishna very much too!'
      },
      age6: {
        title: 'Ancient Wisdom, Dharma and Ahimsa in Hinduism',
        text: 'Rooted in ancient India thousands of years ago, Hinduism honours timeless virtues such as Dharma (doing what is right) and Ahimsa (non-violence and gentle care for all living creatures). Hindus honour the Divine in many forms, and many love Krishna deeply. Baháʼís believe Krishna was one of God\'s great Teachers, bringing divine light in an early chapter of humanity\'s story.',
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
      age4: {
        title: 'Love Your Neighbour! Judaism!',
        text: 'Judaism teaches love of one caring God, telling the truth, and looking after our neighbours! On Friday evenings, many Jewish families light warm Shabbat candles, share sweet bread, and rest together in peace.',
        fact: 'Baháʼís deeply honour Abraham and Moses as great Messengers of God whose lessons of justice and caring still shine brightly today!'
      },
      age6: {
        title: 'Covenant, Justice and Tikkun Olam in Judaism',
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
      age4: {
        title: 'Good Thoughts, Good Words, Good Deeds! The Zoroastrian Faith!',
        text: 'Long, long ago in Persia, the land now called Iran, a teacher named Zoroaster taught people to choose what is good: good thoughts, good words, and good deeds! Zoroastrians pray near a clean, bright flame, a sign of God\'s pure light.',
        fact: 'Baháʼís believe Zoroaster was one of God\'s great Teachers. Zoroastrians and Baháʼís both celebrate the New Year, Nowruz, in March!'
      },
      age6: {
        title: 'Truth, the Wise Lord and Good Deeds',
        text: 'Zoroaster, also called Zarathustra, taught in ancient Persia, perhaps 3,000 years ago or more; nobody knows the exact date. Zoroastrians worship one God, Ahura Mazda, the Wise Lord, and follow Asha, which means truth and what is right. Their holy book is the Avesta, and their motto is good thoughts, good words, good deeds. Baháʼís believe Zoroaster was a Manifestation of God.',
        fact: 'Zoroastrians do not worship fire: a flame kept burning in a fire temple is a sign of purity and of God\'s light. Shoghi Effendi wrote that Baháʼuʼlláh descended from Zoroaster, and Baháʼís believe He is the World Saviour, Sháh Bahrám, promised in Zoroastrian tradition.'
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
      age4: {
        title: 'Calm Minds and Gentle Hands! Buddhism!',
        text: 'The Buddha taught people how to grow a calm, peaceful heart and be kind to every single creature, even tiny ants and birds! Like a clean lotus flower rising from muddy water, our hearts can stay bright and gentle.',
        fact: 'Buddhists remember the Buddha as the Awakened One, a wise teacher who showed the way to peace. Baháʼís honour him as a great Teacher sent by God.'
      },
      age6: {
        title: 'Compassion, Mindfulness and Loving-Kindness',
        text: 'Founded by Siddhartha Gautama, the Buddha ("The Awakened One"), Buddhism teaches mindfulness, letting go of greed and anger, and practising Metta (loving-kindness) towards all living beings. Buddhists honour the Buddha as an awakened teacher and do not usually speak of a creator God. Baháʼís believe the Buddha was a Manifestation of God who brought a great chapter of spiritual wisdom.',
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
      age4: {
        title: 'Love Everyone! Christianity!',
        text: 'Jesus taught people to love one another, forgive friends when mistakes happen, and share with anyone who is hungry or sad! He taught the famous Golden Rule: treat everyone the way you want to be treated.',
        fact: 'Baháʼís love and honour Jesus deeply as a great Messenger of God whose message of love still inspires billions of people!'
      },
      age6: {
        title: 'Unconditional Love, Forgiveness and Service',
        text: 'Christians follow Jesus Christ, who they believe is the Son of God, and read about his life in the Gospels. Christianity highlights unconditional love, humility, forgiveness, and serving the poor and sick. Baháʼís revere Jesus as a Manifestation of God whose message of love transformed hearts and prepared humanity for wider unity.',
        fact: 'The Golden Rule taught by Jesus echoes a very similar loving spirit found in Hinduism, Judaism, Buddhism, Islam, Sikhism, and the Baháʼí Faith!'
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
      age4: {
        title: 'Peace and Sharing! Islam!',
        text: 'Islam means giving your heart to God. It comes from the same family of Arabic words as Salám, which means peace! Muslim friends greet each other with "Peace be with you!" Prophet Muhammad taught people to thank God every day, care for neighbours, and share warm meals and gifts during happy Eid celebrations.',
        fact: 'Baháʼís honour Prophet Muhammad as a Messenger of God. Muslims believe he is the last Prophet. Friends can hold different beliefs and still be good friends!'
      },
      age6: {
        title: 'Peace (Salám), Generosity (Zakat) and Learning',
        text: 'Muslims believe God revealed the Qur\'an to Prophet Muhammad. Islam teaches devotion to One compassionate God, daily prayer, generosity to people in need (Zakat), and seeking knowledge. Baháʼís believe Prophet Muhammad was a Messenger of God, as part of Progressive Revelation; Muslims believe he was the final Prophet. Islam brought many peoples together in a great civilization of learning and friendship.',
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
      age4: {
        title: 'Everyone Eats Together! Sikhism!',
        text: 'Guru Nanak taught that every single boy, girl, grown-up, and neighbour is 100 percent equal! Inside every Sikh Gurdwara is a happy free kitchen called Langar where anyone from anywhere can sit side by side and share a warm meal!',
        fact: 'Baháʼís joyfully admire Sikhism\'s wonderful message of One God, human equality, and loving service to all people!'
      },
      age6: {
        title: 'Oneness, Equality and Selfless Service (Seva)',
        text: 'Founded by Guru Nanak in Punjab, Sikhism teaches Ik Onkar ("There is One Creator"). Sikhs follow the teachings of ten Gurus and their holy scripture, the Guru Granth Sahib, which they honour as their living Guru. Sikhism teaches complete equality of all people, honest work, and Seva (selfless service). Every Gurdwara welcomes all visitors to sit together as equals and share a free Langar meal. Baháʼís deeply honour how closely Guru Nanak\'s message of unity and service harmonizes with the oneness of humanity.',
        fact: 'The Golden Temple in Amritsar serves warm, free Langar meals to tens of thousands of visitors of every background every single day!'
      }
    }
  ];

  const QUIZ = [
    {
      target: 'bahai',
      q4: 'Which faith builds a 9-sided House of Worship with 9 doors welcoming friends of every religion?',
      q6: 'Which faith teaches Progressive Revelation, the harmony of science and religion, and builds 9-door Houses of Worship?',
      choices: ['bahai', 'hinduism', 'judaism']
    },
    {
      target: 'hinduism',
      q4: 'In which faith do families light glowing clay lamps for Diwali and show gentle kindness to every creature?',
      q6: 'Which ancient tradition honours Krishna, Dharma, Ahimsa, and celebrates Diwali, the Festival of Lights?',
      choices: ['christianity', 'hinduism', 'sikhism']
    },
    {
      target: 'judaism',
      q4: 'In which faith do families light warm Shabbat candles on Friday evening to rest and share bread in peace?',
      q6: 'Guided by Abraham and Moses in the Torah, which faith teaches Tikkun Olam (repairing the world) and Shabbat?',
      choices: ['judaism', 'buddhism', 'islam']
    },
    {
      target: 'zoroastrianism',
      q4: 'In which faith do people choose good thoughts, good words, and good deeds, and pray near a bright, clean flame?',
      q6: 'Which faith from ancient Persia worships Ahura Mazda, the Wise Lord, and follows Asha, truth and what is right?',
      choices: ['buddhism', 'zoroastrianism', 'islam']
    },
    {
      target: 'buddhism',
      q4: 'In which faith did a gentle teacher, the Buddha, show people how to grow calm minds and kind hearts, like a bright lotus flower?',
      q6: 'Founded by Siddhartha Gautama (the Buddha), which tradition teaches mindfulness and Metta (loving-kindness)?',
      choices: ['islam', 'buddhism', 'bahai']
    },
    {
      target: 'christianity',
      q4: 'In which faith did Jesus teach everyone to forgive friends, help the hungry, and live the Golden Rule?',
      q6: 'Centred on Jesus Christ and the Gospels, which faith shines with unconditional love and forgiveness?',
      choices: ['christianity', 'sikhism', 'hinduism']
    },
    {
      target: 'islam',
      q4: 'In which faith do friends greet with "Peace be with you" (Salám) and share joyful Eid feasts?',
      q6: 'With the Qur\'an and Prophet Muhammad, which faith teaches Salám (peace) and Zakat (generosity)?',
      choices: ['judaism', 'islam', 'buddhism']
    },
    {
      target: 'sikhism',
      q4: 'In which faith does everyone sit together as equals to share a warm free meal at a kitchen called Langar?',
      q6: 'Founded by Guru Nanak, which tradition teaches Ik Onkar (One Creator), human equality, and free Langar kitchens?',
      choices: ['sikhism', 'bahai', 'christianity']
    }
  ];

  window.FAITHS_DATA = { FAITHS, QUIZ };
})();
