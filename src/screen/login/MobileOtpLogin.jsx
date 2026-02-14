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
import { useDispatch } from "react-redux";
import CommonButton from "../../components/CommonButton";
import { sendOtp, verifyOtp } from "../../app/authThunk";
import {
  isValidMobile,
  sanitizeMobile,
  isValidName,
  isValidOtp,
  sanitizeName,
  sanitizeOtp,
} from "../../utils/validators";
import { login } from "../../app/authSlice";

/* -------------------- component -------------------- */

export default function MobileOtpLogin({ onLoginSuccess }) {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [view, setView] = useState("enter"); // enter | otp
  const [loading] = useState(false);

  const [errors, setErrors] = useState({
    name: "",
    mobile: "",
    otp: "",
  });

  const setError = (key, message = "") =>
    setErrors((p) => ({ ...p, [key]: message }));

  /* -------------------- resend timer -------------------- */

  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft]);

  /* -------------------- handlers -------------------- */

  const handleNameChange = (e) => {
    const value = sanitizeName(e.target.value);
    setName(value);
    if (errors.name && isValidName(value)) setError("name");
  };

  const handleMobileChange = (e) => {
    const value = sanitizeMobile(e.target.value);
    setMobile(value);
    if (errors.mobile && isValidMobile(value)) setError("mobile");
  };

  const handleSendOtp = (e) => {
    e?.preventDefault();

    if (!isValidName(name))
      return setError("name", "Name must be at least 3 characters");

    if (!isValidMobile(mobile))
      return setError("mobile", "Enter valid 10-digit mobile number");

    dispatch(sendOtp(mobile))
      .unwrap()
      .then(() => {
        setView("otp");
        setSecondsLeft(60);
      });
  };

  const handleVerifyOtp = (e) => {
    e?.preventDefault();

    if (!isValidOtp(otp)) return setError("otp", "Enter valid 6 digit OTP");

    dispatch(verifyOtp({ mobile, otp }))
      .unwrap()
      .then((res) => {
        const userPayload = {
          ...res.user,
          name,
          mobile,
        };

        dispatch(login(userPayload));

        onLoginSuccess?.(userPayload, res.token);
      });
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    handleSendOtp();
  };

  return (
    <Box
      component="form"
      onSubmit={view === "enter" ? handleSendOtp : handleVerifyOtp}
      sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%" }}
      noValidate>
      <Typography variant="h2" sx={{ color: "#ff6a00" }}>
        LogIn
      </Typography>

      {/* Name */}
      <FormControl className="myControl" error={!!errors.name} fullWidth>
        <InputLabel>Name</InputLabel>
        <OutlinedInput
          value={name}
          onChange={handleNameChange}
          disabled={view === "otp"}
          label="Name"
        />
        <FormHelperText>{errors.name}</FormHelperText>
      </FormControl>

      {/* Mobile */}
      <FormControl className="myControl" error={!!errors.mobile} fullWidth>
        <InputLabel>Mobile No</InputLabel>
        <OutlinedInput
          value={mobile}
          onChange={handleMobileChange}
          inputMode="numeric"
          type="tel"
          startAdornment={<InputAdornment position="start">+91</InputAdornment>}
          disabled={view === "otp"}
          label="Mobile No"
        />
        <FormHelperText>
          {errors.mobile ||
            (view === "enter"
              ? "Enter 10 digit mobile number"
              : "OTP sent to this number")}
        </FormHelperText>
      </FormControl>

      {/* OTP */}
      {view === "otp" && (
        <FormControl className="myControl" error={!!errors.otp} fullWidth>
          <InputLabel>OTP</InputLabel>
          <OutlinedInput
            value={otp}
            onChange={(e) => {
              setOtp(sanitizeOtp(e.target.value));
              if (errors.otp) setError("otp");
            }}
            inputMode="numeric"
            autoFocus
            endAdornment={
              <InputAdornment position="end">
                {loading && <CircularProgress size={18} />}
              </InputAdornment>
            }
            label="OTP"
          />
          <FormHelperText>
            {errors.otp || "Enter the 6-digit code"}
          </FormHelperText>
        </FormControl>
      )}

      {/* Actions */}
      {view === "enter" ? (
        <CommonButton value="Send OTP" onClick={handleSendOtp} />
      ) : (
        <Box sx={{ display: "flex", gap: 1, justifyContent:"space-between" }}>
          <CommonButton  onClick={handleVerifyOtp}>
            Verify & Login
          </CommonButton>
          <CommonButton
            variant="outlined"
            onClick={handleResend}
            disabled={secondsLeft > 0}>
            {secondsLeft > 0 ? `Resend in ${secondsLeft}s` : "Resend OTP"}
          </CommonButton>
        </Box>
      )}

      {view === "otp" && (
        <CommonButton
          variant="text"
          onClick={() => {
            setView("enter");
            setOtp("");
            setErrors({ name: "", mobile: "", otp: "" });
            setSecondsLeft(0);
          }}>
          Different number
        </CommonButton>
      )}

      <Typography variant="caption" sx={{ color: "text.secondary" }}>
        Demo OTP: <strong>123456</strong>
      </Typography>
    </Box>
  );
}
