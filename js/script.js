/* Dudu Street Food - site behaviour. All business data lives in js/config.js. */
(() => {
'use strict';

const C = window.DUDU_CONFIG || {};
const MENU = Array.isArray(C.menu) ? C.menu : [];
const GALLERY = Array.isArray(C.gallery) ? C.gallery : [];
const SHOWCASE = Array.isArray(C.showcase) ? C.showcase : [];
const CUR = C.currency || '\u20B9';
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hasPrice = p => typeof p === 'number' && isFinite(p) && p >= 0;
const money = p => hasPrice(p) ? CUR + p.toLocaleString('en-IN') : 'Ask us';
const safeUrl = u => /^https?:\/\//i.test(u || '') ? u : '';
const byId = id => MENU.find(m => m.id === id);

/* ---------- Detailed food illustrations (used until real photos are added) ---------- */
let artCount = 0;
function art(kind = 'rice', seed = 1) {
  const id = 'a' + (++artCount);
  let st = seed * 9301 + 49297;
  const rnd = () => (st = (st * 9301 + 49297) % 233280) / 233280;
  const pt = (r) => { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r; return [100 + Math.cos(a) * d, 100 + Math.sin(a) * d]; };
  const pick = arr => arr[Math.floor(rnd() * arr.length)];
  const f = n => n.toFixed(1);
  const grains = (n, cols, r = 58) => { let o = ''; for (let i = 0; i < n; i++) { const [x, y] = pt(r); o += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="4.2" ry="1.5" transform="rotate(${f(rnd() * 180)} ${f(x)} ${f(y)})" fill="${pick(cols)}"/>`; } return o; };
  const dots = (n, cols, rmin, rmax, r = 56) => { let o = ''; for (let i = 0; i < n; i++) { const [x, y] = pt(r); o += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rmin + rnd() * (rmax - rmin))}" fill="${pick(cols)}"/>`; } return o; };
  const cubes = (n, cols, sz = 5, r = 54) => { let o = ''; for (let i = 0; i < n; i++) { const [x, y] = pt(r); o += `<rect x="${f(x)}" y="${f(y)}" width="${f(sz * (.7 + rnd() * .6))}" height="${f(sz * (.7 + rnd() * .6))}" rx="1.4" transform="rotate(${f(rnd() * 90)} ${f(x)} ${f(y)})" fill="${pick(cols)}"/>`; } return o; };
  const chunks = (n, base, hi, rmin, rmax, r = 50) => { let o = ''; for (let i = 0; i < n; i++) { const [x, y] = pt(r); const s = rmin + rnd() * (rmax - rmin);
    o += `<g><ellipse cx="${f(x + 1.5)}" cy="${f(y + 2)}" rx="${f(s)}" ry="${f(s * .85)}" fill="#000" opacity=".28"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(s)}" ry="${f(s * .85)}" fill="${base}"/><ellipse cx="${f(x - s * .25)}" cy="${f(y - s * .3)}" rx="${f(s * .5)}" ry="${f(s * .3)}" fill="${hi}" opacity=".75"/></g>`; } return o; };
  const florets = (n, base, hi) => { let o = ''; for (let i = 0; i < n; i++) { const [x, y] = pt(50); o += `<g>`; for (let k = 0; k < 4; k++) { const dx = (rnd() - .5) * 9, dy = (rnd() - .5) * 9, r = 4 + rnd() * 4; o += `<circle cx="${f(x + dx)}" cy="${f(y + dy)}" r="${f(r)}" fill="${base}"/><circle cx="${f(x + dx - 1)}" cy="${f(y + dy - 1.2)}" r="${f(r * .45)}" fill="${hi}" opacity=".8"/>`; } o += `</g>`; } return o; };
  const scallion = n => { let o = ''; for (let i = 0; i < n; i++) { const [x, y] = pt(56); o += `<circle cx="${f(x)}" cy="${f(y)}" r="2.2" fill="none" stroke="#5FA83A" stroke-width="1.3"/>`; } return o; };
  const defs = (c1, c2) => `<defs><radialGradient id="${id}p" cx=".38" cy=".3" r=".9"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#EFE6D4"/><stop offset="1" stop-color="#CDBFA4"/></radialGradient><radialGradient id="${id}f" cx=".4" cy=".35" r=".85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient><radialGradient id="${id}v" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient><filter id="${id}b"><feGaussianBlur stdDeviation="4"/></filter></defs>`;
  let c1 = '#F9D56E', c2 = '#D99B1F', body = '', mound = 62;
  if (kind === 'rice') {
    body = grains(190, ['#FBE7A1', '#F2C75A', '#FFF3C9', '#E8B13C']) + cubes(16, ['#F08A1C', '#E8731A']) + dots(20, ['#5FA83A', '#7BC04A'], 1.6, 2.6) + cubes(8, ['#C62828', '#D84315'], 4) + scallion(14);
  } else if (kind === 'chickenRice') {
    c1 = '#F0C25A'; c2 = '#C98A2E';
    body = grains(190, ['#E9B84A', '#D9A038', '#F2D07A', '#C98A2E']) + chunks(9, '#A5622B', '#E0A464', 5, 7.5) + dots(12, ['#FFF3C9', '#F6D43A'], 2, 3.4) + dots(14, ['#5FA83A', '#7BC04A'], 1.5, 2.4) + scallion(12);
  } else if (kind === 'gobi') {
    c1 = '#E3792B'; c2 = '#B8481B';
    body = florets(16, '#D9701F', '#F7C060') + cubes(10, ['#6BAE3E', '#4E9330'], 6) + cubes(8, ['#F1E3F0', '#B76FA6'], 5) + dots(26, ['#FFF3DF'], .9, 1.3) + scallion(14);
  } else if (kind === 'chickenGobi') {
    c1 = '#A82A14'; c2 = '#6E1A0C';
    body = florets(8, '#D2531E', '#F2A24A') + chunks(8, '#BE7228', '#EDB46B', 5.5, 8) + cubes(8, ['#6BAE3E', '#4E9330'], 6) + dots(8, ['#C62828'], 2, 3) + dots(20, ['#FFF3DF'], .9, 1.3) + scallion(12);
  } else if (kind === 'eggRice') {
    c1 = '#F5CF62'; c2 = '#D69A22';
    body = grains(190, ['#FBE7A1', '#F2C75A', '#FFF3C9', '#E8B13C']) + dots(16, ['#FFF3C9', '#F6D43A'], 2.4, 3.8) + cubes(6, ['#F08A1C'], 4) + dots(14, ['#5FA83A', '#7BC04A'], 1.5, 2.4) + scallion(12);
  } else if (kind === 'mushroomRice') {
    c1 = '#EDBF55'; c2 = '#C48A28';
    body = grains(190, ['#F2C75A', '#E8B13C', '#FFF3C9', '#D9A038']) + chunks(8, '#E8DCC4', '#FFF8EA', 5, 7) + dots(10, ['#8B6B4A'], 1.8, 2.8) + dots(12, ['#5FA83A'], 1.5, 2.4) + scallion(10);
  } else if (kind === 'noodles') {
    c1 = '#C98B2E'; c2 = '#8A5A1A';
    let o = ''; for (let i = 0; i < 46; i++) { const [x, y] = pt(52), [x2, y2] = pt(52), [cx, cy] = pt(60); o += `<path d="M${f(x)} ${f(y)} Q${f(cx)} ${f(cy)} ${f(x2)} ${f(y2)}" fill="none" stroke="${pick(['#D9A441', '#C58A2C', '#E8BE62'])}" stroke-width="2.4" stroke-linecap="round"/>`; }
    body = o + chunks(5, '#EADFC8', '#FFF8EA', 4.5, 6.5, 40) + scallion(10);
  } else if (kind === 'pakoda') {
    c1 = '#D9962E'; c2 = '#A86A1E';
    body = chunks(15, '#C4782A', '#EDB46B', 6.5, 9.5, 46) + dots(8, ['#5FA83A'], 1.4, 2.2, 54) + dots(10, ['#B33A1A'], 1.2, 2, 54);
  } else {
    c1 = '#5E2A13'; c2 = '#2E1209';
    body = `<ellipse cx="100" cy="94" rx="46" ry="22" fill="#fff" opacity=".07"/>` + chunks(11, '#4A2410', '#9A5A2B', 8.5, 11, 46) + dots(18, ['#5FA83A'], 1.4, 2.2, 56) + dots(16, ['#E9D8B0'], 1, 1.6, 56) + scallion(16);
  }
  return `<svg class="art" viewBox="0 0 200 200" role="img" aria-label="Illustration of the dish">${defs(c1, c2)}<ellipse cx="104" cy="112" rx="88" ry="84" fill="#000" opacity=".4" filter="url(#${id}b)"/><circle cx="100" cy="100" r="90" fill="url(#${id}p)"/><circle cx="100" cy="100" r="74" fill="none" stroke="#C9BA9C" stroke-width="1.2"/><circle cx="100" cy="100" r="${mound}" fill="url(#${id}f)"/>${body}<ellipse cx="78" cy="70" rx="26" ry="12" fill="#fff" opacity=".12" transform="rotate(-30 78 70)"/><circle cx="100" cy="100" r="90" fill="url(#${id}v)"/></svg>`;
}
/* Photo if configured, otherwise the illustration. A broken photo falls back too. */
function media(src, alt, kind, idx, { w = 640, h = 480, eager = false } = {}) {
  if (src) {
    return `<img src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" data-art="${esc(kind || 'rice')}" data-seed="${idx + 1}">`;
  }
  return art(kind, idx + 1);
}
document.addEventListener('error', e => {
  const t = e.target;
  if (t && t.tagName === 'IMG' && t.dataset.art) t.outerHTML = art(t.dataset.art, +t.dataset.seed || 1);
}, true);

/* ---------- Menu (view only: filters and search) ---------- */
let filter = 'all', group = 'all', query = '';
const grid = $('#menu-grid');

function cardHTML(m) {
  const idx = MENU.indexOf(m);
  const label = m.category === 'nonveg' ? 'Non-vegetarian' : 'Vegetarian';
  return `<article class="card reveal">
    <div class="media">${media(m.image, m.name, m.art, idx)}</div>
    <div class="c-body">
      <div class="c-top"><span class="diet ${m.category === 'nonveg' ? 'nonveg' : 'veg'}" role="img" aria-label="${label}"></span><h3>${esc(m.name)}</h3></div>
      <p>${esc(m.description)}</p>
      <div class="c-foot"><span class="price ${hasPrice(m.price) ? '' : 'tba'}">${money(m.price)}</span></div>
    </div></article>`;
}
function renderMenu() {
  const q = query.trim().toLowerCase();
  const list = MENU.filter(m => (filter === 'all' || m.category === filter) && (group === 'all' || m.group === group) &&
    (!q || `${m.name} ${m.description || ''}`.toLowerCase().includes(q)));
  grid.innerHTML = list.map(cardHTML).join('');
  $('#menu-empty').hidden = list.length > 0 || MENU.length === 0;
  if (!MENU.length) grid.innerHTML = '<p class="empty">The menu is being updated. Please check back soon.</p>';
  observeReveal(grid);
}
function setFilter(f) { filter = f; $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === f))); renderMenu(); }
function setGroup(g) { group = g; $$('[data-group]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.group === g))); renderMenu(); }
$$('[data-filter]').forEach(b => b.addEventListener('click', () => setFilter(b.dataset.filter)));
$$('[data-group]').forEach(b => b.addEventListener('click', () => setGroup(b.dataset.group)));
$('#menu-search').addEventListener('input', e => { query = e.target.value; renderMenu(); });
$$('[data-jump]').forEach(a => a.addEventListener('click', () => setFilter(a.dataset.jump)));

/* ---------- Hero, showcase, gallery ---------- */
function side(id, kind, seed) { const m = byId(id); return media(m && m.image, m ? m.name : 'Dish', kind, seed, { w: 200, h: 200 }); }
function renderHero() {
  const main = C.heroImage ? media(C.heroImage, 'Dudu Street Food signature dish', 'rice', 0, { w: 640, h: 640, eager: true }) : art('rice', 3);
  $('#hero-visual').innerHTML = `<div class="plate main">${main}</div><div class="plate s1">${side('gobi-manchurian', 'manchurian', 5)}</div><div class="plate s2">${side('veg-noodles', 'noodles', 7)}</div>`;
}
function renderShowcase() {
  $('#showcase-grid').innerHTML = SHOWCASE.map((s, i) => {
    const m = byId(s.menuId) || {};
    return `<article class="sc-item reveal"><div class="media">${media(m.image, s.title, m.art, i, { w: 600, h: 750 })}</div>
      <div class="sc-cap"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><a href="#menu">See the menu</a></div></article>`;
  }).join('');
}
function renderGallery() {
  $('#gallery-grid').innerHTML = GALLERY.map((g, i) => `<button class="g-item reveal" type="button" data-gi="${i}" aria-label="View larger: ${esc(g.alt)}">
    <div class="media">${media(g.src, g.alt, g.art, i, { w: 600, h: 600 })}</div><span class="g-cap">${esc(g.alt)}</span></button>`).join('');
}
const lb = $('#lightbox');
$('#gallery-grid').addEventListener('click', e => {
  const b = e.target.closest('[data-gi]');
  if (!b) return;
  const g = GALLERY[+b.dataset.gi];
  $('#lb-fig').innerHTML = `${media(g.src, g.alt, g.art, +b.dataset.gi, { w: 1200, h: 900 })}<figcaption>${esc(g.alt)}</figcaption>`;
  if (typeof lb.showModal === 'function') lb.showModal();
});
$('#lb-close').addEventListener('click', () => lb.close());
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

/* ---------- Contact details (only shows what is configured) ---------- */
function renderContact() {
  const phoneDigits = String(C.phoneDisplay || '').replace(/[^\d+]/g, '');
  const hasPhone = !!(C.phoneDisplay && phoneDigits.length >= 8);
  const phoneHTML = hasPhone ? `<a href="tel:${esc(phoneDigits)}">${esc(C.phoneDisplay)}</a>` : '<span class="placeholder">Phone number coming soon</span>';
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(C.email || '');
  const hours = Array.isArray(C.hours) ? C.hours.filter(h => h && h.days && h.time) : [];
  const hoursHTML = hours.length ? `<ul>${hours.map(h => `<li><strong>${esc(h.days)}</strong>: ${esc(h.time)}</li>`).join('')}</ul>` : '<span class="placeholder">Opening hours coming soon</span>';
  $$('[data-fill="phone"]').forEach(el => { el.innerHTML = phoneHTML; });
  $$('[data-fill="email"]').forEach(el => { el.innerHTML = emailOk ? `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : ''; });
  $$('[data-fill="hours"]').forEach(el => { el.innerHTML = hoursHTML; });
  // "Call now" buttons dial the shop; without a phone number they scroll to the contact section
  $$('[data-call]').forEach(a => { if (hasPhone) a.href = 'tel:' + phoneDigits; });
  $('#directions').href = safeUrl(C.mapsUrl) || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Dudu Street Food, Ramnagar Colony, Chittoor');
  const wa = String(C.whatsappNumber || '').replace(/\D/g, '');
  const waBtn = $('#wa-contact');
  if (wa.length >= 10) waBtn.addEventListener('click', () => window.open(`https://wa.me/${wa}?text=${encodeURIComponent('Hi Dudu Street Food, I have a question.')}`, '_blank', 'noopener'));
  else waBtn.hidden = true;
  $('#year').textContent = new Date().getFullYear();
}

/* ---------- Navigation: mobile menu, sticky shadow, active link ---------- */
const nav = $('#primary-nav'), burger = $('#burger');
function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu'); }
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
$$('a', nav).forEach(a => a.addEventListener('click', closeNav));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });
const header = $('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
if ('IntersectionObserver' in window) {
  const links = $$('a[href^="#"]', nav);
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) links.forEach(l => l.setAttribute('aria-current', String(l.getAttribute('href') === '#' + en.target.id)));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['home', 'about', 'menu', 'why', 'contact'].forEach(id => { const s = document.getElementById(id); if (s) spy.observe(s); });
}

/* ---------- Scroll reveal ---------- */
let revealObs = null;
if ('IntersectionObserver' in window && !REDUCED) {
  revealObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); revealObs.unobserve(en.target); } }), { threshold: .12 });
}
function observeReveal(root = document) { $$('.reveal:not(.in)', root).forEach(el => revealObs ? revealObs.observe(el) : el.classList.add('in')); }

/* ---------- Init ---------- */
renderHero(); renderMenu(); renderShowcase(); renderGallery(); renderContact();
observeReveal();
})();
