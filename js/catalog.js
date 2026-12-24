// The ordered list of lessons and the text helpers shared by the site and tools/build-pages.mjs.
import { PROBLEMS, tracer } from './trace.js';
import { JAVA } from './java.js';
import { CPP, CPP_TRAPS } from './cpp.js';
import { JS, JS_TRAPS } from './javascript.js';
import './problems/p1.js';
import './problems/p2.js';
import './problems/p3.js';
import './problems/p4.js';
import './problems/p5.js';

export const TOPICS = ['Array / String', 'Two Pointers', 'Sliding Window', 'Prefix Sum', 'Hash Map / Set', 'Stack', 'Queue', 'Linked List',
  'Binary Tree · DFS', 'Binary Tree · BFS', 'Binary Search Tree', 'Graphs · DFS', 'Graphs · BFS', 'Heap / Priority Queue', 'Binary Search',
  'Backtracking', 'DP · 1D', 'DP · Multidimensional', 'Bit Manipulation', 'Trie', 'Intervals', 'Monotonic Stack'];

export const ALL = [...PROBLEMS].sort((a, b) => TOPICS.indexOf(a.topic) - TOPICS.indexOf(b.topic));
ALL.forEach((p, i) => { p.pos = i + 1; });

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const fmt = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');

const cache = new Map();
export function stepsOf(p) {
  if (!cache.has(p.slug)) { const t = tracer(); p.run(t); cache.set(p.slug, t.steps); }
  return cache.get(p.slug);
}

// The code languages. Python is the one that really runs; the others follow its line numbers.
export const LANGS = { java: 'Java', python: 'Python', cpp: 'C++', js: 'JS' };
const SOURCES = { java: JAVA, cpp: CPP, js: JS }, TRAPS = { cpp: CPP_TRAPS, js: JS_TRAPS };

// The lines of a solution, each with the Python lines it belongs to (the hidden "//@n" comments).
const lineCache = new Map();
export function linesOf(p, lang) {
  const key = lang + p.n;
  if (!lineCache.has(key)) {
    lineCache.set(key, lang === 'python' ? p.code.split('\n').map((text, i) => ({ text, tags: [i + 1] })) : SOURCES[lang][p.n].replace(/^\n/, '').split('\n').map((ln) => {
      const m = ln.match(/\s*\/\/@([\d,]+)\s*$/);
      return { text: m ? ln.slice(0, m.index) : ln, tags: m ? m[1].split(',').map(Number) : [] };
    }));
  }
  return lineCache.get(key);
}
// A "Build the code" trap in the chosen language. trap: its entry in build.js, i: its place among the lesson's traps.
export const trapOf = (p, trap, i, lang) => (lang === 'python' ? trap[2] : lang === 'java' ? trap[1] : TRAPS[lang][p.n][i]);

export const HOME_TITLE = 'LeetCode 75 Explained: Animated Solutions in Java and Python';
export const SPOT_TITLE = 'Spot the Pattern: Which Algorithm Solves It? | Leet 75';
export const pageTitle = (p) => `${p.title} (LeetCode ${p.n}) Explained Step by Step | Leet 75`;
