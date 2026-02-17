export const count = (input) => {
  if (!input || input.length === 0) return 0;

  const grid = Array.isArray(input) ? input : input.split('\n');
  const height = grid.length;
  const width = grid[0].length;

  let rectangles = 0;

  for (let r1 = 0; r1 < height; r1++) {
    for (let c1 = 0; c1 < width; c1++) {
      if (grid[r1][c1] !== '+') continue;

      for (let c2 = c1 + 1; c2 < width; c2++) {
        if (grid[r1][c2] !== '+') continue;
        if (!validHorizontal(grid, r1, c1, c2)) continue;

        for (let r2 = r1 + 1; r2 < height; r2++) {
          if (
            grid[r2][c1] === '+' &&
            grid[r2][c2] === '+' &&
            validHorizontal(grid, r2, c1, c2) &&
            validVertical(grid, c1, r1, r2) &&
            validVertical(grid, c2, r1, r2)
          ) {
            rectangles++;
          }
        }
      }
    }
  }

  return rectangles;
};

function validHorizontal(grid, row, c1, c2) {
  for (let c = c1 + 1; c < c2; c++) {
    if (grid[row][c] !== '-' && grid[row][c] !== '+') {
      return false;
    }
  }
  return true;
}

function validVertical(grid, col, r1, r2) {
  for (let r = r1 + 1; r < r2; r++) {
    if (grid[r][col] !== '|' && grid[r][col] !== '+') {
      return false;
    }
  }
  return true;
}
