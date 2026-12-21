/* Science Heroes data: famous experiments and discoveries, oldest first.
   Each hero has a short story for age 4, a longer one for age 6, a picture
   guess, an interactive scene (see scenes.js, same id), and a link to a
   Home Lab experiment the children can do for real.
   Facts were checked when written (December 2026). Where history is a legend,
   the story says "The story says". Keep it that way when editing. */
window.HEROES = [
{
  id: 'archimedes', name: 'Archimedes', emoji: '🛁', color: '#0ea5e9',
  year: -250, when: 'About 2,250 years ago', place: 'Syracuse, on the island of Sicily',
  title: 'The Bath and the Crown',
  story4: ['The story says Archimedes filled his bath right to the top.', 'Then he started to climb in.', 'What will the water do?'],
  story6: ['The story says a king asked Archimedes a tricky question.', 'Is my new crown made of pure gold, or did someone cheat?', 'Archimedes was not allowed to melt the crown to check.', 'One day he was thinking about it as he climbed into a bath, full to the top.', 'The story says what happened next gave him a brilliant idea.'],
  predict: { q: 'What will the water do when Archimedes climbs in?', choices: [['⬆️', 'Go up and spill'], ['⬇️', 'Go down'], ['😐', 'Stay the same']], answer: 0 },
  doIt: 'Tap to climb in!',
  reveal4: 'The water went up! Archimedes pushed the water out of the way.',
  reveal6: 'Anything you put in water pushes some water out of the way. The story says Archimedes realized he could test the crown by seeing how much water it pushed away, compared with a lump of pure gold.',
  home: 'rising-water'
},
{
  id: 'alhaytham', name: 'Ibn al-Haytham', emoji: '👁️', color: '#f59e0b',
  year: 1015, when: 'About 1,000 years ago', place: 'Cairo, Egypt, in Africa',
  title: 'The Picture in the Dark Room',
  story4: ['Ibn al-Haytham sat in a dark room.', 'Light came in through a tiny hole.', 'And a picture appeared on the wall!'],
  story6: ['Ibn al-Haytham wanted to know how our eyes see.', 'He sat in a dark room with one tiny hole in the wall.', 'Light from outside came in through the hole.', 'On the far wall, a picture of the world outside appeared!', 'He tested his ideas again and again, just like scientists do today.'],
  predict: { q: 'What will the picture of the tree look like?', choices: [['🌳', 'The right way up'], ['🙃', 'Upside down'], ['⬛', 'No picture']], answer: 1 },
  doIt: 'Tap to open the tiny hole!',
  reveal4: 'Upside down! Light goes in straight lines and crosses over in the tiny hole.',
  reveal6: 'Light from the top of the tree travels in a straight line through the hole and lands at the bottom of the wall. Light from the bottom lands at the top. So the picture flips! Your eye works the same way, and your brain turns the picture the right way up.',
  home: 'pinhole-viewer'
},
{
  id: 'galileo', name: 'Galileo', emoji: '🔭', color: '#ef4444',
  year: 1590, when: 'More than 400 years ago', place: 'Pisa, Italy',
  title: 'The Great Ball Drop',
  story4: ['Galileo climbed a tall tower.', 'He had a heavy ball and a light ball.', 'He let go of both at the same time!'],
  story6: ['Long ago, people believed heavy things always fall faster than light things.', 'Galileo was not so sure, so he decided to test it.', 'The story says he climbed the Leaning Tower of Pisa with two balls, one heavy and one light.', 'He let go of both at exactly the same time.', 'Everyone watched to see which would land first.'],
  predict: { q: 'Which ball will land first?', choices: [['🏋️', 'The heavy ball'], ['🪶', 'The light ball'], ['🤝', 'Both together']], answer: 2 },
  doIt: 'Tap to drop the balls!',
  reveal4: 'Both together! Heavy and light things fall at the same speed.',
  reveal6: 'Gravity pulls heavy and light things down at the same speed. Only air slows down light, floaty things like feathers. In 1971 an astronaut dropped a hammer and a feather on the Moon, where there is no air. They landed together!',
  home: 'ball-drop'
},
{
  id: 'hooke', name: 'Robert Hooke', emoji: '🔬', color: '#64748b',
  year: 1665, when: 'About 360 years ago', place: 'London, England',
  title: 'The Flea Up Close',
  story4: ['Robert Hooke looked through a microscope.', 'It is a tube with special glass inside.', 'He looked at a tiny flea.'],
  story6: ['Robert Hooke used a microscope, a tube with special glass lenses.', 'He wanted a closer look at things too small to see well.', 'He looked at a flea, a little jumping bug smaller than a grain of rice.', 'He drew exactly what he saw, in a big book for everyone to see.', 'He also looked at cork and saw tiny boxes. He called them cells.'],
  predict: { q: 'What will a tiny flea look like through the microscope?', choices: [['⚫', 'Just a tiny dot'], ['🔍', 'A big hairy bug'], ['🌫️', 'Blurry and blank']], answer: 1 },
  doIt: 'Tap to zoom in!',
  reveal4: 'A giant hairy bug! Microscopes help us see tiny things.',
  reveal6: 'Through the microscope the flea had armour, spiky hairs and claws. People were amazed by the drawing. Hooke also gave cells their name. Cells are the tiny building blocks of every living thing, including you!',
  home: 'bug-hunt'
},
{
  id: 'newton', name: 'Isaac Newton', emoji: '🔺', color: '#8b5cf6',
  year: 1666, when: 'About 360 years ago', place: 'England',
  title: 'The Beam of Sunlight',
  story4: ['Isaac Newton had a glass triangle called a prism.', 'He shone sunlight through it.', 'What came out?'],
  story6: ['Isaac Newton made his room dark and let in one beam of sunlight.', 'He put a glass triangle, called a prism, in the beam.', 'People thought white sunlight was just one plain colour.', 'Newton wanted to find out what was hiding inside it.', 'What do you think came out the other side?'],
  predict: { q: 'What will come out of the prism?', choices: [['⬜', 'White light'], ['🌈', 'A rainbow'], ['🌑', 'Darkness']], answer: 1 },
  doIt: 'Tap to let the sunlight in!',
  reveal4: 'A rainbow! Sunlight has all the colours hiding inside it.',
  reveal6: 'White sunlight is really all the colours mixed together. The prism bends each colour by a different amount, so they spread out. Newton even used a second prism to mix the colours back into white light!',
  home: 'rainbow-glass'
},
{
  id: 'franklin', name: 'Benjamin Franklin', emoji: '⚡', color: '#475569',
  year: 1752, when: 'About 275 years ago', place: 'Philadelphia, USA',
  title: 'Catching Lightning Safely',
  story4: ['Benjamin Franklin wondered: is lightning a giant spark?', 'He had an idea: a metal rod on the roof!', 'Never fly a kite in a storm. It is very dangerous.'],
  story6: ['Benjamin Franklin wondered whether lightning was a giant electric spark.', 'The story says he flew a kite in a storm to test it. That was very dangerous: never fly a kite near a storm or power lines!', 'His idea was a lightning rod: a metal rod on top of a building, joined to a long metal wire.', 'Now a storm is coming to the house.', 'Lightning hits the metal rod. Where will the electricity go?'],
  predict: { q: 'Lightning hits the metal rod. Where will the electricity go?', choices: [['⬇️', 'Down wire into ground'], ['🏠', 'Into the house'], ['☁️', 'Back up to cloud']], answer: 0 },
  doIt: 'Tap to make lightning!',
  reveal4: 'Down into the ground! The rod gives lightning a safe path, so the house stays safe.',
  reveal6: 'Electricity flows easily through metal. The lightning rod gives it a safe path down the wire into the ground, instead of through the house. Lightning rods still protect tall buildings today. If you hear thunder, go indoors!',
  home: 'static-balloon'
},
{
  id: 'montgolfier', name: 'The Montgolfier Brothers', emoji: '🎈', color: '#2563eb',
  year: 1783, when: 'About 240 years ago', place: 'Versailles, France',
  title: 'The First Balloon Passengers',
  story4: ['Two brothers made a giant balloon.', 'The passengers were a sheep, a duck and a rooster!', 'They lit a fire underneath.'],
  story6: ['Two brothers, Joseph and Etienne Montgolfier, made a giant balloon from cloth and paper.', 'Nobody knew if it was safe up in the sky.', 'So the first passengers were a sheep, a duck and a rooster!', 'The King of France came to watch.', 'They lit a fire under the balloon. What do you think happened?'],
  predict: { q: 'When the air inside gets hot, what will the balloon do?', choices: [['⬆️', 'Float up'], ['⬇️', 'Stay on the ground'], ['💥', 'Pop right away']], answer: 0 },
  doIt: 'Tap the fire three times!',
  reveal4: 'Up, up and away! Hot air is lighter, so the balloon floated.',
  reveal6: 'Hot air spreads out and becomes lighter than the cool air around it, so it rises and lifts the balloon. The animals flew for about eight minutes and landed safely. Two months later, the first people flew in a Montgolfier balloon!',
  home: 'balloon-bottle'
},
{
  id: 'anning', name: 'Mary Anning', emoji: '🦴', color: '#a16207',
  year: 1811, when: 'About 215 years ago', place: 'Lyme Regis, England',
  title: 'The Skeleton in the Cliff',
  story4: ['Mary Anning loved hunting for fossils.', 'One day she found a giant skeleton in a cliff!', 'Let\'s help Mary dig!'],
  story6: ['Mary Anning lived by the sea, under tall crumbly cliffs.', 'She and her brother Joseph hunted for fossils to sell.', 'When Mary was twelve, Joseph found a giant skull. A year later, Mary dug out the rest of the skeleton.', 'It was longer than a car, with a long snout and enormous eyes!', 'Nobody had ever seen an animal like it. Can you help Mary dig it out?'],
  predict: { q: 'Mary\'s skeleton has flippers. Where do you think it lived?', choices: [['🌊', 'In the sea'], ['🌳', 'In a forest'], ['☁️', 'In the sky']], answer: 0 },
  doIt: 'Tap the rocks to dig!',
  reveal4: 'In the sea! It was an ichthyosaur, a sea reptile with flippers.',
  reveal6: 'It was an ichthyosaur, which means fish lizard. It swam in the sea at the same time as the dinosaurs lived on land. Mary found many more fossils and became one of the most famous fossil hunters ever.',
  home: 'fossil-prints'
},
{
  id: 'pasteur', name: 'Louis Pasteur', emoji: '⚗️', color: '#0d9488',
  year: 1859, when: 'About 165 years ago', place: 'Paris, France',
  title: 'The Swan-Neck Soup',
  story4: ['Louis Pasteur boiled soup in two round glass bottles. Scientists call them flasks.', 'One had a straight neck. One had a curly neck, like a swan!', 'Which soup will stay fresh?'],
  story6: ['Long ago, many people thought germs just appeared out of nowhere in old food.', 'Louis Pasteur did not believe it, so he tested it.', 'He boiled soup in two flasks to make it clean. A flask is a glass bottle that scientists use, often with a round bottom and a long, thin neck.', 'One flask had a straight neck. The other had a long curly neck, like a swan.', 'Then he waited. Which soup would go bad?'],
  predict: { q: 'Which soup will stay clear and fresh?', choices: [['🧪', 'The straight neck'], ['🦢', 'The curly swan neck'], ['🤝', 'Both go cloudy']], answer: 1 },
  doIt: 'Tap to wait three days!',
  reveal4: 'The curly neck! Germs from the air got stuck in the bend, so the soup stayed clean.',
  reveal6: 'Germs float in the air on specks of dust. In the straight flask they fell into the soup, and it went cloudy. In the swan neck, the dust got trapped in the curve. So germs come from somewhere: they do not just appear. Pasteur also found that gentle heating kills germs in drinks. We still do it to milk, and call it pasteurizing.',
  home: 'glitter-germs'
},
{
  id: 'wright', name: 'The Wright Brothers', emoji: '✈️', color: '#0891b2',
  year: 1903, when: 'About 120 years ago', place: 'Kitty Hawk, North Carolina, USA',
  title: 'The First Airplane Flight',
  story4: ['The Wright brothers built an airplane.', 'Orville lay on the wing to fly it.', 'Brrrm! Off they go!'],
  story6: ['Orville and Wilbur Wright fixed bicycles, but they dreamed of flying.', 'For years they tested kites and gliders, changing them again and again.', 'Then they built a plane with an engine and two propellers.', 'On a cold, windy morning, Orville lay on the wing to fly it, and Wilbur ran alongside.', 'How long do you think the very first flight lasted?'],
  predict: { q: 'How long did the very first flight last?', choices: [['⏱️', '12 seconds'], ['🕐', 'One hour'], ['📅', 'A whole day']], answer: 0 },
  doIt: 'Tap to start the engine!',
  reveal4: 'Just 12 seconds! But nobody had ever done it before, and it changed the world.',
  reveal6: 'The first flight lasted 12 seconds and went about 37 metres, shorter than a soccer field. They flew four times that day, and the longest flight was 59 seconds. Now giant planes fly all around the world.',
  home: 'paper-planes'
},
{
  id: 'fleming', name: 'Alexander Fleming', emoji: '🧫', color: '#16a34a',
  year: 1928, when: 'About 100 years ago', place: 'London, England',
  title: 'The Messy Dish',
  story4: ['Alexander Fleming grew germs in a dish.', 'He went on vacation and left a mess.', 'Fluffy mould grew in the dish!'],
  story6: ['Alexander Fleming grew germs in little glass dishes.', 'Before he went on vacation, he left some dishes on his bench.', 'When he came back, fluffy mould was growing in one dish.', 'He looked closely at the germs around the mould.', 'Something surprising had happened!'],
  predict: { q: 'What happened to the germs next to the mould?', choices: [['🦠', 'They grew bigger'], ['✨', 'They went away'], ['➖', 'Stayed the same']], answer: 1 },
  doIt: 'Tap the mould!',
  reveal4: 'The germs went away! The mould made a germ-fighting juice.',
  reveal6: 'The mould made a juice that stopped the germs growing. Fleming called it penicillin. Other scientists later turned it into a medicine, and it has saved millions of lives. Sometimes a messy mistake leads to a great discovery!',
  home: 'scaredy-pepper'
},
{
  id: 'goodall', name: 'Jane Goodall', emoji: '🌳', color: '#15803d',
  year: 1960, when: 'About 65 years ago', place: 'Gombe, Tanzania, next door to Zambia',
  title: 'The Chimp and the Long Grass',
  story4: ['Jane Goodall watched chimpanzees in the forest.', 'A chimp picked up a long piece of grass.', 'What will he do with it?'],
  story6: ['Jane Goodall went to the forests of Tanzania to watch chimpanzees.', 'At first the chimps ran away, but Jane was patient and came back every day.', 'One day she saw a chimp she called David Greybeard, sitting by a termite mound.', 'He picked a long piece of grass and pulled off the leaves.', 'What do you think he did with it?'],
  predict: { q: 'What will the chimp do with the long grass?', choices: [['🐜', 'Catch a termite snack'], ['🌿', 'Weave a grass bed'], ['🐵', 'Scratch its back']], answer: 0 },
  doIt: 'Tap the grass to go fishing!',
  reveal4: 'A termite snack! Yum! The chimp used the grass as a tool.',
  reveal6: 'He poked the grass into the termite mound, the termites grabbed on, and he pulled it out and ate them! People used to think only humans made tools. Jane\'s patient watching changed what scientists knew about animals.',
  home: 'bug-hunt'
},
{
  id: 'johnson', name: 'Katherine Johnson', emoji: '🧮', color: '#db2777',
  year: 1962, when: 'About 65 years ago', place: 'Hampton, Virginia, USA',
  title: 'Check the Numbers!',
  story4: ['Katherine Johnson was brilliant at math.', 'An astronaut called John Glenn was going to fly around the Earth.', 'He asked Katherine to check the numbers first!'],
  story6: ['Katherine Johnson loved numbers. At NASA, her job was to work out the paths of spaceships.', 'In 1962, John Glenn was going to fly all the way around the Earth.', 'NASA had new electronic computers, but John Glenn asked for Katherine to check the numbers first.', 'Katherine worked through every number with her desk calculator. They were right!', 'So how does a spaceship stay up and go around the Earth?'],
  predict: { q: 'To go around the Earth, how must the spaceship fly?', choices: [['⬆️', 'Straight up and down'], ['🔄', 'Up, then sideways fast'], ['☁️', 'Slowly above the clouds']], answer: 1 },
  doIt: 'Tap to launch!',
  reveal4: 'Sideways, super fast! The spaceship keeps falling, but it is so fast that it falls all the way around the Earth.',
  reveal6: 'A spaceship that only goes straight up falls straight back down. Going sideways very fast, it keeps falling towards the Earth but keeps missing it, so it circles around. That is called an orbit. John Glenn went around the Earth three times and splashed down safely. Katherine also worked out paths for Apollo 11.',
  home: 'straw-rocket'
},
{
  id: 'apollo', name: 'Apollo 11 Astronauts', emoji: '🚀', color: '#1e293b',
  year: 1969, when: 'About 57 years ago', place: 'The Moon!',
  title: 'Footprints on the Moon',
  story4: ['Astronauts flew a rocket to the Moon!', 'They landed in a spaceship called the Eagle.', 'Then they went for a walk on the Moon!'],
  story6: ['In 1969 a giant rocket blasted off with three astronauts inside.', 'Four days later, Neil Armstrong and Buzz Aldrin landed on the Moon in a small spaceship called the Eagle.', 'Michael Collins stayed behind, flying around and around the Moon.', 'Neil climbed down the ladder and took the very first step on the Moon.', 'His boot left a footprint in the grey Moon dust.'],
  predict: { q: 'What will happen to the footprints on the Moon?', choices: [['💨', 'Blow away in wind'], ['👣', 'Stay a very long time'], ['🌧️', 'Wash away in rain']], answer: 1 },
  doIt: 'Tap the astronaut to walk!',
  reveal4: 'They are still there! There is no wind or rain on the Moon to wipe them away.',
  reveal6: 'The Moon has no air, so there is no wind and no rain. The footprints from 1969 are still there today, and they could last for millions of years. Twelve astronauts have walked on the Moon so far.',
  home: 'moon-craters'
},
{
  id: 'maathai', name: 'Wangari Maathai', emoji: '🌱', color: '#65a30d',
  year: 1977, when: 'About 50 years ago', place: 'Kenya, in East Africa',
  title: 'The Tree Planter',
  story4: ['Wangari Maathai loved the green hills of Kenya.', 'But people were cutting down many of the trees.', 'So she helped people plant new trees!'],
  story6: ['Wangari Maathai grew up in Kenya, among green hills and clear streams.', 'She became a scientist, the first woman in East Africa to earn a doctorate.', 'She saw that many trees had been cut down, and the streams were turning muddy. Why?', 'In 1977 she started helping women plant trees all across Kenya.', 'Rain is coming. Let\'s plant trees on one hill!'],
  predict: { q: 'Rain is coming! Which hill will lose its soil?', choices: [['⛰️', 'The bare hill'], ['🌳', 'The hill with trees'], ['🤝', 'Both lose the same']], answer: 0 },
  doIt: 'Tap the hill three times to plant trees!',
  reveal4: 'The bare hill! Tree roots hold the soil like fingers, so the tree hill stays safe.',
  reveal6: 'Roots grip the soil, and leaves soften the falling rain. Without trees, rain washes soil into the rivers and makes them muddy. Wangari\'s Green Belt Movement has planted more than 51 million trees, and in 2004 she became the first African woman to win the Nobel Peace Prize.',
  home: 'soil-wash'
}
];
