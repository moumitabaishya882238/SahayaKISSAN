import { useState } from "react";
import "../styles/form.css";

const FarmForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    farmLength: "",
    farmWidth: "",
    cropLength: "",
    cropWidth: "",
    interval: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="farm-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <input name="farmLength" placeholder="Farm Length (m)" onChange={handleChange} />
        <input name="farmWidth" placeholder="Farm Width (m)" onChange={handleChange} />
        <input name="cropLength" placeholder="Crop Length (m)" onChange={handleChange} />
        <input name="cropWidth" placeholder="Crop Width (m)" onChange={handleChange} />
        <input name="interval" placeholder="Scan Interval (minutes)" onChange={handleChange} />
      </div>

      <button type="submit">Generate Farm Grid</button>
    </form>
  );
};

export default FarmForm;
