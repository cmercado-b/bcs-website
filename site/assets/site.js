(() => {
  // Industries dropdown: hover and click, Esc closes, short close delay against flicker.
  const dds = [...document.querySelectorAll('.menu .has-dd')];
  let t;
  dds.forEach(li => {
    const b = li.querySelector('button');
    let hoveredAt = 0;
    const open = () => { clearTimeout(t); li.classList.add('open'); b.setAttribute('aria-expanded', 'true'); };
    const close = () => { li.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); };
    li.addEventListener('mouseenter', () => { hoveredAt = Date.now(); open(); });
    li.addEventListener('mouseleave', () => { t = setTimeout(close, 150); });
    // A click straight after the hover opened it should not close it again.
    b.addEventListener('click', () => { if (li.classList.contains('open') && Date.now() - hoveredAt > 600) close(); else open(); });
    li.addEventListener('focusout', e => { if (!li.contains(e.relatedTarget)) close(); });
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    dds.forEach(li => { li.classList.remove('open'); li.querySelector('button').setAttribute('aria-expanded', 'false'); });
    setDrawer(false);
  });

  // Mobile drawer: fades, never slides (keeps the page 390px wide).
  const drawer = document.querySelector('.drawer');
  const setDrawer = on => {
    if (!drawer) return;
    drawer.classList.toggle('on', on);
    document.body.style.overflow = on ? 'hidden' : '';
    document.querySelectorAll('[data-drawer]').forEach(b => b.setAttribute('aria-expanded', String(on)));
  };
  document.querySelectorAll('[data-drawer]').forEach(b => b.addEventListener('click', () => setDrawer(!drawer.classList.contains('on'))));

  // Contact forms: no inbox is set yet (blueprint item 14), so nothing is sent.
  document.querySelectorAll('form[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    f.querySelector('.form-msg').classList.add('on');
  }));

  // Reveal on scroll. Class added from JS, so content stays visible without it.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('wow-js');
  const els = [...document.querySelectorAll('.rv')];
  document.querySelectorAll('[data-stagger]').forEach(g =>
    [...g.children].forEach((c, i) => { c.classList.add('rv'); c.style.setProperty('--d', Math.min(i * 0.08, 0.6) + 's'); els.push(c); }));
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.12 });
  setTimeout(() => els.forEach(el => io.observe(el)), 60);
  const sweep = () => els.forEach(el => { if (!el.classList.contains('in') && el.getBoundingClientRect().top < innerHeight * 0.95) el.classList.add('in'); });
  addEventListener('scroll', sweep, { passive: true });
  setTimeout(sweep, 120);
})();
