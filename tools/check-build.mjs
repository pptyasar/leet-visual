// Checks every "Build the code" puzzle: node tools/check-build.mjs
// 1. The finished code gives the right answer (WANT and MORE are worked out by hand, not copied from the site).
// 2. Every trap really gives a wrong answer on at least one of those inputs.
// 3. No two mixed-up lines could trade places, so a correct order is never called wrong.
// 4. Every line has its text in both languages, a hint and a note.
import { ALL, linesOf } from '../js/catalog.js';
import { BUILD } from '../js/build.js';
import { runBuild, show } from '../js/build-run.js';
import { WANT, MORE } from './answers.mjs';

const pad = (s) => s.match(/^ */)[0].length;
const answer = (p, b, code, extra) => {
  const o = { code };
  if (extra) { if (b.calls) o.calls = extra; else o.input = typeof extra === 'function' ? extra : () => structuredClone(extra); }
  const r = runBuild(p, b, b.lines.length, o);
  return r.state === 'ok' ? show(r.result) : r.state;
};
const cases = (n) => [[null, WANT[n]], ...(MORE[n] || [])];
const right = (p, b, code) => cases(p.n).every(([i, want]) => answer(p, b, code, i) === want);

let bad = 0, traps = 0, lines = 0;
const fail = (p, ...a) => { bad++; console.log(`${p.n} ${p.slug}:`, ...a); };
for (const p of ALL) {
  const b = BUILD[p.n]; if (!b) { if (process.argv[2] === 'all') fail(p, 'no puzzle'); continue; }
  const code = p.code.split('\n');
  for (const [i, want] of cases(p.n)) { const got = answer(p, b, p.code, i); if (got !== want) fail(p, 'finished code gives', got, 'but the right answer is', want); }
  const of = (l) => [l[0]].flat();
  if (b.lines.length < 2 || b.lines.length > 6) fail(p, b.lines.length, 'lines');
  if (b.traps.length !== 2) fail(p, 'needs two traps');
  const jl = linesOf(p, 'java'), order = b.lines.flatMap(of); if (order.some((x, i) => i && x <= order[i - 1])) fail(p, 'lines are not in order');
  b.lines.forEach((l) => { lines++; if (l.length !== 3 || !l[1] || !l[2]) fail(p, 'line', l[0], 'needs a hint and a note'); if (!of(l).every((n) => code[n - 1]?.trim() && jl.some((j) => j.tags.includes(n)))) fail(p, 'line', l[0], 'is missing in one language'); });
  for (let k = 0; k <= b.lines.length; k++) { const r = runBuild(p, b, k); if (k && !r.steps.length && k > 1) fail(p, 'nothing to show after', k, 'lines'); if (JSON.stringify(r.steps).match(/undefined|NaN|\[object/)) fail(p, 'odd text in the scene after', k, 'lines'); }
  for (const [at, java, python, why] of b.traps) {
    traps++; const a = [at].flat(), k = b.lines.findIndex((l) => String(l[0]) === String(at));
    if (!java || !python || !why) fail(p, 'trap', at, 'is not complete');
    if (k < 0) { fail(p, 'trap', at, 'replaces a line that is not mixed up'); continue; }
    const c = [...code], w = ' '.repeat(pad(code[a[0] - 1])); c.splice(a[0] - 1, a.length, ...python.split('\n').map((x) => w + x));
    if (right(p, b, c.join('\n'))) fail(p, 'this trap works:', python);
  }
  // could a later line go first?
  const span = (l) => { const s = of(l)[0] - 1; let e = of(l).at(-1); while (e < code.length && pad(code[e]) > pad(code[s])) e++; return [s, e]; };
  for (let k = 0; k < b.lines.length; k++) for (let j = k + 1; j < b.lines.length; j++) {
    const [s1, e1] = span(b.lines[k]), [s2, e2] = span(b.lines[j]);
    if (s2 < e1 || pad(code[s1]) !== pad(code[s2]) || code.slice(s1, s2).some((x) => pad(x) < pad(code[s1])) || /^\s*(elif|else)/.test(code[s2]) || /^\s*(elif|else)/.test(code[s1])) continue;
    const c = [...code.slice(0, s1), ...code.slice(s2, e2), ...code.slice(s1, s2), ...code.slice(e2)].join('\n');
    let same = false; try { same = right(p, b, c); } catch { /* not a program */ }
    if (same) fail(p, `line ${b.lines[j][0]} could also come before line ${b.lines[k][0]}`);
  }
}
console.log(`${Object.keys(BUILD).length} puzzles, ${lines} lines, ${traps} traps, ${bad} problems`);
process.exit(bad ? 1 : 0);
