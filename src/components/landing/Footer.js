import * as React from "react";
import { Box, Container, Grid, Typography, Link } from "@mui/material";

export default function Footer() {
  return (
    <Box component="footer" sx={{ fontFamily: '"Lato","Helvetica Neue",Arial,sans-serif' }}>
      <Box sx={{ bgcolor: "#6c849b", color: "#fff", py: { xs: 6, md: 10 } }}>
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 4, md: 6 }} alignItems="flex-start" wrap="nowrap" sx={{ overflow: "hidden" }}>
            <Grid item xs={12} md={4} sx={{ minWidth: 0 }}>
              <Typography sx={{ textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.08em", mb: 2 }}>
                About eFileMadeEasy
              </Typography>
              <Typography sx={{ lineHeight: 1.9, maxWidth: 420 }}>
                eFileMadeEasy is a unique, one of a kind service, that eFiles with the State E-Portal and eServes your
                service list with the required service by email. With a few mouse clicks your document is completely
                prepared, filed and served.
              </Typography>
            </Grid>

            <Grid item xs={12} md={3} sx={{ minWidth: 0 }}>
              <Typography sx={{ textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.08em", mb: 2 }}>
                Compatible States
              </Typography>
              {[
                "California","Florida","Texas","Pennsylvania","Georgia","Illinois","Indiana",
                "Maryland","Michigan","North Carolina","Arizona ***",
              ].map((s) => (
                <Typography key={s} sx={{ lineHeight: 1.9 }}>{s}</Typography>
              ))}
              <Typography sx={{ mt: 2 }}>*** Coming Soon</Typography>
            </Grid>

            <Grid item xs={12} md={3} sx={{ minWidth: 0 }}>
              <Typography sx={{ textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.08em", mb: 2 }}>
                Contact Us
              </Typography>
              <Typography sx={{ lineHeight: 1.8 }}>
                1101 N Armenia Ave Tampa,<br />FL 33607
              </Typography>
              <Typography sx={{ mt: 2 }}>
                <Link href="tel:+18133975060" color="inherit" underline="hover">(813) 397-5060</Link>
              </Typography>
              <Typography sx={{ mt: 1.5 }}>
                <Link href="mailto:sales@efilemadeeasy.com" color="inherit" underline="hover">
                  sales@efilemadeeasy.com
                </Link>
              </Typography>
            </Grid>

            {/* LOGOS — now using your URLs */}
            <Grid
              item
              xs={12}
              md={2}
              sx={{
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: { xs: "flex-start", md: "flex-end" },
                gap: 3,
              }}
            >
              <Box
                component="img"
                src="https://www.efilemadeeasy.com/wp-content/uploads/2018/04/logosite.png"
                alt="eFileMadeEasy logo"
                sx={{ width: { xs: 180, md: 220 }, maxWidth: "100%", height: "auto" }}
              />
              <Box
                component="img"
                src="https://www.efilemadeeasy.com/wp-content/uploads/2024/04/VOSB-logo-transparent.png"
                alt="VOSB badge"
                sx={{ width: { xs: 180, md: 220 }, maxWidth: "100%", height: "auto", opacity: 0.95 }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{ bgcolor: "#38434f", color: "#fff", py: 2.5, fontSize: "0.9rem" }}>
        <Container maxWidth="xl" sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, flexWrap: "wrap" }}>
          <Typography>© Copyright - Legal Automation Systems, Inc.</Typography>
          <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
            {["Terms of Service","Privacy Policy","FAQ","Contact","Sign Up","User Login"].map((label) => (
              <Link key={label} href="#" color="inherit" underline="hover" sx={{ opacity: 0.9 }}>
                {label}
              </Link>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
