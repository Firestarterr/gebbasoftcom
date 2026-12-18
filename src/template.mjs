// Page layout. Text does not belong here: it lives in content/.

import { site, meta, ui, hero, engagement, stats, services, industries, steps, testimonials, technologies, about, contact, card, consent } from '../content/site.mjs';
import { work } from '../content/work.mjs';
import { qrSvg } from './qr.mjs';
import { figureScript, markPaths, stillPaths } from './figures.mjs';

export const LANGS = ['en', 'tr'];
export const PATHS = { en: '', tr: 'tr/' };
const OG_LOCALE = { en: 'en_US', tr: 'tr_TR' };

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

/** Picks the language of a localised value and escapes it. Plain strings pass through. */
const translator = (lang) => (value) => esc(typeof value === 'string' ? value : value[lang]);

const LINKEDIN_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>`;

const UP_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>`;

const list = (items, render) => items.map(render).join('\n');

// Runs before the page paints. Follows the system setting until the visitor picks a theme.
const THEME_SCRIPT = `(function () {
  var root = document.documentElement, system = matchMedia('(prefers-color-scheme: dark)');
  function saved() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  function apply() { root.dataset.theme = saved() || (system.matches ? 'dark' : 'light'); }
  apply();
  system.addEventListener('change', apply);
  addEventListener('storage', apply);
  addEventListener('pageshow', apply);
  document.addEventListener('click', function (event) {
    if (!event.target.closest('[data-theme-toggle]')) return;
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();`;

// A browser whose first language is Turkish gets the Turkish page. Only the English pages move anyone
// (`turkish` is where to), and only on arrival: a visitor who chose English is left there, and so is
// anyone moving around inside the site. The switch links record the choice.
const languageScript = (turkish) => `(function () {
  document.addEventListener('click', function (event) {
    var link = event.target.closest('[data-lang-choice]');
    if (!link) return;
    try { localStorage.setItem('lang', link.getAttribute('data-lang-choice')); } catch (e) {}
  });${turkish ? `
  var first = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  if (!/^tr\\b/i.test(first)) return;
  try { if (localStorage.getItem('lang') === 'en') return; } catch (e) {}
  if (document.referrer.indexOf(location.origin + '/') === 0) return;
  location.replace(${JSON.stringify(turkish)} + location.search + location.hash);` : ''}
})();`;

// Google Analytics. Nothing is requested from Google and no cookie is set until the visitor accepts.
// Only the live site counts, so local previews stay out of the numbers.
const ANALYTICS_SCRIPT = `(function () {
  var id = ${JSON.stringify(site.analyticsId)}, bar = document.querySelector('[data-consent]'), answer = null;
  function choice() { try { return localStorage.getItem('analytics') || answer; } catch (e) { return answer; } }
  function load() {
    if (window.gtag || !/(^|\\.)gebbasoft\\.com$/.test(location.hostname)) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', id);
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(tag);
  }
  function forget() {
    ['_ga', '_ga_' + id.slice(2)].forEach(function (name) {
      document.cookie = name + '=; Max-Age=0; path=/';
      document.cookie = name + '=; Max-Age=0; path=/; domain=.gebbasoft.com';
    });
  }
  function apply() {
    var now = choice();
    window['ga-disable-' + id] = now !== 'yes';
    if (now === 'yes') load();
    if (now === 'no') forget();
    bar.hidden = now !== null;
  }
  document.addEventListener('click', function (event) {
    if (event.target.closest('[data-consent-open]')) { bar.hidden = false; return; }
    var button = event.target.closest('[data-consent-choice]');
    if (!button) return;
    answer = button.getAttribute('data-consent-choice');
    try { localStorage.setItem('analytics', answer); } catch (e) {}
    apply();
  });
  addEventListener('storage', apply);
  addEventListener('pageshow', apply);
  apply();
})();`;

