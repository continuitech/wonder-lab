/* One World, Many Lights! World Religions data from a Bahai perspective
   (Canadian English, zero em/en dashes, age 4 and age 6). */
(function () {
  'use strict';

  const FAITHS = [
    {
      id: 'bahai', emoji: '🌟', name: 'Baháʼí Faith', short: 'Baháʼí', colour: '#b45309',
      chapter: 'Today\'s Chapter: The Báb and Baháʼu\'lláh',
      worship: '9-Door House of Worship (All Welcome!)',
      festival: 'Naw-Rúz (Spring) and Ridván (Roses!)',
      golden: 'Wish not for others what you wish not for yourself.',
      haloX: 190, haloY: 166,
      sticker: { id: 'bahai', emoji: '🌟', name: 'Unity Star' },
      home: { id: 'rainbow-glass', label: 'Make One Sunlight Into Many Colours!' },
      age4: {
        title: 'One Big Loving Family! The Baháʼí Faith!',
        text: 'The Baháʼí Faith teaches that everyone on Earth belongs to one big loving family, like colourful flowers growing together in one garden! All the world\'s great religions are like chapters in one loving book from God.',
        fact: 'Baháʼí Houses of Worship have 9 doors facing every direction so friends from every religion can walk right inside together to pray and sing!'
      },
      age6: {
        title: 'Progressive Revelation and the Oneness of Humanity',
        text: 'Founded by Baháʼu\'lláh (heralded by the Báb) in the 1800s, the Baháʼí Faith teaches three core unities: the Oneness of God, the Oneness of Religion (Progressive Revelation: one unfolding school of guidance across history), and the Oneness of Humanity. It also teaches the equality of women and men, universal education, and the harmony of science and religion.',
        fact: 'Baháʼís teach that science and religion are the two wings of one bird, and Baháʼí Houses of Worship include the Lotus Temple in New Delhi and Africa\'s Mother Temple in Kampala, Uganda!'
      }
    },
    {
      id: 'hinduism', emoji: '🕉️', name: 'Hinduism', short: 'Hinduism', colour: '#ea580c',
      chapter: 'Chapter 1: Ancient India (Krishna)',
      worship: 'Mandir (Hindu Temple)',
      festival: 'Diwali (Festival of Lights!)',
      golden: 'Do not do to others what would cause you pain.',
      haloX: 77, haloY: 112,
      sticker: { id: 'hinduism', emoji: '🕉️', name: 'Diwali Light' },
      home: { id: 'bean-jar', label: 'Care for Living Plants (Bean Jar)!' },
      age4: {
        title: 'Bright Lamps and Kind Hearts! Hinduism!',
        text: 'Hinduism is one of the oldest chapters of love and wisdom in the world! It teaches us to be gentle to every person, animal, and tree. During Diwali, families light glowing little clay lamps to celebrate kindness shining bright!',
        fact: 'From a Baháʼí perspective, Krishna was one of God\'s great early Teachers who brought bright spiritual light to ancient India!'
      },
      age6: {
        title: 'Ancient Wisdom, Dharma and Ahimsa in Hinduism',
        text: 'Rooted in ancient India thousands of years ago, Hinduism honours timeless virtues such as Dharma (truthfulness and doing what is right) and Ahimsa (non-violence and gentle care for all living creatures). Baháʼís honour Krishna as a Manifestation of God bringing divine light in an early chapter of humanity\'s story.',
        fact: 'During Diwali, the Festival of Lights, families create colourful doorway patterns called rangoli and light clay lamps (diyas) to welcome wisdom and joy!'
      }
    },
    {
      id: 'judaism', emoji: '✡️', name: 'Judaism', short: 'Judaism', colour: '#2563eb',
      chapter: 'Chapter 2: Abraham and Moses',
      worship: 'Synagogue',
      festival: 'Shabbat (Weekly Peace) and Hanukkah',
      golden: 'Love your neighbour as yourself.',
      haloX: 77, haloY: 176,
      sticker: { id: 'judaism', emoji: '✡️', name: 'Shabbat Peace' },
      home: { id: 'rainbow-glass', label: 'Explore Light and Colours!' },
      age4: {
        title: 'Love Your Neighbour! Judaism!',
        text: 'Judaism taught the world to love one caring God, tell the truth, and look after our neighbours! Every Friday evening, Jewish families light warm Shabbat candles, share sweet bread, and rest together in peace.',
        fact: 'Baháʼís deeply honour Abraham and Moses as great Messengers of God whose lessons of justice and caring still shine brightly today!'
      },
      age6: {
        title: 'Covenant, Justice and Tikkun Olam in Judaism',
        text: 'Guided by Abraham and Moses and recorded in the Torah, Judaism taught worship of One loving Creator, the Ten Commandments, and Tikkun Olam ("repairing the world" through kindness and justice). In the Baháʼí view of Progressive Revelation, Moses opened a vital chapter in humanity\'s spiritual education.',
        fact: 'The Hebrew greeting Shalom means peace, wholeness, and harmony, closely kin to the Arabic greeting Salám!'
      }
    },
    {
      id: 'buddhism', emoji: '☸️', name: 'Buddhism', short: 'Buddhism', colour: '#d97706',
      chapter: 'Chapter 3: The Buddha (Siddhartha)',
      worship: 'Buddhist Temple or Pagoda',
      festival: 'Vesak (Lotus Lantern Festival)',
      golden: 'Hurt not others in ways you would find hurtful.',
      haloX: 77, haloY: 240,
      sticker: { id: 'buddhism', emoji: '☸️', name: 'Lotus Peace' },
      home: { id: 'bug-hunt', label: 'Observe Tiny Creatures Gently!' },
      age4: {
        title: 'Calm Minds and Gentle Hands! Buddhism!',
        text: 'The Buddha taught people how to grow a calm, peaceful heart and be kind to every single creature, even tiny ants and birds! Like a clean lotus flower rising from muddy water, our hearts can stay bright and gentle.',
        fact: 'In the Baháʼí Faith, the Buddha is revered as a great Messenger of God who brought deep compassion and peace across Asia!'
      },
      age6: {
        title: 'Compassion, Mindfulness and Loving-Kindness',
        text: 'Founded by Siddhartha Gautama, the Buddha ("The Awakened One"), Buddhism teaches mindfulness, letting go of greed and anger, and practising Metta (loving-kindness) towards all living beings. Baháʼí writings honour the Buddha as a Manifestation of God who established a great chapter of spiritual wisdom.',
        fact: 'The lotus blossom is a treasured symbol of purity and peace across Asia, and inspired the famous Baháʼí Lotus Temple in New Delhi!'
      }
    },
    {
      id: 'christianity', emoji: '✝️', name: 'Christianity', short: 'Christianity', colour: '#7c3aed',
      chapter: 'Chapter 4: Jesus Christ',
      worship: 'Church',
      festival: 'Christmas and Easter (Love and Hope!)',
      golden: 'Treat others the way you want to be treated.',
      haloX: 302, haloY: 112,
      sticker: { id: 'christianity', emoji: '✝️', name: 'Golden Rule Dove' },
      home: { id: 'rainbow-glass', label: 'See One Sunlight Become Many Colours!' },
      age4: {
        title: 'Love Everyone! Christianity!',
        text: 'Jesus taught people to love one another, forgive friends when mistakes happen, and share with anyone who is hungry or sad! He taught the famous Golden Rule: treat everyone the way you want to be treated.',
        fact: 'Baháʼís love and honour Jesus deeply as a great Messenger of God whose message of love still inspires billions of people!'
      },
      age6: {
        title: 'Unconditional Love, Forgiveness and Service',
        text: 'Centred on the life and teachings of Jesus Christ in the Gospels, Christianity highlights unconditional love, humility, forgiveness, and serving the poor and sick. In Baháʼí belief, Jesus is revered as a Manifestation of God whose message of love transformed hearts and prepared humanity for wider unity.',
        fact: 'The Golden Rule taught by Jesus echoes the exact same loving spirit found in Hinduism, Judaism, Buddhism, Islam, Sikhism, and the Baháʼí Faith!'
      }
    },
    {
      id: 'islam', emoji: '☪️', name: 'Islam', short: 'Islam', colour: '#059669',
      chapter: 'Chapter 5: Prophet Muhammad',
      worship: 'Mosque (Masjid)',
      festival: 'Eid al-Fitr (Joyful Sharing!)',
      golden: 'Wish for your neighbour what you wish for yourself.',
      haloX: 302, haloY: 176,
      sticker: { id: 'islam', emoji: '☪️', name: 'Crescent Peace' },
      home: { id: 'pinhole-viewer', label: 'Try Ibn al-Haytham\'s Light Viewer!' },
      age4: {
        title: 'Peace and Sharing! Islam!',
        text: 'Islam means peace! Muslim friends greet each other with "Peace be with you!" Prophet Muhammad taught people to thank God every day, care for neighbours, and share warm meals and gifts during happy Eid celebrations.',
        fact: 'From a Baháʼí perspective, Prophet Muhammad is deeply honoured as a true Messenger of God, and the Baháʼí Faith grew in the very next chapter!'
      },
      age6: {
        title: 'Peace (Salám), Generosity (Zakat) and Learning',
        text: 'Revealed through Prophet Muhammad in the Qur\'an, Islam teaches devotion to One compassionate God, daily prayer, generosity to people in need (Zakat), and seeking knowledge. In the Baháʼí view of Progressive Revelation, Islam united diverse peoples into a great civilization of learning and brotherhood.',
        fact: 'During the Islamic Golden Age, scholars like Ibn al-Haytham (featured in Science Heroes!) studied light and optics, showing faith and science flourishing together!'
      }
    },
    {
      id: 'sikhism', emoji: '🪯', name: 'Sikhism', short: 'Sikhism', colour: '#0284c7',
      chapter: 'Chapter 6: Guru Nanak (Equality)',
      worship: 'Gurdwara (Free Langar Kitchen!)',
      festival: 'Vaisakhi and Guru Nanak Gurpurab',
      golden: 'See the same divine light shining in every person.',
      haloX: 302, haloY: 240,
      sticker: { id: 'sikhism', emoji: '🪯', name: 'Langar Friend' },
      home: { id: 'bean-jar', label: 'Grow and Share From One Garden!' },
      age4: {
        title: 'Everyone Eats Together! Sikhism!',
        text: 'Guru Nanak taught that every single boy, girl, grown-up, and neighbour is 100 percent equal! Inside every Sikh Gurdwara is a happy free kitchen called Langar where anyone from anywhere can sit side by side and share a warm meal!',
        fact: 'Baháʼís joyfully admire Sikhism\'s wonderful message of One God, human equality, and loving service to all people!'
      },
      age6: {
        title: 'Oneness, Equality and Selfless Service (Seva)',
        text: 'Founded by Guru Nanak in Punjab, Sikhism teaches Ik Onkar ("There is One Creator"), complete equality of all people, honest work, and Seva (selfless service). Every Gurdwara welcomes all visitors to sit together as equals and share a free Langar meal. Baháʼís deeply honour how closely Guru Nanak\'s message of unity and service harmonizes with the oneness of humanity.',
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
      target: 'buddhism',
      q4: 'Which gentle teacher showed people how to grow calm minds and kind hearts like a bright lotus flower?',
      q6: 'Founded by Siddhartha Gautama (the Buddha), which tradition teaches mindfulness and Metta (loving-kindness)?',
      choices: ['islam', 'buddhism', 'bahai']
    },
    {
      target: 'christianity',
      q4: 'In which faith did Jesus teach everyone to forgive friends, help the hungry, and live the Golden Rule?',
      q6: 'Centred on Jesus Christ and the Gospels, which chapter shines with unconditional love and forgiveness?',
      choices: ['christianity', 'sikhism', 'hinduism']
    },
    {
      target: 'islam',
      q4: 'In which faith do friends greet with "Peace be with you" (Salám) and share joyful Eid feasts?',
      q6: 'Revealed through Prophet Muhammad in the Qur\'an, which chapter teaches Salám (peace) and Zakat (generosity)?',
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
