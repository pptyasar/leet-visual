import { add, arr, vars, grid, ntree, all, rng } from '../trace.js';

const BT = 'Backtracking', D1 = 'DP · 1D', D2 = 'DP · Multidimensional', TR = 'Trie';

add({
  n: 17, slug: 'letter-combinations-of-a-phone-number', title: 'Letter Combinations of a Phone Number', topic: BT, diff: 'Medium',
  ask: 'On a phone keypad each digit stands for a few letters. List every word the given digits could spell.',
  input: 'digits = "23"', idea: 'Choose a letter for the first digit, then solve the rest. When you come back, undo that choice and try the next letter. The choices form a tree, and the leaves are the answers.',
  time: 'O(4ⁿ · n)', space: 'O(n)',
  code: `
def letterCombinations(digits):
    if not digits: return []
    keys = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl",
            "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
    ans = []
    def bt(i, path):
        if i == len(digits):
            ans.append(path); return
        for ch in keys[digits[i]]:
            bt(i + 1, path + ch)
    bt(0, "")
    return ans`,
  run(t) {
    const keys = { 2: 'abc', 3: 'def' }, digits = '23', ans = [], root = { label: '·', state: 'on', kids: [] };
    t('A tree of choices', 'Digit 2 offers a, b, c. Digit 3 offers d, e, f. Each level of the tree is one digit.', 6, ntree('choices', root), arr('digits', digits), arr('ans', ans, { wide: true }));
    const bt = (i, path, node) => {
      if (i === digits.length) {
        ans.push(path); node.state = 'ok';
        t(`Found "${path}"`, 'A letter has been chosen for every digit. Record the word, then step back up.', 8, ntree('choices', root), arr('ans', ans, { wide: true, hi: { [ans.length - 1]: 'ok' } }));
        node.state = 'dim'; return;
      }
      for (const ch of keys[digits[i]]) {
        const kid = { label: ch, state: 'on', kids: [] }; node.kids.push(kid);
        if (i === 0) t(`Choose "${ch}"`, `Fix "${ch}" for digit ${digits[i]} and move on to the next digit.`, 10, ntree('choices', root), arr('ans', ans, { wide: true }));
        bt(i + 1, path + ch, kid);
        kid.state = 'dim';
      }
    };
    bt(0, '', root);
    t('Every leaf visited', `3 × 3 = ${ans.length} combinations.`, 12, ntree('choices', root), arr('ans', ans, { wide: true, hi: all(ans.length, 'ok') }));
  },
});

add({
  n: 216, slug: 'combination-sum-iii', title: 'Combination Sum III', topic: BT, diff: 'Medium',
  ask: 'Find every set of k different digits from 1 to 9 that adds up to n.',
  input: 'k = 3, n = 7', idea: 'Build the set in increasing order so no set is produced twice. Stop early when the next digit is already bigger than what is left to reach.',
  time: 'O(C(9, k))', space: 'O(k)',
  code: `
def combinationSum3(k, n):
    ans = []
    def bt(start, path, remain):
        if len(path) == k:
            if remain == 0: ans.append(path[:])
            return
        for x in range(start, 10):
            if x > remain: break
            path.append(x)
            bt(x + 1, path, remain - x)
            path.pop()
    bt(1, [], n)
    return ans`,
  run(t) {
    const k = 3, n = 7, ans = [], path = [];
    const digits = (start, remain) => arr('digits', [1, 2, 3, 4, 5, 6, 7, 8, 9], { hi: Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9].map((d, i) => [i, path.includes(d) ? 'on' : d < start || d > remain ? 'dim' : ''])) });
    t('Pick three digits', `They must be different and add to ${n}.`, 3, digits(1, n), arr('path', path), vars({ remain: n }));
    const bt = (start, remain) => {
      if (path.length === k) return;
      for (let x = start; x <= 9; x++) {
        if (x > remain) break;
        path.push(x);
        const full = path.length === k, hit = full && remain - x === 0;
        const dead = !full && x + 1 > remain - x;
        if (hit) ans.push([...path]);
        t(`Add ${x}`, hit ? `Three digits and nothing left over. [${path.join(', ')}] is a solution.` : full ? `Three digits, but ${remain - x} is still missing. Not a solution. Take ${x} back out.` : dead ? `${remain - x} remains, but the next digit (${x + 1}) is already bigger than that. Dead end, take ${x} back out.` : `${remain - x} remains. Only larger digits may follow.`,
          hit ? 5 : full ? 6 : dead ? 8 : 10, digits(x + 1, remain - x), arr('path', path, { hi: hit ? all(k, 'ok') : full || dead ? { [path.length - 1]: 'bad' } : { [path.length - 1]: 'on' } }), vars({ remain: remain - x }), arr('ans', ans.map((p) => p.join(' ')), { wide: true }));
        bt(x + 1, remain - x);
        path.pop();
      }
    };
    bt(1, n);
    t('Search finished', `Only one set works: [${ans[0].join(', ')}].`, 13, arr('ans', ans.map((p) => p.join(' ')), { wide: true, hi: all(ans.length, 'ok') }));
  },
});

