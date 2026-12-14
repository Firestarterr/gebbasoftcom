// The Gebbasoft bee as an object: the parts and proportions of assets/mark.svg, standing
// upright as thin plates that hover over the ground. The wings answer the pointer.
// A plain script, run by the page. Without it the page shows the logo image. Engine: kernel.js (HL).
function beeFigure(HL) {
  const { Cam, circ, clamp, fillet, fit, hull, open, poly, proj, rad, seg, spring, stepS } = HL;

  const K = 0.4; // mark units to world units
  const MID_U = 495, MID_V = 589; // the centre of the mark in its own file
  const DEPTH = 40; // plate thickness
  const SWEEP = -14; // wings at rest, leaning back a little
  const FLOOR = -144; // height of the ground under the bee

  const C = Cam(45, 0.5, 1);
  /** A point of the mark: h across, z up, d towards the viewer. */
  const world = (h, z, d) => [(h + d) * Math.SQRT1_2, (-h + d) * Math.SQRT1_2, z];
  fit(C, [world(-135, 150, -90), world(135, 150, -90), world(0, FLOOR, 90), world(0, 160, 0)], 200, 160);
  const P = proj(C);
  const at = (h, z, d) => P(...world(h, z, d));
  const place = ([u, v]) => [(u - MID_U) * K, (MID_V - v) * K];

  // Outlines copied in proportion from the mark. Each wing has the point it turns about.
  const wings = [
    { root: [408, 517], side: -1, outline: [[225, 617], [408, 515], [236, 648]] },
    { root: [408, 521], side: -1, outline: [[252, 692], [408, 520], [317, 872]] },
    { root: [582, 517], side: 1, outline: [[770, 615], [581, 515], [754, 648]] },
    { root: [582, 521], side: 1, outline: [[738, 692], [583, 520], [673, 872]] },
  ];
  const head = [[340, 390], [643, 390], [643, 408], [495, 573], [340, 408]];
  const abdomen = [[[415, 490], [495, 573], [495, 922]], [[575, 485], [495, 573], [495, 922]]];
  const antennae = [[[325, 246], [402, 297], [402, 390]], [[658, 246], [581, 297], [581, 390]]];

  /** How far a screen point is from the segment a–b. */
  function away([px, py], [ax, ay], [bx, by]) {
    const dx = bx - ax, dy = by - ay;
    const t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1);
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  }

  /** A thin plate from a convex outline of [h, z, d] points: the silhouette, then the front edges inside it. */
  function plate(out, points, lift, cls) {
    const face = points.map(([h, z, d]) => at(h, z + lift, d + DEPTH * K / 2));
    const back = points.map(([h, z, d]) => at(h, z + lift, d - DEPTH * K / 2));
    const rim = hull(face.concat(back));
    const inner = face.map((a, i) => [a, face[(i + 1) % face.length]])
      .filter(([a, b]) => { const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return rim.every((p, i) => away(mid, p, rim[(i + 1) % rim.length]) > 0.6); })
      .map(([a, b]) => seg(a, b)).join('');
    out.push({ d: poly(fillet(rim, rim.map(() => 1.2), 3)), c: cls }, { d: inner, c: 'nf lo' });
  }

  /** One wing: raised by `raise` degrees in its plane, swung `sweep` degrees towards the viewer. */
  function wingPoints({ root, side, outline }, raise, sweep) {
    const [rh, rz] = place(root);
    const a = rad(raise * side), s = rad(sweep);
    return outline.map((p) => {
      const [h, z] = place(p);
      const dh = h - rh, dz = z - rz;
      const th = dh * Math.cos(a) - dz * Math.sin(a), tz = dh * Math.sin(a) + dz * Math.cos(a);
      return [rh + th * Math.cos(s), rz + tz, Math.abs(th) * Math.sin(s)];
    });
  }

  /** The whole drawing, as paths in paint order. The count and order never change. */
  function shape({ lift = 0, raises = [0, 0, 0, 0], sweeps = [SWEEP, SWEEP, SWEEP, SWEEP], picked = -1 } = {}) {
    const out = [];
    // the ground under it: a dashed ring that draws in as the bee rises
    const size = 62 - lift;
    out.push({ d: poly(circ(size, 48).map((s) => P(s.u, s.v, FLOOR))), c: 'nf dash lo' });
    wings.forEach((w, i) => plate(out, wingPoints(w, raises[i], sweeps[i]), lift, i === picked ? 'sil hi' : 'sil'));
    antennae.forEach((path) => {
      const pts = path.map(place).map(([h, z]) => at(h, z + lift, 0));
      out.push({ d: open(pts), c: 'nf' });
    });
    plate(out, head.map(place).map(([h, z]) => [h, z, 2]), lift, 'sil');
    abdomen.forEach((half) => plate(out, half.map(place).map(([h, z]) => [h, z, 4]), lift, picked < 0 ? 'sil hi' : 'sil'));
    return out;
  }

  /** The nearer the pointer, the further a wing lifts and swings; the bee rises with them. */
  function mount(el, paint) {
    const stage = el.querySelector('[data-stage]'), svg = stage.querySelector('svg');
    const tips = wings.map((w) => {
      const pts = wingPoints(w, 0, SWEEP).map(([h, z, d]) => at(h, z, d));
      return [pts.reduce((sum, p) => sum + p[0], 0) / 3, pts.reduce((sum, p) => sum + p[1], 0) / 3];
    });
    const lift = spring(0, { eps: 0.05 });
    const moves = wings.map(() => spring(0, { eps: 0.003 }));
    let picked = -1;

    const board = HL.register(stage, (dt) => {
      let moving = stepS(lift, dt);
      moves.forEach((m) => { if (stepS(m, dt)) moving = true; });
      paint(svg, shape({ lift: lift.x, raises: moves.map((m) => m.x * 30), sweeps: moves.map((m) => SWEEP + m.x * 74), picked }));
      return moving;
    });

    HL.pointer(stage, {
      move: ([sx, sy]) => {
        const far = tips.map(([x, y]) => Math.hypot(sx - x, sy - y));
        far.forEach((distance, i) => { moves[i].t = clamp(1.15 - distance / 190, 0.12, 1); });
        picked = far.indexOf(Math.min(...far));
        lift.t = 16;
        board.wake();
      },
      leave: () => {
        moves.forEach((m) => { m.t = 0; });
        picked = -1;
        lift.t = 0;
        board.wake();
      },
    });
  }

  return { shape, mount };
}
