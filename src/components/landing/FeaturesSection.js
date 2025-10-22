// FeaturesSectionExact.jsx
import * as React from "react";
import { Box, Typography, Stack } from "@mui/material";
import FolderCopyOutlinedIcon from "@mui/icons-material/FolderCopyOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PolicyOutlinedIcon from "@mui/icons-material/PolicyOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

export default function FeaturesSectionExact() {
  const features = [
    {
      icon: <FolderCopyOutlinedIcon />,
      title: "BATCH PROCESSING",
      body:
        "Prepare merges of multiple pleadings in multiple cases at one time. eFileMadeEasy splits, files and serves the pleadings individually. We do all the heavy lifting.",
    },
    {
      icon: <DescriptionOutlinedIcon />,
      title: "TEMPLATE CREATOR",
      body:
        "Our template technology lets you merge, separate and create custom templates in seconds. Integrate seamlessly with any CMS and populate templates and file instantly.",
    },
    {
      icon: <AccessTimeOutlinedIcon />,
      title: "EFILE IN SECONDS",
      body: "eFile court documents to the portal with just a few mouse clicks.",
    },
    {
      icon: <EmailOutlinedIcon />,
      title: "SERVICE EMAIL",
      body:
        "eService according to the service email addresses on the pleading, in the ePortal, or both",
    },
    {
      icon: <PolicyOutlinedIcon />,
      title: "COMPLIANCE WITH EPORTAL",
      body:
        "Prepare file for eFiling with the portal, in accordance with the Rules.",
    },
    {
      icon: <LayersOutlinedIcon />,
      title: "SCRUB ALL METADATA",
      body: "Scrub files of all Personal and Embarrassing Information.",
    },
    {
      icon: <AppsOutlinedIcon />,
      title: "WORKS WITH POPULARS APPS",
      body:
        "Integrates seamlessly with Microsoft Word, Adobe Acrobat, Wordperfect & Worldox",
    },
    {
      icon: <FileUploadOutlinedIcon />,
      title: "DRAG & DROP",
      body:
        "With eFileMadeEasy you can simply Drag & Drop your pleadings into the eFileMadeEasy App",
    },
    {
      icon: <AddCircleOutlineIcon />,
      title: "EXHIBIT CREATOR",
      body:
        "File Exhibits automatically with proper identifiers (numbers, letters, or none). Everything happens on the fly. The days of printing and re-scanning are over.",
    },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "#fff",
        fontFamily: '"Lato","Helvetica Neue",Arial,sans-serif',
      }}
    >
      {/* Heading + thin divider */}
      <Box sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
        <Typography
          component="h2"
          sx={{
            textTransform: "uppercase",
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: "#2f2f2f",
            fontSize: { xs: "1.8rem", md: "2.5rem" },
          }}
        >
          OUR <span style={{ fontWeight: 900 }}>FEATURES</span>
        </Typography>
        <Box
          sx={{
            width: 80,
            height: 2,
            bgcolor: "#e6e6e6",
            mx: "auto",
            mt: { xs: 3, md: 4 },
          }}
        />
      </Box>

      {/* Centered wrapper with fixed max like the reference (prevents squeezing) */}
      <Box sx={{ width: "min(1180px, 100%)", mx: "auto", px: { xs: 2, md: 0 } }}>
        {/* EXACT 3 columns on md+; 1 column on mobile */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, minmax(0, 1fr))",
            },
            columnGap: { xs: 3, md: '25px'},
            rowGap: { xs: 6, md: 8 },
          }}
        >
          {features.map((f, i) => (
            <Stack key={i} direction="row" spacing={3} alignItems="flex-start">
              {/* circular badge */}
              <Box
                sx={{
                  width: 72,
                  height: 72,
                  minWidth: 72,
                  borderRadius: "50%",
                  border: "1px solid #eee",
                  bgcolor: "#fafafa",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#444",
                  flexShrink: 0,
                }}
              >
                {/* make icons visually light like the reference */}
                <Box sx={{ "& svg": { fontSize: 28 } }}>{f.icon}</Box>
              </Box>

              {/* text */}
              <Box sx={{ pr: { md: 2 } }}>
                <Typography
                  component="h3"
                  sx={{
                    textTransform: "uppercase",
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    color: "#2b2b2b",
                    mb: 1,
                    fontSize: { xs: "1.05rem", md: "1.1rem" },
                  }}
                >
                  {f.title}
                </Typography>
                <Typography
                  sx={{
                    color: "#6f6f6f",
                    lineHeight: 1.8,
                    fontSize: { xs: "0.98rem", md: "1rem" },
                    maxWidth: 440,
                  }}
                >
                  {f.body}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
