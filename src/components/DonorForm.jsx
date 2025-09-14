import React, { useState, useEffect } from "react";
import "./DonorRegistration.css"; // We'll style using this CSS

export default function DonorRegistration() {
  const [donor, setDonor] = useState({
    name: "",
    age: "",
    gender: "",
    bloodType: "",
    contact: "",
    email: "",
    scheduleDate: "",
    organization: "",
  });

  const [eligibility, setEligibility] = useState({
    isHealthy: false,
    minWeight: false,
    recentIllness: false,
    recentSurgery: false,
  });

  const [organizations, setOrganizations] = useState([]);

  useEffect(() => {
    setOrganizations([
      "Red Cross",
      "Life Blood Foundation",
      "City Blood Bank",
      "Haryana Blood Organization",
    ]);
  }, []);

  const handleChange = (e) => {
    setDonor({ ...donor, [e.target.name]: e.target.value });
  };

  const handleEligibilityChange = (e) => {
    setEligibility({ ...eligibility, [e.target.name]: e.target.checked });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const eligible = Object.values(eligibility).every((v) => v === true);
    if (!eligible) {
      alert("You are not eligible to donate blood based on your answers.");
      return;
    }

    const donors = JSON.parse(localStorage.getItem("donors")) || [];
    donors.push(donor);
    localStorage.setItem("donors", JSON.stringify(donors));

    alert("Donor registered successfully!");

    setDonor({
      name: "",
      age: "",
      gender: "",
      bloodType: "",
      contact: "",
      email: "",
      scheduleDate: "",
      organization: "",
    });

    setEligibility({
      isHealthy: false,
      minWeight: false,
      recentIllness: false,
      recentSurgery: false,
    });
  };

  return (
    <div
      className="donor-background"
      style={{
        backgroundImage: "url('/donor.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px"
      }}
    >
      <form
        className="donor-form"
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.3)", // semi-transparent for visibility
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          padding: "40px 30px",
          borderRadius: "12px",
          maxWidth: "600px",
          width: "100%",
          boxShadow: "0 8px 20px rgba(0,0,0,0.25)"
        }}
      >
        <div className="section">
          <h2 style={{ color: "#c0392b", textAlign: "center", marginBottom: "20px" }}>
            Personal Details
          </h2>
          <input name="name" placeholder="Full Name" value={donor.name} onChange={handleChange} className="input" required />
          <input name="age" placeholder="Age" type="number" value={donor.age} onChange={handleChange} className="input" required />
          <select name="gender" value={donor.gender} onChange={handleChange} className="input" required>
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <select name="bloodType" value={donor.bloodType} onChange={handleChange} className="input" required>
            <option value="">Select Blood Type</option>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <input name="contact" placeholder="Contact Number" value={donor.contact} onChange={handleChange} className="input" required />
          <input name="email" placeholder="Email" type="email" value={donor.email} onChange={handleChange} className="input" required />
          <input name="scheduleDate" type="date" value={donor.scheduleDate} onChange={handleChange} className="input" required />
          <select name="organization" value={donor.organization} onChange={handleChange} className="input" required>
            <option value="">Select Organization</option>
            {organizations.map((org, index) => (
              <option key={index} value={org}>
                {org}
              </option>
            ))}
          </select>
        </div>

        <div className="section">
          <h2 style={{ color: "#c0392b", textAlign: "center", margin: "20px 0" }}>Eligibility Questions</h2>
          <label className="checkbox-label">
            <input type="checkbox" name="isHealthy" checked={eligibility.isHealthy} onChange={handleEligibilityChange} /> I am healthy
          </label>
          <label className="checkbox-label">
            <input type="checkbox" name="minWeight" checked={eligibility.minWeight} onChange={handleEligibilityChange} /> I weigh at least 50kg
          </label>
          <label className="checkbox-label">
            <input type="checkbox" name="recentIllness" checked={eligibility.recentIllness} onChange={handleEligibilityChange} /> I have not been ill recently
          </label>
          <label className="checkbox-label">
            <input type="checkbox" name="recentSurgery" checked={eligibility.recentSurgery} onChange={handleEligibilityChange} /> No recent surgery
          </label>
        </div>

        <button type="submit" className="btn-submit" style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#c0392b",
          color: "#fff",
          fontWeight: "bold",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          cursor: "pointer",
          marginTop: "20px",
          transition: "0.3s"
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#e74c3c")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#c0392b")}
        >
          Register as Donor
        </button>
      </form>
    </div>
  );
}
