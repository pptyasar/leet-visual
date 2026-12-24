// Checks the Java, C++ and JavaScript text of every lesson: node tools/check-langs.mjs [problem numbers]
// 1. Every "//@n" tag points at a real Python line, and every Python line a step or a puzzle lights up has a line in each language.
// 2. The lines of one puzzle line sit together, so the rest of the answer is never shown early.
// 3. The JavaScript and C++ solutions really run and give the right answers (tools/answers.mjs, worked out by hand).
// 4. Every JavaScript and C++ trap fits in place of its line, and really gives a wrong answer.
// C++ needs g++ on the PATH. Without it that part cannot run, and the check fails.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFile } from 'node:child_process';
import { ALL, linesOf, stepsOf, trapOf } from '../js/catalog.js';
import { BUILD } from '../js/build.js';
import { flat, heapOf } from '../js/build-run.js';
import { Obj } from '../js/pyrun.js';
import { WANT, MORE } from './answers.mjs';

const only = process.argv.slice(2).map(Number).filter(Boolean);
const todo = ALL.filter((p) => !only.length || only.includes(p.n));
const GXX = process.env.CXX || 'g++'; // set CXX when g++ is not on the PATH
const WIDEST = 86; // the longest line the code panel shows without scrolling sideways (the longest Java line)
const of = (l) => [l[0]].flat();
let bad = 0;
const fail = (p, ...a) => { bad++; console.log(`${p.n} ${p.slug}:`, ...a); };

// ---------- 1 and 2: the text ----------

