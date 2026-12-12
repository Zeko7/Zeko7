(() => {
  const nav = document.querySelector('[data-nav]');
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = document.querySelector('[data-burger]');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
  });

  // Reveal on scroll
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add('is-in'));

  // Count-up for numeric metrics
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count);
    if (isNaN(target) || reduce) return;
    el.textContent = '0';
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 1600);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
  });

  // Work filters
  const tabs = document.querySelectorAll('[data-filter]');
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    tabs.forEach((t) => t.setAttribute('aria-selected', t === tab));
    const f = tab.dataset.filter;
    document.querySelectorAll('.tile').forEach((tile) => { tile.hidden = f !== 'all' && tile.dataset.cat !== f; });
  }));

  // Contact form -> WhatsApp
  const form = document.querySelector('[data-wa-form]');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const lines = [
      form.dataset.intro,
      '',
      `👤 ${d.get('name')}`,
      `🏢 ${d.get('business')}`,
      d.getAll('services').length ? `🎯 ${d.getAll('services').join(' · ')}` : '',
      d.get('budget') ? `💰 ${d.get('budget')}` : '',
      d.get('message') ? `📝 ${d.get('message')}` : '',
    ].filter((l, i) => l !== '' || i === 1);
    window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });
})();
