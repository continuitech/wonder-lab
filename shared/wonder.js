/* Wonder Lab shared engine (window.WL).
   Used by the hub, Home Lab and Science Heroes. Plain JS, no build step.
   Storage: localStorage "wonderLab" (JSON). Legacy keys kept in sync for the
   three original explorers: wonderLabAge, earthShakerVoiceURI, wonderLabSpeechRate. */
(function () {
  'use strict';
  const KEY = 'wonderLab';
  const DEFAULTS = {
    age: 4,
    sound: true,
    stickers: {},          // id -> { t: timestamp, gold: bool, e: emoji }
    guesses: {},           // id -> choice index (last guess)
    // breakMins: how long one play session may last (0 = no limit). restMins: how long the app then rests.
    settings: { voice: '', rate: 0.92, autoRead: true, waitVoice: true, captions: true, breakMins: 20, restMins: 30 }
  };

  /* Two players share the device, and each has an account of his own: state.profiles[4] and state.profiles[6]
     hold what MINE lists. The player who is on has his copy in state.stickers, state.guesses and so on, so
     the rest of the code never has to ask whose it is. OWN_KEYS are the few things some worlds keep under
     their own localStorage name: WL.mine(name) gives the name for the player who is on.
     Shared on purpose: the settings, and the play time (switching players must not win extra minutes). */
  const MINE = ['stickers', 'guesses', 'mission', 'cards', 'worlds'];
  const OWN_KEYS = ['dinoRoarFed', 'dinoRoarDigFound', 'wonderLabMemoryLevel', 'wonderLabTimesGrid', 'wonderLabReading'];
  const pickMine = (from) => { const p = {}; MINE.forEach((k) => { if (from[k] !== undefined) p[k] = from[k]; }); return p; };
  function wear(s, p) { MINE.forEach((k) => { delete s[k]; }); Object.assign(s, { stickers: {}, guesses: {} }, p || {}); }

  // ---------------------------------------------------------------- store
  function load() {
    let s = {};
    try { s = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
    const out = Object.assign({}, DEFAULTS, s);
    out.settings = Object.assign({}, DEFAULTS.settings, s.settings || {});
    out.stickers = s.stickers || {};
    out.guesses = s.guesses || {};
    try {
      const legacyAge = parseInt(localStorage.getItem('wonderLabAge') || '', 10);
      // wonderLabAge is the shared key: the three original explorers write it too
      if (legacyAge === 4 || legacyAge === 6) out.age = legacyAge;
      if (!out.settings.voice) out.settings.voice = localStorage.getItem('earthShakerVoiceURI') || '';
      const r = parseFloat(localStorage.getItem('wonderLabSpeechRate') || '');
      if (!(s.settings && s.settings.rate) && r >= 0.6 && r <= 1.3) out.settings.rate = r;
      // One-time migration of legacy explorer stickers into shared Wonder Lab stickers
      [['dinoRoarStickers', 'dino:'], ['solarZoomStickers', 'solar:'], ['earthShakerStickers', 'earth:']].forEach(([oldKey, prefix]) => {
        const oldMap = JSON.parse(localStorage.getItem(oldKey) || 'null');
        if (oldMap && typeof oldMap === 'object') {
          let migrated = false;
          Object.keys(oldMap).forEach((k) => {
            if (oldMap[k] && !out.stickers[prefix + k]) {
              out.stickers[prefix + k] = { t: Date.now(), gold: false };
              migrated = true;
            }
          });
          localStorage.removeItem(oldKey);
          if (migrated) localStorage.setItem(KEY, JSON.stringify(out));
        }
      });
    } catch (e) {}
    // Before v67 both children shared one set of stickers and nobody knows who earned what: each keeps a copy.
    if (!s.profiles) out.profiles = JSON.parse(JSON.stringify({ 4: pickMine(out), 6: pickMine(out) }));
    wear(out, out.profiles[out.age === 6 ? 6 : 4]);
    try {
      OWN_KEYS.forEach((k) => { const v = localStorage.getItem(k); if (v != null) [4, 6].forEach((a) => { if (localStorage.getItem(k + ':' + a) == null) localStorage.setItem(k + ':' + a, v); }); });
    } catch (e) {}
    return out;
  }
  const state = load();
  const mine = (name) => name + ':' + (state.age === 6 ? 6 : 4);
  function save() {
    state.profiles[state.age === 6 ? 6 : 4] = pickMine(state);
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      localStorage.setItem('wonderLabAge', String(state.age));
      localStorage.setItem('earthShakerVoiceURI', state.settings.voice || '');
      localStorage.setItem('wonderLabSpeechRate', String(state.settings.rate));
    } catch (e) {}
  }

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // A shuffled copy. Choices are shown in a fresh order every time, so
  // "always tap the first one" never works.
  function shuffle(list) {
    const a = Array.from(list);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  // ---------------------------------------------------------------- age
  function age() { return state.age === 6 ? 6 : 4; }
  function setAge(a) {
    save();                                   // the player who leaves keeps his things
    state.age = a === 6 ? 6 : 4;
    wear(state, state.profiles[state.age]);
    save(); refreshStars();
    $$('.age-switch button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.age === state.age)));
    document.dispatchEvent(new CustomEvent('wl:age', { detail: state.age }));
  }

  // A clean start for one player (grown-up corner). The other one keeps everything.
  function resetPlayer(a) {
    a = a === 6 ? 6 : 4;
    if (state.age === a) wear(state, {});
    state.profiles[a] = { stickers: {}, guesses: {} };
    save(); refreshStars();
    // empty, not removed: a removed one would be filled again from the old shared copy
    try { OWN_KEYS.forEach((k) => localStorage.setItem(k + ':' + a, '')); } catch (e) {}
  }

  // ---------------------------------------------------------------- sound effects (WebAudio, no files)
  let actx = null;
  function ctx() {
    if (!actx) { const C = window.AudioContext || window.webkitAudioContext; if (C) actx = new C(); }
    if (actx && actx.state === 'suspended') actx.resume();
    return actx;
  }
  function tone(freq, start, dur, type, vol, slideTo) {
    const c = ctx(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, c.currentTime + start);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, c.currentTime + start + dur);
    g.gain.setValueAtTime(0.0001, c.currentTime + start);
    g.gain.exponentialRampToValueAtTime(vol || 0.12, c.currentTime + start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
    o.connect(g); g.connect(c.destination);
    o.start(c.currentTime + start); o.stop(c.currentTime + start + dur + 0.05);
  }
  function noise(start, dur, vol, freq, q) {
    const c = ctx(); if (!c) return;
    const len = Math.floor(c.sampleRate * dur);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource(); src.buffer = buf;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq || 800; f.Q.value = q || 0.8;
    const g = c.createGain(); g.gain.value = vol || 0.3;
    src.connect(f); f.connect(g); g.connect(c.destination);
    src.start(c.currentTime + start);
  }
  const SFX = {
    tap: () => tone(660, 0, 0.08, 'triangle', 0.08),
    pop: () => { tone(520, 0, 0.09, 'sine', 0.14, 1100); },
    ding: () => { tone(880, 0, 0.25, 'sine', 0.12); tone(1320, 0.08, 0.3, 'sine', 0.08); },
    whoosh: () => noise(0, 0.5, 0.25, 1200, 0.5),
    boom: () => { noise(0, 0.9, 0.5, 160, 0.7); tone(90, 0, 0.6, 'sine', 0.25, 40); },
    fizz: () => noise(0, 1.2, 0.18, 3500, 1.2),
    splash: () => { noise(0, 0.6, 0.35, 900, 0.6); tone(300, 0, 0.2, 'sine', 0.06, 120); },
    fanfare: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.3, 'triangle', 0.1)); },
    sparkle: () => { [1200, 1500, 1800, 2400].forEach((f, i) => tone(f, i * 0.06, 0.18, 'sine', 0.05)); },
    boing: () => tone(180, 0, 0.35, 'sine', 0.18, 520),
    oops: () => { tone(400, 0, 0.18, 'triangle', 0.08, 300); tone(300, 0.15, 0.25, 'triangle', 0.08, 220); },
    tick: () => tone(1000, 0, 0.04, 'square', 0.04)
  };
  function sfx(name) { if (!state.sound) return; try { (SFX[name] || SFX.tap)(); } catch (e) {} }

  // ---------------------------------------------------------------- voice with read-along highlight
  const synth = window.speechSynthesis;
  let voices = [];
  let runId = 0;
  let timers = [];
  let speaking = false;
  let pending = null;
  let voiceBy = 0;            // the latest time the sentence being read could still be going on

  function scoreVoice(v) {
    const n = v.name || ''; const lang = (v.lang || '').replace('_', '-').toLowerCase();
    if (!lang.startsWith('en')) return -1000;
    let s = 0;
    if (/natural|neural|premium|enhanced|wavenet/i.test(n)) s += 120;
    if (/online/i.test(n) && /microsoft/i.test(n)) s += 45;
    if (/aria|jenny|ava|emma|sonia|libby|maisie|clara|natasha|michelle|ana\b/i.test(n)) s += 35;
    if (/google us english/i.test(n)) s += 95;
    if (/google uk english female/i.test(n)) s += 90;
    if (/samantha|karen|moira|tessa|serena/i.test(n)) s += 75;
    if (/\b(david|zira|mark|george|hazel|susan|richard)\b/i.test(n) && !/natural|neural|online/i.test(n)) s -= 60;
    if (lang === 'en-ca') s += 12;
    else if (/^en-(us|gb|za|au)$/.test(lang)) s += 8;
    return s;
  }
  function rankedVoices() {
    return voices.filter((v) => /^en([-_]|$)/i.test(v.lang || '')).sort((a, b) => scoreVoice(b) - scoreVoice(a));
  }
  let voicesChanged = false;
  function refreshVoices() { try { voices = synth ? synth.getVoices() || [] : []; } catch (e) { voices = []; } }
  if (synth) { refreshVoices(); if (synth.addEventListener) synth.addEventListener('voiceschanged', () => { voicesChanged = true; refreshVoices(); }); }

  /* Browsers (Edge especially) add their natural online voices a moment after
     the page opens. Without this wait, the first sentence on a page (Sparky's
     greeting) is spoken in the default voice instead of the chosen one.
     Waits until the chosen voice is listed (up to 2.5 s); with no voice chosen,
     waits for the first voice list update (up to 1 s). */
  const pageStart = Date.now();
  function voiceReady() {
    const want = state.settings.voice;
    const ready = () => {
      refreshVoices();
      if (want) return voices.some((v) => (v.voiceURI || v.name) === want);
      return voicesChanged && voices.length > 0;
    };
    if (ready()) return Promise.resolve();
    const limit = want ? 2500 : 1000;
    return new Promise((resolve) => {
      const iv = setInterval(() => {
        if (ready() || Date.now() - pageStart > limit) { clearInterval(iv); resolve(); }
      }, 100);
    });
  }
  function chosenVoice() {
    const r = rankedVoices();
    return (state.settings.voice && r.find((v) => (v.voiceURI || v.name) === state.settings.voice)) || r[0] || null;
  }

  // Words a voice should not say, or should say differently (token by token)
  function spoken(w) {
    return String(w || '')
      .replace(/\p{Extended_Pictographic}|[\u{FE0E}\u{FE0F}\u{200D}\u{20E3}☀-➿]/gu, '')
      .replace(/\bT\.(?=\s|$)/g, 'Tee')
      .replace(/\bEureka\b/gi, 'You-reeka')
      .replace(/\bal-Haytham\b/gi, 'al Hay-tham')
      .replace(/\bMosi-oa-Tunya\b/gi, 'Moh-see oh-ah Toon-yah')
      .replace(/\bArgentinosaurus\b/gi, 'Ar-jen-teen-oh-sore-us')
      .replace(/\bichthyosaur/gi, 'ick-thee-oh-sore')
      .replace(/\bChicxulub\b/gi, 'Cheek-shoo-loob')
      .replace(/\bArchaeopteryx\b/gi, 'Ar-kee-op-ter-ix')
      .replace(/\bEoraptor\b/gi, 'Ee-oh-rap-tor')
      .replace(/\bGiraffatitan\b/gi, 'Jih-raf-ah-tie-tan')
      .replace(/\bAnkylosaurus\b/gi, 'An-kigh-loh-sore-us')
      .replace(/\bPteranodon\b/gi, 'Ter-an-oh-don')
      .replace(/\bQuetzalcoatlus\b/gi, 'Kwet-zal-koh-at-lus')
      .replace(/\bPangaea\b/gi, 'Pan-jee-ah')
      .replace(/\bPanthalassa\b/gi, 'Pan-thah-lass-ah')
      .replace(/\bTethys\b/gi, 'Teh-this')
      .replace(/\bHimalayas\b/gi, 'Him-ah-lay-ahs')
      .replace(/\bEurasian\b/gi, 'Your-ay-zhun')
      .replace(/\bNazca\b/gi, 'Naz-kah')
      .replace(/\bKilimanjaro\b/gi, 'Kil-ee-man-jah-roh')
      .replace(/\bTanganyika\b/gi, 'Tan-gan-yee-kah')
      .replace(/\bLuangwa\b/gi, 'Loo-ang-wah')
      .replace(/\bKariba\b/gi, 'Kah-ree-bah')
      .replace(/\bKafue\b/gi, 'Kah-foo-eh')
      .replace(/\bZambezi\b/gi, 'Zam-bee-zee')
      .replace(/\bmurmurations?\b/gi, (m) => m.endsWith('s') ? 'mur-mur-ay-shunz' : 'mur-mur-ay-shun')
      .replace(/\bpheromones?\b/gi, (m) => m.endsWith('s') ? 'feh-roh-mohnz' : 'feh-roh-mohn')
      .replace(/\baquifers?\b/gi, (m) => m.endsWith('s') ? 'ak-wih-furz' : 'ak-wih-fur')
      .replace(/\blaterite\b/gi, 'lat-er-ite')
      .replace(/\becholocation\b/gi, 'ek-oh-loh-kay-shun')
      .replace(/\bradome\b/gi, 'ray-dohm')
      .replace(/\bperistalsis\b/gi, 'peh-rih-stal-sis')
      .replace(/\bchyme\b/gi, 'kighm')
      .replace(/\besophagus\b/gi, 'ee-sof-uh-gus')
      .replace(/\bphotosynthesis\b/gi, 'foh-toh-sin-thuh-sis')
      .replace(/\bchlorophyll\b/gi, 'klor-oh-fil')
      .replace(/\bbaobabs?\b/gi, (m) => m.endsWith('s') ? 'bay-oh-babz' : 'bay-oh-bab')
      .replace(/\bxylem\b/gi, 'zigh-lem')
      .replace(/\bperiscopes?\b/gi, (m) => m.endsWith('s') ? 'peh-rih-skohps' : 'peh-rih-skohp')
      .replace(/\bmbira\b/gi, 'em-bee-rah')
      .replace(/\belectromagnets?\b/gi, (m) => m.endsWith('s') ? 'ee-lek-troh-mag-nets' : 'ee-lek-troh-mag-net')
      .replace(/\bauroras?\b/gi, (m) => m.endsWith('s') ? 'uh-ror-uhz' : 'uh-ror-uh')
      .replace(/\bgeodynamo\b/gi, 'jee-oh-digh-nah-moh')
      .replace(/\btessellate\b/gi, 'tess-uh-layt')
      .replace(/\bm\/s\b/gi, 'metres per second')
      .replace(/\bTendaguru\b/gi, 'Ten-dah-goo-roo')
      .replace(/\bIschigualasto\b/gi, 'Ees-chee-gwah-lah-stoh')
      .replace(/\bK-Pg\b/g, 'K P G')
      .replace(/\bMYA\b/g, 'million years ago')
      .replace(/\b(\d+)M\b/g, '$1 million')
      .replace(/\bYrs\b/g, 'years')
      .replace(/\batm\b/g, 'atmospheres')
      .replace(/\bBC\b/g, 'B.C.')
      .replace(/Bahá[ʼ'’]?u[ʼ'’]?lláh/gi, 'Bah-hah-oo-lah')
      .replace(/Bahá[ʼ'’]?ís/gi, 'Bah-highs')
      .replace(/Bahá[ʼ'’]?í/gi, 'Bah-high')
      .replace(/\bBáb\b/g, 'Bahb')
      .replace(/Naw-Rúz/gi, 'No-rooz')
      .replace(/Ri[dḍ]ván/gi, 'Riz-vahn')
      .replace(/Diwali/gi, 'Dee-wah-lee')
      .replace(/Shabbat/gi, 'Shah-baht')
      .replace(/Salám/gi, 'Sah-lahm')
      .replace(/Zakat/gi, 'Zah-kaht')
      .replace(/Gurdwara/gi, 'Gurd-wah-rah')
      .replace(/Langar/gi, 'Lun-gar')
      .replace(/Ahimsa/gi, 'Ah-him-sah')
      .replace(/Dharma/gi, 'Dar-mah')
      .replace(/Qur[ʼ'’]an/gi, 'Koo-rahn')
      .replace(/Tikkun Olam/gi, 'Tee-koon Oh-lahm')
      // word parts on their own (Tiny Parts!)
      .replace(/\buni\b/gi, 'you-nee').replace(/\bbi\b/gi, 'by').replace(/\btri\b/gi, 'try').replace(/\bdi\b/gi, 'dye')
      .replace(/\btele\b/gi, 'telly').replace(/\bcerat\b/gi, 'serrat').replace(/\bstego\b/gi, 'steg-oh')
      .replace(/\bbrachio\b/gi, 'brack-ee-oh').replace(/\btyranno\b/gi, 'tih-ran-oh').replace(/\bsaurus\b/gi, 'sore-us')
      .replace(/\bO2\b/g, 'oxygen')
      .replace(/\bCO2\b/g, 'carbon dioxide')
      .replace(/\bBPM\b/g, 'beats per minute')
      .replace(/km\/h/gi, 'kilometres an hour')
      .replace(/km\/s/gi, 'kilometres a second')
      .replace(/&/g, 'and')
      .trim();
  }

  function wrapWords(el) {
    if (el.dataset.wrapped === '1') return $$('.rw', el);
    const text = el.textContent;
    el.textContent = '';
    text.split(/(\s+)/).forEach((p) => {
      if (!p) return;
      if (/^\s+$/.test(p)) { el.appendChild(document.createTextNode(p)); return; }
      const s = document.createElement('span'); s.className = 'rw'; s.textContent = p; el.appendChild(s);
    });
    el.dataset.wrapped = '1';
    return $$('.rw', el);
  }
  function clearMarks() {
    $$('.rw.on, .rw.past').forEach((s) => s.classList.remove('on', 'past'));
    $$('.choice.reading').forEach((c) => c.classList.remove('reading'));
  }
  /* Captions: Sparky's words, shown when they are not already on the screen (his extra lines, or a text
     that has scrolled out of sight). Each word lights up as he says it. settings.captions turns them off;
     a page can call WL.captions(false) while showing the words would give the answer away. */
  let capOn = true, capTimer = 0;
  function hideCaption() { clearTimeout(capTimer); $$('.wl-cap').forEach((c) => c.remove()); $$('.topbar.cap').forEach((b) => b.classList.remove('cap')); }
  function showCaption(ch) {
    hideCaption();
    if (!capOn || state.settings.captions === false || !ch.map.length) return;
    const seen = (el) => { if (!el.isConnected) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.top >= 50 && r.bottom <= window.innerHeight; };
    if (!ch.own && seen(ch.map[0].sp) && seen(ch.map[ch.map.length - 1].sp)) return;
    const box = document.createElement('div'); box.className = 'wl-cap'; box.setAttribute('aria-hidden', 'true');
    ch.map.forEach((m, i) => { const s = document.createElement('span'); s.className = 'rw'; s.textContent = m.raw; if (i) box.appendChild(document.createTextNode(' ')); box.appendChild(s); m.cap = s; });
    // In the top banner, so the words never cover the page: where the title is, or on a phone in the strip
    // under the buttons. Over a pop-up they go at the top too, or at the bottom when the pop-up reaches that high.
    const bar = $('.topbar'), sheet = $$('.overlay .sheet').pop(), strip = bar && $('.cap-strip', bar);
    if (sheet || !bar) {
      box.classList.add('over', !sheet || sheet.getBoundingClientRect().top > 84 ? 'high' : 'low');
      document.body.appendChild(box); return;
    }
    if (strip && strip.getClientRects().length) { box.classList.add('strip'); strip.appendChild(box); }
    else {
      const b = bar.getBoundingClientRect(), home = $('#wl-home', bar), tools = $('.tools', bar).getBoundingClientRect();
      box.style.left = (home ? home.getBoundingClientRect().right - b.left + 12 : 14) + 'px'; box.style.right = b.right - tools.left + 12 + 'px';
      bar.appendChild(box);
    }
    bar.classList.add('cap');
    // long sentences get smaller letters until they fit
    for (let f = 24; f >= 12 && box.scrollHeight > box.clientHeight + 1; f -= 1) box.style.fontSize = f + 'px';
  }
  /* The page follows the voice: what Sparky reads slides into view, and a question comes with all its
     answers. It keeps still for a few seconds after somebody has scrolled by hand. */
  let handAt = -1e9;
  ['wheel', 'touchmove'].forEach((ev) => window.addEventListener(ev, () => { handAt = performance.now(); }, { passive: true }));
  function follow(sp) {
    if (!sp || !sp.isConnected || performance.now() - handAt < 4000) return false;
    const bar = $('.topbar'), top = (sp.closest('.overlay') || !bar ? 0 : bar.getBoundingClientRect().bottom) + 8, low = window.innerHeight - 10;
    const text = sp.closest('.choice, [data-say]') || sp, q = sp.closest('.kit-check, .guess-first, .check, .check-card');
    const fits = (r) => r.height <= low - top, out = (r) => r.top < top - 2 || r.bottom > low + 2;
    // the whole question with its answers, or if that is too tall, the part being read
    const whole = q && q.getBoundingClientRect(), r = whole && fits(whole) ? whole : text.getBoundingClientRect();
    if (!r.height || !out(r)) return false;
    const by = !fits(r) || r.top < top ? r.top - top : r.bottom - low;
    let box = sp.parentElement;
    while (box && box !== document.body && !(box.scrollHeight > box.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(box).overflowY))) box = box.parentElement;
    (box && box !== document.body ? box : window).scrollBy({ top: by, behavior: reducedMotion() ? 'auto' : 'smooth' });
    return true;
  }
  function setTalking(on) { $$('.sparky').forEach((s) => s.classList.toggle('talking', on)); }

  function stop() {
    runId++; timers.forEach(clearTimeout); timers = []; speaking = false; setTalking(false); clearMarks();
    hideCaption();
    try { if (synth) synth.cancel(); } catch (e) {}
  }

  /* say(text) or say(element) or say([el, el, ...]). Resolves when finished or stopped. */
  function say(what) {
    pending = null;
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined' || !state.sound) return Promise.resolve();
    stop();
    const myRun = runId;
    // Build chunks: one per sentence, each with the word spans to light up
    const chunks = [];
    const items = Array.isArray(what) ? what : [what];
    items.forEach((it) => {
      if (!it) return;
      if (typeof it === 'string') {
        it.split(/(?<=[.!?])(?<!\b[A-Z]\.)\s+/).forEach((sent) => {
          const c = { text: '', map: [], own: true };      // own: these words are nowhere on the page
          sent.split(/\s+/).forEach((raw) => { const w = spoken(raw); if (!w) return; if (c.text) c.text += ' '; c.map.push({ start: c.text.length, len: w.length, raw }); c.text += w; });
          if (c.text) chunks.push(c);
        });
        return;
      }
      if (it.getClientRects().length === 0) return;
      const spans = wrapWords(it);
      let cur = { text: '', map: [] };
      spans.forEach((sp) => {
        const w = spoken(sp.textContent);
        if (w) {
          if (cur.text) cur.text += ' ';
          cur.map.push({ sp, start: cur.text.length, len: w.length, raw: sp.textContent });
          cur.text += w;
        }
        if (/[.!?]["')”’]*$/.test(sp.textContent) && !/^[A-Z]\.$/.test(sp.textContent) && cur.text) { chunks.push(cur); cur = { text: '', map: [] }; }
      });
      if (cur.text) chunks.push(cur);
    });
    if (!chunks.length) return Promise.resolve();
    speaking = true; voiceBy = Date.now() + 6000;
    let voice = null;

    return new Promise((resolve) => {
      const mark = (map, i) => map.forEach((m, k) => [m.sp, m.cap].forEach((s) => { if (s) { s.classList.toggle('on', k === i); s.classList.toggle('past', k < i); } }));
      const next = (idx) => {
        if (myRun !== runId) return resolve();
        timers.forEach(clearTimeout); timers = [];
        if (idx >= chunks.length) {
          speaking = false; setTalking(false);
          timers.push(setTimeout(() => { if (myRun === runId) clearMarks(); }, 500));
          capTimer = setTimeout(() => { if (myRun === runId) hideCaption(); }, 1200);
          return resolve();
        }
        const ch = chunks[idx];
        const u = new SpeechSynthesisUtterance(ch.text);
        if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-US';
        u.rate = state.settings.rate || 0.92; u.pitch = 1;
        let bounds = 0;
        const longest = 5000 + ch.text.length * 130 / (u.rate || 1);
        voiceBy = Date.now() + longest;
        u.onstart = () => {
          if (myRun !== runId) return;
          voiceBy = Date.now() + longest;
          setTalking(true);
          if (ch.own || !follow(ch.map[0] && ch.map[0].sp)) showCaption(ch); else hideCaption();
          $$('.choice.reading').forEach((c) => c.classList.remove('reading'));
          const owner = ch.map.length && ch.map[0].sp ? ch.map[0].sp.closest('.choice') : null;
          if (owner) owner.classList.add('reading');
          if (!ch.map.length) return;
          mark(ch.map, 0);
          let ms = 0; const per = 62 / (u.rate || 1);
          ch.map.forEach((m, i) => {
            if (i > 0) timers.push(setTimeout(() => { if (myRun === runId && bounds < 2) mark(ch.map, i); }, ms));
            ms += Math.max(170, m.len * per + (/[,;:]$/.test(m.raw) ? 160 : 60));
          });
        };
        u.onboundary = (ev) => {
          if (myRun !== runId || !ch.map.length || (ev.name && ev.name !== 'word')) return;
          bounds++;
          if (bounds >= 2) { timers.forEach(clearTimeout); timers = []; }
          let m = 0; ch.map.forEach((w, i) => { if (ev.charIndex >= w.start) m = i; });
          mark(ch.map, m);
        };
        u.onend = () => { if (myRun === runId) { if (ch.map.length) mark(ch.map, ch.map.length); next(idx + 1); } };
        u.onerror = (ev) => {
          if (myRun !== runId) return resolve();
          if (ev && ev.error === 'not-allowed') { pending = what; }
          speaking = false; setTalking(false); clearMarks(); resolve();
        };
        synth.speak(u);
      };
      // Wait for the chosen voice to be listed, then start (unless stopped meanwhile)
      voiceReady().then(() => {
        if (myRun !== runId) return resolve();
        voice = chosenVoice();
        next(0);
      });
    });
  }

  /* Listen first: while Sparky is reading, the buttons that move an activity on wait for him.
     That covers the main button of a screen (.btn.big), the test buttons of the labs and every
     "next". In the summary at the end everything waits, the check question's answers too, and a
     tap on another line does not cut him off. Everywhere else answers and "hear it again" always
     work, and so do Back, Home, sound and age. With the sound off
     nothing waits. If a voice gets stuck, voiceBy lets the child go on. A grown-up can turn this
     off (settings.waitVoice). To add a button elsewhere, give it data-listen; to free one, data-nowait. */
  const LISTEN = ['main .btn.big', '#lab-btns .btn', '#ctl [data-act]', 'main [id$="-next"]', 'main #next', 'main #why', 'main .volc-card',
    'main .story-btn', 'main .mission-btn', 'main .act-btn', '[data-listen]'].map((x) => x + ':not([data-nowait]):not(.round):not([id*="back"])').join(', ');
  // The summary: #explain (most labs), #check-host, .kit-check, .lab-finish (Earth Shaker), #r-out (Home Lab), Science Heroes, and the end of a quiz.
  const SUMMARY = ['#explain', '#check-host', '.kit-check', '.lab-finish', '#r-out', '#rv-acts', '.quiz-end', '.round-end'];
  const SUM_BTN = SUMMARY.map((x) => `${x} button, ${x} a`).join(', '), SUM_TEXT = SUMMARY.map((x) => x + ' [data-say]').join(', ') + ', #fb, #rv';
  const voiceBusy = () => state.sound && state.settings.waitVoice !== false && speaking && Date.now() < voiceBy;
  document.addEventListener('click', (e) => {
    if (!voiceBusy() || !e.target.closest || !e.target.closest(`${LISTEN}, ${SUM_BTN}, ${SUM_TEXT}`)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    toast('👂 Listen first!', 1400);
  }, true);
  const listenCss = document.createElement('style');
  listenCss.textContent = `body.wl-listen :is(${LISTEN}, ${SUM_BTN}) { opacity: .5; transition: opacity .2s; }\n    body.wl-listen .choice:not(:disabled) { opacity: .8 !important; } body.wl-listen .choice.reading:not(:disabled) { opacity: 1 !important; }`;
  document.head.appendChild(listenCss);
  setInterval(() => { if (document.body) document.body.classList.toggle('wl-listen', voiceBusy()); }, 150);

  // Read intro/question elements, then each choice's .lbl span, saying "or" before the last one.
  function choiceSeq(introEls, choiceBtns) {
    const seq = (Array.isArray(introEls) ? introEls : [introEls]).filter(Boolean);
    const lbls = Array.from(choiceBtns || []).map((b) => $('.lbl', b)).filter(Boolean);
    lbls.forEach((lbl, i) => {
      if (i === lbls.length - 1 && lbls.length > 1) seq.push('or');
      seq.push(lbl);
    });
    return seq;
  }
  function sayChoices(introEls, choiceBtns) { return say(choiceSeq(introEls, choiceBtns)); }

  // Speak now if the page has had a tap, otherwise on the first tap.
  function sayWhenReady(what) {
    const active = navigator.userActivation ? navigator.userActivation.hasBeenActive : false;
    if (active) return say(what);
    pending = what;
    return Promise.resolve();
  }
  function autoSay(what) { if (state.settings.autoRead) return sayWhenReady(what); return Promise.resolve(); }

  document.addEventListener('pointerdown', () => {
    ctx();
    if (pending) {
      const p = pending;
      setTimeout(() => { if (pending === p && !speaking) say(p); }, 60);
    }
  }, true);

  // Anything marked data-say is read aloud when tapped (its own text, or the attribute value).
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-say]');
    if (!t || e.defaultPrevented) return;
    if (t.closest('button, a') && t.closest('button, a') !== t && !t.matches('button, a')) return;
    const v = t.getAttribute('data-say');
    say(v ? v : t);
  });

  // ---------------------------------------------------------------- confetti and overlays
  function confetti(emojis) {
    if (reducedMotion()) return;
    const box = document.createElement('div'); box.className = 'confetti';
    const set = emojis || ['⭐', '🎉', '✨', '🌟', '🎈', '💫'];
    for (let i = 0; i < 34; i++) {
      const p = document.createElement('i');
      p.textContent = set[i % set.length];
      p.style.left = Math.random() * 100 + 'vw';
      p.style.fontSize = 22 + Math.random() * 26 + 'px';
      p.style.animationDuration = 1.8 + Math.random() * 1.6 + 's';
      p.style.animationDelay = Math.random() * 0.4 + 's';
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 4200);
  }

  function overlay(html, opts) {
    opts = opts || {};
    const ov = document.createElement('div'); ov.className = 'overlay';
    ov.innerHTML = `<div class="sheet ${opts.cls || ''}" role="dialog" aria-modal="true">
      ${opts.noClose ? '' : '<button class="btn round white close" aria-label="Close"><span class="emo">✖️</span></button>'}
      ${html}</div>`;
    document.body.appendChild(ov);
    const close = () => { ov.remove(); stop(); if (opts.onClose) opts.onClose(); };
    const c = $('.close', ov); if (c) c.onclick = () => { sfx('tap'); close(); };
    ov.addEventListener('click', (e) => { if (e.target === ov && !opts.noClose) close(); });
    return { el: $('.sheet', ov), close };
  }

  /* toast('Two more minutes!'): a small quiet note at the bottom of the screen.
     It never blocks a tap and goes away by itself. */
  let toastTimer = null;
  function toast(text, ms) {
    $$('.wl-toast').forEach((t) => t.remove());
    clearTimeout(toastTimer);
    const t = document.createElement('div'); t.className = 'wl-toast'; t.setAttribute('role', 'status');
    t.textContent = text;
    document.body.appendChild(t);
    toastTimer = setTimeout(() => t.remove(), ms || 3200);
    return t;
  }

  // ---------------------------------------------------------------- stickers
  const LEGACY = [];
  function legacyCount(key) {
    try { return Object.values(JSON.parse(localStorage.getItem(key) || '{}')).filter(Boolean).length; } catch (e) { return 0; }
  }
  function has(id) { return !!state.stickers[id]; }
  function stickerTotal() {
    return Object.keys(state.stickers).length + LEGACY.reduce((n, l) => n + legacyCount(l.key), 0);
  }
  function refreshStars() { $$('[data-stars]').forEach((el) => { el.textContent = String(stickerTotal()); }); }

  /* award('lab:volcano', { emoji:'🌋', name:'Volcano', gold:false }).
     A new sticker (or a first gold one) gets the celebration, once. A sticker
     the child already owns gets a quiet note only: rewards are for doing
     something, never for tapping again. Returns true when the sticker was new. */
  function award(id, info) {
    info = info || {};
    const had = state.stickers[id];
    const fresh = !had || (!!info.gold && !had.gold);
    if (!fresh) {
      if (!had.e && info.emoji) { had.e = info.emoji; save(); }
      toast(`${info.emoji || '⭐'} You have this sticker already!`);
      setTimeout(() => { if (info.onClose) info.onClose(); setTimeout(offerNext, 350); }, 0);
      return false;
    }
    state.stickers[id] = { t: Date.now(), gold: !!info.gold, e: info.emoji || '⭐' };
    save(); refreshStars();
    sfx('fanfare'); confetti(info.gold ? ['⭐', '🏆', '✨', '🥇'] : null);
    const line = info.gold ? `Gold sticker! You did the ${info.name} for real!` : `You earned the ${info.name} sticker!`;
    const o = overlay(`<div class="sticker-pop">
        <div class="big-sticker ${info.gold ? 'gold' : ''}">${info.emoji || '⭐'}<span class="won-by" aria-hidden="true">${ageIcon(age())}</span></div>
        <h2 class="display" style="font-size:32px;margin:16px 0 6px" id="stk-line">${esc(line)}</h2>
        <p style="font-size:20px;font-weight:800;margin:0 0 16px">⭐ <span data-stars>${stickerTotal()}</span> ${stickerTotal() === 1 ? 'sticker' : 'stickers'}</p>
        <button class="btn big lab" id="stk-ok"><span class="emo">👍</span> Yay!</button>
      </div>`, { onClose: () => { if (info.onClose) info.onClose(); setTimeout(offerNext, 350); playBoundary(); } });
    $('#stk-ok', o.el).onclick = () => { sfx('tap'); o.close(); };
    say($('#stk-line', o.el));
    return true;
  }

  // ---------------------------------------------------------------- mascot
  // Sparky stays still: only the element with class "mouth" moves while he talks
  // (wonder.css, .sparky.talking svg .mouth; its transform-origin is the top of the mouth).
  const SPARKY_SVG = `<svg viewBox="0 0 100 100" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
    <path d="M35 68.5 L19 78.5" fill="none" stroke="#0f172a" stroke-width="12.5"/>
    <path d="M35 68.5 L19 78.5" fill="none" stroke="#0284c7" stroke-width="5.5"/>
    <circle cx="17.2" cy="79.8" r="6.3" fill="#fb923c" stroke="#0f172a" stroke-width="3.5"/>
    <path d="M65 68.5 L81 78.5" fill="none" stroke="#0f172a" stroke-width="12.5"/>
    <path d="M65 68.5 L81 78.5" fill="none" stroke="#0284c7" stroke-width="5.5"/>
    <circle cx="82.8" cy="79.8" r="6.3" fill="#fb923c" stroke="#0f172a" stroke-width="3.5"/>
    <rect x="29.5" y="85" width="17.5" height="11.5" rx="5.5" fill="#fb923c" stroke="#0f172a" stroke-width="3.5"/>
    <rect x="53" y="85" width="17.5" height="11.5" rx="5.5" fill="#fb923c" stroke="#0f172a" stroke-width="3.5"/>
    <rect x="33" y="57" width="34" height="31" rx="11" fill="#38bdf8" stroke="#0f172a" stroke-width="4"/>
    <rect x="35" y="62" width="30" height="5.5" fill="#0ea5e9"/>
    <path d="M54.4 66.6 L43.6 78.5 H49.5 L46.6 85.7 L57 74 H51 Z" fill="#facc15" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="50" y1="13" x2="50" y2="8.5" stroke="#0f172a" stroke-width="4"/>
    <circle cx="50" cy="6.5" r="4.2" fill="#facc15" stroke="#0f172a" stroke-width="3"/>
    <circle cx="48.8" cy="5.3" r="1.1" fill="#fff"/>
    <rect x="5.5" y="29" width="12" height="18" rx="6" fill="#fb923c" stroke="#0f172a" stroke-width="3.5"/>
    <rect x="82.5" y="29" width="12" height="18" rx="6" fill="#fb923c" stroke="#0f172a" stroke-width="3.5"/>
    <path d="M50 13 C74 13 86 19 86 38 C86 57 74 63 50 63 C26 63 14 57 14 38 C14 19 26 13 50 13 Z" fill="#38bdf8"/>
    <path d="M15 46 C18 58 30 63 50 63 C70 63 82 58 85 46 C81.5 54.6 70 57.8 50 57.8 C30 57.8 18.5 54.6 15 46 Z" fill="#0ea5e9"/>
    <path d="M22.5 27.5 C24 21.5 29 18.3 36 17.6" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
    <path d="M50 13 C74 13 86 19 86 38 C86 57 74 63 50 63 C26 63 14 57 14 38 C14 19 26 13 50 13 Z" fill="none" stroke="#0f172a" stroke-width="4"/>
    <path d="M50 21 C68 21 77.5 25 77.5 39 C77.5 53 68 57 50 57 C32 57 22.5 53 22.5 39 C22.5 25 32 21 50 21 Z" fill="#f0f9ff"/>
    <path d="M23 36 C24 25.5 33 22 50 22 C67 22 76 25.5 77 36 C74.5 28.6 66 25.8 50 25.8 C34 25.8 25.5 28.6 23 36 Z" fill="#dbeafe"/>
    <path d="M50 21 C68 21 77.5 25 77.5 39 C77.5 53 68 57 50 57 C32 57 22.5 53 22.5 39 C22.5 25 32 21 50 21 Z" fill="none" stroke="#0f172a" stroke-width="3.2"/>
    <ellipse cx="37" cy="36.8" rx="6.2" ry="7.8" fill="#0f172a"/><ellipse cx="63" cy="36.8" rx="6.2" ry="7.8" fill="#0f172a"/>
    <circle cx="39.3" cy="33.7" r="2.5" fill="#fff"/><circle cx="65.3" cy="33.7" r="2.5" fill="#fff"/>
    <g class="mouth"><path d="M42 46 Q50 47.4 58 46 Q58 54.2 50 54.2 Q42 54.2 42 46 Z" fill="#0f172a"/><path d="M45.6 51.9 Q50 49.4 54.4 51.9 Q52.8 54.2 50 54.2 Q47.2 54.2 45.6 51.9 Z" fill="#fb7185"/></g>
  </svg>`;
  function sparky(text, id) {
    return `<div class="sparky">${SPARKY_SVG}<div class="bubble" id="${id || 'sparky-says'}" data-say>${esc(text)}</div></div>`;
  }

  /* Sparky is the guide and the voice; a player's icon stands for the child himself, so it marks what is his:
     his turn, his guess and his sticker.
     The two player icons, our own characters: Star Flyer (4), a masked hero with a big cape collar and a
     gold star, and Turbo Racer (6), in a racing helmet with a lightning fin. Both look tough on purpose:
     a 4 year old does not want to be the baby. Original designs: this site is public, so never draw
     characters from films, games or comics. */
  const AGE_ICON = {
    4: `<path d="M3 62 L6 30 L21 41 H45 L60 30 L63 62 Z" fill="#7c3aed"/><path d="M12 62 L17 44 H49 L54 62 Z" fill="#14b8a6"/><path d="M33 41 L36.500 48.500 L45 49.200 L38.600 54.600 L40.700 62 H25.300 L27.400 54.600 L21 49.200 L29.500 48.500 Z" fill="#facc15" stroke-width="2.800"/><path d="M16 21 C16 11 23 7 33 7 S50 11 50 21 C50 33 43 41 33 41 S16 33 16 21 Z" fill="#b97a45"/><path d="M13 21 L11 9 L21 8 L25 1 L33 6 L43 1 L46 8 L56 10 L52 21 Q43 13 33 14 T13 21 Z" fill="#3b1d0f"/><path d="M13 19 Q23 16 33 20 Q43 16 53 19 L50 28 Q42 32 36 26 H30 Q24 32 16 28 Z" fill="#0f766e" stroke-width="2.600"/><path d="M20 23.500 L28 24.500 Q24.500 28 20 23.500 Z M46 23.500 L38 24.500 Q41.500 28 46 23.500 Z" fill="#fff" stroke="#fff" stroke-width="1.600"/><path d="M26 33 Q34 38 41 31.500" stroke-width="3"/>`,
    6: `<path d="M30 9 L4 7 L15 18 L2 22 L13 31 L2 38 L14 44 L6 54 L28 55 Z" fill="#fb923c" stroke-width="3"/><path d="M28 17 L14 15 L20 25 L12 32 L20 39 L16 47 L28 48 Z" fill="#fde047" stroke="none"/><path d="M38 8 C54 8 63 18 63 32 C63 45 57 56 46 59 H33 C24 56 18 46 18 33 C18 18 25 8 38 8 Z" fill="#84cc16"/><path d="M35 9 L41 1 L46 9 L45 21 H36 Z" fill="#7c3aed" stroke-width="2.800"/><path d="M22 24 Q42 16 62 25 L60 38 Q42 45 24 39 Z" fill="#22d3ee" stroke-width="3.200"/><path d="M28 35 L34 24 M37 33 L40 25.500" stroke="#fff" stroke-width="3.600"/><path d="M26 45 Q42 51 58 44 L52 55 Q48 58 45 59 H34 Q29 56 26 45 Z" fill="#7c3aed" stroke-width="2.800"/><path d="M38 52 H46" stroke="#fff" stroke-width="3"/>`
  };
  /* A grown-up can choose a picture for each player instead (grown-up corner, "Player pictures"). It is kept
     small in state.players on this device only, never uploaded, and never part of the app's own files:
       state.players = { 4: { img: 'data:image/...', name: 'what Sparky calls him' } } */
  const player = (a) => { const p = (state.players || {})[a === 6 ? 6 : 4]; return p && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(p.img || '') ? p : null; };
  function setPlayer(a, p) {
    const all = Object.assign({}, state.players); if (p && (p.img || p.name)) all[a] = p; else delete all[a];
    state.players = all; save();
    $$('.age-switch button').forEach((b) => { b.innerHTML = whoHtml(+b.dataset.age); });
  }
  const ownName = (a) => String(((state.players || {})[a === 6 ? 6 : 4] || {}).name || '').slice(0, 24);
  // his own name, or the drawn hero's name; nothing when there is a picture but no name yet
  const playerName = (a) => ownName(a) || (player(a) ? '' : a === 6 ? 'Turbo Racer' : 'Star Flyer');
  const modeLine = (a) => (playerName(a) ? playerName(a) + ' mode!' : 'Ready to play!');
  const whoHtml = (a) => `<span class="emo">${ageIcon(a)}</span>${ownName(a) ? `<span class="who">${esc(ownName(a))}</span>` : ''}<span class="who-n">${a}</span>`;
  /* Tapping a player's picture: his turn. What the other one was doing is put away, his own things come
     out, and the page starts again, so nothing half done can count for the wrong child. */
  function switchPlayer(a) {
    if (a === age()) { say(modeLine(a)); return; }
    document.dispatchEvent(new CustomEvent('wl:leaving'));
    stop();
    save(); state.age = a; wear(state, state.profiles[a]); save();
    const o = overlay(`<div class="switch-card">${ageIcon(a)}<h2 class="display" id="sw-h">${esc(playerName(a) ? playerName(a) + '\'s turn!' : 'Your turn!')}</h2><p>⭐ ${stickerTotal()}</p></div>`, { noClose: true });
    o.el.parentElement.classList.add('switching');
    say($('#sw-h', o.el));
    Promise.all([wait(1300), afterSpeech(4000)]).then(() => location.reload());
  }
  const ageIcon = (a) => player(a) ? `<img class="age-ico" alt="" src="${player(a).img}">` : `<svg class="age-ico" viewBox="0 0 66 64" aria-hidden="true" stroke="#0f172a" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" fill="none">${AGE_ICON[a === 6 ? 6 : 4]}</svg>`;

  // ---------------------------------------------------------------- top bar
  /* mountTopbar({ title, logo, root:'../', hub:false, onStars }) */
  function mountTopbar(o) {
    const root = o.root || './';
    const bar = document.createElement('header'); bar.className = 'topbar';
    bar.innerHTML = `
      ${o.hub ? '' : `<a class="btn round sun" href="${root}index.html" aria-label="Home" id="wl-home"><span class="emo">🏠</span></a>`}
      <div class="title"><span class="logo" aria-hidden="true">${o.logo || '🧪'}</span><h1 data-say>${esc(o.title)}</h1></div>
      <div class="tools">
        <div class="age-switch" role="group" aria-label="Who is playing">
          <button data-age="4" aria-pressed="${age() === 4}" aria-label="Player, age 4">${whoHtml(4)}</button>
          <button data-age="6" aria-pressed="${age() === 6}" aria-label="Player, age 6">${whoHtml(6)}</button>
        </div>
        <button class="btn round white" id="wl-sound" aria-label="Sound on or off"><span class="emo">${state.sound ? '🔊' : '🔇'}</span></button>
        <button class="star-count" id="wl-stars" aria-label="My stickers">⭐ <span data-stars>${stickerTotal()}</span></button>
      </div>${state.settings.captions === false ? '' : `<div class="cap-strip" aria-hidden="true"><span class="cap-title">${o.logo || '🧪'} ${esc(o.title)}</span></div>`}`;
    document.body.prepend(bar);
    $$('.age-switch button', bar).forEach((b) => b.onclick = () => {
      sfx('pop'); switchPlayer(+b.dataset.age);
    });
    $('#wl-sound', bar).onclick = () => {
      state.sound = !state.sound; save();
      $('#wl-sound .emo', bar).textContent = state.sound ? '🔊' : '🔇';
      if (!state.sound) stop(); else { sfx('ding'); say('Sound on!'); }
    };
    $('#wl-stars', bar).onclick = () => { sfx('tap'); if (o.onStars) o.onStars(); else location.href = root + 'index.html#stickers'; };
    const home = $('#wl-home', bar); if (home) home.addEventListener('click', () => sfx('whoosh'));
    return bar;
  }

  // ---------------------------------------------------------------- grown-up gate
  /* gate() resolves true once a grown-up has typed the answer to a times-table sum.
     gate('To add play time, type the answer:') changes the line above the sum. */
  function gate(msg) {
    return new Promise((resolve) => {
      const a = 4 + Math.floor(Math.random() * 6), b = 4 + Math.floor(Math.random() * 6);
      let typed = '';
      const o = overlay(`<div style="text-align:center">
          <h2 class="display" style="font-size:30px;margin-bottom:6px">👩‍🔬 Grown-ups only</h2>
          <p class="grown" style="margin:0 0 14px">${esc(msg || 'To open the grown-up corner, type the answer:')}</p>
          <div class="display" style="font-size:44px;margin-bottom:10px">${a} × ${b} = <span id="g-ans" style="display:inline-block;min-width:80px;border-bottom:4px solid #0f172a">&nbsp;</span></div>
          <div id="g-pad" style="display:grid;grid-template-columns:repeat(3,76px);gap:10px;justify-content:center"></div>
        </div>`, { onClose: () => resolve(false) });
      const pad = $('#g-pad', o.el);
      ['1','2','3','4','5','6','7','8','9','⌫','0','✔'].forEach((k) => {
        const btn = document.createElement('button'); btn.className = 'btn white'; btn.textContent = k; btn.style.fontSize = '28px';
        btn.onclick = () => {
          sfx('tick');
          if (k === '⌫') typed = typed.slice(0, -1);
          else if (k === '✔') {
            if (parseInt(typed, 10) === a * b) { o.el.parentElement.remove(); resolve(true); return; }
            typed = ''; sfx('oops');
          } else if (typed.length < 3) typed += k;
          $('#g-ans', o.el).textContent = typed || ' ';
        };
        pad.appendChild(btn);
      });
    });
  }

  // ---------------------------------------------------------------- play time (a limit the grown-up sets)
  /* settings.breakMins is how long one play session may last (0 = no limit);
     settings.restMins is how long the app then rests. Only time with the app
     on screen counts. The count lives in localStorage "wonderLabPlay", so it
     carries from world to world and survives closing the app:
       { start, used, last, warned, due, restUntil, extra, idea, labPass }
     Two minutes before the end Sparky says so. At the end nothing is cut off:
     the goodbye screen waits for a natural pause (a sticker pop-up closing, a
     change of screen, the next page) or 90 seconds at most. Then the app rests
     and every page shows the rest screen. A grown-up can add time from there,
     behind the gate. Home Lab pauses the count while an experiment is being
     done for real: WL.playPause(true), then WL.playPause(false). */
  const PLAY_KEY = 'wonderLabPlay';
  // Things to do for real that need no materials. Also behind WL.realIdea().
  const REAL_IDEAS = [
    ['🐸', 'Jump like a frog 10 times!'],
    ['🌤️', 'Look out of the window. What is the sky doing?'],
    ['🗣️', 'Tell someone the best thing you found out today.'],
    ['🔵', 'Find 3 round things in your home.'],
    ['🦩', 'Stand on one leg. How high can you count?'],
    ['🖍️', 'Draw your favourite thing from today.'],
    ['💧', 'Have a big drink of water.'],
    ['🦖', 'Stomp around the room like a dinosaur!'],
    ['👂', 'Close your eyes. What 3 sounds can you hear?'],
    ['🧪', 'Ask a grown-up to do a real experiment with you.']
  ];
  let play = null, playRoot = './', playPaused = false, playTickAt = Date.now();
  let playSheet = null, playDueTimer = null, playStarted = false;

  function playRead() {
    try {
      const raw = localStorage.getItem(PLAY_KEY);
      if (!raw) return;                        // nothing stored: keep what this page has
      const p = JSON.parse(raw);
      if (p && typeof p === 'object' && p.start) play = p;
    } catch (e) {}
  }
  function playWrite() { try { localStorage.setItem(PLAY_KEY, JSON.stringify(play)); } catch (e) {} }
  function playNew() {
    const now = Date.now();
    play = { start: now, used: 0, last: now, warned: false, due: 0, restUntil: 0, extra: 0, idea: play ? play.idea : -1, labPass: false };
    playWrite();
  }
  const playLimit = () => (state.settings.breakMins || 0) * 60000 + ((play && play.extra) || 0);
  const restMs = () => (state.settings.restMins || 30) * 60000;
  const inHomeLab = () => /\/home-lab\//.test(location.pathname);
  function about(mins) {
    if (mins >= 105) return `${Math.round(mins / 60)} hours`;
    if (mins >= 75) return 'an hour and a half';
    if (mins >= 50) return 'an hour';
    return `${mins} ${mins === 1 ? 'minute' : 'minutes'}`;
  }

  function playTick() {
    const now = Date.now();
    const since = Math.min(Math.max(0, now - playTickAt), 15000);
    playTickAt = now;
    if (!state.settings.breakMins) return;                    // no limit set
    playRead();
    if (play && play.restUntil) {
      if (now < play.restUntil) {
        if (!(play.labPass && inHomeLab())) { restScreen(false); restNote(); }
        return;
      }
      if (playSheet) { wakeScreen(); return; }                // the rest is over: Sparky wakes when the child taps
      playNew();
    }
    if (!play || now - play.last > restMs()) playNew();       // away for longer than a rest: a fresh session
    if (document.visibilityState !== 'hidden' && !playPaused) play.used += since;
    play.last = now;
    const left = playLimit() - play.used;
    if (!play.due && left <= 0) play.due = now;
    const warn = !play.due && !play.warned && left <= 120000;
    if (warn) play.warned = true;
    playWrite();
    if (warn) headsUp();
    if (play.due) windDownSoon();
  }

  function headsUp() {
    toast('⏰ Two more minutes!', 6000);
    afterSpeech(8000).then(() => { if (play && !play.due && !play.restUntil) say('Two more minutes! Finish what you are doing.'); });
  }

  // Time is up. Wait for a natural pause, or 90 seconds at most, then let Sparky finish his sentence.
  function windDownSoon() {
    if (playSheet || playDueTimer || playPaused) return;
    const left = Math.max(0, 90000 - (Date.now() - play.due));
    playDueTimer = setTimeout(() => { playDueTimer = null; afterSpeech(20000).then(windDown); }, left);
  }
  // A natural pause: a sticker pop-up has closed, or the screen has changed.
  function playBoundary() { if (play && play.due && !play.restUntil) setTimeout(windDown, 350); }

  function windDown() {
    if (playSheet || playPaused || !state.settings.breakMins) return;
    playRead();
    if (!play || !play.due || play.restUntil) return;
    clearTimeout(playDueTimer); playDueTimer = null;
    play.restUntil = Date.now() + restMs(); play.due = 0;
    playWrite();
    restScreen(true);
  }

  function restNote() {
    const el = playSheet && $('#rest-note', playSheet.el);
    if (!el || !play || !play.restUntil) return;
    const mins = Math.max(1, Math.ceil((play.restUntil - Date.now()) / 60000));
    const text = `😴 Sparky wakes up in about ${about(mins)}.`;
    if (el.dataset.text !== text) { el.dataset.text = text; el.textContent = text; delete el.dataset.wrapped; }
  }

  /* The goodbye screen (first = true, straight after play) and the rest screen
     (any page opened while the app rests). A child cannot close it. */
  function restScreen(first) {
    if (playSheet) return;
    stop();
    // a different real-world idea every time the screen appears
    play.idea = ((play.idea | 0) + 1 + Math.floor(Math.random() * (REAL_IDEAS.length - 1))) % REAL_IDEAS.length;
    playWrite();
    const idea = REAL_IDEAS[play.idea];
    const got = first ? Object.keys(state.stickers).map((k) => state.stickers[k]).filter((s) => s.t >= play.start).map((s) => s.e || '⭐') : [];
    const line = first
      ? 'Great exploring, scientist! Wonder Lab is finished for now. I am going to have a rest.'
      : 'I am having a rest. Come back a little later!';
    const o = overlay(`<div class="rest-card">
        ${sparky(line, 'rest-say')}
        ${got.length ? `<p class="rest-h" id="rest-h">Today you earned:</p><div class="rest-got" aria-hidden="true">${got.slice(-12).map(esc).join(' ')}</div>` : ''}
        ${realCard(idea[1], { emoji: idea[0], id: 'rest-idea' })}
        <p class="rest-note" id="rest-note" data-say></p>
        <button class="rest-grown" id="rest-grown">🧑‍🔬 Grown-ups</button>
      </div>`, { noClose: true });
    o.el.parentElement.classList.add('rest');
    playSheet = o;
    restNote();
    $('#rest-grown', o.el).onclick = async () => { sfx('tap'); if (await gate('To add play time, type the answer:')) grownTime(); };
    sayWhenReady([$('#rest-say', o.el), $('#rest-h', o.el), $('#rest-idea b', o.el), $('#rest-idea p', o.el)]);
  }
  function closeRest() {
    if (!playSheet) return;
    playSheet.close(); playSheet = null; playTickAt = Date.now();
  }
  // The rest is over while the rest screen is still showing: the child wakes Sparky with a tap.
  function wakeScreen() {
    if (!playSheet || playSheet.woke) return;
    playSheet.woke = true;
    playSheet.el.innerHTML = `<div class="rest-card">
        ${sparky('I am awake again! Ready to explore?', 'rest-say')}
        <button class="btn big sun" id="rest-go" style="margin-top:16px"><span class="emo">▶️</span> Let's go!</button>
      </div>`;
    $('#rest-go', playSheet.el).onclick = () => { sfx('pop'); playNew(); closeRest(); };
    sayWhenReady($('#rest-say', playSheet.el));
  }
  // Behind the gate, from the rest screen: a grown-up can add time.
  function grownTime() {
    const o = overlay(`<div class="grown" style="text-align:center">
        <h2 class="display" style="font-size:28px;margin:0 50px 8px">⏰ Play time</h2>
        <p style="margin:0 0 14px">Play time is finished for now. You can change that:</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn white" id="pt-5">5 more minutes</button>
          <button class="btn white" id="pt-new">Start a new session</button>
          <button class="btn lab" id="pt-lab"><span class="emo">🧪</span> Do a real experiment together</button>
        </div>
        <p style="margin:14px 0 0;font-size:14px;color:#475569">A real experiment does not use up play time. The session length and the rest time are set in the grown-up corner on the home screen.</p>
      </div>`);
    $('#pt-5', o.el).onclick = () => {
      playRead();
      play.extra = play.used + 5 * 60000 - (state.settings.breakMins || 0) * 60000;
      play.restUntil = 0; play.due = 0; play.warned = false; play.labPass = false; play.last = Date.now();
      playWrite(); o.close(); closeRest();
    };
    $('#pt-new', o.el).onclick = () => { playNew(); o.close(); closeRest(); };
    $('#pt-lab', o.el).onclick = () => {
      playRead(); play.labPass = true; playWrite();
      if (inHomeLab()) { o.close(); closeRest(); } else location.href = playRoot + 'home-lab/index.html';
    };
  }

  /* Called by every page (the name is kept from the old break reminder). */
  function startBreakTimer(root) {
    if (playStarted) return;
    playStarted = true;
    playRoot = root || './';
    playTickAt = Date.now();
    playTick();
    // A new page is a natural pause: if time ran out on the last one, say goodbye now.
    if (state.settings.breakMins && play && play.due && !play.restUntil) setTimeout(windDown, 600);
    setInterval(playTick, 5000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'hidden') playTickAt = Date.now(); playTick(); });
    window.addEventListener('pagehide', playTick);
    ['hashchange', 'popstate', 'wl:nav'].forEach((ev) => window.addEventListener(ev, playBoundary));
  }
  // The worlds change screens with history.pushState, which fires no event of its own.
  try {
    const push = history.pushState;
    history.pushState = function () { const r = push.apply(this, arguments); window.dispatchEvent(new Event('wl:nav')); return r; };
  } catch (e) {}

  /* Home Lab calls playPause(true) while the child does the experiment for real
     (the tablet is a recipe card then) and playPause(false) afterwards. */
  function playPause(on) {
    on = !!on;
    if (on === playPaused) return;
    playTick();
    playPaused = on;
    playTickAt = Date.now();
    // time ran out just before the pause: give the result screen its moment first
    if (!on && play && play.due && !play.restUntil) { play.due = Date.now(); playWrite(); }
  }
  // For the grown-up corner: where the current session stands.
  function playInfo() {
    playRead();
    const now = Date.now();
    return {
      on: !!state.settings.breakMins,
      usedMins: play ? Math.floor(play.used / 60000) : 0,
      limitMins: Math.round(playLimit() / 60000),
      resting: !!(play && play.restUntil && now < play.restUntil)
    };
  }
  function playReset() { playNew(); closeRest(); }

  // ---------------------------------------------------------------- the Scientist Loop, shared
  /* Guess first, the same way in every world:
       const g = WL.guess(hostEl, {
         id: 'body:heart',                          // remembered in state.guesses
         q: 'What does your heart do when you run fast?',
         choices: [['🐇', 'It beats faster'], ['🐢', 'It beats slower']],
         answer: 0,                                 // index in the list above
         sparky: true,                              // false: a plain heading (when Sparky is already on screen)
         onPick: (index, right) => { ... }          // the child has guessed: unlock the test
       });
     The choices come out in a fresh order every time and are read aloud. The
     guess is not marked right or wrong here: the test shows what happens. Later:
       g.picked()   the index chosen, or -1
       g.right()    true or false (null before the guess)
       g.line()     "You guessed it!" or "Surprise! Scientists love surprises."
       g.reveal()   mark the right choice, once the test has shown it
       g.hear()     read the question and the choices again */
  let guessN = 0;
  function guess(host, o) {
    o = o || {};
    const n = ++guessN;
    const order = shuffle((o.choices || []).map((c, i) => i));
    let picked = -1;
    const ask = o.sparky === false
      ? `<h3 class="guess-q" id="guess-q-${n}" data-say>${esc(o.q)}</h3>`
      : sparky(o.q, 'guess-q-' + n);
    host.innerHTML = `<div class="guess-first">
        <div class="q-row">${ask}
          <button class="btn round white" data-guess-hear aria-label="Hear the question"><span class="emo">🔊</span></button></div>
        <div class="choices">${order.map((i) => `<button class="choice" data-i="${i}"><span class="emo" aria-hidden="true">${esc(o.choices[i][0])}</span><span class="lbl">${esc(o.choices[i][1])}</span></button>`).join('')}</div>
      </div>`;
    const box = $('.guess-first', host), btns = $$('.choice', box), qEl = $('#guess-q-' + n, box);
    const hear = () => say(choiceSeq([qEl], btns));
    $('[data-guess-hear]', box).onclick = () => { sfx('tap'); hear(); };
    btns.forEach((b) => {
      b.onclick = () => {
        if (picked >= 0) return;
        picked = +b.dataset.i;
        sfx('pop');
        b.classList.add('picked');
        btns.forEach((x) => { x.disabled = true; });
        $('.choices', box).insertAdjacentHTML('afterbegin', `<span class="my-guess" data-say="Your guess">${ageIcon(age())} Your guess:</span>`);
        box.classList.add('done');       // the question shrinks to one line, "Your guess: ...", so it is not in the way of the test
        if (o.id) { state.guesses[o.id] = picked; save(); }
        if (o.onPick) o.onPick(picked, picked === o.answer);
      };
    });
    autoSay(choiceSeq([qEl], btns));
    return {
      el: box,
      picked: () => picked,
      right: () => (picked < 0 ? null : picked === o.answer),
      line: () => (picked >= 0 && picked === o.answer ? 'You guessed it!' : 'Surprise! Scientists love surprises.'),
      reveal: () => { box.classList.add('shown'); btns.forEach((b) => { if (+b.dataset.i === o.answer) b.classList.add('right'); }); },
      hear
    };
  }

  /* The check before a sticker: one question on what the test just showed.
     Every lab asks one after the guess, all the tests and the explanation:
       const ck = WL.check($('#check-host'), {
         q: 'What made the egg float?',
         choices: [['🧂', 'Salt in the water'], ['🥄', 'The spoon'], ['🥛', 'The glass']],
         answer: 0,                                  // index in the list above
         hint: 'Think about what you stirred in.',   // a kind clue, never the answer
         onPass: () => { ... }                       // give the sticker here
       });
     The choices are shuffled. A wrong pick fades with the clue and the child tries again.
     It does not speak by itself, because the explanation is being read: put ck.seq() at
     the end of that say([...]) list, or call ck.hear(). */
  let checkN = 0;
  function check(host, o) {
    const n = ++checkN, order = shuffle(o.choices.map((c, i) => i));
    host.innerHTML = `<div class="kit-check">
        <div class="q-row"><h3 class="check-q" id="kit-check-q-${n}" data-say>🧠 Quick check! ${esc(o.q)}</h3>
          <button class="btn round white" data-check-hear aria-label="Hear the question"><span class="emo">🔊</span></button></div>
        <div class="choices">${order.map((i) => `<button class="choice" data-i="${i}"><span class="emo" aria-hidden="true">${esc(o.choices[i][0])}</span><span class="lbl">${esc(o.choices[i][1])}</span></button>`).join('')}</div>
        <p class="check-msg" data-say hidden></p>
      </div>`;
    const box = $('.kit-check', host), btns = $$('.choice', box), msg = $('.check-msg', box);
    const seq = () => choiceSeq([$('.check-q', box)], btns.filter((b) => !b.disabled));
    const tell = (t) => { msg.hidden = false; delete msg.dataset.wrapped; msg.textContent = t; say(msg); };
    let passed = false;
    $('[data-check-hear]', box).onclick = () => { sfx('tap'); say(seq()); };
    btns.forEach((b) => {
      b.onclick = () => {
        if (passed || b.disabled) return;
        if (+b.dataset.i === o.answer) {
          passed = true; sfx('ding'); b.classList.add('right');
          btns.forEach((x) => { x.disabled = true; });
          tell('🎉 Yes! You worked it out!');
          afterSpeech(5000).then(() => { if (box.isConnected && o.onPass) o.onPass(); });
        } else {
          b.disabled = true; sfx('pop');
          tell('Not that one. ' + (o.hint || 'Think about what you saw.') + ' Try again!');
        }
      };
    });
    return { el: box, passed: () => passed, seq, hear: () => say(seq()) };
  }

  /* Tap the thing itself: a tap on an object in a drawn scene does what its button does.
       WL.sceneTap($('#stage'), {
         '#shaker': '[data-act="salt"]',     // the object in the scene: its button
         '#egg': (el, e) => { ... }          // or a function, when there is no button
       });
     Call it once per lab, after the scene is drawn. It keeps working when the scene or the
     buttons are drawn again. The button stays, for its label and for keyboards, and its own
     rules (guess first, wait your turn) still hold, because the tap presses it.
     A small object gets a touch area of at least 64 px, and the nearest object wins. Objects
     whose button is on screen and ready get a still, soft yellow edge (class "scene-tap"). */
  function sceneTap(stage, map) {
    if (!stage) return;
    const pairs = Object.entries(map), MIN_TAP = 64;
    const usable = (b) => b.getClientRects().length > 0 && !b.disabled;
    const button = (to) => $$(to).find(usable) || null;
    const live = (to) => typeof to === 'function' || !!button(to);
    function shown(el) {
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) return false;
      for (let n = el; n && n !== stage; n = n.parentElement) {
        const c = getComputedStyle(n);
        if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < 0.05) return false;
      }
      return true;
    }
    function find(x, y) {
      let best = null, bestD = Infinity;
      pairs.forEach(([sel, to]) => {
        if (!live(to)) return;
        $$(sel, stage).forEach((el) => {
          if (!shown(el)) return;
          const r = el.getBoundingClientRect();
          const px = Math.max(0, (MIN_TAP - r.width) / 2), py = Math.max(0, (MIN_TAP - r.height) / 2);
          if (x < r.left - px || x > r.right + px || y < r.top - py || y > r.bottom + py) return;
          // Nearest centre wins, and a small object beats the big one it sits on.
          const d = Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2) + Math.max(r.width, r.height) / 4;
          if (d < bestD) { bestD = d; best = { el, to }; }
        });
      });
      return best;
    }
    stage.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.target.closest('button, a, input')) return;
      const hit = find(e.clientX, e.clientY);
      if (!hit) return;
      e.preventDefault();
      if (typeof hit.to === 'function') hit.to(hit.el, e);
      else { const b = button(hit.to); if (b) b.click(); }
      mark();
    });
    let queued = false;
    const watch = new MutationObserver((list) => { if (list.some((m) => m.type === 'childList' || m.target.matches('button, .panel, [hidden]') || m.attributeName === 'hidden')) mark(); });
    function mark() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        if (!stage.isConnected) { watch.disconnect(); return; }
        pairs.forEach(([sel, to]) => {
          const on = typeof to === 'function' || $$(to).some((b) => usable(b) && !b.classList.contains('locked'));
          $$(sel, stage).forEach((el) => { if (el.classList.contains('scene-tap') !== on) el.classList.toggle('scene-tap', on); });
        });
      });
    }
    // The scene and its buttons are often drawn again: keep the yellow edges right.
    const panel = stage.closest('.panel') || stage.parentElement;
    watch.observe(panel, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'hidden', 'class'] });
    panel.addEventListener('click', mark);
    mark();
  }

  /* The bridge off the screen, drawn the same way everywhere. Returns HTML:
       WL.realCard('Jump up and down 10 times. Can you feel your heart thumping?',
                   { emoji: '🤸', id: 'try-it', link: ['../home-lab/index.html#pulse', '🧪 Do it for real'] })
     WL.realIdea() gives a random idea that needs no materials: { emoji, text }. */
  function realCard(text, o) {
    o = o || {};
    return `<div class="real-card"${o.id ? ` id="${esc(o.id)}"` : ''}><span class="emo" aria-hidden="true">${esc(o.emoji || '🌳')}</span>
      <div><b data-say>${esc(o.title || 'Your turn, for real!')}</b><p data-say>${esc(text)}</p>
      ${o.link ? `<a class="btn lab" href="${esc(o.link[0])}">${esc(o.link[1])}</a>` : ''}</div></div>`;
  }
  function realIdea() { const i = REAL_IDEAS[Math.floor(Math.random() * REAL_IDEAS.length)]; return { emoji: i[0], text: i[1] }; }

  /* The way on. When an activity is done, one big button leads to the next one: the next lab of this world
     that this player has no sticker for, and when the world is finished, the next world. Never by itself:
     the child taps (rule 11). FLOW follows the islands: folder, title, picture, sticker prefix, then where the
     labs are: a name in window.<X>_DATA, or a list of [id, title, picture, hash]. A new world goes in here.
     Reading Path, the flash cards, Home Lab and Science Heroes have their own next step. */
  const FLOW = [
    ['memory-games', 'Memory Games', '🧠', 'memory', [['pairs-dino', 'Dino pairs', '🦖', '#pairs-pairs-dino'], ['pairs-ocean', 'Ocean pairs', '🐙', '#pairs-pairs-ocean'], ['pairs-body', 'Body pairs', '🫀', '#pairs-pairs-body'], ['echo', 'Colour Echo', '🎵', '#echo'], ['tray', 'What Is Missing?', '🔎', '#tray']]],
    ['fractions-explorer', 'Fraction Kitchen', '🍕', 'frac', 'FRAC_DATA.LABS'], ['times-explorer', 'Times Table Treehouse', '🌳', 'times', 'TIMES_DATA.LABS'],
    ['forces-explorer', 'Forces and Motion', '🚀', 'forces', 'FORCES_DATA.LABS'], ['float-explorer', 'Float or Sink', '🛟', 'float', 'FLOAT_DATA.LABS'],
    ['machines-explorer', 'Simple Machines', '⚙️', 'machines', 'MACHINES_DATA.MACHINES'], ['waves-explorer', 'Sound and Light', '🎵', 'waves', 'WAVES_DATA.WAVES'],
    ['magnet-explorer', 'Magnets and Circuits', '🧲', 'magnet', 'MAGNET_DATA.MAGNETS'], ['echo-explorer', 'Radar and Sonar', '📡', 'echo', 'ECHO_DATA.SCANNERS'],
    ['melt-explorer', 'Hot, Cold and Melting', '🧊', 'melt', 'MELT_DATA.LABS'], ['mix-explorer', 'Mix and Fizz', '🫧', 'mix', 'MIX_DATA.LABS'], ['parts-explorer', 'Tiny Parts', '🧩', 'parts', 'PARTS_DATA.LABS'],
    ['body-explorer', 'Body Heroes', '🫀', 'body', 'BODY_DATA.ORGANS'], ['plant-explorer', 'Plant Magic', '🌱', 'plant', 'PLANT_DATA.PLANTS'], ['nature-explorer', 'Nature\'s Teams', '🦢', 'nature', 'NATURE_DATA.PHENOMENA'],
    ['builders-explorer', 'Animal Builders', '🐾', 'builders', 'BUILDERS_DATA.BUILDERS'], ['ocean-explorer', 'Ocean Deep', '🐙', 'ocean', 'OCEAN_DATA.ZONES'],
    ['dino-explorer', 'Dino Roar', '🦖', 'dino', [['feed', 'Feed and Size Up', '🍖', '#feed'], ['dig', 'Fossil Dig Pit', '🦴', '#dig'], ['evolve', 'Evolve a Dino', '🪽', '#evolve'], ['sort', 'Survival Quiz', '☄️', '#sort'], ['track', 'Roar and Tracks', '🐾', '#track']]],
    ['drop-explorer', 'Follow the Drop', '💧', 'drop', 'DROP_DATA.LABS'],
    ['earth-shaker', 'Earth Shaker', '🌍', 'earth', [['house', 'Quake-Ready House', '🏠', '#house'], ['volcano', 'Build-a-Volcano', '🌋', '#volcano'], ['layers', 'Inside Earth', '🌍', '#layers'], ['zone', 'Shaky Places', '📍', '#zone'], ['puzzle', 'Moving Lands Puzzle', '🧩', '#puzzle']]],
    ['weather-explorer', 'Weather Makers', '🌈', 'weather', 'WEATHER_DATA.STATIONS'], ['moon-explorer', 'Moon Magic', '🌙', 'moon', 'MOON_DATA.LABS'],
    ['solar-explorer', 'Solar Zoom', '🪐', 'solar', [['jump', 'Gravity Jump', '🦘', '#jump'], ['rocket', 'Rocket Builder', '🛠️', '#rocket'], ['temp', 'Hot or Freezing?', '🌡️', '#temp'], ['size', 'Space Size Riddles', '📏', '#size']]],
    ['town-explorer', 'How Towns Work', '🏗️', 'town', 'TOWN_DATA.SYSTEMS'], ['faiths-explorer', 'One World, Many Lights', '🕊️', 'faith', 'FAITHS_DATA.FAITHS', '#chapter-']
  ];
  function whatNext() {
    const at = FLOW.findIndex((w) => location.pathname.includes('/' + w[0] + '/')), w = FLOW[at];
    if (!w) return null;
    const src = typeof w[4] === 'string' ? w[4].split('.').reduce((o, k) => (o || {})[k], window) || [] : null;
    const labs = src ? src.map((l) => ({ id: l.id, title: l.short || l.name || l.title, emoji: l.emoji, hash: (w[5] || '#lab-') + l.id })) : w[4].map((l) => ({ id: l[0], title: l[1], emoji: l[2], hash: l[3] }));
    const here = labs.findIndex((l) => l.hash === location.hash), turn = (list, i) => list.slice(i + 1).concat(list.slice(0, i + 1));
    const lab = turn(labs, here).find((l) => !has(w[3] + ':' + l.id));
    if (lab) return { title: lab.title, emoji: lab.emoji, hash: lab.hash };
    if (labs.length && !(state.worlds || {})[w[0]]) { state.worlds = Object.assign({}, state.worlds, { [w[0]]: 1 }); save(); }
    const to = turn(FLOW, at).find((x) => x !== w && !(state.worlds || {})[x[0]]);
    return to ? { title: to[1] + '!', emoji: to[2], url: '../' + to[0] + '/index.html', done: w[1] } : { title: 'the map', emoji: '🗺️', url: '../index.html', done: w[1] };
  }
  function offerNext(end) {
    const n = whatNext(), app = $('main'); if (!n || !app) return;      // main, not #app: Dino Roar and Solar Zoom name theirs differently
    $$('.next-row').forEach((r) => r.remove());
    const shown = (e) => e.getClientRects().length > 0, card = end || $$('.real-card', app).filter(shown).pop() || $$('.panel', app).filter(shown).pop();
    if (!card) return;
    const row = document.createElement('div'); row.className = 'next-row';
    row.innerHTML = `${n.done ? `<p data-say>🏆 You finished ${esc(n.done)}!</p>` : ''}<button class="btn big sun" data-way-on><span class="emo">${n.emoji}</span> Next: ${esc(n.title)} <span class="emo" aria-hidden="true">▶️</span></button>`;
    if (card.classList.contains('real-card')) card.insertAdjacentElement('afterend', row); else card.appendChild(row);
    const more = $('#btn-more', app); if (more) { more.classList.remove('big', 'lab'); more.classList.add('white'); }      // one main button
    $('button', row).onclick = () => { sfx('whoosh'); stop(); if (n.url) location.href = n.url; else { location.hash = n.hash; window.scrollTo(0, 0); } };
    afterSpeech(30000).then(() => { if (row.isConnected && !speaking) autoSay(`${n.done ? `You finished ${n.done}! ` : ''}Next: ${n.title}`.replace(/([^.!?])$/, '$1!')); });
  }

  /* What next? After each test the instruction names the next one and its button gets a ring, so a child
     never has to work out what is left. It works by itself for labs with #lab-btns; a page whose test
     buttons are in #ctl with data-key asks for it with <body data-guide>. A lab that gives its own
     instructions sets data-own on #lab-cue. */
  const guide = { host: null, n: 0, due: 0, go: 0 };
  const guideSay = (cue, btn, lead) => {
    const emo = $('.emo', btn), label = Array.from(btn.childNodes).filter((x) => x !== emo).map((x) => x.textContent).join(' ').replace(/\s+/g, ' ').trim();
    btn.classList.add('next-up');
    delete cue.dataset.wrapped; cue.hidden = false; cue.textContent = `👉 ${lead} ${label}`.replace(/([^.!?])$/, '$1.');
    autoSay(cue);
  };
  // Pick, then go: once the ringed thing has been picked, the ring moves to the big button that starts the test.
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.next-up[data-key]');
    if (b && !e.defaultPrevented) { b.classList.remove('next-up'); guide.go = Date.now() + 900; }
  });
  function guideTick() {
    const end = $('main .quiz-end, main .round-end'); if (end && end.getClientRects().length && !$('.next-row', end)) offerNext(end);
    const cue = $('#lab-cue'), host = $('#lab-btns') || (document.body.hasAttribute('data-guide') ? $('#ctl') : null), done = $('#explain');
    if (!cue || !host || cue.hasAttribute('data-own') || (done && !done.hidden)) { guide.host = null; return; }
    const btns = $$('.btn', host).filter((b) => (b.id || b.dataset.key) && b.getClientRects().length), tried = btns.filter((b) => b.classList.contains('tried')).length;
    if (guide.host !== host || tried < guide.n) { guide.host = host; guide.n = tried; guide.due = 0; return; }
    if (tried !== guide.n) { guide.n = tried; guide.go = 0; guide.due = Date.now() + 500; $$('.next-up', host).forEach((b) => b.classList.remove('next-up')); }
    if (guide.go && !speaking && Date.now() > guide.go && !host.classList.contains('busy')) {
      guide.go = 0;
      const go = $$('.btn.big[data-act]:not([data-key]):not(.tried):not(:disabled)', host).find((b) => b.getClientRects().length);
      if (go) guideSay(cue, go, 'Now tap:');
      return;
    }
    if (!guide.due || speaking || Date.now() < guide.due || host.classList.contains('busy')) return;
    guide.due = 0;
    const next = btns.find((b) => !b.classList.contains('tried') && !b.classList.contains('locked') && !b.disabled);
    if (!next || !tried) return;
    guideSay(cue, next, 'Next, try:');
  }
  setInterval(guideTick, 200);

  // ---------------------------------------------------------------- PWA
  function registerSW(root) {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    // A new version has just arrived: show it now, but only if nobody has touched the page yet.
    const had = !!navigator.serviceWorker.controller; let done = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      const touched = navigator.userActivation && navigator.userActivation.hasBeenActive;
      if (had && !done && !touched && performance.now() < 20000) { done = true; location.reload(); }
    });
    window.addEventListener('load', () => { navigator.serviceWorker.register((root || './') + 'sw.js', { scope: root || './' }).then((r) => r.update()).catch(() => {}); });   // update(): look for a new version now, not some time later
  }

  // Pick n random items, stable for the day (for "Wonder of the Day")
  function dayIndex(n) { const d = new Date(); const doy = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000); return (doy + d.getFullYear()) % n; }

  // ---------------------------------------------------------------- story steps that wait for Sparky
  // Resolves once the narrator has been quiet for about a third of a second
  // (or after maxMs, so a stuck voice can never freeze a story).
  function afterSpeech(maxMs) {
    const limit = maxMs || 20000, t0 = Date.now();
    return new Promise((resolve) => {
      let quiet = 0;
      const iv = setInterval(() => {
        const busy = speaking || (synth && (synth.speaking || synth.pending));
        quiet = busy ? 0 : quiet + 1;
        if (quiet >= 3 || Date.now() - t0 > limit) { clearInterval(iv); resolve(); }
      }, 120);
    });
  }
  /* A story timeline whose steps never cut the narrator off. Each step still
     waits at least its own gap (so animations have time), then also waits for
     the previous caption to be read to the end.
       const story = WL.storyTimer();
       story.at(2100, () => step2());   // ms from the start, as with setTimeout
       story.cancel();                  // on replay or when leaving the screen */
  function storyTimer() {
    let run = 0, chain = Promise.resolve(), last = 0;
    return {
      at(ms, fn) {
        const r = run, gap = Math.max(0, ms - last);
        last = ms;
        chain = chain.then(() => wait(gap)).then(() => (r === run ? afterSpeech() : null)).then(() => { if (r === run) fn(); });
      },
      cancel() { run++; chain = Promise.resolve(); last = 0; }
    };
  }

  // ---------------------------------------------------------------- Today's Mission
  // One Home Lab experiment per day, kept in state.mission = { day, id, done }.
  // It stays the same all day (even after it is done), prefers experiments not
  // yet done, and a grown-up can swap it (for example when an ingredient is missing).
  function todayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function mission(list, swap) {
    if (!list || !list.length) return null;
    const day = todayKey();
    let m = state.mission;
    const valid = m && m.day === day && list.some((x) => x.id === m.id);
    if (!valid || swap) {
      const others = list.filter((x) => !(m && x.id === m.id));
      const fresh = others.filter((x) => !has('lab:' + x.id));
      const pool = fresh.length ? fresh : (others.length ? others : list);
      const pick = swap ? pool[Math.floor(Math.random() * pool.length)] : pool[dayIndex(pool.length)];
      m = state.mission = { day, id: pick.id, done: false };
      save();
    }
    return m;
  }
  function todaysMissionId() { const m = state.mission; return m && m.day === todayKey() ? m.id : null; }
  // Called when an experiment is finished. Returns true the first time today's mission is completed.
  function completeMission(id) {
    const m = state.mission;
    if (m && m.day === todayKey() && m.id === id && !m.done) { m.done = true; save(); return true; }
    return false;
  }

  window.WL = {
    state, save, $, $$, esc, wait, reducedMotion, shuffle,
    age, setAge, sfx, say, sayChoices, choiceSeq, sayWhenReady, autoSay, stop, isSpeaking: () => speaking, voiceBusy, captions: (on) => { capOn = !!on; document.body.classList.toggle('nocaps', !on); if (!on) hideCaption(); },
    rankedVoices, refreshVoices,
    confetti, overlay, toast, award, has, stickerTotal, refreshStars, legacyCount, LEGACY,
    sparky, SPARKY_SVG, ageIcon, player, setPlayer, playerName, resetPlayer, mine, whatNext, mountTopbar, gate, startBreakTimer, registerSW, dayIndex,
    todayKey, mission, todaysMissionId, completeMission, afterSpeech, storyTimer,
    guess, check, sceneTap, realCard, realIdea, playPause, playInfo, playReset
  };
})();
