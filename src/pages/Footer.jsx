import React from "react";

export default function Footer() {
  return (
    <footer style={{
      background: "#222",
      color: "#fff",
      padding: "40px 20px",
      marginTop: "40px"
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 20 }}>
        
        {/* Contact Info */}
        <div style={{ minWidth: 220 }}>
          <h3>Contact Us</h3>
          <p>Email: <a href="mailto:info@bloodbank.com" style={{ color: "#fff", textDecoration: "underline" }}>info@bloodbank.com</a></p>
          <p>Phone: <a href="tel:+911234567890" style={{ color: "#fff", textDecoration: "underline" }}>+91 12345 67890</a></p>
          <p>Address: 123 Main Street, Chandigarh, India</p>
        </div>

        {/* Quick Links */}
        <div style={{ minWidth: 220 }}>
          <h3>Quick Links</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><a href="/" style={{ color: "#fff", textDecoration: "underline" }}>Home</a></li>
            <li><a href="/donor-registration" style={{ color: "#fff", textDecoration: "underline" }}>Donate Blood</a></li>
            <li><a href="/receiver" style={{ color: "#fff", textDecoration: "underline" }}>Request Blood</a></li>
            <li><a href="/about" style={{ color: "#fff", textDecoration: "underline" }}>About Us</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div style={{ minWidth: 220 }}>
          <h3>Follow Us</h3>
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>Twitter</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>Instagram</a>
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: 30, fontSize: 14, color: "#aaa" }}>
        &copy; {new Date().getFullYear()} LifeBlood Blood Bank. All Rights Reserved.
      </div>
    </footer>
  );
}
