import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup({ handleSignup }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const submitSignup = async (e) => {
    e.preventDefault();
    setError(""); 
    setSuccess("");

    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    const result = await handleSignup({ name, email, password });
    if (result.success) {
      setSuccess("Signup successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 1500);
    } else {
      setError(result.message || "Signup failed");
    }
  };

  return (
    <div
      style={{
        backgroundImage: "url('/login.jpg')",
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
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          padding: "40px 30px",
          borderRadius: "12px",
          maxWidth: "400px",
          width: "100%",
          boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative"
        }}
      >
       

        <h2 style={{ textAlign: "center", marginBottom: "25px", color: "#c0392b", fontSize: "28px", fontWeight: "bold" }}>Signup</h2>

        {error && <p style={{ color: "red", textAlign: "center", marginBottom: "15px" }}>{error}</p>}
        {success && <p style={{ color: "green", textAlign: "center", marginBottom: "15px" }}>{success}</p>}

        <form style={{ width: "100%" }} onSubmit={submitSignup}>
          <label style={{ fontWeight: "bold", marginBottom: "5px", display: "block" }}>Name</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter your full name"
            required
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "16px"
            }}
          />

          <label style={{ fontWeight: "bold", marginBottom: "5px", display: "block" }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "16px"
            }}
          />

          <label style={{ fontWeight: "bold", marginBottom: "5px", display: "block" }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter a password"
            required
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "25px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "16px"
            }}
          />

          <button
            type="submit"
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
              transition: "0.3s"
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#e74c3c")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#c0392b")}
          >
            Signup
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px" }}>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            style={{ color: "#c0392b", cursor: "pointer", fontWeight: "bold" }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
