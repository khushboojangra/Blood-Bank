import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
export default function Home({ user }) {
  const navigate = useNavigate();

  const [bloodType, setBloodType] = useState("");
  const [donationType, setDonationType] = useState("Whole Blood");
  const [selectedOrg, setSelectedOrg] = useState(""); // updated
  const [centers, setCenters] = useState([]);

  const bloodInfo = {
    "A+": { canDonateTo: "A+, AB+", canReceiveFrom: "A+, A-, O+, O-", fact: "Second most common blood type worldwide." },
    "A-": { canDonateTo: "A+, A-, AB+, AB-", canReceiveFrom: "A-, O-", fact: "Only 6% of people have A-." },
    "B+": { canDonateTo: "B+, AB+", canReceiveFrom: "B+, B-, O+, O-", fact: "About 9% of people have B+." },
    "B-": { canDonateTo: "B+, B-, AB+, AB-", canReceiveFrom: "B-, O-", fact: "Rare, only ~2% population." },
    "AB+": { canDonateTo: "AB+ only", canReceiveFrom: "All blood groups (Universal Receiver)", fact: "The rarest blood type (~3%)." },
    "AB-": { canDonateTo: "AB+, AB-", canReceiveFrom: "A-, B-, AB-, O-", fact: "Very rare (~1% of people)." },
    "O+": { canDonateTo: "O+, A+, B+, AB+", canReceiveFrom: "O+, O-", fact: "Most common blood type worldwide." },
    "O-": { canDonateTo: "All blood groups (Universal Donor)", canReceiveFrom: "O- only", fact: "Critical in emergencies & newborns." },
  };

  // Fetch centers data
  useEffect(() => {
    const local = JSON.parse(localStorage.getItem("orgs"));
    if (local?.length) {
      setCenters(local);
      return;
    }
    fetch("/organizations.json")
      .then((res) => res.json())
      .then((data) => setCenters(data))
      .catch(() => setCenters([]));
  }, []);

  // Handle donate button click
  const handleDonateClick = () => {
    if (!user) {
      alert("You need to login first to donate blood.");
      navigate("/login");
    } else {
      navigate("/donor-registration");
    }
  };

  // Function to calculate next eligible donation date (90 days)
  const nextDonationDate = (lastDonation) => {
    if (!lastDonation) return null;
    const lastDate = new Date(lastDonation);
    lastDate.setDate(lastDate.getDate() + 90);
    return lastDate.toDateString();
  };

  return (
    <div className="main-container">

      {/* ================= HERO SECTION ================= */}
      <section className="hero card" style={{ padding: 28 }}>
        <h1>Donate Blood — Save Lives</h1>
        <p style={{ maxWidth: 820, margin: "8px auto", color: "#444" }}>
          Learn about donating blood, select your blood type, choose the donation type, and find the nearest blood center to join a drive.
        </p>

        <button
          onClick={handleDonateClick}
          className="btn"
          style={{ marginTop: 20, padding: "12px 20px", fontWeight: 700 }}
        >
          Donate Blood
        </button>

        {/* 🔹 Selection controls */}
        <div style={{ marginTop: 20, display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
          <div style={{ minWidth: 220 }}>
            <label style={{ fontWeight: 700 }}>Select your blood type</label>
            <select className="input" value={bloodType} onChange={(e) => setBloodType(e.target.value)}>
              <option value="">-- Select --</option>
              {Object.keys(bloodInfo).map((type) => <option key={type}>{type}</option>)}
            </select>
          </div>

          <div style={{ minWidth: 280 }}>
            <label style={{ fontWeight: 700 }}>Type of donation</label>
            <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
              {["Whole Blood", "Plasma", "Platelets"].map((t) => (
                <button
                  key={t}
                  onClick={() => setDonationType(t)}
                  className="btn"
                  style={{
                    background: donationType === t ? "var(--primary)" : "#efefef",
                    color: donationType === t ? "#fff" : "#222",
                    border: donationType === t ? "none" : "1px solid #ddd",
                    fontWeight: 700,
                    padding: "10px 12px",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 🔹 Blood Type Info */}
        {bloodType && (
          <div className="card" style={{ marginTop: 20, maxWidth: 600, padding: 16, background: "#fafafa", border: "1px solid #ddd" }}>
            <h3>🩸 Information for {bloodType}</h3>
            <p><strong>Can Donate To:</strong> {bloodInfo[bloodType].canDonateTo}</p>
            <p><strong>Can Receive From:</strong> {bloodInfo[bloodType].canReceiveFrom}</p>
            <p><strong>Fact:</strong> {bloodInfo[bloodType].fact}</p>

            {user?.lastDonation && (
              <p style={{ marginTop: 10, color: "var(--primary)" }}>
                Your next eligible donation date: {nextDonationDate(user.lastDonation)}
              </p>
            )}
          </div>
        )}
      </section>

      {/* ================= WHY DONATE BLOOD ================= */}
      <section style={{ marginTop: 32 }}>
        <h2>Why Donate Blood?</h2>
        <div className="grid grid-3" style={{ gap: 16 }}>
          <div className="card">
            <h3>Save Lives</h3>
            <p>One donation can save up to three lives. Your blood can help patients in emergencies, surgeries, and chronic conditions.</p>
          </div>
          <div className="card">
            <h3>Health Benefits</h3>
            <p>Regular donation improves blood flow, reduces iron overload, and may lower risk of heart disease.</p>
          </div>
          <div className="card">
            <h3>Community Contribution</h3>
            <p>Blood donation strengthens community bonds and supports healthcare needs in your city or area.</p>
          </div>
        </div>
      </section>

      {/* ================= ELIGIBILITY & PROCESS ================= */}
      <section style={{ marginTop: 32 }}>
        <h2>Eligibility & Donation Process</h2>
        <div className="grid grid-2" style={{ gap: 16 }}>
          <div className="card">
            <h3>Who Can Donate?</h3>
            <ul>
              <li>Age 18–65 years</li>
              <li>Weight above 50 kg</li>
              <li>Healthy, with no infectious diseases</li>
              <li>No recent surgeries or vaccinations</li>
            </ul>
          </div>
          <div className="card">
            <h3>Donation Steps</h3>
            <ol>
              <li>Registration & basic health check</li>
              <li>Blood donation (10–15 minutes)</li>
              <li>Rest & refreshments post-donation</li>
              <li>Receive donor card or certificate</li>
            </ol>
          </div>
        </div>
      </section>

      {/* ================= AFTER DONATION CARE ================= */}
      <section style={{ marginTop: 32 }}>
        <h2>After Donation Care</h2>
        <div className="card">
          <ul>
            <li>Rest for 10–15 minutes immediately after donation</li>
            <li>Drink plenty of water</li>
            <li>Avoid heavy exercise for the rest of the day</li>
            <li>Eat iron-rich foods to replenish blood supply</li>
          </ul>
        </div>
      </section>

      {/* ================= ORGANIZATION DROPDOWN ================= */}
      <section style={{ marginTop: 32 }}>
        <div className="card">
          <h3>Select Blood Center / Organization</h3>
          <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap", alignItems: "center" }}>
            <select
              className="input"
              value={selectedOrg}
              onChange={(e) => setSelectedOrg(e.target.value)}
              style={{ minWidth: 220 }}
            >
              <option value="">-- Select Organization --</option>
              {centers.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name} ({c.address})
                </option>
              ))}
            </select>
            <button className="btn secondary" onClick={() => setSelectedOrg("")}>Reset</button>
          </div>

          {selectedOrg && (
            <div className="card" style={{ marginTop: 14, padding: 12 }}>
              {centers
                .filter((c) => c.name === selectedOrg)
                .map((c) => (
                  <div key={c.id}>
                    <h4 style={{ color: "var(--primary)" }}>{c.name}</h4>
                    <p><strong>Contact:</strong> {c.contact}</p>
                    <p><strong>Email:</strong> {c.email}</p>
                    <p><strong>Address:</strong> {c.address}</p>
                    <p style={{ marginTop: 8, display: "inline-block", background: "var(--accent)", padding: "6px 8px", borderRadius: 8 }}>
                      <strong>Event:</strong> {c.upcomingEvent}
                    </p>
                  </div>
                ))}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}
