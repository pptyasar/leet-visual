// Renders step parts to HTML/SVG strings.

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const st = (s) => (s ? ' s-' + s : '');
const wrap = (p, body, cls = '') =>
  `<section class="part ${cls}">${p.label ? `<h4 class="plabel">${esc(p.label)}</h4>` : ''}${body}</section>`;

function ptrsAt(ptr = {}, i) {
  const names = Object.entries(ptr).filter(([, v]) => v === i).map(([k]) => k);
  return names.length ? `<div class="ptrs">${names.map((n) => `<span>${esc(n)}</span>`).join('')}</div>` : '<div class="ptrs"></div>';
}

function array(p) {
  const n = p.items.length;
  const hi = p.hi || {};
  let max = 1;
  if (p.bars) max = Math.max(1, ...p.raw.map((x) => Math.abs(Number(x)) || 0));
  const cell = (i) => {
    const inWin = p.win && i >= p.win[0] && i <= p.win[1];
    const style = p.bars ? ` style="height:${34 + Math.round((Math.abs(Number(p.raw[i])) / max) * 110)}px"` : '';
    return `<div class="cw${inWin ? ' win' : ''}"><div class="cell${st(hi[i])}"${style}>${esc(p.items[i])}</div><div class="idx">${i}</div>${ptrsAt(p.ptr, i)}</div>`;
  };
  let html = '';
  const ghostBefore = Object.values(p.ptr || {}).some((v) => v < 0);
  const ghostAfter = Object.values(p.ptr || {}).some((v) => v >= n);
  if (ghostBefore) html += `<div class="cw"><div class="cell ghost"></div><div class="idx">&nbsp;</div>${ptrsAt(p.ptr, -1)}</div>`;
  for (let i = 0; i < n; i++) html += cell(i);
  if (ghostAfter) {
    const names = Object.fromEntries(Object.entries(p.ptr).filter(([, v]) => v >= n).map(([k]) => [k, n]));
    html += `<div class="cw"><div class="cell ghost"></div><div class="idx">&nbsp;</div>${ptrsAt(names, n)}</div>`;
  }
  if (!n && !ghostAfter && !ghostBefore) html = '<div class="empty">empty</div>';
  return wrap(p, `<div class="arr${p.bars ? ' bars' : ''}${p.wide ? ' wide' : ''}">${html}</div>`);
}

