import { add, arr, vars, grid, graph, tree, all, rng } from '../trace.js';

const GD = 'Graphs · DFS', GB = 'Graphs · BFS', HP = 'Heap / Priority Queue', BS = 'Binary Search';

add({
  n: 841, slug: 'keys-and-rooms', title: 'Keys and Rooms', topic: GD, diff: 'Medium',
  ask: 'Room 0 is open. Every room holds keys to other rooms. Can you get into all of them?',
  input: 'rooms = [[1], [2, 3], [], [0]]', idea: 'Rooms are nodes and keys are one-way edges. The question is simply: is everything reachable from node 0?',
  time: 'O(rooms + keys)', space: 'O(rooms)',
  code: `
def canVisitAllRooms(rooms):
    seen = {0}
    stack = [0]
    while stack:
        room = stack.pop()
        for key in rooms[room]:
            if key not in seen:
                seen.add(key)
                stack.append(key)
    return len(seen) == len(rooms)`,
  run(t) {
    const rooms = [[1], [2, 3], [], [0]], E = [], seen = new Set([0]), stack = [0], hi = { 0: 'on' };
    rooms.forEach((ks, i) => ks.forEach((k) => E.push([i, k])));
    const g = (ehi = {}) => graph('rooms', [0, 1, 2, 3], E, { skin: 'room', directed: true, hi: { ...hi }, ehi });
    t('Keys are arrows', 'An arrow from A to B means room A holds the key to room B.', 2, g(), arr('stack', stack), arr('seen', [...seen]));
    while (stack.length) {
      const room = stack.pop(); hi[room] = 'ok';
      t(`Enter room ${room}`, rooms[room].length ? `It holds key${rooms[room].length > 1 ? 's' : ''} to ${rooms[room].join(' and ')}.` : 'No keys in here.', 5, g(), arr('stack', stack), arr('seen', [...seen]));
      for (const k of rooms[room]) {
        const ei = E.findIndex(([a, b]) => a === room && b === k);
        if (!seen.has(k)) { seen.add(k); stack.push(k); hi[k] = 'on'; t(`Pick up key ${k}`, `Room ${k} is new. Mark it and put it on the stack to visit.`, 8, g({ [ei]: 'ok' }), arr('stack', stack, { hi: { [stack.length - 1]: 'on' } }), arr('seen', [...seen])); }
        else t(`Key ${k} again`, `Room ${k} is already known. Ignore the key.`, 7, g({ [ei]: 'dim' }), arr('stack', stack), arr('seen', [...seen]));
      }
    }
    t('Every room seen', `${seen.size} of ${rooms.length} rooms were reached. Answer: true.`, 10, g(), arr('seen', [...seen], { hi: all(4, 'ok') }));
  },
});

add({
  n: 547, slug: 'number-of-provinces', title: 'Number of Provinces', topic: GD, diff: 'Medium',
  ask: 'Cities are joined by roads. A province is a group of cities connected to each other directly or through other cities. How many provinces are there?',
  input: 'roads: 0–1, 1–2, 3–4 (five cities)', idea: 'Start a search from any unvisited city and it will flood exactly one province. The number of searches you had to start is the answer.',
  time: 'O(n²)', space: 'O(n)',
  code: `
def findCircleNum(M):
    n = len(M); seen = set(); count = 0
    def dfs(i):
        seen.add(i)
        for j in range(n):
            if M[i][j] and j not in seen:
                dfs(j)
    for i in range(n):
        if i not in seen:
            count += 1
            dfs(i)
    return count`,
  run(t) {
    const n = 5, E = [[0, 1], [1, 2], [3, 4]], adj = (i, j) => E.some(([a, b]) => (a === i && b === j) || (a === j && b === i));
    const seen = new Set(), hi = {}, ehi = {}; let count = 0;
    const g = () => graph('cities', [0, 1, 2, 3, 4], E, { hi: { ...hi }, ehi: { ...ehi } });
    t('Five cities', 'Lines are roads.', 2, g(), vars({ count }));
    const col = ['ok', 'on'];
    const dfs = (i, c) => {
      seen.add(i); hi[i] = c;
      for (let j = 0; j < n; j++) if (adj(i, j) && !seen.has(j)) {
        ehi[E.findIndex(([a, b]) => (a === i && b === j) || (a === j && b === i))] = c;
        hi[j] = c;
        t(`Spread to ${j}`, `City ${j} is joined to ${i}, so it belongs to the same province.`, 7, g(), vars({ count }));
        dfs(j, c);
      }
    };
    for (let i = 0; i < n; i++) if (!seen.has(i)) {
      count++; hi[i] = col[(count - 1) % 2];
      t(`New province at ${i}`, `City ${i} has not been reached by any earlier search. It starts province ${count}.`, 10, g(), vars({ count }));
      dfs(i, col[(count - 1) % 2]);
    }
    t('Count the searches', `${count} searches were started, so there are ${count} provinces.`, 12, g(), vars({ count }));
  },
});

