# Wonder Lab handoff

**Baton:** nobody (released by Claude Code, 15 Dec 2026). New heroes and experiments committed (`3cd2f81`); not pushed yet. Antigravity is free to start Solar Zoom.

## What changed in the latest session (Antigravity, 14 Dec 2026)

Completed **Backlog item 1: Bring Dino Roar onto the shared kit** in commit **`384e4ab`** (`[antigravity] Bring Dino Roar onto shared kit, remove Tailwind CDN, migrate stickers`):

- **`dino-explorer/data.js` (new):** Extracted all Dino Roar content (7 fossil sites, 5 time eras, 4 multi-stage story captions, 5 Dino Detective cases, continent-drift keyframes, 6 Feed & Size-Up dinos, 5 Fossil Dig sites with SVGs, 8 Survival Quiz creatures, 6 Roar & Tracks pads with SVGs, and 5 sticker definitions) in Canadian English with zero em/en dashes and age 4 / age 6 levels.
- **`dino-explorer/index.html` (refactored):**
  - Replaced the 5,206-line Tailwind-CDN scroll wall with Wonder Lab's shared kit (`../shared/wonder.css` + `../shared/wonder.js` + `./data.js`), zero Tailwind CDN, `WL.mountTopbar`, `WL.registerSW('../')`, `WL.startBreakTimer('../')`, `WL.say` / `WL.sayChoices`, and `WL.award('dino:<id>')`.
  - Organized into a big visual menu of 7 focused one-screen-at-a-time views (`#stage`, `#map`, `#feed`, `#dig`, `#evolve`, `#sort`, `#track`) plus the 5-case **Dino Detective** mode and an off-screen link to Home Lab's **Fossil Prints** experiment (`../home-lab/index.html#fossil-prints`).
  - Kept all interactive dioramas, synthesized WebAudio dino sounds (roar, stomp, hatch, clang, whoosh, asteroid, chirp, chomp, brush, splash, respecting `WL.state.sound`), continent-drift Time Machine, and all 5 Dino Labs, while making child-facing text 20 px+ and tap-to-hear (`data-say`), tap targets 64 px+ where possible, and adding a tap-friendly **Brush More!** button to the Fossil Dig Pit so dragging is never required.
  - Applied `overflow: hidden; overflow: clip;` on `#playground`, placed the stage toy buttons cleanly below the 4 story buttons so dinosaurs are unobstructed, and updated age 4 / age 6 live on every view via `wl:age`.
- **`shared/wonder.js`:** Added one-time migration of legacy `localStorage.dinoRoarStickers` into `wonderLab.stickers['dino:*']` (removing `dinoRoarStickers` from `WL.LEGACY` so stickers are never double-counted), and added pronunciation helpers for dinosaur and site names (`Chicxulub`, `Archaeopteryx`, `Eoraptor`, `Giraffatitan`, `Ankylosaurus`, `Pteranodon`, `Pangaea`, `Luangwa`, `Tendaguru`, `Ischigualasto`, `K-Pg`, `MYA`).
- **`index.html`:** Updated Dino Roar's world tile progress counter to read `WL.has('dino:...')` and added a dedicated `🦖 Dino Roar! (X / 5)` grid inside the Hub Sticker Book.
- **`sw.js`:** Added `./dino-explorer/data.js` to `CORE_ASSETS` and bumped `CACHE_NAME` to `wonder-lab-v5-2026-12-14`.
- **`tools/check.py`:** Removed `dino-explorer/index.html` from `LEGACY` so it is now checked for zero em/en dashes alongside all modern Wonder Lab files.

## New heroes and experiments (Claude Code, 15 Dec 2026)

