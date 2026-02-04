import { useState } from "react";
import FarmForm from "../components/FarmForm";
import FarmGrid from "../components/FarmGrid";

const FarmPlanner = () => {
  const [farmConfig, setFarmConfig] = useState(null);

  return (
    <div className="page">
      <h1 className="title">SahayaKisan – Farm Planner</h1>

      {!farmConfig ? (
        <FarmForm onSubmit={setFarmConfig} />
      ) : (
        <FarmGrid config={farmConfig} />
      )}
    </div>
  );
};

export default FarmPlanner;
