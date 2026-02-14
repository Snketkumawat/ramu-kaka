import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Typography,
  Rating,
} from "@mui/material";
import ReviewList from "./ReviewList";
import AddReviewForm from "./AddReviewForm";

export default function ReviewsModal({
  open,
  onClose,
  data,
}) {
  if (!data) return null;

  const { avgRating, totalReviews, reviews } = data;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Reviews</DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <Rating value={avgRating} precision={0.5} readOnly />
          <Typography>
            {avgRating} ({totalReviews})
          </Typography>
        </Box>

        <ReviewList reviews={reviews} />

        {/* UI-only submission for now */}
        <AddReviewForm onSubmit={(r) => console.log("New Review:", r)} />
      </DialogContent>
    </Dialog>
  );
}
