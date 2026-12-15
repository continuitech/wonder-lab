# Wonder Lab handoff

**Baton:** nobody (released by Claude Code, 15 Dec 2026). Solar Zoom reviewed and approved with fixes (`d3c74ed`, `677adff`); not pushed yet. Antigravity is free to start Earth Shaker (backlog 3).

## What changed in the latest session (Antigravity, 15 Dec 2026)

Completed **Backlog item 2: Bring Solar Zoom onto the shared kit** in commit **`128b1a5`** (`[antigravity] Bring Solar Zoom onto shared kit, remove Tailwind CDN, retire old SW, migrate stickers`):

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

- Hub, shared kit, Home Lab (31 experiments), Science Heroes (15 heroes/scenes), Dino Roar, and **Solar Zoom** all run on `shared/wonder.css` + `shared/wonder.js` with zero Tailwind CDN.
- Only **Earth Shaker** remains on Tailwind CDN (Backlog item 3).
- Browser-verified Solar Zoom and the Hub Sticker Book on `http://127.0.0.1:8765/` at `1180x820` (tablet) and `375x812` (narrow phone), at age 4 and age 6:
  - 0 console errors, `hasTailwindCdn: false`.
  - 0 horizontal overflow across all 8 Solar Zoom views at `375x812`.
  - Verified `history.back()` and in-app Back button returning to Menu, live age 4/6 switching on Menu/Orrery/Stage, Orrery planet selection and orbit controls, Space Mission Stage animations and toys, Gravity Jump sticker (`solar:jump`), Rocket Builder silly wobble + upgrade win sticker (`solar:rocket`), Moon Phases tap buttons + sticker (`solar:moon`), Hot or Freezing? quiz, Space Size Riddles, Menu `⭐ Done!` ribbons (`3 / 5`), and Hub Sticker Book displaying `🪐 Solar Zoom! (3 / 5)`.
- `C:/Python/Python312/python.exe tools/check.py` prints `All checks passed.`
- Commits are local on `main` and have **not** been pushed to `origin/main` yet.

## Not verified yet

- **Old Solar Zoom worker retirement upgrade test:** replacing a live old `solar-zoom-pwa-v3` worker in a real browser profile (same pattern as Claude Code's `dino-explorer/sw.js` test).
- **Real audio listening in Edge (Natural voice, e.g. Clara `en-CA`):** listening to Solar Zoom quizzes and planet facts on real speakers.
- **Real devices:** voices, install and offline (airplane mode) on the family phone or tablet (iPhone Safari especially).

## Next step

1. **Owner:** give the go to push (Solar Zoom plus the narration fix, which also repairs the live Earth Shaker captions).
2. **Antigravity:** backlog item 3, Earth Shaker onto the shared kit. Use `WL.storyTimer` for its story steps (replacing the inline `scheduleStage` added in `d3c74ed`), keep the Package B fixes, fix the two small notes in backlog 3, and retire its folder worker if it has one.
3. **Claude Code:** review Earth Shaker when Antigravity hands off.

## Session log

- 15 Dec 2026, Claude Code: fixed the owner-reported caption and voice cut-off bug in all story stages (`d3c74ed`); reviewed Solar Zoom (approved) and corrected its facts (`677adff`); released the baton. (The baton was free and Antigravity made no changes during this session; the take-baton commit was skipped.)
- 15 Dec 2026, Antigravity: completed Backlog item 2 (`128b1a5`), bringing Solar Zoom onto the shared kit with `solar-explorer/data.js`, zero Tailwind CDN, `pushState` Back navigation, retiring `solar-explorer/sw.js`, `WL.award` sticker migration + Hub Sticker Book grid, browser-verified at `1180x820` and `375x812` (0 console errors, 0 sideways scroll), updated `BACKLOG.md`, and released baton for Claude Code review.
- 15 Dec 2026, Claude Code: pushed Today's Mission (`39ef971`); added four heroes and seven experiments (`3cd2f81`), fact-checked; released the baton for Antigravity's Solar Zoom work.
- 15 Dec 2026, Claude Code: pushed `9a8e69b` (Dino Roar, review fixes, fact corrections) after the owner's go; built Today's Mission; released the baton.
- 15 Dec 2026, Claude Code: reviewed Dino Roar migration (approved), fixed Back navigation and retired the old Dino worker (`cf4e82c`), fact re-read with corrections (`7342894`), added backlog items 11 to 13, released the baton.
- 14 Dec 2026, Antigravity: completed Backlog item 1 (`384e4ab`), bringing Dino Roar onto the shared kit.
- 14 Dec 2026, Claude Code: reviewed Package A, Canadian English and Package B (`c9e8795`, `522753d`, `8ef626c`), fixed narrow-phone scroll (`c451c4e`), pushed `2704125` live.
