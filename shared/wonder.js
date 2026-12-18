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
    stickers: {},          // id -> { t: timestamp, gold: bool }
    guesses: {},           // id -> choice index (last guess)
    settings: { voice: '', rate: 0.92, autoRead: true, breakMins: 20 }
  };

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
    return out;
  }
  const state = load();
  function save() {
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

  // ---------------------------------------------------------------- age
  function age() { return state.age === 6 ? 6 : 4; }
  function setAge(a) {
    state.age = a === 6 ? 6 : 4; save();
    $$('.age-switch button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.age === state.age)));
    document.dispatchEvent(new CustomEvent('wl:age', { detail: state.age }));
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
      .replace(/\bLusaka\b/gi, 'Loo-sah-ka')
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
      .replace(/\bTendaguru\b/gi, 'Ten-dah-goo-roo')
      .replace(/\bIschigualasto\b/gi, 'Ees-chee-gwah-lah-stoh')
      .replace(/\bK-Pg\b/g, 'K P G')
      .replace(/\bMYA\b/g, 'million years ago')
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
  function setTalking(on) { $$('.sparky').forEach((s) => s.classList.toggle('talking', on)); }

  function stop() {
    runId++; timers.forEach(clearTimeout); timers = []; speaking = false; setTalking(false); clearMarks();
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
        it.split(/(?<=[.!?])(?<!\b[A-Z]\.)\s+/).forEach((sent) => { const t = spoken(sent); if (t) chunks.push({ text: t, map: [] }); });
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
    speaking = true;
    let voice = null;

    return new Promise((resolve) => {
      const mark = (map, i) => map.forEach((m, k) => { m.sp.classList.toggle('on', k === i); m.sp.classList.toggle('past', k < i); });
      const next = (idx) => {
        if (myRun !== runId) return resolve();
        timers.forEach(clearTimeout); timers = [];
        if (idx >= chunks.length) {
          speaking = false; setTalking(false);
          timers.push(setTimeout(() => { if (myRun === runId) clearMarks(); }, 500));
          return resolve();
        }
        const ch = chunks[idx];
        const u = new SpeechSynthesisUtterance(ch.text);
        if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-US';
        u.rate = state.settings.rate || 0.92; u.pitch = 1;
        let bounds = 0;
        u.onstart = () => {
          if (myRun !== runId) return;
          setTalking(true);
          $$('.choice.reading').forEach((c) => c.classList.remove('reading'));
          const owner = ch.map.length ? ch.map[0].sp.closest('.choice') : null;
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

  // Read intro/question elements, then each choice's .lbl span, saying "or" before the last one.
  function sayChoices(introEls, choiceBtns) {
    const seq = (Array.isArray(introEls) ? introEls : [introEls]).filter(Boolean);
    const lbls = Array.from(choiceBtns || []).map((b) => $('.lbl', b)).filter(Boolean);
    lbls.forEach((lbl, i) => {
      if (i === lbls.length - 1 && lbls.length > 1) seq.push('or');
      seq.push(lbl);
    });
    return say(seq);
  }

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

  /* award('lab:volcano', { emoji:'🌋', name:'Volcano', gold:false }). Shows the celebration once. */
  function award(id, info) {
    info = info || {};
    const fresh = !state.stickers[id];
    if (fresh) { state.stickers[id] = { t: Date.now(), gold: !!info.gold }; save(); refreshStars(); }
    sfx('fanfare'); confetti(info.gold ? ['⭐', '🏆', '✨', '🥇'] : null);
    const line = fresh
      ? (info.gold ? `Gold sticker! You did the ${info.name} for real!` : `You earned the ${info.name} sticker!`)
      : `You already have the ${info.name} sticker. Great job again!`;
    const o = overlay(`<div class="sticker-pop">
        <div class="big-sticker ${info.gold ? 'gold' : ''}">${info.emoji || '⭐'}</div>
        <h2 class="display" style="font-size:32px;margin:16px 0 6px" id="stk-line">${esc(line)}</h2>
        <p style="font-size:20px;font-weight:800;margin:0 0 16px">⭐ <span data-stars>${stickerTotal()}</span> stickers</p>
        <button class="btn big lab" id="stk-ok"><span class="emo">👍</span> Yay!</button>
      </div>`, { onClose: info.onClose });
    $('#stk-ok', o.el).onclick = () => { sfx('tap'); o.close(); };
    say($('#stk-line', o.el));
    return fresh;
  }

  // ---------------------------------------------------------------- mascot
  // Sparky stays still: only the element with class "mouth" moves while he talks
  // (wonder.css, .sparky.talking svg .mouth; its transform-origin is the top of the mouth).
  const SPARKY_SVG = `<svg viewBox="0 0 100 100" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
    <path d="M33 75 Q19 76 15 64" fill="none" stroke="#0f172a" stroke-width="10"/>
    <path d="M33 75 Q19 76 15 64" fill="none" stroke="#0284c7" stroke-width="4.5"/>
    <circle cx="14" cy="61" r="6" fill="#fb923c" stroke="#0f172a" stroke-width="3"/>
    <path d="M67 74 Q79 78 82 87" fill="none" stroke="#0f172a" stroke-width="10"/>
    <path d="M67 74 Q79 78 82 87" fill="none" stroke="#0284c7" stroke-width="4.5"/>
    <circle cx="83" cy="89" r="6" fill="#fb923c" stroke="#0f172a" stroke-width="3"/>
    <rect x="34" y="88" width="13" height="9" rx="4.5" fill="#fb923c" stroke="#0f172a" stroke-width="3"/>
    <rect x="53" y="88" width="13" height="9" rx="4.5" fill="#fb923c" stroke="#0f172a" stroke-width="3"/>
    <rect x="30" y="62" width="40" height="30" rx="13" fill="#38bdf8" stroke="#0f172a" stroke-width="3.5"/>
    <path d="M52 70 L44 80 H50 L47 88 L56 77 H50 Z" fill="#facc15" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="50" y1="15" x2="50" y2="7" stroke="#0f172a" stroke-width="3.5"/>
    <circle cx="50" cy="6" r="4.5" fill="#facc15" stroke="#0f172a" stroke-width="3"/>
    <rect x="9" y="31" width="10" height="18" rx="5" fill="#fb923c" stroke="#0f172a" stroke-width="3"/>
    <rect x="81" y="31" width="10" height="18" rx="5" fill="#fb923c" stroke="#0f172a" stroke-width="3"/>
    <rect x="16" y="13" width="68" height="54" rx="22" fill="#38bdf8" stroke="#0f172a" stroke-width="3.5"/>
    <path d="M24 24 Q27 18 35 17" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
    <rect x="24" y="21" width="52" height="39" rx="16" fill="#f0f9ff" stroke="#0f172a" stroke-width="3"/>
    <ellipse cx="39" cy="36" rx="6.5" ry="8" fill="#0f172a"/><ellipse cx="61" cy="36" rx="6.5" ry="8" fill="#0f172a"/>
    <circle cx="41.5" cy="32.5" r="2.7" fill="#fff"/><circle cx="63.5" cy="32.5" r="2.7" fill="#fff"/>
    <circle cx="37" cy="39.5" r="1.2" fill="#fff"/><circle cx="59" cy="39.5" r="1.2" fill="#fff"/>
    <ellipse cx="30" cy="47" rx="4" ry="2.6" fill="#f9a8d4"/><ellipse cx="70" cy="47" rx="4" ry="2.6" fill="#f9a8d4"/>
    <g class="mouth"><path d="M42.5 46 H57.5 Q57.5 55.5 50 55.5 Q42.5 55.5 42.5 46 Z" fill="#0f172a"/><path d="M45.5 52.6 Q50 49.6 54.5 52.6 Q50 55 45.5 52.6 Z" fill="#fb7185"/></g>
  </svg>`;
  function sparky(text, id) {
    return `<div class="sparky">${SPARKY_SVG}<div class="bubble" id="${id || 'sparky-says'}" data-say>${esc(text)}</div></div>`;
  }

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
          <button data-age="4" aria-pressed="${age() === 4}" aria-label="Little scientist, age 4"><span class="emo">🐣</span>4</button>
          <button data-age="6" aria-pressed="${age() === 6}" aria-label="Big scientist, age 6"><span class="emo">🦖</span>6</button>
        </div>
        <button class="btn round white" id="wl-sound" aria-label="Sound on or off"><span class="emo">${state.sound ? '🔊' : '🔇'}</span></button>
        <button class="star-count" id="wl-stars" aria-label="My stickers">⭐ <span data-stars>${stickerTotal()}</span></button>
      </div>`;
    document.body.prepend(bar);
    $$('.age-switch button', bar).forEach((b) => b.onclick = () => {
      sfx('pop'); setAge(+b.dataset.age);
      say(+b.dataset.age === 6 ? 'Big scientist mode!' : 'Little scientist mode!');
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
  function gate() {
    return new Promise((resolve) => {
      const a = 4 + Math.floor(Math.random() * 6), b = 4 + Math.floor(Math.random() * 6);
      let typed = '';
      const o = overlay(`<div style="text-align:center">
          <h2 class="display" style="font-size:30px;margin-bottom:6px">👩‍🔬 Grown-ups only</h2>
          <p class="grown" style="margin:0 0 14px">To open the grown-up corner, type the answer:</p>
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

  // ---------------------------------------------------------------- screen-time break reminder
  function startBreakTimer(root) {
    const mins = state.settings.breakMins;
    if (!mins) return;
    let start = 0;
    try { start = +sessionStorage.getItem('wlStart') || 0; if (!start) { start = Date.now(); sessionStorage.setItem('wlStart', String(start)); } } catch (e) { start = Date.now(); }
    const check = () => {
      let shown = false; try { shown = sessionStorage.getItem('wlBreakShown') === '1'; } catch (e) {}
      if (shown || Date.now() - start < mins * 60000) return;
      try { sessionStorage.setItem('wlBreakShown', '1'); } catch (e) {}
      const o = overlay(`<div style="text-align:center">
          ${sparky('Wow, you explored a lot! Time for a wiggle break, or a real experiment with a grown-up!', 'brk')}
          <div style="font-size:70px;margin:12px 0">🤸 🧪 🌳</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <a class="btn big lab" href="${root || './'}home-lab/index.html"><span class="emo">🧪</span> Real experiment</a>
            <button class="btn big white" id="brk-ok"><span class="emo">👍</span> OK</button>
          </div></div>`);
      $('#brk-ok', o.el).onclick = () => o.close();
      say($('#brk', o.el));
    };
    setInterval(check, 30000); check();
  }

  // ---------------------------------------------------------------- PWA
  function registerSW(root) {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    window.addEventListener('load', () => { navigator.serviceWorker.register((root || './') + 'sw.js', { scope: root || './' }).catch(() => {}); });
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
    state, save, $, $$, esc, wait, reducedMotion,
    age, setAge, sfx, say, sayChoices, sayWhenReady, autoSay, stop, isSpeaking: () => speaking,
    rankedVoices, refreshVoices,
    confetti, overlay, award, has, stickerTotal, refreshStars, legacyCount, LEGACY,
    sparky, SPARKY_SVG, mountTopbar, gate, startBreakTimer, registerSW, dayIndex,
    todayKey, mission, todaysMissionId, completeMission, afterSpeech, storyTimer
  };
})();