const ready = { cpp: [], js: [] }; // lessons whose text is complete enough to run
for (const p of todo) {
  const py = p.code.split('\n'), b = BUILD[p.n];
  for (const lang of ['java', 'cpp', 'js']) {
    let rows, traps;
    try { rows = linesOf(p, lang); traps = b.traps.map((t, i) => trapOf(p, t, i, lang)); } catch { fail(p, lang, 'has no solution or no traps'); continue; }
    const tags = new Set(rows.flatMap((r) => r.tags)), was = bad;
    rows.forEach((r) => {
      if (r.text.length > WIDEST) fail(p, lang, `a line is longer than ${WIDEST} letters:`, r.text.trim());
      if (/\t|`/.test(r.text)) fail(p, lang, 'a tab or a backtick in:', r.text.trim());
      r.tags.forEach((t) => { if (!py[t - 1]?.trim()) fail(p, lang, 'tag', t, 'is not a line of the Python solution'); });
    });
    for (const n of new Set(stepsOf(p).flatMap((s) => s.line))) if (n > 0 && !tags.has(n)) fail(p, lang, 'no line for Python line', n, 'which a step lights up');
    b.lines.forEach((l) => {
      const mine = (r) => r.tags.some((n) => of(l).includes(n)), s = rows.findIndex(mine);
      if (!of(l).every((n) => tags.has(n))) return fail(p, lang, 'no line for puzzle line', l[0]);
      let e = s; while (rows[e] && mine(rows[e])) e++;
      if (rows.some((r, k) => (k < s || k >= e) && mine(r))) fail(p, lang, 'the lines of puzzle line', l[0], 'are not together');
      if (rows.slice(s, e).some((r) => b.lines.some((o) => o !== l && r.tags.some((n) => of(o).includes(n))))) fail(p, lang, 'puzzle line', l[0], 'shares a line with another puzzle line');
    });
    if (traps.length !== b.traps.length || traps.some((t) => !t || !t.trim())) fail(p, lang, 'a trap has no text');
    if (bad === was && ready[lang]) ready[lang].push(p);
  }
}

// ---------- The cases, and the code with a trap in place ----------

// Lists and trees as plain data. A node inside an earlier tree is given as its place there.
function describe(args) {
  const trees = [];
  return args.map((a, k) => {
    if (!(a instanceof Obj)) return { v: a };
    for (const t of trees) if (t.at.has(a)) return { node: t.k, i: t.at.get(a) };
    if ('next' in a.a) return { list: flat(a) };
    const h = heapOf(a); trees.push({ k, at: h.at });
    return { tree: h.items };
  });
}
const casesOf = (p, b) => [[null, WANT[p.n]], ...(MORE[p.n] || [])].map(([extra, want]) => (b.calls ? { calls: extra || b.calls, want }
  : { args: describe(extra == null ? b.in() : typeof extra === 'function' ? extra() : structuredClone(extra)), want }));
const entryOf = (p) => p.code.match(/^(?:def|class) (\w+)/m)[1];

// The solution (trap -1), or the solution with one trap in place of its line.
function sourceOf(p, lang, trap) {
  const rows = linesOf(p, lang).map((r) => r.text), b = BUILD[p.n];
  if (trap < 0) return rows.join('\n');
  const line = b.lines.find((l) => String(l[0]) === String(b.traps[trap][0]));
  const mine = (r) => r && r.tags.some((n) => of(line).includes(n)), tagged = linesOf(p, lang), s = tagged.findIndex(mine);
  let e = s; while (mine(tagged[e])) e++;
  const text = trapOf(p, b.traps[trap], trap, lang).split('\n'), pad = rows[s].match(/^ */)[0];
  if (rows[s].trim().startsWith('} ') && !text[0].startsWith('}')) text[0] = '} ' + text[0]; // the site hides this bracket on the line's first row
  return [...rows.slice(0, s), ...text.map((x) => pad + x), ...rows.slice(e)].join('\n');
}

const num = (x) => String(Math.round(x * 1000) / 1000);
const fmt = (v) => (v == null ? 'None' : typeof v === 'boolean' ? (v ? 'True' : 'False') : typeof v === 'number' ? num(v) : typeof v === 'string' ? `"${v}"` : `[${[...v].map(fmt).join(', ')}]`);
// 2215: the two lists may come in any order.
const norm = (n, s) => { if (n !== 2215) return s; try { return fmt(JSON.parse(s).map((a) => a.sort((x, y) => x - y))); } catch { return s; } };

// Judges one lesson in one language. run(trap, case number) gives the answer as text, or a word such as "error".
async function judge(p, lang, run) {
  const b = BUILD[p.n], cases = casesOf(p, b);
  for (let t = -1; t < b.traps.length; t++) {
    const got = [];
    for (let c = 0; c < cases.length; c++) got.push(norm(p.n, await run(t, c)));
    const right = got.map((g, c) => g === norm(p.n, cases[c].want));
    if (got.includes('does not fit')) fail(p, lang, t < 0 ? 'the solution does not build' : `trap ${t + 1} does not fit in place of its line`);
    else if (t < 0) right.forEach((ok, c) => { if (!ok) fail(p, lang, `case ${c + 1} gives`, got[c], 'but the right answer is', cases[c].want); });
    else if (right.every(Boolean)) fail(p, lang, 'this trap works:', trapOf(p, b.traps[t], t, lang));
  }
  return cases.length;
}

// ---------- 3 and 4 in JavaScript ----------

// What LeetCode gives a JavaScript solution: list and tree nodes, and the queues of @datastructures-js/priority-queue.
const JS_PRELUDE = `
function ListNode(val, next) { this.val = val === undefined ? 0 : val; this.next = next === undefined ? null : next; }
function TreeNode(val, left, right) { this.val = val === undefined ? 0 : val; this.left = left === undefined ? null : left; this.right = right === undefined ? null : right; }
class PriorityQueue {
  constructor(compare) { this.c = compare; this.h = []; }
  size() { return this.h.length; }
  isEmpty() { return !this.h.length; }
  front() { return this.h.length ? this.h[0] : null; }
  enqueue(x) { const h = this.h; h.push(x); let i = h.length - 1; while (i && this.c(h[i], h[(i - 1) >> 1]) < 0) { [h[i], h[(i - 1) >> 1]] = [h[(i - 1) >> 1], h[i]]; i = (i - 1) >> 1; } return this; }
  dequeue() {
    const h = this.h; if (!h.length) return null;
    const top = h[0], last = h.pop();
    if (h.length) { h[0] = last; let i = 0; for (;;) { let m = i; for (const k of [2 * i + 1, 2 * i + 2]) if (k < h.length && this.c(h[k], h[m]) < 0) m = k; if (m === i) break; [h[i], h[m]] = [h[m], h[i]]; i = m; } }
    return top;
  }
  push(x) { return this.enqueue(x); }
  pop() { return this.dequeue(); }
  toArray() { return [...this.h].sort(this.c); }
}
class MinPriorityQueue extends PriorityQueue { constructor(value = (x) => x) { super((a, b) => value(a) - value(b)); } }
class MaxPriorityQueue extends PriorityQueue { constructor(value = (x) => x) { super((a, b) => value(b) - value(a)); } }
function __list(a) { let head = null; for (let i = a.length - 1; i >= 0; i--) head = new ListNode(a[i], head); return head; }
function __tree(a) { const n = a.map((x) => (x == null ? null : new TreeNode(x))); n.forEach((x, i) => { if (x) { x.left = n[2 * i + 1] || null; x.right = n[2 * i + 2] || null; } }); return n; }
`;
const jsOut = (v, want, args) => {
  if (v === undefined && args) v = args[0]; // changed in place
  if (v && typeof v === 'object' && !Array.isArray(v) && 'next' in v) { const o = []; for (let n = v, i = 0; n && i < 999; n = n.next, i++) o.push(n.val); return fmt(o); }
  if (v && typeof v === 'object' && !Array.isArray(v) && 'left' in v) {
    if (!want.startsWith('[')) return `node ${v.val}`;
    const items = []; (function put(n, i) { if (!n || i > 62) return; items[i] = n.val; put(n.left, 2 * i + 1); put(n.right, 2 * i + 2); }(v, 0));
    return fmt(Array.from(items, (x) => x ?? null));
  }
  return fmt(v);
};
// A busy computer can make a short run look endless, so a run that timed out gets one longer try.
const runJs = (p, b, src, c) => { const r = tryJs(p, b, src, c, 1000); return r === 'never stops' ? tryJs(p, b, src, c, 4000) : r; };
function tryJs(p, b, src, c, timeout) {
  const ctx = vm.createContext({ guess: b.lib?.guess });
  try { vm.runInContext(`${JS_PRELUDE}\n${src}\n;globalThis.__entry = ${entryOf(p)};`, ctx); } catch (e) { return e instanceof ctx.SyntaxError || e.name === 'SyntaxError' ? 'does not fit' : 'error'; }
  try {
    if (c.calls) {
      ctx.__calls = structuredClone(c.calls);
      const r = vm.runInContext('(() => { const o = new __entry(); return __calls.map(([name, ...a]) => o[name](...a)); })()', ctx, { timeout });
      return fmt(r.filter((_, i) => !b.quiet?.includes(c.calls[i][0])).map((x) => (x === undefined ? null : x)));
    }
    const made = [];
    c.args.forEach((d, k) => { made[k] = 'list' in d ? ctx.__list(d.list) : 'tree' in d ? ctx.__tree(d.tree) : 'node' in d ? made[d.node][d.i] : structuredClone(d.v); });
    ctx.__args = made.map((x, k) => ('tree' in c.args[k] ? x[0] || null : x));
    return jsOut(vm.runInContext('__entry(...__args)', ctx, { timeout }), c.want, b.out && ctx.__args);
  } catch (e) { return e.code === 'ERR_SCRIPT_EXECUTION_TIMEOUT' ? 'never stops' : 'error'; }
}

let ran = { js: 0, cpp: 0 };
for (const p of ready.js) {
  const b = BUILD[p.n], cases = casesOf(p, b);
  ran.js += await judge(p, 'js', (t, c) => runJs(p, b, sourceOf(p, 'js', t), cases[c]));
}

// ---------- 3 and 4 in C++ ----------

const CPP_PRELUDE = String.raw`#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode* next; ListNode() : val(0), next(nullptr) {} ListNode(int x) : val(x), next(nullptr) {} ListNode(int x, ListNode* n) : val(x), next(n) {} };
struct TreeNode { int val; TreeNode* left; TreeNode* right; TreeNode() : val(0), left(nullptr), right(nullptr) {} TreeNode(int x) : val(x), left(nullptr), right(nullptr) {} TreeNode(int x, TreeNode* l, TreeNode* r) : val(x), left(l), right(r) {} };
const int NONE = INT_MIN;
ListNode* mkList(vector<int> v) { ListNode* h = nullptr; for (int i = (int)v.size() - 1; i >= 0; i--) h = new ListNode(v[i], h); return h; }
TreeNode* mkTree(vector<int> v) {
  vector<TreeNode*> n(v.size(), nullptr);
  for (size_t i = 0; i < v.size(); i++) if (v[i] != NONE) n[i] = new TreeNode(v[i]);
  for (size_t i = 0; i < v.size(); i++) if (n[i]) { if (2 * i + 1 < v.size()) n[i]->left = n[2 * i + 1]; if (2 * i + 2 < v.size()) n[i]->right = n[2 * i + 2]; }
  return v.empty() ? nullptr : n[0];
}
TreeNode* nodeAt(TreeNode* r, int i) { vector<int> way; while (i) { way.push_back(i % 2); i = (i - 1) / 2; } for (auto it = way.rbegin(); it != way.rend(); ++it) r = *it ? r->left : r->right; return r; }
string str(bool v) { return v ? "True" : "False"; }
string str(char v) { return string("\"") + v + "\""; }
string str(double v) { ostringstream o; o << setprecision(15) << round(v * 1000) / 1000; return o.str() == "-0" ? "0" : o.str(); }
string str(const string& v) { return "\"" + v + "\""; }
string str(const char* v) { return str(string(v)); }
template <class T, enable_if_t<is_integral_v<T>, int> = 0> string str(T v) { return to_string(v); }
string str(ListNode* h) { if (!h) return "None"; string s = "["; for (int i = 0; h && i < 999; h = h->next, i++) s += (i ? ", " : "") + to_string(h->val); return s + "]"; }
string strNode(TreeNode* n) { return n ? "node " + to_string(n->val) : "None"; }
void put(TreeNode* n, size_t i, vector<int>& items) { if (!n || i > 62) return; if (items.size() <= i) items.resize(i + 1, NONE); items[i] = n->val; put(n->left, 2 * i + 1, items); put(n->right, 2 * i + 2, items); }
string strTree(TreeNode* n) { if (!n) return "None"; vector<int> items; put(n, 0, items); string s = "["; for (size_t i = 0; i < items.size(); i++) s += (i ? ", " : "") + (items[i] == NONE ? string("None") : to_string(items[i])); return s + "]"; }
template <class T> string str(const vector<T>& v) { string s = "["; for (size_t i = 0; i < v.size(); i++) s += (i ? ", " : "") + str(T(v[i])); return s + "]"; }
`;
const clean = (type) => type.replace(/\bconst\b|&/g, '').replace(/\s+/g, ' ').replace(/ ?\* ?/g, '*').trim();
// The return type and the parameter types of a function or method.
function sigOf(src, name) {
  const m = src.match(new RegExp(`(?:^|\\n)\\s*([\\w:<>,*& ]+?)\\s*\\b${name}\\s*\\(([^)]*)\\)\\s*\\{`));
  if (!m) return null;
  const parts = []; let depth = 0, cur = '';
  for (const ch of m[2]) { if (ch === '<') depth++; if (ch === '>') depth--; if (ch === ',' && !depth) { parts.push(cur); cur = ''; } else cur += ch; }
  if (cur.trim()) parts.push(cur);
  return { ret: clean(m[1]), types: parts.map((x) => clean(x.trim().replace(/\w+$/, ''))) };
}
function val(type, v) {
  const m = type.match(/^vector<(.*)>$/);
  if (m) return `${type}{${v.map((x) => val(m[1].trim(), x)).join(', ')}}`;
  if (type === 'string') return `string(${JSON.stringify(v)})`;
  if (type === 'char') return `'${v}'`;
  if (type.endsWith('*')) return 'nullptr';
  return String(v);
}
const lit = (type, d) => ('list' in d ? `mkList({${d.list.join(', ')}})` : 'tree' in d ? `mkTree({${d.tree.map((x) => (x == null ? 'NONE' : x)).join(', ')}})` : 'node' in d ? `nodeAt(a${d.node}, ${d.i})` : val(type, d.v));

// One program for a lesson: the solution and both traps, each in a namespace of its own. "prog 1.0" runs trap 1 on case 0.
function program(p, b, cases) {
  const name = entryOf(p), pick = b.lib?.guess && [...Array(1000).keys()].find((x) => b.lib.guess(x) === 0);
  let out = CPP_PRELUDE + (pick ? `int guess(int x) { return x > ${pick} ? -1 : x < ${pick} ? 1 : 0; }\n` : ''), main = '';
  const starts = [];
  for (let t = -1; t < b.traps.length; t++) {
    const src = sourceOf(p, 'cpp', t), ns = `S${t + 1}`;
    starts.push(out.split('\n').length);
    out += `namespace ${ns} {\n${src}\n}\n`;
    cases.forEach((c, k) => {
      let body;
      if (c.calls) {
        body = `${ns}::${name} o; vector<string> r; ` + c.calls.map(([m, ...a]) => {
          const call = `o.${m}(${a.map((x, i) => val(sigOf(src, m)?.types[i] || 'int', x)).join(', ')})`;
          return b.quiet?.includes(m) ? `${call};` : `r.push_back(str(${call}));`;
        }).join(' ') + ' string s = "["; for (size_t i = 0; i < r.size(); i++) s += (i ? ", " : "") + r[i]; cout << s + "]";';
      } else {
        const sig = sigOf(src, name) || { ret: 'int', types: [] };
        const show = sig.ret === 'TreeNode*' ? (c.want.startsWith('[') ? 'strTree' : 'strNode') : 'str';
        const call = `${ns}::${name}(${c.args.map((_, i) => `a${i}`).join(', ')})`;
        body = c.args.map((d, i) => `auto a${i} = ${lit(sig.types[i] || 'int', d)};`).join(' ') + (sig.ret === 'void' ? ` ${call}; cout << str(a0);` : ` cout << ${show}(${call});`);
      }
      main += `  if (key == "${t}.${k}") { ${body} }\n`;
    });
  }
  return { text: `${out}int main(int argc, char** argv) {\n  string key = argv[1];\n${main}  return 0;\n}\n`, starts };
}

const sh = (cmd, args, opts) => new Promise((done) => { execFile(cmd, args, { windowsHide: true, ...opts }, (err, stdout, stderr) => done({ err, stdout, stderr })); });
async function pool(items, size, work) { let i = 0; await Promise.all(Array.from({ length: size }, async () => { while (i < items.length) await work(items[i++]); })); }

if (ready.cpp.length) {
  if ((await sh(GXX, ['--version'])).err) { bad++; console.log('g++ is not on the PATH, so the C++ solutions were not run.'); } else {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'leet-cpp-'));
    await pool(ready.cpp, Math.max(2, Math.min(8, os.cpus().length - 1)), async (p) => {
      const b = BUILD[p.n], cases = casesOf(p, b), file = path.join(dir, `p${p.n}.cpp`), exe = path.join(dir, `p${p.n}.exe`);
      const prog = program(p, b, cases);
      fs.writeFileSync(file, prog.text);
      const built = await sh(GXX, ['-std=c++20', '-O1', '-w', '-static', file, '-o', exe]);
      const broken = new Set(); // which of solution / trap 1 / trap 2 has a compile error
      if (built.err) {
        const errors = built.stderr.split('\n').filter((x) => /error/.test(x));
        errors.forEach((x) => { const n = +(x.match(/\.cpp:(\d+):/) || [])[1]; broken.add(prog.starts.findLastIndex((s) => s <= n) - 1); });
        console.log(`${p.n} ${p.slug}: cpp`, errors.slice(0, 3).map((x) => x.replace(/^.*\.cpp:\d+:\d+: /, '')).join(' | '));
      }
      const n = await judge(p, 'cpp', async (t, c) => {
        if (built.err) return broken.has(t) || broken.has(-2) ? 'does not fit' : t < 0 ? cases[c].want : 'not run'; // one broken part stops the whole program
        let r = await sh(exe, [`${t}.${c}`], { timeout: 4000 });
        if (r.err?.killed || !r.err && !r.stdout.trim()) r = await sh(exe, [`${t}.${c}`], { timeout: 20000 }); // a busy computer can make a short run look endless, or lose its output
        return r.err ? (r.err.killed ? 'never stops' : 'error') : r.stdout.trim();
      });
      ran.cpp += n;
    });
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

console.log(`${todo.length} lessons. Text complete: ${ready.js.length} JavaScript, ${ready.cpp.length} C++. Runs: ${ran.js} JavaScript, ${ran.cpp} C++ cases (each also with both traps). ${bad} problems`);
process.exit(bad ? 1 : 0);
