// Builds the static site into dist/. No dependencies.

import { execFileSync } from 'node:child_process';
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import * as siteContent from './content/site.mjs';
import * as workContent from './content/work.mjs';
import { LANGS, PATHS, renderPage, renderNotFound, renderCard, renderVcard, renderQr, renderLlms } from './src/template.mjs';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));

/** Returns the location of every localised value that lacks a language. */
function missingTranslations(value, trail) {
  if (value === null || typeof value !== 'object') return [];
  if (!Array.isArray(value) && LANGS.some((lang) => lang in value)) {
    return LANGS.filter((lang) => typeof value[lang] !== 'string')
      .map((lang) => `${trail} has no "${lang}" text`);
  }
  return Object.entries(value).flatMap(([key, child]) => missingTranslations(child, `${trail}.${value[key]?.id ?? key}`));
}

const problems = [
  ...missingTranslations({ ...siteContent }, 'site'),
  ...missingTranslations({ ...workContent }, 'work'),
];
if (problems.length) {
  console.error(`Build stopped:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}

const dist = here('./dist/');
await rm(dist, { recursive: true, force: true });
await mkdir(`${dist}assets`, { recursive: true });

await cp(here('./assets/'), `${dist}assets`, { recursive: true, filter: (src) => !src.endsWith('.DS_Store') });
await cp(here('./src/styles.css'), `${dist}assets/styles.css`);
await cp(here('./static/'), dist, { recursive: true, filter: (src) => !src.endsWith('.DS_Store') });

for (const lang of LANGS) {
  await mkdir(`${dist}${PATHS[lang]}`, { recursive: true });
  await writeFile(`${dist}${PATHS[lang]}index.html`, renderPage(lang));
}
await writeFile(`${dist}404.html`, renderNotFound());
for (const lang of LANGS) {
  await mkdir(`${dist}${PATHS[lang]}card`, { recursive: true });
  await writeFile(`${dist}${PATHS[lang]}card/index.html`, renderCard(lang));
}
await writeFile(`${dist}${siteContent.card.vcfFile}`, renderVcard());
// The same code as a file for the printed card; xmlns makes it a standalone SVG.
await writeFile(`${dist}${siteContent.card.qrFile}`, renderQr('en').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" '));

const { url } = siteContent.site;
await writeFile(`${dist}llms.txt`, renderLlms());
await writeFile(`${dist}robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n`);
// The date of the last commit is when the content last changed; fall back to today outside a git checkout.
let lastmod = new Date().toISOString().slice(0, 10);
try {
  lastmod = execFileSync('git', ['log', '-1', '--format=%cs'], { cwd: here('./'), encoding: 'utf8' }).trim() || lastmod;
} catch { /* not a git checkout */ }
const alternates = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url}/${PATHS[l]}"/>`).join('\n');
await writeFile(
  `${dist}sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${LANGS.map(
    (lang) => `  <url>\n    <loc>${url}/${PATHS[lang]}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`,
  ).join('\n')}\n</urlset>\n`,
);

console.log('Built dist/ (English at /, Turkish at /tr/).');
// Private open questions live in notes.local.mjs, which is git-ignored and never published.
const { notes = {} } = await import('./notes.local.mjs').catch(() => ({}));
if (Object.keys(notes).length) {
  console.log(`\nContent still open:\n${Object.entries(notes).map(([id, note]) => `  - ${id}: ${note}`).join('\n')}`);
}
