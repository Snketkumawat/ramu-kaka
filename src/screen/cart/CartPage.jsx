import { Box, Typography } from "@mui/material";
import CartItem from "./CartItem";
import OrderSummary from "./OrderSummary";
import { useSelector } from "react-redux";

const CartPage = () => {
  const { items } = useSelector((state) => state.cart);
  console.log(items);
  return (
    <Box className="card-container">
      <Box sx={{
        width:{md:"70%", xs:"100%"},
        backgroundColor:"#fff",
        mb:3,
        borderRadius:"10px"
      }}>
      {/* Page Title */}
      <Typography
        variant="h3"
        sx={{
          textAlign:"center",
          my: 2,
          fontWeight: "700",
          color: "#1e293b",
        }}>
        Your Cart
      </Typography>
      </Box>

      {/* Main LAyout Container */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          width: { xs: "100%", md: "70%" },
          minHeight: "510px",
          mx: "auto",
          gap: 3,
        }}>
        {/* Left Cart ITEM */}
        <Box
          sx={{
            flex: { md: 7 },
            height: "510px",
            backgroundColor: "#fff",
            borderRadius: 2,
            p: 3,
          }}>
          {/* Cart ITEMS Display Here */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2,
            }}>
            Items in Your Cart
          </Typography>
          <Box sx={{
            height:"480px",
            overflow:"auto"
          }}>
            {items.length > 0 ? (
              items.map((item) => (
                <CartItem
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  des={item.des}
                  price={item.price}
                  category={item.category}
                />
              ))
            ) : (
              <Typography>Your Cart is Empty</Typography>
            )}
          </Box>
        </Box>

        {/* RIGHT : Order Summary Column */}
        <Box
          sx={{
            flex: { md: 3 },
            minHeight: "300px",
            backgroundColor: "#fff",
            borderRadius: 2,
            p: 3,
          }}>
          {/* ORDER SUMMARY HERE */}
          <OrderSummary />
        </Box>
      </Box>
    </Box>
  );
};
export default CartPage;
