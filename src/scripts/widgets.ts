const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initRing(wrap: HTMLElement) {
  const ring = wrap.querySelector<HTMLElement>('.ring')!;
  const cards = Array.from(ring.children) as HTMLElement[];
  const n = cards.length, step = 360 / n;
  const live = wrap.parentElement!.querySelector<HTMLElement>('[data-ring-live]');
  let rot = 0, idx = 0, auto = !reduce, drag = false, sx = 0, sr = 0;
  const layout = () => { const w = cards[0].offsetWidth; const radius = Math.round((w / 2 + 14) / Math.tan(Math.PI / n)); ring.style.setProperty('--radius', radius + 'px'); ring.style.setProperty('--step', step + 'deg'); };
  const apply = () => {
    ring.style.setProperty('--rot', rot + 'deg');
    const cur = ((Math.round(-rot / step) % n) + n) % n;
    cards.forEach((c, i) => c.setAttribute('aria-current', String(i === cur)));
    if (cur !== idx || !live!.textContent) { idx = cur; if (live) live.innerHTML = `<strong>${cards[cur].dataset.title}</strong>${cards[cur].dataset.desc}`; }
  };
  cards.forEach((c, i) => c.style.setProperty('--i', String(i)));
  const go = (d: number) => { rot = Math.round(rot / step) * step - d * step; apply(); };
  wrap.parentElement!.querySelector('[data-ring-prev]')?.addEventListener('click', () => { auto = false; go(-1); });
  wrap.parentElement!.querySelector('[data-ring-next]')?.addEventListener('click', () => { auto = false; go(1); });
  wrap.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { auto = false; go(-1); } if (e.key === 'ArrowRight') { auto = false; go(1); } });
  wrap.addEventListener('pointerdown', (e) => { drag = true; sx = e.clientX; sr = rot; ring.classList.add('drag'); wrap.setPointerCapture(e.pointerId); auto = false; });
  wrap.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - sx; rot = sr + dx * 0.25; apply(); });
  const end = () => { if (!drag) return; drag = false; ring.classList.remove('drag'); rot = Math.round(rot / step) * step; apply(); };
  wrap.addEventListener('pointerup', end); wrap.addEventListener('pointercancel', end);
  let vis = true; new IntersectionObserver(([e]) => { vis = e.isIntersecting; }).observe(wrap);
  wrap.addEventListener('pointerenter', () => { auto = false; }); wrap.addEventListener('focusin', () => { auto = false; });
  setInterval(() => { if (auto && vis && !document.hidden) go(1); }, 3800);
  layout(); apply(); addEventListener('resize', () => { layout(); });
}

export function initSlider(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>('.track')!; const slides = Array.from(track.children) as HTMLElement[];
  const dotsEl = root.querySelector<HTMLElement>('.dots')!; const toggle = root.querySelector<HTMLButtonElement>('.slider-toggle')!;
  const label = root.dataset.label || 'slides';
  let page = 0, pages = 1, playing = !reduce, hover = false;
  const perPage = () => Math.max(1, Math.round(track.clientWidth / (slides[0].offsetWidth + 20)));
  const build = () => {
    pages = Math.ceil(slides.length / perPage()); dotsEl.innerHTML = '';
    for (let i = 0; i < pages; i++) { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Show ${label}, group ${i + 1} of ${pages}`); b.addEventListener('click', () => { go(i); playing = false; sync(); }); dotsEl.appendChild(b); }
    mark();
  };
  const mark = () => Array.from(dotsEl.children).forEach((d, i) => d.setAttribute('aria-current', String(i === page)));
  const go = (i: number) => { page = (i + pages) % pages; const target = slides[Math.min(slides.length - 1, page * perPage())]; track.scrollTo({ left: target.offsetLeft - slides[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' }); mark(); };
  let t: number | undefined;
  track.addEventListener('scroll', () => { clearTimeout(t); t = window.setTimeout(() => { const x = track.scrollLeft + 4; let best = 0, d = Infinity; slides.forEach((s, i) => { const k = Math.abs(s.offsetLeft - slides[0].offsetLeft - x); if (k < d) { d = k; best = i; } }); const np = Math.min(pages - 1, Math.floor(best / perPage())); if (np !== page) { page = np; mark(); } }, 90); }, { passive: true });
  const sync = () => { toggle.textContent = playing ? 'Pause slideshow' : 'Play slideshow'; toggle.setAttribute('aria-pressed', String(!playing)); track.setAttribute('aria-live', playing ? 'off' : 'polite'); };
  toggle.addEventListener('click', () => { playing = !playing; sync(); });
  root.addEventListener('pointerenter', () => { hover = true; }); root.addEventListener('pointerleave', () => { hover = false; });
  root.addEventListener('focusin', () => { hover = true; }); root.addEventListener('focusout', () => { hover = false; });
  track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { go(page + 1); playing = false; sync(); } if (e.key === 'ArrowLeft') { go(page - 1); playing = false; sync(); } });
  let vis = true; new IntersectionObserver(([e]) => { vis = e.isIntersecting; }).observe(root);
  setInterval(() => { if (playing && !hover && vis && !document.hidden && pages > 1) go(page + 1); }, 5200);
  build(); sync(); addEventListener('resize', build);
}

export function initFilter(scope: ParentNode, btnSel: string, itemSel: string, attr: string) {
  const btns = Array.from(scope.querySelectorAll<HTMLButtonElement>(btnSel)); const items = Array.from(scope.querySelectorAll<HTMLElement>(itemSel));
  const status = scope.querySelector<HTMLElement>('[data-filter-status]');
  btns.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filter!; btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    let c = 0; items.forEach((it) => { const show = f === 'All' || it.dataset[attr] === f; it.hidden = !show; if (show) c++; });
    if (status) status.textContent = `${c} shown`;
  }));
}
