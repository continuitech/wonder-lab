---
description: End a Wonder Lab session (release the baton for Antigravity or the next session)
---

1. If app files changed, bump `CACHE_NAME` in `sw.js` (new version number and today's date).
2. Run `C:/Python/Python312/python.exe tools/check.py`. Fix everything it reports until it prints "All checks passed."
3. Check the changed screens in a real browser (Playwright with Chrome) at phone width (about 400 px) and tablet width, and look at the screenshots.
4. Commit the work: `git add -A` then `git commit -m "[claude] <what changed>"`.
5. Update `HANDOFF.md`:
   - Baton: `nobody (released by Claude Code <date and time>)`
   - Last session: what changed, which files, anything not finished or not verified (facts, devices, voices).
   - Next step: the one thing the next agent should do first.
   - Tick or add items in `BACKLOG.md`.
6. Commit: `git commit -am "[claude] handoff"`.
7. Do not push. Tell the owner the work is committed and ask whether to push (pushing publishes to the live site).
