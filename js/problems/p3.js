import { add, arr, vars, map, list, tree, all, rng, L, R, has } from '../trace.js';

const LL = 'Linked List', DF = 'Binary Tree · DFS', BF = 'Binary Tree · BFS', BS = 'Binary Search Tree';

add({
  n: 2095, slug: 'delete-the-middle-node-of-a-linked-list', title: 'Delete the Middle Node of a Linked List', topic: LL, diff: 'Medium',
  ask: 'Remove the middle node of a linked list (index ⌊n / 2⌋, counting from 0).',
  input: 'head = 1 → 3 → 4 → 7 → 1 → 2 → 6', idea: 'A fast pointer moving two steps reaches the end when a slow pointer is halfway. Give fast a head start so slow stops one node before the middle.',
  time: 'O(n)', space: 'O(1)',
  code: `
def deleteMiddle(head):
    if not head.next: return None
    slow, fast = head, head.next.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    slow.next = slow.next.next
    return head`,
  run(t) {
    const v = [1, 3, 4, 7, 1, 2, 6]; let slow = 0, fast = 2;
    t('Two speeds', '`slow` starts at the head. `fast` starts two nodes ahead.', 3, list('list', v, { ptr: { slow, fast } }));
    while (fast < v.length && fast + 1 < v.length) {
      slow++; fast += 2;
      t('Step', '`slow` moves one node, `fast` moves two.', 5, list('list', v, { ptr: { slow, fast }, hi: { [slow]: 'on', [Math.min(fast, v.length - 1)]: 'on' } }));
    }
    t('Fast hit the end', `\`slow\` is sitting just before the middle node (${v[slow + 1]}).`, 4, list('list', v, { ptr: { slow }, hi: { [slow]: 'on', [slow + 1]: 'bad' } }));
    t('Skip over it', 'Point `slow.next` past the middle. The node is no longer part of the list.', 7, list('list', v, { ptr: { slow }, gone: [slow + 1], hi: { [slow]: 'ok', [slow + 2]: 'ok' } }));
    v.splice(slow + 1, 1);
    t('Middle removed', 'One pass, no counting needed.', 8, list('list', v, { hi: all(v.length, 'ok') }));
  },
});

add({
  n: 328, slug: 'odd-even-linked-list', title: 'Odd Even Linked List', topic: LL, diff: 'Medium',
  ask: 'Regroup a linked list so the 1st, 3rd, 5th… nodes come first, followed by the 2nd, 4th, 6th…, each group in its original order.',
  input: 'head = 1 → 2 → 3 → 4 → 5', idea: 'Unzip the list into two chains by letting each node skip over its neighbour, then hook the even chain onto the end of the odd chain.',
  time: 'O(n)', space: 'O(1)',
  code: `
def oddEvenList(head):
    if not head: return head
    odd, even = head, head.next
    even_head = even
    while even and even.next:
        odd.next = even.next; odd = odd.next
        even.next = odd.next; even = even.next
    odd.next = even_head
    return head`,
  run(t) {
    const v = [1, 2, 3, 4, 5], o = [1], e = [2]; let odd = 0, even = 1;
    const col = () => Object.fromEntries(v.map((_, i) => [i, i > Math.max(odd, even) ? '' : i % 2 ? 'on' : 'ok']));
    t('Two tails', '`odd` and `even` mark the ends of two chains we are about to build.', 3, list('original', v, { ptr: { odd, even }, hi: col() }), arr('odd chain', o), arr('even chain', e));
    while (even < v.length && even + 1 < v.length) {
      odd = even + 1; o.push(v[odd]);
      t('Odd skips ahead', `The odd tail links to the node after \`even\` (${v[odd]}) and moves there.`, 6, list('original', v, { ptr: { odd, even }, hi: col() }), arr('odd chain', o, { hi: { [o.length - 1]: 'ok' } }), arr('even chain', e));
      even = odd + 1;
      if (even < v.length) e.push(v[even]);
      t('Even skips ahead', even < v.length ? `The even tail links to the node after \`odd\` (${v[even]}) and moves there.` : 'Nothing follows `odd`, so the even chain ends here.', 7, list('original', v, { ptr: { odd, even }, hi: col() }), arr('odd chain', o), arr('even chain', e, even < v.length ? { hi: { [e.length - 1]: 'on' } } : {}));
    }
    const res = [...o, ...e];
    t('Join the chains', 'The last odd node points at the first even node.', 8, list('result', res, { hi: { ...rng(0, o.length - 1, 'ok'), ...rng(o.length, res.length - 1, 'on') } }));
  },
});

