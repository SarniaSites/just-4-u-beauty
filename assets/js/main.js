// Site interactions. Small on purpose: nothing here runs on every scroll frame except the header check.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header */
const header = $('[data-header]'), bar = $('[data-actionbar]'), menu = $('[data-menu]'), opener = $('[data-menu-open]');
let last = scrollY, queued = false;
const onScroll = () => {
  queued = false; const y = scrollY, open = menu?.classList.contains('is-open');
  header?.classList.toggle('is-solid', y > 40);
  if (!open) header?.classList.toggle('is-hidden', y > 500 && y > last + 4 ? true : y < last - 4 || y < 500 ? false : header.classList.contains('is-hidden'));
  bar?.classList.toggle('is-shown', y > 400); last = y;
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();

/* menu */
const setMenu = (open) => { if (!menu) return; menu.classList.toggle('is-open', open); menu.inert = !open; opener?.setAttribute('aria-expanded', String(open)); document.documentElement.style.overflow = open ? 'hidden' : ''; if (open) $('a,button', menu)?.focus({ preventScroll: true }); else opener?.focus({ preventScroll: true }); };
if (menu) { menu.inert = true; opener?.addEventListener('click', () => setMenu(!menu.classList.contains('is-open'))); $('[data-menu-close]')?.addEventListener('click', () => setMenu(false)); addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); }); addEventListener('pagehide', () => { menu.classList.remove('is-open'); document.documentElement.style.overflow = ''; }); }

/* reveals, once each. Children of [data-stagger] get their delay from their place in the row */
$$('[data-stagger]').forEach((p) => [...p.children].forEach((c, i) => c.style.setProperty('--i', i % 6)));
$$('[data-lines]').forEach((h) => $$('.ln', h).forEach((l, i) => l.firstElementChild?.style.setProperty('--i', i)));
const items = $$('[data-lines],[data-rise],[data-wipe],[data-draw]').filter((el) => !el.closest('[data-rail]'));
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px' });
items.forEach((el) => io.observe(el));
// a wipe starts fully clipped, which some browsers count as "not on screen": watch its parent instead
items.filter((el) => el.hasAttribute('data-wipe')).forEach((el) => { io.unobserve(el); new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { el.classList.add('in'); o.disconnect(); } }, { rootMargin: '0px 0px -7% 0px' }).observe(el.parentElement); });

// inside a rail, show the whole row at once: cards off to the side would otherwise stay hidden until swiped to
$$('[data-rail]').forEach((r) => new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { $$('[data-rise],[data-wipe],[data-draw]', r).forEach((el) => el.classList.add('in')); o.disconnect(); } }, { rootMargin: '0px 0px -7% 0px' }).observe(r));

/* rails: arrows and mouse drag. Touch already works */
$$('[data-rail]').forEach((rail) => {
  const n = rail.dataset.rail, prev = $(`[data-rail-prev="${n}"]`), next = $(`[data-rail-next="${n}"]`), step = () => (rail.children[1]?.offsetLeft ?? 316) - (rail.children[0]?.offsetLeft ?? 0);
  const update = () => { const max = rail.scrollWidth - rail.clientWidth; if (prev) prev.disabled = rail.scrollLeft < 4; if (next) next.disabled = rail.scrollLeft > max - 4; };
  const go = (d) => rail.scrollBy({ left: d * step(), behavior: still ? 'auto' : 'smooth' });
  prev?.addEventListener('click', () => go(-1)); next?.addEventListener('click', () => go(1));
  rail.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true }); addEventListener('resize', update); update();
  let down = false, x0 = 0, l0 = 0;
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !e.button) { down = true; x0 = e.clientX; l0 = rail.scrollLeft; } });
  addEventListener('pointermove', (e) => { if (down && (rail.classList.contains('is-dragging') || Math.abs(e.clientX - x0) > 6)) { rail.classList.add('is-dragging'); rail.scrollLeft = l0 - (e.clientX - x0); } });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (!rail.classList.contains('is-dragging')) return; rail.classList.remove('is-dragging'); const block = (ev) => { ev.preventDefault(); ev.stopPropagation(); }; rail.addEventListener('click', block, { capture: true, once: true }); setTimeout(() => rail.removeEventListener('click', block, { capture: true }), 60); });
  $$('img', rail).forEach((i) => (i.draggable = false));
});

