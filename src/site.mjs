// One file makes every page, so the header, footer and SEO tags can never drift apart. Run: npm run build
// This is wiring only. The look, the sections and the words are yours to design for this business.
import fs from 'node:fs';
import path from 'node:path';
import { ic } from './icons.mjs';
import * as P from './pages.mjs';

export const S = {
  url: 'https://sarniasites.github.io/just-4-u-beauty/',   // the live address, with the slash
  name: 'Just 4 U Beauty & Nail Bar', area: 'Jersey', type: 'BeautySalon',
  tel: '+441534639305', telShow: '01534 639305', wa: '447797732604', email: 'just4ubeauty@hotmail.com', facebook: 'https://www.facebook.com/Just4UBeautyJSY',
  address: { streetAddress: 'The Tanning Zone, 14 La Motte Street', addressLocality: 'St Helier', addressRegion: 'Jersey', addressCountry: 'JE' },
  hours: null,     // not in the pack. Add [{ days: ['Monday', ...], opens: '09:00', closes: '17:00' }] once the salon confirms them
  formEmail: process.env.FORM_EMAIL || 'hello@sarnia.site',   // DRAFT ONLY: goes to the studio. Change to the salon's address at go-live
  transition: 'fade',
  fonts: ['assets/fonts/instrument-sans.woff2'],
};
const V = Date.now().toString(36);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// ---- helpers every page gets -------------------------------------------------------------------
const ctx = (p) => {
  const depth = p.file.split('/').length - 1, r = depth ? '../'.repeat(depth) : './';
  const to = (slug) => (slug === '' ? r : `${r}${slug}/`);
  // <img> with two sizes. name is 'work/brakes' or 'stock/slate-valley'; expects name.webp and name-sm.webp
  const img = (name, alt, { sizes = '(min-width: 768px) 50vw, 100vw', cls = '', eager = false, vt = '' } = {}) => {
    const [w, h] = size(`images/${name}.webp`), [sw] = size(`images/${name}-sm.webp`);
    return `<img src="${r}images/${name}.webp" srcset="${r}images/${name}-sm.webp ${sw}w, ${r}images/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" class="${vt ? 'pic ' : ''}${cls}"${vt ? ` style="view-transition-name:pic-${vt}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="${eager ? 'sync' : 'async'}">`;
  };
  const lines = (...l) => l.map((t) => `<span class="ln"><span>${t}</span></span>`).join(' ');
  return { r, to, img, lines, S, page: p, wa: `https://wa.me/${S.wa}`, esc };
};
// width and height straight from the WebP header, so nothing shifts while loading
function size(f) {
  const b = fs.readFileSync(f), k = b.toString('latin1', 12, 16);
  if (k === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (k === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
}

// ---- pages -------------------------------------------------------------------------------------
// title: under 60 characters. desc: 120 to 160. nav: label in the menu (leave out to keep it off). hero: photo to preload.
// Put each page's body in its own file under src/pages/ once it grows.
export const pages = [
  { slug: '', nav: '', title: 'Nails, lashes, facials and hair in St Helier | Just 4 U Beauty', desc: 'Beauty salon and nail bar inside The Tanning Zone on La Motte Street, St Helier. BIAB nails, LVL lash lifts, facials, massage and hair. Call 01534 639305.', hero: 'stock/pink-manicure', body: P.home },
  { slug: 'nails', nav: 'Nails', title: 'BIAB and gel nails in St Helier, Jersey | Just 4 U Beauty', desc: 'BIAB overlays £40 and extensions £60, soft gel, gel toes and Medi Heel pedicures on La Motte Street, St Helier. See real sets and book on 01534 639305.', hero: 'stock/nail-table', service: 'BIAB and gel nails', body: P.nails },
  { slug: 'lashes-and-brows', nav: 'Lashes and brows', title: 'LVL lash lift and brows in St Helier | Just 4 U Beauty', desc: 'LVL lash lift with a brow shape and tint for £40, plus natural lash extensions, at Just 4 U Beauty on La Motte Street, St Helier. Call 01534 639305.', hero: 'stock/brow-treatment', service: 'Lash lifts, lash extensions and brows', body: P.lashes },
  { slug: 'skin-and-body', nav: 'Skin and body', title: 'Facials, waxing and massage in St Helier | Just 4 U Beauty', desc: 'Skinbreeze facials with a head massage for £50, waxing, massage, tanning and skin consultations at Just 4 U Beauty, La Motte Street, St Helier, Jersey.', hero: 'stock/facial', service: 'Facials, waxing, massage and tanning', body: P.skin },
  { slug: 'hair', nav: 'Hair', title: 'Hair salon on La Motte Street, St Helier | Just 4 U Beauty', desc: 'Cut and blow dry £30, colour with a free consultation, and hair up for an occasion, in the hair room at Just 4 U Beauty, La Motte Street, St Helier.', hero: 'stock/blow-dry', service: 'Hair cutting, colouring and styling', body: P.hair },
  { slug: 'prices', nav: 'Prices', title: 'Treatments and prices | Just 4 U Beauty, St Helier', desc: 'Prices for BIAB nails, gel toes, pedicures, lash lifts, facials and hair at Just 4 U Beauty in St Helier. Tick what you would like and send us the list.', hero: '', body: P.prices },
  { slug: 'visit', nav: 'Visit', title: 'Find us and book | Just 4 U Beauty, La Motte Street, Jersey', desc: 'Just 4 U Beauty is inside The Tanning Zone on La Motte Street, St Helier, Jersey. Map, phone, WhatsApp, email and a short form to ask for an appointment.', hero: '', body: P.visit },
];

// ---- header, footer, head ----------------------------------------------------------------------
const MARK = '<svg viewBox="302 405 1310 1048" fill="currentColor" aria-hidden="true"><path d="M1357 405h255v247h-255zM862 641h296v246H862zM568 885h294v265H568zM1158 885h282v265h-282zM302 1072h278v246H302zM867 1180h288v273H867z"/></svg>';
export const credit = `<a class="credit" href="https://sarniasites.com" target="_blank" rel="noopener">${MARK}<span>Made by Sarnia Sites</span></a>`;
const navItems = () => pages.filter((p) => p.nav);
const here = (p, q) => (p === q ? ' aria-current="page"' : '');

// Design these two for the business. Keep: data-header, data-menu, data-menu-open, the phone link, aria-current, and the credit.
export const waLink = `https://wa.me/${S.wa}`;
const header = (c) => `<header class="site-header" data-header><div class="wrap bar">
<a class="brand" href="${c.to('')}" aria-label="${esc(S.name)}, home"><img src="${c.r}images/brand/logo.svg" width="1380" height="234" alt=""></a>
<nav class="nav" aria-label="Main">${navItems().map((q) => `<a href="${c.to(q.slug)}"${here(c.page, q)}>${q.nav}</a>`).join('')}</nav>
<a class="only-l btn btn-a !min-h-[44px] !px-4 !py-2" href="tel:${S.tel}">${ic.phone}${S.telShow}</a>
<span class="only-s -mr-3 ml-auto flex"><a class="ib" href="tel:${S.tel}" aria-label="Call ${S.telShow}">${ic.phone}</a><button class="ib" type="button" data-menu-open aria-expanded="false" aria-controls="menu" aria-label="Open the menu">${ic.menu}</button></span>
</div></header>
<div class="menu" id="menu" data-menu><div class="flex items-center justify-between" style="height:var(--header-h)"><img src="${c.r}images/brand/logo.svg" width="165" height="28" alt=""><button class="ib -mr-3" type="button" data-menu-close aria-label="Close the menu">${ic.close}</button></div>
<nav class="mt-2" aria-label="Menu"><a href="${c.to('')}"${c.page.slug === '' ? ' aria-current="page"' : ''}>Home</a>${navItems().map((q) => `<a href="${c.to(q.slug)}"${here(c.page, q)}>${q.nav}</a>`).join('')}</nav>
<div class="mt-7 grid gap-2.5"><a class="btn btn-a" href="${waLink}">${ic.chat}Book on WhatsApp</a><a class="btn btn-o" href="tel:${S.tel}">${ic.phone}${S.telShow}</a></div></div>`;
const footer = (c) => `<footer class="site-footer bg-ink text-white"><div class="wrap pb-7 pt-14">
<div class="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.6fr_1fr_1fr_1.1fr]">
<div class="col-span-2 lg:col-span-1"><img src="${c.r}images/brand/logo-white.svg" width="220" height="37" alt="${esc(S.name)}"><p class="mt-5 max-w-[32ch] text-white/70">Beauty salon and nail bar inside The Tanning Zone, 14 La Motte Street, St Helier, Jersey.</p></div>
<nav aria-label="Treatments" class="flex flex-col items-start gap-2.5"><p class="font-semibold">Treatments</p>${navItems().slice(0, 4).map((q) => `<a class="text-white/75 hover:text-white" href="${c.to(q.slug)}">${q.nav}</a>`).join('')}</nav>
<nav aria-label="Salon" class="flex flex-col items-start gap-2.5"><p class="font-semibold">Salon</p>${navItems().slice(4).map((q) => `<a class="text-white/75 hover:text-white" href="${c.to(q.slug)}">${q.nav}</a>`).join('')}<a class="text-white/75 hover:text-white" href="${S.facebook}" target="_blank" rel="noopener">Facebook</a></nav>
<div class="col-span-2 flex flex-col items-start gap-2.5 lg:col-span-1"><p class="font-semibold">Contact</p><a class="text-white/75 hover:text-white" href="tel:${S.tel}">${S.telShow}</a><a class="text-white/75 hover:text-white" href="${waLink}">WhatsApp 07797 732604</a><a class="break-all text-white/75 hover:text-white" href="mailto:${S.email}">${S.email}</a></div></div>
<div class="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-[13px]"><p class="text-white/65">&copy; <span data-year>${new Date().getFullYear()}</span> ${esc(S.name)}</p>${credit}</div></div></footer>
<div class="actionbar" data-actionbar><a class="btn btn-o" href="tel:${S.tel}">${ic.phone}Call</a><a class="btn btn-a" data-send href="${waLink}">${ic.chat}<span data-barsend>WhatsApp us</span></a></div>`;

const jsonld = (p) => {
  const id = S.url + '#business', out = [];
  const biz = { '@type': S.type, '@id': id, name: S.name, url: S.url, image: S.url + 'images/og-image.jpg', areaServed: S.area };
  if (S.tel) biz.telephone = S.tel; if (S.email) biz.email = S.email; if (S.facebook) biz.sameAs = [S.facebook];
  if (S.address) biz.address = { '@type': 'PostalAddress', ...S.address };
  if (S.hours) biz.openingHoursSpecification = S.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes }));
  out.push(biz);
  if (p.service) out.push({ '@type': 'Service', name: p.service, provider: { '@id': id }, areaServed: S.area, url: S.url + p.slug + '/' });
  if (p.slug) out.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: S.url }, { '@type': 'ListItem', position: 2, name: p.nav || p.title, item: S.url + p.slug + '/' }] });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': out });
};
const head = (c) => { const p = c.page, url = S.url + (p.slug ? p.slug + '/' : ''), og = S.url + (p.og || 'images/og-image.jpg'); return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js')</script>${p.base ? `<base href="${new URL(S.url).pathname}">` : ''}
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}">${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(S.name)}"><meta property="og:locale" content="en_GB"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(S.name)}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${c.r}images/favicon.ico" sizes="32x32"><link rel="icon" href="${c.r}images/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${c.r}images/apple-touch-icon.png"><link rel="manifest" href="${c.r}images/site.webmanifest">
${S.fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="${c.r}${f}" crossorigin>`).join('')}${p.hero ? `<link rel="preload" as="image" href="${c.r}images/${p.hero}.webp" imagesrcset="${c.r}images/${p.hero}-sm.webp 800w, ${c.r}images/${p.hero}.webp 1760w" imagesizes="100vw" fetchpriority="high">` : ''}
<link rel="stylesheet" href="${c.r}assets/css/styles.css?v=${V}">
<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"selector_matches":"[target],[download]"}}]},"eagerness":"moderate"}]}</script>
${p.noindex ? '' : `<script type="application/ld+json">${jsonld(p)}</script>`}`; };

