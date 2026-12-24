import { add, arr, vars, map, grid, ivals, all, rng } from '../trace.js';

const PS = 'Prefix Sum', HM = 'Hash Map / Set', ST = 'Stack', QU = 'Queue', MS = 'Monotonic Stack', IV = 'Intervals', BM = 'Bit Manipulation';
const count = (xs) => { const m = new Map(); for (const x of xs) m.set(x, (m.get(x) || 0) + 1); return m; };
const bin = (x, w = 4) => x.toString(2).padStart(w, '0');

add({
  n: 1732, slug: 'find-the-highest-altitude', title: 'Find the Highest Altitude', topic: PS, diff: 'Easy',
  ask: 'A biker starts at altitude 0. Each number is the climb (or drop) to the next point. What is the highest point reached?',
  input: 'gain = [-5, 1, 5, 0, -7]', idea: 'The altitude at any point is the running total of the gains so far. Track the largest total seen.',
  time: 'O(n)', space: 'O(1)',
  code: `
def largestAltitude(gain):
    alt = best = 0
    for g in gain:
        alt += g
        best = max(best, alt)
    return best`,
  run(t) {
    const g = [-5, 1, 5, 0, -7], alts = [0]; let alt = 0, best = 0;
    t('Start at zero', 'The trip begins at altitude 0, which already counts as a candidate.', 2, arr('gain', g), arr('altitude', alts, { skin: 'hill', hi: { 0: 'on' } }), vars({ alt, best }));
    g.forEach((x, i) => {
      alt += x; alts.push(alt); best = Math.max(best, alt);
      t(`Leg ${i + 1}`, `${x >= 0 ? 'Climb' : 'Drop'} ${Math.abs(x)}. Altitude is now ${alt}.`, 4, arr('gain', g, { ptr: { i }, hi: { [i]: 'on' } }), arr('altitude', alts, { skin: 'hill', hi: { [alts.length - 1]: alt === best ? 'ok' : 'on' } }), vars({ alt, best }));
    });
    t('Highest point', `The running total peaked at ${best}.`, 6, arr('altitude', alts, { skin: 'hill', hi: { [alts.indexOf(best)]: 'ok' } }), vars({ best }));
  },
});

add({
  n: 724, slug: 'find-pivot-index', title: 'Find Pivot Index', topic: PS, diff: 'Easy',
  ask: 'Find the leftmost index where the numbers before it and the numbers after it add up to the same total.',
  input: 'nums = [1, 7, 3, 6, 5, 6]', idea: 'Know the grand total. Then the right side is just total − left − the number itself, with no second loop.',
  time: 'O(n)', space: 'O(1)',
  code: `
def pivotIndex(nums):
    total = sum(nums)
    left = 0
    for i, x in enumerate(nums):
        if left == total - left - x:
            return i
        left += x
    return -1`,
  run(t) {
    const a = [1, 7, 3, 6, 5, 6], total = a.reduce((x, y) => x + y); let left = 0;
    t('Total first', `Everything adds up to ${total}.`, 2, arr('nums', a), vars({ total }));
    for (let i = 0; i < a.length; i++) {
      const right = total - left - a[i];
      if (left === right) { t('Balanced', `Left is ${left} and right is ${right}. Index ${i} is the pivot.`, 6, arr('nums', a, { ptr: { i }, hi: { ...rng(0, i - 1, 'on'), ...rng(i + 1, a.length - 1, 'on'), [i]: 'ok' } }), vars({ left, right })); return; }
      t(`Try index ${i}`, `Left = ${left}. Right = ${total} − ${left} − ${a[i]} = ${right}. Not equal, so add ${a[i]} to the left side and move on.`, 5, arr('nums', a, { ptr: { i }, hi: { ...rng(0, i - 1, 'on'), ...rng(i + 1, a.length - 1, 'dim'), [i]: 'bad' } }), vars({ left, right }));
      left += a[i];
    }
  },
});