function vars(p) {
  return wrap(p, `<div class="vars">${p.items.map(([k, v]) => `<div class="var"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')}</div>`);
}

function map(p) {
  const hi = p.hi || {};
  const body = p.entries.length
    ? p.entries.map(([k, v]) => `<div class="kv${st(hi[k])}"><b>${esc(k)}</b><i>→</i><span>${esc(v)}</span></div>`).join('')
    : '<div class="empty">empty</div>';
  return wrap(p, `<div class="map">${body}</div>`);
}

function grid(p) {
  const hi = p.hi || {};
  const cols = p.cells[0].length;
  let html = '';
  if (p.cols) html += `<div class="gh"></div>` + p.cols.map((c) => `<div class="gh">${esc(c)}</div>`).join('');
  p.cells.forEach((row, r) => {
    if (p.cols || p.rows) html += `<div class="gh">${esc(p.rows ? p.rows[r] : '')}</div>`;
    row.forEach((v, c) => { html += `<div class="cell${st(hi[r + ',' + c])}">${esc(v)}</div>`; });
  });
  const extra = p.cols || p.rows ? 1 : 0;
  return wrap(p, `<div class="grid" style="grid-template-columns:repeat(${cols + extra},auto)">${html}</div>`);
}

function tree(p) {
  const a = p.items, hi = p.hi || {}, tag = p.tag || {};
  let last = -1;
  a.forEach((v, i) => { if (v != null) last = i; });
  if (last < 0) return wrap(p, '<div class="empty">empty</div>');
  const depth = Math.floor(Math.log2(last + 1));
  const W = Math.max(360, 2 ** depth * 46), H = depth * 68 + 74;
  const pos = (i) => {
    const d = Math.floor(Math.log2(i + 1));
    return [((i + 1 - 2 ** d + 0.5) / 2 ** d) * W, d * 68 + 28];
  };
  let lines = '', nodes = '';
  a.forEach((v, i) => {
    if (v == null) return;
    const [x, y] = pos(i);
    if (i > 0) {
      const [px, py] = pos((i - 1) >> 1);
      lines += `<line class="edge${st(hi[i] && hi[(i - 1) >> 1] ? hi[i] : '')}" x1="${px}" y1="${py}" x2="${x}" y2="${y}"/>`;
    }
    nodes += `<g class="node${st(hi[i])}"><circle class="sh" cx="${x}" cy="${y + 4}" r="18"/><circle cx="${x}" cy="${y}" r="18"/><text x="${x}" y="${y + 5}">${esc(v)}</text>` +
      (tag[i] != null ? `<text class="tag" x="${x}" y="${y + 38}">${esc(tag[i])}</text>` : '') + '</g>';
  });
  return wrap(p, `<svg class="svg" viewBox="0 0 ${W} ${H}" style="max-width:${W * 1.25}px">${lines}${nodes}</svg>`);
}

function ntree(p) {
  let leaf = 0, maxD = 0;
  const place = (n, d) => {
    n.d = d; maxD = Math.max(maxD, d);
    if (!n.kids || !n.kids.length) { n.x = leaf++; return; }
    n.kids.forEach((k) => place(k, d + 1));
    n.x = (n.kids[0].x + n.kids[n.kids.length - 1].x) / 2;
  };
  place(p.root, 0);
  const W = Math.max(300, leaf * 52), H = maxD * 62 + 64;
  const X = (n) => (n.x + 0.5) * (W / Math.max(leaf, 1)), Y = (n) => n.d * 62 + 26;
  let lines = '', nodes = '';
  const draw = (n) => {
    (n.kids || []).forEach((k) => {
      lines += `<line class="edge${st(k.state && n.state ? k.state : '')}" x1="${X(n)}" y1="${Y(n)}" x2="${X(k)}" y2="${Y(k)}"/>`;
      draw(k);
    });
    nodes += `<g class="node${st(n.state)}"><circle class="sh" cx="${X(n)}" cy="${Y(n) + 4}" r="17"/><circle cx="${X(n)}" cy="${Y(n)}" r="17"/>` +
      (n.end ? `<circle class="ring" cx="${X(n)}" cy="${Y(n)}" r="12"/>` : '') +
      `<text x="${X(n)}" y="${Y(n) + 5}">${esc(n.label)}</text></g>`;
  };
  draw(p.root);
  return wrap(p, `<svg class="svg" viewBox="0 0 ${W} ${H}" style="max-width:${W * 1.25}px">${lines}${nodes}</svg>`);
}

function list(p) {
  const hi = p.hi || {}, gone = p.gone || [], cut = p.cut || [], rev = p.rev || 0;
  let html = '';
  p.items.forEach((v, i) => {
    html += `<div class="cw"><div class="cell lnode${st(gone.includes(i) ? 'dim' : hi[i])}">${esc(v)}</div>${ptrsAt(p.ptr, i)}</div>`;
    if (i < p.items.length - 1) {
      const a = cut.includes(i) ? '<span class="arrow cut">·</span>' : i < rev ? '<span class="arrow back">←</span>' : '<span class="arrow">→</span>';
      html += a;
    }
  });
  const endPtr = ptrsAt(Object.fromEntries(Object.entries(p.ptr || {}).filter(([, v]) => v >= p.items.length).map(([k]) => [k, 0])), 0);
  const startPtr = ptrsAt(Object.fromEntries(Object.entries(p.ptr || {}).filter(([, v]) => v < 0).map(([k]) => [k, 0])), 0);
  if (rev > 0 || startPtr.includes('span')) html = `<div class="cw"><div class="cell ghost nil">∅</div>${startPtr}</div><span class="arrow back">←</span>` + html;
  if (rev < p.items.length) html += `<span class="arrow">→</span><div class="cw"><div class="cell ghost nil">∅</div>${endPtr}</div>`;
  else if (endPtr.includes('span')) html += `<span class="arrow cut">·</span><div class="cw"><div class="cell ghost nil">∅</div>${endPtr}</div>`;
  return wrap(p, `<div class="arr llist">${html}</div>`);
}

function graph(p) {
  const n = p.nodes.length, hi = p.hi || {}, ehi = p.ehi || {};
  const W = 420, H = 300, cx = W / 2, cy = H / 2, rad = n <= 3 ? 95 : 112;
  const pos = (i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * rad * 1.35, cy + Math.sin(a) * rad];
  };
  let lines = '', nodes = '';
  p.edges.forEach(([a, b, lab], i) => {
    const [x1, y1] = pos(a), [x2, y2] = pos(b);
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
    const s = ehi[i] || '';
    lines += `<line class="edge${st(s)}" x1="${x1 + ux * 20}" y1="${y1 + uy * 20}" x2="${x2 - ux * 24}" y2="${y2 - uy * 24}"${p.directed ? ` marker-end="url(#ah${s ? '-' + s : ''})"` : ''}/>`;
    if (lab != null) lines += `<text class="elabel" x="${(x1 + x2) / 2 - uy * 12}" y="${(y1 + y2) / 2 + ux * 12 + 4}">${esc(lab)}</text>`;
  });
  p.nodes.forEach((v, i) => {
    const [x, y] = pos(i);
    nodes += `<g class="node${st(hi[i])}"><circle class="sh" cx="${x}" cy="${y + 4}" r="19"/><circle cx="${x}" cy="${y}" r="19"/><text x="${x}" y="${y + 5}">${esc(v)}</text></g>`;
  });
  const mk = (s) => `<marker id="ah${s ? '-' + s : ''}" class="mk${st(s)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>`;
  return wrap(p, `<svg class="svg" viewBox="0 0 ${W} ${H}" style="max-width:${W * 1.2}px"><defs>${['', 'on', 'ok', 'bad', 'dim'].map(mk).join('')}</defs>${lines}${nodes}</svg>`);
}

