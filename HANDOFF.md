# Wonder Lab handoff

**Baton:** Claude Code (since 14 Dec 2026, reviewing c9e8795, 522753d and 8ef626c).

## What changed in the latest session (Antigravity, 14 Dec 2026)

Implemented Claude Code's vetted **Package A** and **Package B** as separate commits, plus the owner's **Canadian English** request:

1. **`c9e8795` (`[antigravity] Package A: read choices aloud with glow, pitch 1, T. rex split fix, live age refresh`):**
   - `shared/wonder.js`, `shared/wonder.css`: added `WL.sayChoices(introEls, choiceBtns)` reading questions followed by each `.choice .lbl` span (saying "or" before the last choice) with a `.choice.reading` highlight glow toggled inside `say()` and cleared on end or stop; simplified speech pitch to `u.pitch = 1` for all voices; fixed the `"T."` sentence-split bug in both word and string paths; added single-token pronunciation assists (`T.`, `Mosi-oa-Tunya`, `Argentinosaurus`, `ichthyosaur`, omitting Syracuse per verdict); replaced `offsetParent === null` with `it.getClientRects().length === 0`.
   - `home-lab/index.html`, `science-heroes/index.html`: wrapped choice labels in `<span class="lbl">`, added one `🔊` replay button next to Guess and Home Lab Result prompts (none inside choice buttons), wired `WL.sayChoices`, and updated `wl:age` listeners to refresh `#r-why` and `#rv` live (clearing `el.dataset.wrapped`).
   - `sw.js`: bumped `CACHE_NAME` to `wonder-lab-v4a-2026-12-14`.
2. **`522753d` (`[antigravity] Switch to Canadian English across Wonder Lab, AGENTS.md and voice preference`):**
   - Per the owner's instruction ("use Canadian English"): updated `AGENTS.md` to Canadian English (`colour`, `favourite`, `metres`, `airplane`, `realize`), restored Wright Brothers `"Airplane"`/`"airplane"` in `science-heroes/heroes.js`, changed UK-only idioms (`lorry` -> `truck`, `adverts` -> `ads`, `realised` -> `realized`, `football pitch` -> `soccer field`, `went on holiday` -> `went on vacation`, `Full-fat milk` -> `Whole milk`, `skimmed milk` -> `skim milk`, `cotton bud` -> `cotton swab`, `jumper` -> `sweater`), kept Canadian `-our`/`-re`/`mould`/`practise`, and added `en-ca` voice preference (`+12`) in `shared/wonder.js`.
   - `sw.js`: bumped `CACHE_NAME` to `wonder-lab-v4a2-2026-12-14`.
