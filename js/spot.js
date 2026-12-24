// "Spot the pattern": short problems that are not among the 75, and the trick that solves each one.
// t: the pattern. q: the problem, with its *clue words* in stars. why: why the pattern fits.
// no: three other patterns and why each one is the wrong tool. see: the lesson whose animation shows the pattern.
const TP = 'Two Pointers', SW = 'Sliding Window', PS = 'Prefix Sum', HM = 'Hash Map / Set', ST = 'Stack', QU = 'Queue', LL = 'Linked List',
  TD = 'Binary Tree · DFS', TB = 'Binary Tree · BFS', BST = 'Binary Search Tree', GD = 'Graphs · DFS', GB = 'Graphs · BFS', HP = 'Heap / Priority Queue',
  BS = 'Binary Search', BT = 'Backtracking', D1 = 'DP · 1D', D2 = 'DP · Multidimensional', BM = 'Bit Manipulation', TR = 'Trie', IV = 'Intervals', MS = 'Monotonic Stack';

export const SPOT = [
  { t: TP, see: 'max-number-of-k-sum-pairs', q: 'Prices are *sorted*. Find *two* that add up to exactly the value of a gift card, with *no extra memory*.',
    why: 'Put one finger at each end. Sum too small? Move the left finger up. Too big? Move the right finger down.',
    no: { [HM]: 'It works, but it has to remember the prices it has seen. The problem says no extra memory.', [SW]: 'A window adds up neighbours. These two prices can be far apart.', [BS]: 'One search finds one number. You would need a new search for every price, which is slower.' } },
  { t: TP, see: 'container-with-most-water', q: 'Does a word read the *same from both ends*, like "level"?',
    why: 'One finger at the start, one at the end. Compare the letters, then step both inwards until they meet.',
    no: { [HM]: 'Counting letters loses their order. "aab" and "aba" have the same counts, but only one reads the same both ways.', [SW]: 'A window looks at neighbours. Here the first letter has to match the last.', [D2]: 'A table is only needed when you may delete or change letters. Here you just compare.' } },

  { t: SW, see: 'maximum-average-subarray-i', q: 'You have your step count for each day of a year. Which *7 days in a row* had the *most steps*?',
    why: 'Slide a 7-day window along the year. Add the new day, drop the oldest one, and keep the best total.',
    no: { [HP]: 'A heap finds the 7 biggest days, but they would not be in a row.', [D1]: 'There is nothing to choose here. Every window is simply 7 days long.', [MS]: 'That finds the next bigger day, not the total of 7 days.' } },
  { t: SW, see: 'max-consecutive-ones-iii', q: 'Find the *longest stretch* of a song where *no note repeats*.',
    why: 'Grow the window to the right. When a note repeats, shrink it from the left until the repeat is gone.',
    no: { [PS]: 'Running totals add numbers up. They cannot tell you if a note repeats.', [BT]: 'Trying every stretch gives the right answer, but far too slowly.', [HP]: 'A heap finds the biggest value. It knows nothing about notes next to each other.' } },

  { t: PS, see: 'find-pivot-index', q: 'A shop has its sales for every day. Answer *thousands of questions* like: what was the *total from day L to day R*?',
    why: 'Save the running total for each day once. Then every answer is one subtraction: total up to R, minus total before L.',
    no: { [SW]: 'A window moves forward in small steps. These questions jump anywhere.', [HM]: 'A map finds one day quickly. You would still have to add up all the days between.', [BS]: 'Finding the days is easy. Adding them up again for each question is the slow part.' } },
  { t: PS, see: 'find-the-highest-altitude', q: 'Numbers *can be negative*. Count the *stretches in a row* that *add up to exactly k*.',
    why: 'Keep a running total. If the total now minus an earlier total is k, the stretch between them adds up to k.',
    no: { [SW]: 'With negative numbers, a bigger window can have a smaller sum. You cannot tell when to grow or shrink.', [TP]: 'Fingers at both ends need sorted numbers, and sorting would break up the stretches.', [HP]: 'A heap gives the biggest or smallest number, not the sum of a stretch.' } },

  { t: HM, see: 'determine-if-two-strings-are-close', q: 'Put words that use the *same letters* into groups, like "tea", "eat" and "ate".',
    why: 'Count the letters in each word and use the counts as a key. Words with the same key land in the same group.',
    no: { [TR]: 'A trie groups words by how they begin. "tea" and "eat" begin differently.', [BT]: 'Trying every order of the letters explodes. Ten letters already have over 3 million orders.', [SW]: 'A window looks inside one long text. These are separate words.' } },
  { t: HM, see: 'find-the-difference-of-two-arrays', q: 'The list is *not sorted*. Find two numbers that add up to a target and return *their positions*.',
    why: 'For each number, ask: have I already seen the one that completes it? A map answers at once, and remembers the position.',
    no: { [TP]: 'This needs a sorted list. Sorting would mix up the positions you have to return.', [BS]: 'This needs a sorted list too, and sorting mixes up the positions.', [SW]: 'A window looks at neighbours. The two numbers can be far apart.' } },

  { t: ST, see: 'decode-string', q: 'Check that brackets close in the *right order*: "{ [ ] }" is fine, "{ [ } ]" is not.',
    why: 'The last bracket opened must be the first one closed. A stack always hands you the newest one.',
    no: { [QU]: 'A queue hands you the oldest bracket. You need the newest.', [HM]: 'Counting says "{ [ } ]" is fine, because each kind appears the same number of times. The order is what matters.', [TP]: '"( ) [ ]" is correct, but its first and last brackets do not match each other.' } },
  { t: ST, see: 'removing-stars-from-a-string', q: 'Build *undo* for a text editor. Each undo takes back the *most recent* change.',
    why: 'Put every change on top of a pile. Undo takes the top one off.',
    no: { [QU]: 'A queue would undo your very first change, not the last one.', [HP]: 'A heap gives the biggest or smallest item, not the latest.', [HM]: 'A map has no idea which change came last.' } },

  { t: QU, see: 'number-of-recent-calls', q: 'A printer gets jobs all day. Print them in the *order they arrived*.',
    why: 'New jobs join at the back, and the printer takes from the front. First in, first out.',
    no: { [ST]: 'A stack prints the newest job first. The oldest could wait forever.', [HP]: 'A heap is for when some jobs are more important. Here only arrival order counts.', [MS]: 'That throws items away when a bigger one comes. Every job must be printed.' } },
  { t: QU, see: 'dota2-senate', q: 'Players stand in a line. The *front* player takes a turn, then *goes to the back*. Who plays the 100th turn?',
    why: 'Take from the front, add to the back. That is exactly what a queue does.',
    no: { [ST]: 'A stack would pick the same player again and again, because the last one in comes out first.', [BT]: 'There are no choices to try. The line decides who is next.', [HP]: 'No player is bigger or more important. Only the place in line counts.' } },

  { t: LL, see: 'delete-the-middle-node-of-a-linked-list', q: 'In a chain, each car only knows the *next car*. Does the chain *run in a circle*? Use *no extra memory*.',
    why: 'Send a slow walker and a fast walker down the chain. If it is a circle, the fast one catches the slow one.',
    no: { [HM]: 'It works, but it has to remember every car it has seen. That is extra memory.', [BS]: 'You cannot jump to the middle of a chain. You can only follow the next car.', [HP]: 'A heap finds the smallest or biggest car. That says nothing about a circle.' } },
  { t: LL, see: 'odd-even-linked-list', q: 'Join two sorted playlists into one. Each song only *points to the next song*. Do *not copy* any songs.',
    why: 'Compare the two front songs, take the smaller one, and change its "next" arrow. No song moves in memory.',
    no: { [ST]: 'A stack would turn the order around.', [BS]: 'You cannot jump into the middle of a chain. You can only follow the arrows.', [HM]: 'A map loses the sorted order you already have.' } },

  { t: TD, see: 'count-good-nodes-in-binary-tree', q: 'In a tree of numbers, is there a *path from the top to a leaf* that *adds up to* 22?',
    why: 'Walk down one path at a time and carry the sum with you. At a leaf, check it. Then step back and try the next path.',
    no: { [BST]: 'Nothing says smaller values are on the left. You cannot skip a side.', [BS]: 'The numbers are not sorted, so you cannot throw half of them away.', [HP]: 'A heap finds the biggest number. It does not follow paths.' } },
  { t: TD, see: 'maximum-depth-of-binary-tree', q: 'Is a tree *balanced*? At every node, the *heights* of the two sides may differ by at most 1.',
    why: 'Ask each side for its height first, then compare. The answers come up from the bottom.',
    no: { [TB]: 'Going row by row starts at the top. A height is only known after everything below has been seen.', [BST]: 'This is about the shape of the tree, not about the order of its values.', [BS]: 'There is no sorted list to cut in half.' } },

  { t: TB, see: 'maximum-level-sum-of-a-binary-tree', q: 'Print a company chart *row by row*: first the boss, then the managers, then their teams.',
    why: 'Finish one whole row before the next. A queue holds the people of the next row while you print this one.',
    no: { [TD]: 'This goes to the bottom of the first team before it even sees the second manager.', [BST]: 'People are not placed by smaller and bigger.', [HP]: 'A heap would sort people by a value, not by row.' } },
  { t: TB, see: 'binary-tree-right-side-view', q: 'A huge tree. Find the leaf *closest to the top*.',
    why: 'Go row by row. The first leaf you meet is the closest one, so you can stop right there.',
    no: { [TD]: 'It could walk down a very deep side first, while a leaf sits near the top on the other side.', [BST]: 'Nothing says the values are in order. And you want the nearest leaf, not a value.', [BS]: 'There is no sorted list to cut in half.' } },

  { t: BST, see: 'search-in-a-binary-search-tree', q: 'In this tree, *smaller values are on the left* and bigger ones on the right. Put a new value in its place.',
    why: 'Compare and go left or right. Each step tells you which one side to follow, down to the empty spot.',
    no: { [TD]: 'This visits both sides. The order already tells you which side to take.', [TB]: 'Reading whole rows ignores the order, which is your best clue.', [HP]: 'A heap only knows its smallest or biggest value. Left and right mean nothing in it.' } },
  { t: BST, see: 'delete-node-in-a-bst', q: 'Scores are *added and removed* all day. At any moment, find the score *closest* to a given number, fast.',
    why: 'Each comparison skips one side of the tree, so finding, adding and removing are all quick while the tree stays balanced.',
    no: { [BS]: 'Finding is fast in a sorted list. But adding or removing a score shifts all the ones after it.', [HM]: 'A map finds exact matches only. It cannot tell you what is close.', [HP]: 'A heap only shows the top score, not one near a given number.' } },

  { t: GD, see: 'number-of-provinces', q: 'A map is made of land and water squares. *How many islands* are there?',
    why: 'Find a piece of land, walk over everything *joined* to it, and mark it. Each new unmarked piece is one more island.',
    no: { [HM]: 'Counting land squares does not tell you which ones touch.', [SW]: 'Islands bend and turn. A window only covers a straight stretch.', [HP]: 'No square is bigger than another. What matters is which ones touch.' } },
  { t: GD, see: 'keys-and-rooms', q: 'Some tasks *need other tasks first*. Can all of them be finished, or do they *wait on each other in a circle*?',
    why: 'Follow what each task needs, deeper and deeper. If you come back to a task you are still inside, there is a circle.',
    no: { [IV]: 'The tasks have no start and end times. They only have "needs".', [LL]: 'One task can need several others, so this is not a single chain.', [HP]: 'No task has a priority. Only the "needs" links matter.' } },

  { t: GB, see: 'nearest-exit-from-entrance-in-maze', q: 'What is the *fewest moves* a chess knight needs to reach a square?',
    why: 'Look at every square 1 move away, then 2 moves, then 3. The first time you reach the target is the shortest way.',
    no: { [GD]: 'It may find a long way round first. It does not know if that is the shortest.', [BT]: 'Trying every route explodes, and most of them just wander around.', [BS]: 'The squares are not in a sorted line that you could cut in half.' } },
  { t: GB, see: 'rotting-oranges', q: 'A rumour starts with *several people at once*. *Each day* it spreads to all their friends. When does everyone know?',
    why: 'Start from all of them together and spread one ring per day. The number of rings is the answer.',
    no: { [GD]: 'It follows one chain of friends to the end, so the days get mixed up.', [IV]: 'There are no start and end times to compare.', [TB]: 'Friends of friends form loops, and there is no single top. This is not a tree.' } },

  { t: HP, see: 'kth-largest-element-in-an-array', q: 'Millions of scores *stream in*. Always know the *10 highest*, and forget the rest.',
    why: 'Keep a small heap of 10 with the lowest of them on top. A better score pushes that one out.',
    no: { [SW]: 'A window holds the last 10 scores, not the 10 highest.', [BS]: 'The scores are not sorted, and new ones keep coming.', [MS]: 'That finds the next bigger score, not the top 10.' } },
  { t: HP, see: 'total-cost-to-hire-k-workers', q: 'Join *100 sorted lists* into one sorted list.',
    why: 'Put the front item of every list in a heap. Take the *smallest*, then add the next item from that same list.',
    no: { [TP]: 'Great for 2 lists. With 100, you would compare 100 front items every single time.', [HM]: 'A map loses the sorted order you already have.', [SW]: 'A window looks at neighbours in one list, not across 100 lists.' } },

  { t: BS, see: 'guess-number-higher-or-lower', q: 'App versions 1 to 1,000,000. Once one is broken, *all later ones are broken* too. Find the first broken one with *few tests*.',
    why: 'Test the middle. Broken? Look left. Fine? Look right. Half is gone each time, so about 20 tests are enough.',
    no: { [TP]: 'It moves one version at a time. That can take a million tests.', [HM]: 'There is nothing to look up. You only learn about a version by testing it.', [PS]: 'There is nothing to add up. You are looking for where good turns into bad.' } },
  { t: BS, see: 'koko-eating-bananas', q: 'Boxes must be shipped *in order* within 5 days. What is the *smallest truck size that works*?',
    why: 'If a size works, every bigger one works too. So guess a size, test it, and throw away half of the sizes.',
    no: { [HP]: 'Boxes must go in order. You cannot load the biggest first.', [BT]: 'Trying every way to split the boxes over the days is far too slow.', [HM]: 'There is nothing to look up. You find out if a size works by testing it.' } },

  { t: BT, see: 'letter-combinations-of-a-phone-number', q: '*List every order* in which you can visit 4 cities.',
    why: 'Pick a city, go on with the rest, then undo the pick and try another. That way you build every order once.',
    no: { [D1]: 'That is good for counting or for the best answer. Here you must write out all of them.', [GB]: 'That finds the shortest way to one place. It does not list every order.', [HP]: 'A heap gives one best item at a time. Nothing here is best.' } },
  { t: BT, see: 'combination-sum-iii', q: 'Solve a Sudoku: *try a digit*, and when you get stuck, *go back* and try another.',
    why: 'Choose, go on, and undo when it fails. Bad starts are dropped early, so you never fill the whole grid for nothing.',
    no: { [HM]: 'A set can tell you if a digit is already in the row. It cannot decide which digit to try.', [BS]: 'A digit that is too big or too small does not tell you which way to go.', [GB]: 'This keeps many half-filled grids at once and runs out of memory.' } },

  { t: D1, see: 'min-cost-climbing-stairs', q: 'Coins are 1, 5 and 6. What is the *fewest coins* that make 10?',
    why: 'The best for 10 is one coin more than the best for 9, 5 or 4. Solve the *small amounts first* and build up.',
    no: { [HP]: 'Biggest coin first gives 6+1+1+1+1, five coins. But 5+5 needs only two.', [TP]: 'You may need any number of coins, not just two.', [BT]: 'It works out the same leftover amounts again and again.' } },
  { t: D1, see: 'n-th-tribonacci-number', q: 'A=1, B=2, up to Z=26. *How many ways* can the digits "11106" be read as letters?',
    why: 'The ways up to a digit come from *the ways just before it*: read one digit alone, or two digits together.',
    no: { [BT]: 'It writes out every reading. You only need the count, and it repeats the same work.', [HM]: 'A map can turn 1 into A. It cannot count the ways to split the digits.', [SW]: 'There is no single best stretch to find. You are counting splits.' } },

  { t: D2, see: 'unique-paths', q: 'Every square of a grid has a cost. Move only *right or down*. What is the *cheapest way* to the far corner?',
    why: 'You can only come from above or from the left. So take the cheaper of those two and add this square.',
    no: { [GB]: 'That finds the fewest moves. Here every route has the same number of moves, and only the cost differs.', [BT]: 'Trying every route visits the same squares again and again.', [PS]: 'Running totals work along one line. Here the way can turn at every square.' } },
  { t: D2, see: 'best-time-to-buy-and-sell-stock-with-transaction-fee', q: 'Your bag holds 10 kg. Each thing has a *weight and a value*: *take it or leave it*. What is the most value you can carry?',
    why: 'For each thing and each weight still free, keep the better of "take" and "leave". That is a table of small answers.',
    no: { [HP]: 'Taking the most valuable thing first can fill the bag badly. Two smaller things may be worth more.', [BT]: 'Every thing doubles the number of cases. 40 things make about a trillion.', [SW]: 'The things you take do not have to be next to each other.' } },

  { t: BM, see: 'single-number', q: 'You get the numbers 0 to n in any order, but *one is missing*. Find it with *no extra memory*.',
    why: 'XOR all the numbers you should have with the ones you got. *Pairs cancel out*, and the missing one is left.',
    no: { [HM]: 'It works, but it has to remember every number. That is extra memory.', [BS]: 'The numbers are in any order. You can only cut a sorted list in half.', [SW]: 'The missing number is not about neighbours.' } },
  { t: BM, see: 'counting-bits', q: 'Is a number a *power of two* (1, 2, 4, 8, 16…)? Answer with *one small sum*, no loop.',
    why: 'In bits, a power of two has a single 1: 8 is 1000. n & (n − 1) removes that 1, so the result is 0.',
    no: { [BS]: 'Searching through the powers takes several steps, and it needs a loop.', [D1]: 'Building up from smaller numbers takes many steps.', [PS]: 'There is no list to add up. It is just one number.' } },

  { t: TR, see: 'search-suggestions-system', q: 'A phone book has a million names. After *each letter you type*, show the names that *start with* it.',
    why: 'Every letter is one step down the tree. All names below that point start with what you typed.',
    no: { [HM]: 'A map finds whole names. "Ann" does not help it find "Anna".', [SW]: 'A window looks inside one text. This is about how a million names begin.', [HP]: 'A heap finds the smallest name overall, not the ones that start with your letters.' } },
  { t: TR, see: 'implement-trie-prefix-tree', q: 'You have a list of word roots, like "cat". In a long text, cut every word down to the *root it begins with*: "cattle" becomes "cat".',
    why: 'Walk the word *letter by letter* down the tree of roots. The first root you reach is the answer.',
    no: { [D2]: 'That measures how different two words are. Here you only need a matching beginning.', [TP]: 'You would compare every word with every root, one pair at a time.', [ST]: 'Nothing here has to be undone or closed in reverse order.' } },

  { t: IV, see: 'non-overlapping-intervals', q: 'Meetings have a *start and an end*, and some *overlap*. Join them into blocks of busy time.',
    why: 'Sort by start time. If the next meeting starts before the block ends, stretch the block. If not, start a new one.',
    no: { [SW]: 'A window slides over neighbours in a list. Each meeting brings its own start and end.', [HM]: 'A map finds exact times. It cannot see that 9–11 and 10–12 overlap.', [MS]: 'That finds the next bigger value. Here you compare starts with ends.' } },
  { t: IV, see: 'minimum-number-of-arrows-to-burst-balloons', q: 'Here are the *start and end* times of all meetings. Can *one person* go to every one of them?',
    why: 'Sort by start time. If a meeting starts before the last one ended, they *clash* and the answer is no.',
    no: { [BT]: 'There is nothing to choose. The times are fixed, so you only check them.', [HM]: 'A map finds equal times. Meetings can clash without sharing a start time.', [PS]: 'Adding up the hours does not show when they fall.' } },

  { t: MS, see: 'daily-temperatures', q: 'For each building in a street, what is the *next taller* building *to its right*?',
    why: 'Buildings wait on a stack. When a taller one comes, it is the answer for every shorter one waiting on top.',
    no: { [HP]: 'A heap gives the tallest building, not the nearest taller one.', [SW]: 'The next taller building can be any distance away. There is no window size.', [BS]: 'The heights are not sorted, so you cannot cut the street in half.' } },
  { t: MS, see: 'online-stock-span', q: 'Bars of different heights stand side by side. Find the *biggest rectangle* that fits inside them.',
    why: 'A bar can stretch until it meets a *lower one* on each side. A stack of rising bars finds both in one pass.',
    no: { [TP]: 'That works for water between two walls. Here every bar in between can cut the rectangle.', [HP]: 'The tallest bar does not tell you how wide a rectangle can be.', [PS]: 'Adding up heights gives the whole area, not the biggest rectangle.' } },
];

