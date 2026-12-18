import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { services, stats } from '../content/site.mjs';
import { work } from '../content/work.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const pages = ['index.html', 'tr/index.html'];
const read = (page) => readFileSync(join(dist, page), 'utf8');
// Private notes exist only on the owner's machine (git-ignored); the check is skipped where they do not.
// `privateTerms` (also there) lists things that must never reach the site or a tracked file; the terms stay out of this repo.
const { notes = {}, privateTerms = [] } = await import('../notes.local.mjs').catch(() => ({}));

before(() => execFileSync(process.execPath, [join(root, 'build.mjs')]));

test('every project with results has a card, and every client is still named, in both languages', () => {
  for (const page of pages) {
    const html = read(page);
    for (const item of work) {
      if (item.outcomes.length) assert.ok(html.includes(`id="${item.id}"`), `${item.id} missing from ${page}`);
      else assert.ok(!html.includes(`id="${item.id}"`), `${item.id} has no results and should have no card`);
    }
    assert.doesNotMatch(html, /More work|Diğer çalışmalar/, `${page}: the "More work" list was removed`);
    for (const client of ['Ryan', 'UnitedHealth', 'Stockpile']) assert.ok(html.includes(client), `${client} should still be named under industries in ${page}`);
  }
});

test('every local link and asset exists', () => {
  for (const page of pages) {
    const html = read(page);
    for (const [, target] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
      if (/^(https?:|mailto:|tel:)/.test(target)) continue;
      if (target.startsWith('#')) {
        assert.ok(html.includes(`id="${target.slice(1)}"`), `${page}: no element for ${target}`);
        continue;
      }
      let file = join(dist, dirname(page), target);
      if (target.endsWith('/')) file = join(file, 'index.html');
      assert.ok(existsSync(file), `${page}: broken link ${target}`);
    }
  }
});

test('every page offers light and dark mode', () => {
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /data-theme-toggle/, `${page}: no theme switch`);
    assert.match(html, /logo-dark\.png/, `${page}: no dark logo`);
  }
  assert.match(read('assets/styles.css'), /light-dark\(/);
});

test('the home pages offer a way back to the top', () => {
  for (const [page, label] of [['index.html', 'Back to top'], ['tr/index.html', 'Başa dön']]) {
    assert.match(read(page), new RegExp(`<a class="to-top" href="#main" aria-label="${label}"`), `${page}: back-to-top link`);
  }
});

test('the founding year is shown', () => {
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /<dd>2018<\/dd>/, `${page}: no founding year in About`);
    assert.match(html, /© 2018 Gebbasoft/, `${page}: footer should show the founding year alone, not a range`);
  }
});

test('the first screen leads with AI readiness, then results, and names no technology or tool', () => {
  for (const page of pages) {
    const html = read(page);
    const hero = html.slice(html.indexOf('<section class="hero">'), html.indexOf('<section id="industries"'));
    const heading = hero.match(/<h1>(.*?)<\/h1>/s)?.[1] ?? '';
    const title = html.match(/<title>(.*?)<\/title>/s)[1];
    const description = html.match(/<meta name="description" content="([^"]*)"/)[1];
    assert.ok(heading, `${page}: no headline`);
    // Owner, 2026-12-18: the headline ends in "tested PR", and the lead says testing is done the way a person would do it.
    assert.match(heading, page === 'index.html' ? /tested PR$/ : /test edilmiş PR’a$/, `${page}: the headline ends in "tested PR"`);
    assert.match(hero, page === 'index.html' ? /the way a person would/ : /bir insanın yapacağı gibi/, `${page}: the lead says the testing is done the way a person would`);
    // AI readiness is the primary offer (owner, 2026-12-18, replacing the 2026-12-08 rule that kept AI out of these three).
    for (const text of [title, description, heading]) assert.match(text, page === 'index.html' ? /\bAI\b/ : /[Yy]apay [Zz]ek/, `${page}: AI readiness leads the title, description and headline`);
    assert.match(hero, /class="ready[" ]/, `${page}: no panel beside the headline`);
    assert.match(hero, /class="ledger[" ]/, `${page}: no delivered results under the headline`);
    assert.doesNotMatch(hero, /CVE/, `${page}: the CVE count is not shown on the first screen (owner, 2026-12-06)`);
    assert.doesNotMatch(hero, /\b(Java|Spring|EJB|Docker|Azure|Kubernetes|Claude|ChatGPT|OpenAI|GPT|LLM)\b/, `${page}: technology or tool name on the first screen`);
  }
});

