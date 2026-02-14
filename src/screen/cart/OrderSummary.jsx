import { Box, Typography, Button } from "@mui/material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ctaButton from "../../components/ctaButton";

const OrderSummary = () => {
  const navigate = useNavigate();
  // const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const { subtotal, tax, discount, total } = useSelector((state) => state.cart);

  const handleToCheckOut = () => {
    navigate("/checkout");
  };

  return (
    <Box sx={{ height: "100%" }}>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Order Summary
      </Typography>
      <Box
        sx={{
          height: "90%",
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography>SubTotal</Typography>
          <Typography>₹{subtotal}</Typography>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography>Tax</Typography>
          <Typography>₹{tax}</Typography>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography>Discount</Typography>
          <Typography>₹{discount}</Typography>
        </Box>
        <Box sx={{ borderBottom: "1px solid #e2e8f0", my: 2 }} />

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography>Total</Typography>
          <Typography>₹{total}</Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            marginTop: "auto",
            justifyContent: { xs: "flex-end" },
          }}>
          <Button
            sx={ctaButton}
            disabled={total === 0}
            onClick={handleToCheckOut}>
            Procced To CheckOut
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
export default OrderSummary;
