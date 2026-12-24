// JavaScript version of every solution, keyed by problem number.
// A trailing "//@n" tag links a JavaScript line to line n of the Python version, as in java.js. Tags are stripped before display.
// The solutions sit inside template strings, so they never use backticks themselves.
// Every solution is really run by tools/check-langs.mjs.
const J = String.raw;

export const JS = {
  1768: J`
function mergeAlternately(a, b) { //@1
    const out = []; //@2
    let i = 0; //@3
    while (i < a.length || i < b.length) { //@4
        if (i < a.length) out.push(a[i]); //@5
        if (i < b.length) out.push(b[i]); //@6
        i++; //@7
    }
    return out.join(""); //@8
}`,
  1071: J`
function gcdOfStrings(s, t) { //@1
    if (s + t !== t + s) { //@2
        return ""; //@3
    }
    const g = gcd(s.length, t.length); //@4
    return s.slice(0, g); //@5
}

function gcd(a, b) { //@4
    return b === 0 ? a : gcd(b, a % b); //@4
}`,
  1431: J`
function kidsWithCandies(candies, extra) { //@1
    const best = Math.max(...candies); //@2
    return candies.map((c) => c + extra >= best); //@3
}`,
  605: J`
function canPlaceFlowers(bed, n) { //@1
    for (let i = 0; i < bed.length; i++) { //@2
        const left = i === 0 || bed[i - 1] === 0; //@3
        const right = i === bed.length - 1 || bed[i + 1] === 0; //@4
        if (bed[i] === 0 && left && right) { //@5
            bed[i] = 1; //@6
            n--; //@7
        }
    }
    return n <= 0; //@8
}`,
  345: J`
function reverseVowels(str) { //@1
    const s = [...str], V = new Set("aeiouAEIOU"); //@2
    let l = 0, r = s.length - 1; //@3
    while (l < r) { //@4
        if (!V.has(s[l])) l++; //@5
        else if (!V.has(s[r])) r--; //@6
        else { //@7
            [s[l], s[r]] = [s[r], s[l]]; //@8
            l++; r--; //@9
        }
    }
    return s.join(""); //@10
}`,
  151: J`
function reverseWords(s) { //@1
    const words = s.trim().split(/\s+/); //@2
    words.reverse(); //@3
    return words.join(" "); //@4
}`,
  238: J`
function productExceptSelf(nums) { //@1
    const n = nums.length, ans = new Array(n).fill(1); //@2
    let pre = 1; //@3
    for (let i = 0; i < n; i++) { //@4
        ans[i] = pre; //@5
        pre *= nums[i]; //@6
    }
    let suf = 1; //@7
    for (let i = n - 1; i >= 0; i--) { //@8
        ans[i] *= suf; //@9
        suf *= nums[i]; //@10
    }
    return ans; //@11
}`,
  334: J`
function increasingTriplet(nums) { //@1
    let first = Infinity, second = Infinity; //@2
    for (const x of nums) { //@3
        if (x <= first) first = x; //@4
        else if (x <= second) second = x; //@5
        else return true; //@6
    }
    return false; //@7
}`,
  443: J`
function compress(chars) { //@1
    let w = 0, i = 0; //@2
    while (i < chars.length) { //@3
        let j = i; //@4
        while (j < chars.length && chars[j] === chars[i]) { //@5
            j++; //@6
        }
        chars[w++] = chars[i]; //@7
        if (j - i > 1) { //@8
            for (const d of String(j - i)) { //@9
                chars[w++] = d; //@10
            }
        }
        i = j; //@11
    }
    return w; //@12
}`,
  283: J`
function moveZeroes(nums) { //@1
    let w = 0; //@2
    for (let r = 0; r < nums.length; r++) { //@3
        if (nums[r] !== 0) { //@4
            [nums[w], nums[r]] = [nums[r], nums[w]]; //@5
            w++; //@6
        }
    }
}`,
  392: J`
function isSubsequence(s, t) { //@1
    let i = 0; //@2
    for (const ch of t) { //@3
        if (i < s.length && s[i] === ch) { //@4
            i++; //@5
        }
    }
    return i === s.length; //@6
}`,
  11: J`
function maxArea(h) { //@1
    let l = 0, r = h.length - 1; //@2
    let best = 0; //@3
    while (l < r) { //@4
        best = Math.max(best, (r - l) * Math.min(h[l], h[r])); //@5
        if (h[l] < h[r]) l++; //@6
        else r--; //@7
    }
    return best; //@8
}`,
  1679: J`
function maxOperations(nums, k) { //@1
    nums.sort((x, y) => x - y); //@2
    let l = 0, r = nums.length - 1; //@3
    let ops = 0; //@4
    while (l < r) { //@5
        const s = nums[l] + nums[r]; //@6
        if (s === k) { //@7
            ops++; l++; r--; //@8
        } else if (s < k) l++; //@9
        else r--; //@10
    }
    return ops; //@11
}`,
  643: J`
function findMaxAverage(nums, k) { //@1
    let cur = 0;
    for (let i = 0; i < k; i++) cur += nums[i]; //@2
    let best = cur; //@3
    for (let r = k; r < nums.length; r++) { //@4
        cur += nums[r] - nums[r - k]; //@5
        best = Math.max(best, cur); //@6
    }
    return best / k; //@7
}`,
  1456: J`
function maxVowels(s, k) { //@1
    const V = new Set("aeiou"); //@2
    let cur = 0;
    for (let i = 0; i < k; i++) if (V.has(s[i])) cur++; //@3
    let best = cur; //@4
    for (let r = k; r < s.length; r++) { //@5
        if (V.has(s[r])) cur++; //@6
        if (V.has(s[r - k])) cur--; //@6
        best = Math.max(best, cur); //@7
    }
    return best; //@8
}`,
  1004: J`
function longestOnes(nums, k) { //@1
    let l = 0, zeros = 0, best = 0; //@2
    for (let r = 0; r < nums.length; r++) { //@3
        if (nums[r] === 0) zeros++; //@4
        while (zeros > k) { //@5
            if (nums[l] === 0) zeros--; //@6
            l++; //@7
        }
        best = Math.max(best, r - l + 1); //@8
    }
    return best; //@9
}`,
  1493: J`
function longestSubarray(nums) { //@1
    let l = 0, zeros = 0, best = 0; //@2
    for (let r = 0; r < nums.length; r++) { //@3
        if (nums[r] === 0) zeros++; //@4
        while (zeros > 1) { //@5
            if (nums[l] === 0) zeros--; //@6
            l++; //@7
        }
        best = Math.max(best, r - l); //@8
    }
    return best; //@9
}`,
  1732: J`
function largestAltitude(gain) { //@1
    let alt = 0, best = 0; //@2
    for (const g of gain) { //@3
        alt += g; //@4
        best = Math.max(best, alt); //@5
    }
    return best; //@6
}`,
  724: J`
function pivotIndex(nums) { //@1
    const total = nums.reduce((sum, x) => sum + x, 0); //@2
    let left = 0; //@3
    for (let i = 0; i < nums.length; i++) { //@4
        const x = nums[i]; //@4
        if (left === total - left - x) { //@5
            return i; //@6
        }
        left += x; //@7
    }
    return -1; //@8
}`,
  2215: J`
function findDifference(a, b) { //@1
    const A = new Set(a), B = new Set(b); //@2
    return [[...A].filter((x) => !B.has(x)), [...B].filter((x) => !A.has(x))]; //@3
}`,
  1207: J`
function uniqueOccurrences(arr) { //@1
    const count = new Map();
    for (const x of arr) count.set(x, (count.get(x) || 0) + 1); //@2
    const seen = new Set(); //@3
    for (const c of count.values()) { //@4
        if (seen.has(c)) return false; //@5
        seen.add(c); //@6
    }
    return true; //@7
}`,
  1657: J`
function closeStrings(a, b) { //@1
    const ca = new Array(26).fill(0), cb = new Array(26).fill(0);
    for (const c of a) ca[c.charCodeAt(0) - 97]++; //@2
    for (const c of b) cb[c.charCodeAt(0) - 97]++; //@2
    for (let i = 0; i < 26; i++) {
        if ((ca[i] === 0) !== (cb[i] === 0)) { //@3
            return false; //@4
        }
    }
    ca.sort((x, y) => x - y); cb.sort((x, y) => x - y); //@5
    return ca.join() === cb.join(); //@5
}`,
  2352: J`
function equalPairs(grid) { //@1
    const n = grid.length;
    const rows = new Map();
    for (const r of grid) { //@2
        const key = r.join(","); //@2
        rows.set(key, (rows.get(key) || 0) + 1); //@2
    }
    let ans = 0; //@3
    for (let c = 0; c < n; c++) { //@4
        const col = grid.map((r) => r[c]); //@4
        ans += rows.get(col.join(",")) || 0; //@5
    }
    return ans; //@6
}`,
  2390: J`
function removeStars(s) { //@1
    const st = []; //@2
    for (const ch of s) { //@3
        if (ch === "*") st.pop(); //@4
        else st.push(ch); //@5
    }
    return st.join(""); //@6
}`,
  735: J`
function asteroidCollision(asteroids) { //@1
    const st = []; //@2
    for (const a of asteroids) { //@3
        let alive = true; //@4
        while (alive && a < 0 && st.length > 0 && st[st.length - 1] > 0) { //@5
            if (st[st.length - 1] < -a) st.pop(); //@6
            else if (st[st.length - 1] === -a) { st.pop(); alive = false; } //@7
            else alive = false; //@8
        }
        if (alive) st.push(a); //@9
    }
    return st; //@10
}`,
  394: J`
function decodeString(s) { //@1
    const st = []; let cur = "", k = 0; //@2
    for (const ch of s) { //@3
        if (ch >= "0" && ch <= "9") k = k * 10 + Number(ch); //@4
        else if (ch === "[") { //@5
            st.push([cur, k]); cur = ""; k = 0; //@6
        } else if (ch === "]") { //@7
            const [prev, n] = st.pop(); //@8
            cur = prev + cur.repeat(n); //@9
        } else cur += ch; //@10
    }
    return cur; //@11
}`,
  933: J`
class RecentCounter { //@1
    constructor() { //@2
        this.q = []; //@3
    }

    ping(t) { //@4
        this.q.push(t); //@5
        while (this.q[0] < t - 3000) { //@6
            this.q.shift(); //@7
        }
        return this.q.length; //@8
    }
}`,
  649: J`
function predictPartyVictory(senate) { //@1
    const n = senate.length; //@2
    const R = [], D = [];
    for (let i = 0; i < n; i++) {
        if (senate[i] === "R") R.push(i); //@3
        else D.push(i); //@4
    }
    while (R.length > 0 && D.length > 0) { //@5
        const r = R.shift(), d = D.shift(); //@6
        if (r < d) R.push(r + n); //@7
        else D.push(d + n); //@8
    }
    return R.length > 0 ? "Radiant" : "Dire"; //@9
}`,
  2095: J`
function deleteMiddle(head) { //@1
    if (head.next === null) return null; //@2
    let slow = head, fast = head.next.next; //@3
    while (fast !== null && fast.next !== null) { //@4
        slow = slow.next; //@5
        fast = fast.next.next; //@6
    }
    slow.next = slow.next.next; //@7
    return head; //@8
}`,
  328: J`
function oddEvenList(head) { //@1
    if (head === null) return head; //@2
    let odd = head, even = head.next; //@3
    const even_head = even; //@4
    while (even !== null && even.next !== null) { //@5
        odd.next = even.next; odd = odd.next; //@6
        even.next = odd.next; even = even.next; //@7
    }
    odd.next = even_head; //@8
    return head; //@9
}`,
  206: J`
function reverseList(head) { //@1
    let prev = null, cur = head; //@2
    while (cur !== null) { //@3
        const nxt = cur.next; //@4
        cur.next = prev; //@5
        prev = cur; cur = nxt; //@6
    }
    return prev; //@7
}`,
  2130: J`
function pairSum(head) { //@1
    let slow = head, fast = head; //@2
    while (fast !== null && fast.next !== null) { //@3
        slow = slow.next; fast = fast.next.next; //@4
    }
    let prev = null; //@5
    while (slow !== null) { //@6
        const nxt = slow.next; slow.next = prev; //@7
        prev = slow; slow = nxt; //@7
    }
    let best = 0; //@8
    while (prev !== null) { //@9
        best = Math.max(best, head.val + prev.val); //@10
        head = head.next; prev = prev.next; //@11
    }
    return best; //@12
}`,
  104: J`
function maxDepth(root) { //@1
    if (root === null) return 0; //@2
    const l = maxDepth(root.left); //@3
    const r = maxDepth(root.right); //@4
    return 1 + Math.max(l, r); //@5
}`,
  872: J`
function leafSimilar(r1, r2) { //@1
    function leaves(node, out) { //@2
        if (node === null) return out; //@3
        if (node.left === null && node.right === null) { //@4
            out.push(node.val); //@5
        }
        leaves(node.left, out); //@6
        leaves(node.right, out); //@7
        return out; //@8
    }
    return leaves(r1, []).join() === leaves(r2, []).join(); //@9
}`,
  1448: J`
function goodNodes(root) { //@1
    function dfs(node, mx) { //@2
        if (node === null) return 0; //@3
        const good = node.val >= mx ? 1 : 0; //@4
        mx = Math.max(mx, node.val); //@5
        return good + dfs(node.left, mx) + dfs(node.right, mx); //@6
    }
    return dfs(root, -Infinity); //@7
}`,
  437: J`
function pathSum(root, target) { //@1
    const seen = new Map([[0, 1]]); //@2
    function dfs(node, cur) { //@3
        if (node === null) return 0; //@4
        cur += node.val; //@5
        let ans = seen.get(cur - target) || 0; //@6
        seen.set(cur, (seen.get(cur) || 0) + 1); //@7
        ans += dfs(node.left, cur) + dfs(node.right, cur); //@8
        seen.set(cur, seen.get(cur) - 1); //@9
        return ans; //@10
    }
    return dfs(root, 0); //@11
}`,
  1372: J`
function longestZigZag(root) { //@1
    let best = 0; //@2
    function dfs(node, left, right) { //@3
        if (node === null) return; //@5
        best = Math.max(best, left, right); //@6
        dfs(node.left, right + 1, 0); //@7
        dfs(node.right, 0, left + 1); //@8
    }
    dfs(root, 0, 0); //@9
    return best; //@10
}`,
  236: J`
function lowestCommonAncestor(root, p, q) { //@1
    if (root === null || root === p || root === q) { //@2
        return root; //@3
    }
    const l = lowestCommonAncestor(root.left, p, q); //@4
    const r = lowestCommonAncestor(root.right, p, q); //@5
    if (l !== null && r !== null) return root; //@6
    return l !== null ? l : r; //@7
}`,
  199: J`
function rightSideView(root) { //@1
    const ans = [], q = root ? [root] : []; //@2
    while (q.length > 0) { //@3
        ans.push(q[q.length - 1].val); //@4
        for (let n = q.length; n > 0; n--) { //@5
            const node = q.shift(); //@6
            if (node.left) q.push(node.left); //@7
            if (node.right) q.push(node.right); //@8
        }
    }
    return ans; //@9
}`,
  1161: J`
function maxLevelSum(root) { //@1
    let best = -Infinity, ans = 0, level = 0; //@2
    const q = [root]; //@3
    while (q.length > 0) { //@4
        level++; //@5
        let s = 0; //@6
        for (let n = q.length; n > 0; n--) { //@7
            const node = q.shift(); s += node.val; //@8
            if (node.left) q.push(node.left); //@9
            if (node.right) q.push(node.right); //@10
        }
        if (s > best) { best = s; ans = level; } //@11
    }
    return ans; //@12
}`,
  700: J`
function searchBST(root, val) { //@1
    while (root && root.val !== val) { //@2
        root = val < root.val ? root.left : root.right; //@3
    }
    return root; //@4
}`,
  450: J`
function deleteNode(root, key) { //@1
    if (!root) return null; //@2
    if (key < root.val) root.left = deleteNode(root.left, key); //@3
    else if (key > root.val) root.right = deleteNode(root.right, key); //@4
    else { //@5
        if (!root.left) return root.right; //@6
        if (!root.right) return root.left; //@7
        let succ = root.right; //@8
        while (succ.left) succ = succ.left; //@9
        root.val = succ.val; //@10
        root.right = deleteNode(root.right, succ.val); //@11
    }
    return root; //@12
}`,
  841: J`
function canVisitAllRooms(rooms) { //@1
    const seen = new Set([0]); //@2
    const stack = [0]; //@3
    while (stack.length > 0) { //@4
        const room = stack.pop(); //@5
        for (const key of rooms[room]) { //@6
            if (!seen.has(key)) { //@7
                seen.add(key); //@8
                stack.push(key); //@9
            }
        }
    }
    return seen.size === rooms.length; //@10
}`,
  547: J`
function findCircleNum(M) { //@1
    const n = M.length, seen = new Set(); let count = 0; //@2
    function dfs(i) { //@3
        seen.add(i); //@4
        for (let j = 0; j < n; j++) { //@5
            if (M[i][j] === 1 && !seen.has(j)) { //@6
                dfs(j); //@7
            }
        }
    }
    for (let i = 0; i < n; i++) { //@8
        if (!seen.has(i)) { //@9
            count++; //@10
            dfs(i); //@11
        }
    }
    return count; //@12
}`,
  1466: J`
function minReorder(n, connections) { //@1
    const g = Array.from({ length: n }, () => []); //@2
    for (const [a, b] of connections) { //@3
        g[a].push([b, 1]); //@4
        g[b].push([a, 0]); //@5
    }
    function dfs(u, parent) { //@6
        let cost = 0; //@7
        for (const [v, away] of g[u]) { //@8
            if (v !== parent) { //@9
                cost += away + dfs(v, u); //@10
            }
        }
        return cost; //@11
    }
    return dfs(0, -1); //@12
}`,
  399: J`
function calcEquation(equations, values, queries) { //@1
    const g = new Map(); //@2
    for (let i = 0; i < values.length; i++) { //@3
        const [a, b] = equations[i], v = values[i]; //@3
        if (!g.has(a)) g.set(a, new Map());
        if (!g.has(b)) g.set(b, new Map());
        g.get(a).set(b, v); g.get(b).set(a, 1 / v); //@4
    }
    function dfs(u, target, seen) { //@5
        if (!g.has(u)) return -1; //@6
        if (u === target) return 1; //@7
        seen.add(u); //@8
        for (const [v, w] of g.get(u)) { //@9
            if (!seen.has(v)) { //@10
                const r = dfs(v, target, seen); //@11
                if (r !== -1) return w * r; //@12
            }
        }
        return -1; //@13
    }
    return queries.map(([a, b]) => dfs(a, b, new Set())); //@14
}`,
  1926: J`
function nearestExit(maze, entrance) { //@1
    const R = maze.length, C = maze[0].length; //@2
    const q = [[...entrance, 0]]; //@3
    maze[entrance[0]][entrance[1]] = "+"; //@4
    while (q.length > 0) { //@5
        const [r, c, d] = q.shift(); //@6
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { //@7
            const nr = r + dr, nc = c + dc; //@8
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && maze[nr][nc] === ".") { //@9
                if (nr === 0 || nr === R - 1 || nc === 0 || nc === C - 1) { //@10
                    return d + 1; //@11
                }
                maze[nr][nc] = "+"; //@12
                q.push([nr, nc, d + 1]); //@13
            }
        }
    }
    return -1; //@14
}`,
  994: J`
function orangesRotting(grid) { //@1
    const R = grid.length, C = grid[0].length; //@2
    const q = [];
    let fresh = 0;
    for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
            if (grid[r][c] === 2) q.push([r, c]); //@3
            else if (grid[r][c] === 1) fresh++; //@4
        }
    }
    let minutes = 0; //@5
    while (q.length > 0 && fresh > 0) { //@6
        minutes++; //@7
        for (let n = q.length; n > 0; n--) { //@8
            const [r, c] = q.shift(); //@9
            for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) { //@10
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 1) { //@11
                    grid[nr][nc] = 2; fresh--; //@12
                    q.push([nr, nc]); //@13
                }
            }
        }
    }
    return fresh === 0 ? minutes : -1; //@14
}`,
  215: J`
function findKthLargest(nums, k) { //@1
    const heap = new MinPriorityQueue(); //@2
    for (const x of nums) { //@3
        heap.enqueue(x); //@4
        if (heap.size() > k) { //@5
            heap.dequeue(); //@6
        }
    }
    return heap.front(); //@7
}`,
  2336: J`
class SmallestInfiniteSet { //@1
    constructor() { //@2
        this.next = 1; //@3
        this.heap = new MinPriorityQueue(); this.added = new Set(); //@4
    }

    popSmallest() { //@5
        if (!this.heap.isEmpty()) { //@6
            const x = this.heap.dequeue(); this.added.delete(x); //@7
            return x; //@8
        }
        this.next++; //@9
        return this.next - 1; //@10
    }

    addBack(num) { //@11
        if (num < this.next && !this.added.has(num)) { //@12
            this.heap.enqueue(num); this.added.add(num); //@13
        }
    }
}`,
  2542: J`
function maxScore(nums1, nums2, k) { //@1
    const pairs = nums1.map((x, i) => [nums2[i], x]).sort((p, q) => q[0] - p[0]); //@2
    const heap = new MinPriorityQueue(); let total = 0, best = 0; //@3
    for (const [mn, x] of pairs) { //@4
        heap.enqueue(x); total += x; //@5
        if (heap.size() > k) { //@6
            total -= heap.dequeue(); //@7
        }
        if (heap.size() === k) { //@8
            best = Math.max(best, total * mn); //@9
        }
    }
    return best; //@10
}`,
  2462: J`
function totalCost(costs, k, c) { //@1
    let l = 0, r = costs.length - 1; //@2
    const left = new MinPriorityQueue(), right = new MinPriorityQueue(); //@3
    let total = 0; //@4
    for (let round = 0; round < k; round++) { //@5
        while (left.size() < c && l <= r) { //@6
            left.enqueue(costs[l]); l++; //@7
        }
        while (right.size() < c && l <= r) { //@8
            right.enqueue(costs[r]); r--; //@9
        }
        const a = left.isEmpty() ? Infinity : left.front(); //@10
        const b = right.isEmpty() ? Infinity : right.front(); //@11
        if (a <= b) total += left.dequeue(); //@12
        else total += right.dequeue(); //@13
    }
    return total; //@14
}`,
  374: J`
function guessNumber(n) { //@1
    let lo = 1, hi = n; //@2
    while (lo <= hi) { //@3
        const mid = Math.floor((lo + hi) / 2); //@4
        const g = guess(mid); //@5
        if (g === 0) return mid; //@6
        if (g < 0) hi = mid - 1; //@7
        else lo = mid + 1; //@8
    }
    return -1;
}`,
  2300: J`
function successfulPairs(spells, potions, success) { //@1
    potions.sort((a, b) => a - b); //@2
    const ans = []; //@3
    for (const s of spells) { //@4
        const need = Math.ceil(success / s); //@5
        let i = 0, hi = potions.length; //@6
        while (i < hi) { //@6
            const mid = Math.floor((i + hi) / 2); //@6
            if (potions[mid] >= need) hi = mid; //@6
            else i = mid + 1; //@6
        }
        ans.push(potions.length - i); //@7
    }
    return ans; //@8
}`,
  162: J`
function findPeakElement(nums) { //@1
    let lo = 0, hi = nums.length - 1; //@2
    while (lo < hi) { //@3
        const mid = Math.floor((lo + hi) / 2); //@4
        if (nums[mid] < nums[mid + 1]) lo = mid + 1; //@5
        else hi = mid; //@6
    }
    return lo; //@7
}`,
  875: J`
function minEatingSpeed(piles, h) { //@1
    let lo = 1, hi = Math.max(...piles); //@2
    while (lo < hi) { //@3
        const k = Math.floor((lo + hi) / 2); //@4
        let hours = 0;
        for (const p of piles) hours += Math.ceil(p / k); //@5
        if (hours <= h) hi = k; //@6
        else lo = k + 1; //@7
    }
    return lo; //@8
}`,
  17: J`
function letterCombinations(digits) { //@1
    if (digits.length === 0) return []; //@2
    const keys = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", //@3
                  "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}; //@4
    const ans = []; //@5
    function bt(i, path) { //@6
        if (i === digits.length) { //@7
            ans.push(path); return; //@8
        }
        for (const ch of keys[digits[i]]) { //@9
            bt(i + 1, path + ch); //@10
        }
    }
    bt(0, ""); //@11
    return ans; //@12
}`,
  216: J`
function combinationSum3(k, n) { //@1
    const ans = []; //@2
    function bt(start, path, remain) { //@3
        if (path.length === k) { //@4
            if (remain === 0) ans.push([...path]); //@5
            return; //@6
        }
        for (let x = start; x < 10; x++) { //@7
            if (x > remain) break; //@8
            path.push(x); //@9
            bt(x + 1, path, remain - x); //@10
            path.pop(); //@11
        }
    }
    bt(1, [], n); //@12
    return ans; //@13
}`,
  1137: J`
function tribonacci(n) { //@1
    let a = 0, b = 1, c = 1; //@2
    for (let i = 0; i < n; i++) { //@3
        [a, b, c] = [b, c, a + b + c]; //@4
    }
    return a; //@5
}`,
  746: J`
function minCostClimbingStairs(cost) { //@1
    const n = cost.length; //@2
    const dp = new Array(n + 1).fill(0); //@3
    for (let i = 2; i <= n; i++) { //@4
        dp[i] = Math.min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]); //@5
    }
    return dp[n]; //@6
}`,
  198: J`
function rob(nums) { //@1
    let prev = 0, cur = 0; //@2
    for (const x of nums) { //@3
        [prev, cur] = [cur, Math.max(cur, prev + x)]; //@4
    }
    return cur; //@5
}`,
  790: J`
function numTilings(n) { //@1
    const MOD = 1e9 + 7; //@2
    const dp = [1, 1, 2, ...new Array(n).fill(0)]; //@3
    for (let i = 3; i <= n; i++) { //@4
        dp[i] = (2 * dp[i - 1] + dp[i - 3]) % MOD; //@5
    }
    return dp[n]; //@6
}`,
  62: J`
function uniquePaths(m, n) { //@1
    const dp = Array.from({ length: m }, () => new Array(n).fill(1)); //@2
    for (let r = 1; r < m; r++) { //@3
        for (let c = 1; c < n; c++) { //@4
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]; //@5
        }
    }
    return dp[m - 1][n - 1]; //@6
}`,
  1143: J`
function longestCommonSubsequence(a, b) { //@1
    const dp = Array.from({ length: a.length + 1 }, //@2
        () => new Array(b.length + 1).fill(0)); //@2
    for (let i = 1; i <= a.length; i++) { //@3
        for (let j = 1; j <= b.length; j++) { //@4
            if (a[i - 1] === b[j - 1]) { //@5
                dp[i][j] = dp[i - 1][j - 1] + 1; //@6
            } else { //@7
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); //@8
            }
        }
    }
    return dp[a.length][b.length]; //@9
}`,
  714: J`
function maxProfit(prices, fee) { //@1
    let cash = 0, hold = -prices[0]; //@2
    for (const p of prices.slice(1)) { //@3
        cash = Math.max(cash, hold + p - fee); //@4
        hold = Math.max(hold, cash - p); //@5
    }
    return cash; //@6
}`,
  72: J`
function minDistance(a, b) { //@1
    const dp = Array.from({ length: a.length + 1 }, //@2
        () => new Array(b.length + 1).fill(0)); //@2
    for (let i = 0; i <= a.length; i++) dp[i][0] = i; //@3
    for (let j = 0; j <= b.length; j++) dp[0][j] = j; //@4
    for (let i = 1; i <= a.length; i++) { //@5
        for (let j = 1; j <= b.length; j++) { //@6
            if (a[i - 1] === b[j - 1]) { //@7
                dp[i][j] = dp[i - 1][j - 1]; //@8
            } else { //@9
                dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]); //@10
            }
        }
    }
    return dp[a.length][b.length]; //@11
}`,
  338: J`
function countBits(n) { //@1
    const ans = new Array(n + 1).fill(0); //@2
    for (let i = 1; i <= n; i++) { //@3
        ans[i] = ans[i >> 1] + (i & 1); //@4
    }
    return ans; //@5
}`,
  136: J`
function singleNumber(nums) { //@1
    let x = 0; //@2
    for (const v of nums) { //@3
        x ^= v; //@4
    }
    return x; //@5
}`,
  1318: J`
function minFlips(a, b, c) { //@1
    let flips = 0; //@2
    while (a > 0 || b > 0 || c > 0) { //@3
        const x = a & 1, y = b & 1, z = c & 1; //@4
        if (z === 0) flips += x + y; //@5
        else if (x + y === 0) flips += 1; //@6
        a >>= 1; b >>= 1; c >>= 1; //@7
    }
    return flips; //@8
}`,
  208: J`
class Trie { //@1
    constructor() { //@2
        this.kids = new Map(); this.end = false; //@3
    }

    insert(word) { //@4
        let node = this; //@5
        for (const ch of word) { //@6
            if (!node.kids.has(ch)) node.kids.set(ch, new Trie()); //@7
            node = node.kids.get(ch); //@7
        }
        node.end = true; //@8
    }

    walk(s) { //@9
        let node = this; //@10
        for (const ch of s) { //@11
            if (!node.kids.has(ch)) return null; //@12
            node = node.kids.get(ch); //@13
        }
        return node; //@14
    }

    search(word) { //@15
        const node = this.walk(word); //@16
        return node !== null && node.end; //@17
    }

    startsWith(prefix) { //@18
        return this.walk(prefix) !== null; //@19
    }
}`,
  1268: J`
function suggestedProducts(products, word) { //@1
    products.sort(); //@2
    const ans = []; let l = 0, r = products.length - 1; //@3
    for (let i = 0; i < word.length; i++) { //@4
        const ch = word[i]; //@4
        while (l <= r && (products[l].length <= i || products[l][i] !== ch)) { //@5
            l++; //@6
        }
        while (l <= r && (products[r].length <= i || products[r][i] !== ch)) { //@7
            r--; //@8
        }
        ans.push(products.slice(l, Math.min(l + 3, r + 1))); //@9
    }
    return ans; //@10
}`,
  435: J`
function eraseOverlapIntervals(intervals) { //@1
    intervals.sort((x, y) => x[1] - y[1]); //@2
    let end = -Infinity, removed = 0; //@3
    for (const [s, e] of intervals) { //@4
        if (s >= end) end = e; //@5
        else removed++; //@6
    }
    return removed; //@7
}`,
  452: J`
function findMinArrowShots(points) { //@1
    points.sort((p, q) => p[1] - q[1]); //@2
    let arrows = 0, x = -Infinity; //@3
    for (const [s, e] of points) { //@4
        if (s > x) { //@5
            arrows++; //@6
            x = e; //@7
        }
    }
    return arrows; //@8
}`,
  739: J`
function dailyTemperatures(temps) { //@1
    const ans = new Array(temps.length).fill(0); //@2
    const st = []; //@3
    for (let i = 0; i < temps.length; i++) { //@4
        const t = temps[i]; //@4
        while (st.length > 0 && temps[st[st.length - 1]] < t) { //@5
            const j = st.pop(); //@6
            ans[j] = i - j; //@7
        }
        st.push(i); //@8
    }
    return ans; //@9
}`,
  901: J`
class StockSpanner { //@1
    constructor() { //@2
        this.st = []; //@3
    }

    next(price) { //@4
        let span = 1; //@5
        while (this.st.length > 0 && this.st[this.st.length - 1][0] <= price) { //@6
            span += this.st.pop()[1]; //@7
        }
        this.st.push([price, span]); //@8
        return span; //@9
    }
}`,
};

