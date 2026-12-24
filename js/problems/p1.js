import { add, arr, vars, all, rng } from '../trace.js';

const A = 'Array / String', TP = 'Two Pointers', SW = 'Sliding Window';
const V = new Set('aeiouAEIOU');

add({
  n: 1768, slug: 'merge-strings-alternately', title: 'Merge Strings Alternately', topic: A, diff: 'Easy',
  ask: 'Weave two words together, taking one letter from each in turn. Whatever is left of the longer word goes on the end.',
  input: 'a = "abc", b = "pqrs"', idea: 'One index walks both words at once. Each word is only read while the index is still inside it.',
  time: 'O(n + m)', space: 'O(n + m)',
  code: `
def mergeAlternately(a, b):
    out = []
    i = 0
    while i < len(a) or i < len(b):
        if i < len(a): out.append(a[i])
        if i < len(b): out.append(b[i])
        i += 1
    return "".join(out)`,
  run(t) {
    const a = 'abc', b = 'pqrs', out = [];
    t('Two words, one zip', 'We walk both words with a single index `i` and take a letter from each in turn.', 2, arr('a', a), arr('b', b), arr('out', out));
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if (i < a.length) {
        out.push(a[i]);
        t(`Take a[${i}]`, `"${a[i]}" from the first word goes on the end of \`out\`.`, 5, arr('a', a, { ptr: { i }, hi: { [i]: 'on' } }), arr('b', b, { ptr: { i } }), arr('out', out, { hi: { [out.length - 1]: 'ok' } }));
      }
      if (i < b.length) {
        out.push(b[i]);
        const tail = i >= a.length ? ' The first word has run out, so only this word still gives letters.' : '';
        t(`Take b[${i}]`, `"${b[i]}" from the second word follows it.${tail}`, 6, arr('a', a, { ptr: { i } }), arr('b', b, { ptr: { i }, hi: { [i]: 'on' } }), arr('out', out, { hi: { [out.length - 1]: 'ok' } }));
      }
    }
    t('Joined', `Both words are used up. The answer is "${out.join('')}".`, 8, arr('out', out, { hi: all(out.length, 'ok') }));
  },
});

add({
  n: 1071, slug: 'greatest-common-divisor-of-strings', title: 'Greatest Common Divisor of Strings', topic: A, diff: 'Easy',
  ask: 'Find the longest piece of text that, repeated some number of times, builds both strings exactly.',
  input: 's = "ABABAB", t = "ABAB"', idea: 'If a shared building block exists, then s + t and t + s are the same text. Its length is the gcd of the two lengths.',
  time: 'O(n + m)', space: 'O(n + m)',
  code: `
def gcdOfStrings(s, t):
    if s + t != t + s:
        return ""
    g = gcd(len(s), len(t))
    return s[:g]`,
  run(t) {
    const s = 'ABABAB', u = 'ABAB';
    t('Two strings', 'We want one block that tiles both strings with nothing left over.', 1, arr('s', s), arr('t', u));
    t('Glue them both ways', 'If both are made of the same block, the order we glue them in cannot matter. Here `s + t` and `t + s` match letter for letter.', 2, arr('s + t', s + u, { hi: all(10, 'ok') }), arr('t + s', u + s, { hi: all(10, 'ok') }));
    let x = s.length, y = u.length;
    t('Now only lengths matter', `A block exists, so its length must divide both ${x} and ${y}. The longest such length is their gcd.`, 4, vars({ 'len(s)': x, 'len(t)': y }));
    while (y) {
      const r = x % y;
      t('Euclid step', `${x} mod ${y} = ${r}. Keep the smaller number and the remainder.`, 4, vars({ a: y, b: r }));
      [x, y] = [y, r];
    }
    t('Cut the block', `The gcd is ${x}, so the first ${x} letters of \`s\` are the answer: "${s.slice(0, x)}".`, 5, arr('s', s, { hi: rng(0, x - 1, 'ok') }), arr('t', u, { hi: rng(0, x - 1, 'ok') }));
  },
});

