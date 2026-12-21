/* Reading Path! data (window.READ_DATA).
   Eight phonics levels of our own, for a child who already reads simple
   short-vowel words. Teaching ideas used: held sounds and quick sounds,
   sound it out then say it fast, and helper marks that fade into plain print.
   All words, stories and prompts are original. Canadian English, no em or en dashes.

   THE DEVICE VOICE AND SOUNDS
   A device voice says letter NAMES for bare letters ("k" is "kay"), so this file
   never hands the voice a lone consonant. A sound is voiced alone only when the
   string is itself a word that says that sound (SAYABLE: eye, oh, ooh, shh, are).
   Every other sound is voiced inside a key word ("the first sound in top").
   The grown-up models pure sounds; the Parent Guide says so.

   STORY MARKUP (Helper Marks)
     ā ē ī ō   a line on top: the vowel says its name
     [ch]      joined letters: one sound (underlined)
     (e)       small grey letter: silent
   Plain Print strips all three. */
window.READ_DATA = (function () {
  'use strict';

  function stripMarks(s) {
    return s.replace(/ā/g, 'a').replace(/ē/g, 'e').replace(/ī/g, 'i').replace(/ō/g, 'o').replace(/ū/g, 'u');
  }

  // ------------------------------------------------------------ what each level assumes
  // BASE is what a child must know before Level 1. Each level then adds its own sound.
  // `g` lists the letters and joined letters (graphemes) a word may use; tools and tests read it.
  const BASE = {
    sounds: [
      'the sound of every single letter, with short vowels (as in ant, egg, itch, octopus, up)',
      'c and k both say the first sound in cat; ck says one sound (as in duck)',
      'a double letter says one sound (hill, summer)',
      'an s at the end can say z (has, his, stars)',
      'sh (as in ship) and th (as in thin and this)',
      'long a, the letter\'s name: ā in cāk(e), rā(i)n, dā(y)',
      'long e, the letter\'s name: ē in hē, wē, sē(a); and ee (as in see)'
    ],
    marks: 'a line on top means the vowel says its name; underlined joined letters make one sound; small grey letters are silent',
    tricky: ['the', 'a', 'to', 'of', 'what'],
    g: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
        'ck', 'sh', 'th', 'ā', 'ē', 'ee']
  };

  // A sound may be voiced alone only when the string is a real word or interjection with exactly that sound.
  const SAYABLE = { 'ī': 'eye', 'ō': 'oh', 'oo': 'ooh', 'sh': 'shh', 'ar': 'are' };
  // Sounds that are neither sayable nor a first sound: voiced as a part of a key word.
  const PHRASE = {
    'ā': 'the middle sound in cake', 'ē': 'the middle sound in feet', 'ee': 'the middle sound in feet',
    'er': 'the last sound in her', 'ing': 'the end of sing', 'qu': 'the first two sounds in quick',
    'ck': 'the last sound in duck'
  };
  // Key words: "the first sound in ..." (KEY), with a second word for when the first is the word itself (ALT).
  const KEY = {
    a: 'ant', e: 'egg', i: 'itch', o: 'octopus', u: 'up',
    b: 'bat', c: 'cat', d: 'dog', f: 'fan', g: 'gum', h: 'hat', j: 'jam', k: 'kit', l: 'leg', m: 'map',
    n: 'net', p: 'pig', r: 'red', s: 'sun', t: 'top', v: 'van', w: 'wet', x: 'box', y: 'yes', z: 'zip',
    th: 'thin', ch: 'chick', wh: 'whale', qu: 'quilt'
  };
  const ALT = {
    a: 'apple', e: 'elf', i: 'insect', o: 'otter', u: 'umbrella',
    b: 'bed', c: 'cup', d: 'den', f: 'fish', g: 'gift', h: 'hen', j: 'jet', k: 'kid', l: 'lip', m: 'mop',
    n: 'nut', p: 'pan', r: 'rug', s: 'sock', t: 'tub', v: 'vet', w: 'web', y: 'yak', z: 'zap',
    th: 'thick', ch: 'chin', wh: 'wheel', qu: 'queen'
  };

  // The string the voice says for one sound (never a bare letter).
  function soundSay(g) {
    if (SAYABLE[g]) return SAYABLE[g];
    if (PHRASE[g]) return PHRASE[g];
    if (g.length === 2 && g[0] === g[1]) return soundSay(g[0]); // a double letter says one sound
    const k = KEY[stripMarks(g)];
    return k ? 'the first sound in ' + k : 'this sound';
  }

  // A first-tap hint for a story word: how it starts, without saying the word.
  function startHint(token) {
    const word = stripMarks(token).replace(/[\[\]()]/g, '').replace(/[^a-zA-Z']/g, '').toLowerCase();
    const raw = token.replace(/^[^\[a-zA-Zāēīō]+/, '');
    let g = raw[0] === '[' ? raw.slice(1, raw.indexOf(']')) : raw[0];
    g = (g || '').toLowerCase();
    if (SAYABLE[g]) return 'It starts with ' + SAYABLE[g] + '.';
    if (PHRASE[g] && g !== 'qu') return 'It starts with ' + PHRASE[g] + '.';
    const p = stripMarks(g);
    const key = KEY[p] && KEY[p] !== word ? KEY[p] : ALT[p];
    return key ? 'It starts like ' + key + '.' : 'Sound it out.';
  }

  // Chunked word: "k!|ī~|t!|e."  ! quick sound, ~ held sound, . silent letter
  function W(word, spec, emoji) {
    const chunks = spec.split('|').map((tok) => {
      const last = tok.slice(-1);
      const kind = last === '~' ? 'hold' : (last === '.' ? 'silent' : 'quick');
      const g = (last === '~' || last === '!' || last === '.') ? tok.slice(0, -1) : tok;
      return { g, p: stripMarks(g), kind, say: kind === 'silent' ? '' : soundSay(g) };
    });
    return { word, chunks, emoji: emoji || '📖' };
  }
  // Sound card: { sym, plain, kind, isNew, spoken, hint }
  function S(sym, kind, isNew, hint, spoken) {
    return { sym, plain: stripMarks(sym), kind, isNew, spoken: spoken || soundSay(sym), hint };
  }

  const LESSONS = [
    {
      id: 'l40', num: 1,
      name: 'Level 1: Long i', short: 'Level 1',
      sayName: 'Level 1: the eye sound, as in kite',
      badge: 'as in kite, bike, time',
      teaches: 'ī, long i (its name): kīt(e); later also with other silent letters, as in nī(gh)t and tī(e)s',
      adds: ['ī'], tricky: [],
      emoji: '🪁', colour: '#dc2626',
      sticker: { emoji: '🪁', name: 'Kite Reader', say: 'You finished Level 1: the eye sound, as in kite!' },
      newSound: {
        sym: 'ī', plain: 'i', kind: 'hold', isNew: true, spoken: 'eye',
        coach: 'Point to the ball under the long i. Slide your finger along the arrow while your child holds "eye" smoothly.'
      },
      sounds: [
        S('ī', 'hold', true, 'New sound! The line on top means this letter says its name, as in kite.'),
        S('ā', 'hold', false, 'Review: the line on top means this letter says its name, as in cake.'),
        S('sh', 'hold', false, 'Review: two joined letters make one sound, as in ship.'),
        S('t', 'quick', false, 'Keep it short and crisp, with no extra sound after it.')
      ],
      words: [
        W('kite', 'k!|ī~|t!|e.', '🪁'),
        W('bike', 'b!|ī~|k!|e.', '🚲'),
        W('time', 't!|ī~|m~|e.', '⏰'),
        W('shine', 'sh~|ī~|n~|e.', '☀️'),
        W('smile', 's~|m~|ī~|l~|e.', '😊')
      ],
      story: {
        title: 'The Red Kite',
        scene: 'kite',
        lines4: [
          'Sam has a red kīt(e).',
          'It is tīm(e) to rīd(e) his bīk(e).',
          'The sun can [sh]īn(e) on the kīt(e)!'
        ],
        lines6: [
          'Sam has a red kīt(e) on a līn(e).',
          'It is tīm(e) to rīd(e) his bīk(e) up the hill.',
          'The hot sun can [sh]īn(e) on the red kīt(e)!',
          'The wind lifts the kīt(e) up, up, up!',
          'Sam has a big, wīd(e) smīl(e)!'
        ],
        ask4: { q: 'What is red?', choices: [['🪁', 'The kite'], ['☀️', 'The sun'], ['⛰️', 'The hill']], answer: 0 },
        ask6: { q: 'What did Sam ride up?', choices: [['⛰️', 'The hill'], ['🌳', 'A tree'], ['🎂', 'A big cake']], answer: 0 }
      },
      checks: [
        { target: 'kite', emoji: '🪁', choices: ['kīt(e)', 'kit', 'cāk(e)'], hint: 'Listen for the eye sound in the middle.' },
        { target: 'bike', emoji: '🚲', choices: ['bīk(e)', 'bāk(e)', 'bit'], hint: 'Bike has the eye sound, like kite.' },
        { target: 'shine', emoji: '☀️', choices: ['[sh]īn(e)', '[sh]ip', 'līn(e)'], hint: 'Shine starts with shh, then eye.' }
      ],
      tryEmoji: '✏️',
      try4: 'With a grown-up, write the letter i on paper and draw a little line on top. Say "eye" three times while you trace it!',
      try6: 'Write 3 words with a silent e at the end, like kite, bike and time. Then draw your favourite one!'
    },
    {
      id: 'l41', num: 2,
      name: 'Level 2: Long o', short: 'Level 2',
      sayName: 'Level 2: the oh sound, as in home',
      badge: 'as in home, boat, rope',
      teaches: 'ō, long o (its name): hōm(e), bō(a)t',
      adds: ['ō'], tricky: [],
      emoji: '⛵', colour: '#0284c7',
      sticker: { emoji: '⛵', name: 'Boat Captain', say: 'You finished Level 2: the oh sound, as in boat!' },
      newSound: {
        sym: 'ō', plain: 'o', kind: 'hold', isNew: true, spoken: 'oh',
        coach: 'Silent letters are small and grey: the e in home and the a in boat make no sound. Your child says only the big letters.'
      },
      sounds: [
        S('ō', 'hold', true, 'New sound! The line on top means this letter says its name, as in home and boat.'),
        S('ī', 'hold', false, 'Review from Level 1: as in kite.'),
        S('r', 'hold', false, 'Hold it smoothly, as in rope and road.'),
        S('b', 'quick', false, 'Keep it short, as in boat.')
      ],
      words: [
        W('home', 'h!|ō~|m~|e.', '🏠'),
        W('boat', 'b!|ō~|a.|t!', '⛵'),
        W('rope', 'r~|ō~|p!|e.', '🪢'),
        W('road', 'r~|ō~|a.|d!', '🛣️'),
        W('stone', 's~|t!|ō~|n~|e.', '🪨')
      ],
      story: {
        title: 'The Red Boat',
        scene: 'boat',
        lines4: [
          'Nan has a red bō(a)t.',
          'Nan tī(e)s a rōp(e) to a stōn(e).',
          '[Th]en Nan jogs hōm(e) on the rō(a)d!'
        ],
        lines6: [
          'Nan has a red bō(a)t on a big lāk(e).',
          'Nan tī(e)s a [th]i[ck] rōp(e) to a flat stōn(e).',
          'A big gō(a)t stands on the rō(a)d and nods.',
          'Nan wāv(e)s at the gō(a)t and jogs hōm(e).',
          'Nan had a fīn(e) tīm(e) on the bō(a)t!'
        ],
        ask4: { q: 'What did Nan tie the rope to?', choices: [['🪨', 'A stone'], ['🌳', 'A tree'], ['🚲', 'A bike']], answer: 0 },
        ask6: { q: 'What stands on the road?', choices: [['🐐', 'A big goat'], ['🐕', 'A big dog'], ['🦆', 'A duck']], answer: 0 }
      },
      checks: [
        { target: 'boat', emoji: '⛵', choices: ['bō(a)t', 'bat', 'bīt(e)'], hint: 'Listen for the oh sound in the middle.' },
        { target: 'home', emoji: '🏠', choices: ['hōm(e)', 'hop', 'tīm(e)'], hint: 'Home has the oh sound, like boat.' },
        { target: 'rope', emoji: '🪢', choices: ['rōp(e)', 'rō(a)d', 'rīp(e)'], hint: 'Listen to the end of the word: rope.' }
      ],
      tryEmoji: '✏️',
      try4: 'Draw a big round o in the air with your finger and say "oh"! Then find two things at home with the oh sound, like a coat or soap.',
      try6: 'Write home and rope, then boat and road. Circle the silent letter in each word!'
    },
    {
      id: 'l42', num: 3,
      name: 'Level 3: ch', short: 'Level 3',
      sayName: 'Level 3: the first sound in chick',
      badge: 'as in chick, chin, lunch',
      teaches: 'ch (one quick sound): [ch]in, lun[ch]',
      adds: ['ch'], tricky: [],
      emoji: '🚂', colour: '#ea580c',
      sticker: { emoji: '🚂', name: 'Choo-Choo Reader', say: 'You finished Level 3: the first sound in chick!' },
      newSound: {
        sym: 'ch', plain: 'ch', kind: 'quick', isNew: true, spoken: soundSay('ch'),
        coach: 'Say the sound in chin short and crisp, with no "uh" after it. Compare it with the long, quiet "shh".'
      },
      sounds: [
        S('ch', 'quick', true, 'New sound! Two joined letters make one quick sound, as in chin and lunch.'),
        S('sh', 'hold', false, 'Compare: shh is long and quiet. The sound in chick is quick.'),
        S('ō', 'hold', false, 'Review from Level 2: as in home.'),
        S('n', 'hold', false, 'Hold it smoothly through your nose.')
      ],
      words: [
        W('chick', 'ch!|i~|ck!', '🐥'),
        W('chat', 'ch!|a~|t!', '💬'),
        W('chin', 'ch!|i~|n~', '🧔'),
        W('lunch', 'l~|u~|n~|ch!', '🥪'),
        W('bench', 'b!|e~|n~|ch!', '🪑')
      ],
      story: {
        title: 'Lunch on the Bench',
        scene: 'lunch',
        lines4: [
          'Ben sits on a ben[ch].',
          'Hē has a pē(a)[ch] at lun[ch].',
          'Ben and Mom [ch]at in the sun!'
        ],
        lines6: [
          'Ben and Mom sit on a ben[ch] in the sun.',
          'Ben has a pē(a)[ch] and a jam bun at lun[ch].',
          'A bit of jam drops on his [ch]in!',
          'Mom hands him a napkin to wīp(e) his [ch]in.',
          'It is a fun lun[ch] on the ben[ch]!'
        ],
        ask4: { q: 'Ben sits on a...', choices: [['🪑', 'bench'], ['⛵', 'boat'], ['🛏️', 'bed']], answer: 0 },
        ask6: { q: 'What drops on Ben\'s chin?', choices: [['🍓', 'A bit of jam'], ['🥛', 'A drop of milk'], ['🐜', 'An ant']], answer: 0 }
      },
      checks: [
        { target: 'chin', emoji: '🧔', choices: ['[ch]in', '[sh]in', '[ch]ip'], hint: 'Chin rhymes with fin, and starts like chick.' },
        { target: 'lunch', emoji: '🥪', choices: ['lun[ch]', 'ben[ch]', 'līn(e)'], hint: 'Lunch starts like leg and ends like bench.' },
        { target: 'bench', emoji: '🪑', choices: ['ben[ch]', 'bō(a)t', '[ch]at'], hint: 'Bench starts like bat and ends like lunch.' }
      ],
      tryEmoji: '🚂',
      try4: 'Chug around the room like a train: choo, choo! Then find 2 things at home that start like chick, like a chair or your chin.',
      try6: 'Write 2 words that start like chick (chin, chat) and 2 words that end like lunch (bench, bunch). Underline the joined letters!'
    },
    {
      id: 'l43', num: 4,
      name: 'Level 4: oo', short: 'Level 4',
      sayName: 'Level 4: the ooh sound, as in moon',
      badge: 'as in moon, zoo, spoon',
      teaches: 'oo (as in moon): m[oo]n',
      adds: ['oo'], tricky: [],
      emoji: '🌕', colour: '#4f46e5',
      sticker: { emoji: '🌕', name: 'Moon Reader', say: 'You finished Level 4: the ooh sound, as in moon!' },
      newSound: {
        sym: 'oo', plain: 'oo', kind: 'hold', isNew: true, spoken: 'ooh',
        coach: 'Two joined o letters make one sound, as in moon. Keep the lips round and hold it while your finger slides along the arrow.'
      },
      sounds: [
        S('oo', 'hold', true, 'New sound! Two joined letters say ooh, as in moon and spoon.'),
        S('ch', 'quick', false, 'Review from Level 3: a quick sound, as in chin.'),
        S('m', 'hold', false, 'Hold it with your lips shut, as in moon.'),
        S('z', 'hold', false, 'Hold it and buzz, as in zoo.')
      ],
      words: [
        W('moon', 'm~|oo~|n~', '🌕'),
        W('soon', 's~|oo~|n~', '⏳'),
        W('zoo', 'z~|oo~', '🦒'),
        W('spoon', 's~|p!|oo~|n~', '🥄'),
        W('broom', 'b!|r~|oo~|m~', '🧹')
      ],
      story: {
        title: 'To the Moon',
        scene: 'moon',
        lines4: [
          'It is s[oo]n nī(gh)t tīm(e).',
          'S[ee] the big m[oo]n!',
          'Wē can z[oo]m to the m[oo]n!'
        ],
        lines6: [
          'It is s[oo]n nī(gh)t tīm(e) at the z[oo].',
          'A big m[oo]n [sh]īn(e)s on the z[oo].',
          'Min has a sp[oo]n and a br[oo]m.',
          'Min hops on the br[oo]m and z[oo]ms up to the m[oo]n!',
          '[Th]en Min hops in bed wi[th] a big smīl(e).'
        ],
        ask4: { q: 'What can we zoom to?', choices: [['🌕', 'The moon'], ['☀️', 'The sun'], ['🪁', 'A red kite']], answer: 0 },
        ask6: { q: 'Min has a spoon and a...', choices: [['🧹', 'broom'], ['⛵', 'boat'], ['🚲', 'bike']], answer: 0 }
      },
      checks: [
        { target: 'moon', emoji: '🌕', choices: ['m[oo]n', 's[oo]n', 'man'], hint: 'Moon starts like map, with ooh in the middle.' },
        { target: 'spoon', emoji: '🥄', choices: ['sp[oo]n', 'stōn(e)', 'z[oo]'], hint: 'Spoon has ooh in the middle, like moon.' },
        { target: 'broom', emoji: '🧹', choices: ['br[oo]m', 'bō(a)t', 'ben[ch]'], hint: 'Broom has ooh in the middle, like moon.' }
      ],
      tryEmoji: '🌕',
      try4: 'With a grown-up, draw two round o letters side by side. Then howl "ooh" like a friendly wolf at the moon!',
      try6: 'Write a rhyming ladder on paper: moon, soon, noon, spoon. Read all four fast to a grown-up!'
    },
    {
      id: 'l44', num: 5,
      name: 'Level 5: er', short: 'Level 5',
      sayName: 'Level 5: the last sound in her',
      badge: 'as in her, fern, river',
      teaches: 'er (one sound): h[er], riv[er]',
      adds: ['er'], tricky: [],
      emoji: '🌿', colour: '#059669',
      sticker: { emoji: '🌿', name: 'River Reader', say: 'You finished Level 5: the sound in her and fern!' },
      newSound: {
        sym: 'er', plain: 'er', kind: 'hold', isNew: true, spoken: soundSay('er'),
        coach: 'Joined e and r make one sound, as in her. Teach it as one smooth sound, not two.'
      },
      sounds: [
        S('er', 'hold', true, 'New sound! Two joined letters make one smooth sound, as in her and fern.'),
        S('oo', 'hold', false, 'Review from Level 4: as in moon.'),
        S('f', 'hold', false, 'Hold it smoothly, as in fern.'),
        S('v', 'hold', false, 'Feel your lip buzz, as in river.')
      ],
      words: [
        W('her', 'h!|er~', '👧'),
        W('fern', 'f~|er~|n~', '🌿'),
        W('river', 'r~|i~|v~|er~', '🏞️'),
        W('summer', 's~|u~|mm~|er~', '☀️'),
        W('hammer', 'h!|a~|mm~|er~', '🔨')
      ],
      story: {
        title: 'At the River',
        scene: 'river',
        lines4: [
          'A gr[ee]n f[er]n is at the riv[er].',
          'Liv and h[er] sist[er] sit on a log.',
          'An ott[er] swims in the riv[er]!'
        ],
        lines6: [
          'A soft gr[ee]n f[er]n is at the c[oo]l riv[er].',
          'Liv and h[er] big sist[er] sit on a flat stōn(e).',
          'It is a hot summ[er] dā(y).',
          'An ott[er] dīv(e)s und[er] a big log!',
          'The sist[er]s grin and [ch]at at the riv[er].'
        ],
        ask4: { q: 'What swims in the river?', choices: [['🦦', 'An otter'], ['🐐', 'A goat'], ['🐈', 'A cat']], answer: 0 },
        ask6: { q: 'What dives under a log?', choices: [['🦦', 'An otter'], ['🐟', 'A big fish'], ['🐸', 'A frog']], answer: 0 }
      },
      checks: [
        { target: 'fern', emoji: '🌿', choices: ['f[er]n', 'fun', 'h[er]'], hint: 'Fern starts like fan, then has the sound in her.' },
        { target: 'river', emoji: '🏞️', choices: ['riv[er]', 'rōp(e)', 'summ[er]'], hint: 'River starts like red and ends like sister.' },
        { target: 'summer', emoji: '☀️', choices: ['summ[er]', 's[oo]n', 'hamm[er]'], hint: 'Summer starts like sun and ends like hammer.' }
      ],
      tryEmoji: '🌿',
      try4: 'Say "her" and "fern" with a grown-up. Can you think of a family word that ends like sister, such as brother, mother or father?',
      try6: 'Write 4 words that end like sister: river, summer, otter and hammer. Draw a box around the joined letters!'
    },
    {
      id: 'l45', num: 6,
      name: 'Level 6: ing', short: 'Level 6',
      sayName: 'Level 6: the end of sing',
      badge: 'as in sing, ring, jumping',
      teaches: 'ing (one ringing sound): s[ing], jump[ing]',
      adds: ['ing'], tricky: [],
      emoji: '🌧️', colour: '#7c3aed',
      sticker: { emoji: '🌧️', name: 'Rain Singer', say: 'You finished Level 6: the end of sing and jumping!' },
      newSound: {
        sym: 'ing', plain: 'ing', kind: 'hold', isNew: true, spoken: soundSay('ing'),
        coach: 'Treat ing as one ringing sound. Show how adding it turns jump into jumping.'
      },
      sounds: [
        S('ing', 'hold', true, 'New sound! Three joined letters ring together, as in sing and jumping.'),
        S('er', 'hold', false, 'Review from Level 5: as in fern and river.'),
        S('ā', 'hold', false, 'Review: as in rain.', 'the middle sound in rain'),
        S('s', 'hold', false, 'Hold it like a soft hiss.')
      ],
      words: [
        W('sing', 's~|ing~', '🎵'),
        W('ring', 'r~|ing~', '🔔'),
        W('wing', 'w~|ing~', '🪶'),
        W('bring', 'b!|r~|ing~', '🎁'),
        W('jumping', 'j!|u~|m~|p!|ing~', '🦘')
      ],
      story: {
        title: 'Singing in the Rain',
        scene: 'rain',
        lines4: [
          'Rā(i)n drops r[ing] on the tin r[oo]f.',
          'A robin lifts its wet w[ing].',
          'Pat is jump[ing] and Tam is s[ing][ing]!'
        ],
        lines6: [
          'Soft rā(i)n drops r[ing] on the tin r[oo]f.',
          'A robin [sh]āk(e)s its wet w[ing].',
          'Pat and Tam br[ing] big red b[oo]ts.',
          'Pat is jump[ing] and Tam is s[ing][ing]!',
          'Spr[ing] rā(i)n is the best!'
        ],
        ask4: { q: 'What rings on the tin roof?', choices: [['💧', 'Rain drops'], ['🔔', 'A bell'], ['🐦', 'A robin']], answer: 0 },
        ask6: { q: 'What did Pat and Tam bring?', choices: [['🥾', 'Big red boots'], ['🪁', 'A red kite'], ['🥄', 'A spoon']], answer: 0 }
      },
      checks: [
        { target: 'sing', emoji: '🎵', choices: ['s[ing]', 'r[ing]', 's[oo]n'], hint: 'Sing starts like sun and ends like ring.' },
        { target: 'wing', emoji: '🪶', choices: ['w[ing]', 'br[ing]', 'win'], hint: 'Wing starts like wet and ends like sing.' },
        { target: 'jumping', emoji: '🦘', choices: ['jump[ing]', 'summ[er]', 's[ing]'], hint: 'Jumping starts like jam and ends like sing.' }
      ],
      tryEmoji: '🎵',
      try4: 'Play the action game! Hop, clap or spin, and tell a grown-up what you are doing: I am hopping! I am clapping!',
      try6: 'Write 3 action words: jump, zoom and kick. Now write jumping, zooming and kicking, and read them all aloud!'
    },
    {
      id: 'l46', num: 7,
      name: 'Level 7: wh and qu', short: 'Level 7',
      sayName: 'Level 7: the first sounds in whale and quick',
      badge: 'as in whale, quick, wheel',
      teaches: 'wh (a held sound, as in whale) and qu (two sounds that stick together, as in quick)',
      adds: ['wh', 'qu'], tricky: [],
      emoji: '🐋', colour: '#0891b2',
      sticker: { emoji: '🐋', name: 'Whale Reader', say: 'You finished Level 7: whale and quick!' },
      newSound: {
        sym: 'wh, qu', plain: 'wh, qu', kind: 'hold', isNew: true, spoken: soundSay('wh'),
        coach: 'Q and u always travel together and make the first two sounds in quick. Joined w and h say the first sound in whale (most Canadian speakers say it just like w).'
      },
      sounds: [
        S('wh', 'hold', true, 'New sound! Two joined letters make one smooth sound, as in whale and wheel.'),
        S('qu', 'quick', true, 'New team! These two letters always stick together, as in quick and quilt.'),
        S('ing', 'hold', false, 'Review from Level 6: as in singing.'),
        S('ee', 'hold', false, 'Review: two joined letters make one long sound, as in see and wheel.')
      ],
      words: [
        W('whale', 'wh~|ā~|l~|e.', '🐋'),
        W('quick', 'qu!|i~|ck!', '⚡'),
        W('wheel', 'wh~|ee~|l~', '🎡'),
        W('quilt', 'qu!|i~|l~|t!', '🛏️'),
        W('when', 'wh~|e~|n~', '🕒')
      ],
      story: {
        title: 'The Quick Whale',
        scene: 'whale',
        lines4: [
          'A big [wh]āl(e) swims in the d[ee]p sē(a).',
          'It is [qu]i[ck]!',
          'Wē clap [wh]en its tā(i)l flips up!'
        ],
        lines6: [
          'A big [wh]āl(e) swims und[er] the wāv(e)s.',
          'The [wh]āl(e) is [qu]i[ck], and it dīv(e)s d[ee]p.',
          'On the de[ck], Ed spins the big [sh]ip [wh][ee]l.',
          'Hē smīl(e)s [wh]en the [wh]āl(e) pops up [sh][oo]t[ing] sprā(y)!',
          'At nī(gh)t, Ed is in bed wi[th] his soft [qu]ilt.'
        ],
        ask4: { q: 'What flips up?', choices: [['🐋', 'The whale\'s tail'], ['🚲', 'A bike'], ['🪁', 'A red kite']], answer: 0 },
        ask6: { q: 'What did Ed spin on the ship?', choices: [['🎡', 'The ship wheel'], ['🪢', 'A thick rope'], ['🔔', 'A bell']], answer: 0 }
      },
      checks: [
        { target: 'whale', emoji: '🐋', choices: ['[wh]āl(e)', '[wh][ee]l', '[wh]īl(e)'], hint: 'Whale has the middle sound in cake.' },
        { target: 'wheel', emoji: '🎡', choices: ['[wh][ee]l', '[wh]āl(e)', '[qu]ilt'], hint: 'Wheel has the middle sound in feet.' },
        { target: 'quick', emoji: '⚡', choices: ['[qu]i[ck]', '[qu]ilt', '[wh]en'], hint: 'Quick ends like duck.' }
      ],
      tryEmoji: '🐋',
      try4: 'With a grown-up, write the two letters that start quick, side by side. Then waddle and quack like a quick duck!',
      try6: 'Ask a grown-up for 3 question words that start like whale: when, where and why. Write one of them, and one word that starts like quick!'
    },
    {
      id: 'l47', num: 8,
      name: 'Level 8: ar', short: 'Level 8',
      sayName: 'Level 8: the are sound, as in star',
      badge: 'as in star, car, farm',
      teaches: 'ar (one sound, the word "are"): st[ar], f[ar]m',
      adds: ['ar'], tricky: [],
      emoji: '⭐', colour: '#d97706',
      sticker: { emoji: '⭐', name: 'Star Reader', say: 'You finished Level 8: the are sound, as in star! What a super reader!' },
      newSound: {
        sym: 'ar', plain: 'ar', kind: 'hold', isNew: true, spoken: 'are',
        coach: 'Joined a and r make one sound, the word "are", as in star. Compare it with er in fern.'
      },
      sounds: [
        S('ar', 'hold', true, 'New sound! Two joined letters say are, as in star and farm.'),
        S('er', 'hold', false, 'Compare: fern has the sound in her. Star has are.'),
        S('qu', 'quick', false, 'Review from Level 7: as in quilt.'),
        S('wh', 'hold', false, 'Review from Level 7: as in wheel.')
      ],
      words: [
        W('star', 's~|t!|ar~', '⭐'),
        W('car', 'c!|ar~', '🚗'),
        W('park', 'p!|ar~|k!', '🌳'),
        W('farm', 'f~|ar~|m~', '🚜'),
        W('garden', 'g!|ar~|d!|e~|n~', '🌻')
      ],
      story: {
        title: 'Stars at the Farm',
        scene: 'farm',
        lines4: [
          'Wē rīd(e) in the c[ar] to the f[ar]m.',
          'In the d[ar]k, wē s[ee] a st[ar]!',
          'Wē sit in the g[ar]den and s[ee] ten st[ar]s!'
        ],
        lines6: [
          'Dad p[ar]ks the c[ar] at the red b[ar]n on the f[ar]m.',
          'The sun dips past the hill.',
          'S[oo]n, a big st[ar] [sh]īn(e)s in the d[ar]k!',
          '[Th]en ten st[ar]s [sh]īn(e) on the g[ar]den.',
          'Wē sit in the g[ar]den and s[ing] to the st[ar]s!'
        ],
        ask4: { q: 'We ride in the car to the...', choices: [['🚜', 'farm'], ['🦒', 'zoo'], ['🌊', 'sea']], answer: 0 },
        ask6: { q: 'Dad parks the car at the red...', choices: [['🏠', 'barn'], ['🪑', 'bench'], ['⛵', 'boat']], answer: 0 }
      },
      checks: [
        { target: 'star', emoji: '⭐', choices: ['st[ar]', 'c[ar]', 'stōn(e)'], hint: 'Star starts like stop and ends with are.' },
        { target: 'farm', emoji: '🚜', choices: ['f[ar]m', 'f[er]n', 'p[ar]k'], hint: 'Farm has are in the middle, not the sound in her.' },
        { target: 'garden', emoji: '🌻', choices: ['g[ar]den', 'riv[er]', 'p[ar]k'], hint: 'Garden starts like gum, then are.' }
      ],
      tryEmoji: '⭐',
      try4: 'Write the word star on paper with a grown-up and draw a big star next to it. Sound it out slowly, then say it fast!',
      try6: 'Write your own 2-line story with two words like star, car, farm, park or garden. Read it to your family!'
    }
  ];

  // Everything a child is expected to know when a level starts (BASE plus earlier levels).
  function knownBefore(idx) {
    return {
      sounds: BASE.sounds.concat(LESSONS.slice(0, idx).map((l) => l.teaches)),
      g: BASE.g.concat(...LESSONS.slice(0, idx).map((l) => l.adds)),
      tricky: BASE.tricky.concat(...LESSONS.slice(0, idx + 1).map((l) => l.tricky))
    };
  }

  return { LESSONS, BASE, stripMarks, soundSay, startHint, knownBefore, SAYABLE };
})();
