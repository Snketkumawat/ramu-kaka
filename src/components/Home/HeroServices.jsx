import { Box, Typography } from "@mui/material";
import ServiceCard from "../ServiceCard";
import { useNavigate } from "react-router-dom";
import React from "react";
import {services} from "../../utils/contVarible"

function HeroServices() {
   const navigate = useNavigate();
   return (
      <Box className="card-container">
         <Typography variant="h2" className="hero-h1">
            AT <span>AD KORA</span> WE PROVIDE SERVICES
         </Typography>
         <Box className="card-box">
            {services.map((s) => (
               <ServiceCard
                  key={s.category}
                  icon={s.icon}
                  title={s.title}
                  desc={s.desc}
                  onClick={() => {
                     navigate(`/services/${s.category}`)
                  }}
               />
            ))}
         </Box>
      </Box>
   );
}


export default React.memo(HeroServices)