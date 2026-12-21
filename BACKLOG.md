# Wonder Lab backlog

Most important first. One item per session where possible. Mark done items `[x]` with the date and the tool, for example `[x] (16 Dec, Antigravity)`.

## Now

- [ ] **4. Real-device test** on the children's phone or tablet: install, offline (airplane mode), voice quality, tap sizes, sound unlock. Write findings into `HANDOFF.md`. Owner with either tool.

## Next

- [ ] **14. More heroes and experiments, round 3.** Ideas: Marie Curie (glowing elements, explained without re-enacting), George Washington Carver (peanuts and soil), Ahmed Zewail (very fast cameras), Mae Jemison; experiments: homemade compass, oobleck (cornstarch slime), seed sprouting race, density rainbow in a glass. Suggested: Claude Code (facts and safety).
- [ ] **6. Scientist Journal.** After "What happened?", let the child take a photo or draw their result; keep it on the device (IndexedDB) and show it in the sticker book. Never upload.
- [ ] **9. Self-host the fonts** (Fredoka, Nunito; both OFL) so the very first visit works offline too.
- [ ] **10. One service worker.** The three explorers still register their own `sw.js` in their folders. Once they are on the shared kit, remove those and let the root `sw.js` cover everything.

- [ ] **12. Bigger map pins in Dino Roar's Time Machine.** On phones the fossil-site pins are 9 px; the site buttons below the map work, but a tap on the map should too. Give each pin an invisible 44 px tap circle. Small.
- [ ] **13. Weekly note for grown-ups** in the grown-up corner: what each child did this week (experiments, heroes, stickers), with one suggested conversation starter. Kept on the device only.

- [ ] **15. Solar Zoom polish.** Add a small "Pictures not to scale" note on the orrery and size cards; bigger tap areas on the orbiting planet dots on phones.

## Later

- [ ] Record-your-own-voice option for a parent to narrate a story.

## Done

- [x] **17. Lifelike fish school, starling flock, V-flight geese, and pulse-coupled fireflies in Nature's Teams (`nature-explorer/index.html`)** (45-fish boids school with predator turn wave & silver flank flashes, 210-starling topological 7-neighbour murmuration with falcon dive wave + age-6 Slow Motion Wave mode, 7 flapping Canada geese in V formation with wingtip upwash & smooth leader rotation, 32 pulse-coupled fireflies syncing into one beat; all finite 4.5 to 6 s canvas `requestAnimationFrame` runs that settle and stop cleanly, plus still Before/After frames under `prefers-reduced-motion`; `sw.js` `wonder-lab-v35-2026-12-21`) (21 Dec 2026, Antigravity)
- [x] **16. Realistic guess choices, usually three, across every world** (replaced all silly distractors with genuine misconceptions and expanded sensible two-choice guesses to three choices across all 11 explorer `data.js` files, `home-lab/experiments.js`, `science-heroes/heroes.js`, and inline stage guesses in `dino-explorer/`, `solar-explorer/`, and `earth-shaker/`; crisp 5-words-or-fewer labels, non-hinting emojis, zero overlapping right answers) (21 Dec 2026, Antigravity)
- [x] **Five new shared-kit worlds: Simple Machines! (`machines-explorer/`), Plant Magic! (`plant-explorer/`), Sound & Light! (`waves-explorer/`), Animal Builders! (`builders-explorer/`), and Magnets & Circuits! (`magnet-explorer/`)** (25 new Scientist-Loop labs across levers/pulleys/gears/ramps/wings, seeds/Zambian baobabs & Canadian maples/photosynthesis/pollinators/compost, pitch/drum amplitude/shadows/periscopes/RGB light mixing, Zambian termite air-conditioning mounds/Canadian beaver dams/weaverbirds/spiders/honeycomb hexagons, and magnetic poles/Earth compass & auroras/safe AA circuits/conductors & insulators/electromagnet crane; non-giveaway dashboards, 5 shuffled Detective quizzes, Hub 18-tile grid (2 wide + 4x4) + 5 Sticker Book grids, `shared/wonder.js` pronunciation assists, `sw.js` `wonder-lab-v31-2026-12-20`) (20 Dec 2026, Antigravity)
- [x] **Radar & Sonar! world (`echo-explorer/`) plus upgraded Digestion Journey and Dental Cavity Formation labs in Body Heroes (`body-explorer/`)** (5 radar/sonar/echolocation Scientist-Loop labs + non-giveaway Wave & Echo Scanner + Echo Detective, interactive 3-step cavity formation & fluoride shield lab, full 5-stop digestion journey lab from mouth & saliva to large intestine, Hub 13-tile grid + Sticker Book, `shared/wonder.js` pronunciation assists, `sw.js` `wonder-lab-v30-2026-12-20`) (20 Dec 2026, Antigravity)
- [x] **Two new worlds on the shared kit: How Towns Work! (civil infrastructure, Zambia vs. Canada/US) and Nature's Teams! (natural phenomena & collective behaviour)** (`town-explorer/` and `nature-explorer/`, each with `index.html` + `data.js`, full Scientist Loop `WL.guess()` -> test all buttons -> explain -> earned stickers -> `WL.realCard()`, interactive dashboards, 5-question shuffled Detective quizzes, Hub tiles + Sticker Book grids, pronunciation assists in `shared/wonder.js`, and `sw.js` `wonder-lab-v27-2026-12-20`) (20 Dec 2026, Antigravity)
- [x] **Memory Games world on the shared kit** (`memory-games/index.html` + `memory-games/data.js`: Picture Pair Flip across 3 science decks, Sparky's Colour and Sound Echo musical pattern memory, and What's Missing Tray with off-screen tea-towel game idea; age 4 and age 6 scaling, 5 stickers earned only on completion, zero fail states/timers, Hub tile + Sticker Book grid, `sw.js` `wonder-lab-v11-2026-12-17`) (17 Dec 2026, Antigravity)
- [x] **New worlds on the shared kit: Body Heroes, Ocean Deep, Weather Makers, and One World, Many Lights (World Religions from a Baháʼí perspective)** (`body-explorer/`, `ocean-explorer/`, `weather-explorer/`, `faiths-explorer/`, each with `index.html` + `data.js`, zero Tailwind CDN, `WL.storyTimer()`, `WL.sayChoices()`, `WL.award()`, `pushState` Back navigation, Home Lab links, Canadian English, zero em/en dashes, Hub tiles + Sticker Book grids, pronunciation helpers in `shared/wonder.js`, and `sw.js` `wonder-lab-v10-2026-12-16`) (16 Dec 2026, Antigravity)

