/* Times Table Treehouse! data (window.TIMES_DATA).
   Ages 4 and 6, Canadian English, no em or en dashes.
   Five labs: groups, skip, arrays, easy, grid. Each lab: a guess first
   (WL.guess, one right answer), a hands-on test in index.html, a short
   explanation for each age, a quick check (the round itself in easy and
   grid), then the sticker and a "Your turn, for real!" card.
   No timers, no speed scores. Text here is read aloud: write "times" in
   words; the `sym6` lines are shown with the times sign and spoken in words.
   The grid lab remembers lit leaves in localStorage "wonderLabTimesGrid". */
window.TIMES_DATA = (function () {
  'use strict';

  const GREET4 = 'Welcome to the Times Table Treehouse! Fill nests with eggs, hop along the path with Froggy, and count leaves in rows. Tap a picture to start!';
  const GREET6 = 'Welcome to the Times Table Treehouse! Make equal groups, skip count, build arrays, learn the easy tables, and light up every leaf on the times table tree. Guess first, then test it!';

  const LABS = [
    {
      id: 'groups',
      name: 'Nests of Eggs',
      emoji: '🐣',
      colour: '#65a30d',
      sticker: { emoji: '🐣', name: 'Nest Counter' },
      age4: {
        guess: {
          q: '3 nests. Each nest has 2 eggs. How many eggs are there in all?',
          choices: [['5️⃣', '5 eggs'], ['6️⃣', '6 eggs'], ['8️⃣', '8 eggs']],
          answer: 1
        },
        title: 'Equal Groups',
        text: 'Each nest has the same number of eggs. That makes equal groups. 3 groups of 2 is 6 eggs!'
      },
      age6: {
        guess: {
          q: '4 nests. Each nest has 3 eggs. How many eggs are there in all?',
          choices: [['🥚', '7 eggs'], ['🥚', '12 eggs'], ['🥚', '10 eggs']],
          answer: 1
        },
        title: 'Groups Of Means Times',
        text: '4 groups of 3 is 12. We can say it as 4 times 3 is 12. The first number tells how many groups. The second number tells how many are in each group.'
      },
      sym6: ['4 × 3 = 12', '5 × 2 = 10', '3 × 5 = 15'],
      realEmoji: '🧦',
      real4: 'Find equal groups at home with a grown-up: socks in pairs, wheels on toy cars, eggs in a carton. Count them!',
      real6: 'Go on an equal groups hunt with a grown-up: pairs of shoes, wheels on toy cars, legs on chairs. Say each one as groups of, like 3 groups of 4.',
      home: null
    },
    {
      id: 'skip',
      name: 'Hop and Count',
      emoji: '🐸',
      colour: '#16a34a',
      sticker: { emoji: '🐸', name: 'Skip Counter' },
      age4: {
        guess: {
          q: 'One hand has 5 fingers. How many fingers are on 2 hands?',
          choices: [['✋', '7 fingers'], ['✋', '10 fingers'], ['✋', '12 fingers']],
          answer: 1
        },
        title: 'Big Hops Count Fast',
        text: 'Counting by 5s is like counting whole hands: 5, 10, 15, 20. Counting by 2s is like counting pairs of socks. Counting by 10s counts all your fingers at once!'
      },
      age6: {
        guess: {
          q: 'Count by 5s: 5, 10, 15, 20. What number comes next?',
          choices: [['🐸', '21'], ['🐸', '25'], ['🐸', '30']],
          answer: 1
        },
        title: 'Skip Counting Is a Times Table',
        text: 'Skip counting is a times table in disguise. Count by 5s three times: 5, 10, 15. So 3 times 5 is 15. Counting by 3s and 4s works the same way.'
      },
      sym6: ['3 × 5 = 15', '6 × 3 = 18', '6 × 4 = 24'],
      realEmoji: '🖐️',
      real4: 'With your family, count everyone\'s fingers by 5s and toes by 10s. How many fingers does your family have?',
      real6: 'Clap and count by 2s with a grown-up: 2, 4, 6, all the way to 20. Then try the 5s and the 10s. What pattern do you hear?',
      home: null
    },
    {
      id: 'arrays',
      name: 'Rows of Eggs',
      emoji: '🧇',
      colour: '#0891b2',
      sticker: { emoji: '🧇', name: 'Turn Around Trick' },
      age4: {
        guess: {
          q: 'This egg box has 2 rows of 3 eggs. If we turn the box around, will there be more eggs, fewer eggs, or the same?',
          choices: [['⬆️', 'More eggs'], ['⬇️', 'Fewer eggs'], ['🤝', 'The same']],
          answer: 2
        },
        title: 'Turn It, Same Eggs',
        text: 'Eggs in rows make an array. Turn the box and the rows look different, but no egg came or went. 2 rows of 3 is 6, and 3 rows of 2 is 6 too!'
      },
      age6: {
        guess: {
          q: 'An egg box has 2 rows of 6 eggs. Turn it around and it has 6 rows of 2. More eggs, fewer eggs, or the same?',
          choices: [['⬆️', 'More eggs'], ['⬇️', 'Fewer eggs'], ['🤝', 'The same']],
          answer: 2
        },
        title: 'The Turn Around Trick',
        text: '2 times 6 and 6 times 2 are both 12. Turning an array never changes how many there are. So when you know one fact, you know its turn around too. That nearly halves the facts to learn!'
      },
      sym6: ['2 × 6 = 6 × 2', '3 × 4 = 4 × 3'],
      realEmoji: '🥄',
      real4: 'Find arrays at home: a muffin tin, an egg carton, a window with panes. Count the rows with a grown-up.',
      real6: 'Make an array with spoons or toy blocks: 3 rows of 4. Count it. Now turn it so it is 4 rows of 3. Is it the same number?',
      home: null
    },
    {
      id: 'easy',
      name: 'Easy Tables',
      emoji: '✋',
      colour: '#ca8a04',
      sticker: { emoji: '✋', name: 'Easy Tables Star' },
      age4: {
        guess: {
          q: 'Socks come in pairs. How many socks are in 3 pairs?',
          choices: [['🧦', '4 socks'], ['🧦', '6 socks'], ['🧦', '5 socks']],
          answer: 1
        },
        title: 'Twos, Fives and Tens',
        text: 'Count pairs by 2s, hands by 5s, and two hands by 10s. These are the easy tables!'
      },
      age6: {
        guess: {
          q: 'Here is the 5 times table: 5, 10, 15, 20, 25. What do the answers always end with?',
          choices: [['5️⃣', 'A 0 or a 5'], ['🎲', 'Any number'], ['0️⃣', 'Always a 0']],
          answer: 0
        },
        title: 'Patterns Make It Easy',
        text: 'The 2s are doubles: 2 times 7 is 7 and 7, which is 14. The 5s always end in 0 or 5. The 10s are the number with a zero on the end: 10 times 6 is 60.'
      },
      sym6: ['2 × 7 = 7 + 7', '5 × 7 = 35', '10 × 6 = 60'],
      realEmoji: '🧦',
      real4: 'Find pairs of socks in the laundry with a grown-up. Count them by 2s: 2, 4, 6!',
      real6: 'Clap the 5s with a grown-up: 5, 10, 15, all the way to 50. Then try the 2s and the 10s. Which pattern is your favourite?',
      home: null
    },
    {
      id: 'grid',
      name: 'Treehouse Leaves',
      emoji: '🌳',
      colour: '#15803d',
      sticker: { emoji: '🌳', name: 'Leaf Lighter' },
      age4: {
        guess: {
          q: 'Leaves grow in rows of 5. There are 3 rows. How many leaves?',
          choices: [['🍃', '8 leaves'], ['🍃', '15 leaves'], ['🍃', '10 leaves']],
          answer: 1
        },
        title: 'Count Leaves by Rows',
        text: 'When leaves grow in rows of 5, count by 5s: 5, 10, 15. Rows of 2, count by 2s. Rows of 10, count by 10s!'
      },
      age6: {
        guess: {
          q: '2 times 6 is 12. The 4s are double the 2s. So what is 4 times 6?',
          choices: [['🍃', '14'], ['🍃', '24'], ['🍃', '18']],
          answer: 1
        },
        title: 'A Trick for Every Table',
        text: 'The 4s are double the 2s, and the 8s are double the 4s. The 9s are the 10s take away one group, and their digits add up to 9. The 6s are the 5s and one more group. Every leaf you light is a fact you know!'
      },
      sym6: ['4 × 6 = 12 + 12', '9 × 4 = 40 − 4'],
      realEmoji: '🥄',
      real4: 'Lay out spoons in rows of 2 with a grown-up. Count them by 2s.',
      real6: 'Ask a grown-up to pick a times fact for you. Build it with spoons or blocks in rows, then count to check. Then teach a grown-up the 9s trick!',
      home: null
    }
  ];

  return { GREET4, GREET6, LABS };
})();
