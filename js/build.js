// "Build the code": the solution's lines, mixed up. By problem number.
// goal: what the finished code must give.
// lines: one entry per solution line in the right order, by its Python line number. hint: a nudge towards it.
//        early: what to say when it is picked too soon.
// traps: lines that do not belong, with the reason.
// run(t, k): really runs the first k lines and records what happens, so unfinished code shows what is missing. Returns the result.
// notes[k]: one sentence about that result, for k = 1 and up.
import { arr, rng } from './trace.js';

export const BUILD = {
  283: {
    task: 'Move every 0 to the back. Keep the other numbers in order.',
    goal: [1, 3, 12, 0, 0],
    lines: [
      { py: 2, hint: 'Where will the first non-zero number go? Keep that spot in a variable.', early: '' },
      { py: 3, hint: 'Something has to look at every number, one after another.', early: 'Not yet. Before you walk through the list, you need w: the spot where the first non-zero goes.' },
      { py: 4, hint: 'Which numbers do we want to move to the front? Check for them.', early: 'Not yet. There is no r to look at. First, something must walk through the list.' },
      { py: 5, hint: 'You found a number that is not zero. Put it into the free spot.', early: 'Not yet. This would move every number, zeros too. First, check what the number is.' },
      { py: 6, hint: 'The free spot is filled now. Where is the next one?', early: 'Not yet. w only moves on after its spot has been filled.' },
    ],
    traps: [
      { java: 'if (nums[r] == 0) {', python: 'if nums[r] == 0:', why: 'This picks the zeros, so they would all move to the front. We want the numbers that are not zero.' },
      { java: 'w = r;', python: 'w = r', why: 'w must point at the next free spot. Jumping to r would skip over zeros and leave them in the middle.' },
    ],
    notes: [
      '',
      'w is ready at the first spot, but nothing moves yet.',
      'r visits every number, but nothing happens to them.',
      'Now the code finds the numbers that are not zero. It still does nothing with them.',
      'Numbers move, but they all go to the same spot and push each other out. What must happen to w?',
      'Zeros at the back, and the order is kept.',
    ],
    run(t, k) {
      const a = [0, 1, 0, 3, 12]; let w = 0;
      const pins = (r) => ({ ...(k > 0 ? { w } : {}), ...(r === undefined ? {} : { r }) });
      t(k ? 'w waits at 0' : 'The numbers', '', 0, arr('nums', a, { ptr: pins() }));
      if (k > 1) for (let r = 0; r < a.length; r++) {
        const hit = k > 2 && a[r] !== 0;
        t(k > 2 ? (hit ? `${a[r]} is not zero` : 'Zero: skip it') : `r looks at ${a[r]}`, '', 0, arr('nums', a, { ptr: pins(r), hi: { [r]: k < 3 || hit ? 'on' : 'dim' } }));
        if (!hit || k < 4) continue;
        [a[w], a[r]] = [a[r], a[w]];
        t(`Swap into spot ${w}`, '', 0, arr('nums', a, { ptr: pins(r), hi: { [r]: 'on', [w]: 'ok' } }));
        if (k > 4) w++;
      }
      if (k > 1) t('Finished', '', 0, arr('nums', a, k > 4 ? { hi: { ...rng(0, w - 1, 'ok'), ...rng(w, a.length - 1, 'dim') } } : { ptr: pins() }));
      return a;
    },
  },
};
