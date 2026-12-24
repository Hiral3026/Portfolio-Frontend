/* ==========================================================
   ALL PROJECTS  —  to add a project, copy one block below,
   paste it at the end of the list and fill in your details.
   category: any of "Web Apps", "Websites", "E-commerce",
             "React", "Animation"  (use more than one if needed)
   live / github: leave as "" to hide that button.
   image: put the screenshot in this folder and write its name.
   ========================================================== */
const PROJECTS = [
  {
    name: 'LUNEA Cosmetics',
    description: 'An e-commerce front-end for a cosmetics brand.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    category: ['E-commerce', 'Websites'],
    live: 'https://lumea-cosmeticsl.vercel.app/',
    github: 'https://github.com/Hiral3026',
    image: 'assets/images/LUNEA.png'
  },
  {
    name: 'WeatherNow',
    description: 'A weather application displaying current weather and forecasts.',
    tags: ['HTML', 'CSS', 'JavaScript', 'API'],
    category: ['Web Apps'],
    live: 'https://weather-now-eta-khaki.vercel.app/',
    github: 'https://github.com/Hiral3026',
    image: 'assets/images/Weather-app.png'
  },
  {
    name: 'Parking Management System',
    description: 'A web application to manage parking operations.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    category: ['Web Apps'],
    live: 'https://parking-system-management.vercel.app/',
    github: 'https://github.com/Hiral3026',
    image: 'assets/images/parking.png'
  },
  {
    name: 'Hospital Website Redesign',
    description: 'A website redesign focused on usability, accessibility, and clean interface design.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    category: ['Websites'],
    live: 'https://hfawebsite-gamma.vercel.app/',
    github: 'https://github.com/Hiral3026',
    image: 'assets/images/Hospital-redesign.png'
  }
 ,{
     name: 'Wanderly',
     description: 'A modern travel website that inspires users to explore beautiful destinations, discover unique experiences, and plan their next adventure.',
     tags: ['React', 'Vite', 'JavaScript', 'CSS', 'Framer Motion'],
     category: ['React', 'Web Apps'],
     live: 'https://wanderly-ashen.vercel.app/',
     github: 'https://github.com/Hiral3026/wanderly.git',
     image: 'assets/images/Wanderly.png'
 },


{
    name: 'Birthday Cake Animation',
    description: 'An interactive birthday cake experience featuring animated visuals and creative interactions.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Animation'],
    category: ['Animation'],
    live: 'https://cake-animation-reveal.vercel.app/',
    github: 'https://github.com/Hiral3026/cake-animation',
    image: 'assets/images/cake-animation.png'
}

];

(() => {
  const FILTERS = ['All', 'Web Apps', 'Websites', 'E-commerce', 'React', 'Animation'];
  const grid = document.getElementById('projects');
  const bar = document.getElementById('filters');
  const empty = document.getElementById('empty');
  if (!grid || !bar) return;

  const ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  const GH = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>';

  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const card = (p, i) => `
    <article class="work-card reveal" style="transition-delay:${(i % 2) * 90}ms">
      <div class="work-media"><span>${esc(p.name)}</span>
        ${p.image ? `<img src="${esc(p.image)}" alt="Screenshot of the ${esc(p.name)} project" loading="lazy" onerror="this.remove()">` : ''}
      </div>
      <h2>${esc(p.name)}</h2>
      <p class="work-meta">${p.category.map(esc).join(' / ')}</p>
      <p class="work-desc">${esc(p.description)}</p>
      <ul class="pills">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="work-links">
        ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live Demo ${ARROW}</a>` : ''}
        ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">${GH} Code</a>` : ''}
      </div>
    </article>`;

  function show(filter) {
    const list = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category.includes(filter));
    grid.innerHTML = list.map(card).join('');
    empty.hidden = list.length > 0;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      grid.querySelectorAll('.reveal').forEach(el => {
        el.classList.add('is-visible');
        setTimeout(() => { el.style.transitionDelay = ''; }, 1200);
      });
    }));
  }

  bar.innerHTML = FILTERS.map((f, i) =>
    `<button class="chip${i === 0 ? ' is-active' : ''}" type="button" aria-pressed="${i === 0}">${f}</button>`).join('');
  bar.addEventListener('click', e => {
    const b = e.target.closest('.chip');
    if (!b) return;
    bar.querySelectorAll('.chip').forEach(c => { c.classList.toggle('is-active', c === b); c.setAttribute('aria-pressed', c === b); });
    show(b.textContent);
  });

  show('All');
})();

/* Safety net: make sure every fade-in element on this page becomes visible */
document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => {
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { el.classList.add('is-visible'); o.disconnect(); } }).observe(el);
});
