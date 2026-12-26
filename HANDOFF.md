# Wonder Lab handoff

**Baton:** Claude Code (since 26 Dec 2026): submarine hover fix. Live: `4f4cece`, cache `wonder-lab-v64-2026-12-26`: player pictures chosen on the device, described below. All 30 live pages load clean at tablet and phone sizes, and the player pictures were tested on the live site. Not pushed: this note only.

**Next step:** nothing is half done. Waiting on the owner, all on the real tablet: player pictures, flash cards and captions, the voice wait, the journal's camera, how the voice says the word parts in Tiny Parts, how the boys get on with the new Reading Path on the tablet, his choice of voice, and his recordings of the letter sounds (then build them into Reading Path: see `RECORDED` in `read-explorer/data.js`). Next build when he asks: Reading Path level 19, for book lessons 74 and 75 (long u, qu, x, z, ordinary print). Also worth doing: backlog 9 (self-host the fonts), which stops the one outside request the app makes, to Google Fonts. An Android app was discussed and deferred by the owner on 26 Dec. Test scripts are outside this repo; the full regression (`tap/final.py`) last ran clean on v61 (227 jobs), and v62 to v64 had their affected tests and a live check. The owner's open items are in `ConversationLogs/tasks/TASKS_WonderLab.md` in this folder: local only, ignored by git, never commit it.