add({
  n: 1431, slug: 'kids-with-the-greatest-number-of-candies', title: 'Kids With the Greatest Number of Candies', topic: A, diff: 'Easy',
  ask: 'Each kid has some candies. For each kid, say whether giving them all the extra candies would put them in first place (ties count).',
  input: 'candies = [2, 3, 5, 1, 3], extra = 3', idea: 'Find the current best once. Then each kid is a single comparison against it.',
  time: 'O(n)', space: 'O(n)',
  code: `
def kidsWithCandies(candies, extra):
    best = max(candies)
    return [c + extra >= best for c in candies]`,
  run(t) {
    const c = [2, 3, 5, 1, 3], extra = 3, best = Math.max(...c), ans = [];
    t('The line-up', `Five kids, and ${extra} spare candies to hand to one of them.`, 1, arr('candies', c, { skin: 'candy' }), vars({ extra }));
    t('Find the leader', `The most any kid holds right now is ${best}. That is the bar to reach.`, 2, arr('candies', c, { skin: 'candy', hi: { [c.indexOf(best)]: 'on' } }), vars({ extra, best }));
    c.forEach((x, i) => {
      const ok = x + extra >= best; ans.push(ok ? 'T' : 'F');
      t(`Kid ${i}`, `${x} + ${extra} = ${x + extra}, which is ${ok ? 'at least' : 'below'} ${best}. ${ok ? 'This kid can lead.' : 'Not enough.'}`, 3, arr('candies', c, { skin: 'candy', extra: { [i]: extra }, ptr: { i }, hi: { [i]: ok ? 'ok' : 'bad' } }), arr('answer', ans, { hi: { [i]: ok ? 'ok' : 'bad' } }));
    });
    t('All checked', 'One pass to find the best, one pass to compare.', 3, arr('answer', ans, { hi: Object.fromEntries(ans.map((v, i) => [i, v === 'T' ? 'ok' : 'bad'])) }));
  },
});

add({
  n: 605, slug: 'can-place-flowers', title: 'Can Place Flowers', topic: A, diff: 'Easy',
  ask: 'A flowerbed has some plots planted (1) and some empty (0). Flowers cannot sit next to each other. Can n more be planted?',
  input: 'bed = [1, 0, 0, 0, 0, 1, 0, 0], n = 2', idea: 'Be greedy: plant at the first plot whose neighbours are both empty. Planting early never hurts later options.',
  time: 'O(n)', space: 'O(1)',
  code: `
def canPlaceFlowers(bed, n):
    for i in range(len(bed)):
        left = i == 0 or bed[i-1] == 0
        right = i == len(bed)-1 or bed[i+1] == 0
        if bed[i] == 0 and left and right:
            bed[i] = 1
            n -= 1
    return n <= 0`,
  run(t) {
    const bed = [1, 0, 0, 0, 0, 1, 0, 0]; let n = 2; const planted = {};
    t('The flowerbed', `1 is a flower, 0 is bare soil. We need room for ${n} more.`, 1, arr('bed', bed, { skin: 'flower' }), vars({ n }));
    for (let i = 0; i < bed.length; i++) {
      const left = i === 0 || bed[i - 1] === 0, right = i === bed.length - 1 || bed[i + 1] === 0;
      if (bed[i] === 0 && left && right) {
        bed[i] = 1; n--; planted[i] = 'ok';
        t(`Plant at ${i}`, 'This plot is empty and so are both sides (the edge of the bed counts as empty). Plant here.', 6, arr('bed', bed, { skin: 'flower', ptr: { i }, hi: { ...planted } }), vars({ n }));
      } else {
        const why = bed[i] === 1 ? 'Already a flower here.' : !left ? 'The plot on the left has a flower.' : 'The plot on the right has a flower.';
        t(`Skip ${i}`, why, 5, arr('bed', bed, { skin: 'flower', ptr: { i }, hi: { ...planted, [i]: 'dim' } }), vars({ n }));
      }
    }
    t('Enough room', `\`n\` reached ${n}, so every flower found a place. Answer: true.`, 8, arr('bed', bed, { skin: 'flower', hi: planted }), vars({ n }));
  },
});

