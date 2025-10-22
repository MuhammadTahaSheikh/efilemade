import React from "react";
import { Link } from "react-router-dom";
import "./NavbarAll.css";

const NavbarAll = () => {
  return (
    <header className="efme-header">
      {/* Top call strip */}
      <div className="efme-callstrip">
        Give us a call: 813-397-5060
      </div>

      {/* Main navigation */}
      <div className="efme-navwrap">
        <Link 
          className="efme-brand" 
          to="/" 
          aria-label="Home"
        >
          <img
            src="https://www.efilemadeeasy.com/wp-content/uploads/2019/06/headlogo.png"
            alt="eFileMadeEasy"
          />
        </Link>

        <nav className="efme-links" aria-label="Primary">
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <a href="#faq">FAQ</a>
          <a href="#tutorials">Tutorials</a>
          <a href="#signup">Sign Up</a>
          <a href="#support">Support</a>
          <a href="#login">User Login</a>
        </nav>
      </div>

      {/* Steel-blue bottom bar */}
      <div className="efme-bottombar"></div>
    </header>
  );
};

export default NavbarAll;
