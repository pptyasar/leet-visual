// C++ version of every solution, keyed by problem number.
// A trailing "//@n" tag links a C++ line to line n of the Python version, as in java.js. Tags are stripped before display.
// Every solution is really compiled and run by tools/check-langs.mjs.
const C = String.raw;

export const CPP = {
  1768: C`
string mergeAlternately(string a, string b) { //@1
    string out; //@2
    int i = 0; //@3
    while (i < a.size() || i < b.size()) { //@4
        if (i < a.size()) out += a[i]; //@5
        if (i < b.size()) out += b[i]; //@6
        i++; //@7
    }
    return out; //@8
}`,
  1071: C`
string gcdOfStrings(string s, string t) { //@1
    if (s + t != t + s) { //@2
        return ""; //@3
    }
    int g = gcd(s.size(), t.size()); //@4
    return s.substr(0, g); //@5
}`,
  1431: C`
vector<bool> kidsWithCandies(vector<int>& candies, int extra) { //@1
    int best = *max_element(candies.begin(), candies.end()); //@2
    vector<bool> ans;
    for (int c : candies) ans.push_back(c + extra >= best); //@3
    return ans;
}`,
  605: C`
bool canPlaceFlowers(vector<int>& bed, int n) { //@1
    for (int i = 0; i < bed.size(); i++) { //@2
        bool left = i == 0 || bed[i - 1] == 0; //@3
        bool right = i == bed.size() - 1 || bed[i + 1] == 0; //@4
        if (bed[i] == 0 && left && right) { //@5
            bed[i] = 1; //@6
            n--; //@7
        }
    }
    return n <= 0; //@8
}`,
  345: C`
string reverseVowels(string s) { //@1
    string V = "aeiouAEIOU"; //@2
    int l = 0, r = s.size() - 1; //@3
    while (l < r) { //@4
        if (V.find(s[l]) == string::npos) l++; //@5
        else if (V.find(s[r]) == string::npos) r--; //@6
        else { //@7
            swap(s[l], s[r]); //@8
            l++; r--; //@9
        }
    }
    return s; //@10
}`,
  151: C`
string reverseWords(string s) { //@1
    stringstream in(s); vector<string> words; string w; //@2
    while (in >> w) words.push_back(w); //@2
    reverse(words.begin(), words.end()); //@3
    string out; //@4
    for (string& x : words) out += (out.empty() ? "" : " ") + x; //@4
    return out; //@4
}`,
  238: C`
vector<int> productExceptSelf(vector<int>& nums) { //@1
    int n = nums.size(); vector<int> ans(n, 1); //@2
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
  334: C`
bool increasingTriplet(vector<int>& nums) { //@1
    int first = INT_MAX, second = INT_MAX; //@2
    for (int x : nums) { //@3
        if (x <= first) first = x; //@4
        else if (x <= second) second = x; //@5
        else return true; //@6
    }
    return false; //@7
}`,
  443: C`
int compress(vector<char>& chars) { //@1
    int w = 0, i = 0; //@2
    while (i < chars.size()) { //@3
        int j = i; //@4
        while (j < chars.size() && chars[j] == chars[i]) { //@5
            j++; //@6
        }
        chars[w++] = chars[i]; //@7
        if (j - i > 1) { //@8
            for (char d : to_string(j - i)) { //@9
                chars[w++] = d; //@10
            }
        }
        i = j; //@11
    }
    return w; //@12
}`,
  283: C`
void moveZeroes(vector<int>& nums) { //@1
    int w = 0; //@2
    for (int r = 0; r < nums.size(); r++) { //@3
        if (nums[r] != 0) { //@4
            swap(nums[w], nums[r]); //@5
            w++; //@6
        }
    }
}`,
  392: C`
bool isSubsequence(string s, string t) { //@1
    int i = 0; //@2
    for (char ch : t) { //@3
        if (i < s.size() && s[i] == ch) { //@4
            i++; //@5
        }
    }
    return i == s.size(); //@6
}`,
  11: C`
int maxArea(vector<int>& h) { //@1
    int l = 0, r = h.size() - 1; //@2
    int best = 0; //@3
    while (l < r) { //@4
        best = max(best, (r - l) * min(h[l], h[r])); //@5
        if (h[l] < h[r]) l++; //@6
        else r--; //@7
    }
    return best; //@8
}`,
  1679: C`
int maxOperations(vector<int>& nums, int k) { //@1
    sort(nums.begin(), nums.end()); //@2
    int l = 0, r = nums.size() - 1; //@3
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
  643: C`
double findMaxAverage(vector<int>& nums, int k) { //@1
    int cur = 0;
    for (int i = 0; i < k; i++) cur += nums[i]; //@2
    int best = cur; //@3
    for (int r = k; r < nums.size(); r++) { //@4
        cur += nums[r] - nums[r - k]; //@5
        best = max(best, cur); //@6
    }
    return (double) best / k; //@7
}`,
  1456: C`
int maxVowels(string s, int k) { //@1
    string V = "aeiou"; //@2
    int cur = 0;
    for (int i = 0; i < k; i++) if (V.find(s[i]) != string::npos) cur++; //@3
    int best = cur; //@4
    for (int r = k; r < s.size(); r++) { //@5
        if (V.find(s[r]) != string::npos) cur++; //@6
        if (V.find(s[r - k]) != string::npos) cur--; //@6
        best = max(best, cur); //@7
    }
    return best; //@8
}`,
  1004: C`
int longestOnes(vector<int>& nums, int k) { //@1
    int l = 0, zeros = 0, best = 0; //@2
    for (int r = 0; r < nums.size(); r++) { //@3
        if (nums[r] == 0) zeros++; //@4
        while (zeros > k) { //@5
            if (nums[l] == 0) zeros--; //@6
            l++; //@7
        }
        best = max(best, r - l + 1); //@8
    }
    return best; //@9
}`,
  1493: C`
int longestSubarray(vector<int>& nums) { //@1
    int l = 0, zeros = 0, best = 0; //@2
    for (int r = 0; r < nums.size(); r++) { //@3
        if (nums[r] == 0) zeros++; //@4
        while (zeros > 1) { //@5
            if (nums[l] == 0) zeros--; //@6
            l++; //@7
        }
        best = max(best, r - l); //@8
    }
    return best; //@9
}`,
  1732: C`
int largestAltitude(vector<int>& gain) { //@1
    int alt = 0, best = 0; //@2
    for (int g : gain) { //@3
        alt += g; //@4
        best = max(best, alt); //@5
    }
    return best; //@6
}`,
  724: C`
int pivotIndex(vector<int>& nums) { //@1
    int total = accumulate(nums.begin(), nums.end(), 0); //@2
    int left = 0; //@3
    for (int i = 0; i < nums.size(); i++) { //@4
        int x = nums[i]; //@4
        if (left == total - left - x) { //@5
            return i; //@6
        }
        left += x; //@7
    }
    return -1; //@8
}`,
  2215: C`
vector<vector<int>> findDifference(vector<int>& a, vector<int>& b) { //@1
    unordered_set<int> A(a.begin(), a.end()), B(b.begin(), b.end()); //@2
    vector<int> onlyA, onlyB; //@3
    for (int x : A) if (!B.count(x)) onlyA.push_back(x); //@3
    for (int x : B) if (!A.count(x)) onlyB.push_back(x); //@3
    return {onlyA, onlyB}; //@3
}`,
  1207: C`
bool uniqueOccurrences(vector<int>& arr) { //@1
    unordered_map<int, int> count;
    for (int x : arr) count[x]++; //@2
    unordered_set<int> seen; //@3
    for (auto& [x, c] : count) { //@4
        if (seen.count(c)) return false; //@5
        seen.insert(c); //@6
    }
    return true; //@7
}`,
  1657: C`
bool closeStrings(string a, string b) { //@1
    vector<int> ca(26), cb(26);
    for (char c : a) ca[c - 'a']++; //@2
    for (char c : b) cb[c - 'a']++; //@2
    for (int i = 0; i < 26; i++) {
        if ((ca[i] == 0) != (cb[i] == 0)) { //@3
            return false; //@4
        }
    }
    sort(ca.begin(), ca.end()); sort(cb.begin(), cb.end()); //@5
    return ca == cb; //@5
}`,
  2352: C`
int equalPairs(vector<vector<int>>& grid) { //@1
    int n = grid.size();
    map<vector<int>, int> rows;
    for (auto& r : grid) rows[r]++; //@2
    int ans = 0; //@3
    for (int c = 0; c < n; c++) { //@4
        vector<int> col(n); //@4
        for (int r = 0; r < n; r++) col[r] = grid[r][c]; //@4
        ans += rows[col]; //@5
    }
    return ans; //@6
}`,
  2390: C`
string removeStars(string s) { //@1
    string st; //@2
    for (char ch : s) { //@3
        if (ch == '*') st.pop_back(); //@4
        else st.push_back(ch); //@5
    }
    return st; //@6
}`,
  735: C`
vector<int> asteroidCollision(vector<int>& asteroids) { //@1
    vector<int> st; //@2
    for (int a : asteroids) { //@3
        bool alive = true; //@4
        while (alive && a < 0 && !st.empty() && st.back() > 0) { //@5
            if (st.back() < -a) st.pop_back(); //@6
            else if (st.back() == -a) { st.pop_back(); alive = false; } //@7
            else alive = false; //@8
        }
        if (alive) st.push_back(a); //@9
    }
    return st; //@10
}`,
  394: C`
string decodeString(string s) { //@1
    vector<pair<string, int>> st; string cur = ""; int k = 0; //@2
    for (char ch : s) { //@3
        if (isdigit(ch)) k = k * 10 + (ch - '0'); //@4
        else if (ch == '[') { //@5
            st.push_back({cur, k}); cur = ""; k = 0; //@6
        } else if (ch == ']') { //@7
            auto [prev, n] = st.back(); st.pop_back(); //@8
            string rep; //@9
            for (int i = 0; i < n; i++) rep += cur; //@9
            cur = prev + rep; //@9
        } else cur += ch; //@10
    }
    return cur; //@11
}`,
  933: C`
class RecentCounter { //@1
    deque<int> q; //@3
public:
    RecentCounter() {} //@2

    int ping(int t) { //@4
        q.push_back(t); //@5
        while (q.front() < t - 3000) { //@6
            q.pop_front(); //@7
        }
        return q.size(); //@8
    }
};`,
  649: C`
string predictPartyVictory(string senate) { //@1
    int n = senate.size(); //@2
    deque<int> R, D;
    for (int i = 0; i < n; i++) {
        if (senate[i] == 'R') R.push_back(i); //@3
        else D.push_back(i); //@4
    }
    while (!R.empty() && !D.empty()) { //@5
        int r = R.front(), d = D.front(); R.pop_front(); D.pop_front(); //@6
        if (r < d) R.push_back(r + n); //@7
        else D.push_back(d + n); //@8
    }
    return R.empty() ? "Dire" : "Radiant"; //@9
}`,
  2095: C`
ListNode* deleteMiddle(ListNode* head) { //@1
    if (!head->next) return nullptr; //@2
    ListNode *slow = head, *fast = head->next->next; //@3
    while (fast && fast->next) { //@4
        slow = slow->next; //@5
        fast = fast->next->next; //@6
    }
    slow->next = slow->next->next; //@7
    return head; //@8
}`,
  328: C`
ListNode* oddEvenList(ListNode* head) { //@1
    if (!head) return head; //@2
    ListNode *odd = head, *even = head->next; //@3
    ListNode* even_head = even; //@4
    while (even && even->next) { //@5
        odd->next = even->next; odd = odd->next; //@6
        even->next = odd->next; even = even->next; //@7
    }
    odd->next = even_head; //@8
    return head; //@9
}`,
  206: C`
ListNode* reverseList(ListNode* head) { //@1
    ListNode *prev = nullptr, *cur = head; //@2
    while (cur) { //@3
        ListNode* nxt = cur->next; //@4
        cur->next = prev; //@5
        prev = cur; cur = nxt; //@6
    }
    return prev; //@7
}`,
  2130: C`
int pairSum(ListNode* head) { //@1
    ListNode *slow = head, *fast = head; //@2
    while (fast && fast->next) { //@3
        slow = slow->next; fast = fast->next->next; //@4
    }
    ListNode* prev = nullptr; //@5
    while (slow) { //@6
        ListNode* nxt = slow->next; slow->next = prev; //@7
        prev = slow; slow = nxt; //@7
    }
    int best = 0; //@8
    while (prev) { //@9
        best = max(best, head->val + prev->val); //@10
        head = head->next; prev = prev->next; //@11
    }
    return best; //@12
}`,
  104: C`
int maxDepth(TreeNode* root) { //@1
    if (!root) return 0; //@2
    int l = maxDepth(root->left); //@3
    int r = maxDepth(root->right); //@4
    return 1 + max(l, r); //@5
}`,
  872: C`
void leaves(TreeNode* node, vector<int>& out) { //@2
    if (!node) return; //@3
    if (!node->left && !node->right) { //@4
        out.push_back(node->val); //@5
    }
    leaves(node->left, out); //@6
    leaves(node->right, out); //@7
}

bool leafSimilar(TreeNode* r1, TreeNode* r2) { //@1
    vector<int> a, b;
    leaves(r1, a); leaves(r2, b);
    return a == b; //@9
}`,
  1448: C`
int dfs(TreeNode* node, int mx) { //@2
    if (!node) return 0; //@3
    int good = node->val >= mx ? 1 : 0; //@4
    mx = max(mx, node->val); //@5
    return good + dfs(node->left, mx) + dfs(node->right, mx); //@6
}

int goodNodes(TreeNode* root) { //@1
    return dfs(root, INT_MIN); //@7
}`,
  437: C`
int pathSum(TreeNode* root, int target) { //@1
    unordered_map<long long, int> seen; seen[0] = 1; //@2
    function<int(TreeNode*, long long)> dfs = [&](TreeNode* node, long long cur) { //@3
        if (!node) return 0; //@4
        cur += node->val; //@5
        int ans = seen[cur - target]; //@6
        seen[cur]++; //@7
        ans += dfs(node->left, cur) + dfs(node->right, cur); //@8
        seen[cur]--; //@9
        return ans; //@10
    };
    return dfs(root, 0); //@11
}`,
  1372: C`
int longestZigZag(TreeNode* root) { //@1
    int best = 0; //@2
    function<void(TreeNode*, int, int)> dfs; //@3
    dfs = [&](TreeNode* node, int left, int right) { //@3
        if (!node) return; //@5
        best = max({best, left, right}); //@6
        dfs(node->left, right + 1, 0); //@7
        dfs(node->right, 0, left + 1); //@8
    };
    dfs(root, 0, 0); //@9
    return best; //@10
}`,
  236: C`
TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) { //@1
    if (!root || root == p || root == q) { //@2
        return root; //@3
    }
    TreeNode* l = lowestCommonAncestor(root->left, p, q); //@4
    TreeNode* r = lowestCommonAncestor(root->right, p, q); //@5
    if (l && r) return root; //@6
    return l ? l : r; //@7
}`,
  199: C`
vector<int> rightSideView(TreeNode* root) { //@1
    vector<int> ans; //@2
    queue<TreeNode*> q; //@2
    if (root) q.push(root); //@2
    while (!q.empty()) { //@3
        ans.push_back(q.back()->val); //@4
        for (int n = q.size(); n > 0; n--) { //@5
            TreeNode* node = q.front(); q.pop(); //@6
            if (node->left) q.push(node->left); //@7
            if (node->right) q.push(node->right); //@8
        }
    }
    return ans; //@9
}`,
  1161: C`
int maxLevelSum(TreeNode* root) { //@1
    int best = INT_MIN, ans = 0, level = 0; //@2
    queue<TreeNode*> q; q.push(root); //@3
    while (!q.empty()) { //@4
        level++; //@5
        int s = 0; //@6
        for (int n = q.size(); n > 0; n--) { //@7
            TreeNode* node = q.front(); q.pop(); s += node->val; //@8
            if (node->left) q.push(node->left); //@9
            if (node->right) q.push(node->right); //@10
        }
        if (s > best) { best = s; ans = level; } //@11
    }
    return ans; //@12
}`,
  700: C`
TreeNode* searchBST(TreeNode* root, int val) { //@1
    while (root && root->val != val) { //@2
        root = val < root->val ? root->left : root->right; //@3
    }
    return root; //@4
}`,
  450: C`
TreeNode* deleteNode(TreeNode* root, int key) { //@1
    if (!root) return nullptr; //@2
    if (key < root->val) root->left = deleteNode(root->left, key); //@3
    else if (key > root->val) root->right = deleteNode(root->right, key); //@4
    else { //@5
        if (!root->left) return root->right; //@6
        if (!root->right) return root->left; //@7
        TreeNode* succ = root->right; //@8
        while (succ->left) succ = succ->left; //@9
        root->val = succ->val; //@10
        root->right = deleteNode(root->right, succ->val); //@11
    }
    return root; //@12
}`,
  841: C`
bool canVisitAllRooms(vector<vector<int>>& rooms) { //@1
    unordered_set<int> seen = {0}; //@2
    vector<int> stack = {0}; //@3
    while (!stack.empty()) { //@4
        int room = stack.back(); stack.pop_back(); //@5
        for (int key : rooms[room]) { //@6
            if (!seen.count(key)) { //@7
                seen.insert(key); //@8
                stack.push_back(key); //@9
            }
        }
    }
    return seen.size() == rooms.size(); //@10
}`,
  547: C`
int findCircleNum(vector<vector<int>>& M) { //@1
    int n = M.size(), count = 0; unordered_set<int> seen; //@2
    function<void(int)> dfs = [&](int i) { //@3
        seen.insert(i); //@4
        for (int j = 0; j < n; j++) { //@5
            if (M[i][j] && !seen.count(j)) { //@6
                dfs(j); //@7
            }
        }
    };
    for (int i = 0; i < n; i++) { //@8
        if (!seen.count(i)) { //@9
            count++; //@10
            dfs(i); //@11
        }
    }
    return count; //@12
}`,
  1466: C`
int minReorder(int n, vector<vector<int>>& connections) { //@1
    vector<vector<pair<int, int>>> g(n); //@2
    for (auto& e : connections) { //@3
        int a = e[0], b = e[1]; //@3
        g[a].push_back({b, 1}); //@4
        g[b].push_back({a, 0}); //@5
    }
    function<int(int, int)> dfs = [&](int u, int parent) { //@6
        int cost = 0; //@7
        for (auto [v, away] : g[u]) { //@8
            if (v != parent) { //@9
                cost += away + dfs(v, u); //@10
            }
        }
        return cost; //@11
    };
    return dfs(0, -1); //@12
}`,
  399: C`
vector<double> calcEquation(vector<vector<string>>& equations, vector<double>& values,
                            vector<vector<string>>& queries) { //@1
    unordered_map<string, unordered_map<string, double>> g; //@2
    for (int i = 0; i < values.size(); i++) { //@3
        string a = equations[i][0], b = equations[i][1]; double v = values[i]; //@3
        g[a][b] = v; g[b][a] = 1 / v; //@4
    }
    function<double(string, string, unordered_set<string>&)> dfs; //@5
    dfs = [&](string u, string target, unordered_set<string>& seen) -> double { //@5
        if (!g.count(u)) return -1; //@6
        if (u == target) return 1; //@7
        seen.insert(u); //@8
        for (auto& [v, w] : g[u]) { //@9
            if (!seen.count(v)) { //@10
                double r = dfs(v, target, seen); //@11
                if (r != -1) return w * r; //@12
            }
        }
        return -1; //@13
    };
    vector<double> ans;
    for (auto& q : queries) { //@14
        unordered_set<string> seen;
        ans.push_back(dfs(q[0], q[1], seen)); //@14
    }
    return ans;
}`,
  1926: C`
int nearestExit(vector<vector<char>>& maze, vector<int>& entrance) { //@1
    int R = maze.size(), C = maze[0].size(); //@2
    queue<array<int, 3>> q; //@3
    q.push({entrance[0], entrance[1], 0}); //@3
    maze[entrance[0]][entrance[1]] = '+'; //@4
    vector<pair<int, int>> dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    while (!q.empty()) { //@5
        auto [r, c, d] = q.front(); q.pop(); //@6
        for (auto [dr, dc] : dirs) { //@7
            int nr = r + dr, nc = c + dc; //@8
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && maze[nr][nc] == '.') { //@9
                if (nr == 0 || nr == R - 1 || nc == 0 || nc == C - 1) { //@10
                    return d + 1; //@11
                }
                maze[nr][nc] = '+'; //@12
                q.push({nr, nc, d + 1}); //@13
            }
        }
    }
    return -1; //@14
}`,
  994: C`
int orangesRotting(vector<vector<int>>& grid) { //@1
    int R = grid.size(), C = grid[0].size(); //@2
    queue<pair<int, int>> q;
    int fresh = 0;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == 2) q.push({r, c}); //@3
            else if (grid[r][c] == 1) fresh++; //@4
        }
    }
    int minutes = 0; //@5
    vector<pair<int, int>> dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    while (!q.empty() && fresh > 0) { //@6
        minutes++; //@7
        for (int n = q.size(); n > 0; n--) { //@8
            auto [r, c] = q.front(); q.pop(); //@9
            for (auto [dr, dc] : dirs) { //@10
                int nr = r + dr, nc = c + dc; //@10
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) { //@11
                    grid[nr][nc] = 2; fresh--; //@12
                    q.push({nr, nc}); //@13
                }
            }
        }
    }
    return fresh == 0 ? minutes : -1; //@14
}`,
  215: C`
int findKthLargest(vector<int>& nums, int k) { //@1
    priority_queue<int, vector<int>, greater<int>> heap; //@2
    for (int x : nums) { //@3
        heap.push(x); //@4
        if (heap.size() > k) { //@5
            heap.pop(); //@6
        }
    }
    return heap.top(); //@7
}`,
  2336: C`
class SmallestInfiniteSet { //@1
public:
    int next = 1; //@2,3
    priority_queue<int, vector<int>, greater<int>> heap; //@4
    unordered_set<int> added; //@4

    int popSmallest() { //@5
        if (!heap.empty()) { //@6
            int x = heap.top(); heap.pop(); added.erase(x); //@7
            return x; //@8
        }
        next++; //@9
        return next - 1; //@10
    }

    void addBack(int num) { //@11
        if (num < next && !added.count(num)) { //@12
            heap.push(num); added.insert(num); //@13
        }
    }
};`,
  2542: C`
long long maxScore(vector<int>& nums1, vector<int>& nums2, int k) { //@1
    int n = nums1.size();
    vector<pair<int, int>> pairs; //@2
    for (int i = 0; i < n; i++) pairs.push_back({nums2[i], nums1[i]}); //@2
    sort(pairs.rbegin(), pairs.rend()); //@2
    priority_queue<int, vector<int>, greater<int>> heap; //@3
    long long total = 0, best = 0; //@3
    for (auto [mn, x] : pairs) { //@4
        heap.push(x); total += x; //@5
        if (heap.size() > k) { //@6
            total -= heap.top(); heap.pop(); //@7
        }
        if (heap.size() == k) { //@8
            best = max(best, total * mn); //@9
        }
    }
    return best; //@10
}`,
  2462: C`
long long totalCost(vector<int>& costs, int k, int c) { //@1
    int l = 0, r = costs.size() - 1; //@2
    priority_queue<int, vector<int>, greater<int>> left, right; //@3
    long long total = 0; //@4
    for (int round = 0; round < k; round++) { //@5
        while (left.size() < c && l <= r) { //@6
            left.push(costs[l]); l++; //@7
        }
        while (right.size() < c && l <= r) { //@8
            right.push(costs[r]); r--; //@9
        }
        int a = left.empty() ? INT_MAX : left.top(); //@10
        int b = right.empty() ? INT_MAX : right.top(); //@11
        if (a <= b) { total += left.top(); left.pop(); } //@12
        else { total += right.top(); right.pop(); } //@13
    }
    return total; //@14
}`,
  374: C`
int guessNumber(int n) { //@1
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
  2300: C`
vector<int> successfulPairs(vector<int>& spells, vector<int>& potions, //@1
                            long long success) { //@1
    sort(potions.begin(), potions.end()); //@2
    vector<int> ans; //@3
    for (int s : spells) { //@4
        long long need = (success + s - 1) / s; //@5
        int i = lower_bound(potions.begin(), potions.end(), need) - potions.begin(); //@6
        ans.push_back(potions.size() - i); //@7
    }
    return ans; //@8
}`,
  162: C`
int findPeakElement(vector<int>& nums) { //@1
    int lo = 0, hi = nums.size() - 1; //@2
    while (lo < hi) { //@3
        int mid = (lo + hi) / 2; //@4
        if (nums[mid] < nums[mid + 1]) lo = mid + 1; //@5
        else hi = mid; //@6
    }
    return lo; //@7
}`,
  875: C`
int minEatingSpeed(vector<int>& piles, int h) { //@1
    int lo = 1, hi = *max_element(piles.begin(), piles.end()); //@2
    while (lo < hi) { //@3
        int k = (lo + hi) / 2; //@4
        long long hours = 0;
        for (int p : piles) hours += (p + k - 1) / k; //@5
        if (hours <= h) hi = k; //@6
        else lo = k + 1; //@7
    }
    return lo; //@8
}`,
  17: C`
vector<string> letterCombinations(string digits) { //@1
    if (digits.empty()) return {}; //@2
    vector<string> keys = //@3
        {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"}; //@4
    vector<string> ans; //@5
    function<void(int, string)> bt = [&](int i, string path) { //@6
        if (i == digits.size()) { //@7
            ans.push_back(path); return; //@8
        }
        for (char ch : keys[digits[i] - '0']) { //@9
            bt(i + 1, path + ch); //@10
        }
    };
    bt(0, ""); //@11
    return ans; //@12
}`,
  216: C`
vector<vector<int>> combinationSum3(int k, int n) { //@1
    vector<vector<int>> ans; //@2
    function<void(int, vector<int>&, int)> bt = //@3
        [&](int start, vector<int>& path, int remain) { //@3
        if (path.size() == k) { //@4
            if (remain == 0) ans.push_back(path); //@5
            return; //@6
        }
        for (int x = start; x < 10; x++) { //@7
            if (x > remain) break; //@8
            path.push_back(x); //@9
            bt(x + 1, path, remain - x); //@10
            path.pop_back(); //@11
        }
    };
    vector<int> path; //@12
    bt(1, path, n); //@12
    return ans; //@13
}`,
  1137: C`
int tribonacci(int n) { //@1
    int a = 0, b = 1, c = 1; //@2
    for (int i = 0; i < n; i++) { //@3
        int next = a + b + c; //@4
        a = b; b = c; c = next; //@4
    }
    return a; //@5
}`,
  746: C`
int minCostClimbingStairs(vector<int>& cost) { //@1
    int n = cost.size(); //@2
    vector<int> dp(n + 1, 0); //@3
    for (int i = 2; i <= n; i++) { //@4
        dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]); //@5
    }
    return dp[n]; //@6
}`,
  198: C`
int rob(vector<int>& nums) { //@1
    int prev = 0, cur = 0; //@2
    for (int x : nums) { //@3
        int next = max(cur, prev + x); //@4
        prev = cur; cur = next; //@4
    }
    return cur; //@5
}`,
  790: C`
int numTilings(int n) { //@1
    const int MOD = 1e9 + 7; //@2
    vector<long long> dp = {1, 1, 2}; //@3
    dp.resize(n + 3, 0); //@3
    for (int i = 3; i <= n; i++) { //@4
        dp[i] = (2 * dp[i - 1] + dp[i - 3]) % MOD; //@5
    }
    return dp[n]; //@6
}`,
  62: C`
int uniquePaths(int m, int n) { //@1
    vector<vector<int>> dp(m, vector<int>(n, 1)); //@2
    for (int r = 1; r < m; r++) { //@3
        for (int c = 1; c < n; c++) { //@4
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]; //@5
        }
    }
    return dp[m - 1][n - 1]; //@6
}`,
  1143: C`