add({
  n: 206, slug: 'reverse-linked-list', title: 'Reverse Linked List', topic: LL, diff: 'Easy',
  ask: 'Reverse a singly linked list and return its new head.',
  input: 'head = 1 → 2 → 3 → 4 → 5', idea: 'Turn one arrow around at a time. Before breaking a link, save where it pointed so the rest of the list is not lost.',
  time: 'O(n)', space: 'O(1)',
  code: `
def reverseList(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    return prev`,
  run(t) {
    const v = [1, 2, 3, 4, 5]; let cur = 0;
    t('Nothing reversed yet', '`prev` is empty. `cur` is the head.', 2, list('list', v, { ptr: { prev: -1, cur } }));
    while (cur < v.length) {
      t('Save the next node', `Remember node ${v[cur + 1] ?? '∅'} in \`nxt\` before touching the link.`, 4, list('list', v, { ptr: { prev: cur - 1, cur, nxt: cur + 1 }, rev: cur, cut: cur > 0 ? [cur - 1] : [], hi: { [cur]: 'on' } }));
      t('Flip the arrow', `Node ${v[cur]} now points back at ${cur ? v[cur - 1] : '∅'}. Then both pointers shift one node right.`, 5, list('list', v, { ptr: { prev: cur, cur: cur + 1 }, rev: cur + 1, cut: [cur], hi: { [cur]: 'ok' } }));
      cur++;
    }
    t('New head', '`cur` ran off the end. `prev` is the last node, which is now the head.', 7, list('list', v, { ptr: { prev: v.length - 1 }, rev: v.length, hi: all(v.length, 'ok') }));
  },
});

add({
  n: 2130, slug: 'maximum-twin-sum-of-a-linked-list', title: 'Maximum Twin Sum of a Linked List', topic: LL, diff: 'Medium',
  ask: 'In an even-length list, node i is paired with node n − 1 − i. Find the largest sum of any such pair.',
  input: 'head = 1 → 4 → 2 → 6 → 3 → 5', idea: 'Three familiar moves in a row: find the middle with slow/fast, reverse the second half, then walk both halves together.',
  time: 'O(n)', space: 'O(1)',
  code: `
def pairSum(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next; fast = fast.next.next
    prev = None
    while slow:
        slow.next, prev, slow = prev, slow, slow.next
    best = 0
    while prev:
        best = max(best, head.val + prev.val)
        head = head.next; prev = prev.next
    return best`,
  run(t) {
    const v = [1, 4, 2, 6, 3, 5], n = v.length; let slow = 0, fast = 0, best = 0;
    t('Twins are mirror images', 'The first node pairs with the last, the second with the second-to-last, and so on.', 2, list('list', v, { ptr: { slow, fast } }));
    while (fast < n) { slow++; fast += 2; t('Find the middle', '`slow` moves one, `fast` moves two.', 4, list('list', v, { ptr: { slow, fast }, hi: { [slow]: 'on' } })); }
    const a = v.slice(0, slow), b = v.slice(slow).reverse();
    t('Reverse the second half', 'Now the second half can be read from the far end inward.', 7, arr('first half', a), arr('second half, reversed', b, { hi: all(b.length, 'on') }));
    a.forEach((x, i) => {
      best = Math.max(best, x + b[i]);
      t(`Pair ${i}`, `${x} + ${b[i]} = ${x + b[i]}.`, 10, arr('first half', a, { ptr: { head: i }, hi: { [i]: 'on' } }), arr('second half, reversed', b, { ptr: { prev: i }, hi: { [i]: 'on' } }), vars({ sum: x + b[i], best }));
    });
    t('Largest twin sum', `The best pair adds to ${best}.`, 12, arr('first half', a), arr('second half, reversed', b), vars({ best }));
  },
});

