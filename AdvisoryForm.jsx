import { useNavigate } from "react-router-dom";

function AdvisoryForm() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h2>Farmer Details</h2>

      <input placeholder="Name" />
      <input placeholder="Mobile" />
      <input placeholder="Crop" />
      <input placeholder="Land (acres)" />

      <button onClick={() => navigate("/result")}>
        Submit
      </button>
    </div>
  );
}

export default AdvisoryForm;