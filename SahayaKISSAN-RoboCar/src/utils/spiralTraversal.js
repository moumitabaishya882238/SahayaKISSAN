export const generateSpiralPath = (rows, cols) => {
  const path = [];

  let top = 0;
  let bottom = rows - 1;
  let left = 0;
  let right = cols - 1;

  while (top <= bottom && left <= right) {
    // left → right
    for (let c = left; c <= right; c++) {
      path.push({ row: top, col: c });
    }
    top++;

    // top → bottom
    for (let r = top; r <= bottom; r++) {
      path.push({ row: r, col: right });
    }
    right--;

    if (top <= bottom) {
      // right → left
      for (let c = right; c >= left; c--) {
        path.push({ row: bottom, col: c });
      }
      bottom--;
    }

    if (left <= right) {
      // bottom → top
      for (let r = bottom; r >= top; r--) {
        path.push({ row: r, col: left });
      }
      left++;
    }
  }

  return path;
};
