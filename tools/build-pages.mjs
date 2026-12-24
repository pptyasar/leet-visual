// Writes everything search engines and AI agents read, from the lesson files:
//   index.html (its marked parts), spot.html, p/<slug>.html, sitemap.xml, robots.txt, llms.txt, llms-full.txt
// Run after changing a lesson:  node tools/build-pages.mjs
import fs from 'node:fs';
import { ALL, TOPICS, esc, fmt, stepsOf, linesOf, pageTitle, HOME_TITLE, SPOT_TITLE } from '../js/catalog.js';
import { EASY } from '../js/easy.js';
import { SPOT } from '../js/spot.js';

const SITE = 'https://www.leet-visual.app'; // change this if the site moves to another domain
const root = new URL('../', import.meta.url);
const write = (f, s) => fs.writeFileSync(new URL(f, root), s);
const url = (p) => `${SITE}/p/${p.slug}`;
const plain = (s) => s.replace(/`/g, '');
const code = (p, lang) => linesOf(p, lang).map((l) => l.text).join('\n').trimEnd();
const CODE = [['java', 'Java'], ['python', 'Python'], ['cpp', 'C++'], ['js', 'JavaScript']]; // [language, its name]; js is fenced as javascript
const cut = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '') + '…');

const HOME_DESC = 'All 75 LeetCode 75 problems as animated, step-by-step walkthroughs, with solutions in Java, Python, C++ and JavaScript. Free, no sign-up.';
const desc = (p) => cut(`${p.title}, animated step by step in Java, Python, C++ and JavaScript. ${plain(p.ask)}`, 158);

function head({ title, description, path, type, data }) {
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c');
  return `
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${SITE}${path}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="Leet 75, Step by Step">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${SITE}${path}">
  <meta property="og:image" content="${SITE}/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${ld}</script>
  `;
}

const shell = fs.readFileSync(new URL('index.html', root), 'utf8').replace(/\r\n/g, '\n');
function page(meta, body) {
  const put = (s, tag, v) => {
    const a = `<!--${tag}-->`, b = `<!--/${tag}-->`, i = s.indexOf(a), j = s.indexOf(b);
    if (i < 0 || j < i) throw new Error(`index.html lost its ${a} marker`);
    return s.slice(0, i + a.length) + v + s.slice(j);
  };
  return put(put(shell, 'head', head(meta)), 'app', body);
}

// ---------- Lessons ----------

fs.mkdirSync(new URL('p/', root), { recursive: true });
ALL.forEach((p, i) => {
  const prev = ALL[i - 1], next = ALL[i + 1], steps = stepsOf(p);
  const data = [
    { '@type': 'LearningResource', name: `${p.title} (LeetCode ${p.n})`, description: desc(p), url: url(p), inLanguage: 'en', isAccessibleForFree: true,
      learningResourceType: 'Interactive walkthrough', educationalLevel: p.diff, teaches: p.topic, image: `${SITE}/og.png`,
      isPartOf: { '@type': 'WebSite', name: 'Leet 75, Step by Step', url: SITE + '/' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'All problems', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: p.title, item: url(p) }] },
  ];
  write(`p/${p.slug}.html`, page({ title: pageTitle(p), description: desc(p), path: `/p/${p.slug}`, type: 'article', data }, `
<article class="doc">
<p><a href="/">All problems</a> / ${esc(p.topic)}</p>
<h1>${esc(p.title)}</h1>
<p>LeetCode ${p.n} · ${p.diff} · ${esc(p.topic)} · Time ${esc(p.time)} · Space ${esc(p.space)}</p>
<p>${fmt(p.ask)}</p>
<p>Example: <code>${esc(p.input)}</code></p>
<h2>The easy way</h2>
<ol>${EASY[p.n].map(([, t]) => `<li>${fmt(t)}</li>`).join('')}</ol>
<p><strong>Remember:</strong> ${fmt(p.idea)}</p>
${CODE.map(([lang, name]) => `<h2>${name} solution</h2>\n<pre><code>${esc(code(p, lang))}</code></pre>`).join('\n')}
<h2>Walkthrough of the example</h2>
<ol>${steps.map((s) => `<li><strong>${esc(s.title)}.</strong> ${fmt(s.text)}</li>`).join('\n')}</ol>
<p>${prev ? `Previous: <a href="/p/${prev.slug}">${esc(prev.title)}</a>. ` : ''}${next ? `Next: <a href="/p/${next.slug}">${esc(next.title)}</a>.` : ''}</p>
</article>`));
});

// ---------- Home ----------

const topics = TOPICS.map((t) => [t, ALL.filter((p) => p.topic === t)]).filter(([, ps]) => ps.length);
write('index.html', page({ title: HOME_TITLE, description: HOME_DESC, path: '/', type: 'website', data: [
  { '@type': 'WebSite', name: 'Leet 75, Step by Step', url: SITE + '/', description: HOME_DESC, inLanguage: 'en' },
  { '@type': 'ItemList', name: 'LeetCode 75 problems', numberOfItems: ALL.length, itemListElement: ALL.map((p) => ({ '@type': 'ListItem', position: p.pos, name: p.title, url: url(p) })) },
] }, `
<div class="doc">
<h1>See each algorithm run, one step at a time.</h1>
<p>${HOME_DESC}</p>
<p><a href="/spot">Spot the pattern</a>: read a short problem and pick the pattern that solves it.</p>
${topics.map(([t, ps]) => `<h2>${esc(t)}</h2>\n<ul>${ps.map((p) => `<li><a href="/p/${p.slug}">${esc(p.title)}</a> (LeetCode ${p.n}, ${p.diff})</li>`).join('')}</ul>`).join('\n')}
</div>`));

// ---------- Spot the pattern ----------

const SPOT_DESC = `${SPOT.length} short coding problems. Read one, pick the pattern that solves it, see why the others fail, and watch it run. Free, no sign-up.`;
const bare = (s) => esc(s.replace(/\*/g, ''));
write('spot.html', page({ title: SPOT_TITLE, description: SPOT_DESC, path: '/spot', type: 'website', data: [
  { '@type': 'LearningResource', name: 'Spot the pattern', description: SPOT_DESC, url: SITE + '/spot', inLanguage: 'en', isAccessibleForFree: true, learningResourceType: 'Quiz', teaches: 'Choosing the right algorithm pattern' },
] }, `
<div class="doc">
<p><a href="/">All problems</a></p>
<h1>Spot the pattern</h1>
<p>${SPOT_DESC}</p>
${TOPICS.filter((t) => SPOT.some((z) => z.t === t)).map((t) => `<h2>${esc(t)}</h2>\n${SPOT.filter((z) => z.t === t).map((z) => `<p>${bare(z.q)}</p>\n<p><strong>Why ${esc(t)}:</strong> ${bare(z.why)} <a href="/p/${z.see}">See it run</a>.</p>`).join('\n')}`).join('\n')}
</div>`));

// ---------- Files for crawlers and AI agents ----------

write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[SITE + '/', SITE + '/spot', ...ALL.map(url)].map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);

const intro = `# Leet 75, Step by Step\n\n> ${HOME_DESC}\n\nEach lesson has a short plain-English explanation, solutions in Java, Python, C++ and JavaScript, time and space complexity, and a step-by-step run of an example. Add \`#4\` to a lesson address to open its fourth step. An independent study aid, not affiliated with LeetCode.\n`;
write('llms.txt', `${intro}\nEverything in one file: ${SITE}/llms-full.txt\n\nPractice choosing a pattern: ${SITE}/spot\n\n${topics.map(([t, ps]) => `## ${t}\n\n${ps.map((p) => `- [${p.title}](${url(p)}): LeetCode ${p.n}, ${p.diff}. ${plain(p.idea)}`).join('\n')}`).join('\n\n')}\n`);
write('llms-full.txt', `${intro}\n${ALL.map((p) => `## ${p.title} (LeetCode ${p.n})

Page: ${url(p)}
Topic: ${p.topic}. Difficulty: ${p.diff}. Time: ${p.time}. Space: ${p.space}.

${p.ask}

Example: \`${p.input}\`

${EASY[p.n].map(([, t], k) => `${k + 1}. ${t}`).join('\n')}

Key idea: ${p.idea}

${CODE.map(([lang]) => '\`\`\`' + (lang === 'js' ? 'javascript' : lang) + '\n' + code(p, lang) + '\n\`\`\`').join('\n\n')}`).join('\n\n')}\n`);

console.log(`${ALL.length} lesson pages, sitemap, robots.txt, llms.txt and llms-full.txt written`);