// ---------- DP 1D ----------

add({
  n: 1137, slug: 'n-th-tribonacci-number', title: 'N-th Tribonacci Number', topic: D1, diff: 'Easy',
  ask: 'The sequence starts 0, 1, 1 and each later term is the sum of the three before it. Find term n.',
  input: 'n = 7', idea: 'Each term needs only the previous three, so nothing older has to be kept.',
  time: 'O(n)', space: 'O(1)',
  code: `
def tribonacci(n):
    a, b, c = 0, 1, 1
    for _ in range(n):
        a, b, c = b, c, a + b + c
    return a`,
  run(t) {
    const n = 7, T = [0, 1, 1];
    t('Three seeds', 'The first three terms are given.', 2, arr('T', T, { win: [0, 2] }), vars({ a: 0, b: 1, c: 1 }));
    for (let i = 3; i <= n + 2; i++) {
      T.push(T[i - 1] + T[i - 2] + T[i - 3]);
      t(`Slide the window`, `${T[i - 3]} + ${T[i - 2]} + ${T[i - 1]} = ${T[i]}. The three variables shift one place along.`, 4, arr('T', T, { win: [i - 2, i], hi: { ...rng(i - 3, i - 1, 'on'), [i]: 'ok' } }), vars({ a: T[i - 2], b: T[i - 1], c: T[i] }));
    }
    t('Read a', `After ${n} shifts, \`a\` holds term ${n}: ${T[n]}.`, 5, arr('T', T, { ptr: { n }, hi: { [n]: 'ok' } }), vars({ answer: T[n] }));
  },
});

add({
  n: 746, slug: 'min-cost-climbing-stairs', title: 'Min Cost Climbing Stairs', topic: D1, diff: 'Easy',
  ask: 'Each step has a fee you pay when you leave it. You may climb one or two steps at a time and start on step 0 or 1. What is the cheapest way past the top?',
  input: 'cost = [1, 100, 1, 1, 1, 100, 1, 1, 100, 1]', idea: 'You arrive at step i from i − 1 or from i − 2. Take whichever arrival is cheaper, including the fee for leaving that step.',
  time: 'O(n)', space: 'O(n)',
  code: `
def minCostClimbingStairs(cost):
    n = len(cost)
    dp = [0] * (n + 1)
    for i in range(2, n + 1):
        dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2])
    return dp[n]`,
  run(t) {
    const c = [1, 100, 1, 1, 1, 100, 1, 1, 100, 1], n = c.length, dp = Array(n + 1).fill(0);
    t('Free starts', '`dp[i]` is the cheapest cost to be standing on step i. Steps 0 and 1 are free starting points.', 3, arr('cost', c), arr('dp', dp, { hi: { 0: 'ok', 1: 'ok' } }));
    for (let i = 2; i <= n; i++) {
      const one = dp[i - 1] + c[i - 1], two = dp[i - 2] + c[i - 2]; dp[i] = Math.min(one, two);
      t(`Reach ${i === n ? 'the top' : 'step ' + i}`, `From step ${i - 1}: ${dp[i - 1]} + ${c[i - 1]} = ${one}. From step ${i - 2}: ${dp[i - 2]} + ${c[i - 2]} = ${two}. Keep ${dp[i]}.`, 5, arr('cost', c, { hi: { [i - 1]: one <= two ? 'ok' : 'on', [i - 2]: two < one ? 'ok' : 'on' } }), arr('dp', dp, { ptr: { i }, hi: { [i - 1]: 'on', [i - 2]: 'on', [i]: 'ok' } }));
    }
    t('Past the top', `The cheapest climb costs ${dp[n]}.`, 6, arr('dp', dp, { hi: { [n]: 'ok' } }), vars({ answer: dp[n] }));
  },
});

