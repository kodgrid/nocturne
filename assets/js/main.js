/* Nocturne — small, dependency-free interactions */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const head = document.querySelector('.site-head');
  const onScroll = () => { if (head) head.classList.toggle('is-solid', window.scrollY > 40); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  } else { items.forEach((el) => el.classList.add('is-in')); }

  const peek = document.querySelector('.hover-peek');
  if (peek && window.matchMedia('(hover:hover) and (min-width:1001px)').matches) {
    const img = peek.querySelector('img');
    document.querySelectorAll('[data-peek]').forEach((row) => {
      row.addEventListener('mouseenter', () => { img.src = row.getAttribute('data-peek'); peek.classList.add('is-on'); });
      row.addEventListener('mouseleave', () => peek.classList.remove('is-on'));
      row.addEventListener('mousemove', (e) => {
        peek.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%) scale(1)`;
      });
    });
  }

  const btn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  if (btn && nav) {
    const label = btn.textContent.trim();
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close' : label;
      document.body.style.overflow = open ? 'hidden' : '';
    };
    btn.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 720) setOpen(false); });
  }

  const form = document.querySelector('form[data-contact]');
  if (form) {
    const status = form.querySelector('.form-status');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const endpoint = form.getAttribute('data-endpoint');
      const data = Object.fromEntries(new FormData(form).entries());
      if (!endpoint || endpoint === 'MAILTO') {
        const subject = encodeURIComponent('Enquiry — ' + (data.name || 'Nocturne'));
        const body = encodeURIComponent((data.message || '') + '\n\n' + (data.name || '') + ' · ' + (data.email || ''));
        window.location.href = 'mailto:' + (form.getAttribute('data-mail') || 'studio@nocturne.photo') + '?subject=' + subject + '&body=' + body;
        if (status) status.textContent = 'Opening your mail app…';
        return;
      }
      if (status) status.textContent = 'Sending…';
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error('Bad response');
        form.reset();
        if (status) status.textContent = 'Thank you — I will reply within two working days.';
      } catch (err) {
        if (status) status.textContent = 'That did not send. Email studio@nocturne.photo instead.';
      }
    });
  }

  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
