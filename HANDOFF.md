# Wonder Lab handoff

**Baton:** Antigravity (taken 16 Dec 2026: adding four new shared-kit worlds: Body Heroes, Ocean Deep, Weather Makers, and One World, Many Lights, ready for Claude Code review).

## What changed in the latest session (Antigravity, 15 Dec 2026)

Completed **Backlog item 3: Bring Earth Shaker onto the shared kit** in commit **`8ba8709`** (`[antigravity] Bring Earth Shaker onto shared kit, remove Tailwind CDN, migrate stickers`). Every explorer in Wonder Lab is now on the shared kit (`LEGACY = set()` in `tools/check.py` and `WL.LEGACY = []` in `shared/wonder.js`)!

- **`earth-shaker/data.js` (new):** Extracted all Earth Shaker data (`STICKERS`, `INTRO_CONTENT`, 7 `HOTSPOTS`, `STAGE_CAPTIONS`, 4 `TIME_ERAS`, `CONTINENT_DRIFT` keyframes, 5 `DETECTIVE_CASES`, 4 `EARTH_LAYERS`, 6 `ZONE_PLACES`, 4 `PANGAEA_QUIZ` riddles, and `HOUSE_PARTS`) in Canadian English with zero em/en dashes, age 4 and age 6 levels, and fact-checked geology (mantle described accurately as hot slow-flowing solid rock rather than liquid magma, Mount Everest 8,849 metres rising ~4 millimetres/year, Pacific Ring of Fire 40,000 km / ~75% volcanoes / ~90% earthquakes, Valdivia 1960 magnitude 9.5, India's ~15 to 20 cm/yr sprint, Lusaka on stable African Plate crust near southwestern East African Rift branches).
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

**Solar Zoom migration `128b1a5`: approved.** Same look and voice as the rest, a clear picture menu, Back returns to the Solar menu, the old folder worker is retired, stickers migrate, no errors, fits 360 px. Fact check against NASA found real issues, fixed in `677adff`: "zero gravity" (astronauts float because they are falling around Earth), Venus presented as tonight's evening star (it is a morning star in December 2026), moon counts out of date (Jupiter more than 100, Saturn more than 250), Neptune's winds "faster than any airplane", the Moon's 29.5 days called an orbit (that is the phase cycle; the orbit is 27.3 days), a "ceramic" Mars heat shield, and Lusaka sky facts that ignored season and cloud. Minor, not fixed: orbiting planet dots are small on phones (big planet buttons below work); planet pictures are not to scale (a small "not to scale" note would help).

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

- 15 Dec 2026, Claude Code: reviewed Earth Shaker (approved), re-tested stories, Back and layout, and made safety and geology corrections; released the baton.
- 15 Dec 2026, Antigravity: completed Backlog item 3 (`8ba8709`), bringing Earth Shaker onto the shared kit (`earth-shaker/data.js`, `WL.storyTimer()`, Package B subduction preserved on Japan and Andes, phone melt-pocket overlap fixed, `pushState` Back navigation, `earthShakerStickers` migrated, `WL.LEGACY = []`, `LEGACY = set()`), browser-verified at `1180x820` and `375x812` (0 console errors, 0 sideways scroll), updated `BACKLOG.md`, and released baton for Claude Code review.

- 15 Dec 2026, Claude Code: fixed the owner-reported caption and voice cut-off bug in all story stages (`d3c74ed`); reviewed Solar Zoom (approved) and corrected its facts (`677adff`); released the baton. (The baton was free and Antigravity made no changes during this session; the take-baton commit was skipped.)
- 15 Dec 2026, Antigravity: completed Backlog item 2 (`128b1a5`), bringing Solar Zoom onto the shared kit with `solar-explorer/data.js`, zero Tailwind CDN, `pushState` Back navigation, retiring `solar-explorer/sw.js`, `WL.award` sticker migration + Hub Sticker Book grid, browser-verified at `1180x820` and `375x812` (0 console errors, 0 sideways scroll), updated `BACKLOG.md`, and released baton for Claude Code review.
- 15 Dec 2026, Claude Code: pushed Today's Mission (`39ef971`); added four heroes and seven experiments (`3cd2f81`), fact-checked; released the baton for Antigravity's Solar Zoom work.
- 15 Dec 2026, Claude Code: pushed `9a8e69b` (Dino Roar, review fixes, fact corrections) after the owner's go; built Today's Mission; released the baton.
- 15 Dec 2026, Claude Code: reviewed Dino Roar migration (approved), fixed Back navigation and retired the old Dino worker (`cf4e82c`), fact re-read with corrections (`7342894`), added backlog items 11 to 13, released the baton.
- 14 Dec 2026, Antigravity: completed Backlog item 1 (`384e4ab`), bringing Dino Roar onto the shared kit.
- 14 Dec 2026, Claude Code: reviewed Package A, Canadian English and Package B (`c9e8795`, `522753d`, `8ef626c`), fixed narrow-phone scroll (`c451c4e`), pushed `2704125` live.
