import React, { useState } from "react";
import {
  Box,
  InputBase,
  IconButton,
  Modal,
  Fade,
  Typography,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";

const suggestions = [
  "Electrician near me",
  "Plumber services",
  "AC repair",
  "House cleaning",
  "Carpenter",
  "Appliance repair",
];

export default function SearchBox({ typingEffect = false, compact = false }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Header Search Trigger */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          border: "1px solid rgba(0,0,0,0.15)",
          borderRadius: "25px",
          px: compact ? 0 : 0,
          py: compact ? 0 : 0,
          // backgroundColor: "#fff",
          boxShadow: "0 1px 5px rgba(0,0,0,0.08)",
        }}>
        <InputBase
          placeholder={typingEffect ? "Search services…" : "Search"}
          sx={{
            display: { xs: "none", sm: "block" },
            ml: 1,
            flex: 1,
            fontSize: compact ? "0.9rem" : "1rem",
          }}
        />
        <IconButton onClick={() => setOpen(true)}>
          <SearchIcon />
        </IconButton>
      </Box>

      {/* macOS Spotlight Overlay */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Fade in={open} timeout={180}>
          <Box
            sx={{
              position: "fixed",
              inset: 0,
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-start",
              pt: { xs: 8, sm: 12 },
              zIndex: 2000,
            }}>
            {/* Spotlight Card */}
            <Box
              sx={{
                width: "92%",
                maxWidth: 560,
                borderRadius: "18px",
                background: "rgba(255,255,255,0.6)",
                backdropFilter: "blur(6px)",
                overflow: "hidden",
                animation: "spotlightIn 0.18s ease-out",
              }}>
              {/* Search Input */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  px: 2,
                  py: 1.4,
                }}>
                <SearchIcon sx={{ color: "#64748b", mr: 1 }} />
                <InputBase
                  autoFocus
                  fullWidth
                  placeholder="Search for services"
                  sx={{
                    fontSize: "1.05rem",
                    fontWeight: 500,
                  }}
                />
                <IconButton onClick={() => setOpen(false)} size="small">
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>

              <Divider />

              {/* Suggestions */}
              <Box>
                {suggestions.map((item, i) => (
                  <Box
                    key={i}
                    sx={{
                      px: 2.5,
                      py: 1.2,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                    }}>
                    <SearchIcon sx={{ fontSize: 18, color: "#94a3b8" }} />
                    <Typography sx={{ fontSize: "0.95rem" }}>{item}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Fade>
      </Modal>

      {/* Animation */}
      <style>
        {`
          @keyframes spotlightIn {
            from {
              opacity: 0;
              transform: scale(0.1) translateY(-20px);
            }
            to {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }
        `}
      </style>
    </>
  );
}
