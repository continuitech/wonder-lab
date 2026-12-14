"""Wonder Lab pre-handoff checks. Run before every commit or handoff:

    C:/Python/Python312/python.exe tools/check.py

Exit code 0 = all good, 1 = something to fix. Checks:
  1. Every file in sw.js CORE_ASSETS exists (a missing one breaks offline install).
  2. sw.js CACHE_NAME changed if any app file changed since the last commit.
  3. JavaScript parses (node --check) for .js files and inline <script> blocks.
  4. Data links: experiment ids unique, every hero has a scene, every
     hero.home / experiment.hero points at something real, answers in range.
  5. House style: no em dash or en dash characters in our own files.
"""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LEGACY = {"earth-shaker/index.html", "dino-explorer/index.html", "solar-explorer/index.html"}
problems, notes = [], []


def rel(p):
    return p.relative_to(ROOT).as_posix()


def own_files():
    skip = {".git", "node_modules"}
    for p in ROOT.rglob("*"):
        if p.is_file() and not (set(p.relative_to(ROOT).parts) & skip) and p.suffix in {".html", ".js", ".css", ".md", ".webmanifest", ".json", ".py"}:
            yield p


# 1. service worker asset list ---------------------------------------------
sw = (ROOT / "sw.js").read_text(encoding="utf-8")
assets = re.findall(r"'\./([^']*)'", sw.split("CORE_ASSETS", 1)[1].split("];", 1)[0])
for a in assets:
    target = ROOT / (a or "index.html")
    if not target.exists():
        problems.append(f"sw.js lists ./{a} but the file does not exist")

# 2. cache version bumped? ---------------------------------------------------
try:
    changed = subprocess.run(["git", "status", "--porcelain"], cwd=ROOT, capture_output=True, text=True).stdout.splitlines()
    app_changes = [c[3:] for c in changed if re.search(r"\.(html|js|css|png|svg|webmanifest)$", c) and "tools/" not in c and "sw.js" not in c]
    sw_changed = any(c[3:].strip() == "sw.js" for c in changed)
    if app_changes and not sw_changed:
        problems.append("app files changed but sw.js CACHE_NAME was not bumped (families would keep the old version)")
except FileNotFoundError:
    notes.append("git not found: skipped the cache-version check")

# 3. JavaScript syntax -------------------------------------------------------
def node_check(code, label):
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as f:
        f.write(code)
        name = f.name
    r = subprocess.run(["node", "--check", name], capture_output=True, text=True)
    Path(name).unlink(missing_ok=True)
    if r.returncode != 0:
        msg = (r.stderr.strip().splitlines() or ["?"])
        problems.append(f"JS syntax error in {label}: {msg[-1] if len(msg) < 2 else ' | '.join(msg[-3:])}")

try:
    for p in own_files():
        if p.suffix == ".js":
            node_check(p.read_text(encoding="utf-8"), rel(p))
        elif p.suffix == ".html":
            html = p.read_text(encoding="utf-8")
            for i, block in enumerate(re.findall(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", html, re.S)):
                if block.strip():
                    node_check(block, f"{rel(p)} inline script {i + 1}")
except FileNotFoundError:
    notes.append("node not found: skipped the JavaScript syntax check")

# 4. data links --------------------------------------------------------------
def load_data(path, var):
    code = (ROOT / path).read_text(encoding="utf-8")
    script = "global.window={};" + code + f";console.log(JSON.stringify(window.{var}))"
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as f:
        f.write(script)
        name = f.name
    r = subprocess.run(["node", name], capture_output=True, text=True, encoding="utf-8")
    Path(name).unlink(missing_ok=True)
    if r.returncode != 0:
        problems.append(f"could not load {path}: {r.stderr.strip()[:200]}")
        return []
    return json.loads(r.stdout)

try:
    exps = load_data("home-lab/experiments.js", "EXPERIMENTS")
    cats = load_data("home-lab/experiments.js", "LAB_CATS")
    heroes = load_data("science-heroes/heroes.js", "HEROES")
    scenes_src = (ROOT / "science-heroes/scenes.js").read_text(encoding="utf-8")
    eids = [e["id"] for e in exps]
    hids = [h["id"] for h in heroes]
    for dup in {i for i in eids if eids.count(i) > 1}:
        problems.append(f"experiment id used twice: {dup}")
    for dup in {i for i in hids if hids.count(i) > 1}:
        problems.append(f"hero id used twice: {dup}")
    for e in exps:
        if e.get("cat") not in cats:
            problems.append(f"experiment {e['id']}: unknown cat {e.get('cat')}")
        if e.get("hero") and e["hero"] not in hids:
            problems.append(f"experiment {e['id']}: hero '{e['hero']}' does not exist")
        a, n = e["predict"].get("answer"), len(e["predict"]["choices"])
        if a is not None and not (0 <= a < n):
            problems.append(f"experiment {e['id']}: answer {a} out of range")
        for k in ("why4", "why6", "job4", "job6", "kid", "safety"):
            if not e.get(k):
                problems.append(f"experiment {e['id']}: missing {k}")
    for h in heroes:
        if h.get("home") not in eids:
            problems.append(f"hero {h['id']}: home experiment '{h.get('home')}' does not exist")
        if not re.search(rf"\bS\.{re.escape(h['id'])}\s*=", scenes_src):
            problems.append(f"hero {h['id']}: no scene S.{h['id']} in scenes.js")
        a, n = h["predict"].get("answer"), len(h["predict"]["choices"])
        if a is None or not (0 <= a < n):
            problems.append(f"hero {h['id']}: answer must be a valid index")
    notes.append(f"{len(exps)} experiments, {len(heroes)} heroes")
except (FileNotFoundError, OSError) as err:
    problems.append(f"data check could not run: {err}")

# 5. house style: no em or en dashes in our own files ------------------------
for p in own_files():
    if rel(p) in LEGACY:
        continue
    for n, line in enumerate(p.read_text(encoding="utf-8").splitlines(), 1):
        if "\u2014" in line or "\u2013" in line:
            problems.append(f"dash character in {rel(p)}:{n} (rephrase with a comma, colon or full stop)")

for n in notes:
    print("note:", n)
if problems:
    print(f"\n{len(problems)} problem(s):")
    for p in problems:
        print("  x", p)
    sys.exit(1)
print("All checks passed.")