// One small picture per pattern, 60 by 36. Class "a" is the part to look at.
const r = (x, y, w, h, a) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2"${a ? ' class="a"' : ''}/>`;
const c = (x, y, a, s = 4.5) => `<circle cx="${x}" cy="${y}" r="${s}"${a ? ' class="a"' : ''}/>`;
const l = (d) => `<path d="${d}"/>`;
const row = (y, on = [], n = 6) => Array.from({ length: n }, (_, i) => r(4 + i * 9, y, 7, 9, on.includes(i))).join('');
const tree = (on = []) => l('M30 7L17 18M30 7L43 18M17 18L9 30M17 18L25 30M43 18L51 30') + [[30, 7], [17, 18], [43, 18], [9, 30], [25, 30], [51, 30]].map(([x, y], i) => c(x, y, on.includes(i))).join('');
const art = {
  [TP]: row(20, [0, 5]) + l('M7 7v9M4 13l3 3 3-3M52 7v9M49 13l3 3 3-3'),
  [SW]: row(14, [2, 3, 4]) + '<rect x="19.500" y="9" width="30" height="19" rx="4" class="o"/>',
  [PS]: [6, 11, 16, 22, 28].map((h, i) => r(6 + i * 10, 33 - h, 8, h, i === 4)).join(''),
  [HM]: r(4, 4, 14, 8) + r(4, 15, 14, 8, 1) + r(4, 26, 14, 8) + r(40, 4, 16, 8) + r(40, 15, 16, 8, 1) + r(40, 26, 16, 8) + l('M20 8h17M20 19h17M20 30h17'),
  [ST]: r(18, 27, 24, 7) + r(18, 18, 24, 7) + r(18, 9, 24, 7, 1) + l('M52 14V3M49 6l3-3 3 3'),
  [QU]: row(14, [0], 5) + l('M50 18.500h7') + l('M54 15.500l3 3-3 3'),
  [LL]: r(3, 13, 12, 10, 1) + r(24, 13, 12, 10) + r(45, 13, 12, 10) + l('M16 18h6M19 15l3 3-3 3M37 18h6M40 15l3 3-3 3'),
  [TD]: tree([0, 1, 3]), [TB]: tree([1, 2]),
  [BST]: l('M30 9L15 27M30 9L45 27') + c(30, 9, 0, 6) + c(15, 27, 0, 4.5) + c(45, 27, 1, 7.5),
  [GD]: l('M9 9L25 14L20 29M25 14L44 8M44 8L50 27') + c(9, 9, 1) + c(25, 14, 1) + c(20, 29, 1) + c(44, 8) + c(50, 27),
  [GB]: '<circle cx="30" cy="18" r="15.500" class="o2"/><circle cx="30" cy="18" r="9.500" class="o"/>' + c(30, 18, 1),
  [HP]: l('M30 8L16 26M30 8L44 26') + c(30, 9, 1, 7) + c(16, 27, 0, 5) + c(44, 27, 0, 5),
  [BS]: row(8, [3, 4, 5]) + l('M29.500 4v17') + l('M34 27h18M49 24l3 3-3 3'),
  [BT]: l('M6 18H20M20 18L36 7H52M20 18L36 29H46') + c(6, 18) + c(52, 7, 1) + '<path d="M44 26l6 6M50 26l-6 6" class="x"/>',
  [D1]: [7, 14, 21, 28].map((h, i) => r(7 + i * 12, 33 - h, 10, h, i === 3)).join('') + l('M10 18q8-14 24-14'),
  [D2]: [0, 1, 2].map((y) => [0, 1, 2, 3].map((x) => r(9 + x * 11, 2 + y * 11, 9, 9, x === 3 && y === 2)).join('')).join(''),
  [BM]: ['1', '0', '1', '1'].map((t, i) => r(5 + i * 13, 10, 11, 15, t === '1') + `<text x="${10.5 + i * 13}" y="21.500">${t}</text>`).join(''),
  [TR]: l('M30 6L16 18M30 6L44 18M16 18V30M44 18L36 30M44 18L52 30') + [['', 30, 6], ['c', 16, 18], ['d', 44, 18], ['a', 16, 30], ['o', 36, 30], ['i', 52, 30]].map(([t, x, y], i) => c(x, y, i === 1 || i === 3, 5.5) + `<text x="${x}" y="${y + 3}">${t}</text>`).join(''),
  [IV]: r(4, 5, 24, 7) + r(18, 15, 26, 7, 1) + r(38, 25, 18, 7),
  [MS]: [28, 21, 14].map((h, i) => r(6 + i * 11, 33 - h, 9, h)).join('') + r(44, 9, 9, 24, 1) + l('M38 8L31 13'),
};
export const PATTERNS = Object.keys(art);
export const icon = (t) => `<svg class="pic" viewBox="0 0 60 36" aria-hidden="true">${art[t]}</svg>`;
