/* Number Cards! and Word Cards! data (Canadian English, no em or en dashes, ages 4 and 6).
   Two decks of flashcards, six levels each, easy to hard. A level makes a pool of cards:
     { k: a key, front: html, say: what Sparky asks, choices: [[html, spoken name or ''], ...] (the right one first),
       back: html, yes: what he says when it is right, clue: a kind clue, help: html or '' }
   In Word Cards the voice never reads the word on the card before the child has answered, and it
   never says a bare letter (a device voice says its name, not its sound). */
(function () {
  'use strict';
  const INK = '#0f172a';
  const many = (n, one, more) => `${n} ${n === 1 ? one : more}`;
  /* Ten frames: rows of five. a dots in the first colour, b in the second, the last x crossed out. */
  function dots(a, b, x) {
    const n = a + (b || 0), cells = n > 10 ? 20 : 10; let h = '';
    for (let i = 0; i < cells; i++) {
      const cx = 24 + (i % 10 % 5) * 42 + (i % 20 >= 10 ? 232 : 0), cy = 24 + (i % 10 >= 5 ? 42 : 0);
      h += `<rect x="${cx - 21}" y="${cy - 21}" width="42" height="42" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>`;
      if (i < n) h += `<circle cx="${cx}" cy="${cy}" r="15" fill="${i < a ? '#2563eb' : '#f97316'}" stroke="${INK}" stroke-width="3"${x && i >= n - x ? ' opacity=".3"' : ''}/>`;
      if (x && i < n && i >= n - x) h += `<path d="M${cx - 14} ${cy - 14} L${cx + 14} ${cy + 14} M${cx + 14} ${cy - 14} L${cx - 14} ${cy + 14}" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>`;
    }
    return `<svg class="dots" viewBox="0 0 ${cells === 20 ? 448 : 216} 90" aria-hidden="true">${h}</svg>`;
  }
  // g groups of n, each in its own ring
  function groups(g, n) {
    let h = ''; const per = 5, cell = n > 5 ? 86 : 74;
    for (let i = 0; i < g; i++) {
      const x = (i % per) * cell + cell / 2, y = Math.floor(i / per) * cell + cell / 2;
      h += `<circle cx="${x}" cy="${y}" r="${cell / 2 - 3}" fill="#ecfeff" stroke="#0891b2" stroke-width="3"/>`;
      for (let k = 0; k < n; k++) { const row = n > 5 ? Math.floor(k / 5) : 0, inRow = n > 5 ? 5 : n; h += `<circle cx="${x + ((k % 5) - (inRow - 1) / 2) * 12}" cy="${y + (n > 5 ? (row ? 9 : -9) : 0)}" r="5.2" fill="#f97316" stroke="${INK}" stroke-width="1.5"/>`; }
    }
    return `<svg class="dots" viewBox="0 0 ${Math.min(g, per) * cell} ${Math.ceil(g / per) * cell}" aria-hidden="true">${h}</svg>`;
  }
  // g rows of n dots, with a small gap after every 5, so big tables can still be counted
  function rows(g, n) {
    const at = (i) => 8 + i * 13 + Math.floor(i / 5) * 6; let h = '';
    for (let r = 0; r < g; r++) for (let k = 0; k < n; k++) h += `<circle cx="${at(k)}" cy="${at(r)}" r="5.4" fill="${r % 2 ? '#f97316' : '#2563eb'}" stroke="${INK}" stroke-width="1.4"/>`;
    return `<svg class="dots tall" viewBox="0 0 ${at(n - 1) + 8} ${at(g - 1) + 8}" aria-hidden="true">${h}</svg>`;
  }
  const TABLES = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const table = (n) => Array.from({ length: 12 }, (_, i) => i + 1).map((g) => ({ k: `${g}x${n}`, front: sum(`${g} × ${n}`), help: rows(g, n), say: `${g} times ${n}.`,
    choices: near(g * n, mix([g * n + n, g * n - n].filter((x) => x > 0))), back: sum(`${g} × ${n} = ${g * n}`) + rows(g, n), yes: `Yes! ${g} times ${n} is ${g * n}.`,
    clue: g > 2 ? `Start from one you know, like ${g > 10 ? 10 : g > 5 ? 5 : 2} times ${n} is ${(g > 10 ? 10 : g > 5 ? 5 : 2) * n}. Then add more ${n}s.` : `Count the rows. Each row has ${n}.` }));
  // three different answers, the right one first, all sensible and none below zero
  function near(ans, tries) {
    const out = [ans];
    tries.concat([ans + 1, ans - 1, ans + 2, ans - 2, ans + 3]).forEach((n) => { if (out.length < 3 && n >= 0 && !out.includes(n)) out.push(n); });
    return out.map((n) => [`<b class="num">${n}</b>`, String(n)]);
  }
  const mix = (a) => (Math.random() < 0.5 ? a : a.slice().reverse());
  const sum = (t) => `<div class="sum">${t}</div>`;
  const THINGS = [['⭐', 'star', 'stars'], ['🐞', 'ladybug', 'ladybugs'], ['🍎', 'apple', 'apples'], ['🚗', 'car', 'cars'], ['🐟', 'fish', 'fish']];

  const MATH = [
    { id: 'count', emoji: '🔢', name: 'Count', sub: 'How many? Up to 10', colour: '#16a34a', age: 4,
      pool() {
        const out = [];
        for (let n = 1; n <= 10; n++) {
          const t = THINGS[n % THINGS.length];
          out.push({ k: String(n), front: `<div class="things n${n > 5 ? 'big' : ''}">${`<span>${t[0]}</span>`.repeat(n)}</div>`, say: `Count the ${t[2]}. How many are there?`, choices: near(n, mix([n - 1, n + 1]).filter((x) => x > 0)),
            back: `${sum(n)}${dots(n)}`, yes: `Yes! ${many(n, t[1], t[2])}.`, clue: 'Touch each one with your finger as you count.' });
        }
        return out;
      } },
    { id: 'add', emoji: '➕', name: 'Add', sub: 'Put together, up to 10', colour: '#2563eb', age: 4,
      pool() {
        const out = [];
        for (let a = 1; a <= 9; a++) for (let b = 1; a + b <= 10; b++) out.push({ k: `${a}+${b}`, front: sum(`${a} + ${b}`) + dots(a, b), say: `${a} plus ${b}. How many altogether?`, choices: near(a + b, mix([a + b - 1, a + b + 1])),
          back: sum(`${a} + ${b} = ${a + b}`) + dots(a, b), yes: `Yes! ${a} and ${b} make ${a + b}.`, clue: 'Count all the dots, the blue ones and the orange ones.' });
        return out;
      } },
    { id: 'take', emoji: '➖', name: 'Take Away', sub: 'How many are left?', colour: '#ea580c', age: 6,
      pool() {
        const out = [];
        for (let a = 2; a <= 10; a++) for (let b = 1; b < a; b++) out.push({ k: `${a}-${b}`, front: sum(`${a} − ${b}`) + dots(a, 0, b), say: `${a} take away ${b}. How many are left?`, choices: near(a - b, mix([a - b + 1, b])),
          back: sum(`${a} − ${b} = ${a - b}`) + dots(a, 0, b), yes: `Yes! ${a} take away ${b} leaves ${a - b}.`, clue: 'Count only the dots with no cross.' });
        return out;
      } },
    { id: 'ten', emoji: '🔟', name: 'Make Ten', sub: 'Friends of 10', colour: '#7c3aed', age: 6,
      pool() {
        const out = [];
        for (let a = 1; a <= 9; a++) out.push({ k: String(a), front: sum(`${a} + <i>?</i> = 10`) + dots(a), say: `${a} plus how many makes 10?`, choices: near(10 - a, mix([11 - a, 9 - a]).filter((x) => x > 0)),
          back: sum(`${a} + ${10 - a} = 10`) + dots(a, 10 - a), yes: `Yes! ${a} and ${10 - a} make 10.`, clue: 'Count the empty boxes.' });
        return out;
      } },
    { id: 'twenty', emoji: '🚀', name: 'Up to 20', sub: 'Add and take away', colour: '#0891b2', age: 6,
      pool() {
        const out = [];
        for (let a = 2; a <= 10; a++) for (let b = 2; b <= 10; b++) if (a + b > 10) out.push({ k: `${a}+${b}`, front: sum(`${a} + ${b}`), help: dots(a, b), say: `${a} plus ${b}.`, choices: near(a + b, mix([a + b - 1, a + b + 1])),
          back: sum(`${a} + ${b} = ${a + b}`) + dots(a, b), yes: `Yes! ${a} plus ${b} is ${a + b}.`, clue: 'Try filling up to 10 first. Then add what is left.' });
        for (let a = 11; a <= 20; a++) for (let b = 2; b <= 9; b++) out.push({ k: `${a}-${b}`, front: sum(`${a} − ${b}`), help: dots(a, 0, b), say: `${a} take away ${b}.`, choices: near(a - b, mix([a - b + 1, a - b - 1])),
          back: sum(`${a} − ${b} = ${a - b}`) + dots(a, 0, b), yes: `Yes! ${a} take away ${b} is ${a - b}.`, clue: 'Try going back to 10 first. Then take away the rest.' });
        return out;
      } },
    { id: 'times', emoji: '✖️', name: 'Times', sub: '2s, 5s and 10s', colour: '#be185d', age: 6,
      pool() {
        const out = [];
        [2, 5, 10].forEach((n) => { for (let g = 1; g <= 10; g++) out.push({ k: `${g}x${n}`, front: sum(`${g} × ${n}`), help: groups(g, n), say: `${g} times ${n}. That is ${many(g, 'group', 'groups')} of ${n}.`, choices: near(g * n, mix([g * n + n, g * n - n].filter((x) => x > 0))),
          back: sum(`${g} × ${n} = ${g * n}`) + groups(g, n), yes: `Yes! ${many(g, 'group', 'groups')} of ${n} ${g === 1 ? 'is' : 'make'} ${g * n}.`, clue: `Count up in ${n}s, one time for each group.` }); });
        return out;
      } },
    /* All the tables: tables makes the page show a picker first. pool(7) is the 7 times table, pool() mixes them all. */
    { id: 'alltimes', emoji: '🏆', name: 'All Times', sub: 'Every table, 2 to 12', colour: '#b45309', age: 6, tables: TABLES,
      pool: (n) => (n ? table(n) : TABLES.reduce((a, t) => a.concat(table(t)), [])) }
  ];

  /* ------------------------------------------------------------ words */
  const word = (w) => `<div class="word">${w}</div>`, pic = (e) => `<div class="pic">${e}</div>`;
  const shuffle = (a) => WL.shuffle(a);
  // words shown as print: pick the picture. Another word with the same first letter is a choice when there is one.
  function pictures(list) {
    return list.map(([w, e]) => {
      const others = shuffle(list.filter((o) => o[0] !== w && o[1] !== e)), same = others.find((o) => o[0][0] === w[0]);
      const two = (same ? [same] : []).concat(others.filter((o) => o !== same)).slice(0, 2);
      return { k: w, front: word(w), say: 'Read the word. Which picture is it?', choices: [[`<span class="emo">${e}</span>`, '']].concat(two.map((o) => [`<span class="emo">${o[1]}</span>`, ''])),
        back: pic(e) + word(w), yes: `Yes! You read it. ${w[0].toUpperCase() + w.slice(1)}!`, clue: 'Look at each part of the word, from the start to the end. Say it slowly, then fast.' };
    });
  }
  const FIRST = { s: [['sun', '☀️'], ['sock', '🧦'], ['snake', '🐍']], m: [['moon', '🌙'], ['mouse', '🐭'], ['monkey', '🐵']], b: [['ball', '⚽'], ['bus', '🚌'], ['banana', '🍌']], t: [['tiger', '🐯'], ['tent', '⛺'], ['turtle', '🐢']],
    f: [['fish', '🐟'], ['fox', '🦊'], ['foot', '🦶']], d: [['dog', '🐶'], ['duck', '🦆'], ['dolphin', '🐬']], p: [['pig', '🐷'], ['pizza', '🍕'], ['penguin', '🐧']], h: [['hat', '🎩'], ['hen', '🐔'], ['horse', '🐴']],
    l: [['lion', '🦁'], ['leaf', '🍃'], ['lemon', '🍋']], r: [['rabbit', '🐰'], ['rocket', '🚀'], ['robot', '🤖']], n: [['nose', '👃'], ['nut', '🥜']], g: [['goat', '🐐'], ['guitar', '🎸'], ['gorilla', '🦍']] };
  const SHORT = [['cat', '🐱'], ['dog', '🐶'], ['pig', '🐷'], ['hen', '🐔'], ['bug', '🐛'], ['sun', '☀️'], ['bus', '🚌'], ['hat', '🎩'], ['bed', '🛏️'], ['box', '📦'], ['fox', '🦊'], ['nut', '🥜'], ['web', '🕸️'], ['bat', '🦇'], ['ant', '🐜'], ['egg', '🥚'], ['jet', '✈️'], ['map', '🗺️'], ['leg', '🦵'], ['cup', '☕']];
  const BLEND = [['ship', '🚢'], ['fish', '🐟'], ['frog', '🐸'], ['drum', '🥁'], ['crab', '🦀'], ['duck', '🦆'], ['sock', '🧦'], ['shell', '🐚'], ['truck', '🚚'], ['tent', '⛺'], ['flag', '🚩'], ['clock', '⏰'], ['lock', '🔒'], ['ring', '💍'], ['chick', '🐤'], ['king', '🤴'], ['sled', '🛷'], ['milk', '🥛'], ['hand', '✋']];
  const LONG = [['cake', '🎂'], ['kite', '🪁'], ['bike', '🚲'], ['bone', '🦴'], ['rose', '🌹'], ['moon', '🌙'], ['tree', '🌳'], ['boat', '⛵'], ['rain', '🌧️'], ['snail', '🐌'], ['sheep', '🐑'], ['goat', '🐐'], ['leaf', '🍃'], ['nose', '👃'], ['whale', '🐋'], ['train', '🚂'], ['snake', '🐍'], ['queen', '👸'], ['feet', '👣'], ['star', '⭐']];
  const SIGHT = [['the', 'I see the dog.'], ['said', 'Yes, he said.'], ['was', 'It was hot.'], ['you', 'I like you.'], ['they', 'Look, they can run.'], ['come', 'Please come here.'], ['have', 'I have a hat.'], ['what', 'Look, what is it?'], ['where', 'Tell me where it is.'], ['here', 'Put it here.'], ['some', 'I want some milk.'], ['are', 'We are here.'], ['she', 'Yes, she can.'], ['my', 'This is my cup.'], ['do', 'I can do it.'], ['of', 'A cup of milk.'], ['from', 'It is from me.'], ['were', 'We were hot.'], ['this', 'Look at this.'], ['with', 'Come with me.']];
  const SENT = [['The cat is on the bed.', '🐱🛏️', '🐶🛏️', '🐱📦'], ['The dog has a hat.', '🐶🎩', '🐱🎩', '🐶🧦'], ['The hen has an egg.', '🐔🥚', '🐔🥜', '🦆🥚'], ['The fox is in the box.', '🦊📦', '🐱📦', '🦊🛏️'], ['I see a fish and a ship.', '🐟🚢', '🐟🚚', '🦀🚢'], ['The bug is on the leaf.', '🐛🍃', '🐜🍃', '🐛🌹'], ['The duck is in the rain.', '🦆🌧️', '🦆☀️', '🐑🌧️'], ['The goat ate the cake.', '🐐🎂', '🐑🎂', '🐐🍃'], ['The snail is on the boat.', '🐌⛵', '🐌🚂', '🐍⛵'], ['The king can ride a bike.', '🤴🚲', '👸🚲', '🤴🚗'], ['The bat can see the moon.', '🦇🌙', '🦇⭐', '🐑🌙'], ['The sheep has a drum.', '🐑🥁', '🐐🥁', '🐑🪁']];

  const WORDS = [
    { id: 'sounds', emoji: '👂', name: 'First Sounds', sub: 'Which one starts the same?', colour: '#16a34a', age: 4,
      pool() {
        return Object.keys(FIRST).map((l) => {
          const [a, b] = shuffle(FIRST[l]), others = shuffle(Object.keys(FIRST).filter((x) => x !== l)).slice(0, 2).map((x) => shuffle(FIRST[x])[0]);
          const c = (p) => [`<span class="emo">${p[1]}</span><span class="lbl">${p[0]}</span>`, p[0]];
          return { k: l, front: `<div class="letter">${l}</div>${pic(a[1])}`, say: `This letter starts the word ${a[0]}. Listen: ${a[0]}. Which one starts with the same sound?`, choices: [c(b)].concat(others.map(c)),
            back: `<div class="letter">${l}</div>${pic(a[1] + ' ' + b[1])}`, yes: `Yes! ${a[0]}, ${b[0]}. They start the same!`, clue: `Say ${a[0]} slowly. How does your mouth start?` };
        });
      } },
    { id: 'short', emoji: '🐱', name: 'Short Words', sub: 'cat, dog, sun', colour: '#2563eb', age: 4, pool: () => pictures(SHORT) },
    { id: 'blend', emoji: '🐸', name: 'Blend Words', sub: 'frog, ship, truck', colour: '#ea580c', age: 6, pool: () => pictures(BLEND) },
    { id: 'long', emoji: '🪁', name: 'Long Vowels', sub: 'kite, boat, moon', colour: '#7c3aed', age: 6, pool: () => pictures(LONG) },
    { id: 'sight', emoji: '👀', name: 'Tricky Words', sub: 'said, was, they', colour: '#0891b2', age: 6, hush: true,
      pool: () => SIGHT.map(([w, s]) => {
        const others = SIGHT.filter((o) => o[0] !== w).map((o) => o[0]), alike = shuffle(others.filter((o) => o[0] === w[0] || o.length === w.length)), two = alike.concat(shuffle(others.filter((o) => !alike.includes(o)))).slice(0, 2);
        return { k: w, front: '<div class="pic">👂</div>', say: `Find the word: ${w}. ${s}`, choices: [w].concat(two).map((x) => [`<b class="wd">${x}</b>`, '']), back: word(w) + `<p class="line">${s}</p>`, yes: `Yes! That word is ${w}.`, clue: 'Listen again, and look at how each word starts.', print: word(w) };
      }) },
    { id: 'sent', emoji: '📖', name: 'Sentences', sub: 'Read it, then find it', colour: '#be185d', age: 6,
      pool: () => SENT.map(([t, a, b, c]) => ({ k: t, front: `<div class="word long">${t}</div>`, say: 'Read the sentence. Which picture goes with it?', choices: [a, b, c].map((e) => [`<span class="emo two">${e}</span>`, '']), back: pic(a) + `<div class="word long">${t}</div>`, yes: `Yes! ${t}`, clue: 'Read it again. Who is it about? And what else is in it?' })) }
  ];

  window.CARDS_DATA = {
    ROUND4: 6, ROUND6: 10,
    DECKS: {
      math: { prefix: 'mathcards', world: 'Number Cards!', logo: '🃏', levels: MATH, other: 'words',
        greet4: 'Number cards! Start at level 1. Look, think, and tap your answer.', greet6: 'Number cards! Pick a level. When it gets easy, climb up to the next one!',
        real4: ['🥄', 'Help to set the table! How many spoons do you need? Count them out loud.'], real6: ['🎲', 'Roll two dice, or pull two numbers out of a hat. Add them up, then take the small one away from the big one.'] },
      words: { prefix: 'wordcards', world: 'Word Cards!', logo: '🔤', levels: WORDS, other: 'math',
        greet4: 'Word cards! Start at level 1. Listen, look, and tap your answer.', greet6: 'Word cards! Pick a level. When it gets easy, climb up to the next one!',
        real4: ['👀', 'Go on a sound hunt! Find three things at home that start like your own name.'], real6: ['📖', 'Pick a page in any book. How many words on it can you read all by yourself?'] }
    },
    grown: [
      'Each round has 6 cards at age 4 and 10 cards at age 6. A card that needed a second try comes back once more before the end. There is no timer and no score to lose.',
      'The app remembers which cards were easy, on this device only, and brings the harder ones out more often. This spaced practice works better than going through the same pile in the same order.',
      'A few minutes a day beats one long session. Stop while it is still fun, and stay on a level until most cards feel easy.',
      'Number Cards show dots first, so a child can count to check. From "Up to 20" the dots are behind a "Show me dots" button. Using it is a good strategy, not a mistake.',
      'In Word Cards, Sparky does not read the word aloud until the child has answered. In First Sounds, say the sound yourself, short and clean (the sound at the start of sun, not the letter name).',
      'A child who is starting to read belongs in First Sounds and Short Words. Reading Path teaches the sounds step by step; these cards are for practice.',
      'All Times has every table from 2 to 12, up to 12 times. One table is 12 cards; a tick shows the tables that are finished. The sticker comes from the mixed round. Good order: 2, 10, 5, then 3, 4, 11, then 9, 6, 8, 7, 12.',
      'Paper cards work just as well. Open a level, tap Grown-ups at the bottom, and print them: cut on the lines and fold each card in the middle.'
    ]
  };
})();
