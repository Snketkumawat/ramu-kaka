import { Box, IconButton, Typography } from "@mui/material";
import { useDispatch } from "react-redux";
import { removeFromCart } from "../../app/cartSlice"; //updateQuantity
import CloseIcon from "@mui/icons-material/Close";

const CartItem = ({ id, title,des, price, category }) => {
  const dispatch = useDispatch();
  return (
    <Box
      sx={{
        position: "relative",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "Center",
        borderRadius: 2,
        border: "1px solid #e2e8f0",
        mb: 2,
        p: 2,
        gap: 2,
      }}>
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
        }}>
        <Typography
          sx={{
            fontWeight: 600,
            whiteSpace:"nowrap",
            overflow:"hidden",
            textOverflow:"ellipsis",
          }}>
          {title}
        </Typography>
        <Typography
          sx={{
            whiteSpace:"wrap",
            overflow:"hidden",
            textOverflow:"ellipsis",
          }}>
          {des}
        </Typography>
        <Typography>{category}</Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}>
        <Box sx={{ textAlign: "right" }}>
          <Typography sx={{ fontWeight: 700 }}>₹{price}</Typography>
        </Box>
      </Box>

      <IconButton size="small" onClick={() => dispatch(removeFromCart(id))}>
        <CloseIcon />
      </IconButton>
    </Box>
  );
};
export default CartItem;
