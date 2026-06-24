import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    AppBar, Toolbar, Typography, Button,
    Container, Grid, Box, Stack,
    Dialog, DialogContent, Avatar
} from "@mui/material";
import {
    Shield,
    FlashOn,
    Analytics,
    AccountBalanceWallet,
    SupportAgent,
    CreditCard
} from "@mui/icons-material";

const LandingPage = () => {
    const navigate = useNavigate();
    const [openLogin, setOpenLogin] = useState(false);

    const features = [
        {
            title: "Secure Banking",
            desc: "Advanced bank-grade encryption & multi-factor verification protecting your assets.",
            icon: <Shield sx={{ color: "#4f46e5", fontSize: 28 }} />,
            bg: "#e0e7ff"
        },
        {
            title: "Instant Transfers",
            desc: "Move funds instantly anywhere with seamless UPI, NEFT, and IMPS integration.",
            icon: <FlashOn sx={{ color: "#0ea5e9", fontSize: 28 }} />,
            bg: "#e0f2fe"
        },
        {
            title: "Smart Insights",
            desc: "Deep category-based visual analytics to monitor and control your spending.",
            icon: <Analytics sx={{ color: "#10b981", fontSize: 28 }} />,
            bg: "#d1fae5"
        },
        {
            title: "Credit Services",
            desc: "Instant pre-approved limits, personal loans, and zero-joining credit cards.",
            icon: <CreditCard sx={{ color: "#f59e0b", fontSize: 28 }} />,
            bg: "#fef3c7"
        },
        {
            title: "24/7 Premium Support",
            desc: "Our priority concierge support team is online round the clock for assistance.",
            icon: <SupportAgent sx={{ color: "#ef4444", fontSize: 28 }} />,
            bg: "#fee2e2"
        },
        {
            title: "Easy Bills & Payments",
            desc: "Schedule utilities, recurring payments, and standard SIPs in one tap.",
            icon: <AccountBalanceWallet sx={{ color: "#8b5cf6", fontSize: 28 }} />,
            bg: "#f3e8ff"
        }
    ];

    return (
        <Box sx={{
            bgcolor: "#F8FAFC",
            minHeight: "100vh",
            background: "radial-gradient(circle at 90% 10%, rgba(99, 102, 241, 0.05) 0%, rgba(255, 255, 255, 0) 50%)",
        }}>

            {/* ================= HEADER ================= */}
            <AppBar elevation={0} position="fixed">
                <Toolbar sx={{ px: { xs: 2, md: 8 }, height: 72 }}>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1 }}>
                        <Box sx={{
                            width: 38,
                            height: 38,
                            borderRadius: "10px",
                            background: "linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0px 4px 10px rgba(79, 70, 229, 0.3)"
                        }}>
                            <Typography sx={{ color: "#fff", fontWeight: 900, fontSize: 18 }}>U</Typography>
                        </Box>
                        <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: "-0.03em" }}>
                            UNION BANK
                        </Typography>
                    </Stack>

                    <Stack direction="row" spacing={3}>
                        <Button 
                            variant="outlined" 
                            color="primary"
                            onClick={() => setOpenLogin(true)}
                            sx={{ borderWeight: 1.5, px: 3 }}
                        >
                            Log In
                        </Button>
                        <Button 
                            variant="contained" 
                            onClick={() => navigate("/register")}
                            sx={{ px: 3 }}
                        >
                            Sign Up
                        </Button>
                    </Stack>
                </Toolbar>
            </AppBar>

            {/* ================= HERO SECTION ================= */}
            <Container maxWidth="lg" sx={{ pt: 16, pb: 8 }}>
                <Grid container spacing={8} alignItems="center">
                    
                    {/* LEFT CONTENT */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            px: 2,
                            py: 0.8,
                            borderRadius: "100px",
                            bgcolor: "#e0e7ff",
                            mb: 3
                        }}>
                            <Typography fontSize={12} color="#4f46e5" fontWeight={700} sx={{ letterSpacing: "0.05em" }}>
                                ⚡ MODERN DIGITAL BANKING PLATFORM
                            </Typography>
                        </Box>

                        <Typography variant="h2" sx={{
                            fontSize: { xs: 38, md: 54 },
                            letterSpacing: "-0.04em",
                            lineHeight: 1.1,
                            mb: 2
                        }}>
                            Smart banking for a better digital life.
                        </Typography>

                        <Typography variant="body1" fontSize={16} color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
                            A fully-integrated platform designed to simplify your finances. Instant cross-account transfers, automated deposits, real-time analytics, and premium protection.
                        </Typography>

                        <Stack direction="row" spacing={2}>
                            <Button
                                size="large"
                                variant="contained"
                                onClick={() => navigate("/register")}
                                sx={{ px: 4, py: 1.6, borderRadius: "12px" }}
                            >
                                Open Free Account
                            </Button>
                            <Button
                                size="large"
                                variant="outlined"
                                onClick={() => setOpenLogin(true)}
                                sx={{ px: 4, py: 1.6, borderRadius: "12px" }}
                            >
                                Access Console
                            </Button>
                        </Stack>
                    </Grid>

                    {/* RIGHT HERO IMAGE */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ position: "relative" }}>
                            {/* Decorative Glow */}
                            <Box sx={{
                                position: "absolute",
                                top: "10%",
                                left: "10%",
                                width: "80%",
                                height: "80%",
                                bgcolor: "#818cf8",
                                filter: "blur(80px)",
                                opacity: 0.15,
                                zIndex: 0
                            }} />
                            <Box
                                component="img"
                                src="src/assets/phone.png"
                                sx={{
                                    width: "100%",
                                    maxHeight: 460,
                                    objectFit: "contain",
                                    position: "relative",
                                    zIndex: 1,
                                    filter: "drop-shadow(0px 20px 40px rgba(15, 23, 42, 0.08))"
                                }}
                            />
                        </Box>
                    </Grid>

                </Grid>
            </Container>

            {/* ================= FEATURES SECTION ================= */}
            <Box sx={{ bgcolor: "#ffffff", py: 10, borderTop: "1px solid #e2e8f0" }}>
                <Container maxWidth="lg">
                    <Box sx={{ textAlign: "center", mb: 8 }}>
                        <Typography variant="h3" sx={{ mb: 2, letterSpacing: "-0.03em" }}>
                            Engineered for Premium Security & Control
                        </Typography>
                        <Typography variant="body1" color="text.secondary" maxWidth={600} mx="auto">
                            Get access to all modern capabilities required to manage your money with full confidence and speed.
                        </Typography>
                    </Box>

                    <Grid container spacing={4}>
                        {features.map((item, i) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
                                <Box sx={{
                                    p: 4,
                                    height: "100%",
                                    borderRadius: "16px",
                                    bgcolor: "#f8fafc",
                                    border: "1px solid #e2e8f0",
                                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                    "&:hover": {
                                        transform: "translateY(-6px)",
                                        boxShadow: "0px 15px 30px rgba(15, 23, 42, 0.06)",
                                        borderColor: "#4f46e5"
                                    }
                                }}>
                                    <Avatar sx={{
                                        bgcolor: item.bg,
                                        width: 54,
                                        height: 54,
                                        borderRadius: "12px",
                                        mb: 3
                                    }}>
                                        {item.icon}
                                    </Avatar>
                                    <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
                                        {item.title}
                                    </Typography>
                                    <Typography variant="body2" lineHeight={1.5}>
                                        {item.desc}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* ================= PARTNER LOGOS ================= */}
            <Box sx={{
                py: 6,
                bgcolor: "#F8FAFC",
                borderTop: "1px solid #e2e8f0",
                borderBottom: "1px solid #e2e8f0"
            }}>
                <Container maxWidth="lg">
                    <Stack 
                        direction={{ xs: "column", sm: "row" }} 
                        spacing={{ xs: 4, sm: 8 }} 
                        justifyContent="center" 
                        alignItems="center"
                    >
                        <Typography variant="body2" fontWeight={700} color="text.secondary" sx={{ letterSpacing: "0.1em" }}>
                            PARTNER INTEGRATIONS
                        </Typography>
                        <Typography variant="h6" fontWeight={900} color="#94a3b8">HDFC BANK</Typography>
                        <Typography variant="h6" fontWeight={900} color="#94a3b8">ICICI BANK</Typography>
                        <Typography variant="h6" fontWeight={900} color="#94a3b8">STATE BANK</Typography>
                        <Typography variant="h6" fontWeight={900} color="#94a3b8">AXIS BANK</Typography>
                    </Stack>
                </Container>
            </Box>

            {/* ================= FOOTER ================= */}
            <Box sx={{
                py: 8,
                textAlign: "center",
                bgcolor: "#0f172a",
                color: "#94a3b8"
            }}>
                <Container maxWidth="lg">
                    <Typography variant="h6" fontWeight={900} color="#ffffff" sx={{ letterSpacing: "-0.03em", mb: 2 }}>
                        UNION BANK
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 4 }}>
                        A secure digital microservice system powering standard local retail transactions.
                    </Typography>
                    <Typography fontSize={12} color="#64748b">
                        © 2026 Union Bank Group Ltd. All rights reserved.
                    </Typography>
                </Container>
            </Box>

            {/* ================= LOGIN DIALOG MODAL ================= */}
            <Dialog
                open={openLogin}
                onClose={() => setOpenLogin(false)}
                PaperProps={{
                    sx: {
                        borderRadius: "20px",
                        p: 3,
                        width: 380,
                        boxShadow: "0px 20px 50px rgba(15, 23, 42, 0.15)",
                        border: "none"
                    }
                }}
            >
                <DialogContent sx={{ p: 1 }}>
                    <Typography variant="h5" fontWeight={800} mb={1} textAlign="center" sx={{ letterSpacing: "-0.02em" }}>
                        Console Gateway
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={4} textAlign="center">
                        Select a portal to access your console dashboard
                    </Typography>

                    {/* CUSTOMER PORTAL */}
                    <Box
                        onClick={() => navigate("/customer-login")}
                        sx={{
                            p: 3,
                            borderRadius: "14px",
                            border: "1px solid #e2e8f0",
                            cursor: "pointer",
                            mb: 2,
                            transition: "all 0.25s ease",
                            display: "flex",
                            flexDirection: "column",
                            "&:hover": {
                                borderColor: "#4f46e5",
                                bgcolor: "#f5f3ff",
                                transform: "translateY(-2px)"
                            }
                        }}
                    >
                        <Typography fontWeight={700} color="#4f46e5" sx={{ mb: 0.5 }}>
                            Customer Portal
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Access personal accounts, transactions, limits, and applications.
                        </Typography>
                    </Box>

                    {/* ADMIN PORTAL */}
                    <Box
                        onClick={() => navigate("/login")}
                        sx={{
                            p: 3,
                            borderRadius: "14px",
                            border: "1px solid #e2e8f0",
                            cursor: "pointer",
                            transition: "all 0.25s ease",
                            display: "flex",
                            flexDirection: "column",
                            "&:hover": {
                                borderColor: "#0ea5e9",
                                bgcolor: "#f0f9ff",
                                transform: "translateY(-2px)"
                            }
                        }}
                    >
                        <Typography fontWeight={700} color="#0ea5e9" sx={{ mb: 0.5 }}>
                            Administrator Console
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Audit operations, review loans, verify KYCs, and configure systems.
                        </Typography>
                    </Box>
                </DialogContent>
            </Dialog>

        </Box>
    );
};

export default LandingPage;