import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#4f46e5", // Indigo-600 (Modern, tech-focused, premium)
            light: "#818cf8",
            dark: "#3730a3",
            contrastText: "#ffffff"
        },
        secondary: {
            main: "#0ea5e9", // Sky-500
            light: "#38bdf8",
            dark: "#0369a1",
            contrastText: "#ffffff"
        },
        success: {
            main: "#10b981", // Emerald-500
            light: "#34d399",
            dark: "#047857"
        },
        warning: {
            main: "#f59e0b", // Amber-500
            light: "#fbbf24",
            dark: "#b45309"
        },
        error: {
            main: "#ef4444", // Rose-500
            light: "#f87171",
            dark: "#b91c1c"
        },
        background: {
            default: "#f8fafc", // Slate-50
            paper: "#ffffff"
        },
        text: {
            primary: "#0f172a", // Slate-900
            secondary: "#64748b" // Slate-500
        },
        divider: "#e2e8f0" // Slate-200
    },
    typography: {
        fontFamily: '"Plus Jakarta Sans", "Outfit", "Inter", sans-serif',
        h1: {
            fontFamily: '"Outfit", sans-serif',
            fontWeight: 800,
            color: "#0f172a"
        },
        h2: {
            fontFamily: '"Outfit", sans-serif',
            fontWeight: 800,
            color: "#0f172a"
        },
        h3: {
            fontFamily: '"Outfit", sans-serif',
            fontWeight: 700,
            color: "#0f172a"
        },
        h4: {
            fontFamily: '"Outfit", sans-serif',
            fontWeight: 700,
            color: "#0f172a"
        },
        h5: {
            fontFamily: '"Outfit", sans-serif',
            fontWeight: 700,
            color: "#0f172a"
        },
        h6: {
            fontFamily: '"Outfit", sans-serif',
            fontWeight: 600,
            color: "#0f172a"
        },
        subtitle1: {
            fontWeight: 600,
            color: "#0f172a"
        },
        subtitle2: {
            fontWeight: 600,
            color: "#64748b"
        },
        body1: {
            color: "#334155" // Slate-700
        },
        body2: {
            color: "#64748b" // Slate-500
        },
        button: {
            textTransform: "none",
            fontWeight: 600
        }
    },
    shape: {
        borderRadius: 12
    },
    shadows: [
        "none",
        "0px 1px 3px rgba(15, 23, 42, 0.05)",
        "0px 4px 6px rgba(15, 23, 42, 0.05)",
        "0px 8px 12px rgba(15, 23, 42, 0.05)",
        "0px 10px 15px rgba(15, 23, 42, 0.05)",
        "0px 12px 20px rgba(15, 23, 42, 0.04)",
        "0px 14px 24px rgba(15, 23, 42, 0.04)",
        "0px 16px 28px rgba(15, 23, 42, 0.04)",
        "0px 18px 32px rgba(15, 23, 42, 0.04)",
        "0px 20px 36px rgba(15, 23, 42, 0.03)",
        "0px 22px 40px rgba(15, 23, 42, 0.03)",
        "0px 24px 44px rgba(15, 23, 42, 0.03)",
        "0px 26px 48px rgba(15, 23, 42, 0.02)",
        "0px 28px 52px rgba(15, 23, 42, 0.02)",
        "0px 30px 56px rgba(15, 23, 42, 0.02)",
        "0px 32px 60px rgba(15, 23, 42, 0.02)",
        "0px 34px 64px rgba(15, 23, 42, 0.02)",
        "0px 36px 68px rgba(15, 23, 42, 0.01)",
        "0px 38px 72px rgba(15, 23, 42, 0.01)",
        "0px 40px 76px rgba(15, 23, 42, 0.01)",
        "0px 42px 80px rgba(15, 23, 42, 0.01)",
        "0px 44px 84px rgba(15, 23, 42, 0.01)",
        "0px 46px 88px rgba(15, 23, 42, 0.01)",
        "0px 48px 92px rgba(15, 23, 42, 0.01)",
        "0px 50px 96px rgba(15, 23, 42, 0.01)"
    ],
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: "10px",
                    padding: "8px 18px",
                    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                        transform: "translateY(-1px)",
                        boxShadow: "0px 4px 12px rgba(79, 70, 229, 0.15)"
                    },
                    "&:active": {
                        transform: "translateY(0)"
                    }
                },
                containedPrimary: {
                    background: "linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)",
                    "&:hover": {
                        background: "linear-gradient(135deg, #4338ca 0%, #2563eb 100%)"
                    }
                }
            }
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: "16px",
                    boxShadow: "0px 10px 30px rgba(15, 23, 42, 0.03)",
                    border: "1px solid #e2e8f0"
                }
            }
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: "16px",
                    boxShadow: "0px 10px 30px rgba(15, 23, 42, 0.03)",
                    border: "1px solid #e2e8f0"
                }
            }
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                        backgroundColor: "#f8fafc",
                        "& fieldset": {
                            borderColor: "#e2e8f0"
                        },
                        "&:hover fieldset": {
                            borderColor: "#cbd5e1"
                        },
                        "&.Mui-focused fieldset": {
                            borderColor: "#4f46e5",
                            borderWidth: "1.5px"
                        },
                        "&.Mui-focused": {
                            backgroundColor: "#ffffff"
                        }
                    }
                }
            }
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(12px)",
                    borderBottom: "1px solid #e2e8f0",
                    color: "#0f172a"
                }
            }
        }
    }
});
