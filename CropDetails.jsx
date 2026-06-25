import { useParams, useNavigate } from "react-router-dom";

function CropDetails() {
  const { name } = useParams();
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>🌾 {name} Details</h1>

      <div className="box">
        <p>Soil: Loamy Soil</p>
        <p>Water: Medium</p>
        <p>Climate: Warm</p>
        <p>Duration: 90-120 days</p>
      </div>

      <button onClick={() => navigate("/advisory")}>
        Get Advisory
      </button>
    </div>
  );
}

export default CropDetails;