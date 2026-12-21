/* Fraction Kitchen! data (window.FRAC_DATA).
   Ages 4 and 6, Canadian English, no em or en dashes.
   Five labs: half, quarter, third, compare, set. Each lab: a guess first
   (WL.guess, one right answer), a hands-on test in index.html, a short
   explanation for each age, a quick check, then the sticker and a
   "Your turn, for real!" card. Knives and scissors are a grown-up job.
   Text here is read aloud: write fractions in words ("one half"), never
   with a slash, except in the `sym6` lines, which index.html renders as
   stacked fractions and speaks in words. */
window.FRAC_DATA = (function () {
  'use strict';

  const GREET4 = 'Welcome to Fraction Kitchen! Cut sandwiches and pizzas into fair pieces, and share strawberries with your friends. Tap a picture to start!';
  const GREET6 = 'Welcome to Fraction Kitchen! Cut fair halves, quarters and thirds, find out which piece is bigger, and share a bunch of berries. Guess first, then test it!';

  const LABS = [
    {
      id: 'half',
      name: 'Fair Halves',
      emoji: '🥪',
      colour: '#f59e0b',
      sticker: { emoji: '🥪', name: 'Fair Cutter' },
      age4: {
        guess: {
          q: 'Bear and Bunny want to share one sandwich. Where should we cut it so it is fair?',
          choices: [['↕️', 'Right in the middle'], ['⬅️', 'Close to one side'], ['🎲', 'Anywhere is fine']],
          answer: 0
        },
        title: 'Same Size, Fair Share!',
        text: 'A fair cut makes 2 pieces that are the same size. We call them halves. Fold one piece over the other. If they match, they are halves!'
      },
      age6: {
        guess: {
          q: 'Bear and Bunny share one sandwich. Where should the cut go so they each get the same amount?',
          choices: [['↕️', 'Right in the middle'], ['⬅️', 'Close to one side'], ['🎲', 'Anywhere is fine']],
          answer: 0
        },
        title: 'Two Equal Parts Are Halves',
        text: 'Halves are 2 equal parts of one whole. Each part is one half. We write one half with a 1 on top and a 2 below. The 2 means 2 equal parts. The 1 means we take 1 of them. A cut near the side makes one big piece and one small piece, so those pieces are not halves.'
      },
      sym6: ['1/2 + 1/2 = 1 whole'],
      realEmoji: '📄',
      real4: 'With a grown-up, fold a square of paper so the edges match, then open it. Two halves! At lunch, watch a grown-up cut a sandwich in half. Knives are a grown-up job.',
      real6: 'Take two square pieces of paper. Fold one edge to edge, and fold the other corner to corner. Do both make two pieces that match? At lunch, show a grown-up where to cut your sandwich in half. Knives are a grown-up job.',
      home: null
    },
    {
      id: 'quarter',
      name: 'Quarters',
      emoji: '🍕',
      colour: '#ef4444',
      sticker: { emoji: '🍕', name: 'Pizza Quarters' },
      age4: {
        guess: {
          q: 'We cut a pizza in half. Then we cut each half in half again. How many pieces will there be?',
          choices: [['3️⃣', '3 pieces'], ['4️⃣', '4 pieces'], ['6️⃣', '6 pieces']],
          answer: 1
        },
        title: 'Four Fair Pieces',
        text: 'Cut in half, then in half again, and you get 4 pieces that are the same size. Each piece is a quarter. 4 friends can share one pizza!'
      },
      age6: {
        guess: {
          q: 'We cut a pizza in half. Then we cut each half in half again. How many pieces will there be?',
          choices: [['3️⃣', '3 pieces'], ['4️⃣', '4 pieces'], ['6️⃣', '6 pieces']],
          answer: 1
        },
        title: 'Halves of Halves Are Quarters',
        text: 'Half of a half is one quarter. Three quarters means 3 of the 4 equal pieces. Four quarters is the whole pizza!'
      },
      sym6: ['1/4 + 1/4 + 1/4 = 3/4', '4/4 = 1 whole'],
      realEmoji: '📄',
      real4: 'Fold a paper in half, then in half again. Open it up and count the parts with a grown-up. Colour one part: that is a quarter!',
      real6: 'Fold a paper in half, then in half again, and open it. Colour 3 parts. How much is coloured? How much is left?',
      home: null
    },
    {
      id: 'third',
      name: 'Share With Three',
      emoji: '🍫',
      colour: '#a16207',
      sticker: { emoji: '🍫', name: 'Three Way Sharer' },
      age4: {
        guess: {
          q: 'Three friends share one round pizza. Which way of cutting makes 3 fair pieces?',
          choices: [['➖', 'Two cuts across'], ['🎯', 'Three cuts from the middle'], ['✂️', 'One cut down the middle']],
          answer: 1
        },
        title: 'Three Same Size Pieces',
        text: 'Thirds are 3 pieces that are the same size. On a round pizza, cut from the middle out to the edge, 3 times. Two cuts straight across make a big middle piece. On a long chocolate bar, straight cuts can be fair!'
      },
      age6: {
        guess: {
          q: 'Three friends share one round pizza. Which way of cutting makes 3 fair pieces?',
          choices: [['➖', 'Two cuts across'], ['🎯', 'Three cuts from the middle'], ['✂️', 'One cut down the middle']],
          answer: 1
        },
        title: 'Thirds Are Not Cut Like Halves',
        text: 'One cut through the middle makes halves. For thirds, a round pizza needs 3 cuts from the middle to the edge, evenly spaced. Two straight cuts across make the middle piece bigger. Each fair piece is one third, and 2 of them are two thirds.'
      },
      sym6: ['1/3 + 1/3 + 1/3 = 1 whole', '1/3 + 1/3 = 2/3'],
      realEmoji: '🍪',
      real4: 'At snack time, share 6 crackers with 2 other people so all 3 of you get the same. How many crackers each?',
      real6: 'Try to fold a long strip of paper into 3 equal parts. It is tricky! Fold it like a letter, then flatten it. Are the parts the same? Colour two thirds.',
      home: null
    },
    {
      id: 'compare',
      name: 'Bigger or Smaller?',
      emoji: '🥧',
      colour: '#2563eb',
      sticker: { emoji: '🥧', name: 'Piece Judge' },
      age4: {
        guess: {
          q: 'Two friends share one pizza. Four friends share the same size pizza. Who gets the bigger pieces?',
          choices: [['👫', 'The 2 friends'], ['👨‍👩‍👧‍👦', 'The 4 friends'], ['⚖️', 'Same size pieces']],
          answer: 0
        },
        title: 'More Friends, Smaller Pieces',
        text: 'When more friends share the same pizza, each piece gets smaller. A half is bigger than a quarter!'
      },
      age6: {
        guess: {
          q: 'Two pizzas are the same size. One is cut into thirds. One is cut into quarters. Which piece is bigger?',
          choices: [['3️⃣', 'One third'], ['4️⃣', 'One quarter'], ['⚖️', 'They are the same']],
          answer: 0
        },
        title: 'More Pieces, Smaller Pieces',
        text: 'The bottom number tells how many equal pieces the whole is cut into. More pieces means each one is smaller. One third is bigger than one quarter, and one half is bigger than one eighth. Two quarters cover one half exactly: they are the same amount!'
      },
      sym6: ['1/3 is bigger than 1/4', '2/4 = 1/2'],
      realEmoji: '📄',
      real4: 'Fold one paper in half and another paper into quarters. A grown-up cuts out one piece of each. Put one on top of the other. Which piece is bigger?',
      real6: 'Fold 3 same size papers into halves, quarters and eighths. A grown-up cuts out one piece of each. Line them up from biggest to smallest. Can 2 quarters cover one half?',
      home: null
    },
    {
      id: 'set',
      name: 'Share a Bunch',
      emoji: '🍓',
      colour: '#db2777',
      sticker: { emoji: '🍓', name: 'Berry Sharer' },
      age4: {
        guess: {
          q: 'We share 6 strawberries on 2 plates, fair and square. How many go on each plate?',
          choices: [['2️⃣', '2 on each'], ['3️⃣', '3 on each'], ['4️⃣', '4 on each']],
          answer: 1
        },
        title: 'One for You, One for You',
        text: 'To share fairly, give one to each plate, again and again. 6 strawberries on 2 plates is 3 on each plate. Each plate has half!'
      },
      age6: {
        guess: {
          q: 'What is half of 8 strawberries?',
          choices: [['🍓', '2 strawberries'], ['🍓', '4 strawberries'], ['🍓', '6 strawberries']],
          answer: 1
        },
        title: 'A Fraction of a Group',
        text: 'Half of a group means sharing it fairly onto 2 plates. Half of 8 is 4. A quarter of 12 means 4 plates, so 3 on each. A third of 9 means 3 plates, so 3 on each.'
      },
      sym6: ['1/2 of 8 = 4', '1/4 of 12 = 3', '1/3 of 9 = 3'],
      realEmoji: '🍽️',
      real4: 'At snack time, share 8 crackers onto 2 plates: one for you, one for me. Count each plate with a grown-up. Is it fair?',
      real6: 'At snack time, find half of 10 crackers, then a quarter of 8. Share them onto plates to check! A grown-up cuts any food that needs cutting.',
      home: null
    }
  ];

  return { GREET4, GREET6, LABS };
})();
