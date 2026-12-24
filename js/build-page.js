// The "Build the code" page (/p/<slug>#build): tap the mixed-up lines in the right order.
// After every line, the code so far really runs in the scene.
import { BUILD } from './build.js';
import { esc, javaLines } from './catalog.js';
import { tracer } from './trace.js';
import { codeBuilt } from './visits.js';

const games = new Map(); // slug -> { k: lines placed, order, misses, hints, hint, say }
const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fresh = (b) => ({ k: 0, order: mix([...b.lines.keys(), ...b.traps.map((_, i) => 'x' + i)]), misses: 0, hints: 0, hint: false, say: null });
const show = (a) => `[${a.join(', ')}]`;

let now = null; // what is on screen: { app, p, b, g, lang, langs, play }
export function buildPage(app, p, lang, langs, play) {
  const b = BUILD[p.n], entering = !now || now.p !== p || !app.querySelector('.build');
  if (!games.has(p.slug)) games.set(p.slug, fresh(b));
  now = { app, p, b, g: games.get(p.slug), lang, langs, play };
  draw();
  if (entering) scrollTo({ top: 0, behavior: 'instant' });
}

const source = () => (now.lang === 'python' ? now.p.code.split('\n').map((text, i) => ({ text, tags: [i + 1] })) : javaLines(now.p));
const textOf = (id, src) => (typeof id === 'string' ? now.b.traps[id.slice(1)][now.lang] : src.find((l) => l.tags.includes(now.b.lines[id].py)).text.trim());

function draw() {
  const { app, p, b, g, langs } = now, src = source(), done = g.k === b.lines.length;
  const row = (text, cls = '') => `<div class="bl ${cls}"><pre>${text}</pre></div>`;
  const code = src.map((l) => {
    const i = b.lines.findIndex((x) => l.tags.includes(x.py)), pad = l.text.match(/^\s*/)[0];
    if (i < 0) return row(esc(l.text), 'given');
    if (i < g.k) return row(esc(l.text), i === g.k - 1 ? 'mine last' : 'mine');
    return row(`${pad}<i>${i === g.k ? '? next line' : ''}</i>`, i === g.k ? 'gap next' : 'gap');
  }).join('');
  const left = g.order.filter((id) => (typeof id === 'string' ? !done : id >= g.k));
  app.innerHTML = `
    <div class="spot build">
      <div class="shead">
        <div><p class="crumb"><a href="/p/${p.slug}">← Back to the lesson</a></p><h1>Build the code: ${esc(p.title)}</h1><p class="btask">${esc(b.task)}</p></div>
        <span class="bcount">${g.k} of ${b.lines.length} lines</span>
      </div>
      <div class="panel bcode">
        <div class="codep"><div class="codehead"><h4>Your code</h4>${langs}</div><div class="bls">${code}</div></div>
        <div class="bsay ${done ? 'ok' : g.say ? g.say.kind : ''}" role="status">${done
    ? `<b>✓ You built it.</b> ${esc(b.notes[g.k])} ${g.misses ? `${g.misses} wrong ${g.misses === 1 ? 'try' : 'tries'} on the way. Do it again and aim for none.` : 'Not one wrong try.'}`
    : g.say ? g.say.html : g.hint ? `<b>Hint.</b> ${esc(b.lines[g.k].hint)}` : g.k ? `<b>Good.</b> ${esc(b.notes[g.k])}` : '<b>Your turn.</b> Which line comes first? Two of these do not belong.'}</div>
        ${done ? `<div class="bend"><a class="btn primary" href="https://leetcode.com/problems/${p.slug}/" target="_blank" rel="noopener">Now write it on LeetCode ↗</a><button type="button" class="btn ghost" id="bAgain">Build it again</button></div>`
    : `<div class="tray">${left.map((id) => `<button type="button" data-id="${id}">${esc(textOf(id, src))}</button>`).join('')}</div>
        <button type="button" class="skip" id="bHint">${g.hint ? 'Put the line in for me' : 'Give me a hint'}</button>`}
      </div>
      <div class="panel sscene brun">
        <div class="sshow"><canvas id="demo" role="img" aria-label="Your code running"></canvas><span class="demotag" id="demotag"></span><button type="button" class="again" id="bRun" aria-label="Run it again">↻<span> Run again</span></button></div>
        <div class="bout"><span><small>Your code gives</small><b class="${done ? 'ok' : ''}" id="bGives"></b></span><span><small>We want</small><b>${show(b.goal)}</b></span></div>
      </div>
    </div>`;
  app.querySelectorAll('.tray button').forEach((el) => el.addEventListener('click', () => pick(el)));
  const on = (id, f) => { const el = document.getElementById(id); if (el) el.addEventListener('click', f); };
  on('bRun', run);
  on('bAgain', () => { games.set(p.slug, now.g = fresh(b)); draw(); });
  on('bHint', () => { g.hints++; g.say = null; if (g.hint) place(); else { g.hint = true; draw(); } });
  run();
  inView();
}

// On phones the scene stays at the top. Keep the message below it, not behind it.
function inView() {
  const box = now.app.querySelector('.brun'), top = document.querySelector('.top').offsetHeight;
  box.style.top = top + 6 + 'px';
  if (innerWidth > 980 || !now.g.k && !now.g.say) return;
  const hidden = top + 14 + box.offsetHeight - now.app.querySelector('.bsay').getBoundingClientRect().top;
  const spare = innerHeight - 16 - now.app.querySelector('.bcode').getBoundingClientRect().bottom; // room below: show more of the code
  if (Math.max(hidden, spare) > 0) scrollBy({ top: -Math.max(hidden, spare), behavior: 'instant' });
}

function run() {
  const t = tracer(), out = now.b.run(t, now.g.k);
  document.getElementById('bGives').textContent = show(out);
  now.play(t.steps);
}

function place() {
  const { g, b, p, lang } = now;
  g.k++; g.hint = false; g.say = null;
  if (g.k === b.lines.length) codeBuilt(p, lang, g.misses, g.hints);
  draw();
}

function pick(el) {
  const { g, b } = now, raw = el.dataset.id, id = raw[0] === 'x' ? raw : +raw;
  if (id === g.k) return place();
  g.misses++;
  const why = typeof id === 'string' ? b.traps[id.slice(1)].why : b.lines[id].early;
  g.say = { kind: 'bad', html: `<b>✗</b> <code>${esc(el.textContent)}</code> ${esc(why)}` };
  const box = now.app.querySelector('.bsay'); // the scene keeps running, so only the message changes
  box.className = 'bsay bad'; box.innerHTML = g.say.html; inView();
  el.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 200);
}

export function buildKey(e) {
  const el = now && now.app.querySelectorAll('.tray button')[e.key - 1];
  if (/^[1-9]$/.test(e.key) && el) pick(el);
}