int longestCommonSubsequence(string a, string b) { //@1
    vector<vector<int>> dp(a.size() + 1, vector<int>(b.size() + 1, 0)); //@2
    for (int i = 1; i <= a.size(); i++) { //@3
        for (int j = 1; j <= b.size(); j++) { //@4
            if (a[i - 1] == b[j - 1]) { //@5
                dp[i][j] = dp[i - 1][j - 1] + 1; //@6
            } else { //@7
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]); //@8
            }
        }
    }
    return dp[a.size()][b.size()]; //@9
}`,
  714: C`
int maxProfit(vector<int>& prices, int fee) { //@1
    int cash = 0, hold = -prices[0]; //@2
    for (int i = 1; i < prices.size(); i++) { //@3
        int p = prices[i]; //@3
        cash = max(cash, hold + p - fee); //@4
        hold = max(hold, cash - p); //@5
    }
    return cash; //@6
}`,
  72: C`
int minDistance(string a, string b) { //@1
    vector<vector<int>> dp(a.size() + 1, vector<int>(b.size() + 1, 0)); //@2
    for (int i = 0; i <= a.size(); i++) dp[i][0] = i; //@3
    for (int j = 0; j <= b.size(); j++) dp[0][j] = j; //@4
    for (int i = 1; i <= a.size(); i++) { //@5
        for (int j = 1; j <= b.size(); j++) { //@6
            if (a[i - 1] == b[j - 1]) { //@7
                dp[i][j] = dp[i - 1][j - 1]; //@8
            } else { //@9
                dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]}); //@10
            }
        }
    }
    return dp[a.size()][b.size()]; //@11
}`,
  338: C`