add({
  n: 198, slug: 'house-robber', title: 'House Robber', topic: D1, diff: 'Medium',
  ask: 'Each house holds some cash. Taking from two houses that are next to each other sets off the alarm. What is the most you can take?',
  input: 'nums = [2, 7, 9, 3, 1]', idea: 'At each house there are two options: skip it and keep the best so far, or take it and add the best from two houses back.',
  time: 'O(n)', space: 'O(1)',
  code: `
def rob(nums):
    prev = cur = 0
    for x in nums:
        prev, cur = cur, max(cur, prev + x)
    return cur`,
  run(t) {
    const a = [2, 7, 9, 3, 1], best = []; let prev = 0, cur = 0;
    t('Two memories', '`cur` is the best haul using the houses so far. `prev` is the best without the latest house.', 2, arr('nums', a, { skin: 'house' }), arr('best so far', best), vars({ prev, cur }));
    a.forEach((x, i) => {
      const take = prev + x, skip = cur; [prev, cur] = [cur, Math.max(skip, take)]; best.push(cur);
      t(`House ${i}`, `Take it: ${take - x} + ${x} = ${take}. Skip it: ${skip}. ${take > skip ? 'Taking wins.' : 'Skipping wins.'}`, 4, arr('nums', a, { skin: 'house', ptr: { i }, hi: { [i]: take > skip ? 'ok' : 'dim' } }), arr('best so far', best, { hi: { [i]: 'ok' } }), vars({ prev, cur }));
    });
    t('Best haul', `The most that can be taken is ${cur}, from houses 0, 2 and 4.`, 5, arr('nums', a, { skin: 'house', hi: { 0: 'ok', 2: 'ok', 4: 'ok' } }), vars({ answer: cur }));
  },
});

add({
  n: 790, slug: 'domino-and-tromino-tiling', title: 'Domino and Tromino Tiling', topic: D1, diff: 'Medium',
  ask: 'Count the ways to tile a 2 × n board using 2 × 1 dominoes and L-shaped trominoes, in any rotation.',
  input: 'n = 5', idea: 'Working out the small cases shows a pattern: dp[i] = 2 · dp[i − 1] + dp[i − 3]. The doubling covers both straight pieces and the growing family of L-shaped fillings.',
  time: 'O(n)', space: 'O(n)',
  code: `
def numTilings(n):
    MOD = 10**9 + 7
    dp = [1, 1, 2] + [0] * n
    for i in range(3, n + 1):
        dp[i] = (2 * dp[i-1] + dp[i-3]) % MOD
    return dp[n]`,
  run(t) {
    const n = 5, dp = [1, 1, 2, 0, 0, 0];
    t('Small boards', 'An empty board has 1 tiling, a 2 × 1 board has 1, and a 2 × 2 board has 2.', 3, arr('dp', dp, { hi: rng(0, 2, 'ok') }));
    for (let i = 3; i <= n; i++) {
      dp[i] = 2 * dp[i - 1] + dp[i - 3];
      t(`Width ${i}`, `2 × ${dp[i - 1]} + ${dp[i - 3]} = ${dp[i]}.`, 5, arr('dp', dp, { ptr: { i }, hi: { [i - 1]: 'on', [i - 3]: 'on', [i]: 'ok' } }));
    }
    t('Count for n', `A 2 × ${n} board can be tiled in ${dp[n]} ways.`, 6, arr('dp', dp, { hi: { [n]: 'ok' } }), vars({ answer: dp[n] }));
  },
});

// ---------- DP multi ----------

