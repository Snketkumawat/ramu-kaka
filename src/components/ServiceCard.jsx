import React from "react";
import { Box, Typography } from "@mui/material";

export default function ServiceCard({ icon, title, active }) {
    return (
        <Box
            sx={{
                width: 300,
                height: 200,
                bgcolor:"rgba(255,255,255,0.7)",
                borderRadius: "18px",
                p: 2,
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.3s ease",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent:"center",

                "&:hover": {
                    bgcolor: "rgba(255,255,255,0.9)",
                    transform: "translateY(-8px)",
                    // boxShadow: "0 10px 30px rgba(71,85,105,0.15)",
                    borderColor: "rgba(71,85,105,0.3)",
                },
            }}
        >
            {/* ICON */}
            <Box
                sx={{
                    width: 100,
                    height: 100,
                    borderRadius: "16px",
                    // bgcolor: "rgba(71,85,105,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                    mb: 2,
                    transition: "all 0.3s ease",
                }}
            >
                {icon}
            </Box>

            {/* TITLE */}
            <Typography
                sx={{
                    textTransform: "uppercase",
                    fontWeight: 700,
                    color: "#1e293b",
                    textAlign: "center",
                    mb: 1,
                }}
            >
                {title}
            </Typography>

            {/* DESCRIPTION NOT NEEDED RIGHT NOW
            <Typography
                sx={{
                    color: "#64748b",
                    fontSize: "0.85rem",
                    textAlign: "center",
                    mb: 2,
                }}
            >
                {desc}
            </Typography> */}

            {/* BUTTON CAN BE SHOWN IF CARD IS NOT CLICKABLE
            <Button variant="contained" size="small">
                Book Now
            </Button> */}
        </Box>
    );
}
