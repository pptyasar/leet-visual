// Tiny helpers for describing a lesson as a list of steps.
// A step = { title, text, line, parts[] }, each part is one drawable structure.

export const PROBLEMS = [];
export const add = (p) => { p.code = p.code.replace(/^\n/, '').replace(/\s+$/, ''); PROBLEMS.push(p); };

export function tracer() {
  const steps = [];
  const t = (title, text, line, ...parts) => {
    steps.push({ title, text, line, parts: parts.flat().filter(Boolean) });
  };
  t.steps = steps;
  return t;
}

const clone = (x) => JSON.parse(JSON.stringify(x));

export const all = (n, s) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i, s]));
export const rng = (l, r, s) => { const o = {}; for (let i = l; i <= r; i++) o[i] = s; return o; };

// opts: ptr {name: idx}, hi {idx: state}, win [l, r], bars, wide, skin (real-looking objects, see skins.js)
export const arr = (label, items, o = {}) =>
  ({ type: 'array', label, items: [...items].map((x) => String(x)), raw: [...items], ...clone(o) });

export const vars = (o) => ({ type: 'vars', items: Object.entries(o).map(([k, v]) => [k, String(v)]) });

// m: Map, object, or array of [k, v]; opts: hi {key: state}
export const map = (label, m, o = {}) => {
  const e = m instanceof Map ? [...m] : Array.isArray(m) ? m : Object.entries(m);
  return { type: 'map', label, entries: e.map(([k, v]) => [String(k), String(v)]), ...clone(o) };
};

// opts: hi {'r,c': state}, rows [labels], cols [labels]
export const grid = (label, cells, o = {}) => ({ type: 'grid', label, cells: clone(cells), ...clone(o) });

// heap-indexed binary tree (children of i are 2i+1 and 2i+2, null = no node)
// opts: hi {idx: state}, tag {idx: text}
export const tree = (label, items, o = {}) => ({ type: 'tree', label, items: clone(items), ...clone(o) });

// general tree: root = { label, state, end, kids: [] }
export const ntree = (label, root) => ({ type: 'ntree', label, root: clone(root) });

// opts: ptr, hi, rev (links before this index point backwards), cut [link idx], gone [idx]
export const list = (label, items, o = {}) => ({ type: 'list', label, items: [...items].map(String), ...clone(o) });

// nodes: labels; edges: [a, b, label?]; opts: directed, hi {idx: state}, ehi {edgeIdx: state}
export const graph = (label, nodes, edges, o = {}) =>
  ({ type: 'graph', label, nodes: nodes.map(String), edges: clone(edges), ...clone(o) });

// items: [start, end]; opts: hi {idx: state}, marks [x]
export const ivals = (label, items, o = {}) => ({ type: 'ivals', label, items: clone(items), ...clone(o) });

export const L = (i) => 2 * i + 1;
export const R = (i) => 2 * i + 2;
export const has = (a, i) => i < a.length && a[i] != null;
