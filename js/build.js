// "Build the code": which lines of each solution are mixed up, and what to say about them. By problem number.
// in: the input (a function, so every run gets a fresh copy). calls: for classes, the calls to make; quiet: calls whose result is not shown.
// out: how to read the answer when it is not simply what the function returns.
// lines: [Python line number (or several), hint, what the code does once this line is in], in the right order. All other lines are already filled in.
// traps: [the line it tries to replace, Java, Python, why it is wrong].
// view: how the scene draws it (see scene() in build-run.js).
// Lines whose order does not matter are never both mixed up. tools/check-build.mjs checks that, and that every trap really fails.
import { arr, graph, rng } from './trace.js';
import { flat, heapOf } from './build-run.js';
import { listOf, treeOf } from './pyrun.js';

const listOut = (_, r) => (r ? flat(r) : r);
const windowK = (name) => [name, (v) => [v.r - v.k + 1, v.r]], windowLR = (name) => [name, (v) => [v.l, v.r]];
const rng1 = (n) => Array.from({ length: n }, (_, i) => i + 1);
const net = (label, nodes, edges, at, o = {}) => (v) => [graph(label, nodes, edges, { ...o, hi: { ...(v.seen ? Object.fromEntries(v.seen.keys().map((k) => [nodes.indexOf(k), 'ok'])) : {}), ...(nodes.includes(v[at]) ? { [nodes.indexOf(v[at])]: 'on' } : {}) } })];