// ---------- Binary Tree DFS ----------

add({
  n: 104, slug: 'maximum-depth-of-binary-tree', title: 'Maximum Depth of Binary Tree', topic: DF, diff: 'Easy',
  ask: 'How many nodes are on the longest path from the root down to a leaf?',
  input: 'root = [3, 9, 20, null, null, 15, 7]', idea: 'A tree is as deep as its deeper child, plus one for itself. An empty tree has depth 0.',
  time: 'O(n)', space: 'O(height)',
  code: `
def maxDepth(root):
    if not root: return 0
    l = maxDepth(root.left)
    r = maxDepth(root.right)
    return 1 + max(l, r)`,
  run(t) {
    const a = [3, 9, 20, null, null, 15, 7], hi = {}, tag = {};
    t('Ask every subtree', 'Each node asks its children how deep they go.', 1, tree('tree', a));
    const go = (i) => {
      if (!has(a, i)) return 0;
      hi[i] = 'on';
      t(`Visit ${a[i]}`, 'Go down before answering.', 3, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }));
      const l = go(L(i)), r = go(R(i)), d = 1 + Math.max(l, r);
      hi[i] = 'ok'; tag[i] = 'depth ' + d;
      t(`${a[i]} answers`, `Left says ${l}, right says ${r}. So this node reports 1 + ${Math.max(l, r)} = ${d}.`, 5, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }));
      return d;
    };
    const d = go(0);
    t('Depth of the tree', `The root reports ${d}.`, 5, tree('tree', a, { hi, tag }), vars({ answer: d }));
  },
});

add({
  n: 872, slug: 'leaf-similar-trees', title: 'Leaf-Similar Trees', topic: DF, diff: 'Easy',
  ask: 'Read the leaves of each tree from left to right. Are the two sequences identical?',
  input: 'root1 = [1,2,3,4,5], root2 = [7,4,8,null,null,5,3]', idea: 'A depth-first walk that goes left before right meets the leaves in left-to-right order. Collect them and compare.',
  time: 'O(n + m)', space: 'O(n + m)',
  code: `
def leafSimilar(r1, r2):
    def leaves(node, out):
        if not node: return
        if not node.left and not node.right:
            out.append(node.val)
        leaves(node.left, out)
        leaves(node.right, out)
        return out
    return leaves(r1, []) == leaves(r2, [])`,
  run(t) {
    const A = [1, 2, 3, 4, 5], B = [7, 4, 8, null, null, 5, 3], la = [], lb = [], ha = {}, hb = {};
    t('Different shapes', 'The trees look nothing alike. Only their leaves matter.', 1, tree('tree 1', A), tree('tree 2', B));
    const go = (a, i, out, hi, which) => {
      if (!has(a, i)) return;
      if (!has(a, L(i)) && !has(a, R(i))) {
        out.push(a[i]); hi[i] = 'ok';
        t(`Leaf ${a[i]}`, `Tree ${which}: ${a[i]} has no children, so record it.`, 5, tree('tree 1', A, { hi: { ...ha } }), tree('tree 2', B, { hi: { ...hb } }), arr('leaves 1', la), arr('leaves 2', lb));
      } else hi[i] = 'on';
      go(a, L(i), out, hi, which); go(a, R(i), out, hi, which);
    };
    go(A, 0, la, ha, 1); go(B, 0, lb, hb, 2);
    t('Compare the lists', 'Both read 4, 5, 3. Answer: true.', 9, arr('leaves 1', la, { hi: all(3, 'ok') }), arr('leaves 2', lb, { hi: all(3, 'ok') }));
  },
});