add({
  n: 1466, slug: 'reorder-routes-to-make-all-paths-lead-to-the-city-zero', title: 'Reorder Routes to Make All Paths Lead to the City Zero', topic: GD, diff: 'Medium',
  ask: 'One-way roads form a tree of cities. Flip as few roads as possible so every city can drive to city 0.',
  input: 'n = 6, roads = [[0,1],[1,3],[2,3],[4,0],[4,5]]', idea: 'Walk outward from city 0, ignoring direction. Any road that points the same way you are walking points away from 0 and must be flipped.',
  time: 'O(n)', space: 'O(n)',
  code: `
def minReorder(n, connections):
    g = [[] for _ in range(n)]
    for a, b in connections:
        g[a].append((b, 1))
        g[b].append((a, 0))
    def dfs(u, parent):
        cost = 0
        for v, away in g[u]:
            if v != parent:
                cost += away + dfs(v, u)
        return cost
    return dfs(0, -1)`,
  run(t) {
    const n = 6, E = [[0, 1], [1, 3], [2, 3], [4, 0], [4, 5]], adj = Array.from({ length: n }, () => []);
    E.forEach(([a, b], i) => { adj[a].push([b, 1, i]); adj[b].push([a, 0, i]); });
    const hi = { 0: 'ok' }, ehi = {}; let flips = 0;
    const g = () => graph('roads', [0, 1, 2, 3, 4, 5], E, { directed: true, hi: { ...hi }, ehi: { ...ehi } });
    t('One-way roads', 'Everything must be able to reach city 0.', 1, g(), vars({ flips }));
    const dfs = (u, p) => {
      for (const [v, away, ei] of adj[u]) if (v !== p) {
        flips += away; ehi[ei] = away ? 'bad' : 'ok'; hi[v] = 'on';
        t(`${u} to ${v}`, away ? `The road points from ${u} to ${v}, away from city 0. It has to be flipped.` : `The road points from ${v} to ${u}, toward city 0. It is already fine.`, 10, g(), vars({ flips }));
        dfs(v, u);
      }
    };
    dfs(0, -1);
    t('Flips needed', `${flips} roads pointed the wrong way.`, 12, g(), vars({ flips }));
  },
});