// ---- write everything --------------------------------------------------------------------------
const note = (h, t, links) => (c) => `<section class="grid min-h-[78svh] items-center"><div class="wrap pb-16 pt-32"><img src="${c.r}images/brand/wing.svg" width="60" height="78" alt=""><h1 class="mt-7">${h.join(' ')}</h1><p class="lead mt-5 max-w-[46ch] text-soft">${t}</p><div class="mt-8 flex flex-wrap gap-3">${links(c)}</div></div></section>`;
const extra = [
  { file: 'thanks.html', slug: 'thanks', noindex: true, title: `Message sent | ${S.name}`, desc: 'Your message has been sent.', body: note(['Thanks, we’ve', 'got your message'], 'We’ll come back to you with a time. If you want to come in today, it’s quicker to ring the salon.', (c) => `<a class="btn btn-a" href="tel:${S.tel}">${ic.phone}Call ${S.telShow}</a><a class="btn btn-o" href="${c.to('')}">Back to the home page</a>`) },
  { file: '404.html', slug: '404', noindex: true, base: true, title: `Page not found | ${S.name}`, desc: 'That page isn’t here.', body: note(['That page', 'isn’t here'], 'It may have moved. The price list and the map are both a tap away.', (c) => `<a class="btn btn-a" href="${c.to('prices')}">See the prices</a><a class="btn btn-o" href="${c.to('visit')}">Find the salon</a><a class="btn btn-o" href="${c.to('')}">Home page</a>`) },
];
for (const p of pages) p.file = p.slug ? `${p.slug}/index.html` : 'index.html';
for (const p of [...pages, ...extra]) {
  const c = ctx(p), body = p.body(c);
  fs.mkdirSync(path.dirname(p.file), { recursive: true });
  fs.writeFileSync(p.file, `<!doctype html>
<html lang="en-GB" data-pt="${S.transition}"><head>${head(c)}</head>
<body>${p.base ? '' : '<a class="sr-only focus:not-sr-only" href="#main">Skip to content</a>'}${header(c)}<main id="main">${body}</main>${footer(c)}
<script type="module" src="${c.r}assets/js/main.js?v=${V}"></script></body></html>\n`);
}
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${S.url}${p.slug ? p.slug + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${S.url}sitemap.xml\n`);
fs.writeFileSync('.gitignore', 'node_modules/\n.DS_Store\n');
console.log(`${pages.length} pages + thanks + 404`);
