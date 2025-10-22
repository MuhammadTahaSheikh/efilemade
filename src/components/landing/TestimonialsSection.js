import React, { useState } from "react";
import {
  Box,
  Container,
  IconButton,
  Typography,
} from "@mui/material";
import KeyboardArrowLeftRoundedIcon from "@mui/icons-material/KeyboardArrowLeftRounded";
import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";

export default function TestimonialsSection({
  testimonials = [
    {
      quote:
        "eFileMadeEasy is a great tool to simplify and speed up the electronic filing process and works seamlessly with Word software.",
      name: "Stanley T. Padgett, Esquire",
      location: "Tampa, FL",
    },
    {
      quote:
        "The app saves us time on every filing. Clean interface and rock-solid results.",
      name: "Maria R., Paralegal",
      location: "Orlando, FL",
    },
    {
      quote:
        "Setup was simple and the workflows are intuitive. Easily our fastest way to eFile.",
      name: "Jonathan K., Esq.",
      location: "Miami, FL",
    },
  ],
  bg = "#f7f7f7", // matches the light gray background in the screenshot
}) {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx((i) => (i + 1) % testimonials.length);

  const t = testimonials[idx];

  return (
    <Box component="section" sx={{ bgcolor: bg, py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg" sx={{ textAlign: "center", fontFamily: '"Lato","Helvetica Neue",Arial,sans-serif' }}>
        {/* Heading */}
        <Typography
          component="h2"
          sx={{
            mb: 3,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            fontWeight: 800,
            color: "#2e2e2e",
            fontSize: { xs: "1.6rem", md: "2.6rem" },
          }}
        >
          What Our Customer Say About Us
        </Typography>

        {/* Thin divider under heading */}
        <Box
          sx={{
            width: 64,
            height: 2,
            bgcolor: "#2e2e2e",
            opacity: 0.6,
            mx: "auto",
            mb: { xs: 6, md: 8 },
          }}
        />

        {/* Quote row with arrows */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "auto 1fr auto",
            alignItems: "center",
            gap: 2,
            maxWidth: 1200,
            mx: "auto",
            px: { xs: 2, md: 6 },
          }}
        >
          <IconButton
            onClick={prev}
            aria-label="Previous testimonial"
            sx={{
              justifySelf: "start",
              color: "#7a7a7a",
              "&:hover": { color: "#5f5f5f" },
              p: 1,
            }}
          >
            <KeyboardArrowLeftRoundedIcon sx={{ fontSize: 36 }} />
          </IconButton>

          <Typography
            component="p"
            sx={{
              color: "#6a6a6a",
              fontWeight: 400,
              lineHeight: 1.6,
              fontSize: { xs: "1.15rem", md: "1.65rem" }, // large gray sentence like screenshot
            }}
          >
            {t.quote}
          </Typography>

          <IconButton
            onClick={next}
            aria-label="Next testimonial"
            sx={{
              justifySelf: "end",
              color: "#a0a0a0",
              "&:hover": { color: "#5f5f5f" },
              p: 1,
            }}
          >
            <KeyboardArrowRightRoundedIcon sx={{ fontSize: 36 }} />
          </IconButton>
        </Box>

        {/* Name & location */}
        <Box sx={{ mt: { xs: 5, md: 7 } }}>
          <Typography
            component="div"
            sx={{
              fontWeight: 800,
              color: "#1e1e1e",
              fontSize: { xs: "1.05rem", md: "1.25rem" },
              mb: 0.5,
            }}
          >
            {t.name}
          </Typography>
          <Typography
            component="div"
            sx={{
              color: "#8e8e8e",
              fontSize: { xs: "0.95rem", md: "1rem" },
            }}
          >
            {t.location}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