add({
  n: 399, slug: 'evaluate-division', title: 'Evaluate Division', topic: GD, diff: 'Medium',
  ask: 'You are told some ratios such as a / b = 2. Answer other ratio questions, or −1 if the answer cannot be worked out.',
  input: 'a / b = 2, b / c = 3; ask a / c, c / a, a / x', idea: 'Treat each variable as a node and each ratio as a weighted edge (with its inverse going back). A ratio between two variables is the product of the weights along a path.',
  time: 'O(Q · (V + E))', space: 'O(V + E)',
  code: `
def calcEquation(equations, values, queries):
    g = defaultdict(dict)
    for (a, b), v in zip(equations, values):
        g[a][b] = v; g[b][a] = 1 / v
    def dfs(u, target, seen):
        if u not in g: return -1
        if u == target: return 1
        seen.add(u)
        for v, w in g[u].items():
            if v not in seen:
                r = dfs(v, target, seen)
                if r != -1: return w * r
        return -1
    return [dfs(a, b, set()) for a, b in queries]`,
  run(t) {
    const N = ['a', 'b', 'c'], E = [[0, 1, '×2'], [1, 2, '×3']];
    const g = (hi = {}, ehi = {}) => graph('ratios (reverse edges divide)', N, E, { directed: true, hi, ehi });
    t('Ratios as edges', 'a / b = 2 becomes an edge a → b with weight 2, and b → a with weight ½.', 4, g());
    t('Query a / c', 'Start a search at a, looking for c.', 14, g({ 0: 'on', 2: 'on' }), vars({ product: 1 }));
    t('a → b', 'Follow the edge to b and multiply by 2.', 11, g({ 0: 'ok', 1: 'on' }, { 0: 'ok' }), vars({ product: 2 }));
    t('b → c', 'Follow the edge to c and multiply by 3. Target reached: a / c = 6.', 12, g({ 0: 'ok', 1: 'ok', 2: 'ok' }, { 0: 'ok', 1: 'ok' }), vars({ product: 6 }));
    t('Query c / a', 'The same path walked backwards uses the inverse weights: ⅓ × ½ ≈ 0.1667.', 12, g({ 0: 'ok', 1: 'ok', 2: 'ok' }, { 0: 'on', 1: 'on' }), vars({ product: '0.1667' }));
    t('Query a / x', 'x never appeared in any equation, so it is not in the graph. The answer is −1.', 6, g({ 0: 'bad' }), vars({ answer: -1 }));
    t('All answers', 'Each query is one graph search.', 14, g(), arr('answers', ['6', '0.1667', '-1'], { wide: true, hi: all(3, 'ok') }));
  },
});

// ---------- Graphs BFS ----------

add({
  n: 1926, slug: 'nearest-exit-from-entrance-in-maze', title: 'Nearest Exit from Entrance in Maze', topic: GB, diff: 'Medium',
  ask: 'From the entrance cell of a maze, find the fewest steps to any open cell on the border (the entrance itself does not count).',
  input: 'a 4 × 5 maze, entrance at row 3, column 2', idea: 'Breadth-first search explores in rings: everything 1 step away, then 2, then 3. The first border cell it touches is the nearest.',
  time: 'O(rows × cols)', space: 'O(rows × cols)',
  code: `
def nearestExit(maze, entrance):
    R, C = len(maze), len(maze[0])
    q = deque([(*entrance, 0)])
    maze[entrance[0]][entrance[1]] = "+"
    while q:
        r, c, d = q.popleft()
        for dr, dc in (1,0), (-1,0), (0,1), (0,-1):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and maze[nr][nc] == ".":
                if nr in (0, R-1) or nc in (0, C-1):
                    return d + 1
                maze[nr][nc] = "+"
                q.append((nr, nc, d + 1))
    return -1`,
  run(t) {
    const m = ['+++++', '...++', '++..+', '++.++'].map((r) => [...r]), Rn = 4, Cn = 5, er = 3, ec = 2;
    const show = m.map((r) => r.map((c) => (c === '+' ? '▪' : ''))), hi = {};
    m.forEach((r, i) => r.forEach((c, j) => { if (c === '+') hi[i + ',' + j] = 'dim'; }));
    show[er][ec] = 'E'; hi[er + ',' + ec] = 'on'; m[er][ec] = '+';
    t('The maze', 'Hedges are walls. E is the entrance.', 3, grid('maze', show, { skin: 'hedge', hi: { ...hi } }));
    let frontier = [[er, ec]], d = 0, found = null;
    while (frontier.length && !found) {
      d++; const next = [];
      for (const [r, c] of frontier) for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < Rn && nc >= 0 && nc < Cn && m[nr][nc] === '.') {
          m[nr][nc] = '+'; show[nr][nc] = d; hi[nr + ',' + nc] = 'on'; next.push([nr, nc]);
          if (nr === 0 || nr === Rn - 1 || nc === 0 || nc === Cn - 1) found = found || [nr, nc];
        }
      }
      if (found) hi[found.join(',')] = 'ok';
      t(`${d} step${d > 1 ? 's' : ''} away`, found ? `One of the new cells is on the border. That is the nearest exit: ${d} steps.` : `Mark every open cell next to the previous ring. None is on the border yet.`, found ? 11 : 13, grid('maze', show, { skin: 'hedge', hi: { ...hi } }), vars({ distance: d, 'queue size': next.length }));
      frontier = next;
    }
  },
});

