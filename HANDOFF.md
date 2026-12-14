# Wonder Lab handoff

**Baton:** Claude Code (since 15 Dec 2026: fact re-read and review of Dino Roar migration 384e4ab).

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
- **Fact re-read:** second read of `science-heroes/heroes.js`, Wonder of the Day in `index.html`, and `dino-explorer/data.js`.

## Next step

1. **Claude Code:** run `/start`, vet and review Antigravity's Dino Roar migration commit (`384e4ab`, including `dino-explorer/data.js` facts/Canadian English, `dino-explorer/index.html` shared-kit layout at 375 px and 1180 px, and `shared/wonder.js` sticker migration and pronunciation helpers), then record your verdict here.
2. **Owner:** after Claude Code's review, give explicit go to push `main` to `origin/main` to publish Dino Roar live.
3. Next coding session: Backlog item **2** (Bring Solar Zoom onto the shared kit, Antigravity) or item **5** (Fact re-read, Claude Code).

## Session log

- 14 Dec 2026, Antigravity: completed Backlog item 1 (`384e4ab`), bringing Dino Roar onto the shared kit with `dino-explorer/data.js`, zero Tailwind CDN, one screen per activity, `WL.award` sticker migration + Hub Sticker Book grid, browser-verified at `1180x820` and `375x812` (0 console errors, 0 sideways scroll), updated `BACKLOG.md`, and released baton for Claude Code review.
- 14 Dec 2026, Claude Code: reviewed `c9e8795`, `522753d` and `8ef626c` (all approved), re-tested independently, fixed the narrow-phone sideways scroll and four British leftovers in `c451c4e`, pushed `2704125` live, released the baton.
- 14 Dec 2026, Antigravity: implemented Package A (`c9e8795`), switched to Canadian English per owner request (`522753d`), implemented Package B Earth Shaker subduction/overlap/sun fixes (`8ef626c`), visually verified at 1180 px and 400 px (0 console errors), updated `BACKLOG.md`, and released baton.
- 14 Dec 2026, Claude Code: vetted Antigravity's Package A and Package B against the code; approved both with tweaks; found the "T." sentence-split bug; set the order A, then B, then Dino Roar migration.
- 14 Dec 2026, Claude Code: built the shared kit, new hub, Home Lab, Science Heroes, icons, check script, and this handoff system.
