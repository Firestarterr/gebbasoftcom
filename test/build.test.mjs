import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { work } from '../content/work.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const pages = ['index.html', 'tr/index.html'];
const read = (page) => readFileSync(join(dist, page), 'utf8');
// Private notes exist only on the owner's machine (git-ignored); the check is skipped where they do not.
const { notes = {} } = await import('../notes.local.mjs').catch(() => ({}));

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
      if (/^(https?:|mailto:)/.test(target)) continue;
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
    assert.match(heading, /\bAI\b|yapay zek/i, `${page}: the headline should be about AI`);
    assert.match(hero, /class="ready"/, `${page}: no AI readiness panel`);
    assert.match(hero, /class="ledger[" ]/, `${page}: no delivered results under the headline`);
    assert.doesNotMatch(hero, /CVE/, `${page}: the CVE count is not shown on the first screen (owner, 2026-12-06)`);
    assert.doesNotMatch(hero, /\b(Java|Spring|EJB|Docker|Azure|Kubernetes|Claude|ChatGPT|OpenAI|GPT|LLM)\b/, `${page}: technology or tool name on the first screen`);
  }
});

test('an unconfirmed vulnerability count is never shown, and the AI section is there', () => {
  for (const page of pages) {
    const html = read(page);
    assert.doesNotMatch(html, /200\+|200’den|CVEs eliminated/, `${page}: the 200+ CVE figure could not be confirmed (owner, 2026-12-06)`);
    assert.match(html, /<section id="ai"/, `${page}: no AI section`);
  }
});

test('private details and internal notes stay off the site', () => {
  for (const page of pages) {
    const html = read(page);
    assert.doesNotMatch(html, /tel:|\+90[\s\d]{8,}/, 'phone number');
    assert.doesNotMatch(html, /@gmail\.com/, 'personal e-mail');
    assert.doesNotMatch(html, /\bundefined\b|\[object Object\]/, 'rendering error');
    for (const [id, note] of Object.entries(notes)) assert.ok(!html.includes(note), `${id}: private note leaked`);
  }
});
