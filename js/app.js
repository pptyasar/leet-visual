import { PROBLEMS, tracer } from './trace.js';
import { renderParts, esc } from './viz.js';
import { JAVA } from './java.js';
import './problems/p1.js';
import './problems/p2.js';
import './problems/p3.js';
import './problems/p4.js';
import './problems/p5.js';

const TOPICS = ['Array / String', 'Two Pointers', 'Sliding Window', 'Prefix Sum', 'Hash Map / Set', 'Stack', 'Queue', 'Linked List',
  'Binary Tree · DFS', 'Binary Tree · BFS', 'Binary Search Tree', 'Graphs · DFS', 'Graphs · BFS', 'Heap / Priority Queue', 'Binary Search',
  'Backtracking', 'DP · 1D', 'DP · Multidimensional', 'Bit Manipulation', 'Trie', 'Intervals', 'Monotonic Stack'];

const ALL = [...PROBLEMS].sort((a, b) => TOPICS.indexOf(a.topic) - TOPICS.indexOf(b.topic));
ALL.forEach((p, i) => { p.pos = i + 1; });
const bySlug = new Map(ALL.map((p) => [p.slug, p]));

const app = document.getElementById('app');
const store = {
  get done() { try { return new Set(JSON.parse(localStorage.getItem('leet75.done') || '[]')); } catch { return new Set(); } },
  mark(slug) { const d = this.done; if (!d.has(slug)) { d.add(slug); localStorage.setItem('leet75.done', JSON.stringify([...d])); } },
  reset() { localStorage.removeItem('leet75.done'); },
};

const cache = new Map();
function stepsOf(p) {
  if (!cache.has(p.slug)) { const t = tracer(); p.run(t); cache.set(p.slug, t.steps); }
  return cache.get(p.slug);
}

const LANGS = { java: 'Java', python: 'Python' };
let lang = LANGS[localStorage.getItem('leet75.lang')] ? localStorage.getItem('leet75.lang') : 'java';
const javaCache = new Map();
// Returns the code lines for the chosen language and which of them match the given Python lines.
function codeLines(p, pyLines) {
  if (lang === 'python') return p.code.split('\n').map((text, k) => ({ text, cur: pyLines.includes(k + 1) }));
  if (!javaCache.has(p.n)) {
    javaCache.set(p.n, JAVA[p.n].replace(/^\n/, '').split('\n').map((ln) => {
      const m = ln.match(/\s*\/\/@([\d,]+)\s*$/);
      return { text: m ? ln.slice(0, m.index) : ln, tags: m ? m[1].split(',').map(Number) : [] };
    }));
  }
  return javaCache.get(p.n).map((l) => ({ text: l.text, cur: l.tags.some((x) => pyLines.includes(x)) }));
}
const langSwitch = () => `<span class="langs" role="group" aria-label="Code language">${Object.entries(LANGS).map(([k, v]) => `<button type="button" data-lang="${k}" class="${k === lang ? 'on' : ''}" aria-pressed="${k === lang}">${v}</button>`).join('')}</span>`;
function paintLang() { document.getElementById('topLang').innerHTML = langSwitch(); }

const fmt = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
let timer = null, query = '', focusSearch = false;
const stop = () => { clearInterval(timer); timer = null; };

function pill() {
  const n = store.done.size;
  document.getElementById('progressPill').textContent = `${n} / ${ALL.length} done`;
}

// ---------- Home ----------

