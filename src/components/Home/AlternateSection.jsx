import React from "react";
import { Box, Typography, Button } from "@mui/material";
import ctaButton from "../ctaButton";

const AlternateSection = ({
  title,
  image,
  description = [],
  ctas = [],
  reverse = false,
}) => {
  const handleCtaClick = (cta) => {
    console.log("Clicked", cta);
    if (cta.action === "download" && cta.url) {
      const link = document.createElement("a");
      link.href = cta.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    if (cta.action === "hire") {
      console.log("Hire flow");
      return;
    }
  };
  return (
    <Box
      className="card-container"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        flexDirection: {
          xs: "column-reverse",
          md: reverse ? "row-reverse" : "row",
        },
      }}>
      {/* CONTENT */}
      <Box
        sx={{
          width: { xs: "100%", md: "35%" },
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}>
        <Typography variant="h3">{title}</Typography>

        {/* DESCRIPTION */}
        {Array.isArray(description) ? (
          description.map((text, i) => (
            <Typography key={`${i}-${text.slice(0, 10)}`}>{text}</Typography>
          ))
        ) : (
          <Typography>{description}</Typography>
        )}

        {/* CTA BUTTONS */}
        {ctas.length > 0 && (
          <Box display="flex" gap={2} mt={2}>
            {ctas.map((cta, i) => (
              <Button
                onClick={handleCtaClick}
                key={cta.action}
                variant={i === 0 ? "contained" : "outlined"}
                sx={ctaButton(i === 0)}>
                {cta.label}
              </Button>
            ))}
          </Box>
        )}
      </Box>

      {/* IMAGE */}
      <Box sx={{ width: { xs: "100%", md: "50%" } }}>
        <Box
          component="img"
          src={image}
          alt={title}
          sx={{
            width: "100%",
            height: { xs: 400, md: 600 },
            objectFit: "cover",
            borderRadius: 3,
          }}
        />
      </Box>
    </Box>
  );
};

export default React.memo(AlternateSection);
