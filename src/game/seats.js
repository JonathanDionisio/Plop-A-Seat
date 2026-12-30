// Seat helpers. Plain JavaScript, no React.
export function seatsOf(rows) {
  return rows.flatMap((row, r) =>
    [...row].flatMap((cell, c) => cell !== 'S' ? [] : [{
      id: `${r}-${c}`, r, c,
      window: c === 0 || c === row.length - 1,
      front: r === 0,
      back: r === rows.length - 1,
    }]));
}

// Turns { name: seatId } into { name: seat }.
export function seatedPositions(seating, seats) {
  return Object.fromEntries(
    Object.entries(seating).map(([name, id]) => [name, seats.find((s) => s.id === id)]));
}

// Returns a new seating. Whoever was in the seat swaps places or stands up.
export function placePassenger(seating, name, seatId, sitting) {
  const next = { ...seating };
  if (sitting && sitting !== name) {
    if (seating[name]) next[sitting] = seating[name];
    else delete next[sitting];
  }
  next[name] = seatId;
  return next;
}