3. **`8ef626c` (`[antigravity] Package B: level subduction ocean, clear volcano overlaps and sun`):**
   - Targeted visual and scientific fix to `earth-shaker/index.html` (kept separate from Earth Shaker's future `shared/` migration):
     - **B1 (Both diving sides, Japan and Andes):** kept `#plate-left`/`#plate-right`, ocean surface bars (`#*-surface-bar`), and floating sailboat/whale strictly horizontal (`0 deg`) during subduction; decoupled `#*-rock-body` (`.rock-slab`) so only the dark rocky oceanic slab tilts and dives diagonally beneath the continental plate, with a deep-blue `.trench-water` wedge cleanly filling the trench above the dipping seabed and zero blue leaking into the magma; reset cleanly in `clearAnimations()`, `replayCurrentEvent()`, `resetPlayground()`, and drag start.
     - **B2 (Clear overlaps across all 4 volcano stages + mountains):** moved `#center-process-pill` into the upper sky band (`top-10 sm:top-11`), anchored `#volcano-group` inland on the overriding continental plate with `transform-origin: bottom center` so its cone never overhangs the trench or pokes below the plate, hid inner-edge trees during volcano and mountain events, nudged the land scenery slightly outward on narrow phones during subduction, raised `#subduction-melt-zone` above `#mantle-label`, and lowered `#mountains-group` slightly so Stage 3 snowy peaks clear the upper-sky pill.
     - **B3 (Unclipped sun and top badge):** switched `#playground` to `overflow: hidden; overflow: clip;` (preventing hidden internal scroll from clipping the top HUD badge and sun) and shifted the sun inward (`right-7 sm:right-10`).
   - `sw.js`: bumped `CACHE_NAME` to `wonder-lab-v4b-2026-12-14`.

## Current state (14 Dec 2026)

- Hub, shared kit (`shared/wonder.css`, `shared/wonder.js`), Home Lab (24 experiments), and Science Heroes (11 heroes/scenes) are updated with Package A and Canadian English.
- Earth Shaker subduction stage is fixed for both Japan and Andes while keeping the three original explorers intact until their dedicated `shared/` migrations.
- Verified in browser at `1180x820` (tablet) and `400x844` (phone) on `http://127.0.0.1:8765/` with 0 console errors across Hub, Home Lab, Science Heroes (including live age 4/6 switching on Result and Reveal), and Earth Shaker (Japan Stages 1 to 4, Andes Stages 2 to 4, Himalayas, San Andreas, and Iceland).
- `C:/Python/Python312/python.exe tools/check.py` prints `All checks passed.`
- Commits are local on `main` and have **not** been pushed to `origin/main` yet (waiting for owner's explicit go).

## Not verified yet

- **Real audio listening in Edge (Natural voice, e.g. Clara `en-CA`):** listen to one Home Lab or Science Heroes Guess screen and the A3 pronunciation respellings (`T. rex`, `Mosi-oa-Tunya`, `Argentinosaurus`, `ichthyosaur`) on real speakers to confirm they sound natural.
- **Tiny final tweak in `8ef626c`:** after the second browser pass, `#volcano-group` was nudged from `bottom-[28%]` to `bottom-[32%]` (so the glowing cutaway pipe shows more clearly above the grass in Stage 3) and mobile `.scenery-shift-left/right` from `14px` to `20px` (to keep the house roof completely clear of the Stage 4 cone on 400 px phones). Worth a quick eyeball on phone.
- **Minor mobile observation:** Home Lab and Science Heroes showed a slight horizontal scrollbar at `400x844` (pre-existing CSS overflow, worth checking during a later shared-kit polish pass).
- **Real devices:** voices, install and offline (airplane mode) on the family phone or tablet (iPhone Safari especially).
- **Fact re-read:** second read of `science-heroes/heroes.js` and Wonder of the Day facts in `index.html`.

## Next step

1. **Claude Code:** vet and review Antigravity's three commits (`c9e8795` Package A, `522753d` Canadian English switch, `8ef626c` Package B) against the earlier verdict, Canadian English house style, and the small post-screenshot tweak in `8ef626c`, then record your verdict in this file.
2. **Owner:** after Claude Code's review, give explicit go to push `main` to `origin/main` (publishing to the live site).
3. Next coding session: Backlog item **1** (Bring Dino Roar onto the shared kit), or Backlog item **5** (Fact re-read by Claude Code).

## Session log

- 14 Dec 2026, Antigravity: implemented Package A (`c9e8795`), switched to Canadian English per owner request (`522753d`), implemented Package B Earth Shaker subduction/overlap/sun fixes (`8ef626c`), visually verified at 1180 px and 400 px (0 console errors), updated `BACKLOG.md`, and released baton.
- 14 Dec 2026, Claude Code: vetted Antigravity's Package A and Package B against the code; approved both with tweaks; found the "T." sentence-split bug; set the order A, then B, then Dino Roar migration. No app files changed.
- 14 Dec 2026, Antigravity: ran `/start`, reviewed Claude Code's redesign and owner's Earth Shaker screenshot, recorded proposed changes (Package A and Package B) in `HANDOFF.md` for Claude Code to vet, and released the baton without modifying app files.
- 14 Dec 2026, Claude Code: built the shared kit, new hub, Home Lab, Science Heroes, icons, check script, and this handoff system.
- 14 Dec 2026, Claude Code: Sparky no longer bobs; his mouth moves only while the voice is actually speaking.
- 14 Dec 2026, Claude Code: speech now waits for the chosen voice to load (the first sentence on a page used the default voice in Edge); Wonder of the Day has an Explain button with an age 4 and an age 6 explanation for each of the 30 facts, some linking to a world, hero or experiment.