add({
  n: 345, slug: 'reverse-vowels-of-a-string', title: 'Reverse Vowels of a String', topic: A, diff: 'Easy',
  ask: 'Reverse only the vowels of a string. Every consonant stays exactly where it is.',
  input: 's = "leetcode"', idea: 'Two pointers close in from the ends. Each skips consonants; when both rest on vowels, swap.',
  time: 'O(n)', space: 'O(n)',
  code: `
def reverseVowels(s):
    s = list(s); V = set("aeiouAEIOU")
    l, r = 0, len(s) - 1
    while l < r:
        if s[l] not in V: l += 1
        elif s[r] not in V: r -= 1
        else:
            s[l], s[r] = s[r], s[l]
            l += 1; r -= 1
    return "".join(s)`,
  run(t) {
    const s = [...'leetcode']; let l = 0, r = s.length - 1; const done = {};
    t('Two ends', 'One pointer starts at each end of the word.', 3, arr('s', s, { ptr: { l, r } }));
    while (l < r) {
      if (!V.has(s[l])) { t('Left skips', `"${s[l]}" is a consonant, so \`l\` moves right.`, 5, arr('s', s, { ptr: { l, r }, hi: { ...done, [l]: 'dim' } })); l++; }
      else if (!V.has(s[r])) { t('Right skips', `"${s[r]}" is a consonant, so \`r\` moves left.`, 6, arr('s', s, { ptr: { l, r }, hi: { ...done, [r]: 'dim' } })); r--; }
      else {
        [s[l], s[r]] = [s[r], s[l]]; done[l] = 'ok'; done[r] = 'ok';
        t('Swap vowels', `Both pointers sit on vowels. Swap them, then step both inward.`, 8, arr('s', s, { ptr: { l, r }, hi: { ...done } }));
        l++; r--;
      }
    }
    t('Pointers met', `Nothing left between them. Result: "${s.join('')}".`, 10, arr('s', s, { hi: done }));
  },
});

add({
  n: 151, slug: 'reverse-words-in-a-string', title: 'Reverse Words in a String', topic: A, diff: 'Medium',
  ask: 'Put the words of a sentence in reverse order, with exactly one space between them and none at the ends.',
  input: 's = "  the sky  is blue "', idea: 'Splitting on whitespace throws the messy spaces away. What is left is a plain list to reverse.',
  time: 'O(n)', space: 'O(n)',
  code: `
def reverseWords(s):
    words = s.split()
    words.reverse()
    return " ".join(words)`,
  run(t) {
    const s = '  the sky  is blue ', w = s.split(' ').filter(Boolean);
    t('Messy spacing', 'The sentence has extra spaces at the start, the end and in the middle.', 1, arr('s', [...s].map((c) => (c === ' ' ? '␣' : c)), { hi: Object.fromEntries([...s].map((c, i) => [i, c === ' ' ? 'dim' : ''])) }));
    t('Split into words', 'Splitting on runs of whitespace keeps only the words.', 2, arr('words', w, { wide: true }));
    let l = 0, r = w.length - 1;
    while (l < r) {
      [w[l], w[r]] = [w[r], w[l]];
      t('Swap the ends', `Swap word ${l} with word ${r}, then move inward.`, 3, arr('words', w, { wide: true, ptr: { l, r }, hi: { [l]: 'on', [r]: 'on' } }));
      l++; r--;
    }
    t('Join with one space', `Result: "${w.join(' ')}".`, 4, arr('words', w, { wide: true, hi: all(w.length, 'ok') }));
  },
});

