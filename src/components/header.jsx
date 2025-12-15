// All the required CSS is in App.css
import React, { useState } from "react";
import AppBar from '@mui/material/AppBar'
import Typography from "@mui/material/Typography";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close'
// import LoginBox from "../screen/login/LogInBox";

import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../app/authSlice";
import { NavLink } from "react-router-dom";


const navLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "ContactUs", to: "/contact" }
];

export default function Header({ onLoginClick, onProfileClick }) {
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated)

    const handleOpenProfileMenu = (e) => {
        setAnchorELProfile(e.currentTarget);
    }

    const handleCloseProfileMenu = () => {
        setAnchorELProfile(null)
    }

    const [anchorELProfile, setAnchorELProfile] = React.useState(null);
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
        handleCloseProfileMenu();
    }

    const [open, setOpen] = useState(false);

    return (
        <AppBar position="fixed" className="appbar">
            <Toolbar>
                <Box component={Link} to="/"
                    onClick={() => setOpen(false)}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        textDecoration: "none",
                    }}>
                    <img
                        src="/logo-transparent.png"
                        alt="Logo"
                        style={{ width: 100, height: 100 }}
                    />
                    {/* For styling logo text visit theme.js */}
                    <Typography variant="logo"> RamuKaka </Typography>
                </Box>

                {/*Desktop naav*/}
                <Box sx={{
                    display: { md: "none" }
                }} className="navbox">
                    {navLinks?.map((item) => (
                        <Button
                            className="navbtn"
                            key={item.to}
                            component={NavLink}
                            to={item.to}
                        >
                            {item.label}
                        </Button>
                    ))}
                </Box>
                {/* Mobile Navigation with hamburger */}
                <Box
                    sx={{
                        position: "absolute",
                        right: "10%",
                        display: { xs: "inline", md: "none" },
                        flexDirection: "column",
                        backgroundColor: "#f3f3f3"
                    }}>
                    <IconButton
                        onClick={() => setOpen(!open)}>
                        {open ? <CloseIcon /> : <MenuIcon />}
                    </IconButton>
                    {/* DropDown Menu */}
                </Box>
                <Box
                    sx={{
                        display: { xs: open ? "flex" : "none", md: "none" },
                        flexDirection: "column",
                        position: "absolute",
                        top: "100px",
                        left: "0px",
                        width: "100%",
                        py: "20px",
                        backgroundColor: "#fff",
                    }}
                >
                    {navLinks?.map((item) => (
                        <Button
                            onClick={() => setOpen(false)}
                            key={item.to}
                            to={item.to}
                            className="navbtn"
                            component={NavLink}
                            sx={{
                                "&.active": {
                                    fontWeight: 700,
                                    textDecoration: "underline",
                                },
                            }}
                        >
                            {item.label}
                        </Button>
                    ))}
                </Box>


                {/* SignIn SignUp buttons */}
                <Box
                    sx={{
                        display: { xs: "inline-block", md: "inline-block" },
                        position: { xs: "absolute" },
                        right: { xs: "85px" }
                    }}
                >
                    {!isAuthenticated ? (
                        <>
                            <Button className="cmnbtn" component={Link} onClick={onLoginClick}>
                                Login
                            </Button>
                        </>
                    ) : (
                        <>
                            <IconButton
                                onClick={handleOpenProfileMenu}
                                color=""
                                size="small"
                                sx={{ ml: 1 }}
                                aria-controls={Boolean(anchorELProfile) ? "account-menu" : undefined}
                                aria-haspopup="true"
                                aria-expanded={Boolean(anchorELProfile)}
                            >
                                <Avatar sx={{ width: 32, height: 32 }} />
                            </IconButton>

                            <Menu
                                anchorEl={anchorELProfile}
                                color=""
                                id="account-name"
                                open={Boolean(anchorELProfile)}
                                onClose={handleCloseProfileMenu}
                                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                                transformOrigin={{ vertical: "top", horizontal: "right" }}
                            >
                                <MenuItem onClick={() => {
                                    handleCloseProfileMenu(); onProfileClick();
                                }}>
                                    Profile
                                </MenuItem>
                                <MenuItem onClick={handleCloseProfileMenu}>
                                    Dashboard
                                </MenuItem>
                                <MenuItem onClick={handleLogout}>
                                    LogOut
                                </MenuItem>

                            </Menu>
                        </>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    )
}