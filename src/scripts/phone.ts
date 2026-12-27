// Small things that make a long page easier on a phone. Each one only acts at phone width, so wider
// screens look and behave as before.
const isPhone = () => matchMedia('(max-width: 40rem)').matches;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// A "Back to top" button on a long page. It shows once you are two screens down, and hides again near the top.
export function backToTop() {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'to-top';
  button.setAttribute('aria-label', 'Back to top');
  button.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  button.addEventListener('click', () => scrollTo({ top: 0, behavior: calm() ? 'instant' : 'smooth' }));
  document.body.append(button);
  let ticking = false;
  const sync = () => {
    ticking = false;
    const long = document.documentElement.scrollHeight > innerHeight * 3;
    const on = isPhone() && long && scrollY > innerHeight * 2;
    button.classList.toggle('on', on);
    button.tabIndex = on ? 0 : -1;
    button.toggleAttribute('aria-hidden', !on);
  };
  addEventListener('scroll', () => {
    if (!ticking) requestAnimationFrame(sync);
    ticking = true;
  }, { passive: true });
  addEventListener('resize', sync);
  sync();
}

// A table or code block wider than the screen scrolls sideways. Mark which edges have more to see, so the
// styles can fade those edges (src/styles/hackclub.css) and show that it scrolls.
export function scrollHints() {
  const boxes = document.querySelectorAll<HTMLElement>('.sl-markdown-content table, .sl-markdown-content .expressive-code pre');
  const mark = (el: HTMLElement) => {
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 2) return el.removeAttribute('data-more');
    const start = el.scrollLeft > 2;
    const end = el.scrollLeft < max - 2;
    el.dataset.more = start && end ? 'both' : start ? 'start' : 'end';
  };
  const ro = new ResizeObserver((entries) => entries.forEach((e) => mark(e.target as HTMLElement)));
  boxes.forEach((el) => {
    mark(el);
    ro.observe(el);
    el.addEventListener('scroll', () => mark(el), { passive: true });
  });
  return () => ro.disconnect();
}

// Notes at the very top of a guide (a tool that changed, a platform it was written for) can fill a phone's
// first screen before the guide starts. On a phone they fold into one line you can open.
export function foldTopNotes() {
  if (!isPhone() || !document.querySelector('.guide-head')) return;
  const body = document.querySelector('.sl-markdown-content');
  const notes: HTMLElement[] = [];
  for (const el of body?.children ?? []) {
    if (!el.matches('aside.starlight-aside')) break;
    notes.push(el as HTMLElement);
  }
  if (!notes.length) return;
  const titles = notes.map((n) => n.querySelector('.starlight-aside__title')?.textContent?.trim()).filter(Boolean);
  const fold = document.createElement('details');
  fold.className = 'notes-fold';
  const summary = document.createElement('summary');
  const count = notes.length === 1 ? 'A note' : `${notes.length} notes`;
  summary.innerHTML = `<span class="nf-text"><span class="nf-count">${count} before you start</span><span class="nf-titles"></span></span>`;
  summary.querySelector('.nf-titles')!.textContent = titles.join(' · ');
  fold.append(summary);
  notes[0].before(fold);
  fold.append(...notes);
}
