(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const root = document.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap, ST = window.ScrollTrigger; if (G && ST) G.registerPlugin(ST);
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const L = window.NF, name = t => L.names[t] || t, rtl = root.dir === 'rtl';
  $('#yr').textContent = new Date().getFullYear();

  /* ---- cards ---- */
  const card = f => `<button class="card" type="button" data-cat="${f.cat}" data-n="${FILMS.indexOf(f)}" aria-label="${L.play}: ${name(f.title)}, ${L.cats[f.cat]}"><img src="${L.root}assets/works/${f.img}.webp" alt="" loading="lazy" decoding="async"${f.pos ? ` style="object-position:${f.pos}"` : ''}>${f.clip ? `<video muted loop playsinline preload="none" src="${L.root}assets/video/${f.clip}.mp4"></video>` : ''}<span class="card-a">${arrow}</span><span class="card-t"><bdi>${name(f.title)}</bdi><small>${L.cats[f.cat]}</small></span></button>`;
  const picks = $('#picks'), all = $('#all');
  if (picks) picks.innerHTML = PICKS.map(t => card(FILMS.find(f => f.title === t))).join('');
  if (all) {
    all.innerHTML = FILMS.map(card).join('');
    const cats = ['All', ...new Set(FILMS.map(f => f.cat))], chips = $('#chips');
    chips.innerHTML = cats.map((c, i) => `<button type="button" data-c="${c}" aria-pressed="${!i}">${L.cats[c]}</button>`).join('');
    chips.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', chips).forEach(x => x.setAttribute('aria-pressed', x === b));
      const on = $$('.card', all).filter(c => !(c.hidden = b.dataset.c !== 'All' && c.dataset.cat !== b.dataset.c));
      if (G && !reduce) G.fromTo(on, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out', stagger: .04, overwrite: true });
      ST?.refresh();
    });
  }
  $$('.card video').forEach(v => {
    const c = v.closest('.card');
    if (reduce) return;
    const go = () => v.play().then(() => c.classList.add('play')).catch(() => {}), stop = () => { v.pause(); c.classList.remove('play'); };
    if (matchMedia('(hover: hover)').matches) { c.addEventListener('pointerenter', go); c.addEventListener('pointerleave', stop); }
    else new IntersectionObserver(([x]) => x.isIntersecting ? go() : stop(), { threshold: .7 }).observe(c);
  });

  /* ---- smooth scroll ---- */
  let lenis = null;
  if (!reduce && window.Lenis && G && ST) {
    lenis = new Lenis({ duration: 1.05 }); lenis.on('scroll', ST.update);
    G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0);
  }
  const to = t => { const y = t === '#top' ? 0 : $(t); if (y === null) return; lenis ? lenis.scrollTo(y, { offset: -20 }) : y === 0 ? scrollTo(0, 0) : y.scrollIntoView(); };

  /* ---- header, menu, theme ---- */
  const hdr = $('#hdr'), btn = $('#menuBtn'), menu = $('#menu'), home = document.body.classList.contains('home');
  let last = 0;
  const menuSet = o => { hdr.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); menu.inert = !o; };
  const onS = () => {
    const y = scrollY; if (home) hdr.classList.toggle('over', y < innerHeight * .82);
    if (!hdr.classList.contains('open')) hdr.classList.toggle('hide', y > last && y > 300); last = y;
  };
  addEventListener('scroll', onS, { passive: true }); onS();
  btn.addEventListener('click', () => menuSet(!hdr.classList.contains('open')));
  document.addEventListener('click', e => {
    if (!e.target.closest('#hdr')) menuSet(false);
    const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); menuSet(false); to(a.getAttribute('href')); }
  });
  $('#theme').addEventListener('click', () => { const t = root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('nf-theme', t); } catch (e) {} });

  /* ---- player ---- */
  const lb = $('#lb'), F = $('#lbF'); let back = null;
  const open = f => {
    back = document.activeElement; const box = $('.lb-in'), src = `${L.root}assets/works/${f.img}.webp`, im = new Image();
    im.onload = () => box.classList.toggle('tall', im.naturalHeight > im.naturalWidth); im.src = src;
    F.style.backgroundImage = `url(${src})`; $('#lbT').textContent = name(f.title); $('#lbA').href = `https://drive.google.com/file/d/${f.id}/view`;
    const i = document.createElement('iframe'); i.src = `https://drive.google.com/file/d/${f.id}/preview`; i.title = name(f.title); i.allow = 'autoplay; fullscreen'; i.allowFullscreen = true;
    const w = document.createElement('span'); w.textContent = L.load; w.setAttribute('role', 'status');
    i.addEventListener('load', () => setTimeout(() => w.remove(), 500)); F.replaceChildren(i, w); lb.hidden = false; lenis?.stop(); root.style.overflow = 'hidden'; $('#lbX').focus();
  };
  const close = () => { if (lb.hidden) return; lb.hidden = true; F.replaceChildren(); lenis?.start(); root.style.overflow = ''; back?.focus({ preventScroll: true }); };
  document.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) open(FILMS[c.dataset.n]); if (e.target.closest('[data-close]')) close(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { close(); if (hdr.classList.contains('open')) { menuSet(false); btn.focus(); } }
    if (e.key === 'Tab' && !lb.hidden) { const x = $('#lbX'), a = $('#lbA'); if (e.shiftKey && document.activeElement === x) { e.preventDefault(); a.focus(); } else if (!e.shiftKey && document.activeElement === a) { e.preventDefault(); x.focus(); } }
  });
  $('#reel')?.addEventListener('click', () => open(SHOWREEL));
  $('#awardBtn')?.addEventListener('click', () => open(FILMS.find(f => f.title === 'Women Behind the Rocks')));

  /* ---- services: one open at a time ---- */
  $$('.acc').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('.acc').forEach(o => o !== d && (o.open = false)); ST?.refresh(); }));

  /* ---- studio rail ---- */
  const rail = $('#rail');
  if (rail) {
    const step = n => rail.scrollBy({ left: (rtl ? -n : n) * ($('figure', rail).offsetWidth + 24), behavior: reduce ? 'auto' : 'smooth' });
    $('#prev').addEventListener('click', () => step(-1)); $('#next').addEventListener('click', () => step(1));
  }
  const hv = $('#heroV'); if (hv && reduce) { hv.removeAttribute('autoplay'); hv.pause(); }

  /* ---- motion ---- */
  if (!G || !ST || reduce) return;
  if (home) {
    G.from('.hero .ln>span', { yPercent: 115, duration: 1.2, ease: 'power4.out', stagger: .1, delay: .15 });
    G.from('.hero-p', { y: 24, opacity: 0, duration: 1, ease: 'power3.out', delay: .7 });
    G.to('#heroV', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    const say = $('#say'); say.setAttribute('aria-label', say.textContent); say.innerHTML = say.textContent.split(' ').map(w => `<span aria-hidden="true">${w}</span>`).join(' ');
    G.to('#say span', { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: say, start: 'top 82%', end: 'bottom 52%', scrub: true } });
    G.from('.reel', { scale: .88, ease: 'none', scrollTrigger: { trigger: '.reel', start: 'top bottom', end: 'top 25%', scrub: true } });
    G.from('.reel .m-a', { x: -900, ease: 'power3.out', duration: 1.1, scrollTrigger: { trigger: '.reel', start: 'top 55%' } });
    G.from('.reel .m-b', { x: 900, ease: 'power3.out', duration: 1.1, scrollTrigger: { trigger: '.reel', start: 'top 55%' } });
    G.fromTo('.award img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.award', start: 'top bottom', end: 'bottom top', scrub: true } });
  }
  $$('.up').forEach(h => G.from(h, { y: 70, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 90%' } }));
  ST.batch('.card', { start: 'top 94%', once: true, onEnter: b => G.from(b, { y: 60, opacity: 0, duration: .9, ease: 'power3.out', stagger: .08, clearProps: 'all' }) });
  addEventListener('load', () => { ST.refresh(); if (location.hash && $(location.hash)) setTimeout(() => to(location.hash), 60); });
})();
