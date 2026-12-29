
import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <h2>Dashboard</h2>
        <p>Welcome back to WorkSphere!</p>
      </div>

      <div className="navbar-right">
        <span className="notification">🔔</span>

        <div className="profile">
          <div className="profile-avatar">M</div>
          <div>
            <h4>Admin</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
