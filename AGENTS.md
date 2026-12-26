# Wonder Lab: brief for every AI agent (Claude Code and Antigravity)

This is the one shared brief. Claude Code reads it through `CLAUDE.md`; Antigravity reads it through `.agent/rules/wonder-lab.md`. Change project rules here, not in those two files.

## What this is

A family Progressive Web App of science play for **two boys aged 4 and 6**. A grown-up is usually nearby. Live site: https://continuitech.github.io/wonder-lab/ (GitHub Pages serves the `main` branch of `continuitech/wonder-lab`; this repository is public).

| Path | What it is |
|---|---|
| `index.html` | Hub: splash, Sparky the robot, Wonder of the Day, a subject map (seven islands, each opening its own worlds, plus Home Lab and Science Heroes), sticker book, grown-up corner (behind a sum) |
| `shared/wonder.css`, `shared/wonder.js` | The shared kit: look, voice with read-along highlight, sounds, stickers, age switch, top bar, grown-up gate, play-time limit, guess-first helper, "your turn, for real" card |
| `shared/journal.js` | My Science Journal: a photo or drawing after a Home Lab experiment, kept in IndexedDB on the device only. Used by Home Lab and the hub's sticker book |
| `home-lab/` | 32 real experiments to do at home (`experiments.js` is the data) |
| `science-heroes/` | Time machine of 15 famous experiments (`heroes.js` data, `scenes.js` interactive SVG scenes) |
| `dino-explorer/`, `solar-explorer/`, `earth-shaker/`, `body-explorer/`, `ocean-explorer/`, `weather-explorer/`, `faiths-explorer/`, `memory-games/`, `town-explorer/`, `nature-explorer/`, `echo-explorer/`, `machines-explorer/`, `plant-explorer/`, `waves-explorer/`, `builders-explorer/`, `magnet-explorer/`, `forces-explorer/`, `float-explorer/`, `melt-explorer/`, `mix-explorer/`, `fractions-explorer/`, `times-explorer/`, `drop-explorer/`, `moon-explorer/`, `parts-explorer/`, `cards-explorer/` (two decks and two hub tiles: `#math` and `#words`), `read-explorer/` | The explorer, reading, and game worlds, each an `index.html` plus a `data.js`, all on the shared kit. `faiths-explorer` presents world religions from a Baháʼí perspective: say "Baháʼís believe" for Baháʼí views and describe each faith as its own followers would |
| `sw.js`, `manifest.webmanifest`, `icon*` | PWA: offline cache, install, icons |
| `tools/check.py` | Checks to run before every handoff |
| `tools/render_icons.py` | Rebuilds the PNG icons from `icon.svg` |
| `HANDOFF.md` | The baton: who is working, current state, next steps |
| `BACKLOG.md` | Prioritized work list |
| `AUDIT.md` | Engagement and screen-use audit (Dec 2026): findings, fix plan with status, drafted content, voice research |

No build step, no framework, no npm. Plain HTML, CSS and JavaScript that runs straight from the folder.

## Design rules for ages 4 and 6 (do not break these)

1. **Pre-readers first.** Every word a child sees can be heard: tap it (`data-say`) or it is read automatically. Pictures carry the meaning; text supports them.
2. **Big targets.** 64 px minimum for anything a child taps; 84 px or more for the main action. **Tap the thing itself:** if a scene shows an object the child acts on (a salt shaker, a switch, a paint pot), tapping it does the same as its button (`WL.sceneTap()`), and the button stays. No hover-only actions, no long-press, no precise dragging needed (dragging may be an extra, never the only way).
3. **One idea per screen, one main button.** Short sentences. A 4-year-old should never need to read to move forward.
4. **The Scientist Loop:** wonder, guess, test, notice, explain. Always guess before showing an answer. Use `WL.guess()` for the guess: it shuffles the choices, reads them aloud and never marks the guess right or wrong (the test does that). Never leave the right answer in a fixed place: shuffle with `WL.shuffle()`.
5. **Praise effort and guessing, never punish.** No fail states, no lives, no timers that pressure. A wrong guess gets "Surprise! Scientists love surprises."
6. **Two levels.** Each age has its own drawn hero: Star Flyer (`WL.ageIcon(4)`) and Turbo Racer (`WL.ageIcon(6)`). A grown-up can choose a picture on the device instead (`state.players`, never uploaded); never add such a picture to this repository. The drawn heroes are our own designs; never use characters from films, games or comics on this public site. Age 4: shorter story, simpler reason, hands-on job. Age 6: longer story, deeper reason, measuring or recording challenge. Read the age with `WL.age()`; it is shared across all apps through `localStorage.wonderLabAge`. **Each age is an account:** stickers, guesses, cards, mission and finished worlds live in `state.profiles[4]` and `[6]` (the kit swaps them; just use `WL.state.stickers` and so on). Anything a world keeps under its own localStorage name must use `WL.mine(name)` and be listed in `OWN_KEYS`.
7. **Off the screen is the goal.** Every Science Hero links to a Home Lab experiment; Home Lab steps are done for real with a grown-up. End an activity with a "Your turn, for real!" card (`WL.realCard()`; `WL.realIdea()` gives an idea that needs no materials). When play time is up, Sparky's goodbye screen gives one thing to do for real.
8. **Safe and calm.** No ads, no links out of the app for children, no purchases, no data leaves the device, no personal data collected. Journal photos and drawings stay in the browser on the device: never add anything that uploads them. Saving a copy or deleting a page is behind the grown-up gate. Gentle sounds, a mute button, `prefers-reduced-motion` respected.
9. **Grown-up areas sit behind the gate** (`WL.gate()`, a times-table sum). Grown-up text may be smaller and denser; children's text may not.
   **Listen first:** while Sparky is reading, step buttons wait for him (`WL.voiceBusy()`, the `LISTEN` list in `shared/wonder.js`). The page scrolls to follow what he reads (`follow()` in the kit), so a question and its answers are always in view. After each test the instruction must name the next step (`guideTick()` in the kit does it for `#lab-btns`; see its comment). Captions show his words in the top banner when they are not on the page; call `WL.captions(false)` where that would give an answer away. A new kind of step button needs `data-listen`; a guess or a way out must never wait, and neither must the controls of something that keeps moving while he talks (`data-nowait`, as on the submarine in `float-explorer/`). In the summary at the end everything waits, the check question's answers too.
