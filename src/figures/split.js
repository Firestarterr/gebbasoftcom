// "One application into four services": the Borusan CAT result as an object.
// A plain script, not a module: the build runs it once for the still picture in the HTML,
// and the page runs the same code to move it. Engine: kernel.js (HL).
function splitFigure(HL) {
  const { Cam, clamp, facing, fit, lerp, open, poly, proj, prism, ringAt, rings, rrect, circ, seg, spring, stepS, tween, tset, tval, tdone, unproj } = HL;

  const W = 56; // one quarter's side
  const H = 30; // block height
  const SHUT = 1; // gap when it is one application
  const REST = 15; // gap with nobody pointing at it
  const FAR = 34; // gap when it is four services
  const LIFT = 14; // how far the picked service rises

  const C = Cam(45, 0.5, 1.62);
  const reach = W + FAR / 2;
  fit(C, [[-reach, -reach, 0], [reach, reach, 0], [reach, -reach, 0], [-reach, reach, 0], [-reach, -reach, H + LIFT + 8]], 200, 164);
  const P = proj(C), front = facing(C);

  // Back to front. `at` is the quarter's side of the centre; `part` is its index in the labels.
  const quarters = [
    { at: [-1, -1], part: 1 }, // admin portal
    { at: [1, -1], part: 3 }, // web backend
    { at: [-1, 1], part: 2 }, // background processing
    { at: [1, 1], part: 0 }, // mobile API
  ];
  const origin = ([sx, sy], gap) => [sx < 0 ? -W - gap / 2 : gap / 2, sy < 0 ? -W - gap / 2 : gap / 2];

  /** A rounded solid standing on z0: silhouette, then its dim top edge. */
  function box(out, x0, y0, x1, y1, r, z0, h, cls) {
    const [ring, inner] = rings(x0, y0, x1, y1, r, 1.4);
    const q = prism(P, front, ring, inner, z0, z0 + h);
    out.push({ d: q.sil, c: cls }, { d: q.crease, c: 'nf lo' });
  }
  const line = (out, a, b, z, c = 'nf') => out.push({ d: seg(P(a[0], a[1], z), P(b[0], b[1], z)), c });
  const flat = (out, ring, z, c) => out.push({ d: poly(ringAt(P, ring, z)), c });

  // What makes each service recognisable, drawn on its top face. x, y: the quarter's far corner.
  const reliefs = [
    // mobile API: a phone lying on the block
    (out, x, y, z) => {
      box(out, x + 18, y + 10, x + 38, y + 46, 5, z, 5, 'sil');
      flat(out, rrect(x + 21, y + 15, x + 35, y + 39, 2), z + 5, 'nf');
      line(out, [x + 25, y + 43], [x + 31, y + 43], z + 5);
    },
    // admin portal: three sliders
    (out, x, y, z) => {
      [[14, 0.3], [28, 0.68], [42, 0.46]].forEach(([v, at]) => {
        line(out, [x + 10, y + v], [x + 46, y + v], z, 'nf lo');
        const u = lerp(x + 13, x + 43, at);
        box(out, u - 4, y + v - 4, u + 4, y + v + 4, 3, z, 5, 'sil');
      });
    },
    // background processing: a wheel with spokes
    (out, x, y, z) => {
      const cx = x + 28, cy = y + 28, wheel = circ(18, 40).map((s) => ({ ...s, u: s.u + cx, v: s.v + cy }));
      const q = prism(P, front, wheel, null, z, z + 7);
      out.push({ d: q.sil, c: 'sil' });
      flat(out, wheel, z + 7, 'nf');
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        line(out, [cx + 6 * Math.cos(a), cy + 6 * Math.sin(a)], [cx + 15 * Math.cos(a), cy + 15 * Math.sin(a)], z + 7, 'nf lo');
      }
      flat(out, circ(6, 24).map((s) => ({ ...s, u: s.u + cx, v: s.v + cy })), z + 7, 'nf');
    },
    // web backend: three server blades
    (out, x, y, z) => {
      [10, 24, 38].forEach((v) => {
        box(out, x + 9, y + v, x + 47, y + v + 9, 3, z, 5, 'sil');
        line(out, [x + 14, y + v + 4.5], [x + 30, y + v + 4.5], z + 5, 'nf lo');
      });
    },
  ];

  /** The whole drawing, as paths in paint order. The count and order never change. */
  function shape({ gap = REST, lifts = [0, 0, 0, 0], bright = 0 } = {}) {
    const out = [{ d: open([[-W, -W], [W, -W], [W, W], [-W, W], [-W, -W]].map(([x, y]) => P(x, y, 0))), c: 'nf dash lo' }];
    quarters.forEach(({ at, part }) => {
      const [x, y] = origin(at, gap), z = lifts[part];
      box(out, x, y, x + W, y + W, 6, z, H, part === bright ? 'sil hi' : 'sil');
      reliefs[part](out, x, y, z + H);
    });
    return out;
  }

  /** Follows the pointer: at the left edge it is one application, further in it is four services. */
  function mount(el, paint) {
    const stage = el.querySelector('[data-stage]'), svg = stage.querySelector('svg'), read = el.querySelector('[data-read]');
    const names = JSON.parse(el.dataset.parts);
    const gap = spring(REST, { eps: 0.05 });
    const lifts = names.map(() => tween(0));
    let picked = -1;

    const say = (text) => { if (read.textContent !== text) read.textContent = text; };
    function pick(part) {
      if (part === picked) return;
      picked = part;
      const now = performance.now();
      lifts.forEach((lift, i) => tset(lift, i === part ? LIFT : 0, now, 0));
    }

    const board = HL.register(stage, (dt, now) => {
      let moving = stepS(gap, dt);
      paint(svg, shape({ gap: gap.x, lifts: lifts.map((l) => tval(l, now)), bright: Math.max(picked, 0) }));
      if (lifts.some((l) => !tdone(l, now))) moving = true;
      return moving;
    });

    HL.pointer(stage, {
      move: ([sx, sy]) => {
        gap.t = lerp(SHUT, FAR, clamp((sx - 40) / 80, 0, 1));
        // Picked against where the quarters are heading, never where they are drawn now.
        const [x, y] = unproj(C, sx, sy, H);
        const reachNow = W + gap.t / 2;
        const inside = Math.abs(x) < reachNow && Math.abs(y) < reachNow;
        const open4 = gap.t > 9;
        const hit = inside && open4 ? quarters.find(({ at }) => (x < 0 ? -1 : 1) === at[0] && (y < 0 ? -1 : 1) === at[1]).part : -1;
        pick(hit);
        say(!open4 ? el.dataset.shut : hit < 0 ? el.dataset.rest : names[hit]);
        board.wake();
      },
      leave: () => {
        gap.t = REST;
        pick(-1);
        say(el.dataset.rest);
        board.wake();
      },
    });
  }

  return { shape, mount };
}
