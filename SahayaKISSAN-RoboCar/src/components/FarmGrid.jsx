import { useState, useEffect } from "react";
import GridCell from "./GridCell";
import { createGridData } from "../utils/createGrid";
import { generateSpiralPath } from "../utils/spiralTraversal";
import { boostNeighborPriority } from "../utils/priorityUtils";
import { generatePriorityPath } from "../utils/priorityTraversal";
import "../styles/grid.css";

const FarmGrid = ({ config }) => {
  const rows = Math.floor(config.farmLength / config.cropLength);
  const cols = Math.floor(config.farmWidth / config.cropWidth);

  // traversal mode
  const [mode, setMode] = useState("spiral"); // spiral | adaptive

  // grid state (digital twin)
  const [grids, setGrids] = useState(() =>
    createGridData(rows, cols)
  );

  // robot state
  const [robotPos, setRobotPos] = useState(null);
  const [path, setPath] = useState([]);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);

  // select starting grid
  const setStartingGrid = (gridId) => {
    const grid = grids.find((g) => g.id === gridId);
    if (!grid) return;

    setGrids((prev) =>
      prev.map((g) => ({
        ...g,
        isStart: g.id === gridId
      }))
    );

    setRobotPos({ row: grid.row, col: grid.col });
  };

  // start scan (spiral or adaptive)
  const startScan = () => {
    if (!robotPos) {
      alert("Select a starting grid first");
      return;
    }

    let initialPath = [];

    if (mode === "spiral") {
      initialPath = generateSpiralPath(rows, cols);
    } else {
      initialPath = generatePriorityPath(grids);
    }

    setPath(initialPath);
    setStep(0);
    setRunning(true);
  };

  // robot movement + scanning engine
  useEffect(() => {
    if (!running || step >= path.length) {
      setRunning(false);
      return;
    }

    const timer = setTimeout(() => {
      const next = path[step];
      setRobotPos(next);

      setGrids((prev) => {
        let updated = prev.map((g) => {
          if (g.row === next.row && g.col === next.col) {
            const healthLevels = ["healthy", "mild", "moderate", "severe"];
            const health =
              healthLevels[Math.floor(Math.random() * 4)];

            return {
              ...g,
              status: "scanned",
              health,
              scanCount: g.scanCount + 1,
              lastScannedAt: new Date().toISOString(),
              priority:
                health === "severe"
                  ? 5
                  : health === "moderate"
                  ? 3
                  : 1
            };
          }
          return g;
        });

        const scannedGrid = updated.find(
          (g) => g.row === next.row && g.col === next.col
        );

        // boost neighbor priority if disease detected
        if (scannedGrid && scannedGrid.health !== "healthy") {
          updated = boostNeighborPriority(
            updated,
            scannedGrid,
            rows,
            cols
          );
        }

        return updated;
      });

      setStep((s) => s + 1);
    }, 600); // movement speed (ms)

    return () => clearTimeout(timer);
  }, [running, step, path, grids, mode, rows, cols]);

  return (
    <div className="grid-wrapper">
      <div className="controls">
        <button
          className={mode === "spiral" ? "active" : ""}
          onClick={() => setMode("spiral")}
        >
          Spiral Mode
        </button>

        <button
          className={mode === "adaptive" ? "active" : ""}
          onClick={() => setMode("adaptive")}
        >
          Adaptive Mode
        </button>

        <button onClick={startScan}>
          ▶ Start Scan
        </button>
      </div>

      <div
        className="farm-grid"
        style={{
          gridTemplateRows: `repeat(${rows}, 40px)`,
          gridTemplateColumns: `repeat(${cols}, 40px)`
        }}
      >
        {grids.map((grid) => (
          <GridCell
            key={grid.id}
            grid={grid}
            robotPos={robotPos}
            onSelectStart={setStartingGrid}
          />
        ))}
      </div>
    </div>
  );
};

export default FarmGrid;
