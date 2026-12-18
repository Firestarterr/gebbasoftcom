// "From ticket to tested pull request": the AI-readiness case study as an object, a workbench line with four stations.
// The pointer carries one piece along it: a ticket becomes a block at the press, is probed under the test arch and
// is joined to the main line at the outlet. A plain script, not a module: the build runs it once for the still
// picture in the HTML, and the page runs the same code to move it. Engine: kernel.js (HL).
function flowFigure(HL) {
  const { Cam, circ, clamp, facing, fit, lerp, poly, prism, proj, ringAt, rings, seg, spring, stepS, unproj } = HL;

  const BELT = 6; // the belt's height: everything rides on it
  const TOP = 36, LIN = 30; // the portals' height, and where their lintels start
  const PRESS = 92, ARCH = 156; // the two portals, along the belt
  const STATIONS = [14, PRESS, ARCH, 225]; // ticket pile, press, test arch, outlet
  const FROM = 40, TO = 206; // where the piece can be: beside the pile, docked at the outlet
  const REST = 106; // with nobody pointing: just out of the press

  const C = Cam(45, 0.5, 1.55);
  fit(C, [[0, -26, 0], [270, -26, 0], [0, 26, 0], [270, 26, 0], [PRESS, -26, TOP + 6], [ARCH, 26, TOP + 6]], 200, 166);
  const P = proj(C), front = facing(C);
  const ease = (t) => { const s = clamp(t, 0, 1); return s * s * (3 - 2 * s); };
  const mark = (on) => (on ? 'sil hi' : 'sil');

  /** A rounded solid from z0 to z1: its silhouette, then its dim top edge. */
  function box(out, x0, y0, x1, y1, z0, z1, r, cls) {
    const [ring, inner] = rings(x0, y0, x1, y1, r, Math.min(1.4, Math.min(x1 - x0, y1 - y0) / 2 - 0.4));
    const q = prism(P, front, ring, inner, z0, z1);
    out.push({ d: q.sil, c: cls }, { d: q.crease, c: 'nf lo' });
  }
  const post = (out, at, y, w) => box(out, at - w / 2, y - 3, at + w / 2, y + 3, 0, TOP, 2, 'sil');

  /**
   * The whole drawing, as paths in paint order. The count and order never change.
   * `x` is the piece's place on the belt; `picked` the station under the pointer (-1: none, the piece is lit instead).
   * Painted far to near; the piece sits between each portal's far post and its near post, which is right wherever it is.
   */
  function shape({ x = REST, picked = -1 } = {}) {
    const out = [];
    const h = lerp(3, 14, ease((x - 80) / 24)); // a card at the pile, a block once it has been through the press
    const top = BELT + h;
    const under = (at) => 1 - ease(Math.abs(x - at) / 26); // 1 with the piece right under a portal

    box(out, 0, -20, 270, 20, 0, BELT, 4, 'sil'); // the belt and its slats
    out.push({ d: Array.from({ length: 10 }, (_, k) => 24 * (k + 1)).map((u) => seg(P(u, -20, BELT), P(u, 20, BELT))).join(''), c: 'nf lo' });
    // the tickets: a loose pile at the start of the belt
    [[0, 0.5], [1.5, -1.5], [-1, 1]].forEach(([dx, dy], k) => box(out, 3 + dx, -8 + dy, 25 + dx, 8 + dy, BELT + 2 * k, BELT + 2 * k + 2, 1.5, k === 2 ? mark(picked === 0) : 'sil'));

    post(out, PRESS, -23, 12);
    post(out, ARCH, -23, 8);
    // the piece: two ruled lines on its top, a flat card to begin with
    box(out, x - 11, -9, x + 11, 9, BELT, top, 3, mark(picked < 0));
    out.push({ d: seg(P(x - 6, -3, top), P(x + 6, -3, top)) + seg(P(x - 6, 3, top), P(x + 6, 3, top)), c: 'nf lo' });
    // the press's ram and the arch's probe each come down onto the piece as it passes under
    box(out, PRESS - 5, -7, PRESS + 5, 7, lerp(LIN - 4, top + 1.5, under(PRESS)), LIN, 2, mark(picked === 1));
    box(out, ARCH - 2.5, -4, ARCH + 2.5, 4, lerp(LIN - 2, BELT + 15.5, under(ARCH)), LIN, 1.5, 'sil');
    post(out, PRESS, 23, 12);
    box(out, PRESS - 6, -26, PRESS + 6, 26, LIN, TOP, 2, 'sil');
    post(out, ARCH, 23, 8);
    box(out, ARCH - 4, -26, ARCH + 4, 26, LIN, TOP, 2, 'sil');
    // the lamp on the arch
    const lamp = circ(5, 16).map((s) => ({ ...s, u: s.u + ARCH }));
    out.push({ d: prism(P, front, lamp, null, TOP, TOP + 5).sil, c: mark(picked === 2) }, { d: poly(ringAt(P, lamp, TOP + 5)), c: 'nf lo' });
    // the main line, and the arm that slides out over the piece to join them
    box(out, 222, -16, 262, 16, BELT, 20, 4, 'sil');
    box(out, lerp(236, 190, ease((x - 170) / 30)), -5, 262, 5, 20, 24, 2, mark(picked === 3));
    return out;
  }

  /** Follows the pointer along the belt: the piece goes where it goes, and the station under it is picked. */
  function mount(el, paint) {
    const stage = el.querySelector('[data-stage]'), svg = stage.querySelector('svg'), read = el.querySelector('[data-read]');
    const names = JSON.parse(el.dataset.parts);
    const bag = HL.disposer();
    const piece = spring(REST, { eps: 0.05 });
    let home = REST, picked = -1;

    const say = (text) => { if (read.textContent !== text) read.textContent = text; };
    const board = HL.register(stage, (dt) => {
      const moving = stepS(piece, dt);
      paint(svg, shape({ x: piece.x, picked }));
      return moving;
    });
    const settle = () => { piece.t = home; picked = -1; say(el.dataset.rest); board.wake(); };

    bag.add(board.unregister);
    bag.add(HL.pointer(stage, {
      move: ([sx, sy]) => {
        // On the ground plane, which never moves: the station is chosen from where the pointer is, never from where the piece is drawn.
        const [x, y] = unproj(C, sx, sy, 0);
        if (Math.abs(y) > 40) return settle();
        piece.t = clamp(x, FROM, TO);
        picked = STATIONS.reduce((best, at, i) => (Math.abs(x - at) < Math.abs(x - STATIONS[best]) ? i : best), 0);
        say(names[picked]);
        board.wake();
      },
      leave: settle,
    }));
    bag.add(() => svg.replaceChildren());
    return { home: (x) => { home = x; if (picked < 0) { piece.t = x; board.wake(); } }, destroy: bag.dispose };
  }

  return { shape, mount };
}