**Two accounts and the way on (26 Dec, owner's request; cache v67, NOT pushed):**
- **Accounts:** each player (4 and 6) has his own stickers, guesses, flash cards, mission, finished worlds, reading place, times grid, Dino Roar finds, memory level and journal pages. They live in `state.profiles`; the kit swaps them, so pages keep using `WL.state.stickers` and so on. Worlds with their own localStorage name use `WL.mine(name)` (`OWN_KEYS` in the kit). Progress from before v67 was shared, so both start with a copy. Settings and play time stay shared, on purpose.
- Tapping the other player's picture shows "...'s turn!" and loads the page again, so nothing half done counts for the wrong child (`wl:leaving` fires first; Home Lab pays a waiting gold sticker then). Names, pictures and "Start ... again" for one child are in the grown-up corner.
- **The way on:** after every sticker and every quiz one big button leads to the next lab this player has not done, and after a finished world to the next world (`FLOW`, `whatNext()`, `offerNext()` in the kit). It never moves by itself. Home Lab, Science Heroes, flash cards and Reading Path have their own next step.
- **Sparky stays the guide;** the player's icon marks what is his: his turn, his guess, his sticker.
- Fixed on the way: "listen first" had never covered the main buttons of Dino Roar and Solar Zoom (they have no `#app`).
- Tests: `wonder-lab-tests/players/accounts.py`.

**Owner's reports, 26 Dec (cache v66, NOT pushed):**
- **The old question stayed on screen** (reported on Rockets and Skaters, true in every lab): once answered, the first question shrinks to one line, "Your guess: ...", and opens again with the explanation (`.guess-first.done` and `.shown`).
- **The instruction did not move on** in about 24 of 66 labs: after each test it now names the next step and rings its button (`guideTick()` in the kit: by itself for `#lab-btns`, with `<body data-guide>` for `#ctl`; a lab with its own instructions sets `data-own` on `#lab-cue`). For pick-then-go labs the ring moves on to the go button. Rockets and Skaters asks its own question for the skateboard, the balloon and the swimmer. Test: `wonder-lab-tests/listen/next.py`.
- **Captions are in the top banner** now, in place of the title while Sparky talks; on a phone they have a strip under the buttons. Over a pop-up they sit at the top, or at the bottom if the pop-up reaches that high.
- **The submarine could not hover** (`float-explorer/`): "listen first" locked its controls while it kept moving. Its controls now have `data-nowait`, there is a Hover button at both ages (or tap the submarine), and it moves more slowly. Test: `wonder-lab-tests/listen/sub.py`.
- **Answers hidden while Sparky asked:** the check question at the end was below the screen in about 50 labs on a phone and a few on a tablet. The page now follows the voice in every world (`follow()` in the kit): a question slides into view with all its answers, unless somebody has just scrolled by hand. Measured in 133 questions at 412x760 and 1280x690: none hidden. Test: `wonder-lab-tests/listen/seen.sh`.

**Player pictures (26 Dec, owner's request; live, cache v64):** in the grown-up corner a grown-up can choose a picture for each age from the device, drag and zoom it into a square, and type the name Sparky says ("... mode!"). It replaces the drawn hero in the top bar, Home Lab, the journal and the flash cards. Kept in `state.players` (a 160 px square) in this browser only, never uploaded; "Clear all stickers" leaves it alone. Never put such a picture in this public repository. Test: `wonder-lab-tests/players/play.py`.

**Flash cards, captions and updates (26 Dec, owner's request; live, cache v62):**
- **Flash cards** (`cards-explorer/`, one page, two decks, two hub tiles): Number Cards (`#math`, stickers `mathcards:*`: count, add, take, ten, twenty, times, alltimes) on the Maths island and Word Cards (`#words`, stickers `wordcards:*`: sounds, short, blend, long, sight, sent) on the Reading island. A round is 6 cards at age 4 and 10 at age 6. A card that needed a second try comes back once. `WL.state.cards` keeps how easy each card was, so harder ones come first. Printing is behind the gate. Level 7, All Times, has every table from 2 to 12, up to 12 times: a picker, 12 cards a table (6 at age 4) and a tick when it is finished; the sticker comes from "Mix them all". The sticker comes from finishing a round, with no extra check question, on purpose.
- **Captions** (`showCaption` in the kit): Sparky's words, lit up as he says them, only when they are not already on the screen. Off in Reading Path and Tricky Words (they would give the answer away). Switch in the grown-up corner (`settings.captions`).
- **Updates:** before v61 a tablet could run a new page with old scripts for one visit, and could miss an update for a while. Now our own pages, scripts and styles are network first (3 seconds, then the saved copy), the app looks for a new version on every open, and an untouched page reloads itself once when one arrives. `wonder-lab-tests/cards/upgrade.py` tests it. Keep `if (WL.x)` guards on new kit functions called from a page until v61 has been out for a while.
- **Age icons:** v62 has a Triceratops (4) and a T. rex (6). v63 (live) replaces them with our own heroes, Star Flyer (4) and Turbo Racer (6). The owner asked for Sonic and Superman; those belong to other companies and this site is public, so these are original designs. The 4 year old must not look or sound like the baby.

**Owner's requests, 26 Dec (live, cache v60):**
- **Follow the Drop, Make a Cloud:** when the last drops have joined, the drop falls as rain by itself (it used to wait for a tap with nothing left to join). Changing the air with the thermometer also makes it fall by itself, as snow or rain. "Fall again" is only for repeats.
- **Follow the Drop, Out of the Sea:** a fourth test. After the rain is caught, a microscope shows sea water (salt) and rain water (none) side by side. Sparky says that real dissolved salt is too small to see, so it is drawn big.
- **Listen first, at the end too:** while Sparky reads the summary, the check question's answers, links and buttons wait, and tapping another line does not cut him off (`SUMMARY` in `shared/wonder.js`).
- **New player icons:** a Triceratops in shades (age 4; the owner asked that it not look like a baby) and a spiky T. rex in shades (age 6), drawn in `shared/wonder.js` as `WL.ageIcon(4)` and `WL.ageIcon(6)`. Use these, not the chick and T. rex emoji, for the ages.

**Tiny Parts! (25 Dec, owner's request; live, cache v58):** a new world (`parts-explorer/`) on the Mix and Change island. One idea: small parts join to make something new, atoms into molecules and word parts into words.
- **Build a Molecule** (`parts:molecule`): water, oxygen, carbon dioxide, and methane at age 6. **Smelly Molecules** (`parts:smell`): peel an orange, then a fan, then a lid. **Number Words** (`parts:number`): uni, bi, tri with cycle, and octopus at age 6. **The Word Machine** (`parts:tools`): tele or micro with scope or phone, four real words. **Dinosaur Names** (`parts:dinos`): stego, brachio, tyranno, and tri-cerat-ops at age 6.
- Every part has a picture and is read aloud, so a child who cannot read yet can play. `spoken()` in the kit has pronunciations for the parts.
- Checked against published sources: the four dinosaur names, telescope, microscope, telephone, microphone, model colours, how smells spread. From general knowledge: octopus, rhinoceros, hippopotamus, the origin of "atom", the number of kinds of atom.
- **Tests:** all five labs, both ages, tablet and phone, by tapping objects and by buttons; the hub, the voice rule and offline. Not tested: how the real voice says the word parts.

**Owner's requests, 25 Dec (live, cache v57):**
- **Listen first (every world):** while Sparky is reading, the buttons that move an activity on are dimmed and wait for him. Answers, Back, Home, sound, age and "hear it again" never wait, and pulling the Moon with a finger does not wait either. With the sound off nothing waits; a stuck voice lets go by itself. The switch is in the grown-up corner, on by default (`settings.waitVoice`). The list of buttons is `LISTEN` in `shared/wonder.js`; a new kind of step button needs `data-listen`.
- **Build-a-Volcano:** a cutaway volcano shows the magma and the gas bubbles inside. Picture cards replace the text buttons (runny or sticky, a little gas or lots of gas), and the same pictures are used in the guess and in the four "mixes tested". Each mix has its own eruption. Fixed: sticky magma with little gas now makes a lava dome (it used to say lava fountains).
- **Water Cycle (Weather Makers):** one loop in four steps, following one drop: warm the sea, cool it up high, make it rain, run to the sea. Steps go in order, the arrows stay, and the drop goes round once more at the end. The opening line no longer gives the answer away.
- **Moon Shapes:** at full Moon a small side view, and Sparky, explain why it is usually not an eclipse (the tilted path misses Earth's shadow), for both ages. Full regression on v57: 218 jobs, all pass first time. Not tested: the wait with a real voice on a real tablet.

**Scientist Journal (25 Dec, live, cache v56):** `shared/journal.js`, used by Home Lab and the hub.
- After "Find out why", a yellow card offers "Photo or drawing". The gold sticker comes first if it is still waiting. The page keeps the picture, the date, the age badge, the guess and what the child saw. No sticker for it, on purpose: the page is the reward.
- Also opened from the Home Lab list ("My journal"), from an experiment already done for real ("Add to my journal"), and from the top of the sticker book.
- **Photo:** the app's own camera screen, rear camera. If the camera is refused, missing, stops or never starts, it offers the device's camera or picture chooser. Photos are redrawn before saving, which drops location data.
- **Drawing:** 8 colours, 2 pens, eraser, undo, two fingers at once. A drawing closed by accident is still there until the child leaves the page.
- **Private:** IndexedDB `wonderLabJournal`, this browser only, never sent. Clearing browser data deletes it. Save a copy and Delete are behind the gate; "Delete every journal page" is in the grown-up corner. "Clear all stickers" leaves the journal alone.
- Play time does not count while a page is being made.
- **Tests:** ages 4 and 6, tablet and phone: photo, camera refused or dying, camera off afterwards, drawing, turning the screen, full device, reload, offline, save, delete; nothing sent. The full regression of every world passes (214 jobs; one test had the old cache name written in it, fixed and rerun). Not tested: a real camera, a real tablet, a child, the real voice.

**Moon Magic (25 Dec, owner's request):** four labs on the Earth and Space island. All share one picture of the Sun, Earth and Moon (left) and what a child sees from the ground (right), and the child moves the Moon.
- **Moon Shapes** (`moon:shapes`): tap or pull the Moon around Earth and the shape changes as it goes, then a photo hunt (make the same Moon as Sparky's picture). Age 6 also tests whether Earth's shadow makes the shapes (it does not).
- **Sun Hides** (`moon:sun`): bring the Moon closer until it looks as big as the Sun, slide it across (dark sky, corona, birds go to roost), find the 2 safe ways to watch. Age 6: six months from the side, five misses and one hit, because the path is tilted. The rule "Never look right at the Sun" is always on screen and read first.
- **Moon Turns Red** (`moon:red`): slide the Moon into the shadow, take Earth's air away (black) and put it back (red), wake the family. Age 6: what if Earth was a box? (a straight bite, not a round one).
- **Tides** (`moon:tides`): bring the Moon and the sea bulges, pull the bulge to the beach, spin Earth for one day (two high tides), sail the boat, pick up the shells. Age 6: a bar chart of high tide at four Moons.
- **Tonight's real Moon** on the menu and at the end of Moon Shapes: the shape and where to look, worked out from the date on the device (Meeus; checked against an astronomy library: right to about an hour).
- **It is drawn for Zambia, south of the equator:** we look down from above the South Pole, so the Moon goes around clockwise, a growing Moon is bright on the left, and a thin Moon lies on its back like a smile. Do not "correct" it to the northern pictures. The little Moon emoji are northern, so the lab does not use them for shapes.
- **Solar Zoom:** the Moon Phases Dial is gone (wrong shapes and days). A Moon Magic tile stands in its place, and the old address `solar-explorer/#moon` forwards to Moon Shapes. Solar Zoom has 4 stickers now. A child who earned Moon Watcher keeps it: `moved: true` in the sticker lists means "shown and counted only if earned".
- **Hub:** a five-tile island layout (`.isle-worlds.n5`), and Sparky's welcome no longer runs off the side on a tablet held upright.
- **Facts checked:** NASA, NOAA, Parks Canada and published reports for eclipses, tides, eye safety and animals; eclipse dates, the Moon's tilt and the "where to look" advice were calculated for Zambia. NASA's own tables agree with every eclipse named, and give 3 to 4 minutes of darkness in Zambia in June 2001.
- **Tests:** all four labs, ages 4 and 6, tablet and phone, played by tapping objects, by buttons and by pulling (48 runs); touch, sound off, reduced motion, changing age halfway, leaving halfway, offline, other screen sizes, and that Sparky never talks over himself. Not tested: a real tablet, a child, the real voice.

**Reading Path, reworked (23 Dec):** an independent review found a level could be finished without reading. Now reading makes things happen: wake the letter, feed Nibs, stepping stones, doors, word machine, story theatre, a map that fills up, Robot Orders for two. Unchanged: the teaching order (it follows the book named in the Parent Guide), decodable text (checker: 0 problems), the voice never says a bare letter, the grown-up gate before a sticker, sticker ids. `sound()` in `read-explorer/index.html` plays `./sounds/<id>.mp3` for ids listed in `RECORDED` in `data.js` (empty until the owner records them; each file must then go into `CORE_ASSETS`). Tests: all 27 levels, both ages, tablet and phone sizes. Known and harmless: on a few story stages a prop is partly hidden after its line is done. Open owner questions: a map per child (needs a kit change), and whether the show must be played before the gift.

**In this release:**
- **Tap the thing itself.** Tapping an object in a scene does what its button does, in every world (`WL.sceneTap` in the kit; the salt lab in `float-explorer/` is the pattern). The buttons stay. Objects ready to tap have a still yellow edge.
- **Stricter stickers.** Guess, every test, explanation, one check question, then the sticker (`WL.check`). Exceptions, on purpose: finished quiz and detective rounds, Times Tables "easy" and "grid" (they end in a practice round), Home Lab (done for real: the gold sticker comes after "Find out why"), and Reading Path (the grown-up gate). Earned stickers are kept.
- **Follow the Drop** (`drop-explorer/`), a water cycle world with six labs, on the Earth and Space island.
- **Antigravity's flock drawings** (`7fe927d`, backlog 18): approved, in code and on screen.
- Fixes: a squashed foam cup stays small; labels that hinted at the guess; long answers no longer spill out of their boxes; dead ends in Reading Path, Memory Games and Fraction Kitchen.

**Tests:** every world played to its stickers by tapping the objects, at ages 4 and 6, tablet and phone sizes, plus the hub, the shared kit and all 27 Reading Path levels: no failures. Not tested: a real tablet, real touch, the real voice. One thing to watch: the test browser crashed twice in the Follow the Drop journey with several browsers open, and not again.

**The project moved** on 22 Dec to a folder outside the owner's cloud backup, which was locking files in `.git`. Work only in the new folder.

## Backlog #18: Nature's Teams flock drawings polish (`7fe927d`, Antigravity, 22 Dec 2026)

Addressed all four visual review items from Claude Code's 21 Dec review in `nature-explorer/index.html`:

- **Starlings (`drawStarlingDot`):** Removed glowing yellow discs completely and redrew all 210 starlings as small dark pointed-wing avian silhouettes with curved swept wings and notched tails; in Age-6 Slow Motion Wave mode, banking birds show a fine golden wing-edge outline instead of circles.
- **Peregrine falcon (`drawFalcon`):** Replaced the pointer-like polygon with a true swept-wing crescent peregrine falcon silhouette (slate back, pale chest, dark hood, hooked beak, slender tapered tail) pitched naturally along its dive trajectory (`s.falcon.ang`).
- **Canada geese (`drawGoose`):** Redrew all 7 geese in authentic Canada goose plumage: warm grey-brown feathered bodies and two-tone brown wings with darker flight-feather tips, crisp white rump band, short black tail, long slender black neck and head, and iconic white chin strap / cheek patch (leader identified cleanly by its `Lead #` badge rather than tinting the bird yellow).
- **Fish & starling caption clearance:** Kept fish and starlings strictly bounded above `y = 182..184` (shark centered at `y = 102`) with the bottom canvas pill anchored at `y = 220`, leaving a guaranteed open band so no fish or birds overlap the caption.
- **PWA & docs:** Bumped `sw.js` `CACHE_NAME` to `wonder-lab-v46-2026-12-22` and marked Backlog #18 done in `BACKLOG.md`.
- **Verification:** `tools/check.py` printed `All checks passed.`; browser-verified on `http://127.0.0.1:8765/nature-explorer/index.html?v=46` at **Tablet (`1180x820`)** and **Phone (`375x812`)** across `#lab-vflight`, `#lab-fish`, and `#lab-murmuration` (`0` console errors, `0` horizontal overflow), and directly inspected the mid-dive `#lab-murmuration` slow-motion screenshot showing the peregrine falcon and 210 pointed-wing starlings parting cleanly.
- **Unpushed local commits on `main`:** `6967fc6` (`take baton`), `7fe927d` (Backlog #18 polish). Ready for Claude Code review and owner's go to push.

**What changed on 21 and 22 Dec:** the hub is a subject map (seven islands plus Home Lab and Science Heroes; `AGENTS.md` says how to add a world to an island). New worlds: Forces & Motion, Float or Sink, Hot, Cold & Melting, Mix & Fizz, Fraction Kitchen, Times Table Treehouse. Reading Path now follows the order of the book named in its Parent Guide (First Sounds: lessons 1 to 35; Reading Path: lessons 36 to 73; stickers `read:f1` to `f9` and `read:p1` to `p18`; `read:l40` to `l47` are retired). Full regression passes. Not covered yet: lessons 74 and 75 (long u, qu, x, z, ordinary print). To check on the tablet: how its voice says the reading sounds, and whether every emoji draws. No agent worktrees remain.

## Claude Code review of Antigravity's 21 Dec work (21 Dec 2026)

- **Realistic guesses (`27188a7`): approved.** All 107 data guesses and 12 stage guesses re-read: no silly choices left, one right answer each, real misconceptions. One fix: the snow guess said "Warm rain"; it now asks about a cloud and the air under it, with plain "Rain".
- **Memory Games Echo retry (`21c369f`): approved.**
- **Lifelike flocks (`c974a15`): approved for release; drawing polish for Antigravity next.** The movement teaches the lesson (the school splits round the shark, the starling wave passes bird to bird, the geese take turns), every run stops after about five seconds, and reduced motion gets stills. Still to improve (backlog 18): starlings are plain triangles with glowing discs behind them (draw small dark starling silhouettes with pointed wings, no discs); the falcon looks like a mouse pointer (draw a falcon silhouette); the "Canada geese" are pale white (they have brown bodies, black necks and heads, and a white chin strap); the fish caption covers part of the school (move it clear of the fish).
- **Reading Path (`be25f38`): fixed by Claude Code and merged (`1cf8640`).** A specialist review found the voice would teach letter names ("kay" for k) and a wrong short a, choppy sounding out, phonics marking errors, stories that use sounds not yet taught, a sticker that tapping through could win, and "Lesson 40" numbering and "Direct Instruction" claims that tied it to a published book. Now: the voice says a sound alone only when it is a real word (eye, oh, ooh, shh, are) and otherwise inside a key word ("the first sound in top"); Sound It Out is silent, then "Your turn: say it fast!" and a pause before the word; every word, story line, question and choice is decodable against the stated prerequisites (`BASE` in `data.js`, shown in the Parent Guide); each story line needs "I read it!", and the sticker needs a grown-up to press and hold Yes; levels are named Level 1 to 8 (sticker ids `read:l40` to `read:l47` unchanged). Still open: `WL.award` ignores `sticker.say`, so each level's own sticker line is not spoken (small, shared kit); recorded sound clips would model pure sounds better than any device voice (longer term).

## Reading Path! world (`be25f38`, Antigravity, 21 Dec 2026)

This is Antigravity's original note, kept as written. The world has since been reworked (see the Claude Code review above): the levels are now Level 1 to 8, the method claims are gone, and several words and stories changed.

Created a new shared-kit reading component (`read-explorer/index.html` + `read-explorer/data.js`) starting at the **Lesson 40** milestone and following the **Direct Instruction synthetic-phonics methodology** (100% original decodable words, stories, and scripts; zero copyrighted book text):

- **8 progressive lessons (`l40` to `l47`, 8 stickers `read:l40`..`read:l47`):**
  - Lesson 40: Long `ī` (*kite, bike, time, shine, smile*; story *The Red Kite*)
  - Lesson 41: Long `ō` (*home, boat, rope, road, stone*; story *A Ride Home*)
  - Lesson 42: Joined `ch` (*chip, chin, chat, lunch, bench*; story *Chips for Lunch*)
  - Lesson 43: Long `oo` (*moon, soon, zoo, spoon, broom*; story *To the Moon*)
  - Lesson 44: Joined `er` (*her, fern, term, river, summer*; story *By the River*)
  - Lesson 45: Ending `ing` (*sing, ring, wing, bring, jumping*; story *Singing in the Rain*)
  - Lesson 46: Joined `wh` & `qu` (*whale, wheel, when, quick, quilt*; story *The Quick Whale*)
  - Lesson 47: Joined `ar` (*star, car, park, farm, garden*; story *Stars at the Farm*)
- **Authentic Direct Instruction lesson structure (4 stages per lesson):**
  1. **Sounds Drill:** Continuous hold sounds marked with green ball-and-arrow (`●━━▶`, hold 2 s) vs. quick pop stop sounds marked with orange dot (`•`, no "uh"), plus Parent Coach tips.
  2. **Sound It Out -> Say It Fast!:** Interactive phoneme-chunked blending board with macron long vowels, underlined joined digraphs, dimmed smaller silent helper letters, and a live **Helper Marks / Plain Book Print** toggle. Ball-and-arrow tracking rail slides smoothly sound-to-sound (`Sound It Out`), then zips fast across the word (`Say It Fast!`).
  3. **Decodable Story + Hidden-Until-Read Picture Reveal:** Story illustration stays hidden behind a mystery curtain until all lines are read so eyes decode letters first (tap any single word for a gentle hint), then unveils a bespoke SVG scene for each of the 8 stories plus a shuffled 3-way comprehension question.
  4. **Word Detective + Sticker + Off-Screen Writing:** Listen-and-decode 3-word check (heading does not reveal the target spelling; realistic phonics near-misses with sound clues on wrong picks), `WL.award('read:l40'..'read:l47')`, and `WL.realCard()` off-screen sound/word writing practice.
- **Age 4 vs. Age 6 scaling:** Age 4 blends 3 words and reads 3-line stories; Age 6 blends 5 words, reads 5-line stories, gets deeper comprehension questions, and has one-tap Plain Book Print practice. Includes a `Parent Guide` modal explaining pure sounds and blending.
- **Hub & PWA integration:**
  - `index.html`: Now **19 worlds total** with zero half-empty rows (3 wide featured pillars `Home Lab`, `Science Heroes`, `Reading Path!` spanning 4 cols each on landscape tablet, followed by 16 explorers in 4 full rows of 4; on portrait tablet `Home Lab` spans 2 cols above 9 full rows of 2; 1 col on phone), plus `📖 Reading Path! (X / 8)` in Sticker Book.
  - `sw.js`: Registered `./read-explorer/index.html` and `./read-explorer/data.js`, bumped `CACHE_NAME` to `wonder-lab-v37-2026-12-21`.
  - Updated `AGENTS.md` and `BACKLOG.md`.

### Verification (21 Dec 2026)

- `C:/Python/Python312/python.exe tools/check.py` printed `All checks passed.`
- Browser-verified on `http://127.0.0.1:8765/?v=37` at **Tablet (`1180x820`)** and **Phone (`375x812`)**:
  - `0` console errors, `0` horizontal overflow on Hub (`19` tiles in `[3, 4, 4, 4, 4]` rows), Reading Path menu, and full Lesson 40 playthrough (Sounds -> Blend `kite`/`bike`/`time` -> Hidden-Picture Story + SVG Reveal + Comprehension -> Listen-and-Decode Word Detective -> `Kite Reader` sticker + `#try-real` writing card).
  - Visually inspected `375x812` phone screenshot of Lesson 40 Stage 2 (`k ī t` + dimmed `e` + sound dots + ball-and-arrow rail) and fixed `.st-word` CSS button font inheritance (`font-family/size/weight: inherit`) so story word chips render at full large early-reader size.
- **For Claude Code review:** Check pure-phoneme TTS spoken strings (`read-explorer/data.js`), decodability of every word across Lessons 40 to 47, `.st-word` big-print rendering on Stage 3, plus the earlier unpushed commits (`27188a7`, `c974a15`, `21c369f`). None of these commits have been pushed to `origin/main`.

## Memory Games: Echo retries without auto-replaying the tune (`21c369f`, Antigravity, 21 Dec 2026)

- **`memory-games/index.html`:** On a wrong pad tap in Sparky's Colour & Sound Echo, `echoStep` immediately resets to `0` so the child can retry the pattern right away without waiting or forcing an automatic tune replay. Tapping `Show Again` (or `Play Pattern!`) calls `WL.stop()` first and replays the tune immediately whenever requested.
- **`sw.js`:** Bumped `CACHE_NAME` to `wonder-lab-v36-2026-12-21`.
- **Verified in browser (`http://127.0.0.1:8765/?v=36`) at Tablet (`1180x820`) and Phone (`375x812`):** `0` console errors, `0` horizontal overflow; wrong pad keeps all `.echo-pad` buttons enabled immediately with zero auto-replay across a 2.2 s wait; direct retry advances to Round 2; `Show Again` replays on demand; also verified lowercase `electromagnet` in `magnet-explorer#lab-electromagnet` wraps cleanly clear of the speaker button at `375x812`.

## Realistic guesses across every world + lifelike flocks in Nature's Teams (Antigravity, 21 Dec 2026)

Completed both backlog items requested by the owner and vetted in the brief below:

- **#16 Realistic guess choices, mostly three-way (`27188a7`):**
  - Audited all 107 `predict` guesses across every explorer `data.js`, `home-lab/experiments.js`, and `science-heroes/heroes.js`, plus all 12 inline stage guesses in `dino-explorer/index.html`, `solar-explorer/index.html`, and `earth-shaker/index.html`.
  - Replaced every silly distractor with a realistic misconception children or adults commonly hold, ensured exactly one choice is right (for example, framed off-grid night solar during a power cut, avoided bat navigation overlap, kept "Muddy dark brown" for mixing coloured light), and expanded sensible two-choice guesses to three choices (`98` three-way, `9` strictly binary two-way; `0` labels over 5 words; non-hinting emojis; lowercase `electromagnet` and `hexagons` so long words wrap cleanly on 360 px phones).
- **#17 Lifelike boids fish school, starling murmuration, rotating V-flight geese, and pulse-coupled fireflies in `nature-explorer/index.html` (`c974a15`):**
  - **Fish school (`fish`):** 45 side-on dark-outlined fish running cohesion, alignment, and separation boids rules on a retina-scaled `<canvas>`. Tapping `Feel Water Ripples` highlights lateral-line ripple rings with no boss fish; tapping `Predator Swoops!` sweeps a shark across the school so fish nearest the shark turn first and a fast neighbour-to-neighbour turn wave ripples across the school with bright silver flank flashes.
  - **Starling murmuration (`murmuration`):** 210 dark bird silhouettes tracking their exact 7 closest topological neighbours. `Show 7 Neighbours` spotlights one golden starling with dashed links to its 7 nearest neighbours; `Falcon Dives!` sends a peregrine falcon through the edge so a dark wave ripples bird-to-bird; at Age 6 (`WL.age() === 6`), an extra `Slow Motion Wave` button runs the dive at 0.34x speed with golden wave-front glows so children can trace the wave bird-by-bird.
  - **Birds in a V (`vflight`):** 7 flapping Canada geese in V formation with curling wingtip upwash ribbons (`Show Wing Upwash`) and smooth apex-to-tail leader rotation (`Switch the Leader!`).
  - **Fireflies (`fireflies`):** 32 pulse-coupled fireflies starting out of step (`Start Mixed Up`) and visibly nudging neighbour clocks onto one shared forest beat (`Sync Together!`).
  - **Guardrails:** Every canvas simulation starts ONLY on a button tap (idle stages show a single calm still frame), runs finitely for 4.5 to 6 seconds, then settles and calls `cancelAnimationFrame` (and stops cleanly on navigation or age toggle). When `WL.reducedMotion()` is true, tapping a button draws an annotated Before/After still frame with zero animation loop.
- **`sw.js` & `BACKLOG.md` (`c974a15`):** Bumped `CACHE_NAME` to `wonder-lab-v35-2026-12-21` and marked #16 and #17 done.

### Verification (21 Dec 2026)

- `C:/Python/Python312/python.exe tools/check.py` printed `All checks passed.` (`32 experiments, 15 heroes`).
- Node audit verified all 107 data guesses parse cleanly (`98` three-way, `9` binary two-way, `0` labels over 5 words, all `answer` indices valid).
- Browser-verified on `http://127.0.0.1:8765/?v=35` at **Tablet (`1180x820`)** and **Phone (`375x812`)**:
  - `0` console errors, `0` horizontal overflow on every tested page (`1164.8px` tablet, `360px` phone).
  - Verified live boids canvas motion across `fish`, `murmuration` (including Age-6 `Slow Motion Wave`), `vflight`, and `fireflies`, plus full Scientist Loop completion on `#lab-fish`.
  - Caught and fixed an upward-drift typo in `stepMurm` (`aliY / 7 - b.y` -> `aliY / 7 - b.vy`) plus smooth spring boundary cushions, then re-verified in the browser and inspected both the live `#lab-fish` silver split wave and `#lab-murmuration` slow-motion wave screenshots directly.
  - Spot-checked 3-way `.choice` button wrapping at `375x812` across 6 worlds (`nature`, `builders`, `plant`, `magnet`, `town`, `body`) with zero overflow and zero choice clipping.
- Commits are local on `main` (`3de0366`, `27188a7`, `c974a15`) and have **not** been pushed to `origin/main`.

### Not verified yet (for Claude Code review)

- **`prefers-reduced-motion: reduce` visual check:** The built-in browser tool does not expose `emulateMedia({ reducedMotion: 'reduce' })`, so please test the Before/After reduced-motion still frames in Playwright on `fish`, `murmuration`, `vflight`, and `fireflies`.
- **Fact and misconception vet:** Check every new choice in `27188a7` (exactly one right, realistic misconceptions, lab buttons can rule them out) and rerun the full Playwright suite across all 18 worlds.

## Next for Antigravity: realistic guesses and lifelike flocks (owner's request, 21 Dec 2026; vetted by Claude Code)

The owner asked for two things. Claude Code checked both against the app and the design rules and sharpened them below. Antigravity builds them; Claude Code reviews before any push.

### 1. Every guess offers realistic choices, usually three

**Why:** a silly choice ("One king fish blowing a whistle") is ruled out by laughing, not by thinking, so the guess teaches nothing and the surprise is lost. A wrong choice that a child (or an adult) really believes makes the guess worth making, and the test then changes his mind. That is the Scientist Loop (rule 4) working as intended. Humour belongs in Sparky's lines, not in the choices.

**Rules for every `predict` (and the stage guesses written inside the Dino, Solar and Earth pages):**
- Three choices by default: one right answer and two real misconceptions (things children commonly believe, or a sensible-sounding wrong idea).
- Keep two choices only where the question is truly two-sided (up or down, float or sink, same or opposite way). Where a sensible third exists, add it: "it stays the same" is often the best third choice (heart: faster, slower, stays the same).
- Exactly one choice may be right. Watch for overlaps (bats use echoes to find bugs AND to find their way, so "find their way" cannot be a wrong choice there).
- The lab's own buttons must let the child see each wrong choice fail, not only the right one succeed.
- Choices stay short (five words or fewer), carry a picture, are read aloud, and their emoji must not hint at the answer. Keep the shuffling (`WL.guess` already does it).
- Facts must stay true; legends keep "The story says".

**Where the silly choices are now (107 guesses checked; right answer first):**
- Nature's Teams, all 6: "To draw the letter V in the sky", "One king fish blowing a whistle", "Every single bird in the whole sky" (a real idea, keep), "They read a tiny paper map", "It is time for a hive nap", "A cricket beats a tiny forest drum". Better thirds: fish "They follow the biggest fish at the front", "They all hear one signal at once"; ants "They follow the leader ant", "They see the food from far away"; bees "The flowers are very big", "There are lots of flowers"; fireflies "The biggest firefly sets the beat", "They all start at sunset together".
- Animal Builders, all 5 ("Look at the Moon", "Build giant slides", "High in a tree" is fine, "Right on the road", "Catch airplanes", "Hide in snow", "Wears tiny skates", "Uses soap bubbles", "They like rolling", "Circles melt faster"). Better: termites "Keep the rain out", "A lookout for danger"; spiders "Its feet are sticky too", "It never touches its web".
- Plant Magic, all 5 ("Eat dirt chunks", "Chase bugs", "Make soft beds", "Sing songs", "Float into space", "Turn into glass", "Birds carry it", "Juicy apple first"). Better: leaves "They drink it from the soil", "From the rain on them"; compost "It just dries up", "It stays rubbish forever".
- Magnets & Circuits, 5 ("Melt into water", "Wind blows it North", "Birds pull it", "Battery disappears", "Lightbulb freezes", "Just to look pretty", "To make them heavy", "It floats like a balloon", "It changes colour"). Better: poles "Nothing happens", "Pull together"; compass "The North Pole has iron in it"; electromagnet "Turn it up stronger".
- How Towns Work, 4 ("A giant balloon slows it down", "Moonlight on the roof panels", "To scoop water from clouds", "Hungry little sharks"). Better: power "Thinner wires", "A fuse box"; solar "Panels keep shining at night", "It switches to town power" (careful: grid-tied homes do; word it so only one is right); water "Pumps push it", "It keeps it cold" (only one may be right: tanks use gravity; pumps fill the tank).
- Radar & Sonar, 3 ("Giant glasses", "A bright light", "Sing to trees"). Better: planes "Big telescopes", "Sound echoes"; whales "Big bright eyes", "Smell in the water".
- Sound & Light, 2 ("Drum freezes", "Waves disappear"). "Muddy dark brown" for mixing coloured light is a real misconception from paint: keep it.
- Body Heroes ("Cold snow" for teeth; "Hide from the germs"), Home Lab ("It turns to ice", "Turn black", "It turns rainbow"), Science Heroes ("Paint a picture", "Have a sword fight").
- The 67 two-choice guesses: add a realistic third where one exists (list them with the helper below).
- Dino, Solar and Earth stage guesses live in their `index.html` files (search `WL.guess`): check them too ("Cold ice", "Lots of fire", "Rainbow ribbons", "Green and grassy").

To list every guess with its choices: `node` can load each `data.js` in a `vm` context and print `predict.choices`; Claude Code used such a script on 21 Dec (107 guesses).

### 2. Lifelike fish schools and bird flocks (Nature's Teams)

**Why:** the fish, starling and V-flight pictures are stiff, so the child cannot see the very thing the lab teaches: a whole group turning together with no leader. A picture that moves the way real schools and flocks move shows the rule instead of telling it.

**What to build:**
- **Fish school:** 30 to 60 fish drawn side-on (a real fish shape with a tail fin, in the app's dark-outline style), moving with three simple neighbour rules (keep close, match direction, do not bump: the "boids" model). When the child taps the test button, a shark or barracuda comes in from one side and the school turns away. The turn should start nearest the predator and sweep across the school very fast: real schools look as if they turn in unison, but the turn is a fast wave from neighbour to neighbour, and that is what the lab teaches. Silver sides flash as the fish turn, as real sardines do.
- **Starling murmuration (Sky Swirls):** 150 to 300 birds as small dark shapes following the 6 or 7 nearest neighbours; a falcon dives and a dark wave ripples through the flock as it bends away. Optional at age 6: a "slow motion" button that shows the wave passing bird to bird.
- **Birds in a V:** geese with flapping wings, each bird slightly behind and to the side of the one ahead; the leader drops back and another takes the front, as the lab says.
- **Fireflies (optional, same model):** flashes that start out of step and nudge into sync.

**Guardrails (design rules 8 and 11):**
- Motion runs only when the child taps a test button, for about 4 to 6 seconds, then the group settles. No motion that loops forever on its own, and nothing before the guess that shows the answer (keep the `.pre-hide` pre-guess pattern).
- `prefers-reduced-motion`: show a still "before" and "after" picture instead of the movement.
- Smooth on the Pixel Tablet: one canvas or one SVG per stage, `requestAnimationFrame`, stop the loop when the run ends or the child leaves the lab.
- The Scientist Loop and sticker rules stay as they are (guess, test every button, explain, sticker, real-world card).

### For Claude Code after Antigravity hands back
Fact-check every new choice (exactly one right, each wrong one a real misconception, none silly), check the lab buttons can rule each wrong one out, rerun the lab tests for all worlds at both ages and sizes, and look at the new animations on tablet and phone, with reduced motion too.

## Claude Code review of the six new worlds (20 and 21 Dec 2026)

Radar & Sonar, Simple Machines, Plant Magic, Sound & Light, Animal Builders and Magnets & Circuits, plus the Body teeth and digestion upgrade: two read-only Opus reviews (67 findings), two Opus fix agents, every change re-read by Claude Code. Fixed: safety (swallowed magnets, button batteries, wall outlets, the Sun, termite mounds, beehives, seeds, leaf litter, coins, hinges, kettles, blind cords); wrong teaching (brushing does not fill a cavity, a dentist does; the pulley drawing now matches the physics; termite mounds breathe like a lung, after King, Ocko and Mahadevan 2015, rather than air-condition; the beaver lodge room is dry); answers shown or read before the guess; a phone overflow in the Magnets crane lab. Owner's choices: Home Lab gains Mirror Peek (32 experiments), linked from the Sound & Light mirrors lab; Simple Machines swaps wings for a wheel and axle (a well winch; sticker `machines:wheel`). Tests: every lab and quiz in all 18 worlds at ages 4 and 6, tablet and phone, plus the earlier package scripts, all passing. Owner advice given: 18 worlds is a lot of choice for a 4 year old; consider pausing new worlds or rotating a few.

## Five new worlds: Simple Machines, Plant Magic, Sound & Light, Animal Builders, and Magnets & Circuits (Antigravity, 20 Dec 2026)

Added 5 brand-new shared-kit explorer worlds (25 new Scientist-Loop labs, 5 non-giveaway dashboards, 5 shuffled Detective quizzes, 25 new stickers) in commit **`3f9e404`**, bringing Wonder Lab from 13 to **18 worlds total** (2 wide leading tiles + 4 completely full rows of 4 explorer tiles on a 12-column landscape tablet, 9 full rows of 2 on portrait tablet, 1 column on phone). Built to match all Dec 18 Engagement Overhaul rules (Scientist Loop `WL.guess()` -> unlock `.locked` lab buttons -> test all buttons -> explain -> `WL.award()` -> `WL.realCard()`, locked non-giveaway dashboards before stickers, crisp 2 to 4 word `.choice` labels for 375 px phones, Canadian English, zero em/en dashes, privacy rule naming Zambia rather than a city, and strict child safety guidance):

- **`machines-explorer/` (`data.js` + `index.html`, new):** **Simple Machines!** (`machines:*`, 5 stickers)
  - `#workshop` non-giveaway dashboard, 5 labs (`levers`, `pulleys`, `gears`, `ramps`, `wings`; Home Lab links `ramp-roll` and `paper-planes`), and `#quiz` Machine Detective.
- **`plant-explorer/` (`data.js` + `index.html`, new):** **Plant Magic!** (`plant:*`, 5 stickers)
  - `#garden` non-giveaway dashboard, 5 labs (`seeds`, `roots` featuring Zambian baobabs & Canadian maples, `leaves` photosynthesis, `pollinators`, `compost`; Home Lab links `bean-jar`, `walking-water`, `bug-hunt`, `soil-wash`), and `#quiz` Plant Detective.
- **`waves-explorer/` (`data.js` + `index.html`, new):** **Sound & Light!** (`waves:*`, 5 stickers)
  - `#studio` non-giveaway dashboard, 5 labs (`pitch` with real low/high WebAudio tones + African mbira note, `volume` drum amplitude, `shadows` with never-look-at-the-Sun safety note, `mirrors` periscope reflection, `colourlight` additive RGB mixing; Home Lab links `cup-phone`, `shadow-tracker`, `pinhole-viewer`, `rainbow-glass`), and `#quiz` Wave Detective.
- **`builders-explorer/` (`data.js` + `index.html`, new):** **Animal Builders!** (`builders:*`, 5 stickers)
  - `#wild` non-giveaway dashboard, 5 labs (`termites` Zambian ventilation mounds, `beavers` Canadian dams & underwater-door lodges, `weavers` hanging African grass nests, `spiders` dry spokes vs. sticky spiral silk + calm look-don't-touch safety note, `honeycomb` zero-gap hexagons; Home Lab links `bug-hunt`, `spaghetti-tower`), and `#quiz` Builder Detective.
- **`magnet-explorer/` (`data.js` + `index.html`, new):** **Magnets & Circuits!** (`magnet:*`, 5 stickers)
  - `#labmap` non-giveaway dashboard, 5 labs (`poles` attract/repel with explicit never-put-magnets-in-mouth safety rule, `compass` Earth's magnetic field & Canadian northern auroras, `circuit` safe 1.5V AA battery open vs. closed loop with explicit NEVER touch wall outlets rule, `conductors` copper vs. plastic/rubber safety coats, `electromagnet` switchable crane; Home Lab link `static-balloon`), and `#quiz` Magnet Detective.
- **`index.html`, `shared/wonder.js`, `sw.js`, `AGENTS.md`, `BACKLOG.md`:**
  - Added all 5 sticker arrays, 5 `NEW` world tiles (removing `NEW` from `Radar & Sonar!`), 5 Sticker Book grids, and updated `.worlds` 12-column landscape tablet grid so all 16 explorers sit in 4 even rows of 4.
  - Added pronunciation assists in `shared/wonder.js` (`photosynthesis`, `chlorophyll`, `baobab(s)`, `xylem`, `periscope(s)`, `mbira`, `electromagnet(s)`, `aurora(s)`, `geodynamo`, `tessellate`).
  - Registered all 10 new files in `sw.js` `CORE_ASSETS` and bumped `CACHE_NAME` to `wonder-lab-v31-2026-12-20`.

### Verification (20 Dec 2026)

- `C:/Python/Python312/python.exe tools/check.py` printed `All checks passed.`
- Node validation confirmed all 5 `data.js` files load cleanly and every linked Home Lab `id` exists in `home-lab/experiments.js`.
- Browser-verified on `http://127.0.0.1:8765/?v=31` at both **Tablet (`1180x820`)** and **Phone (`375x812`)**:
  - 0 console errors, 0 uncaught page errors, 0 horizontal overflow on every tested page (`1164.8px` / `1180px` on tablet, `360px` on phone).
  - Verified all 18 Hub tiles (2 wide + 4x4 on landscape tablet) and all 5 new Sticker Book grids.
  - Verified locked pre-sticker non-giveaway dashboards (`3 🔒 + ⭐`), full Scientist Loops, `#try-real` cards, and post-sticker dashboard unlocks across all 5 new worlds, plus shuffled `#quiz` wrong-choice clue + right-choice advance in `machines-explorer`.
  - Visually inspected the `375x812` phone screenshot of `magnet-explorer#lab-poles`: `.choice` buttons fit cleanly inside `375px` with generous padding and zero clipping.
- Commits are local on `main` (`d9c374b`, `4ce01be`, `3380801`, `6740cd9`, `3f9e404`) and have **not** been pushed to `origin/main`.

### Not verified yet (for Claude Code review and real devices)

- **Claude Code fact and safety review:** Review both `4ce01be` (Radar & Sonar + Body Heroes digestion/cavity upgrades) and `3f9e404` (all 5 new worlds: Simple Machines, Plant Magic, Sound & Light, Animal Builders, Magnets & Circuits) for scientific accuracy, child safety wording (magnet swallowing, AA batteries vs. wall outlets, Sun safety, wild animals), and any polish.
- **Real audio listening:** Check the newly added pronunciations (`photosynthesis`, `chlorophyll`, `baobab`, `xylem`, `periscope`, `mbira`, `electromagnet`, `aurora`, `geodynamo`, `tessellate`) and WebAudio pitch/drum tones on real speakers.

### Next step

1. **Claude Code:** Take the baton, fact-check and safety-vet `4ce01be` and `3f9e404`, apply any refinements, and release the baton.
2. **Owner:** Give the go to push `main` to live GitHub Pages once ready!

## Radar & Sonar world + Body Heroes digestion & cavity upgrades (Antigravity, 20 Dec 2026)

Added a new shared-kit **Radar & Sonar!** world (`echo-explorer/`) and upgraded both **Teeth and Cavities** and **Digestion Journey** inside **Body Heroes!** (`body-explorer/`) in commit **`4ce01be`**, built to match all Dec 18 Engagement Overhaul rules (full Scientist Loop with `WL.guess()`, `.pre-hide`, testing every button before explanation and `WL.award()`, `WL.realCard()` off-screen challenges, non-giveaway scanner cards, shuffled 5-question Detective quiz with clues and zero quiz stickers, Canadian English, zero em/en dashes, and privacy rule):

- **`echo-explorer/` (`data.js` + `index.html`, new):** **Radar & Sonar!** (5 stickers `echo:*`):
  - **Wave & Echo Scanner (`#scanner`):** Interactive sky/sea/night cross-section SVG + 4 stacked HTML cards that stay locked (`🔒`) until each lab's sticker is earned (no pre-guess giveaways!).
  - **5 Scientist-Loop Labs:**
    1. **Airplane Radar (`planes`):** Spinning green air traffic radar scope, invisible radio waves at ~300,000 km/s bouncing off an airplane hidden in thick clouds, distance moving the blip to outer/inner rings.
    2. **Weather Radar (`weather-radar`):** White radome bouncing Doppler radio pulses off raindrops and hail (light drizzle -> green echo; heavy rain/hail -> red storm core).
    3. **Ocean Depth Sonar (`depth-sonar`):** Survey ship sending downward sound pings (~1,500 m/s in seawater; half round-trip time gives depth), comparing quick shallow-seamount echoes vs. slower deep-valley echoes.
    4. **Dolphin & Whale Sonar (`whales`):** Toothed whale living echolocation beaming focused clicks through the forehead melon and receiving echoes through the lower jawbone to locate hidden fish in murky/dark water.
    5. **Bat Night Echoes (`bats`):** Ultrasonic calls and rapid feeding buzz tracking flying moths in dark skies, clarifying bats are NOT blind and adding a clear wild-bat safety note (never touch wild bats).
  - **Echo Detective (`#quiz`):** Shuffled 5-question quiz with clues and a real-world clap-for-an-echo challenge.
- **`body-explorer/` (`data.js` + `index.html`, upgraded):**
  - **Teeth and Cavities (`body:teeth`):** Upgraded from 2 buttons to a 3-step interactive Cavity Formation & Protection lab (`1. Sugar + Plaque` -> `2. Acid & Cavity` showing sour bacterial acid softening outer white enamel and forming a dark cavity hole on the cross-section tooth -> `3. Brush + Fluoride!` sweeping plaque/acid away and lighting up a sparkling fluoride shield), preserving all Canadian Dental Association guidance (20 baby teeth, up to 32 grown-up, 2-minute brushing morning and bedtime with a pea-sized dab of fluoride toothpaste, spit it out, grown-up helps).
  - **Digestion Journey (`body:stomach`):** Upgraded to a full 5-stop interactive SVG cutaway (`1. Mouth & Saliva` -> `2. Food Tube / Esophagus` -> `3. Stomach Acid & Churn` -> `4. Small Intestine` absorbing fuel into blood -> `5. Large Intestine` taking water back and packing leftover fibre as waste), with 3 interactive step buttons (`Chew & Swallow`, `Churn & Absorb`, `Water & Waste`) and updated X-Ray Map telemetry cards (`MAP_STATS`).
- **`index.html`, `shared/wonder.js`, `sw.js`, `AGENTS.md`, `BACKLOG.md`:**
  - Added `ECHO_STICKERS` (5), `📡 Radar & Sonar!` (`NEW`) to `WORLDS` (13 worlds total: 2 wide leading tiles + `4 + 4 + 3` balanced rows on a 12-column landscape tablet, zero half-empty rows), and `Radar & Sonar! (X / 5)` to the Hub Sticker Book.
  - Added pronunciation assists in `shared/wonder.js` (`echolocation`, `radome`, `peristalsis`, `chyme`, `esophagus`, `m/s`).
  - Registered `./echo-explorer/index.html` and `./echo-explorer/data.js` in `sw.js` and bumped `CACHE_NAME` to `wonder-lab-v30-2026-12-20`.

### Verification (20 Dec 2026)

- `C:/Python/Python312/python.exe tools/check.py` printed `All checks passed.`
- Node link check verified all Home Lab links in `echo-explorer/data.js` and `body-explorer/data.js`.
- Browser-verified on `http://127.0.0.1:8765/?v=30` at both **Tablet (`1180x820`)** and **Phone (`375x812`)**:
  - 0 console errors, 0 uncaught page errors, 0 horizontal overflow on every tested page.
  - Verified locked pre-sticker scanner cards unlocking after earning `Ocean Echo Listener` (`#lab-whales`), full Scientist Loops on `#lab-teeth` (`#cavity-hole` -> `#fluoride-shield` -> `Sparkle Smile`) and `#lab-stomach` (all 5 digestion stops -> `Tummy Power`), shuffled Echo Detective quiz, 13-tile Hub layout, and visually inspected the `375x812` phone screenshot of `#lab-planes` (shortened the `predict.choices` strings afterwards so choice buttons have generous breathing room on narrow 360 px phones).
- Commits are local on `main` (`d9c374b`, `4ce01be`) and have **not** been pushed to `origin/main`.

### Next step

1. **Claude Code:** Take the baton, fact-check and review `4ce01be` (echo-explorer + body-explorer cavity/digestion upgrades + 13-tile Hub grid), apply any polish, and release the baton.
2. **Owner:** Give the go to push `main` once ready!

## Claude Code review of How Towns Work and Nature's Teams (20 Dec 2026)

Approved, with fixes in `e1d47e0`: household electricity is no longer called "safe"; ant bites and beehives get a warning; a transformer turns the voltage down; frost-line depth, ibis flap timing and the fish "three rules" worded as the evidence supports; the Nature spotter shows each team's secrets only once its lab sticker is earned (it gave every lab's answer away before the guess); three Town comparison lines and the Walking Water link no longer state an answer; plain age 6 titles. Tested every lab and quiz in both worlds at ages 4 and 6, 1280 x 800 and 412 x 915: 424 checks, no errors, no sideways scroll. Hub: two wide tiles, then two rows of five on a landscape tablet (owner's choice).

## Two new worlds: How Towns Work! and Nature's Teams! (Antigravity, 20 Dec 2026)

Added two brand-new shared-kit explorer worlds in commit **`1d1e632`** (`[antigravity] Add How Towns Work (civil infrastructure) and Nature's Teams (natural phenomena) worlds on shared kit`), built to match the full Dec 18 Engagement Overhaul rules (Canadian English, zero em/en dashes, privacy rule naming Zambia rather than a city, full Scientist Loop with `WL.guess()`, `.pre-hide`, testing every button before explanation and `WL.award()`, `WL.realCard()` off-screen challenges, optional 3-step `WL.storyTimer()` stories, shuffled 5-question Detective quizzes with clues and zero quiz stickers, yellow back button, single-row phone header, and `.dash-split` phone-stacking dashboards):

- **`town-explorer/` (`data.js` + `index.html`, new):** **How Towns Work!** (Civil Infrastructure, Zambia vs. Canada/US):
  - **Zambia vs. Canada & US Dashboard (`#compare`):** Interactive cutaway town SVG + Zambia / Canada & US view toggle + stacked HTML comparison cards for all 6 systems.
  - **6 Scientist-Loop Labs (`town:*` stickers):**
    1. **Power & Wires (`power`):** Hydroelectric river dams (Kariba, Kafue Gorge, Niagara), high-voltage lines, step-down transformers, overhead poles vs. winter buried cables, plus power-pole safety line.
    2. **Home Solar (`solar`):** Rooftop silicon solar panels, inverters, home battery banks (Zambia backup battery mode vs. Canada/US grid-tied steep snow-shedding roofs).
    3. **Drinking Water (`water`):** Rivers/aquifers, boreholes, sand filters and disinfection, gravity pressure from elevated tanks (Zambia boreholes + yard stands vs. Canada/US town towers + deep frost-proof pipes).
    4. **Stormwater Drains (`stormwater`):** Impermeable roads vs. soil soak-in, rain gardens, wide open Zambian rainy-season concrete channels vs. Canadian/US curb grates, buried storm pipes, and snowmelt retention ponds.
    5. **Sewers & Septic (`wastewater`):** Strict separation from clean water, helpful good bacteria, municipal sewers and plants (including warm Zambian sunlit stabilization ponds vs. heated indoor northern plants) and home buried septic tanks + gravel soakaways/drainfields (kept far from boreholes), plus flush safety ("only pee, poo, and toilet paper").
    6. **Roads & Bridges (`roads`):** Layer-cake foundations (earth, crushed draining gravel, tarmac), rigid triangle truss bridges, tropical rainy-season culvert washout protection in Zambia vs. winter freeze-thaw potholes and bridge expansion joints in Canada/US.
  - **Town Detective (`#quiz`):** 5 shuffled questions from 6 with clues on wrong picks and a real-world home-walk challenge at the end.
- **`nature-explorer/` (`data.js` + `index.html`, new):** **Nature's Teams!** (Natural Phenomena & Collective Behaviour):
  - **Wild Patterns Spotter Dashboard (`#spotter`):** Interactive panorama SVG (sky, meadow, ocean, night forest) + 4 HTML readout cards (`Team Superpower`, `Who Is Boss?`, `How They Signal`, `Cool Nature Clue`).
  - **6 Scientist-Loop Labs (`nature:*` stickers):**
    1. **Birds in a V (`vflight`):** Wingtip upwash vortices lifting trailing birds, staggered view ahead, rotating leaders so nobody tires out.
    2. **Fish Schools (`fish`):** Local neighbour rules with no boss, vibration-sensing lateral line along each fish's flank, synchronized flash-split confusion effect against swooping predators.
    3. **Sky Swirls (`murmuration`):** Twilight starling murmurations where each bird watches its 6 or 7 closest neighbours, sending turn waves across thousands of birds in milliseconds.
    4. **Ant Highways (`ants`):** Pheromone scent trails, positive feedback causing shorter detours around a rock to build strongest scent automatically, fading when food runs out.
    5. **Bee Waggle Dance (`bees`):** Figure-eight dance inside the hive encoding direction relative to the Sun by angle and distance by waggle duration, with calm distance bee-safety reminder.
    6. **Synced Fireflies (`fireflies`):** Cold bioluminescent light and spontaneous synchronization with zero conductor as each firefly nudges its internal beat to match neighbours.
  - **Nature Team Detective (`#quiz`):** 5 shuffled questions from 6 with clues and an outdoor observation challenge at the end.
- **`index.html`, `shared/wonder.js`, `sw.js`, `AGENTS.md`, `BACKLOG.md`:**
  - Added `TOWN_STICKERS` (6), `NATURE_STICKERS` (6), both `NEW` tiles to `WORLDS` (12 worlds total: 2 wide leading tiles + 10 explorer worlds), and both grids to the Hub Sticker Book.
  - Added pronunciation assists in `shared/wonder.js` (`Kariba`, `Kafue`, `Zambezi`, `murmuration(s)`, `pheromone(s)`, `aquifer(s)`, `laterite`).
  - Added all 4 new files to `CORE_ASSETS` in `sw.js` and bumped `CACHE_NAME` to `wonder-lab-v27-2026-12-20`.

### Verification (20 Dec 2026)

- `C:/Python/Python312/python.exe tools/check.py` printed `All checks passed.`
- Node check confirmed all `home` links in `town-explorer/data.js` and `nature-explorer/data.js` point to valid Home Lab experiments.
- Browser-verified on `http://127.0.0.1:8765/?v=27` (starting from cleared `0` stickers) at both **Tablet (`1180x820`)** and **Phone (`375x812`)**:
  - 0 console errors, 0 uncaught page errors, 0 horizontal overflow on every tested page (`1164.8px` on tablet, `360px` on phone).
  - Played full Scientist Loops end-to-end (`#lab-wastewater` earning `Clean Pipes Hero` and `#lab-vflight` earning `Sky Flock Pilot`), confirmed pre-guess hiding, locked buttons, `.tried` ticks, explanation reveal, sticker award + `#try-real` card, shuffled quizzes with clues, Hub Sticker Book updates (`1 / 6` on each), and stacked 1-column phone dashboards.
  - Visually inspected the `375x812` phone screenshot of `town-explorer#compare` (`Sewers & Septic`) directly and added a clean space in `🇨🇦 / 🇺🇸` so Windows renders `CA / US` cleanly.
- Commits are local on `main` (`72b8c8f`, `1d1e632`) and have **not** been pushed to `origin/main`.

### Not verified yet (for Claude Code review and real devices)

- **Claude Code fact and safety review:** Double-check engineering/science facts and child-friendly wording in `town-explorer/data.js`, `town-explorer/index.html`, `nature-explorer/data.js`, and `nature-explorer/index.html`.
- **Real audio listening:** Check new pronunciations (`Kariba`, `Kafue`, `Zambezi`, `murmuration`, `pheromones`, `aquifers`, `laterite`) on speakers.
- **Hub tile layout check (Owner's call):** With 12 worlds (2 wide + 10 regular), landscape tablet shows 2 wide + 4 + 4 + 2 (no lone tile). Let us know if you want the last 2 tiles wide or left uniform!

### Next step

1. **Claude Code:** Take the baton, fact-check and review `1d1e632`, apply any polish, and release the baton (or push after the owner's go).
2. **Owner:** Give the go to push `main` live once happy!

## Engagement overhaul (Claude Code, 18 Dec 2026)

The owner asked for a complete vet and improvement of the site (engaging activities, the child's own initiative, less passive screen use, a firmer grown-up-set play-time limit). **`AUDIT.md` holds the findings, the fix plan (every box now ticked) and the voice research.** Each package ran as an Opus agent in its own git worktree; Claude Code reviewed every changed fact, faith text and safety line, merged, and bumped `CACHE_NAME` (now v25).

- **Package 1, shared kit:** a grown-up-set play-time limit with a goodbye screen and a rest; quiet repeat stickers; `WL.guess`, `WL.shuffle`, `WL.toast`, `WL.realCard`, `WL.realIdea`, `WL.playPause`. `AGENTS.md` rules 4, 7, 10 and 11.
- **Package 2, Body, Ocean, Weather, Faiths:** every lab runs guess, test every button, explain, sticker, then a "Your turn, for real!" challenge; the lab page and menu tiles hold the answer back until the sticker is owned; quizzes of 5, shuffled, with clues and an end card, no stickers; faith stickers earned by doing, with a kind-deed card per faith; plain titles; one wind story.
- **Package 3, Dino, Solar, Earth:** two-button quizzes need a thoughtful score; builders are tested by predicting, with one clue per failure; detectives give clues on request; finite rounds with no auto-advance; Gravity Jump with true hang times and a cloud platform on Jupiter; a guess before each stage story; Moon, Dig, Feed, Volcano and Inside Earth stickers need a guess and real doing.
- **Package 4, Home Lab and Heroes:** a "Get your things" step; an honest "Did you do it for real?" before the gold sticker and Today's Mission; shuffled guesses; stories and titles that no longer give the answer away; the hero timeline ends.
- **Visual polish:** Sparky redrawn (the owner chose the round-helmet design; the app icon matches); an astronaut with legs; Galileo, the Wright runner, the Solar rocket, rover and Mars drawn; one back button style; phone headers on one row.
- **Final vet:** Fable on the Console API credit ($7.13), all findings checked and fixed (faith wording, safety lines, facts, labels that gave answers away, "66M" read as "66 million").
- **Privacy:** the app names Zambia, not the family's city (owner's choice, 18 Dec).
- **Tests:** 13 Playwright scripts kept in the session scratch folder, all passing on the final `main` (about 4,000 checks: both ages, 1280 x 800 and 412 x 915, no page errors, no sideways scroll).
- **Hub:** Home Lab and Science Heroes lead as two wide tiles, then four by two (owner's choice).
- **Owner decisions still open:** three hook titles (Dancing Raisins, Scaredy Pepper, Magic Milk Fireworks), the Unity Star, the faith kind-deed cards, the voice pilot (free open-weight voices made on the owner's PC; see the voice re-check), and the bigger design choices in `AUDIT.md` section 6.
- **Next for Claude Code:** correct the Android voice tip in the grown-up corner; remove the finished agent worktrees with the owner's OK.
- **Never run `git add -A` in this repo while worktrees exist.** Add explicit paths.

## Ocean Deep: the whole ocean drawn to scale (Claude Code, 18 Dec 2026)

Owner asked for a much more beautiful, bigger, more realistic depth picture showing the full depth of the ocean. The Submarine Depth Dive chart (five equal stripes) is now one tall cross-section **drawn to scale** from the surface to the Challenger Deep, 10,935 m (`DIVE`, `diveSvg()`, `diveNote()` in `ocean-explorer/index.html`):
- The sunlit zone is a thin strip at the top (200 m of 11 km), with sun rays fading below; the water darkens to near black. A kilometre ruler runs down the left.
- Seafloor in true depths: shelf, slope, a mid-ocean ridge with a black smoker at about 2,600 m (most vents are 2,000 to 3,500 m), the abyssal plain at about 4,800 m, and the trench to 10,935 m.
- Life at real depths: scuba diver and reef near the top, blue whale about 150 m, giant squid 600 m, sperm whale 1,250 m, a glowing anglerfish 1,900 m, glowing dots 300 to 3,200 m, snailfish 8,200 m, amphipod at the bottom; marine snow throughout.
- A ghost outline of Mount Everest stands in the trench, its summit at 2,086 m: "Everest would fit, with 2 km of sea on top!"
- The yellow submarine moves to the chosen zone (headlight below 200 m); the chosen zone is lightly highlighted and its label turns yellow. Zone buttons and gauges unchanged.
- A read-aloud note: drawn to scale, the sunny part is a thin skin, and most of the deep ocean has never been seen by people.
- Full size: about 330 x 644 on a phone, 550 x 1073 on a tablet (the child scrolls down through the depths; the gauges stay in view beside it). No errors, no sideways scroll.
- Not to scale sideways (only depth is). The sunlit creatures are small because the zone is thin; the zone buttons and lab pages show them large.

## Owner-reported fixes (Claude Code, 18 Dec 2026)

- **Body Heroes arm was backwards:** on Flex the biceps grew longer and thinner. Now the contracting muscle gets short and fat and its partner long and thin (Flex: biceps short and thick, triceps stretched; Straighten: the reverse), in both the buttons and the story steps.
- **Two Sparkys in Science Heroes:** after a guess, a second robot appeared with "Good guess! Now let's find out." Sparky now answers in the same bubble (`pick()` in `science-heroes/index.html`). Checked on Pasteur, Archimedes and Maathai: one Sparky.
- **Pasteur's swan neck:** the dust fell through the glass. The neck now rises, goes over a hump, down into a U-bend and up to the open end; dust falls in at the open end and settles in the bottom of the U (`S.pasteur` in `scenes.js`). The story now says what a flask is (age 4: "two round glass bottles. Scientists call them flasks"; age 6: "a glass bottle that scientists use, often with a round bottom and a long, thin neck").

## Memory Games made substantially harder (Claude Code, 17 Dec 2026)

Owner: "make the memory games substantially harder, esp for the 6 yo". Medium (the age 6 default) took the biggest step up.

| | Easy (age 4) | Medium (age 6) | Hard |
|---|---|---|---|
| Pair Flip | 4 pairs | 8 pairs | 12 pairs (24 cards) |
| Echo | 3 rounds, 2 to 4 lights, 4 pads | 5 rounds, 3 to 7 lights, 4 pads, quicker | 6 rounds, 4 to 9 lights, 6 pads, quickest |
| What's Missing? | 4 treasures, 3 choices | 6 treasures, 4 choices, they swap places under the cloth | 9 treasures, 5 choices, swap places |

- Each deck now has 12 true cards (added Earth, Telescope, Dino Egg, Star; Crab, Dolphin, Raindrop, Sun; Ear, Muscle, Tree, Ant). Two Echo pads added for Hard (Purple Moon D5, Orange Fish A5, same gentle scale). Tray pool now 19 everyday objects.
- Still no timers, no fail states, Show Again always available, same sticker at every level.
- Tested: all three games played to the end on Hard at 360 and 1180 px, default levels by age and switching checked, no errors. On a landscape tablet the 24-card grid needs a small scroll; portrait fits.

## Memory Games difficulty levels (Claude Code, 17 Dec 2026)

Owner asked for harder Memory Games with a choice of difficulty. A "How tricky?" row (🐣 Easy, 🦊 Medium, 🦁 Hard) sits on the Memory menu and on every game screen (`LEVELS`, `levelRow()`, `bindLevels()` in `memory-games/index.html`). Until someone picks, it follows the age switch (age 4 Easy, age 6 Medium); a pick is remembered in `localStorage.wonderLabMemoryLevel`. Changing level restarts the current game. No timers at any level; the sticker is the same at every level.
- Pair Flip: Easy 3 pairs, Medium 6, Hard 8 (16 cards, 4 columns, cards about 66 px wide on a 360 px phone). Each deck gained two true cards (Fossil, Comet; Shark, Ocean Wave; Eye, Caterpillar), and the cards are now picked at random from the deck so Easy is not always the same three.
- Echo: Easy 3 rounds (2 to 4 lights), Medium 4 (2 to 5), Hard 5 rounds (3 to 7 lights) with a slightly quicker flash.
- What's Missing: Easy 3 treasures, Medium 5, Hard 7 with 4 answer choices.
- Tested at 360 and 1180 px: all three games played to the end on Hard, stickers awarded, defaults by age and level switching checked, no errors, no sideways scroll.

## One Sun, Many Mornings and the Zoroastrian chapter (Claude Code, 17 Dec 2026)

The owner asked for a picture true to Progressive Revelation. The old "Tree of One Light" (and a first "Steps of Light" draft, never pushed) is replaced by **One Sun, Many Mornings** (`faiths-explorer/index.html`: `DAWNS`, `dawnSvg()`, `dawnNote()`):
- One Sun in the sky; along the horizon, the same Sun's dawning points, one per Teacher, each with a dotted arc back to the one Sun: Krishna, Abraham and Moses, Zoroaster, Buddha, Jesus, Muhammad, the Báb and Baháʼuʼlláh. Same size, loosely long ago to today ("Nobody knows the exact dates of the earliest Teachers"), and "More mornings to come". Names only; nobody is depicted.
- Why not a ladder or a tree: the owner asked whether the Abrahamic line is the foundation and others are on "another alignment". In Baháʼí teaching it is one process that came to different peoples in different lands (Shoghi Effendi, God Passes By, ch. VI: Baháʼuʼlláh is to Zoroastrians the promised Sháh Bahrám, to Hindus the return of Krishna, and so on). A single ladder implied one line of descent and a firm order; dawning points across one horizon do not.
- Sikhism has a lantern in the sky lit by the same Sun, not a dawning point (Baháʼís do not count Guru Nanak as a Manifestation); its note says Baháʼís honour him as a holy, saintly teacher.
- The read-aloud note says Baháʼís compare God's great Teachers to the Sun, without quoting ʻAbduʼl-Bahá: the exact "same Sun, different dawning points" wording was not found in a check of Some Answered Questions. Do not add it as a quotation without a verified source.
- **"Ye are the fruits of one tree, and the leaves of one branch"** (Gleanings CXXXII, verified) moved off the faiths picture (it is about the oneness of humanity, not of religions) to the temple page, beside "The earth is but one country, and mankind its citizens" (Gleanings CXVII, verified), both labelled One Humanity.
- **New Zoroastrian chapter** (8th faith, `faiths-explorer/data.js`): Zoroaster in ancient Persia, Ahura Mazda, Asha, the Avesta, good thoughts, good words, good deeds; fire is a sign of purity, not worshipped; Nowruz shared with Baháʼís; Baháʼuʼlláh's descent from Zoroaster and Sháh Bahrám (God Passes By, verified). Its Golden Rule line is a child-friendly wording (the Dadestan-i Denig wording could not be verified). Quiz question, sticker "Good Deeds Flame" (`faith:zoroastrianism`, also on the hub), Home Lab link to Shadow Tracker. The stained-glass windows are now built from one list of 8.
- Tested at 360, 412 and 1180 px, both ages: no errors, no sideways scroll, all 8 picture taps work, notes change with the age.

## Claude Code review of the four-world polish (17 Dec 2026)

**`94e7aae`: approved, pushed with three wording fixes.** None of the earlier fact, safety or faith corrections were lost (checked by searching for every old wrong string). Re-ran the full phone tour at 360 px, both ages: no errors, no sideways scroll. Sticker gating tested in all four worlds: no sticker button until the child taps a lab button (or the story finishes), then it awards correctly. Picture labels went from about 4 to 5 px to about 6.5 to 7.5 px on a 360 px phone: still small on a narrow phone, fine on a tablet, and the meaning is now in the big HTML caption bars. SVG pins under 64 px all have big-button alternatives.
Fixes: whale caption said "Miles" (now "Blue Whale Songs Travel Hundreds of Kilometres!"); the teeth telemetry said "32 grown-up" (now "up to 32", matching the Fable correction); the temple caption mixed the two-wings teaching with the temple locations (now "Like the Lotus Temple in Delhi and the Mother Temple in Kampala, every Baháʼí House of Worship has 9 doors!").

## What changed in the latest session (Antigravity, 17 Dec 2026)

Reviewed Claude Code's `c4b6531` polish on **Memory Games!** (Echo waits for Sparky via `WL.afterSpeech(8000)`, growing non-repeating sequence, tightened fact and choking-safety wording, and Android/iOS TTS tip in `index.html`, all clean) and completed the four-world visual and rule-10 polish list in commit **`94e7aae`** (`[antigravity] Polish four worlds: phone-readable dashboards and labels, earned stickers, organ telemetry, big faith buttons`), preserving all of Claude Code's `a8b266f` and `4f0f4e3` fact, safety, and interfaith wording corrections:

- **Phone-readable dashboards and cutaway labels (Item 1):**
  - Split the top 2-column dashboards in **`body-explorer/index.html`** (X-Ray Body Map), **`ocean-explorer/index.html`** (Submarine Depth Dive), **`weather-explorer/index.html`** (Sky Weather Station + Thunder Flash/Boom stage), and **`faiths-explorer/index.html`** (Tree of One Light + 9-Door Temple and Two Wings) into a responsive `.dash-split` grid (2 columns side-by-side on tablet `>= 680 px`, stacking cleanly into 1 full-width column on phones `< 680 px`) with narrower SVGs (`viewBox="0 0 326..380"`) and big tap-to-hear (`data-say`) HTML readout cards (`18 to 19 px`).
  - Moved cramped top/bottom SVG status banners and notes across all cutaway labs into readable HTML `.stage-bar` and `.stage-note` strips (`16 to 18 px`, tap-to-hear) and enlarged in-diagram SVG labels to bold `13.5 to 16 px` short labels inside `600`-wide viewBoxes.
- **No free stickers, Rule 10 (Item 2):**
  - Gated the `"Collect Sticker!"` / `"Collect Unity Star!"` button across all labs in `body-explorer/`, `ocean-explorer/`, `weather-explorer/`, and `faiths-explorer/` (`renderLab()`, `renderTemple()`, `renderChapter()`). Until unlocked (or already earned), a calm dashed hint pill explains what to do (`"🔒 Try a lab button or finish the story to unlock your sticker!"` or the matching prompt on temple/chapter views); the button unlocks immediately when the 3-step story finishes or when the child taps any interactive lab button.
- **Organ-specific Body X-Ray telemetry + big faith-switcher buttons (Item 3):**
  - Added `MAP_STATS` in `body-explorer/index.html` so all 3 HTML telemetry cards on the X-Ray Body Map update specifically for whichever of the 8 organs is selected.
  - Added a `.pill-row` of 7 big chunky `.btn` faith-switcher buttons (`64 px` tall) right below the stained-glass windows on every `faiths-explorer/index.html` chapter screen.
- **Clean `shared/wonder.js` + `sw.js` cache bump (Item 6):**
  - Removed the 4 unused prototype migration keys (`bodyHeroesStickers`, `oceanDeepStickers`, `weatherMakersStickers`, `worldFaithsStickers`) from `shared/wonder.js`, keeping only the 3 real legacy keys (`dinoRoarStickers`, `solarZoomStickers`, `earthShakerStickers`).
  - Bumped `CACHE_NAME` in `sw.js` to `wonder-lab-v12-2026-12-17`.

### Remaining owner / real-device items

- **Item 4 (Owner's call):** On the Tree of One Light (`faiths-explorer/index.html`), the Baháʼí lantern still sits on the trunk with the other six around it. Easy to change to an even ring if the owner prefers.
- **Item 5 (Real-device check, Backlog 4):** Check how `🪯` (khanda emoji) renders on the family tablet, along with `Riḍván` / `Baháʼuʼlláh` TTS pronunciation and offline airplane-mode caching.

### Verification (17 Dec 2026)

- `C:/Python/Python312/python.exe tools/check.py` printed `All checks passed.`
- Browser-verified on `http://127.0.0.1:8765/` (`?v=12`, starting from 0 stickers) at both **Tablet (`1180x820`)** and **Phone (`375x812`)** across all four worlds:
  - 0 console errors and 0 horizontal overflow on every tested page.
  - Verified 2-column tablet dashboards stacking cleanly to 1 column on 375 px phone, organ-specific Body X-Ray telemetry across Heart / Eyes / Teeth / Bones, locked-then-unlocked sticker gating across all 4 worlds, and all 7 big `64 px`-tall faith-switcher buttons on `faiths-explorer#chapter-bahai`.
  - Visually inspected the final 375 px phone screenshot of `body-explorer#map` (`Teeth`) directly: every pin and all 3 stacked telemetry cards are crisp and legible.
- Commits are local on `main` (`0909ff8`, `94e7aae`) and have **not** been pushed to `origin/main`.

### Next step

1. **Claude Code:** Quick review of `94e7aae` if desired, or **Owner:** decide on Item 4 (Baháʼí lantern ring) and give the go to push `main`.
2. **Owner:** Real-device test on the family phone/tablet (Backlog 4, including `🪯` rendering and offline mode).

## Claude Code review of Memory Games (17 Dec 2026)

**`ffc9d76`: approved, with small fixes in `c4b6531`.** Played all three games to the end in Chrome at 360 px (age 6) and 1180 px (age 4): Pair Flip, Echo and the Tray all award their stickers, no errors, no sideways scroll, big tap targets. Fixes:
- Echo now waits for Sparky to stop talking before it plays the pattern (notes used to play over the voice); the pattern grows by one pad each round (the classic, easier form) and never repeats a pad twice in a row (a repeat is hard for a 4-year-old to see).
- Card facts tightened: "Snow crystals grow with six sides" (not "every"), sea turtles breathe air (they do not stay in the top layer; leatherbacks dive deep), T. rex teeth "as big as bananas". "Acorn" became "Nut" (oaks are rare in Zambia, and 🌰 is a chestnut). The off-screen tray game says "big objects" (small ones are a choking risk at 4).
- Grown-ups voice tip: owner found no Natural voices on the Pixel tablet. The tip now says Edge on Windows has the Natural voices, and on Android or iPhone the voice is chosen in the device's text-to-speech settings, with the menu path.
- Testing note: Playwright's normal click times out on pulsing buttons (`#tray-cover`); use a JS `.click()` in tests. Not a bug for children.

The 16 Dec "Left for Antigravity" polish list below still stands (phone picture labels, free stickers in the four worlds).

## What changed in the latest session (Antigravity, 17 Dec 2026)

Added a brand-new shared-kit **Memory Games!** world in commit **`ffc9d76`** (`[antigravity] Add Memory Games world on shared kit (Pairs, Echo, Missing Tray)`), following all Wonder Lab rules (Canadian English, zero Tailwind CDN, zero em/en dashes, big 64 px+ tap targets, calm zero-fail / zero-timer gameplay, stickers earned only by finishing a game, `WL.say` / `WL.sayChoices`, `WL.award`, and `pushState` Back navigation).

- **`memory-games/data.js` (new):** Data for 5 collectible stickers (`pairs-dino`, `pairs-ocean`, `pairs-body`, `echo`, `tray`), 3 science-themed flip-card decks (6 true fact cards per deck: Dinos and Space, Ocean and Weather, Body and Nature, aligned with Claude Code's earlier fact checks such as Saturn >250 moons, blue whale heaviest animal, octopus 3 hearts, six-sided snow crystals), 4 Colour and Sound Echo musical pads (`C5`, `E5`, `G5`, `C6` with distinct colours and shapes), and 10 everyday science/nature treasures for the Missing Tray game.
- **`memory-games/index.html` (new):** Big picture menu plus 3 focused memory games scaled by `WL.age()`:
  1. **Picture Pair Flip (`#pairs-<deck>`):** Age 4 plays 3 pairs (6 big cards, 3x2 grid); Age 6 plays 6 pairs (12 cards, 4x3 on tablet / 3x4 on phone). Every flip speaks the card name; matches speak a short true science fact; mismatches encourage ("Good peek! Remember where they hide!") and flip back calmly. Completing a deck awards its sticker (`memory:pairs-dino`, `memory:pairs-ocean`, `memory:pairs-body`).
  2. **Colour and Sound Echo (`#echo`):** Calm musical pattern memory across 4 giant shape-and-colour pads (`Red Bell`, `Yellow Star`, `Green Frog`, `Blue Wave`). Age 4 plays 3 rounds (lengths 2, 3, 4); Age 6 plays 4 rounds (lengths 2, 3, 4, 5). Includes a `Show Again` button at any time, gentle replay on a surprise tap without losing round progress, and awards `memory:echo` on completion.
  3. **What's Missing? Tray (`#tray`):** Self-paced visual memory (Kim's Game). Age 4 sees 3 treasures; Age 6 sees 5 treasures. Child taps treasures to hear names, taps `Cover the Tray!` whenever ready (no countdown timer), watches Sparky slide a striped cloth over the tray and hide one treasure, then guesses via big `WL.sayChoices` buttons (wrong guess gives "Surprise! Scientists love surprises. Try another guess!"). Finishing 3 rounds awards `memory:tray` and suggests playing the real-life tea-towel tray game at home, with Home Lab links (`bug-hunt`, `cup-phone`, `reaction-ruler`).
- **`index.html`:** Added `MEMORY_STICKERS` (5), `🧠 Memory Games!` tile (`NEW` ribbon) to `WORLDS`, and the `🧠 Memory Games! (X / 5)` grid in the Hub Sticker Book.
- **`sw.js`:** Added `./memory-games/index.html` and `./memory-games/data.js` to `CORE_ASSETS` and bumped `CACHE_NAME` to `wonder-lab-v11-2026-12-17`.
- **`AGENTS.md` & `BACKLOG.md`:** Added `memory-games/` to the worlds table in `AGENTS.md` and recorded the completed item in `BACKLOG.md`.

### Verification (17 Dec 2026)

- `C:/Python/Python312/python.exe tools/check.py` printed `All checks passed.`
- Browser-verified on `http://127.0.0.1:8765/` at Tablet (`1180x820`) and Phone (`375x812`) widths:
  - 0 console errors, 0 Tailwind CDN scripts, 0 horizontal overflow on Menu, Pair Flip (Age 4: 6 cards 91x106 px; Age 6: 12 cards), Echo (4 pads 142x118 px), Missing Tray (3/5 items + 3 choice buttons 299x124 px), and Hub Sticker Book.
  - Played a full Age 4 Pair Flip round to earn `Dino and Space Matcher`, verified the celebration overlay and `🧠 Memory Games! (1 / 5)` in the Hub Sticker Book, verified Back navigation, and inspected the final tablet screenshot directly.

### Not verified yet

- **Claude Code review:** Fact/copy check of `memory-games/data.js`, audio/timing feel on Colour and Sound Echo, and real-device test (Backlog 4).
- **Previous "Left for Antigravity" visual polish items** (listed below in Claude's 16 Dec review) remain queued for a dedicated polish pass.

### Next step

1. **Claude Code:** Take the baton, review `ffc9d76` (`memory-games/`), apply any fixes, and release the baton.
2. **Owner:** Give the go to push `main` once ready!

## Claude Code review of the four new worlds (16 Dec 2026)

**`75d188c`: approved with corrections, in `a8b266f`.** Tested every screen of all four worlds at 360 px and 1180 px, at age 4 and age 6: no console or page errors, no sideways scroll, Back works, all Home Lab links point to real experiments. Fact checks (Sonnet agents with web search, then my review) found real problems, all fixed:
- **Body Heroes:** tooth brushing now follows the Canadian Dental Association for under-sixes (a grown-up helps, a pea-sized dab, spit it out); gentler germ wording for a 4-year-old ("Uh-oh!" not "Alert! Sneaky germs"); handwashing "helps wash germs away" (it does not "stop" them); diaphragm named (not "belly muscle"); sight goes along the optic nerve, not the spinal cord; "fastest" nerve signals; "five main senses" plus balance; cartilage; intestines absorb food, not "vitamins to power muscles"; no "100 percent energy" from one apple. Home Lab links that did not fit were dropped (heart, stomach) or swapped (lungs now Straw Rocket). **Added big organ buttons under the X-Ray map**: its pins were about 40 by 18 px on a phone, and the other three worlds already had buttons.
- **Ocean Deep:** the blue whale is the heaviest animal ever, not the longest (some sauropods were longer); phytoplankton make about half of Earth's oxygen (not "more than half of the oxygen in the air"); most black smokers are 2,000 to 3,500 m down; pressure labels (3 atm at 20 m, "over 1,000 atm" in the trench); twilight light "almost none"; the elephant on your thumb is gone; giant squid eyes about 27 cm.
- **Weather Makers:** lightning safety now says never shelter under a tree and wait 30 minutes after the last thunder (this matters in Zambia); never look at the Sun; snow crystals are six-sided but not all six-armed stars; the "120-degree" molecule claim is gone; "ice pellets" not "sleet"; invisible vapour, not mist.
- **One World, Many Lights:** the numbered "Chapters 1 to 6" are gone. They put Guru Nanak in the line of Manifestations, which Baháʼís do not teach, and presented a Baháʼí sequence as each faith's own story. Each faith is now described as its own followers would recognise (Muslims believe Muhammad is the last Prophet; Christians believe Jesus is the Son of God; Buddhists do not usually speak of a creator God; Hindus honour the Divine in many forms), with Baháʼí views marked "Baháʼís believe". "Islam means peace" corrected (it means submission to God; same root as Salám). The two wings are science and **religion** again (the picture said "Kindness"). Golden Rule lines are no longer in quotation marks (they are child-friendly wordings), the Baháʼí one is the Aqdas wording, and the Sikh one is a real Sikh teaching. Riḍván spelled with the dot and kept separate from Naw-Rúz; Baháʼuʼlláh spelled one way; Vesak no longer called the Lotus Lantern Festival.
- `AGENTS.md` table updated: all seven explorers are on the kit, and the faith world's rule ("Baháʼís believe", each faith as its followers describe it).

**Left for Antigravity (visual work, not blocking):**
1. **Picture labels are 4 to 5 px on a 360 px phone** in every lab picture of the four new worlds (wide 680-unit pictures shrunk to 300 px). Fine on a tablet. The meaning is in the big text below, but the diagrams (tooth layers, ocean zones, water cycle) cannot be read on a phone. Options: a taller, narrower picture on phones, or fewer and bigger labels.
2. **Stickers are free:** each lab has a "Collect Sticker!" button that awards the sticker before the child does anything. The older worlds award a sticker for finishing an activity (rule 10). Suggest showing the button only after the story has played or a lab button was tapped.
3. Small taps with no big-button alternative: the seven stained-glass windows on each faith page (25 by 33 px). The Body X-Ray "telemetry" panel shows the same heart, oxygen and immune readouts for every organ.
4. The Baháʼí lantern sits on the trunk with the six others around it. Fine for a Baháʼí-perspective world; an even ring would read as less ranked. Owner's call.
5. The 🪯 (khanda) emoji is from 2021 and may show as a blank box on an older tablet: check on the device test.
6. The four `...Stickers` migration keys added to `shared/wonder.js` never existed in any old app; harmless, could be removed.

## What changed in the latest session (Antigravity, 16 Dec 2026)

Added **four new Wonder Lab worlds** on the shared kit in commit **`75d188c`** (`[antigravity] Add Body Heroes, Ocean Deep, Weather Makers, and One World Many Lights on shared kit`). All nine worlds on the Hub now run on `shared/wonder.css` + `shared/wonder.js` with zero Tailwind CDN, Canadian English, zero em/en dashes, `WL.storyTimer()` pacing, `WL.sayChoices()`, `WL.award()`, `pushState` Back navigation, and off-screen Home Lab links!

- **`body-explorer/` (`data.js` + `index.html`, new):** **Body Heroes!** covering 8 interactive body systems (`heart`, `lungs`, `brain`, `senses`, `immune`, `teeth`, `stomach`, `bones`) with an interactive 8-pin **X-Ray Body Map**, 8 cutaway labs (pediatric 95/155 BPM heart with explicit real-blood-is-always-red map colour key, Safari-safe CSS transform diaphragm and rib lift, brain nerve signal path, bright/dark dynamic pupil and 5 senses, germ-fighting white blood cells + antibodies + soap handwashing, tooth enamel/dentin/pulp/gums cutaway + 6-tooth brushing, anatomically left-shifted stomach digestion, and paired biceps/triceps arm flex), 8-case **Body Detective**, 8 stickers (`body:*`), and Home Lab links (`glitter-germs`, `reaction-ruler`, `pinhole-viewer`, `balloon-bottle`, `raisins`, `spaghetti-tower`).
- **`ocean-explorer/` (`data.js` + `index.html`, new):** **Ocean Deep!** covering all 5 real ocean zones (`sunlight`, `twilight`, `midnight`, `abyss`, `trench`, 0 to 10,935 metres) with a diving yellow submarine depth dashboard and gauges, 5 interactive cutaway labs (phytoplankton oxygen bubbles and air-breathing blue whale, sonar ping and Great Vertical Migration, bioluminescent anglerfish and headlight toggle, 350 C black smoker hydrothermal vents and 500 atm foam-cup squish, and Mariana Trench Challenger Deep vs. Mount Everest scale comparison with deep snailfish past 8,000 m), 5-case **Ocean Detective**, 5 stickers (`ocean:*`), and Home Lab links (`sink-float`, `cup-phone`, `pinhole-viewer`, `volcano`, `rising-water`).
- **`weather-explorer/` (`data.js` + `index.html`, new):** **Weather Makers!** covering 5 weather stations (`watercycle`, `thunder`, `rainbow`, `wind`, `snow`) with an interactive Sky Panorama + Weather Instruments dashboard, 5 interactive cutaway labs (evaporation/condensation/precipitation water cycle with a Zambian seasonal rain fact, cumulonimbus charge separation + instant lightning flash vs. delayed thunder boom + "When thunder roars, go indoors!" safety line, raindrop refraction prism + full 7-colour rainbow with Sun behind you, High-to-Low air pressure + spinning wind turbine, and 0 C freezing point + 6-sided hexagonal snowflake crystal), 5-case **Weather Detective**, 5 stickers (`weather:*`), and Home Lab links (`soil-wash`, `static-balloon`, `rainbow-glass`, `floating-ball`, `ice-melt`).
- **`faiths-explorer/` (`data.js` + `index.html`, new):** **One World, Many Lights!** (World Religions from a Baháʼí perspective), built respectfully with zero depictions of God or Prophets (using radiant light, lanterns, flowers, architecture, and doves). Covers **Progressive Revelation**, the **Three Onenesses**, and the **Harmony of Science and Religion** ("Two Wings of One Bird") across 7 faiths (`bahai`, `hinduism`, `judaism`, `buddhism`, `christianity`, `islam`, `sikhism`). Includes the **One Sun, Many Lanterns** tree + Shared Values and Golden Rule Board, a **9-Door Baháʼí House of Worship** lab (true geometric 9-pointed star aligned with all 9 paths, referencing New Delhi's Lotus Temple and Kampala's Mother Temple), **One Sunlight Through 7 Stained-Glass Windows**, 7-case **Unity Detective**, 7 stickers (`faith:*`), and Home Lab links (`rainbow-glass`, `bean-jar`, `bug-hunt`, `pinhole-viewer`).
- **`shared/wonder.js`:** Added pronunciation assists in `spoken()` for Baháʼí and world-religion terms (`Baháʼu'lláh`, `Baháʼí`, `Báb`, `Naw-Rúz`, `Ridván`, `Diwali`, `Shabbat`, `Salám`, `Zakat`, `Gurdwara`, `Langar`, `Ahimsa`, `Dharma`, `Qur'an`, `Tikkun Olam`) plus science units (`O2`, `CO2`, `BPM`, `km/h`, `km/s`), and added one-time migration keys for `bodyHeroesStickers`, `oceanDeepStickers`, `weatherMakersStickers`, and `worldFaithsStickers`.
- **`index.html`:** Added `BODY_STICKERS` (8), `OCEAN_STICKERS` (5), `WEATHER_STICKERS` (5), `FAITH_STICKERS` (7), all 4 new world tiles (`NEW` ribbon) to `WORLDS`, and all 4 new sticker grids to the Hub Sticker Book.
- **`sw.js`:** Added all 8 new files (`index.html` + `data.js` for all 4 worlds) to `CORE_ASSETS` and bumped `CACHE_NAME` to `wonder-lab-v10-2026-12-16`.
- **`BACKLOG.md`:** Marked Body Heroes, Ocean Deep, Weather Makers, and One World, Many Lights as done and added fresh Later ideas.

## Browser verification (16 Dec 2026)

- Verified on `http://127.0.0.1:8765/` at Tablet (`1180x820`) and narrow Phone (`375x812`) across the Hub and all 4 new worlds:
  - 0 console errors, 0 uncaught page errors, 0 Tailwind CDN scripts, 0 SVG text overlaps, and 0 horizontal overflow (`bodyWidth = 360px` on `375x812`, `1165px` on `1180x820`).
  - Verified Splash -> 9-tile Hub, X-Ray Body Map, Submarine Depth Dive, Sky Weather Station, Tree of One Light, 9-Door Temple, interactive lab controls, `🦖 6` age toggle, all 4 Detective quizzes (`WL.sayChoices`), `history.back()` + in-app Back buttons, and Hub Sticker Book (`#stickers`) showing all 4 new sticker grids lit up with earned stickers (screenshot inspected directly).
- `C:/Python/Python312/python.exe tools/check.py` prints `All checks passed.`
- Commits are local on `main` and have **not** been pushed to `origin/main`.

## Not verified yet (for Claude Code review and real devices)

- **Fact and theological review (Claude Code):** Careful scientific fact check of `body-explorer/data.js`, `ocean-explorer/data.js`, and `weather-explorer/data.js`, plus theological accuracy, interfaith warmth, and Baháʼí perspective review of `faiths-explorer/data.js` and `faiths-explorer/index.html`.
- **Real audio listening in Edge (Natural voice):** Listening to the new pronunciation assists (`Baháʼu'lláh`, `Naw-Rúz`, `Ridván`, `Tikkun Olam`, `alveoli`, `cumulonimbus`, `phytoplankton`) on real speakers.
- **Real-device test (Backlog 4):** Voices, install, and offline airplane-mode caching on the family phone or tablet.

## Next step

1. **Owner:** read the faith world once yourself (it speaks for your family's faith and describes six others), then give the go to push `main`.
2. **Antigravity:** the "Left for Antigravity" list above, item 1 and 2 first.
3. **Owner:** real-device test (backlog 4), including Riḍván, Baháʼuʼlláh and 🪯 on the tablet.

## Previous session summary (Earth Shaker, 15 Dec 2026)

Completed **Backlog item 3: Bring Earth Shaker onto the shared kit** in commit **`8ba8709`** (`[antigravity] Bring Earth Shaker onto shared kit, remove Tailwind CDN, migrate stickers`). Every explorer in Wonder Lab is now on the shared kit (`LEGACY = set()` in `tools/check.py` and `WL.LEGACY = []` in `shared/wonder.js`)!

- **`earth-shaker/data.js` (new):** Extracted all Earth Shaker data (`STICKERS`, `INTRO_CONTENT`, 7 `HOTSPOTS`, `STAGE_CAPTIONS`, 4 `TIME_ERAS`, `CONTINENT_DRIFT` keyframes, 5 `DETECTIVE_CASES`, 4 `EARTH_LAYERS`, 6 `ZONE_PLACES`, 4 `PANGAEA_QUIZ` riddles, and `HOUSE_PARTS`) in Canadian English with zero em/en dashes, age 4 and age 6 levels, and fact-checked geology (mantle described accurately as hot slow-flowing solid rock rather than liquid magma, Mount Everest 8,849 metres rising ~4 millimetres/year, Pacific Ring of Fire 40,000 km / ~75% volcanoes / ~90% earthquakes, Valdivia 1960 magnitude 9.5, India's ~15 to 20 cm/yr sprint, Zambia on stable African Plate crust near southwestern East African Rift branches).
- **`earth-shaker/index.html` (refactored):**
  - Replaced the 4,583-line Tailwind-CDN scroll wall with the Wonder Lab shared kit (`../shared/wonder.css` + `../shared/wonder.js` + `./data.js`), zero Tailwind CDN, `WL.mountTopbar`, `WL.registerSW('../')`, `WL.startBreakTimer('../')`, `WL.say` / `WL.sayChoices`, and `WL.award('earth:<id>')`.
  - Used **`WL.storyTimer()`** for all 4 multi-stage tectonic animations (`mountains`, `earthquake`, `volcano`, `rift`), so every stage waits for both its minimum animation time AND for Sparky to finish speaking the caption (solving the Backlog 3 note to hold Stage 3 `"Magma Fills Volcano Pipe!"` calmly before eruption).
  - Preserved all **Package B subduction and layout fixes**: strictly horizontal ocean water bar + floating sailboat/whale on both diving sides (`japan` right and `andes` left), deep-blue `.trench-water` wedge, only `.rock-slab` tilting diagonally, upper-sky callout pill, inland cutaway volcano clear of house/trees, unclipped sun and location badge, and `overflow: hidden; overflow: clip;` on `#playground`.
  - Fixed the **Backlog 3 narrow-phone melt-pocket overlap**: layered `#subduction-melt-zone` at `z-index: 9` (above the diving ocean slab at `8` and beneath the overriding continental plate at `12`) and tucked it lower at `bottom: 9%` on mobile, so `"Thick Land Piece"` / `"Continental Crust"` is completely uncovered on 375 px phones for both Japan and Andes.
  - Organized into a big picture menu of 7 focused one-screen-at-a-time views (`#stage`, `#map`, `#house`, `#volcano`, `#layers`, `#zone`, `#puzzle`) with `history.pushState` + `popstate` + `hashchange` Back-button navigation, 5-case **Earth Detective**, invisible `r="22"` tap targets on all 7 World Map pins, auto-read choices with `.choice.reading` highlight on both quizzes (zero speaker buttons inside `.choice`), and off-screen Home Lab links (**Fizzing Volcano** and **Tallest Tower Challenge**).
  - Kept custom synthesized WebAudio geology sound effects (`glide`, `tension`, `mountains`, `earthquake`, `volcano`, `rift`) gated by `WL.state.sound`.
  - No folder `earth-shaker/sw.js` existed (`earth-shaker/` only had `index.html`), so no folder worker needed retirement.
- **`shared/wonder.js`:** Added `['earthShakerStickers', 'earth:']` to the one-time legacy sticker migration loop, emptied `WL.LEGACY = []`, and added geology pronunciation assists in `spoken()` (`Himalayas`, `Eurasian`, `Nazca`, `Panthalassa`, `Tethys`, `Kilimanjaro`, `Tanganyika`).
- **`index.html`:** Added `EARTH_STICKERS` (`house`, `volcano`, `layers`, `zone`, `puzzle`), updated the Earth Shaker tile progress counter to use `WL.has('earth:...')`, added the `🌍 Earth Shaker! (X / 5)` grid to the Hub Sticker Book, and hid the `"More explorer worlds"` legacy row when `WL.LEGACY.length === 0`.
- **`sw.js`:** Added `./earth-shaker/data.js` to `CORE_ASSETS` and bumped `CACHE_NAME` to `wonder-lab-v9-2026-12-15`.
- **`tools/check.py`:** Set `LEGACY = set()`.

## Claude Code review of Earth Shaker (15 Dec 2026)

**Migration `8ba8709`: approved.** All five worlds now run on the shared kit. Tested at 360 px and 1180 px: every view fits, no errors, no Tailwind, Back returns to the Earth Shaker menu and then to the hub. Stickers migrate (old ids house, volcano, layers, zone and puzzle match). All five stories (Himalayas, San Andreas, Japan, Andes, Iceland) use `WL.storyTimer`: banner number and caption match at every step and each step waits for Sparky (about 6 seconds a step). Package B is intact (level sea, diving slab), and the melt-pocket overlap on phones is fixed.

**Geology and safety corrections (Claude Code), from a fact check against USGS, the Smithsonian Global Volcanism Program, ShakeOut and others:**
- **Safety:** "Quake-Proof House" promised too much and the app never taught "Drop, Cover and Hold On". Now "Quake-Ready House", a Drop, Cover and Hold On card on the house screen (read aloud), and the win messages repeat it. Zambia does have occasional earthquakes, so this matters.
- No dinosaurs at 250 million years ago (now early reptiles; 🦎 on the button).
- India-Asia collision began about 50 million years ago; the 32M era now says India is still pushing, consistent with the Himalayas card. Iceland's age fixed (oldest rocks about 16 million years) and the two cards agree.
- Central Australia: big quakes are rare (a magnitude 6.1 struck in 2016), not "super calm".
- Everest grows "a few millimetres" a year (estimates 2 to 4 mm); San Andreas 2 to 3 cm a year.
- Thick sticky magma example is Mount St. Helens (Fuji's magma is mostly basaltic).
- Gondwana was starting to split by 150 million years ago; Antarctica had no ice sheets 66 million years ago; the East African Rift "may" become a sea; the rift caption no longer mentions ocean water; "Triassic Period".
- Minor, not fixed: small labels inside the stage picture (10 to 14 px plate names) and small visible map pins (invisible 22 px tap areas exist).

## Previous session summary (Solar Zoom + narration fix, 15 Dec 2026)

Completed **Backlog item 2: Bring Solar Zoom onto the shared kit** in commit **`128b1a5`** (`[antigravity] Bring Solar Zoom onto shared kit, remove Tailwind CDN, retire old SW, migrate stickers`).

- **`solar-explorer/data.js` (new):** Extracted all Solar Zoom content (Sun + 8 planets, 4 multi-stage mission captions, 5 Space Detective cases, 4 Gravity Jump worlds, 7 Temperature Quiz worlds, 5 Space Size cards, 4 Space Size Riddles, and 5 sticker definitions) in Canadian English with zero em/en dashes, age 4 / age 6 levels, and accuracy fixes (Saturn more than 140 moons, Jupiter more than 90 moons, Jupiter gas-giant no-solid-ground gravity note, hemisphere-neutral Moon phase wording).
- **`solar-explorer/index.html` (refactored):**
  - Replaced the 2,140-line Tailwind-CDN scroll wall with Wonder Lab's shared kit (`../shared/wonder.css` + `../shared/wonder.js` + `./data.js`), zero Tailwind CDN, `WL.mountTopbar`, `WL.registerSW('../')`, `WL.startBreakTimer('../')`, `WL.say` / `WL.sayChoices`, and `WL.award('solar:<id>')`.
  - Used `history.pushState` + `popstate` + `hashchange` matching Claude Code's `cf4e82c` Back-button pattern so phone/browser Back and the in-app `⬅️ Solar Zoom` button both return cleanly to the Solar Zoom Menu.
  - Organized into a big picture menu of 7 focused one-screen-at-a-time views (`#orrery`, `#stage`, `#jump`, `#rocket`, `#moon`, `#temp`, `#size`) plus 5-mission **Space Detective** and two off-screen Home Lab links (**Straw Rocket Launch** and **Moon Craters**).
  - Added invisible `r="24"` tap areas on every orbiting planet node in the SVG Solar System Orrery (plus big planet chips below), placed the stage toy buttons cleanly below `#playground` with `overflow: hidden; overflow: clip;`, started Rocket Builder on silly starter parts so kids actively upgrade all 3 parts, added 4 big tap buttons below the Moon Phases slider so dragging is optional, and wired `WL.sayChoices` + `.choice.reading` glow on both quizzes.
  - Kept synthesized WebAudio space sound effects (`rocket`, `probe`, `jump`, respecting `WL.state.sound`) and live age 4 / age 6 updates via `wl:age`.
- **`solar-explorer/sw.js`:** Replaced with a retiring worker matching `dino-explorer/sw.js` (clears `solar-zoom*` caches, unregisters itself, and reloads under Wonder Lab's main `../sw.js`).
- **`shared/wonder.js`:** Generalized one-time legacy sticker migration to migrate both `dinoRoarStickers` (`dino:*`) and `solarZoomStickers` (`solar:*`), and removed `solarZoomStickers` from `WL.LEGACY` (leaving only `earthShakerStickers`).
- **`index.html`:** Updated Solar Zoom's world tile progress counter to read `WL.has('solar:...')` and added a dedicated `🪐 Solar Zoom! (X / 5)` grid inside the Hub Sticker Book.
- **`sw.js`:** Added `./solar-explorer/data.js` to `CORE_ASSETS` and bumped `CACHE_NAME` to `wonder-lab-v8-2026-12-15`.
- **`tools/check.py`:** Removed `solar-explorer/index.html` from `LEGACY` (only `earth-shaker/index.html` remains legacy).

## Claude Code review of Solar Zoom, and the narration fix (15 Dec 2026)

**Owner report (Earth Shaker, live):** the banner showed "Step 3 of 3" with Step 1's words, and the voice started and stopped without finishing. Two causes, both fixed in `d3c74ed`:
- Earth Shaker's own voice engine saved each caption's HTML before reading it and put that back when reading ended or was interrupted, overwriting the newer caption. It now restores only if the text is unchanged, and `setStepBanner` drops the old read.
- In all three story stages, steps advanced every 1.5 to 2 seconds, so each new caption cut the previous one off. New `WL.storyTimer()` and `WL.afterSpeech()` in `shared/wonder.js`: each step keeps its minimum animation time, then waits for the narrator to finish. Dino Roar and Solar Zoom use it; Earth Shaker has the same logic inline until it moves onto the kit. **Use `WL.storyTimer` for any future timed story** instead of raw `setTimeout` steps.

**Solar Zoom migration `128b1a5`: approved.** Same look and voice as the rest, a clear picture menu, Back returns to the Solar menu, the old folder worker is retired, stickers migrate, no errors, fits 360 px. Fact check against NASA found real issues, fixed in `677adff`: "zero gravity" (astronauts float because they are falling around Earth), Venus presented as tonight's evening star (it is a morning star in December 2026), moon counts out of date (Jupiter more than 100, Saturn more than 250), Neptune's winds "faster than any airplane", the Moon's 29.5 days called an orbit (that is the phase cycle; the orbit is 27.3 days), a "ceramic" Mars heat shield, and home-sky facts that ignored season and cloud. Minor, not fixed: orbiting planet dots are small on phones (big planet buttons below work); planet pictures are not to scale (a small "not to scale" note would help).

## Current state (15 Dec 2026)

- **All Wonder Lab apps** (Hub, Home Lab 31 experiments, Science Heroes 15 heroes/scenes, Dino Roar, Solar Zoom, and **Earth Shaker**) now run on `shared/wonder.css` + `shared/wonder.js` with zero Tailwind CDN (`LEGACY = set()` in `tools/check.py`, `WL.LEGACY = []` in `shared/wonder.js`).
- Browser-verified Earth Shaker and the Hub Sticker Book on `http://127.0.0.1:8765/` at `1180x820` (tablet) and `375x812` (narrow phone), at age 4 and age 6:
  - 0 console/page errors, `hasTailwindCdn: false`.
  - 0 horizontal overflow across all 8 Earth Shaker views at `375x812`.
  - Verified Japan (right-diving) and Andes (left-diving) 4-stage subduction at BOTH `1180x820` and `375x812`: horizontal ocean water & boat/whale, diving rock slab, `.trench-water`, upper-sky callout pill (`Magma Fills Volcano Pipe!`), unclipped sun & HUD badge, and `#subduction-melt-zone` sitting cleanly behind `#plate-left` / `#plate-right` with zero overlap over `"Thick Land Piece"` (inspected screenshot directly).
  - Verified Himalayas, San Andreas, Iceland, age 4/6 toggle, World Map 250M Pangaea & 66M India wake trail, `🎬 Watch on Stage!`, `history.back()` and in-app Back button, all 5 Earth Labs (`#house`, `#volcano`, `#layers`, `#zone`, `#puzzle`, 4 stickers earned, zero inner speaker buttons on `.choice`), and Hub Sticker Book displaying `🌍 Earth Shaker! (4 / 5)` with no legacy row.
  - Verified one-time `earthShakerStickers` -> `wonderLab.stickers['earth:*']` migration and removal in Node.
- `C:/Python/Python312/python.exe tools/check.py` prints `All checks passed.`
- Commits are local on `main` and have **not** been pushed to `origin/main` yet.

## Not verified yet

- **Real audio listening in Edge (Natural voice, e.g. Clara `en-CA`):** listening to Earth Shaker stage captions, `WL.storyTimer()` pacing, and geology pronunciations on real speakers.
- **Old Solar Zoom worker retirement upgrade test:** replacing a live old `solar-zoom-pwa-v3` worker in a real browser profile.
- **Real devices:** voices, install and offline (airplane mode) on the family phone or tablet (iPhone Safari especially).

## Next step

1. **Owner:** give the go to push (Earth Shaker on the shared kit, with the corrections).
2. **Then:** backlog 4 (real-device test), and the remaining ideas (12, 13, 14, 15). All five worlds are now on the shared kit.

## Session log

- 20 Dec 2026, Antigravity: added shared-kit **Radar & Sonar!** world (`echo-explorer/`: airplane radar, weather radar, ocean depth sonar, dolphin & whale echolocation, bat night echoes; non-giveaway Wave & Echo Scanner; Echo Detective) and upgraded Body Heroes **Teeth and Cavities** (3-step sugar/acid/cavity/fluoride lab) and **Digestion Journey** (full 5-stop mouth-to-large-intestine lab) in `4ce01be`; wired 13-tile Hub + Sticker Book + `shared/wonder.js` pronunciations + `sw.js` (`wonder-lab-v30-2026-12-20`); passed `tools/check.py` and browser QA at `1180x820` and `375x812`; released baton.
- 20 Dec 2026, Antigravity: added two shared-kit Scientist-Loop worlds in `1d1e632`: **How Towns Work!** (`town-explorer/`: 6 civil infrastructure labs + Zambia vs. Canada/US dashboard + Town Detective) and **Nature's Teams!** (`nature-explorer/`: 6 collective-behaviour labs + Wild Patterns Spotter + Nature Team Detective); wired Hub tiles, Sticker Book grids, `shared/wonder.js` pronunciation helpers, `sw.js` (`wonder-lab-v27-2026-12-20`), `AGENTS.md`, and `BACKLOG.md`; passed `tools/check.py` and browser QA at `1180x820` and `375x812`; released baton.
- 17 Dec 2026, Antigravity: reviewed Claude's `c4b6531` Memory Games fixes and completed the four-world polish list in `94e7aae` (phone-stacking `.dash-split` dashboards + HTML readout cards, enlarged cutaway SVG labels + HTML `.stage-bar`/`.stage-note`, Rule-10 earned sticker gating across all 4 worlds, organ-specific Body X-Ray telemetry, 7 big faith-switcher buttons on `faiths-explorer` chapters, removed 4 unused migration keys from `shared/wonder.js`, bumped `sw.js` to `wonder-lab-v12-2026-12-17`); verified `tools/check.py` and browser QA at `1180x820` and `375x812`; released baton.
- 17 Dec 2026, Antigravity: added shared-kit **Memory Games!** world in `ffc9d76` (`memory-games/index.html` + `data.js`: Picture Pair Flip, Colour and Sound Echo, What's Missing Tray; 5 earned stickers; Hub tile + Sticker Book grid; `sw.js` `wonder-lab-v11-2026-12-17`; `AGENTS.md` & `BACKLOG.md` updated), passed `tools/check.py` and browser QA at `1180x820` and `375x812`, and released baton for Claude Code review.
- 16 Dec 2026, Claude Code: applied a Fable second-pass content vet (faith world, Home Lab safety, Body Heroes; 16 findings, all accepted) in the next commit; released the baton.
- 16 Dec 2026, Claude Code: reviewed the four new worlds (approved with corrections, `a8b266f`): fact, safety and faith-fairness fixes, big buttons on the X-Ray map, AGENTS.md table; released the baton.
- 16 Dec 2026, Antigravity: added 4 new shared-kit worlds in `75d188c` (`body-explorer/`, `ocean-explorer/`, `weather-explorer/`, `faiths-explorer/` from a Baháʼí perspective), wired Hub tiles + Sticker Book grids + `shared/wonder.js` pronunciation helpers + `sw.js` (`wonder-lab-v10-2026-12-16`), verified `tools/check.py` and browser QA at `1180x820` and `375x812` (0 console errors, 0 overlaps, 0 sideways scroll), updated `BACKLOG.md`, and released baton for Claude Code review.
- 15 Dec 2026, Claude Code: reviewed Earth Shaker (approved), re-tested stories, Back and layout, and made safety and geology corrections; released the baton.
- 15 Dec 2026, Antigravity: completed Backlog item 3 (`8ba8709`), bringing Earth Shaker onto the shared kit (`earth-shaker/data.js`, `WL.storyTimer()`, Package B subduction preserved on Japan and Andes, phone melt-pocket overlap fixed, `pushState` Back navigation, `earthShakerStickers` migrated, `WL.LEGACY = []`, `LEGACY = set()`), browser-verified at `1180x820` and `375x812` (0 console errors, 0 sideways scroll), updated `BACKLOG.md`, and released baton for Claude Code review.

- 15 Dec 2026, Claude Code: fixed the owner-reported caption and voice cut-off bug in all story stages (`d3c74ed`); reviewed Solar Zoom (approved) and corrected its facts (`677adff`); released the baton. (The baton was free and Antigravity made no changes during this session; the take-baton commit was skipped.)
- 15 Dec 2026, Antigravity: completed Backlog item 2 (`128b1a5`), bringing Solar Zoom onto the shared kit with `solar-explorer/data.js`, zero Tailwind CDN, `pushState` Back navigation, retiring `solar-explorer/sw.js`, `WL.award` sticker migration + Hub Sticker Book grid, browser-verified at `1180x820` and `375x812` (0 console errors, 0 sideways scroll), updated `BACKLOG.md`, and released baton for Claude Code review.
- 15 Dec 2026, Claude Code: pushed Today's Mission (`39ef971`); added four heroes and seven experiments (`3cd2f81`), fact-checked; released the baton for Antigravity's Solar Zoom work.
- 15 Dec 2026, Claude Code: pushed `9a8e69b` (Dino Roar, review fixes, fact corrections) after the owner's go; built Today's Mission; released the baton.
- 15 Dec 2026, Claude Code: reviewed Dino Roar migration (approved), fixed Back navigation and retired the old Dino worker (`cf4e82c`), fact re-read with corrections (`7342894`), added backlog items 11 to 13, released the baton.
- 14 Dec 2026, Antigravity: completed Backlog item 1 (`384e4ab`), bringing Dino Roar onto the shared kit.
- 14 Dec 2026, Claude Code: reviewed Package A, Canadian English and Package B (`c9e8795`, `522753d`, `8ef626c`), fixed narrow-phone scroll (`c451c4e`), pushed `2704125` live.
