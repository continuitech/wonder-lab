/* Science Heroes interactive scenes. One function per hero id.
   Signature: HERO_SCENES[id](stage, api) -> { run: () => Promise, tap: bool }
     stage: an empty <div>; the scene draws an SVG (viewBox 0 0 400 260) into it.
     api:   { sfx, say, wait, age }
     run(): plays the experiment. Resolves when the child has seen the result.
     tap:   true if the child plays it by tapping inside the scene (no big button).
     objects: for the other scenes, a selector for what starts it: a tap there does
            the same as the big button (WL.sceneTap in index.html).
   "Play again" rebuilds the scene by calling the function again. */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const FB = 'transform-box:fill-box;transform-origin:center';

  function draw(stage, inner) {
    stage.innerHTML = `<svg class="scene-svg" viewBox="0 0 400 260" role="img">${inner}</svg>`;
    return stage.firstElementChild;
  }
  const $ = (root, s) => root.querySelector(s);
  const A = (el, frames, o) => el.animate(frames, Object.assign({ duration: 800, fill: 'forwards', easing: 'ease-in-out' }, o)).finished;
  function line(el, dur) {
    const L = el.getTotalLength();
    el.style.strokeDasharray = L; el.style.strokeDashoffset = L;
    return A(el, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: dur || 700, easing: 'linear' });
  }
  function add(svg, tag, attrs, text) {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, v));
    if (text != null) el.textContent = text;
    svg.appendChild(el);
    return el;
  }
  // Big word that pops up, like "EUREKA!"
  function shout(svg, text, x, y, color) {
    const t = add(svg, 'text', { x, y, 'text-anchor': 'middle', 'font-size': 40, 'font-family': 'Fredoka, sans-serif', 'font-weight': 700, fill: color || '#facc15', stroke: '#0f172a', 'stroke-width': 3, 'paint-order': 'stroke', style: FB }, text);
    return A(t, [{ transform: 'scale(0.2)', opacity: 0 }, { transform: 'scale(1.25)', opacity: 1, offset: 0.6 }, { transform: 'scale(1)', opacity: 1 }], { duration: 700, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  }
  // Bouncing hand that shows where to tap
  function hand(svg, x, y) {
    const g = add(svg, 'g', { 'pointer-events': 'none' });
    const ring = add(g, 'circle', { cx: x, cy: y, r: 24, fill: 'none', stroke: '#facc15', 'stroke-width': 5, class: 'ring' });
    const h = add(g, 'text', { x: x + 6, y: y + 40, 'font-size': 34, 'text-anchor': 'middle', class: 'hand' }, '👆');
    void ring; void h;
    return () => g.remove();
  }
  function onTap(el, fn) { el.style.cursor = 'pointer'; el.addEventListener('pointerdown', (e) => { e.preventDefault(); fn(e); }); }
  // Deterministic "random" so scenes look the same each time
  function rng(seed) { let s = seed; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

  const S = {};

  // ------------------------------------------------------------ Archimedes
  S.archimedes = (stage, api) => {
    const svg = draw(stage, `
      <rect width="400" height="260" fill="#e0f2fe"/>
      <g fill="#f8fafc" stroke="#0f172a" stroke-width="3">
        <rect x="14" y="40" width="26" height="182"/><rect x="8" y="30" width="38" height="12"/>
        <rect x="360" y="40" width="26" height="182"/><rect x="354" y="30" width="38" height="12"/>
      </g>
      <rect y="220" width="400" height="40" fill="#e7d3a8"/>
      <ellipse id="pdL" cx="70" cy="232" rx="34" ry="7" fill="#38bdf8" opacity="0"/>
      <ellipse id="pdR" cx="330" cy="232" rx="34" ry="7" fill="#38bdf8" opacity="0"/>
      <path d="M90 138 H310 V190 Q310 216 284 216 H116 Q90 216 90 190 Z" fill="#fff"/>
      <g id="arch"><rect x="176" y="104" width="48" height="56" rx="16" fill="#fef3c7" stroke="#0f172a" stroke-width="3"/>
        <text x="200" y="108" font-size="54" text-anchor="middle">🧔</text></g>
      <clipPath id="tub"><path d="M93 138 H307 V190 Q307 213 284 213 H116 Q93 213 93 190 Z"/></clipPath>
      <g clip-path="url(#tub)">
        <rect id="water" x="90" y="166" width="220" height="100" fill="#38bdf8"/>
        <path id="wave" d="M100 172 q12 -6 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke="#e0f2fe" stroke-width="3" fill="none"/>
      </g>
      <path d="M90 138 H310 V190 Q310 216 284 216 H116 Q90 216 90 190 Z" fill="none" stroke="#0f172a" stroke-width="5"/>
      <rect id="spL" x="82" y="138" width="9" height="90" rx="4" fill="#38bdf8" style="transform-box:fill-box;transform-origin:top;transform:scaleY(0)"/>
      <rect id="spR" x="309" y="138" width="9" height="90" rx="4" fill="#38bdf8" style="transform-box:fill-box;transform-origin:top;transform:scaleY(0)"/>`);
    return {
      tap: false, objects: '#arch',
      run: async () => {
        api.sfx('whoosh');
        const climb = A($(svg, '#arch'), [{ transform: 'translateY(-30px)' }, { transform: 'translateY(46px)' }], { duration: 1300 });
        await api.wait(500);
        A($(svg, '#wave'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-30px)' }], { duration: 800 });
        await A($(svg, '#water'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-30px)' }], { duration: 800 });
        api.sfx('splash');
        A($(svg, '#spL'), [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 500 });
        A($(svg, '#spR'), [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 500 });
        A($(svg, '#pdL'), [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 400 });
        A($(svg, '#pdR'), [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 400 });
        await climb;
        api.sfx('boing');
        await shout(svg, 'EUREKA!', 200, 60);
        await api.wait(600);
      }
    };
  };

  // ------------------------------------------------------------ Ibn al-Haytham
  S.alhaytham = (stage, api) => {
    const svg = draw(stage, `
      <rect width="200" height="260" fill="#bae6fd"/>
      <circle cx="36" cy="34" r="18" fill="#facc15" stroke="#0f172a" stroke-width="3"/>
      <rect y="208" width="200" height="52" fill="#86efac"/>
      <rect x="52" y="138" width="16" height="70" fill="#92400e" stroke="#0f172a" stroke-width="3"/>
      <circle cx="60" cy="100" r="40" fill="#22c55e" stroke="#0f172a" stroke-width="3"/>
      <rect x="200" width="200" height="260" fill="#0f172a"/>
      <rect x="296" y="56" width="98" height="148" rx="6" fill="#1e293b" stroke="#475569" stroke-width="3"/>
      <rect x="194" width="16" height="125" fill="#78350f" stroke="#0f172a" stroke-width="2"/>
      <rect x="194" y="135" width="16" height="125" fill="#78350f" stroke="#0f172a" stroke-width="2"/>
      <rect id="shut" x="190" y="118" width="24" height="24" rx="4" fill="#451a03" stroke="#facc15" stroke-width="2"/>
      <path id="r1" d="M60 62 L300 176" stroke="#fde047" stroke-width="3" fill="none" opacity="0"/>
      <path id="r2" d="M60 205 L300 79" stroke="#fde047" stroke-width="3" fill="none" opacity="0"/>
      <g id="img" opacity="0">
        <rect x="337" y="79" width="14" height="40" fill="#b45309"/>
        <circle cx="344" cy="146" r="30" fill="#22c55e" opacity=".9"/>
        <circle cx="318" cy="186" r="9" fill="#facc15"/>
      </g>
      <text x="100" y="250" text-anchor="middle" font-size="15" font-family="Nunito, sans-serif" font-weight="800" fill="#14532d">Outside</text>
      <text x="300" y="250" text-anchor="middle" font-size="15" font-family="Nunito, sans-serif" font-weight="800" fill="#e2e8f0">Dark room</text>`);
    return {
      tap: false, objects: '#shut',
      run: async () => {
        api.sfx('whoosh');
        await A($(svg, '#shut'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-60px)', opacity: 0 }], { duration: 600 });
        $(svg, '#r1').setAttribute('opacity', '.85'); $(svg, '#r2').setAttribute('opacity', '.85');
        await Promise.all([line($(svg, '#r1'), 900), line($(svg, '#r2'), 900)]);
        api.sfx('sparkle');
        await A($(svg, '#img'), [{ opacity: 0 }, { opacity: 1 }], { duration: 1000 });
        await shout(svg, 'Upside down!', 200, 44);
        await api.wait(500);
      }
    };
  };

  // ------------------------------------------------------------ Galileo
  S.galileo = (stage, api) => {
    let floors = '';
    for (let y = 70; y < 225; y += 30) floors += `<line x1="120" y1="${y}" x2="180" y2="${y}" stroke="#0f172a" stroke-width="2"/>` + [128, 144, 160].map((x) => `<rect x="${x}" y="${y - 22}" width="10" height="16" rx="5" fill="#cbd5e1"/>`).join('');
    const svg = draw(stage, `
      <rect width="400" height="260" fill="#dbeafe"/>
      <ellipse cx="320" cy="236" rx="140" ry="40" fill="#bef264"/>
      <rect y="228" width="400" height="32" fill="#84cc16"/>
      <g transform="rotate(-4 150 228)">
        <rect x="120" y="40" width="60" height="188" fill="#f5f5f4" stroke="#0f172a" stroke-width="3"/>${floors}
        <rect x="112" y="32" width="76" height="10" fill="#e7e5e4" stroke="#0f172a" stroke-width="3"/>
        <g stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
          <path d="M174 20 L196 16" fill="none" stroke-width="8"/><path d="M174 20 L196 16" fill="none" stroke="#7c2d12" stroke-width="3.6"/>
          <circle cx="198" cy="15.6" r="3" fill="#fcd9b6"/>
          <path d="M162 32 Q161 20 168 17.5 H173 Q179 20 178 32 Z" fill="#7c2d12"/>
          <circle cx="170.5" cy="9.5" r="7.2" fill="#fcd9b6"/>
          <path d="M164.6 12.6 Q165.6 19 170.5 19.2 Q175.4 19 176.4 12.6 Q173.4 15.2 170.5 15.2 Q167.6 15.2 164.6 12.6 Z" fill="#78350f" stroke-width="1.6"/>
          <path d="M163.4 9 Q163.6 1.6 170.5 1.8 Q177.4 1.6 177.6 9 Q174.2 5.2 170.5 5.4 Q166.8 5.2 163.4 9 Z" fill="#78350f" stroke-width="1.6"/>
          <circle cx="168" cy="9.8" r="1" fill="#0f172a" stroke="none"/><circle cx="173" cy="9.8" r="1" fill="#0f172a" stroke="none"/>
        </g>
      </g>
      <circle id="b1" cx="215" cy="40" r="14" fill="#334155" stroke="#0f172a" stroke-width="3"/>
      <circle id="b2" cx="252" cy="45" r="9" fill="#fbbf24" stroke="#0f172a" stroke-width="3"/>
      <text x="215" y="20" text-anchor="middle" font-size="13" font-family="Nunito, sans-serif" font-weight="800">heavy</text>
      <text x="252" y="28" text-anchor="middle" font-size="13" font-family="Nunito, sans-serif" font-weight="800">light</text>
      <text id="cd" x="320" y="120" text-anchor="middle" font-size="64" font-family="Fredoka, sans-serif" font-weight="700" fill="#ef4444" stroke="#0f172a" stroke-width="3" paint-order="stroke" opacity="0" style="${FB}">3</text>
      <ellipse id="d1" cx="215" cy="228" rx="10" ry="4" fill="#a16207" opacity="0" style="${FB}"/>
      <ellipse id="d2" cx="252" cy="228" rx="8" ry="3" fill="#a16207" opacity="0" style="${FB}"/>`);
    return {
      tap: false, objects: '#b1, #b2',
      run: async () => {
        const cd = $(svg, '#cd');
        for (const n of [3, 2, 1]) {
          cd.textContent = n; api.sfx('tick'); api.say(String(n));
          await A(cd, [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 450 });
          await api.wait(350);
        }
        cd.setAttribute('opacity', '0'); cd.getAnimations().forEach((a) => a.cancel());
        api.sfx('whoosh');
        const fall = { duration: 1000, easing: 'cubic-bezier(.55,0,1,.55)' };
        await Promise.all([
          A($(svg, '#b1'), [{ transform: 'translateY(0)' }, { transform: 'translateY(174px)' }], fall),
          A($(svg, '#b2'), [{ transform: 'translateY(0)' }, { transform: 'translateY(174px)' }], fall)
        ]);
        api.sfx('boom');
        [$(svg, '#d1'), $(svg, '#d2')].forEach((d) => A(d, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(4)' }], { duration: 700 }));
        await shout(svg, 'TOGETHER!', 300, 110, '#22c55e');
        await api.wait(500);
      }
    };
  };

  // ------------------------------------------------------------ Robert Hooke
  S.hooke = (stage, api) => {
    let hairs = '';
    for (let i = 0; i < 12; i++) { const x = -40 + i * 9; hairs += `<line x1="${x}" y1="${-30 - Math.sin(i) * 6}" x2="${x + 5}" y2="${-46 - Math.sin(i) * 6}" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>`; }
    const svg = draw(stage, `
      <rect width="400" height="260" fill="#fef3c7"/>
      <rect y="214" width="400" height="46" fill="#b45309"/>
      <g id="scope" stroke="#0f172a" stroke-width="3">
        <ellipse cx="70" cy="214" rx="40" ry="8" fill="#334155"/>
        <rect x="64" y="120" width="12" height="92" fill="#475569"/>
        <rect x="50" y="70" width="22" height="80" rx="6" fill="#a16207" transform="rotate(-20 61 110)"/>
        <rect x="40" y="176" width="70" height="8" fill="#64748b"/>
      </g>
      <ellipse id="dish" cx="205" cy="212" rx="46" ry="12" fill="#4ade80" stroke="#0f172a" stroke-width="3"/>
      <circle cx="208" cy="207" r="2.6" fill="#0f172a"/>
      <circle cx="208" cy="207" r="16" fill="none" stroke="#facc15" stroke-width="4" class="ring"/>
      <clipPath id="lensclip"><circle r="104"/></clipPath>
      <g id="lens" style="transform:translate(208px,207px) scale(.02)">
        <circle r="110" fill="#fffbeb" stroke="#0f172a" stroke-width="10"/>
        <g clip-path="url(#lensclip)">
          <g id="flea">
            ${hairs}
            <ellipse cx="8" cy="6" rx="62" ry="42" fill="#92400e" stroke="#0f172a" stroke-width="4"/>
            <path d="M-20 -34 Q-14 6 -20 46 M8 -38 Q14 6 8 48 M36 -32 Q42 6 36 44" stroke="#78350f" stroke-width="4" fill="none"/>
            <circle cx="-58" cy="-4" r="22" fill="#a16207" stroke="#0f172a" stroke-width="4"/>
            <circle cx="-66" cy="-10" r="6" fill="#0f172a"/><circle cx="-68" cy="-12" r="2" fill="#fff"/>
            <path d="M-76 4 L-96 22" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
            <path d="M-62 -24 Q-80 -50 -98 -44" stroke="#0f172a" stroke-width="3" fill="none"/>
            <g stroke="#0f172a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path d="M-30 40 L-40 66 L-56 80"/><path d="M0 46 L-6 72 L-20 88"/>
              <path id="jump" d="M40 36 L76 40 L66 74 L92 92"/>
            </g>
          </g>
        </g>
      </g>`);
    return {
      tap: false, objects: '#scope, #dish',
      run: async () => {
        api.sfx('whoosh');
        await A($(svg, '#lens'), [{ transform: 'translate(208px,207px) scale(.02)' }, { transform: 'translate(260px,118px) scale(1)' }], { duration: 1500, easing: 'cubic-bezier(.2,.8,.2,1)' });
        api.sfx('sparkle');
        A($(svg, '#flea'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-3deg)' }, { transform: 'rotate(2deg)' }, { transform: 'rotate(0deg)' }], { duration: 900, iterations: 2 });
        await shout(svg, 'WOW!', 90, 60, '#f97316');
        await api.wait(500);
      }
    };
  };

  // ------------------------------------------------------------ Isaac Newton
  S.newton = (stage, api) => {
    const cols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#4f46e5', '#a855f7'];
    const beams = cols.map((c, i) => `<path class="rb" d="M212 132 L380 ${84 + i * 15}" stroke="${c}" stroke-width="5" fill="none" opacity="0"/>`).join('');
    const spots = cols.map((c, i) => `<rect class="sp" x="380" y="${78 + i * 15}" width="12" height="14" fill="${c}" opacity="0"/>`).join('');
    const svg = draw(stage, `
      <rect width="400" height="260" fill="#1e1b4b"/>
      <rect x="0" y="60" width="24" height="36" fill="#78350f"/><rect x="0" y="106" width="24" height="60" fill="#78350f"/>
      <g id="cover-tap"><rect y="66" width="70" height="70" fill="transparent"/><rect id="cover" x="0" y="92" width="24" height="18" fill="#451a03"/></g>
      <circle cx="-4" cy="100" r="14" fill="#facc15"/>
      <rect x="380" y="0" width="20" height="260" fill="#334155"/>${spots}
      <path id="beam" d="M24 101 L186 128" stroke="#fff" stroke-width="7" fill="none" opacity="0"/>
      ${beams}
      <polygon id="prism" points="200,86 238,162 162,162" fill="rgba(186,230,253,.3)" stroke="#e0f2fe" stroke-width="4"/>
      <rect y="200" width="380" height="60" fill="#312e81"/>
      <text x="200" y="185" text-anchor="middle" font-size="15" font-family="Nunito, sans-serif" font-weight="800" fill="#c7d2fe">prism</text>`);
    return {
      tap: false, objects: '#cover-tap',
      run: async () => {
        api.sfx('whoosh');
        await A($(svg, '#cover'), [{ transform: 'translateX(0)' }, { transform: 'translateX(-30px)' }], { duration: 500 });
        $(svg, '#beam').setAttribute('opacity', '1');
        await line($(svg, '#beam'), 700);
        A($(svg, '#prism'), [{ fill: 'rgba(186,230,253,.3)' }, { fill: 'rgba(255,255,255,.75)' }, { fill: 'rgba(186,230,253,.4)' }], { duration: 600 });
        api.sfx('sparkle');
        const rbs = Array.from(svg.querySelectorAll('.rb'));
        await Promise.all(rbs.map((b, i) => { b.setAttribute('opacity', '1'); return api.wait(i * 90).then(() => line(b, 700)); }));
        svg.querySelectorAll('.sp').forEach((s) => A(s, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 }));
        await shout(svg, 'RAINBOW!', 200, 50, '#f472b6');
        await api.wait(500);
      }
    };
  };

  // ------------------------------------------------------------ Montgolfier brothers
  S.montgolfier = (stage, api) => {
    const svg = draw(stage, `
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#e0f2fe"/></linearGradient></defs>
      <rect width="400" height="260" fill="url(#sky)"/>
      <g fill="#fff" opacity=".9"><ellipse cx="70" cy="50" rx="34" ry="12"/><ellipse cx="330" cy="36" rx="42" ry="13"/></g>
      <g fill="#f5f5f4" stroke="#0f172a" stroke-width="2">
        <rect x="6" y="176" width="130" height="44"/><polygon points="6,176 71,156 136,176"/>
        <rect x="20" y="190" width="10" height="16" fill="#93c5fd"/><rect x="50" y="190" width="10" height="16" fill="#93c5fd"/><rect x="80" y="190" width="10" height="16" fill="#93c5fd"/><rect x="110" y="190" width="10" height="16" fill="#93c5fd"/>
      </g>
      <rect y="220" width="400" height="40" fill="#86efac"/>
      <rect x="236" y="214" width="48" height="8" fill="#78350f"/>
      <text id="fire" x="260" y="216" font-size="22" text-anchor="middle" style="${FB}">🔥</text>
      <g id="bal">
        <circle cx="260" cy="108" r="54" fill="#1d4ed8" stroke="#0f172a" stroke-width="4"/>
        <path d="M212 132 Q260 150 308 132" stroke="#fbbf24" stroke-width="6" fill="none"/>
        <path d="M222 80 Q260 68 298 80" stroke="#fbbf24" stroke-width="5" fill="none"/>
        <circle cx="236" cy="104" r="5" fill="#fbbf24"/><circle cx="260" cy="100" r="5" fill="#fbbf24"/><circle cx="284" cy="104" r="5" fill="#fbbf24"/>
        <path d="M226 146 L294 146 L276 172 L244 172 Z" fill="#1e40af" stroke="#0f172a" stroke-width="4"/>
        <line x1="246" y1="172" x2="246" y2="186" stroke="#0f172a" stroke-width="2"/><line x1="274" y1="172" x2="274" y2="186" stroke="#0f172a" stroke-width="2"/>
        <text x="260" y="192" font-size="14" text-anchor="middle">🐑🦆🐓</text>
        <rect x="240" y="186" width="40" height="18" rx="3" fill="#a16207" stroke="#0f172a" stroke-width="3"/>
      </g>
      <rect id="fire-tap" x="222" y="186" width="76" height="72" fill="transparent"/>
      <g id="btn" style="cursor:pointer;transform-box:fill-box;transform-origin:center">
        <circle cx="70" cy="120" r="38" fill="#fb923c" stroke="#0f172a" stroke-width="5"/>
        <text x="70" y="136" font-size="42" text-anchor="middle">🔥</text>
      </g>
      <g id="dots" font-size="22">
        <text x="40" y="250" opacity=".25">🔥</text><text x="64" y="250" opacity=".25">🔥</text><text x="88" y="250" opacity=".25">🔥</text>
      </g>`);
    return {
      tap: true,
      run: () => new Promise((resolve) => {
        let n = 0, busy = false;
        const removeHand = hand(svg, 70, 120);
        const btn = $(svg, '#btn');
        const puff = async () => {
          if (busy || n >= 3) return;
          busy = true; n++; removeHand();
          api.sfx('whoosh');
          svg.querySelectorAll('#dots text')[n - 1].setAttribute('opacity', '1');
          A(btn, [{ transform: 'scale(1)' }, { transform: 'scale(.88)' }, { transform: 'scale(1)' }], { duration: 250 });
          A($(svg, '#fire'), [{ transform: 'scale(1)' }, { transform: 'scale(2.6)' }, { transform: 'scale(1.3)' }], { duration: 700 });
          await A($(svg, '#bal'), [{ transform: `translateY(${-(n - 1) * 14}px)` }, { transform: `translateY(${-n * 14}px)` }], { duration: 600 });
          busy = false;
          if (n === 3) {
            api.sfx('fanfare');
            await A($(svg, '#bal'), [
              { transform: 'translate(0,-42px)' }, { transform: 'translate(-30px,-120px)', offset: 0.4 },
              { transform: 'translate(10px,-150px)', offset: 0.65 }, { transform: 'translate(30px,-80px)' }
            ], { duration: 3200, easing: 'ease-in-out' });
            await shout(svg, 'Up and away!', 200, 230, '#facc15');
            await api.wait(400);
            resolve();
          }
        };
        onTap(btn, puff); onTap($(svg, '#fire-tap'), puff);
      })
    };
  };

  // ------------------------------------------------------------ Mary Anning
  S.anning = (stage, api) => {
    const r = rng(7);
    const COLS = 10, ROWS = 4, W = 32, H = 33, X0 = 40, Y0 = 78;
    const browns = ['#a8835a', '#b08d63', '#9c7a52', '#b9976b', '#8f6f4a'];
    let tiles = '';
    for (let row = 0; row < ROWS; row++) for (let c = 0; c < COLS; c++) {
      const i = row * COLS + c;
      tiles += `<rect class="tile" data-i="${i}" x="${X0 + c * W - 1}" y="${Y0 + row * H - 1}" width="${W + 2}" height="${H + 2}" rx="6" fill="${browns[Math.floor(r() * browns.length)]}" stroke="#6b4f30" stroke-width="2" style="${FB}"/>`;
    }
    let ribs = '';
    for (let x = 176; x <= 270; x += 12) ribs += `<path d="M${x} ${128 + Math.sin(x / 20) * 3} Q${x + 8} ${150} ${x + 4} ${168}" stroke="#fef3c7" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const svg = draw(stage, `
      <rect width="400" height="260" fill="#d6b98c"/>
      <rect y="40" width="400" height="18" fill="#c9a877"/><rect y="215" width="400" height="10" fill="#c9a877"/>
      <rect y="230" width="400" height="30" fill="#fde68a"/>
      <path d="M300 250 Q330 240 360 250 T420 250 V260 H300 Z" fill="#38bdf8"/>
      <g id="skel" stroke="#78350f" stroke-width="2">
        <path d="M58 140 L120 127 Q152 118 164 138 Q152 158 120 153 Z" fill="#fef3c7" stroke-width="3"/>
        <circle cx="138" cy="138" r="12" fill="none" stroke="#fef3c7" stroke-width="5"/>
        <circle cx="138" cy="138" r="12" fill="none" stroke="#78350f" stroke-width="1.5"/>
        ${ribs}
        <path d="M162 136 Q220 118 282 130 Q322 138 346 126" stroke="#fef3c7" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M162 136 Q220 118 282 130 Q322 138 346 126" stroke="#78350f" stroke-width="10" fill="none" stroke-dasharray="3 7"/>
        <ellipse cx="190" cy="172" rx="24" ry="8" fill="#fef3c7" transform="rotate(28 190 172)"/>
        <ellipse cx="282" cy="162" rx="17" ry="6" fill="#fef3c7" transform="rotate(30 282 162)"/>
        <path d="M344 126 L372 96 L362 128 L374 160 Z" fill="#fef3c7"/>
      </g>
      ${tiles}`);
    return {
      tap: true,
      run: () => new Promise((resolve) => {
        const left = new Set(Array.from({ length: COLS * ROWS }, (_, i) => i));
        let removeHand = hand(svg, 200, 130);
        let done = false;
        const clear = (i) => {
          if (!left.has(i)) return;
          left.delete(i);
          const t = svg.querySelector(`.tile[data-i="${i}"]`);
          A(t, [{ opacity: 1, transform: 'scale(1) rotate(0)' }, { opacity: 0, transform: `scale(.3) rotate(${(i % 2 ? 1 : -1) * 40}deg)` }], { duration: 450 }).then(() => t.remove());
        };
        svg.querySelectorAll('.tile').forEach((t) => onTap(t, async () => {
          if (done) return;
          if (removeHand) { removeHand(); removeHand = null; }
          const i = +t.dataset.i, c = i % COLS, row = Math.floor(i / COLS);
          api.sfx('tick'); api.sfx('pop');
          for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
            const rr = row + dr, cc = c + dc;
            if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS) clear(rr * COLS + cc);
          }
          if (left.size <= 8) {
            done = true;
            Array.from(left).forEach((k, n) => setTimeout(() => clear(k), n * 80));
            await api.wait(800);
            api.sfx('sparkle');
            A($(svg, '#skel'), [{ filter: 'drop-shadow(0 0 0 #fde047)' }, { filter: 'drop-shadow(0 0 12px #fde047)' }], { duration: 800 });
            await shout(svg, 'A sea dragon!', 200, 40, '#facc15');
            await api.wait(500);
            resolve();
          }
        }));
      })
    };
  };

  // ------------------------------------------------------------ Wright brothers
  S.wright = (stage, api) => {
    const svg = draw(stage, `
      <rect width="400" height="260" fill="#bae6fd"/>
      <g fill="#fff" opacity=".9"><ellipse cx="90" cy="46" rx="36" ry="12"/><ellipse cx="300" cy="70" rx="44" ry="13"/></g>
      <rect y="178" width="400" height="18" fill="#38bdf8"/>
      <path d="M0 200 Q80 186 160 200 T320 198 T400 200 V260 H0 Z" fill="#fde68a"/>
      <line x1="30" y1="206" x2="160" y2="206" stroke="#78350f" stroke-width="4"/>
      <g id="wil"><text x="-100" y="216" font-size="20" text-anchor="middle" transform="scale(-1 1)">🏃</text></g>
      <g id="pl">
        <rect x="40" y="176" width="92" height="5" rx="2" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <rect x="40" y="192" width="92" height="5" rx="2" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <g stroke="#0f172a" stroke-width="2"><line x1="50" y1="181" x2="50" y2="192"/><line x1="72" y1="181" x2="72" y2="192"/><line x1="96" y1="181" x2="96" y2="192"/><line x1="120" y1="181" x2="120" y2="192"/>
          <line x1="132" y1="186" x2="150" y2="186"/><line x1="28" y1="186" x2="40" y2="186"/></g>
        <rect x="146" y="182" width="22" height="4" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <rect x="20" y="176" width="6" height="20" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <ellipse cx="84" cy="189" rx="12" ry="4" fill="#78350f"/>
        <ellipse class="prop" cx="36" cy="181" rx="2.5" ry="9" fill="#78350f" style="${FB}"/>
        <ellipse class="prop" cx="36" cy="193" rx="2.5" ry="9" fill="#78350f" style="${FB}"/>
      </g>
      <text id="ct" x="200" y="70" text-anchor="middle" font-size="60" font-family="Fredoka, sans-serif" font-weight="700" fill="#0f172a" stroke="#fff" stroke-width="4" paint-order="stroke"></text>`);
    return {
      tap: false, objects: '#pl',
      run: async () => {
        const props = Array.from(svg.querySelectorAll('.prop'));
        const spins = props.map((p) => p.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(.15)' }], { duration: 90, iterations: Infinity, direction: 'alternate' }));
        const engine = setInterval(() => api.sfx('tick'), 110);
        const ct = $(svg, '#ct');
        A($(svg, '#wil'), [{ transform: 'translateX(0)' }, { transform: 'translateX(70px)' }], { duration: 2600, easing: 'linear' });
        const flight = A($(svg, '#pl'), [
          { transform: 'translate(0,0)' }, { transform: 'translate(30px,0)', offset: 0.1 },
          { transform: 'translate(70px,-36px)', offset: 0.28 }, { transform: 'translate(120px,-26px)', offset: 0.48 },
          { transform: 'translate(170px,-42px)', offset: 0.68 }, { transform: 'translate(220px,-22px)', offset: 0.88 },
          { transform: 'translate(240px,0)' }
        ], { duration: 12000, easing: 'linear' });
        for (let s = 1; s <= 12; s++) {
          await api.wait(1000);
          ct.textContent = s; api.say(String(s));
          A(ct, [{ transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 300 });
          ct.style.transformBox = 'fill-box'; ct.style.transformOrigin = 'center';
        }
        await flight;
        clearInterval(engine); spins.forEach((s) => s.cancel());
        api.sfx('boing');
        await shout(svg, '12 seconds!', 200, 130, '#facc15');
        await api.wait(500);
      }
    };
  };

  // ------------------------------------------------------------ Alexander Fleming
  S.fleming = (stage, api) => {
    const r = rng(3);
    const MX = 250, MY = 105;
    const germs = [];
    while (germs.length < 20) {
      const a = r() * Math.PI * 2, d = 20 + r() * 78;
      const x = 200 + Math.cos(a) * d, y = 132 + Math.sin(a) * d;
      if (Math.hypot(x - MX, y - MY) < 34) continue;
      if (germs.some((g) => Math.hypot(g.x - x, g.y - y) < 24)) continue;
      germs.push({ x, y });
    }
    const gsvg = germs.map((g, i) => `<g class="germ" data-i="${i}" style="${FB}">
      <circle cx="${g.x}" cy="${g.y}" r="10" fill="#a3e635" stroke="#3f6212" stroke-width="3"/>
      <circle cx="${g.x - 3}" cy="${g.y - 2}" r="2" fill="#0f172a"/><circle cx="${g.x + 3}" cy="${g.y - 2}" r="2" fill="#0f172a"/></g>`).join('');
    const svg = draw(stage, `
      <rect width="400" height="260" fill="#e2e8f0"/>
      <rect y="236" width="400" height="24" fill="#94a3b8"/>
      <circle cx="200" cy="132" r="114" fill="#fef9c3" stroke="#94a3b8" stroke-width="6"/>
      <circle cx="200" cy="132" r="106" fill="none" stroke="#cbd5e1" stroke-width="2"/>
      <circle id="halo" cx="${MX}" cy="${MY}" r="84" fill="#fff" opacity="0" style="${FB}"/>
      ${gsvg}
      <g id="mould" style="${FB}">
        <circle cx="${MX}" cy="${MY}" r="15" fill="#14b8a6"/><circle cx="${MX - 9}" cy="${MY - 6}" r="9" fill="#5eead4"/>
        <circle cx="${MX + 9}" cy="${MY + 5}" r="10" fill="#2dd4bf"/><circle cx="${MX + 4}" cy="${MY - 10}" r="7" fill="#ccfbf1"/>
        <circle cx="${MX - 6}" cy="${MY + 9}" r="6" fill="#f0fdfa"/>
        <circle cx="${MX}" cy="${MY}" r="37" fill="transparent"/>
      </g>`);
    return {
      tap: true,
      run: () => new Promise((resolve) => {
        const removeHand = hand(svg, MX, MY);
        let used = false;
        onTap($(svg, '#mould'), async () => {
          if (used) return; used = true; removeHand();
          api.sfx('sparkle');
          A($(svg, '#mould'), [{ transform: 'scale(1)' }, { transform: 'scale(1.7)' }], { duration: 1200 });
          A($(svg, '#halo'), [{ opacity: 0, transform: 'scale(.2)' }, { opacity: 0.75, transform: 'scale(1)' }], { duration: 1600 });
          const near = Array.from(svg.querySelectorAll('.germ')).filter((g) => {
            const p = germs[+g.dataset.i]; return Math.hypot(p.x - MX, p.y - MY) < 84;
          });
          await api.wait(500);
          for (const g of near) {
            api.sfx('pop');
            A(g, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(0)', opacity: 0 }], { duration: 350 });
            await api.wait(160);
          }
          await shout(svg, 'Germs gone!', 200, 250, '#22c55e');
          await api.wait(500);
          resolve();
        });
      })
    };
  };

  // ------------------------------------------------------------ Jane Goodall
  S.goodall = (stage, api) => {
    const svg = draw(stage, `
      <rect width="400" height="260" fill="#d9f99d"/>
      <g fill="#4d7c0f"><circle cx="30" cy="60" r="50"/><circle cx="110" cy="40" r="44"/><circle cx="380" cy="50" r="54"/></g>
      <g fill="#65a30d"><circle cx="70" cy="80" r="36"/><circle cx="350" cy="90" r="34"/></g>
      <rect y="214" width="400" height="46" fill="#a16207"/>
      <path d="M262 216 L282 120 Q300 96 318 120 L342 216 Z" fill="#b45309" stroke="#0f172a" stroke-width="4"/>
      <ellipse cx="298" cy="170" rx="6" ry="8" fill="#451a03"/><ellipse cx="312" cy="138" rx="4" ry="6" fill="#451a03"/><ellipse cx="286" cy="196" rx="5" ry="7" fill="#451a03"/>
      <g id="chimp">
        <ellipse cx="150" cy="186" rx="40" ry="32" fill="#3f2a1d"/>
        <circle cx="160" cy="140" r="27" fill="#3f2a1d"/>
        <circle cx="134" cy="138" r="9" fill="#c4a27c" stroke="#3f2a1d" stroke-width="3"/>
        <ellipse cx="166" cy="148" rx="17" ry="16" fill="#d6b48c"/>
        <circle cx="160" cy="141" r="3.4" fill="#0f172a"/><circle cx="173" cy="141" r="3.4" fill="#0f172a"/>
        <path id="mouth" d="M160 155 Q167 160 174 155" stroke="#3f2a1d" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M176 178 L212 170" stroke="#3f2a1d" stroke-width="12" stroke-linecap="round"/>
      </g>
      <g id="stick">
        <line x1="208" y1="170" x2="278" y2="170" stroke="#65a30d" stroke-width="5" stroke-linecap="round"/>
        <g id="ter" opacity="0" fill="#7c2d12">
          <ellipse cx="270" cy="166" rx="4" ry="2.5"/><ellipse cx="262" cy="174" rx="4" ry="2.5"/><ellipse cx="276" cy="174" rx="4" ry="2.5"/><ellipse cx="254" cy="167" rx="4" ry="2.5"/>
        </g>
        <rect x="196" y="134" width="94" height="72" fill="transparent"/>
      </g>`);
    return {
      tap: true,
      run: () => new Promise((resolve) => {
        const removeHand = hand(svg, 244, 170);
        let used = false;
        onTap($(svg, '#stick'), async () => {
          if (used) return; used = true; removeHand();
          const st = $(svg, '#stick');
          api.sfx('whoosh');
          await A(st, [{ transform: 'translate(0,0)' }, { transform: 'translate(20px,0)' }], { duration: 600 });
          api.sfx('tick'); await api.wait(300); api.sfx('tick'); await api.wait(300);
          $(svg, '#ter').setAttribute('opacity', '1');
          await A(st, [{ transform: 'translate(20px,0)' }, { transform: 'translate(0,0)' }], { duration: 500 });
          await A(st, [{ transform: 'translate(0,0)' }, { transform: 'translate(-48px,-22px)' }], { duration: 700 });
          api.sfx('pop'); await api.wait(150); api.sfx('pop');
          $(svg, '#ter').setAttribute('opacity', '0');
          $(svg, '#mouth').setAttribute('d', 'M158 153 Q167 166 176 153');
          await shout(svg, 'Yum!', 110, 100, '#facc15');
          A(st, [{ transform: 'translate(-48px,-22px)' }, { transform: 'translate(0,0)' }], { duration: 600 });
          await api.wait(600);
          resolve();
        });
      })
    };
  };

  // ------------------------------------------------------------ Apollo 11
  S.apollo = (stage, api) => {
    const r = rng(11);
    let stars = '';
    for (let i = 0; i < 46; i++) stars += `<circle cx="${(r() * 400).toFixed(1)}" cy="${(r() * 170).toFixed(1)}" r="${(0.6 + r() * 1.4).toFixed(1)}" fill="#fff" opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`;
    const svg = draw(stage, `
      <rect width="400" height="260" fill="#020617"/>${stars}
      <circle cx="340" cy="48" r="22" fill="#3b82f6"/><path d="M326 40 Q334 30 344 38 Q350 48 340 52 Q330 54 326 40 Z" fill="#22c55e"/>
      <path d="M0 206 Q60 196 120 204 T260 202 T400 206 V260 H0 Z" fill="#94a3b8"/>
      <ellipse cx="300" cy="236" rx="36" ry="8" fill="#64748b"/><ellipse cx="60" cy="240" rx="22" ry="5" fill="#64748b"/>
      <g id="prints"></g>
      <g id="lm" style="transform:translateY(-200px)">
        <path id="flame" d="M112 200 Q120 232 128 200 Z" fill="#fb923c" opacity="0"/>
        <g stroke="#0f172a" stroke-width="3"><line x1="98" y1="190" x2="84" y2="212"/><line x1="142" y1="190" x2="156" y2="212"/>
          <line x1="78" y1="212" x2="90" y2="212"/><line x1="150" y1="212" x2="162" y2="212"/></g>
        <rect x="94" y="174" width="52" height="24" fill="#facc15" stroke="#0f172a" stroke-width="3"/>
        <path d="M100 174 L104 150 L136 150 L140 174 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/>
        <rect x="114" y="156" width="12" height="9" fill="#1e293b"/>
      </g>
      <g id="dust" opacity="0" fill="#cbd5e1"><ellipse cx="90" cy="210" rx="30" ry="6"/><ellipse cx="150" cy="210" rx="30" ry="6"/></g>
      <g id="astro" opacity="0" style="cursor:pointer"><rect x="-45" y="-80" width="90" height="92" fill="transparent"/>
        <g transform="translate(-25 -57) scale(.5)"><g stroke="#0f172a" stroke-linejoin="round" stroke-linecap="round"><rect x="24" y="48" width="52" height="36" rx="11" fill="#cbd5e1" stroke-width="3.5"/><path d="M35 80 H48 V106 H35 Z" fill="#f8fafc" stroke-width="3.5"/><path d="M52 80 H65 V106 H52 Z" fill="#f8fafc" stroke-width="3.5"/><path d="M31 116 V109 Q31 103 37 103 H47 Q49.5 103 49.5 106 V116 Z" fill="#64748b" stroke-width="3.5"/><path d="M69 116 V109 Q69 103 63 103 H53 Q50.5 103 50.5 106 V116 Z" fill="#64748b" stroke-width="3.5"/><path d="M34 60 Q24 67 21 81" fill="none" stroke="#0f172a" stroke-width="14"/><path d="M34 60 Q24 67 21 81" fill="none" stroke="#f8fafc" stroke-width="7.5"/><path d="M66 60 Q76 67 79 81" fill="none" stroke="#0f172a" stroke-width="14"/><path d="M66 60 Q76 67 79 81" fill="none" stroke="#f8fafc" stroke-width="7.5"/><circle cx="21" cy="83" r="6.6" fill="#fb923c" stroke="#0f172a" stroke-width="3.2"/><circle cx="79" cy="83" r="6.6" fill="#fb923c" stroke="#0f172a" stroke-width="3.2"/><rect x="30" y="52" width="40" height="35" rx="13" fill="#f8fafc" stroke-width="3.5"/><rect x="31.8" y="76" width="36.4" height="5" fill="#fb923c" stroke="none"/><rect x="39.5" y="58.5" width="21" height="13" rx="4" fill="#e0f2fe" stroke-width="2.6"/><circle cx="45.2" cy="65" r="2.5" fill="#ef4444" stroke="none"/><circle cx="54.8" cy="65" r="2.5" fill="#facc15" stroke="none"/><rect x="37" y="47" width="26" height="8.5" rx="4.2" fill="#94a3b8" stroke-width="3.2"/><circle cx="50" cy="27.5" r="24" fill="#f8fafc" stroke-width="3.8"/><circle cx="26" cy="28.5" r="3.8" fill="#fb923c" stroke-width="2.8"/><circle cx="74" cy="28.5" r="3.8" fill="#fb923c" stroke-width="2.8"/><path d="M32 27 Q32 15.5 50 15.5 Q68 15.5 68 27 V30.5 Q68 42 50 42 Q32 42 32 30.5 Z" fill="#1e3a8a" stroke-width="3.2"/><path d="M36 31 Q36 39 50 39 Q64 39 64 31" fill="none" stroke="#2563eb" stroke-width="3" opacity=".9"/><path d="M37.5 26 Q38.5 20 46 19.5" fill="none" stroke="#bfdbfe" stroke-width="3.3"/><circle cx="61" cy="22.5" r="1.9" fill="#bfdbfe" stroke="none"/></g></g></g>`);
    return {
      tap: true,
      run: async () => {
        const lm = $(svg, '#lm'), fl = $(svg, '#flame');
        fl.setAttribute('opacity', '1');
        const flick = fl.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(.5)' }], { duration: 120, iterations: Infinity, direction: 'alternate' });
        fl.style.transformBox = 'fill-box'; fl.style.transformOrigin = 'top';
        api.sfx('whoosh');
        await A(lm, [{ transform: 'translateY(-200px)' }, { transform: 'translateY(0)' }], { duration: 3200, easing: 'cubic-bezier(.25,.7,.35,1)' });
        flick.cancel(); fl.setAttribute('opacity', '0');
        api.sfx('boom');
        A($(svg, '#dust'), [{ opacity: 0.9, transform: 'scaleX(.4)' }, { opacity: 0, transform: 'scaleX(1.6)' }], { duration: 1200 });
        $(svg, '#dust').style.transformBox = 'fill-box'; $(svg, '#dust').style.transformOrigin = 'center';
        await shout(svg, 'Landed!', 250, 120, '#facc15');
        await api.wait(700);
        const landed = svg.lastElementChild;
        await A(landed, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 });
        landed.remove();
        // Walking part: the child taps the astronaut four times
        const astro = $(svg, '#astro');
        let x = 185; const y = 212;
        astro.style.transform = `translate(${x}px,${y}px)`;
        await A(astro, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
        let removeHand = hand(svg, x, y - 40);
        await new Promise((resolve) => {
          let steps = 0, busy = false;
          onTap(astro, async () => {
            if (busy || steps >= 4) return;
            busy = true; steps++;
            if (removeHand) { removeHand(); removeHand = null; }
            const prints = $(svg, '#prints');
            add(prints, 'ellipse', { cx: x - 5, cy: y + 2, rx: 5, ry: 2.5, fill: '#475569' });
            add(prints, 'ellipse', { cx: x + 5, cy: y + 6, rx: 5, ry: 2.5, fill: '#475569' });
            api.sfx('boing');
            await A(astro, [{ transform: `translate(${x}px,${y}px)` }, { transform: `translate(${x + 22}px,${y - 34}px)`, offset: 0.5 }, { transform: `translate(${x + 44}px,${y}px)` }], { duration: 800, easing: 'ease-in-out' });
            x += 44; busy = false;
            if (steps === 4) resolve();
          });
        });
        await shout(svg, 'Footprints!', 200, 120, '#e2e8f0');
        await api.wait(500);
      }
    };
  };

  // ------------------------------------------------------------ Benjamin Franklin
  S.franklin = (stage, api) => {
    let rain = '';
    for (let i = 0; i < 26; i++) { const x = (i * 37) % 400, y = (i * 53) % 200; rain += `<line class="rain" x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 14}" stroke="#93c5fd" stroke-width="2" opacity=".6"/>`; }
    const svg = draw(stage, `
      <rect id="sky" width="400" height="260" fill="#334155"/>
      <g id="clouds" fill="#1e293b"><ellipse cx="120" cy="34" rx="90" ry="30"/><ellipse cx="230" cy="26" rx="100" ry="30"/><ellipse cx="330" cy="38" rx="80" ry="26"/></g>
      ${rain}
      <rect y="214" width="400" height="46" fill="#3f6212"/>
      <rect x="150" y="140" width="110" height="74" fill="#fde68a" stroke="#0f172a" stroke-width="3"/>
      <polygon points="140,142 205,96 270,142" fill="#b91c1c" stroke="#0f172a" stroke-width="3"/>
      <rect x="192" y="172" width="22" height="42" fill="#78350f"/>
      <rect x="162" y="156" width="20" height="18" fill="#bae6fd" stroke="#0f172a" stroke-width="2"/><rect x="228" y="156" width="20" height="18" fill="#bae6fd" stroke="#0f172a" stroke-width="2"/>
      <rect x="202" y="60" width="6" height="40" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
      <path id="wire" d="M208 98 L272 140 L272 228 L272 244" stroke="#94a3b8" stroke-width="4" fill="none"/>
      <path id="glow" d="M205 62 L205 98 L272 140 L272 244" stroke="#fde047" stroke-width="7" fill="none" opacity="0"/>
      <ellipse id="ground" cx="272" cy="244" rx="26" ry="8" fill="#fde047" opacity="0" style="${FB}"/>
      <path id="bolt" d="M230 50 L212 22 L226 22 L204 0" stroke="#fef08a" stroke-width="6" fill="none" opacity="0"/>
      <path id="bolt2" d="M205 60 L222 40 L206 38 L226 6" stroke="#fef08a" stroke-width="6" fill="none" opacity="0"/>`);
    return {
      tap: false, objects: '#clouds',
      run: async () => {
        Array.from(svg.querySelectorAll('.rain')).forEach((r, i) => r.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-12px,40px)' }], { duration: 700, iterations: Infinity, delay: i * 30 }));
        await api.wait(400);
        $(svg, '#sky').animate([{ fill: '#334155' }, { fill: '#f8fafc' }, { fill: '#334155' }], { duration: 300 });
        $(svg, '#bolt2').setAttribute('opacity', '1');
        api.sfx('boom');
        await line($(svg, '#bolt2'), 200);
        const g = $(svg, '#glow'); g.setAttribute('opacity', '1');
        await line(g, 1100);
        api.sfx('sparkle');
        await A($(svg, '#ground'), [{ opacity: 1, transform: 'scale(.4)' }, { opacity: 0, transform: 'scale(2.4)' }], { duration: 800 });
        await A($(svg, '#bolt2'), [{ opacity: 1 }, { opacity: 0 }], { duration: 300 });
        await shout(svg, 'Safe!', 100, 130, '#22c55e');
        await api.wait(500);
      }
    };
  };

  // ------------------------------------------------------------ Louis Pasteur
  S.pasteur = (stage, api) => {
    let dust = '';
    for (let i = 0; i < 6; i++) dust += `<circle class="dA" cx="${118 + (i % 3) * 4}" cy="${6 + i * 6}" r="3" fill="#64748b" opacity="0"/>`;
    // Swan neck: up, over a hump, down into a U-bend, then up to the open end. Dust falls in
    // at the open end and settles in the bottom of the U, so it never reaches the soup.
    for (let i = 0; i < 6; i++) dust += `<circle class="dB" cx="${368 + (i % 3) * 4}" cy="${6 + i * 6}" r="3" fill="#64748b" opacity="0"/>`;
    const svg = draw(stage, `
      <rect width="400" height="260" fill="#f1f5f9"/>
      <rect y="214" width="400" height="46" fill="#b45309"/>
      <rect x="110" y="40" width="18" height="110" fill="#e0f2fe" stroke="#0f172a" stroke-width="3"/>
      <circle cx="119" cy="176" r="38" fill="#e0f2fe" stroke="#0f172a" stroke-width="3"/>
      <circle id="soupA" cx="119" cy="184" r="28" fill="#fde68a"/>
      <g id="germsA" opacity="0" fill="#65a30d"><circle cx="108" cy="182" r="5"/><circle cx="126" cy="190" r="6"/><circle cx="118" cy="174" r="4"/><circle cx="132" cy="176" r="4"/></g>
      <path d="M300 140 L300 70 Q300 38 322 40 Q342 42 342 80 L342 100 Q342 122 357 121 Q372 120 372 96 L372 52" stroke="#0f172a" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M300 140 L300 70 Q300 38 322 40 Q342 42 342 80 L342 100 Q342 122 357 121 Q372 120 372 96 L372 52" stroke="#e0f2fe" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="300" cy="176" r="38" fill="#e0f2fe" stroke="#0f172a" stroke-width="3"/>
      <circle cx="300" cy="184" r="28" fill="#fde68a"/>
      ${dust}
      <text x="119" y="252" text-anchor="middle" font-size="15" font-family="Nunito, sans-serif" font-weight="800" fill="#fff">straight neck</text>
      <text x="300" y="252" text-anchor="middle" font-size="15" font-family="Nunito, sans-serif" font-weight="800" fill="#fff">swan neck</text>
      <g id="cal"><rect x="174" y="56" width="66" height="68" rx="8" fill="#fff" stroke="#0f172a" stroke-width="3"/><path d="M175.5 74 V64 Q175.5 57.5 182 57.5 H232 Q238.5 57.5 238.5 64 V74 Z" fill="#ef4444"/>
        <g stroke="#0f172a" stroke-width="4" stroke-linecap="round"><line x1="192" y1="50" x2="192" y2="62"/><line x1="222" y1="50" x2="222" y2="62"/></g>
        <text id="calN" x="207" y="112" text-anchor="middle" font-size="32" font-family="Fredoka, sans-serif" font-weight="700" fill="#0f172a">☀️</text></g>
      <text id="day" x="210" y="30" text-anchor="middle" font-size="26" font-family="Fredoka, sans-serif" font-weight="700" fill="#0f172a"></text>`);
    return {
      tap: false, objects: '#cal',
      run: async () => {
        const day = $(svg, '#day');
        const dA = Array.from(svg.querySelectorAll('.dA')), dB = Array.from(svg.querySelectorAll('.dB'));
        for (let d = 1; d <= 3; d++) {
          day.textContent = 'Day ' + d; $(svg, '#calN').textContent = d; api.sfx('tick'); api.say('Day ' + d);
          dA.slice((d - 1) * 2, d * 2).forEach((c, i) => { c.setAttribute('opacity', '1'); A(c, [{ transform: 'translateY(0)' }, { transform: `translateY(${170 - i * 6}px)` }], { duration: 1100, easing: 'ease-in' }); });
          dB.slice((d - 1) * 2, d * 2).forEach((c, i) => {
            // Down the open end, then round into the bottom of the U-bend, and stop there.
            const k = (d - 1) * 2 + i;
            const cx = +c.getAttribute('cx'), cy = +c.getAttribute('cy');
            const tx = 350 + (k % 3) * 6, ty = 116 - Math.floor(k / 3) * 4;
            c.setAttribute('opacity', '1');
            A(c, [{ transform: 'translate(0,0)' }, { transform: `translate(${372 - cx}px,${100 - cy}px)`, offset: 0.6 }, { transform: `translate(${tx - cx}px,${ty - cy}px)` }], { duration: 1100, easing: 'ease-in', fill: 'forwards' });
          });
          A($(svg, '#soupA'), [{ fill: d === 1 ? '#fde68a' : d === 2 ? '#d9c76e' : '#a3a356' }, { fill: d === 1 ? '#d9c76e' : d === 2 ? '#a3a356' : '#6b7d3a' }], { duration: 1100 });
          await api.wait(1300);
        }
        A($(svg, '#germsA'), [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
        api.sfx('oops');
        await shout(svg, 'Yuck!', 119, 120, '#65a30d');
        api.sfx('sparkle');
        await shout(svg, 'Fresh!', 300, 220, '#facc15');
        await api.wait(500);
      }
    };
  };

  // ------------------------------------------------------------ Katherine Johnson
  S.johnson = (stage, api) => {
    const r = rng(5);
    let stars = '';
    for (let i = 0; i < 40; i++) stars += `<circle cx="${(r() * 400).toFixed(1)}" cy="${(r() * 260).toFixed(1)}" r="${(0.6 + r()).toFixed(1)}" fill="#fff" opacity=".7"/>`;
    const svg = draw(stage, `
      <rect width="400" height="260" fill="#0b1026"/>${stars}
      <circle cx="250" cy="136" r="62" fill="#2563eb"/>
      <path d="M216 108 Q236 92 256 104 Q266 128 246 136 Q226 140 216 108 Z M262 150 Q284 142 292 164 Q280 182 262 172 Z" fill="#22c55e"/>
      <circle cx="250" cy="136" r="96" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="4 6"/>
      <g id="board"><rect x="10" y="12" width="172" height="92" rx="8" fill="#14532d" stroke="#a16207" stroke-width="5"/>
        <text class="ln" x="20" y="38" font-size="14" font-family="Fredoka, sans-serif" fill="#fff" opacity="0">Speed: 28,000 km/h ✓</text>
        <text class="ln" x="20" y="62" font-size="14" font-family="Fredoka, sans-serif" fill="#fff" opacity="0">Orbits: 3 ✓</text>
        <text class="ln" x="20" y="86" font-size="14" font-family="Fredoka, sans-serif" fill="#fff" opacity="0">Splashdown ✓</text></g>
      <g id="orbit" style="transform-origin:250px 136px">
        <g id="ship" style="transform:translateY(56px)"><polygon points="250,26 242,44 258,44" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="244" y="44" width="12" height="10" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/></g>
      </g>
      <text id="cnt" x="250" y="146" text-anchor="middle" font-size="26" font-family="Fredoka, sans-serif" font-weight="700" fill="#fff"></text>`);
    return {
      tap: false, objects: '#ship',
      run: async () => {
        for (const ln of svg.querySelectorAll('.ln')) { api.sfx('tick'); await A(ln, [{ opacity: 0 }, { opacity: 1 }], { duration: 450 }); }
        api.sfx('whoosh');
        await A($(svg, '#ship'), [{ transform: 'translateY(56px)' }, { transform: 'translateY(0)' }], { duration: 1200, easing: 'ease-out' });
        const cnt = $(svg, '#cnt');
        for (let k = 1; k <= 3; k++) {
          cnt.textContent = k; api.say(String(k));
          await A($(svg, '#orbit'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 1700, easing: 'linear' });
        }
        cnt.textContent = '';
        api.sfx('splash');
        await A($(svg, '#ship'), [{ transform: 'translateY(0)' }, { transform: 'translateY(30px)' }], { duration: 700 });
        await shout(svg, 'Splashdown!', 250, 238, '#38bdf8');
        await api.wait(500);
      }
    };
  };

  // ------------------------------------------------------------ Wangari Maathai
  S.maathai = (stage, api) => {
    const spots = [[262, 150], [300, 128], [338, 152]];
    let rain = '';
    for (let i = 0; i < 30; i++) { const x = (i * 29) % 400, y = (i * 41) % 120; rain += `<line class="rain" x1="${x}" y1="${y}" x2="${x - 4}" y2="${y + 12}" stroke="#60a5fa" stroke-width="2" opacity="0"/>`; }
    const svg = draw(stage, `
      <rect width="400" height="260" fill="#bae6fd"/>
      <g id="clouds" opacity="0" fill="#64748b"><ellipse cx="100" cy="30" rx="80" ry="24"/><ellipse cx="300" cy="28" rx="90" ry="24"/></g>
      ${rain}
      <path id="hillA" d="M10 220 Q100 100 190 220 Z" fill="#a16207" stroke="#0f172a" stroke-width="3"/>
      <path d="M210 220 Q300 100 390 220 Z" fill="#a16207" stroke="#0f172a" stroke-width="3"/>
      <rect y="218" width="400" height="42" fill="#38bdf8"/>
      <path id="mud" d="M100 220 Q120 232 160 236 T240 240" stroke="#78350f" stroke-width="10" fill="none" opacity="0"/>
      ${spots.map((s, i) => `<g class="tree" data-i="${i}" opacity="0" style="${FB}"><rect x="${s[0] - 3}" y="${s[1] - 4}" width="6" height="16" fill="#78350f"/><circle cx="${s[0]}" cy="${s[1] - 12}" r="15" fill="#16a34a" stroke="#0f172a" stroke-width="2"/></g>`).join('')}
      ${spots.map((s) => `<circle class="spot" cx="${s[0]}" cy="${s[1]}" r="9" fill="none" stroke="#fef08a" stroke-width="3" stroke-dasharray="3 3"/>`).join('')}
      <path id="hit" d="M210 220 Q300 100 390 220 Z" fill="transparent"/>
      <text x="100" y="254" text-anchor="middle" font-size="15" font-family="Nunito, sans-serif" font-weight="800" fill="#0f172a">bare hill</text>
      <text x="300" y="254" text-anchor="middle" font-size="15" font-family="Nunito, sans-serif" font-weight="800" fill="#0f172a">tree hill</text>`);
    return {
      tap: true,
      run: () => new Promise((resolve) => {
        let n = 0, busy = false;
        let removeHand = hand(svg, 300, 150);
        onTap($(svg, '#hit'), async () => {
          if (busy || n >= 3) return;
          busy = true;
          if (removeHand) { removeHand(); removeHand = null; }
          const t = svg.querySelectorAll('.tree')[n]; const spot = svg.querySelector('.spot'); if (spot) spot.remove();
          api.sfx('pop');
          await A(t, [{ opacity: 1, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1.15)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 600 });
          n++; busy = false;
          if (n === 3) {
            await api.wait(400);
            api.sfx('whoosh');
            await A($(svg, '#clouds'), [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
            Array.from(svg.querySelectorAll('.rain')).forEach((r, i) => { r.setAttribute('opacity', '.8'); r.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-8px,100px)' }], { duration: 800, iterations: Infinity, delay: i * 25 }); });
            api.sfx('splash');
            await api.wait(800);
            $(svg, '#mud').setAttribute('opacity', '1');
            $(svg, '#hillA').style.transformBox = 'fill-box'; $(svg, '#hillA').style.transformOrigin = 'bottom';
            A($(svg, '#hillA'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.78)' }], { duration: 1600 });
            await line($(svg, '#mud'), 1400);
            await shout(svg, 'Trees hold the soil!', 200, 90, '#22c55e');
            await api.wait(500);
            resolve();
          }
        });
      })
    };
  };

  window.HERO_SCENES = S;
})();
