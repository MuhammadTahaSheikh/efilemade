import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./NavbarWithTopStrip.css";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="efme-wrap">
      {/* Top call strip (separate, fixed, light grey) */}
      {/* <div className="efme-callstrip">
        Give us a call: 813-397-5060
      </div> */}

      {/* Main nav bar (below strip) */}
      <div className={`efme-bar ${scrolled ? "efme-bar--scrolled" : ""}`}>
        <Link className="efme-logo" to="/" aria-label="Home">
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

        <button
          className="efme-burger"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`efme-drawer ${open ? "efme-drawer--open" : ""} ${
          scrolled ? "efme-drawer--white" : "efme-drawer--dark"
        }`}
        role="dialog"
        aria-modal="true"
      >
        <button
          className="efme-drawer__close"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>
        <nav className="efme-drawer__links" aria-label="Mobile">
          <Link to="/about" onClick={() => setOpen(false)}>About Us</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          <a href="#faq" onClick={() => setOpen(false)}>FAQ</a>
          <a href="#tutorials" onClick={() => setOpen(false)}>Tutorials</a>
          <a href="#signup" onClick={() => setOpen(false)}>Sign Up</a>
          <a href="#support" onClick={() => setOpen(false)}>Support</a>
          <a href="#login" onClick={() => setOpen(false)}>User Login</a>
        </nav>
      </div>

      <div
        className={`efme-backdrop ${open ? "efme-backdrop--show" : ""}`}
        onClick={() => setOpen(false)}
      />
    </header>
  );
};

export default Header;