add({
  n: 994, slug: 'rotting-oranges', title: 'Rotting Oranges', topic: GB, diff: 'Medium',
  ask: 'Every minute, a rotten orange spoils the fresh oranges directly next to it. How long until none are fresh, or is that impossible?',
  input: 'grid = [[2,1,1],[1,1,0],[0,1,1]]', idea: 'All rotten oranges spread at once, so start the search from all of them together. Each round of the queue is one minute.',
  time: 'O(rows × cols)', space: 'O(rows × cols)',
  code: `
def orangesRotting(grid):
    R, C = len(grid), len(grid[0])
    q = deque((r, c) for r in range(R) for c in range(C) if grid[r][c] == 2)
    fresh = sum(row.count(1) for row in grid)
    minutes = 0
    while q and fresh:
        minutes += 1
        for _ in range(len(q)):
            r, c = q.popleft()
            for nr, nc in (r+1,c), (r-1,c), (r,c+1), (r,c-1):
                if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 1:
                    grid[nr][nc] = 2; fresh -= 1
                    q.append((nr, nc))
    return minutes if fresh == 0 else -1`,
  run(t) {
    const g = [[2, 1, 1], [1, 1, 0], [0, 1, 1]];
    const hi = (nw = []) => { const o = {}; g.forEach((r, i) => r.forEach((v, j) => { o[i + ',' + j] = v === 2 ? 'bad' : v === 1 ? 'ok' : 'dim'; })); nw.forEach(([r, c]) => (o[r + ',' + c] = 'on')); return o; };
    let q = [[0, 0]], fresh = 6, minutes = 0;
    t('Minute 0', '1 is a fresh orange, 2 is a rotten one (brown, with flies), 0 is an empty cell.', 4, grid('grid', g, { skin: 'orange', hi: hi() }), vars({ fresh, minutes }));
    while (q.length && fresh) {
      minutes++; const next = [];
      for (const [r, c] of q) for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) if (g[nr] && g[nr][nc] === 1) { g[nr][nc] = 2; fresh--; next.push([nr, nc]); }
      t(`Minute ${minutes}`, `${next.length} orange${next.length > 1 ? 's' : ''} next to rotten ones went bad this minute.`, 12, grid('grid', g, { skin: 'orange', hi: hi(next) }), vars({ fresh, minutes }));
      q = next;
    }
    t('None fresh', `It took ${minutes} minutes. Had any fresh orange been left, the answer would be −1.`, 14, grid('grid', g, { skin: 'orange', hi: hi() }), vars({ fresh, minutes }));
  },
});

// ---------- Heap ----------

const asc = (a) => [...a].sort((x, y) => x - y);

add({
  n: 215, slug: 'kth-largest-element-in-an-array', title: 'Kth Largest Element in an Array', topic: HP, diff: 'Medium',
  ask: 'Find the k-th largest number in an unsorted array.',
  input: 'nums = [3, 2, 1, 5, 6, 4], k = 2', idea: 'Keep a min-heap holding only the k largest numbers seen. Its smallest member, sitting at the top, is the k-th largest overall.',
  time: 'O(n log k)', space: 'O(k)',
  code: `
def findKthLargest(nums, k):
    heap = []
    for x in nums:
        heappush(heap, x)
        if len(heap) > k:
            heappop(heap)
    return heap[0]`,
  run(t) {
    const a = [3, 2, 1, 5, 6, 4], k = 2; let h = [];
    t('A small heap', `The heap is never allowed to hold more than ${k} numbers.`, 2, arr('nums', a), tree('min-heap', h), vars({ k }));
    a.forEach((x, i) => {
      h = asc([...h, x]);
      if (h.length > k) {
        const out = h[0];
        t(`Push ${x}`, `Now there are ${h.length} numbers, one too many.`, 4, arr('nums', a, { ptr: { i }, hi: { [i]: 'on' } }), tree('min-heap', h, { hi: { 0: 'bad' } }), vars({ k }));
        h.shift();
        t('Pop the smallest', `${out} can never be among the top ${k}. Remove it.`, 6, arr('nums', a, { ptr: { i } }), tree('min-heap', h), vars({ k }));
      } else t(`Push ${x}`, 'There is still room.', 4, arr('nums', a, { ptr: { i }, hi: { [i]: 'on' } }), tree('min-heap', h), vars({ k }));
    });
    t('Top of the heap', `The heap holds the ${k} largest numbers. The smallest of them, ${h[0]}, is the answer.`, 7, tree('min-heap', h, { hi: { 0: 'ok' } }), vars({ answer: h[0] }));
  },
});

