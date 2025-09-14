import React, { useEffect, useState } from "react";
import StockChart from "../components/StockCharts";

export default function Dashboard() {
  const [donors, setDonors] = useState([]);
  const [receivers, setReceivers] = useState([]);
  const [orgs, setOrgs] = useState([]);

  useEffect(() => {
    const d = JSON.parse(localStorage.getItem("donors")) || [];
    const r = JSON.parse(localStorage.getItem("receivers")) || [];
    const o = JSON.parse(localStorage.getItem("orgs")) || null;

    setDonors(d);
    setReceivers(r);

    if (o && o.length) setOrgs(o);
    else {
      fetch("/organizations.json")
        .then((res) => res.json())
        .then((data) => setOrgs(data))
        .catch(() => setOrgs([]));
    }
  }, []);

  // compute stock: count donors per bloodGroup
  const stockMap = donors.reduce((acc, d) => {
    const bg = (d.bloodGroup || "Unknown").toUpperCase();
    acc[bg] = (acc[bg] || 0) + 1;
    return acc;
  }, {});
  const stockArray = Object.keys(stockMap).sort().map((k) => ({ bloodGroup: k, units: stockMap[k] }));

  // issued list: use receivers as issued requests
  const issued = (receivers || []).slice().reverse();

  return (
    <div className="main-container">
      <h2>Dashboard</h2>

      <div className="grid" style={{ gridTemplateColumns: "1fr 360px", gap: 20 }}>
        <div>
          <div className="grid grid-3" style={{ marginBottom: 18 }}>
            <div className="card stat">
              <h3>Total Donors</h3>
              <p style={{ fontSize: 22 }}>{donors.length}</p>
            </div>
            <div className="card stat">
              <h3>Total Receivers</h3>
              <p style={{ fontSize: 22 }}>{receivers.length}</p>
            </div>
            <div className="card stat">
              <h3>Partner Orgs</h3>
              <p style={{ fontSize: 22 }}>{orgs.length}</p>
            </div>
          </div>

          <div className="card" style={{ marginBottom: 18 }}>
            <h3>Blood Stock Overview</h3>
            {stockArray.length ? (
              <>
                <StockChart data={stockArray} />
                <div style={{ marginTop: 12 }}>
                  {stockArray.map((s) => (
                    <div key={s.bloodGroup} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0" }}>
                      <div style={{ fontWeight: 700 }}>{s.bloodGroup}</div>
                      <div>{s.units} unit(s)</div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p>No donor stock available yet.</p>
            )}
          </div>

          <div className="card">
            <h3>Recent Issued Requests</h3>
            {issued.length ? (
              <div className="table-wrapper">
                <table>
                  <thead><tr><th>Name</th><th>Blood</th><th>Date</th></tr></thead>
                  <tbody>
                    {issued.slice(0, 8).map((r) => (
                      <tr key={r.id}><td>{r.name}</td><td>{r.bloodGroup}</td><td>{r.date}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <p>No issued requests yet.</p>}
          </div>
        </div>

        <aside>
          <div className="card">
            <h3>Quick Actions</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
              <button className="btn" onClick={() => window.location.assign("/donor-registration")}>Register Donor</button>
              <button className="btn" onClick={() => window.location.assign("/receiver-registration")}>Add Receiver</button>
              <button className="btn secondary" onClick={() => window.location.assign("/organization")}>View Orgs</button>
            </div>
          </div>

          <div className="card" style={{ marginTop: 12 }}>
            <h3>Notes</h3>
            <p style={{ color: "#555" }}>
              Stock counts are derived from registered donors. In a real system, stock would be managed by blood units and expiry dates.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