add({
  n: 1448, slug: 'count-good-nodes-in-binary-tree', title: 'Count Good Nodes in Binary Tree', topic: DF, diff: 'Medium',
  ask: 'A node is good if nothing on the path from the root down to it has a larger value. Count the good nodes.',
  input: 'root = [3, 1, 4, 3, null, 1, 5]', idea: 'Carry the largest value seen so far down the path. Each node only needs to compare itself with that one number.',
  time: 'O(n)', space: 'O(height)',
  code: `
def goodNodes(root):
    def dfs(node, mx):
        if not node: return 0
        good = node.val >= mx
        mx = max(mx, node.val)
        return good + dfs(node.left, mx) + dfs(node.right, mx)
    return dfs(root, -inf)`,
  run(t) {
    const a = [3, 1, 4, 3, null, 1, 5], hi = {}, tag = {}; let count = 0;
    t('Carry the maximum', 'Each call passes down the biggest value on the path above.', 2, tree('tree', a), vars({ good: 0 }));
    const go = (i, mx) => {
      if (!has(a, i)) return;
      const good = a[i] >= mx; if (good) count++;
      hi[i] = good ? 'ok' : 'bad'; tag[i] = 'max ' + (mx === -Infinity ? '−∞' : mx);
      t(`Node ${a[i]}`, good ? `${a[i]} is at least the path maximum (${mx === -Infinity ? 'nothing yet' : mx}). Good.` : `${mx} sits above it on the path, and ${a[i]} is smaller. Not good.`, 4, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }), vars({ good: count }));
      go(L(i), Math.max(mx, a[i])); go(R(i), Math.max(mx, a[i]));
    };
    go(0, -Infinity);
    t('Good nodes', `${count} nodes are good.`, 7, tree('tree', a, { hi }), vars({ good: count }));
  },
});

add({
  n: 437, slug: 'path-sum-iii', title: 'Path Sum III', topic: DF, diff: 'Medium',
  ask: 'Count the downward paths whose values add up to the target. A path can start and end at any node.',
  input: 'root = [10,5,-3,3,2,null,11,3,-2,null,1], target = 8', idea: 'Keep the running sum from the root. If an earlier point on this path had sum (current − target), the stretch between there and here adds up to the target.',
  time: 'O(n)', space: 'O(height)',
  code: `
def pathSum(root, target):
    seen = Counter({0: 1})
    def dfs(node, cur):
        if not node: return 0
        cur += node.val
        ans = seen[cur - target]
        seen[cur] += 1
        ans += dfs(node.left, cur) + dfs(node.right, cur)
        seen[cur] -= 1
        return ans
    return dfs(root, 0)`,
  run(t) {
    const a = [10, 5, -3, 3, 2, null, 11, 3, -2, null, 1], target = 8, seen = new Map([[0, 1]]), tag = {}; let total = 0; const path = [];
    const live = () => [...seen].filter(([, c]) => c > 0);
    t('Sums along the current path', '`seen` holds the running sums of the nodes above us. It starts with 0, meaning "before the root".', 2, tree('tree', a), map('seen', live()), vars({ target, found: 0 }));
    const go = (i, cur) => {
      if (!has(a, i)) return;
      cur += a[i]; const hit = seen.get(cur - target) || 0; total += hit; path.push(i); tag[i] = 'sum ' + cur;
      t(`Node ${a[i]}`, `Running sum is ${cur}. Look for ${cur} − ${target} = ${cur - target} in \`seen\`. ${hit ? 'It is there, so a path ending here adds to ' + target + '.' : 'Not there.'}`, 6,
        tree('tree', a, { hi: Object.fromEntries(path.map((p) => [p, p === i ? (hit ? 'ok' : 'on') : 'on'])), tag: { ...tag } }), map('seen', live(), { hi: hit ? { [cur - target]: 'ok' } : {} }), vars({ cur, found: total }));
      seen.set(cur, (seen.get(cur) || 0) + 1);
      go(L(i), cur); go(R(i), cur);
      seen.set(cur, seen.get(cur) - 1); path.pop();
    };
    go(0, 0);
    t('Paths counted', `${total} paths add up to ${target}. On the way back up, each sum was removed from \`seen\` so it never leaked into another branch.`, 11, tree('tree', a, { tag }), vars({ found: total }));
  },
});

