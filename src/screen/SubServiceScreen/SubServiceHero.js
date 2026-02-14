import { Container, Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";
import "./ServiceStyle.css";

const ServiceHero = () => {
  const { category } = useParams();
  return (
    <>
      <Box
        className="card-container servicebgimg"
        sx={{
          minHeight: "20vh",
        }}>
        <Container maxWidth="xl">
          <Typography
            variant="h3"
            sx={{
              color: "white",
              fontWeight: 700,
              mb: 2,
              fontSize: { xs: "2rem", md: "var(--fontSize55)" },
              textAlign: "center",
            }}>
            Book Your{" "}
            <Typography
              sx={{
                display: "inline",
                fontWeight: "700",
                fontSize: "var(--fontSize55)",
                textDecoration: "underline",
                textTransform: "uppercase",
                color: "white",
              }}>
              {category}
            </Typography>{" "}
            Service.
          </Typography>
        </Container>
      </Box>
    </>
  );
};

export default ServiceHero;
