module.exports = function solveSudoku(matrix) {
  const grid = matrix.map(row => row.slice());
  const rows = Array(9).fill(0), cols = Array(9).fill(0), boxes = Array(9).fill(0);
  const box = (r, c) => 3 * Math.floor(r / 3) + Math.floor(c / 3);
  const empty = [];
  grid.forEach((row, r) => row.forEach((value, c) => {
    if (!value) return empty.push([r, c]);
    const bit = 1 << value, b = box(r, c);
    if ((rows[r] | cols[c] | boxes[b]) & bit) throw new Error('Duplicate clue');
    rows[r] |= bit;
    cols[c] |= bit;
    boxes[b] |= bit;
  }));

  function solve() {
    // Branch on the empty cell with the fewest legal digits.
    let best, options, count = 10;
    for (const [r, c] of empty) {
      if (grid[r][c]) continue;
      const mask = 0x3fe & ~(rows[r] | cols[c] | boxes[box(r, c)]);
      if (!mask) return false;
      let size = 0;
      for (let bits = mask; bits; bits &= bits - 1) size++;
      if (size < count) {
        best = [r, c];
        options = mask;
        count = size;
      }
    }
    if (!best) return true;
    const [r, c] = best, b = box(r, c);
    for (let digit = 1; digit <= 9; digit++) {
      const bit = 1 << digit;
      if (!(options & bit)) continue;
      grid[r][c] = digit;
      rows[r] |= bit;
      cols[c] |= bit;
      boxes[b] |= bit;
      if (solve()) return true;
      rows[r] ^= bit;
      cols[c] ^= bit;
      boxes[b] ^= bit;
      grid[r][c] = 0;
    }
    return false;
  }
  if (!solve()) throw new Error('No solution');
  return grid;
};
