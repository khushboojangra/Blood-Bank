import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <nav className="p-4 bg-red-600 text-white flex gap-4">
      <Link to="/">Home</Link>
      {isLoggedIn ? (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/registration">Registration</Link>
          <Link to="/hospital">Hospital</Link>
          <Link to="/feedback">Feedback</Link>
          
          <button
            onClick={handleLogout}
            style={{ background: "transparent", border: "none", color: "white", cursor: "pointer" }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;
