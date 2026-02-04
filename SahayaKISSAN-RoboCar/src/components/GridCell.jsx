const GridCell = ({ grid, robotPos, onSelectStart }) => {
  const isRobotHere =
    robotPos &&
    robotPos.row === grid.row &&
    robotPos.col === grid.col;

  const getClass = () => {
    if (grid.isStart) return "cell start";
    if (grid.health === "severe") return "cell severe";
    if (grid.health === "moderate") return "cell moderate";
    if (grid.health === "mild") return "cell mild";
    if (grid.health === "healthy") return "cell healthy";
    return "cell unscanned";
  };

  return (
    <div
      className={getClass()}
      onClick={() => onSelectStart(grid.id)}
    >
      {isRobotHere && <div className="robot">🤖</div>}
    </div>
  );
};

export default GridCell;