/** The question about Google Analytics and the script that acts on the answer. Goes last in the body. */
const analytics = (t) => `<div class="consent" data-consent role="region" aria-label="${t(consent.label)}" hidden>
  <p>${t(consent.text)}</p>
  <div>
    <button type="button" data-consent-choice="yes">${t(consent.accept)}</button>
    <button type="button" data-consent-choice="no">${t(consent.decline)}</button>
  </div>
</div>
<script>${ANALYTICS_SCRIPT}</script>`;

const ICONS = `<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/></svg>`;

/** The logo has a second version for dark backgrounds; CSS shows the one that matches the theme. */
const themedImage = (root, file, attributes) => {
  const [name, type] = file.split('.');
  return `<img class="on-light ${attributes.className ?? ''}" src="${root}assets/${name}.${type}" ${attributes.rest}><img class="on-dark ${attributes.className ?? ''}" src="${root}assets/${name}-dark.${type}" ${attributes.rest}>`;
};

const resultList = (outcomes, t) => `<ul class="results">
${list(outcomes, (o) => `<li><strong>${t(o.result)}</strong><span>${t(o.how)}</span></li>`)}
</ul>`;

const partnerNote = (item, lang) => (item.partner ? `, ${esc(ui.via[lang].replace('{partner}', item.partner))}` : '');
const caseTop = (item, t, lang) => `  <p class="client">${t(item.client)}${item.ourPartner ? ` <span class="badge">${t(ui.partnerBadge)}</span>` : ''}</p>
  <p class="context">${t(item.industry)}${partnerNote(item, lang)}</p>
  <h3>${t(item.headline)}</h3>`;
const stack = (item) => `<p class="stack">${item.tags.map(esc).join(', ')}</p>`;

/** A line drawing that shows a project's result; the page's script makes it answer the pointer. */
function caseFigure({ kind, alt, shut, rest, parts }, t, lang) {
  return `<figure class="fig" data-figure="${esc(kind)}" data-shut="${shut ? t(shut) : ''}" data-rest="${t(rest)}" data-parts="${esc(JSON.stringify(parts.map((part) => part[lang])))}">
      <div class="stage" data-stage role="img" aria-label="${t(alt)}"><svg viewBox="0 0 400 320" aria-hidden="true">${stillPaths(kind)}</svg></div>
      <figcaption data-read>${t(rest)}</figcaption>
    </figure>`;
}

/** The first project, told as a short case study: the headline and its drawing, what changed, then where it started and what we took on. */
function caseStudy(item, t, lang) {
  const rest = item.outcomes.slice(4);
  const moreLabel = (rest.length === 1 ? ui.moreResult : ui.moreResults)[lang].replace('{n}', rest.length);
  return `<article class="case featured" id="${esc(item.id)}">
  <div class="case-lead">
    <div>
${caseTop(item, t, lang)}
    </div>
    ${item.figure ? caseFigure(item.figure, t, lang) : ''}
  </div>
  <div class="changed">
    <h4>${t(ui.whatChanged)}</h4>
    ${resultList(item.outcomes.slice(0, 4), t)}
    ${rest.length ? `<details><summary>${esc(moreLabel)}</summary>\n${resultList(rest, t)}\n</details>` : ''}
  </div>
  <div class="start">
    ${item.start ? `<div><h4>${t(ui.startedWith)}</h4>\n    <p>${t(item.start)}</p></div>` : ''}
    ${item.summary ? `<div><h4>${t(ui.ourPart)}</h4>\n    <p>${t(item.summary)}</p></div>` : ''}
  </div>
  ${stack(item)}
</article>`;
}

/** Every other project: the result as its headline plus one more; context and detail on click. */
function caseCard(item, t, lang) {
  const shown = item.outcomes.find((o) => o.show) ?? item.outcomes[0];
  return `<article class="case" id="${esc(item.id)}">
${caseTop(item, t, lang)}
  <p class="highlight">${t(shown.result)}</p>
  <details><summary>${t(ui.details)}</summary>
  ${item.summary ? `<p class="summary">${t(item.summary)}</p>` : ''}
  ${item.figure ? caseFigure(item.figure, t, lang) : ''}
${resultList(item.outcomes, t)}
  ${stack(item)}
  </details>
</article>`;
}

