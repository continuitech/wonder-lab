---
trigger: always_on
---

# Wonder Lab rules (Antigravity)

Read `AGENTS.md` in the repository root before doing anything: it is the shared brief for every agent working on this project (Claude Code works from the same file). Then read `HANDOFF.md` to see who holds the baton and what is next.

The rules that matter most:
- Only edit while you hold the baton in `HANDOFF.md`. Use the `/start` and `/handoff` workflows.
- Children are 4 and 6: every word can be heard, tap targets of 64 px or more, one main button per screen, guess before answer, no fail states.
- Facts must be true; experiments must be safe with a grown-up.
- No em dashes or en dashes. British English.
- Run `C:/Python/Python312/python.exe tools/check.py` and bump `CACHE_NAME` in `sw.js` before handing off.
- Commit with a message starting `[antigravity]`. Never push without the owner's explicit go: pushing publishes to the live site.
- Do not overwrite or revert changes you did not make; ask the owner.