test('an unconfirmed vulnerability count is never shown, and the removed AI section stays off', () => {
  for (const page of pages) {
    const html = read(page);
    assert.doesNotMatch(html, /200\+|200’den|CVEs eliminated/, `${page}: the 200+ CVE figure could not be confirmed (owner, 2026-12-06)`);
    assert.doesNotMatch(html, /<section id="ai"/, `${page}: the owner removed this section (2026-12-07)`);
  }
});

test('AI readiness is the first and the only featured service (owner, 2026-12-18)', () => {
  assert.equal(services[0].title.en, 'AI readiness');
  assert.equal(services[0].featured, true);
  assert.deepEqual(services.filter((s) => s.featured).map((s) => s.title.en), ['AI readiness'], 'only one featured service');
  assert.ok(!services.some((s) => s.title.en === 'AI adoption'), 'AI adoption is folded into AI readiness');
  for (const [page, name] of [['index.html', 'AI readiness'], ['tr/index.html', 'Yapay zekâ hazırlığı']]) {
    const html = read(page);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
    const company = graph.find((node) => node['@type'] === 'ProfessionalService');
    assert.equal(company.hasOfferCatalog.itemListElement[0].itemOffered.name, name, `${page}: first offer in structured data`);
    assert.match(html, new RegExp(`<li class="featured-service"><h3>${name}</h3>`), `${page}: featured service on the page`);
  }
});

test('search basics: titles, descriptions, canonical, hreflang, social tags, structured data, sitemap', () => {
  const titles = new Set();
  for (const page of pages) {
    const html = read(page);
    const title = html.match(/<title>(.*?)<\/title>/s)[1];
    titles.add(title);
    assert.ok(title.length >= 30 && title.length <= 70, `${page}: title is ${title.length} characters`);
    const description = html.match(/<meta name="description" content="([^"]*)"/)[1];
    assert.ok(description.length >= 80 && description.length <= 180, `${page}: description is ${description.length} characters`);
    assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, `${page}: exactly one h1`);
    assert.match(html, /<link rel="canonical" href="https:\/\/gebbasoft\.com\//, `${page}: canonical`);
    for (const lang of ['en', 'tr', 'x-default']) assert.match(html, new RegExp(`hreflang="${lang}"`), `${page}: hreflang ${lang}`);
    for (const tag of ['og:site_name', 'og:locale', 'og:image:alt', 'twitter:title', 'twitter:image']) assert.ok(html.includes(tag), `${page}: ${tag}`);
    assert.match(html, /property="og:image" content="https:\/\/gebbasoft\.com\/assets\/og\.jpg"/, `${page}: absolute og:image`);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
    const company = graph.find((node) => node['@type'] === 'ProfessionalService');
    assert.ok(company?.hasOfferCatalog.itemListElement.length >= 5, `${page}: services in structured data`);
    assert.ok(graph.some((node) => node['@type'] === 'WebSite'), `${page}: WebSite in structured data`);
    // The owner wants searches for the brand and the founder's name to find this site (2026-12-06).
    assert.ok(title.startsWith('Gebbasoft'), `${page}: the title starts with the brand`);
    assert.ok(description.includes('Murat Can Sayılgan'), `${page}: the description names the founder`);
    assert.ok(company.alternateName.includes('Gebba'), `${page}: company alias`);
    const founder = graph.find((node) => node['@type'] === 'Person');
    assert.ok(founder?.name === 'Murat Can Sayılgan' && founder.alternateName.includes('Murat Can Sayilgan'), `${page}: founder identity`);
    assert.ok(founder.sameAs.some((url) => url.includes('linkedin.com/in/msayilgan')), `${page}: founder profile link`);
  }
  assert.equal(titles.size, pages.length, 'every page has its own title');
  const sitemap = read('sitemap.xml');
  for (const url of ['https://gebbasoft.com/', 'https://gebbasoft.com/tr/']) assert.ok(sitemap.includes(`<loc>${url}</loc>`), `sitemap lists ${url}`);
  assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/, 'sitemap has a last-modified date');
  assert.match(sitemap, /hreflang="tr"/, 'sitemap links the language versions');
  assert.match(read('404.html'), /noindex/, 'the 404 page stays out of search');
  assert.match(read('robots.txt'), /Sitemap: https:\/\/gebbasoft\.com\/sitemap\.xml/, 'robots.txt points to the sitemap');
});

