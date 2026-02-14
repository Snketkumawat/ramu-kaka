const ctaButton = (primary) => ({
  borderRadius: 2,
  py: 1.2,
  fontWeight: 600,

  ...(primary
    ? {
        width: "max-content",
        backgroundColor: "var(--colorGreen)",
        color: "#fff",
        "&:hover": {
          backgroundColor: "#168a5c",
        },
      }
    : {
        width: "max-content",
        color: "var(--colorGreen)",
        borderColor: "var(--colorGreen)",
        "&:hover": {
          backgroundColor: "rgba(22, 138, 92, 0.08)",
          borderColor: "#168a5c",
        },
      }),
});
export default ctaButton;
