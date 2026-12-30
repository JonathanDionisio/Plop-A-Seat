// Turns vehicle positions (front = row 0) into places on the screen.
// Only the drawing turns. The rules never change.
export const gridSize = (rows) => ({ height: rows.length, width: Math.max(...rows.map((r) => r.length)) });

export function screenCell(r, c, { height, width }, facing) {
  const [row, column] = {
    top: [r, c],
    bottom: [height - 1 - r, width - 1 - c],
    right: [c, height - 1 - r],
    left: [width - 1 - c, r],
  }[facing];
  return { gridRow: row + 1, gridColumn: column + 1 };
}

// Makes the aisle narrower than the seats, whichever way it runs.
export function trackSizes(rows, facing) {
  const { height, width } = gridSize(rows);
  let across = Array.from({ length: width }, (_, c) =>
    rows.every((row) => row[c] === '_') ? '.35fr' : '1fr');
  if (facing === 'bottom' || facing === 'left') across = across.reverse();

  if (facing === 'top' || facing === 'bottom') {
    return { gridTemplateColumns: across.map((s) => `minmax(0, ${s})`).join(' ') };
  }
  return {
    gridTemplateColumns: `repeat(${height}, minmax(0, 1fr))`,
    gridTemplateRows: across.map((s) => (s === '1fr' ? '5rem' : '1.5rem')).join(' '),
  };
}