vector<int> countBits(int n) { //@1
    vector<int> ans(n + 1, 0); //@2
    for (int i = 1; i <= n; i++) { //@3
        ans[i] = ans[i >> 1] + (i & 1); //@4
    }
    return ans; //@5
}`,
  136: C`
int singleNumber(vector<int>& nums) { //@1
    int x = 0; //@2
    for (int v : nums) { //@3
        x ^= v; //@4
    }
    return x; //@5
}`,
  1318: C`
int minFlips(int a, int b, int c) { //@1
    int flips = 0; //@2
    while (a > 0 || b > 0 || c > 0) { //@3
        int x = a & 1, y = b & 1, z = c & 1; //@4
        if (z == 0) flips += x + y; //@5
        else if (x + y == 0) flips += 1; //@6
        a >>= 1; b >>= 1; c >>= 1; //@7
    }
    return flips; //@8
}`,
  208: C`
class Trie { //@1
public:
    unordered_map<char, Trie*> kids; //@2,3
    bool end = false; //@3

    void insert(string word) { //@4
        Trie* node = this; //@5
        for (char ch : word) { //@6
            if (!node->kids.count(ch)) node->kids[ch] = new Trie(); //@7
            node = node->kids[ch]; //@7
        }
        node->end = true; //@8
    }

