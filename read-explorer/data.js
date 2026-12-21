/* Reading Path! data (window.READ_DATA).
   Two tracks of our own phonics levels, in a common teaching order of sounds:
     First Sounds (f1 to f9): a beginner. Say-it-fast listening games, sound cards,
       then first words and tiny stories, two new sounds per step.
     Reading Path (p1 to p18): a reader who knows the First Sounds. One new sound
       per level (and any funny words), with decodable stories.
   Teaching ideas used: held and quick sounds, sound it out then say it fast,
   a line on top for a long vowel, joined letters for one sound, small silent letters.
   All words, stories and prompts are original. Canadian English, no em or en dashes.

   THE DEVICE VOICE AND SOUNDS
   A device voice says letter NAMES for bare letters ("k" is "kay"), so this file
   never hands the voice a lone consonant. A sound is voiced alone only when the
   string is itself a word that says exactly that sound (SAYABLE: eye, oh, ooh, shh, are, you).
   Every other sound is voiced inside a key word ("the first sound in top").
   The grown-up models pure sounds; the Parent Guide says so.

   STORY MARKUP (Helper Marks)
     ā ē ī ō ū ȳ   a line on top: the vowel says its name
     [ch]          joined letters: one sound (underlined)
     (e)           small grey letter: silent
   Plain Print strips all three. Story text is lower case (capital letters come later),
   except the word I. Funny words (said, was, of ...) are marked with a star. */
