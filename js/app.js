import { PROBLEMS, tracer } from './trace.js';
import { Stage } from './iso.js';
import { EASY } from './easy.js';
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

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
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
let stage = null, demo = null, demoTimer = null, speed = +localStorage.getItem('leet75.speed') || 1, codeKey = '', lastVars = {};
function closeStage() { if (stage) stage.destroy(); if (demo) demo.destroy(); clearInterval(demoTimer); stage = demo = null; codeKey = ''; lastVars = {}; }

function pill() {
  const n = store.done.size;
  document.getElementById('progressPill').textContent = `${n} / ${ALL.length} done`;
}

// ---------- Home ----------

function home() {
  stop(); closeStage();
  document.title = 'Leet 75, Step by Step';
  const done = store.done;
  const next = ALL.find((p) => !done.has(p.slug)) || ALL[0];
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
      <a class="herodemo" href="#/p/move-zeroes/1" aria-label="Open the Move Zeroes lesson"><canvas id="demo"></canvas><span class="demotag" id="demotag"></span></a>
      <div class="herobar"><div class="bar"><i style="width:${pct}%"></i></div><span>${done.size} of ${ALL.length} done</span></div>
    </section>
    <div class="filter"><input id="q" type="search" placeholder="Filter by title, topic, number or difficulty" value="${esc(query)}" autocomplete="off"></div>
    <div id="list">${cards()}</div>`;
  startDemo();
  const input = document.getElementById('q');
  input.addEventListener('input', () => { query = input.value; document.getElementById('list').innerHTML = cards(); });
  if (focusSearch) { focusSearch = false; input.focus(); input.scrollIntoView({ block: 'center' }); }
  const rb = document.getElementById('resetBtn');
  if (rb) rb.addEventListener('click', () => { if (confirm('Clear your progress on all 75 problems?')) { store.reset(); pill(); home(); } });
  pill();
}

function cards() {
  const done = store.done, q = query.trim().toLowerCase();
  const match = (p) => !q || p.title.toLowerCase().includes(q) || p.topic.toLowerCase().includes(q) || String(p.n) === q || p.diff.toLowerCase() === q;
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
  return sections || '<p class="none">No problems match that filter.</p>';
}

function startDemo() {
  const reel = ['move-zeroes', 'reverse-linked-list', 'daily-temperatures'].map((s) => stepsOf(bySlug.get(s)));
  let r = 0, i = 0;
  demo = new Stage(document.getElementById('demo'), { interactive: false, max: 54, hud: false });
  const put = () => { document.getElementById('demotag').textContent = reel[r][i].title; demo.show(i); };
  demo.setLesson(reel[0]); put();
  if (demo.still) return;
  demoTimer = setInterval(() => {
    if (document.hidden) return;
    if (++i >= reel[r].length) { i = 0; r = (r + 1) % reel.length; demo.setLesson(reel[r]); }
    put();
  }, 1500);
}

// ---------- Lesson ----------

function lesson(p, stepNo) {
  const steps = stepsOf(p), n = steps.length;
  const i = Math.min(Math.max(stepNo, 1), n) - 1, s = steps[i];
  if (i === n - 1) { store.mark(p.slug); stop(); }
  document.title = `${p.title} · Leet 75`;
  const lines = [].concat(s.line || []);
  const code = codeLines(p, lines), easy = EASY[p.n], first = Math.min(...lines);
  const phase = i === n - 1 ? easy.length - 1 : Math.max(0, easy.findIndex(([end]) => first <= end));
  const prev = ALL[p.pos - 2], next = ALL[p.pos];
  const sameShell = app.dataset.slug === p.slug;
  const cardHtml = `
    <div class="stepno">Step ${i + 1} of ${n}</div>
    <h3>${esc(s.title)}</h3>
    <p>${fmt(s.text)}</p>
    ${i === n - 1 ? `<p class="remember"><b>Remember</b> ${fmt(p.idea)}</p>` : ''}
    <div class="nav">
      <button class="btn ghost" id="backBtn" type="button" ${i === 0 ? 'disabled' : ''}>← Back</button>
      ${i < n - 1
    ? `<button class="btn primary" id="nextBtn" type="button">Next: ${esc(steps[i + 1].title)} →</button>`
    : next ? `<a class="btn primary" href="#/p/${next.slug}/1">Next problem: ${esc(next.title)} →</a>` : '<a class="btn primary" href="#/">All 75 done. Back to the list</a>'}
    </div>
    <div class="keys"><kbd>←</kbd><kbd>→</kbd> step · <kbd>Space</kbd> ${timer ? 'pause' : 'play'} · <kbd>R</kbd> restart</div>`;
  const tl = steps.map((x, k) => `<a class="dot${k === i ? ' cur' : k < i ? ' past' : ''}" href="#/p/${p.slug}/${k + 1}" title="${esc(x.title)}">${k + 1}</a>`).join('');

  if (!sameShell) {
    closeStage();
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
        <div class="main">
          <ol class="easy" id="easy" aria-label="The easy way">${easy.map(([, tx], k) => `<li><b>${k + 1}</b><span>${fmt(tx)}</span></li>`).join('')}</ol>
          <div class="stage" id="stage">
            <div class="scroller"><canvas id="cv" role="img"></canvas></div>
            <div class="hud" id="hud"></div>
            <div class="tools">
              <button type="button" id="replayBtn" title="Play this step again">↻ Replay step</button>
              <button type="button" id="speedBtn" title="Animation speed"></button>
            </div>
            <span class="hint">drag to turn</span>
          </div>
        </div>
        <aside class="side">
          <div class="panel step" id="card"></div>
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
    document.getElementById('replayBtn').addEventListener('click', () => stage.replay());
    const sb = document.getElementById('speedBtn'), paint = () => { sb.textContent = speed + '×'; stage.speed = speed; };
    sb.addEventListener('click', () => { const o = [0.5, 1, 1.5, 2]; speed = o[(o.indexOf(speed) + 1) % o.length]; localStorage.setItem('leet75.speed', speed); paint(); if (timer) { stop(); toggle(p); } });
    stage = new Stage(document.getElementById('cv')); paint(); stage.setLesson(steps);
    window.scrollTo(0, 0);
  }
  if (stage.idx !== i) stage.show(i);
  document.getElementById('cv').setAttribute('aria-label', `${s.title}. ${s.text}`);
  hud(s, steps);
  [...document.getElementById('easy').children].forEach((el, k) => { el.className = k === phase ? 'now' : k < phase ? 'was' : ''; });
  document.getElementById('card').innerHTML = cardHtml;
  const box = document.getElementById('code');
  if (codeKey !== p.slug + lang) { // build once, then only move the highlight
    codeKey = p.slug + lang;
    box.innerHTML = code.map((l, k) => `<div class="ln"><span>${k + 1}</span><pre>${esc(l.text) || ' '}</pre></div>`).join('');
    document.getElementById('codehead').innerHTML = `<h4>Solution</h4>${langSwitch()}`;
  }
  code.forEach((l, k) => box.children[k].classList.toggle('cur', l.cur));
  document.getElementById('dots').innerHTML = tl;
  document.getElementById('playBtn').textContent = timer ? '❚❚ Pause' : '▶ Play';
  const cur = document.querySelector('#code .cur');
  if (cur && box.scrollHeight > box.clientHeight) box.scrollTo({ top: Math.max(0, cur.offsetTop - box.clientHeight / 2), behavior: 'smooth' });
  document.getElementById('backBtn').addEventListener('click', () => go(p, i));
  const nb = document.getElementById('nextBtn');
  if (nb) nb.addEventListener('click', () => go(p, i + 2));
  pill();
}

// Small cards over the scene for counters and running values. A card flashes when its value changes.
function hud(s, steps) {
  const el = document.getElementById('hud'), v = s.parts.filter((x) => x.type === 'vars').flatMap((x) => x.items);
  el.innerHTML = v.map(([k, x]) => `<div class="metric${k in lastVars && lastVars[k] !== x ? ' hit' : ''}"><small>${esc(k)}</small><b>${esc(x)}</b></div>`).join('');
  lastVars = Object.fromEntries(v);
}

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
  }, 2600 / speed);
  route();
}

// Count one page view per lesson opened, not one per step.
let lastView = '';
function countView(path, route) {
  if (path === lastView) return;
  lastView = path;
  if (window.va) window.va('pageview', { route, path });
}

function route() {
  const c = current();
  if (c) countView('/p/' + c.p.slug, '/p/[slug]'); else countView('/', '/');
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
  if (stage) stage.colors(); if (demo) demo.colors();
});

route();