    Trie* walk(string s) { //@9
        Trie* node = this; //@10
        for (char ch : s) { //@11
            if (!node->kids.count(ch)) return nullptr; //@12
            node = node->kids[ch]; //@13
        }
        return node; //@14
    }

    bool search(string word) { //@15
        Trie* node = walk(word); //@16
        return node != nullptr && node->end; //@17
    }

    bool startsWith(string prefix) { //@18
        return walk(prefix) != nullptr; //@19
    }
};`,
  1268: C`
vector<vector<string>> suggestedProducts(vector<string>& products, string word) { //@1
    sort(products.begin(), products.end()); //@2
    vector<vector<string>> ans; //@3
    int l = 0, r = products.size() - 1; //@3
    for (int i = 0; i < word.size(); i++) { //@4
        char ch = word[i];
        while (l <= r && (products[l].size() <= i || products[l][i] != ch)) { //@5
            l++; //@6
        }
        while (l <= r && (products[r].size() <= i || products[r][i] != ch)) { //@7
            r--; //@8
        }
        vector<string> row;
        for (int j = l; j < min(l + 3, r + 1); j++) row.push_back(products[j]); //@9
        ans.push_back(row); //@9
    }
    return ans; //@10
}`,
  435: C`
int eraseOverlapIntervals(vector<vector<int>>& intervals) { //@1
    sort(intervals.begin(), intervals.end(), //@2
        [](auto& x, auto& y) { return x[1] < y[1]; }); //@2
    int end = INT_MIN, removed = 0; //@3
    for (auto& iv : intervals) { //@4
        int s = iv[0], e = iv[1]; //@4
        if (s >= end) end = e; //@5
        else removed++; //@6
    }
    return removed; //@7
}`,
  452: C`