add({
  n: 238, slug: 'product-of-array-except-self', title: 'Product of Array Except Self', topic: A, diff: 'Medium',
  ask: 'For each position, give the product of every other number in the array. No division allowed.',
  input: 'nums = [1, 2, 3, 4]', idea: 'The answer at i is (product of everything left of i) × (product of everything right of i). Sweep once each way.',
  time: 'O(n)', space: 'O(1) extra',
  code: `
def productExceptSelf(nums):
    n = len(nums); ans = [1] * n
    pre = 1
    for i in range(n):
        ans[i] = pre
        pre *= nums[i]
    suf = 1
    for i in range(n - 1, -1, -1):
        ans[i] *= suf
        suf *= nums[i]
    return ans`,
  run(t) {
    const a = [1, 2, 3, 4], n = a.length, ans = Array(n).fill(1);
    t('Start with ones', 'The answer array starts as all 1s.', 2, arr('nums', a), arr('ans', ans));
    let pre = 1;
    for (let i = 0; i < n; i++) {
      ans[i] = pre;
      t(`Left sweep, i = ${i}`, `Everything left of index ${i} multiplies to ${pre}. Store it, then fold \`nums[${i}]\` into the running product.`, 5, arr('nums', a, { ptr: { i }, hi: rng(0, i - 1, 'on') }), arr('ans', ans, { hi: { [i]: 'ok' } }), vars({ pre: pre * a[i] }));
      pre *= a[i];
    }
    let suf = 1;
    for (let i = n - 1; i >= 0; i--) {
      ans[i] *= suf;
      t(`Right sweep, i = ${i}`, `Everything right of index ${i} multiplies to ${suf}. Multiply it into the stored left product.`, 9, arr('nums', a, { ptr: { i }, hi: rng(i + 1, n - 1, 'on') }), arr('ans', ans, { hi: { [i]: 'ok' } }), vars({ suf: suf * a[i] }));
      suf *= a[i];
    }
    t('Both sides combined', 'Each slot now holds left × right, and its own number was never used.', 11, arr('nums', a), arr('ans', ans, { hi: all(n, 'ok') }));
  },
});

add({
  n: 334, slug: 'increasing-triplet-subsequence', title: 'Increasing Triplet Subsequence', topic: A, diff: 'Medium',
  ask: 'Is there any i < j < k with nums[i] < nums[j] < nums[k]? The three need not be next to each other.',
  input: 'nums = [2, 1, 5, 0, 4, 6]', idea: 'Remember the smallest value seen, and the smallest value that had something smaller before it. Anything bigger than both ends the search.',
  time: 'O(n)', space: 'O(1)',
  code: `
def increasingTriplet(nums):
    first = second = inf
    for x in nums:
        if x <= first: first = x
        elif x <= second: second = x
        else: return True
    return False`,
  run(t) {
    const a = [2, 1, 5, 0, 4, 6]; let f = Infinity, s = Infinity;
    const show = (v) => (v === Infinity ? '∞' : v);
    t('Two thresholds', '`first` is the smallest number so far. `second` is the smallest number that came after something smaller.', 2, arr('nums', a), vars({ first: '∞', second: '∞' }));
    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      if (x <= f) { f = x; t('New smallest', `${x} is the lowest so far, so it becomes \`first\`.`, 4, arr('nums', a, { ptr: { i }, hi: { [i]: 'on' } }), vars({ first: show(f), second: show(s) })); }
      else if (x <= s) { s = x; t('New middle', `${x} is above \`first\` but no bigger than \`second\`. A lower middle is easier to beat, so keep it.`, 5, arr('nums', a, { ptr: { i }, hi: { [i]: 'on' } }), vars({ first: show(f), second: show(s) })); }
      else { t('Third found', `${x} is bigger than \`second\` (${s}), and \`second\` already had a smaller number before it. That makes three. Answer: true.`, 6, arr('nums', a, { ptr: { i }, hi: { [i]: 'ok' } }), vars({ first: show(f), second: show(s) })); return; }
    }
  },
});

