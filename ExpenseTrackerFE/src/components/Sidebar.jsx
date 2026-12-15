
import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebars.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">SpendWise.</h2>

      <p className="menu-title">MAIN MENU</p>

      <NavLink to="/dashboard" className="menu-item">
        🏠 Dashboard
      </NavLink>

      <NavLink to="/transactions" className="menu-item">
        💳 Transactions
      </NavLink>

      <NavLink to="/analytics" className="menu-item">
        📊 Analytics
      </NavLink>

      <NavLink to="/settings" className="menu-item">
        ⚙️ Settings
      </NavLink>

      <div className="sidebar-bottom">
        <h3>Spend Smart!</h3>
        <p>Manage your money wisely.</p>
      </div>
    </div>
  );
}

export default Sidebar;
