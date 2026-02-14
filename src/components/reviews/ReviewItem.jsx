import { Box, Typography, Rating, Avatar } from "@mui/material";

export default function ReviewItem({ review }) {
  return (
    <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
      <Avatar>
        {review.userName.charAt(0)}
      </Avatar>

      <Box>
        <Typography fontWeight={600}>
          {review.userName}
        </Typography>

        <Rating
          value={review.rating}
          size="small"
          readOnly
        />

        <Typography variant="body2" sx={{ mt: 0.5 }}>
          {review.comment}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          {new Date(review.createdAt).toLocaleDateString()}
        </Typography>
      </Box>
    </Box>
  );
}
