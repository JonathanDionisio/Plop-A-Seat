import { hasWrongItem, orderMet } from './items.js';

// Every kind of request: how to test it and what the passenger says.
// a = the passenger's seat, b = the other passenger's seat.
const beside = (a, b) => a.r === b.r && Math.abs(a.c - b.c) === 1;

export const RULES = {
  next:     { test: (a, b) => beside(a, b), text: 'I want to sit right next to {o}.' },
  notNext:  { test: (a, b) => !beside(a, b), text: 'Please don’t put me right next to {o}.' },
  notLeft:  { test: (a, b) => !(a.r === b.r && a.c === b.c - 1), text: 'Not directly on {o}’s left side.' },
  notRight: { test: (a, b) => !(a.r === b.r && a.c === b.c + 1), text: 'Not directly on {o}’s right side.' },
  sameRow:  { test: (a, b) => a.r === b.r, text: 'I want to share a row with {o}.' },
  otherRow: { test: (a, b) => a.r !== b.r, text: 'A different row from {o}, please.' },
  behind:   { test: (a, b) => a.c === b.c && a.r === b.r + 1, text: 'I want the seat straight behind {o}.' },
  ahead:    { test: (a, b) => a.r < b.r, text: 'I want a row closer to the front than {o}.' },
  window:   { test: (a) => a.window, text: 'I want a window seat.', solo: true },
  noWindow: { test: (a) => !a.window, text: 'Not near a window, please.', solo: true },
  front:    { test: (a) => a.front, text: 'I want to sit in the front row.', solo: true },
  back:     { test: (a) => a.back, text: 'I want to sit in the back row.', solo: true },
};

// null means it can't be checked yet because someone is still standing.
export function checkClue(clue, positions) {
  const a = positions[clue.who];
  const b = positions[clue.o];
  if (!a || (clue.o && !b)) return null;
  return RULES[clue.t].test(a, b);
}

export const clueText = (clue) => RULES[clue.t].text.replace('{o}', clue.o);

export const isSolved = (level, positions) =>
  level.names.every((name) => positions[name]) &&
  level.clues.every((clue) => checkClue(clue, positions));

// How a passenger feels: null while standing, 'sad' if any request is broken,
// 'happy' if all are met, 'unsure' while someone they mention is still standing.
export function moodOf(name, clues, positions, wanted, got) {
  if (!positions[name]) return null;
  const results = clues.filter((c) => c.who === name).map((c) => checkClue(c, positions));
  if (results.includes(false) || hasWrongItem(wanted, got)) return 'sad';
  return results.includes(null) || !orderMet(wanted, got) ? 'unsure' : 'happy';
}
