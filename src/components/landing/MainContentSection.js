// import React from 'react';
// import { Box, Typography, Container } from '@mui/material';
// import './MainContentSection.css';

// const MainContentSection = () => {
//   return (
//     <Box className="main-content-section">
//       <Container maxWidth="md" className="content-container">
//         <Typography variant="h1" className="main-title">
//           eFileMadeEasy is an <strong>Incredibly Easy</strong> eFile Service.
//         </Typography>
        
//         <Box className="title-separator"></Box>
        
//         <Typography className="description-text">
//           eFileMadeEasy is a unique, one of a kind service, that eFiles pleadings with the state eportal and eServes your service list with the required service by email. With a few mouse clicks your document is completely prepared, filed and served. No more back and forth between programs, selecting files, scanning documents multiple times, typing in email addresses, and the other time wasting steps required to eFile. Save time, reduce mistakes, and do what you do best practice law.
//         </Typography>

//         <Typography variant="h3" className="trial-text">
//           Try eFileMadeEasy and get <strong>2 Weeks Free</strong>
//         </Typography>
//       </Container>
//     </Box>
//   );
// };

// export default MainContentSection;
export default function MainContentSection() {
  return (
    <section className="efile-hero">
      {/* Heading */}
      <h1 className="efile-hero__title">
        EFILEMADEEASY IS AN <strong>INCREDIBLY EASY</strong> EFILE SERVICE.
      </h1>

      {/* Thin rule */}
      <div className="efile-hero__rule" />

      {/* Lead copy */}
      <p className="efile-hero__lead">
        eFileMadeEasy is a unique, one of a kind service, that eFiles pleadings with the state eportal and eServes your service list with the required service by email. With a few mouse clicks your document is completely prepared, filed and served. No more back and forth between programs, selecting files, scanning documents multiple times, typing in email addresses, and the other time wasting steps required to eFile. Save time, reduce mistakes, and do what you do best practice law.
      </p>

      {/* CTA line */}
      <p className="efile-hero__cta">
        Try eFileMadeEasy and get <strong>2 Weeks Free</strong>
      </p>

      {/* Component-scoped styles. For production, move these to your global CSS. */}
      <style>{`
        .efile-hero {
          box-sizing: border-box;
          width: 100%;
          min-height: 520px; /* to match screenshot height */
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 64px 24px 80px;
          text-align: center;
          font-family: "Lato", "Helvetica Neue", Arial, sans-serif;
          color: #7a7a7a;
          background: #ffffff;
        }

        .efile-hero__title {
          margin: 0;
          max-width: 1280px;
          font-weight: 300;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          line-height: 1.25;
          color: #8a8a8a; /* soft gray, like the design */
          font-size: clamp(28px, 4.2vw, 32px);
        }
        .efile-hero__title strong {
          font-weight: 700;
          color: #5f5f5f; /* darker for emphasis */
        }

        .efile-hero__rule {
          width: 120px;
          height: 1px;
          background: #d8d8d8;
          margin: 36px auto 28px;
        }

        .efile-hero__lead {
          margin: 0 auto;
          max-width: 1180px;
          font-size: clamp(16px, 1.35vw, 20px);
          line-height: 1.9;
          color: #7a7a7a;
        }

        .efile-hero__cta {
          margin-top: 42px;
          font-size: clamp(18px, 2vw, 26px);
          color: #8a8a8a;
        }
        .efile-hero__cta strong {
          font-weight: 700;
          color: #6a6a6a;
        }

        /* Subtle type smoothing for a crisp, "exact" look */
        .efile-hero, .efile-hero * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
      `}</style>
    </section>
  );
}