add({
  n: 2336, slug: 'smallest-number-in-infinite-set', title: 'Smallest Number in Infinite Set', topic: HP, diff: 'Medium',
  ask: 'A set starts with every positive integer. Support two operations: remove and return the smallest, and put a number back.',
  input: 'pop, pop, addBack(1), pop, pop', idea: 'The untouched numbers are always "everything from `next` upward", so a counter covers them. Only numbers that were put back need a heap.',
  time: 'O(log n) per call', space: 'O(numbers added back)',
  code: `
class SmallestInfiniteSet:
    def __init__(self):
        self.next = 1
        self.heap = []; self.added = set()
    def popSmallest(self):
        if self.heap:
            x = heappop(self.heap); self.added.remove(x)
            return x
        self.next += 1
        return self.next - 1
    def addBack(self, num):
        if num < self.next and num not in self.added:
            heappush(self.heap, num); self.added.add(num)`,
  run(t) {
    let next = 1, h = []; const out = [];
    const v = () => [vars({ next, 'still in set': `${h.length ? h.join(', ') + ', ' : ''}${next}, ${next + 1}, ${next + 2}, …` }), arr('heap (added back)', h), arr('returned', out)];
    t('A counter and a heap', 'Nothing has been removed yet, so the smallest is simply `next`.', 3, v());
    const pop = () => {
      if (h.length) { const x = h.shift(); out.push(x); t('popSmallest()', `The heap is not empty, and anything in it is smaller than \`next\`. Return ${x}.`, 7, v()); }
      else { next++; out.push(next - 1); t('popSmallest()', `The heap is empty. Return ${next - 1} and advance the counter.`, 9, v()); }
    };
    pop(); pop();
    h = asc([...h, 1]);
    t('addBack(1)', '1 is below `next`, so it is currently missing. Put it in the heap.', 13, v());
    pop(); pop();
  },
});

