/* ===== Cursor light effect ===== */
/* Glow appears only while the mouse moves and fades out when it stops. No trail line. */
(() => {
  const canvas = document.getElementById('cursor-light');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(hover: none), (pointer: coarse)').matches;
  if (!canvas || reduce || touch) { canvas && canvas.remove(); return; }

  const ctx = canvas.getContext('2d');
  /* ---- CHANGE THESE to recolour the cursor light (R, G, B) ---- */
  const GLOW  = '139,92,246';   // soft violet bloom
  const GLOW2 = '56,189,248';   // cyan accent in the centre
  const RADIUS = 260;
  const IDLE_MS = 90;           // how long after the last move before fading starts

  let w, h, dpr, raf = null, lastMove = 0, strength = 0;
  const target = { x: -999, y: -999 };
  const pos = { x: -999, y: -999 };

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  addEventListener('mousemove', e => {
    target.x = e.clientX; target.y = e.clientY;
    if (pos.x < 0) { pos.x = target.x; pos.y = target.y; }
    lastMove = performance.now();
    if (!raf) raf = requestAnimationFrame(draw);
  }, { passive: true });
  document.addEventListener('mouseleave', () => { lastMove = 0; });
  addEventListener('resize', resize);
  resize();

  function draw(now) {
    ctx.clearRect(0, 0, w, h);
    const moving = now - lastMove < IDLE_MS;

    // fade in quickly while moving, fade out smoothly when still
    strength += ((moving ? 1 : 0) - strength) * (moving ? 0.18 : 0.08);
    pos.x += (target.x - pos.x) * 0.14;
    pos.y += (target.y - pos.y) * 0.14;

    if (strength > 0.01) {
      const g = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, RADIUS);
      g.addColorStop(0, `rgba(${GLOW2},${0.16 * strength})`);
      g.addColorStop(0.35, `rgba(${GLOW},${0.09 * strength})`);
      g.addColorStop(1, `rgba(${GLOW},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(pos.x - RADIUS, pos.y - RADIUS, RADIUS * 2, RADIUS * 2);
      raf = requestAnimationFrame(draw);
    } else {
      strength = 0;
      raf = null;
    }
  }
})();

/* ===== Hero code typing animation ===== */
/* Hero code editor: character-by-character typing, looping across tabs. */
(() => {
  const SNIPPETS = {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Hiral Patel | Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="nav">
    <a href="#work">Work</a>
  </header>
  <h1>I build thoughtful
    digital experiences.</h1>
</body>
</html>`,
    css: `:root {
  --bg: #0A0A0A;
  --text: #FFFFFF;
}

.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
}

h1 { font-size: clamp(2.5rem, 5vw, 4.5rem); }
.btn:hover { transform: translateY(-2px); }`,
    js: `const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const id = link.getAttribute('href');
    document.querySelector(id)
      .scrollIntoView({ behavior: 'smooth' });
  });
});

// Built with care.`
  };

  const code = document.getElementById('code');
  const gutter = document.getElementById('gutter');
  const tabs = [...document.querySelectorAll('.tab')];
  if (!code) return;
  const order = ['html', 'css', 'js'];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let run = 0;

  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const span = (c, s) => `<span class="t-${c}">${s}</span>`;

  const rules = {
    html: [/(&lt;\/?[\w!]+)|("[^"]*"?)|([\w-]+)(?==)|(&gt;)/g,
      (m, tag, str, attr, close) => tag ? span('tag', tag) : str ? span('str', str) : attr ? span('attr', attr) : span('tag', close)],
    css: [/(\/\*.*?\*\/)|(--[\w-]+|[\w-]+)(?=\s*:)|(#[0-9A-Fa-f]{3,8}|\b\d[\w.%]*)|([.:][\w-]+|\b[a-z]+\d?)(?=\s*(?:\{|,|:hover))/g,
      (m, com, prop, num, sel) => com ? span('com', com) : prop ? span('attr', prop) : num ? span('num', num) : span('tag', sel)],
    js: [/(\/\/.*)|('[^']*'?)|\b(const|let|function|return)\b|(\w+)(?=\()|(\.\w+)/g,
      (m, com, str, kw, fn, prop) => com ? span('com', com) : str ? span('str', str) : kw ? span('kw', kw) : fn ? span('fn', fn) : span('fn', prop)]
  };

  const highlight = (text, lang) => esc(text).replace(rules[lang][0], rules[lang][1]);

  function render(text, lang, caret = true) {
    code.innerHTML = highlight(text, lang) + (caret ? '<span class="caret"></span>' : '');
    const n = text.split('\n').length;
    gutter.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n');
  }

  async function play(lang) {
    const id = ++run;
    const text = SNIPPETS[lang];
    if (reduce) { render(text, lang, false); return; }
    for (let i = 1; i <= text.length; i++) {
      if (id !== run) return;
      render(text.slice(0, i), lang);
      const ch = text[i - 1];
      await sleep(ch === '\n' ? 170 : 24 + Math.random() * 38);
    }
    await sleep(2600);
    if (id !== run) return;
    setTab(order[(order.indexOf(lang) + 1) % order.length]);
  }

  function setTab(lang) {
    tabs.forEach(t => {
      const on = t.dataset.lang === lang;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on);
    });
    play(lang);
  }

  tabs.forEach(t => t.addEventListener('click', () => setTab(t.dataset.lang)));
  setTab('html');
})();

/* Navigation, active-section highlight and scroll reveals. */
(() => {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-links');

  const setMenu = open => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 767) setMenu(false); });

  // Active nav link
  const links = [...document.querySelectorAll('.nav-links a[data-section]')];
  const sections = links.map(l => document.getElementById(l.dataset.section)).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) links.forEach(l => l.classList.toggle('is-active', l.dataset.section === en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));
  const homeEl = document.getElementById('home');
  if (homeEl) new IntersectionObserver(([e]) => { if (e.isIntersecting) links.forEach(l => l.classList.remove('is-active')); }, { rootMargin: '-45% 0px -50% 0px' }).observe(homeEl);

  // Staggered reveals
  document.querySelectorAll('[data-stagger]').forEach(p => [...p.children].forEach((c, i) => {
    c.classList.add('reveal'); c.style.transitionDelay = i * 90 + 'ms';
  }));

  // Scroll reveal
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-visible'); obs.unobserve(en.target); setTimeout(() => { en.target.style.transitionDelay = ''; }, 1200); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();