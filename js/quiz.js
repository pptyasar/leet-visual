// "Guess the next move": questions that pause a lesson, by problem number.
// at: the step they are asked on. hide: that step's own text gives the answer away, so show it only after the guess.
// o: the choices, a: index of the right one, why: shown after any guess.
// A lesson listed here also starts with "Think first": its code and hints stay covered until asked for.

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
};
