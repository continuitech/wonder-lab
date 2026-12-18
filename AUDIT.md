# Wonder Lab engagement and screen-use audit (18 Dec 2026)

Status: **packages 1 to 4 and the visual polish done and committed on 18 Dec (not pushed); the section 6 design choices wait for the owner.** This file holds the findings, the fix plan with its status, and drafted content. Update the checkboxes as work lands. Written by Claude Code; Antigravity can pick up any unticked item.

## 1. The brief

The owner asked for a complete vet and improvement of the site, from the point of view of an early childhood educator who knows children's games and interactive media: make the activities engaging, encourage the child's own initiative, limit the downsides of screen use for young children and bring out the benefits.

The owner's answers before the start:
- **Use:** a mix. Sometimes with a grown-up, sometimes alone, sometimes the two brothers together. Design for independent use first, with optional prompts for a grown-up or the brother.
- **Screen time:** a firmer limit that a grown-up sets. Sparky wraps up warmly and points to something off the screen. No hard lock in the middle of an activity.
- **Process:** audit, then fix the clear wins (commit only; every push needs the owner's go), and bring only the bigger design choices to the owner.
- **What the owner sees:** the boys tap through quickly, and they watch more than they do.

## 2. The yardstick

What makes screen time worth having at 4 and 6:
1. **Minds-on doing.** The child acts, decides and predicts. Watching is the weakest form.
2. **Initiative.** Real choices that change what happens; free exploring; making and building; the child's own questions.
3. **Guess, test, notice, explain.** A prediction made before the answer is what turns an animation into an experiment.
4. **Meaning.** It connects to the child's own body, home and day.
5. **Other people.** Talking about it with a grown-up or a brother multiplies what is learned.
6. **A bridge off the screen.** Young children do not carry screen learning into the real world by themselves; the app has to hand them a real thing to do.
7. **Calm, with an ending.** Gentle pace, rewards for doing (never for tapping), a clear stopping point, a grown-up-set limit.

Risks to limit: passive watching, fast tapping for rewards, endless "next" loops, long sessions, sitting still, playing alone, overstimulation (confetti and fanfares for nothing), long listening.

## 3. What is already good (keep)

- No ads, no data, no timers that pressure, no lives, no fail states. Read-aloud with highlight. A grown-up gate.
- Home Lab: real experiments, with guess, do, observe and why. This is the best part of the site.
- Science Heroes: a guess before every reveal; six scenes played by tapping inside the picture.
- Memory Games: active all the way through, with three levels.
- Free navigation: the child picks the world and the activity. "Surprise me". Today's Mission leads to a real experiment.
- Earth Shaker lets the child drag the plates and discover the four kinds of boundary.

## 4. Findings, most important first

Evidence comes from three code inventories of every screen (taps to a sticker, what plays by itself, choices, rewards, reading load, off-screen prompts).

### F1. Stickers reward tapping, not thinking or doing (matches "they tap through quickly")
- **Body, Ocean, Weather labs:** the sticker unlocks when the auto-story finishes (watching only) or after one tap on any lab button. Then Collect, then Yay. Tapping "Sticker Earned!" again replays the fanfare and confetti without end (`WL.award` in `shared/wonder.js`).
- **Faiths:** "Read All" unlocks the sticker; the Baháʼí sticker has three routes.
- **Quizzes in those four worlds:** a right answer awards the same sticker as the lab. Fixed order, three choices, the right one usually first or second. No retry.
- **Earth Shaker, Pangaea quiz:** all four answers are `answer: 0` (`earth-shaker/data.js`, about lines 527 to 566). The first button always wins; the sticker takes 2 taps.
- **Solar Zoom, Moon:** `visitedMoon` already holds "full" on opening (the slider starts at 50), so one tap on New Moon earns the sticker (`solar-explorer/index.html`, about line 1425).
- **Dino survival quiz, Solar hot or freezing, Earth quake zone:** two-button quizzes whose answers alternate or cluster, so tapping the same button every time reaches the sticker (dino about 2280, solar about 1478, earth about 2455 to 2510). The Earth zone score never resets and can read "7 / 4".
- **Builders (Dino Evolve, Solar Rocket, Earth House):** one winning combination; the failure message names every part to change, so the second try is dictated. No prediction before the test.
- **Dino Dig:** two or three taps on "Brush More!" earn the sticker; rubbing is optional.
- **Detectives (dino, solar, earth):** the tip names the button to tap, so the "mystery" is an instruction.
- **Home Lab:** the gold "You did it for real!" sticker comes after about 10 taps whatever is tapped; nothing asks whether the experiment was done (`home-lab/index.html`, about 274 to 300). The right answer is the first choice in 23 of 29 experiments and choices are never shuffled.
- **Heroes:** eight of fifteen have only two choices (fine: the sticker is for finishing, and a wrong guess is welcome).

### F2. A lot of it is watching (matches "they watch more than they do")
- Body, Ocean and Weather labs start a three-step story by themselves on entry (15 to 25 seconds with narration). The child's only move is to watch or cancel it. The buttons are "press A, see A".
- No lab in those worlds asks for a guess. The Scientist Loop (rule 4) exists only in Home Lab and Heroes.
- Dino, Solar and Earth stage stories are watch-only sequences of three or four steps.
- Nine of fifteen hero scenes are one "Tap to..." button followed by an animation (archimedes, alhaytham, galileo, hooke, newton, wright, franklin, pasteur, johnson). Six are played by tapping inside the picture.
- The Solar orrery animates for ever from page load.

### F3. "Off the screen is the goal" is the weakest part
- In Body, Ocean, Weather and Faiths the Home Lab link is the last button of a long page and is never spoken. Heart and stomach have none.
- No game ends by sending the child away from the screen. Dino, Solar and Earth have link cards on menus and in a few labs only.
- Home Lab never tells the child to fetch the things or to put the tablet down; the grown-up guide says it, behind a button.
- The age 6 "measuring or recording challenge" (rule 6) is a line of text; nothing supports it.

### F4. Nothing ends a session
- The break timer (default 20 minutes of wall-clock time) shows one overlay per session that a child dismisses with one tap. Nothing stops play.
- Loops with no end: "Next hero" wraps round, "Another one", "Play Again", "Another wonder", "Another mission". Dino tracks auto-advance every 2.2 seconds until "Stop Quiz"; Solar size riddles auto-advance and cycle; Earth zone and Pangaea quizzes wrap for ever. "Next" buttons pulse.

### F5. Two levels in words only; heavy listening; jargon
- In Body, Ocean and Weather the labs, buttons and pictures are the same at 4 and 6. Only the words change.
- Age 6 titles are stacks of technical terms: "Epipelagic Sunlight and Ocean Oxygen Makers", "Mesopelagic Sonar and the Great Vertical Migration", "Skeleton Framework and Paired Antagonist Muscles", "Esophagus, Stomach Acid and Nutrient Absorption", "Air Pressure Gradients and Clean Wind Energy".
- Long blocks: age 6 paragraphs up to 58 words (body teeth), 56 (ocean abyss), 65 (weather rainbow), 83 (faiths Sikhism); age 4 up to 36 (body, weather) and 53 (faiths Islam). Hero stories reach 77 words at age 6. Quiz questions run 12 to 24 words.
- In the labs the title, paragraph and fact are not read automatically (rule 1), only the step captions are.

### F6. The guess is often given away
- Home Lab `kid` lines state the answer before the guess: pinhole-viewer, rainbow-glass, scaredy-pepper, invisible-ink, rising-water.
- Hero stories do the same: archimedes (both ages), maathai (age 4), franklin (age 6), anning (age 6).

### F7. Smaller things
- `WL.award` after `await say()` in Home Lab can fire on the next screen if the child navigates during the narration (`home-lab/index.html`, about 299).
- Home Lab guess, step and result narration use `say()` directly, so the grown-up "read aloud automatically" switch only affects intros.
- Weather: the wind lab says 14 and 55 km/h, the station card says 36 km/h.
- Body stomach: "Eat Apple" and "Eat Broccoli" do the same thing (harmless: the child's choice of food).
- Small targets: tile 🔊 58 px; age switch 52 px; Solar orrery planets about 27 px on a phone; several pill buttons 46 to 58 px in the older worlds.
- Home Lab grown-up guides are not behind the gate (rule 9). Low risk: they are plain text for adults.
- External Google Fonts are still linked (backlog 9).

## 5. Fix plan and status

Order matters: packages 1, 2 and 4 first. Then merge the visual agent's branch (it edits `solar-explorer/index.html` and `science-heroes/scenes.js`). Then package 3. Test each package in the browser (Playwright, phone and tablet, both ages), run `tools/check.py`, bump `CACHE_NAME`, commit per package. No push without the owner's go.

### Package 1: shared kit (`shared/wonder.js`, `shared/wonder.css`, hub grown-up corner)
- [x] **Play time (session limit).** Replace the dismissible nudge. Done 18 Dec: `WL.startBreakTimer` now runs it; the rest screen also offers a grown-up "Do a real experiment together" (Home Lab stays open during the rest); when the rest ends on screen, the child wakes Sparky with a tap.
  - Settings: `settings.breakMins` stays the session length (Never, 10, 15, 20, 30; default 20). New `settings.restMins` (15, 30, 60, 120; default 30).
  - Count **active** time (page visible), kept in `localStorage.wonderLabPlay` = `{ start, used, last, warned, due, restUntil }` so it survives moving between worlds and closing the app. If the child has been away longer than the rest time, a new session starts.
  - Two minutes before the end: a small toast and one spoken line, "Two more minutes! Finish what you are doing."
  - At the end: no lock in mid-activity. Wrap up at the next natural pause: when a sticker pop-up closes, on a view change (`hashchange`, `popstate`), on the next page load, or after 90 seconds at most (then wait for Sparky to stop talking).
  - Wind-down screen (cannot be dismissed by the child): Sparky says goodbye; "Today you earned" with this session's sticker emoji (store the emoji in the sticker record from now on: `{ t, gold, e }`); one "your turn, for real" idea that needs no materials (jump like a frog 10 times; look out of the window, what is the sky doing; tell someone the best thing you found out; find 3 round things; stand on one leg and count; draw your favourite thing; have a drink of water; stomp like a dinosaur; close your eyes, what 3 sounds can you hear; ask a grown-up to try a real experiment).
  - Then the app rests until `restUntil`. Any page shows a "Sparky is resting" screen with an off-screen idea. A grown-up link opens the gate (the times-table sum) and offers "5 more minutes" or "Start a new session".
  - Pause the count while a Home Lab experiment is in its steps (the tablet is a recipe card then): `WL.playPause(true/false)`.
  - Grown-up corner: both settings, with two lines that explain what happens.
- [x] **`WL.award`:** an owned sticker gives a small quiet toast, no fanfare, confetti or pop-up. Store the emoji. (A first gold on a plain sticker still counts as new.)
- [x] **`WL.toast(text)`** helper (also used by the two-minute heads-up).
- [x] **A shared guess-first helper** for labs (Sparky asks, big picture choices in shuffled order, read aloud, the guess is remembered in `state.guesses`): `WL.guess(host, { id, q, choices, answer, onPick })`, documented above the function. Also new: `WL.shuffle()`, `WL.realCard()` (the "Your turn, for real!" card), `WL.realIdea()`, `WL.playPause()`, and the shared styles `.btn.tried` (a tick on a tried button) and `.btn.locked`.
- [x] Tile 🔊 buttons to 64 px.
- [x] Grown-up corner: a short "getting the best from Wonder Lab" note (play together when you can, ask what they think will happen, do the real experiment, short sessions, not just before bed). Verify any guidance that is attributed to a named body before adding the attribution.

### Package 2: Body, Ocean, Weather labs, and Faiths gating
New lab loop (same in all three worlds; their code shares one structure: `renderLab`, `labButtons`, `wireLabButtons`, `unlockLab`, `refreshEarnSlot`, `run...Story`):
1. **Wonder and guess.** No auto-story. Sparky asks the lab's question; the child picks one of two picture choices (shuffled). Lab buttons are locked until the guess ("Guess first!").
2. **Test.** "Now test it! Try every button." Each lab button shows a tick once tried.
3. **Notice and explain.** When every button has been tried: "You guessed it!" or "Surprise! Scientists love surprises.", then the lab paragraph is read (the explanation is earned by doing).
4. **Sticker.** Collect only after steps 1 to 3. Remove the "story finished" unlock.
5. **Your turn, for real.** A spoken card: a body challenge (no materials), or the Home Lab link moved up and spoken. Age 4 does; age 6 counts or measures (rule 6).
6. The three-step story stays as an optional "📖 Watch the story" button the child can choose.

- [x] Body (8 labs) - [x] Ocean (5 labs) - [x] Weather (5 labs). Done 18 Dec; "Watch the story" is offered only after the explanation, because its steps give the answer away.
- [x] Quizzes in all four worlds (done 18 Dec: 5 questions a round, no "Play Again"): shuffle question order and choice order; a wrong pick fades and the child tries again with a short hint (no fail, no reveal-and-move-on); the quiz no longer awards lab stickers (stickers come from doing the lab); finite, with an end card that leads with an off-screen idea.
- [x] Faiths: remove the "Read All" unlock; one route per sticker. Done 18 Dec, differently: the child shines the light and hears two more faiths' Golden Rules before Collect, then gets a kind-deed card. The temple gives no sticker now; the Unity Star comes from the Baháʼí chapter.
- [x] Titles in plain words (one idea, at most one big word); trim the longest paragraphs (targets: age 4 about 25 words, age 6 about 45).
- [x] Weather wind numbers made consistent (14 km/h breeze, gusts to 55 km/h).

**Drafted predict questions** (field `predict: { q, choices: [[emoji, label], ...], answer }`; `answer` is the index before shuffling; all are 0 here, so the display MUST shuffle):
- body heart: "What does your heart do when you run fast?" 🐇 It beats faster / 🐢 It beats slower
- body lungs: "You take a big breath in. What do your lungs do?" 🎈 They get bigger / 🥜 They get smaller
- body brain: "Your finger touches cold ice. Where does the message zoom first?" 🧠 Up to your brain / 🦶 Down to your toes
- body senses: "You walk into a dark room. What does the black dot in your eye do?" ⚫ It opens wide / ▪️ It shrinks tiny
- body immune: "Germs get inside. What do your white blood cells do?" 😋 Gobble the germs up / 🙈 Hide from the germs
- body teeth: "What does a sticky snack leave on your teeth?" 🟡 Sticky yellow plaque / ✨ Shiny sparkles
- body stomach: "You swallow a bite of apple. Where does it go next?" ⬇️ Down to your tummy / ⬆️ Up to your head
- body bones: "You bend your arm up. What does the top muscle do?" 💪 It gets short and fat / 📏 It gets long and thin
- ocean sunlight: "Does a whale breathe air or water?" 🌬️ Air, like you / 🌊 Water, like a fish
- ocean twilight: "The submarine sends a PING of sound into the dark. What comes back?" 🔊 An echo / 🤫 Nothing at all
- ocean midnight: "Turn the lights off, deep in the dark sea. What can you see?" ✨ Animals that glow / ⬛ Nothing at all
- ocean abyss: "A foam cup rides deep, deep down. What happens to it?" 🤏 It gets squished tiny / 🎈 It puffs up huge
- ocean trench: "Put the tallest mountain into the deepest trench. Does its top poke out?" 🌊 No, it stays under water / 🏔️ Yes, it pokes out
- weather watercycle: "The Sun warms the sea. Which way does the water go?" ⬆️ Up into the sky / ⬇️ Down under the ground
- weather thunder: "A storm is coming. Which do you notice first?" ⚡ The lightning flash / 💥 The thunder boom
- weather rainbow: "White sunlight shines into a raindrop. What comes out?" 🌈 Lots of colours / ⚪ Just white light
- weather wind: "Which wind spins the windmill faster?" 💨 A strong gust / 🍃 A gentle breeze
- weather snow: "A cloud gets very, very cold. What falls out?" ❄️ Snow / 🌧️ Rain

**Drafted "your turn, for real" challenges** (fields `try4`, `try6`):
- heart: 4 "Jump up and down 10 times. Put your hand on your chest. Can you feel your heart thumping?" / 6 "Feel your heart. Jump 20 times and feel it again. Is it faster or slower?"
- lungs: 4 "Put your hands on your tummy. Take a big, slow breath. Feel your tummy puff out!" / 6 "Take a big breath and hum. Count how long you can hum before your air runs out."
- brain: 4 "Stand on one leg like a flamingo. Can you count to 5?" / 6 "Stand on one leg and count. Now try with your eyes closed. Which is harder?"
- senses: 4 "Close your eyes and listen. What three sounds can you hear?" / 6 "Look at your eyes in a mirror. Cover them for 10 seconds, then look again. Watch the black dots shrink!"
- immune: 4 "Go and wash your hands with soap. Sing Happy Birthday two times while you scrub!" / 6 "Wash your hands with soap. Scrub between your fingers and count slowly to 20."
- teeth: 4 "Look in a mirror and count your teeth with a grown-up." / 6 "Count your teeth in a mirror. How many are wobbly? How many are grown-up teeth?"
- stomach: 4 "Put your ear on a grown-up's tummy. Can you hear it gurgle? That is food on the move!" / 6 "At your next snack, count your chews. How many chews until a bite of apple is soft?"
- bones: 4 "Bend your arm and squeeze your top muscle. Feel it get fat!" / 6 "Feel your top arm muscle while you bend and stretch. Which way makes it hard?"
- ocean sunlight: "At bath time, find out which toys float and which sink." (Home Lab: sink-float)
- ocean twilight: "Close your eyes. Ask someone to clap, then point to where the sound came from!"
- ocean midnight: "Go into a dark room with a grown-up and wait. Can you see more after a little while?"
- ocean abyss: "Squeeze a sponge under water in the bath or a bowl. Watch the bubbles come out!"
- ocean trench: "Stack blocks as tall as you can. Count them! How tall is your mountain?"
- weather watercycle: "Look out of the window. Can you see any clouds? What shapes are they?"
- weather thunder: "Next time there is a storm, stay inside and count the seconds between the flash and the boom."
- weather rainbow: "Next time the Sun comes out after rain, stand with the Sun behind you and look for a rainbow. Never look straight at the Sun!"
- weather wind: "Go outside and feel the wind. Hold up a leaf and let go. Which way does it fly?"
- weather snow: "Put an ice cube on a plate. Look again after your snack. What happened?"

### Package 3: Dino Roar, Solar Zoom, Earth Shaker (after the visual branch is merged)
- [x] Earth Pangaea quiz: shuffle choices (all four answers are index 0).
- [x] Solar Moon: "full" must not count as visited on opening.
- [x] Two-button quizzes (dino survival, solar hot or freezing, earth quake zone): shuffle the order; score per round, reset each round; the sticker needs a thoughtful score (age 4 about 5 of 8, age 6 about 6 of 8, scaled for 6 or 7 items); warm praise and "try again?" below that.
- [x] Builders (Evolve, Rocket, House): the child launches by predicting ("It will fly!" or "It will flop!") instead of a plain Test button; a failure gives one clue about one part (a why, never the whole recipe).
- [x] Detectives: show the tip only when the child asks for a clue or after a first wrong try.
- [x] Finite rounds with an end card for Dino tracks, Solar size riddles, Earth zone and Pangaea (no auto-advance loops).
- [x] Earth zone score reset.
- [x] Dino Dig: "Brush More!" brushes a smaller patch, so rubbing is the natural way.
- [x] Optional if time allows: a guess before each stage story ("What will the land do when the plates push together?").
- [x] Also done 18 Dec: Solar Gravity Jump with true hang times (Moon 3.8 s, Jupiter 0.25 s), a 4 / 4 counter and a cloud platform on Jupiter; Inside Earth no longer counts the crust before it is tapped; the volcano button no longer pulses; the stage's small buttons are 64 px.

### Package 4: Home Lab and Science Heroes
- [x] Shuffle guess choices (Home Lab and Heroes).
- [x] Rewrite the lines that give the answer away (done 18 Dec, wider than planned: 12 kid lines, 7 hero stories and 11 titles) (5 Home Lab `kid` lines; 4 hero stories).
- [x] Home Lab "Get your things" step before the guess: the child taps each material as they fetch it; a "put the tablet where you can see it" cue; the play-time count pauses during steps.
- [x] Home Lab result (done 18 Dec, asked after the last step and before "What happened?", so a child who only looked is not invited to claim an observation): an honest question, "Did you do it for real?" Yes gives the gold sticker and completes the mission. "Not yet, I just looked" gives no gold sticker and a warm "Do it for real to win the gold sticker!".
- [x] Fix the award firing after navigation; use `autoSay` for guess, steps and result.
- [x] End cards lead with the off-screen step; "Next" does not pulse; the last hero goes back to the timeline.

### Package 5: hub
- [x] Grown-up corner settings and note (with package 1).

## 6. Bigger design choices for the owner (not started; need a yes)
1. **Open-ended builders:** make Evolve, Rocket and House sandboxes where every combination gives a different result worth finding ("Can you find three animals that survive?") instead of one right answer.
2. **Tap-in-the-picture hero scenes:** convert the nine one-button hero scenes so the child performs the experiment (pour the water, drop the balls, turn the lens).
3. **Teach Sparky:** after a lab, Sparky "forgets" and the child explains by choosing or arranging pictures; a prompt for the older brother to teach the younger.
4. **Scientist Journal** (backlog 6): draw or photograph what happened; an "I wonder" wall for the child's own questions.
5. **Faith world activities:** a "kind deed" for each faith's golden rule, done off the screen and reported back; talk-together questions.
6. **Fewer, more meaningful stickers:** stickers only for real-world doing; in-app progress shown some other quiet way.
7. **Sibling play:** pass-the-tablet turns in Memory Games and quizzes.
8. **A better voice:** see the voice research below.

## 7. Agents working alongside (18 Dec 2026)
The owner asked for these agents to run on Fable (the strongest model), the visual polish above all.

**18 Dec, 08:20: the usage limit stopped all of them about 25 minutes in, before any committed new work (details in `HANDOFF.md`). They are to be rerun; Claude recommends Opus for the work and Fable only for a final vet before the push.**
- **Visual polish (Fable, in its own git worktree, not on `main`):** it took over from an earlier Opus pass, which was stopped part-way and handed back a draft (branch `worktree-agent-acb5ba161cf0c53b0`: `c794a15` Sparky redrawn with a body, `57295e0` a drawn full-body astronaut). The Fable agent treats that as a first draft. Its job: three Sparky candidates with the best applied and a comparison sheet for the owner, the astronaut and other emoji actors that look wrong, a visual assessment of every world at tablet and phone sizes, and purely visual fixes. Limits: only the `SPARKY_SVG` constant in `shared/wonder.js`; in `shared/wonder.css`, edits in place and new rules straight after the `.sparky` rules; in world pages, CSS and drawing code only. When it reports: look at its screenshots, merge its branch into `main`, bump the cache, show the owner the Sparky sheet before any push.
- **Voice research re-check (Fable, read-only):** verifies section 8 against primary sources and weighs routes the first pass set aside (speech models run on the owner's PC, a parent's own voice, the best voice the tablet can give). Its result will be folded into section 8.
- **First voice research (Sonnet, read-only): finished.** See section 8.
- **Fix packages 2, 3 and 4 (rerun on Opus after the Fable run hit the usage limit; one agent each, in git worktrees):** started 18 Dec after package 1 landed on `main`. Each owns its world folders only, tests with Playwright at tablet and phone sizes and both ages, and hands back a branch. Claude Code reviews, merges, bumps the cache and ticks the boxes in section 5. Branch names are in `HANDOFF.md`.

## 8. Voice research result (18 Dec 2026): can a more natural voice be built in?

**Yes, but not by improving the device voice.** A web page can only choose among the voices the device offers (the kit already picks the best one). To sound better and the same on every device, the app has to carry its own audio.

- **Practical route: narration clips made once on the owner's PC** with a neural text-to-speech service, shipped with the app as MP3 (24 kHz mono, 48 kbps), with the device voice as the fallback for any sentence without a clip. The service's word timings drive the read-along highlight. Works offline; nothing leaves the device at run time.
- **Size of the job:** about 26,300 words (152,000 characters) of child-facing text found by a counting script; budget 180,000 characters because some text is built at run time. About 3 hours of audio, about 68 MB at 48 kbps (age 4 path about 38 MB, age 6 about 45 MB; the biggest world, Dino Roar, about 12 MB). Cache clips per world on first use, with a "download voices" button.
- **Suggested provider: Azure AI Speech, en-CA neural voices (Clara, Liam; Ana is a child voice, en-US).** Canadian English, word timings (WordBoundary events), about 3 US dollars for the whole app and inside the free tier of 0.5 million characters a month. Not fully verified: the live price, and the exact wording of Microsoft's terms on distributing generated audio in a free public app (read the Product Terms before shipping). Azure's code of conduct asks that the synthetic nature of the voice is disclosed: one line in the grown-up corner covers it.
- **Quality comparison: ElevenLabs** (widely regarded as the most natural; per-character timestamps). Publishing needs a paid plan (about 22 dollars for one month); use a premade voice.
- **Avoid:** the unofficial `edge-tts` package (no licence to ship the audio); OpenAI text-to-speech (its documentation reportedly lists the models for shutdown in January 2027, no timings); Google Chirp 3 HD (generative-AI terms about under-18s unclear, no en-CA); text-to-speech running inside the browser (Kokoro, Piper: a 90 to 330 MB download and slower than real time on a tablet).
- **Pilot (about 25 clips, effectively free):** the hub greeting, one Wonder of the Day and the Archimedes story at both ages, in Clara, Liam and Ana, plus ElevenLabs for listening only. The owner's steps: create an Azure account and a Speech resource; put the key and region in Windows user environment variables (`AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION`), never in the repo or in a chat. A helper in `tools/` then writes the clips, a timing file and a listening page to a folder outside the repo.
- **Integration sketch (`shared/wonder.js`):** one clip per spoken sentence chunk, keyed by a short hash of voice id plus the text after `spoken()`; a manifest of durations and word onsets; `say()` looks up the manifest before it falls back to the device voice; highlight from `audio.currentTime`; a miss logger to find sentences without a clip; a separate cache name for clips (the service worker's `activate` deletes every cache whose name starts with `wonder-lab`); fetch each clip as a blob (safer on iOS); run-time sentences with names in them (seven `say()` calls) are split so the name is its own clip.
- This is an owner decision: it needs an account, and the app's (already public) text is sent to the service once from the owner's PC.