add({
  n: 443, slug: 'string-compression', title: 'String Compression', topic: A, diff: 'Medium',
  ask: 'Compress runs of repeated characters in place: write the character, then the run length if it is more than 1. Return the new length.',
  input: 'chars = ["a","a","b","b","c","c","c"]', idea: 'A read pointer measures each run; a write pointer lays down the compressed form behind it. The writer can never overtake the reader.',
  time: 'O(n)', space: 'O(1)',
  code: `
def compress(chars):
    w = i = 0
    while i < len(chars):
        j = i
        while j < len(chars) and chars[j] == chars[i]:
            j += 1
        chars[w] = chars[i]; w += 1
        if j - i > 1:
            for d in str(j - i):
                chars[w] = d; w += 1
        i = j
    return w`,
  run(t) {
    const c = [...'aabbccc']; let w = 0, i = 0;
    t('Read and write', '`i` reads runs. `w` marks where the next compressed character goes.', 2, arr('chars', c, { ptr: { i, w } }));
    while (i < c.length) {
      let j = i; const ch = c[i];
      while (j < c.length && c[j] === ch) j++;
      t('Measure the run', `From index ${i}, "${ch}" repeats ${j - i} time${j - i > 1 ? 's' : ''}.`, 5, arr('chars', c, { ptr: { i, j, w }, hi: rng(i, j - 1, 'on') }));
      c[w++] = ch;
      if (j - i > 1) for (const d of String(j - i)) c[w++] = d;
      t('Write it down', `Write "${ch}"${j - i > 1 ? ` and the count ${j - i}` : ''} at the write pointer.`, 7, arr('chars', c, { ptr: { i: j, w }, hi: rng(0, w - 1, 'ok') }));
      i = j;
    }
    t('New length', `The first ${w} cells hold the compressed text. Return ${w}.`, 12, arr('chars', c, { hi: { ...rng(0, w - 1, 'ok'), ...rng(w, c.length - 1, 'dim') } }), vars({ w }));
  },
});

// ---------- Two Pointers ----------

add({
  n: 283, slug: 'move-zeroes', title: 'Move Zeroes', topic: TP, diff: 'Easy',
  ask: 'Shift every 0 to the end of the array in place, keeping the other numbers in their original order.',
  input: 'nums = [0, 1, 0, 3, 12]', idea: '`w` marks the next slot for a non-zero. Every non-zero the reader finds is swapped into that slot.',
  time: 'O(n)', space: 'O(1)',
  code: `
def moveZeroes(nums):
    w = 0
    for r in range(len(nums)):
        if nums[r] != 0:
            nums[w], nums[r] = nums[r], nums[w]
            w += 1`,
  run(t) {
    const a = [0, 1, 0, 3, 12]; let w = 0;
    t('Reader and writer', '`r` scans every cell. `w` waits at the first slot that still needs a non-zero.', 2, arr('nums', a, { ptr: { w, r: 0 } }));
    for (let r = 0; r < a.length; r++) {
      if (a[r] !== 0) {
        [a[w], a[r]] = [a[r], a[w]];
        t('Swap forward', `\`nums[r]\` is non-zero, so swap it into slot ${w} and advance \`w\`.`, 5, arr('nums', a, { ptr: { w, r }, hi: { [w]: 'ok', [r]: w === r ? 'ok' : 'on' } }));
        w++;
      } else t('Zero, keep reading', 'A zero stays behind for now. Only `r` moves.', 4, arr('nums', a, { ptr: { w, r }, hi: { [r]: 'dim' } }));
    }
    t('Zeroes at the back', 'Everything before `w` is non-zero and in its original order.', 6, arr('nums', a, { hi: { ...rng(0, w - 1, 'ok'), ...rng(w, a.length - 1, 'dim') } }));
  },
});

add({
  n: 392, slug: 'is-subsequence', title: 'Is Subsequence', topic: TP, diff: 'Easy',
  ask: 'Can s be made from t by deleting some letters of t without reordering the rest?',
  input: 's = "abc", t = "ahbgdc"', idea: 'Walk t once. Each time its letter matches the next letter needed from s, tick that one off.',
  time: 'O(m)', space: 'O(1)',
  code: `
def isSubsequence(s, t):
    i = 0
    for ch in t:
        if i < len(s) and s[i] == ch:
            i += 1
    return i == len(s)`,
  run(t) {
    const s = 'abc', u = 'ahbgdc'; let i = 0;
    t('What we need next', '`i` points at the next letter of `s` we still have to find.', 2, arr('s', s, { ptr: { i } }), arr('t', u));
    for (let j = 0; j < u.length; j++) {
      if (i < s.length && s[i] === u[j]) {
        i++;
        t('Match', `"${u[j]}" is the letter we were waiting for. Move \`i\` on.`, 5, arr('s', s, { ptr: { i }, hi: rng(0, i - 1, 'ok') }), arr('t', u, { ptr: { j }, hi: { [j]: 'ok' } }));
      } else t('No match', `"${u[j]}" is not what we need. Skip it.`, 4, arr('s', s, { ptr: { i }, hi: rng(0, i - 1, 'ok') }), arr('t', u, { ptr: { j }, hi: { [j]: 'dim' } }));
    }
    t('All of s found', '`i` reached the end of `s`, so every letter was found in order. Answer: true.', 6, arr('s', s, { hi: all(3, 'ok') }), arr('t', u));
  },
});

