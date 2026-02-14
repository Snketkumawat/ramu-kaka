import { Typography, Box } from "@mui/material";
import SubServiceCard from "../../components/SubServiceCard";
import { useParams } from "react-router-dom";
import { ServiceByCategory } from "../../utils/contVarible";
import React from "react";
import ServiceHero from "./SubServiceHero";

function SubServices() {
  const { category } = useParams(); // plumber | electrician | carpenter | maid
  const services = ServiceByCategory[category] || [];

  return (
    <>
      <ServiceHero category={category} />
      <Box className="card-container">
        <Box
          sx={{
            display: "grid",
            width: "99%",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: {
              xs: "1rem",
              sm: "1rem",
              md: "1rem",
              lg: "2rem",
            },
          }}>
          {services.map((data) => (
            <SubServiceCard key={data.id} service={data} category={category} />
          ))}

          {services.length === 0 && (
            <Typography sx={{ gridColumn: "1 / -1", textAlign: "center" }}>
              No services found for this category.
            </Typography>
          )}
        </Box>
      </Box>
    </>
  );
}

export default React.memo(SubServices);