int findMinArrowShots(vector<vector<int>>& points) { //@1
    sort(points.begin(), points.end(), //@2
        [](auto& p, auto& q) { return p[1] < q[1]; }); //@2
    int arrows = 0; long long x = LLONG_MIN; //@3
    for (auto& p : points) { //@4
        int s = p[0], e = p[1]; //@4
        if (s > x) { //@5
            arrows++; //@6
            x = e; //@7
        }
    }
    return arrows; //@8
}`,
  739: C`
vector<int> dailyTemperatures(vector<int>& temps) { //@1
    vector<int> ans(temps.size(), 0); //@2
    vector<int> st; //@3
    for (int i = 0; i < temps.size(); i++) { //@4
        int t = temps[i]; //@4
        while (!st.empty() && temps[st.back()] < t) { //@5
            int j = st.back(); st.pop_back(); //@6
            ans[j] = i - j; //@7
        }
        st.push_back(i); //@8
    }
    return ans; //@9
}`,
  901: C`
class StockSpanner { //@1
public:
    vector<pair<int, int>> st; //@2,3

    int next(int price) { //@4
        int span = 1; //@5
        while (!st.empty() && st.back().first <= price) { //@6
            span += st.back().second; st.pop_back(); //@7
        }
        st.push_back({price, span}); //@8
        return span; //@9
    }
};`,
};

// The two traps of every "Build the code" puzzle in C++, in the order build.js lists them.
// A trap takes the place of all the C++ lines of the line it replaces, so it must fit there and compile.
export const CPP_TRAPS = {
  1768: [C`while (i < a.size() && i < b.size()) {`, C`i += 2;`],
  1071: [C`if (s + t == t + s) {`, C`return s.substr(0, min(s.size(), t.size()));`],
  1431: [C`int best = *max_element(candies.begin(), candies.end()) + extra;`, C`for (int c : candies) ans.push_back(c + extra > best);`],
  605: [C`if (bed[i] == 0) {`, C`bool right = i == bed.size() - 1 || bed[i + 1] == 1;`],
  345: [C`if (V.find(s[l]) != string::npos) l++;`, C`s[l] = s[r];`],
  151: [C`stringstream in(s); vector<string> words; string w;
while (getline(in, w, ' ')) words.push_back(w);`, C`string out;
for (string& x : words) out += x;
return out;`],
  238: [C`pre += nums[i];`, C`for (int i = 0; i < n; i++) {`],
  334: [C`if (x < first) first = x;`, C`else return false;`],
  443: [C`if (j - i > 0) {`, C`i++;`],
  283: [C`if (nums[r] == 0) {`, C`w = r;`],
  392: [C`if (i < s.size() && s[i] != ch) {`, C`return i > 0;`],
  11: [C`best = max(best, (r - l) * max(h[l], h[r]));`, C`if (h[l] > h[r]) l++;`],
  1679: [C`ops++;`, C`else if (s > k) l++;`],
  643: [C`cur += nums[r];`, C`best = max(best, nums[r]);`],
  1456: [C`if (V.find(s[r]) != string::npos) cur++;`, C`best = cur;`],
  1004: [C`while (zeros > 0) {`, C`best = max(best, r - l);`],
  1493: [C`while (zeros > 0) {`, C`best = max(best, r - l + 1);`],
  1732: [C`alt = g;`, C`best = alt;`],
  724: [C`if (left == total - left) {`, C`left = x;`],
  2215: [C`vector<int> onlyA, onlyB;
for (int x : A) if (!B.count(x)) onlyA.push_back(x);
for (int x : B) if (!A.count(x)) onlyB.push_back(x);
return {onlyB, onlyA};`, C`return {vector<int>(A.begin(), A.end()), vector<int>(B.begin(), B.end())};`],
  1207: [C`for (auto& [c, x] : count) {`, C`if (seen.count(c)) return true;`],
  1657: [C`if (a.size() == b.size()) {`, C`return ca == cb;`],
  2352: [C`for (auto& col : grid) {`, C`ans++;`],
  2390: [C`if (ch == '*') st.push_back(ch);`, C`else st.pop_back();`],
  735: [C`if (st.back() > -a) st.pop_back();`, C`st.push_back(a);`],
  394: [C`if (isdigit(ch)) k = ch - '0';`, C`auto [prev, n] = st.back(); st.pop_back();
string rep;
for (int i = 0; i < n; i++) rep += cur;
cur = rep + prev;`],
  933: [C`if (q.front() < t - 3000) {`, C`q.pop_back();`],
  649: [C`if (!R.empty() && !D.empty()) {`, C`if (r > d) R.push_back(r + n);`],
  2095: [C`ListNode *slow = head, *fast = head;`, C`slow->next = fast;`],
  328: [C`while (even) {`, C`odd->next = even;`],
  206: [C`cur->next = nxt;`, C`cur = nxt; prev = cur;`],
  2130: [C`slow = slow->next; fast = fast->next;`, C`best = head->val + prev->val;`],
  104: [C`return max(l, r);`, C`return 1 + min(l, r);`],
  872: [C`if (!node->left || !node->right) {`, C`return r1 == r2;`],
  1448: [C`int good = node->val > mx ? 1 : 0;`, C`return dfs(node->left, mx) + dfs(node->right, mx);`],
  437: [C`cur = node->val;`, C`int ans = seen[cur + target];`],
  1372: [C`dfs(node->left, right, 0);
dfs(node->right, 0, left);`, C`dfs(node->left, left + 1, 0);
dfs(node->right, 0, right + 1);`],
  236: [C`if (l || r) return root;`, C`return root;`],
  199: [C`ans.push_back(q.front()->val);`, C`else if (node->right) q.push(node->right);`],
  1161: [C`TreeNode* node = q.front(); q.pop(); s++;`, C`if (s >= best) { best = s; ans = level; }`],
  700: [C`while (root && root->val == val) {`, C`root = val < root->val ? root->right : root->left;`],
  450: [C`if (key < root->val) root->right = deleteNode(root->right, key);`, C`TreeNode* succ = root->left;`],
  841: [C`int room = stack.back();`, C`if (seen.count(key)) {`],
  547: [C`if (M[i][j] || !seen.count(j)) {`, C`if (seen.count(i)) {`],
  1466: [C`g[a].push_back({b, 0});`, C`cost += away;`],
  399: [C`if (u == target) return 0;`, C`if (r != -1) return r;`],
  1926: [C`if (nr >= 0 && nr < R && nc >= 0 && nc < C) {`, C`q.push({nr, nc, d});`],
  994: [C`while (!q.empty()) {`, C`if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 0) {`],
  215: [C`if (heap.size() < k) {`, C`return *max_element(nums.begin(), nums.end());`],
  2336: [C`next = 1;`, C`if (!added.count(num)) {`],
  2542: [C`vector<pair<int, int>> pairs;
for (int i = 0; i < n; i++) pairs.push_back({nums2[i], nums1[i]});
sort(pairs.begin(), pairs.end());`, C`best = max(best, total + mn);`],
  2462: [C`while (left.size() < k && l <= r) {`, C`if (a >= b) { total += left.top(); left.pop(); }`],
  374: [C`while (lo < hi) {`, C`if (g < 0) lo = mid + 1;`],
  2300: [C`long long need = success * s;`, C`ans.push_back(i);`],
  162: [C`if (nums[mid] > nums[mid + 1]) lo = mid + 1;`, C`else hi = mid - 1;`],
  875: [C`for (int p : piles) hours += p / k;`, C`if (hours <= h) lo = k + 1;`],
  17: [C`bt(i, path + ch);`, C`bt(i + 1, string(1, ch));`],
  216: [C`if (remain == 0) ans.push_back(move(path));`, C`bt(x, path, remain - x);`],
  1137: [C`int a = 0, b = 0, c = 1;`, C`int next = b + c;
a = b; b = c; c = next;`],
  746: [C`dp[i] = dp[i - 1] + cost[i - 1];`, C`return dp[n - 1];`],
  198: [C`int next = prev + x;
prev = cur; cur = next;`, C`return prev;`],
  790: [C`dp[i] = (dp[i - 1] + dp[i - 2]) % MOD;`, C`dp[i] = (2 * dp[i - 1]) % MOD;`],
  62: [C`dp[r][c] = dp[r - 1][c] * dp[r][c - 1];`, C`dp[r][c] = dp[r - 1][c] + 1;`],
  1143: [C`dp[i][j] = dp[i - 1][j] + 1;`, C`dp[i][j] = 0;`],
  714: [C`int cash = 0, hold = 0;`, C`cash = max(cash, hold + p);`],
  72: [C`dp[i][j] = dp[i - 1][j - 1] + 1;`, C`dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1]);`],
  338: [C`ans[i] = ans[i - 1] + 1;`, C`ans[i] = ans[i >> 1];`],
  136: [C`x += v;`, C`x |= v;`],
  1318: [C`if (z == 0) flips += 1;`, C`else if (x + y == 1) flips += 1;`],
  208: [C`node = new Trie();`, C`this->end = true;`],
  1268: [C`l++;`, C`for (int j = l; j <= r; j++) row.push_back(products[j]);
ans.push_back(row);`],
  435: [C`sort(intervals.begin(), intervals.end(),
[](auto& x, auto& y) { return x[0] < y[0]; });`, C`if (s > end) end = e;`],
  452: [C`if (s < x) {`, C`x = s;`],
  739: [C`while (!st.empty() && temps[st.back()] > t) {`, C`ans[j] = i;`],
  901: [C`while (!st.empty() && st.back().first >= price) {`, C`st.pop_back(); span += 1;`],
};
