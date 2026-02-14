import { Box, Button, Rating, TextField } from "@mui/material";
import { useState } from "react";

export default function AddReviewForm({ onSubmit }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (!rating || !comment.trim()) return;
    onSubmit({ rating, comment });
    setRating(0);
    setComment("");
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Rating
        value={rating}
        onChange={(e, v) => setRating(v)}
      />

      <TextField
        fullWidth
        multiline
        minRows={1}
        placeholder="Share your experience..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        sx={{ mt: 1 }}
      />

      <Button
        variant="contained"
        sx={{ mt: 1 }}
        onClick={handleSubmit}
      >
        Submit Review
      </Button>
    </Box>
  );
}
