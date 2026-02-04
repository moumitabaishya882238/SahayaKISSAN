export const generatePriorityPath = (grids) => {
  return [...grids]
    .filter((g) => g.status !== "scanned")
    .sort((a, b) => b.priority - a.priority)
    .map((g) => ({ row: g.row, col: g.col }));
};
