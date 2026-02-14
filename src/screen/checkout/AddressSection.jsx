import { Box, Typography, TextField } from "@mui/material";

const AddressSection = ({ address, onChange, onBlur }) => {
  const handleChange = (key, value) => {
    onChange({
      ...address,
      [key]: value,
    });
  };

  return (
    <Box
      sx={{
        borderRadius: 2,
        pt: 0,
        pb: 0,
        px: 3,
      }}>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Service Address
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField
          label="Address Line"
          placeholder="House no, street, landmark"
          fullWidth
          value={address?.line1}
          onChange={(e) => handleChange("line1", e.target.value)}
          onBlur={onBlur}
        />

        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexDirection: { xs: "column", sm: "row" },
          }}>
          <TextField
            label="City"
            fullWidth
            value={address?.city}
            onChange={(e) => handleChange("city", e.target.value)}
            onBlur={onBlur}
          />

          <TextField
            label="Pincode"
            fullWidth
            value={address?.pincode}
            onChange={(e) => handleChange("pincode", e.target.value)}
            onBlur={onBlur}
          />
        </Box>
      </Box>
    </Box>
  );
};
export default AddressSection;