export const BUILD = {
  // ---------- Array / String ----------
  1768: {
    in: () => ['abc', 'pqrs'],
    lines: [
      [2, 'The answer grows letter by letter. Where will you collect it?', 'There is a place for the answer, but nobody fills it.'],
      [4, 'Keep going as long as at least one word still has letters.', 'The loop has no work inside, and i never moves.'],
      [5, 'The first word goes first. Take its letter, if it still has one.', 'Letters come from the first word only, and i is stuck on the first one.'],
      [6, 'Now it is the turn of the second word.', 'Both words give a letter, but always the same one.'],
      [7, 'Both letters are taken. How do you get to the next ones?', 'Both words are woven together, and the rest of the longer one goes on the end.'],
    ],
    traps: [
      [4, 'while (i < a.length() && i < b.length()) {', 'while i < len(a) and i < len(b):', 'This stops as soon as the shorter word ends. The rest of the longer word would be lost.'],
      [7, 'i += 2;', 'i += 2', 'Each round takes one letter from each word, so i moves by one. This skips letters.'],
    ],
  },
  1071: {
    in: () => ['ABABAB', 'ABAB'],
    lines: [
      [2, 'If both are built from the same block, gluing them either way round gives the same text.', 'The code compares both ways of gluing, but does not use the result.'],
      [3, 'The two glued texts differ. What is the answer then?', 'Texts without a shared block are handled. These two do share one, and g is its length.'],
      [5, 'g is the longest length that fits into both. Cut the block from the front.', 'The first g letters build both texts.'],
    ],
    traps: [
      [2, 'if ((s + t).equals(t + s)) {', 'if s + t == t + s:', 'This gives up exactly when a shared block exists.'],
      [5, 'return s.substring(0, Math.min(s.length(), t.length()));', 'return s[:min(len(s), len(t))]', 'The whole shorter text does not have to fit into the longer one. 4 letters do not fill 6.'],
    ],
  },
  1431: {
    in: () => [[2, 3, 5, 1, 3], 3],
    lines: [
      [2, 'What number does a kid have to reach?', 'We know the most candies any kid has. Nobody is compared with it yet.'],
      [3, 'Give each kid the extra candies. Do they reach the best?', 'Each kid gets a yes or a no.'],
    ],
    traps: [
      [2, 'for (int c : candies) best = Math.max(best, c + extra);', 'best = max(candies) + extra', 'Only one kid at a time gets the extra candies. The best must be counted without them.'],
      [3, 'for (int c : candies) ans.add(c + extra > best);', 'return [c + extra > best for c in candies]', 'A kid who reaches exactly the best also counts. This leaves them out.'],
    ],
    view: { skin: { candies: 'candy' } },
  },
  605: {
    in: () => [[1, 0, 0, 0, 0, 1, 0, 0], 2],
    lines: [
      [2, 'Somebody has to walk past every plot.', 'We look at every plot, but only at its left side.'],
      [4, 'The left side is checked. Which other neighbour matters?', 'We know if both sides are free, but nothing is planted.'],
      [5, 'When may you plant? Three things must be true.', 'The right plots are counted, but they stay empty. So some neighbours are counted too.'],
      [6, 'This plot is fine. Plant here.', 'Each flower is planted as early as possible, and n says how many are left.'],
    ],
    traps: [
      [5, 'if (bed[i] == 0) {', 'if bed[i] == 0:', 'An empty plot is not enough. Flowers must not stand next to each other.'],
      [4, 'boolean right = i == bed.length - 1 || bed[i + 1] == 1;', 'right = i == len(bed)-1 or bed[i+1] == 1', 'This is true when the next plot has a flower. We need it to be empty.'],
    ],
    view: { skin: { bed: 'flower' }, hide: ['left', 'right'] },
  },
  345: {
    in: () => ['leetcode'],
    lines: [
      [3, 'Vowels swap from the outside in. Where do the two pointers start?', 'Both pointers are in place, but nothing moves.'],
      [4, 'How long is there still something to swap between them?', 'The loop runs, but nothing inside moves the pointers.'],
      [5, 'The left letter may not be a vowel. What then?', 'The left pointer skips to a vowel and then waits.'],
      [6, 'The same check for the right letter.', 'Both pointers find vowels, but the vowels stay where they are.'],
      [8, 'Both pointers stand on a vowel. Do the swap.', 'The vowels trade places from the outside in.'],
    ],
    traps: [
      [5, 'if (V.indexOf(s[l]) >= 0) l++;', 'if s[l] in V: l += 1', 'This skips the vowels. We want to stop on them.'],
      [8, 's[l] = s[r];', 's[l] = s[r]', 'This copies one vowel over the other. The left one is lost.'],
    ],
    view: { hide: ['V'] },
  },
  151: {
    in: () => ['  the sky  is blue '],
    lines: [
      [2, 'You need whole words, not letters. Get rid of the spaces too.', 'We have the words, still in the old order.'],
      [3, 'The last word should come first.', 'The words are the right way round. They only need to become one text.'],
      [4, 'Make one text again, with a single space between the words.', 'One clean text, last word first.'],
    ],
    traps: [
      [2, 'String[] words = s.split(" ");', 'words = s.split(" ")', 'With double spaces this makes empty words, and they come back as extra spaces.'],
      [4, 'return String.join("", words);', 'return "".join(words)', 'This glues the words together without spaces.'],
    ],
  },
  238: {
    in: () => [[1, 2, 3, 4]],
    lines: [
      [5, 'Every spot first gets the product of everything on its left. That is in pre.', 'Every spot gets pre, but pre never changes.'],
      [6, 'The next spot must also include this number.', 'Every spot holds the product of its left side. The right side is missing.'],
      [8, 'Now collect the right side. From which end do you walk?', 'We walk back from the end, but nothing is written yet.'],
      [9, 'The spot already has its left side. Bring in the right side.', 'Every spot takes in suf, but suf never changes.'],
      [10, 'The next spot to the left must also include this number.', 'Left side times right side, and never the number itself.'],
    ],
    traps: [
      [6, 'pre += nums[i];', 'pre += nums[i]', 'We need a product, so the numbers are multiplied, not added.'],
      [8, 'for (int i = 0; i < n; i++) {', 'for i in range(n):', 'Walking forward collects the left side again. The right side needs the way back.'],
    ],
    view: { hide: ['n'] },
  },
  334: {
    in: () => [[2, 1, 5, 0, 4, 6]],
    lines: [
      [2, 'Keep the smallest number and a second one that beats a smaller one. What do they start with, so that any number is smaller?', 'Both start at infinity, but no number is read.'],
      [3, 'Look at every number once.', 'The numbers go by, and nobody writes anything down.'],
      [4, 'Is this the smallest number so far?', 'first always holds the smallest number so far.'],
      [5, 'It is bigger than first. Can it be the second one?', 'We also keep a second number that has a smaller one before it.'],
      [6, 'The number is bigger than both. What does that mean?', 'A number bigger than both makes three rising numbers.'],
    ],
    traps: [
      [4, 'if (x < first) first = x;', 'if x < first: first = x', 'With two equal numbers, the second copy would land in second. Equal numbers do not rise.'],
      [6, 'else return false;', 'else: return False', 'A number bigger than first and second is exactly what we are looking for.'],
    ],
  },
  443: {
    in: () => [['a', 'a', 'b', 'b', 'c', 'c', 'c']],
    lines: [
      [5, 'j looks ahead. How long does it keep going?', 'The loop compares letters, but j stands still.'],
      [6, 'Same letter again. Move on.', 'j finds the end of the group. Its letter is written, but not how many there were.'],
      [8, 'When do you need to write a number?', 'We never leave the first group, so it is written again and again.'],
      [11, 'This group is done. Where does the next one start?', 'Each group becomes one letter and its count. w is the new length.'],
    ],
    traps: [
      [8, 'if (j - i > 0) {', 'if j - i > 0:', 'This also writes a 1 behind single letters. Those must stay alone.'],
      [11, 'i++;', 'i += 1', 'This starts again in the middle of the same group and counts it twice.'],
    ],
    view: { ptr: { chars: ['i', 'j', 'w'] } },
  },
  // ---------- Two Pointers ----------
  283: {
    in: () => [[0, 1, 0, 3, 12]], out: ([a]) => a,
    lines: [
      [2, 'Where will the first non-zero number go? Keep that spot in a variable.', 'w is ready at the first spot, but nothing moves yet.'],
      [3, 'Something has to look at every number, one after another.', 'r visits every number, but nothing happens to them.'],
      [4, 'Which numbers do we want to move to the front? Check for them.', 'Now the code finds the numbers that are not zero. It still does nothing with them.'],
      [5, 'You found a number that is not zero. Put it into the free spot.', 'Numbers move, but they all go to the same spot and push each other out. What must happen to w?'],
      [6, 'The free spot is filled now. Where is the next one?', 'Zeros at the back, and the order is kept.'],
    ],
    traps: [
      [4, 'if (nums[r] == 0) {', 'if nums[r] == 0:', 'This picks the zeros, so they would all move to the front. We want the numbers that are not zero.'],
      [6, 'w = r;', 'w = r', 'w must point at the next free spot. Jumping to r would skip over zeros and leave them in the middle.'],
    ],
  },
  392: {
    in: () => ['abc', 'ahbgdc'],
    lines: [
      [2, 'Which letter of s are you waiting for first?', 'We wait for the first letter, but nobody reads t.'],
      [3, 'Read the long text, one letter after another.', 'The letters go by, and nobody compares them.'],
      [4, 'Is this the letter you are waiting for?', 'We notice the letter, but keep waiting for the same one.'],
      [5, 'Found it. Which letter do you wait for now?', 'i counts how many letters of s were found in order.'],
      [6, 'When have you found all of them?', 'All letters of s were found in order.'],
    ],
    traps: [
      [4, 'if (i < s.length() && s.charAt(i) != ch) {', 'if i < len(s) and s[i] != ch:', 'This moves on when the letter is wrong. We only move on when it matches.'],
      [6, 'return i > 0;', 'return i > 0', 'Finding one letter is not enough. All letters of s must be found.'],
    ],
  },
  11: {
    in: () => [[1, 8, 6, 2, 5, 4, 8, 3, 7]],
    lines: [
      [2, 'Start with the widest container. Which two walls is that?', 'The two outer walls are chosen, but nothing is measured.'],
      [4, 'How long are there still two different walls?', 'The loop runs, but nothing is measured and nothing moves.'],
      [5, 'How much water fits between the two walls? Keep the best.', 'The outer container is measured, over and over.'],
      [6, 'Which wall holds you back? Say what happens when it is the left one.', 'The left wall moves when it is shorter. Otherwise we are stuck.'],
      [7, 'And if the right wall is the shorter one?', 'Only the shorter wall moves, so no better container is missed.'],
    ],
    traps: [
      [5, 'best = Math.max(best, (r - l) * Math.max(h[l], h[r]));', 'best = max(best, (r - l) * max(h[l], h[r]))', 'Water runs over the shorter wall. The taller one does not help.'],
      [6, 'if (h[l] > h[r]) l++;', 'if h[l] > h[r]: l += 1', 'This throws away the taller wall. The shorter one is the problem.'],
    ],
    view: { skin: { h: 'water' }, win: windowLR('h') },
  },
  1679: {
    in: () => [[3, 1, 3, 4, 3], 6],
    lines: [
      [2, 'Two pointers only work when the numbers are in order.', 'Small numbers are on the left, big ones on the right. No pair is tried yet.'],
      [5, 'How long are there still two different numbers?', 'The loop runs, but no pair is added up.'],
      [6, 'Add up the two numbers at the pointers.', 'We have the sum of one pair, but do nothing with it.'],
      [8, 'The pair fits. Count it, and use neither number again.', 'Fitting pairs are counted. When the sum does not fit, we are stuck.'],
      [9, 'The sum is too small. Which pointer can make it bigger?', 'Too small moves the left pointer, too big moves the right one.'],
    ],
    traps: [
      [8, 'ops++;', 'ops += 1', 'The pointers stay where they are, so the same pair is counted forever.'],
      [9, '} else if (s > k) l++;', 'elif s > k: l += 1', 'The sum is already too big. Moving left up makes it even bigger.'],
    ],
  },
  // ---------- Sliding Window ----------
  643: {
    in: () => [[1, 12, -5, -6, 50, 3], 4],
    lines: [
      [2, 'Start with the first window. What is its sum?', 'We know the first window. It is not kept as the best yet.'],
      [3, 'So far there is only one window. So what is the best?', 'The first window is the best so far. The others are not tried.'],
      [4, 'Slide the window. Which numbers can come in on the right?', 'r walks on, but the sum stays the same.'],
      [5, 'One number comes in, one goes out. How does the sum change?', 'The sum follows the window, but the best is not updated.'],
      [6, 'Is this window better than the best one?', 'The biggest sum wins, and dividing by k gives the average.'],
    ],
    traps: [
      [5, 'cur += nums[r];', 'cur += nums[r]', 'The number that leaves the window must go too. Otherwise the window only grows.'],
      [6, 'best = Math.max(best, nums[r]);', 'best = max(best, nums[r])', 'This compares with a single number. We need the sum of the window.'],
    ],
    view: { win: windowK('nums') },
  },
  1456: {
    in: () => ['abciiidef', 3],
    lines: [
      [3, 'Start with the first window. How many vowels does it have?', 'The first window is counted. It is not kept as the best yet.'],
      [4, 'So far there is only one window. So what is the best?', 'The first window is the best so far. The others are not tried.'],
      [5, 'Slide the window. Which letters can come in on the right?', 'r walks on, but the count stays the same.'],
      [6, 'One letter comes in, one goes out. How does the count change?', 'The count follows the window, but the best is not updated.'],
      [7, 'Is this window better than the best one?', 'The window with the most vowels wins.'],
    ],
    traps: [
      [6, 'if (V.indexOf(s.charAt(r)) >= 0) cur++;', 'cur += (s[r] in V)', 'The letter that leaves the window may be a vowel too. It would still be counted.'],
      [7, 'best = cur;', 'best = cur', 'This keeps the last window, not the best one.'],
    ],
    view: { win: windowK('s'), hide: ['V'] },
  },
  1004: {
    in: () => [[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2],
    lines: [
      [3, 'The window grows on the right, one number at a time.', 'The window takes in everything. Nobody counts the zeros.'],
      [4, 'Each zero in the window costs one flip. Count them.', 'The zeros are counted, but nobody stops at k.'],
      [5, 'When does the window have to get smaller?', 'The left side moves, but the zeros that leave are still counted.'],
      [6, 'The left number leaves the window. Was it a zero?', 'The window never holds more than k zeros. Its size is not written down.'],
      [8, 'The window is fine now. How long is it?', 'The longest window with at most k zeros wins.'],
    ],
    traps: [
      [5, 'while (zeros > 0) {', 'while zeros > 0:', 'We may flip k zeros, so up to k of them are allowed in the window.'],
      [8, 'best = Math.max(best, r - l);', 'best = max(best, r - l)', 'From l to r there are r - l + 1 numbers. This is one short.'],
    ],
    view: { win: windowLR('nums') },
  },
  1493: {
    in: () => [[0, 1, 1, 1, 0, 1, 1, 0, 1]],
    lines: [
      [3, 'The window grows on the right, one number at a time.', 'The window takes in everything. Nobody counts the zeros.'],
      [4, 'You may delete one zero. Count the zeros in the window.', 'The zeros are counted, but nobody stops at one.'],
      [5, 'When does the window have to get smaller?', 'The left side moves, but the zeros that leave are still counted.'],
      [6, 'The left number leaves the window. Was it a zero?', 'The window never holds more than one zero. Its size is not written down.'],
      [8, 'One number in the window is deleted. How many are left?', 'The longest window with at most one zero wins, minus the deleted number.'],
    ],
    traps: [
      [5, 'while (zeros > 0) {', 'while zeros > 0:', 'One zero may stay. It is the one we delete.'],
      [8, 'best = Math.max(best, r - l + 1);', 'best = max(best, r - l + 1)', 'One number must be deleted, even if there is no zero. So it is one less.'],
    ],
    view: { win: windowLR('nums') },
  },
  // ---------- Prefix Sum ----------
  1732: {
    in: () => [[-5, 1, 5, 0, -7]],
    lines: [
      [2, 'The biker starts at height 0. What is the highest point so far?', 'We start at height 0, but do not ride.'],
      [3, 'Ride every part of the road.', 'We see every climb, but the height does not change.'],
      [4, 'This part goes up or down. Where are you now?', 'The height is right at every point. The highest one is not kept.'],
      [5, 'Is this the highest point so far?', 'The highest point is remembered.'],
      [6, 'What do we want to know?', 'The highest point of the ride.'],
    ],
    traps: [
      [4, 'alt = g;', 'alt = g', 'A gain is a change. It has to be added to the height you already have.'],
      [5, 'best = alt;', 'best = alt', 'This keeps the last height, not the highest.'],
    ],
  },
  724: {
    in: () => [[1, 7, 3, 6, 5, 6]],
    lines: [
      [2, 'If you know the sum of everything, you never have to add up the right side.', 'We know the total, but no spot is tried.'],
      [4, 'Try every spot as the middle.', 'We stand on every spot, but do not check anything.'],
      [5, 'The right side is the total minus the left side minus this number. When is it balanced?', 'We compare, but the left side is always 0.'],
      [6, 'Both sides are equal. What is the answer?', 'We could answer now, but the left side is always 0.'],
      [7, 'Before you move on, this number joins the left side.', 'The left side grows, and the right side follows from the total.'],
    ],
    traps: [
      [5, 'if (left == total - left) {', 'if left == total - left:', 'The number in the middle belongs to neither side. It has to be taken away too.'],
      [7, 'left = nums[i];', 'left = x', 'The left side is the sum of all numbers before, not only the last one.'],
    ],
  },
  // ---------- Hash Map / Set ----------
  2215: {
    in: () => [[1, 2, 3], [2, 4, 6]],
    lines: [
      [2, 'How can you look up quickly whether a number is in the other list?', 'Both lists are sets now, without doubles. Nothing is compared yet.'],
      [3, 'What is only in A? And what is only in B?', 'Each side keeps only what the other one does not have.'],
    ],
    traps: [
      [3, 'return List.of(onlyB, onlyA);', 'return [list(B - A), list(A - B)]', 'The numbers are right, but the order is not. The first list comes first.'],
      [3, 'return List.of(new ArrayList<>(A), new ArrayList<>(B));', 'return [list(A), list(B)]', 'This also keeps the numbers that are in both lists.'],
    ],
  },
  1207: {
    in: () => [[1, 2, 2, 1, 1, 3]],
    lines: [
      [2, 'First you need to know how often each number appears.', 'Every number is counted. The counts are not compared.'],
      [4, 'Now only the counts matter. Look at each one.', 'We look at every count, but remember nothing.'],
      [5, 'You have seen this count before. What does that mean?', 'We would notice a double, but nothing is ever written down.'],
      [6, 'This count is new. Remember it for later.', 'No count appears twice, so the answer is yes.'],
    ],
    traps: [
      [4, 'for (int c : count.keySet()) {', 'for c in count:', 'These are the numbers themselves. They are always different. We need how often they appear.'],
      [5, 'if (seen.contains(c)) return true;', 'if c in seen: return True', 'A count that appears twice means the answer is no.'],
    ],
  },
  1657: {
    in: () => ['cabbba', 'abbccc'],
    lines: [
      [2, 'The order of the letters does not matter. So what does?', 'Every letter is counted in both words.'],
      [3, 'Both words must use the same letters. Check if they do not.', 'We compare which letters are used, but do not act on it.'],
      [4, 'One word has a letter the other one never uses. What is the answer?', 'Words with different letters are ruled out.'],
      [5, 'Letters may trade their counts. So how do you compare the counts?', 'The same letters, and the same counts in some order.'],
    ],
    traps: [
      [3, 'if (a.length() == b.length()) {', 'if len(a) == len(b):', 'The same length is no reason to say no.'],
      [5, 'return Arrays.equals(ca, cb);', 'return ca == cb', 'Letters may trade their counts, so sort the counts before you compare.'],
    ],
  },
  2352: {
    in: () => [[[3, 2, 1], [1, 7, 6], [2, 7, 7]]],
    lines: [
      [2, 'Remember every row, and how often it appears.', 'All rows are remembered. No column is looked up.'],
      [4, 'Now look at every column.', 'We walk through the columns, but do not count.'],
      [5, 'How many rows look exactly like this column?', 'Every column that matches a row is counted.'],
      [6, 'What did you count?', 'The number of equal pairs.'],
    ],
    traps: [
      [4, 'for (int[] col : grid) {', 'for col in grid:', 'These are the rows again. Every row is equal to itself, so all of them would count.'],
      [5, 'ans++;', 'ans += 1', 'This counts every column, even one without a matching row.'],
    ],
    view: { grid: ['grid'] },
  },
  // ---------- Stack ----------
  2390: {
    in: () => ['leet**cod*e'],
    lines: [
      [2, 'A star removes the last letter. What is good at giving back the last thing?', 'The stack is ready, but empty.'],
      [3, 'Read the text, one character after another.', 'The characters go by. None is kept.'],
      [4, 'A star comes. What happens to the letter before it?', 'The star wants to remove a letter, but none was ever kept.'],
      [5, 'It is a normal letter. Keep it.', 'Letters go on the stack, and a star takes the last one off.'],
      [6, 'The letters that are left are the answer. Make a text out of them.', 'Only the letters no star removed are left.'],
    ],
    traps: [
      [4, "if (ch == '*') st.append(ch);", 'if ch == "*": st.append(ch)', 'A star is not a letter. It must remove one, not join them.'],
      [5, 'else st.deleteCharAt(st.length() - 1);', 'else: st.pop()', 'A normal letter does not remove anything. It is kept.'],
    ],
  },
  735: {
    in: () => [[8, -8, 5, 10, -12, 3]],
    lines: [
      [5, 'When do two rocks crash? The new one flies left, and the last one flies right.', 'A crash would be noticed, but nobody explodes.'],
      [6, 'The rock on the stack is smaller. What happens to it?', 'Smaller rocks would explode. Equal and bigger ones are still missing.'],
      [7, 'Both rocks are the same size. What happens?', 'Equal rocks would both explode. A bigger rock on the stack is still missing.'],
      [8, 'The rock on the stack is bigger. What happens to the new one?', 'All crashes are handled, but no rock ever joins the stack.'],
      [9, 'The new rock survived everything. Where does it go?', 'Only rocks that survived are on the stack.'],
    ],
    traps: [
      [6, 'if (st.peek() > -a) st.pop();', 'if st[-1] > -a: st.pop()', 'This blows up the bigger rock. The smaller one explodes.'],
      [9, 'st.push(a);', 'st.append(a)', 'This also keeps rocks that have just exploded.'],
    ],
    view: { skin: { asteroids: 'rock', st: 'rock' }, hide: ['a'] },
  },
  394: {
    in: () => ['3[a2[c]]'],
    lines: [
      [4, 'A number tells how often to repeat. It can have more than one digit.', 'Numbers are read. Everything else is ignored.'],
      [5, 'A bracket opens. Something new starts here.', 'The opening bracket is noticed, but nothing is saved.'],
      [6, 'Save what you have so far, then start fresh inside the bracket.', 'The outer text waits on the stack while we work inside.'],
      [[8, 9], 'A bracket closes. Get the saved text back and repeat what was inside.', 'The brackets work, but the letters are still missing.'],
      [10, 'It is a normal letter. Where does it go?', 'The inside is repeated first, then what is around it.'],
    ],
    traps: [
      [4, "if (Character.isDigit(ch)) k = ch - '0';", 'if ch.isdigit(): k = int(ch)', 'With 12 this only keeps the 2. The digits before it must stay.'],
      [[8, 9], 'cur = cur.repeat(counts.pop()) + texts.pop();', 'prev, n = st.pop()\ncur = cur * n + prev', 'The saved text was there first. It belongs in front.'],
    ],
    view: { hide: ['prev', 'n', 'ch'] },
  },
  // ---------- Queue ----------
  933: {
    calls: [['ping', 1], ['ping', 100], ['ping', 3001], ['ping', 3002]],
    lines: [
      [5, 'A new call comes in. Where does it go?', 'Every call is stored, but nobody counts.'],
      [6, 'Which calls are too old? The oldest one is at the front.', 'Old calls are noticed, but they stay. So this never ends.'],
      [7, 'The oldest call is too old. Throw it out.', 'Only calls from the last 3000 ms stay in the queue.'],
      [8, 'Everything that is still in the queue counts.', 'The queue only holds recent calls, so its size is the answer.'],
    ],
    traps: [
      [6, 'if (q.peekFirst() < t - 3000) {', 'if self.q[0] < t - 3000:', 'This throws out one old call at most. There can be many.'],
      [7, 'q.pollLast();', 'self.q.pop()', 'The oldest call is at the front. This throws out the newest one.'],
    ],
  },
  649: {
    in: () => ['RDDR'],
    lines: [
      [5, 'How long does the fight go on?', 'Nobody votes, so the fight never ends.'],
      [6, 'The next senator of each party steps forward.', 'Two senators step forward, and both are gone.'],
      [7, 'The one who comes first bans the other. What if that is R?', 'An R who wins comes back in the next round.'],
      [8, 'And if D comes first?', 'The winner always comes back behind everyone else.'],
      [9, 'One queue is empty now. Who won?', 'The party that still has senators wins.'],
    ],
    traps: [
      [5, 'if (!R.isEmpty() && !D.isEmpty()) {', 'if R and D:', 'One fight is not enough. It goes on until one party is gone.'],
      [7, 'if (r > d) R.add(r + n);', 'if r > d: R.append(r + n)', 'The smaller position votes first, so the smaller one wins.'],
    ],
    view: { hide: ['n', 'i', 'c'] },
  },
  // ---------- Linked List ----------
  2095: {
    in: () => [listOf([1, 3, 4, 7, 1, 2, 6])], out: listOut,
    lines: [
      [3, 'One pointer walks, the other runs. The runner gets a head start, so the walker stops just before the middle.', 'Both pointers are ready, but nobody moves.'],
      [4, 'How long can the runner still jump two nodes?', 'slow walks on, but fast stands still.'],
      [6, 'The runner is twice as fast.', 'When fast reaches the end, slow stands just before the middle.'],
      [7, 'You stand just before the middle. How do you take it out?', 'The chain skips the middle node.'],
    ],
    traps: [
      [3, 'ListNode slow = head, fast = head;', 'slow, fast = head, head', 'Without the head start, slow stops on the middle node. We must stop one node earlier.'],
      [7, 'slow.next = fast;', 'slow.next = fast', 'fast is far ahead at the end. This would cut out much more than one node.'],
    ],
  },
  328: {
    in: () => [listOf([1, 2, 3, 4, 5])], out: listOut,
    lines: [
      [4, 'You will need the first even node again at the end.', 'The start of the even chain is remembered.'],
      [5, 'How long are there still nodes to sort?', 'The loop runs, but no arrow changes.'],
      [6, 'The next odd node comes right after the even one. Link it, then step onto it.', 'The odd nodes are linked. The even ones are not.'],
      [7, 'Now the same for the even node.', 'There are two chains now: odd and even.'],
      [8, 'Both chains are ready. How do you join them?', 'The odd chain first, then the even chain.'],
    ],
    traps: [
      [5, 'while (even != null) {', 'while even:', 'The last even node may have nothing behind it. Then there is no next odd node to link.'],
      [8, 'odd.next = even;', 'odd.next = even', 'even has walked to the end by now. We need the start of the even chain.'],
    ],
  },
  206: {
    in: () => [listOf([1, 2, 3, 4, 5])], out: listOut,
    lines: [
      [2, 'You need the node you are on, and the one before it. What is before the first node?', 'We stand on the first node, with nothing behind us.'],
      [3, 'How long is there still a node to turn?', 'The loop runs, but we never leave the first node.'],
      [4, 'You are about to turn the arrow. What would get lost?', 'The next node is safe, but no arrow turns.'],
      [5, 'Now turn the arrow of this node.', 'The first arrow is turned, but we do not walk on.'],
      [6, 'Both pointers move one node further.', 'Every arrow points back, so the last node is the new start.'],
    ],
    traps: [
      [5, 'cur.next = nxt;', 'cur.next = nxt', 'The arrow already points to the next node. It must point back.'],
      [6, 'cur = nxt; prev = cur;', 'cur = nxt; prev = cur', 'cur has already moved, so prev lands on the same node. The turned part is lost.'],
    ],
  },
  2130: {
    in: () => [listOf([1, 4, 2, 6, 3, 5])],
    lines: [
      [3, 'One pointer walks, the other runs. How long can the runner still jump?', 'The loop runs, but nobody moves.'],
      [4, 'slow makes one step. And fast?', 'slow stands on the first node of the second half.'],
      [6, 'The second half has to be turned round. How long is there a node left?', 'The loop runs, but no arrow turns.'],
      [7, 'Turn the arrow of this node and walk on.', 'The second half runs backwards now, starting at the last node.'],
      [10, 'The two pointers stand on twins. Add them up and keep the best.', 'Every pair of twins is added up, from the outside in.'],
    ],
    traps: [
      [4, 'slow = slow.next; fast = fast.next;', 'slow = slow.next; fast = fast.next', 'Both would reach the end together. slow only stops in the middle if fast is twice as fast.'],
      [10, 'best = head.val + prev.val;', 'best = head.val + prev.val', 'This keeps the last pair, not the best one.'],
    ],
  },
  // ---------- Binary Tree · DFS ----------
  104: {
    in: () => [treeOf([3, 9, 20, null, null, 15, 7])],
    lines: [
      [2, 'When does the way down end? How deep is nothing?', 'An empty spot has depth 0. The nodes do not ask below yet.'],
      [[3, 4], 'Let the two sides find out how deep they are.', 'Every node asks both sides, but never answers.'],
      [5, 'The deeper side counts. And this node itself?', 'Each node takes the deeper side and adds one for itself.'],
    ],
    traps: [
      [5, 'return Math.max(l, r);', 'return max(l, r)', 'The node itself is a level too. Without it, everything stays 0.'],
      [5, 'return 1 + Math.min(l, r);', 'return 1 + min(l, r)', 'This follows the shorter side. We look for the longest way down.'],
    ],
  },
  872: {
    in: () => [treeOf([1, 2, 3, 4, 5]), treeOf([7, 4, 8, null, null, 5, 3])],
    lines: [
      [3, 'You may step off the tree. What do you do then?', 'Stepping off the tree is safe now.'],
      [4, 'How do you know a node is a leaf?', 'Leaves are found, but not written down.'],
      [5, 'It is a leaf. Remember its number.', 'Both trees write down their leaves, but nobody compares them.'],
      [9, 'You can get the leaves of a tree. What is left to do?', 'Both trees have the same leaves in the same order.'],
    ],
    traps: [
      [4, 'if (node.left == null || node.right == null) {', 'if not node.left or not node.right:', 'A node with one child is not a leaf. Both sides must be empty.'],
      [9, 'return r1.equals(r2);', 'return r1 == r2', 'This compares the trees themselves. Only their leaves have to be the same.'],
    ],
  },
  1448: {
    in: () => [treeOf([3, 1, 4, 3, null, 1, 5])],
    lines: [
      [3, 'You may step off the tree. How many good nodes are there?', 'An empty spot counts as 0. The nodes are not judged yet.'],
      [4, 'When is a node good? Compare it with the biggest number on the way down.', 'Each node knows if it is good, but does not tell.'],
      [6, 'Count this node if it is good, and everything below it.', 'Every node adds itself and both sides. Nobody has started at the root yet.'],
      [7, 'Start at the root. There is no biggest number yet, so what do you pass on?', 'A node counts when nothing above it is bigger.'],
    ],
    traps: [
      [4, 'int good = node.val > mx ? 1 : 0;', 'good = node.val > mx', 'A node with the same number as the biggest one is still good.'],
      [6, 'return dfs(node.left, mx) + dfs(node.right, mx);', 'return dfs(node.left, mx) + dfs(node.right, mx)', 'This forgets to count the node itself, so the sum is always 0.'],
    ],
  },
  437: {
    in: () => [treeOf([10, 5, -3, 3, 2, null, 11, 3, -2, null, 1]), 8],
    lines: [
      [5, 'cur is the sum from the root down to here. This node belongs to it.', 'Each node knows its sum from the root, but nobody looks for paths.'],
      [6, 'If the sum here is cur, which earlier sum leaves exactly the target between them?', 'We look back for a matching sum, but no sum is ever remembered.'],
      [7, 'The nodes below will need this sum. Remember it.', 'The sum is remembered, but we do not go further down.'],
      [8, 'Add what both sides find.', 'All paths down are found, but sums of other branches stay behind.'],
      [9, 'You leave this node. What must the other branches not see?', 'Each branch only sees the sums above it.'],
    ],
    traps: [
      [5, 'cur = node.val;', 'cur = node.val', 'This forgets everything above. The sum has to grow on the way down.'],
      [6, 'int ans = seen.getOrDefault(cur + target, 0);', 'ans = seen[cur + target]', 'We need an earlier sum that is smaller by the target, not bigger.'],
    ],
  },
  1372: {
    in: () => [treeOf([1, 1, 1, null, 1, null, null, null, null, 1, 1])],
    lines: [
      [5, 'You may step off the tree. What do you do then?', 'Stepping off the tree is safe now.'],
      [[7, 8], 'A step to the left continues a zigzag that came from the right. And the other way round.', 'Every turn makes the zigzag one longer. Nobody has started yet.'],
      [9, 'Start at the root. How long are the zigzags there?', 'Each step switches sides, and the longest zigzag is kept.'],
    ],
    traps: [
      [[7, 8], 'dfs(node.left, right, 0);\ndfs(node.right, 0, left);', 'dfs(node.left, right, 0)\ndfs(node.right, 0, left)', 'Each step makes the zigzag one longer. This never counts the step.'],
      [[7, 8], 'dfs(node.left, left + 1, 0);\ndfs(node.right, 0, right + 1);', 'dfs(node.left, left + 1, 0)\ndfs(node.right, 0, right + 1)', 'This counts straight lines. A zigzag has to change sides at every step.'],
    ],
  },
  236: {
    in: () => { const r = treeOf([3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]); return [r, r.a.left.a.left, r.a.left.a.right.a.right]; },
    lines: [
      [2, 'Three times you can stop right here. When?', 'We know when to stop, but give nothing back.'],
      [3, 'You found one of the two, or nothing. Tell the node above.', 'A found node is reported, but nobody looks below the root.'],
      [[4, 5], 'Let both sides look for the two nodes.', 'Both sides report what they found, but the node does nothing with it.'],
      [6, 'One was found on the left and one on the right. What does that mean?', 'A node that hears from both sides is the answer. It does not get passed up yet.'],
      [7, 'Only one side found something. Pass it on.', 'The first node that hears from both sides is the answer.'],
    ],
    traps: [
      [6, 'if (l != null || r != null) return root;', 'if l or r: return root', 'One side is not enough. This would send the answer all the way up to the top.'],
      [7, 'return root;', 'return root', 'This says the node itself was found, even when it has nothing to do with it.'],
    ],
  },
  // ---------- Binary Tree · BFS ----------
  199: {
    in: () => [treeOf([1, 2, 3, 4, 5, null, null, 7])],
    lines: [
      [3, 'How long are there still nodes to visit?', 'We visit nodes, but the children never join.'],
      [4, 'The queue holds one whole level. Which node do you see from the right?', 'The root is seen. The levels below never come.'],
      [5, 'Handle exactly the nodes of this level, before the next one starts.', 'A level is taken out as a whole, but no children join.'],
      [7, 'The children form the next level. Who comes first?', 'Only left children join, so half of the tree is missing.'],
      [8, 'And the other child?', 'The last node of each level is the one you see.'],
    ],
    traps: [
      [4, 'ans.add(q.peekFirst().val);', 'ans.append(q[0].val)', 'The first node of a level is the one you see from the left.'],
      [8, 'else if (node.right != null) q.add(node.right);', 'elif node.right: q.append(node.right)', 'A node can have two children. This would skip the right one.'],
    ],
    view: { hide: ['root'] },
  },
  1161: {
    in: () => [treeOf([1, 7, 0, 7, -8])],
    lines: [
      [4, 'How long are there still nodes to visit?', 'The levels are counted, but nobody takes nodes out of the queue.'],
      [6, 'A new level starts. What is its sum so far?', 'The sum starts at 0, but no node is added.'],
      [7, 'Handle exactly the nodes of this level, before the next one starts.', 'The loop runs, but the nodes stay in the queue.'],
      [8, 'Take the next node and add its number.', 'Every level is added up. No level is chosen.'],
      [11, 'The level is done. Is its sum the biggest so far?', 'The level with the biggest sum wins. A tie goes to the upper level.'],
    ],
    traps: [
      [8, 'TreeNode node = q.poll(); s++;', 'node = q.popleft(); s += 1', 'This counts the nodes. We want the sum of their numbers.'],
      [11, 'if (s >= best) { best = s; ans = level; }', 'if s >= best: best, ans = s, level', 'When two levels have the same sum, the upper one must win. This takes the lower one.'],
    ],
    view: { hide: ['root'] },
  },
  // ---------- Binary Search Tree ----------
  700: {
    in: () => [treeOf([8, 4, 12, 2, 6, 10, 14]), 6],
    lines: [
      [2, 'How long do you keep looking? Two things can stop you.', 'We look at the root forever.'],
      [3, 'Small numbers are on the left, big ones on the right. Where do you go?', 'Each step throws away half of the tree.'],
    ],
    traps: [
      [2, 'while (root != null && root.val == val) {', 'while root and root.val == val:', 'This walks on when the number is found, and stops when it is not.'],
      [3, 'root = val < root.val ? root.right : root.left;', 'root = root.right if val < root.val else root.left', 'Smaller numbers are on the left, not on the right.'],
    ],
  },
  450: {
    in: () => [treeOf([5, 3, 6, 2, 4, null, 7]), 3], out: (_, r) => heapOf(r).items,
    lines: [
      [3, 'The key is smaller than this node. Where is it?', 'We go left for small keys. Nothing is deleted yet.'],
      [4, 'And if the key is bigger?', 'We reach the node. One with two children cannot be deleted yet.'],
      [8, 'The node has two children. The next bigger number takes its place. On which side is it?', 'We step to the right side, but maybe not far enough.'],
      [9, 'The smallest number on that side is what you want. Which way?', 'The next bigger number is found and taken out, but the node still has its old one.'],
      [10, 'Put that number into this node.', 'The next bigger number takes the place, and its old node is removed.'],
    ],
    traps: [
      [3, 'if (key < root.val) root.right = deleteNode(root.right, key);', 'if key < root.val: root.right = deleteNode(root.right, key)', 'Smaller keys are on the left side.'],
      [8, 'TreeNode succ = root.left;', 'succ = root.left', 'The next bigger number is on the right side. On the left, everything is smaller.'],
    ],
  },
  // ---------- Graphs · DFS ----------
  841: {
    in: () => [[[1], [2, 3], [], [0]]],
    lines: [
      [4, 'How long are there still rooms to visit?', 'The loop runs, but nobody enters a room.'],
      [5, 'Go into the next room.', 'We enter the first room, but leave the keys there.'],
      [6, 'You are in the room. What do you find there?', 'We see every key, but do not use any.'],
      [7, 'Not every key helps. Which ones do?', 'New rooms are visited, but nobody writes down that we were there.'],
      [8, 'Remember that this room is taken care of.', 'Every room is visited once. All of them can be opened.'],
    ],
    traps: [
      [5, 'int room = stack.peek();', 'room = stack[-1]', 'This only looks at the room and leaves it on the list. We would enter it forever.'],
      [7, 'if (seen.contains(key)) {', 'if key in seen:', 'These are the rooms you already know. You want the new ones.'],
    ],
    view: { hide: ['rooms'], more: net('rooms', [0, 1, 2, 3], [[0, 1], [1, 2], [1, 3], [3, 0]], 'room', { skin: 'room', directed: true }) },
  },
  547: {
    in: () => [[[1, 1, 0, 0, 0], [1, 1, 1, 0, 0], [0, 1, 1, 0, 0], [0, 0, 0, 1, 1], [0, 0, 0, 1, 1]]],
    lines: [
      [4, 'You arrive in a city. What do you do first?', 'A city can be marked, but nobody starts the tour.'],
      [5, 'Which cities could be connected to this one?', 'The city would look at all others, but do nothing.'],
      [6, 'There is a road, and you have not been there yet.', 'New neighbours are found, but not visited.'],
      [7, 'Go there and do the same again.', 'One call visits a whole province. Nobody makes that call yet.'],
      [9, 'This city was never reached. What does that mean?', 'Every city that was not reached starts a new province.'],
    ],
    traps: [
      [6, 'if (M[i][j] == 1 || !seen[j]) {', 'if M[i][j] or j not in seen:', 'Both must be true. This also goes back to cities you already know, forever.'],
      [9, 'if (seen[i]) {', 'if i in seen:', 'A city you already know belongs to a province you have counted.'],
    ],
    view: { hide: ['M', 'n'], more: net('cities', [0, 1, 2, 3, 4], [[0, 1], [1, 2], [3, 4]], 'i') },
  },
  1466: {
    in: () => [6, [[0, 1], [1, 3], [2, 3], [4, 0], [4, 5]]],
    lines: [
      [4, 'The road goes from a to b. Going that way leads away from city 0. What does it cost?', 'Every road can be used both ways, but only one way costs a flip.'],
      [7, 'You arrive in a city. How many flips have you counted here?', 'The cost starts at 0, but we do not look at any road.'],
      [8, 'Look at every road that touches this city.', 'We see the roads, but do not take them.'],
      [9, 'One of the roads is where you came from.', 'We know which roads lead further, but do not count.'],
      [10, 'Count this road if it must be turned, and everything behind it.', 'Every road that points away from city 0 is counted once.'],
    ],
    traps: [
      [4, 'g.get(c[0]).add(new int[] {c[1], 0});', 'g[a].append((b, 0))', 'This road points away from city 0, so it must be turned. That costs 1.'],
      [10, 'cost += e[1];', 'cost += away', 'This only counts the roads at city 0. The cities behind it are never visited.'],
    ],
    view: { hide: ['g', 'connections', 'n', 'away', 'v', 'a', 'b'], more: net('roads', [0, 1, 2, 3, 4, 5], [[0, 1], [1, 3], [2, 3], [4, 0], [4, 5]], 'u', { directed: true }) },
  },
  399: {
    in: () => [[['a', 'b'], ['b', 'c']], [2, 3], [['a', 'c'], ['c', 'a'], ['a', 'x']]],
    lines: [
      [6, 'You do not know this letter at all. What is the answer?', 'Unknown letters give -1. So far everything does.'],
      [7, 'You arrived. What is a letter divided by itself?', 'We know when we have arrived, but nobody walks.'],
      [10, 'Do not walk back to where you have been.', 'New letters are noticed, but not visited.'],
      [11, 'Ask from there how to reach the target.', 'We walk all the way, but bring no answer back.'],
      [12, 'The way worked. How do you put the pieces together?', 'The numbers on the way are multiplied.'],
    ],
    traps: [
      [7, 'if (u.equals(target)) return 0;', 'if u == target: return 0', 'A number divided by itself is 1. With 0, every product becomes 0.'],
      [12, 'if (r != -1) return r;', 'if r != -1: return r', 'This forgets the step you just made. Its number must be multiplied in.'],
    ],
    view: { hide: ['g', 'equations', 'values', 'queries', 'a', 'b', 'w', 'v'], more: net('a / b = 2, b / c = 3', ['a', 'b', 'c'], [[0, 1, '×2'], [1, 2, '×3']], 'u', { directed: true }) },
  },
  // ---------- Graphs · BFS ----------
  1926: {
    in: () => [['+++++', '...++', '++..+', '++.++'].map((r) => [...r]), [3, 2]],
    lines: [
      [6, 'Which field do you visit next? The one that has waited longest.', 'The first field is taken out, but we never look around.'],
      [8, 'From one field you can go four ways. Work out where this step leads.', 'We look at all four neighbours, but do not check them.'],
      [9, 'Is the new field inside the maze, and is it free?', 'Free neighbours are marked, but never visited later.'],
      [13, 'It is not an exit. Visit it later. How far away is it?', 'Near fields come first, so the first exit is the nearest.'],
    ],
    traps: [
      [9, 'if (nr >= 0 && nr < R && nc >= 0 && nc < C) {', 'if 0 <= nr < R and 0 <= nc < C:', 'This walks through walls. The field must be free too.'],
      [13, 'q.add(new int[] {nr, nc, cur[2]});', 'q.append((nr, nc, d))', 'The new field is one step further away.'],
    ],
    view: { grid: ['maze'], skin: { maze: 'hedge' }, hide: ['R', 'C', 'dr', 'dc', 'entrance'] },
  },
  994: {
    in: () => [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]],
    lines: [
      [6, 'How long does the rot go on? Two things can stop it.', 'The loop runs, but no minute passes.'],
      [7, 'A new round starts. What passes?', 'Time passes, but no orange is looked at.'],
      [9, 'Take the next rotten orange.', 'The rotten oranges are taken out, but touch nobody.'],
      [11, 'Which neighbours can turn rotten?', 'New rotten oranges join the queue, but the grid does not change.'],
      [12, 'The neighbour turns rotten. What else changes?', 'Each minute the rot moves one step. The last fresh one decides the time.'],
    ],
    traps: [
      [6, 'while (!q.isEmpty()) {', 'while q:', 'The last oranges have nobody left to infect. This would count one minute too many.'],
      [11, 'if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 0) {', 'if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 0:', 'A 0 is an empty spot. Only fresh oranges, the 1s, can turn rotten.'],
    ],
    view: { grid: ['grid'], skin: { grid: 'orange' }, hide: ['R', 'C', 'nr', 'nc', 'r', 'c'] },
  },
  // ---------- Heap / Priority Queue ----------
  215: {
    in: () => [[3, 2, 1, 5, 6, 4], 2],
    lines: [
      [3, 'Look at every number once.', 'The numbers go by. None is kept.'],
      [4, 'Every number gets a chance. Where does it go?', 'The heap keeps everything, so it is not small.'],
      [5, 'You only want the k biggest. When is the heap too full?', 'We notice that there is one too many, but keep it.'],
      [6, 'Which number has to leave? The heap gives you the smallest one.', 'Only the k biggest numbers are left.'],
      [7, 'The heap holds the k biggest. Which of them is the kth?', 'The smallest of the k biggest is the kth biggest.'],
    ],
    traps: [
      [5, 'if (heap.size() < k) {', 'if len(heap) < k:', 'This throws numbers out while there is still room.'],
      [7, 'return Collections.max(heap);', 'return max(heap)', 'This is the biggest number of all. The kth biggest is the smallest one in the heap.'],
    ],
  },
  2336: {
    calls: [['popSmallest'], ['popSmallest'], ['addBack', 1], ['popSmallest'], ['popSmallest']], quiet: ['addBack'],
    lines: [
      [6, 'Numbers that came back are always smaller than next. So look there first.', 'We look for returned numbers, but there are none yet.'],
      [7, 'Take the smallest returned number. It is gone from the set again.', 'Returned numbers would go out first, but next never moves.'],
      [9, 'No number came back. So you hand out the next one in line.', 'Numbers go out in order. Returned ones are ignored.'],
      [12, 'When does a number really come back? It must be gone, and not be back already.', 'We know which numbers may come back, but do not store them.'],
      [13, 'Keep the returned number where the smallest is easy to find.', 'Returned numbers go out first, then the next one in line.'],
    ],
    traps: [
      [9, 'next = 1;', 'self.next = 1', 'This hands out the same number again and again.'],
      [12, 'if (!added.contains(num)) {', 'if num not in self.added:', 'A number that never left is still in the set. It must not be added again.'],
    ],
  },
  2542: {
    in: () => [[1, 3, 3, 2], [2, 1, 3, 4], 3],
    lines: [
      [2, 'The smallest number of nums2 counts. In which order do you know it right away?', 'The pairs are sorted, the biggest nums2 first.'],
      [4, 'Take the pairs one by one. mn is the smallest nums2 so far.', 'We see every pair, but add nothing up.'],
      [5, 'Take the number and add it to the sum.', 'The sum grows with every number, also past k numbers.'],
      [7, 'There are too many numbers. Which one do you give up?', 'The heap keeps the k biggest numbers. No score is written down.'],
      [9, 'You have k numbers. What is the score?', 'Sum times smallest, and the best score is kept.'],
    ],
    traps: [
      [2, 'Arrays.sort(pairs, (p, q) -> p[0] - q[0]);', 'pairs = sorted(zip(nums2, nums1))', 'With the smallest first, mn would not be the smallest of the numbers you took.'],
      [9, 'best = Math.max(best, total + p[0]);', 'best = max(best, total + mn)', 'The score is the sum times the smallest number, not plus.'],
    ],
  },
  2462: {
    in: () => [[17, 12, 10, 2, 7, 2, 11, 20, 8], 3, 4],
    lines: [
      [5, 'How many workers do you hire?', 'The rounds run, but only the right side has candidates.'],
      [6, 'The left group needs c people. When can you still add somebody?', 'We want to fill the left group, but nobody joins. So this never ends.'],
      [7, 'The next person from the left joins.', 'Both groups are full, but nobody is hired.'],
      [12, 'The cheapest on the left wins, also in a tie. Hire them.', 'Workers from the left are hired. The right side never gets a turn.'],
      [13, 'And if the right one is cheaper?', 'Each round hires the cheapest of both ends.'],
    ],
    traps: [
      [6, 'while (left.size() < k && l <= r) {', 'while len(left) < k and l <= r:', 'k is how many you hire. The size of the group is c.'],
      [12, 'if (a >= b) total += left.poll();', 'if a >= b: total += heappop(left)', 'This hires from the left when the left is more expensive.'],
    ],
    view: { hide: ['_'] },
  },
  // ---------- Binary Search ----------
  374: {
    in: () => [10], lib: { guess: (x) => (x > 6 ? -1 : x < 6 ? 1 : 0) },
    lines: [
      [3, 'How long is there still a number that could be right?', 'The loop runs, but we ask the same number forever.'],
      [4, 'Which number throws away half of the rest?', 'We guess the middle, but ignore the answer.'],
      [6, 'You guessed right. What now?', 'A right guess ends the game. A wrong one changes nothing.'],
      [7, 'The pick is lower than your guess. What can you throw away?', 'Too high works now. Too low still changes nothing.'],
      [8, 'And if the pick is higher?', 'Every guess throws away half of the numbers.'],
    ],
    traps: [
      [3, 'while (lo < hi) {', 'while lo < hi:', 'When one number is left, it still has to be guessed.'],
      [7, 'if (g < 0) lo = mid + 1;', 'if g < 0: lo = mid + 1', 'The pick is lower, so the upper half has to go, not the lower one.'],
    ],
    view: { hide: ['n'], more: (v, pins) => { const ptr = {}, hi = { ...rng(0, (v.lo || 1) - 2, 'dim'), ...rng(v.hi ?? 10, 9, 'dim') }; ['lo', 'mid', 'hi'].forEach((n) => { if (v[n] >= 1 && v[n] <= 10) { ptr[n] = v[n] - 1; pins.add(n); } }); if (v.mid) hi[v.mid - 1] = v.g === 0 ? 'ok' : 'on'; return [arr('numbers', rng1(10), { ptr, hi })]; } },
  },
  2300: {
    in: () => [[5, 1, 3], [1, 2, 3, 4, 5], 7],
    lines: [
      [2, 'You want to search fast. What must be true for the potions?', 'The potions are in order. No spell is tried yet.'],
      [4, 'Every spell gets its own answer.', 'We go through the spells, but do not know what each one needs.'],
      [5, 'How strong must a potion be at least for this spell?', 'We find the first potion that is strong enough, but write nothing down.'],
      [7, 'All potions from i on are strong enough. How many are that?', 'Everything from the first good potion to the end counts.'],
    ],
    traps: [
      [5, 'long need = success * spells[s];', 'need = success * s', 'The spell already helps. The potion only needs what is left, so divide.'],
      [7, 'ans[s] = lo;', 'ans.append(i)', 'This counts the potions that are too weak.'],
    ],
    view: { ptr: { potions: ['i'] } },
  },
  162: {
    in: () => [[1, 2, 1, 3, 5, 6, 4]],
    lines: [
      [2, 'The peak can be anywhere. What are the two ends?', 'Both ends are set, but we do not search.'],
      [3, 'How long are there still at least two places left?', 'The loop runs, but nothing gets smaller.'],
      [4, 'Which place splits the rest in half?', 'We look at the middle, but do not decide.'],
      [5, 'It goes up to the right. Where is there a peak for sure?', 'Uphill to the right works. Downhill still changes nothing.'],
      [6, 'It goes down to the right. mid itself could be the peak.', 'We always walk uphill, and uphill leads to a peak.'],
    ],
    traps: [
      [5, 'if (nums[mid] > nums[mid + 1]) lo = mid + 1;', 'if nums[mid] > nums[mid + 1]: lo = mid + 1', 'This walks downhill. The peak is on the side that goes up.'],
      [6, 'else hi = mid - 1;', 'else: hi = mid - 1', 'mid can be the peak itself. This would throw it away.'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['lo', 'hi', 'mid'] }, win: ['nums', (v) => [v.lo, v.hi]] },
  },
  875: {
    in: () => [[3, 6, 7, 11], 8],
    lines: [
      [3, 'How long is there more than one speed left?', 'The loop runs, but no speed is tried.'],
      [4, 'Which speed throws away half of the rest?', 'We pick a speed, but do not test it.'],
      [5, 'How many hours does Koko need at this speed? A started hour counts as a whole one.', 'We know the hours, but do not decide.'],
      [6, 'She is fast enough. Could a slower speed do too?', 'Fast enough works now. Too slow still changes nothing.'],
      [7, 'She is too slow. Which speeds can you throw away?', 'The slowest speed that still works is left.'],
    ],
    traps: [
      [5, 'for (int p : piles) hours += p / k;', 'hours = sum(p // k for p in piles)', 'The last bananas of a pile also take an hour. This forgets them.'],
      [6, 'if (hours <= h) lo = k + 1;', 'if hours <= h: lo = k + 1', 'This speed works. We look for a slower one, not a faster one.'],
    ],
    view: { skin: { piles: 'banana' }, hide: ['p'] },
  },
  // ---------- Backtracking ----------
  17: {
    in: () => ['23'],
    lines: [
      [7, 'How do you know a word is complete?', 'We know when a word is complete, but build none.'],
      [8, 'The word is complete. Keep it and go back.', 'Complete words would be kept. Nobody builds one yet.'],
      [9, 'Which letters can come next?', 'We see the letters, but do not use them.'],
      [10, 'Add this letter and go on to the next digit.', 'Every letter opens a new branch. Nobody has started yet.'],
      [11, 'Where does it all begin?', 'Every way through the letters gives one word.'],
    ],
    traps: [
      [10, 'path.append(ch);\nbt(digits, i, path);', 'bt(i, path + ch)', 'This stays on the same digit, so the word grows forever.'],
      [10, 'bt(digits, i + 1, new StringBuilder().append(ch));', 'bt(i + 1, ch)', 'This forgets the letters you already have.'],
    ],
    view: { hide: ['keys'] },
  },
  216: {
    in: () => [3, 7],
    lines: [
      [5, 'You have k numbers. When do you keep them?', 'Good groups would be kept, but nobody picks numbers.'],
      [7, 'Which numbers can come next, so that no group appears twice?', 'We see the numbers, but do not pick any.'],
      [9, 'Pick this number.', 'Numbers are picked and put back, but we never go on.'],
      [10, 'Go on. Where may the next number start, and how much is left?', 'All groups would be tried. Nobody has started yet.'],
      [12, 'Where does it all begin?', 'Pick a number, go on, put it back. Every group is tried once.'],
    ],
    traps: [
      [5, 'if (remain == 0) ans.add(path);', 'if remain == 0: ans.append(path)', 'path keeps changing, and it is empty at the end. You must keep a copy.'],
      [10, 'bt(k, x, path, remain - x);', 'bt(x, path, remain - x)', 'This may pick the same number again. Each one can be used only once.'],
    ],
  },
  // ---------- DP · 1D ----------
  1137: {
    in: () => [7],
    lines: [
      [2, 'Which three numbers does it start with?', 'The first three numbers are ready.'],
      [3, 'How many steps do you need?', 'We count the steps, but the numbers stay the same.'],
      [4, 'Everything moves up by one. What is the new last number?', 'Three numbers are enough to walk all the way.'],
      [5, 'After n steps, which one is the answer?', 'After n steps, the answer has moved to the front.'],
    ],
    traps: [
      [2, 'int a = 0, b = 0, c = 1;', 'a, b, c = 0, 0, 1', 'The row starts with 0, 1, 1.'],
      [4, 'int next = b + c;\na = b; b = c; c = next;', 'a, b, c = b, c, b + c', 'That is Fibonacci. Here the last three numbers are added.'],
    ],
  },
  746: {
    in: () => [[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]],
    lines: [
      [3, 'Keep the cheapest price for every stair. The top is one step further than the last stair.', 'There is a place for every price. Stairs 0 and 1 are free to start on.'],
      [4, 'You can start on stair 0 or 1. Which stair do you work out first?', 'We visit every stair, but write no price.'],
      [5, 'You can come from one or two stairs below. Which is cheaper?', 'Each stair takes the cheaper way up.'],
      [6, 'Where do you want to be?', 'The price of the top is the answer.'],
    ],
    traps: [
      [5, 'dp[i] = dp[i - 1] + cost[i - 1];', 'dp[i] = dp[i-1] + cost[i-1]', 'You may also jump two stairs. This pays for every single one.'],
      [6, 'return dp[n - 1];', 'return dp[n-1]', 'This is the last stair, not the top.'],
    ],
    view: { hide: ['n'] },
  },
  198: {
    in: () => [[2, 7, 9, 3, 1]],
    lines: [
      [2, 'No house visited yet. How much do you have?', 'We start with nothing.'],
      [3, 'Walk past every house.', 'We walk past every house and rob none.'],
      [4, 'Rob it, or skip it? If you rob it, the house before is off limits.', 'At every house we take the better choice.'],
      [5, 'Which of the two is the best up to the last house?', 'The best amount after the last house.'],
    ],
    traps: [
      [4, 'int next = prev + x;\nprev = cur; cur = next;', 'prev, cur = cur, prev + x', 'You do not have to rob every second house. Skipping one can be better.'],
      [5, 'return prev;', 'return prev', 'This leaves out the last house.'],
    ],
    view: { skin: { nums: 'house' } },
  },
  790: {
    in: () => [5],
    lines: [
      [3, 'How many ways are there for the lengths 0, 1 and 2?', 'The short floors are known. The rest is still 0.'],
      [4, 'Which length do you work out first?', 'We visit every length, but write nothing.'],
      [5, 'Use the answers for shorter floors: twice the one before, plus the one three before.', 'Each length is built from shorter ones.'],
      [6, 'Which length did we want?', 'The answer for length n.'],
    ],
    traps: [
      [5, 'dp[i] = (dp[i - 1] + dp[i - 2]) % MOD;', 'dp[i] = (dp[i-1] + dp[i-2]) % MOD', 'This only works for straight tiles. The L-shaped ones give more ways.'],
      [5, 'dp[i] = (2 * dp[i - 1]) % MOD;', 'dp[i] = (2 * dp[i-1]) % MOD', 'Close, but some ways are missing. The length three before counts too.'],
    ],
    view: { hide: ['MOD'] },
  },
  // ---------- DP · Multidimensional ----------
  62: {
    in: () => [3, 5],
    lines: [
      [2, 'In the first row and first column there is only one way. How do you start the grid?', 'Every field starts with 1.'],
      [4, 'You go row by row. And inside a row?', 'We visit every field, but add nothing.'],
      [5, 'The robot comes from above or from the left. How many ways is that?', 'Each field adds the ways from above and from the left.'],
      [6, 'Where does the robot want to go?', 'The last field holds the number of ways.'],
    ],
    traps: [
      [5, 'dp[r][c] = dp[r - 1][c] * dp[r][c - 1];', 'dp[r][c] = dp[r-1][c] * dp[r][c-1]', 'You come from above or from the left. For "or", the ways are added.'],
      [5, 'dp[r][c] = dp[r - 1][c] + 1;', 'dp[r][c] = dp[r-1][c] + 1', 'The field on the left can have more than one way. All of them count.'],
    ],
    view: { grid: ['dp'] },
  },
  1143: {
    in: () => ['abcde', 'ace'],
    lines: [
      [4, 'Compare every letter of a with every letter of b.', 'We visit every pair of letters, and no cell learns anything new.'],
      [5, 'What do you ask about the two letters?', 'We notice equal letters, but do not count them.'],
      [6, 'The letters match. Add one to the best without these two letters.', 'Matches are counted, but the result is not carried along.'],
      [8, 'No match. Leave out one of the two letters. Which one?', 'Every cell holds the best for the two beginnings.'],
      [9, 'Which cell covers both whole words?', 'The last cell covers both whole words.'],
    ],
    traps: [
      [6, 'dp[i][j] = dp[i - 1][j] + 1;', 'dp[i][j] = dp[i-1][j] + 1', 'Both letters are used up. So go back one step in both words.'],
      [8, 'dp[i][j] = 0;', 'dp[i][j] = 0', 'The letters in between may be skipped. What you have so far must not get lost.'],
    ],
    view: { grid: ['dp'], words: ['a', 'b'], hide: ['a', 'b'] },
  },
  714: {
    in: () => [[1, 3, 2, 8, 4, 9], 2],
    lines: [
      [2, 'Two purses: one without a stock, one with. What is in them on day one?', 'Day one is ready: do nothing, or buy.'],
      [3, 'Go through all other days.', 'The days go by, and we never sell.'],
      [4, 'Without a stock: keep waiting, or sell today and pay the fee?', 'Every day we take the better choice in both purses.'],
      [6, 'At the end, do you still want to hold a stock?', 'The best amount without a stock.'],
    ],
    traps: [
      [2, 'int cash = 0, hold = 0;', 'cash, hold = 0, 0', 'Holding a stock means you paid for it. So hold starts below zero.'],
      [4, 'cash = Math.max(cash, hold + prices[i]);', 'cash = max(cash, hold + p)', 'Every sale costs the fee. This forgets it.'],
    ],
    view: { bars: ['prices'] },
  },
  72: {
    in: () => ['horse', 'ros'],
    lines: [
      [3, 'How many steps does it take to get from the first i letters to an empty word?', 'The left edge is ready: delete every letter.'],
      [7, 'What do you ask about the two letters?', 'We notice equal letters, but no cell is filled.'],
      [8, 'The letters are the same. What does that cost?', 'Equal letters are free. Different ones are still missing.'],
      [10, 'Delete, insert or replace. Take the cheapest and pay one step.', 'Every cell takes the cheapest of the three changes.'],
      [11, 'Which cell covers both whole words?', 'The last cell covers both whole words.'],
    ],
    traps: [
      [8, 'dp[i][j] = dp[i - 1][j - 1] + 1;', 'dp[i][j] = dp[i-1][j-1] + 1', 'Equal letters need no change, so they cost nothing.'],
      [10, 'dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1]);', 'dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1])', 'This can delete and insert. It forgets that you may also replace a letter.'],
    ],
    view: { grid: ['dp'], words: ['a', 'b'], hide: ['a', 'b'] },
  },
  // ---------- Bit Manipulation ----------
  338: {
    in: () => [6],
    lines: [
      [2, 'Make room for the numbers from 0 to n. How many are that?', 'There is room for every answer. 0 has no ones.'],
      [3, 'Which number do you start with, when 0 is done?', 'We visit every number, but count nothing.'],
      [4, 'Cut off the last bit. You already know the answer for the rest.', 'Half the number is already solved. Only the last bit is new.'],
      [5, 'What do you give back?', 'The number of ones for every number.'],
    ],
    traps: [
      [4, 'ans[i] = ans[i - 1] + 1;', 'ans[i] = ans[i - 1] + 1', 'The next number does not always have one more 1. From 3 to 4 it goes from two down to one.'],
      [4, 'ans[i] = ans[i >> 1];', 'ans[i] = ans[i >> 1]', 'The bit you cut off can be a 1. It has to be counted too.'],
    ],
  },
  136: {
    in: () => [[4, 1, 2, 1, 2]],
    lines: [
      [2, 'Start with a value that changes nothing.', 'x starts at 0, but reads nothing.'],
      [3, 'Look at every number once.', 'The numbers go by, and x stays 0.'],
      [4, 'Which operation makes two equal numbers disappear?', 'Every pair cancels itself out.'],
      [5, 'All pairs are gone. What is left?', 'Only the single number is left.'],
    ],
    traps: [
      [4, 'x += v;', 'x += v', 'A sum keeps the pairs. They have to cancel each other out.'],
      [4, 'x |= v;', 'x |= v', 'OR only switches bits on. It can never remove a number again.'],
    ],
  },
  1318: {
    in: () => [2, 6, 5],
    lines: [
      [3, 'How long are there still bits to look at?', 'The bits are cut off one by one, but nobody looks at them.'],
      [4, 'Look at the last bit of each number.', 'We see the last bit of each number, but do not count.'],
      [5, 'c wants a 0 here. Which bits must be flipped?', 'Every 1 above a 0 is counted. A missing 1 is not.'],
      [6, 'c wants a 1, but both bits are 0. How many flips?', 'Bit by bit, only the needed flips are counted.'],
    ],
    traps: [
      [5, 'if (z == 0) flips++;', 'if z == 0: flips += 1', 'If both bits are 1, both must be flipped. That makes two.'],
      [6, 'else if (x + y == 1) flips++;', 'elif x + y == 1: flips += 1', 'One of them is already 1, and that is enough. There is nothing to flip.'],
    ],
  },
  // ---------- Trie ----------
  208: {
    calls: [['insert', 'car'], ['insert', 'cat'], ['insert', 'dog'], ['search', 'cat'], ['search', 'ca'], ['startsWith', 'ca']], quiet: ['insert'],
    lines: [
      [6, 'Put the word in, letter by letter.', 'We read the letters, but build no path.'],
      [7, 'Follow the branch of this letter. Create it if it is missing.', 'The path is there, but nobody knows where a word ends.'],
      [8, 'The word ends here. How will you know that later?', 'Words are stored with their end. Looking them up does not work yet.'],
      [12, 'You look up a word, and the branch is missing. What does that mean?', 'A missing branch ends the search. But we never move down.'],
      [13, 'The branch is there. Follow it.', 'Words and beginnings are found by walking down the letters.'],
    ],
    traps: [
      [7, 'node = new Trie();', 'node = Trie()', 'The new node hangs on nothing. Nobody will ever find it.'],
      [8, 'this.end = true;', 'self.end = True', 'This marks the root. The mark belongs to the last letter.'],
    ],
    view: { hide: ['word', 's', 'prefix'] },
  },
  1268: {
    in: () => [['mobile', 'mouse', 'moneypot', 'monitor', 'mousepad'], 'mouse'],
    lines: [
      [2, 'Words with the same beginning should stand next to each other.', 'The words are in order. Those with the same beginning are neighbours.'],
      [5, 'The left word does not fit the letter you typed. When exactly is that?', 'We notice words that do not fit, but stay there forever.'],
      [6, 'The word on the left does not fit. Move on.', 'The left side skips words that do not fit. The right side does not.'],
      [8, 'The same on the right side.', 'Only fitting words are left between l and r. They are not shown yet.'],
      [9, 'Show the first three words between l and r.', 'After each letter, the first three fitting words are shown.'],
    ],
    traps: [
      [8, 'l++;', 'l += 1', 'The word on the right does not fit, so the right side has to move.'],
      [9, 'for (int j = l; j <= r; j++) row.add(products[j]);\nans.add(row);', 'ans.append(products[l:r + 1])', 'This shows all fitting words. At most three are wanted.'],
    ],
    view: { ptr: { products: ['l', 'r'] }, hide: ['ch'] },
  },
  // ---------- Intervals ----------
  435: {
    in: () => [[[1, 2], [2, 3], [3, 4], [1, 3]]],
    lines: [
      [2, 'Which interval leaves the most room for the others?', 'The interval that ends first comes first.'],
      [4, 'Look at every interval in this order.', 'The intervals go by, and we decide nothing.'],
      [5, 'It starts after the last one ended. Keep it.', 'Fitting intervals are kept. The others are not counted.'],
      [6, 'It overlaps. What do you do?', 'Everything that overlaps a kept interval is removed.'],
    ],
    traps: [
      [2, 'Arrays.sort(intervals, (x, y) -> Integer.compare(x[0], y[0]));', 'intervals.sort(key=lambda x: x[0])', 'An interval that starts early can be very long and block all others. The end matters.'],
      [5, 'if (iv[0] > end) end = iv[1];', 'if s > end: end = e', 'Two intervals may touch. Starting right at the end is fine.'],
    ],
    view: { ivals: ['intervals'], marks: 'end', hide: ['s', 'e'] },
  },
  452: {
    in: () => [[[10, 16], [2, 8], [1, 6], [7, 12]]],
    lines: [
      [2, 'Which balloon has to be hit first?', 'The balloon that ends first comes first.'],
      [4, 'Look at every balloon in this order.', 'The balloons go by, and we never shoot.'],
      [5, 'Did the last arrow miss this balloon?', 'We shoot at every balloon, because nobody remembers where.'],
      [7, 'Where do you shoot, to hit as many of the next balloons as possible?', 'Each arrow flies as far right as it can, and hits everything it touches.'],
    ],
    traps: [
      [5, 'if (p[0] < x) {', 'if s < x:', 'This balloon starts before the arrow, so it is already hit.'],
      [7, 'x = p[0];', 'x = s', 'At the start of the balloon, the arrow hits fewer others. Shoot at its end.'],
    ],
    view: { ivals: ['points'], skin: { points: 'balloon' }, marks: 'x', hide: ['s', 'e'] },
  },
  // ---------- Monotonic Stack ----------
  739: {
    in: () => [[73, 74, 75, 71, 69, 72, 76, 73]],
    lines: [
      [4, 'Look at every day.', 'Every day goes on the stack and waits.'],
      [5, 'Today is warmer. Which days have been waiting for that?', 'We notice that today is warmer, but the waiting day stays.'],
      [6, 'The day on top has waited long enough. Take it off.', 'Days that found a warmer one leave the stack, but their answer is missing.'],
      [7, 'How many days did it wait?', 'Each day waits on the stack until a warmer one comes.'],
    ],
    traps: [
      [5, 'while (!st.isEmpty() && temps[st.peek()] > temps[i]) {', 'while st and temps[st[-1]] > t:', 'Today is colder than that day. It has to keep waiting.'],
      [7, 'ans[j] = i;', 'ans[j] = i', 'This is the day it gets warmer. We want to know how long it took.'],
    ],
    view: { skin: { temps: 'thermo' }, hide: ['t', 'j'] },
  },
  901: {
    calls: [100, 80, 60, 70, 60, 75, 85].map((x) => ['next', x]),
    lines: [
      [5, 'Today always counts. What does the span start with?', 'Every span is 1. The days before are not counted.'],
      [6, 'How far back do the prices stay as low as today?', 'We notice lower prices, but they stay on the stack.'],
      [7, 'The price on top is not higher. Take it with all its days.', 'Each price swallows the lower ones before it, with all their days.'],
      [8, 'Leave today on the stack for the days to come.', 'Only prices that can still stop somebody stay on the stack.'],
    ],
    traps: [
      [6, 'while (!st.isEmpty() && st.peek()[0] >= price) {', 'while self.st and self.st[-1][0] >= price:', 'A higher price stops the span. It must not be counted.'],
      [7, 'st.pop(); span++;', 'self.st.pop(); span += 1', 'The day you take off may stand for several days. All of them count.'],
    ],
  },
};
