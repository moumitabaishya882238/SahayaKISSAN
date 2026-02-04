export const boostNeighborPriority = (grids, targetGrid, rows, cols) => {
  return grids.map((g) => {
    const isNeighbor =
      Math.abs(g.row - targetGrid.row) <= 1 &&
      Math.abs(g.col - targetGrid.col) <= 1;

    if (isNeighbor && g.id !== targetGrid.id) {
      return {
        ...g,
        priority: Math.min(g.priority + 1, 5)
      };
    }

    return g;
  });
};
