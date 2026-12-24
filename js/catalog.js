// The ordered list of lessons and the text helpers shared by the site and tools/build-pages.mjs.
import { PROBLEMS, tracer } from './trace.js';
import { JAVA } from './java.js';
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

// Java lines, each with the Python lines it belongs to (the hidden "//@n" comments).
const javaCache = new Map();
export function javaLines(p) {
  if (!javaCache.has(p.n)) {
    javaCache.set(p.n, JAVA[p.n].replace(/^\n/, '').split('\n').map((ln) => {
      const m = ln.match(/\s*\/\/@([\d,]+)\s*$/);
      return { text: m ? ln.slice(0, m.index) : ln, tags: m ? m[1].split(',').map(Number) : [] };
    }));
  }
  return javaCache.get(p.n);
}

export const HOME_TITLE = 'LeetCode 75 Explained: Animated Solutions in Java and Python';
export const SPOT_TITLE = 'Spot the Pattern: Which Algorithm Solves It? | Leet 75';
export const pageTitle = (p) => `${p.title} (LeetCode ${p.n}) Explained Step by Step | Leet 75`;
