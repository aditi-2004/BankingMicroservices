import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/authSlice";
import {
    Box,
    TextField,
    Button,
    Typography,
    Paper,
    IconButton,
    InputAdornment,
    CircularProgress,
    Stack
} from "@mui/material";
import { Visibility, VisibilityOff, ArrowBack } from "@mui/icons-material";
import { getUserRole } from "../utils/auth.js";

const CustomerLogin = () => {
    const [form, setForm] = useState({
        accountNumber: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, isAuthenticated } = useSelector(
        (state) => state.auth
    );

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = (e) => {
        e.preventDefault();
        if (loading) return;
        localStorage.removeItem("token");
        dispatch(loginUser(form));
    };

    useEffect(() => {
        if (isAuthenticated && !loading) {
            const role = getUserRole();
            if (role === "CUSTOMER") {
                navigate("/customer-dashboard", { replace: true });
            }
        }
    }, [isAuthenticated, loading]);

    return (
        <Box
            sx={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#F8FAFC",
                background: "radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.08) 0%, rgba(248, 250, 252, 1) 100%)",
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
                        background: "linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0px 4px 10px rgba(79, 70, 229, 0.3)"
                    }}>
                        <Typography sx={{ color: "#fff", fontWeight: 900, fontSize: 22 }}>U</Typography>
                    </Box>
                    <Typography variant="h5" fontWeight={800} sx={{ letterSpacing: "-0.03em" }}>
                        Customer Portal
                    </Typography>
                    <Typography variant="body2" color="text.secondary" textAlign="center">
                        Access your premium account console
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
                        label="Account Number"
                        name="accountNumber"
                        margin="normal"
                        placeholder="e.g. AC177243..."
                        value={form.accountNumber}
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
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        edge="end"
                                    >
                                        {showPassword ? (
                                            <VisibilityOff />
                                        ) : (
                                            <Visibility />
                                        )}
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
                            boxShadow: "0px 6px 20px rgba(79, 70, 229, 0.25)"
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

export default CustomerLogin;