test('Borusan CAT is shown as a partner in Industries too', () => {
  for (const page of pages) {
    const industries = read(page).match(/<section id="industries"[\s\S]*?<\/section>/)[0];
    assert.match(industries, /<span class="badge tile-badge">[^<]*<\/span><(a|span) class="logo-tile"[^>]*>(<img src="[^"]*borusan-cat\.svg")/, `${page}: partner label above the Borusan CAT logo`);
  }
});

test('Borusan CAT is shown as a partner, in both languages', () => {
  assert.match(read('index.html'), /class="badge">Our partner<\/span>/, 'English partner badge');
  assert.match(read('tr/index.html'), /class="badge">İş ortağımız<\/span>/, 'Turkish partner badge');
});

test('the AI-readiness case study leads the work, with a single partner badge (owner, 2026-12-18)', () => {
  const [first, second] = work.filter((item) => item.outcomes.length);
  assert.equal(first.id, 'borusan-cat-ai-readiness');
  assert.equal(first.ourPartner, true);
  assert.ok(first.start, 'a case study says where it started');
  assert.ok(first.outcomes.length >= 5, 'a case study has results behind the first four');
  assert.equal(second.id, 'borusan-cat', 'the modernisation stays, as the second card');
  assert.ok(!second.ourPartner, 'one partner badge per client');
  assert.equal(stats[0].work, 'borusan-cat-ai-readiness', 'the first tile of the strip is the AI result');
  // The claims stay within what the tooling does (final review, 2026-12-18): a thin ticket first goes through the refine step,
  // every pull request is not covered (only the ones the commands open), the push hook is per clone, guidance exists per main module.
  assert.doesNotMatch(first.headline.en, /thin/i, 'the headline does not say a thin ticket goes straight through');
  assert.doesNotMatch(first.headline.tr, /\bince\b/i, 'same in Turkish');
  const claims = first.outcomes.map((o) => `${o.result.en} ${o.how.en}`).join(' ');
  assert.doesNotMatch(claims, /every pull request|before every push|knows each part|are never copied/i, 'no overstated claim about the tooling');
  for (const page of pages) {
    const html = read(page);
    assert.ok(html.indexOf('id="borusan-cat-ai-readiness"') < html.indexOf('id="borusan-cat"'), `${page}: the AI case study comes first`);
    assert.equal((html.match(/class="badge">/g) ?? []).length, 1, `${page}: one partner badge on the cards`);
  }
});

test('the four-services line figure stays, inside the modernisation card (owner, 2026-12-18)', () => {
  for (const page of pages) {
    const html = read(page);
    assert.equal((html.match(/data-figure="split"/g) ?? []).length, 1, `${page}: exactly one four-services figure`);
    const card = html.match(/<article class="case" id="borusan-cat">[\s\S]*?<\/article>/)?.[0] ?? '';
    assert.match(card, /data-figure="split"/, `${page}: the figure sits in the Borusan CAT modernisation card`);
  }
});

test('nothing from the client\u2019s internals reaches the page (ticket numbers, VPN, and every private term)', () => {
  for (const page of [...pages, 'llms.txt']) {
    assert.doesNotMatch(read(page), /WEK-\d+|\bVPN\b/i, `${page}: client-internal detail`);
    privateTerms.forEach((term, i) => assert.doesNotMatch(read(page), new RegExp(term, 'i'), `${page}: private term #${i + 1}`));
  }
});

test('the AI case study carries a flow figure of its four stations, beside its headline (owner, 2026-12-18)', () => {
  const [first] = work.filter((item) => item.outcomes.length);
  assert.equal(first.figure?.kind, 'flow', 'the first project has a flow figure');
  assert.equal(first.figure.parts.length, 4, 'four stations: ticket, implement, test, pull request');
  const stations = { 'index.html': ['Ticket', 'Implement', 'Test', 'Pull request'], 'tr/index.html': ['İş kaydı', 'Geliştirme', 'Test', 'Pull request'] };
  for (const page of pages) {
    const html = read(page);
    assert.equal((html.match(/data-figure="flow"/g) ?? []).length, 1, `${page}: exactly one flow figure`);
    const lead = html.match(/<article class="case featured" id="borusan-cat-ai-readiness">[\s\S]*?<div class="changed">/)?.[0] ?? '';
    const figure = lead.match(/<figure class="fig" data-figure="flow"[\s\S]*?<\/figure>/)?.[0] ?? '';
    assert.ok(figure, `${page}: the figure sits in the case study's lead, beside the headline`);
    for (const name of stations[page]) assert.ok(figure.includes(name), `${page}: the figure names the station "${name}"`);
    assert.ok((figure.match(/<path /g) ?? []).length >= 30, `${page}: the still picture is drawn without scripting`);
    assert.doesNotMatch(figure, /<text|<tspan/, `${page}: no words inside the drawing`);
  }
});

test('no tracked file holds a private term from notes.local.mjs (tracker host, key files, colleagues)', () => {
  if (!privateTerms.length) return; // the list lives only on the owner's machine
  const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: root }).toString().split('\0').filter((file) => /\.(mjs|js|md|css|json|ya?ml|html|txt|xml|svg)$/.test(file));
  privateTerms.forEach((term, i) => {
    for (const file of tracked) assert.doesNotMatch(readFileSync(join(root, file), 'utf8'), new RegExp(term, 'i'), `${file}: holds private term #${i + 1}`);
  });
});

