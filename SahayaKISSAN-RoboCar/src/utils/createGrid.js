export const createGridData = (rows, cols) => {
  const grids = [];

  let id = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      grids.push({
        id,
        row: r,
        col: c,

        status: "unscanned",
        health: "unknown",
        disease: null,
        confidence: null,

        sensors: {
          temperature: null,
          humidity: null,
          soilMoisture: null
        },

        lastScannedAt: null,
        scanCount: 0,
        priority: 1,
        isStart: false
      });
      id++;
    }
  }

  return grids;
};