add({
  n: 11, slug: 'container-with-most-water', title: 'Container With Most Water', topic: TP, diff: 'Medium',
  ask: 'Pick two vertical lines to form a container with the x-axis. Find the most water any pair can hold.',
  input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]', idea: 'Start as wide as possible. The shorter wall caps the water, so moving the taller wall can only make things worse. Always move the shorter one.',
  time: 'O(n)', space: 'O(1)',
  code: `
def maxArea(h):
    l, r = 0, len(h) - 1
    best = 0
    while l < r:
        best = max(best, (r - l) * min(h[l], h[r]))
        if h[l] < h[r]: l += 1
        else: r -= 1
    return best`,
  run(t) {
    const h = [1, 8, 6, 2, 5, 4, 8, 3, 7]; let l = 0, r = h.length - 1, best = 0, bl = 0, br = 0;
    t('Widest first', 'Begin with the two outermost walls.', 2, arr('height', h, { skin: 'water', ptr: { l, r } }), vars({ best }));
    while (l < r) {
      const area = (r - l) * Math.min(h[l], h[r]);
      if (area > best) { best = area; bl = l; br = r; }
      const moveL = h[l] < h[r];
      t(`Width ${r - l}`, `Water = ${r - l} × min(${h[l]}, ${h[r]}) = ${area}. ${h[l] === h[r] ? 'Both walls are equally tall, so either one may move. The code moves the right one.' : `The ${moveL ? 'left' : 'right'} wall is the shorter one, so it moves.`}`, 5, arr('height', h, { skin: 'water', ptr: { l, r }, win: [l, r], hi: { [l]: 'on', [r]: 'on' } }), vars({ area, best }));
      if (moveL) l++; else r--;
    }
    t('Best container', `The pair at ${bl} and ${br} held the most: ${best}.`, 8, arr('height', h, { skin: 'water', win: [bl, br], hi: { [bl]: 'ok', [br]: 'ok' } }), vars({ best }));
  },
});

add({
  n: 1679, slug: 'max-number-of-k-sum-pairs', title: 'Max Number of K-Sum Pairs', topic: TP, diff: 'Medium',
  ask: 'In one move, remove two numbers that add up to k. How many moves can be made?',
  input: 'nums = [3, 1, 3, 4, 3], k = 6', idea: 'After sorting, a sum that is too small needs a bigger left number, and a sum that is too big needs a smaller right number.',
  time: 'O(n log n)', space: 'O(1)',
  code: `
def maxOperations(nums, k):
    nums.sort()
    l, r = 0, len(nums) - 1
    ops = 0
    while l < r:
        s = nums[l] + nums[r]
        if s == k:
            ops += 1; l += 1; r -= 1
        elif s < k: l += 1
        else: r -= 1
    return ops`,
  run(t) {
    const a = [3, 1, 3, 4, 3], k = 6; let ops = 0; const used = {};
    t('Unsorted', `We want pairs that add to ${k}.`, 1, arr('nums', a), vars({ k }));
    a.sort((x, y) => x - y); let l = 0, r = a.length - 1;
    t('Sort first', 'Sorted, with a pointer at the smallest and the largest.', 2, arr('nums', a, { ptr: { l, r } }), vars({ k, ops }));
    while (l < r) {
      const s = a[l] + a[r];
      if (s === k) { ops++; used[l] = 'ok'; used[r] = 'ok'; t('A pair', `${a[l]} + ${a[r]} = ${k}. Count it and move both pointers in.`, 8, arr('nums', a, { ptr: { l, r }, hi: { ...used } }), vars({ k, ops })); l++; r--; }
      else if (s < k) { t('Too small', `${a[l]} + ${a[r]} = ${s}. We need more, so move \`l\` right.`, 9, arr('nums', a, { ptr: { l, r }, hi: { ...used, [l]: 'on', [r]: 'on' } }), vars({ k, ops })); l++; }
      else { t('Too big', `${a[l]} + ${a[r]} = ${s}. We need less, so move \`r\` left.`, 10, arr('nums', a, { ptr: { l, r }, hi: { ...used, [l]: 'on', [r]: 'on' } }), vars({ k, ops })); r--; }
    }
    t('Pointers met', `No more pairs possible. Answer: ${ops}.`, 11, arr('nums', a, { hi: used }), vars({ ops }));
  },
});

