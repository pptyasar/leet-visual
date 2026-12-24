// "Guess the next move": questions that pause a lesson, by problem number.
// at: the step they are asked on. hide: that step's own text gives the answer away, so show it only after the guess.
// o: the choices, a: index of the right one, why: shown after any guess.
// Every lesson has some. A lesson listed here also starts with "Think first": its code and hints stay covered until asked for.

export const QUIZ = {
  605: [
    { at: 3, q: 'Next is plot 2. Can we plant there?', o: ['Yes', 'No'], a: 0, why: 'Plot 2 is bare, and so are plots 1 and 3.' },
    { at: 4, q: 'Plot 3 is bare too. Can we plant there as well?', o: ['Yes', 'No'], a: 1, why: 'We just planted in plot 2, right next to it.' },
    { at: 8, q: 'Plot 7 is the last one. Nothing is on its right. Can we plant there?', o: ['No, it needs two neighbours', 'Yes'], a: 1, why: 'The edge of the bed counts as empty, and plot 6 is bare.' },
  ],
  11: [
    { at: 2, hide: true, q: 'The walls are 1 and 7 tall. Which one should move?', o: ['Left (1)', 'Right (7)'], a: 0, why: 'The short wall limits the water. Keep it, and every narrower container holds even less.' },
    { at: 3, hide: true, q: 'Now they are 8 and 7. Which one should move?', o: ['Left (8)', 'Right (7)'], a: 1, why: 'The right wall is the shorter one now, so it is the one holding us back.' },
    { at: 5, hide: true, q: 'Both walls are 8. If we move only one of them, can the water increase?', o: ['Yes', 'No'], a: 1, why: 'The other wall still caps the height at 8, and the container gets narrower.' },
  ],
  643: [
    { at: 1, q: 'The window moves one place. What is the quickest way to get the new sum?', o: ['Add up all 4 numbers again', 'Add the new number, subtract the old one'], a: 1, why: 'Three of the four numbers did not change, so there is no need to add them again.' },
    { at: 2, q: 'The sum is 51. Next, 3 enters and 12 leaves. What is the new sum?', o: ['42', '54', '39'], a: 0, why: '51 + 3 − 12 = 42.' },
  ],
  724: [
    { at: 1, q: 'We know the total is 28. At index 0, how do we get the right side without adding it all up again?', o: ['Total − left side', 'Total − left side − this number'], a: 1, why: 'The number at the index belongs to neither side, so take it away too: 28 − 0 − 1 = 27.' },
    { at: 4, q: 'The left side is now 8 + 3 = 11. Index 3 holds 6. Is it the pivot?', o: ['Yes', 'No'], a: 0, why: 'Right side = 28 − 11 − 6 = 11, the same as the left.' },
  ],
  735: [
    { at: 2, q: '-8 flies left, straight at 8. What happens?', o: ['8 survives', '-8 survives', 'Both explode'], a: 2, why: 'They are the same size, so neither survives.' },
    { at: 5, q: '-12 flies left. What does it hit first?', o: ['10, the top of the stack', '5, the bottom of the stack'], a: 0, why: '10 is the closest one on its left. That is why a stack fits: the last one in is the first one hit.' },
    { at: 8, q: '-12 flies left and 3 flies right, behind it. Will they crash?', o: ['Yes', 'No'], a: 1, why: 'They fly away from each other. Only a right-mover followed by a left-mover can crash.' },
  ],
  206: [
    { at: 1, q: 'We want to turn node 1’s arrow around. What must we do first?', o: ['Remember where node 2 is', 'Move to node 2'], a: 0, why: 'That arrow is the only way to reach node 2. Turn it around without saving it and the rest of the list is lost.' },
    { at: 2, q: 'Node 1 will be the last node. What should its arrow point at?', o: ['Node 2', 'Node 5', 'Nothing (∅)'], a: 2, why: 'The last node points at nothing. That is why prev starts out empty.' },
    { at: 11, q: 'cur has run off the end. Which pointer is on the new head?', o: ['cur', 'prev'], a: 1, why: 'prev is on node 5, the last one we turned around.' },
  ],
  104: [
    { at: 3, q: 'Node 9 has no children. What depth does it report?', o: ['0', '1'], a: 1, why: 'Both sides report 0, and the node counts itself: 1 + 0 = 1.' },
    { at: 9, q: '15 and 7 both reported 1. What does their parent, 20, report?', o: ['1', '2', '3'], a: 1, why: 'Take the deeper side and add itself: 1 + 1 = 2.' },
    { at: 10, q: 'The root hears 1 from the left and 2 from the right. What does it report?', o: ['4', '2', '3'], a: 2, why: 'Take the deeper side, do not add both: 1 + 2 = 3.' },
  ],
  994: [
    { at: 1, q: 'How many oranges go bad in minute 1?', o: ['1', '2', '3'], a: 1, why: 'Only the ones directly right of it and below it. Diagonals do not count.' },
    { at: 3, q: 'And how many in minute 3?', o: ['1', '2', '3'], a: 0, why: 'Of the oranges that just went bad, only the middle one has a fresh neighbour, and it is just below.' },
  ],
  875: [
    { at: 2, hide: true, q: 'Eating 6 an hour takes 6 hours, and we have 8. What should we try next?', o: ['A slower speed', 'A faster speed'], a: 0, why: '6 works, so every faster speed works too. We want the slowest, so look below 6.' },
    { at: 3, hide: true, q: 'Eating 3 an hour takes 10 hours, but we only have 8. Which speeds can we rule out?', o: ['Only 3', '3 and everything slower', '3 and everything faster'], a: 1, why: 'Eating slower takes even longer. One try rules out a whole side, and that is binary search.' },
    { at: 5, hide: true, q: '4 works and 3 was too slow. Are we done?', o: ['Yes, the answer is 4', 'No, 5 could be better'], a: 0, why: 'Nothing is left between "too slow" and "works", so 4 is the slowest speed that works.' },
  ],
  198: [
    { at: 2, q: 'House 0 gave us $2. House 1 is next door and holds $7. What gives us more?', o: ['Keep the $2', 'Take the $7 instead'], a: 1, why: 'We cannot have both, because they are neighbours. 7 beats 2.' },
    { at: 4, q: 'Our best is $11 with house 2. House 3 holds $3, and the best before house 2 was $7. What now?', o: ['Skip house 3', 'Rob house 3'], a: 0, why: 'Robbing means giving up house 2: 7 + 3 = 10. Skipping keeps 11.' },
    { at: 5, q: 'We skipped house 3 and still have $11. House 4 holds $1. What now?', o: ['Skip it', 'Rob it'], a: 1, why: 'House 3 was not robbed, so there is no alarm: 11 + 1 = 12.' },
  ],
  1768: [
    { at: 3, q: 'We have taken "a" and "p". Which letter comes next?', o: ['"b", from the first word', '"q", from the second word'], a: 0, why: 'The words take turns, and the first word goes first in each round.' },
    { at: 7, q: 'The first word has no letters left, but the second still has "s". What now?', o: ['Leave it out', 'Add it to the end'], a: 1, why: 'When one word runs out, the rest of the other one simply follows.' },
  ],
  1071: [
    { at: 1, q: 'If both strings are made of the same block, does it matter which one we glue on first?', o: ['Yes', 'No'], a: 1, why: 'Either way you get the same block over and over, so s + t equals t + s.' },
    { at: 3, q: 'What is the longest length that divides both 6 and 4?', o: ['2', '3', '4'], a: 0, why: '6 = 3 × 2 and 4 = 2 × 2. A length of 4 fails, because it does not fit evenly into 6.' },
  ],
  1431: [
    { at: 2, q: 'Kid 0 has 2 candies and would get 3 more. The best is 5. Can this kid lead?', o: ['No, that is only a tie', 'Yes, a tie counts'], a: 1, why: '2 + 3 = 5, and the problem says ties count.' },
    { at: 5, q: 'Kid 3 has 1 candy and would get 3 more. Is that enough?', o: ['Yes', 'No'], a: 1, why: '1 + 3 = 4, one short of 5.' },
  ],
  345: [
    { at: 1, q: 'The left pointer is on "l" and the right one is on "e". What happens?', o: ['Swap them', 'The left pointer moves on'], a: 1, why: '"l" is not a vowel. We only swap when both pointers are on vowels.' },
    { at: 3, q: 'Now the left pointer is on "e" and the right one is on "d". Which one moves?', o: ['The right one', 'The left one'], a: 0, why: 'The left one already found a vowel, so it waits. The right one keeps looking.' },
  ],
  151: [
    { at: 2, q: 'How can we reverse the list of words in place?', o: ['Swap the two ends, then move inward', 'Swap each word with its neighbour'], a: 0, why: 'The first and last word trade places, then the next two inside them, until we meet in the middle.' },
    { at: 4, q: 'The original sentence had extra spaces. How many go between the words now?', o: ['As many as before', 'Exactly one'], a: 1, why: 'Splitting threw the messy spaces away, so we join with one clean space.' },
  ],
  238: [
    { at: 1, q: 'Division is not allowed. How can we get the answer for one position?', o: ['Left product × right product', 'The product of the whole array'], a: 0, why: 'Everything on its left times everything on its right is every number except itself.' },
    { at: 7, q: 'Index 1 has 1 stored from the left. Everything on its right multiplies to 12. What is its answer?', o: ['13', '12', '24'], a: 1, why: '1 × 12 = 12. Check: 1 × 3 × 4 = 12, without the 2.' },
  ],
  334: [
    { at: 2, q: 'first is 2. The next number is 1. What do we do?', o: ['Ignore it, 2 came earlier', 'Make 1 the new first'], a: 1, why: 'A smaller start is easier to build on, so keep the smallest one seen.' },
    { at: 4, q: 'first is 1 and second is 5. The next number is 0. What happens to second?', o: ['It stays 5', 'It is cleared'], a: 0, why: 'Only first changes. second = 5 still means "something smaller came before me".' },
    { at: 6, q: 'second is 4. The next number is 6. Do we have three rising numbers?', o: ['Yes', 'No'], a: 0, why: '6 is bigger than 4, and 4 already had a smaller number before it.' },
  ],
  443: [
    { at: 2, q: '"a" repeats 2 times. What do we write?', o: ['a a', '2 a', 'a 2'], a: 2, why: 'The letter first, then how many times it repeats.' },
    { at: 7, q: 'We wrote a2b2c3. What is the new length?', o: ['6', '7', '3'], a: 0, why: 'Six cells hold the answer. The old seventh cell no longer counts.' },
  ],
  283: [
    { at: 2, q: 'w waits on a 0, and r moves on to a 1. What happens?', o: ['Skip the 1', 'Swap them'], a: 1, why: 'The non-zero number jumps forward, and the zero moves back.' },
    { at: 6, q: 'All the non-zero numbers are in front. Do we still have to write zeroes at the end?', o: ['No, they are already there', 'Yes, two of them'], a: 0, why: 'Every swap pushed a zero back, so they all ended up behind the numbers.' },
  ],
  392: [
    { at: 2, q: 'We need "b" now, but the next letter of t is "h". Which pointer moves?', o: ['Only the one in t', 'Only the one in s', 'Both'], a: 0, why: 'We still need "b", so the pointer in s waits while we look further in t.' },
    { at: 4, q: 'We found "b" and now need "c". Where do we look?', o: ['From the start of t', 'After the "b" in t'], a: 1, why: 'The letters must appear in order, so we never go back.' },
  ],
  1679: [
    { at: 2, q: 'The ends are 1 and 4. That is 5, and we need 6. Which pointer moves?', o: ['Left, to a bigger number', 'Right, to a smaller number'], a: 0, why: 'The sum is too small. The list is sorted, so only moving the left pointer can raise it.' },
    { at: 3, q: 'Now it is 3 + 4 = 7, one too many. Which pointer moves?', o: ['Left', 'Right'], a: 1, why: 'The sum is too big, so bring in a smaller number from the right.' },
  ],
  1456: [
    { at: 1, q: 'The window has 1 vowel. Next, "i" enters and "a" leaves. How many vowels now?', o: ['0', '1', '2'], a: 1, why: 'One vowel comes in and one goes out, so the count stays the same.' },
    { at: 4, q: 'All 3 letters in this window are vowels. Can a later window beat it?', o: ['Yes', 'No'], a: 1, why: 'A window only has 3 letters, so 3 is the most possible. The code could stop here, but carrying on does no harm.' },
  ],
  1004: [
    { at: 6, q: 'We have used both flips, and the next cell is another 0. What do we do?', o: ['Start again with an empty window', 'Move l right until a 0 falls out'], a: 1, why: 'Dropping one old zero makes room for the new one, and we keep the rest of the window.' },
    { at: 11, q: 'The window is 6 wide and starts with a 0. One more 0 enters. How wide is it after we fix it?', o: ['5', '6', '7'], a: 1, why: 'One cell comes in on the right and the 0 on the left drops out, so it is still 6.' },
  ],
  1493: [
    { at: 1, q: 'What if the array were all 1s? Would we still have to delete one?', o: ['Yes', 'No'], a: 0, why: 'We must delete exactly one element. That is why the answer is r − l, one less than the size of the window.' },
    { at: 5, q: 'The window already holds one 0, and another 0 is next. What must happen?', o: ['Count both zeros', 'l moves until the first 0 falls out'], a: 1, why: 'We can delete only one element, so the window may hold only one zero.' },
  ],
  1732: [
    { at: 2, q: 'The biker is at -5 and climbs 1. What is the altitude now?', o: ['1', '-4', '-6'], a: 1, why: 'Each number is a change, not a height: -5 + 1 = -4.' },
    { at: 5, q: 'The best is 1. The last leg drops 7. What happens to the best?', o: ['It stays 1', 'It drops to -6'], a: 0, why: 'The best remembers the highest point reached. Going down later does not change it.' },
  ],
  2215: [
    { at: 1, q: 'We will ask "is this number in the other array?" again and again. What answers that fastest?', o: ['Reading the array each time', 'A set'], a: 1, why: 'A set answers in one step, however many numbers it holds.' },
    { at: 3, q: '2 is in both arrays. Where does it go?', o: ['In neither answer', 'In both answers'], a: 0, why: 'We only keep numbers that the other side does not have.' },
  ],
  1207: [
    { at: 1, q: 'What do we have to compare at the end?', o: ['The values', 'How often each value appears'], a: 1, why: 'The question is whether two values appear the same number of times.' },
    { at: 7, q: 'The counts are 3, 2 and 1. How can we check that no count repeats?', o: ['Put them in a set', 'Add them up'], a: 0, why: 'A set drops repeats. If it is as big as the list of counts, they were all different.' },
  ],
  1657: [
    { at: 2, q: 'Can swapping ever create a letter that a word does not have?', o: ['No', 'Yes'], a: 0, why: 'We can only move or trade letters that are already there, so both words need the same letters.' },
    { at: 3, q: 'One word has counts 2, 3, 1 for a, b, c. The other has 1, 2, 3. Is that a problem?', o: ['Yes, "a" has different counts', 'No, letters can trade counts'], a: 1, why: 'Trading two letters trades their counts. Only the list of counts has to match: 1, 2, 3.' },
  ],
  2352: [
    { at: 4, q: 'Column 0 reads 3, 1, 2. Row 0 reads 3, 2, 1. Do they match?', o: ['Yes', 'No'], a: 1, why: 'The numbers are the same, but the order is different.' },
    { at: 5, q: 'Column 1 reads 2, 7, 7. How many rows match it?', o: ['0', '1', '2'], a: 1, why: 'Row 2 is exactly 2, 7, 7, and the map finds it in one look.' },
  ],
  2390: [
    { at: 5, q: 'A star comes. Which letter does it remove?', o: ['"t", the last one', '"l", the first one'], a: 0, why: 'A star removes the closest letter on its left, and that is always the top of the stack.' },
    { at: 6, q: 'Here is a second star. What does it remove?', o: ['Nothing, "t" is already gone', '"e"'], a: 1, why: 'With "t" gone, "e" is now the closest letter on the left.' },
  ],
  394: [
    { at: 5, q: 'A bracket opens. What do we do with the "a" and the 2?', o: ['Write "aa" right away', 'Save them on the stack'], a: 1, why: 'The 2 belongs to what is inside the bracket. We pause this work and come back when it closes.' },
    { at: 7, q: 'The bracket closes. We have "c", and the stack holds "a" and 2. What is the text now?', o: ['"acac"', '"acc"', '"cca"'], a: 1, why: 'Repeat only "c" 2 times, then put it after the saved "a".' },
    { at: 8, q: 'The outer bracket closes, with a count of 3. What gets repeated?', o: ['All of "acc"', 'Only the last "c"'], a: 0, why: 'Everything inside that bracket is repeated: "acc" 3 times.' },
  ],
  933: [
    { at: 6, q: 'The window goes from 1 to 3001. Does the call at time 1 still count?', o: ['Yes', 'No'], a: 0, why: 'It sits exactly on the edge, and the edge is included.' },
    { at: 8, q: 'The window now starts at 2. Which call has to leave?', o: ['The newest one', 'The oldest one'], a: 1, why: 'Calls arrive in order, so the oldest is always at the front. That is why a queue fits.' },
  ],
  649: [
    { at: 1, q: 'Seat 0 (Radiant) goes first. Which Dire senator should it ban?', o: ['Seat 1, the next to act', 'Seat 2, the last one'], a: 0, why: 'Seat 1 would act next and ban one of ours, so stop it first.' },
    { at: 2, q: 'Seat 2 (Dire) and seat 3 (Radiant) are next. Who bans whom?', o: ['3 bans 2', '2 bans 3'], a: 1, why: 'The lower seat acts first.' },
    { at: 3, q: 'Two are left: Radiant with turn 4 and Dire with turn 6. Who wins?', o: ['Dire', 'Radiant'], a: 1, why: '4 comes before 6, so Radiant acts first and bans the last Dire senator.' },
  ],
  2095: [
    { at: 1, q: 'fast moves two nodes for every one that slow moves. Where is slow when fast reaches the end?', o: ['Near the end too', 'Around the middle'], a: 1, why: 'Half the speed covers half the distance, so we find the middle without counting.' },
    { at: 4, q: 'slow is just before the middle node. How do we remove 7?', o: ['Point slow’s arrow past it', 'Move every later node back'], a: 0, why: 'In a linked list, a node that nothing points to is gone. One arrow does it.' },
  ],
  328: [
    { at: 1, q: 'odd is on node 1 and even is on node 2. Where should node 1 point?', o: ['To node 2', 'To node 3'], a: 1, why: 'Node 3 is the next odd one, so skip over the even one.' },
    { at: 5, q: 'We have two chains now. How do we join them?', o: ['Last odd → first even', 'Last even → first odd'], a: 0, why: 'All the odd nodes come first, then all the even ones.' },
  ],
  2130: [
    { at: 1, q: 'The list is 1, 4, 2, 6, 3, 5. Which node is the twin of 4?', o: ['2', '3', '5'], a: 1, why: '4 is second from the front, so its twin is second from the back.' },
    { at: 4, q: 'We need to read the second half from the back, but the arrows only go forward. What helps?', o: ['Reverse the second half', 'Sort the list'], a: 0, why: 'Turn its arrows around and we can walk both halves side by side.' },
  ],
  872: [
    { at: 1, q: 'We always go left before right. Which leaf of tree 1 do we reach first?', o: ['2', '3', '4'], a: 2, why: '2 has children, so it is not a leaf. 4 is the leaf furthest to the left.' },
    { at: 4, q: 'Tree 1 gave 4, 5, 3. What must the first leaf of tree 2 be?', o: ['4', 'Any of the three'], a: 0, why: 'The leaves must match in the same order, not just be the same set.' },
  ],
  1448: [
    { at: 2, q: 'Node 1 is below the root, which is 3. Is node 1 good?', o: ['Yes', 'No'], a: 1, why: 'A good node has nothing bigger above it, and 3 is bigger than 1.' },
    { at: 3, q: 'The path down is now 3, 1, 3. Is the last 3 good?', o: ['Yes, a tie is fine', 'No, it is not bigger than the root'], a: 0, why: 'Nothing above it is bigger than 3, and that is all we need.' },
  ],
  437: [
    { at: 3, q: 'Next is node 3, and the running sum becomes 18. Which earlier sum proves that a path of 8 ends here?', o: ['8', '10', '26'], a: 1, why: '18 − 10 = 8, so the nodes after that point, 5 and 3, add up to 8.' },
    { at: 8, q: 'The left side is finished and we move to the right side. Should the left side’s sums stay in seen?', o: ['Yes', 'No, take them out'], a: 1, why: 'A path only goes downward, so it cannot use nodes from another branch.' },
  ],
  1372: [
    { at: 3, q: 'We just stepped left. Which step keeps the zigzag going?', o: ['Left again', 'Right'], a: 1, why: 'A zigzag has to change direction every time.' },
    { at: 5, q: 'Back up at the parent, which we reached by a step right. What if we step right again?', o: ['The count starts again at 1', 'The count goes up to 3'], a: 0, why: 'Two rights in a row break the zigzag, so only this last step counts.' },
  ],
  236: [
    { at: 4, q: 'Node 2 hears nothing from 7, and "4" from its other child. What does it report?', o: ['Nothing', '4', '2'], a: 1, why: 'Only one side found something, so pass that up unchanged.' },
    { at: 5, q: 'Node 5 hears "6" from the left and "4" from the right. What does that tell us?', o: ['5 is the answer', 'We must keep going up'], a: 0, why: 'One target is on each side, so this is the lowest place where they meet.' },
  ],
  199: [
    { at: 2, q: 'The next level holds 2 and 3. Which one do we see from the right?', o: ['2', '3'], a: 1, why: 'The last node of a level stands in front of all the others.' },
    { at: 4, q: 'The deepest level only has 7, over on the left side. Can we see it from the right?', o: ['Yes', 'No'], a: 0, why: 'Nothing on its level is in the way. That is why going right every time is not enough.' },
  ],
  1161: [
    { at: 3, q: 'Level 3 holds 7 and -8. Does it beat the best sum, 7?', o: ['Yes', 'No'], a: 1, why: '7 − 8 = -1, which is less than 7.' },
    { at: 4, q: 'The sums are 1, 7 and -1. What do we return?', o: ['2, the level', '7, the sum'], a: 0, why: 'The question asks which level is best, not how big its sum is.' },
  ],
  700: [
    { at: 1, q: 'We are at 8 and want 6. Where can it be?', o: ['On the left', 'On the right', 'On either side'], a: 0, why: 'In a search tree, everything smaller is on the left.' },
    { at: 2, q: 'Now we are at 4 and still want 6. Which way?', o: ['Left', 'Right'], a: 1, why: '6 is larger than 4. Every step rules out a whole side of the tree.' },
  ],
  450: [
    { at: 3, q: '3 has two children, 2 and 4. Which value can take its place?', o: ['5, its parent', '4, the next value in order'], a: 1, why: '4 is bigger than everything on the left and smaller than the rest on the right. (2, the value just before it, would work too.)' },
    { at: 5, q: '4 is in the tree twice now. Which one do we remove?', o: ['The old one, lower down', 'The one we just copied up'], a: 0, why: 'The copy is doing the job of 3. The old 4 is a leaf here, so it is easy to remove.' },
  ],
  841: [
    { at: 6, q: 'The stack holds rooms 2 and 3. Which one do we enter next?', o: ['3, the newest', '2, the oldest'], a: 0, why: 'A stack gives back the last thing we put in. (The answer would be the same in any order.)' },
    { at: 7, q: 'Room 3 holds the key to room 0. Do we go there?', o: ['Yes', 'No'], a: 1, why: 'We have already been in room 0. Without this check we could walk in circles forever.' },
  ],
  547: [
    { at: 2, q: 'City 0 is joined to 1, and 1 is joined to 2. Is city 2 in the same province as 0?', o: ['No, there is no direct road', 'Yes'], a: 1, why: 'Being connected through another city counts too.' },
    { at: 4, q: 'The search from city 0 has nowhere left to go, and city 3 was never reached. What does that mean?', o: ['3 starts a new province', '3 joins province 1'], a: 0, why: 'If there were any way from 0 to 3, the search would have found it.' },
  ],
  1466: [
    { at: 1, q: 'The first road goes from 0 to 1. Everyone has to reach city 0. Do we flip it?', o: ['Yes', 'No'], a: 0, why: 'City 1 needs a way to 0, and this road leads the wrong way.' },
    { at: 3, q: 'The next road goes from 2 to 3. Do we flip it?', o: ['Yes', 'No'], a: 1, why: 'City 3 is closer to 0, so this road already points the right way.' },
  ],
  399: [
    { at: 1, q: 'a / b = 2 and b / c = 3. What is a / c?', o: ['5', '6', '1.5'], a: 1, why: 'Multiply along the way: a / b × b / c = 2 × 3 = 6. The b cancels out.' },
    { at: 4, q: 'a / c is 6. What is c / a?', o: ['1/6', '-6', 'We cannot know'], a: 0, why: 'Walk the same path backwards and every number turns over: 1/3 × 1/2 = 1/6.' },
  ],
  1926: [
    { at: 1, q: 'We want the nearest exit. How should we explore?', o: ['Follow one path as far as it goes', 'One ring at a time'], a: 1, why: 'Visit everything 1 step away, then 2 steps away, and so on. The first exit we meet is the nearest.' },
    { at: 4, q: 'Say the next ring touches the border. Do we have to keep looking for a shorter way out?', o: ['No', 'Yes'], a: 0, why: 'Every closer cell was already checked, so nothing can be shorter.' },
  ],
  215: [
    { at: 4, q: 'The heap may hold only 2 numbers, and now it has 3. Which one do we throw out?', o: ['The largest', 'The newest', 'The smallest'], a: 2, why: 'We want the 2 largest numbers, so the smallest of the three cannot be one of them.' },
    { at: 11, q: 'The heap holds 5 and 6, the two largest. Which one is the 2nd largest?', o: ['5', '6'], a: 0, why: 'The smaller of the top 2 is the 2nd largest, and a min-heap keeps it on top.' },
  ],
  2336: [
    { at: 1, q: 'The set never ends. Do we have to store all its numbers?', o: ['Yes', 'No, one counter is enough'], a: 1, why: 'Everything from next upward is still there, so we only need to remember where that starts.' },
    { at: 4, q: 'next is 3, and 1 was just added back. What does popSmallest return?', o: ['1', '3'], a: 0, why: 'Numbers in the heap were added back, so they are always smaller than next.' },
  ],
  2542: [
    { at: 2, q: 'We add pairs with nums2 going from large to small. Which pair always sets the minimum?', o: ['The newest one', 'The first one'], a: 0, why: 'Each new nums2 is no bigger than the ones before it, so it is the minimum.' },
    { at: 5, q: 'The heap holds 1, 2 and 3. We add another 3, but may keep only three. Which one goes?', o: ['The one we just added', 'The 1'], a: 1, why: 'The minimum is already fixed, so we want the biggest sum. Drop the smallest number.' },
  ],
  2462: [
    { at: 2, q: 'The cheapest on the left costs 2, and so does the cheapest on the right. Who is hired?', o: ['The left one', 'The right one'], a: 0, why: 'On a tie, the worker who stands earlier in the line wins.' },
    { at: 3, q: 'The left group is one short now. Where does the new person come from?', o: ['From the right group', 'From the unclaimed middle'], a: 1, why: 'The next person in line who is in neither group moves up.' },
  ],
  374: [
    { at: 1, q: 'The pick is somewhere from 1 to 10. What is the best first guess?', o: ['1, then work upward', '5, near the middle'], a: 1, why: 'A middle guess rules out about half the numbers, whatever the reply is.' },
    { at: 2, q: '6 to 10 are left. What do we guess next?', o: ['8, the middle again', '6, the next number'], a: 0, why: 'Halving is the safe plan. 6 would be a lucky guess here, but we do not know that yet.' },
  ],
  2300: [
    { at: 3, q: 'Potion 3 works with this spell. Do we have to test 4 and 5?', o: ['Yes', 'No'], a: 1, why: 'They are stronger, so they work too. That is what sorting gives us.' },
    { at: 5, q: 'The first potion that works is at index 1, and there are 5 potions. How many work?', o: ['4', '1', '5'], a: 0, why: 'Everything from index 1 to the end works: 5 − 1 = 4.' },
    { at: 7, q: 'Spell 1 needs a potion of at least 7. The strongest is 5. How many work?', o: ['5', '1', '0'], a: 2, why: 'Not even the strongest potion is enough.' },
  ],
  162: [
    { at: 1, q: 'The middle is 3, and the number after it is 5. On which side is there surely a peak?', o: ['The right', 'The left', 'We cannot tell'], a: 0, why: 'The ground rises to the right. It either falls again somewhere or ends at the edge, and both give a peak.' },
    { at: 2, q: 'Now the middle is 6, and the number after it is 4. Where is there surely a peak?', o: ['To the right', 'Here or to the left'], a: 1, why: 'The ground falls after 6, so 6 itself could be the peak. Keep it in the range.' },
  ],
  17: [
    { at: 1, q: 'Each of the two digits offers 3 letters. How many words can we make?', o: ['6', '9', '5'], a: 1, why: 'Every first letter goes with every second letter: 3 × 3 = 9.' },
    { at: 5, q: 'All the words that start with "a" are done. What now?', o: ['Step back and choose "b"', 'Add a third letter'], a: 0, why: 'That is backtracking: undo the last choice and try the next one.' },
  ],
  216: [
    { at: 4, q: '1 + 2 + 3 is only 6, and we need 7. What do we try next?', o: ['Take out 3 and try 4', 'Clear everything and start with 2'], a: 0, why: 'Undo only the last choice. 1 and 2 may still lead somewhere.' },
    { at: 9, q: 'Everything that starts with 1 is done, so now we start with 2. May we use 1 after it?', o: ['Yes', 'No'], a: 1, why: 'Every set with a 1 in it was already tried. Only going upward avoids finding the same set twice.' },
    { at: 14, q: 'We have 3, and still need 4 from two larger digits. Is that possible?', o: ['Yes', 'No'], a: 1, why: 'The two smallest are 4 and 5, and they already add up to 9.' },
  ],
  1137: [
    { at: 1, q: 'Each term is the sum of the three before it. What comes after 0, 1, 1?', o: ['1', '3', '2'], a: 2, why: '0 + 1 + 1 = 2.' },
    { at: 2, q: 'How many old terms do we have to remember to keep going?', o: ['All of them', 'Only the last three'], a: 1, why: 'Older terms are never used again, so three variables are enough.' },
  ],
  746: [
    { at: 1, q: 'We can reach step 2 from step 0 (fee 1) or from step 1 (fee 100). Which is better?', o: ['From step 0', 'From step 1'], a: 0, why: 'Both starts are free, so only the fee matters: 1 is less than 100.' },
    { at: 9, q: 'To the top: 5 + 1 from step 9, or 4 + 100 from step 8. What is the cheapest total?', o: ['104', '6', '4'], a: 1, why: 'Step 8 was cheaper to reach, but its fee is 100. Always compare the full cost.' },
  ],
  790: [
    { at: 1, q: 'The rule is: twice the last answer, plus the one three places back. We have 1, 1, 2. What comes next?', o: ['5', '4', '3'], a: 0, why: '2 × 2 + 1 = 5.' },
    { at: 3, q: 'We now have 1, 1, 2, 5, 11. What is the answer for width 5?', o: ['22', '27', '24'], a: 2, why: '2 × 11 + 2 = 24.' },
  ],
  62: [
    { at: 1, q: 'Cell (1, 1) can be entered from above or from the left, with 1 route each. How many routes reach it?', o: ['1', '2', '4'], a: 1, why: 'Every route comes from one side or the other, so add them: 1 + 1 = 2.' },
    { at: 8, q: 'The last cell has 5 routes from above and 10 from the left. How many in total?', o: ['50', '10', '15'], a: 2, why: 'Add, do not multiply: 5 + 10 = 15.' },
  ],
  1143: [
    { at: 1, q: '"a" and "a" match. What goes in this cell?', o: ['1 + the diagonal value', 'The value from above'], a: 0, why: 'We use up one letter from each word, so we add 1 to the best answer without them.' },
    { at: 2, q: '"a" and "c" do not match. What goes in the cell?', o: ['0', 'The larger of above and left'], a: 1, why: 'Drop one of the two letters and keep whatever was better. What we already found is not lost.' },
    { at: 15, q: '"e" and "e" match, and the diagonal value is 2. What is the answer?', o: ['2', '3'], a: 1, why: '2 + 1 = 3: the letters a, c, e.' },
  ],
  714: [
    { at: 3, q: 'We bought at 1, so hold is -1. Today the price is 8 and the fee is 2. What is the profit if we sell?', o: ['5', '7', '6'], a: 0, why: '-1 + 8 − 2 = 5.' },
    { at: 4, q: 'We have 5 in cash and the price drops to 4. Is it worth holding a share again?', o: ['No, we already made a profit', 'Yes'], a: 1, why: 'Holding a share with 1 left over beats the old way of holding one, which left us at -1.' },
  ],
  72: [
    { at: 1, q: '"h" and "r" are different. What is the cheapest way to fix that?', o: ['Replace "h" with "r"', 'Delete "h", then insert "r"'], a: 0, why: 'A replacement is 1 edit. Deleting and inserting is 2.' },
    { at: 5, q: 'Both letters are "o". How many new edits do we need?', o: ['1', 'None'], a: 1, why: 'They already match, so copy the diagonal value.' },
  ],
  338: [
    { at: 3, q: '3 is 011. Without its last bit it is 001, which has one 1. How many does 3 have?', o: ['1', '2', '3'], a: 1, why: 'One from the smaller number, plus the last bit, which is 1.' },
    { at: 6, q: '6 is 110. Without its last bit it is 011, which has two 1s. How many does 6 have?', o: ['2', '3'], a: 0, why: 'The bit we dropped was a 0, so nothing is added.' },
  ],
  136: [
    { at: 1, q: 'What do you get when you XOR a number with itself?', o: ['The same number', '0'], a: 1, why: 'XOR marks where two numbers differ, and a number never differs from itself.' },
    { at: 4, q: 'We have already XORed with 1 and 2. Now 1 comes again. What does it do?', o: ['It cancels the first 1', 'It adds another 1'], a: 0, why: 'The order does not matter, so the two 1s cancel out even with a 2 between them.' },
  ],
  1318: [
    { at: 1, q: 'In the column on the right, a and b are both 0, but c is 1. How many flips?', o: ['0', '1', '2'], a: 1, why: 'One 1 is enough to make the OR come out as 1.' },
    { at: 2, q: 'In the middle column, a and b are both 1, but c is 0. How many flips?', o: ['2', '1'], a: 0, why: 'A single 1 left over would still make the OR 1, so both have to go.' },
  ],
  208: [
    { at: 2, q: '"car" is stored. How many new nodes does "cat" need?', o: ['3', '2', '1'], a: 2, why: '"c" and "a" are already there, so only "t" is new. Sharing the start is the whole idea.' },
    { at: 5, q: 'We search for "ca". The letters are there, but we only stored car, cat and dog. What do we return?', o: ['True', 'False'], a: 1, why: 'No ring on that node, so no word ends there.' },
    { at: 6, q: 'And what about startsWith("ca")?', o: ['True', 'False'], a: 0, why: 'Here the path only has to exist, and it does.' },
  ],
  1268: [
    { at: 1, q: 'We want all products with the same start to sit next to each other. What does that?', o: ['Group them by length', 'Sort them'], a: 1, why: 'In alphabetical order, words with the same beginning are always neighbours.' },
    { at: 4, q: 'Now we type "mou". How many products still match?', o: ['2', '3', '5'], a: 0, why: 'Only mouse and mousepad.' },
  ],
  435: [
    { at: 2, q: 'Which interval should we keep first?', o: ['The longest one', 'The one that ends first'], a: 1, why: 'The earlier it ends, the more room is left for the others.' },
    { at: 4, q: 'The next one goes from 1 to 3, and our line is at 3. Can we keep it?', o: ['Yes', 'No'], a: 1, why: 'It starts at 1, before the line, so it overlaps something we already kept.' },
  ],
  452: [
    { at: 2, q: 'The first balloon goes from 1 to 6. Where should we shoot?', o: ['At 1, its left end', 'At 6, its right end'], a: 1, why: 'It is the last place that still hits it, so it has the best chance of hitting later balloons too.' },
    { at: 3, q: 'The next balloon goes from 2 to 8. Does the arrow at 6 pop it?', o: ['Yes', 'No'], a: 0, why: '6 is between 2 and 8.' },
    { at: 4, q: 'The next balloon goes from 7 to 12. What now?', o: ['The arrow at 6 pops it too', 'We need a new arrow'], a: 1, why: 'It starts at 7, to the right of our arrow.' },
  ],
  739: [
    { at: 2, q: 'Day 0 was 73 and is waiting. Day 1 is 74. What happens?', o: ['Day 0 gets its answer', 'Day 0 keeps waiting'], a: 0, why: '74 is warmer, so day 0 waited 1 day.' },
    { at: 8, q: 'Waiting are 75, 71 and 69. The next day is 72. How many get their answer?', o: ['1', '2', '3'], a: 1, why: '69 and 71 are cooler than 72. 75 is not, so it stays.' },
    { at: 12, q: '76 also beats 75 from day 2. Today is day 6. How long did day 2 wait?', o: ['1 day', '4 days', '6 days'], a: 1, why: '6 − 2 = 4. That is why the stack keeps the day, not just the temperature.' },
  ],
  901: [
    { at: 4, q: 'Today’s price is 70, and yesterday’s was 60. What is today’s span?', o: ['1', '2', '3'], a: 1, why: 'Today and yesterday. The day before was 80, which is higher, so the count stops there.' },
    { at: 6, q: 'The price is 75. The last days were 80, 60, 70, 60. What is today’s span?', o: ['2', '3', '4'], a: 2, why: 'Today plus 60, 70 and 60. The 70 already stood for 2 days, so we never look at the first 60 again.' },
  ],
};
