# Wonder Lab handoff

**Baton:** Antigravity (since 14 Dec 2026, 11:55). Previous release by Claude Code is live (commit f810cd6; handoff note e62f790 ahead of origin/main by 1 commit).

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

Owner tries it on the children's device. Then start backlog item 1 (bring Dino Roar onto the shared kit), one explorer per session.

## Session log

- 14 Dec 2026, Claude Code: built the shared kit, new hub, Home Lab, Science Heroes, icons, check script, and this handoff system.
- 14 Dec 2026, Claude Code: Sparky no longer bobs; his mouth moves only while the voice is actually speaking.
- 14 Dec 2026, Claude Code: speech now waits for the chosen voice to load (the first sentence on a page used the default voice in Edge); Wonder of the Day has an Explain button with an age 4 and an age 6 explanation for each of the 30 facts, some linking to a world, hero or experiment.