// ---------- Sliding Window ----------

add({
  n: 643, slug: 'maximum-average-subarray-i', title: 'Maximum Average Subarray I', topic: SW, diff: 'Easy',
  ask: 'Among all runs of exactly k neighbouring numbers, find the highest average.',
  input: 'nums = [1, 12, -5, -6, 50, 3], k = 4', idea: 'Sliding the window by one changes the sum by exactly two numbers: one enters, one leaves.',
  time: 'O(n)', space: 'O(1)',
  code: `
def findMaxAverage(nums, k):
    cur = sum(nums[:k])
    best = cur
    for r in range(k, len(nums)):
        cur += nums[r] - nums[r - k]
        best = max(best, cur)
    return best / k`,
  run(t) {
    const a = [1, 12, -5, -6, 50, 3], k = 4; let cur = a.slice(0, k).reduce((x, y) => x + y), best = cur;
    t('First window', `Add up the first ${k} numbers: ${cur}.`, 2, arr('nums', a, { win: [0, k - 1], hi: rng(0, k - 1, 'on') }), vars({ cur, best }));
    for (let r = k; r < a.length; r++) {
      cur += a[r] - a[r - k]; best = Math.max(best, cur);
      t('Slide by one', `${a[r]} enters and ${a[r - k]} leaves. The sum is now ${cur}.`, 5, arr('nums', a, { win: [r - k + 1, r], hi: { ...rng(r - k + 1, r, 'on'), [r]: 'ok', [r - k]: 'bad' } }), vars({ cur, best }));
    }
    t('Divide once', `The best sum was ${best}. Divide by ${k}: ${best / k}.`, 7, arr('nums', a), vars({ best, answer: best / k }));
  },
});

add({
  n: 1456, slug: 'maximum-number-of-vowels-in-a-substring-of-given-length', title: 'Maximum Number of Vowels in a Substring of Given Length', topic: SW, diff: 'Medium',
  ask: 'Find the largest number of vowels in any substring of length k.',
  input: 's = "abciiidef", k = 3', idea: 'Keep a running vowel count. Add one if the entering letter is a vowel, subtract one if the leaving letter was.',
  time: 'O(n)', space: 'O(1)',
  code: `
def maxVowels(s, k):
    V = set("aeiou")
    cur = sum(c in V for c in s[:k])
    best = cur
    for r in range(k, len(s)):
        cur += (s[r] in V) - (s[r - k] in V)
        best = max(best, cur)
    return best`,
  run(t) {
    const s = 'abciiidef', k = 3; const vh = (l, r) => { const o = {}; for (let i = l; i <= r; i++) o[i] = V.has(s[i]) ? 'ok' : 'on'; return o; };
    let cur = [...s.slice(0, k)].filter((c) => V.has(c)).length, best = cur;
    t('First window', `The first ${k} letters contain ${cur} vowel.`, 3, arr('s', s, { win: [0, k - 1], hi: vh(0, k - 1) }), vars({ cur, best }));
    for (let r = k; r < s.length; r++) {
      cur += (V.has(s[r]) ? 1 : 0) - (V.has(s[r - k]) ? 1 : 0); best = Math.max(best, cur);
      t('Slide by one', `"${s[r]}" enters (${V.has(s[r]) ? 'vowel, +1' : 'consonant'}). "${s[r - k]}" leaves (${V.has(s[r - k]) ? 'vowel, −1' : 'consonant'}).`, 6, arr('s', s, { win: [r - k + 1, r], hi: vh(r - k + 1, r) }), vars({ cur, best }));
    }
    t('Best window', `No window held more than ${best} vowels.`, 8, arr('s', s, { win: [3, 5], hi: rng(3, 5, 'ok') }), vars({ best }));
  },
});

