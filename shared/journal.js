/* Wonder Lab: My Science Journal (window.WLJournal). Load it after wonder.js.
   After a real experiment the child takes a photo or draws what happened. The pages live in
   IndexedDB on this device only: nothing here ever sends anything anywhere.
     WLJournal.record({ exp, title, emoji, guess, saw, onClose })   photo or drawing, then the page
     WLJournal.open()                                               the whole journal
     WLJournal.list(), mine(), count(), clear()                     promises, for the hub (mine: this player's pages)
   A page: { id, exp, title, emoji, kind: 'photo' | 'draw', img: Blob, thumb: Blob, t, age,
             guess: [emoji, label] or null, saw: [emoji, label] or null }
   Photos are drawn again on a canvas before saving, so location and camera details are dropped. */
(function () {
  'use strict';
  const { $, $$, esc, sfx, say } = WL;
  const DB = 'wonderLabJournal', STORE = 'pages';

  // ---------------------------------------------------------------- store
  let dbp = null;
  function db() {
    if (!dbp) {
      dbp = new Promise((resolve, reject) => {
        const r = indexedDB.open(DB, 1);
        r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
        r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); dbp = null; }; resolve(r.result); };
        r.onerror = () => reject(r.error);
      });
      dbp.catch(() => { dbp = null; });
    }
    return dbp;
  }
  // Resolves when the change is safely stored, not just asked for.
  async function run(mode, fn) {
    const d = await db();
    return new Promise((resolve, reject) => {
      const tx = d.transaction(STORE, mode), rq = fn(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(rq.result);
      tx.onabort = tx.onerror = () => reject(tx.error || rq.error);
    });
  }
  const list = () => run('readonly', (s) => s.getAll()).then((a) => a.sort((x, y) => y.t - x.t));
  const mine = () => list().then((a) => a.filter((p) => (p.age === 6 ? 6 : 4) === WL.age()));
  const count = () => run('readonly', (s) => s.count());
  const remove = (id) => run('readwrite', (s) => s.delete(id));
  const clear = () => run('readwrite', (s) => s.clear());
  async function add(page) {
    const id = await run('readwrite', (s) => s.add(page));
    // Ask the browser not to clear the journal when the device runs low on space.
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}
    return Object.assign({ id }, page);
  }

  // ---------------------------------------------------------------- pictures
  const toBlob = (c, type, q) => new Promise((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error('no picture'))), type, q));
  function scaled(src, w, h, max) {
    const k = Math.min(1, max / Math.max(w, h)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(src, 0, 0, c.width, c.height);
    return c;
  }
  const day = (t) => new Date(t).toLocaleDateString('en-CA', { month: 'long', day: 'numeric' });

  // ---------------------------------------------------------------- styles (used on two pages, so they travel with the script)
  const css = document.createElement('style');
  css.textContent = `
    .overlay .sheet.wj { max-width: 980px; width: 100%; }
    .wj h2 { font-size: 30px; margin: 0 72px 12px 0; min-height: 58px; }
    .wj-row { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; align-items: center; margin-top: 14px; }
    .wj-stage { display: flex; justify-content: center; align-items: center; }
    .wj-frame { display: block; border: 4px solid var(--line); border-radius: 22px; background: #fff; }
    .wj-stage video.wj-frame { background: #0f172a; width: 100%; height: min(58vh, 560px); object-fit: contain; }
    .wj-stage img.wj-frame { max-width: 100%; max-height: min(58vh, 620px); }
    #wj-img { max-height: min(46vh, 560px); }
    .wj-stage canvas { touch-action: none; cursor: crosshair; }
    .wj-shutter { width: 104px; height: 104px; border-radius: 50%; border: 5px solid var(--line); background: #fff; box-shadow: 0 6px 0 var(--line), inset 0 0 0 9px #fff, inset 0 0 0 60px var(--red); cursor: pointer; font-size: 42px; }
    .wj-shutter:active { transform: translateY(5px); box-shadow: 0 1px 0 var(--line), inset 0 0 0 9px #fff, inset 0 0 0 60px var(--red); }
    .wj-shutter:disabled { opacity: .4; }
    .wj-tools { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; margin-top: 12px; }
    .wj-tool { width: 64px; height: 64px; flex: none; border: 4px solid var(--line); border-radius: 50%; background: #fff; cursor: pointer; padding: 0; display: inline-flex; align-items: center; justify-content: center; font-size: 30px; }
    .wj-tool i { display: block; border-radius: 50%; background: var(--line); }
    .wj-tool[aria-pressed="true"] { box-shadow: 0 0 0 5px var(--sun), 0 0 0 8px var(--line); transform: scale(.9); }
    .wj-grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); }
    .wj-card { border: 4px solid var(--line); border-radius: 22px; background: #fff; box-shadow: 0 6px 0 var(--line); padding: 8px; cursor: pointer; text-align: center; font-size: 18px; font-weight: 600; line-height: 1.15; }
    .wj-card:active { transform: translateY(5px); box-shadow: 0 1px 0 var(--line); }
    .wj-card img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 14px; background: #f1f5f9; margin-bottom: 6px; }
    .wj-card small { display: block; margin-top: 3px; font-family: var(--font-body); font-size: 15px; font-weight: 800; color: var(--ink-soft); }
    .wj-notes { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; margin-top: 14px; }
    .wj-notes p { margin: 0; background: #fef9c3; border: 3px solid var(--line); border-radius: 18px; padding: 8px 16px; font-size: 20px; font-weight: 800; }
    .wj-msg { font-size: 22px; font-weight: 800; text-align: center; margin: 14px 0 0; }
    .wj-date { text-align: center; font-size: 18px; font-weight: 800; color: var(--ink-soft); margin: 10px 0 0; }
    .wj-small { font-size: 16px !important; }
    @media (max-width: 560px) {
      .wj h2 { font-size: 24px; }
      #wj-img { max-height: 32vh; }
      .wj-notes { gap: 8px; }
      .wj-notes p { font-size: 18px; padding: 6px 12px; }
      .wj-msg { font-size: 19px; }
      .wj-row { gap: 10px; }
      .wj-row .btn.big { padding: 8px 14px; flex: 0 1 auto; min-width: 0; font-size: 21px; }
      .wj-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
      .wj-card { font-size: 16px; }
      .wj-tools { gap: 7px; }
    }
    @media (max-height: 850px) and (min-width: 900px) {
      .wj.wj-drawing { display: grid; grid-template-columns: 1fr 152px; column-gap: 16px; align-items: center; }
      .wj.wj-drawing h2, .wj.wj-drawing .wj-row { grid-column: 1 / -1; }
      .wj.wj-drawing .wj-row { margin-top: 10px; }
      .wj.wj-drawing .wj-tools { margin-top: 0; }
    }`;
  document.head.appendChild(css);

  // ---------------------------------------------------------------- one sheet at a time
  /* Every screen replaces the last one in the same pop-up, and leaving a screen runs its
     clean-up (camera off, picture memory freed). */
  function sheet(onClose) {
    let undo = [], token = 0;
    const clean = () => { undo.forEach((f) => { try { f(); } catch (e) {} }); undo = []; token++; };
    const o = WL.overlay('<div id="wj-body"></div>', { cls: 'wj', onClose: () => { clean(); if (onClose) onClose(); } });
    // A stray tap beside the sheet must not throw a picture away: only the X closes it.
    o.el.parentElement.addEventListener('click', (e) => { if (e.target === o.el.parentElement) e.stopImmediatePropagation(); }, true);
    const x = $('.close', o.el);
    return {
      close: o.close,
      el: o.el,
      show(html, cls) {
        clean(); WL.stop();
        $$(':scope > :not(.close)', o.el).forEach((n) => n.remove());
        o.el.className = 'sheet wj ' + (cls || '');
        o.el.insertAdjacentHTML('beforeend', html);
        o.el.scrollTop = 0;
        const t = token;
        return () => t === token && o.el.isConnected;      // "is this screen still showing?"
      },
      onLeave: (f) => undo.push(f),
      url(blob) { const u = URL.createObjectURL(blob); undo.push(() => URL.revokeObjectURL(u)); return u; },
      x
    };
  }

  // ---------------------------------------------------------------- make a page
  const drafts = {};   // a drawing closed by accident is still there next time (until the page is left)

  function record(o) {
    WL.playPause(true);      // recording a real result is part of the experiment
    const s = sheet(() => { WL.playPause(false); if (o.onClose) o.onClose(); });
    choose();

    function choose() {
      s.show(`<h2 data-say id="wj-h">📓 Show what happened!</h2>
        <div class="choices">
          <button class="choice" id="wj-photo"><span class="emo" aria-hidden="true">📷</span><span class="lbl">Take a photo</span></button>
          <button class="choice" id="wj-draw"><span class="emo" aria-hidden="true">🖍️</span><span class="lbl">Draw it</span></button>
        </div>`);
      $('#wj-photo', s.el).onclick = () => { sfx('pop'); camera(); };
      $('#wj-draw', s.el).onclick = () => { sfx('pop'); draw(); };
      WL.autoSay(WL.choiceSeq([$('#wj-h', s.el)], $$('.choice', s.el)));
    }

    // -------------------------------------------------- photo
    async function camera() {
      const here = s.show(`<h2 data-say id="wj-h">📷 Point me at your experiment!</h2>
        <div class="wj-stage"><video class="wj-frame" id="wj-video" autoplay playsinline muted></video></div>
        <div class="wj-row">
          <button class="btn round white" id="wj-back" aria-label="Back"><span class="emo">⬅️</span></button>
          <button class="wj-shutter" id="wj-snap" aria-label="Take the photo" disabled></button>
        </div>`);
      $('#wj-back', s.el).onclick = () => { sfx('tap'); choose(); };
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { noCamera(); return; }
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 960 } } });
      } catch (e) { if (here()) noCamera(); return; }
      const off = () => stream.getTracks().forEach((t) => t.stop());
      if (!here()) { off(); return; }      // the child left while the camera was starting
      s.onLeave(off);
      const hidden = () => { if (document.visibilityState === 'hidden' && here()) choose(); };
      document.addEventListener('visibilitychange', hidden);
      s.onLeave(() => document.removeEventListener('visibilitychange', hidden));
      const v = $('#wj-video', s.el), snap = $('#wj-snap', s.el);
      // Some cameras first show a tiny blank frame, and some stop or never start (another app has them).
      const ready = () => v.readyState >= 2 && v.videoWidth > 16 && !v.paused;
      const t0 = Date.now();
      const watch = setInterval(() => {
        snap.disabled = !ready();
        const dead = !stream.getTracks().some((t) => t.readyState === 'live');
        if (here() && (dead || (!ready() && Date.now() - t0 > 8000))) noCamera();
      }, 150);
      s.onLeave(() => clearInterval(watch));
      v.srcObject = stream;
      snap.onclick = () => {
        if (!ready()) return;
        sfx('ding');
        keep(scaled(v, v.videoWidth, v.videoHeight, 1280));
      };
      WL.autoSay($('#wj-h', s.el));
    }

    // No camera, or it was not allowed: the device's own camera or picture chooser.
    function noCamera() {
      s.show(`<h2 data-say id="wj-h">📷 Ask a grown-up to help with the camera.</h2>
        <input type="file" accept="image/*" capture="environment" id="wj-file" hidden>
        <p class="wj-msg" id="wj-msg" data-say hidden></p>
        <div class="wj-row">
          <button class="btn round white" id="wj-back" aria-label="Back"><span class="emo">⬅️</span></button>
          <button class="btn big lab" id="wj-pick"><span class="emo">📷</span> Open the camera</button>
          <button class="btn white" id="wj-draw"><span class="emo">🖍️</span> Draw it</button>
        </div>`);
      const f = $('#wj-file', s.el);
      $('#wj-back', s.el).onclick = () => { sfx('tap'); choose(); };
      $('#wj-draw', s.el).onclick = () => { sfx('pop'); draw(); };
      $('#wj-pick', s.el).onclick = () => { sfx('tap'); f.click(); };
      f.onchange = () => {
        if (!f.files[0]) return;
        const img = new Image();
        img.onload = () => keep(scaled(img, img.naturalWidth, img.naturalHeight, 1280));
        img.onerror = () => { const m = $('#wj-msg', s.el); m.hidden = false; m.textContent = 'That picture did not open. Try another one!'; delete m.dataset.wrapped; say(m); };
        img.src = s.url(f.files[0]);
      };
      WL.autoSay($('#wj-h', s.el));
    }

    function keep(canvas) {
      s.show(`<h2 data-say id="wj-h">Do you like your photo?</h2>
        <div class="wj-stage"></div>
        <p class="wj-msg" id="wj-msg" data-say hidden></p>
        <div class="wj-row">
          <button class="btn white" id="wj-again"><span class="emo">🔁</span> Try again</button>
          <button class="btn big lab" id="wj-keep"><span class="emo">📓</span> Keep it!</button>
        </div>`);
      const img = document.createElement('img');
      img.className = 'wj-frame'; img.alt = 'Your photo'; img.src = canvas.toDataURL('image/jpeg', 0.85);
      $('.wj-stage', s.el).appendChild(img);
      $('#wj-again', s.el).onclick = () => { sfx('tap'); camera(); };
      $('#wj-keep', s.el).onclick = () => store('photo', canvas);
      WL.autoSay($('#wj-h', s.el));
    }

    // -------------------------------------------------- drawing
    function draw() {
      const COLOURS = [['#0f172a', 'Black'], ['#dc2626', 'Red'], ['#f97316', 'Orange'], ['#facc15', 'Yellow'], ['#16a34a', 'Green'], ['#2563eb', 'Blue'], ['#9333ea', 'Purple'], ['#92400e', 'Brown']];
      const d = drafts[o.exp] || (drafts[o.exp] = { w: innerWidth < innerHeight && innerWidth < 600 ? 1000 : 1200, h: innerWidth < innerHeight && innerWidth < 600 ? 1000 : 800, strokes: [] });
      let colour = COLOURS[5][0], width = 14, rubber = false;
      const big = WL.age() === 6;
      s.show(`<h2 data-say id="wj-h">🖍️ ${big ? 'Draw what you saw. Add arrows to show what moved!' : 'Draw what you saw!'}</h2>
        <div class="wj-stage" id="wj-paper"><canvas class="wj-frame" id="wj-canvas" width="${d.w}" height="${d.h}" aria-label="Drawing paper"></canvas></div>
        <div class="wj-tools">
          ${COLOURS.map((c) => `<button class="wj-tool" data-c="${c[0]}" aria-label="${c[1]}" style="background:${c[0]}"></button>`).join('')}
          <button class="wj-tool" data-w="14" aria-label="Thin pen"><i style="width:12px;height:12px"></i></button>
          <button class="wj-tool" data-w="40" aria-label="Fat pen"><i style="width:34px;height:34px"></i></button>
          <button class="wj-tool" id="wj-rub" aria-label="Eraser">🧽</button>
          <button class="wj-tool" id="wj-undo" aria-label="Undo">↩️</button>
        </div>
        <div class="wj-row">
          <button class="btn round white" id="wj-back" aria-label="Back"><span class="emo">⬅️</span></button>
          <button class="btn big lab" id="wj-keep"><span class="emo">📓</span> Keep it!</button>
        </div>
        <p class="wj-msg" id="wj-msg" data-say hidden></p>`, 'wj-drawing');
      const c = $('#wj-canvas', s.el), g = c.getContext('2d');
      g.lineCap = g.lineJoin = 'round';

      const fit = () => {
        const room = $('#wj-paper', s.el).clientWidth, tall = innerHeight * (innerWidth >= 900 && innerHeight <= 850 ? 0.62 : 0.52);
        const k = Math.min(room / d.w, tall / d.h);
        c.style.width = Math.floor(d.w * k) + 'px'; c.style.height = Math.floor(d.h * k) + 'px';
      };
      fit(); window.addEventListener('resize', fit); s.onLeave(() => window.removeEventListener('resize', fit));

      const line = (st, from) => {
        const p = st.p;
        if (p.length === 1) { g.fillStyle = st.c; g.beginPath(); g.arc(p[0][0], p[0][1], st.w / 2, 0, 7); g.fill(); return; }   // a tap makes a dot
        g.strokeStyle = st.c; g.lineWidth = st.w; g.beginPath();
        g.moveTo(p[from][0], p[from][1]);
        for (let i = from; i < p.length; i++) g.lineTo(p[i][0], p[i][1]);
        g.stroke();
      };
      const redraw = () => { g.fillStyle = '#fff'; g.fillRect(0, 0, d.w, d.h); d.strokes.forEach((st) => line(st, 0)); };
      const inked = () => d.strokes.some((st) => st.c !== '#ffffff');
      const marks = () => {
        $$('[data-c]', s.el).forEach((b) => b.setAttribute('aria-pressed', String(!rubber && b.dataset.c === colour)));
        $$('[data-w]', s.el).forEach((b) => b.setAttribute('aria-pressed', String(!rubber && +b.dataset.w === width)));
        $('#wj-rub', s.el).setAttribute('aria-pressed', String(rubber));
        $('#wj-keep', s.el).classList.toggle('locked', !inked());
      };
      redraw(); marks();

      // One line per finger, so two children can draw together.
      const live = new Map();
      const at = (e) => { const r = c.getBoundingClientRect(), b = c.clientLeft; return [(e.clientX - r.left - b) * d.w / c.clientWidth, (e.clientY - r.top - b) * d.h / c.clientHeight]; };
      c.onpointerdown = (e) => {
        if (e.button > 0) return;
        e.preventDefault();
        try { c.setPointerCapture(e.pointerId); } catch (er) {}
        const st = { c: rubber ? '#ffffff' : colour, w: rubber ? 60 : width, p: [at(e)] };
        d.strokes.push(st); live.set(e.pointerId, st); line(st, 0); marks();
      };
      c.onpointermove = (e) => {
        const st = live.get(e.pointerId); if (!st) return;
        const n = st.p.length - 1;
        const more = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
        (more.length ? more : [e]).forEach((x) => st.p.push(at(x)));
        line(st, n);
      };
      c.onpointerup = c.onpointercancel = (e) => live.delete(e.pointerId);

      $$('[data-c]', s.el).forEach((b) => b.onclick = () => { colour = b.dataset.c; rubber = false; sfx('tap'); marks(); say(b.getAttribute('aria-label')); });
      $$('[data-w]', s.el).forEach((b) => b.onclick = () => { width = +b.dataset.w; rubber = false; sfx('tap'); marks(); say(b.getAttribute('aria-label')); });
      $('#wj-rub', s.el).onclick = () => { rubber = true; sfx('tap'); marks(); say('Eraser'); };
      $('#wj-undo', s.el).onclick = () => { if (live.size) return; d.strokes.pop(); sfx('pop'); redraw(); marks(); };
      $('#wj-back', s.el).onclick = () => { sfx('tap'); choose(); };
      $('#wj-keep', s.el).onclick = () => {
        if (!inked()) { sfx('tap'); say('Draw what you saw first!'); return; }
        store('draw', c);
      };
      WL.autoSay($('#wj-h', s.el));
    }

    // -------------------------------------------------- save
    let saving = false;
    async function store(kind, canvas) {
      if (saving) return;
      saving = true; sfx('pop');
      try {
        const page = await add({
          exp: o.exp, title: o.title, emoji: o.emoji, kind, t: Date.now(), age: WL.age(),
          guess: o.guess || null, saw: o.saw || null,
          img: await toBlob(canvas, kind === 'draw' ? 'image/png' : 'image/jpeg', 0.85),
          thumb: await toBlob(scaled(canvas, canvas.width, canvas.height, 400), 'image/jpeg', 0.8)
        });
        if (kind === 'draw') delete drafts[o.exp];
        if (!s.el.isConnected) return;
        sfx('sparkle');
        pageView(s, page, true);
      } catch (e) {
        const m = $('#wj-msg', s.el);
        if (m) { m.hidden = false; delete m.dataset.wrapped; m.textContent = 'I could not save it. Ask a grown-up to check if this device is full.'; say(m); }
      } finally { saving = false; }
    }
  }

  // ---------------------------------------------------------------- one page
  function pageView(s, p, fresh) {
    s.show(`<h2 data-say id="wj-h">${esc(p.emoji)} ${esc(p.title)}</h2>
      <div class="wj-stage"><img class="wj-frame" alt="${p.kind === 'draw' ? 'Your drawing' : 'Your photo'}" id="wj-img"></div>
      <p class="wj-date" data-say="${esc(day(p.t))}">${WL.ageIcon(p.age)} ${esc(day(p.t))}</p>
      ${p.guess || p.saw ? `<div class="wj-notes">
        ${p.guess ? `<p data-say class="wj-n">🤔 I guessed: ${esc(p.guess[1])}.</p>` : ''}
        ${p.saw ? `<p data-say class="wj-n">👀 I saw: ${esc(p.saw[1])}.</p>` : ''}</div>` : ''}
      ${fresh ? '<p class="wj-msg" data-say id="wj-new">It is in your journal! Show it to someone and tell them what happened.</p>' : ''}
      <div class="wj-row">
        <button class="btn round white" id="wj-hear" aria-label="Hear this page"><span class="emo">🔊</span></button>
        ${fresh ? '' : '<button class="btn white wj-small" id="wj-grown"><span class="emo">🧑‍🔬</span> Grown-ups</button>'}
        <button class="btn big lab" id="wj-all"><span class="emo">📓</span> My journal</button>
      </div>`);
    $('#wj-img', s.el).src = s.url(p.img);      // after show(), which frees the last screen's pictures
    const words = () => [$('#wj-h', s.el), ...$$('.wj-n', s.el)];
    $('#wj-hear', s.el).onclick = () => { sfx('tap'); say(words()); };
    $('#wj-all', s.el).onclick = () => { sfx('tap'); gallery(s); };
    const gr = $('#wj-grown', s.el);
    if (gr) gr.onclick = async () => { sfx('tap'); WL.stop(); if (await WL.gate('To save or delete this page, type the answer:')) grownPage(s, p); };
    WL.autoSay(fresh ? $('#wj-new', s.el) : words());
  }

  // Behind the gate: keep a copy, or delete.
  function grownPage(s, p) {
    const o = WL.overlay(`<div class="grown" style="text-align:center">
        <h2 class="display" style="font-size:28px;margin:0 60px 8px;min-height:56px">${esc(p.emoji)} ${esc(p.title)}</h2>
        <p style="margin:0 0 14px">Journal pages are kept only in this browser, on this device. Save a copy of any you want to keep for good.</p>
        <div class="wj-row"><button class="btn lab" id="wj-save"><span class="emo">💾</span> Save a copy</button>
          <button class="btn white" id="wj-del"><span class="emo">🗑️</span> Delete this page</button></div>
        <p style="margin:14px 0 0;font-size:14px;color:#475569">A copy goes to this device's downloads. If your device backs up downloads to the cloud, the copy will go there too.</p>
      </div>`);
    $('#wj-save', o.el).onclick = () => {
      const a = document.createElement('a'), u = URL.createObjectURL(p.img), t = new Date(p.t);
      const ymd = [t.getFullYear(), String(t.getMonth() + 1).padStart(2, '0'), String(t.getDate()).padStart(2, '0')].join('-');
      a.href = u; a.download = `${ymd} ${p.title.replace(/[^\w ]/g, '')} ${p.id}.${p.kind === 'draw' ? 'png' : 'jpg'}`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 30000);
      WL.toast('💾 Saved a copy');
    };
    let armed = false;
    $('#wj-del', o.el).onclick = async (e) => {
      if (!armed) { armed = true; e.currentTarget.textContent = 'Tap again to delete it'; return; }
      try { await remove(p.id); } catch (er) { WL.toast('That did not work. Try again.'); return; }
      o.close(); gallery(s);
    };
  }

  // ---------------------------------------------------------------- the whole journal
  async function gallery(s) {
    const here = s.show('<h2 data-say id="wj-h">📓 My Science Journal</h2><div id="wj-list"></div>');
    let pages = null;
    try { pages = await mine(); } catch (e) {}
    if (!here()) return;
    const box = $('#wj-list', s.el);
    if (!pages || !pages.length) {
      box.innerHTML = `${WL.sparky(pages ? 'Your journal is empty. Do a Home Lab experiment, then take a photo or draw what happened!' : 'I cannot open the journal here. Ask a grown-up to help.', 'wj-empty')}
        ${pages && !/\/home-lab\//.test(location.pathname) ? '<div class="wj-row"><a class="btn big lab" href="./home-lab/index.html"><span class="emo">🧪</span> Home Lab</a></div>' : ''}`;
      WL.autoSay([$('#wj-h', s.el), $('#wj-empty', s.el)]);
      return;
    }
    box.innerHTML = `<div class="wj-grid">${pages.map((p, i) => `
      <button class="wj-card" data-i="${i}" aria-label="${esc(p.title)}, ${esc(day(p.t))}"><img alt="" src="${s.url(p.thumb)}">${esc(p.emoji)} ${esc(p.title)}<small>${WL.ageIcon(p.age)} ${esc(day(p.t))}</small></button>`).join('')}</div>`;
    $$('.wj-card', box).forEach((b) => b.onclick = () => { sfx('pop'); pageView(s, pages[+b.dataset.i]); });
    WL.autoSay($('#wj-h', s.el));
  }
  function open(onClose) { gallery(sheet(onClose)); }

  window.WLJournal = { record, open, list, mine, count, clear, day };
})();