add({
  n: 2215, slug: 'find-the-difference-of-two-arrays', title: 'Find the Difference of Two Arrays', topic: HM, diff: 'Easy',
  ask: 'Give two lists: the distinct numbers found only in the first array, and the distinct numbers found only in the second.',
  input: 'a = [1, 2, 3], b = [2, 4, 6]', idea: 'A set answers "is this number in there?" in one step, and it removes duplicates for free.',
  time: 'O(n + m)', space: 'O(n + m)',
  code: `
def findDifference(a, b):
    A, B = set(a), set(b)
    return [list(A - B), list(B - A)]`,
  run(t) {
    const a = [1, 2, 3], b = [2, 4, 6], A = new Set(a), B = new Set(b), oa = [], ob = [];
    t('Two arrays', 'We need what is unique to each side.', 1, arr('a', a), arr('b', b));
    t('Make sets', 'Turn both into sets. Lookups are now instant.', 2, arr('set A', [...A]), arr('set B', [...B]));
    [...A].forEach((x, i) => { const keep = !B.has(x); if (keep) oa.push(x); t(`Is ${x} in B?`, keep ? `No. ${x} belongs only to A.` : `Yes. ${x} is shared, so drop it.`, 3, arr('set A', [...A], { ptr: { x: i }, hi: { [i]: keep ? 'ok' : 'bad' } }), arr('set B', [...B], { hi: { [[...B].indexOf(x)]: 'bad' } }), arr('only in A', oa)); });
    [...B].forEach((x, i) => { const keep = !A.has(x); if (keep) ob.push(x); t(`Is ${x} in A?`, keep ? `No. ${x} belongs only to B.` : `Yes. ${x} is shared, so drop it.`, 3, arr('set A', [...A], { hi: { [[...A].indexOf(x)]: 'bad' } }), arr('set B', [...B], { ptr: { x: i }, hi: { [i]: keep ? 'ok' : 'bad' } }), arr('only in B', ob)); });
    t('Both differences', 'Each side keeps only what the other lacks.', 3, arr('only in A', oa, { hi: all(oa.length, 'ok') }), arr('only in B', ob, { hi: all(ob.length, 'ok') }));
  },
});

add({
  n: 1207, slug: 'unique-number-of-occurrences', title: 'Unique Number of Occurrences', topic: HM, diff: 'Easy',
  ask: 'Count how often each value appears. Is every count different from every other count?',
  input: 'arr = [1, 2, 2, 1, 1, 3]', idea: 'Two layers of hashing: a map to count values, then a set to spot a repeated count.',
  time: 'O(n)', space: 'O(n)',
  code: `
def uniqueOccurrences(arr):
    count = Counter(arr)
    seen = set()
    for c in count.values():
        if c in seen: return False
        seen.add(c)
    return True`,
  run(t) {
    const a = [1, 2, 2, 1, 1, 3], m = new Map(), seen = [];
    t('Count each value', 'Walk the array and tally every value in a map.', 2, arr('arr', a), map('count', m));
    a.forEach((x, i) => { m.set(x, (m.get(x) || 0) + 1); t(`See ${x}`, `${x} has now appeared ${m.get(x)} time${m.get(x) > 1 ? 's' : ''}.`, 2, arr('arr', a, { ptr: { i }, hi: { [i]: 'on' } }), map('count', m, { hi: { [x]: 'on' } })); });
    for (const [k, c] of m) { seen.push(c); t(`Count ${c}`, `Value ${k} appears ${c} time${c > 1 ? 's' : ''}. No other value has that count so far.`, 6, map('count', m, { hi: { [k]: 'on' } }), arr('seen counts', seen, { hi: { [seen.length - 1]: 'ok' } })); }
    t('All different', 'Every count was new. Answer: true.', 7, map('count', m), arr('seen counts', seen, { hi: all(seen.length, 'ok') }));
  },
});

add({
  n: 1657, slug: 'determine-if-two-strings-are-close', title: 'Determine if Two Strings Are Close', topic: HM, diff: 'Medium',
  ask: 'You may swap any two letters, or trade every copy of one letter with every copy of another. Can one string become the other?',
  input: 'a = "cabbba", b = "abbccc"', idea: 'Swapping means order is irrelevant. Trading means counts can be re-assigned between letters. So compare the letter sets and the sorted counts.',
  time: 'O(n)', space: 'O(1)',
  code: `
def closeStrings(a, b):
    ca, cb = Counter(a), Counter(b)
    if set(ca) != set(cb):
        return False
    return sorted(ca.values()) == sorted(cb.values())`,
  run(t) {
    const a = 'cabbba', b = 'abbccc', ca = count(a), cb = count(b);
    const sa = [...ca.values()].sort(), sb = [...cb.values()].sort();
    t('Two strings', 'Order will not matter, so look at what each is made of.', 1, arr('a', a), arr('b', b));
    t('Count letters', 'Tally the letters of each string.', 2, map('count a', ca), map('count b', cb));
    t('Same letters?', 'Both use exactly a, b and c. A letter that is missing from one side could never be created.', 3, arr('letters of a', [...ca.keys()].sort(), { hi: all(3, 'ok') }), arr('letters of b', [...cb.keys()].sort(), { hi: all(3, 'ok') }));
    t('Same counts?', 'Sort the counts. Trading letters only moves a count from one letter to another, so the sorted lists must match.', 5, arr('sorted counts a', sa, { hi: all(3, 'ok') }), arr('sorted counts b', sb, { hi: all(3, 'ok') }));
    t('Close', 'Same letters and same counts. Answer: true.', 5, map('count a', ca), map('count b', cb));
  },
});

