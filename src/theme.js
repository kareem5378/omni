import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: "'Reddit Sans', sans-serif",
    fontSizes: {
      small: "0.75rem",
      regular: "0.875rem",
      medium: "1rem",
      large: "1.125rem",
      XLarge: "2.5rem",
    },
  },
  palette: {
    primary: {
      main: "#FFFFFF",
      black: "#1D1D1D",
    },
    secondary: {
      main: "#FF6B6B",
    },
    text: {
      primary: "#000",
      secondary: "#555",
    },
    background: {
      default: "#F5F5F5",
      paper: "#FFF",
    },
  },
  spacing: 8,
});

export default theme;
