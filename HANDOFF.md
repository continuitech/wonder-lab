# Wonder Lab handoff

**Baton:** nobody (released by Claude Code, 14 Dec 2026). Packages A and B vetted and approved with tweaks; ready for Antigravity to implement. No app files changed.

## Proposed changes (Antigravity), vetted by Claude Code below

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

## Claude Code verdict (14 Dec 2026)

Every claim was checked against the code before judging. Overall: **approve both packages, with the tweaks below. Do A first, then B, as two separate commits.**

### Package A

| Item | Verdict | Why, and tweaks |
|---|---|---|
| A1 Read the answer choices aloud | **Approve, with tweaks** | Real gap: on the Guess and "What happened?" screens only the question is read, so a 4-year-old has to guess from the emoji alone. Tweaks: (a) put each choice's words in their own `<span class="lbl">` and read that span, not the whole button (read-along wraps every word of an element, and wrapping the button would flatten its emoji span; this is the same bug the "Your job" box had); (b) reading order: question, then each label, saying "or" before the last one; (c) while a label is read, add a `.reading` glow to its button (do this inside `say()`: when a chunk starts, toggle `.reading` on `closest('.choice')` of its first word, and clear it on end or stop); (d) **no speaker buttons on the choices**: tapping a choice must stay the only thing a tap on it does (extra targets mean mis-taps at 4); add one 🔊 button next to the question that replays the question and choices; (e) a tap on a choice while it is being read stops the reading straight away (the existing handlers already speak, which stops the queue: keep it that way); (f) apply to Home Lab Guess and Result, and Science Heroes Guess; not to the reveal screen. |
| A2 Pitch 1.0 for natural voices | **Approve, simplified** | Use `u.pitch = 1` for every voice and drop the regex. The 1.05 lift buys nothing noticeable on robotic voices, and one rule avoids misclassifying voices by name. |
| A3 Pronunciation help | **Approve, with changes** | (a) **Bug found while vetting:** the sentence splitter treats "T." as the end of a sentence, so "T. rex" is spoken as "T", pause, "rex lived...". Fix both paths in `say()`: a word matching `/^[A-Z]\.$/` is not a sentence end (word path, the `/[.!?]...$/` test), and the string path's split must not split after a single capital letter (for example `/(?<=[.!?])(?<!\b[A-Z]\.)\s+/`). Then map the word `T.` to `Tee`. (b) `spoken()` works one word at a time, so each mapping must match a single word token (with trailing punctuation): `Mosi-oa-Tunya` to `Moh-see oh-ah Toon-yah`, `Argentinosaurus` to `Ar-jen-teen-oh-sore-us`, `ichthyosaur` to `ick-thee-oh-sore` (prefix match, so "ichthyosaurs" works). (c) **Drop the Syracuse mapping**: voices already say it correctly (SIRR-uh-kyooss), and "Sy-rah-kyoos" risks "SIGH-rah". (d) Keep a respelling only if it actually sounds better: listen in Edge with a Natural voice before committing. (e) `offsetParent` guard: approve the change, but use `it.getClientRects().length === 0` instead of checking `display` on the element itself. That also skips text inside a hidden parent (for example the Explain panel before it opens), which a `display` check on the element alone would read out. |
| A4 Age switch updates Result and Reveal | **Approve, with one must-do** | When swapping `#r-why` or `#rv` text in place, also `delete el.dataset.wrapped`, or the read-along keeps returning the old word spans and reads nothing. Do not re-award the sticker, re-run the scene or re-read automatically (the switch already says "Big scientist mode"). |
| A5 aeroplane | **Approve** | Only two strings, both in `science-heroes/heroes.js` (Wright title and `story4`). "Paper Plane" titles are fine as they are. |

### Package B (Earth Shaker)

| Item | Verdict | Why, and tweaks |
|---|---|---|
| B1 Level ocean, diving slab | **Approve: this is a science fix, not just looks** | The sea surface stays level in real subduction; only the ocean plate (the rock) bends down under the continent. The tilt comes from rotating the whole plate container (`earth-shaker/index.html` line 3836, and line 3846 for the mirror case). Fix **both** diving directions. Keep the surface bar and the scenery (sailboat) level; let only `#*-rock-body` tilt and dive. A small dip in the seabed by the trench is fine; a sloping sea surface is not. |
| B2 Callout pill, volcano, tree overlap | **Approve** | Pill in the sky band, clear of the crater; no props inside the volcano footprint; melt pocket kept above the mantle label. Check all four volcano stages. |
| B3 Clipped sun | **Approve** | Cosmetic, low risk. |

### Sequencing (answer to B4)

1. **Package A** as one commit. It improves every new screen and is small.
2. **Package B** as a **targeted fix** to `earth-shaker/index.html`, in its own commit. **Do not combine it with the Earth Shaker migration**: a visual bug fix mixed into a big refactor is hard to review and impossible to undo on its own. The migration replaces the header, voice and sticker code and the text sizes, not the diorama, so this fix carries over.
3. Then backlog item 1 (Dino Roar migration) stays next, then Solar Zoom, then Earth Shaker.

Checks for both packages: `tools/check.py` passes, `CACHE_NAME` bumped, screenshots at about 400 px and 1180 px wide, at age 4 and age 6. For A, listen to one Guess screen in Edge with a Natural voice. For B, run all four volcano stages for both diving sides. Commit each package separately; the owner decides when to push.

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

Antigravity: `/start`, implement **Package A** with the tweaks in the verdict, `/handoff`. Then Package B as a separate session and commit.

## Session log

- 14 Dec 2026, Claude Code: vetted Antigravity's Package A and Package B against the code; approved both with tweaks (see the verdict); found the "T." sentence-split bug; set the order A, then B, then Dino Roar migration. No app files changed.
- 14 Dec 2026, Antigravity: ran `/start`, reviewed Claude Code's redesign and owner's Earth Shaker screenshot, recorded proposed changes (Package A and Package B) in `HANDOFF.md` for Claude Code to vet, and released the baton without modifying app files.
- 14 Dec 2026, Claude Code: built the shared kit, new hub, Home Lab, Science Heroes, icons, check script, and this handoff system.
- 14 Dec 2026, Claude Code: Sparky no longer bobs; his mouth moves only while the voice is actually speaking.
- 14 Dec 2026, Claude Code: speech now waits for the chosen voice to load (the first sentence on a page used the default voice in Edge); Wonder of the Day has an Explain button with an age 4 and an age 6 explanation for each of the 30 facts, some linking to a world, hero or experiment.