`3cd2f81`: four new Science Heroes (Benjamin Franklin, Louis Pasteur, Katherine Johnson, Wangari Maathai; 15 in all, in date order) with stories, guesses, scenes and Home Lab links; seven new experiments (Glitter Germs, Ice Melt Race, Straw Rocket Launch, Cup and String Phone, The Floating Ball, Shadow Tracker, Soil Wash-Away; 31 in all). The Maathai scene is played by tapping (plant three trees). Checked against sources by an independent pass, with its notes applied (for example no cinnamon as pretend germs, Glenn's request paraphrased rather than quoted, the Franklin kite story hedged with a clear "never fly a kite in a storm"). All four scenes and seven experiments played through in Chrome with no errors; timeline fits at 412 px.

## Today's Mission (Claude Code, 15 Dec 2026)

Hub card above Wonder of the Day: one Home Lab experiment a day, with its picture, a one-line description, "you will need" pictures (tap to hear), **Start the mission**, **Meet the hero** (when the experiment has one) and **Another mission** (for a missing ingredient). Sparky's greeting announces it. Logic in `shared/wonder.js` (`WL.mission`, `WL.todaysMissionId`, `WL.completeMission`), stored in `state.mission = { day, id, done }`: the same all day, preferring experiments not yet done. Home Lab puts a "Today's Mission" ribbon on that tile, and finishing it adds "Mission complete!" with confetti; the hub card then shows it done. No streaks or penalties by design (no pressure for 4 and 6 year olds). Tested: announce, reload, ribbon, completion, swap, next day, widths 360 to 1180, no errors.

## Claude Code review and fact re-read (15 Dec 2026)

**Dino Roar migration `384e4ab`: approved.** Same look and voice as the rest of the app, a clear picture menu of seven activities, no Tailwind, no console errors, no sideways scroll at 360 px. Sticker migration checked: the old ids (feed, dig, evolve, sort, track) match the new ones, so the children keep their Dino stickers. Pronunciation additions are correct. Two fixes made in `cf4e82c`:
- **Back button:** activities used `replaceState`, so the phone's Back button left Dino Roar instead of returning to its menu. Now `pushState`, and the in-app "Dino Roar" button steps back in history so both agree. Tested.
- **Old offline worker:** devices that played the old Dino Roar still had its own worker (scope `/dino-explorer/`), which would keep serving stale copies ahead of the main worker indefinitely. `dino-explorer/sw.js` is now a retiring worker that deletes its cache and unregisters. Tested by installing `f091657` in a Chrome profile and then visiting the new version: only the root worker remains and the old cache is gone. Use the same file for Solar Zoom and Earth Shaker (added to backlog items 2 and 3).
- Minor, not fixed: the Time Machine map pins are 9 px on phones (backlog 12); Story Stage has a few 12 to 14 px labels ("Drag Me!", "Tap buried fossils to dig!").

**Fact re-read (`7342894`).** Two research passes checked about 350 claims against published sources (NHM, Smithsonian, Britannica, NPS, journals). No outright errors in the heroes or daily facts; real errors in the dinosaur data; missing safety notes in experiments. Fixed:
- Dino: period dates (Triassic 252 to 201, Cretaceous ends 66, Cenozoic from 66), dinosaurs lasted about 165 (not 180) million years, first flowers about 125 million years ago, Archaeopteryx is "one of the first birds", Giraffatitan had chisel-shaped teeth and did not grind food with stomach stones, Spinosaurus swimming hedged, Zambian fossils are Permian and Triassic (no described Cretaceous sauropods), Pteranodon died out long before the asteroid so the quiz now uses Quetzalcoatlus.
- Heroes: "The story says" added to the Archimedes crown story, Hooke used (did not build) his microscope, Mary Anning timeline (Joseph found the skull, Mary dug the skeleton a year later), Kitty Hawk, North Carolina, Goodall's chimp used a grass stem throughout.
- Facts: first sharks "more than 400 million years ago", Argentinosaurus "30 metres or more, heavier than ten elephants".
- Experiments: latex allergy (balloons), marshmallow choking, never cap the volcano, water and magnifiers focusing sunlight, grown-ups lift stones (scorpions, snakes), warm not hot water, flour dust, salt dough and pets, invisible ink heating that actually works, a metre ruler for the reflex test (a 30 cm ruler is too short for a 4-year-old), plants move water by more than capillary action, soap and germs explained correctly.
- Left as they are (contested or fine for this age): Apollo footprints "still there", rainbow "Sun behind you", blue whale size, the Time Machine starting at 245 million years ago.

## Current state (14 Dec 2026)

- Hub, shared kit, Home Lab (24 experiments), Science Heroes (11 scenes), and **Dino Roar** (all 7 views + Detective) all run on `shared/wonder.css` + `shared/wonder.js` with zero Tailwind CDN.
- Solar Zoom and Earth Shaker remain the two remaining legacy explorers on Tailwind CDN (Backlog items 2 and 3).
- Browser-verified Dino Roar and the Hub Sticker Book on `http://127.0.0.1:8765/` at `1180x820` (tablet) and `375x812` (narrow phone), at age 4 and age 6:
  - 0 console errors, `hasTailwindCdn: false`.
  - 0 horizontal overflow (`scrollWidth <= innerWidth`) across all 8 Dino Roar views at `375x812`.
  - Verified live age 4/6 switching, Time Machine Pangaea & 66M impact animations, Feed & Size-Up, Fossil Dig Pit canvas + **Brush More!** sticker award (`dino:dig`), Evolve-a-Dino survivor win + sticker award (`dino:evolve`), 66M Survival Quiz choices, Roar & Tracks Mystery Quiz, and Hub Sticker Book displaying `🦖 Dino Roar! (2 / 5)` with `⭐ Done!` ribbons on the Dino menu.
- `C:/Python/Python312/python.exe tools/check.py` prints `All checks passed.`
- Commit `384e4ab` is local on `main` and has **not** been pushed to `origin/main` yet.

## Not verified yet

- **Real audio listening in Edge (Natural voice, e.g. Clara `en-CA`):** listen to the newly added dino pronunciation helpers (`Chicxulub`, `Archaeopteryx`, `Giraffatitan`, `Ischigualasto`, `Luangwa`) in `shared/wonder.js` on real speakers.
- **1-line mobile sun offset tweak in `384e4ab`:** after the second 375 px pass, `#stage-sun` under `@media (max-width: 560px)` was moved to `top: 66px; left: 20px; right: auto;` so it clears the wrapped 2-line location badge on narrow phones. Worth a quick eyeball during Claude Code's review.
- **Dino Roar legacy folder files:** `dino-explorer/sw.js` and `dino-explorer/manifest.webmanifest` are still in the folder (no longer registered by `dino-explorer/index.html`) until Backlog item 10 removes the legacy per-folder service workers.
- **Real devices:** voices, install and offline (airplane mode) on the family phone or tablet (iPhone Safari especially).
- ~~Fact re-read~~ Done 15 Dec (`7342894`).

## Next step

1. **Owner:** give the go to push `3cd2f81` (new heroes and experiments).
2. **Antigravity:** backlog item 2, Solar Zoom onto the shared kit, then retire `solar-explorer/sw.js` with the `dino-explorer/sw.js` pattern. When it adds Solar Zoom stickers, follow the Dino Roar pattern in `index.html` (sticker book section and tile progress).
3. **Claude Code:** review Antigravity's Solar Zoom work when it hands off.

## Session log

- 15 Dec 2026, Claude Code: pushed Today's Mission (`39ef971`); added four heroes and seven experiments (`3cd2f81`), fact-checked; released the baton for Antigravity's Solar Zoom work.
- 15 Dec 2026, Claude Code: pushed `9a8e69b` (Dino Roar, review fixes, fact corrections) after the owner's go; built Today's Mission; released the baton.
- 15 Dec 2026, Claude Code: reviewed Dino Roar migration (approved), fixed Back navigation and retired the old Dino worker (`cf4e82c`), fact re-read with corrections (`7342894`), added backlog items 11 to 13, released the baton.
- 14 Dec 2026, Antigravity: completed Backlog item 1 (`384e4ab`), bringing Dino Roar onto the shared kit with `dino-explorer/data.js`, zero Tailwind CDN, one screen per activity, `WL.award` sticker migration + Hub Sticker Book grid, browser-verified at `1180x820` and `375x812` (0 console errors, 0 sideways scroll), updated `BACKLOG.md`, and released baton for Claude Code review.
- 14 Dec 2026, Claude Code: reviewed `c9e8795`, `522753d` and `8ef626c` (all approved), re-tested independently, fixed the narrow-phone sideways scroll and four British leftovers in `c451c4e`, pushed `2704125` live, released the baton.
- 14 Dec 2026, Antigravity: implemented Package A (`c9e8795`), switched to Canadian English per owner request (`522753d`), implemented Package B Earth Shaker subduction/overlap/sun fixes (`8ef626c`), visually verified at 1180 px and 400 px (0 console errors), updated `BACKLOG.md`, and released baton.
- 14 Dec 2026, Claude Code: vetted Antigravity's Package A and Package B against the code; approved both with tweaks; found the "T." sentence-split bug; set the order A, then B, then Dino Roar migration.
- 14 Dec 2026, Claude Code: built the shared kit, new hub, Home Lab, Science Heroes, icons, check script, and this handoff system.
