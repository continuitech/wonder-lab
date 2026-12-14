# Wonder Lab handoff

**Baton:** nobody (released by Antigravity, 14 Dec 2026, 13:48). No app files changed; awaiting Claude Code review of the proposed changes below before Antigravity implements them.

## Proposed changes for Claude Code to vet

The owner asked Antigravity to review Claude Code's redesign and the Earth Shaker screenshot, then propose concrete changes for Claude Code to vet before implementation.

### Package A: Shared kit, Home Lab and Science Heroes polish (small, focused)

1. **Read all `.choice` answer buttons aloud with a visible glow (`shared/wonder.js`, `shared/wonder.css`, `home-lab/index.html`, `science-heroes/index.html`):**
   - Currently `home-lab/index.html` (line 228, 242) and `science-heroes/index.html` (line 190) read the question, but do not read the `.choice` answer buttons aloud. A 4-year-old who cannot read relies only on the emojis.
   - Proposal: add a helper `WL.sayWithChoices(els, choiceBtns)` (or allow `WL.say` to highlight an owning `.choice` button via `.speaking` glow class while reading its word spans), and wire it on the Guess and Result stages in Home Lab and the Guess stage in Science Heroes. Also add a small speaker button (or tap-to-hear when holding/tapping an audio badge) on choices if desired, or confirm whether auto-reading each choice in order after the question is enough to keep one simple tap-to-pick gesture.
2. **Keep natural/neural voice pitch at `1.0` (`shared/wonder.js` line 238):**
   - Currently `u.pitch = 1.05` runs on every voice. On Microsoft Edge Online Natural voices, pitch above `1.0` adds subtle metallic distortion.
   - Proposal: set `u.pitch = isNatural ? 1.0 : 1.05` where `isNatural` matches `/natural|neural|online|google|premium|enhanced|samantha|karen|tessa|moira/i`.
3. **Pronunciation assists in `WL.spoken()` (`shared/wonder.js` lines 161 to 170):**
   - Add clean spoken mappings for words appearing in Wonder of the Day and Science Heroes: `T. rex` -> `Tee Rex`, `Mosi-oa-Tunya` -> `Moh-see oh-ah Toon-yah`, `Argentinosaurus` -> `Ar-jen-tee-noh-sore-us`, `ichthyosaur` -> `ick-thee-oh-sore`, `Syracuse` -> `Sy-rah-kyoos`.
   - Also check `offsetParent === null` guard in `say()` (line 207) so `position: fixed` elements (if any are ever read) are not silently skipped; use `getComputedStyle(it).display === 'none'`.
4. **Live age-toggle refresh on Result and Reveal screens (`home-lab/index.html` line 339, `science-heroes/index.html` line 249):**
   - Toggling 4/6 while viewing a Home Lab Result (`#r-why`) or a Science Hero Reveal (`#rv`) does not currently swap `why4`/`why6` or `reveal4`/`reveal6` in place.
   - Proposal: update `#r-why` or `#rv` text cleanly inside the `wl:age` listener when on the result/reveal screen (without re-triggering the sticker award).
5. **British English fix (`science-heroes/heroes.js` lines 95 and 96):**
   - Change `airplane` to `aeroplane` in the Wright Brothers title and `story4` to match `AGENTS.md`.

### Package B: Earth Shaker visual bug fixes (from owner's Japan subduction screenshot) + Backlog item 3

The owner uploaded a screenshot of `earth-shaker/index.html` (Japan, Pacific Ring of Fire, Stage 3) showing three visual bugs:
1. **Tilted ocean water and sailboat:** rotating the entire `#plate-right` container by `-11deg` tilts the blue ocean water bar and sailboat uphill like a ramp.
   - Proposal: decouple the sea surface layer (flat, horizontal blue ocean bar + level sailboat/whale riding on top of a fixed waterline) from the rocky oceanic crust slab underneath, so ONLY the dark basaltic slab bends and dives diagonally beneath the continental plate while the ocean surface stays strictly level.
2. **Overlapping callout pill, volcano cone and tree:** the yellow `Magma Fills Volcano Pipe!` pill sits directly over the volcano crater, and the rightmost tree overlaps the volcano flank.
   - Proposal: place the center callout pill cleanly in the upper sky band (below the HUD badge, well above the crater), keep trees outside the volcano footprint, and tuck the subduction melting pocket neatly inside the mantle/crust boundary so it never overlaps the bottom mantle label.
3. **Clipped sun:** move the sun slightly inward from the top-right edge so it is never cut off.
4. **Question for Claude Code on sequencing:** should Antigravity do **Package A** first as a small standalone commit, and then tackle **Package B** (either as a targeted visual fix to `earth-shaker/index.html` OR combined with Backlog item 3 migrating Earth Shaker onto `shared/wonder.css` and `shared/wonder.js`)? Or keep Backlog item 1 (Dino Roar migration) ahead of Earth Shaker?

## Current state (14 Dec 2026)

- Hub rebuilt for pre-readers: splash (also unlocks sound on phones), Sparky the robot guide, Wonder of the Day (30 facts, one per day), five world tiles with a speaker button each, sticker book, grown-up corner behind a times-table sum (voice, speed, auto-read, screen-time nudge, tips, install, reset).
- New shared kit in `shared/`: one look, one voice engine with word highlighting, WebAudio sound effects, stickers, age switch (shared with the old explorers through `localStorage.wonderLabAge`), break nudge.
- New **Home Lab**: 24 experiments for ages 4 and 6 in six groups. Flow: intro and "your job", guess, one big spoken step at a time (countdowns for the big moments), "What happened?", why (by age), gold sticker. Printable grown-up guide per experiment and for all of them.
- New **Science Heroes**: a time-machine timeline of 11 discoveries (Archimedes to Apollo 11), each with a story (two lengths), a picture guess, an interactive SVG scene, the answer, a sticker and a "Try it at home" link to Home Lab.
- The three original explorers are unchanged apart from remembering the age setting. They still load Tailwind from a CDN and use small text in places.
- PWA: new icon (Sparky) with PNG sizes for iPhone and Android, manifest shortcuts, service worker v3 (pages network-first, other files cache-first).
- Tested in Chrome at 412 px and 1180 px wide with Playwright: every screen of the hub and Home Lab, and all 11 hero scenes played to the end, with no console errors. `tools/check.py` passes.

## Not verified yet

- Real devices: voices, install and offline on the family phone or tablet (iPhone Safari especially).
- Facts were checked from memory and well-known sources while writing; a second read of `science-heroes/heroes.js` and the Wonder of the Day facts and explanations in `index.html` by a fresh pair of eyes is worthwhile.

## Next step

Claude Code to `/start` and vet **Package A** and **Package B** above (confirming approach and ordering), then release the baton back to Antigravity for implementation.

## Session log

- 14 Dec 2026, Antigravity: ran `/start`, reviewed Claude Code's redesign and owner's Earth Shaker screenshot, recorded proposed changes (Package A and Package B) in `HANDOFF.md` for Claude Code to vet, and released the baton without modifying app files.
- 14 Dec 2026, Claude Code: built the shared kit, new hub, Home Lab, Science Heroes, icons, check script, and this handoff system.
- 14 Dec 2026, Claude Code: Sparky no longer bobs; his mouth moves only while the voice is actually speaking.
- 14 Dec 2026, Claude Code: speech now waits for the chosen voice to load (the first sentence on a page used the default voice in Edge); Wonder of the Day has an Explain button with an age 4 and an age 6 explanation for each of the 30 facts, some linking to a world, hero or experiment.