/** The case study first, then cards. A project without results gets no card (its client can still be named under industries). */
function workGrid(t, lang) {
  const [featured, ...others] = work.filter((item) => item.outcomes.length);
  return `${caseStudy(featured, t, lang)}
<div class="cases rail">
${list(others, (item) => caseCard(item, t, lang))}
</div>`;
}

/** The results beside the headline, each linked to the project that earned it. */
function ledger(t) {
  return list(stats, (s) => {
    if (s.work && !work.some((item) => item.id === s.work)) throw new Error(`stats: no project called "${s.work}"`);
    const source = s.work ? `<a href="#${esc(s.work)}">${t(s.client)}</a>` : `<em>${t(s.client)}</em>`;
    return `      <li><b>${t(s.value)}</b><span>${t(s.label)}</span>${source}</li>`;
  });
}

function industryList(t, root) {
  // A client is a link only when its project has a card to land on; without a logo file its name is shown.
  const tile = (client) => {
    const name = t(client.name);
    const project = client.work && work.find((entry) => entry.id === client.work);
    if (client.work && !project) throw new Error(`industries: no project called "${client.work}"`);
    const inner = client.logo
      ? `<img src="${root}assets/clients/${esc(client.logo)}" alt="${name}" loading="lazy" decoding="async">`
      : `<span>${name}</span>`;
    const css = client.logo ? 'logo-tile' : 'logo-tile logo-name';
    const box = project?.outcomes.length ? `<a class="${css}" href="#${esc(client.work)}">${inner}</a>` : `<span class="${css}">${inner}</span>`;
    return `<div class="logo-item">${client.partner ? `<span class="badge tile-badge">${t(ui.partnerBadge)}</span>` : ''}${box}</div>`;
  };
  return list(industries, (group) => `      <li><h3>${t(group.name)}</h3><div class="clients">${group.clients.map(tile).join('')}</div></li>`);
}

function head({ lang, root, title, description, turkish }) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#fdfcfa">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#141517">
<link rel="preload" href="${root}assets/fonts/schibsted-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>${languageScript(turkish)}</script>
<script>${THEME_SCRIPT}</script>
<link rel="icon" href="${root}favicon.ico" sizes="48x48">
<link rel="icon" type="image/svg+xml" href="${root}assets/favicon.svg">
<link rel="apple-touch-icon" href="${root}assets/apple-touch-icon.png">
<link rel="stylesheet" href="${root}assets/styles.css">`;
}

export function renderPage(lang) {
  const t = translator(lang);
  const root = lang === 'en' ? '' : '../';
  const other = lang === 'en' ? 'tr' : 'en';
  const otherHref = lang === 'en' ? 'tr/' : '../';
  const pageUrl = `${site.url}/${PATHS[lang]}`;
  const mailto = `mailto:${esc(site.email)}`;

  // Everything described here is also visible on the page: the company, its services and how to reach it.
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${site.url}/#company`,
        name: site.name,
        alternateName: site.aliases,
        url: site.url,
        description: meta.description[lang],
        email: site.email,
        logo: { '@type': 'ImageObject', url: `${site.url}/assets/logo.png`, width: 900, height: 766 },
        image: `${site.url}/assets/og.jpg`,
        foundingDate: String(site.founded),
        knowsAbout: ['SQL and database performance', 'Performance engineering', 'Software modernisation', 'Application security upgrades', 'Application development', 'AI readiness', 'AI-assisted software engineering'],
        founder: { '@id': `${site.url}/#founder` },
        address: { '@type': 'PostalAddress', addressLocality: 'Istanbul', addressCountry: 'TR' },
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: site.email, telephone: site.phone.tel, availableLanguage: ['English', 'Turkish'] },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: ui.servicesTitle[lang],
          itemListElement: services.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title[lang], description: s.text[lang] },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': `${site.url}/#founder`,
        name: site.founder,
        alternateName: site.founderAliases,
        jobTitle: 'Founder',
        url: `${site.url}/#about`,
        worksFor: { '@id': `${site.url}/#company` },
        sameAs: [site.linkedin],
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.name,
        alternateName: site.aliases,
        inLanguage: ['en', 'tr'],
        publisher: { '@id': `${site.url}/#company` },
      },
    ],
  }).replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="${lang}">