add({
  n: 62, slug: 'unique-paths', title: 'Unique Paths', topic: D2, diff: 'Medium',
  ask: 'A robot starts in the top-left of a grid and can only move right or down. How many different routes reach the bottom-right?',
  input: 'm = 3, n = 5', idea: 'Every cell is entered from above or from the left, so its route count is the sum of those two cells.',
  time: 'O(m · n)', space: 'O(m · n)',
  code: `
def uniquePaths(m, n):
    dp = [[1] * n for _ in range(m)]
    for r in range(1, m):
        for c in range(1, n):
            dp[r][c] = dp[r-1][c] + dp[r][c-1]
    return dp[m-1][n-1]`,
  run(t) {
    const m = 3, n = 5, dp = Array.from({ length: m }, (_, r) => Array.from({ length: n }, (_, c) => (r === 0 || c === 0 ? 1 : '')));
    const edge = {}; for (let r = 0; r < m; r++) edge[r + ',0'] = 'dim'; for (let c = 0; c < n; c++) edge['0,' + c] = 'dim';
    t('Edges have one route', 'Along the top row you can only have come from the left, and down the first column only from above.', 2, grid('dp', dp, { hi: edge }));
    for (let r = 1; r < m; r++) for (let c = 1; c < n; c++) {
      dp[r][c] = dp[r - 1][c] + dp[r][c - 1];
      t(`Cell (${r}, ${c})`, `From above: ${dp[r - 1][c]}. From the left: ${dp[r][c - 1]}. Together ${dp[r][c]}.`, 5, grid('dp', dp, { hi: { [(r - 1) + ',' + c]: 'on', [r + ',' + (c - 1)]: 'on', [r + ',' + c]: 'ok' } }));
    }
    t('Bottom-right corner', `There are ${dp[m - 1][n - 1]} routes.`, 6, grid('dp', dp, { hi: { [(m - 1) + ',' + (n - 1)]: 'ok' } }));
  },
});

add({
  n: 1143, slug: 'longest-common-subsequence', title: 'Longest Common Subsequence', topic: D2, diff: 'Medium',
  ask: 'Find the length of the longest sequence of letters that appears in both strings in the same order (not necessarily side by side).',
  input: 'a = "abcde", b = "ace"', idea: 'Compare the last letters of two prefixes. If they match, extend the answer for both prefixes shortened by one. If not, drop a letter from one side or the other and keep the better result.',
  time: 'O(n · m)', space: 'O(n · m)',
  code: `
def longestCommonSubsequence(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i-1] == b[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[-1][-1]`,
  run(t) {
    const a = 'abcde', b = 'ace', dp = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i === 0 || j === 0 ? 0 : '')));
    const o = { rows: ['∅', ...a], cols: ['∅', ...b] };
    t('A table of prefixes', 'Row i and column j compare the first i letters of `a` with the first j letters of `b`. An empty prefix shares nothing, so the first row and column are 0.', 2, grid('dp', dp, o));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1];
      dp[i][j] = same ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
      t(`"${a[i - 1]}" vs "${b[j - 1]}"`, same ? `They match. Take the diagonal value and add 1: ${dp[i][j]}.` : `No match. Take the larger of the cell above (${dp[i - 1][j]}) and the cell to the left (${dp[i][j - 1]}).`, same ? 6 : 8,
        grid('dp', dp, { ...o, hi: same ? { [(i - 1) + ',' + (j - 1)]: 'on', [i + ',' + j]: 'ok' } : { [(i - 1) + ',' + j]: 'on', [i + ',' + (j - 1)]: 'on', [i + ',' + j]: 'ok' } }));
    }
    t('Last cell', `The longest common subsequence has length ${dp[a.length][b.length]} ("ace").`, 9, grid('dp', dp, { ...o, hi: { [a.length + ',' + b.length]: 'ok' } }));
  },
});