add({
  n: 2352, slug: 'equal-row-and-column-pairs', title: 'Equal Row and Column Pairs', topic: HM, diff: 'Medium',
  ask: 'Count the (row, column) pairs of a square grid that hold the same numbers in the same order.',
  input: 'grid = [[3,2,1],[1,7,6],[2,7,7]]', idea: 'Store every row in a map as a whole tuple. Then each column is one lookup.',
  time: 'O(n²)', space: 'O(n²)',
  code: `
def equalPairs(grid):
    rows = Counter(tuple(r) for r in grid)
    ans = 0
    for col in zip(*grid):
        ans += rows[col]
    return ans`,
  run(t) {
    const g = [[3, 2, 1], [1, 7, 6], [2, 7, 7]], rows = new Map(); let ans = 0;
    t('A square grid', 'Compare rows read left to right against columns read top to bottom.', 1, grid('grid', g));
    g.forEach((r, i) => { const k = r.join(','); rows.set(k, (rows.get(k) || 0) + 1); t(`Store row ${i}`, `Row ${i} goes into the map as the key (${k}).`, 2, grid('grid', g, { hi: Object.fromEntries(r.map((_, c) => [i + ',' + c, 'on'])) }), map('rows', rows, { hi: { [k]: 'on' } })); });
    for (let c = 0; c < 3; c++) {
      const k = g.map((r) => r[c]).join(','), hit = rows.get(k) || 0; ans += hit;
      t(`Look up column ${c}`, `Column ${c} reads (${k}). ${hit ? 'A row with that exact key exists.' : 'No row matches.'}`, 5, grid('grid', g, { hi: Object.fromEntries(g.map((_, r) => [r + ',' + c, hit ? 'ok' : 'on'])) }), map('rows', rows, { hi: hit ? { [k]: 'ok' } : {} }), vars({ ans }));
    }
    t('Pairs counted', `${ans} matching pair.`, 6, grid('grid', g), vars({ ans }));
  },
});

// ---------- Stack ----------

add({
  n: 2390, slug: 'removing-stars-from-a-string', title: 'Removing Stars From a String', topic: ST, diff: 'Medium',
  ask: 'Each star deletes itself and the closest surviving letter to its left. What text is left?',
  input: 's = "leet**cod*e"', idea: '"The closest letter to the left" is whatever was added most recently. That is exactly the top of a stack.',
  time: 'O(n)', space: 'O(n)',
  code: `
def removeStars(s):
    st = []
    for ch in s:
        if ch == "*": st.pop()
        else: st.append(ch)
    return "".join(st)`,
  run(t) {
    const s = 'leet**cod*e', st = [];
    t('Read left to right', 'Letters are pushed on a stack. A star pops one off.', 2, arr('s', s), arr('stack', st));
    [...s].forEach((ch, i) => {
      if (ch === '*') { const p = st.pop(); t('Star', `The star removes "${p}", the most recent letter.`, 4, arr('s', s, { ptr: { i }, hi: { [i]: 'bad' } }), arr('stack', st, { ptr: { top: st.length - 1 } })); }
      else { st.push(ch); t(`Push "${ch}"`, 'A letter goes on top of the stack.', 5, arr('s', s, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { ptr: { top: st.length - 1 }, hi: { [st.length - 1]: 'ok' } })); }
    });
    t('What survived', `The stack, bottom to top, is the answer: "${st.join('')}".`, 6, arr('stack', st, { hi: all(st.length, 'ok') }));
  },
});

