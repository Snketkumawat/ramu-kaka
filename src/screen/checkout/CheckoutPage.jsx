import { Box, Typography, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import AddressSection from "./AddressSection";
import ScheduleSection from "./ScheduleSection";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../../app/orderSlice";
import { clearCart } from "../../app/cartSlice";
import { updateProfile } from "../../app/authThunk";
import ctaButton from "../../components/ctaButton";
import { nanoid } from "@reduxjs/toolkit";

const EMPTY_ADDRESS = {
  line1: "",
  city: "",
  pincode: "",
};

const CheckoutPage = () => {
  const SITE_VISIT_FEE = 199.0; // Will decide later how to fetch it from backend
  const user = useSelector((state) => state.auth.user);
  const [siteVisit, setSiteVisit] = useState(false);
  const inspectionFee = siteVisit ? SITE_VISIT_FEE : 0;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const orderId = nanoid();
  const cartItems = useSelector((state) => state.cart.items);
  const reduxAddress = useSelector((state) => state.auth.user.address);

  const [draftAddress, setDraftAddress] = useState(
    reduxAddress ?? EMPTY_ADDRESS,
  );
  useEffect(() => {
    if (!reduxAddress) return;

    setDraftAddress((prev) => {
      if (
        prev.line1 === reduxAddress.line1 &&
        prev.city === reduxAddress.city &&
        prev.pincode === reduxAddress.pincode
      ) {
        return prev;
      }
      return reduxAddress;
    });
  }, [reduxAddress]);

  const handleAddressChange = (updatedAddress) => {
    setDraftAddress(updatedAddress);
  };

  const handleAddressBlur = () => {
    dispatch(updateProfile({ address: draftAddress }));
  };

  const [schedule, setSchedule] = useState({
    date: "",
    slot: "",
  });
  const { items, subtotal, tax, discount, total } = useSelector(
    (state) => state.cart,
  );
  const finalTotal = total + inspectionFee;

  const handleCheckOut = () => {
    if (!items.length) {
      alert("your cart is empty"); // temporary
      return;
    }
    // if (!reduxAddress.line1 || !reduxAddress.city || !reduxAddress.pincode) {
    //   alert("Please Enter Service Details below");
    //   return;
    // }
    if (!schedule.date || !schedule.slot) {
      alert("Please Select DAte and Slot");
      return;
    }

    dispatch(
      placeOrder({
        orderId,
        status: "IN_PROGRESS",
        orderAt: new Date().toISOString(),
        schedule: {
          date: schedule.date,
          slot: schedule.slot,
        },
        siteVisitRequired: siteVisit,
        total,
        services: cartItems.map((item) => ({
          serviceId: item.serviceId,
          title: item.title,
          price: item.price,
        })),
      }),
    );
    // TEMP: Final payload preview
    console.log("ORDER PAYLOAD", {
      customer: user.name,
      items,
      schedule,
      total,
      draftAddress,
    });
    // clear cart when order placed
    dispatch(clearCart());

    // navigate to profile Optional for now For testing
    navigate("/profile");
  };

  return (
    <Box className="card-container">
      <Box
        sx={{
          width: { md: "70%", xs: "100%" },
          backgroundColor: "#fff",
          mb: 3,
          borderRadius: "10px",
        }}>
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            my: 2,
            fontWeight: "700",
            color: "#1e293b",
          }}>
          CheckOut Page
        </Typography>
      </Box>
      <Box
        sx={{
          width: { xs: "100%", md: "70%" },
          mx: "auto",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          gap: 3,
          alignItems: "flex-start",
        }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            backgroundColor: "#fff",
            boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
            borderRadius: 2,
          }}>
          {/* Customer Details */}
          <Box
            sx={{
              pt: 3,
              pb: 0,
              px: 3,
            }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                mb: 2,
              }}>
              Customer Details
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography sx={{ color: "#64748b", fontSize: 14 }}>
                Name
              </Typography>
              <Typography sx={{ fontWeight: 500 }}>
                {user?.name || "Guest User"}
              </Typography>

              <Typography sx={{ color: "#64748b", fontSize: 14, mt: 2 }}>
                Mobile Number
              </Typography>
              <Typography sx={{ fontWeight: 500 }}>
                {user?.mobile || "Not available"}
              </Typography>
            </Box>
          </Box>

          {/* Service Adresss */}
          <AddressSection
            address={draftAddress}
            onBlur={handleAddressBlur}
            onChange={handleAddressChange}
          />

          {/* Schedule */}
          <ScheduleSection
            schedule={schedule}
            setSchedule={setSchedule}
            siteVisit={siteVisit}
            setSiteVisit={setSiteVisit}
          />
        </Box>

        {/* Order Review */}
        <Box
          sx={{
            borderRadius: 2,
            p: 3,
            position: { md: "sticky" },
            top: 96,
            backgroundColor: "#fff",
            boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
          }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Order Review
          </Typography>
          {/* Items */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {items.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 14,
                }}>
                <Typography>{item.title} </Typography>
                <Typography>₹{item.price}</Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ borderBottom: "1px solid #e2e8f0", my: 2 }} />

          {/* Totals */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography color="text.secondary">Subtotal</Typography>
              <Typography>₹{subtotal}</Typography>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography color="text.secondary">Tax</Typography>
              <Typography>₹{tax}</Typography>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography color="text.secondary">Discount</Typography>
              <Typography>₹{discount}</Typography>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {siteVisit && (
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography color="text.secondary">
                    Site Visit / Inspection
                  </Typography>
                  <Typography>₹{SITE_VISIT_FEE}</Typography>
                </Box>
              )}
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: 700,
                mt: 1,
              }}>
              <Typography>Total</Typography>
              <Typography>₹{finalTotal}</Typography>
            </Box>
            {/* Place Order */}
            <Box
              sx={{
                marginTop: 2,
                display: "flex",
                justifyContent: { md: "flex-end" },
              }}>
              <Button sx={ctaButton} onClick={handleCheckOut}>
                Place Order
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
export default CheckoutPage;
