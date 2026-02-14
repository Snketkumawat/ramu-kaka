import { useState, useEffect, useMemo } from "react";
import {
  Box,
  TextField,
  Button,
  Avatar,
  Typography,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Tooltip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import IconButton from "@mui/material/IconButton";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useSelector, useDispatch } from "react-redux";
import { updateProfile } from "../../../app/authThunk";
import {
  sanitizeName,
  isValidName,
  sanitizeMobile,
} from "../../../utils/validators";
import { cancelOrder, completeOrder, removeOrder } from "../../../app/orderSlice";
import ctaButton from "../../../components/ctaButton";

export default function ProfilePage() {
  const rawUser = useSelector((s) => s.auth.user);
  const user = useMemo(() => rawUser || {}, [rawUser]);
  const dispatch = useDispatch();
  const orders = useSelector((s) => s.orders.list);

  /* -------------------- state -------------------- */

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [avatarPreview, setAvatarPreview] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);
  const [errors, setErrors] = useState({ name: "" });
  const [saving] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [address, setAddress] = useState({
    line1: "",
    city: "",
    pincode: "",
  });

  /* -------------------- hydrate from login -------------------- */

  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (!user || hydrated) return;

    setName(user.name || "");
    setMobile(user.mobile || "");
    setAvatarPreview(user.avatar || "");

    setAddress({
      line1: user.address?.line1 || "",
      city: user.address?.city || "",
      pincode: user.address?.pincode || "",
    });

    setHydrated(true);
  }, [user, hydrated]);

  /* -------------------- handlers -------------------- */

  const handleNameChange = (e) => {
    const value = sanitizeName(e.target.value);
    setName(value);
    if (errors.name && isValidName(value)) {
      setErrors({ name: "" });
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAvatarPreview(URL.createObjectURL(file));
    setAvatarFile(file);
  };

  const handleSave = async () => {
    setErrors("");

    if (!isValidName(name)) {
      setErrors("Name must be at least 3 characters");
      return;
    }

    const payload = {
      name,
      // mobile, // mobile kept in sync with login
      avatar: avatarFile || null, // file upload later
      address,
    };

    dispatch(updateProfile(payload));
  };

  const handleAccordionChange = (panelId) => (e, isExpanded) => {
    setExpanded(isExpanded ? panelId : null);
  };

  return (
    <Box
      className="card-container"
      sx={{
        display: "flex",
        justifyContent: "space-evenly",
        alignItems: { xs: "center", md: "stretch" },
        flexDirection: { xs: "column", md: "row" },
      }}>
      {/* Profile Section on Left */}
      <Box
        sx={{
          margin: 0,
          width: { xs: "100%", sm: "50%", md: "30%" },
          mt: 6,
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}>
        <Typography variant="h4">Profile</Typography>

        {/* Avatar */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box
            component="label"
            sx={{
              position: "relative",
              display: "inline-block",
              cursor: "pointer",
            }}>
            <Avatar
              src={avatarPreview}
              sx={{
                width: 72,
                height: 72,
              }}
            />

            {/* EDIT ICON OVERLAY */}
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: 24,
                height: 24,
                borderRadius: "50%",
                backgroundColor: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: 1,
              }}>
              <EditIcon fontSize="small" />
            </Box>

            {/* HIDDEN FILE INPUT */}
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleAvatarChange}
            />
          </Box>
        </Box>

        {/* Name */}
        <TextField
          label="Full Name"
          value={name}
          onChange={handleNameChange}
          error={!!errors.name}
          helperText={errors.name}
          fullWidth
        />

        {/* Mobile (read-only for now) */}
        <TextField
          label="Mobile Number"
          value={sanitizeMobile(mobile)}
          disabled
          fullWidth
        />

        <Typography variant="h6" sx={{ mt: 2 }}>
          Address
        </Typography>

        <TextField
          label="Address Line"
          value={address.line1}
          onChange={(e) => setAddress({ ...address, line1: e.target.value })}
          fullWidth
        />

        <TextField
          label="City"
          value={address.city}
          onChange={(e) => setAddress({ ...address, city: e.target.value })}
          fullWidth
        />

        <TextField
          label="Pincode"
          value={address.pincode}
          onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
          fullWidth
        />

        {/* Actions */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
          <Button
            sx={ctaButton}
            variant="contained"
            onClick={handleSave}
            disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </Box>
      </Box>
      {/* Order history on Right */}
      <Box
        sx={{
          margin: 0,
          width: { xs: "100%", md: "50%" },
          mt: 6,
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}>
        <Typography variant="h4">My Orders</Typography>

        {/* Scrollable Orders Container */}
        <Box
          sx={{
            maxHeight: { xs: "60vh", md: "600px" },
            overflowY: "auto",
            pr: 1, // space for scrollbar
          }}>
          {orders.length === 0 ? (
            <Typography color="text.secondary">
              No services booked yet
            </Typography>
          ) : (
            orders.map((order) => (
              <Accordion
                key={order.orderId}
                expanded={expanded === order.orderId}
                onChange={handleAccordionChange(order.orderId)}
                sx={{
                  borderRadius: 2,
                  mb: 1.5,
                  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                  "&:before": { display: "none" }, // remove default divider
                }}>
                {/* Accordion Summary */}
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  sx={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      flexGrow: 1,
                      gap: 0.5,
                    }}>
                    <Typography variant="h6" fontWeight={600}>
                      {`Order #${order.orderId ? order.orderId.slice(0, 6) : "LEGACY"}`}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      ₹{order.total} + TAX • {order.services.length} services
                    </Typography>
                  </Box>

                  <Typography
                    variant="body2"
                    sx={{ ml: 2 }}
                    color={
                      order.status === "IN_PROGRESS"
                        ? "warning.main"
                        : order.status === "COMPLETED"
                          ? "success.main"
                          : "error.main"
                    }>
                    {order.status.replace("_", " ")}
                  </Typography>
                </AccordionSummary>

                {/* Accordion Details */}
                <AccordionDetails
                  sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                  {order.services.map((svc) => (
                    <Box
                      key={svc.serviceId}
                      sx={{ display: "flex", justifyContent: "space-between" }}>
                      <Typography>{svc.title}</Typography>
                      <Typography>₹{svc.price}</Typography>
                    </Box>
                  ))}

                  <Typography variant="body2">
                    Scheduled: {order.schedule?.date} ({order.schedule?.slot})
                  </Typography>
                  <Typography
                    variant="body2"
                    color={
                      order.siteVisitRequired === true
                        ? "warning.main"
                        : "text.secondary"
                    }>
                    Site Visit Required:{" "}
                    {order.siteVisitRequired === true
                      ? "Yes"
                      : order.siteVisitRequired === false
                        ? "No"
                        : "Not specified"}
                  </Typography>

                  {order.status === "IN_PROGRESS" && (
                    <Button
                      size="small"
                      color="error"
                      onClick={() => dispatch(cancelOrder(order.orderId))}>
                      Cancel Order
                    </Button>
                  )}
                  {order.status === "CANCELLED" && (
                    <IconButton
                      size="small"
                      color="error"
                      sx={{ ml: 1 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        dispatch(removeOrder(order.orderId));
                      }}>
                      <DeleteIcon fontSize="small" />
                      <Tooltip title="RemoveFromHistory" />
                    </IconButton>
                  )}
                  {/* This is only for testing will be removed in production */}
                  {order.status === "IN_PROGRESS" && (
                    <IconButton
                      size="small"
                      color="success"
                      sx={{ ml: 1 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        dispatch(completeOrder(order.orderId));
                      }}>
                      <CheckCircleOutlineIcon fontSize="small" />
                      <Tooltip title="Mark Task Complete" />
                    </IconButton>
                  )}
                </AccordionDetails>
              </Accordion>
            ))
          )}
        </Box>
      </Box>
    </Box>
  );
}