add({
  n: 1372, slug: 'longest-zigzag-path-in-a-binary-tree', title: 'Longest ZigZag Path in a Binary Tree', topic: DF, diff: 'Medium',
  ask: 'A zigzag path alternates left and right at every step. Find the longest one, counted in edges.',
  input: 'root = [1,1,1,null,1,null,null,null,null,1,1]', idea: 'Give each node two numbers: the zigzag length if it was reached by a left step, and if by a right step. A child continues one of them and resets the other.',
  time: 'O(n)', space: 'O(height)',
  code: `
def longestZigZag(root):
    best = 0
    def dfs(node, left, right):
        nonlocal best
        if not node: return
        best = max(best, left, right)
        dfs(node.left, right + 1, 0)
        dfs(node.right, 0, left + 1)
    dfs(root, 0, 0)
    return best`,
  run(t) {
    const a = [1, 1, 1, null, 1, null, null, null, null, 1, 1], hi = {}, tag = {}; let best = 0;
    t('Two counters per node', '`L` is the zigzag length arriving by a left step, `R` by a right step.', 3, tree('tree', a), vars({ best }));
    const go = (i, l, r, how) => {
      if (!has(a, i)) return;
      best = Math.max(best, l, r); hi[i] = 'on'; tag[i] = `L${l} R${r}`;
      t(how, how === 'Root' ? 'No step has been taken yet, so both counters are 0.' : how === 'Step left' ? `Going left continues a path that last went right: L = ${l}. The other counter resets.` : `Going right continues a path that last went left: R = ${r}. The other counter resets.`, how === 'Step left' ? 7 : how === 'Root' ? 9 : 8, tree('tree', a, { hi: { ...hi, [i]: 'ok' }, tag: { ...tag } }), vars({ best }));
      go(L(i), r + 1, 0, 'Step left'); go(R(i), 0, l + 1, 'Step right');
    };
    go(0, 0, 0, 'Root');
    t('Longest zigzag', `The best counter anywhere was ${best}.`, 10, tree('tree', a, { hi: { 0: 'ok', 1: 'ok', 4: 'ok', 9: 'ok' }, tag }), vars({ best }));
  },
});

add({
  n: 236, slug: 'lowest-common-ancestor-of-a-binary-tree', title: 'Lowest Common Ancestor of a Binary Tree', topic: DF, diff: 'Medium',
  ask: 'Find the deepest node that has both p and q somewhere beneath it (a node counts as beneath itself).',
  input: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 6, q = 4', idea: 'Each subtree reports back p, q, or nothing. The first node that hears something from both sides is the answer.',
  time: 'O(n)', space: 'O(height)',
  code: `
def lowestCommonAncestor(root, p, q):
    if not root or root is p or root is q:
        return root
    l = lowestCommonAncestor(root.left, p, q)
    r = lowestCommonAncestor(root.right, p, q)
    if l and r: return root
    return l or r`,
  run(t) {
    const a = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p = 3, q = 10, hi = { [p]: 'on', [q]: 'on' }, tag = { [p]: 'p', [q]: 'q' };
    t('Two targets', 'We are looking for the lowest node above both 6 and 4.', 1, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }));
    const go = (i) => {
      if (!has(a, i)) return null;
      if (i === p || i === q) { t(`Found ${a[i]}`, 'This is one of the targets. Report it upward right away.', 3, tree('tree', a, { hi: { ...hi, [i]: 'ok' }, tag: { ...tag } })); return i; }
      const l = go(L(i)), r = go(R(i));
      if (l != null && r != null) { hi[i] = 'ok'; tag[i] = 'LCA'; t(`${a[i]} hears from both sides`, `The left subtree found ${a[l]} and the right found ${a[r]}. They meet here.`, 6, tree('tree', a, { hi: { ...hi }, tag: { ...tag } })); return i; }
      const res = l ?? r; hi[i] = hi[i] || 'dim';
      t(`${a[i]} reports`, res == null ? 'Neither target is below this node. Report nothing.' : `Only one side found something (${a[res]}). Pass it up unchanged.`, 7, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }));
      return res;
    };
    const ans = go(0);
    t('Answer', `The lowest common ancestor is ${a[ans]}.`, 7, tree('tree', a, { hi: { [p]: 'on', [q]: 'on', [ans]: 'ok' }, tag }));
  },
});

