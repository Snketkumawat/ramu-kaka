import { Box, Grid, Typography } from "@mui/material";

const stats = [
  { label: "Furniture Assemblies", value: "3.4 million+" },
  { label: "Moving tasks", value: "1.5 million+" },
  { label: "Items mounted", value: "1 million+" },
  { label: "Home Repairs", value: "700,000+" },
  { label: "Homes cleaned", value: "890,000+" },
];
function OurHappyCustomer() {
  return (
    <Box className="card-container">
      <Grid container spacing={4} justifyContent="space-around" width={"100%"}>
        {stats.map((item, index) => (
          <Grid xs={6} sm={4} md={2.4} key={index} textAlign="center">
            <Typography
              sx={{
                fontWeight: 600,
                color: "var(--colorGreen1)",
                mb: 1,
                fontSize: "var(--fontSize20)",
              }}>
              {item.label}
            </Typography>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: "var(--colorGreen)",
                fontSize: "var(--fontSize20)",
              }}>
              {item.value}
            </Typography>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default OurHappyCustomer;