10. **Collecting is the reward, and it is earned by doing.** Stickers (`WL.award`) for finishing things; gold stickers for doing a Home Lab experiment for real. A lab's sticker comes only after everything in it: the guess, every test, the explanation, then a right answer to one check question (`WL.check()`), with kind clues and as many tries as it takes. Never give a sticker for one tap or for watching. `WL.award` celebrates a sticker once and shows only a quiet note (`WL.toast`) on a repeat.
11. **Calm, with an ending.** A grown-up sets the play time (session length, then a rest) in the grown-up corner; the shared kit runs it on every page through `WL.startBreakTimer()`. Rounds are finite: no endless "next" loops, no auto-advance, no pulsing "next" buttons. Home Lab calls `WL.playPause(true)` while an experiment is done for real.

## Content rules

- **Facts must be true.** Check dates, names and numbers before adding them. Where history is a legend (Archimedes' bath, Galileo's tower), say "The story says". Note in your handoff anything you could not verify.
- **Experiments must be safe for a 4-year-old with a grown-up.** Heat, sharp things and balloons are grown-up jobs (start the step with "Grown-up job:"). Name choking risks in `safety`. Never re-enact dangerous history (for example, Franklin's kite in a storm).
- **Canadian English** (colour, favourite, metres, airplane, realize). Short sentences in children's text.
- **No em dashes or en dashes** anywhere in our own files (house style; `tools/check.py` enforces it). Use a comma, a colon or a full stop.
- The repository is public: no family names, photos, addresses or personal paths in any file.

## How to add things

- **An experiment:** copy a block in `home-lab/experiments.js`, give it a unique `id`, fill every field (the header comment explains them). If it links to a hero, set `hero`.
- **A Science Hero:** add an entry to `science-heroes/heroes.js` (in date order), write `S.<id>` in `scenes.js` (an SVG scene with `run()` returning a Promise; set `tap: true` if the child plays it by tapping inside the scene), and set `home` to an experiment id.
- **A new world (explorer):** make a folder with its own `index.html` that loads `../shared/wonder.css` and `../shared/wonder.js`, calls `WL.mountTopbar({ title, logo, root: '../' })`, `WL.registerSW('../')` and `WL.startBreakTimer('../')`, and awards stickers with `WL.award('<world>:<id>', {...})`. In `index.html` add it to `WORLDS`, give it a `*_STICKERS` array, add that to `SETS`, add the world to `FLOW` in `shared/wonder.js` (the Next button), and put its id in one island's `worlds` in `ISLANDS`. Add its files to `CORE_ASSETS` in `sw.js`. If a lab leaves a world, keep its old sticker in the lists with `moved: true`: it then shows and counts only for a child who earned it.

## Before you hand off (every time)

1. `C:/Python/Python312/python.exe tools/check.py` must print "All checks passed."
2. Bump `CACHE_NAME` in `sw.js` (for example `wonder-lab-v4-2026-12-20`) whenever app files changed; the check fails if you forget.
3. Look at what you changed in a real browser at phone width (about 400 px) and tablet width. Serve the folder with `C:/Python/Python312/python.exe -m http.server 8765` and open http://127.0.0.1:8765/. Service workers and voices need http, not `file://`.
4. Commit with a message that starts with your tool's name: `[claude] ...` or `[antigravity] ...`.
5. **Never push without the owner's explicit go.** Pushing `main` publishes to the live site the children use.
6. Update `HANDOFF.md` (release the baton, say what changed, what is next, anything unverified) and commit it.

## Working together (the baton)

Only one agent edits at a time. `HANDOFF.md` says who holds the baton.

- **Start** (`/start` in either tool): read this file, `HANDOFF.md` and `BACKLOG.md`; run `git status` and `git log --oneline -8`; if the baton is held by the other tool, stop and ask the owner; otherwise take the baton, commit that, and confirm the task with the owner.
- **Handoff** (`/handoff` in either tool): run the checklist above, write the handoff, release the baton, commit.
- If you find uncommitted changes you did not make, do not overwrite or revert them: describe them and ask the owner.
- Keep each session to one backlog item where possible, so every commit is easy to review and undo.

Strengths to play to: Antigravity is good at visual iteration in its built-in browser and at broad refactors of the big explorer files; Claude Code is good at careful content (facts, safety wording), checks and reviews. Either can do either.
