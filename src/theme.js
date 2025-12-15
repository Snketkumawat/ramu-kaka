import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    text: {
      primary: "#1a202c",
      secondary: "#64748b",
    },
    background: {
      default: "#f8fafc",
    },
  },
  typography: {
    allVariants: {
      color: "#3f3f3f",
    },
    fontFamily: `"SFCompactRounded"`,
    //Custom Variant for Logo Text
    logo: {
      fontSize: "2rem",
      fontWeight: 700,
      letterSpacing: "0.04em",
      fontFamily:`"SFCompactRounded"`,
    },
  },
});
export default theme;