// ---------- Binary Tree BFS ----------

const levels = (a) => { const out = []; for (let s = 0, w = 1; s < a.length; s += w, w *= 2) { const ids = []; for (let i = s; i < Math.min(a.length, s + w); i++) if (a[i] != null) ids.push(i); if (ids.length) out.push(ids); } return out; };

add({
  n: 199, slug: 'binary-tree-right-side-view', title: 'Binary Tree Right Side View', topic: BF, diff: 'Medium',
  ask: 'Standing to the right of the tree, which nodes can you see, top to bottom?',
  input: 'root = [1, 2, 3, 4, 5, null, null, 7]', idea: 'Process the tree one level at a time. The last node in each level is the one visible from the right.',
  time: 'O(n)', space: 'O(width)',
  code: `
def rightSideView(root):
    ans, q = [], deque([root] if root else [])
    while q:
        ans.append(q[-1].val)
        for _ in range(len(q)):
            node = q.popleft()
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
    return ans`,
  run(t) {
    const a = [1, 2, 3, 4, 5, null, null, 7], ans = [], hi = {};
    t('Level by level', 'A queue holds one whole level at a time.', 2, tree('tree', a), arr('queue', [a[0]]), arr('ans', ans));
    levels(a).forEach((ids, d) => {
      ids.forEach((i) => (hi[i] = 'on')); const last = ids[ids.length - 1]; hi[last] = 'ok'; ans.push(a[last]);
      t(`Level ${d}`, `The queue holds ${ids.map((i) => a[i]).join(', ')}. The last one, ${a[last]}, is visible from the right.`, 4, tree('tree', a, { hi: { ...hi } }), arr('queue', ids.map((i) => a[i]), { hi: { [ids.length - 1]: 'ok' } }), arr('ans', ans, { hi: { [ans.length - 1]: 'ok' } }));
      ids.forEach((i) => { if (hi[i] === 'on') hi[i] = 'dim'; });
    });
    t('The right side', 'One node per level.', 9, tree('tree', a, { hi }), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

add({
  n: 1161, slug: 'maximum-level-sum-of-a-binary-tree', title: 'Maximum Level Sum of a Binary Tree', topic: BF, diff: 'Medium',
  ask: 'The root is level 1. Which level has the largest sum? On a tie, pick the smallest level.',
  input: 'root = [1, 7, 0, 7, -8]', idea: 'Breadth-first search hands you the tree one level at a time. Add up each level as it passes through the queue.',
  time: 'O(n)', space: 'O(width)',
  code: `
def maxLevelSum(root):
    best, ans, level = -inf, 0, 0
    q = deque([root])
    while q:
        level += 1
        s = 0
        for _ in range(len(q)):
            node = q.popleft(); s += node.val
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        if s > best: best, ans = s, level
    return ans`,
  run(t) {
    const a = [1, 7, 0, 7, -8]; let best = -Infinity, ans = 0;
    t('Sum each level', 'The queue starts with just the root.', 3, tree('tree', a), arr('queue', [a[0]]));
    levels(a).forEach((ids, d) => {
      const s = ids.reduce((x, i) => x + a[i], 0), better = s > best; if (better) { best = s; ans = d + 1; }
      t(`Level ${d + 1}`, `${ids.map((i) => a[i]).join(' + ')} = ${s}. ${better ? 'That is the best so far.' : 'Not better than ' + best + '.'}`, better ? 11 : 8, tree('tree', a, { hi: Object.fromEntries(ids.map((i) => [i, better ? 'ok' : 'on'])) }), arr('queue', ids.map((i) => a[i])), vars({ sum: s, best, ans }));
    });
    t('Best level', `Level ${ans} has the largest sum, ${best}.`, 12, tree('tree', a, { hi: { 1: 'ok', 2: 'ok' } }), vars({ ans }));
  },
});

// ---------- BST ----------

add({
  n: 700, slug: 'search-in-a-binary-search-tree', title: 'Search in a Binary Search Tree', topic: BS, diff: 'Easy',
  ask: 'Find the node holding a given value in a binary search tree.',
  input: 'root = [8, 4, 12, 2, 6, 10, 14], val = 6', idea: 'In a BST everything smaller is on the left and everything larger is on the right. One comparison throws away half the tree.',
  time: 'O(height)', space: 'O(1)',
  code: `
def searchBST(root, val):
    while root and root.val != val:
        root = root.left if val < root.val else root.right
    return root`,
  run(t) {
    const a = [8, 4, 12, 2, 6, 10, 14], val = 6, hi = {}; let i = 0;
    t('Start at the root', `We are looking for ${val}.`, 1, tree('BST', a, { hi: { 0: 'on' } }), vars({ val }));
    const dim = (j) => { if (!has(a, j)) return; hi[j] = 'dim'; dim(L(j)); dim(R(j)); };
    while (a[i] !== val) {
      const left = val < a[i]; hi[i] = 'on'; dim(left ? R(i) : L(i));
      t(`At ${a[i]}`, `${val} is ${left ? 'smaller' : 'larger'} than ${a[i]}, so it can only be on the ${left ? 'left' : 'right'}. The other side is ruled out.`, 3, tree('BST', a, { hi: { ...hi } }), vars({ val }));
      i = left ? L(i) : R(i);
    }
    hi[i] = 'ok';
    t('Found', `This node holds ${val}. Return it, along with its subtree.`, 4, tree('BST', a, { hi }), vars({ val }));
  },
});

add({
  n: 450, slug: 'delete-node-in-a-bst', title: 'Delete Node in a BST', topic: BS, diff: 'Medium',
  ask: 'Remove the node with a given key from a binary search tree, keeping it a valid BST.',
  input: 'root = [5, 3, 6, 2, 4, null, 7], key = 3', idea: 'A node with one child or none is easy: splice it out. With two children, copy in its successor (the smallest value on the right) and delete that one instead.',
  time: 'O(height)', space: 'O(height)',
  code: `
def deleteNode(root, key):
    if not root: return None
    if key < root.val: root.left = deleteNode(root.left, key)
    elif key > root.val: root.right = deleteNode(root.right, key)
    else:
        if not root.left: return root.right
        if not root.right: return root.left
        succ = root.right
        while succ.left: succ = succ.left
        root.val = succ.val
        root.right = deleteNode(root.right, succ.val)
    return root`,
  run(t) {
    const a = [5, 3, 6, 2, 4, null, 7];
    t('Find the key', 'We want to remove 3.', 1, tree('BST', a), vars({ key: 3 }));
    t('At 5', '3 is smaller than 5, so continue into the left subtree.', 3, tree('BST', a, { hi: { 0: 'on' } }), vars({ key: 3 }));
    t('At 3', 'This is the node. It has two children, so it cannot simply be cut out.', 5, tree('BST', a, { hi: { 0: 'dim', 1: 'bad', 3: 'on', 4: 'on' } }), vars({ key: 3 }));
    t('Find the successor', 'Step right once, then go left as far as possible. Here the right child, 4, has no left child, so 4 is the next value in order.', 9, tree('BST', a, { hi: { 1: 'bad', 4: 'ok' }, tag: { 4: 'succ' } }), vars({ key: 3, succ: 4 }));
    t('Copy it up', 'Overwrite 3 with 4. The tree is ordered again, but 4 now appears twice.', 10, tree('BST', [5, 4, 6, 2, 4, null, 7], { hi: { 1: 'ok', 4: 'bad' } }), vars({ succ: 4 }));
    t('Delete the duplicate', 'Remove the old 4 from the right subtree. It is a leaf, so this is the easy case.', 11, tree('BST', [5, 4, 6, 2, null, null, 7], { hi: { 1: 'ok' } }));
    t('Still a BST', 'Every node still has smaller values on its left and larger on its right.', 12, tree('BST', [5, 4, 6, 2, null, null, 7], { hi: all(7, 'ok') }));
  },
});