add({
  n: 735, slug: 'asteroid-collision', title: 'Asteroid Collision', topic: ST, diff: 'Medium',
  ask: 'Positive asteroids fly right, negative fly left, all at the same speed. When two meet, the smaller one explodes (both, if equal). What remains?',
  input: 'asteroids = [8, -8, 5, 10, -12, 3]', idea: 'Only a right-mover followed by a left-mover can collide. The stack keeps the survivors, and its top is always the next thing a left-mover will hit.',
  time: 'O(n)', space: 'O(n)',
  code: `
def asteroidCollision(asteroids):
    st = []
    for a in asteroids:
        alive = True
        while alive and a < 0 and st and st[-1] > 0:
            if st[-1] < -a: st.pop()
            elif st[-1] == -a: st.pop(); alive = False
            else: alive = False
        if alive: st.append(a)
    return st`,
  run(t) {
    const as = [8, -8, 5, 10, -12, 3], st = [];
    t('A row of asteroids', 'Sign is direction, size is the absolute value.', 2, arr('asteroids', as, { skin: 'rock' }), arr('stack', st, { skin: 'rock' }));
    as.forEach((a, i) => {
      let alive = true;
      while (alive && a < 0 && st.length && st[st.length - 1] > 0) {
        const top = st[st.length - 1];
        if (top < -a) { st.pop(); t('Top explodes', `${a} meets ${top}. The incoming one is bigger, so ${top} is destroyed and ${a} keeps flying.`, 6, arr('asteroids', as, { skin: 'rock', ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { skin: 'rock', boom: true })); }
        else if (top === -a) { st.pop(); alive = false; t('Both explode', `${a} meets ${top}. Same size, so both are gone.`, 7, arr('asteroids', as, { skin: 'rock', ptr: { i }, hi: { [i]: 'bad' } }), arr('stack', st, { skin: 'rock', boom: true })); }
        else { alive = false; t('Incoming explodes', `${a} meets ${top}. The one on the stack is bigger, so ${a} is destroyed.`, 8, arr('asteroids', as, { skin: 'rock', ptr: { i }, hi: { [i]: 'bad' } }), arr('stack', st, { skin: 'rock', hi: { [st.length - 1]: 'ok' } })); }
      }
      if (alive) { st.push(a); t(`Push ${a}`, a > 0 ? 'A right-mover cannot hit anything already on the stack.' : 'Nothing moving right is in its way, so it survives.', 9, arr('asteroids', as, { skin: 'rock', ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { skin: 'rock', hi: { [st.length - 1]: 'ok' } })); }
    });
    t('Survivors', 'Whatever is left on the stack will never collide.', 10, arr('stack', st, { skin: 'rock', hi: all(st.length, 'ok') }));
  },
});

add({
  n: 394, slug: 'decode-string', title: 'Decode String', topic: ST, diff: 'Medium',
  ask: 'In the pattern k[text], the text inside the brackets repeats k times. Brackets can be nested. Expand the whole string.',
  input: 's = "3[a2[c]]"', idea: 'An opening bracket means "pause what I was building". Push it on a stack, build the inner part, then pop and attach on the closing bracket.',
  time: 'O(output)', space: 'O(output)',
  code: `
def decodeString(s):
    st = []; cur = ""; k = 0
    for ch in s:
        if ch.isdigit(): k = k * 10 + int(ch)
        elif ch == "[":
            st.append((cur, k)); cur = ""; k = 0
        elif ch == "]":
            prev, n = st.pop()
            cur = prev + cur * n
        else: cur += ch
    return cur`,
  run(t) {
    const s = '3[a2[c]]', st = []; let cur = '', k = 0;
    const show = () => [arr('stack (text, count)', st.map(([p, n]) => `"${p}", ${n}`), { wide: true }), vars({ cur: `"${cur}"`, k })];
    t('Three pieces of state', '`cur` is the text being built, `k` is the number being read, and the stack holds paused work.', 2, arr('s', s), show());
    [...s].forEach((ch, i) => {
      const head = arr('s', s, { ptr: { i }, hi: { [i]: 'on' } });
      if (/\d/.test(ch)) { k = k * 10 + +ch; t(`Digit ${ch}`, 'Read the repeat count.', 4, head, show()); }
      else if (ch === '[') { st.push([cur, k]); cur = ''; k = 0; t('Open bracket', 'Save the text so far and its count, then start a fresh, empty piece.', 6, head, show()); }
      else if (ch === ']') { const [p, n] = st.pop(); const inner = cur; cur = p + cur.repeat(n); t('Close bracket', `Pop the saved work. Repeat "${inner}" ${n} times and attach it after "${p}".`, 9, head, show()); }
      else { cur += ch; t(`Letter ${ch}`, 'A plain letter joins the current piece.', 10, head, show()); }
    });
    t('Fully expanded', `Result: "${cur}".`, 11, arr('result', cur, { hi: all(cur.length, 'ok') }));
  },
});

// ---------- Queue ----------

add({
  n: 933, slug: 'number-of-recent-calls', title: 'Number of Recent Calls', topic: QU, diff: 'Easy',
  ask: 'Requests arrive at increasing times. For each new one, report how many requests happened in the last 3000 ms, including it.',
  input: 'ping(1), ping(100), ping(3001), ping(3002)', idea: 'Times only go up, so old requests expire from the front in the same order they arrived. That is a queue.',
  time: 'O(1) amortised', space: 'O(window)',
  code: `
class RecentCounter:
    def __init__(self):
        self.q = deque()
    def ping(self, t):
        self.q.append(t)
        while self.q[0] < t - 3000:
            self.q.popleft()
        return len(self.q)`,
  run(t) {
    const q = [], out = [];
    t('Empty queue', 'New requests join at the back. Stale ones leave from the front.', 3, arr('queue', q), arr('answers', out));
    for (const x of [1, 100, 3001, 3002]) {
      q.push(x);
      t(`ping(${x})`, `Add ${x} at the back. The window is [${x - 3000}, ${x}].`, 5, arr('queue', q, { hi: { [q.length - 1]: 'on' } }), arr('answers', out));
      while (q[0] < x - 3000) { const g = q.shift(); t('Expire the front', `${g} is older than ${x - 3000}, so it leaves.`, 7, arr('queue', q), arr('answers', out)); }
      out.push(q.length);
      t('Count', `${q.length} request${q.length > 1 ? 's are' : ' is'} inside the window.`, 8, arr('queue', q, { hi: all(q.length, 'ok') }), arr('answers', out, { hi: { [out.length - 1]: 'ok' } }));
    }
  },
});

add({
  n: 649, slug: 'dota2-senate', title: 'Dota2 Senate', topic: QU, diff: 'Medium',
  ask: 'Senators vote in order, round after round. On their turn a senator can ban one opponent for good. Which party is left standing?',
  input: 'senate = "RDDR"', idea: 'The best move is always to ban the next opponent due to act. Two queues of positions make "next" easy: the lower index acts first and rejoins the line for the next round.',
  time: 'O(n)', space: 'O(n)',
  code: `
def predictPartyVictory(senate):
    n = len(senate)
    R = deque(i for i, c in enumerate(senate) if c == "R")
    D = deque(i for i, c in enumerate(senate) if c == "D")
    while R and D:
        r, d = R.popleft(), D.popleft()
        if r < d: R.append(r + n)
        else: D.append(d + n)
    return "Radiant" if R else "Dire"`,
  run(t) {
    const s = 'RDDR', n = s.length, Rq = [], Dq = [];
    [...s].forEach((c, i) => (c === 'R' ? Rq : Dq).push(i));
    t('Seat numbers', 'Each party gets a queue holding the seats of its senators.', 4, arr('senate', s), arr('R queue', Rq), arr('D queue', Dq));
    while (Rq.length && Dq.length) {
      const r = Rq.shift(), d = Dq.shift();
      if (r < d) { Rq.push(r + n); t(`${r} vs ${d}`, `Seat ${r} (Radiant) acts first and bans seat ${d}. The winner rejoins as ${r} + ${n} = ${r + n}, its turn in the next round.`, 7, arr('R queue', Rq, { hi: { [Rq.length - 1]: 'ok' } }), arr('D queue', Dq), vars({ banned: 'D at ' + d })); }
      else { Dq.push(d + n); t(`${r} vs ${d}`, `Seat ${d} (Dire) acts first and bans seat ${r}. The winner rejoins as ${d} + ${n} = ${d + n}.`, 8, arr('R queue', Rq), arr('D queue', Dq, { hi: { [Dq.length - 1]: 'ok' } }), vars({ banned: 'R at ' + r })); }
    }
    t('One party left', `${Rq.length ? 'Radiant' : 'Dire'} still has senators, so it wins.`, 9, arr('R queue', Rq, { hi: all(Rq.length, 'ok') }), arr('D queue', Dq));
  },
});

// ---------- Monotonic Stack ----------

add({
  n: 739, slug: 'daily-temperatures', title: 'Daily Temperatures', topic: MS, diff: 'Medium',
  ask: 'For each day, how many days until a warmer one? Use 0 if it never gets warmer.',
  input: 'temps = [73, 74, 75, 71, 69, 72, 76, 73]', idea: 'Keep a stack of days still waiting for warmth. A new day settles every cooler day on top of the stack in one go.',
  time: 'O(n)', space: 'O(n)',
  code: `
def dailyTemperatures(temps):
    ans = [0] * len(temps)
    st = []
    for i, t in enumerate(temps):
        while st and temps[st[-1]] < t:
            j = st.pop()
            ans[j] = i - j
        st.append(i)
    return ans`,
  run(t) {
    const T = [73, 74, 75, 71, 69, 72, 76, 73], ans = T.map(() => 0), st = [];
    const wait = () => Object.fromEntries(st.map((j) => [j, 'on']));
    t('Days waiting', 'The stack holds indexes of days that have not found a warmer day yet.', 3, arr('temps', T, { skin: 'thermo' }), arr('stack (day indexes)', st), arr('ans', ans));
    T.forEach((x, i) => {
      while (st.length && T[st[st.length - 1]] < x) {
        const j = st.pop(); ans[j] = i - j;
        t(`Day ${j} is answered`, `${x} is warmer than day ${j}'s ${T[j]}. It waited ${i} − ${j} = ${i - j} day${i - j > 1 ? 's' : ''}.`, 7, arr('temps', T, { skin: 'thermo', ptr: { i }, hi: { ...wait(), [j]: 'ok', [i]: 'ok' } }), arr('stack (day indexes)', st), arr('ans', ans, { hi: { [j]: 'ok' } }));
      }
      st.push(i);
      t(`Day ${i} waits`, 'Nothing cooler is left on top, so this day joins the stack.', 8, arr('temps', T, { skin: 'thermo', ptr: { i }, hi: wait() }), arr('stack (day indexes)', st, { hi: { [st.length - 1]: 'on' } }), arr('ans', ans));
    });
    t('Left over', 'Days still on the stack never see a warmer day. Their answer stays 0.', 9, arr('temps', T, { skin: 'thermo', hi: Object.fromEntries(st.map((j) => [j, 'dim'])) }), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

add({
  n: 901, slug: 'online-stock-span', title: 'Online Stock Span', topic: MS, diff: 'Medium',
  ask: 'Prices arrive one day at a time. For each, report how many days in a row (ending today) the price was at or below today\'s.',
  input: 'prices: 100, 80, 60, 70, 60, 75, 85', idea: 'A price that is beaten by today will never matter again. Pop it and absorb its span, so each stack entry stands for a whole block of days.',
  time: 'O(1) amortised', space: 'O(n)',
  code: `
class StockSpanner:
    def __init__(self):
        self.st = []
    def next(self, price):
        span = 1
        while self.st and self.st[-1][0] <= price:
            span += self.st.pop()[1]
        self.st.append((price, span))
        return span`,
  run(t) {
    const P = [100, 80, 60, 70, 60, 75, 85], st = [], out = [];
    const sv = () => arr('stack (price, span)', st.map(([p, s]) => `${p}, ${s}`), { wide: true });
    t('Prices over time', 'The stack keeps prices in falling order, each with the span it covers.', 3, arr('prices', P, { bars: true, trend: true }), sv());
    P.forEach((p, i) => {
      let span = 1, popped = [];
      while (st.length && st[st.length - 1][0] <= p) { const [q, s] = st.pop(); span += s; popped.push(q); }
      st.push([p, span]); out.push(span);
      t(`Price ${p}`, popped.length ? `${p} beats ${popped.join(' and ')}. Pop ${popped.length > 1 ? 'them' : 'it'} and take over the days ${popped.length > 1 ? 'they' : 'it'} covered. Span = ${span}.` : `${i ? 'The price on top of the stack is higher' : 'The stack is empty'}, so the span is just today: 1.`, popped.length ? 7 : 8,
        arr('prices', P, { bars: true, trend: true, ptr: { i }, win: [i - span + 1, i], hi: rng(i - span + 1, i, 'on') }), sv(), arr('spans', out, { hi: { [i]: 'ok' } }));
    });
  },
});

// ---------- Intervals ----------

add({
  n: 435, slug: 'non-overlapping-intervals', title: 'Non-overlapping Intervals', topic: IV, diff: 'Medium',
  ask: 'Remove as few intervals as possible so that none of the rest overlap. Touching end-to-start is fine.',
  input: 'intervals = [[1,2],[2,3],[3,4],[1,3]]', idea: 'Sort by where each interval ends. The one that finishes earliest leaves the most room for the others, so always keep it.',
  time: 'O(n log n)', space: 'O(1)',
  code: `
def eraseOverlapIntervals(intervals):
    intervals.sort(key=lambda x: x[1])
    end = -inf; removed = 0
    for s, e in intervals:
        if s >= end: end = e
        else: removed += 1
    return removed`,
  run(t) {
    const iv = [[1, 2], [2, 3], [3, 4], [1, 3]]; let end = -Infinity, removed = 0; const hi = {};
    t('Overlapping intervals', 'Some of these collide.', 1, ivals('intervals', iv));
    iv.sort((a, b) => a[1] - b[1]);
    t('Sort by end', 'Earliest finish first.', 2, ivals('sorted by end', iv));
    iv.forEach(([s, e], i) => {
      if (s >= end) { end = e; hi[i] = 'ok'; t('Keep', `${i ? `It starts at ${s}, and the last one we kept has ended by then` : 'It ends first, so it leaves the most room'}. Keep it. The line moves to ${e}.`, 5, ivals('sorted by end', iv, { hi: { ...hi }, marks: [end] }), vars({ end, removed })); }
      else { removed++; hi[i] = 'bad'; t('Remove', `It starts at ${s}, before the line at ${end}. It overlaps something we kept, so it goes.`, 6, ivals('sorted by end', iv, { hi: { ...hi }, marks: [end] }), vars({ end, removed })); }
    });
    t('Fewest removals', `${removed} interval had to go.`, 7, ivals('sorted by end', iv, { hi }), vars({ removed }));
  },
});

add({
  n: 452, slug: 'minimum-number-of-arrows-to-burst-balloons', title: 'Minimum Number of Arrows to Burst Balloons', topic: IV, diff: 'Medium',
  ask: 'Balloons are spans along a wall. An arrow shot straight up at x pops every balloon covering x. What is the fewest arrows needed?',
  input: 'points = [[10,16],[2,8],[1,6],[7,12]]', idea: 'Sort by right edge and shoot at the right edge of the first unpopped balloon. That is the last possible spot for it, so it catches as many later balloons as it can.',
  time: 'O(n log n)', space: 'O(1)',
  code: `
def findMinArrowShots(points):
    points.sort(key=lambda p: p[1])
    arrows = 0; x = -inf
    for s, e in points:
        if s > x:
            arrows += 1
            x = e
    return arrows`,
  run(t) {
    const p = [[10, 16], [2, 8], [1, 6], [7, 12]]; let arrows = 0, x = -Infinity; const hi = {}, marks = [];
    t('Balloons on a wall', 'The numbers on a balloon are where it starts and ends.', 1, ivals('balloons', p, { skin: 'balloon' }));
    p.sort((a, b) => a[1] - b[1]);
    t('Sort by right edge', 'Earliest right edge first.', 2, ivals('sorted', p, { skin: 'balloon' }));
    p.forEach(([s, e], i) => {
      if (s > x) { arrows++; x = e; marks.push(x); hi[i] = 'ok'; t('New arrow', `${i ? 'This balloon starts after the last arrow. Shoot a new one' : 'No arrow yet. Shoot one'} at its right edge, x = ${e}.`, 6, ivals('sorted', p, { skin: 'balloon', hi: { ...hi }, marks: [...marks] }), vars({ arrows, x })); }
      else { hi[i] = 'ok'; t('Already popped', `The arrow at x = ${x} passes through this balloon too.`, 5, ivals('sorted', p, { skin: 'balloon', hi: { ...hi }, marks: [...marks] }), vars({ arrows, x })); }
    });
    t('All popped', `${arrows} arrows are enough.`, 8, ivals('sorted', p, { skin: 'balloon', hi, marks }), vars({ arrows }));
  },
});

// ---------- Bit Manipulation ----------

add({
  n: 338, slug: 'counting-bits', title: 'Counting Bits', topic: BM, diff: 'Easy',
  ask: 'For every number from 0 to n, count the 1s in its binary form.',
  input: 'n = 6', idea: 'Dropping the last bit of i gives i >> 1, a smaller number we already solved. Add back the bit we dropped.',
  time: 'O(n)', space: 'O(n)',
  code: `
def countBits(n):
    ans = [0] * (n + 1)
    for i in range(1, n + 1):
        ans[i] = ans[i >> 1] + (i & 1)
    return ans`,
  run(t) {
    const n = 6, ans = Array(n + 1).fill(0), bits = Array.from({ length: n + 1 }, (_, i) => bin(i, 3));
    t('Binary forms', 'Zero has no 1s. Everything else builds on a smaller answer.', 2, arr('binary', bits, { wide: true }), arr('ans', ans));
    for (let i = 1; i <= n; i++) {
      ans[i] = ans[i >> 1] + (i & 1);
      t(`i = ${i}`, `${bin(i, 3)} without its last bit is ${bin(i >> 1, 3)} (that is ${i >> 1}), which has ${ans[i >> 1]}. The last bit is ${i & 1}. Total ${ans[i]}.`, 4, arr('binary', bits, { wide: true, hi: { [i]: 'on', [i >> 1]: 'ok' } }), arr('ans', ans, { ptr: { i }, hi: { [i]: 'on', [i >> 1]: 'ok' } }));
    }
    t('Table complete', 'Each entry took one lookup and one addition.', 5, arr('binary', bits, { wide: true }), arr('ans', ans, { hi: all(n + 1, 'ok') }));
  },
});

add({
  n: 136, slug: 'single-number', title: 'Single Number', topic: BM, diff: 'Easy',
  ask: 'Every number appears twice except one. Find the loner using constant extra memory.',
  input: 'nums = [4, 1, 2, 1, 2]', idea: 'XOR cancels pairs: x ^ x = 0, and order does not matter. XOR everything and only the loner survives.',
  time: 'O(n)', space: 'O(1)',
  code: `
def singleNumber(nums):
    x = 0
    for v in nums:
        x ^= v
    return x`,
  run(t) {
    const a = [4, 1, 2, 1, 2]; let x = 0;
    t('Start at zero', 'XOR flips the bits where the two numbers differ.', 2, arr('nums', a), arr('binary', a.map((v) => bin(v, 3)), { wide: true }), vars({ x: '000 (0)' }));
    a.forEach((v, i) => {
      const before = x; x ^= v;
      t(`XOR with ${v}`, `${bin(before, 3)} ^ ${bin(v, 3)} = ${bin(x, 3)}.${i >= 3 ? ` The second ${v} undoes the first.` : ''}`, 4, arr('nums', a, { ptr: { i }, hi: { [i]: 'on' } }), arr('binary', a.map((y) => bin(y, 3)), { wide: true, hi: { [i]: 'on' } }), vars({ x: `${bin(x, 3)} (${x})` }));
    });
    t('Only the loner is left', `The pairs cancelled out. Answer: ${x}.`, 5, arr('nums', a, { hi: { 0: 'ok' } }), vars({ x }));
  },
});

add({
  n: 1318, slug: 'minimum-flips-to-make-a-or-b-equal-to-c', title: 'Minimum Flips to Make a OR b Equal to c', topic: BM, diff: 'Medium',
  ask: 'Flip as few bits of a and b as possible so that a OR b equals c.',
  input: 'a = 2, b = 6, c = 5', idea: 'Each bit position is independent. If c wants 0, every 1 in a or b there must go. If c wants 1, a single 1 is enough.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def minFlips(a, b, c):
    flips = 0
    while a or b or c:
        x, y, z = a & 1, b & 1, c & 1
        if z == 0: flips += x + y
        elif x + y == 0: flips += 1
        a >>= 1; b >>= 1; c >>= 1
    return flips`,
  run(t) {
    const a = 2, b = 6, c = 5, W = 3; let flips = 0; const done = {};
    const g = (col, s) => grid('bits', [[...bin(a, W)], [...bin(b, W)], [...bin(c, W)]], { rows: ['a', 'b', 'c'], hi: { ...done, ...(col == null ? {} : { ['0,' + col]: s, ['1,' + col]: s, ['2,' + col]: 'on' }) } });
    t('Line up the bits', 'Work on one column at a time, starting from the right.', 2, g(), vars({ flips }));
    for (let k = 0; k < W; k++) {
      const x = (a >> k) & 1, y = (b >> k) & 1, z = (c >> k) & 1, col = W - 1 - k; let add = 0, why;
      if (z === 0) { add = x + y; why = add ? `c wants 0 but there ${add > 1 ? 'are' : 'is'} ${add} one${add > 1 ? 's' : ''} above it. Flip ${add > 1 ? 'both' : 'it'}.` : 'c wants 0 and both bits are already 0.'; }
      else if (x + y === 0) { add = 1; why = 'c wants 1 but both bits are 0. Flip either one.'; }
      else why = 'c wants 1 and at least one bit is already 1. Nothing to do.';
      flips += add;
      t(`Bit ${k}`, why, z === 0 ? 5 : 6, g(col, add ? 'bad' : 'ok'), vars({ 'a bit': x, 'b bit': y, 'c bit': z, flips }));
    }
    t('Total flips', `${flips} flips make a OR b equal c.`, 8, g(), vars({ flips }));
  },
});
