import React, { useCallback } from "react";
import { useFormik } from "formik";
import { Box, FormControl, TextField, Typography } from "@mui/material";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";

import {
  isValidMobile,
  isValidEmail,
  sanitizeMobile,
} from "../../utils/validators";
import CommonButton from "../CommonButton";

/* ------------------ Validation ------------------ */
const validate = (values) => {
  const errors = {};

  if (!values.fullName) {
    errors.fullName = "Full name required";
  }

  if (!values.email) {
    errors.email = "email is required";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Enter valid Email";
  }

  if (!values.mobile) {
    errors.mobile = "Mobile Number required";
  } else if (!isValidMobile(values.mobile)) {
    errors.mobile = "Enter valid 10 Digit Mobile Number";
  }

  return errors;
};

/* ------------------ Static Business Info ------------------ */
const BusinessInfo = React.memo(() => (
  <Box
    sx={{
      width: { md: "30%", xs: "100%" },
      mt: { xs: "40px", md: "0" },
    }}>
    <Typography variant="h4">
      Business name
      <Typography>AD Kora</Typography>
    </Typography>

    <Typography variant="h4" sx={{ my: "15px" }}>
      Main address
      <Typography>
        Ward No. 03, Kumawato Ka Mohalla,
        <br />
        Shishu, Sikar,
        <br />
        Sikar, Rajasthan,
        <br />
        India, 332405
      </Typography>
    </Typography>

    <Box className="anchor-box">
      <Box component="a" href="tel:1234567890">
        <PhoneOutlinedIcon /> +91 1234567890
      </Box>
      <br />
      <Box component="a" href="mailto: adkora25@gmail.com">
        <EmailOutlinedIcon /> Adkora@gmail.com
      </Box>
    </Box>
  </Box>
));

/* ------------------ Main Component ------------------ */
function FormLayout() {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      mobile: "",
      requirements: "",
    },
    validate,
    validateOnChange: false, //not validate on every onchage
    validateOnBlur: true,
    onSubmit: (values) => {
      console.log(values);
    },
  });

  const handleMobileChange = useCallback(
    (e) => {
      const sanitized = sanitizeMobile(e.target.value);
      formik.setFieldValue("mobile", sanitized, false); // skip validation
    },
    [formik]
  );

  return (
    <Box className="card-container">
      <Typography sx={{ mb: "30px" }} variant="h2">
        Contact Us
      </Typography>

      <Box
        sx={{
          display: "flex",
          width: "100%",
          justifyContent: "space-around",
          alignItems: "flex-start",
          flexDirection: { xs: "column-reverse", md: "row" },
        }}>
        <BusinessInfo />

        <Box
          sx={{
            textAlign: "center",
            width: { xs: "100%", md: "50%" },
          }}>
          <form onSubmit={formik.handleSubmit}>
            <FormControl sx={{ width: { md: "70%", xs: "100%" } }}>
              <TextField
                required
                name="fullName"
                label="Enter Full Name"
                value={formik.values.fullName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.fullName && Boolean(formik.errors.fullName)
                }
                helperText={formik.touched.fullName && formik.errors.fullName}
              />

              <br />

              <TextField
                required
                name="email"
                label="Enter Email"
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
              />

              <br />

              <TextField
                required
                name="mobile"
                label="Mobile Number"
                type="tel"
                value={formik.values.mobile}
                onChange={handleMobileChange}
                onBlur={formik.handleBlur}
                error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                helperText={formik.touched.mobile && formik.errors.mobile}
                inputProps={{ inputMode: "numeric", maxLength: 10 }}
              />

              <TextField
                name="requirements"
                label="State your requirements here"
                margin="normal"
                multiline
                rows={4}
                value={formik.values.requirements}
                onChange={formik.handleChange}
              />

              <CommonButton value="SUBMIT" type="submit" />
            </FormControl>
          </form>
        </Box>
      </Box>
    </Box>
  );
}

export default React.memo(FormLayout);