<head>
${head({ lang, root, title: meta.title[lang], description: meta.description[lang], turkish: lang === 'en' ? 'tr/' : '' })}
<link rel="canonical" href="${pageUrl}">
${list(LANGS, (l) => `<link rel="alternate" hreflang="${l}" href="${site.url}/${PATHS[l]}">`)}
<link rel="alternate" hreflang="x-default" href="${site.url}/">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="author" content="${esc(site.founder)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:locale" content="${OG_LOCALE[lang]}">
<meta property="og:locale:alternate" content="${OG_LOCALE[other]}">
<meta property="og:url" content="${pageUrl}">
<meta property="og:title" content="${t(meta.title)}">
<meta property="og:description" content="${t(meta.description)}">
<meta property="og:image" content="${site.url}/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${t(meta.imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t(meta.title)}">
<meta name="twitter:description" content="${t(meta.description)}">
<meta name="twitter:image" content="${site.url}/assets/og.jpg">
<meta name="twitter:image:alt" content="${t(meta.imageAlt)}">
<script type="application/ld+json">${structuredData}</script>
</head>
<body>
<div class="backdrop" aria-hidden="true"><svg viewBox="60 0 280 320">${markPaths()}</svg></div>
<a class="skip" href="#main">${t(ui.skip)}</a>
<header class="top">
  <div class="wrap">
    <a class="brand" href="#main">${themedImage(root, 'mark.svg', { rest: 'alt="" width="26" height="32"' })}<span><b>GEBBA</b><i>SOFT</i></span></a>
    <nav class="menu" aria-label="${t(ui.sections)}">
${list(Object.entries(ui.nav), ([id, label]) => `      <a href="#${id}">${t(label)}</a>`)}
    </nav>
    <div class="tools">
      <a class="lang" href="${otherHref}" lang="${other}" hreflang="${other}" data-lang-choice="${other}">${t(ui.switchTo)}</a>
      <button class="theme" type="button" data-theme-toggle aria-label="${t(ui.themeToggle)}" title="${t(ui.themeToggle)}">${ICONS}</button>
    </div>
    <a class="button cta" href="${mailto}">${t(ui.talk)}</a>
  </div>
</header>

<main id="main">
<section class="hero">
  <div class="wrap">
    <div>
      <h1>${t(hero.title)}</h1>
      <p class="lead">${t(hero.lead)}</p>
      <p class="actions">
        <a class="button" href="${mailto}?subject=${encodeURIComponent(ui.mailSubject[lang])}">${t(hero.primaryCta)}</a>
        <a class="button ghost" href="#work">${t(hero.secondaryCta)}</a>
      </p>
    </div>
    <div class="ready console">
      <div class="bar"><h2>${t(ui.engagementTitle)}</h2></div>
      <p class="cmd" aria-hidden="true"><em>$</em> gebbasoft scope</p>
      <ul>
${list(engagement, (r) => `        <li><b>${t(r.label)}</b><span>${t(r.text)}</span></li>`)}
      </ul>
      <p class="cmd" aria-hidden="true"><em>$</em> <span class="caret"></span></p>
    </div>
  </div>
</section>

<section class="delivered">
  <div class="wrap">
    <ul class="ledger rail" aria-label="${t(ui.resultsLabel)}">
${ledger(t)}
    </ul>
  </div>
</section>

<section id="industries" class="proof">
  <div class="wrap">
    <h2>${t(ui.industriesTitle)}</h2>
    <ul class="industries">
