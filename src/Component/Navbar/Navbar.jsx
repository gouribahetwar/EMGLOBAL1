import React, { useState } from "react";
import { BrowserRouter as Router, NavLink } from "react-router-dom";
import logoimg from "../../assets/logo.png";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggle = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <Router>
      <nav className="navbar">
        {/* Logo */}
        <a href="#" className="logo">
          <img src={logoimg} alt="Logo" />
          <span className="logo-text">EM GLOBAL</span>
        </a>

        {/* Desktop + Mobile Menu */}
        <div className={`nav-container ${menuOpen ? "open" : ""}`}>
          <ul className="nav-links">
            <li><NavLink to="/cards" onClick={closeMenu}>Cards</NavLink></li>
            <li><NavLink to="/crypto" onClick={closeMenu}>Crypto</NavLink></li>
            <li><NavLink to="/rewards" onClick={closeMenu}>Rewards</NavLink></li>
            <li><NavLink to="/learn" onClick={closeMenu}>Learn</NavLink></li>
          </ul>
          <div className="nav-right-buttons">
            <a href="#SignIn" className="sign-btn" onClick={closeMenu}>Sign In</a>
            <a href="#Started" className="color-btn" onClick={closeMenu}>Get Started</a>
          </div>
        </div>

        {/* Hamburger / Close button */}
        <div className="menu-icon" onClick={handleToggle}>
          {menuOpen ? "✖" : "☰"}
        </div>
      </nav>
    </Router>
  );
}
