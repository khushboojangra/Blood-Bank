import React, { useState, useEffect } from "react";
import "./ReceiverRegistration.css";

export default function ReceiverRegistration() {
  const [receiver, setReceiver] = useState({
    name: "",
    age: "",
    gender: "",
    bloodType: "",
    contact: "",
    email: "",
    requiredDate: "",
    organization: "",
  });

  const [eligibility, setEligibility] = useState({
    urgentNeed: false,
    noAllergies: false,
    approvedByDoctor: false,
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
    setReceiver({ ...receiver, [e.target.name]: e.target.value });
  };

  const handleEligibilityChange = (e) => {
    setEligibility({ ...eligibility, [e.target.name]: e.target.checked });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const eligible = Object.values(eligibility).every((v) => v === true);
    if (!eligible) {
      alert("You are not eligible to receive blood based on your answers.");
      return;
    }
    const receivers = JSON.parse(localStorage.getItem("receivers")) || [];
    receivers.push(receiver);
    localStorage.setItem("receivers", JSON.stringify(receivers));
    alert("Receiver registered successfully!");

    setReceiver({
      name: "",
      age: "",
      gender: "",
      bloodType: "",
      contact: "",
      email: "",
      requiredDate: "",
      organization: "",
    });
    setEligibility({
      urgentNeed: false,
      noAllergies: false,
      approvedByDoctor: false,
    });
  };

  return (
    <div className="receiver-page">
      <form className="receiver-form" onSubmit={handleSubmit}>
        <div className="section">
          <h2>Personal Details</h2>
          <input
            name="name"
            placeholder="Full Name"
            value={receiver.name}
            onChange={handleChange}
            className="input"
            required
          />
          <input
            name="age"
            placeholder="Age"
            type="number"
            value={receiver.age}
            onChange={handleChange}
            className="input"
            required
          />
          <select
            name="gender"
            value={receiver.gender}
            onChange={handleChange}
            className="input"
            required
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <select
            name="bloodType"
            value={receiver.bloodType}
            onChange={handleChange}
            className="input"
            required
          >
            <option value="">Select Blood Type</option>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <input
            name="contact"
            placeholder="Contact Number"
            value={receiver.contact}
            onChange={handleChange}
            className="input"
            required
          />
          <input
            name="email"
            placeholder="Email"
            type="email"
            value={receiver.email}
            onChange={handleChange}
            className="input"
            required
          />
          <input
            name="requiredDate"
            type="date"
            value={receiver.requiredDate}
            onChange={handleChange}
            className="input"
            required
          />
          <select
            name="organization"
            value={receiver.organization}
            onChange={handleChange}
            className="input"
            required
          >
            <option value="">Select Organization</option>
            {organizations.map((org, index) => (
              <option key={index} value={org}>
                {org}
              </option>
            ))}
          </select>
        </div>

        <div className="section">
          <h2>Eligibility Questions</h2>
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="urgentNeed"
              checked={eligibility.urgentNeed}
              onChange={handleEligibilityChange}
            />{" "}
            Blood required urgently
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="noAllergies"
              checked={eligibility.noAllergies}
              onChange={handleEligibilityChange}
            />{" "}
            No allergies to blood products
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="approvedByDoctor"
              checked={eligibility.approvedByDoctor}
              onChange={handleEligibilityChange}
            />{" "}
            Approved by doctor
          </label>
        </div>

        <button type="submit" className="btn-submit">
          Register as Receiver
        </button>
      </form>
    </div>
  );
}
