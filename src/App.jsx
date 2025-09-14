import React, { useState, useEffect } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DonorRegistration from "./pages/DonorRegistration";
import ReceiverRegistration from "./pages/ReceiverRegistration";
import Hospital from "./pages/Hospital";
import Organization from "./pages/Organization";
import Feedback from "./pages/Feedback";

function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load logged-in user from localStorage on app start
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedUser) setUser(loggedUser);
    setLoading(false);
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    navigate("/login");
  };

  // Dummy signup handler
  const handleSignup = async ({ name, email, password }) => {
    const newUser = { name, email, password }; // store password too (for demo)
    localStorage.setItem("loggedInUser", JSON.stringify(newUser));
    setUser(newUser);
    navigate("/dashboard");
    return { success: true };
  };

  // Dummy login handler
  const handleLogin = async (email, password) => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedUser && loggedUser.email === email && loggedUser.password === password) {
      setUser(loggedUser);
      navigate("/dashboard");
      return { success: true };
    } else {
      return { success: false, message: "Invalid credentials" };
    }
  };

  if (loading) return <div style={{ textAlign: "center", marginTop: "50px" }}>Loading...</div>;

  return (
    <div>
      <nav className="navbar">
        <h2>🩸 Blood Bank</h2>
        <div>
          <Link to="/">Home</Link>
          {user && <Link to="/dashboard">Dashboard</Link>}
          {user && <Link to="/donor-registration">Donor</Link>}
          {user && <Link to="/receiver-registration">Receiver</Link>}
          {user && <Link to="/hospital">Hospital</Link>}
          {user && <Link to="/organization">Organizations</Link>}
          {user && <Link to="/feedback">Feedback</Link>}
          {!user ? (
            <>
              <Link to="/signup">Signup</Link>
              <Link to="/login">Login</Link>
            </>
          ) : (
            <button className="btn small" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Login handleLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup handleSignup={handleSignup} />} />
        <Route path="/login" element={<Login handleLogin={handleLogin} />} />
        <Route path="/donor-registration" element={user ? <DonorRegistration user={user} /> : <Login handleLogin={handleLogin} />} />
        <Route path="/receiver-registration" element={user ? <ReceiverRegistration user={user} /> : <Login handleLogin={handleLogin} />} />
        <Route path="/hospital" element={user ? <Hospital user={user} /> : <Login handleLogin={handleLogin} />} />
        <Route path="/organization" element={user ? <Organization user={user} /> : <Login handleLogin={handleLogin} />} />
        <Route path="/feedback" element={user ? <Feedback user={user} /> : <Login handleLogin={handleLogin} />} />
      </Routes>
    </div>
  );
}

export default App;