${industryList(t, root)}
    </ul>
  </div>
</section>

<section id="work" class="block tinted">
  <div class="wrap">
    <h2>${t(ui.workTitle)}</h2>
${workGrid(t, lang)}
  </div>
</section>

<section id="clients-say" class="block">
  <div class="wrap">
    <h2>${t(ui.testimonialsTitle)}</h2>
    ${ui.testimonialsNote[lang] ? `<p class="note">${t(ui.testimonialsNote)}</p>` : ''}
    <div class="quotes rail">
${list(testimonials, (q) => `      <figure><blockquote lang="en">${esc(q.quote)}</blockquote><figcaption><b>${esc(q.name)}</b><span>${t(q.role)}</span></figcaption></figure>`)}
    </div>
    <p class="more"><a href="${esc(site.recommendations)}" rel="noopener">${t(ui.allReferences)}</a></p>
  </div>
</section>

<section id="services" class="block tinted">
  <div class="wrap split">
    <h2>${t(ui.servicesTitle)}</h2>
    <ul class="services">
${list(services, (s) => `      <li${s.featured ? ' class="featured-service"' : ''}><h3>${t(s.title)}</h3><p>${t(s.text)}</p></li>`)}
    </ul>
  </div>
</section>

<section id="process" class="block">
  <div class="wrap">
    <h2>${t(ui.processTitle)}</h2>
    <ol class="steps">
${list(steps, (s) => `      <li><h3>${t(s.title)}</h3><p>${t(s.text)}</p></li>`)}
    </ol>
  </div>
</section>

<section id="technology" class="block tinted">
  <div class="wrap">
    <h2>${t(ui.technologyTitle)}</h2>
    <ul class="technologies">
${list(technologies, (group) => `      <li><h3>${t(group.name)}</h3><p>${group.items.map(esc).join(', ')}</p></li>`)}
    </ul>
  </div>
</section>

<section id="about" class="block">
  <div class="wrap about">
    <div class="about-mark" data-figure="bee">
      <div class="stage" data-stage role="img" aria-label="${t(about.markAlt)}"><svg viewBox="0 0 400 320" aria-hidden="true"></svg></div>
      ${themedImage(root, 'logo.png', { className: 'about-logo', rest: `alt="${esc(site.name)}" width="900" height="766" loading="lazy"` })}
    </div>
    <div>
      <h2>${t(ui.aboutTitle)}</h2>
${list(about.paragraphs, (p) => `      <p>${t(p)}</p>`)}
    </div>
    <dl>
      <dt>${t(ui.founded)}</dt>
      <dd>${site.founded}</dd>
      <dt>${t(ui.basedIn)}</dt>
      <dd>${t(site.location)}</dd>
      <dt>${t(ui.worksIn)}</dt>
      <dd>${t(about.languages)}</dd>
    </dl>
  </div>
</section>

<section id="contact" class="contact">
  <div class="wrap">
    <div>
    <h2>${t(contact.title)}</h2>
    <p>${t(contact.text)}</p>
    </div>
    <div class="reach">
    <p class="actions"><a class="button" href="${mailto}">${t(ui.email)}</a></p>
    <p class="address">
      <a href="${mailto}">${esc(site.email)}</a>
      <a href="tel:${esc(site.phone.tel)}" aria-label="${t(ui.call)} ${esc(site.phone.display)}">${esc(site.phone.display)}</a>
      <a class="social" href="${esc(site.linkedin)}" rel="me noopener" aria-label="${t(ui.founderProfile)}" title="LinkedIn">${LINKEDIN_ICON}</a>
    </p>
    </div>
  </div>
</section>
</main>

<footer>
  <div class="wrap">
    <span>© ${site.founded} ${esc(site.name)}</span>
    <span class="footer-end"><button type="button" class="consent-open" data-consent-open>${t(consent.settings)}</button> <span>${t(site.location)}</span></span>
  </div>
