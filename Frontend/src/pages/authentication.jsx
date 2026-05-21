import * as React from "react";

import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import Snackbar from "@mui/material/Snackbar";

import {
    createTheme,
    ThemeProvider,
} from "@mui/material/styles";

import { useNavigate } from "react-router-dom";

import { AuthContext } from "../contexts/AuthContext";

const defaultTheme = createTheme();

export default function Authentication() {

    // ================= STATES =================
    const [username, setUsername] =
        React.useState("");

    const [password, setPassword] =
        React.useState("");

    const [name, setName] =
        React.useState("");

    const [email, setEmail] =
        React.useState("");

    const [error, setError] =
        React.useState("");

    const [message, setMessage] =
        React.useState("");

    // 0 = LOGIN
    // 1 = REGISTER
    const [formState, setFormState] =
        React.useState(0);

    const [open, setOpen] =
        React.useState(false);

    // ================= CONTEXT =================
    const {
        handleRegister,
        handleLogin,
    } = React.useContext(AuthContext);

    const navigate = useNavigate();

    // ================= AUTH FUNCTION =================
    const handleAuth = async () => {

        try {

            setError("");

            // ================= LOGIN =================
            if (formState === 0) {

                await handleLogin(
                    username,
                    password
                );

                setMessage(
                    "Login Successful"
                );

                setOpen(true);

                setTimeout(() => {

                    navigate("/home");

                }, 1000);
            }

            // ================= REGISTER =================
            if (formState === 1) {

                const result =
                    await handleRegister(
                        name,
                        username,
                        email,
                        password
                    );

                setMessage(
                    result ||
                    "Registration Successful"
                );

                setOpen(true);

                // CLEAR FORM
                setName("");
                setUsername("");
                setEmail("");
                setPassword("");

                // SWITCH TO LOGIN
                setFormState(0);
            }

        } catch (err) {

            console.log(err);

            const msg =
                err?.response?.data?.message ||
                "Something went wrong";

            setError(msg);
        }
    };

    return (

        <ThemeProvider theme={defaultTheme}>

            <Grid
                container
                component="main"
                sx={{ height: "100vh" }}
            >

                <CssBaseline />

                {/* ================= LEFT IMAGE ================= */}

                <Grid
                    size={{ xs: 0, sm: 4, md: 7 }}
                    sx={{
                        backgroundImage:
                            "url(https://images.unsplash.com/photo-1498050108023-c5249f4df085)",

                        backgroundRepeat:
                            "no-repeat",

                        backgroundSize:
                            "cover",

                        backgroundPosition:
                            "center",
                    }}
                />

                {/* ================= RIGHT FORM ================= */}

                <Grid
                    size={{ xs: 12, sm: 8, md: 5 }}
                    component={Paper}
                    elevation={6}
                    square
                >

                    <Box
                        sx={{
                            my: 8,
                            mx: 4,

                            display: "flex",

                            flexDirection:
                                "column",

                            alignItems: "center",
                        }}
                    >

                        {/* ICON */}

                        <Avatar
                            sx={{
                                m: 1,
                                bgcolor:
                                    "secondary.main",
                            }}
                        >
                            <LockOutlinedIcon />
                        </Avatar>

                        {/* TITLE */}

                        <Typography
                            component="h1"
                            variant="h5"
                        >
                            {
                                formState === 0
                                    ? "Sign In"
                                    : "Sign Up"
                            }
                        </Typography>

                        {/* TOGGLE BUTTONS */}

                        <Box
                            sx={{
                                mt: 2,
                                display: "flex",
                                gap: 2,
                            }}
                        >

                            <Button
                                variant={
                                    formState === 0
                                        ? "contained"
                                        : "outlined"
                                }
                                onClick={() =>
                                    setFormState(0)
                                }
                            >
                                SIGN IN
                            </Button>

                            <Button
                                variant={
                                    formState === 1
                                        ? "contained"
                                        : "outlined"
                                }
                                onClick={() =>
                                    setFormState(1)
                                }
                            >
                                SIGN UP
                            </Button>

                        </Box>

                        {/* ================= FORM ================= */}

                        <Box
                            sx={{
                                mt: 3,
                                width: "100%",
                            }}
                        >

                            {/* REGISTER ONLY */}

                            {formState === 1 && (

                                <>

                                    <TextField
                                        margin="normal"
                                        required
                                        fullWidth
                                        label="Full Name"
                                        value={name}
                                        onChange={(e) =>
                                            setName(
                                                e.target.value
                                            )
                                        }
                                    />

                                    <TextField
                                        margin="normal"
                                        required
                                        fullWidth
                                        label="Email"
                                        type="email"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(
                                                e.target.value
                                            )
                                        }
                                    />

                                </>

                            )}

                            {/* USERNAME */}

                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                label="Username"
                                value={username}
                                onChange={(e) =>
                                    setUsername(
                                        e.target.value
                                    )
                                }
                            />

                            {/* PASSWORD */}

                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                label="Password"
                                type="password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                            />

                            {/* ERROR */}

                            {error && (

                                <Typography
                                    color="error"
                                    sx={{ mt: 1 }}
                                >
                                    {error}
                                </Typography>

                            )}

                            {/* SUBMIT BUTTON */}

                            <Button
                                fullWidth
                                variant="contained"
                                sx={{
                                    mt: 3,
                                    mb: 2,
                                }}
                                onClick={handleAuth}
                                disabled={
                                    !username ||
                                    !password ||
                                    (
                                        formState === 1 &&
                                        (
                                            !name ||
                                            !email
                                        )
                                    )
                                }
                            >

                                {
                                    formState === 0
                                        ? "LOGIN"
                                        : "REGISTER"
                                }

                            </Button>

                        </Box>

                    </Box>

                </Grid>

            </Grid>

            {/* ================= SNACKBAR ================= */}

            <Snackbar
                open={open}
                autoHideDuration={4000}
                message={message}
                onClose={() =>
                    setOpen(false)
                }
            />

        </ThemeProvider>
    );
}