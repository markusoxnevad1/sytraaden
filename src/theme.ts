"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#8B6F5E", // warm brown – thread/fabric feel
      light: "#B89E8E",
      dark: "#5E4A3D",
      contrastText: "#fff",
    },
    secondary: {
      main: "#C48B6C", // soft terracotta
      light: "#E0B89E",
      dark: "#96604A",
      contrastText: "#fff",
    },
    background: {
      default: "#FAF7F4", // warm off-white
      paper: "#FFFFFF",
    },
    text: {
      primary: "#3E2E23",
      secondary: "#6B5548",
    },
  },
  typography: {
    fontFamily: '"Georgia", "Times New Roman", serif',
    h1: {
      fontWeight: 300,
      letterSpacing: "0.05em",
    },
    h2: {
      fontWeight: 300,
      letterSpacing: "0.03em",
    },
    h3: {
      fontWeight: 400,
    },
    h4: {
      fontWeight: 400,
    },
    body1: {
      fontFamily: '"Helvetica Neue", "Arial", sans-serif',
      lineHeight: 1.8,
    },
    body2: {
      fontFamily: '"Helvetica Neue", "Arial", sans-serif',
      lineHeight: 1.7,
    },
    button: {
      fontFamily: '"Helvetica Neue", "Arial", sans-serif',
      letterSpacing: "0.08em",
      textTransform: "none",
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          padding: "10px 28px",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        },
      },
    },
  },
});

export default theme;