add({
  n: 2542, slug: 'maximum-subsequence-score', title: 'Maximum Subsequence Score', topic: HP, diff: 'Medium',
  ask: 'Pick k positions. Your score is (sum of nums1 at those positions) × (smallest nums2 at those positions). Make it as large as possible.',
  input: 'nums1 = [1,3,3,2], nums2 = [2,1,3,4], k = 3', idea: 'Fix the minimum: go through pairs from the largest nums2 downward, so the current one is always the smallest so far. A min-heap keeps the best k values of nums1 to go with it.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def maxScore(nums1, nums2, k):
    pairs = sorted(zip(nums2, nums1), reverse=True)
    heap = []; total = best = 0
    for mn, x in pairs:
        heappush(heap, x); total += x
        if len(heap) > k:
            total -= heappop(heap)
        if len(heap) == k:
            best = max(best, total * mn)
    return best`,
  run(t) {
    const n1 = [1, 3, 3, 2], n2 = [2, 1, 3, 4], k = 3, pairs = n1.map((x, i) => [n2[i], x]).sort((a, b) => b[0] - a[0]);
    let h = [], total = 0, best = 0;
    t('Two arrays, one choice', 'Each index contributes a value to the sum and a candidate for the minimum.', 1, arr('nums1 (sum)', n1), arr('nums2 (min)', n2), vars({ k }));
    const pv = (i) => [arr('nums2, sorted high to low', pairs.map((p) => p[0]), { ptr: { i }, hi: { [i]: 'on' } }), arr('matching nums1', pairs.map((p) => p[1]), { hi: { [i]: 'on' } })];
    t('Sort by nums2', 'Keep the pairs together and order them by nums2, largest first.', 2, arr('nums2, sorted high to low', pairs.map((p) => p[0])), arr('matching nums1', pairs.map((p) => p[1])));
    pairs.forEach(([mn, x], i) => {
      h = asc([...h, x]); total += x; let note = `Add ${x} to the heap. Sum is ${total}.`;
      if (h.length > k) { const o = h.shift(); total -= o; note += ` That is too many, so drop the smallest (${o}). Sum is ${total}.`; }
      if (h.length === k) { best = Math.max(best, total * mn); note += ` Score with minimum ${mn}: ${total} × ${mn} = ${total * mn}.`; }
      else note += ` Not ${k} numbers yet.`;
      t(`Minimum = ${mn}`, note, h.length === k ? 9 : 5, pv(i), arr('heap', h), vars({ total, best }));
    });
    t('Best score', `The highest score found is ${best}.`, 10, vars({ best }));
  },
});

add({
  n: 2462, slug: 'total-cost-to-hire-k-workers', title: 'Total Cost to Hire K Workers', topic: HP, diff: 'Medium',
  ask: 'Hire k workers one at a time. Each time, look at the first c and last c workers still waiting and take the cheapest (earliest index on a tie).',
  input: 'costs = [17,12,10,2,7,2,11,20,8], k = 3, c = 4', idea: 'Two min-heaps, one fed from each end of the line. After a hire, refill only the heap that lost a worker.',
  time: 'O((k + c) log c)', space: 'O(c)',
  code: `
def totalCost(costs, k, c):
    l, r = 0, len(costs) - 1
    left, right = [], []
    total = 0
    for _ in range(k):
        while len(left) < c and l <= r:
            heappush(left, costs[l]); l += 1
        while len(right) < c and l <= r:
            heappush(right, costs[r]); r -= 1
        a = left[0] if left else inf
        b = right[0] if right else inf
        if a <= b: total += heappop(left)
        else: total += heappop(right)
    return total`,
  run(t) {
    const cs = [17, 12, 10, 2, 7, 2, 11, 20, 8], k = 3, c = 4; let l = 0, r = cs.length - 1, left = [], right = [], total = 0; const st = {};
    t('A line of candidates', `Only the first ${c} and the last ${c} are considered at any time.`, 2, arr('costs', cs), vars({ k, c }));
    for (let round = 1; round <= k; round++) {
      while (left.length < c && l <= r) { left.push(cs[l]); st[l] = 'on'; l++; }
      while (right.length < c && l <= r) { right.push(cs[r]); st[r] = 'on'; r--; }
      left = asc(left); right = asc(right);
      t(`Round ${round}: fill`, 'Top up both heaps from the unclaimed middle of the line.', 7, arr('costs', cs, { ptr: { l, r }, hi: { ...st } }), arr('left heap', left, { hi: { 0: 'on' } }), arr('right heap', right, { hi: { 0: 'on' } }), vars({ total }));
      const a = left.length ? left[0] : Infinity, b = right.length ? right[0] : Infinity, useL = a <= b, cost = useL ? left.shift() : right.shift();
      total += cost;
      t(`Round ${round}: hire`, `Left offers ${a === Infinity ? 'nobody' : a}, right offers ${b === Infinity ? 'nobody' : b}. Hire the ${useL ? 'left' : 'right'} one for ${cost}${a === b ? ' (a tie goes to the left)' : ''}.`, useL ? 12 : 13, arr('costs', cs, { ptr: { l, r }, hi: { ...st } }), arr('left heap', left), arr('right heap', right), vars({ hired: cost, total }));
    }
    t('Total cost', `Three hires cost ${total}.`, 14, vars({ total }));
  },
});

// ---------- Binary Search ----------

add({
  n: 374, slug: 'guess-number-higher-or-lower', title: 'Guess Number Higher or Lower', topic: BS, diff: 'Easy',
  ask: 'A number between 1 and n was picked. After each guess you are told whether the pick is higher, lower or correct. Find it.',
  input: 'n = 10, pick = 6', idea: 'Always guess the middle of what is still possible. Each answer rules out half of the remaining range.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def guessNumber(n):
    lo, hi = 1, n
    while lo <= hi:
        mid = (lo + hi) // 2
        g = guess(mid)
        if g == 0: return mid
        if g < 0: hi = mid - 1
        else: lo = mid + 1`,
  run(t) {
    const n = 10, pick = 6, nums = Array.from({ length: n }, (_, i) => i + 1); let lo = 1, hi = n; const dead = {};
    t('Ten candidates', 'Any of these could be the pick.', 2, arr('candidates', nums, { ptr: { lo: 0, hi: n - 1 } }));
    for (;;) {
      const mid = (lo + hi) >> 1;
      if (mid === pick) { t(`Guess ${mid}`, 'Correct.', 6, arr('candidates', nums, { ptr: { lo: lo - 1, hi: hi - 1, mid: mid - 1 }, hi: { ...dead, [mid - 1]: 'ok' } })); break; }
      const high = mid > pick;
      for (let x = high ? mid : lo; x <= (high ? hi : mid); x++) dead[x - 1] = 'dim';
      t(`Guess ${mid}`, high ? `Too high. Everything from ${mid} up is out.` : `Too low. Everything up to ${mid} is out.`, high ? 7 : 8, arr('candidates', nums, { ptr: { lo: lo - 1, hi: hi - 1, mid: mid - 1 }, hi: { ...dead, [mid - 1]: 'bad' } }));
      if (high) hi = mid - 1; else lo = mid + 1;
    }
  },
});