add({
  n: 714, slug: 'best-time-to-buy-and-sell-stock-with-transaction-fee', title: 'Best Time to Buy and Sell Stock with Transaction Fee', topic: D2, diff: 'Medium',
  ask: 'Buy and sell a stock as many times as you like, holding at most one share, and paying a fee on every sale. What is the best profit?',
  input: 'prices = [1, 3, 2, 8, 4, 9], fee = 2', idea: 'Each day you are in one of two states: holding a share or not. Track the best profit for both, and let each state update from the other.',
  time: 'O(n)', space: 'O(1)',
  code: `
def maxProfit(prices, fee):
    cash, hold = 0, -prices[0]
    for p in prices[1:]:
        cash = max(cash, hold + p - fee)
        hold = max(hold, cash - p)
    return cash`,
  run(t) {
    const P = [1, 3, 2, 8, 4, 9], fee = 2; let cash = 0, hold = -P[0];
    t('Day 0', '`cash` is the best profit with no share in hand. `hold` is the best profit while owning one, so buying on day 0 gives −1.', 2, arr('prices', P, { bars: true, trend: true, ptr: { day: 0 }, hi: { 0: 'on' } }), vars({ cash, hold, fee }));
    for (let i = 1; i < P.length; i++) {
      const p = P[i], sell = hold + p - fee, c0 = cash; cash = Math.max(cash, sell);
      const buy = cash - p, h0 = hold; hold = Math.max(hold, buy);
      t(`Day ${i}, price ${p}`, `Sell: ${h0} + ${p} − ${fee} = ${sell}, ${sell > c0 ? 'better than' : 'not better than'} ${c0}. Buy: ${cash} − ${p} = ${buy}, ${buy > h0 ? 'better than' : 'not better than'} ${h0}.`, sell > c0 ? 4 : 5, arr('prices', P, { bars: true, trend: true, ptr: { day: i }, hi: { [i]: sell > c0 ? 'ok' : buy > h0 ? 'on' : 'dim' } }), vars({ cash, hold, fee }));
    }
    t('End without a share', `Finish in the cash state: profit ${cash}. That is buy at 1, sell at 8, buy at 4, sell at 9, minus two fees.`, 6, arr('prices', P, { bars: true, trend: true, hi: { 0: 'on', 3: 'ok', 4: 'on', 5: 'ok' } }), vars({ answer: cash }));
  },
});

add({
  n: 72, slug: 'edit-distance', title: 'Edit Distance', topic: D2, diff: 'Medium',
  ask: 'Turn one word into another using the fewest single-letter insertions, deletions and replacements.',
  input: 'a = "horse", b = "ros"', idea: 'Look at the last letters of two prefixes. If equal, they cost nothing. Otherwise pay 1 and take the cheapest of the three neighbours: delete (above), insert (left) or replace (diagonal).',
  time: 'O(n · m)', space: 'O(n · m)',
  code: `
def minDistance(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(len(a) + 1): dp[i][0] = i
    for j in range(len(b) + 1): dp[0][j] = j
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i-1] == b[j-1]:
                dp[i][j] = dp[i-1][j-1]
            else:
                dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
    return dp[-1][-1]`,
  run(t) {
    const a = 'horse', b = 'ros', dp = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : '')));
    const o = { rows: ['∅', ...a], cols: ['∅', ...b] };
    t('Borders', 'Turning i letters into nothing takes i deletions. Turning nothing into j letters takes j insertions.', 4, grid('dp', dp, o));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1], up = dp[i - 1][j], left = dp[i][j - 1], diag = dp[i - 1][j - 1];
      dp[i][j] = same ? diag : 1 + Math.min(up, left, diag);
      const m = Math.min(up, left, diag), how = m === diag ? 'replace' : m === up ? 'delete' : 'insert';
      t(`"${a[i - 1]}" vs "${b[j - 1]}"`, same ? `Same letter, so no new edit. Copy the diagonal: ${diag}.` : `Different. Cheapest neighbour is ${m} (${how}), plus 1 = ${dp[i][j]}.`, same ? 8 : 10,
        grid('dp', dp, { ...o, hi: same ? { [(i - 1) + ',' + (j - 1)]: 'on', [i + ',' + j]: 'ok' } : { [(i - 1) + ',' + j]: 'on', [i + ',' + (j - 1)]: 'on', [(i - 1) + ',' + (j - 1)]: 'on', [i + ',' + j]: 'ok' } }));
    }
    t('Last cell', `"horse" becomes "ros" in ${dp[a.length][b.length]} edits.`, 11, grid('dp', dp, { ...o, hi: { [a.length + ',' + b.length]: 'ok' } }));
  },
});

// ---------- Trie ----------

