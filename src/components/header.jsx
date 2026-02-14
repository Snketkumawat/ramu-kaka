import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Badge,
} from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../app/authSlice";
import SearchBox from "./SearchBox/SearchBox";
import { clearCart } from "../app/cartSlice";
import ctaButton from "./ctaButton";

export default function Header({ onLoginClick }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const cartCount = useSelector(
    (state) =>
      state.cart?.items?.reduce((sum, i) => sum + (i.qty || 1), 0) || 0,
  );

  const [anchorELProfile, setAnchorELProfile] = useState(null);

  const handleLogout = () => {
    dispatch(logout());
    setAnchorELProfile(null);
    navigate("/", { replace: true });
    dispatch(clearCart()); // this will clear cart on logout , currently issue is if not used this after logout item status shows inCart
    window.location.reload();
  };

  return (
    <AppBar
      position="fixed"
      className="appbar"
      sx={{
        height: "100px",
        py: 0.5,
        backgroundColor: "#fff",
        color: "#0D2B3E",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}>
      <Toolbar
        sx={{
          minHeight: "64px",
          display: "grid", // ✅ Use grid for perfect centering
          gridTemplateColumns: { xs: "5fr auto 1fr", md: "1fr auto 1fr" }, // left | center | right
          alignContent: "center",
          gap: 1,
        }}>
        {/* LEFT: Logo */}
        <Box
          component={Link}
          to="/"
          sx={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            justifySelf: "start",
          }}>
          <img
            src="/logo-transparent.png"
            alt="Logo"
            style={{ width: 100, height: 100 }}
          />
          <Typography
            variant="h4"
            sx={{
              display: { xs: "none", sm: "block" },
              ml: 1,
              fontWeight: 700,
              color: "#0D2B3E",
              whiteSpace: "nowrap",
            }}>
            RamuKaka
          </Typography>
        </Box>

        {/* CENTER: SearchBox (perfectly centered) */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            width: "100%",
            maxWidth: "500px",
            justifySelf: "center",
          }}>
          <SearchBox typingEffect compact />
        </Box>

        {/* RIGHT: Auth / Cart / Profile */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            justifySelf: "end",
          }}>
          {!isAuthenticated ? (
            <Button
              // className="cmnbtn"
              onClick={onLoginClick}
              sx={ctaButton}>
              Login
            </Button>
          ) : (
            <>
              <IconButton
                component={Link}
                to="/cart"
                sx={{
                  color: "inherit",
                  display: cartCount === 0 ? "none" : "flex",
                }}>
                <Badge badgeContent={cartCount} color="error">
                  <ShoppingCartOutlinedIcon />
                </Badge>
              </IconButton>

              <IconButton
                onClick={(e) => setAnchorELProfile(e.currentTarget)}
                size="small">
                <Avatar sx={{ width: 32, height: 32 }} />
              </IconButton>

              <Menu
                anchorEl={anchorELProfile}
                open={Boolean(anchorELProfile)}
                onClose={() => setAnchorELProfile(null)}>
                <MenuItem component={NavLink} to="/profile">
                  Profile
                </MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
