import React from "react";
import { Box } from '@mui/material';
import "./contact.css";
import { NavbarAll, Footer } from '../landing';

const Contact = () => {
  return (
    <Box className="landing-page">
      <NavbarAll />
      <section className="aboutall">
      {/* Blue banner */}
      <div className="aboutall-hero">
        <h1>CONTACT US</h1>
        {/* diamond notch */}
        <span className="aboutall-notch" aria-hidden="true" />
      </div>

      {/* Two columns */}
      <div className="aboutall-grid">
        {/* LEFT: Office */}
        <div className="col left">
          <h2>Office</h2>
          <span className="short-line" aria-hidden="true" />

          <div className="block">
            <h3>The Office</h3>
            <p>
              <strong>Address:</strong> 1101 N Armenia Ave Tampa, FL 33607
            </p>
            <p>
              <strong>Phone:</strong> (813) 397-5060
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:sales@efilemadeeasy.com">
                sales@efilemadeeasy.com
              </a>
            </p>
          </div>
        </div>

        {/* RIGHT: Business Hours */}
        <div className="col right">
          <h2>Business Hours</h2>
          <div className="thin-rule" aria-hidden="true" />

          <div className="block">
            <h3>Business Hours</h3>
            <p>Monday – Friday 9am EST to 8pm EST</p>
            <p>Saturday – 9am EST to 5pm EST</p>
            <p>Sunday – Closed</p>
          </div>

          <span className="short-line bottom" aria-hidden="true" />
        </div>
      </div>

      {/* bottom steel-blue strip (like the site) */}
      <div className="aboutall-bottombar" />
      </section>
      <Footer />
    </Box>
  );
};

export default Contact;
