import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "../api/adminApi";
import { setToken } from "../utils/auth";
import {
    Box,
    TextField,
    Button,
    Typography,
    Paper,
    IconButton,
    InputAdornment,
    Stack,
    CircularProgress
} from "@mui/material";
import { Visibility, VisibilityOff, ArrowBack } from "@mui/icons-material";

const AdminLogin = () => {
    const [form, setForm] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };
    const handleLogin = async (e) => {
        e.preventDefault();
        if (loading) return;
        setError("");
        setLoading(true);

        try {
            const res = await adminLogin(form.username, form.password);
            const token = res.data.token;

            setToken(token);

            console.log("✅ Login success");
            setTimeout(() => {
                navigate("/dashboard", { replace: true });
            }, 100);

        } catch {
            setError("Invalid credentials");
        } finally {
            setLoading(false);
        }
    };
    return (
        <Box
            sx={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#F8FAFC",
                background: "radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.08) 0%, rgba(248, 250, 252, 1) 100%)",
                position: "relative"
            }}
        >
            {/* Back Button */}
            <IconButton 
                onClick={() => navigate("/")}
                sx={{
                    position: "absolute",
                    top: 24,
                    left: 24,
                    bgcolor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    "&:hover": { bgcolor: "#f1f5f9" }
                }}
            >
                <ArrowBack />
            </IconButton>

            <Paper 
                elevation={0} 
                sx={{ 
                    p: 5, 
                    width: 400, 
                    borderRadius: "24px",
                    boxShadow: "0px 20px 40px rgba(15, 23, 42, 0.04)",
                    border: "1px solid #e2e8f0",
                    bgcolor: "#ffffff"
                }}
            >
                {/* Branding Logo */}
                <Stack alignItems="center" spacing={1} sx={{ mb: 4 }}>
                    <Box sx={{
                        width: 46,
                        height: 46,
                        borderRadius: "12px",
                        background: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0px 4px 10px rgba(14, 165, 233, 0.3)"
                    }}>
                        <Typography sx={{ color: "#fff", fontWeight: 900, fontSize: 22 }}>A</Typography>
                    </Box>
                    <Typography variant="h5" fontWeight={800} sx={{ letterSpacing: "-0.03em" }}>
                        Admin Console
                    </Typography>
                    <Typography variant="body2" color="text.secondary" textAlign="center">
                        Access system tools & approvals console
                    </Typography>
                </Stack>

                {error && (
                    <Typography 
                        color="error" 
                        variant="body2" 
                        sx={{ 
                            mb: 3, 
                            p: 1.5, 
                            borderRadius: "8px", 
                            bgcolor: "#fee2e2", 
                            textAlign: "center",
                            border: "1px solid #fecaca"
                        }}
                    >
                        {error}
                    </Typography>
                )}

                <form onSubmit={handleLogin} spellCheck={false}>
                    <TextField
                        fullWidth
                        label="Username"
                        name="username"
                        margin="normal"
                        placeholder="Enter admin username"
                        value={form.username}
                        onChange={handleChange}
                        sx={{ mb: 2 }}
                    />

                    <TextField
                        fullWidth
                        label="Password"
                        name="password"
                        margin="normal"
                        placeholder="••••••••"
                        type={showPassword ? "text" : "password"}
                        value={form.password}
                        onChange={handleChange}
                        sx={{ mb: 3 }}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        onClick={() => setShowPassword(!showPassword)}
                                        edge="end"
                                    >
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            )
                        }}
                    />

                    <Button
                        fullWidth
                        variant="contained"
                        type="submit"
                        size="large"
                        sx={{ 
                            py: 1.6, 
                            borderRadius: "12px",
                            background: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
                            boxShadow: "0px 6px 20px rgba(14, 165, 233, 0.25)",
                            "&:hover": {
                                background: "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)"
                            }
                        }}
                        disabled={loading}
                    >
                        {loading ? (
                            <CircularProgress size={24} color="inherit" />
                        ) : (
                            "Sign In"
                        )}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default AdminLogin;