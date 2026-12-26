// Finds a way across the level, so a tap on any platform gets there.
// The level is sampled on a grid. Each spot can hold several heights, such as
// the floor under the bridge and the bridge itself.
const CELL = 0.3, X0 = -4, Z0 = -13, NX = 66, NZ = 84, HOP = 1.15;

export function createRouter({ solids, pads, hits, half, step }) {
  const px = (i) => X0 + i * CELL, pz = (k) => Z0 + k * CELL;
  const nearPad = (x, y, z) => pads.find((p) => Math.abs(y - p.from[1]) < 0.2 && Math.hypot(x - p.from[0], z - p.from[2]) < p.r + 0.12);
  const levelsAt = (x, z) => {
    const tops = new Set([0]);
    for (const { a, b } of solids) if (x + half > a[0] && x - half < b[0] && z + half > a[2] && z - half < b[2]) tops.add(b[1]);
    return [...tops].filter((y) => !hits(x, y, z)).sort((m, n) => n - m);
  };
  // Hanging over an edge is possible, but not a nice place to walk.
  const steady = (x, y, z) => y === 0 || solids.some(({ a, b }) => x > a[0] && x < b[0] && z > a[2] && z < b[2] && b[1] <= y + 1e-3 && b[1] >= y - step);

  let nodes, columns;
  function build() {
    nodes = []; columns = [];
    for (let k = 0; k < NZ; k++) for (let i = 0; i < NX; i++) {
      const x = px(i), z = pz(k);
      columns.push(levelsAt(x, z).map((y) => {
        const node = { id: nodes.length, i, k, x, y, z, steady: steady(x, y, z), pad: nearPad(x, y, z) };
        nodes.push(node);
        return node;
      }));
    }
  }
  const column = (i, k) => (i < 0 || k < 0 || i >= NX || k >= NZ ? [] : columns[k * NX + i]);
  function nearest(x, y, z, ok = () => true) {
    let best = null, least = Infinity;
    for (const n of nodes) {
      const d = Math.hypot(n.x - x, (n.y - y) * 3, n.z - z) + (n.steady ? 0 : 0.4);
      if (d < least && ok(n)) { least = d; best = n; }
    }
    return best;
  }

  function* exits(n, inside) {
    if (n.pad) {
      const [x, y, z] = n.pad.to;
      yield [nearest(x, y, z, (m) => !m.pad), 1.5];
      return;
    }
    const open = {};
    for (const [di, dk] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const slant = di && dk;
      if (slant && !(open[`${di},0`] && open[`0,${dk}`])) continue;
      const there = column(n.i + di, n.k + dk);
      if (!there.length || !inside(there[0].x, there[0].z)) continue;
      const m = there.find((t) => t.y <= n.y + step);
      if (m && !hits(m.x, Math.max(m.y, n.y), m.z)) {
        const level = Math.abs(m.y - n.y) <= step;
        if (!slant && level) open[`${di},${dk}`] = true;
        if (!slant || level) yield [m, (slant ? 1.414 : 1) * CELL * (m.steady ? 1 : 3) + (level ? 0 : 0.6)];
      }
      if (slant) continue;
      const up = there.find((t) => t.y > n.y + step && t.y <= n.y + HOP);
      if (up) yield [up, 5];
    }
  }

  // Can this stretch be walked in a straight line?
  function straight(a, b) {
    const d = Math.hypot(b.x - a.x, b.z - a.z), parts = Math.ceil(d / 0.1);
    let y = a.y;
    for (let i = 1; i <= parts; i++) {
      const x = a.x + ((b.x - a.x) * i) / parts, z = a.z + ((b.z - a.z) * i) / parts;
      const next = levelsAt(x, z).find((t) => t <= y + step);
      if (next === undefined || y - next > step || hits(x, Math.max(y, next), z) || !steady(x, next, z)) return false;
      if (i < parts && nearPad(x, next, z) && !b.pad) return false;
      y = next;
    }
    return Math.abs(y - b.y) < 1e-3;
  }

  return function route(from, to, inside) {
    if (!nodes) build();
    const start = nearest(from.x, from.y, from.z);
    const cost = new Float64Array(nodes.length).fill(Infinity), back = new Int32Array(nodes.length).fill(-1), done = new Uint8Array(nodes.length);
    const heap = [[0, start]];
    cost[start.id] = 0;
    while (heap.length) {
      const [c, n] = heap[0], last = heap.pop();
      if (heap.length) {
        let i = 0;
        for (;;) {
          let j = i * 2 + 1;
          if (j >= heap.length) break;
          if (j + 1 < heap.length && heap[j + 1][0] < heap[j][0]) j++;
          if (heap[j][0] >= last[0]) break;
          heap[i] = heap[j]; i = j;
        }
        heap[i] = last;
      }
      if (done[n.id]) continue;
      done[n.id] = 1;
      for (const [m, w] of exits(n, inside)) {
        if (c + w >= cost[m.id]) continue;
        cost[m.id] = c + w; back[m.id] = n.id;
        let i = heap.push([c + w, m]) - 1;
        const item = heap[i];
        while (i && heap[(i - 1) >> 1][0] > item[0]) { heap[i] = heap[(i - 1) >> 1]; i = (i - 1) >> 1; }
        heap[i] = item;
      }
    }
    const end = nearest(to.x, to.y, to.z, (n) => done[n.id]);
    const all = [];
    for (let id = end.id; id !== -1; id = back[id]) all.unshift(nodes[id]);
    // Drop the points a straight walk makes unnecessary.
    const path = [];
    let at = { x: from.x, y: from.y, z: from.z };
    for (let i = 0; i < all.length; i++) {
      let j = i;
      if (!all[i].pad) while (j + 1 < all.length && !all[j].pad && straight(at, all[j + 1])) j++;
      const n = all[j];
      path.push(n.pad ? { x: n.pad.from[0], y: n.y, z: n.pad.from[2] } : { x: n.x, y: n.y, z: n.z });
      at = n; i = j;
      if (n.pad) while (i + 1 < all.length && all[i + 1].pad === n.pad) i++;
    }
    return path;
  };
}
