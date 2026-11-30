/* Wedding site logic: rendering, languages, countdown, menu, gallery lightbox. */
(() => {
  const W = window.WEDDING, I = window.I18N;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Cdefs%3E%3ClinearGradient id='g'%3E%3Cstop offset='0' stop-color='%23F4EBDC'/%3E%3Cstop offset='1' stop-color='%23E3CFA0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='4' height='3' fill='url(%23g)'/%3E%3C/svg%3E";
  let lang;
  const get = (o, p) => p.split('.').reduce((a, k) => a && a[k], o);
  const t = p => get(I[lang], p) ?? get(I.en, p) ?? '';
  const pad = n => String(n).padStart(2, '0');
  const img = (id, w) => id.startsWith('photo-') ? `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75` : id;
  const ico = n => `<i data-lucide="${n}"></i>`;
  const fmtDate = () => { const d = new Date(W.date + 'T12:00:00Z'), L = I[lang];
    return L.fmt.replace('{w}', L.days[d.getUTCDay()]).replace('{d}', d.getUTCDate()).replace('{m}', L.months[d.getUTCMonth()]).replace('{y}', d.getUTCFullYear()); };
  const fmtTime = s => { let [h, m] = s.split(':').map(Number); const p = h >= 12 ? I[lang].pm : I[lang].am; return `${h % 12 || 12}:${pad(m)} ${p}`; };
  const fill = k => k === 'date' ? fmtDate() : k === 'time' ? fmtTime(W.time) : t(k);

  /* ---------- Render sections from config ---------- */
  const NAV = ['details', 'countdown', 'venue', 'schedule', 'guidelines', 'gallery'];
  $$('.nav').forEach(n => n.innerHTML = NAV.map((id, i) => `<a href="#${id}" data-i18n="nav.${i}" class="hover:text-gold2 transition"></a>`).join(''));
  $$('.langs').forEach(n => n.innerHTML = Object.keys(I).map(c => `<button class="lang-btn rounded-full px-3 py-1 text-sm" data-lang="${c}" lang="${c}">${I[c].label}</button>`).join(''));
  const INFO = [['flower-2', 'b'], ['star', 'g'], ['calendar-heart', 'date'], ['clock', 'time'], ['map-pin', 'city'], ['building-2', 'venue']];
  $('#info').innerHTML = INFO.map(([i, k], n) => `<div class="card arch rv px-3 pb-8 pt-10 text-center sm:px-6 sm:pb-9 sm:pt-14"><span class="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full border border-gold text-gold2">${ico(i)}</span><p class="text-sm text-soft" data-i18n="lb.${n}"></p><p class="mt-1 font-display text-xl sm:text-3xl" data-fill="${k}"></p></div>`).join('');
  $('#cd').innerHTML = ['days', 'hours', 'minutes', 'seconds'].map((k, n) => `<div class="frame bg-ivory/80 px-2 py-6 text-center"><div class="font-display text-5xl sm:text-6xl text-gold2" data-cd="${k}">00</div><div class="mt-1 text-sm text-soft" data-i18n="cd.${n}"></div></div>`).join('');
  $('#tl').innerHTML = W.schedule.map(([tm, ic], n) => `<li class="rv"><span class="dot">${ico(ic)}</span><p class="font-display text-2xl text-gold2" data-time="${tm}"></p><h3 class="font-display text-3xl" data-i18n="ev.${n}.0"></h3><p class="text-soft" data-i18n="ev.${n}.1"></p></li>`).join('');
  $('#rules').innerHTML = W.rules.map((ic, n) => `<li class="card rv flex items-center gap-4 rounded-2xl p-5 ${n === 9 ? 'md:col-span-2 justify-center bg-cream' : ''}"><span class="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold text-gold2">${ico(ic)}</span><span data-i18n="rules.${n}"></span></li>`).join('');
  const R = ['3/4', '1/1', '4/5', '4/3', '1/1', '3/4'];
  $('#gal').innerHTML = W.gallery.map((id, i) => `<button class="g-item mb-3 block w-full overflow-hidden rounded-xl" data-i="${i}" aria-label="${i + 1} / ${W.gallery.length}"><img loading="lazy" decoding="async" src="${img(id, 700)}" alt="" class="w-full object-cover" style="aspect-ratio:${R[i % 6]}"></button>`).join('');
  $('#heroimg').src = img(W.heroImg, 1600); $('#venueimg').src = img(W.venueImg, 1000);
  const q = encodeURIComponent(W.mapQuery);
  $('#maplink').href = W.mapUrl || `https://www.google.com/maps/search/?api=1&query=${q}`;
  $('#dirlink').href = W.directionsUrl || `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  document.addEventListener('error', e => { const i = e.target; if (i.tagName === 'IMG' && !i.dataset.f) { i.dataset.f = 1; i.removeAttribute('srcset'); i.src = FALLBACK; } }, true);

  /* ---------- Language ---------- */
  function apply(l) {
    lang = I[l] ? l : 'en';
    const L = I[lang], d = document.documentElement;
    d.lang = lang; d.dir = L.dir;
    $$('[data-i18n]').forEach(e => e.textContent = t(e.dataset.i18n));
    $$('[data-aria]').forEach(e => e.setAttribute('aria-label', t(e.dataset.aria)));
    $$('[data-fill]').forEach(e => e.textContent = fill(e.dataset.fill));
    $$('[data-time]').forEach(e => e.textContent = fmtTime(e.dataset.time));
    $$('[data-couple]').forEach(e => e.textContent = `${t('b')} & ${t('g')}`);
    $$('[data-mono]').forEach(e => e.textContent = W.initials || `${t('b')[0]} & ${t('g')[0]}`);
    document.title = `${t('title')} – ${t('b')} & ${t('g')}`;
    $$('.lang-btn').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    try { localStorage.setItem('wedding-lang', lang); } catch (e) {}
  }
  let saved; try { saved = localStorage.getItem('wedding-lang'); } catch (e) {}
  apply(new URLSearchParams(location.search).get('lang') || saved || W.defaultLang);
  document.addEventListener('click', e => { const b = e.target.closest('.lang-btn'); if (b) apply(b.dataset.lang); });
  if (window.lucide) lucide.createIcons();

  /* ---------- Countdown ---------- */
  const target = new Date(`${W.date}T${W.time}:00${W.utc}`);
  WeddingCountdown.start(target, v => {
    for (const k in v) { const e = $(`[data-cd="${k}"]`), s = k === 'days' ? String(v[k]) : pad(v[k]);
      if (e.textContent !== s) { e.textContent = s; if (k === 'seconds') { e.classList.remove('tick'); void e.offsetWidth; e.classList.add('tick'); } } }
  }, () => { $('#cd').style.display = 'none'; $('#cddone').hidden = false; });

  /* ---------- Header, menu, back-to-top ---------- */
  const hd = $('#hd'), mm = $('#mm'), mb = $('#mb'), top = $('#top');
  const setMenu = o => { mm.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
  mb.addEventListener('click', () => setMenu(!mm.classList.contains('open')));
  mm.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  const onScroll = () => { hd.classList.toggle('on', scrollY > 30); top.classList.toggle('on', scrollY > 700); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  top.addEventListener('click', () => scrollTo({ top: 0 }));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach(e => io.observe(e));

  /* ---------- Lightbox ---------- */
  const lb = $('#lb'), lbi = $('#lbi'); let cur = 0, opener;
  const show = i => { cur = (i + W.gallery.length) % W.gallery.length; lbi.src = img(W.gallery[cur], 1600); };
  const openLb = (i, b) => { opener = b; show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('#lbx').focus(); };
  const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; opener && opener.focus(); };
  $('#gal').addEventListener('click', e => { const b = e.target.closest('.g-item'); if (b) openLb(+b.dataset.i, b); });
  $('#lbx').onclick = closeLb; $('#lbp').onclick = () => show(cur - 1); $('#lbn').onclick = () => show(cur + 1);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  let sx; lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeLb(); setMenu(false); }
    if (!lb.classList.contains('open')) return;
    const rtl = I[lang].dir === 'rtl' ? -1 : 1;
    if (e.key === 'ArrowRight') show(cur + rtl); if (e.key === 'ArrowLeft') show(cur - rtl);
    if (e.key === 'Tab') { const f = $$('.lbb', lb), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });
})();
