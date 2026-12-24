// Prints what a translator needs for a lesson: node tools/show-lesson.mjs 283 392
import { ALL, linesOf } from '../js/catalog.js';
import { BUILD } from '../js/build.js';
import { JAVA } from '../js/java.js';
import { WANT, MORE } from './answers.mjs';
for (const n of process.argv.slice(2).map(Number)) {
  const p = ALL.find((x) => x.n === n), b = BUILD[n];
  console.log(`\n================ ${n} ${p.slug}\nexample: ${p.input}   answer: ${WANT[n]}   more cases: ${(MORE[n] || []).length}`);
  console.log('--- Python (the line numbers the tags use)'); p.code.split('\n').forEach((l, i) => console.log(String(i + 1).padStart(2), l));
  console.log('--- Java' + JAVA[n]);
  console.log('--- puzzle lines (Python line numbers):', JSON.stringify(b.lines.map((l) => l[0])), b.calls ? ' calls: ' + JSON.stringify(b.calls) : '');
  b.traps.forEach((t, i) => console.log(`--- trap ${i + 1} replaces line ${JSON.stringify(t[0])}\n  java:   ${t[1].replace(/\n/g, '\n          ')}\n  python: ${t[2].replace(/\n/g, '\n          ')}\n  why:    ${t[3]}`));
}
