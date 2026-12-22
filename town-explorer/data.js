/* How Towns Work! data (Civil Infrastructure: Zambia vs. Canada/US).
   Canadian English, zero em/en dashes, age 4 and age 6, Scientist Loop. */
(function () {
  'use strict';

  const SYSTEMS = [
    {
      id: 'power', emoji: '⚡', name: 'Power & Wires', short: 'Power', colour: '#d97706',
      pinX: 88, pinY: 74,
      zmTitle: 'Big river dams + overhead poles',
      zmDetail: 'Most grid power in Zambia comes from giant river dams like Kariba and Kafue Gorge, sent along tall poles. In dry years when rivers drop, power can be rationed, so many homes keep backup solar!',
      naTitle: 'Mixed grid + buried winter wires',
      naDetail: 'Canada and the US mix water dams (like Niagara), wind, solar, natural gas, and nuclear plants across linked grids. Snowy neighbourhoods often bury wires underground to guard against ice storms!',
      sticker: { id: 'power', emoji: '⚡', name: 'Power Grid Engineer' },
      home: { id: 'static-balloon', label: 'Make Static Electric Zaps at Home!' },
      predict: { q: 'Electricity starts super strong at a big dam far away. What steps it down before your house?', choices: [['📦', 'A transformer box'], ['〰️', 'Thinner metal wires'], ['🔌', 'A wall plug switch']], answer: 0 },
      try4: 'Look outside with a grown-up. Do the power wires near your home hang high on poles, or hide underground? Remember: never touch poles, wires, or outlets!',
      try6: 'On a walk with a grown-up, spot power poles or green ground transformer boxes near your street. Count how many you see, and always stay well back from them!',
      tryEmoji: '⚡',
      check4: { q: 'What makes the big wheel in the dam spin?', choices: [['💧', 'Rushing water'], ['🌬️', 'Strong wind'], ['⛽', 'A gas engine']], answer: 0, hint: 'The dam sits in a river.' },
      check6: { q: 'Why do many cold towns put their wires underground?', choices: [['🛡️', 'To keep ice off them'], ['📏', 'To make them longer'], ['🐦', 'To stop birds sitting on them']], answer: 0, hint: 'Think about what a winter storm leaves on everything outside.' },
      age4: {
        title: 'From Spinning Water to Your Lights!',
        text: 'Rushing water at a giant dam spins big wheels called turbines to make electricity. The electricity zips along high wires, then a transformer box turns it down so it can run your lights!',
        fact: 'Never touch wall sockets, wires, or transformer boxes. Grown-ups handle plugs and switches so everyone stays safe!',
        steps: [
          'Step 1: Rushing water at a giant dam spins big turbines to make strong electricity!',
          'Step 2: Tall metal towers carry electricity a long way across the countryside.',
          'Step 3: A neighbourhood transformer turns the power down to the right level for your home!'
        ]
      },
      age6: {
        title: 'How Electricity Travels Across a Country',
        text: 'Power plants spin generators using falling river water, wind, or steam. High-voltage lines carry electricity hundreds of kilometres with less energy lost as heat. Near homes, transformers step the voltage down to the level that lights and fridges use. It is still strong enough to hurt, so only grown-ups handle plugs and wires.',
        fact: 'In Zambia, giant hydroelectric dams like Kariba and Kafue Gorge make most of the grid power, so dry seasons can bring load shedding. In Canada and the US, grids blend hydro, wind, solar, gas, and nuclear plants, and many cold towns bury wires underground away from heavy ice.',
        steps: [
          'Step 1: Falling water, wind, or heat spins a generator to produce electricity.',
          'Step 2: High-voltage transmission lines carry power efficiently over hundreds of kilometres.',
          'Step 3: Local transformers step the voltage down to the level home wiring is built for.'
        ]
      }
    },
    {
      id: 'solar', emoji: '☀️', name: 'Home Solar', short: 'Solar', colour: '#ea580c',
      pinX: 292, pinY: 74,
      zmTitle: 'Sunny roofs + big backup batteries',
      zmDetail: 'With bright sunshine most of the year in Zambia, many homes pair rooftop solar panels with an inverter and big batteries so lights, fridges, and water pumps keep going during power cuts!',
      naTitle: 'Grid-tied panels + steep snow roofs',
      naDetail: 'In Canada and the US, home solar is often tied to the town grid (net metering): sending extra summer sunshine to neighbours and pulling power back on dark, snowy winter nights!',
      sticker: { id: 'solar', emoji: '☀️', name: 'Solar Power Pro' },
      home: { id: 'shadow-tracker', label: 'Track Where the Sun Shines Best!' },
      predict: { q: 'During a night power cut, what keeps an off-grid solar home glowing?', choices: [['🔋', 'Stored in batteries'], ['☀️', 'Panels work in dark'], ['💡', 'Bulbs store light']], answer: 0 },
      try4: 'Find a sunny window or yard spot. Hold your hand in the sunshine, then in the shade. Can you feel how much energy the Sun sends down?',
      try6: 'Check which way roofs near you face in the afternoon sun. Solar panels tilt towards the Sun: in Zambia they tilt slightly north, and in Canada they tilt south!',
      tryEmoji: '☀️',
      check4: { q: 'What fills up the battery in the daytime?', choices: [['☀️', 'Sunshine'], ['🌧️', 'Rain'], ['🌬️', 'Wind']], answer: 0, hint: 'The panels on the roof catch it.' },
      check6: { q: 'Which part changes solar power into the kind your fridge uses?', choices: [['🔄', 'The inverter'], ['🔋', 'The battery'], ['💡', 'The light bulb']], answer: 0, hint: 'In the picture, it sits between the roof and the battery.' },
      age4: {
        title: 'Catching Sunshine on Your Roof!',
        text: 'Flat dark solar panels on a roof soak up bright sunlight and turn it straight into electricity, with no noisy engine! Extra daytime power hides inside batteries so your lights still work at night!',
        fact: 'Solar panels have no moving parts at all, so they work silently for more than twenty years!',
        steps: [
          'Step 1: Bright sunlight hits the rooftop solar panels and wakes up tiny electric charges.',
          'Step 2: An inverter box turns solar power into the kind your lights and fridge use.',
          'Step 3: Extra power fills the home battery so lights stay glowing after sunset!'
        ]
      },
      age6: {
        title: 'Turning Sunshine Into Electricity',
        text: 'Solar panels use thin silicon cells that turn sunlight directly into direct-current (DC) electricity. An inverter changes DC into alternating current (AC) for home appliances, while a battery bank stores extra sunshine for nighttime or cloudy hours.',
        fact: 'In sunny Zambia, many homes rely on hybrid solar-and-battery systems to sail smoothly through grid power cuts. In Canada and the US, many rooftop systems share extra summer electricity with the public grid and tilt steeply so winter snow slides off!',
        steps: [
          'Step 1: Sunlight strikes silicon solar cells, creating direct-current (DC) electricity.',
          'Step 2: The inverter converts DC to alternating current (AC) and charges the battery bank.',
          'Step 3: After sunset or during a grid outage, stored battery energy powers the home seamlessly!'
        ]
      }
    },
    {
      id: 'water', emoji: '🚰', name: 'Drinking Water', short: 'Water', colour: '#0284c7',
      pinX: 88, pinY: 162,
      zmTitle: 'Boreholes + tall yard tanks',
      zmDetail: 'Alongside city water plants, many homes in Zambia pump deep underground water from a borehole up into a tall backyard storage tank, so taps still run if town water pauses!',
      naTitle: 'Town water towers + frost-proof pipes',
      naDetail: 'Most Canadian and US town homes get pressured treated water from big municipal plants and giant water towers, through pipes buried deep below the winter frost line so they never freeze!',
      sticker: { id: 'water', emoji: '🚰', name: 'Clean Water Keeper' },
      home: { id: 'walking-water', label: 'Try Walking Water at Home!' },
      predict: { q: 'Why do engineers put big clean water tanks up high on towers or tall stands?', choices: [['⬇️', 'Gravity pushes water down'], ['🧊', 'Keeps the water cold'], ['🌧️', 'Catches rain from sky']], answer: 0 },
      try4: 'Turn a tap on just a tiny trickle, then turn it off right away. Ask a grown-up: where does the clean water in our house come from?',
      try6: 'With a grown-up, trace the water in your home: can you spot a water tank, a water meter, or the main pipe entering the house? Check how high the tank sits!',
      tryEmoji: '🚰',
      check4: { q: 'What cleaned the mud out of the water?', choices: [['🔍', 'The filter'], ['🗼', 'The high tank'], ['🚰', 'The tap']], answer: 0, hint: 'The water went through it before it went up high.' },
      check6: { q: 'What does the sand in the filter do?', choices: [['🟤', 'It catches bits of dirt'], ['🧊', 'It cools the water'], ['🧂', 'It makes the water salty']], answer: 0, hint: 'The water goes in muddy. How does it come out?' },
      age4: {
        title: 'Clean, High, and Ready at the Tap!',
        text: 'Drinking water starts in rivers, lakes, or deep underground rock. Filters clean out mud and tiny germs. Then pumps lift clean water into a tall tank so gravity pushes it right out of your tap!',
        fact: 'Clean water is precious! Turning off the tap while brushing your teeth saves bucketfuls of water every single week.',
        steps: [
          'Step 1: Pumps draw raw water from a river, lake, or deep underground borehole.',
          'Step 2: Layers of sand filters and safe cleaning steps remove mud and invisible germs.',
          'Step 3: Clean water rests in a high tower or yard tank so gravity pushes it to every tap!'
        ]
      },
      age6: {
        title: 'From Aquifer or River to Your Glass',
        text: 'Water engineers collect raw water from surface rivers or deep underground aquifers via boreholes and wells. Settling basins drop heavy dirt, sand filters trap fine particles, and gentle disinfection (like chlorine or UV light) removes harmful microbes before high storage tanks pressurize the pipes.',
        fact: 'In Zambia, many urban and rural homes pair deep private boreholes with elevated yard tanks so gravity keeps water flowing anytime. In northern Canada and the US, town water mains are often buried about 2 metres deep or more, so winter frost cannot freeze and burst the pipes!',
        steps: [
          'Step 1: Collection: pumps pull raw water from an underground aquifer (borehole) or river.',
          'Step 2: Treatment: settling, sand filtration, and disinfection make the water safe to drink.',
          'Step 3: Distribution: elevated towers and tanks use gravity to keep steady water pressure at every tap.'
        ]
      }
    },
    {
      id: 'stormwater', emoji: '🌧️', name: 'Stormwater Drains', short: 'Stormwater', colour: '#0891b2',
      pinX: 292, pinY: 162,
      zmTitle: 'Wide open rainy-season channels',
      zmDetail: 'Tropical downpours in Zambia arrive hard and fast from November to April, so many streets use wide open concrete stormwater channels and road culverts to carry rushing rain away quickly!',
      naTitle: 'Curb grates + buried pipes & ponds',
      naDetail: 'Towns in Canada and the US guide summer rain and spring snowmelt down metal street grates into buried storm pipes, rain gardens, and grassy holding ponds that slow floods down!',
      sticker: { id: 'stormwater', emoji: '🌧️', name: 'Flood Fighter' },
      home: { id: 'soil-wash', label: 'Test Runoff with Soil Wash-Away!' },
      predict: { q: 'Heavy rain pours onto the street. Where does rainwater soak into the ground faster?', choices: [['🌿', 'Grass and soil'], ['🛣️', 'A hard paved road'], ['🤝', 'Both soak the same']], answer: 0 },
      try4: 'Next time it rains, watch from a window or porch. Where does the water flow first? Does it make puddles or race down a drain?',
      try6: 'Walk outside with a grown-up and look at your roof gutters and street drains. Follow the path rainwater takes from your roof all the way to the nearest drain or garden!',
      tryEmoji: '🌧️',
      check4: { q: 'Rain fell on the hard road. Where did it go?', choices: [['💨', 'It raced to the drain'], ['🕳️', 'It soaked into the road'], ['☁️', 'It went back to the cloud']], answer: 0, hint: 'Follow the blue water in the picture.' },
      check6: { q: 'What did the rain garden do to the rushing water?', choices: [['🌿', 'Slowed it and soaked it up'], ['🏎️', 'Made it race faster'], ['🧊', 'Turned it into ice']], answer: 0, hint: 'Think about what a big sponge does.' },
      age4: {
        title: 'Giving Rainwater a Safe Path!',
        text: 'Grass and dirt drink up rainwater like a sponge. Hard roofs and roads cannot soak it up, so rain rushes fast! Engineers build gutters, drains, and green gardens to guide rainwater safely away.',
        fact: 'Never play near fast-moving storm drains or flooded ditches after heavy rain. Always stay safe with a grown-up!',
        steps: [
          'Step 1: Heavy rain bounces off hard roofs and paved streets instead of soaking in.',
          'Step 2: Gutters, roadside channels, and storm grates catch rushing runoff before it floods.',
          'Step 3: Green rain gardens and holding ponds slow the water so it soaks cleanly into the earth!'
        ]
      },
      age6: {
        title: 'Managing Runoff Without Flooding',
        text: 'Paved roads and roofs are impermeable, meaning water cannot pass through them, so storms create fast surface runoff. Civil engineers design gutters, culverts, storm drains, and vegetated retention basins to slow water down, filter out road grit, and stop neighbourhood flooding.',
        fact: 'In Zambia, intense tropical cloudbursts require wide open concrete roadside channels that move huge volumes of rainwater fast and are easy to clear. In Canada and the US, storm drains run underground below freezing air and often empty into grassy ponds built to hold both summer storms and melting spring snow.',
        steps: [
          'Step 1: Impermeable roofs and roads turn heavy downpours into fast-moving surface runoff.',
          'Step 2: Open channels or buried storm sewers safely route water away from homes and streets.',
          'Step 3: Rain gardens and retention ponds slow runoff, trapping grit so cleaner water rejoins rivers.'
        ]
      }
    },
    {
      id: 'wastewater', emoji: '🚽', name: 'Sewers & Septic', short: 'Wastewater', colour: '#059669',
      pinX: 88, pinY: 248,
      zmTitle: 'Home septic tanks + sunlit ponds',
      zmDetail: 'Many Zambian homes outside central sewer lines use a buried septic tank and soakaway pit (kept far from drinking boreholes!), while city sewers often clean water in big sunlit stabilization ponds!',
      naTitle: 'Deep city sewers + rural drainfields',
      naDetail: 'Most Canadian and US city homes connect to deep underground sanitary sewers leading to heated indoor treatment plants, while countryside and cottage homes use buried septic tanks and gravel drainfields!',
      sticker: { id: 'wastewater', emoji: '🚽', name: 'Clean Pipes Hero' },
      home: { id: 'glitter-germs', label: 'See Why Clean Hands Matter with Glitter Germs!' },
      predict: { q: 'What tiny invisible helpers break down waste inside septic tanks and water plants?', choices: [['🦠', 'Helpful good bacteria'], ['🧼', 'Blocks of strong soap'], ['🔥', 'Boiling hot water']], answer: 0 },
      try4: 'Next time you wash your hands, listen to the water swirl down the drain. Remember: only pee, poo, and toilet paper go in the toilet, never toys or wipes!',
      try6: 'Ask a grown-up whether your home uses a town sewer pipe or a buried septic tank! Talk about why drinking water pipes and wastewater pipes are ALWAYS kept completely separate.',
      tryEmoji: '🧼',
      check4: { q: 'Where does the water go when you flush?', choices: [['🏛️', 'To a place that cleans it'], ['🚰', 'Back to the kitchen tap'], ['🛁', 'Into the bathtub']], answer: 0, hint: 'Good bacteria are waiting there to help.' },
      check6: { q: 'After the septic tank, what filters the water?', choices: [['🪨', 'Gravel and soil'], ['🧼', 'Soap and bubbles'], ['🕸️', 'A metal net']], answer: 0, hint: 'It is under the ground, all around the pipe.' },
      age4: {
        title: 'Where Does Used Water Go?',
        text: 'Soapy bath water and toilet water travel away in their own pipes, never touching clean drinking water! They go either to a big cleaning plant or to a buried home septic tank, where helpful good bacteria help clean it!',
        fact: 'Only flush pee, poo, and toilet paper! Wipes, cooking grease, and toys can clog both town sewers and home septic tanks.',
        steps: [
          'Step 1: Used water from sinks, tubs, and toilets flows away in its own sealed drain pipe.',
          'Step 2: In a town sewer plant or a home septic tank, heavy bits settle to the bottom.',
          'Step 3: Helpful good bacteria and gravel-and-soil filters clean the water safely back to nature!'
        ]
      },
      age6: {
        title: 'Sewers and Septic Tanks',
        text: 'Sanitary wastewater must stay strictly separate from drinking water. Municipal sewers pipe used water from whole towns to a treatment plant (with screens, settling tanks, and helpful microbes). Homes without town sewers use a buried watertight septic tank where solids settle and bacteria digest waste, then liquid trickles through gravel and soil in a soakaway or drainfield for final natural filtering.',
        fact: 'In warm Zambia, municipal plants often use shallow sunlit stabilization ponds where sunshine, algae, and bacteria work together, while suburban homes rely on septic tanks and soakaways placed safely far away from boreholes. In cold Canada and the US, urban treatment happens inside heated buildings and rural homes use buried frost-protected septic drainfields.',
        steps: [
          'Step 1: Sealed sanitary drains carry wastewater safely away from clean water supply lines.',
          'Step 2: Municipal sewers lead to town plants or sunlit ponds; off-sewer homes use buried septic tanks.',
          'Step 3: Settling, helpful bacteria, and natural soil-gravel filtering return clean water safely to the earth.'
        ]
      }
    },
    {
      id: 'roads', emoji: '🌉', name: 'Roads & Bridges', short: 'Roads', colour: '#6366f1',
      pinX: 292, pinY: 248,
      zmTitle: 'Hot-sun tarmac + rainy-season culverts',
      zmDetail: 'Engineers in Zambia build roads to handle hot sunshine and heavy tropical rains, with deep drainage culverts and sturdy river bridges, plus packed red laterite gravel roads in rural areas!',
      naTitle: 'Freeze-thaw roads + expansion bridges',
      naDetail: 'In Canada and the US, cold winters and spring thaws break roads into bumpy potholes! Bridges use metal teeth (expansion joints) to grow in summer and shrink in winter!',
      sticker: { id: 'roads', emoji: '🌉', name: 'Bridge Builder' },
      home: { id: 'paper-bridge', label: 'Build a Real Paper Bridge at Home!' },
      predict: { q: 'Water gets into a tiny road crack and freezes into ice in winter. What happens to the crack?', choices: [['💥', 'Ice pushes it wider'], ['🧊', 'Ice shrinks it smaller'], ['➖', 'Stays the same']], answer: 0 },
      try4: 'Stack two books with a gap between them and lay a flat sheet of paper across. Now fold the paper like a zigzag fan and try again! Which bridge holds a toy car?',
      try6: 'Next time you ride in a car or walk near a bridge, look for triangle shapes in the bridge beams, gravel along the road shoulder, or metal joints across the road deck!',
      tryEmoji: '🌉',
      check4: { q: 'Which shape makes the bridge strong?', choices: [['🔺', 'A triangle'], ['🟦', 'A square'], ['⚪', 'A circle']], answer: 0, hint: 'Look at the yellow lines on the bridge.' },
      check6: { q: 'Why do builders put gravel under the road?', choices: [['💧', 'So rain can drain away'], ['🌱', 'So plants can grow there'], ['🧲', 'So cars stick to the road']], answer: 0, hint: 'Think about a rainy day. The road has to stay firm.' },
      age4: {
        title: 'Layer-Cake Roads and Triangle Bridges!',
        text: 'A strong road is built like a layer cake: packed dirt on the bottom, bumpy gravel in the middle so rain drains away, and smooth black top! Bridges use strong triangles and arches to hold heavy trucks!',
        fact: 'Triangles make super strong bridges, because a triangle cannot squish out of shape the way a square can!',
        steps: [
          'Step 1: Builders pack down firm earth and crushed gravel so rainwater drains under the road.',
          'Step 2: Smooth tarmac or concrete seals the top so bikes, buses, and trucks roll smoothly.',
          'Step 3: Strong triangle trusses and arches carry roads safely over wide rivers and valleys!'
        ]
      },
      age6: {
        title: 'Engineering Roads for Climate and Weight',
        text: 'Civil engineers build roads in layers: a compacted subgrade, a crushed-stone base that spreads heavy truck loads and drains water, and an asphalt or concrete surface. Bridges spread weight into solid piers using arches, cables, and rigid triangle trusses.',
        fact: 'Climate shapes every road! In Zambia, engineers focus on drainage culverts so tropical storms do not wash out road bases. In snowy Canada and the US, water expands by nearly one tenth when it freezes inside pavement cracks, creating spring potholes, and bridges need metal expansion joints for big summer-to-winter temperature swings.',
        steps: [
          'Step 1: Layered foundations (earth, crushed gravel, surface) spread heavy loads and shed water.',
          'Step 2: Rigid triangle trusses and arches transfer bridge weight down into sturdy river piers.',
          'Step 3: Drainage culverts protect against tropical washouts; expansion joints handle winter freeze-thaw!'
        ]
      }
    }
  ];

  const QUIZ = [
    { target: 'power', choices: ['power', 'stormwater', 'roads'],
      q4: 'What steps electricity down from tall wires so it can safely light your house?',
      q6: 'Which system uses dams, high-voltage lines, and transformers to bring safe electricity home?',
      hint: 'It powers your lights and starts at giant spinning river turbines.' },
    { target: 'solar', choices: ['solar', 'water', 'wastewater'],
      q4: 'What catches sunshine on a roof and saves extra power in batteries for bedtime?',
      q6: 'Which home system uses silicon roof panels, an inverter, and batteries?',
      hint: 'Look up on a sunny roof!' },
    { target: 'water', choices: ['water', 'stormwater', 'power'],
      q4: 'What lifts clean filtered water into a tall tank so gravity pushes it out of your tap?',
      q6: 'Which system uses boreholes or rivers, sand filters, and elevated tanks to supply taps?',
      hint: 'You pour a glass of it when you are thirsty.' },
    { target: 'stormwater', choices: ['stormwater', 'wastewater', 'solar'],
      q4: 'What guides heavy rain off roads and roofs into drains and gardens so streets do not flood?',
      q6: 'Which system uses roadside channels, street grates, and rain gardens to handle storm runoff?',
      hint: 'It works extra hard during a big tropical downpour or spring snowmelt.' },
    { target: 'wastewater', choices: ['wastewater', 'water', 'roads'],
      q4: 'Where does soapy bath and toilet water go so helpful good bacteria can clean it?',
      q6: 'Which system uses municipal sewers or buried septic tanks and soakaways to clean used water?',
      hint: 'Its pipes stay completely separate from clean drinking water!' },
    { target: 'roads', choices: ['roads', 'power', 'stormwater'],
      q4: 'What uses layer-cake gravel and strong triangle shapes to carry cars over rivers?',
      q6: 'Which civil engineering system battles rainy-season washouts and winter freeze-thaw potholes?',
      hint: 'Cars, buses, and bicycles travel right on top of it.' }
  ];
  const QUIZ_ROUND = 5;
  const QUIZ_REAL = ['🏗️', 'Walk around your home or yard with a grown-up and spot 3 hidden helpers: a tap or water tank, a roof gutter or drain, and a light switch or solar panel!'];

  window.TOWN_DATA = { SYSTEMS, QUIZ, QUIZ_ROUND, QUIZ_REAL };
})();