function ivals(p) {
  const hi = p.hi || {};
  const lo = Math.min(...p.items.map((x) => x[0])), hiV = Math.max(...p.items.map((x) => x[1]));
  const W = 480, pad = 24, row = 34, H = p.items.length * row + 40;
  const X = (v) => pad + ((v - lo) / (hiV - lo || 1)) * (W - pad * 2);
  let s = '';
  for (let v = lo; v <= hiV; v++) s += `<line class="tick" x1="${X(v)}" y1="8" x2="${X(v)}" y2="${H - 22}"/><text class="tag" x="${X(v)}" y="${H - 6}">${v}</text>`;
  p.items.forEach(([a, b], i) => {
    const y = 14 + i * row;
    s += `<g class="node${st(hi[i])}"><rect class="sh" x="${X(a)}" y="${y + 4}" width="${X(b) - X(a)}" height="20" rx="6"/><rect x="${X(a)}" y="${y}" width="${X(b) - X(a)}" height="20" rx="6"/><text x="${(X(a) + X(b)) / 2}" y="${y + 15}">${a}–${b}</text></g>`;
  });
  (p.marks || []).forEach((m) => { s += `<line class="mark" x1="${X(m)}" y1="2" x2="${X(m)}" y2="${H - 22}"/>`; });
  return wrap(p, `<svg class="svg" viewBox="0 0 ${W} ${H}" style="max-width:${W * 1.25}px">${s}</svg>`);
}

const R = { array, vars, map, grid, tree, ntree, list, graph, ivals };
export const renderParts = (parts) => parts.map((p) => R[p.type](p)).join('');
