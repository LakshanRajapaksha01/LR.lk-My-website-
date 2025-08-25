import React from "react";
import { Link } from "react-router-dom";
import "./NavigationBar.css";
import logo from "../assets/images/ChatGPT Image Aug 15, 2025, 02_24_04 AM.png";

const NavigationBar: React.FC = () => {
  return (
    <nav className="navigation-bar">
      <div className="nav-container">
        {/* Logo/Brand Section */}
        <div className="nav-brand">
          <div className="brand-icon"><img src={logo} alt="Logo" width={35} height={35} /></div>
          <span className="brand-text">LakshanRajapaksha.lk</span>
        </div>

        {/* Navigation Links */}
        <div className="nav-links">
          <Link to="/" className="nav-link active">
            Home
          </Link>
          <Link to="/classes" className="nav-link">
            Classes
          </Link>
          <Link to="/results" className="nav-link">
            Results
          </Link>
          <Link to="/pay-fees" className="nav-link">
            Pay Fees
          </Link>
          <Link to="/recordings" className="nav-link">
            Recordings
          </Link>
          <Link to="/dashboard" className="nav-link">
            Dashboard
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="nav-auth">
          <button className="login-button">Login</button>
          <button className="signup-button">Sign Up</button>
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar;
