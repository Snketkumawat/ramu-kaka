import {
  Box,
  Typography,
  Button,
  Card,
  Stack,
  CardMedia,
  CardContent,
} from "@mui/material";
import { useOutletContext } from "react-router-dom";
import { useDispatch,useSelector } from "react-redux";
import { addToCart } from "../app/cartSlice";
import { useState } from "react";
import { Rating } from "@mui/material";
import ReviewsModal from "./reviews/ReviewsModal";
import { reviewsBySubService } from "../utils/contVarible";
import ctaButton from "./ctaButton";

export default function SubServiceCard({ service, category }) {
  const dispatch = useDispatch();
  // const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const isInCart = cartItems.some((item) => item.id === service.id);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const { requireLogin } = useOutletContext();
  const [openReviews, setOpenReviews] = useState(false);

  // temporary mock binding (later API-driven)
  // const reviewData = reviewsBySubService[service.id];
  const reviewKey =
    typeof service.id === "string"
      ? service.id
      : service.slug || `subservice_${service.id}`;

  const reviewData = reviewsBySubService[reviewKey] || {
    avgRating: 0,
    totalReviews: 0,
    reviews: [],
  };

  // console.log("SubService ID:", service.id);
  // console.log("Review key:", reviewKey);
  // console.log("Review data:", reviewData);

  const handleBookNow = () => {
    if (!isAuthenticated) {
      requireLogin();
      return;
    }
    if (isInCart) return;
    dispatch(
      addToCart({
        id: service.id,
        title: service.title,
        price: service.price,
        category: category,
      })
    );
    // navigate("/cart");
  };
  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}>
      {/* Image */}
      <CardMedia component="img" height="180" image={service?.image} alt="" />

      {/* Content */}
      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          flexGrow: "1",
          justifyContent: "space-between",
        }}>
        <Typography
          variant="h6"
          fontWeight={600}
          sx={{
            fontFamily: "var(--fontFamily1)",
            color: "var(--colorGray)",
            fontSize: "var(--fontSize20)",
          }}>
          {service?.title}
        </Typography>

        {/* <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            my: 1,
            fontFamily: "var(--fontFamily1)",
            color: "var(--colorGray)",
            fontSize: "var(--fontSize15)",
            minHeight: 60,
          }}>
          {service?.description}
        </Typography> */}

        {/* Price */}
        <Stack direction="row" alignItems="center" spacing={2} sx={{ my: 2 }}>
          <Typography
            fontSize="var(--fontSize24)"
            fontWeight={700}
            color="success.main">
            ₹ {service?.price}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              textDecoration: "line-through",
              color: "text.disabled",
            }}>
            ₹799
          </Typography>{" "}
          <Typography variant="caption" color="success.main">
            38% OFF
          </Typography>
        </Stack>

        {/* Button */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
          }}>
          <Button
            variant="contained"
            onClick={handleBookNow}
            disabled={isInCart}
            sx={ctaButton}>
            {isInCart ? "In Cart" : "Book Now"}
          </Button>
          {/* Rating & Reviews */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
              mb: 1,
            }}
            onClick={() => setOpenReviews(true)}>
            <Rating
              value={reviewData?.avgRating || 0}
              precision={0.5}
              readOnly
              size="small"
            />

            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {reviewData?.avgRating || 0} ({reviewData?.totalReviews || 0})
            </Typography>
          </Box>
        </Box>
      </CardContent>
      <ReviewsModal
        open={openReviews}
        onClose={() => setOpenReviews(false)}
        data={reviewData}
      />
    </Card>
  );
}
