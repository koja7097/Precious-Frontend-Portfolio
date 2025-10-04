import { createTheme } from "@mui/material/styles";

export const getTheme = (mode) =>
    createTheme({
        palette: {
            mode,
            primary: {
                main: "#673ab7",
            },
            secondary: {
                main: "#ff4081",
            },
            background: {
                default: mode === "dark" ? "#121212" : "#fafafa",
                paper: mode === "dark" ? "#1e1e1e" : "#fff",
            },
            text: {
                primary: mode === "dark" ? "#ffffff" : "#111",
                secondary: mode === "dark" ? "#aaaaaa" : "#333",
            },
        },
        typography: {
            fontFamily: "Poppins, san-serif",
        },
    }); 