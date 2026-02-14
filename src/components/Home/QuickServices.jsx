import { Box, Typography, Stack, Button } from "@mui/material";
import React from "react";
import { holidayServices, HowWork } from "../../utils/contVarible";
import Assembly from "../TabList/Assembly";
import { addToCart } from "../../app/cartSlice";
import { useOutletContext, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

const QucikServices = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { requireLogin } = useOutletContext();

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const handleQuickServiceBooking = (service) => {
    if (!isAuthenticated) {
      requireLogin();
      return;
    }
    dispatch(
      addToCart({
        id: service.id,
        title: service.title,
        des:service.des,
        price: service.price,
      }),
    );
    navigate("/cart");
  };

  return (
    <>
      <Box className="card-container svgIcon">
        <Typography
          variant="body1"
          sx={{
            fontWeight: 700,
            fontSize: { xs: "3rem", md: "var(--fontSize50)" },
            textAlign: "center",
            color: "var(--colorWhite)",
          }}>
          This is the right time to get things done.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            fontWeight: 600,
            mt: 2,
            fontSize: { xs: "var(--fontSize30)", md: "var(--fontSize30)" },
            textAlign: "center",
            color: "var(--colorWhite)",
          }}>
          From lights to leaf piles to last-minute fixes.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            fontWeight: 600,
            mt: 2,
            fontSize: { xs: "var(--fontSize30)", md: "var(--fontSize30)" },
            textAlign: "center",
            color: "var(--colorWhite)",
          }}>
          RamuKaka make holiday magic happen.
        </Typography>
        <Stack
          direction="row"
          sx={{
            width: "80%",
            marginTop: "40px",
            flexWrap: "wrap",
            rowGap: 1.5,
            columnGap: 1.5,
            justifyContent: "center",
          }}>
          {holidayServices?.map((item) => (
            <Button
              onClick={() => handleQuickServiceBooking(item)}
              className="buttonLable"
              key={item.id}
              variant="contained"
              sx={{
                width: {
                  xs: "48%",
                  sm: "auto",
                },
              }}>
              {item.title}
            </Button>
          ))}
        </Stack>
      </Box>

      <Box className="card-container">
        <Assembly data={HowWork} />
      </Box>
    </>
  );
};

export default React.memo(QucikServices);
