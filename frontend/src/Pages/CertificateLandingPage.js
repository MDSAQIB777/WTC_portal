                        /**Landing Page made by Muklendra Pratap Rao */

import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Grid,
  Paper,
} from "@mui/material";
import railwayWatermark from "../assets/railwaybg.jpg";
// import LandingPage from "./LandingPage";

const certificates = [
  { name: "Test Template", icon: "📝", route: "/generate/testtemplate", description: "Generate Test Template" },
  { name: "Performa", icon: "📝", route: "/generate/performa", description: "Generate Performa" },
  { name: "Completion Certificate", icon: "🎓", route: "/generate/completion", description: "Generate Training Completion Certificate" },
  { name: "Training Period", icon: "🏅", route: "/generate/training", description: "Generate Training Period Certificate" },
  { name: "Sessional Performance", icon: "📝", route: "/generate/sessional", description: "Generate Sessional Performance Certificate" },
];

const CertificateLandingPage = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
      {/* Watermark Background */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url(${railwayWatermark})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "contain",
          opacity: 0.08,
          zIndex: 0,
        }}
      />

      {/* Foreground content */}
      <Box sx={{ position: "relative", zIndex: 1, px: 4, py: 6 }}>
        <Typography variant="h3" fontWeight="bold" textAlign="center" gutterBottom color="primary">
          🎫 Certificate Generator Portal
        </Typography>

        <Typography variant="h6" textAlign="center" sx={{ color: "#555", mb: 4 }}>
          Choose the certificate you want to generate
        </Typography>

        {/* Single-line horizontal scrollable card layout */}
        <Grid
          container
          spacing={3}
          wrap="nowrap"
          justifyContent="flex-start"
          sx={{ overflowX: "auto", pb: 2 }}
        >
          {certificates.map((cert, idx) => (
            <Grid item key={idx} sx={{ minWidth: 280 }}>
              <Paper
                onClick={() => navigate(cert.route)}
                elevation={6}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  height: "220px",
                  textAlign: "center",
                  cursor: "pointer",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 8,
                  },
                }}
              >
                <Typography variant="h3" gutterBottom>{cert.icon}</Typography>
                <Typography variant="h6" fontWeight="bold" sx={{ color: "#004ba0" }}>{cert.name}</Typography>
                <Typography variant="body2" sx={{ mt: 1, color: "#444" }}>{cert.description}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default CertificateLandingPage;