function home() {
  stop();
  document.title = 'Leet 75, Step by Step';
  const done = store.done, q = query.trim().toLowerCase();
  const match = (p) => !q || p.title.toLowerCase().includes(q) || p.topic.toLowerCase().includes(q) || String(p.n) === q || p.diff.toLowerCase() === q;
  const next = ALL.find((p) => !done.has(p.slug)) || ALL[0];
  let sections = '';
  for (const topic of TOPICS) {
    const ps = ALL.filter((p) => p.topic === topic && match(p));
    if (!ps.length) continue;
    const total = ALL.filter((p) => p.topic === topic), d = total.filter((p) => done.has(p.slug)).length;
    sections += `<section class="topic"><h2>${esc(topic)} <span>${d} / ${total.length}</span></h2><div class="cards">` +
      ps.map((p) => `<a class="card${done.has(p.slug) ? ' done' : ''}" href="#/p/${p.slug}/1">
        <span class="num">${String(p.pos).padStart(2, '0')}</span>
        <span class="ct">${esc(p.title)}</span>
        <span class="meta"><span class="diff ${p.diff.toLowerCase()}">${p.diff}</span><span class="tick">${done.has(p.slug) ? '✓ done' : '#' + p.n}</span></span>
      </a>`).join('') + '</div></section>';
  }
  const pct = Math.round((done.size / ALL.length) * 100);
  app.innerHTML = `
    <section class="hero">
      <div>
        <p class="eyebrow">75 problems · 22 patterns</p>
        <h1>See each algorithm run, one step at a time.</h1>
        <p class="lede">Every problem in the LeetCode 75 study plan as a short walkthrough: the data on screen, the line of code that is running, and one plain sentence about what just happened.</p>
        <div class="heroact">
          <a class="btn primary" href="#/p/${next.slug}/1">${done.size ? 'Continue' : 'Start'}: ${esc(next.title)} →</a>
          ${done.size ? '<button class="btn ghost" id="resetBtn" type="button">Reset progress</button>' : ''}
        </div>
      </div>
      <div class="herostat">
        <div class="ring" style="--p:${pct}"><b>${done.size}</b><span>of ${ALL.length}</span></div>
        <div class="bar"><i style="width:${pct}%"></i></div>
      </div>
    </section>
    <div class="filter"><input id="q" type="search" placeholder="Filter by title, topic, number or difficulty" value="${esc(query)}" autocomplete="off"></div>
    ${sections || '<p class="none">No problems match that filter.</p>'}`;
  const input = document.getElementById('q');
  input.addEventListener('input', () => { query = input.value; const pos = input.selectionStart; home(); const n = document.getElementById('q'); n.focus(); n.setSelectionRange(pos, pos); });
  if (focusSearch) { focusSearch = false; input.focus(); input.scrollIntoView({ block: 'center' }); }
  const rb = document.getElementById('resetBtn');
  if (rb) rb.addEventListener('click', () => { if (confirm('Clear your progress on all 75 problems?')) { store.reset(); pill(); home(); } });
  pill();
}

// ---------- Lesson ----------

function lesson(p, stepNo) {
  const steps = stepsOf(p), n = steps.length;
  const i = Math.min(Math.max(stepNo, 1), n) - 1, s = steps[i];
  if (i === n - 1) { store.mark(p.slug); stop(); }
  document.title = `${p.title} · Leet 75`;
  const lines = [].concat(s.line || []);
  const code = codeLines(p, lines).map((l, k) => `<div class="ln${l.cur ? ' cur' : ''}"><span>${k + 1}</span><pre>${esc(l.text) || ' '}</pre></div>`).join('');
  const prev = ALL[p.pos - 2], next = ALL[p.pos];
  const sameShell = app.dataset.slug === p.slug;
  const scene = `<div class="scene">${renderParts(s.parts)}</div>`;
  const cardHtml = `
    <div class="stepno">Step ${i + 1} of ${n}</div>
    <h3>${esc(s.title)}</h3>
    <p>${fmt(s.text)}</p>
    <div class="nav">
      <button class="btn ghost" id="backBtn" type="button" ${i === 0 ? 'disabled' : ''}>← Back</button>
      ${i < n - 1
    ? `<button class="btn primary" id="nextBtn" type="button">Next: ${esc(steps[i + 1].title)} →</button>`
    : next ? `<a class="btn primary" href="#/p/${next.slug}/1">Next problem: ${esc(next.title)} →</a>` : '<a class="btn primary" href="#/">All 75 done. Back to the list</a>'}
    </div>
    <div class="keys"><kbd>←</kbd><kbd>→</kbd> step · <kbd>Space</kbd> ${timer ? 'pause' : 'play'} · <kbd>R</kbd> restart</div>`;
  const tl = steps.map((x, k) => `<a class="dot${k === i ? ' cur' : k < i ? ' past' : ''}" href="#/p/${p.slug}/${k + 1}" title="${esc(x.title)}">${k + 1}</a>`).join('');

  if (!sameShell) {
    app.dataset.slug = p.slug;
    app.innerHTML = `
      <div class="lesson">
        <div class="lhead">
          <p class="crumb"><a href="#/">All problems</a> / ${esc(p.topic)} / Problem ${p.pos} of ${ALL.length}</p>
          <h1>${esc(p.title)}</h1>
          <div class="badges">
            <span class="diff ${p.diff.toLowerCase()}">${p.diff}</span>
            <span class="badge">Time ${esc(p.time)}</span><span class="badge">Space ${esc(p.space)}</span>
            <span class="badge">${n} steps</span>
            <a class="badge link" href="https://leetcode.com/problems/${p.slug}/" target="_blank" rel="noopener">Try it on LeetCode ↗</a>
          </div>
          <p class="ask">${fmt(p.ask)}</p>
          <p class="input"><b>Example</b> <code>${esc(p.input)}</code></p>
        </div>
        <div class="stage" id="stage"></div>
        <aside class="side">
          <div class="panel step" id="card"></div>
          <div class="panel idea"><h4>Key idea</h4><p>${fmt(p.idea)}</p></div>
          <div class="panel codep"><div class="codehead" id="codehead"></div><div class="code" id="code"></div></div>
        </aside>
        <div class="timeline">
          <button class="btn ghost small" id="playBtn" type="button"></button>
          <div class="dots" id="dots"></div>
          <div class="pn">
            ${prev ? `<a href="#/p/${prev.slug}/1" title="${esc(prev.title)}">← Prev</a>` : ''}
            ${next ? `<a href="#/p/${next.slug}/1" title="${esc(next.title)}">Next →</a>` : ''}
          </div>
        </div>
      </div>`;
    document.getElementById('playBtn').addEventListener('click', () => toggle(p));
    window.scrollTo(0, 0);
  }
  document.getElementById('stage').innerHTML = scene;
  fit();
  document.getElementById('card').innerHTML = cardHtml;
  document.getElementById('code').innerHTML = code;
  document.getElementById('codehead').innerHTML = `<h4>Solution</h4>${langSwitch()}`;
  document.getElementById('dots').innerHTML = tl;
  document.getElementById('playBtn').textContent = timer ? '❚❚ Pause' : '▶ Play';
  const cur = document.querySelector('#code .cur');
  if (cur) { const box = document.getElementById('code'); box.scrollTop = Math.max(0, cur.offsetTop - box.clientHeight / 2); }
  document.getElementById('backBtn').addEventListener('click', () => go(p, i));
  const nb = document.getElementById('nextBtn');
  if (nb) nb.addEventListener('click', () => go(p, i + 2));
  pill();
}