add({
  n: 208, slug: 'implement-trie-prefix-tree', title: 'Implement Trie (Prefix Tree)', topic: TR, diff: 'Medium',
  ask: 'Build a structure that can store words, check whether a word was stored, and check whether any stored word starts with a given prefix.',
  input: 'insert car, cat, dog; search cat; search ca; startsWith ca', idea: 'Words that share a beginning share a path from the root. Each node is one letter, and a flag marks where a complete word ends.',
  time: 'O(word length) per call', space: 'O(total letters)',
  code: `
class Trie:
    def __init__(self):
        self.kids = {}; self.end = False
    def insert(self, word):
        node = self
        for ch in word:
            node = node.kids.setdefault(ch, Trie())
        node.end = True
    def walk(self, s):
        node = self
        for ch in s:
            if ch not in node.kids: return None
            node = node.kids[ch]
        return node
    def search(self, word):
        node = self.walk(word)
        return bool(node and node.end)
    def startsWith(self, prefix):
        return self.walk(prefix) is not None`,
  run(t) {
    const root = { label: '·', kids: [] };
    const clear = (n) => { n.state = ''; n.kids.forEach(clear); };
    t('An empty trie', 'Just a root with no letters under it.', 3, ntree('trie', root));
    for (const w of ['car', 'cat', 'dog']) {
      clear(root); let node = root; node.state = 'on'; let made = 0;
      for (const ch of w) { let k = node.kids.find((x) => x.label === ch); if (!k) { k = { label: ch, kids: [] }; node.kids.push(k); made++; k.state = 'ok'; } else k.state = 'on'; node = k; }
      node.end = true;
      t(`insert("${w}")`, made === w.length ? 'No stored word starts this way, so every letter gets a new node. The ring marks the end of a word.' : `The first ${w.length - made} letters already exist and are reused. Only ${made} new node${made > 1 ? 's are' : ' is'} added.`, 7, ntree('trie', root));
    }
    const walk = (s) => { clear(root); let node = root; node.state = 'on'; for (const ch of s) { node = node.kids.find((x) => x.label === ch); node.state = 'on'; } return node; };
    let nd = walk('cat'); nd.state = 'ok';
    t('search("cat")', 'Follow c, a, t. The last node is marked as the end of a word. True.', 17, ntree('trie', root));
    nd = walk('ca'); nd.state = 'bad';
    t('search("ca")', 'Follow c, a. The path exists, but this node is not marked as an end. False.', 17, ntree('trie', root));
    nd = walk('ca'); nd.state = 'ok';
    t('startsWith("ca")', 'For a prefix, it is enough that the path exists. True.', 19, ntree('trie', root));
  },
});

add({
  n: 1268, slug: 'search-suggestions-system', title: 'Search Suggestions System', topic: TR, diff: 'Medium',
  ask: 'As a search word is typed letter by letter, suggest up to three products that start with what has been typed, in alphabetical order.',
  input: 'products = [mobile, mouse, moneypot, monitor, mousepad], word = "mouse"', idea: 'In a sorted list, all words sharing a prefix sit next to each other. Two pointers squeeze in on that block as each letter is typed. (A trie works too; this is the lighter route.)',
  time: 'O(n log n + n + m)', space: 'O(1) extra',
  code: `
def suggestedProducts(products, word):
    products.sort()
    ans = []; l, r = 0, len(products) - 1
    for i, ch in enumerate(word):
        while l <= r and (len(products[l]) <= i or products[l][i] != ch):
            l += 1
        while l <= r and (len(products[r]) <= i or products[r][i] != ch):
            r -= 1
        ans.append(products[l:min(l + 3, r + 1)])
    return ans`,
  run(t) {
    const P = ['mobile', 'mouse', 'moneypot', 'monitor', 'mousepad'], word = 'mouse';
    t('Unsorted products', 'Suggestions must come out in alphabetical order.', 1, arr('products', P, { wide: true }));
    P.sort(); let l = 0, r = P.length - 1;
    t('Sort once', 'Now matching products will always be neighbours.', 2, arr('products', P, { wide: true, ptr: { l, r } }));
    [...word].forEach((ch, i) => {
      while (l <= r && (P[l].length <= i || P[l][i] !== ch)) l++;
      while (l <= r && (P[r].length <= i || P[r][i] !== ch)) r--;
      const sug = P.slice(l, Math.min(l + 3, r + 1));
      t(`Typed "${word.slice(0, i + 1)}"`, `Move \`l\` and \`r\` inward past any product whose letter ${i} is not "${ch}". Suggest the first ${sug.length} in the block.`, 9, arr('products', P, { wide: true, ptr: { l, r }, win: [l, r], hi: { ...rng(0, l - 1, 'dim'), ...rng(r + 1, P.length - 1, 'dim'), ...rng(l, Math.min(l + 2, r), 'ok') } }), arr('suggestions', sug, { wide: true, hi: all(sug.length, 'ok') }));
    });
  },
});
