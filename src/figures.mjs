// The line figures. The build draws the still picture with the same code the page runs.
// Sources are in figures/: kernel.js is the Hairline engine (vendored, MIT), the others are ours.

import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = (name) => readFileSync(new URL(`figures/${name}`, import.meta.url), 'utf8');
/** Comment blocks and comment-only lines stay in the source, not in every visitor's page. */
const strip = (code) => code.replace(/^\s*\/\*[\s\S]*?\*\/\s*$/gm, '').replace(/^\s*\/\/.*$/gm, '').replace(/\n{2,}/g, '\n');

const MADE = { split: 'splitFigure', flow: 'flowFigure', bee: 'beeFigure' };
const sources = [read('kernel.js'), read('split.js'), read('flow.js'), read('bee.js')];

/** Adds or updates the paths of a figure's svg. */
const MOUNT = `function paintFigure(svg, list) {
  list.forEach(function (part, i) {
    var path = svg.children[i] || HL.mk('path', {}, svg);
    if (path.getAttribute('d') !== part.d) path.setAttribute('d', part.d);
    if (path.getAttribute('class') !== part.c) path.setAttribute('class', part.c);
  });
}
document.querySelectorAll('[data-figure]').forEach(function (el) {
  var figure = ({ ${Object.entries(MADE).map(([key, name]) => `${key}: ${name}`).join(', ')} })[el.getAttribute('data-figure')](HL);
  figure.mount(el, paintFigure);
  el.classList.add('is-live');
});`;

const [kernel, ...figures] = sources;
// The licence line stays with the engine wherever it is served.
const SCRIPT = [kernel.split('\n')[0], strip(kernel.slice(kernel.indexOf('\n'))), ...figures.map(strip), MOUNT].join('\n');

/** The inline script that brings the figures to life. Goes once, after them. */
export const figureScript = `<script>\n${SCRIPT}\n</script>`;

const context = runInNewContext(`${sources.join('\n')}\n;({ HL, ${Object.values(MADE).join(', ')} })`, {});

/** The bee without the ground under it, for the large drawing behind the page. */
export function markPaths() {
  return context.beeFigure(context.HL).shape().filter((part) => !part.c.includes('dash')).map((part) => `<path class="${part.c}" d="${part.d}"/>`).join('');
}

/** A figure at rest, as the paths of its svg. */
export function stillPaths(kind) {
  // Every path is kept, so the page's script finds them in the same order.
  return context[MADE[kind]](context.HL).shape().map((part) => `<path class="${part.c}" d="${part.d}"/>`).join('');
}