/* map: <div data-map="https://maps.google.com/maps?q=...&output=embed" data-map-title="Map showing ..."> loads when nearly on screen */
$$('[data-map]').forEach((m) => new IntersectionObserver((es, o) => { if (!es.some((e) => e.isIntersecting)) return; o.disconnect(); const f = document.createElement('iframe'); f.title = m.dataset.mapTitle; f.src = m.dataset.map; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0'; m.append(f); }, { rootMargin: '300px' }).observe(m));

/* forms: check in place, then a sending state */
$$('[data-form]').forEach((form) => {
  form.noValidate = true;
  const check = (i) => { const v = i.value.trim(); let ok = !(i.required && !v); if (ok && i.type === 'email' && v) ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); if (ok && i.type === 'tel' && v) ok = v.replace(/\D/g, '').length >= 6; i.closest('.field')?.classList.toggle('is-invalid', !ok); i.setAttribute('aria-invalid', String(!ok)); return ok; };
  const inputs = $$('.field input, .field textarea, .field select', form);
  inputs.forEach((i) => { i.addEventListener('blur', () => i.value && check(i)); i.addEventListener('input', () => i.getAttribute('aria-invalid') === 'true' && check(i)); });
  form.addEventListener('submit', (e) => { const bad = inputs.filter((i) => !check(i)); if (bad.length) { e.preventDefault(); bad[0].focus(); return; } const b = $('[data-submit]', form); if (b) { b.disabled = true; b.textContent = 'Sending'; } });
});
$$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

/* before and after slider */
$$('.slide').forEach((s) => $('input', s)?.addEventListener('input', (e) => s.style.setProperty('--x', e.target.value + '%')));

/* booking tool: picks become a WhatsApp message */
const book = $('[data-book]');
if (book) {
  const tabs = $$('[role=tab]', book), panels = $$('[role=tabpanel]', book);
  const pickTab = (t) => { tabs.forEach((x) => { x.setAttribute('aria-selected', String(x === t)); x.tabIndex = x === t ? 0 : -1; }); panels.forEach((p) => (p.hidden = p.id !== t.getAttribute('aria-controls'))); };
  tabs.forEach((t, i) => { t.addEventListener('click', () => pickTab(t)); t.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; pickTab(n); n.focus(); } }); });
  if (tabs.length) pickTab(tabs[0]);
  const list = $('[data-list]', book), tot = $('[data-total]', book), note = $('[data-note]', book), sends = $$('[data-send]'), bar = $('[data-barsend]'), base = $('[data-send]', book).href;
  const upd = () => {
    const on = $$('.opt input:checked', book), sum = on.reduce((n, i) => n + (+i.dataset.price || 0), 0), ask = on.filter((i) => i.dataset.price === '0').length, val = (n) => $(`input[name=${n}]:checked`, book)?.value;
    list.replaceChildren(...on.map((i) => Object.assign(document.createElement('li'), { textContent: i.value })));
    list.hidden = !on.length; $('[data-totals]', book).hidden = !on.length; $('[data-empty]', book).hidden = on.length > 0;
    tot.textContent = `£${sum}`; note.textContent = ask ? `plus ${ask} we’ll price for you` : ''; 
    const msg = on.length ? `Hi, I'd like to book ${on.map((i) => i.value).join(', ')}. ${val('day')}, ${val('time').toLowerCase()} if you can. Thanks` : "Hi, I'd like to book an appointment.";
    sends.forEach((a) => (a.href = `${base}?text=${encodeURIComponent(msg)}`));
    if (bar) bar.textContent = on.length ? `Send my list${sum ? `, £${sum}` : ''}` : 'Book on WhatsApp';
  };
  book.addEventListener('change', upd); addEventListener('pageshow', upd); upd();
}

/* photo viewer */
const box = $('dialog.lb-box'), shots = $$('[data-shot]');
if (box && shots.length) {
  let n = 0; const im = $('img', box), cap = $('[data-cap]', box);
  const show = (i) => { n = (i + shots.length) % shots.length; im.src = shots[n].href; im.alt = cap.textContent = shots[n].dataset.shot; };
  shots.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); show(i); box.showModal(); }));
  $('[data-prev]', box).addEventListener('click', () => show(n - 1)); $('[data-next]', box).addEventListener('click', () => show(n + 1)); $('[data-shut]', box).addEventListener('click', () => box.close());
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(n - 1); if (e.key === 'ArrowRight') show(n + 1); }); box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
}
