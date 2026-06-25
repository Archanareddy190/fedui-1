import { useNavigate } from "react-router-dom";

function CropCard({ name }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <h2>🌱 {name}</h2>

      <button onClick={() => navigate(`/crop/${name}`)}>
        View
      </button>
    </div>
  );
}

export default CropCard;