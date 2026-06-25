import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h1>🌾 Farmer Crop Advisory System</h1>
      <p>Smart farming ki smart solution</p>

      <button onClick={() => navigate("/dashboard")}>
        Continue ▶️
      </button>
    </div>
  );
}

export default Home;