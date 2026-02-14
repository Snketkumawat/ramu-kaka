import { Container, Box, Typography } from "@mui/material";
import React from "react";

function HeroSection() {
  return (
    <Box
      className="card-container"
      sx={{
        position: "relative",
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",

        /* Background image */
        backgroundImage: `url("https://images.unsplash.com/photo-1529928341740-5a40b87adaa2?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}>
      <Box
        sx={{
          position: "absolute",
        }}
      />
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          color="var(--colorWhite)"
          className="hero-glass"
          sx={{
            backdropFilter: "blur(5px)",
            textAlign: "center",
            p: { xs: 3, md: 5 },
            borderRadius: 4,
          }}>
          <Typography
            variant="overline"
            className="hero-fade-up"
            sx={{
              display: "inline-block",
              fontSize: { xs: "0.9rem", md: "1.2rem" },
              fontWeight: 600,
              px: 2.5,
              py: 0.5,
              borderRadius: "15px",
              background: "#3f876d",
              mb: 2,
            }}>
            On Demand Service Platform
          </Typography>

          <Typography
            variant="h1"
            className="hero-fade-up delay-1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "2rem", md: "4.5rem" },
              lineHeight: 1.1,
            }}>
            On-Demand Services,
            <br />
            Right When You Need Them
          </Typography>

          <Typography
            variant="h6"
            className="hero-fade-up delay-2"
            sx={{
              mt: 2,
              maxWidth: 520,
              mx: "auto",
            }}>
            Enjoy quick, reliable solutions delivered by trusted professionals,
            exactly when you need them.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default React.memo(HeroSection);