add({
  n: 2300, slug: 'successful-pairs-of-spells-and-potions', title: 'Successful Pairs of Spells and Potions', topic: BS, diff: 'Medium',
  ask: 'A spell and a potion succeed together if their product reaches a threshold. For each spell, count the potions that work with it.',
  input: 'spells = [5, 1, 3], potions = [1, 2, 3, 4, 5], success = 7', idea: 'Sort the potions. For one spell, every potion past a certain strength works, so binary search for the first one that does.',
  time: 'O((n + m) log m)', space: 'O(1)',
  code: `
def successfulPairs(spells, potions, success):
    potions.sort()
    ans = []
    for s in spells:
        need = ceil(success / s)
        i = bisect_left(potions, need)
        ans.append(len(potions) - i)
    return ans`,
  run(t) {
    const sp = [5, 1, 3], po = [1, 2, 3, 4, 5], S = 7, ans = [];
    t('Sorted potions', 'With the potions in order, the ones that work form a block at the right end.', 2, arr('spells', sp), arr('potions', po), vars({ success: S }));
    sp.forEach((s, si) => {
      const need = Math.ceil(S / s); let lo = 0, hi = po.length;
      t(`Spell ${s}`, `It needs a potion of at least ${S} / ${s}, rounded up: ${need}.`, 5, arr('spells', sp, { ptr: { s: si }, hi: { [si]: 'on' } }), arr('potions', po), vars({ need }));
      while (lo < hi) {
        const mid = (lo + hi) >> 1, ok = po[mid] >= need;
        t('Check the middle', `Potion ${po[mid]} is ${ok ? 'strong enough, so the boundary is here or to the left' : 'too weak, so the boundary is to the right'}.`, 6, arr('spells', sp, { hi: { [si]: 'on' } }), arr('potions', po, { ptr: { lo, mid, hi }, hi: { [mid]: ok ? 'ok' : 'bad' } }), vars({ need }));
        if (ok) hi = mid; else lo = mid + 1;
      }
      ans.push(po.length - lo);
      t('Count the block', `The first working potion is at index ${lo}. That leaves ${po.length} − ${lo} = ${po.length - lo}.`, 7, arr('potions', po, { ptr: { i: lo }, hi: rng(lo, po.length - 1, 'ok') }), arr('ans', ans, { hi: { [ans.length - 1]: 'ok' } }));
    });
  },
});

