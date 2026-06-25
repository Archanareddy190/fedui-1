import CropCard from "../components/CropCard";

function Dashboard() {
  const crops = ["Rice", "Wheat", "Cotton", "Maize", "Sugarcane"];

  return (
    <div className="grid">
      {crops.map((crop, i) => (
        <CropCard key={i} name={crop} />
      ))}
    </div>
  );
}

export default Dashboard;