// VideoTutorialsSection.jsx
import React from "react";
import { Box, Container, Typography } from "@mui/material";

export default function VideoTutorialsSection() {
  const videos = [
    {
      title: "MICROSOFT WORD",
      description:
        "This is a video tutorial on how to use eFileMadeEasy to eFile using Microsoft Word.",
      youtubeId: "SUXffXWwPII", // replace with real video id
    },
    {
      title: "EFILE WITH EXHIBITS",
      description:
        "This is a video tutorial on how to use eFileMadeEasy to eFile Exhibits using the eFileMadeEasy App.",
      youtubeId: "lTTajzrSkCw", // replace with real video id
    },
    {
      title: "NEW CASE",
      description:
        "This is a video tutorial on how to use eFileMadeEasy Web APP to efile a new complaint.",
      youtubeId: "ysz5S6PUM-U", // replace with real video id
    },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, sm: 8, md: 10 },
        backgroundColor: "#fff",
        textAlign: "center",
        fontFamily: '"Lato","Helvetica Neue",Arial,sans-serif',
      }}
    >
      {/* exact same centered heading */}
      <Typography
        component="h2"
        sx={{
          mb: { xs: 6, md: 8 },
          textTransform: "uppercase",
          fontWeight: 800,
          letterSpacing: "0.06em",
          color: "#2f2f2f",
          fontSize: { xs: "1.6rem", sm: "2rem", md: "2.6rem" },
        }}
      >
        EFILEMADEEASY IN ACTION
      </Typography>

      {/* 3 videos side by side, identical spacing */}
      <Container
        maxWidth={false}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          flexWrap: "nowrap",
          gap: { xs: 2, md: 8 },
          px: { xs: 2, md: 8 },
        }}
      >
        {videos.map((video, i) => (
          <Box
            key={i}
            sx={{
              flex: "1 1 33%",
              maxWidth: 420,
              textAlign: "center",
              mx: "auto",
            }}
          >
            {/* YouTube embed - 16:9 ratio */}
            <Box
              sx={{
                position: "relative",
                width: "100%",
                pt: "56.25%", // 16:9 ratio
                borderRadius: "2px",
                overflow: "hidden",
                mb: 4,
              }}
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  border: 0,
                }}
              ></iframe>
            </Box>

            {/* Title */}
            <Typography
              component="h3"
              sx={{
                textTransform: "uppercase",
                fontWeight: 700,
                letterSpacing: "0.04em",
                color: "#333",
                fontSize: { xs: "1.25rem", sm: "1.5rem", md: "1.75rem" },
                mb: 1.5,
              }}
            >
              {video.title}
            </Typography>

            {/* Description */}
            <Typography
              sx={{
                maxWidth: 420,
                mx: "auto",
                color: "#757575",
                lineHeight: 1.7,
                fontSize: { xs: "0.95rem", md: "1rem" },
              }}
            >
              {video.description}
            </Typography>
          </Box>
        ))}
      </Container>
    </Box>
  );
}
