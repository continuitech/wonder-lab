/* Ocean Deep! data (Canadian English, zero em/en dashes, age 4 and age 6). */
(function () {
  'use strict';

  const ZONES = [
    {
      id: 'sunlight', emoji: '🐠', name: 'Sunlight Zone', short: 'Sunlight', colour: '#0284c7',
      depthLabel: '0 to 200 metres', depthShort: '20 m (Warm Surface)', light: 'Bright', temp: '26 C Warm', pressure: '3 atm (Gentle)',
      subY: 41, frameY: 14, frameH: 54,
      sticker: { id: 'sunlight', emoji: '🐠', name: 'Coral Reef Diver' },
      home: { id: 'sink-float', label: 'Try Sink or Float!' },
      age4: {
        title: 'Sunny Splash! Coral Reefs and Whales!',
        text: 'Warm sunshine pours into the top of the ocean. Colourful coral reefs, sea turtles, playful fish, and giant blue whales all swim in this bright blue water!',
        fact: 'Blue whales live in the sea, yet they breathe air just like you! They swim up to the top to blow a big misty spout.',
        steps: [
          'Step 1: Warm sunshine pours down into the top 200 metres of the ocean.',
          'Step 2: Tiny green ocean plants soak up sunlight and puff out fresh oxygen bubbles!',
          'Step 3: Coral reefs, sea turtles, and giant blue whales thrive in this sunny home.'
        ]
      },
      age6: {
        title: 'Epipelagic Sunlight and Ocean Oxygen Makers',
        text: 'Sunlight reaches down to about 200 metres, powering photosynthesis in microscopic floating ocean plants and algae called phytoplankton. They feed the ocean food web and make about half of the oxygen produced on Earth!',
        fact: 'A blue whale can grow about 30 metres long. It is the heaviest animal known to have ever lived on Earth, even heavier than the biggest dinosaurs!',
        steps: [
          'Step 1: Sunlight penetrates 0 to 200 metres, warming surface water and fuelling photosynthesis.',
          'Step 2: Microscopic phytoplankton make about half of the oxygen produced on Earth.',
          'Step 3: Most known ocean life, including coral reefs and air-breathing whales, lives in this sunlit zone.'
        ]
      }
    },
    {
      id: 'twilight', emoji: '🦑', name: 'Twilight Zone', short: 'Twilight', colour: '#1d4ed8',
      depthLabel: '200 to 1,000 metres', depthShort: '600 m (Dim Blue)', light: 'Almost None, Faint Blue', temp: '8 C Chilly', pressure: '60 atm (Heavy)',
      subY: 95, frameY: 68, frameH: 54,
      sticker: { id: 'twilight', emoji: '🦑', name: 'Sonar Navigator' },
      home: { id: 'cup-phone', label: 'Explore Sound Waves (Cup Phone)!' },
      age4: {
        title: 'Dim Blue Twilight and Sonar Pings!',
        text: 'Down here, sunshine fades into a cool blue twilight! Giant squids grow huge eyes as big as dinner plates to see, and our yellow submarine pings sound waves to spot them.',
        fact: 'Every single night, millions of twilight fish and jellies swim up towards the surface for a midnight snack, then swim back down before sunrise!',
        steps: [
          'Step 1: Sunshine fades to dim blue water, too dark for green plants to grow.',
          'Step 2: Ping! Our yellow submarine sends sonar sound waves that bounce off a giant squid!',
          'Step 3: At night, jellies and fish rise upwards together in the great nightly migration.'
        ]
      },
      age6: {
        title: 'Mesopelagic Sonar and the Great Vertical Migration',
        text: 'Between 200 and 1,000 metres, faint blue light is too weak for photosynthesis. Submarines map this dim world using sonar (bouncing sound pulses), while giant squids have eyes about 27 centimetres wide, as big as a dinner plate, to spot faint glows in the dark.',
        fact: 'The nightly upward swim of twilight sea creatures to feed near the surface is the largest daily animal migration on planet Earth!',
        steps: [
          'Step 1: Only faint blue wavelengths reach 200 to 1,000 metres; red light fades near the surface.',
          'Step 2: Sonar emits acoustic pings that echo off sea life and rocky ridges in dim water.',
          'Step 3: Under cover of darkness, billions of twilight creatures migrate upwards to feed safely.'
        ]
      }
    },
    {
      id: 'midnight', emoji: '🔦', name: 'Midnight Zone', short: 'Midnight', colour: '#4338ca',
      depthLabel: '1,000 to 4,000 metres', depthShort: '2,500 m (Pitch Black)', light: '0% Pitch Black', temp: '4 C Fridge Cold', pressure: '250 atm (Huge)',
      subY: 149, frameY: 122, frameH: 54,
      sticker: { id: 'midnight', emoji: '🔦', name: 'Glow Explorer' },
      home: { id: 'pinhole-viewer', label: 'Play With Light (Pinhole Viewer)!' },
      age4: {
        title: 'Glow in the Dark! The Midnight Zone!',
        text: 'Zero sunlight ever reaches down here. It is pitch black all day and all night! Amazing deep-sea animals like the anglerfish make their own magical glowing light.',
        fact: 'A deep-sea anglerfish dangles a glowing fishing lantern right in front of its nose to attract curious snacks in the dark!',
        steps: [
          'Step 1: Below 1,000 metres, total darkness begins. Not a single sunbeam reaches here.',
          'Step 2: Glow! Deep-sea anglerfish and comb jellies shine with living bioluminescent light!',
          'Step 3: Turn submarine headlights off to watch nature\'s underwater light show sparkle.'
        ]
      },
      age6: {
        title: 'Bathypelagic Darkness and Bioluminescence',
        text: 'Below 1,000 metres, zero sunlight penetrates and seawater stays near 4 degrees Celsius. Most animals here use bioluminescence, a chemical light reaction or glowing bacteria inside an anglerfish lure, to hunt or signal.',
        fact: 'Bioluminescent light is cold light: it gives off very little heat, and deep-sea animals mostly glow blue-green because blue travels furthest underwater!',
        steps: [
          'Step 1: Zero sunlight reaches the Bathypelagic Zone (1,000 to 4,000 metres), and water stays cold.',
          'Step 2: Bioluminescence uses special chemistry or glowing bacteria to shine in total darkness.',
          'Step 3: Blue-green glows carry furthest through dark seawater, helping deep animals communicate.'
        ]
      }
    },
    {
      id: 'abyss', emoji: '🌋', name: 'Abyssal Vents', short: 'Abyss', colour: '#ea580c',
      depthLabel: '4,000 to 6,000 metres', depthShort: '4,800 m (Seafloor)', light: '0% Vent Glow Only', temp: '2 C (350 C at Vents!)', pressure: '480 atm (Super Strong!)',
      subY: 203, frameY: 176, frameH: 54,
      sticker: { id: 'abyss', emoji: '🌋', name: 'Vent Scientist' },
      home: { id: 'volcano', label: 'Fizz and Foam Like a Volcano!' },
      age4: {
        title: 'Hot Chimneys on the Dark Ocean Floor!',
        text: 'The deep ocean floor is very cold, and the water is heavy enough to squish a foam cup tiny! Yet hot chimneys on the seafloor bubble up mineral soup that feeds giant red tube worms.',
        fact: 'Ocean scientists tie decorated foam cups to deep-sea submarines. When the sub comes back up, crushing water pressure has shrunk them into cute mini cups!',
        steps: [
          'Step 1: On the dark ocean floor, tall black smoker chimneys gush hot mineral-rich water!',
          'Step 2: Giant red tube worms live happily beside the vents without needing any sunlight.',
          'Step 3: Watch the Pressure Lab! Crushing deep-sea water squeezes a foam cup tiny.'
        ]
      },
      age6: {
        title: 'Hydrothermal Vents, Chemosynthesis and Pressure',
        text: 'Where tectonic plates pull apart on the seafloor, seawater heated by rock above magma shoots out of hydrothermal vents at around 350 degrees Celsius. Most black smokers are 2,000 to 3,500 metres down, and a few are deeper than 4,000 metres. Special bacteria turn vent chemicals into food through chemosynthesis, feeding giant tube worms without sunlight.',
        fact: 'At 480 atmospheres of pressure, air bubbles trapped inside a polystyrene foam cup collapse, shrinking the cup to less than half its original size!',
        steps: [
          'Step 1: Magma beneath spreading seafloor plates heats water inside black smoker chimneys.',
          'Step 2: Chemosynthetic bacteria turn dissolved vent minerals into energy, supporting life with zero sunlight.',
          'Step 3: Around 480 atmospheres of deep pressure crushes air pockets inside foam cups.'
        ]
      }
    },
    {
      id: 'trench', emoji: '🕳️', name: 'Mariana Trench', short: 'Trench', colour: '#7c3aed',
      depthLabel: '6,000 to 10,935 metres', depthShort: '10,935 m (Challenger Deep)', light: '0% Deepest Dark', temp: '2 C Near Freezing', pressure: 'Over 1,000 atm (Extreme!)',
      subY: 258, frameY: 230, frameH: 56,
      sticker: { id: 'trench', emoji: '🕳️', name: 'Trench Champion' },
      home: { id: 'rising-water', label: 'Make the Water Rise with Stones!' },
      age4: {
        title: 'Deepest Place on Earth! Mariana Trench!',
        text: 'Whoa! If you dropped Mount Everest, the tallest mountain on Earth, into the Mariana Trench, its snowy top would still be more than two kilometres underwater! Only super-strong metal submarines visit the bottom.',
        fact: 'At the bottom of Challenger Deep, the water gives a giant squeeze to everything. That is why brave explorers ride in extra-thick, super-strong submarines!',
        steps: [
          'Step 1: Dive all the way down to Challenger Deep, nearly 11 kilometres below the waves!',
          'Step 2: Even Mount Everest (8,849 metres tall) fits inside with over 2 kilometres of ocean above it.',
          'Step 3: Soft Mariana snailfish swim past 8,000 metres, and thick titanium subs explore the very bottom!'
        ]
      },
      age6: {
        title: 'Hadal Zone: Challenger Deep and Extreme Survival',
        text: 'Carved where the Pacific tectonic plate dives under the Mariana plate, Challenger Deep plunges about 10,935 metres, over 2,000 metres deeper than Mount Everest is tall! Snailfish live deeper than 8,000 metres using soft cartilage and no air-filled swim bladder, while tough amphipods and microbes thrive at the very bottom.',
        fact: 'Explorers ride inside thick round titanium spheres because a sphere spreads more than 1,000 atmospheres of pressure evenly all around!',
        steps: [
          'Step 1: Tectonic plate subduction carves the Hadal Trench down to roughly 10,935 metres.',
          'Step 2: Mount Everest (8,849 metres) disappears completely with over 2,000 metres of dark ocean above it.',
          'Step 3: Flexible deep snailfish (past 8,000 m), tiny amphipods, and titanium spheres withstand extreme pressure.'
        ]
      }
    }
  ];

  const QUIZ = [
    {
      target: 'sunlight',
      q4: 'Where do tiny green ocean plants soak up warm sunshine to make fresh oxygen for us?',
      q6: 'In which 0 to 200 metre zone do phytoplankton make about half of Earth\'s oxygen?',
      choices: ['sunlight', 'midnight', 'trench']
    },
    {
      target: 'twilight',
      q4: 'Which dim blue zone has giant squids with dinner-plate eyes and nightly upward fish swims?',
      q6: 'In which Mesopelagic zone do submarines use sonar and billions of animals make the Great Vertical Migration?',
      choices: ['abyss', 'twilight', 'sunlight']
    },
    {
      target: 'midnight',
      q4: 'Where is it pitch black so deep-sea anglerfish dangle their own glowing fishing lights?',
      q6: 'Below 1,000 metres, which zone is home to bioluminescent anglerfish and comb jellies?',
      choices: ['midnight', 'sunlight', 'abyss']
    },
    {
      target: 'abyss',
      q4: 'Where do hot black smoker chimneys feed giant red tube worms and squish foam cups tiny?',
      q6: 'In which zone do chemosynthetic bacteria turn hydrothermal vent minerals into food without sunlight?',
      choices: ['twilight', 'abyss', 'trench']
    },
    {
      target: 'trench',
      q4: 'Which giant underwater canyon is even deeper than Mount Everest is tall?',
      q6: 'Which Hadal trench reaches Challenger Deep at roughly 10,935 metres with more than 1,000 atmospheres of pressure?',
      choices: ['sunlight', 'midnight', 'trench']
    }
  ];

  window.OCEAN_DATA = { ZONES, QUIZ };
})();