window.READ_DATA = (function () {
  'use strict';

  function stripMarks(s) {
    return s.replace(/ā/g, 'a').replace(/ē/g, 'e').replace(/ī/g, 'i').replace(/ō/g, 'o').replace(/ū/g, 'u').replace(/ȳ/g, 'y');
  }

  // A sound may be voiced alone only when the string is a real word or interjection with exactly that sound.
  const SAYABLE = { 'ī': 'eye', 'ȳ': 'eye', 'ō': 'oh', 'oo': 'ooh', 'sh': 'shh', 'ar': 'are', 'ū': 'you' };
  // Sounds that are neither sayable nor a first sound: voiced as a part of a key word.
  const PHRASE = {
    'ā': 'the middle sound in cake', 'ē': 'the middle sound in feet', 'ee': 'the middle sound in feet',
    'er': 'the last sound in her', 'ing': 'the end of sing', 'qu': 'the first two sounds in quick',
    'ck': 'the last sound in duck', 'x': 'the last sound in box'
  };
  // Key words: "the first sound in ..." (KEY), with a second word for when the first is the word itself (ALT).
  // th is the buzzing th of this and that (the first one taught).
  const KEY = {
    a: 'ant', e: 'egg', i: 'itch', o: 'octopus', u: 'up',
    b: 'bat', c: 'cat', d: 'dog', f: 'fan', g: 'gum', h: 'hat', j: 'jam', k: 'kit', l: 'leg', m: 'map',
    n: 'net', p: 'pig', r: 'red', s: 'sun', t: 'top', v: 'van', w: 'wet', y: 'yes', z: 'zip',
    th: 'this', ch: 'chick', wh: 'whale'
  };
  const ALT = {
    a: 'apple', e: 'elf', i: 'insect', o: 'otter', u: 'umbrella',
    b: 'bed', c: 'cup', d: 'den', f: 'fish', g: 'gift', h: 'hen', j: 'jet', k: 'kid', l: 'lip', m: 'mop',
    n: 'nut', p: 'pan', r: 'rug', s: 'sock', t: 'tub', v: 'vet', w: 'web', y: 'yak', z: 'zap',
    th: 'that', ch: 'chin', wh: 'wheel'
  };
  // A picture for each key word, shown small on the sound cards.
  const KEYPIC = {
    a: '🐜', e: '🥚', i: '🦟', o: '🐙', u: '⬆️', b: '🦇', c: '🐱', d: '🐶', f: '🪭', g: '🍬', h: '🎩', j: '🍓',
    k: '🧰', l: '🦵', m: '🗺️', n: '🥅', p: '🐷', r: '🔴', s: '☀️', t: '🔝', v: '🚐', w: '💧', y: '✅',
    th: '👇', ch: '🐥', wh: '🐋', sh: '🤫', ar: '🚗', er: '👧', ing: '🎤', oo: '🌕',
    'ā': '🎂', 'ē': '🦶', 'ī': '👁️', 'ō': '😮', 'ȳ': '🙋'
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
    const raw = token.replace(/^[^\[a-zA-Zāēīōūȳ]+/, '');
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
  // Sound card: { sym, plain, kind (hold | quick | funny | word), isNew, spoken, hint, pic }
  function S(sym, kind, isNew, hint, spoken) {
    const word = kind === 'funny' || kind === 'word';
    return {
      sym, plain: stripMarks(sym), kind, isNew, hint,
      spoken: spoken || (word ? sym : soundSay(sym)),
      pic: word ? '' : (KEYPIC[sym] || KEYPIC[stripMarks(sym)] || '')
    };
  }
  // Funny words: said by the voice as a whole word and starred in stories; never sounded out.
  const FUNNY = ['said', 'was', 'of', 'to', 'girl', 'do', 'walk', 'talk', 'you', 'some', 'come', 'look'];
  function F(word, isNew, hint) {
    return S(word, 'funny', isNew, hint || 'A funny word! We do not sound it out. We just know it.');
  }

  // ------------------------------------------------------------ what each track assumes
  const BASE = {
    first: {
      sounds: [],
      g: [],
      tricky: []
    },
    path: {
      sounds: [
        'these sounds, in this order: m, s, a (as in ant), ē (as in eat), t, r, d, i (as in itch), th (as in this), c (as in cat), o (as in octopus), n, f, u (as in up), l, w, g (as in gum), sh',
        'small grey letters are silent: sē(e), ē(a)t, soc(k)',
        'a double letter says one sound: wil(l) is read as will, fill, egg',
        'sounding out a word, then saying it fast'
      ],
      g: ['m', 's', 'a', 'ē', 't', 'r', 'd', 'i', 'th', 'c', 'o', 'n', 'f', 'u', 'l', 'w', 'g', 'sh'],
      tricky: ['the', 'a', 'I']
    }
  };

  // ============================================================ FIRST SOUNDS (f1 to f9)
  const FIRST = [
    {
      id: 'f1', num: 1, track: 'first', lessons: [1, 2],
      name: 'Step 1: m and s', short: 'Step 1',
      sayName: 'Step 1: the first sounds in map and sun',
      badge: 'as in map and sun',
      teaches: 'm (as in map) and s (as in sun), two sounds you can hold; the say it fast game',
      adds: ['m', 's'], tricky: [],
      emoji: '🌞', colour: '#f59e0b',
      sticker: { emoji: '🌞', name: 'Sun Starter', say: 'You finished Step 1: the first sounds in map and sun!' },
      newSound: { sym: 'm, s', plain: 'm, s' },
      coach: 'Hold each sound for about 2 seconds with no "uh": mmm, sss. Your child copies you. Then trace the letter with a finger.',
      fast: [
        { parts: ['sun', 'flower'], word: 'sunflower', emoji: '🌻', others: ['🌈', '🧁'] },
        { parts: ['rain', 'bow'], word: 'rainbow', emoji: '🌈', others: ['🌻', '⛄'] },
        { parts: ['pop', 'corn'], word: 'popcorn', emoji: '🍿', others: ['🧁', '🚀'] },
        { slow: 'mmmooonnn', word: 'moon', emoji: '🌙', others: ['☀️', '⭐'] }
      ],
      sounds: [
        S('m', 'hold', true, 'New sound! Lips shut, hum it, as in map. Hold it.'),
        S('s', 'hold', true, 'New sound! A long soft hiss, as in sun. Hold it.')
      ],
      huntLetters: ['m', 's'],
      hunt: [
        { word: 'moon', emoji: '🌙', answer: 'm' },
        { word: 'sock', emoji: '🧦', answer: 's' },
        { word: 'mouse', emoji: '🐭', answer: 'm' },
        { word: 'sun', emoji: '☀️', answer: 's' }
      ],
      tryEmoji: '✍️',
      try4: 'With a grown-up, draw a big m and a big s in the air with your finger. Say each sound as you draw it!',
      try6: 'Write m and s on paper. Find 2 things at home that start like map, and 2 that start like sun.'
    },
    {
      id: 'f2', num: 2, track: 'first', lessons: [3, 6],
      name: 'Step 2: a and ē', short: 'Step 2',
      sayName: 'Step 2: the first sound in ant, and the middle sound in feet',
      badge: 'as in ant and eat',
      teaches: 'a (as in ant) and ē, with a line on top, which says its name (as in eat)',
      adds: ['a', 'ē'], tricky: [],
      emoji: '🍎', colour: '#ef4444',
      sticker: { emoji: '🍎', name: 'Apple Ear', say: 'You finished Step 2: the sounds in ant and eat!' },
      newSound: { sym: 'a, ē', plain: 'a, e' },
      coach: 'The line on top of ē means it says its name, as in eat. Plain a says the first sound in ant. Hold both.',
      fast: [
        { parts: ['pan', 'cake'], word: 'pancake', emoji: '🥞', others: ['🍪', '🧁'] },
        { parts: ['snow', 'man'], word: 'snowman', emoji: '⛄', others: ['🐻‍❄️', '🦸'] },
        { slow: 'sssēēēlll', word: 'seal', emoji: '🦭', others: ['🐟', '🐸'] },
        { slow: 'fffiiishshsh', word: 'fish', emoji: '🐟', others: ['🦭', '🐸'] }
      ],
      sounds: [
        S('a', 'hold', true, 'New sound! As in ant and apple. Hold it.'),
        S('ē', 'hold', true, 'New sound! The line on top means this letter says its name, as in eat and feet.'),
        S('m', 'hold', false, 'Review: as in map.'),
        S('s', 'hold', false, 'Review: as in sun.')
      ],
      huntLetters: ['m', 's', 'a', 'ē'],
      hunt: [
        { word: 'ant', emoji: '🐜', answer: 'a' },
        { word: 'eagle', emoji: '🦅', answer: 'ē' },
        { word: 'monkey', emoji: '🐒', answer: 'm' },
        { word: 'apple', emoji: '🍎', answer: 'a' }
      ],
      tryEmoji: '👂',
      try4: 'Play I Spy with a grown-up: I spy something that starts like ant! Take turns.',
      try6: 'Draw an ant and an eagle. Write a under the ant and e with a line on top under the eagle.'
    },
    {
      id: 'f3', num: 3, track: 'first', lessons: [7, 11],
      name: 'Step 3: t and r', short: 'Step 3',
      sayName: 'Step 3: the first sounds in top and red',
      badge: 'as in top and red',
      teaches: 't (a quick sound, as in top) and r (as in red); first words to sound out: rat, ram, mē; small silent letters, as in sē(e) and ē(a)t',
      adds: ['t', 'r'], tricky: [],
      emoji: '🐏', colour: '#a855f7',
      sticker: { emoji: '🐏', name: 'Ram Reader', say: 'You finished Step 3: the first sounds in top and red!' },
      newSound: { sym: 't, r', plain: 't, r' },
      coach: 'The first sound in top is quick: say it short, with no "uh" after it. Now your child reads first words: say the sounds as the ball moves, then say it fast. Small grey letters make no sound.',
      fast: [
        { slow: 'sssuuunnn', word: 'sun', emoji: '☀️', others: ['🌙', '⭐'] },
        { slow: 'fffēēēt', word: 'feet', emoji: '🦶', others: ['👋', '👃'] }
      ],
      sounds: [
        S('t', 'quick', true, 'New sound! Quick and short, as in top. No uh at the end.'),
        S('r', 'hold', true, 'New sound! Hold it like a growl, as in red.'),
        S('a', 'hold', false, 'Review: as in ant.'),
        S('ē', 'hold', false, 'Review: the line on top means it says its name, as in eat.')
      ],
      words: [
        W('rat', 'r~|a~|t!', '🐀'),
        W('ram', 'r~|a~|m~', '🐏'),
        W('me', 'm~|ē~', '🙋'),
        W('see', 's~|ē~|e.', '👀'),
        W('eat', 'ē~|a.|t!', '😋')
      ],
      checks: [
        { target: 'rat', emoji: '🐀', choices: ['rat', 'ram', 'mat'], hint: 'Rat ends with a quick sound, like the start of top.' },
        { target: 'me', emoji: '🙋', choices: ['mē', 'sē(e)', 'am'], hint: 'Me starts like map.' },
        { target: 'eat', emoji: '😋', choices: ['ē(a)t', 'sat', 'am'], hint: 'Eat starts with the middle sound in feet.' }
      ],
      tryEmoji: '🐏',
      try4: 'Be a ram! Stomp around the room and say the word ram slowly, then fast: rrr aaa mmm, ram!',
      try6: 'Write rat and ram on paper. Sound out each one to a grown-up, then say it fast.'
    },
    {
      id: 'f4', num: 4, track: 'first', lessons: [12, 15],
      name: 'Step 4: d and i', short: 'Step 4',
      sayName: 'Step 4: the first sounds in dog and itch',
      badge: 'as in dog and itch',
      teaches: 'd (a quick sound, as in dog) and i (as in itch); the first tiny story',
      adds: ['d', 'i'], tricky: [],
      emoji: '🦌', colour: '#b45309',
      sticker: { emoji: '🦌', name: 'Deer Reader', say: 'You finished Step 4: the first sounds in dog and itch!' },
      newSound: { sym: 'd, i', plain: 'd, i' },
      coach: 'The first sound in dog is quick, with no "uh". The first story is here: read each word slowly with your child, then say the line the fast way.',
      fast: [
        { slow: 'lllēēēfff', word: 'leaf', emoji: '🍃', others: ['🌸', '🍄'] },
        { slow: 'mmmaaannn', word: 'man', emoji: '👨', others: ['👶', '🐒'] }
      ],
      sounds: [
        S('d', 'quick', true, 'New sound! Quick and short, as in dog.'),
        S('i', 'hold', true, 'New sound! As in itch and insect. Hold it.'),
        S('t', 'quick', false, 'Review: quick, as in top.'),
        S('r', 'hold', false, 'Review: hold it, as in red.')
      ],
      words: [
        W('sit', 's~|i~|t!', '🪑'),
        W('dad', 'd!|a~|d!', '👨'),
        W('seed', 's~|ē~|e.|d!', '🌱'),
        W('deer', 'd!|ē~|e.|r~', '🦌'),
        W('sad', 's~|a~|d!', '😢')
      ],
      story: {
        title: 'sit, dad!',
        scene: { bg: 'park', items: [['👨', 250, 150, 58], ['🧒', 330, 156, 50], ['🦌', 500, 150, 60], ['🌳', 70, 140, 70]] },
        lines4: ['dad sat.', 'sē(e) mē sit, dad!'],
        lines6: ['dad sat.', 'sē(e) mē sit, dad!', 'sē(e)! dē(e)r!'],
        ask4: { q: 'Who sat?', choices: [['👨', 'dad'], ['🦌', 'a deer'], ['🐏', 'a ram']], answer: 0 },
        ask6: { q: 'Who did they see?', choices: [['🦌', 'a deer'], ['🐀', 'a rat'], ['🐏', 'a ram']], answer: 0 }
      },
      checks: [
        { target: 'dad', emoji: '👨', choices: ['dad', 'sad', 'did'], hint: 'Dad starts and ends like dog.' },
        { target: 'sit', emoji: '🪑', choices: ['sit', 'sat', 'it'], hint: 'Sit starts like sun, then the first sound in itch.' },
        { target: 'seed', emoji: '🌱', choices: ['sē(e)d', 'dē(e)r', 'sē(e)'], hint: 'Seed ends like dog.' }
      ],
      tryEmoji: '🪑',
      try4: 'Play a sit game with a grown-up! When they say "sit" slowly, sss iii t, you say it fast and sit down!',
      try6: 'Write the story on paper: dad sat. Draw your dad or a grown-up sitting, and read it to them.'
    },
    {
      id: 'f5', num: 5, track: 'first', lessons: [16, 20],
      name: 'Step 5: th and c', short: 'Step 5',
      sayName: 'Step 5: the first sounds in this and cat',
      badge: 'as in this and cat',
      teaches: 'th (joined letters, one buzzing sound, as in this) and c (a quick sound, as in cat); the word the',
      adds: ['th', 'c'], tricky: ['the'],
      emoji: '🐱', colour: '#0ea5e9',
      sticker: { emoji: '🐱', name: 'Cat Reader', say: 'You finished Step 5: the first sounds in this and cat!' },
      newSound: { sym: 'th, c', plain: 'th, c' },
      coach: 'Joined th is one buzzing sound, as in this: put your tongue between your teeth. The first sound in cat is quick. The little word "the" is said "thuh".',
      sounds: [
        S('th', 'hold', true, 'New sound! Two joined letters, one buzzing sound, as in this and that.'),
        S('c', 'quick', true, 'New sound! Quick and short, as in cat.'),
        S('the', 'word', true, 'A new word! We say it "thuh", as in: the cat.', 'the. As in: the cat.'),
        S('i', 'hold', false, 'Review: as in itch.')
      ],
      words: [
        W('cat', 'c!|a~|t!', '🐱'),
        W('this', 'th~|i~|s~', '👇'),
        W('that', 'th~|a~|t!', '👉'),
        W('cats', 'c!|a~|t!|s~', '🐱')
      ],
      story: {
        title: '[th]e cat',
        scene: { bg: 'indoor', items: [['🐱', 200, 160, 64], ['🐀', 420, 166, 54], ['🪑', 430, 120, 40]] },
        lines4: ['[th]e cat sat.', '[th]e rat sat.'],
        lines6: ['[th]e cat sat.', '[th]e rat sat.', '[th]at cat did sit!', '[th]at rat did sit!'],
        ask4: { q: 'Who sat?', choices: [['🐱', 'the cat'], ['🐶', 'the dog'], ['🦆', 'the duck']], answer: 0 },
        ask6: { q: 'Who sat with the cat?', choices: [['🐀', 'the rat'], ['🐶', 'the dog'], ['🐟', 'the fish']], answer: 0 }
      },
      checks: [
        { target: 'cat', emoji: '🐱', choices: ['cat', 'sat', 'rat'], hint: 'Cat starts with a quick sound.' },
        { target: 'this', emoji: '👇', choices: ['[th]is', '[th]at', 'sit'], hint: 'This has the first sound in itch in the middle.' },
        { target: 'that', emoji: '👉', choices: ['[th]at', 'cat', '[th]is'], hint: 'That has the first sound in ant in the middle.' }
      ],
      tryEmoji: '🐱',
      try4: 'Point at things and say "this" and "that" with a grown-up. Can you feel your tongue buzz on th?',
      try6: 'Write cat, this and that. Draw a cat next to the word cat, and read all three fast.'
    },
    {
      id: 'f6', num: 6, track: 'first', lessons: [21, 24],
      name: 'Step 6: o and n', short: 'Step 6',
      sayName: 'Step 6: the first sounds in octopus and net',
      badge: 'as in octopus and net',
      teaches: 'o (as in octopus) and n (as in net); the word a (said "uh"); ck words with a small silent k: soc(k)',
      adds: ['o', 'n'], tricky: ['a'],
      emoji: '🧦', colour: '#14b8a6',
      sticker: { emoji: '🧦', name: 'Sock Reader', say: 'You finished Step 6: the first sounds in octopus and net!' },
      newSound: { sym: 'o, n', plain: 'o, n' },
      coach: 'Hold the sound in octopus and the sound in net. In a story, the little word "a" is said "uh", as in "a cat". In sock, the small grey k is silent.',
      sounds: [
        S('o', 'hold', true, 'New sound! As in octopus and otter. Hold it.'),
        S('n', 'hold', true, 'New sound! Hum it through your nose, as in net.'),
        S('a', 'word', true, 'A new word! In a story we say it "uh", as in: a cat.', 'uh. As in: a cat.'),
        S('c', 'quick', false, 'Review: quick, as in cat.')
      ],
      words: [
        W('can', 'c!|a~|n~', '🥫'),
        W('sock', 's~|o~|c!|k.', '🧦'),
        W('rock', 'r~|o~|c!|k.', '🪨'),
        W('man', 'm~|a~|n~', '👨'),
        W('dot', 'd!|o~|t!', '🔵')
      ],
      story: {
        title: 'a soc(k) on a cat',
        scene: { bg: 'park', items: [['🪨', 300, 178, 80], ['🐱', 300, 128, 60], ['🧦', 318, 84, 34]] },
        lines4: ['a cat sat on a roc(k).', 'a soc(k) sat on [th]e cat!', '[th]e cat ran.'],
        lines6: ['a cat sat on a roc(k).', 'a man ran at [th]e roc(k).', 'a soc(k) sat on [th]e cat!', '[th]e cat did not sē(e).', '[th]e cat ran and ran.'],
        ask4: { q: 'What sat on the cat?', choices: [['🧦', 'a sock'], ['🎩', 'a hat'], ['🐀', 'a rat']], answer: 0 },
        ask6: { q: 'Where did the cat sit?', choices: [['🪨', 'on a rock'], ['🛏️', 'on a bed'], ['🌳', 'in a tree']], answer: 0 }
      },
      checks: [
        { target: 'sock', emoji: '🧦', choices: ['soc(k)', 'roc(k)', 'sat'], hint: 'Sock starts like sun.' },
        { target: 'man', emoji: '👨', choices: ['man', 'can', 'mat'], hint: 'Man starts like map and ends like net.' },
        { target: 'not', emoji: '🚫', choices: ['not', 'dot', 'nod'], hint: 'Not starts like net and ends like top.' }
      ],
      tryEmoji: '🧦',
      try4: 'Put a sock on your hand and make a sock puppet with a grown-up. Make it say: a sock on a rock!',
      try6: 'Write sock and rock. Make the k small and grey, like in the app. Read them to a grown-up.'
    },
    {
      id: 'f7', num: 7, track: 'first', lessons: [25, 28],
      name: 'Step 7: f and u', short: 'Step 7',
      sayName: 'Step 7: the first sounds in fan and up',
      badge: 'as in fan and up',
      teaches: 'f (as in fan) and u (as in up)',
      adds: ['f', 'u'], tricky: [],
      emoji: '🦆', colour: '#eab308',
      sticker: { emoji: '🦆', name: 'Duck Reader', say: 'You finished Step 7: the first sounds in fan and up!' },
      newSound: { sym: 'f, u', plain: 'f, u' },
      coach: 'Both new sounds can be held: fff with top teeth on your lip, and uuu as in up. Your child says each sound as the ball reaches it.',
      sounds: [
        S('f', 'hold', true, 'New sound! Top teeth on your lip, and blow, as in fan.'),
        S('u', 'hold', true, 'New sound! As in up and umbrella. Hold it.'),
        S('o', 'hold', false, 'Review: as in octopus.'),
        S('n', 'hold', false, 'Review: as in net.')
      ],
      words: [
        W('sun', 's~|u~|n~', '☀️'),
        W('fan', 'f~|a~|n~', '🪭'),
        W('duck', 'd!|u~|c!|k.', '🦆'),
        W('mud', 'm~|u~|d!', '🟤'),
        W('nut', 'n~|u~|t!', '🥜')
      ],
      story: {
        title: '[th]e duc(k) in [th]e mud',
        scene: { bg: 'lake', items: [['🦆', 320, 170, 64], ['🟤', 250, 196, 30], ['🟤', 390, 196, 30]] },
        lines4: ['a duc(k) sat in [th]e sun.', '[th]e duc(k) ran in [th]e mud.', 'fun, fun, fun!'],
        lines6: ['a duc(k) sat in [th]e sun.', 'it ran in [th]e mud.', 'mud on its fē(e)t!', 'fun, fun, fun!'],
        ask4: { q: 'Where did the duck run?', choices: [['🟤', 'in the mud'], ['🌊', 'in the sea'], ['🌳', 'up a tree']], answer: 0 },
        ask6: { q: 'Where was the mud?', choices: [['🦶', 'on its feet'], ['🎩', 'on its hat'], ['🪨', 'on a rock']], answer: 0 }
      },
      checks: [
        { target: 'duck', emoji: '🦆', choices: ['duc(k)', 'soc(k)', 'dot'], hint: 'Duck starts like dog.' },
        { target: 'fan', emoji: '🪭', choices: ['fan', 'can', 'fun'], hint: 'Fan has the first sound in ant in the middle.' },
        { target: 'sun', emoji: '☀️', choices: ['sun', 'fun', 'sit'], hint: 'Sun starts like sock.' }
      ],
      tryEmoji: '🦆',
      try4: 'Waddle like a duck! Then make a paper fan with a grown-up and fan your face: fff!',
      try6: 'Write sun, fun and run in a list. They rhyme! Can you add one more word that rhymes?'
    },
    {
      id: 'f8', num: 8, track: 'first', lessons: [29, 32],
      name: 'Step 8: l and w', short: 'Step 8',
      sayName: 'Step 8: the first sounds in leg and wet',
      badge: 'as in leg and wet',
      teaches: 'l (as in leg) and w (as in wet); reading a word silently first, then saying it; double letters (wil(l), fill)',
      adds: ['l', 'w'], tricky: [],
      emoji: '🏊', colour: '#2563eb',
      sticker: { emoji: '🏊', name: 'Swim Reader', say: 'You finished Step 8: the first sounds in leg and wet!' },
      newSound: { sym: 'l, w', plain: 'l, w' },
      coach: 'Try reading the story in a whisper first, then out loud. Two letters the same (ll in fill) make one sound.',
      sounds: [
        S('l', 'hold', true, 'New sound! Tongue up behind your teeth, as in leg. Hold it.'),
        S('w', 'hold', true, 'New sound! Round lips, as in wet.'),
        S('f', 'hold', false, 'Review: as in fan.'),
        S('u', 'hold', false, 'Review: as in up.')
      ],
      words: [
        W('swim', 's~|w~|i~|m~', '🏊'),
        W('win', 'w~|i~|n~', '🏆'),
        W('lick', 'l~|i~|c!|k.', '👅'),
        W('fill', 'f~|i~|ll~', '🫗'),
        W('wind', 'w~|i~|n~|d!', '🌬️')
      ],
      story: {
        title: 'sam and lil swim',
        scene: { bg: 'sea', items: [['🏊', 220, 150, 56], ['🏊', 380, 156, 56], ['☀️', 520, 50, 48]] },
        lines4: ['sam can swim.', 'sam will swim in [th]e sē(a).', 'sam swam fast!'],
        lines6: ['sam and lil can swim.', 'sam and lil swim in [th]e sē(a).', 'sam swam fast.', 'lil swam fast.', 'sam and lil did it!'],
        ask4: { q: 'Where will Sam swim?', choices: [['🌊', 'in the sea'], ['🛁', 'in the tub'], ['🟤', 'in the mud']], answer: 0 },
        ask6: { q: 'Who can swim?', choices: [['🏊', 'Sam and Lil'], ['🐱', 'a cat'], ['🐀', 'a rat']], answer: 0 }
      },
      checks: [
        { target: 'swim', emoji: '🏊', choices: ['swim', 'win', 'swam'], hint: 'Swim has the first sound in itch.' },
        { target: 'win', emoji: '🏆', choices: ['win', 'wind', 'fin'], hint: 'Win starts like wet and ends like net.' },
        { target: 'lick', emoji: '👅', choices: ['lic(k)', 'roc(k)', 'lit'], hint: 'Lick starts like leg.' }
      ],
      tryEmoji: '🏊',
      try4: 'Pretend to swim across the room with a grown-up. Say swim slowly, sss www iii mmm, then fast!',
      try6: 'Write sam can swim on paper and draw it. Read it in a whisper, then out loud.'
    },
    {
      id: 'f9', num: 9, track: 'first', lessons: [33, 35],
      name: 'Step 9: g and sh', short: 'Step 9',
      sayName: 'Step 9: the first sound in gum, and shh',
      badge: 'as in gum and ship',
      teaches: 'g (a quick sound, as in gum) and sh (joined letters, one sound, as in ship); the word I',
      adds: ['g', 'sh'], tricky: ['I'],
      emoji: '🐟', colour: '#06b6d4',
      sticker: { emoji: '🐟', name: 'Fish Reader', say: 'You finished Step 9! The first sound in gum, and shh. You are ready for Reading Path!' },
      newSound: { sym: 'g, sh', plain: 'g, sh' },
      coach: 'The first sound in gum is quick. Joined sh is one long quiet sound: shh. The word I is a capital letter all by itself, and says its name. After this step your child is ready for the Reading Path track.',
      sounds: [
        S('g', 'quick', true, 'New sound! Quick, from the back of your mouth, as in gum.'),
        S('sh', 'hold', true, 'New sound! Two joined letters, one quiet sound: shh, as in ship.'),
        S('I', 'word', true, 'A new word! It says its name, as in: I can swim.', 'I. As in: I can swim.'),
        S('l', 'hold', false, 'Review: as in leg.'),
        S('w', 'hold', false, 'Review: as in wet.')
      ],
      words: [
        W('dog', 'd!|o~|g!', '🐶'),
        W('fish', 'f~|i~|sh~', '🐟'),
        W('mug', 'm~|u~|g!', '☕'),
        W('flag', 'f~|l~|a~|g!', '🚩'),
        W('dish', 'd!|i~|sh~', '🥣')
      ],
      story: {
        title: 'I got a fi[sh]',
        scene: { bg: 'indoor', items: [['🥣', 300, 170, 70], ['🐟', 300, 124, 44], ['🐶', 470, 170, 62], ['🧒', 140, 170, 62]] },
        lines4: ['I got a fi[sh].', '[th]e fi[sh] can swim in a di[sh].', 'swi[sh], swi[sh]!'],
        lines6: ['I got a fi[sh].', '[th]e fi[sh] can swim in a di[sh].', 'swi[sh], swi[sh]!', 'a dog sat at [th]e di[sh].', '[th]e dog can not swim. [th]e fi[sh] can!'],
        ask4: { q: 'Where can the fish swim?', choices: [['🥣', 'in a dish'], ['🌊', 'in the sea'], ['🛁', 'in a tub']], answer: 0 },
        ask6: { q: 'Who can not swim?', choices: [['🐶', 'the dog'], ['🐟', 'the fish'], ['🦆', 'the duck']], answer: 0 }
      },
      checks: [
        { target: 'fish', emoji: '🐟', choices: ['fi[sh]', 'di[sh]', 'fig'], hint: 'Fish starts like fan.' },
        { target: 'dog', emoji: '🐶', choices: ['dog', 'dig', 'log'], hint: 'Dog has the first sound in octopus in the middle.' },
        { target: 'dish', emoji: '🥣', choices: ['di[sh]', 'fi[sh]', 'dig'], hint: 'Dish starts like dog and ends with shh.' }
      ],
      tryEmoji: '🐟',
      try4: 'Put a finger on your lips and say shh like a quiet fish. Then swim your hand like a fish: swish, swish!',
      try6: 'Write I got a fish. Draw your fish. Then read it to a grown-up the fast way.'
    }
  ];

  // ============================================================ READING PATH (p1 to p18)
  const PATH = [
    {
      id: 'p1', num: 1, track: 'path', lessons: [36, 38],
      name: 'Level 1: ā', short: 'Level 1',
      sayName: 'Level 1: the middle sound in cake',
      badge: 'as in rain, snail, game',
      teaches: 'ā, long a (its name): rā(i)n, gām(e); the funny word said',
      adds: ['ā'], tricky: ['said'],
      emoji: '🐌', colour: '#16a34a',
      sticker: { emoji: '🐌', name: 'Snail Reader', say: 'You finished Level 1: the middle sound in cake!' },
      newSound: { sym: 'ā', plain: 'a' },
      coach: 'The line on top means a says its name, as in rain. The small grey letter after it is silent. "said" is a funny word: tell your child the word, do not sound it out.',
      sounds: [
        S('ā', 'hold', true, 'New sound! The line on top means this letter says its name, as in rain and game.'),
        F('said', true),
        S('a', 'hold', false, 'Compare: with no line, it says the first sound in ant.'),
        S('ē', 'hold', false, 'Review: the line on top means it says its name, as in eat.')
      ],
      words: [
        W('rain', 'r~|ā~|i.|n~', '🌧️'),
        W('snail', 's~|n~|ā~|i.|l~', '🐌'),
        W('game', 'g!|ā~|m~|e.', '🎲'),
        W('sail', 's~|ā~|i.|l~', '⛵'),
        W('name', 'n~|ā~|m~|e.', '📛')
      ],
      story: {
        title: '[th]e snā(i)l in [th]e rā(i)n',
        scene: { bg: 'rain', items: [['🐌', 220, 170, 56], ['🍃', 400, 182, 70], ['🐌', 400, 160, 40]] },
        lines4: ['a snā(i)l sat on a gāt(e).', 'rā(i)n cām(e).', '[th]e snā(i)l said, "I can sā(i)l!"'],
        lines6: ['a snā(i)l sat on a gāt(e).', 'rā(i)n cām(e) and cām(e).', '[th]e snā(i)l said, "I will not wā(i)t."', 'it got on a lē(a)f.', '[th]e snā(i)l said, "I can sā(i)l!"'],
        ask4: { q: '[th]e snā(i)l said, "I can ..."', choices: [['⛵', 'sā(i)l'], ['🏊', 'swim'], ['🏃', 'run']], answer: 0 },
        ask6: { q: '[th]e snā(i)l got on a ...', choices: [['🍃', 'lē(a)f'], ['🪨', 'roc(k)'], ['🐱', 'cat']], answer: 0 }
      },
      checks: [
        { target: 'rain', emoji: '🌧️', choices: ['rā(i)n', 'ran', 'man'], hint: 'Rain has the middle sound in cake.' },
        { target: 'game', emoji: '🎲', choices: ['gām(e)', 'gāt(e)', 'nām(e)'], hint: 'Game starts like gum.' },
        { target: 'said', emoji: '🗣️', choices: ['said', 'sad', 'sat'], hint: 'Said is the funny word with a star.' }
      ],
      tryEmoji: '🌧️',
      try4: 'Look out of the window with a grown-up. Is there rain? Say rain slowly, then fast!',
      try6: 'Write 3 words with the long a sound: rain, game and name. Write your own name too!'
    },
    {
      id: 'p2', num: 2, track: 'path', lessons: [39, 40],
      name: 'Level 2: h', short: 'Level 2',
      sayName: 'Level 2: the first sound in hat',
      badge: 'as in hat, hill, hug',
      teaches: 'h (a quick, whispered sound, as in hat); quotation marks show what someone says; the funny word was',
      adds: ['h'], tricky: ['was'],
      emoji: '🎩', colour: '#7c3aed',
      sticker: { emoji: '🎩', name: 'Hat Reader', say: 'You finished Level 2: the first sound in hat!' },
      newSound: { sym: 'h', plain: 'h' },
      coach: 'The first sound in hat is a quick puff of breath, like fogging a window. Quotation marks (" ") hold the words someone says: ask your child who is talking. "was" is a funny word.',
      sounds: [
        S('h', 'quick', true, 'New sound! A quick puff of breath, as in hat.'),
        F('was', true),
        S('ā', 'hold', false, 'Review from Level 1: as in rain.'),
        S('sh', 'hold', false, 'Review: shh, as in ship.')
      ],
      words: [
        W('hat', 'h!|a~|t!', '🎩'),
        W('hug', 'h!|u~|g!', '🤗'),
        W('hill', 'h!|i~|ll~', '⛰️'),
        W('hot', 'h!|o~|t!', '🔥'),
        W('hid', 'h!|i~|d!', '🙈')
      ],
      story: {
        title: '[th]e hat on [th]e hill',
        scene: { bg: 'hill', items: [['🎩', 360, 96, 58], ['🐱', 360, 74, 34], ['🌬️', 160, 70, 54]] },
        lines4: ['a hat was on a hill.', 'a cat hid in [th]e hat.', '"I am a hat cat!" said [th]e cat.'],
        lines6: ['a hat was on a hill.', 'a cat hid in [th]e hat.', '[th]e wind cām(e) and got [th]e hat.', '[th]e hat and [th]e cat sā(i)l in [th]e wind!', '"I am a hat cat!" said [th]e cat.'],
        ask4: { q: 'a cat hid in [th]e ...', choices: [['🎩', 'hat'], ['🧦', 'soc(k)'], ['🪨', 'roc(k)']], answer: 0 },
        ask6: { q: '[th]e ... cām(e) and got [th]e hat.', choices: [['🌬️', 'wind'], ['🌧️', 'rā(i)n'], ['🐶', 'dog']], answer: 0 }
      },
      checks: [
        { target: 'hat', emoji: '🎩', choices: ['hat', 'cat', 'hot'], hint: 'Hat has the first sound in ant in the middle.' },
        { target: 'hill', emoji: '⛰️', choices: ['hill', 'fill', 'hid'], hint: 'Hill starts like hat and ends like leg.' },
        { target: 'was', emoji: '⭐', choices: ['was', 'wā(i)t', 'has'], hint: 'Was is the funny word with a star.' }
      ],
      tryEmoji: '🤗',
      try4: 'Give a grown-up a big hug! Then hold a hand in front of your mouth and say hat. Can you feel the puff?',
      try6: 'Write hat, hill and hug. Then write a line someone says, with quotation marks, like "I am hot!"'
    },
    {
      id: 'p3', num: 3, track: 'path', lessons: [41, 42],
      name: 'Level 3: k', short: 'Level 3',
      sayName: 'Level 3: the first sound in kit',
      badge: 'as in cake, kid, milk',
      teaches: 'k (a quick sound, the same sound as c): kid, cāk(e)',
      adds: ['k'], tricky: [],
      emoji: '🎂', colour: '#db2777',
      sticker: { emoji: '🎂', name: 'Cake Reader', say: 'You finished Level 3: the first sound in kit!' },
      newSound: { sym: 'k', plain: 'k' },
      coach: 'k says the same quick sound as c in cat. Keep it short, with no "uh".',
      sounds: [
        S('k', 'quick', true, 'New sound! Quick, the same sound as in cat, as in kit.'),
        S('c', 'quick', false, 'Compare: this letter makes the same sound, as in cat.'),
        S('ā', 'hold', false, 'Review: as in cake.'),
        S('h', 'quick', false, 'Review from Level 2: as in hat.')
      ],
      words: [
        W('cake', 'c!|ā~|k!|e.', '🎂'),
        W('kid', 'k!|i~|d!', '🧒'),
        W('lake', 'l~|ā~|k!|e.', '🏞️'),
        W('milk', 'm~|i~|l~|k!', '🥛'),
        W('skate', 's~|k!|ā~|t!|e.', '⛸️')
      ],
      story: {
        title: 'a cāk(e) at [th]e lāk(e)',
        scene: { bg: 'lake', items: [['🧒', 160, 160, 60], ['🎂', 250, 176, 44], ['🦆', 420, 168, 56]] },
        lines4: ['a kid had a cāk(e).', '[th]e kid sat at [th]e lāk(e).', 'a duc(k) āt(e) [th]e cāk(e)!'],
        lines6: ['a kid had a cāk(e) and milk.', '[th]e kid sat at [th]e lāk(e).', 'a duc(k) cām(e) on [th]e lāk(e).', '"cāk(e)! cāk(e)!" said [th]e duc(k).', '[th]e duc(k) āt(e) [th]e cāk(e) and ran!'],
        ask4: { q: 'a duc(k) āt(e) [th]e ...', choices: [['🎂', 'cāk(e)'], ['🥛', 'milk'], ['🐟', 'fi[sh]']], answer: 0 },
        ask6: { q: '[th]e kid sat at [th]e ...', choices: [['🏞️', 'lāk(e)'], ['⛰️', 'hill'], ['🪨', 'roc(k)']], answer: 0 }
      },
      checks: [
        { target: 'cake', emoji: '🎂', choices: ['cāk(e)', 'lāk(e)', 'cat'], hint: 'Cake starts like cat.' },
        { target: 'kid', emoji: '🧒', choices: ['kid', 'hid', 'kit'], hint: 'Kid ends like dog.' },
        { target: 'milk', emoji: '🥛', choices: ['milk', 'mill', 'silk'], hint: 'Milk starts like map and ends like kit.' }
      ],
      tryEmoji: '🎂',
      try4: 'Pretend to bake a cake with a grown-up. Stir, stir, stir! Say cake slowly, then fast.',
      try6: 'Draw a lake with a duck on it. Write lake and duck under your picture.'
    },
    {
      id: 'p4', num: 4, track: 'path', lessons: [43, 44],
      name: 'Level 4: ō', short: 'Level 4',
      sayName: 'Level 4: the oh sound, as in goat',
      badge: 'as in goat, home, cold',
      teaches: 'ō, long o (its name): gō(a)t, hōm(e), cōld, sō',
      adds: ['ō'], tricky: [],
      emoji: '🐐', colour: '#0284c7',
      sticker: { emoji: '🐐', name: 'Goat Reader', say: 'You finished Level 4: the oh sound, as in goat!' },
      newSound: { sym: 'ō', plain: 'o' },
      coach: 'The line on top means o says its name: oh. Plain o still says the first sound in octopus. Small grey letters make no sound.',
      sounds: [
        S('ō', 'hold', true, 'New sound! The line on top means this letter says its name, as in goat and home.'),
        S('o', 'hold', false, 'Compare: with no line, it says the first sound in octopus.'),
        S('k', 'quick', false, 'Review from Level 3: as in kit.'),
        S('ā', 'hold', false, 'Review: as in rain.')
      ],
      words: [
        W('goat', 'g!|ō~|a.|t!', '🐐'),
        W('home', 'h!|ō~|m~|e.', '🏠'),
        W('coat', 'c!|ō~|a.|t!', '🧥'),
        W('road', 'r~|ō~|a.|d!', '🛣️'),
        W('stone', 's~|t!|ō~|n~|e.', '🪨')
      ],
      story: {
        title: '[th]e gō(a)t in a cō(a)t',
        scene: { bg: 'snow', items: [['🐐', 260, 160, 66], ['🧥', 262, 150, 30], ['🪨', 120, 186, 40], ['🏠', 500, 150, 70]] },
        lines4: ['a gō(a)t had a cō(a)t.', '[th]e gō(a)t was cōld.', '[th]e gō(a)t ran hōm(e).'],
        lines6: ['a gō(a)t had a cō(a)t.', 'it was cōld on [th]e rō(a)d.', '[th]e gō(a)t sat on a stōn(e).', '"I am cōld!" said [th]e gō(a)t.', 'sō [th]e gō(a)t ran hōm(e) in its cō(a)t.'],
        ask4: { q: '[th]e gō(a)t ran ...', choices: [['🏠', 'hōm(e)'], ['🌊', 'in [th]e sē(a)'], ['🌧️', 'in [th]e rā(i)n']], answer: 0 },
        ask6: { q: '[th]e gō(a)t sat on a ...', choices: [['🪨', 'stōn(e)'], ['🪵', 'log'], ['🐶', 'dog']], answer: 0 }
      },
      checks: [
        { target: 'goat', emoji: '🐐', choices: ['gō(a)t', 'got', 'cō(a)t'], hint: 'Goat has the oh sound in the middle.' },
        { target: 'home', emoji: '🏠', choices: ['hōm(e)', 'hot', 'hill'], hint: 'Home ends like map.' },
        { target: 'road', emoji: '🛣️', choices: ['rō(a)d', 'rod', 'rā(i)n'], hint: 'Road has the oh sound, like goat.' }
      ],
      tryEmoji: '🧥',
      try4: 'Put on your coat with a grown-up and say oh! like a surprised goat. Then take it off again!',
      try6: 'Write goat and got. Read them to a grown-up. How does the line on top change the word?'
    },
    {
      id: 'p5', num: 5, track: 'path', lessons: [45, 47],
      name: 'Level 5: v', short: 'Level 5',
      sayName: 'Level 5: the first sound in van',
      badge: 'as in van, wave, gave',
      teaches: 'v (as in van); words that end with a silent e after v: hav(e), gāv(e); the funny word of',
      adds: ['v'], tricky: ['of'],
      emoji: '🚐', colour: '#9333ea',
      sticker: { emoji: '🚐', name: 'Van Reader', say: 'You finished Level 5: the first sound in van!' },
      newSound: { sym: 'v', plain: 'v' },
      coach: 'v can be held: top teeth on the lip, with a buzz. Compare it with f, which has no buzz. "of" is a funny word: it sounds like "uv".',
      sounds: [
        S('v', 'hold', true, 'New sound! Top teeth on your lip, with a buzz, as in van.'),
        F('of', true),
        S('f', 'hold', false, 'Compare: the same lips, but no buzz, as in fan.'),
        S('ō', 'hold', false, 'Review from Level 4: as in goat.')
      ],
      words: [
        W('van', 'v~|a~|n~', '🚐'),
        W('wave', 'w~|ā~|v~|e.', '👋'),
        W('cave', 'c!|ā~|v~|e.', '🕳️'),
        W('gave', 'g!|ā~|v~|e.', '🎁'),
        W('stove', 's~|t!|ō~|v~|e.', '🍳')
      ],
      story: {
        title: '[th]e van of hats',
        scene: { bg: 'town', items: [['🚐', 300, 170, 90], ['🎩', 230, 110, 34], ['🎩', 300, 100, 34], ['🎩', 370, 110, 34], ['👨', 440, 170, 56]] },
        lines4: ['a man had a van.', '[th]e van had a lot of hats.', '[th]e man gāv(e) mē a hat!'],
        lines6: ['a man had a van.', '[th]e van had a lot of hats.', '[th]e man said, "I hav(e) hats! I hav(e) a lot of hats!"', '[th]e man gāv(e) mē a hat.', 'I wāv(e) at [th]e man in [th]e van.'],
        ask4: { q: '[th]e van had a lot of ...', choices: [['🎩', 'hats'], ['🐱', 'cats'], ['🧦', 'soc(k)s']], answer: 0 },
        ask6: { q: '[th]e man gāv(e) mē a ...', choices: [['🎩', 'hat'], ['🎂', 'cāk(e)'], ['🧦', 'soc(k)']], answer: 0 }
      },
      checks: [
        { target: 'van', emoji: '🚐', choices: ['van', 'fan', 'man'], hint: 'Van starts with a buzz, like the start of vet.' },
        { target: 'wave', emoji: '👋', choices: ['wāv(e)', 'cāv(e)', 'wā(i)t'], hint: 'Wave starts like wet.' },
        { target: 'of', emoji: '⭐', choices: ['of', 'on', 'off'], hint: 'Of is the funny word with a star.' }
      ],
      tryEmoji: '👋',
      try4: 'Wave to a grown-up! Then say van with your top teeth on your lip. Can you feel the buzz?',
      try6: 'Write van, wave and gave. Circle the silent letter in each word that has one.'
    },
    {
      id: 'p6', num: 6, track: 'path', lessons: [48, 48],
      name: 'Level 6: p', short: 'Level 6',
      sayName: 'Level 6: the first sound in pig',
      badge: 'as in pig, map, rope',
      teaches: 'p (a quick sound, as in pig); the funny word to',
      adds: ['p'], tricky: ['to'],
      emoji: '🐷', colour: '#ec4899',
      sticker: { emoji: '🐷', name: 'Pig Reader', say: 'You finished Level 6: the first sound in pig!' },
      newSound: { sym: 'p', plain: 'p' },
      coach: 'The first sound in pig is a quick pop of the lips, with no "uh". "to" is a funny word: it rhymes with "zoo".',
      sounds: [
        S('p', 'quick', true, 'New sound! A quick pop of your lips, as in pig.'),
        F('to', true),
        S('v', 'hold', false, 'Review from Level 5: as in van.'),
        S('ō', 'hold', false, 'Review: as in goat.')
      ],
      words: [
        W('pig', 'p!|i~|g!', '🐷'),
        W('map', 'm~|a~|p!', '🗺️'),
        W('rope', 'r~|ō~|p!|e.', '🪢'),
        W('pail', 'p!|ā~|i.|l~', '🪣'),
        W('nap', 'n~|a~|p!', '😴')
      ],
      story: {
        title: '[th]e pig and [th]e pā(i)l',
        scene: { bg: 'farm', items: [['🐷', 280, 176, 64], ['🪣', 380, 180, 40], ['🟤', 270, 204, 40], ['🟤', 330, 206, 32]] },
        lines4: ['a pig had a pā(i)l.', '[th]e pig ran to [th]e pond.', 'splat! [th]e pig was in [th]e mud!'],
        lines6: ['a pig had a pā(i)l.', '[th]e pig ran to [th]e pond to fill [th]e pā(i)l.', '[th]e pig did a flip.', 'splat! [th]e pig was in [th]e mud!', '"I am a mud pig!" said [th]e pig.'],
        ask4: { q: '[th]e pig ran to [th]e ...', choices: [['🏞️', 'pond'], ['⛰️', 'hill'], ['🏠', 'hōm(e)']], answer: 0 },
        ask6: { q: '[th]e pig ran to fill [th]e ...', choices: [['🪣', 'pā(i)l'], ['🍲', 'pot'], ['☕', 'mug']], answer: 0 }
      },
      checks: [
        { target: 'pig', emoji: '🐷', choices: ['pig', 'dig', 'pin'], hint: 'Pig starts with a pop, and ends like gum.' },
        { target: 'rope', emoji: '🪢', choices: ['rōp(e)', 'rō(a)d', 'map'], hint: 'Rope ends with a pop, like the start of pig.' },
        { target: 'to', emoji: '⭐', choices: ['to', 'got', 'top'], hint: 'To is the funny word with a star.' }
      ],
      tryEmoji: '🐷',
      try4: 'Hold a tissue in front of your mouth and say pig. Watch it jump! Now say map. Did it jump at the end?',
      try6: 'Draw a map of your room. Write map on top, and write pig on a toy you see.'
    },
    {
      id: 'p7', num: 7, track: 'path', lessons: [49, 49],
      name: 'Level 7: ar', short: 'Level 7',
      sayName: 'Level 7: the are sound, as in car',
      badge: 'as in car, star, farm',
      teaches: 'ar (joined letters, one sound, the word "are"): c[ar], f[ar]m',
      adds: ['ar'], tricky: [],
      emoji: '🚗', colour: '#d97706',
      sticker: { emoji: '🚗', name: 'Car Reader', say: 'You finished Level 7: the are sound, as in car!' },
      newSound: { sym: 'ar', plain: 'ar' },
      coach: 'Joined a and r make one sound, the word "are", as in car. Do not split it into two sounds.',
      sounds: [
        S('ar', 'hold', true, 'New sound! Two joined letters say are, as in car and star.'),
        S('a', 'hold', false, 'Compare: plain a says the first sound in ant.'),
        S('p', 'quick', false, 'Review from Level 6: as in pig.'),
        S('r', 'hold', false, 'Review: as in red.')
      ],
      words: [
        W('car', 'c!|ar~', '🚗'),
        W('star', 's~|t!|ar~', '⭐'),
        W('farm', 'f~|ar~|m~', '🚜'),
        W('shark', 'sh~|ar~|k!', '🦈'),
        W('park', 'p!|ar~|k!', '🛝')
      ],
      story: {
        title: 'st[ar]s at [th]e f[ar]m',
        scene: { bg: 'night', items: [['🚗', 160, 180, 60], ['🏚️', 470, 168, 70], ['👨', 300, 180, 50], ['🧒', 352, 184, 42]] },
        lines4: ['dad and I gō to [th]e f[ar]m in [th]e c[ar].', 'at [th]e f[ar]m, it got d[ar]k.', 'I can sē(e) a st[ar]!'],
        lines6: ['dad and I gō to [th]e f[ar]m in [th]e c[ar].', 'at [th]e f[ar]m, it got d[ar]k.', 'I can sē(e) a st[ar]!', 'dad said, "[th]at st[ar] is f[ar], f[ar] from us."', 'I can sē(e) a lot of st[ar]s!'],
        ask4: { q: 'I can sē(e) a ...', choices: [['⭐', 'st[ar]'], ['🦈', '[sh][ar]k'], ['🚗', 'c[ar]']], answer: 0 },
        ask6: { q: 'dad and I gō to [th]e f[ar]m in [th]e ...', choices: [['🚗', 'c[ar]'], ['🚐', 'van'], ['🛒', 'c[ar]t']], answer: 0 }
      },
      checks: [
        { target: 'star', emoji: '⭐', choices: ['st[ar]', 'c[ar]', 'stōn(e)'], hint: 'Star starts like sun, then top, then are.' },
        { target: 'farm', emoji: '🚜', choices: ['f[ar]m', 'fan', 'p[ar]k'], hint: 'Farm starts like fan and ends like map.' },
        { target: 'shark', emoji: '🦈', choices: ['[sh][ar]k', '[sh]ip', 'p[ar]k'], hint: 'Shark starts with shh.' }
      ],
      tryEmoji: '⭐',
      try4: 'Tonight, look out of the window with a grown-up. Can you see a star? Say star slowly, then fast.',
      try6: 'Draw a farm with a car and a star. Label each one. Underline the joined ar.'
    },
    {
      id: 'p8', num: 8, track: 'path', lessons: [50, 51],
      name: 'Level 8: ch', short: 'Level 8',
      sayName: 'Level 8: the first sound in chick',
      badge: 'as in chick, chin, lunch',
      teaches: 'ch (joined letters, one quick sound): [ch]in, lun[ch]',
      adds: ['ch'], tricky: [],
      emoji: '🐥', colour: '#ea580c',
      sticker: { emoji: '🐥', name: 'Chick Reader', say: 'You finished Level 8: the first sound in chick!' },
      newSound: { sym: 'ch', plain: 'ch' },
      coach: 'Joined c and h make one quick sound, as in chin, with no "uh" after it. Compare it with the long, quiet shh.',
      sounds: [
        S('ch', 'quick', true, 'New sound! Two joined letters make one quick sound, as in chick and chin.'),
        S('sh', 'hold', false, 'Compare: shh is long and quiet. The sound in chick is quick.'),
        S('ar', 'hold', false, 'Review from Level 7: as in car.'),
        S('c', 'quick', false, 'Review: as in cat.')
      ],
      words: [
        W('chick', 'ch!|i~|c!|k.', '🐥'),
        W('chip', 'ch!|i~|p!', '🍟'),
        W('lunch', 'l~|u~|n~|ch!', '🥪'),
        W('peach', 'p!|ē~|a.|ch!', '🍑'),
        W('chin', 'ch!|i~|n~', '🧔')
      ],
      story: {
        title: '[th]e [ch]ic(k) and [th]e pē(a)[ch]',
        scene: { bg: 'farm', items: [['🍑', 300, 180, 70], ['🐥', 300, 118, 50]] },
        lines4: ['a [ch]ic(k) sat on a pē(a)[ch].', '"lun[ch]!" said [th]e [ch]ic(k).', '[ch]omp, [ch]omp!'],
        lines6: ['a [ch]ic(k) sat on a pē(a)[ch].', '"lun[ch]!" said [th]e [ch]ic(k).', '[ch]omp, [ch]omp, [ch]omp!', 'it āt(e) sō mu[ch] pē(a)[ch].', 'it got pē(a)[ch] on its [ch]in!'],
        ask4: { q: 'a [ch]ic(k) sat on a ...', choices: [['🍑', 'pē(a)[ch]'], ['🪨', 'roc(k)'], ['🎩', 'hat']], answer: 0 },
        ask6: { q: 'it got pē(a)[ch] on its ...', choices: [['🧔', '[ch]in'], ['🎩', 'hat'], ['🦶', 'fē(e)t']], answer: 0 }
      },
      checks: [
        { target: 'chin', emoji: '🧔', choices: ['[ch]in', '[sh]in', '[ch]ip'], hint: 'Chin ends like net.' },
        { target: 'lunch', emoji: '🥪', choices: ['lun[ch]', 'mu[ch]', 'luc(k)'], hint: 'Lunch starts like leg and ends like chick.' },
        { target: 'peach', emoji: '🍑', choices: ['pē(a)[ch]', 'pat', '[ch]ip'], hint: 'Peach starts like pig.' }
      ],
      tryEmoji: '🥪',
      try4: 'At lunch today, say chomp, chomp with a grown-up. Touch your chin and say chin!',
      try6: 'Write chin, chip and lunch. Underline the joined ch in each word.'
    },
    {
      id: 'p9', num: 9, track: 'path', lessons: [52, 53],
      name: 'Level 9: e', short: 'Level 9',
      sayName: 'Level 9: the first sound in egg',
      badge: 'as in egg, hen, ten',
      teaches: 'e with no line (short e, as in egg), told apart from ē (as in eat); the funny word girl',
      adds: ['e'], tricky: ['girl'],
      emoji: '🥚', colour: '#65a30d',
      sticker: { emoji: '🥚', name: 'Egg Reader', say: 'You finished Level 9: the first sound in egg!' },
      newSound: { sym: 'e', plain: 'e' },
      coach: 'e with no line says the first sound in egg. With a line on top (ē) it says its name, as in eat. Point to the line to tell them apart. "girl" is a funny word.',
      sounds: [
        S('e', 'hold', true, 'New sound! With no line, this letter says the first sound in egg.'),
        F('girl', true),
        S('ē', 'hold', false, 'Compare: with a line on top it says its name, as in eat.'),
        S('ch', 'quick', false, 'Review from Level 8: as in chick.')
      ],
      words: [
        W('hen', 'h!|e~|n~', '🐔'),
        W('egg', 'e~|gg!', '🥚'),
        W('nest', 'n~|e~|s~|t!', '🪺'),
        W('ten', 't!|e~|n~', '🔟'),
        W('red', 'r~|e~|d!', '🔴')
      ],
      story: {
        title: '[th]e hen and ten eggs',
        scene: { bg: 'farm', items: [['🪺', 300, 188, 70], ['🐔', 300, 140, 60], ['👧', 470, 172, 60]] },
        lines4: ['a hen sat on a nest.', '[th]e nest had ten eggs.', 'a girl said, "let mē sē(e)!"'],
        lines6: ['a red hen sat on a nest.', '[th]e nest had ten eggs in it.', 'a girl cām(e) to [th]e nest.', '"can I hav(e) an egg?" said [th]e girl.', '[th]e hen said, "nō! I must sit on [th]em!"'],
        ask4: { q: '[th]e nest had ten ...', choices: [['🥚', 'eggs'], ['🐥', '[ch]ic(k)s'], ['🎩', 'hats']], answer: 0 },
        ask6: { q: 'a ... cām(e) to [th]e nest.', choices: [['👧', 'girl'], ['🐶', 'dog'], ['🐱', 'cat']], answer: 0 }
      },
      checks: [
        { target: 'ten', emoji: '🔟', choices: ['ten', 'tin', 'hen'], hint: 'Ten has the first sound in egg in the middle.' },
        { target: 'nest', emoji: '🪺', choices: ['nest', 'net', 'rest'], hint: 'Nest starts like net and ends like sun, then top.' },
        { target: 'girl', emoji: '👧', choices: ['girl', 'grin', 'get'], hint: 'Girl is the funny word with a star.' }
      ],
      tryEmoji: '🥚',
      try4: 'With a grown-up, count to ten on your fingers. Then flap your arms like a hen!',
      try6: 'Write eat and egg. Put the line on top of the e in eat. Read both to a grown-up.'
    },
    {
      id: 'p10', num: 10, track: 'path', lessons: [54, 55],
      name: 'Level 10: b', short: 'Level 10',
      sayName: 'Level 10: the first sound in bat',
      badge: 'as in bus, bed, crab',
      teaches: 'b (a quick sound, as in bat); the funny word do (it rhymes with to)',
      adds: ['b'], tricky: ['do'],
      emoji: '🦀', colour: '#dc2626',
      sticker: { emoji: '🦀', name: 'Crab Reader', say: 'You finished Level 10: the first sound in bat!' },
      newSound: { sym: 'b', plain: 'b' },
      coach: 'The first sound in bat is a quick pop with a voice in it, and no "uh". Compare it with the start of pig. "do" is a funny word: it rhymes with "to".',
      sounds: [
        S('b', 'quick', true, 'New sound! A quick pop with a voice, as in bat.'),
        F('do', true, 'A funny word! It rhymes with to. We just know it.'),
        S('p', 'quick', false, 'Compare: a pop with no voice, as in pig.'),
        S('e', 'hold', false, 'Review from Level 9: as in egg.')
      ],
      words: [
        W('bus', 'b!|u~|s~', '🚌'),
        W('bed', 'b!|e~|d!', '🛏️'),
        W('crab', 'c!|r~|a~|b!', '🦀'),
        W('bell', 'b!|e~|ll~', '🔔'),
        W('boat', 'b!|ō~|a.|t!', '⛵')
      ],
      story: {
        title: '[th]e crab on [th]e bō(a)t',
        scene: { bg: 'sea', items: [['⛵', 300, 150, 100], ['🦀', 360, 176, 34], ['🔔', 270, 92, 30], ['👨', 216, 148, 40]] },
        lines4: ['a crab got on a bō(a)t.', '[th]e bō(a)t had a bell.', '[th]e crab hit [th]e bell!'],
        lines6: ['a crab got on a big bō(a)t.', '[th]e bō(a)t had a bell on top.', '"do not hit [th]e bell," said a man.', 'but [th]e crab hit [th]e bell!', '[th]e man and [th]e crab had a big grin.'],
        ask4: { q: '[th]e bō(a)t had a ...', choices: [['🔔', 'bell'], ['🐔', 'hen'], ['🎂', 'cāk(e)']], answer: 0 },
        ask6: { q: '[th]e crab hit [th]e ...', choices: [['🔔', 'bell'], ['🚌', 'bus'], ['🥚', 'egg']], answer: 0 }
      },
      checks: [
        { target: 'bus', emoji: '🚌', choices: ['bus', 'bun', 'but'], hint: 'Bus ends like sun.' },
        { target: 'crab', emoji: '🦀', choices: ['crab', 'cab', 'grab'], hint: 'Crab starts like cat, then red.' },
        { target: 'do', emoji: '⭐', choices: ['do', 'dog', 'to'], hint: 'Do is the funny word with a star.' }
      ],
      tryEmoji: '🦀',
      try4: 'Walk sideways like a crab with a grown-up! Say crab slowly, then fast.',
      try6: 'Write bus, bed and bell. Then write pig and big. Read them fast: can you hear the b and the p?'
    },
    {
      id: 'p11', num: 11, track: 'path', lessons: [56, 57],
      name: 'Level 11: ing', short: 'Level 11',
      sayName: 'Level 11: the end of sing',
      badge: 'as in sing, king, swing',
      teaches: 'ing (joined letters, one ringing sound): s[ing], fi[sh][ing]',
      adds: ['ing'], tricky: [],
      emoji: '👑', colour: '#7c3aed',
      sticker: { emoji: '👑', name: 'King Reader', say: 'You finished Level 11: the end of sing!' },
      newSound: { sym: 'ing', plain: 'ing' },
      coach: 'Treat ing as one short ringing sound, held for about a second. Show how adding it turns fish into fishing.',
      sounds: [
        S('ing', 'hold', true, 'New sound! Three joined letters ring together, as in sing and king.'),
        S('i', 'hold', false, 'Compare: on its own, as in itch.'),
        S('b', 'quick', false, 'Review from Level 10: as in bat.'),
        S('g', 'quick', false, 'Review: as in gum.')
      ],
      words: [
        W('king', 'k!|ing~', '🤴'),
        W('ring', 'r~|ing~', '💍'),
        W('sing', 's~|ing~', '🎤'),
        W('swing', 's~|w~|ing~', '🛝'),
        W('fishing', 'f~|i~|sh~|ing~', '🎣')
      ],
      story: {
        title: '[th]e k[ing] and [th]e r[ing]',
        scene: { bg: 'lake', items: [['🤴', 200, 160, 64], ['💍', 340, 196, 28], ['🐸', 420, 186, 48]] },
        lines4: ['a k[ing] had a r[ing].', '[th]e k[ing] sat on a sw[ing].', '[th]e k[ing] is s[ing][ing]!'],
        lines6: ['a k[ing] had a big red r[ing].', '[th]e k[ing] was s[ing][ing] on a sw[ing].', 'his r[ing] fell in [th]e pond!', '"I can get it," said a frog.', '[th]e frog got [th]e r[ing]!'],
        ask4: { q: '[th]e k[ing] had a ...', choices: [['💍', 'r[ing]'], ['🎩', 'hat'], ['🔔', 'bell']], answer: 0 },
        ask6: { q: '[th]e ... got [th]e r[ing].', choices: [['🐸', 'frog'], ['🦆', 'duc(k)'], ['🐟', 'fi[sh]']], answer: 0 }
      },
      checks: [
        { target: 'king', emoji: '🤴', choices: ['k[ing]', 'kid', 'r[ing]'], hint: 'King starts like kit.' },
        { target: 'swing', emoji: '🛝', choices: ['sw[ing]', 's[ing]', 'swim'], hint: 'Swing starts like swim.' },
        { target: 'fishing', emoji: '🎣', choices: ['fi[sh][ing]', 'fi[sh]', 'f[ar]m'], hint: 'Fishing starts like fish and ends like sing.' }
      ],
      tryEmoji: '🎤',
      try4: 'Sing a song with a grown-up! Then hop and say: I am hopping!',
      try6: 'Write fish, then fishing. Write sing, then singing. Read all four to a grown-up.'
    },
    {
      id: 'p12', num: 12, track: 'path', lessons: [58, 59],
      name: 'Level 12: ī', short: 'Level 12',
      sayName: 'Level 12: the eye sound, as in kite',
      badge: 'as in kite, bike, five',
      teaches: 'ī, long i (its name): kīt(e), bīk(e), hī(gh)',
      adds: ['ī'], tricky: [],
      emoji: '🪁', colour: '#e11d48',
      sticker: { emoji: '🪁', name: 'Kite Flyer', say: 'You finished Level 12: the eye sound, as in kite!' },
      newSound: { sym: 'ī', plain: 'i' },
      coach: 'The line on top means i says its name: eye. Plain i still says the first sound in itch. Small grey letters are silent (the gh in high).',
      sounds: [
        S('ī', 'hold', true, 'New sound! The line on top means this letter says its name, as in kite.'),
        S('i', 'hold', false, 'Compare: with no line, it says the first sound in itch.'),
        S('ing', 'hold', false, 'Review from Level 11: as in sing.'),
        S('ā', 'hold', false, 'Review: as in rain.')
      ],
      words: [
        W('kite', 'k!|ī~|t!|e.', '🪁'),
        W('bike', 'b!|ī~|k!|e.', '🚲'),
        W('five', 'f~|ī~|v~|e.', '🖐️'),
        W('slide', 's~|l~|ī~|d!|e.', '🛝'),
        W('smile', 's~|m~|ī~|l~|e.', '😊')
      ],
      story: {
        title: '[th]e kīt(e)',
        scene: { bg: 'hill', items: [['🪁', 440, 60, 60], ['🧒', 220, 130, 56], ['🚲', 140, 150, 50]] },
        lines4: ['I rīd(e) a bīk(e) to [th]e p[ar]k.', 'I hav(e) a kīt(e) and a līn(e).', '[th]e wind lifts [th]e kīt(e) hī(gh)!'],
        lines6: ['I rīd(e) a bīk(e) to [th]e p[ar]k.', 'I hav(e) a red kīt(e) on a līn(e).', '[th]e wind lifts [th]e kīt(e) up, up, up!', 'it gō(e)s sō hī(gh)!', 'I smīl(e) a big smīl(e).'],
        ask4: { q: '[th]e wind lifts [th]e ...', choices: [['🪁', 'kīt(e)'], ['🚲', 'bīk(e)'], ['🎩', 'hat']], answer: 0 },
        ask6: { q: 'I rīd(e) a bīk(e) to [th]e ...', choices: [['🛝', 'p[ar]k'], ['🚜', 'f[ar]m'], ['🏞️', 'lāk(e)']], answer: 0 }
      },
      checks: [
        { target: 'kite', emoji: '🪁', choices: ['kīt(e)', 'kit', 'cāk(e)'], hint: 'Kite has the eye sound in the middle.' },
        { target: 'bike', emoji: '🚲', choices: ['bīk(e)', 'bāk(e)', 'big'], hint: 'Bike has the eye sound, like kite.' },
        { target: 'five', emoji: '🖐️', choices: ['fīv(e)', 'fin', 'fīn(e)'], hint: 'Five ends with a buzz, like the start of van.' }
      ],
      tryEmoji: '🪁',
      try4: 'Hold up five fingers with a grown-up and count them. Then smile a big smile!',
      try6: 'Write kit and kite. Draw a line on top of the i in kite. Read both to a grown-up.'
    },
    {
      id: 'p13', num: 13, track: 'path', lessons: [60, 61],
      name: 'Level 13: y', short: 'Level 13',
      sayName: 'Level 13: the first sound in yes',
      badge: 'as in yes, yak, yarn',
      teaches: 'y at the start of a word (as in yes); the funny words walk, talk and you',
      adds: ['y'], tricky: ['walk', 'talk', 'you'],
      emoji: '🧶', colour: '#c026d3',
      sticker: { emoji: '🧶', name: 'Yarn Reader', say: 'You finished Level 13: the first sound in yes!' },
      newSound: { sym: 'y', plain: 'y' },
      coach: 'y at the start of a word is quick, as in yes. Three funny words this level: walk and talk (they rhyme) and you. Tell your child each one; do not sound them out.',
      sounds: [
        S('y', 'quick', true, 'New sound! Quick, as in yes and yak.'),
        F('walk', true, 'A funny word! It rhymes with talk. We just know it.'),
        F('talk', true, 'A funny word! It rhymes with walk. We just know it.'),
        F('you', true),
        S('ī', 'hold', false, 'Review from Level 12: as in kite.')
      ],
      words: [
        W('yes', 'y!|e~|s~', '✅'),
        W('yum', 'y!|u~|m~', '😋'),
        W('yarn', 'y!|ar~|n~', '🧶'),
        W('yell', 'y!|e~|ll~', '📣'),
        W('yak', 'y!|a~|k!', '🐃')
      ],
      story: {
        title: 'a cat and a yak',
        scene: { bg: 'park', items: [['🐱', 220, 176, 56], ['🐃', 380, 170, 76], ['🧶', 300, 196, 34]] },
        lines4: ['a cat and a yak walk in [th]e y[ar]d.', '"do you līk(e) y[ar]n?" said [th]e cat.', '"yes! yum!" said [th]e yak.'],
        lines6: ['a cat and a yak walk in [th]e y[ar]d.', '[th]e cat and [th]e yak talk and talk.', '"do you līk(e) y[ar]n?" said [th]e cat.', '"yes," said [th]e yak. "y[ar]n is yum!"', '[th]e yak āt(e) [th]e y[ar]n!'],
        ask4: { q: 'a cat and a yak walk in [th]e ...', choices: [['🏡', 'y[ar]d'], ['🏞️', 'lāk(e)'], ['🚐', 'van']], answer: 0 },
        ask6: { q: '[th]e yak āt(e) [th]e ...', choices: [['🧶', 'y[ar]n'], ['🎂', 'cāk(e)'], ['🍑', 'pē(a)[ch]']], answer: 0 }
      },
      checks: [
        { target: 'yes', emoji: '✅', choices: ['yes', 'yell', 'mess'], hint: 'Yes ends like sun.' },
        { target: 'yarn', emoji: '🧶', choices: ['y[ar]n', 'y[ar]d', 'yum'], hint: 'Yarn ends like net.' },
        { target: 'you', emoji: '⭐', choices: ['you', 'yes', 'yum'], hint: 'You is the funny word with a star.' }
      ],
      tryEmoji: '🚶',
      try4: 'Go for a walk with a grown-up and talk about what you see. Can you find something yellow?',
      try6: 'Write yes, yum and yak. Then ask a grown-up a question and write their answer: yes or no.'
    },
    {
      id: 'p14', num: 14, track: 'path', lessons: [62, 64],
      name: 'Level 14: er', short: 'Level 14',
      sayName: 'Level 14: the last sound in her',
      badge: 'as in her, otter, river',
      teaches: 'er (joined letters, one sound): h[er], riv[er], ott[er]',
      adds: ['er'], tricky: [],
      emoji: '🦦', colour: '#059669',
      sticker: { emoji: '🦦', name: 'Otter Reader', say: 'You finished Level 14: the last sound in her!' },
      newSound: { sym: 'er', plain: 'er' },
      coach: 'Joined e and r make one sound, as in her. Teach it as one smooth sound, not two. Compare it with ar in car.',
      sounds: [
        S('er', 'hold', true, 'New sound! Two joined letters make one smooth sound, as in her and otter.'),
        S('ar', 'hold', false, 'Compare: this one says are, as in car.'),
        S('y', 'quick', false, 'Review from Level 13: as in yes.'),
        S('r', 'hold', false, 'Review: as in red.')
      ],
      words: [
        W('her', 'h!|er~', '👧'),
        W('otter', 'o~|tt!|er~', '🦦'),
        W('river', 'r~|i~|v~|er~', '🏞️'),
        W('hammer', 'h!|a~|mm~|er~', '🔨'),
        W('letter', 'l~|e~|tt!|er~', '✉️')
      ],
      story: {
        title: 'ott[er]s in [th]e riv[er]',
        scene: { bg: 'river', items: [['🦦', 220, 168, 56], ['🦦', 330, 176, 48], ['🪵', 460, 182, 60], ['🌿', 80, 120, 48]] },
        lines4: ['an ott[er] swims in [th]e riv[er].', 'h[er] sist[er] swims aft[er] h[er].', '[th]e ott[er]s flip and spin!'],
        lines6: ['an ott[er] swims in [th]e riv[er].', 'h[er] sist[er] swims aft[er] h[er].', '[th]e ott[er]s dīv(e) und[er] a log.', '[th]e ott[er]s flip and spin and pop up!', 'it is a fun summ[er] in [th]e riv[er].'],
        ask4: { q: '[th]e ott[er] swims in [th]e ...', choices: [['🏞️', 'riv[er]'], ['🛁', 'tub'], ['🥣', 'di[sh]']], answer: 0 },
        ask6: { q: '[th]e ott[er]s dīv(e) und[er] a ...', choices: [['🪵', 'log'], ['🪨', 'roc(k)'], ['⛵', 'bō(a)t']], answer: 0 }
      },
      checks: [
        { target: 'otter', emoji: '🦦', choices: ['ott[er]', 'hot', 'lett[er]'], hint: 'Otter starts with the first sound in octopus.' },
        { target: 'river', emoji: '🏞️', choices: ['riv[er]', 'rid', 'sist[er]'], hint: 'River starts like red.' },
        { target: 'hammer', emoji: '🔨', choices: ['hamm[er]', 'h[er]', 'ham'], hint: 'Hammer starts like hat and ends like her.' }
      ],
      tryEmoji: '🦦',
      try4: 'Swim and flip like an otter with a grown-up! Then say otter slowly, then fast.',
      try6: 'Write otter, river and letter. Draw a box around the joined er in each word.'
    },
    {
      id: 'p15', num: 15, track: 'path', lessons: [65, 66],
      name: 'Level 15: oo', short: 'Level 15',
      sayName: 'Level 15: the ooh sound, as in moon',
      badge: 'as in moon, spoon, boot',
      teaches: 'oo (joined letters, as in moon): m[oo]n, sp[oo]n',
      adds: ['oo'], tricky: [],
      emoji: '🌕', colour: '#4f46e5',
      sticker: { emoji: '🌕', name: 'Moon Reader', say: 'You finished Level 15: the ooh sound, as in moon!' },
      newSound: { sym: 'oo', plain: 'oo' },
      coach: 'Two joined o letters say ooh, as in moon. Keep the lips round and hold it while the ball slides along the arrow.',
      sounds: [
        S('oo', 'hold', true, 'New sound! Two joined letters say ooh, as in moon and spoon.'),
        S('ō', 'hold', false, 'Compare: one o with a line on top says oh, as in goat.'),
        S('er', 'hold', false, 'Review from Level 14: as in her.'),
        S('o', 'hold', false, 'Review: as in octopus.')
      ],
      words: [
        W('moon', 'm~|oo~|n~', '🌕'),
        W('spoon', 's~|p!|oo~|n~', '🥄'),
        W('boot', 'b!|oo~|t!', '🥾'),
        W('broom', 'b!|r~|oo~|m~', '🧹'),
        W('roof', 'r~|oo~|f~', '🏠')
      ],
      story: {
        title: 'off to [th]e m[oo]n',
        scene: { bg: 'night', items: [['🏠', 160, 176, 80], ['🧹', 330, 110, 52], ['🐱', 330, 92, 40], ['🥄', 360, 120, 26]] },
        lines4: ['a cat sat on [th]e r[oo]f.', 'it got on a br[oo]m.', 'off to [th]e m[oo]n!'],
        lines6: ['a cat sat on [th]e r[oo]f at nī(gh)t.', '[th]e m[oo]n was big.', '[th]e cat got on a br[oo]m wi[th] a sp[oo]n.', 'off to [th]e m[oo]n!', '[th]e cat had m[oo]n f[oo]d at n[oo]n!'],
        ask4: { q: '[th]e cat got on a ...', choices: [['🧹', 'br[oo]m'], ['🚲', 'bīk(e)'], ['🚌', 'bus']], answer: 0 },
        ask6: { q: '[th]e cat sat on [th]e ...', choices: [['🏠', 'r[oo]f'], ['🪵', 'log'], ['🛏️', 'bed']], answer: 0 }
      },
      checks: [
        { target: 'moon', emoji: '🌕', choices: ['m[oo]n', 'man', 's[oo]n'], hint: 'Moon starts like map.' },
        { target: 'spoon', emoji: '🥄', choices: ['sp[oo]n', 'stōn(e)', 'spin'], hint: 'Spoon has ooh in the middle, like moon.' },
        { target: 'boot', emoji: '🥾', choices: ['b[oo]t', 'bō(a)t', 'bat'], hint: 'Boot has ooh in the middle.' }
      ],
      tryEmoji: '🌕',
      try4: 'Tonight, look for the moon with a grown-up. Is it round, or a thin slice? Howl ooh like a friendly wolf!',
      try6: 'Write a rhyming list: moon, soon, noon, spoon. Read all four fast to a grown-up.'
    },
    {
      id: 'p16', num: 16, track: 'path', lessons: [67, 68],
      name: 'Level 16: j', short: 'Level 16',
      sayName: 'Level 16: the first sound in jam',
      badge: 'as in jam, jet, jump',
      teaches: 'j (a quick sound, as in jam); the funny words some and come',
      adds: ['j'], tricky: ['some', 'come'],
      emoji: '🍓', colour: '#be123c',
      sticker: { emoji: '🍓', name: 'Jam Reader', say: 'You finished Level 16: the first sound in jam!' },
      newSound: { sym: 'j', plain: 'j' },
      coach: 'The first sound in jam is quick, with no "uh". Two funny words: some and come. In both, the o says the first sound in up.',
      sounds: [
        S('j', 'quick', true, 'New sound! Quick, as in jam and jet.'),
        F('some', true, 'A funny word! It rhymes with come. We just know it.'),
        F('come', true, 'A funny word! It rhymes with some. We just know it.'),
        S('oo', 'hold', false, 'Review from Level 15: as in moon.')
      ],
      words: [
        W('jam', 'j!|a~|m~', '🍓'),
        W('jet', 'j!|e~|t!', '✈️'),
        W('jar', 'j!|ar~', '🫙'),
        W('jump', 'j!|u~|m~|p!', '🦘'),
        W('jug', 'j!|u~|g!', '🫗')
      ],
      story: {
        title: 'jam in a j[ar]',
        scene: { bg: 'indoor', items: [['🫙', 280, 160, 54], ['🍓', 330, 176, 36], ['👨', 440, 168, 60], ['🧒', 150, 170, 56]] },
        lines4: ['dad has a j[ar] of jam.', '"come and get some!" said dad.', 'I jump up and run!'],
        lines6: ['dad has a j[ar] of jam.', '"come and get some!" said dad.', 'I jump up and run to dad.', 'dad and I hav(e) jam on a bun.', 'yum! I get jam on mē!'],
        ask4: { q: 'dad has a j[ar] of ...', choices: [['🍓', 'jam'], ['🥛', 'milk'], ['🥜', 'nuts']], answer: 0 },
        ask6: { q: 'dad and I hav(e) jam on a ...', choices: [['🍞', 'bun'], ['🥣', 'di[sh]'], ['🎂', 'cāk(e)']], answer: 0 }
      },
      checks: [
        { target: 'jam', emoji: '🍓', choices: ['jam', 'ham', 'jet'], hint: 'Jam ends like map.' },
        { target: 'jump', emoji: '🦘', choices: ['jump', 'bump', 'jug'], hint: 'Jump starts like jet.' },
        { target: 'come', emoji: '⭐', choices: ['come', 'cot', 'some'], hint: 'Come starts like cat. It rhymes with some.' }
      ],
      tryEmoji: '🦘',
      try4: 'Jump like a kangaroo with a grown-up! Count your jumps. Then say jump slowly, then fast.',
      try6: 'Write jam, jet and jump. Then write come and some, and draw a star next to these two funny words.'
    },
    {
      id: 'p17', num: 17, track: 'path', lessons: [69, 70],
      name: 'Level 17: wh', short: 'Level 17',
      sayName: 'Level 17: the first sound in whale',
      badge: 'as in whale, wheel, when',
      teaches: 'wh (joined letters, as in whale): [wh]āl(e), [wh]en',
      adds: ['wh'], tricky: [],
      emoji: '🐋', colour: '#0891b2',
      sticker: { emoji: '🐋', name: 'Whale Reader', say: 'You finished Level 17: the first sound in whale!' },
      newSound: { sym: 'wh', plain: 'wh' },
      coach: 'Joined w and h say the first sound in whale. Most Canadian speakers say it just like w, so hold it like w.',
      sounds: [
        S('wh', 'hold', true, 'New sound! Two joined letters, as in whale and wheel.'),
        S('w', 'hold', false, 'Compare: it sounds the same as this one, as in wet.'),
        S('j', 'quick', false, 'Review from Level 16: as in jam.'),
        S('ī', 'hold', false, 'Review: as in kite.')
      ],
      words: [
        W('whale', 'wh~|ā~|l~|e.', '🐋'),
        W('wheel', 'wh~|ē~|e.|l~', '🛞'),
        W('white', 'wh~|ī~|t!|e.', '⚪'),
        W('when', 'wh~|e~|n~', '🕒'),
        W('whisper', 'wh~|i~|s~|p!|er~', '🤫')
      ],
      story: {
        title: '[th]e [wh]īt(e) [wh]āl(e)',
        scene: { bg: 'sea', items: [['🐳', 400, 160, 80], ['🚢', 150, 130, 70], ['👧', 170, 100, 30]] },
        lines4: ['a big [wh]āl(e) swims in [th]e sē(a).', 'it is [wh]īt(e).', '[wh]en it dīv(e)s, its tā(i)l flips up!'],
        lines6: ['a big [wh]āl(e) swims in [th]e sē(a).', 'it is a [wh]īt(e) [wh]āl(e).', 'on a [sh]ip, a girl spins [th]e [wh]ē(e)l.', '[wh]en [th]e [wh]āl(e) dīv(e)s, its tā(i)l flips up!', '[th]e girl [wh]isp[er]s, "sē(e) you, [wh]āl(e)!"'],
        ask4: { q: '[th]e [wh]āl(e) is ...', choices: [['⚪', '[wh]īt(e)'], ['🔴', 'red'], ['🟢', 'grē(e)n']], answer: 0 },
        ask6: { q: 'a girl spins [th]e ...', choices: [['🛞', '[wh]ē(e)l'], ['🪢', 'rōp(e)'], ['🔔', 'bell']], answer: 0 }
      },
      checks: [
        { target: 'whale', emoji: '🐋', choices: ['[wh]āl(e)', '[wh]ē(e)l', '[wh]īl(e)'], hint: 'Whale has the middle sound in cake.' },
        { target: 'wheel', emoji: '🛞', choices: ['[wh]ē(e)l', '[wh]āl(e)', 'wē(e)d'], hint: 'Wheel has the middle sound in feet.' },
        { target: 'white', emoji: '⚪', choices: ['[wh]īt(e)', 'wīd(e)', '[wh]en'], hint: 'White has the eye sound, like kite.' }
      ],
      tryEmoji: '🤫',
      try4: 'Whisper a secret to a grown-up! Then find something white in your home.',
      try6: 'Ask a grown-up for 3 question words that start with wh. Write one of them, and draw a whale.'
    },
    {
      id: 'p18', num: 18, track: 'path', lessons: [71, 73],
      name: 'Level 18: ȳ', short: 'Level 18',
      sayName: 'Level 18: the eye sound, as in my and fly',
      badge: 'as in my, fly, sky',
      teaches: 'ȳ, y at the end of a word saying eye (as in my); the funny word look',
      adds: ['ȳ'], tricky: ['look'],
      emoji: '🦋', colour: '#0d9488',
      sticker: { emoji: '🦋', name: 'Sky Reader', say: 'You finished Level 18: the eye sound, as in my and fly! What a reader!' },
      newSound: { sym: 'ȳ', plain: 'y' },
      coach: 'At the end of a word, y with a line on top says eye, as in my and fly. At the start of a word it says the first sound in yes. "look" is a funny word: it rhymes with book.',
      sounds: [
        S('ȳ', 'hold', true, 'New sound! With a line on top, this letter says eye, as in my and fly.'),
        F('look', true, 'A funny word! It rhymes with book. We just know it.'),
        S('y', 'quick', false, 'Compare: at the start of a word, as in yes.'),
        S('ī', 'hold', false, 'Compare: the same eye sound, as in kite.')
      ],
      words: [
        W('my', 'm~|ȳ~', '🙋'),
        W('fly', 'f~|l~|ȳ~', '🪰'),
        W('sky', 's~|k!|ȳ~', '🌤️'),
        W('cry', 'c!|r~|ȳ~', '😢'),
        W('why', 'wh~|ȳ~', '❓')
      ],
      story: {
        title: 'look at [th]e skȳ',
        scene: { bg: 'hill', items: [['🪁', 420, 54, 52], ['🐞', 300, 70, 30], ['🧒', 220, 130, 56], ['🚲', 120, 152, 48]] },
        lines4: ['look up at [th]e skȳ!', 'a kīt(e) can flȳ.', 'can I flȳ? I will trȳ!'],
        lines6: ['look up at [th]e skȳ!', 'a bug can flȳ. a kīt(e) can flȳ.', '"can I flȳ?" I said. "I will trȳ!"', 'I flap mȳ [ar]ms, but I can not flȳ.', 'sō I rīd(e) mȳ bīk(e) fast, fast, fast!'],
        ask4: { q: 'a ... can flȳ.', choices: [['🪁', 'kīt(e)'], ['🐷', 'pig'], ['🐐', 'gō(a)t']], answer: 0 },
        ask6: { q: 'I flap mȳ ...', choices: [['💪', '[ar]ms'], ['🦶', 'fē(e)t'], ['🎩', 'hat']], answer: 0 }
      },
      checks: [
        { target: 'fly', emoji: '🪰', choices: ['flȳ', 'flag', 'flip'], hint: 'Fly ends with the eye sound.' },
        { target: 'sky', emoji: '🌤️', choices: ['skȳ', 'skid', 'spȳ'], hint: 'Sky starts like sun, then kit.' },
        { target: 'look', emoji: '⭐', choices: ['look', 'loc(k)', 'lot'], hint: 'Look is the funny word with a star.' }
      ],
      tryEmoji: '🦋',
      try4: 'Look up at the sky with a grown-up. What can you see that can fly?',
      try6: 'Write my, fly, sky and cry. Put a line on top of each y. Then write a sentence with two of them.'
    }
  ];

  const TRACKS = [
    {
      id: 'first', name: 'First Sounds', emoji: '🐣', age: 4, colour: '#f59e0b',
      sayName: 'First Sounds: for brand new readers',
      blurb: 'Brand new readers: listen, say sounds, read first words',
      levels: FIRST
    },
    {
      id: 'path', name: 'Reading Path', emoji: '🦖', age: 6, colour: '#dc2626',
      sayName: 'Reading Path: for readers who know the first sounds',
      blurb: 'Readers who know the first sounds: one new sound a level',
      levels: PATH
    }
  ];
  const LESSONS = FIRST.concat(PATH);

  function trackOf(level) { return TRACKS.find((t) => t.id === level.track); }

  // Everything a child is expected to know at a level (its track BASE, earlier levels, and this level).
  function knownAt(level) {
    const t = trackOf(level);
    const idx = t.levels.indexOf(level);
    const upto = t.levels.slice(0, idx + 1);
    const base = level.track === 'path' ? BASE.path : BASE.first;
    return {
      g: base.g.concat(...upto.map((l) => l.adds)),
      tricky: base.tricky.concat(...upto.map((l) => l.tricky))
    };
  }

  return { TRACKS, LESSONS, BASE, FUNNY, stripMarks, soundSay, startHint, knownAt, trackOf, SAYABLE };
})();
