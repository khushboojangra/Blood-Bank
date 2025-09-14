import React, { useEffect, useState } from "react";

export default function Organization() {
  const [orgs, setOrgs] = useState([]);

  useEffect(() => {
    fetch("/organizations.json")
      .then((res) => res.json())
      .then((data) => {
        setOrgs(data);
        localStorage.setItem("orgs", JSON.stringify(data));
      })
      .catch(() => setOrgs([]));
  }, []);

  return (
    <div className="main-container">
      <h2>Partner Organizations</h2>
      <div className="grid grid-2">
        {orgs.map((o) => (
          <div key={o.id} className="card">
            <h3>{o.name}</h3>
            <p><strong>📞</strong> {o.contact}</p>
            <p><strong>📧</strong> {o.email}</p>
            <p><strong>📍</strong> {o.address}</p>
            <p><strong>📅</strong> {o.upcomingEvent}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
