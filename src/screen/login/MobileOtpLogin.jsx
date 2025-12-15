import React, { useState, useEffect } from "react";
import {
   Box,
   FormControl,
   InputLabel,
   OutlinedInput,
   InputAdornment,
   FormHelperText,
   Typography,
   CircularProgress,
} from "@mui/material";
import CommonButton from "../../components/CommonButton";
import { useDispatch } from "react-redux";
import { sendOtp, verifyOtp } from "../../app/authThunk";

const sanitizeMobileNumber = (value) => value.replace(/\D/g, "").slice(0, 10);
const sanitizeOtp = (value) => value.replace(/\D/g, "").slice(0, 6); //Remove when real API implimented
// use setOtp(e.target.value)

export default function MobileOtpLogin({ onLoginSuccess }) {
   const [mobile, setMobile] = useState("");
   const [otp, setOtp] = useState("");
   const [view, setView] = useState("enter"); // "enter" | "otp"
   const [errors, setErrors] = useState({ mobile: "", otp: "" });
   const [loading] = useState(false);


   // resend / cooldown timer (seconds)
   const [secondsLeft, setSecondsLeft] = useState(0);
   useEffect(() => {
      if (secondsLeft <= 0) return undefined;
      const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
      return () => clearTimeout(t);
   }, [secondsLeft]);

   //OTP Handling
   const dispatch = useDispatch();

   const handleSendOtp = (e) => {
      e?.preventDefault();

      if (!/^[0-9]\d{9}$/.test(mobile)) {
         setErrors((p) => ({
            ...p,
            mobile: "Enter Valid 10-Digit Mobile Number",
         }));
         return; //Block OTP send if true
      }

      dispatch(sendOtp(mobile))
         .unwrap()
         .then(() => {
            setView("otp");
            setSecondsLeft(60);
         });
   };

   // const [otpError, setOtpError] = useState(null);
   const handleVerifyOtp = async (e) => {
      e?.preventDefault();
      // setOtpError(null);
      if (otp.length !== 6) {
         setErrors((p) => ({
            ...p,
            otp: "Enter valid 6 digit OTP",
         }))
      }
      dispatch(verifyOtp({ mobile, otp }))
         .unwrap()
         .then((res) => {
            onLoginSuccess?.(res.user, res.token);
         })
         .catch((err) => {
            setErrors((p) => ({ ...p, otp: err }));
         })
   };

   const handleResend = async () => {
      if (secondsLeft > 0) return; // still cooling down
      // reuse send OTP logic but do not preventDefault (not from form)
      await handleSendOtp();
   };

   // UI helpers
   const canResend = secondsLeft <= 0;

   return (
      <Box
         component="form"
         onSubmit={view === "enter" ? handleSendOtp : handleVerifyOtp}
         sx={{ display: "flex", flexDirection: "column", gap: 3, width: 360 }}
         noValidate
      >
         <Typography variant="h2" sx={{ color: "white" }}>
            LogIn/SignUp
         </Typography>
         {/* Mobile field */}
         <FormControl
            className="myControl"
            variant="outlined"
            error={Boolean(errors.mobile)}
            fullWidth
            sx={{
               "& .MuiInputLabel-root": {
                  color: "#fff !important",
               },
            }}>
            <InputLabel htmlFor="mobile-input">Mobile No</InputLabel>

            <OutlinedInput
               id="mobile-input"
               value={mobile}
               onChange={(e) => {
                  setMobile(sanitizeMobileNumber(e.target.value));
                  if (errors.mobile) setErrors((p) => ({ ...p, mobile: "" }));
               }}
               inputMode="numeric"
               type="tel"
               label="Mobile No"
               startAdornment={<InputAdornment position="start">+91</InputAdornment>}
               aria-describedby="mobile-helper-text"
               autoComplete="tel"
               disabled={view === "otp"} // lock mobile while OTP step is active
            />

            <FormHelperText id="mobile-helper-text">
               {errors.mobile || (view === "enter" ? "Enter 10 digit mobile number" : "OTP sent to this number")}
            </FormHelperText>
         </FormControl>

         {/* OTP field — shown when view === "otp" */}
         {view === "otp" && (
            <FormControl
               className="myControl"
               variant="outlined"
               error={Boolean(errors.otp)}
               fullWidth
            >
               <InputLabel htmlFor="otp-input">OTP</InputLabel>

               <OutlinedInput
                  id="otp-input"
                  value={otp}
                  onChange={(e) => {
                     setOtp(sanitizeOtp(e.target.value));
                     if (errors.otp) setErrors((p) => ({ ...p, otp: "" }));
                  }}
                  inputMode="numeric"
                  // show placeholder "______" if you like
                  type="text"
                  label="OTP"
                  aria-describedby="otp-helper-text"
                  autoFocus
                  // place a small helper adornment showing countdown optionally
                  endAdornment={
                     <InputAdornment position="end">
                        {loading ? <CircularProgress size={18} /> : null}
                     </InputAdornment>
                  }
               />

               <FormHelperText id="otp-helper-text">
                  {errors.otp || "Enter the 6-digit code sent to your phone"}
               </FormHelperText>
            </FormControl>
         )}

         {/* Action buttons */}
         {view === "enter" ? (
            // Send OTP
            <CommonButton onClick={handleSendOtp} className="cmnbtn" value={loading ? "Sending…" : "Send OTP"} />

         ) : (
            // Verify OTP + Resend controls
            <Box sx={{ display: "flex", gap: 1 }}>
               <CommonButton
                  variant="contained"
                  onClick={handleVerifyOtp}
                  disabled={loading}
                  sx={{ flex: 1 }}
               >
                  {loading ? "Verifying…" : "Verify & Login"}
               </CommonButton>

               <CommonButton
                  variant="outlined"
                  onClick={handleResend}
                  disabled={!canResend || loading}
               // sx={{ minWidth: 120 }}
               >
                  {canResend ? "Resend OTP" : `Resend in ${secondsLeft}s`}
               </CommonButton>
            </Box>
         )}

         {/* Optional: allow user to change number */}
         {view === "otp" && (
            <CommonButton
               sx={{
                  width: "100% !important"
               }}
               variant="text"
               onClick={() => {
                  // go back to enter mobile
                  setView("enter");
                  setOtp("");
                  setErrors({ mobile: "", otp: "" });
                  setSecondsLeft(0);
               }}
            >
               Different number
            </CommonButton>
         )}

         <Typography variant="caption" sx={{ color: "text.secondary" }}>
            For demo: valid OTP is <strong>123456</strong> (replace with real verification)
         </Typography>
         {/* {otpError && (
            <Typography color="error" variant="caption">
               {otpError}
            </Typography>
         )} */}
      </Box>
   );
}
