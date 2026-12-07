
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

function Header() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("You have logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="header">
      <div>
        <h2>Welcome Back! 👋</h2>
        <p>Manage your expenses smartly.</p>
      </div>

      <div className="header-profile">
        <div className="profile-icon">
          {user?.fullName?.charAt(0).toUpperCase() || "A"}
        </div>

        <div>
          <h4>{user?.fullName || "My Account"}</h4>
          <span>Personal Wallet</span>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Header;
