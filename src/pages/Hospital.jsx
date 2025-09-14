import React, { useState, useEffect } from "react";
import "./Hospital.css";

export default function Hospital() {
  const [donors, setDonors] = useState([]);
  const [receivers, setReceivers] = useState([]);
  const [organizations, setOrganizations] = useState([]);
  const [bloodFilter, setBloodFilter] = useState(""); // Filter state

  useEffect(() => {
    const donorsData = JSON.parse(localStorage.getItem("donors")) || [];
    const receiversData = JSON.parse(localStorage.getItem("receivers")) || [];

    setDonors(donorsData);
    setReceivers(receiversData);

    const orgs = Array.from(
      new Set([
        ...donorsData.map((d) => d.organization),
        ...receiversData.map((r) => r.organization),
      ])
    );
    setOrganizations(orgs);
  }, []);

  const handleBloodFilterChange = (e) => {
    setBloodFilter(e.target.value);
  };

  const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  return (
    <div className="hospital-container">
      <h1 className="title">🏥 Hospital Dashboard</h1>

      <div className="filter-section">
        <label>Filter by Blood Type: </label>
        <select value={bloodFilter} onChange={handleBloodFilterChange} className="input">
          <option value="">All</option>
          {bloodTypes.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {organizations.length === 0 && <p>No donor or receiver data available.</p>}

      {organizations.map((org, index) => (
        <div key={index} className="organization-section">
          <h2>{org}</h2>

          <div className="tables-container">
            <div className="table-card">
              <h3>Donors</h3>
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Blood Type</th>
                    <th>Age</th>
                    <th>Contact</th>
                    <th>Email</th>
                    <th>Schedule</th>
                  </tr>
                </thead>
                <tbody>
                  {donors
                    .filter((d) => d.organization === org)
                    .filter((d) => (bloodFilter ? d.bloodType === bloodFilter : true))
                    .map((d, i) => (
                      <tr key={i}>
                        <td>{d.name}</td>
                        <td>{d.bloodType}</td>
                        <td>{d.age}</td>
                        <td>{d.contact}</td>
                        <td>{d.email}</td>
                        <td>{d.scheduleDate}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            <div className="table-card">
              <h3>Receivers</h3>
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Blood Type</th>
                    <th>Age</th>
                    <th>Contact</th>
                    <th>Email</th>
                    <th>Required Date</th>
                  </tr>
                </thead>
                <tbody>
                  {receivers
                    .filter((r) => r.organization === org)
                    .filter((r) => (bloodFilter ? r.bloodType === bloodFilter : true))
                    .map((r, i) => (
                      <tr key={i}>
                        <td>{r.name}</td>
                        <td>{r.bloodType}</td>
                        <td>{r.age}</td>
                        <td>{r.contact}</td>
                        <td>{r.email}</td>
                        <td>{r.requiredDate}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
