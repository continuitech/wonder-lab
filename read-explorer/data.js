/* Reading Path! data (window.READ_DATA).
   Starts at Lesson 40 following the Direct Instruction synthetic-phonics method
   (continuous hold sounds vs. quick stop sounds, macron long vowels, joined digraphs,
   dimmed silent letters, Sound It Out -> Say It Fast blending, hidden-until-read
   decodable stories with Picture Reveal and comprehension checks, and off-screen writing).
   100% original decodable words, stories, and prompts. Canadian English, zero em/en dashes. */
window.READ_DATA = (function () {
  'use strict';

  // Helper to build phoneme-chunked words cleanly:
  // Syntax: "k!|ī~|t!|e."  ->  ! = quick stop sound, ~ = continuous hold sound, . = silent helper letter
  // Plain letter is derived by stripping macrons unless explicitly provided after "/".
  function stripMarks(s) {
    return s.replace(/ā/g, 'a').replace(/ē/g, 'e').replace(/ī/g, 'i').replace(/ō/g, 'o').replace(/ū/g, 'u');
  }
  const SOUND_SPOKEN = {
    'ā': 'ay', 'ē': 'ee', 'ī': 'eye', 'ō': 'oh', 'oo': 'ooo', 'ee': 'eee',
    'a': 'aah', 'e': 'eh', 'i': 'ih', 'o': 'aw', 'u': 'uh',
    'm': 'mmm', 's': 'sss', 'r': 'rrr', 'f': 'fff', 'n': 'nnn', 'l': 'lll', 'v': 'vvv', 'z': 'zzz',
    'sh': 'shhh', 'th': 'thhh', 'ch': 'ch', 'wh': 'wh', 'qu': 'kw', 'er': 'err', 'ar': 'arr', 'ing': 'ing',
    'k': 'k', 'c': 'k', 't': 't', 'd': 'd', 'p': 'p', 'b': 'b', 'g': 'g', 'h': 'h', 'w': 'w', 'y': 'y', 'j': 'j'
  };

  function W(word, spec, emoji) {
    const chunks = spec.split('|').map((tok) => {
      const last = tok.slice(-1);
      const kind = last === '~' ? 'hold' : (last === '.' ? 'silent' : 'quick');
      const g = (last === '~' || last === '!' || last === '.') ? tok.slice(0, -1) : tok;
      const p = stripMarks(g);
      return { g, p, kind, say: kind === 'silent' ? '' : (SOUND_SPOKEN[g] || g) };
    });
    return { word, chunks, emoji: emoji || '📖' };
  }

  // Helper markup for decodable story text:
  // Words marked with helper cues (macrons, joined digraphs inside [..], silent letters inside (..))
  // Render cleanly with Helper Marks ON, and strip to ordinary book print when Plain Print is toggled ON!
  const LESSONS = [
    {
      id: 'l40',
      num: 40,
      name: 'Lesson 40: Long ī',
      short: 'Lesson 40',
      badge: 'ī as in kite',
      emoji: '🪁',
      colour: '#dc2626',
      sticker: { emoji: '🪁', name: 'Kite Reader', say: 'You finished Lesson 40 and mastered the long i sound!' },
      newSound: {
        sym: 'ī', plain: 'i', kind: 'hold', isNew: true,
        spoken: 'eye',
        hint: 'Long i says its own name: eye! Hold it smoothly for 2 seconds.',
        coach: 'Point to the ball under long i. Slide right along the arrow as your child holds "eee-eye" smoothly!'
      },
      sounds: [
        { sym: 'ī', plain: 'i', kind: 'hold', isNew: true, spoken: 'eye', hint: 'New sound! Says its name: eye, as in kite.' },
        { sym: 'ā', plain: 'a', kind: 'hold', isNew: false, spoken: 'ay', hint: 'Review: long a says its name, as in cake.' },
        { sym: 'sh', plain: 'sh', kind: 'hold', isNew: false, spoken: 'shhh', hint: 'Review: two letters joined make one quiet sound, shhh.' },
        { sym: 't', plain: 't', kind: 'quick', isNew: false, spoken: 't', hint: 'Quick pop sound! Say t cleanly without adding uh.' }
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
          'Sam has a red kīt(e) on a long līn(e).',
          'It is tīm(e) to rīd(e) his bīk(e) up the hill.',
          'The brī(gh)t sun can [sh]īn(e) on the red kīt(e)!',
          'The kīt(e) goes up, up, up in the sky.',
          'Sam has a big smīl(e) on his fāc(e)!'
        ],
        ask4: {
          q: 'What colour is Sam\'s kite in the story?',
          choices: [['🔴', 'Red'], ['🔵', 'Blue'], ['🟢', 'Green']],
          answer: 0
        },
        ask6: {
          q: 'Where did Sam ride his bike to fly the red kite?',
          choices: [['⛰️', 'Up the hill'], ['🏠', 'Inside his room'], ['🌊', 'Into a lake']],
          answer: 0
        }
      },
      checks: [
        { target: 'kite', word: W('kite', 'k!|ī~|t!|e.', '🪁'), choices: ['kite', 'kit', 'cake'], hint: 'Listen for the long eye sound in the middle, starting with k!' },
        { target: 'bike', word: W('bike', 'b!|ī~|k!|e.', '🚲'), choices: ['bike', 'bake', 'bit'], hint: 'Starts with b and has the long eye sound!' },
        { target: 'shine', word: W('shine', 'sh~|ī~|n~|e.', '☀️'), choices: ['shine', 'ship', 'line'], hint: 'Starts with the quiet shhh sound!' }
      ],
      tryEmoji: '✏️',
      try4: 'With a grown-up, write the letter i on paper and add a tiny flat hat on top (ī). Say its long name "eye" three times while tracing it!',
      try6: 'Write 3 long-i words with a quiet helper e at the end (like kite, bike, time) on paper, then draw your favourite one!'
    },
    {
      id: 'l41',
      num: 41,
      name: 'Lesson 41: Long ō',
      short: 'Lesson 41',
      badge: 'ō as in home',
      emoji: '⛵',
      colour: '#0284c7',
      sticker: { emoji: '⛵', name: 'Boat Captain', say: 'You finished Lesson 41 and mastered the long o sound!' },
      newSound: {
        sym: 'ō', plain: 'o', kind: 'hold', isNew: true,
        spoken: 'oh',
        hint: 'Long o makes a round mouth and says its name: oh! Hold it smoothly.',
        coach: 'Notice the silent helper letters dimmed in grey: the silent e in home and the silent a in boat!'
      },
      sounds: [
        { sym: 'ō', plain: 'o', kind: 'hold', isNew: true, spoken: 'oh', hint: 'New sound! Round lips say oh, as in home and boat.' },
        { sym: 'ī', plain: 'i', kind: 'hold', isNew: false, spoken: 'eye', hint: 'Review from Lesson 40: long i says eye!' },
        { sym: 'r', plain: 'r', kind: 'hold', isNew: false, spoken: 'rrr', hint: 'Hold smoothly: rrr, as in rope and road.' },
        { sym: 'b', plain: 'b', kind: 'quick', isNew: false, spoken: 'b', hint: 'Quick pop sound: b, as in boat.' }
      ],
      words: [
        W('home', 'h!|ō~|m~|e.', '🏠'),
        W('boat', 'b!|ō~|a.|t!', '⛵'),
        W('rope', 'r~|ō~|p!|e.', '🪢'),
        W('road', 'r~|ō~|a.|d!', '🛣️'),
        W('stone', 's~|t!|ō~|n~|e.', '🪨')
      ],
      story: {
        title: 'A Ride Home',
        scene: 'boat',
        lines4: [
          'Nan has a red bō(a)t.',
          'She ties a rōp(e) to a stōn(e).',
          'Now Nan can walk hōm(e) on the rō(a)d!'
        ],
        lines6: [
          'Nan has a red bō(a)t by the wide lāk(e).',
          'She ties a strong rōp(e) to a flat stōn(e).',
          'A little gō(a)t stands near the dirt rō(a)d.',
          'Nan waves and walks hōm(e) before night.',
          'She had a fine tīm(e) on her bō(a)t!'
        ],
        ask4: {
          q: 'What did Nan tie her boat rope to?',
          choices: [['🪨', 'A stone'], ['🌳', 'A tree'], ['🚲', 'A bike']],
          answer: 0
        },
        ask6: {
          q: 'Who did Nan see standing near the dirt road?',
          choices: [['🐐', 'A little goat'], ['🐕', 'A big dog'], ['🦆', 'A green duck']],
          answer: 0
        }
      },
      checks: [
        { target: 'boat', word: W('boat', 'b!|ō~|a.|t!', '⛵'), choices: ['boat', 'bat', 'bite'], hint: 'Listen for the round oh sound in the middle!' },
        { target: 'home', word: W('home', 'h!|ō~|m~|e.', '🏠'), choices: ['home', 'hop', 'time'], hint: 'Starts with h and ends with mmm!' },
        { target: 'rope', word: W('rope', 'r~|ō~|p!|e.', '🪢'), choices: ['rope', 'road', 'ripe'], hint: 'Starts with rrr and ends with a quick p!' }
      ],
      tryEmoji: '✏️',
      try4: 'Draw a big round letter o with your finger in the air and say "oooooh"! Now spot two things in the room with the oh sound (like coat, soap, bowl).',
      try6: 'Write two words with o-e (like home, rope) and two words with o-a (like boat, road) on paper. Circle the silent helper letter in each!'
    },
    {
      id: 'l42',
      num: 42,
      name: 'Lesson 42: Joined ch',
      short: 'Lesson 42',
      badge: 'ch as in chip',
      emoji: '🚂',
      colour: '#ea580c',
      sticker: { emoji: '🚂', name: 'Choo-Choo Reader', say: 'You finished Lesson 42 and mastered the ch sound!' },
      newSound: {
        sym: 'ch', plain: 'ch', kind: 'quick', isNew: true,
        spoken: 'ch',
        hint: 'Joined c and h make one quick train sound: ch, ch, ch!',
        coach: 'Say ch as a crisp, quick puff of air (like a steam train), without adding "uh" at the end.'
      },
      sounds: [
        { sym: 'ch', plain: 'ch', kind: 'quick', isNew: true, spoken: 'ch', hint: 'New sound! Two letters joined make one quick sound: ch!' },
        { sym: 'sh', plain: 'sh', kind: 'hold', isNew: false, spoken: 'shhh', hint: 'Compare with shhh: sh holds smoothly, while ch pops quick!' },
        { sym: 'ō', plain: 'o', kind: 'hold', isNew: false, spoken: 'oh', hint: 'Review from Lesson 41: round lips say oh!' },
        { sym: 'n', plain: 'n', kind: 'hold', isNew: false, spoken: 'nnn', hint: 'Hold smoothly through your nose: nnn!' }
      ],
      words: [
        W('chip', 'ch!|i~|p!', '🍟'),
        W('chin', 'ch!|i~|n~', '😊'),
        W('chat', 'ch!|a~|t!', '💬'),
        W('lunch', 'l~|u~|n~|ch!', '🥪'),
        W('bench', 'b!|e~|n~|ch!', '🪑')
      ],
      story: {
        title: 'Chips for Lunch',
        scene: 'lunch',
        lines4: [
          'Ben sits on a ben[ch].',
          'He has a [ch]ip for lun[ch].',
          'Ben and Mom [ch]at in the sun!'
        ],
        lines6: [
          'Ben and Mom sit on a flat ben[ch].',
          'Ben has a crisp [ch]ip and a pē(a)[ch] for lun[ch].',
          'A bit of jam drops right on his [ch]in!',
          'Mom hands him a cloth and they both [ch]at.',
          'It is a rī[ch], happy lun[ch] tīm(e)!'
        ],
        ask4: {
          q: 'Where is Ben sitting to eat his lunch?',
          choices: [['🪑', 'On a bench'], ['⛵', 'In a boat'], ['🛏️', 'On a bed']],
          answer: 0
        },
        ask6: {
          q: 'What dropped onto Ben\'s chin during lunch?',
          choices: [['🍓', 'A bit of jam'], ['💧', 'A drop of rain'], ['🍃', 'A green leaf']],
          answer: 0
        }
      },
      checks: [
        { target: 'chip', word: W('chip', 'ch!|i~|p!', '🍟'), choices: ['chip', 'ship', 'chin'], hint: 'Starts with quick ch and ends with p!' },
        { target: 'lunch', word: W('lunch', 'l~|u~|n~|ch!', '🥪'), choices: ['lunch', 'bench', 'line'], hint: 'Starts with lll and ends with ch!' },
        { target: 'bench', word: W('bench', 'b!|e~|n~|ch!', '🪑'), choices: ['bench', 'boat', 'chat'], hint: 'Starts with b and ends with ch!' }
      ],
      tryEmoji: '🚂',
      try4: 'Chug around the room like a train saying "ch, ch, ch!" Then spot 2 things at home that start with ch (like chair, chin, cheese)!',
      try6: 'Write 2 words that START with ch (chip, chat) and 2 words that END with ch (lunch, bench), and underline both letters together!'
    },
    {
      id: 'l43',
      num: 43,
      name: 'Lesson 43: Long oo',
      short: 'Lesson 43',
      badge: 'oo as in moon',
      emoji: '🌕',
      colour: '#4f46e5',
      sticker: { emoji: '🌕', name: 'Moon Reader', say: 'You finished Lesson 43 and mastered the oo sound!' },
      newSound: {
        sym: 'oo', plain: 'oo', kind: 'hold', isNew: true,
        spoken: 'ooo',
        hint: 'Two o letters joined together say ooo, like an owl or the moon! Hold it smoothly.',
        coach: 'Keep lips rounded tightly for a smooth 2-second "oooo" sound as your finger slides along the arrow.'
      },
      sounds: [
        { sym: 'oo', plain: 'oo', kind: 'hold', isNew: true, spoken: 'ooo', hint: 'New sound! Hold smoothly: ooo, as in moon and spoon.' },
        { sym: 'ch', plain: 'ch', kind: 'quick', isNew: false, spoken: 'ch', hint: 'Review from Lesson 42: quick ch sound!' },
        { sym: 'm', plain: 'm', kind: 'hold', isNew: false, spoken: 'mmm', hint: 'Hold smoothly with closed lips: mmm!' },
        { sym: 'z', plain: 'z', kind: 'hold', isNew: false, spoken: 'zzz', hint: 'Buzz like a bee: zzz, as in zoo!' }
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
          'Look up at the big m[oo]n!',
          'We can z[oo]m to the m[oo]n!'
        ],
        lines6: [
          'The sky turns dark s[oo]n after n[oo]n.',
          'A big, c[oo]l m[oo]n rises high above the z[oo].',
          'Min holds a silver sp[oo]n and a toy br[oo]m.',
          'She pretends to z[oo]m right up to the m[oo]n!',
          'She smiles in her cozy r[oo]m at bedtīm(e).'
        ],
        ask4: {
          q: 'What do we look up to see in the night sky?',
          choices: [['🌕', 'The big moon'], ['🌈', 'A rainbow'], ['🪁', 'A red kite']],
          answer: 0
        },
        ask6: {
          q: 'What two things did Min hold while pretending to zoom to the moon?',
          choices: [['🥄', 'A spoon and broom'], ['⛵', 'A boat and rope'], ['🍟', 'Chips and jam']],
          answer: 0
        }
      },
      checks: [
        { target: 'moon', word: W('moon', 'm~|oo~|n~', '🌕'), choices: ['moon', 'soon', 'man'], hint: 'Starts with mmm and holds ooo in the middle!' },
        { target: 'spoon', word: W('spoon', 's~|p!|oo~|n~', '🥄'), choices: ['spoon', 'stone', 'zoo'], hint: 'Starts with sss and p, then holds ooo!' },
        { target: 'broom', word: W('broom', 'b!|r~|oo~|m~', '🧹'), choices: ['broom', 'boat', 'bench'], hint: 'Starts with b and rrr, and ends with mmm!' }
      ],
      tryEmoji: '🌕',
      try4: 'Trace two round o letters side by side (oo) on paper with a grown-up and howl "oooo" like a friendly wolf at the moon!',
      try6: 'Write a rhyming oo word ladder on paper: moon, soon, noon, spoon! Read all four fast to a grown-up!'
    },
    {
      id: 'l44',
      num: 44,
      name: 'Lesson 44: Joined er',
      short: 'Lesson 44',
      badge: 'er as in fern',
      emoji: '🌿',
      colour: '#059669',
      sticker: { emoji: '🌿', name: 'River Reader', say: 'You finished Lesson 44 and mastered the er sound!' },
      newSound: {
        sym: 'er', plain: 'er', kind: 'hold', isNew: true,
        spoken: 'err',
        hint: 'Joined e and r make one smooth sound: err, as in her and fern!',
        coach: 'Teach e and r together as ONE continuous sound "errr", not two separate sounds!'
      },
      sounds: [
        { sym: 'er', plain: 'er', kind: 'hold', isNew: true, spoken: 'err', hint: 'New sound! Hold smoothly: err, as in fern and river.' },
        { sym: 'oo', plain: 'oo', kind: 'hold', isNew: false, spoken: 'ooo', hint: 'Review from Lesson 43: ooo as in moon!' },
        { sym: 'f', plain: 'f', kind: 'hold', isNew: false, spoken: 'fff', hint: 'Hold smoothly: fff, as in fern!' },
        { sym: 'v', plain: 'v', kind: 'hold', isNew: false, spoken: 'vvv', hint: 'Feel your lip buzz: vvv, as in river!' }
      ],
      words: [
        W('her', 'h!|er~', '👧'),
        W('fern', 'f~|er~|n~', '🌿'),
        W('term', 't!|er~|m~', '📅'),
        W('river', 'r~|i~|v~|er~', '🏞️'),
        W('summer', 's~|u~|m~|m.|er~', '☀️')
      ],
      story: {
        title: 'By the River',
        scene: 'river',
        lines4: [
          'A green f[er]n grows by the riv[er].',
          'H[er] big sist[er] sits on a log.',
          'They watch the c[oo]l riv[er] flow!'
        ],
        lines6: [
          'A soft green f[er]n grows by the c[oo]l riv[er].',
          'H[er] big sist[er] sits on a smooth stōn(e).',
          'It is a warm summ[er] afternoon.',
          'An ott[er] dives und[er] the clear wat[er]!',
          'Both girls smīl(e) and [ch]at by the riv[er].'
        ],
        ask4: {
          q: 'What green plant grows right beside the river?',
          choices: [['🌿', 'A green fern'], ['🌵', 'A tall cactus'], ['🍎', 'An apple tree']],
          answer: 0
        },
        ask6: {
          q: 'Which playful animal dived under the clear river water?',
          choices: [['🦦', 'An otter'], ['🦈', 'A shark'], ['🐐', 'A goat']],
          answer: 0
        }
      },
      checks: [
        { target: 'fern', word: W('fern', 'f~|er~|n~', '🌿'), choices: ['fern', 'fun', 'her'], hint: 'Starts with fff and has smooth err in the middle!' },
        { target: 'river', word: W('river', 'r~|i~|v~|er~', '🏞️'), choices: ['river', 'rope', 'summer'], hint: 'Starts with rrr and ends with err!' },
        { target: 'summer', word: W('summer', 's~|u~|m~|m.|er~', '☀️'), choices: ['summer', 'soon', 'sister'], hint: 'Starts with sss and has mmm in the middle!' }
      ],
      tryEmoji: '🌿',
      try4: 'Say "errr" smoothly while tracing e and r side by side on paper. Can you name a family word that ends with er (like sister, brother, mother, father)?',
      try6: 'Write 4 words ending in er on paper (river, summer, sister, otter) and draw a box around the joined er in every word!'
    },
    {
      id: 'l45',
      num: 45,
      name: 'Lesson 45: Ending ing',
      short: 'Lesson 45',
      badge: 'ing as in sing',
      emoji: '🌧️',
      colour: '#7c3aed',
      sticker: { emoji: '🌧️', name: 'Rain Singer', say: 'You finished Lesson 45 and mastered the ing ending!' },
      newSound: {
        sym: 'ing', plain: 'ing', kind: 'hold', isNew: true,
        spoken: 'ing',
        hint: 'Three letters joined together say ing, as in sing, ring, and jumping!',
        coach: 'Treat ing as one smooth ringing sound! Notice how adding ing turns action words like jump into jumping.'
      },
      sounds: [
        { sym: 'ing', plain: 'ing', kind: 'hold', isNew: true, spoken: 'ing', hint: 'New sound! Rings smoothly: ing, as in sing and wing!' },
        { sym: 'er', plain: 'er', kind: 'hold', isNew: false, spoken: 'err', hint: 'Review from Lesson 44: err as in fern and river!' },
        { sym: 'ā', plain: 'a', kind: 'hold', isNew: false, spoken: 'ay', hint: 'Review: long a says ay, as in rain!' },
        { sym: 's', plain: 's', kind: 'hold', isNew: false, spoken: 'sss', hint: 'Hold smoothly like a gentle breeze: sss!' }
      ],
      words: [
        W('sing', 's~|ing~', '🎵'),
        W('ring', 'r~|ing~', '🔔'),
        W('wing', 'w!|ing~', '🪶'),
        W('bring', 'b!|r~|ing~', '🎁'),
        W('jumping', 'j!|u~|m~|p!|ing~', '🦘')
      ],
      story: {
        title: 'Singing in the Rain',
        scene: 'rain',
        lines4: [
          'Rain drops r[ing] on the tin r[oo]f.',
          'A robin lifts its wet w[ing].',
          'Two kids are jump[ing] and s[ing][ing]!'
        ],
        lines6: [
          'Soft rā(i)n drops r[ing] on the tin r[oo]f.',
          'A little bird shakes its wet brown w[ing].',
          'Kofi and Tam br[ing] out their big boots.',
          'They are jump[ing] in puddles and s[ing][ing] a song!',
          'Spr[ing] rā(i)n makes the whole garden green.'
        ],
        ask4: {
          q: 'Where do the raindrops ring in the story?',
          choices: [['🏠', 'On the tin roof'], ['⛵', 'On a red boat'], ['🪑', 'On a bench']],
          answer: 0
        },
        ask6: {
          q: 'What did Kofi and Tam bring outside for the rain?',
          choices: [['🥾', 'Their big boots'], ['🪁', 'A red kite'], ['🥄', 'A silver spoon']],
          answer: 0
        }
      },
      checks: [
        { target: 'sing', word: W('sing', 's~|ing~', '🎵'), choices: ['sing', 'ring', 'soon'], hint: 'Starts with sss and ends with ing!' },
        { target: 'wing', word: W('wing', 'w!|ing~', '🪶'), choices: ['wing', 'bring', 'win'], hint: 'Starts with w and rings with ing!' },
        { target: 'jumping', word: W('jumping', 'j!|u~|m~|p!|ing~', '🦘'), choices: ['jumping', 'summer', 'sing'], hint: 'An action word starting with j and ending with ing!' }
      ],
      tryEmoji: '🎵',
      try4: 'Play the Action -ing Game! Do an action (hop, clap, wave) and tell a grown-up what you are doing with ing at the end: "I am hopping! I am clapping!"',
      try6: 'Write 3 action words on paper (jump, sing, look), then add ing to the end of each one and read both versions aloud!'
    },
    {
      id: 'l46',
      num: 46,
      name: 'Lesson 46: wh & qu',
      short: 'Lesson 46',
      badge: 'wh & qu as in whale, quick',
      emoji: '🐋',
      colour: '#0891b2',
      sticker: { emoji: '🐋', name: 'Whale Reader', say: 'You finished Lesson 46 and mastered wh and qu!' },
      newSound: {
        sym: 'wh', plain: 'wh', kind: 'quick', isNew: true,
        spoken: 'wh',
        hint: 'Joined wh says wuh (like whale), and qu always travel together to say kw (like quick)!',
        coach: 'Tell your child: q and u are best friends that almost always walk together to say "kw"!'
      },
      sounds: [
        { sym: 'wh', plain: 'wh', kind: 'quick', isNew: true, spoken: 'wh', hint: 'New sound! Joined wh says wh, as in whale and wheel.' },
        { sym: 'qu', plain: 'qu', kind: 'quick', isNew: true, spoken: 'kw', hint: 'New team! Q and u together say kw, as in quick and quilt.' },
        { sym: 'ing', plain: 'ing', kind: 'hold', isNew: false, spoken: 'ing', hint: 'Review from Lesson 45: ing as in singing!' },
        { sym: 'ee', plain: 'ee', kind: 'hold', isNew: false, spoken: 'eee', hint: 'Review: double e holds smoothly as eee, like wheel!' }
      ],
      words: [
        W('whale', 'wh!|ā~|l~|e.', '🐋'),
        W('wheel', 'wh!|ee~|l~', '🎡'),
        W('when', 'wh!|e~|n~', '🕒'),
        W('quick', 'qu!|i~|c.|k!', '⚡'),
        W('quilt', 'qu!|i~|l~|t!', '🛏️')
      ],
      story: {
        title: 'The Quick Whale',
        scene: 'whale',
        lines4: [
          'A big [wh]āl(e) swims in the deep sē(a).',
          'It is [qu]i(c)k and strong!',
          'We watch [wh]en its tā(i)l flips up!'
        ],
        lines6: [
          'A huge [wh]āl(e) glides under the deep blue wāv(e)s.',
          'The [wh]āl(e) is [qu]i(c)k and dives down low.',
          'On the deck, Eli turns the big ship [wh][ee]l.',
          'He smīl(e)s [wh]en the [wh]āl(e) pops up [sh][oo]t[ing] sprā(y)!',
          'Later, Eli wraps up warm in his soft [qu]ilt.'
        ],
        ask4: {
          q: 'What flips up out of the sea in the story?',
          choices: [['🐋', 'The whale\'s tail'], ['🎡', 'A bike wheel'], ['🪁', 'A red kite']],
          answer: 0
        },
        ask6: {
          q: 'What did Eli turn on the ship deck while watching the whale?',
          choices: [['🎡', 'The big ship wheel'], ['🪢', 'A heavy rope'], ['🔔', 'A shiny bell']],
          answer: 0
        }
      },
      checks: [
        { target: 'whale', word: W('whale', 'wh!|ā~|l~|e.', '🐋'), choices: ['whale', 'wheel', 'while'], hint: 'Starts with wh and has the long ay sound!' },
        { target: 'wheel', word: W('wheel', 'wh!|ee~|l~', '🎡'), choices: ['wheel', 'whale', 'quilt'], hint: 'Has double eee in the middle!' },
        { target: 'quick', word: W('quick', 'qu!|i~|c.|k!', '⚡'), choices: ['quick', 'quilt', 'when'], hint: 'Starts with kw and ends with a crisp k!' }
      ],
      tryEmoji: '🐋',
      try4: 'Write the best-friend letters q and u side by side with a grown-up and quack like a quick duck: "kw-ack, kw-ick!"',
      try6: 'Ask a grown-up 3 "wh" question words (When? Where? Why?) and write down your favourite wh word plus one qu word!'
    },
    {
      id: 'l47',
      num: 47,
      name: 'Lesson 47: Joined ar',
      short: 'Lesson 47',
      badge: 'ar as in star',
      emoji: '⭐',
      colour: '#d97706',
      sticker: { emoji: '⭐', name: 'Star Reader', say: 'You finished Lesson 47 and mastered the ar sound! What a super reader!' },
      newSound: {
        sym: 'ar', plain: 'ar', kind: 'hold', isNew: true,
        spoken: 'arr',
        hint: 'Joined a and r say arr, as in star, car, and farm! Hold it smoothly.',
        coach: 'Just like er, teach a and r together as ONE smooth continuous sound: "arrr"!'
      },
      sounds: [
        { sym: 'ar', plain: 'ar', kind: 'hold', isNew: true, spoken: 'arr', hint: 'New sound! Hold smoothly: arr, as in star and farm.' },
        { sym: 'er', plain: 'er', kind: 'hold', isNew: false, spoken: 'err', hint: 'Compare: er says err (fern), while ar says arr (star)!' },
        { sym: 'qu', plain: 'qu', kind: 'quick', isNew: false, spoken: 'kw', hint: 'Review from Lesson 46: qu says kw!' },
        { sym: 'wh', plain: 'wh', kind: 'quick', isNew: false, spoken: 'wh', hint: 'Review from Lesson 46: wh as in whale!' }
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
          'We drive our c[ar] to the f[ar]m.',
          'The d[ar]k sky has a brī(gh)t st[ar]!',
          'We stand in the g[ar]den and look up!'
        ],
        lines6: [
          'Dad p[ar]ks our c[ar] by the red b[ar]n at the f[ar]m.',
          'The warm sun sinks f[ar] down past the p[ar]k.',
          'S[oo]n, one brī(gh)t st[ar] [sh]īn(e)s in the d[ar]k sky!',
          'Then ten mōr(e) st[ar]s twinkle above the g[ar]den.',
          'You read all the way through Lesson 47, super st[ar]!'
        ],
        ask4: {
          q: 'Where did the family drive their car?',
          choices: [['🚜', 'To the farm'], ['🦒', 'To the zoo'], ['🌊', 'To the sea']],
          answer: 0
        },
        ask6: {
          q: 'Where did Dad park the car at the farm?',
          choices: [['🏠', 'By the red barn'], ['🏞️', 'In the river'], ['🪑', 'By a park bench']],
          answer: 0
        }
      },
      checks: [
        { target: 'star', word: W('star', 's~|t!|ar~', '⭐'), choices: ['star', 'car', 'stone'], hint: 'Starts with sss and t, then holds arr!' },
        { target: 'farm', word: W('farm', 'f~|ar~|m~', '🚜'), choices: ['farm', 'fern', 'park'], hint: 'Listen carefully: fff + arr + mmm (not fern)!' },
        { target: 'garden', word: W('garden', 'g!|ar~|d!|e~|n~', '🌻'), choices: ['garden', 'river', 'park'], hint: 'Starts with g and has arr in the first part!' }
      ],
      tryEmoji: '⭐',
      try4: 'Write the word star on paper with a grown-up and draw a big shiny star next to it! Read it slowly, then SAY IT FAST!',
      try6: 'Write your own 2-sentence mini story on paper using at least two ar words (star, car, farm, park, garden) and read it aloud to your family!'
    }
  ];

  return { LESSONS, stripMarks };
})();
