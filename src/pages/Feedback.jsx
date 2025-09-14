import React, { useState, useEffect } from "react";
import "./Feedback.css";

export default function Feedback() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      setError("Please fill in all fields.");
      return;
    }

    const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
    feedbacks.push({ name, email, message, date: new Date().toLocaleString() });
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

    setSuccess("Thank you for your feedback!");
    setError("");
    setMessage("");
    setName("");
    setEmail("");
  };

  return (
    <div
      className="feedback-background"
      style={{
        backgroundImage: "url('/feedback.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px"
      }}
    >
      <div
        className="feedback-card"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.3)", // make semi-transparent
          backdropFilter: "blur(10px)", // blur background behind card
          WebkitBackdropFilter: "blur(10px)",
          padding: "40px 30px",
          borderRadius: "12px",
          maxWidth: "500px",
          width: "100%",
          boxShadow: "0 8px 20px rgba(0,0,0,0.25)"
        }}
      >
        <h1 className="title" style={{ textAlign: "center", marginBottom: "25px", color: "#c0392b" }}>
          📝 Feedback
        </h1>

        {success && <p className="success-msg" style={{ color: "green", textAlign: "center", marginBottom: "15px" }}>{success}</p>}
        {error && <p className="error-msg" style={{ color: "red", textAlign: "center", marginBottom: "15px" }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
          />

          <label>Email</label>
          <input
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
          />

          <label>Message</label>
          <textarea
            className="input textarea"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message here..."
            rows="5"
          />

          <button
            type="submit"
            className="btn-submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#c0392b",
              color: "#fff",
              fontWeight: "bold",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              cursor: "pointer",
              marginTop: "15px",
              transition: "0.3s"
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#e74c3c")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#c0392b")}
          >
            Send Feedback
          </button>
        </form>
      </div>
    </div>
  );
}
