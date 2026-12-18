# gebbasoft.com

Static site, English and Turkish, no dependencies. Needs Node 20 or newer.

```sh
npm run dev     # preview on http://localhost:4173, refresh after editing
npm run dev:lan # same, also reachable from phones on your network at http://<this-computer-ip>:4173
npm test        # checks links, translations and that private details stay out
npm run build   # writes dist/ and lists content that is still open
```

## Where to change things

| To change                                   | Edit               |
| ------------------------------------------- | ------------------ |
| Projects and their results                   | `content/work.mjs` |
| Headline, the panel beside it, delivered-results strip, services, industries, steps, quotes, technologies, about, contact | `content/site.mjs` |
| Layout                                      | `src/template.mjs` |
| Line drawings (and the one behind the page) | `src/figures/`, `src/figures.mjs`; `kernel.js` is the vendored [Hairline](https://github.com/lucasmarkes/hairline) engine (MIT) |
| Typeface (Schibsted Grotesk, OFL)           | `assets/fonts/`    |
| Colours and spacing                         | `src/styles.css`   |
| Logo files (each has a `-dark` twin)        | `assets/`          |
| Visitor statistics (Google Analytics measurement ID and the consent bar's wording; numbers are at analytics.google.com) | `content/site.mjs` |

Every text has an `en` and a `tr`. The build stops if one is missing.
The build also writes `/llms.txt`, a plain-text English copy of the page for AI tools, from the same content.

`/` is English. A browser whose first language is Turkish is sent on to `/tr/` (and `/card/` to `/tr/card/`),
unless the visitor has chosen English with the language switch. `/tr/` never sends anyone back.

## Adding a project

Add a block to `work` in `content/work.mjs`. The order in the file is the order on the page.
The first project with results is the case study: give it a `start` line; it shows 4 results and the
rest open on click. Other cards show one result (mark it `show: true`) and open them all on click. A project with no results gets no card (its client can still be named under an industry). To show its client under an industry,
add a client to `industries` in `content/site.mjs` (`work` is the project id; `logo` is a file in `assets/clients/`).

```js
{
  id: 'short-unique-name',
  client: 'Client name',
  partner: 'Contracting company',            // optional
  industry: { en: '...', tr: '...' },
  headline: { en: 'the result', tr: '...' },
  summary: { en: 'one line of context', tr: '...' },   // optional
  start: { en: 'where it started', tr: '...' },        // first project only
  outcomes: [
    { show: true, result: { en: 'what changed', tr: '...' }, how: { en: 'the work', tr: '...' } },
  ],
  tags: ['Java'],
},
```

A project may also take a `figure`, a line drawing: beside the headline on the case study, inside the opened card on any
other project. `kind` names the drawing: `split` (one application into four services) or `flow` (a workbench line with four
stations, one per step). `alt` describes it, `rest` is its caption at rest, `shut` the caption of `split` when it is one
application (`flow` has none), and `parts` names the four services or the four stations, which the caption shows under the
pointer. All but `kind` need `en` and `tr`. Each drawing is a script in `src/figures/`, registered in `src/figures.mjs`.

## Publishing (GitHub Pages)

One-time setup:

1. Create a GitHub repository and push `main` to it. On a free plan the repository must be public,
   so everything in it is readable by anyone. Private notes (`notes.local.mjs`) and the AI assistant's
   project rules (`CLAUDE.md`) are git-ignored for that reason.
2. Repository **Settings → Pages**: set Source to **GitHub Actions** and Custom domain to `gebbasoft.com`.
3. In Yandex DNS, change only the web records:
   - `@` A: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` CNAME: `<github-username>.github.io` (replaces the current `192.168.1.1` record)
   - Leave the `MX` and `TXT` (SPF) records as they are, or e-mail stops working.
4. When the certificate is ready, tick **Enforce HTTPS**.

After that, every push to `main` publishes the site.
