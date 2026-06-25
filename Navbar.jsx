import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h3>🌾 Farmer Advisory</h3>

      <div>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Crops</Link>
        <Link to="/reviews">Reviews</Link>
      </div>
    </div>
  );
}

export default Navbar;