</footer>
${figureScript}
<div class="corner">
<a class="to-top" href="#main" aria-label="${t(ui.toTop)}" title="${t(ui.toTop)}">${UP_ICON}</a>
${analytics(t)}
</div>
</body>
</html>
`;
}

/** GitHub Pages serves this for any unknown address, so its links are root-absolute. */
export function renderNotFound() {
  return `<!doctype html>
<html lang="en">
<head>
${head({ lang: 'en', root: '/', title: `404 | ${site.name}`, description: ui.notFound.en })}
<meta name="robots" content="noindex">
</head>
<body class="not-found">
<main>
  ${themedImage('/', 'logo.png', { rest: `alt="${esc(site.name)}" width="300" height="255"` })}
${list(LANGS, (l) => `  <p lang="${l}">${esc(ui.notFound[l])} <a href="/${PATHS[l]}" data-lang-choice="${l}">${esc(ui.home[l])}</a></p>`)}
</main>
${analytics(translator('en'))}
</body>
</html>
`;
}

/** The contact as a vCard (3.0), so phones can save it in one tap. Lines end in CRLF. */
export function renderVcard({ compact = false } = {}) {
  const name = site.founder.split(' ');
  const family = name.pop();
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${family};${name.join(' ')};;;`,
    `FN:${site.founder}`,
    `ORG:${site.name}`,
    `TEL;TYPE=VOICE:${site.phone.display}`,
    `EMAIL;TYPE=INTERNET:${site.email}`,
    `URL:${site.url}`,
    ...(compact ? [] : [`URL:${site.linkedin}`, `ADR;TYPE=WORK:;;;${site.location.en.split(',')[0]};;;${site.location.en.split(',')[1].trim()}`]),
    'END:VCARD',
    '',
  ].join('\r\n');
}

/** The QR code on the card holds a short vCard itself, so a phone camera can save the contact without opening any web page. */
export const renderQr = (lang = 'en', className = 'qr') => qrSvg(renderVcard({ compact: true }), { label: card.qrLabel[lang], className });

/**
 * /llms.txt (llmstxt.org): the English page as plain Markdown, for AI tools.
 * Built from the same content as the page, and shows nothing the page does not.
 * The format keeps "##" for lists of links, so the content sits under "###" above them.
 */
export function renderLlms() {
  const en = (value) => (typeof value === 'string' ? value : value.en);
  // Like the page: only the case study (the first project with results) shows where it started and what we took on.
  const featured = work.find((item) => item.outcomes.length);
  const project = (item) => [
    `#### ${en(item.client)}: ${en(item.headline)}`,
    '',
    `${en(item.industry)}${item.partner ? `, ${ui.via.en.replace('{partner}', item.partner)}` : ''}${item.ourPartner ? `, ${ui.partnerBadge.en}` : ''}`,
    ...(item === featured && item.start ? ['', `${ui.startedWith.en}: ${en(item.start)}`] : []),
    ...(item.summary ? ['', `${item === featured && item.start ? `${ui.ourPart.en}: ` : ''}${en(item.summary)}`] : []),
    '',
    ...item.outcomes.map((o) => `- ${en(o.result)}. ${en(o.how)}.`),
    '',
    `${ui.technologyTitle.en}: ${item.tags.join(', ')}`,
  ].join('\n');
  const client = (c) => `${en(c.name)}${c.partner ? ` (${ui.partnerBadge.en.toLowerCase()})` : ''}`;

  return `# ${site.name}

> ${meta.description.en}

${about.paragraphs.map(en).join('\n\n')}

- ${ui.founded.en}: ${site.founded}
- ${ui.basedIn.en}: ${en(site.location)}
- ${ui.worksIn.en}: ${en(about.languages)}
${list(stats.filter((s) => s.value.en === 'NDA'), (s) => `- ${s.value.en} ${s.label.en} (${s.client.en.toLowerCase()})`)}

### ${ui.engagementTitle.en}

${list(engagement, (r) => `- ${en(r.label)}: ${en(r.text)}`)}

### ${ui.servicesTitle.en}

${list(services, (s) => `- ${en(s.title)}: ${en(s.text)}`)}

### ${ui.workTitle.en}

${work.filter((item) => item.outcomes.length).map(project).join('\n\n')}

### ${ui.industriesTitle.en}

${list(industries, (group) => `- ${en(group.name)}: ${group.clients.map(client).join(', ')}`)}

### ${ui.testimonialsTitle.en}

${testimonials.map((q) => `> ${q.quote}\n\n${q.name}, ${en(q.role)}`).join('\n\n')}

### ${ui.processTitle.en}

${steps.map((s, i) => `${i + 1}. ${en(s.title)}: ${en(s.text)}`).join('\n')}

### ${ui.technologyTitle.en}

${list(technologies, (group) => `- ${en(group.name)}: ${group.items.join(', ')}`)}

### ${contact.title.en}

${contact.text.en}

- ${card.email.en}: ${site.email}
- ${card.call.en}: ${site.phone.display}

## Links

- [${site.name}](${site.url}/)
- [${site.name}, ${ui.switchTo.en}](${site.url}/${PATHS.tr})
- [${ui.founderProfile.en}](${site.linkedin})
- [${ui.allReferences.en}](${site.recommendations})
`;
}