- [x] **3. Bring Earth Shaker onto the shared kit** (`earth-shaker/index.html` + `earth-shaker/data.js`, zero Tailwind CDN, `WL.storyTimer()` pacing on all multi-stage animations, Package B level-ocean subduction preserved on Japan and Andes, phone melt-pocket overlap fixed by layering beneath overriding plate, `pushState` Back navigation, one focused screen per activity, `earthShakerStickers` migrated and `WL.LEGACY` emptied, Hub Sticker Book grid, `LEGACY = set()` in `tools/check.py`; no folder `earth-shaker/sw.js` existed to retire) (15 Dec 2026, Antigravity, `8ba8709`)
- [x] **2. Bring Solar Zoom onto the shared kit** (`solar-explorer/index.html` + `solar-explorer/data.js`, zero Tailwind CDN, `pushState` Back navigation, retiring `solar-explorer/sw.js`, one focused screen per activity, `WL.mountTopbar`/`WL.say`/`WL.sayChoices`/`WL.award`, one-time `solarZoomStickers` migration, Hub Sticker Book grid, removed from `LEGACY` in `tools/check.py`) (15 Dec 2026, Antigravity, `128b1a5`)
- [x] **7. More Science Heroes**: Franklin, Pasteur, Katherine Johnson, Wangari Maathai (15 in all) (15 Dec 2026, Claude Code)
- [x] **8. More Home Lab experiments**: Glitter Germs, Ice Melt Race, Straw Rocket, Cup Phone, Floating Ball, Shadow Tracker, Soil Wash-Away (31 in all) (15 Dec 2026, Claude Code)
- [x] **11. Today's Mission** on the hub, with completion in Home Lab (15 Dec 2026, Claude Code)
- [x] **5. Fact re-read** of heroes, Wonder of the Day, Dino Roar data and Home Lab, checked against published sources; corrections in `7342894` (15 Dec 2026, Claude Code)
- [x] **1. Bring Dino Roar onto the shared kit** (`dino-explorer/index.html` + `dino-explorer/data.js`, zero Tailwind CDN, one focused screen per activity, `WL.mountTopbar`/`WL.say`/`WL.sayChoices`/`WL.award`, one-time `dinoRoarStickers` migration, Hub Sticker Book grid, removed from `LEGACY` in `tools/check.py`) (14 Dec 2026, Antigravity, `384e4ab`)
- [x] **B. Package B** (Earth Shaker level ocean + deep trench + diving rocky slab on both Japan and Andes, upper-sky callout pill, cleared volcano/tree/mantle/peak overlaps, unclipped sun and badge) (14 Dec 2026, Antigravity, `8ef626c`)
- [x] **Canadian English** across `AGENTS.md`, hub, Home Lab, Science Heroes, and `en-CA` voice preference in `shared/wonder.js` (14 Dec 2026, Antigravity, `522753d`)
- [x] **A. Package A** (read `.choice` answers aloud with `.reading` glow and single question replay button, `u.pitch = 1`, `T.` sentence-split fix + pronunciation assists + `getClientRects()` guard, live age-toggle refresh on Result and Reveal) (14 Dec 2026, Antigravity, `c9e8795`)
- [x] Shared kit, new hub, Home Lab (24 experiments), Science Heroes (11 scenes), PWA icons and service worker v3, `tools/check.py`, handoff system (14 Dec 2026, Claude Code)
