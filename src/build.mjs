// مولّد الموقع: node src/build.mjs  ->  dist/
import { mkdirSync, writeFileSync, readFileSync, cpSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, langs } from './content.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, '..', 'dist');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// في النص العربي: اعزل الكلمات الإنكليزية حتى ما تنقلب الأقواس والترتيب.
const L = (s) => String(s).replace(/[($+\u2212]?[A-Za-z][A-Za-z0-9&;'’.%\-]*(?:\s+[A-Za-z0-9&;'’.%\-]+)*\)?/g, (m) => `<bdi class="en">${m}</bdi>`);
const tx = (t, s) => (t.lang === 'ar' ? L(s) : s);
const pages = ['home', 'work', 'cases', 'about', 'contact'];
const slug = (p) => (p === 'home' ? '' : `${p}/`);
const href = (t, p) => (t.lang === 'ar' ? '/' : '/en/') + slug(p);
const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
const logo = readFileSync(join(root, 'assets/img/logo-wordmark.svg'), 'utf8').replace(/<\?xml[^>]*>/, '');

const icons = {
  chart: '<path d="M8 40V28M18 40V20M28 40V24M38 40V10"/><path d="M6 18l10-8 10 6 14-10"/>',
  camera: '<circle cx="15" cy="13" r="6"/><circle cx="29" cy="13" r="6"/><rect x="6" y="22" width="28" height="18" rx="3"/><path d="M34 28l8-5v16l-8-5"/>',
  pen: '<path d="M10 38l4-12L32 8l8 8-18 18z"/><path d="M28 12l8 8"/><path d="M10 38l12-4"/>',
  target: '<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="2" fill="currentColor"/>',
  wa: '<path d="M24 6a18 18 0 0 0-15.6 27L6 42l9.3-2.4A18 18 0 1 0 24 6z"/><path d="M17 16c0 9 6 15 15 15l2-4-5-2-2 2c-3-1-5-3-6-6l2-2-2-5z" fill="currentColor" stroke="none"/>',
  arrow: '<path d="M10 24h28M28 14l10 10-10 10"/>',
  ig: '<rect x="8" y="8" width="32" height="32" rx="9"/><circle cx="24" cy="24" r="7"/><circle cx="34" cy="14" r="1.5" fill="currentColor"/>',
};
const icon = (n, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true">${icons[n]}</svg>`;

// ---------- مكونات ----------
const header = (t, page) => `
<header class="nav" data-nav>
  <div class="nav__in">
    <a class="nav__logo" href="${href(t, 'home')}" aria-label="Alpha">${logo}</a>
    <nav class="nav__links" aria-label="main">
      ${pages.slice(1, 4).map((p) => `<a href="${href(t, p)}"${p === page ? ' aria-current="page"' : ''}>${t.nav[p]}</a>`).join('')}
    </nav>
    <div class="nav__end">
      <a class="nav__lang" href="${href(t === langs.ar ? langs.en : langs.ar, page)}" lang="${t.lang === 'ar' ? 'en' : 'ar'}">${t.switchLabel}</a>
      <a class="btn btn--sm btn--primary nav__cta" href="${href(t, 'contact')}">${t.nav.contact}</a>
      <button class="nav__burger" aria-label="menu" aria-expanded="false" data-burger><span></span><span></span></button>
    </div>
  </div>
  <div class="nav__sheet" data-sheet>
    ${pages.map((p) => `<a href="${href(t, p)}">${t.nav[p]}</a>`).join('')}
  </div>
</header>`;

const footer = (t) => `
<footer class="foot">
  <div class="wrap foot__in">
    <div class="foot__brand">
      <a class="foot__logo" href="${href(t, 'home')}">${logo}</a>
      <p>${t.footer.tagline}</p>
    </div>
    <div class="foot__col">
      ${pages.map((p) => `<a href="${href(t, p)}">${t.nav[p]}</a>`).join('')}
    </div>
    <div class="foot__col">
      <a href="${wa(t.contact.waIntro)}" target="_blank" rel="noopener">WhatsApp</a>
      <a href="${site.instagram}" target="_blank" rel="noopener">Instagram @alphaagy</a>
      <a href="mailto:${site.email}">${site.email}</a>
      ${site.phones.map((p) => `<a href="tel:${p.replace(/\s/g, '')}" dir="ltr">${p}</a>`).join('')}
    </div>
  </div>
  <div class="wrap foot__base"><span>© ${new Date().getFullYear()} Alpha Agency · ${t.footer.rights}</span><span>${t.footer.location}</span></div>
</footer>
<a class="wa-float" href="${wa(t.contact.waIntro)}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon('wa')}</a>`;

const sectionHead = (label, title, extra = '') => `
  <div class="shead reveal">
    <span class="label">${label}</span>
    <h2>${title}</h2>
    ${extra}
  </div>`;

const metricsBar = (t) => `
<section class="metrics" aria-label="metrics">
  <div class="wrap metrics__in">
    ${t.metrics.map((m, i) => `<div class="metric reveal" style="--d:${i * 80}ms"><strong dir="ltr">${m.prefix}<span data-count="${esc(m.value)}">${m.value}</span>${m.suffix}</strong><span>${m.label}</span></div>`).join('')}
  </div>
</section>`;

const clients = (t) => `
<section class="clients" aria-label="${t.clientsLabel}">
  <p class="clients__label">${t.clientsLabel}</p>
  <div class="marquee"><div class="marquee__track">
    ${[...site.clients, ...site.clients].map((c) => `<span>${c}</span><i></i>`).join('')}
  </div></div>
</section>`;

const services = (t) => `
<section class="section" id="services">
  <div class="wrap">
    ${sectionHead(t.services.label, t.services.title)}
    <div class="services">
      ${t.services.items.map((s, i) => `
      <article class="svc reveal" style="--d:${i * 90}ms">
        <div class="svc__top"><span class="svc__num" dir="ltr">0${i + 1} //</span><span class="ring">${icon(s.icon)}</span></div>
        <h3>${s.title}</h3>
        <span class="svc__en" dir="ltr">${s.en}</span>
        <p>${tx(t, s.text)}</p>
      </article>`).join('')}
    </div>
  </div>
</section>`;

const workTile = (w, i, t) => `
<figure class="tile tile--${w.cat} reveal" data-cat="${w.cat}" style="--d:${(i % 3) * 80}ms">
  <div class="tile__media"><span class="tile__mark">a</span><span class="tile__tag">${t.work.filters[w.cat]}</span></div>
  <figcaption><strong>${w.title}</strong><span>${w.client}</span></figcaption>
</figure>`;

const workGrid = (t, limit) => `
<div class="work">${t.work.items.slice(0, limit).map((w, i) => workTile(w, i, t)).join('')}</div>`;

const caseCard = (c, t, full) => `
<article class="case reveal">
  <div class="case__stat" dir="ltr">${c.stat}</div>
  <span class="label">${c.sector}</span>
  <dl>
    <div><dt>${t.cases.labels.challenge}</dt><dd>${tx(t, c.challenge)}</dd></div>
    ${full ? `<div><dt>${t.cases.labels.solution}</dt><dd>${tx(t, c.solution)}</dd></div>` : ''}
    <div><dt>${t.cases.labels.result}</dt><dd><ul>${c.results.map((r) => `<li>${tx(t, r)}</li>`).join('')}</ul></dd></div>
  </dl>
  ${full ? '' : `<a class="link" href="${href(t, 'cases')}">${t.cta.more} ${icon('arrow', 'ico ico--arrow')}</a>`}
</article>`;

const why = (t) => `
<section class="section why">
  <div class="wrap">
    <blockquote class="why__quote reveal"><span>${t.why.quote[0]}</span><span class="accent">${t.why.quote[1]}</span></blockquote>
    ${sectionHead(t.why.label, t.why.title)}
    <div class="why__grid">
      ${t.why.items.map((w, i) => `<div class="why__item reveal" style="--d:${i * 90}ms"><span class="why__n" dir="ltr">0${i + 1}</span><h3>${w.title}</h3><p>${tx(t, w.text)}</p></div>`).join('')}
    </div>
  </div>
</section>`;

const finalCta = (t) => `
<section class="final">
  <div class="final__glow" aria-hidden="true"></div>
  <div class="wrap final__in reveal">
    <h2>${t.final.title}</h2>
    <p>${tx(t, t.final.text)}</p>
    <div class="btns">
      <a class="btn btn--primary" href="${wa(t.contact.waIntro)}" target="_blank" rel="noopener">${icon('wa')} ${t.cta.whatsapp}</a>
      <a class="btn btn--ghost" href="${href(t, 'contact')}">${t.cta.quote}</a>
    </div>
  </div>
</section>`;

const pageHero = (label, title, intro) => `
<section class="phero">
  <div class="phero__glow" aria-hidden="true"></div>
  <div class="wrap">
    <span class="label reveal">${label}</span>
    <h1 class="reveal" style="--d:80ms">${title}</h1>
    ${intro ? `<p class="reveal" style="--d:160ms">${intro}</p>` : ''}
  </div>
</section>`;

// ---------- الصفحات ----------
const body = {
  home: (t) => `
<section class="hero">
  ${site.showreel ? `<video class="hero__video" src="${site.showreel}" autoplay muted loop playsinline aria-hidden="true"></video>` : ''}
  <div class="hero__bg" aria-hidden="true">
    <div class="glow glow--a"></div><div class="glow glow--b"></div>
    <svg class="orbits" viewBox="0 0 800 800"><circle cx="400" cy="400" r="380"/><circle cx="400" cy="400" r="290"/><circle cx="400" cy="400" r="200"/><circle class="orbits__dot" cx="400" cy="20" r="7"/></svg>
  </div>
  <div class="wrap hero__in">
    <span class="kicker reveal" dir="ltr">${t.hero.kicker}</span>
    <h1 class="hero__title"><span class="line reveal" style="--d:100ms">${t.hero.title[0]}</span><span class="line reveal accent-grad" style="--d:220ms">${t.hero.title[1]}</span></h1>
    <p class="hero__sub reveal" style="--d:340ms">${tx(t, t.hero.sub)}</p>
    <div class="btns reveal" style="--d:440ms">
      <a class="btn btn--primary" href="${href(t, 'contact')}">${t.cta.consult}</a>
      <a class="btn btn--ghost" href="${href(t, 'work')}">${t.cta.work}</a>
    </div>
  </div>
  <a class="hero__scroll" href="#services" aria-label="${t.hero.scroll}"><span></span></a>
</section>
${metricsBar(t)}
${clients(t)}
${services(t)}
<section class="section section--alt">
  <div class="wrap">
    ${sectionHead(t.work.label, t.work.title, `<a class="link" href="${href(t, 'work')}">${t.cta.allWork} ${icon('arrow', 'ico ico--arrow')}</a>`)}
    ${workGrid(t, 6)}
  </div>
</section>
<section class="section">
  <div class="wrap">
    ${sectionHead(t.cases.label, t.cases.title, `<a class="link" href="${href(t, 'cases')}">${t.cta.allCases} ${icon('arrow', 'ico ico--arrow')}</a>`)}
    <div class="cases">${t.cases.items.map((c) => caseCard(c, t, false)).join('')}</div>
  </div>
</section>
${why(t)}
${finalCta(t)}`,

  work: (t) => `
${pageHero(t.work.label, t.work.title, t.work.intro)}
<section class="section section--tight">
  <div class="wrap">
    <div class="filters reveal" role="tablist">
      ${Object.entries(t.work.filters).map(([k, v], i) => `<button role="tab" data-filter="${k}" aria-selected="${i === 0}">${v}</button>`).join('')}
    </div>
    ${workGrid(t)}
  </div>
</section>
${finalCta(t)}`,

  cases: (t) => `
${pageHero(t.cases.label, t.cases.title)}
<section class="section section--tight">
  <div class="wrap"><div class="cases cases--full">${t.cases.items.map((c) => caseCard(c, t, true)).join('')}</div></div>
</section>
${finalCta(t)}`,

  about: (t) => `
${pageHero(t.about.label, t.about.title, tx(t, t.about.intro))}
<section class="section section--tight">
  <div class="wrap about__vision reveal">
    <span class="label">${t.about.visionTitle}</span>
    <p class="big">${tx(t, t.about.vision)}</p>
  </div>
</section>
<section class="section section--alt">
  <div class="wrap">
    ${sectionHead('Method', t.about.methodTitle)}
    <ol class="steps">${t.about.method.map((m, i) => `<li class="reveal" style="--d:${i * 80}ms"><span dir="ltr">0${i + 1}</span><h3>${m.title}</h3><p>${tx(t, m.text)}</p></li>`).join('')}</ol>
  </div>
</section>
<section class="section">
  <div class="wrap">
    ${sectionHead('Team', t.about.teamTitle)}
    <div class="team">${t.about.team.map((m, i) => `<div class="member reveal" style="--d:${i * 80}ms"><div class="member__pic"><span>a</span></div><strong>${m.name}</strong><span>${tx(t, m.role)}</span></div>`).join('')}</div>
  </div>
</section>
${why(t)}
${finalCta(t)}`,

  contact: (t) => `
${pageHero(t.contact.label, t.contact.title, tx(t, t.contact.intro))}
<section class="section section--tight">
  <div class="wrap contact">
    <form class="form reveal" data-wa-form data-wa="${site.whatsapp}" data-intro="${esc(t.contact.waIntro)}">
      <div class="form__row">
        <label><span>${t.contact.fields.name}</span><input name="name" required autocomplete="name"></label>
        <label><span>${t.contact.fields.business}</span><input name="business" required></label>
      </div>
      <fieldset><legend>${t.contact.fields.services}</legend>
        <div class="chips">${t.contact.serviceOptions.map((s) => `<label class="chip"><input type="checkbox" name="services" value="${esc(s)}"><span>${s}</span></label>`).join('')}</div>
      </fieldset>
      <fieldset><legend>${t.contact.fields.budget}</legend>
        <div class="chips">${t.contact.budgets.map((s) => `<label class="chip"><input type="radio" name="budget" value="${esc(s)}"><span dir="ltr">${s}</span></label>`).join('')}</div>
      </fieldset>
      <label><span>${t.contact.fields.message}</span><textarea name="message" rows="4"></textarea></label>
      <button class="btn btn--primary btn--block" type="submit">${icon('wa')} ${t.contact.fields.submit}</button>
    </form>
    <aside class="contact__side reveal" style="--d:120ms">
      <span class="label">${t.contact.direct}</span>
      <a class="cline" href="${wa(t.contact.waIntro)}" target="_blank" rel="noopener"><span class="ring">${icon('wa')}</span><span dir="ltr">WhatsApp</span></a>
      <a class="cline" href="${site.instagram}" target="_blank" rel="noopener"><span class="ring">${icon('ig')}</span><span dir="ltr">@alphaagy</span></a>
      ${site.phones.map((p) => `<a class="cline" href="tel:${p.replace(/\s/g, '')}"><span class="ring"><svg class="ico" viewBox="0 0 48 48"><path d="M14 6l6 1 3 9-4 3c2 5 5 8 10 10l3-4 9 3 1 6c0 3-3 6-6 6C22 40 8 26 8 12c0-3 3-6 6-6z"/></svg></span><span dir="ltr">${p}</span></a>`).join('')}
      <a class="cline" href="mailto:${site.email}"><span class="ring"><svg class="ico" viewBox="0 0 48 48"><rect x="6" y="11" width="36" height="26" rx="4"/><path d="M7 13l17 13 17-13"/></svg></span><span dir="ltr">${site.email}</span></a>
    </aside>
  </div>
</section>`,
};

const layout = (t, page) => {
  const [title, desc] = t.meta[page];
  const other = t === langs.ar ? langs.en : langs.ar;
  const url = site.domain + href(t, page);
  return `<!DOCTYPE html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#110f0d">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="${t.lang}" href="${url}">
<link rel="alternate" hreflang="${other.lang}" href="${site.domain + href(other, page)}">
<link rel="alternate" hreflang="x-default" href="${site.domain}/">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.domain}/assets/img/og.png">
<meta property="og:locale" content="${t.lang === 'ar' ? 'ar_IQ' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/alexandria-${t.lang === 'ar' ? 'arabic' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/main.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'MarketingAgency', name: 'Alpha Agency', alternateName: 'ألفا', url: site.domain, email: site.email, telephone: site.phones[0], sameAs: [site.instagram], areaServed: 'IQ', address: { '@type': 'PostalAddress', addressCountry: 'IQ', addressLocality: 'Erbil' } })}</script>
</head>
<body class="page-${page}">
<a class="skip" href="#main">${t.lang === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content'}</a>
${header(t, page)}
<main id="main">${body[page](t)}</main>
${footer(t)}
<script src="/assets/js/main.js" defer></script>
</body>
</html>`;
};

// ---------- الكتابة ----------
if (existsSync(out)) rmSync(out, { recursive: true });
for (const t of Object.values(langs)) {
  for (const p of pages) {
    const file = join(out, href(t, p), 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, layout(t, p));
  }
}
cpSync(join(root, 'assets'), join(out, 'assets'), { recursive: true });
writeFileSync(join(out, '404.html'), layout(langs.ar, 'home'));
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap.xml\n`);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(langs).flatMap((t) => pages.map((p) => `  <url><loc>${site.domain + href(t, p)}</loc></url>`)).join('\n')}\n</urlset>\n`);
writeFileSync(join(out, '_headers'), `/assets/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/*\n  Cache-Control: public, max-age=3600\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n`);
console.log('built ->', out);
