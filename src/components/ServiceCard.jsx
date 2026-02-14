import { Box, Typography } from "@mui/material";

export default function ServiceCard({ icon, title, onClick }) {
  return (
    <Box
      className="card-box-container"
      onClick={onClick}
      role="button"
      tabIndex={0}>
      {/* ICON */}
      <Box
        sx={{
          width: 100,
          height: 100,
          borderRadius: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          fontSize: 32,
          mb: 2,
          transition: "all 0.3s ease",
        }}>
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
        }}>
        {title}
      </Typography>
    </Box>
  );
}