test('llms.txt shows a "where it started" line only for the case study, as the page does', () => {
  const text = read('llms.txt');
  assert.equal((text.match(/^Where it started: /gm) ?? []).length, 1, 'one start line, for the case study');
  assert.equal((text.match(/^What we took on: /gm) ?? []).length, 1, 'one "what we took on" label, for the case study');
  for (const page of pages) assert.equal((read(page).match(/<h4>(Where it started|Başlangıç noktası)<\/h4>/g) ?? []).length, 1, `${page}: one start block`);
});

test('llms.txt follows the format and carries the page content', () => {
  const text = read('llms.txt');
  assert.match(text, /^# Gebbasoft\n\n> \S/, 'a title, then the summary');
  for (const item of work) assert.equal(text.includes(`: ${item.headline.en}\n`), item.outcomes.length > 0, `${item.id}: listed only when it has results`);
  const links = text.slice(text.indexOf('\n## '));
  assert.ok(links.split('\n').filter(Boolean).every((line) => /^(## |- \[[^\]]+\]\(https:\/\/)/.test(line)), '"##" sections hold only links');
  assert.match(text, /^- NDA protected: your code and data stay yours \(every engagement\)$/m);
  assert.doesNotMatch(text, /Avea|200\+|&amp;|&#39;/);
});

test('private details and internal notes stay off the site', () => {
  for (const page of [...pages, 'llms.txt']) {
    const html = read(page);
    // The owner asked for this one number to be shown (2026-12-06); any other phone number is private.
    const phones = [...html.matchAll(/tel:\+?[\d]+|\+90[\s\d]{8,}/g)].map(([m]) => m.replace(/\D/g, ''));
    assert.ok(phones.length && phones.every((p) => p === '905423172004'), `${page}: only the owner's published number may appear`);
    assert.doesNotMatch(html, /@gmail\.com/, 'personal e-mail');
    assert.doesNotMatch(html, /\bundefined\b|\[object Object\]/, 'rendering error');
    for (const [id, note] of Object.entries(notes)) assert.ok(!html.includes(note), `${id}: private note leaked`);
  }
});

test('the digital business card and its vCard exist in both languages', () => {
  const vcf = read('murat-can-sayilgan.vcf');
  assert.match(vcf, /^BEGIN:VCARD\r\nVERSION:3\.0\r\n/);
  assert.match(vcf, /FN:Murat Can Sayılgan/);
  assert.match(vcf, /TEL;TYPE=VOICE:\+90 542 317 2004/);
  assert.match(vcf, /END:VCARD\r\n$/);
  for (const page of ['card/index.html', 'tr/card/index.html']) {
    const html = read(page);
    assert.match(html, /href="[^"]*murat-can-sayilgan\.vcf" download/, `${page}: save-contact link`);
    assert.match(html, /href="tel:\+905423172004"/, `${page}: call link`);
    assert.match(html, /noindex/, `${page}: the card stays out of search`);
    for (const [, target] of html.matchAll(/(?:href|src)="([^"#]*)"/g)) {
      if (!target || /^(https?:|mailto:|tel:)/.test(target)) continue;
      let file = join(dist, dirname(page), target);
      if (target.endsWith('/')) file = join(file, 'index.html');
      assert.ok(existsSync(file), `${page}: broken link ${target}`);
    }
  }
});

const everyPage = [...pages, 'card/index.html', 'tr/card/index.html', '404.html'];
const analyticsScript = (page) => [...read(page).matchAll(/<script>([\s\S]*?)<\/script>/g)].map(([, code]) => code).filter((code) => code.includes('googletagmanager'));

test('every page asks before Google Analytics, and loads nothing from it by itself', () => {
  for (const page of everyPage) {
    const html = read(page);
    assert.doesNotMatch(html, /cloudflareinsights/, `${page}: Cloudflare analytics was replaced`);
    assert.doesNotMatch(html, /<script[^>]*\ssrc=/, `${page}: no outside script before consent`);
    assert.equal((html.match(/<div class="consent" data-consent [^>]*hidden>/g) ?? []).length, 1, `${page}: one consent bar`);
    for (const answer of ['yes', 'no']) assert.ok(html.includes(`data-consent-choice="${answer}"`), `${page}: "${answer}" button`);
    assert.equal(analyticsScript(page).length, 1, `${page}: one analytics script`);
    assert.match(analyticsScript(page)[0], /var id = "G-[A-Z0-9]+"/, `${page}: measurement ID`);
  }
  for (const page of pages) assert.match(read(page), /<footer>[\s\S]*data-consent-open[\s\S]*<\/footer>/, `${page}: the answer can be changed`);
});

/** Runs the built script against a stand-in page and reports what it did. */
function visit({ hostname = 'gebbasoft.com', stored = null } = {}) {
  const store = new Map(stored ? [['analytics', stored]] : []);
  const loaded = [], listeners = {}, bar = { hidden: true }, cookies = [];
  const page = {
    location: { hostname },
    localStorage: { getItem: (key) => store.get(key) ?? null, setItem: (key, value) => store.set(key, value) },
    addEventListener: () => {},
    document: {
      querySelector: () => bar,
      createElement: () => ({}),
      head: { appendChild: (tag) => loaded.push(tag.src) },
      addEventListener: (type, listener) => { listeners[type] = listener; },
      set cookie(value) { cookies.push(value); },
    },
  };
  page.window = page;
  runInNewContext(analyticsScript('index.html')[0], page);
  const click = (selector, answer) => listeners.click({ target: { closest: (wanted) => (wanted === selector ? { getAttribute: () => answer } : null) } });
  return { page, bar, loaded, cookies, store, answer: (value) => click('[data-consent-choice]', value), reopen: () => click('[data-consent-open]') };
}

test('Google Analytics loads only after a yes, only on the live site, and can be turned off again', () => {
  const tag = /^https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-/;
  const first = visit();
  assert.equal(first.bar.hidden, false, 'a new visitor is asked');
  assert.equal(first.loaded.length, 0, 'nothing loads before an answer');
  first.answer('yes');
  assert.equal(first.bar.hidden, true);
  assert.equal(first.loaded.length, 1);
  assert.match(first.loaded[0], tag);
  assert.equal(first.store.get('analytics'), 'yes');

  first.reopen();
  assert.equal(first.bar.hidden, false, 'the question can be reopened');
  first.answer('no');
  assert.equal(first.page[`ga-disable-${first.loaded[0].split('=')[1]}`], true, 'counting stops');
  assert.ok(first.cookies.some((cookie) => cookie.startsWith('_ga=; Max-Age=0')), 'the cookie is removed');

  const declined = visit();
  declined.answer('no');
  assert.equal(declined.loaded.length, 0);
  assert.equal(visit({ stored: 'no' }).bar.hidden, true, 'not asked twice');
  assert.equal(visit({ stored: 'yes' }).loaded.length, 1, 'a returning visitor who said yes is counted');
  assert.equal(visit({ stored: 'yes', hostname: 'www.gebbasoft.com' }).loaded.length, 1);
  for (const hostname of ['localhost', '192.168.1.5', 'notgebbasoft.com']) assert.equal(visit({ stored: 'yes', hostname }).loaded.length, 0, `${hostname} is not counted`);
});

test('the card shows a QR code, and the printable QR file is a standalone SVG', () => {
  for (const page of ['card/index.html', 'tr/card/index.html']) assert.match(read(page), /<svg class="qr"[^>]*role="img"/, `${page}: QR code`);
  assert.match(read('murat-can-sayilgan-qr.svg'), /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, 'printable QR file');
});

/** Runs a page's language script against a stand-in browser; reports where it sent the visitor. */
function arrive(page, { languages = ['en-US'], saved = null, referrer = '', hash = '' } = {}) {
  const script = [...read(page).matchAll(/<script>([\s\S]*?)<\/script>/g)].map(([, code]) => code).find((code) => code.includes('data-lang-choice'));
  const store = new Map(saved ? [['lang', saved]] : []);
  const result = { sentTo: null, store };
  let click;
  runInNewContext(script, {
    navigator: { languages, language: languages[0] },
    localStorage: { getItem: (key) => store.get(key) ?? null, setItem: (key, value) => store.set(key, value) },
    location: { origin: 'https://gebbasoft.com', search: '', hash, replace: (to) => { result.sentTo = to; } },
    document: { referrer, addEventListener: (type, listener) => { click = listener; } },
  });
  result.choose = (value) => click({ target: { closest: () => ({ getAttribute: () => value }) } });
  return result;
}

test('a browser set to Turkish gets the Turkish page; every other language gets English', () => {
  assert.match(read('index.html'), /<html lang="en">/);
  assert.match(read('tr/index.html'), /<html lang="tr">/);
  const turkish = ['tr-TR', 'en-US'];
  assert.equal(arrive('index.html', { languages: turkish }).sentTo, 'tr/');
  assert.equal(arrive('index.html', { languages: ['tr'] }).sentTo, 'tr/');
  assert.equal(arrive('index.html', { languages: turkish, hash: '#work' }).sentTo, 'tr/#work', 'the section asked for is kept');
  assert.equal(arrive('index.html', { languages: turkish, referrer: 'https://www.google.com/' }).sentTo, 'tr/');
  assert.equal(arrive('card/index.html', { languages: turkish }).sentTo, '../tr/card/');
  for (const languages of [['en-US'], ['de-DE'], ['ar-SA'], ['en-US', 'tr-TR']]) {
    assert.equal(arrive('index.html', { languages }).sentTo, null, `${languages}: English`);
  }
  for (const page of ['tr/index.html', 'tr/card/index.html', '404.html']) assert.equal(arrive(page, { languages: turkish }).sentTo, null, `${page}: moves nobody`);
});

test('choosing English is respected, and nothing moves a visitor who is already inside the site', () => {
  const turkish = ['tr-TR'];
  const visit = arrive('tr/index.html', { languages: turkish });
  visit.choose('en');
  assert.equal(visit.store.get('lang'), 'en', 'the choice is remembered');
  assert.equal(arrive('index.html', { languages: turkish, saved: 'en' }).sentTo, null);
  assert.equal(arrive('index.html', { languages: turkish, saved: 'tr' }).sentTo, 'tr/', 'choosing Turkish again restores it');
  // Without storage, coming from the Turkish page still counts as a choice.
  assert.equal(arrive('index.html', { languages: turkish, referrer: 'https://gebbasoft.com/tr/' }).sentTo, null);
  for (const page of everyPage) assert.match(read(page), /<a [^>]*data-lang-choice="(en|tr)"/, `${page}: the switch records the choice`);
});

test('a page is dark only when the system asks for it, unless the visitor chose otherwise', () => {
  for (const page of everyPage) {
    const script = [...read(page).matchAll(/<script>([\s\S]*?)<\/script>/g)].map(([, code]) => code).find((code) => code.includes('prefers-color-scheme'));
    const themeOnLoad = (systemDark, saved = null) => {
      const root = { dataset: {} };
      runInNewContext(script, {
        document: { documentElement: root, addEventListener: () => {} },
        matchMedia: (query) => ({ matches: query === '(prefers-color-scheme: dark)' && systemDark, addEventListener: () => {} }),
        localStorage: { getItem: () => saved, setItem: () => {} },
        addEventListener: () => {},
      });
      return root.dataset.theme;
    };
    assert.equal(themeOnLoad(false), 'light', `${page}: light system`);
    assert.equal(themeOnLoad(true), 'dark', `${page}: dark system`);
    assert.equal(themeOnLoad(true, 'light'), 'light', `${page}: the visitor chose light`);
    assert.equal(themeOnLoad(false, 'dark'), 'dark', `${page}: the visitor chose dark`);
  }
  // Without scripting the stylesheet follows the system.
  assert.match(read('assets/styles.css'), /color-scheme: light dark;/);
});