add({
  n: 162, slug: 'find-peak-element', title: 'Find Peak Element', topic: BS, diff: 'Medium',
  ask: 'Find any index whose value is greater than both neighbours. Beyond the ends counts as minus infinity.',
  input: 'nums = [1, 2, 1, 3, 5, 6, 4]', idea: 'Look at the slope at the middle. If it is rising, a peak must exist further right; if falling, there is one at the middle or to the left. Follow the uphill side.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def findPeakElement(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]: lo = mid + 1
        else: hi = mid
    return lo`,
  run(t) {
    const a = [1, 2, 1, 3, 5, 6, 4]; let lo = 0, hi = a.length - 1;
    t('Hills and valleys', 'The array is not sorted, yet binary search still works.', 2, arr('nums', a, { bars: true, ptr: { lo, hi } }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1, up = a[mid] < a[mid + 1];
      t(`Middle is index ${mid}`, up ? `${a[mid]} is lower than the next value, ${a[mid + 1]}. The ground rises to the right, so a peak lies that way.` : `${a[mid]} is higher than the next value, ${a[mid + 1]}. A peak is here or to the left.`, up ? 5 : 6, arr('nums', a, { bars: true, ptr: { lo, mid, hi }, win: [lo, hi], hi: { [mid]: 'on', [mid + 1]: up ? 'ok' : 'dim' } }));
      if (up) lo = mid + 1; else hi = mid;
    }
    t('Peak', `The range shrank to index ${lo}, where ${a[lo]} beats both neighbours.`, 7, arr('nums', a, { bars: true, ptr: { lo }, hi: { [lo]: 'ok' } }));
  },
});

add({
  n: 875, slug: 'koko-eating-bananas', title: 'Koko Eating Bananas', topic: BS, diff: 'Medium',
  ask: 'Koko eats up to k bananas per hour from a single pile. What is the smallest k that finishes every pile within h hours?',
  input: 'piles = [3, 6, 7, 11], h = 8', idea: 'Binary search the answer itself. Faster speeds always finish sooner, so the speeds split cleanly into "too slow" then "fast enough".',
  time: 'O(n log max)', space: 'O(1)',
  code: `
def minEatingSpeed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        k = (lo + hi) // 2
        hours = sum(ceil(p / k) for p in piles)
        if hours <= h: hi = k
        else: lo = k + 1
    return lo`,
  run(t) {
    const p = [3, 6, 7, 11], h = 8, speeds = Array.from({ length: 11 }, (_, i) => i + 1); let lo = 1, hi = 11; const st = {};
    t('Search over speeds', 'The answer is somewhere between 1 and the biggest pile, 11.', 2, arr('piles', p, { skin: 'banana' }), arr('speed k', speeds, { ptr: { lo: 0, hi: 10 } }), vars({ h }));
    while (lo < hi) {
      const k = (lo + hi) >> 1, per = p.map((x) => Math.ceil(x / k)), hours = per.reduce((a, b) => a + b), ok = hours <= h;
      for (let x = ok ? k : lo; x <= (ok ? hi : k); x++) st[x - 1] = ok ? 'ok' : 'bad';
      t(`Try k = ${k}`, `Each gap in a pile starts a new hour. Hours per pile: ${per.join(' + ')} = ${hours}. ${ok ? `That fits in ${h}, so ${k} works. Maybe something slower does too.` : `More than ${h}. Too slow, so the answer is above ${k}.`}`, ok ? 6 : 7, arr('piles', p, { skin: 'banana', bite: k }), arr('hours per pile', per), arr('speed k', speeds, { ptr: { lo: lo - 1, k: k - 1, hi: hi - 1 }, hi: { ...st } }), vars({ hours, h }));
      if (ok) hi = k; else lo = k + 1;
    }
    t('Slowest speed that works', `The range closed on k = ${lo}.`, 8, arr('speed k', speeds, { ptr: { lo: lo - 1 }, hi: { ...st, [lo - 1]: 'on' } }), vars({ answer: lo }));
  },
});
