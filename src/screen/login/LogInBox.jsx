import { Box, IconButton, Typography } from "@mui/material";
import { useEffect, useCallback, useMemo } from "react";
import CloseIcon from "@mui/icons-material/Close";
import MobileOtpLogin from "./MobileOtpLogin";

const LoginBox = ({ open, mode = "login", onClose, onLoginSuccess }) => {
  /* -------------------- scroll lock -------------------- */

  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  /* -------------------- handlers -------------------- */

  const handleClose = useCallback(() => {
    onClose?.();
  }, [onClose]);

  const handleLoginSuccess = useCallback(
    (user, token) => {
      onLoginSuccess?.(user, token);
      onClose?.();
    },
    [onLoginSuccess, onClose]
  );

  /* -------------------- content -------------------- */

  const content = useMemo(() => {
    if (mode !== "login") return null;
    return <MobileOtpLogin onLoginSuccess={handleLoginSuccess} />;
  }, [mode, handleLoginSuccess]);

  if (!open) return null;

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(49, 53, 58, 0.75)",
        backdropFilter: "blur(8px)",
        zIndex: 1100,

        /* shared variables */
        "--modalRadius": "14px",
        "--brandColor": "#ff6a00",
        "--patternBg": "linear-gradient(135deg, #eef7ff, #f9fbff)",
      }}>
      {/* Modal */}
      <Box
        onClick={(e) => e.stopPropagation()}
        sx={{
          position: "relative",
          width: { xs: "94%", md: "900px" },
          minHeight: "520px",
          display: "flex",
          flexDirection:{xs:"column", sm:"row"},
          borderRadius: "var(--modalRadius)",
          backgroundColor: "#fff",
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(0,0,0,0.25)",
        }}>
        {/* Close */}
        <IconButton
          onClick={handleClose}
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
            zIndex: 2,
            backgroundColor: "#fff",
            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
            "&:hover": { backgroundColor: "#f5f5f5" },
          }}>
          <CloseIcon />
        </IconButton>

        {/* Left Panel (visual) */}
        <Box
          sx={{
            flex: 1,
            background: "var(--patternBg)",
            alignItems: "center",
            justifyContent: "center",
            padding: {xs:"0", sm:4},
          }}>
          {/* Placeholder container for future SVG / Illustration */}
          <Box
            sx={{
              width: "100%",
              maxWidth: 385,
              height: "90%",
              borderRadius: 3,
              background:
                "repeating-linear-gradient(45deg, rgba(0,0,0,0.03), rgba(0,0,0,0.03) 10px, transparent 10px, transparent 20px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: 3,
            }}>
            {["Discover.", "Book.", "Relax."].map((word, index) => (
              <Typography
                key={word}
                variant="h3"
                fontWeight={800}
                className="tracking-in-expand"
                sx={{
                  animationDelay: `${index * 0.95}s`,
                  color: index === 1 ? "var(--brandColor)" : "inherit",
                }}>
                {word}
              </Typography>
            ))}
          </Box>
        </Box>

        {/* Right Panel (login) */}
        <Box
          sx={{
            flex: 1,
            padding: { xs: 3, md: 5 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}>
          {/* Logo */}
          <Typography
            variant="h5"
            fontWeight={800}
            sx={{ mb: 3, color: "var(--brandColor)" }}>
            ramu kara
          </Typography>

          {/* Existing login form */}
          {content}
        </Box>
      </Box>
    </Box>
  );
};

export default LoginBox;
