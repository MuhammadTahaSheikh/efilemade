import React, { useRef, useEffect, useState } from "react";
import { Box, Container, Typography, TextField, Button, Stack } from "@mui/material";

export default function NewsletterSection({
  imageUrl = "https://www.efilemadeeasy.com/wp-content/uploads/2019/06/desat-laptop1-1500x1000.jpg",
  onSubscribe = (email) => console.log("Subscribed:", email),
}) {
  const ref = useRef(null);
  const [email, setEmail] = useState("");

  // Parallax
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const y = el.getBoundingClientRect().top;
      el.style.backgroundPosition = `center calc(50% + ${y * 0.35}px)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    onSubscribe(email);
    setEmail("");
  };

  return (
    <Box
      ref={ref}
      component="section"
      sx={{
        position: "relative",
        minHeight: { xs: 440, md: 560 },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: '"Lato","Helvetica Neue",Arial,sans-serif',
        color: "#111",                                   // black text
        // LIGHT overlay to wash out image (so black text pops)
        backgroundImage: `linear-gradient(rgba(255,255,255,0.35), rgba(255,255,255,0.35)), url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center 50%",
        backgroundAttachment: "fixed",
        // subtle bottom bar like original
        "&:after": {
          content: '""',
          position: "absolute",
          left: 0, right: 0, bottom: 0,
          height: 6,
          background: "#6b8aa6",
          opacity: 0.75,
        },
        "@media (max-width:768px)": { backgroundAttachment: "scroll" },
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 6 } }}>
        {/* Headline */}
        <Typography
          component="h2"
          sx={{
            fontWeight: 400,
            lineHeight: 1.28,
            // bigger like reference
            fontSize: { xs: "1.6rem", sm: "1.8rem", md: "1.5rem", lg: "1.9rem" },
            mb: { xs: 4, md: 5 },
          }}
        >
          Keep up on our always evolving product features and <br/>
          technology. Enter your e-mail and subscribe to our newsletter.
          <br />
          <span style={{ fontWeight: 700 }}>Sign up for our newsletter now!</span>
        </Typography>

        {/* Email form */}
        <Box component="form" onSubmit={submit} sx={{ display: "flex", justifyContent: "center" }}>
          <Stack
            direction="row"
            spacing={0}
            sx={{
              width: "min(455px, 100%)",
              // outlined, square corners, black border
              "& .MuiOutlinedInput-root": {
                borderRadius: 0,
                "& fieldset": { borderColor: "#111", borderWidth: 2 },
                "&:hover fieldset": { borderColor: "#111" },
                "&.Mui-focused fieldset": { borderColor: "#111" },
              },
              "& .MuiInputLabel-root": { color: "#111", fontWeight: 600 },
              "& .MuiInputBase-input": { color: "#111", fontWeight: 600 },
            }}
          >
            <TextField
              fullWidth
              required
              label="Email Address *"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputProps={{ sx: { height: 56, px: 2, fontSize: "1.05rem" } }}
            />

            <Button
              type="submit"
              variant="outlined"
              sx={{
                height: 56,
                px: 4,
                borderRadius: 0,
                borderWidth: 2,
                borderColor: "#111",
                color: "#111",
                // bgcolor: "rgba(255,255,255,0.92)",
                fontWeight: 700,
                textTransform: "none",
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.98)",
                  borderColor: "#111",
                },
              }}
            >
              Subscribe
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