/** The digital business card. One short page; kept out of search results, shared by link or QR code. */
export function renderCard(lang) {
  const t = translator(lang);
  const other = lang === 'en' ? 'tr' : 'en';
  const root = '../'.repeat(lang === 'en' ? 1 : 2);
  const cardPath = (l) => `${PATHS[l]}card/`;
  const otherHref = lang === 'en' ? '../tr/card/' : '../../card/';
  const home = lang === 'en' ? '../' : '../';
  const stroke = (inner) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  const PHONE = stroke('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>');
  const MAIL = stroke('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>');
  const GLOBE = stroke('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>');
  // Icon-only links: the label is read aloud and shown as a tooltip, not printed on the card.
  const icon = (href, svg, label, extra = '') => `      <a href="${href}" aria-label="${label}" title="${label}"${extra}>${svg}</a>`;
  return `<!doctype html>
<html lang="${lang}">
<head>
${head({ lang, root, title: `${site.founder} | ${site.name}`, description: card.description[lang], turkish: lang === 'en' ? otherHref : '' })}
<link rel="canonical" href="${site.url}/${cardPath(lang)}">
<meta name="robots" content="noindex">
</head>
<body class="card-page">
<main class="card-wrap">
  <article class="id-card">
    <a class="card-logo" href="${home}" aria-label="${esc(site.name)}">${themedImage(root, 'logo.png', { rest: `alt="${esc(site.name)}" width="900" height="766"` })}</a>
    <h1>${esc(site.founder)}</h1>
    <p class="role">${esc(site.name)}</p>
    <p class="where">${t(site.location)}</p>
    <a class="button save" href="${root}${card.vcfFile}" download="${esc(card.vcfFile)}">${t(card.save)}</a>
    <div class="card-icons">
${icon(`tel:${esc(site.phone.tel)}`, PHONE, `${t(card.call)} ${esc(site.phone.display)}`)}
${icon(`mailto:${esc(site.email)}`, MAIL, `${t(card.email)} ${esc(site.email)}`)}
${icon(esc(site.linkedin), LINKEDIN_ICON, t(card.linkedin), ' rel="me noopener"')}
${icon(home, GLOBE, `${t(card.website)} gebbasoft.com`)}
    </div>
    <figure class="qr-box">${renderQr(lang)}<figcaption>${t(card.scan)}</figcaption></figure>
    <p class="card-lang"><a href="${otherHref}" lang="${other}" hreflang="${other}" data-lang-choice="${other}">${t(ui.switchTo)}</a></p>
  </article>
</main>
${analytics(t)}
</body>
</html>
`;
}