// The two traps of every "Build the code" puzzle in JavaScript, in the order build.js lists them.
// A trap takes the place of all the JavaScript lines of the line it replaces, so it must fit there and run.
export const JS_TRAPS = {
  1768: [J`while (i < a.length && i < b.length) {`, J`i += 2;`],
  1071: [J`if (s + t === t + s) {`, J`return s.slice(0, Math.min(s.length, t.length));`],
  1431: [J`const best = Math.max(...candies) + extra;`, J`return candies.map((c) => c + extra > best);`],
  605: [J`if (bed[i] === 0) {`, J`const right = i === bed.length - 1 || bed[i + 1] === 1;`],
  345: [J`if (V.has(s[l])) l++;`, J`s[l] = s[r];`],
  151: [J`const words = s.split(" ");`, J`return words.join("");`],
  238: [J`pre += nums[i];`, J`for (let i = 0; i < n; i++) {`],
  334: [J`if (x < first) first = x;`, J`else return false;`],
  443: [J`if (j - i > 0) {`, J`i++;`],
  283: [J`if (nums[r] === 0) {`, J`w = r;`],
  392: [J`if (i < s.length && s[i] !== ch) {`, J`return i > 0;`],
  11: [J`best = Math.max(best, (r - l) * Math.max(h[l], h[r]));`, J`if (h[l] > h[r]) l++;`],
  1679: [J`ops++;`, J`else if (s > k) l++;`],
  643: [J`cur += nums[r];`, J`best = Math.max(best, nums[r]);`],
  1456: [J`if (V.has(s[r])) cur++;`, J`best = cur;`],
  1004: [J`while (zeros > 0) {`, J`best = Math.max(best, r - l);`],
  1493: [J`while (zeros > 0) {`, J`best = Math.max(best, r - l + 1);`],
  1732: [J`alt = g;`, J`best = alt;`],
  724: [J`if (left === total - left) {`, J`left = x;`],
  2215: [J`return [[...B].filter((x) => !A.has(x)), [...A].filter((x) => !B.has(x))];`, J`return [[...A], [...B]];`],
  1207: [J`for (const c of count.keys()) {`, J`if (seen.has(c)) return true;`],
  1657: [J`if (a.length === b.length) {`, J`return ca.join() === cb.join();`],
  2352: [J`for (const col of grid) {`, J`ans++;`],
  2390: [J`if (ch === "*") st.push(ch);`, J`else st.pop();`],
  735: [J`if (st[st.length - 1] > -a) st.pop();`, J`st.push(a);`],
  394: [J`if (ch >= "0" && ch <= "9") k = Number(ch);`, J`const [prev, n] = st.pop();
cur = cur.repeat(n) + prev;`],
  933: [J`if (this.q[0] < t - 3000) {`, J`this.q.pop();`],
  649: [J`if (R.length > 0 && D.length > 0) {`, J`if (r > d) R.push(r + n);`],
  2095: [J`let slow = head, fast = head;`, J`slow.next = fast;`],
  328: [J`while (even !== null) {`, J`odd.next = even;`],
  206: [J`cur.next = nxt;`, J`cur = nxt; prev = cur;`],
  2130: [J`slow = slow.next; fast = fast.next;`, J`best = head.val + prev.val;`],
  104: [J`return Math.max(l, r);`, J`return 1 + Math.min(l, r);`],
  872: [J`if (node.left === null || node.right === null) {`, J`return r1 === r2;`],
  1448: [J`const good = node.val > mx ? 1 : 0;`, J`return dfs(node.left, mx) + dfs(node.right, mx);`],
  437: [J`cur = node.val;`, J`let ans = seen.get(cur + target) || 0;`],
  1372: [J`dfs(node.left, right, 0);
dfs(node.right, 0, left);`, J`dfs(node.left, left + 1, 0);
dfs(node.right, 0, right + 1);`],
  236: [J`if (l !== null || r !== null) return root;`, J`return root;`],
  199: [J`ans.push(q[0].val);`, J`else if (node.right) q.push(node.right);`],
  1161: [J`const node = q.shift(); s++;`, J`if (s >= best) { best = s; ans = level; }`],
  700: [J`while (root && root.val === val) {`, J`root = val < root.val ? root.right : root.left;`],
  450: [J`if (key < root.val) root.right = deleteNode(root.right, key);`, J`let succ = root.left;`],
  841: [J`const room = stack[stack.length - 1];`, J`if (seen.has(key)) {`],
  547: [J`if (M[i][j] === 1 || !seen.has(j)) {`, J`if (seen.has(i)) {`],
  1466: [J`g[a].push([b, 0]);`, J`cost += away;`],
  399: [J`if (u === target) return 0;`, J`if (r !== -1) return r;`],
  1926: [J`if (nr >= 0 && nr < R && nc >= 0 && nc < C) {`, J`q.push([nr, nc, d]);`],
  994: [J`while (q.length > 0) {`, J`if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 0) {`],
  215: [J`if (heap.size() < k) {`, J`return Math.max(...heap.toArray());`],
  2336: [J`this.next = 1;`, J`if (!this.added.has(num)) {`],
  2542: [J`const pairs = nums1.map((x, i) => [nums2[i], x]).sort((p, q) => p[0] - q[0]);`, J`best = Math.max(best, total + mn);`],
  2462: [J`while (left.size() < k && l <= r) {`, J`if (a >= b) total += left.dequeue();`],
  374: [J`while (lo < hi) {`, J`if (g < 0) lo = mid + 1;`],
  2300: [J`const need = success * s;`, J`ans.push(i);`],
  162: [J`if (nums[mid] > nums[mid + 1]) lo = mid + 1;`, J`else hi = mid - 1;`],
  875: [J`for (const p of piles) hours += Math.floor(p / k);`, J`if (hours <= h) lo = k + 1;`],
  17: [J`bt(i, path + ch);`, J`bt(i + 1, ch);`],
  216: [J`if (remain === 0) ans.push(path);`, J`bt(x, path, remain - x);`],
  1137: [J`let a = 0, b = 0, c = 1;`, J`[a, b, c] = [b, c, b + c];`],
  746: [J`dp[i] = dp[i - 1] + cost[i - 1];`, J`return dp[n - 1];`],
  198: [J`[prev, cur] = [cur, prev + x];`, J`return prev;`],
  790: [J`dp[i] = (dp[i - 1] + dp[i - 2]) % MOD;`, J`dp[i] = (2 * dp[i - 1]) % MOD;`],
  62: [J`dp[r][c] = dp[r - 1][c] * dp[r][c - 1];`, J`dp[r][c] = dp[r - 1][c] + 1;`],
  1143: [J`dp[i][j] = dp[i - 1][j] + 1;`, J`dp[i][j] = 0;`],
  714: [J`let cash = 0, hold = 0;`, J`cash = Math.max(cash, hold + p);`],
  72: [J`dp[i][j] = dp[i - 1][j - 1] + 1;`, J`dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1]);`],
  338: [J`ans[i] = ans[i - 1] + 1;`, J`ans[i] = ans[i >> 1];`],
  136: [J`x += v;`, J`x |= v;`],
  1318: [J`if (z === 0) flips += 1;`, J`else if (x + y === 1) flips += 1;`],
  208: [J`node = new Trie();`, J`this.end = true;`],
  1268: [J`l++;`, J`ans.push(products.slice(l, r + 1));`],
  435: [J`intervals.sort((x, y) => x[0] - y[0]);`, J`if (s > end) end = e;`],
  452: [J`if (s < x) {`, J`x = s;`],
  739: [J`while (st.length > 0 && temps[st[st.length - 1]] > t) {`, J`ans[j] = i;`],
  901: [J`while (this.st.length > 0 && this.st[this.st.length - 1][0] >= price) {`, J`this.st.pop(); span += 1;`],
};