// On desktop the lesson fills exactly one screen, so shrink the drawing when it would not fit.
const oneScreen = matchMedia('(min-width: 981px) and (min-height: 600px)');
function fit() {
  const stage = document.getElementById('stage'), scene = stage && stage.firstElementChild;
  if (!scene) return;
  scene.style.zoom = 1;
  if (!oneScreen.matches) return;
  const cs = getComputedStyle(stage);
  const w = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const h = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  const z = Math.min(1, w / scene.scrollWidth, h / scene.scrollHeight);
  scene.style.zoom = Math.max(0.45, Math.floor(z * 100) / 100);
}
window.addEventListener('resize', fit);

const go = (p, stepNo) => { location.hash = `#/p/${p.slug}/${stepNo}`; };
const current = () => {
  const m = location.hash.match(/^#\/p\/([^/]+)(?:\/(\d+))?/);
  return m && bySlug.has(m[1]) ? { p: bySlug.get(m[1]), step: +(m[2] || 1) } : null;
};

function toggle(p) {
  if (timer) { stop(); route(); return; }
  const c = current();
  if (c && c.step >= stepsOf(p).length) go(p, 1);
  timer = setInterval(() => {
    const now = current();
    if (!now || now.step >= stepsOf(now.p).length) { stop(); route(); return; }
    go(now.p, now.step + 1);
  }, 1800);
  route();
}

function route() {
  const c = current();
  if (c) lesson(c.p, c.step);
  else { delete app.dataset.slug; home(); }
}

window.addEventListener('hashchange', route);
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
  if (e.target.matches('input, textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  const c = current();
  if (!c) return;
  const n = stepsOf(c.p).length;
  if (e.key === 'ArrowRight' && c.step < n) go(c.p, c.step + 1);
  else if (e.key === 'ArrowLeft' && c.step > 1) go(c.p, c.step - 1);
  else if (e.key === ' ') { e.preventDefault(); toggle(c.p); }
  else if (e.key.toLowerCase() === 'r') go(c.p, 1);
});

function openSearch() {
  stop(); focusSearch = true;
  if (current()) location.hash = '#/'; else home();
}
document.getElementById('searchBtn').addEventListener('click', openSearch);
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-lang]');
  if (!b || b.dataset.lang === lang) return;
  lang = b.dataset.lang; localStorage.setItem('leet75.lang', lang);
  paintLang();
  if (current()) route();
});
paintLang();
document.getElementById('themeBtn').addEventListener('click', () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t; localStorage.setItem('leet75.theme', t);
});

route();
