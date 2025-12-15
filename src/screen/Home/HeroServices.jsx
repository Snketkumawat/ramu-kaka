import React from "react";
import { Box, Typography } from "@mui/material";
import ServiceCard from "../../components/ServiceCard";
import { ReactComponent as CarpenterIcon } from "../../assets/icons/CarpenterSVG.svg"
import { ReactComponent as ElectricianIcon } from "../../assets/icons/ElectricianSVG.svg"
import { ReactComponent as MaidIcon } from "../../assets/icons/MaidSVG.svg"
import { ReactComponent as PlumberIcon } from "../../assets/icons/PlumberSVG.svg"

export default function HeroServices() {
    const services = [
        { icon: <PlumberIcon />, title: "Plumber", desc: "Leak repairs & pipe fixes" },
        { icon: <ElectricianIcon />, title: "Electrician", desc: "Wiring & appliance safety" },
        { icon: <CarpenterIcon />, title: "Carpenter", desc: "Furniture & woodwork" },
        { icon: <MaidIcon />, title: "House Maid", desc: "Cleaning & upkeep" },
    ];

    return (
        <Box
            sx={{
                minHeight: "auto",
                padding: { sm: "30px" },
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-evenly",
                alignItems: "center",
                width: { xs: "80%", sm: "90%" },
                mx: "auto",
                borderRadius: 5,
                height: "auto",
                py: { xs: "30px", sm: "60px" },
                px: { xs: "15px" },
                backgroundColor: "rgba(71, 85, 105, 0.5)",
            }}
        // className="card-container"
        >
            <Typography variant="h2" className="hero-h1">
                AT <span>AD KORA</span> WE PROVIDE SERVICES
            </Typography>
            <Box sx={{
                width: { xs: "100%" }
            }} className="card-box">
                {services.map((s, i) => (
                    <ServiceCard
                        key={i}
                        icon={s.icon}
                        title={s.title}
                        desc={s.desc}
                    />
                ))}
            </Box>
        </Box>
    );
}