const onesWindow = (cfg) => (t) => {
  const a = cfg.a, k = cfg.k; let l = 0, zeros = 0, best = 0, bl = 0, br = -1;
  const col = (l, r) => { const o = {}; for (let i = l; i <= r; i++) o[i] = a[i] ? 'on' : 'bad'; return o; };
  t('Grow from the left', cfg.intro, 2, arr('nums', a, { ptr: { l, r: 0 } }), vars({ zeros, best }));
  for (let r = 0; r < a.length; r++) {
    zeros += a[r] === 0 ? 1 : 0;
    let shrunk = false;
    while (zeros > k) { zeros -= a[l] === 0 ? 1 : 0; l++; shrunk = true; }
    const len = r - l + 1 - cfg.minus;
    if (len > best) { best = len; bl = l; br = r; }
    t(shrunk ? 'Too many zeros, shrink' : a[r] ? 'Extend' : 'Take a zero', shrunk
      ? `The window held ${k + 1} zeros. \`l\` moves right until one zero falls out.`
      : a[r] ? 'A 1 costs nothing. The window grows.' : `This zero fits in the budget (${zeros} of ${k} used).`,
    shrunk ? 6 : 8, arr('nums', a, { ptr: { l, r }, win: [l, r], hi: col(l, r) }), vars({ zeros, [cfg.lenName]: len, best }));
  }
  t('Longest window', cfg.outro(best), 9, arr('nums', a, { win: [bl, br], hi: col(bl, br) }), vars({ best }));
};

add({
  n: 1004, slug: 'max-consecutive-ones-iii', title: 'Max Consecutive Ones III', topic: SW, diff: 'Medium',
  ask: 'You may flip at most k zeros to ones. What is the longest run of ones you can end up with?',
  input: 'nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2', idea: 'Rephrase it: find the longest window that contains at most k zeros.',
  time: 'O(n)', space: 'O(1)',
  code: `
def longestOnes(nums, k):
    l = zeros = best = 0
    for r in range(len(nums)):
        zeros += nums[r] == 0
        while zeros > k:
            zeros -= nums[l] == 0
            l += 1
        best = max(best, r - l + 1)
    return best`,
  run: onesWindow({ a: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k: 2, minus: 0, lenName: 'length', intro: 'The window may hold at most 2 zeros. `r` grows it, `l` shrinks it when it breaks the rule.', outro: (b) => `The widest valid window has ${b} cells. Flip its zeros and you get ${b} ones in a row.` }),
});

add({
  n: 1493, slug: 'longest-subarray-of-1s-after-deleting-one-element', title: "Longest Subarray of 1's After Deleting One Element", topic: SW, diff: 'Medium',
  ask: 'Delete exactly one element. What is the longest run of ones left behind?',
  input: 'nums = [0,1,1,1,0,1,1,0,1]', idea: 'Find the longest window with at most one zero. The deleted element is that zero (or one of the ones), so the answer is the window size minus 1.',
  time: 'O(n)', space: 'O(1)',
  code: `
def longestSubarray(nums):
    l = zeros = best = 0
    for r in range(len(nums)):
        zeros += nums[r] == 0
        while zeros > 1:
            zeros -= nums[l] == 0
            l += 1
        best = max(best, r - l)
    return best`,
  run: onesWindow({ a: [0, 1, 1, 1, 0, 1, 1, 0, 1], k: 1, minus: 1, lenName: 'r − l', intro: 'The window may hold at most one zero, the one we plan to delete.', outro: (b) => `Delete the zero inside this window and ${b} ones remain side by side.` }),
});
