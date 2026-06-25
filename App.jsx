import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("home");

  const [crop, setCrop] = useState("");

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [land, setLand] = useState("");
  const [error, setError] = useState("");

  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const crops = ["Rice", "Wheat", "Cotton", "Maize", "Sugarcane"];

  const handleSubmit = () => {
    if (!name || !mobile || !land) {
      setError("⚠️ Not Filled! Please fill all details");
      return;
    }
    setError("");
    setPage("result");
  };

  const bg = (url) => ({
    backgroundImage: `url(${url})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
  });

  return (
    <div>

      {/* 🏠 HOME */}
      {page === "home" && (
        <div className="overlay" style={bg("https://images.unsplash.com/photo-1500595046743-cd271d694d30")}>

          <h1>🌾 Farmer Crop Advisory System</h1>
          <p>Smart farming ki smart solution</p>

          <button onClick={() => setPage("dashboard")}>
            Continue ▶️
          </button>

          <button onClick={() => setPage("contact")}>
            Contact 📞
          </button>

        </div>
      )}

      {/* 🌱 DASHBOARD */}
      {page === "dashboard" && (
        <div className="overlay" style={bg("https://images.unsplash.com/photo-1500382017468-9049fed747ef")}>

          <h2>🌱 Select Crop</h2>

          <div className="grid">

            {crops.map((c, i) => (
              <div key={i} className="card">

                <h3>🌿 {c}</h3>

                <button
                  onClick={() => {
                    setCrop(c);
                    setPage("details");
                  }}
                >
                  View
                </button>

              </div>
            ))}

          </div>

        </div>
      )}

      {/* 🌾 DETAILS */}
      {page === "details" && (
        <div className="overlay" style={bg("https://images.unsplash.com/photo-1461354464878-ad92f492a5a0")}>

          <h1>🌾 {crop} Details</h1>

          <div className="box">
            <p>🌱 Soil: Loamy Soil</p>
            <p>💧 Water: Medium</p>
            <p>🌤 Climate: Warm Weather</p>
            <p>📅 Duration: 90-120 Days</p>
          </div>

          <button onClick={() => setPage("form")}>
            Get Advisory
          </button>

        </div>
      )}

      {/* 🧑‍🌾 FORM */}
      {page === "form" && (
        <div className="overlay" style={bg("https://images.unsplash.com/photo-1523741543316-beb7fc7023d8")}>

          <h2>🧑‍🌾 Farmer Details</h2>

          <div className="box">

            <input
              placeholder="Name"
              onChange={(e) => setName(e.target.value)}
            />

            <input
              placeholder="Mobile"
              onChange={(e) => setMobile(e.target.value)}
            />

            <input
              placeholder="Land (acres)"
              onChange={(e) => setLand(e.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <button onClick={handleSubmit}>
              Submit
            </button>

          </div>

        </div>
      )}

      {/* 📊 RESULT */}
      {page === "result" && (
        <div className="overlay" style={bg("https://images.unsplash.com/photo-1501004318641-b39e6451bec6")}>

          <h2>📊 Advisory Result</h2>

          <div className="box">
            <p>✔ Farmer: {name}</p>
            <p>✔ Crop: {crop}</p>
            <p>✔ Fertilizer: Urea 50kg/acre</p>
            <p>✔ Water: Every 5 days</p>
            <p>✔ Pest Control: Neem Spray</p>
          </div>

          <button onClick={() => setPage("home")}>
            Back Home
          </button>

        </div>
      )}

      {/* 📞 CONTACT */}
      {page === "contact" && (
        <div className="overlay" style={bg("https://images.unsplash.com/photo-1521737604893-d14cc237f11d")}>

          <h2>📞 Contact Us</h2>

          <div className="box">

            <input placeholder="Name" />
            <input placeholder="Email" />

            <textarea
              placeholder="Your Message"
              rows="4"
              onChange={(e) => setMsg(e.target.value)}
              style={{
                width: "90%",
                margin: "10px auto",
                padding: "10px",
                borderRadius: "8px",
              }}
            />

            <button
              onClick={() => {
                if (!msg) {
                  alert("⚠️ Please write message");
                  return;
                }
                setSent(true);
              }}
            >
              Send
            </button>

            {sent && (
              <p className="success">✅ Message Sent Successfully!</p>
            )}

          </div>

          <button onClick={() => setPage("home")}>
            Back Home
          </button>

        </div>
      )}

    </div>
  );
}