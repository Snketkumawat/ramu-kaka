import { Box } from "@mui/material";
import ReviewItem from "./ReviewItem";

export default function ReviewList({ reviews }) {
  return (
    <Box sx={{ height: 300, overflowY: "auto", pr: 1 }}>
      {reviews.map((review) => (
        <ReviewItem key={review.id} review={review} />
      ))}
    </Box>
  );
}
