// Java version of every solution, keyed by problem number.
// A trailing "//@n" tag links a Java line to line n of the Python version, so the
// same step can highlight the matching line in either language. Tags are stripped before display.
const J = String.raw;

export const JAVA = {
  1768: J`
public String mergeAlternately(String a, String b) { //@1
    StringBuilder out = new StringBuilder(); //@2
    int i = 0; //@3
    while (i < a.length() || i < b.length()) { //@4
        if (i < a.length()) out.append(a.charAt(i)); //@5
        if (i < b.length()) out.append(b.charAt(i)); //@6
        i++; //@7
    }
    return out.toString(); //@8
}`,
  1071: J`
public String gcdOfStrings(String s, String t) { //@1
    if (!(s + t).equals(t + s)) { //@2
        return ""; //@3
    }
    int g = gcd(s.length(), t.length()); //@4
    return s.substring(0, g); //@5
}

private int gcd(int a, int b) { //@4
    return b == 0 ? a : gcd(b, a % b); //@4
}`,
  1431: J`
public List<Boolean> kidsWithCandies(int[] candies, int extra) { //@1
    int best = 0;
    for (int c : candies) best = Math.max(best, c); //@2
    List<Boolean> ans = new ArrayList<>();
    for (int c : candies) ans.add(c + extra >= best); //@3
    return ans;
}`,
  605: J`
public boolean canPlaceFlowers(int[] bed, int n) { //@1
    for (int i = 0; i < bed.length; i++) { //@2
        boolean left = i == 0 || bed[i - 1] == 0; //@3
        boolean right = i == bed.length - 1 || bed[i + 1] == 0; //@4
        if (bed[i] == 0 && left && right) { //@5
            bed[i] = 1; //@6
            n--; //@7
        }
    }
    return n <= 0; //@8
}`,
  345: J`
public String reverseVowels(String str) { //@1
    char[] s = str.toCharArray(); String V = "aeiouAEIOU"; //@2
    int l = 0, r = s.length - 1; //@3
    while (l < r) { //@4
        if (V.indexOf(s[l]) < 0) l++; //@5
        else if (V.indexOf(s[r]) < 0) r--; //@6
        else { //@7
            char tmp = s[l]; s[l] = s[r]; s[r] = tmp; //@8
            l++; r--; //@9
        }
    }
    return new String(s); //@10
}`,
  151: J`
public String reverseWords(String s) { //@1
    String[] words = s.trim().split("\\s+"); //@2
    Collections.reverse(Arrays.asList(words)); //@3
    return String.join(" ", words); //@4
}`,
  238: J`
public int[] productExceptSelf(int[] nums) { //@1
    int n = nums.length; int[] ans = new int[n]; //@2
    int pre = 1; //@3
    for (int i = 0; i < n; i++) { //@4
        ans[i] = pre; //@5
        pre *= nums[i]; //@6
    }
    int suf = 1; //@7
    for (int i = n - 1; i >= 0; i--) { //@8
        ans[i] *= suf; //@9
        suf *= nums[i]; //@10
    }
    return ans; //@11
}`,
  334: J`
public boolean increasingTriplet(int[] nums) { //@1
    int first = Integer.MAX_VALUE, second = Integer.MAX_VALUE; //@2
    for (int x : nums) { //@3
        if (x <= first) first = x; //@4
        else if (x <= second) second = x; //@5
        else return true; //@6
    }
    return false; //@7
}`,
  443: J`
public int compress(char[] chars) { //@1
    int w = 0, i = 0; //@2
    while (i < chars.length) { //@3
        int j = i; //@4
        while (j < chars.length && chars[j] == chars[i]) { //@5
            j++; //@6
        }
        chars[w++] = chars[i]; //@7
        if (j - i > 1) { //@8
            for (char d : String.valueOf(j - i).toCharArray()) { //@9
                chars[w++] = d; //@10
            }
        }
        i = j; //@11
    }
    return w; //@12
}`,
  283: J`
public void moveZeroes(int[] nums) { //@1
    int w = 0; //@2
    for (int r = 0; r < nums.length; r++) { //@3
        if (nums[r] != 0) { //@4
            int tmp = nums[w]; nums[w] = nums[r]; nums[r] = tmp; //@5
            w++; //@6
        }
    }
}`,
  392: J`
public boolean isSubsequence(String s, String t) { //@1
    int i = 0; //@2
    for (char ch : t.toCharArray()) { //@3
        if (i < s.length() && s.charAt(i) == ch) { //@4
            i++; //@5
        }
    }
    return i == s.length(); //@6
}`,
  11: J`
public int maxArea(int[] h) { //@1
    int l = 0, r = h.length - 1; //@2
    int best = 0; //@3
    while (l < r) { //@4
        best = Math.max(best, (r - l) * Math.min(h[l], h[r])); //@5
        if (h[l] < h[r]) l++; //@6
        else r--; //@7
    }
    return best; //@8
}`,
  1679: J`
public int maxOperations(int[] nums, int k) { //@1
    Arrays.sort(nums); //@2
    int l = 0, r = nums.length - 1; //@3
    int ops = 0; //@4
    while (l < r) { //@5
        int s = nums[l] + nums[r]; //@6
        if (s == k) { //@7
            ops++; l++; r--; //@8
        } else if (s < k) l++; //@9
        else r--; //@10
    }
    return ops; //@11
}`,
  643: J`
public double findMaxAverage(int[] nums, int k) { //@1
    int cur = 0;
    for (int i = 0; i < k; i++) cur += nums[i]; //@2
    int best = cur; //@3
    for (int r = k; r < nums.length; r++) { //@4
        cur += nums[r] - nums[r - k]; //@5
        best = Math.max(best, cur); //@6
    }
    return (double) best / k; //@7
}`,
  1456: J`
public int maxVowels(String s, int k) { //@1
    String V = "aeiou"; //@2
    int cur = 0;
    for (int i = 0; i < k; i++) if (V.indexOf(s.charAt(i)) >= 0) cur++; //@3
    int best = cur; //@4
    for (int r = k; r < s.length(); r++) { //@5
        if (V.indexOf(s.charAt(r)) >= 0) cur++; //@6
        if (V.indexOf(s.charAt(r - k)) >= 0) cur--; //@6
        best = Math.max(best, cur); //@7
    }
    return best; //@8
}`,
  1004: J`
public int longestOnes(int[] nums, int k) { //@1
    int l = 0, zeros = 0, best = 0; //@2
    for (int r = 0; r < nums.length; r++) { //@3
        if (nums[r] == 0) zeros++; //@4
        while (zeros > k) { //@5
            if (nums[l] == 0) zeros--; //@6
            l++; //@7
        }
        best = Math.max(best, r - l + 1); //@8
    }
    return best; //@9
}`,
  1493: J`
public int longestSubarray(int[] nums) { //@1
    int l = 0, zeros = 0, best = 0; //@2
    for (int r = 0; r < nums.length; r++) { //@3
        if (nums[r] == 0) zeros++; //@4
        while (zeros > 1) { //@5
            if (nums[l] == 0) zeros--; //@6
            l++; //@7
        }
        best = Math.max(best, r - l); //@8
    }
    return best; //@9
}`,
  1732: J`
public int largestAltitude(int[] gain) { //@1
    int alt = 0, best = 0; //@2
    for (int g : gain) { //@3
        alt += g; //@4
        best = Math.max(best, alt); //@5
    }
    return best; //@6
}`,
  724: J`
public int pivotIndex(int[] nums) { //@1
    int total = 0;
    for (int x : nums) total += x; //@2
    int left = 0; //@3
    for (int i = 0; i < nums.length; i++) { //@4
        if (left == total - left - nums[i]) { //@5
            return i; //@6
        }
        left += nums[i]; //@7
    }
    return -1; //@8
}`,
  2215: J`
public List<List<Integer>> findDifference(int[] a, int[] b) { //@1
    Set<Integer> A = new HashSet<>(), B = new HashSet<>(); //@2
    for (int x : a) A.add(x); //@2
    for (int x : b) B.add(x); //@2
    List<Integer> onlyA = new ArrayList<>(A); onlyA.removeAll(B); //@3
    List<Integer> onlyB = new ArrayList<>(B); onlyB.removeAll(A); //@3
    return List.of(onlyA, onlyB); //@3
}`,
  1207: J`
public boolean uniqueOccurrences(int[] arr) { //@1
    Map<Integer, Integer> count = new HashMap<>();
    for (int x : arr) count.put(x, count.getOrDefault(x, 0) + 1); //@2
    Set<Integer> seen = new HashSet<>(); //@3
    for (int c : count.values()) { //@4
        if (seen.contains(c)) return false; //@5
        seen.add(c); //@6
    }
    return true; //@7
}`,
  1657: J`
public boolean closeStrings(String a, String b) { //@1
    int[] ca = new int[26], cb = new int[26];
    for (char c : a.toCharArray()) ca[c - 'a']++; //@2
    for (char c : b.toCharArray()) cb[c - 'a']++; //@2
    for (int i = 0; i < 26; i++) {
        if ((ca[i] == 0) != (cb[i] == 0)) { //@3
            return false; //@4
        }
    }
    Arrays.sort(ca); Arrays.sort(cb); //@5
    return Arrays.equals(ca, cb); //@5
}`,
  2352: J`
public int equalPairs(int[][] grid) { //@1
    int n = grid.length;
    Map<String, Integer> rows = new HashMap<>();
    for (int[] r : grid) { //@2
        String key = Arrays.toString(r); //@2
        rows.put(key, rows.getOrDefault(key, 0) + 1); //@2
    }
    int ans = 0; //@3
    for (int c = 0; c < n; c++) { //@4
        int[] col = new int[n]; //@4
        for (int r = 0; r < n; r++) col[r] = grid[r][c]; //@4
        ans += rows.getOrDefault(Arrays.toString(col), 0); //@5
    }
    return ans; //@6
}`,
  2390: J`
public String removeStars(String s) { //@1
    StringBuilder st = new StringBuilder(); //@2
    for (char ch : s.toCharArray()) { //@3
        if (ch == '*') st.deleteCharAt(st.length() - 1); //@4
        else st.append(ch); //@5
    }
    return st.toString(); //@6
}`,
  735: J`
public int[] asteroidCollision(int[] asteroids) { //@1
    Stack<Integer> st = new Stack<>(); //@2
    for (int a : asteroids) { //@3
        boolean alive = true; //@4
        while (alive && a < 0 && !st.isEmpty() && st.peek() > 0) { //@5
            if (st.peek() < -a) st.pop(); //@6
            else if (st.peek() == -a) { st.pop(); alive = false; } //@7
            else alive = false; //@8
        }
        if (alive) st.push(a); //@9
    }
    int[] ans = new int[st.size()]; //@10
    for (int i = 0; i < ans.length; i++) ans[i] = st.get(i); //@10
    return ans; //@10
}`,
  394: J`
public String decodeString(String s) { //@1
    Stack<String> texts = new Stack<>(); //@2
    Stack<Integer> counts = new Stack<>(); //@2
    String cur = ""; //@2
    int k = 0; //@2
    for (char ch : s.toCharArray()) { //@3
        if (Character.isDigit(ch)) k = k * 10 + (ch - '0'); //@4
        else if (ch == '[') { //@5
            texts.push(cur); counts.push(k); //@6
            cur = ""; k = 0; //@6
        } else if (ch == ']') { //@7
            cur = texts.pop() + cur.repeat(counts.pop()); //@8,9
        } else cur += ch; //@10
    }
    return cur; //@11
}`,
  933: J`
class RecentCounter { //@1
    private Deque<Integer> q = new ArrayDeque<>(); //@2,3

    public int ping(int t) { //@4
        q.addLast(t); //@5
        while (q.peekFirst() < t - 3000) { //@6
            q.pollFirst(); //@7
        }
        return q.size(); //@8
    }
}`,
  649: J`
public String predictPartyVictory(String senate) { //@1
    int n = senate.length(); //@2
    Deque<Integer> R = new ArrayDeque<>(), D = new ArrayDeque<>();
    for (int i = 0; i < n; i++) {
        if (senate.charAt(i) == 'R') R.add(i); //@3
        else D.add(i); //@4
    }
    while (!R.isEmpty() && !D.isEmpty()) { //@5
        int r = R.poll(), d = D.poll(); //@6
        if (r < d) R.add(r + n); //@7
        else D.add(d + n); //@8
    }
    return R.isEmpty() ? "Dire" : "Radiant"; //@9
}`,
  739: J`
public int[] dailyTemperatures(int[] temps) { //@1
    int[] ans = new int[temps.length]; //@2
    Stack<Integer> st = new Stack<>(); //@3
    for (int i = 0; i < temps.length; i++) { //@4
        while (!st.isEmpty() && temps[st.peek()] < temps[i]) { //@5
            int j = st.pop(); //@6
            ans[j] = i - j; //@7
        }
        st.push(i); //@8
    }
    return ans; //@9
}`,
  901: J`
class StockSpanner { //@1
    private Stack<int[]> st = new Stack<>(); //@2,3

    public int next(int price) { //@4
        int span = 1; //@5
        while (!st.isEmpty() && st.peek()[0] <= price) { //@6
            span += st.pop()[1]; //@7
        }
        st.push(new int[] {price, span}); //@8
        return span; //@9
    }
}`,
  435: J`
public int eraseOverlapIntervals(int[][] intervals) { //@1
    Arrays.sort(intervals, (x, y) -> Integer.compare(x[1], y[1])); //@2
    int end = Integer.MIN_VALUE, removed = 0; //@3
    for (int[] iv : intervals) { //@4
        if (iv[0] >= end) end = iv[1]; //@5
        else removed++; //@6
    }
    return removed; //@7
}`,
  452: J`
public int findMinArrowShots(int[][] points) { //@1
    Arrays.sort(points, (p, q) -> Integer.compare(p[1], q[1])); //@2
    int arrows = 0; long x = Long.MIN_VALUE; //@3
    for (int[] p : points) { //@4
        if (p[0] > x) { //@5
            arrows++; //@6
            x = p[1]; //@7
        }
    }
    return arrows; //@8
}`,
  338: J`
public int[] countBits(int n) { //@1
    int[] ans = new int[n + 1]; //@2
    for (int i = 1; i <= n; i++) { //@3
        ans[i] = ans[i >> 1] + (i & 1); //@4
    }
    return ans; //@5
}`,
  136: J`
public int singleNumber(int[] nums) { //@1
    int x = 0; //@2
    for (int v : nums) { //@3
        x ^= v; //@4
    }
    return x; //@5
}`,
  1318: J`
public int minFlips(int a, int b, int c) { //@1
    int flips = 0; //@2
    while (a > 0 || b > 0 || c > 0) { //@3
        int x = a & 1, y = b & 1, z = c & 1; //@4
        if (z == 0) flips += x + y; //@5
        else if (x + y == 0) flips += 1; //@6
        a >>= 1; b >>= 1; c >>= 1; //@7
    }
    return flips; //@8
}`,
  2095: J`
public ListNode deleteMiddle(ListNode head) { //@1
    if (head.next == null) return null; //@2
    ListNode slow = head, fast = head.next.next; //@3
    while (fast != null && fast.next != null) { //@4
        slow = slow.next; //@5
        fast = fast.next.next; //@6
    }
    slow.next = slow.next.next; //@7
    return head; //@8
}`,
  328: J`
public ListNode oddEvenList(ListNode head) { //@1
    if (head == null) return head; //@2
    ListNode odd = head, even = head.next; //@3
    ListNode evenHead = even; //@4
    while (even != null && even.next != null) { //@5
        odd.next = even.next; odd = odd.next; //@6
        even.next = odd.next; even = even.next; //@7
    }
    odd.next = evenHead; //@8
    return head; //@9
}`,
  206: J`
public ListNode reverseList(ListNode head) { //@1
    ListNode prev = null, cur = head; //@2
    while (cur != null) { //@3
        ListNode nxt = cur.next; //@4
        cur.next = prev; //@5
        prev = cur; cur = nxt; //@6
    }
    return prev; //@7
}`,
  2130: J`
public int pairSum(ListNode head) { //@1
    ListNode slow = head, fast = head; //@2
    while (fast != null && fast.next != null) { //@3
        slow = slow.next; fast = fast.next.next; //@4
    }
    ListNode prev = null; //@5
    while (slow != null) { //@6
        ListNode nxt = slow.next; slow.next = prev; //@7
        prev = slow; slow = nxt; //@7
    }
    int best = 0; //@8
    while (prev != null) { //@9
        best = Math.max(best, head.val + prev.val); //@10
        head = head.next; prev = prev.next; //@11
    }
    return best; //@12
}`,
  104: J`
public int maxDepth(TreeNode root) { //@1
    if (root == null) return 0; //@2
    int l = maxDepth(root.left); //@3
    int r = maxDepth(root.right); //@4
    return 1 + Math.max(l, r); //@5
}`,
  872: J`
public boolean leafSimilar(TreeNode r1, TreeNode r2) { //@1
    List<Integer> a = new ArrayList<>(), b = new ArrayList<>();
    leaves(r1, a); leaves(r2, b);
    return a.equals(b); //@9
}

private void leaves(TreeNode node, List<Integer> out) { //@2
    if (node == null) return; //@3
    if (node.left == null && node.right == null) { //@4
        out.add(node.val); //@5
    }
    leaves(node.left, out); //@6
    leaves(node.right, out); //@7
}`,
  1448: J`
public int goodNodes(TreeNode root) { //@1
    return dfs(root, Integer.MIN_VALUE); //@7
}

private int dfs(TreeNode node, int mx) { //@2
    if (node == null) return 0; //@3
    int good = node.val >= mx ? 1 : 0; //@4
    mx = Math.max(mx, node.val); //@5
    return good + dfs(node.left, mx) + dfs(node.right, mx); //@6
}`,
  437: J`
private Map<Long, Integer> seen = new HashMap<>();

public int pathSum(TreeNode root, int target) { //@1
    seen.put(0L, 1); //@2
    return dfs(root, 0L, target); //@11
}

private int dfs(TreeNode node, long cur, int target) { //@3
    if (node == null) return 0; //@4
    cur += node.val; //@5
    int ans = seen.getOrDefault(cur - target, 0); //@6
    seen.put(cur, seen.getOrDefault(cur, 0) + 1); //@7
    ans += dfs(node.left, cur, target) + dfs(node.right, cur, target); //@8
    seen.put(cur, seen.get(cur) - 1); //@9
    return ans; //@10
}`,
  1372: J`
private int best = 0; //@2

public int longestZigZag(TreeNode root) { //@1
    dfs(root, 0, 0); //@9
    return best; //@10
}

private void dfs(TreeNode node, int left, int right) { //@3
    if (node == null) return; //@5
    best = Math.max(best, Math.max(left, right)); //@6
    dfs(node.left, right + 1, 0); //@7
    dfs(node.right, 0, left + 1); //@8
}`,
  236: J`
public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) { //@1
    if (root == null || root == p || root == q) { //@2
        return root; //@3
    }
    TreeNode l = lowestCommonAncestor(root.left, p, q); //@4
    TreeNode r = lowestCommonAncestor(root.right, p, q); //@5
    if (l != null && r != null) return root; //@6
    return l != null ? l : r; //@7
}`,
  199: J`
public List<Integer> rightSideView(TreeNode root) { //@1
    List<Integer> ans = new ArrayList<>(); //@2
    Deque<TreeNode> q = new ArrayDeque<>(); //@2
    if (root != null) q.add(root); //@2
    while (!q.isEmpty()) { //@3
        ans.add(q.peekLast().val); //@4
        for (int n = q.size(); n > 0; n--) { //@5
            TreeNode node = q.poll(); //@6
            if (node.left != null) q.add(node.left); //@7
            if (node.right != null) q.add(node.right); //@8
        }
    }
    return ans; //@9
}`,
  1161: J`
public int maxLevelSum(TreeNode root) { //@1
    int best = Integer.MIN_VALUE, ans = 0, level = 0; //@2
    Deque<TreeNode> q = new ArrayDeque<>(); q.add(root); //@3
    while (!q.isEmpty()) { //@4
        level++; //@5
        int s = 0; //@6
        for (int n = q.size(); n > 0; n--) { //@7
            TreeNode node = q.poll(); s += node.val; //@8
            if (node.left != null) q.add(node.left); //@9
            if (node.right != null) q.add(node.right); //@10
        }
        if (s > best) { best = s; ans = level; } //@11
    }
    return ans; //@12
}`,
  700: J`
public TreeNode searchBST(TreeNode root, int val) { //@1
    while (root != null && root.val != val) { //@2
        root = val < root.val ? root.left : root.right; //@3
    }
    return root; //@4
}`,
  450: J`
public TreeNode deleteNode(TreeNode root, int key) { //@1
    if (root == null) return null; //@2
    if (key < root.val) root.left = deleteNode(root.left, key); //@3
    else if (key > root.val) root.right = deleteNode(root.right, key); //@4
    else { //@5
        if (root.left == null) return root.right; //@6
        if (root.right == null) return root.left; //@7
        TreeNode succ = root.right; //@8
        while (succ.left != null) succ = succ.left; //@9
        root.val = succ.val; //@10
        root.right = deleteNode(root.right, succ.val); //@11
    }
    return root; //@12
}`,
  841: J`
public boolean canVisitAllRooms(List<List<Integer>> rooms) { //@1
    Set<Integer> seen = new HashSet<>(); seen.add(0); //@2
    Stack<Integer> stack = new Stack<>(); stack.push(0); //@3
    while (!stack.isEmpty()) { //@4
        int room = stack.pop(); //@5
        for (int key : rooms.get(room)) { //@6
            if (!seen.contains(key)) { //@7
                seen.add(key); //@8
                stack.push(key); //@9
            }
        }
    }
    return seen.size() == rooms.size(); //@10
}`,
  547: J`
public int findCircleNum(int[][] M) { //@1
    int n = M.length, count = 0; boolean[] seen = new boolean[n]; //@2
    for (int i = 0; i < n; i++) { //@8
        if (!seen[i]) { //@9
            count++; //@10
            dfs(M, seen, i); //@11
        }
    }
    return count; //@12
}

private void dfs(int[][] M, boolean[] seen, int i) { //@3
    seen[i] = true; //@4
    for (int j = 0; j < M.length; j++) { //@5
        if (M[i][j] == 1 && !seen[j]) { //@6
            dfs(M, seen, j); //@7
        }
    }
}`,
  1466: J`
public int minReorder(int n, int[][] connections) { //@1
    List<List<int[]>> g = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) g.add(new ArrayList<>()); //@2
    for (int[] c : connections) { //@3
        g.get(c[0]).add(new int[] {c[1], 1}); //@4
        g.get(c[1]).add(new int[] {c[0], 0}); //@5
    }
    return dfs(g, 0, -1); //@12
}

private int dfs(List<List<int[]>> g, int u, int parent) { //@6
    int cost = 0; //@7
    for (int[] e : g.get(u)) { //@8
        if (e[0] != parent) { //@9
            cost += e[1] + dfs(g, e[0], u); //@10
        }
    }
    return cost; //@11
}`,
  399: J`
private Map<String, Map<String, Double>> g = new HashMap<>(); //@2

public double[] calcEquation(List<List<String>> equations, double[] values,
                             List<List<String>> queries) { //@1
    for (int i = 0; i < values.length; i++) { //@3
        String a = equations.get(i).get(0), b = equations.get(i).get(1);
        g.putIfAbsent(a, new HashMap<>()); g.putIfAbsent(b, new HashMap<>());
        g.get(a).put(b, values[i]); //@4
        g.get(b).put(a, 1 / values[i]); //@4
    }
    double[] ans = new double[queries.size()];
    for (int i = 0; i < ans.length; i++) { //@14
        List<String> q = queries.get(i);
        ans[i] = dfs(q.get(0), q.get(1), new HashSet<>()); //@14
    }
    return ans;
}

private double dfs(String u, String target, Set<String> seen) { //@5
    if (!g.containsKey(u)) return -1; //@6
    if (u.equals(target)) return 1; //@7
    seen.add(u); //@8
    for (String v : g.get(u).keySet()) { //@9
        if (!seen.contains(v)) { //@10
            double r = dfs(v, target, seen); //@11
            if (r != -1) return g.get(u).get(v) * r; //@12
        }
    }
    return -1; //@13
}`,
  1926: J`
public int nearestExit(char[][] maze, int[] entrance) { //@1
    int R = maze.length, C = maze[0].length; //@2
    Deque<int[]> q = new ArrayDeque<>(); //@3
    q.add(new int[] {entrance[0], entrance[1], 0}); //@3
    maze[entrance[0]][entrance[1]] = '+'; //@4
    int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    while (!q.isEmpty()) { //@5
        int[] cur = q.poll(); //@6
        for (int[] d : dirs) { //@7
            int nr = cur[0] + d[0], nc = cur[1] + d[1]; //@8
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && maze[nr][nc] == '.') { //@9
                if (nr == 0 || nr == R - 1 || nc == 0 || nc == C - 1) { //@10
                    return cur[2] + 1; //@11
                }
                maze[nr][nc] = '+'; //@12
                q.add(new int[] {nr, nc, cur[2] + 1}); //@13
            }
        }
    }
    return -1; //@14
}`,
  994: J`
public int orangesRotting(int[][] grid) { //@1
    int R = grid.length, C = grid[0].length; //@2
    Deque<int[]> q = new ArrayDeque<>();
    int fresh = 0;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == 2) q.add(new int[] {r, c}); //@3
            else if (grid[r][c] == 1) fresh++; //@4
        }
    }
    int minutes = 0; //@5
    int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    while (!q.isEmpty() && fresh > 0) { //@6
        minutes++; //@7
        for (int n = q.size(); n > 0; n--) { //@8
            int[] cur = q.poll(); //@9
            for (int[] d : dirs) { //@10
                int nr = cur[0] + d[0], nc = cur[1] + d[1];
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) { //@11
                    grid[nr][nc] = 2; fresh--; //@12
                    q.add(new int[] {nr, nc}); //@13
                }
            }
        }
    }
    return fresh == 0 ? minutes : -1; //@14
}`,
  215: J`
public int findKthLargest(int[] nums, int k) { //@1
    PriorityQueue<Integer> heap = new PriorityQueue<>(); //@2
    for (int x : nums) { //@3
        heap.add(x); //@4
        if (heap.size() > k) { //@5
            heap.poll(); //@6
        }
    }
    return heap.peek(); //@7
}`,
  2336: J`
class SmallestInfiniteSet { //@1
    private int next = 1; //@2,3
    private PriorityQueue<Integer> heap = new PriorityQueue<>(); //@4
    private Set<Integer> added = new HashSet<>(); //@4

    public int popSmallest() { //@5
        if (!heap.isEmpty()) { //@6
            int x = heap.poll(); added.remove(x); //@7
            return x; //@8
        }
        next++; //@9
        return next - 1; //@10
    }

    public void addBack(int num) { //@11
        if (num < next && !added.contains(num)) { //@12
            heap.add(num); added.add(num); //@13
        }
    }
}`,
  2542: J`
public long maxScore(int[] nums1, int[] nums2, int k) { //@1
    int n = nums1.length;
    int[][] pairs = new int[n][]; //@2
    for (int i = 0; i < n; i++) pairs[i] = new int[] {nums2[i], nums1[i]}; //@2
    Arrays.sort(pairs, (p, q) -> q[0] - p[0]); //@2
    PriorityQueue<Integer> heap = new PriorityQueue<>(); //@3
    long total = 0, best = 0; //@3
    for (int[] p : pairs) { //@4
        heap.add(p[1]); total += p[1]; //@5
        if (heap.size() > k) { //@6
            total -= heap.poll(); //@7
        }
        if (heap.size() == k) { //@8
            best = Math.max(best, total * p[0]); //@9
        }
    }
    return best; //@10
}`,
  2462: J`
public long totalCost(int[] costs, int k, int c) { //@1
    int l = 0, r = costs.length - 1; //@2
    PriorityQueue<Integer> left = new PriorityQueue<>(); //@3
    PriorityQueue<Integer> right = new PriorityQueue<>(); //@3
    long total = 0; //@4
    for (int round = 0; round < k; round++) { //@5
        while (left.size() < c && l <= r) { //@6
            left.add(costs[l++]); //@7
        }
        while (right.size() < c && l <= r) { //@8
            right.add(costs[r--]); //@9
        }
        int a = left.isEmpty() ? Integer.MAX_VALUE : left.peek(); //@10
        int b = right.isEmpty() ? Integer.MAX_VALUE : right.peek(); //@11
        if (a <= b) total += left.poll(); //@12
        else total += right.poll(); //@13
    }
    return total; //@14
}`,
  374: J`
public int guessNumber(int n) { //@1
    int lo = 1, hi = n; //@2
    while (lo <= hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        int g = guess(mid); //@5
        if (g == 0) return mid; //@6
        if (g < 0) hi = mid - 1; //@7
        else lo = mid + 1; //@8
    }
    return -1;
}`,
  2300: J`
public int[] successfulPairs(int[] spells, int[] potions, long success) { //@1
    Arrays.sort(potions); //@2
    int[] ans = new int[spells.length]; //@3
    for (int s = 0; s < spells.length; s++) { //@4
        long need = (success + spells[s] - 1) / spells[s]; //@5
        int lo = 0, hi = potions.length; //@6
        while (lo < hi) { //@6
            int mid = (lo + hi) / 2; //@6
            if (potions[mid] >= need) hi = mid; //@6
            else lo = mid + 1; //@6
        }
        ans[s] = potions.length - lo; //@7
    }
    return ans; //@8
}`,
  162: J`
public int findPeakElement(int[] nums) { //@1
    int lo = 0, hi = nums.length - 1; //@2
    while (lo < hi) { //@3
        int mid = (lo + hi) / 2; //@4
        if (nums[mid] < nums[mid + 1]) lo = mid + 1; //@5
        else hi = mid; //@6
    }
    return lo; //@7
}`,
  875: J`
public int minEatingSpeed(int[] piles, int h) { //@1
    int lo = 1, hi = 0;
    for (int p : piles) hi = Math.max(hi, p); //@2
    while (lo < hi) { //@3
        int k = (lo + hi) / 2; //@4
        long hours = 0;
        for (int p : piles) hours += (p + k - 1) / k; //@5
        if (hours <= h) hi = k; //@6
        else lo = k + 1; //@7
    }
    return lo; //@8
}`,
  17: J`
private static final String[] KEYS = //@3
    {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"}; //@4
private List<String> ans = new ArrayList<>(); //@5

public List<String> letterCombinations(String digits) { //@1
    if (digits.isEmpty()) return ans; //@2
    bt(digits, 0, new StringBuilder()); //@11
    return ans; //@12
}

private void bt(String digits, int i, StringBuilder path) { //@6
    if (i == digits.length()) { //@7
        ans.add(path.toString()); return; //@8
    }
    for (char ch : KEYS[digits.charAt(i) - '0'].toCharArray()) { //@9
        path.append(ch); //@10
        bt(digits, i + 1, path); //@10
        path.deleteCharAt(path.length() - 1);
    }
}`,
  216: J`
private List<List<Integer>> ans = new ArrayList<>(); //@2

public List<List<Integer>> combinationSum3(int k, int n) { //@1
    bt(k, 1, new ArrayList<>(), n); //@12
    return ans; //@13
}

private void bt(int k, int start, List<Integer> path, int remain) { //@3
    if (path.size() == k) { //@4
        if (remain == 0) ans.add(new ArrayList<>(path)); //@5
        return; //@6
    }
    for (int x = start; x <= 9; x++) { //@7
        if (x > remain) break; //@8
        path.add(x); //@9
        bt(k, x + 1, path, remain - x); //@10
        path.remove(path.size() - 1); //@11
    }
}`,
  1137: J`
public int tribonacci(int n) { //@1
    int a = 0, b = 1, c = 1; //@2
    for (int i = 0; i < n; i++) { //@3
        int next = a + b + c; //@4
        a = b; b = c; c = next; //@4
    }
    return a; //@5
}`,
  746: J`
public int minCostClimbingStairs(int[] cost) { //@1
    int n = cost.length; //@2
    int[] dp = new int[n + 1]; //@3
    for (int i = 2; i <= n; i++) { //@4
        dp[i] = Math.min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]); //@5
    }
    return dp[n]; //@6
}`,
  198: J`
public int rob(int[] nums) { //@1
    int prev = 0, cur = 0; //@2
    for (int x : nums) { //@3
        int next = Math.max(cur, prev + x); //@4
        prev = cur; cur = next; //@4
    }
    return cur; //@5
}`,
  790: J`
public int numTilings(int n) { //@1
    final int MOD = 1_000_000_007; //@2
    long[] dp = new long[Math.max(n + 1, 3)]; //@3
    dp[0] = 1; dp[1] = 1; dp[2] = 2; //@3
    for (int i = 3; i <= n; i++) { //@4
        dp[i] = (2 * dp[i - 1] + dp[i - 3]) % MOD; //@5
    }
    return (int) dp[n]; //@6
}`,
  62: J`
public int uniquePaths(int m, int n) { //@1
    int[][] dp = new int[m][n];
    for (int[] row : dp) Arrays.fill(row, 1); //@2
    for (int r = 1; r < m; r++) { //@3
        for (int c = 1; c < n; c++) { //@4
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]; //@5
        }
    }
    return dp[m - 1][n - 1]; //@6
}`,
  1143: J`
public int longestCommonSubsequence(String a, String b) { //@1
    int[][] dp = new int[a.length() + 1][b.length() + 1]; //@2
    for (int i = 1; i <= a.length(); i++) { //@3
        for (int j = 1; j <= b.length(); j++) { //@4
            if (a.charAt(i - 1) == b.charAt(j - 1)) { //@5
                dp[i][j] = dp[i - 1][j - 1] + 1; //@6
            } else { //@7
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); //@8
            }
        }
    }
    return dp[a.length()][b.length()]; //@9
}`,
  714: J`
public int maxProfit(int[] prices, int fee) { //@1
    int cash = 0, hold = -prices[0]; //@2
    for (int i = 1; i < prices.length; i++) { //@3
        cash = Math.max(cash, hold + prices[i] - fee); //@4
        hold = Math.max(hold, cash - prices[i]); //@5
    }
    return cash; //@6
}`,
  72: J`
public int minDistance(String a, String b) { //@1
    int[][] dp = new int[a.length() + 1][b.length() + 1]; //@2
    for (int i = 0; i <= a.length(); i++) dp[i][0] = i; //@3
    for (int j = 0; j <= b.length(); j++) dp[0][j] = j; //@4
    for (int i = 1; i <= a.length(); i++) { //@5
        for (int j = 1; j <= b.length(); j++) { //@6
            if (a.charAt(i - 1) == b.charAt(j - 1)) { //@7
                dp[i][j] = dp[i - 1][j - 1]; //@8
            } else { //@9
                dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], //@10
                        Math.min(dp[i - 1][j], dp[i][j - 1])); //@10
            }
        }
    }
    return dp[a.length()][b.length()]; //@11
}`,
  208: J`
class Trie { //@1
    private Map<Character, Trie> kids = new HashMap<>(); //@2,3
    private boolean end = false; //@3

    public void insert(String word) { //@4
        Trie node = this; //@5
        for (char ch : word.toCharArray()) { //@6
            if (!node.kids.containsKey(ch)) node.kids.put(ch, new Trie()); //@7
            node = node.kids.get(ch); //@7
        }
        node.end = true; //@8
    }

    private Trie walk(String s) { //@9
        Trie node = this; //@10
        for (char ch : s.toCharArray()) { //@11
            if (!node.kids.containsKey(ch)) return null; //@12
            node = node.kids.get(ch); //@13
        }
        return node; //@14
    }

    public boolean search(String word) { //@15
        Trie node = walk(word); //@16
        return node != null && node.end; //@17
    }

    public boolean startsWith(String prefix) { //@18
        return walk(prefix) != null; //@19
    }
}`,
  1268: J`
public List<List<String>> suggestedProducts(String[] products, String word) { //@1
    Arrays.sort(products); //@2
    List<List<String>> ans = new ArrayList<>(); //@3
    int l = 0, r = products.length - 1; //@3
    for (int i = 0; i < word.length(); i++) { //@4
        char ch = word.charAt(i);
        while (l <= r && (products[l].length() <= i || products[l].charAt(i) != ch)) { //@5
            l++; //@6
        }
        while (l <= r && (products[r].length() <= i || products[r].charAt(i) != ch)) { //@7
            r--; //@8
        }
        List<String> row = new ArrayList<>();
        for (int j = l; j < Math.min(l + 3, r + 1); j++) row.add(products[j]); //@9
        ans.add(row); //@9
    }
    return ans; //@10
}`,
};
