# Wonder Lab backlog

Most important first. One item per session where possible. Mark done items `[x]` with the date and the tool, for example `[x] (16 Dec, Antigravity)`.

## Now

- [ ] **3. Bring Earth Shaker onto the shared kit.** Retire its folder worker the same way (`earth-shaker/sw.js` with `earth-shaker` prefix, if it has one). Same pattern as Dino Roar and Solar Zoom: load `../shared/wonder.css` and `wonder.js`, migrate `earthShakerStickers`, one focused screen per activity, 20 px+ text, 64 px+ targets, remove Tailwind CDN. Also fix two small things from the Package B review: on phones the orange melt pocket covers the end of the "Thick Land Piece" label; and hold the Stage 3 callout ("Magma Fills Volcano Pipe!") longer, or read it aloud, before the eruption replaces it. Suggested: Antigravity.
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

- [ ] Ocean Deep explorer (coral reefs to the midnight zone).
- [ ] Body Heroes explorer (heart, lungs, bones, brain).
- [ ] Weather Makers explorer (clouds, rainbows, lightning, wind).
- [ ] Record-your-own-voice option for a parent to narrate a story.

## Done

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
