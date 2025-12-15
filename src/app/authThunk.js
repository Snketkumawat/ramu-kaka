import { createAsyncThunk } from "@reduxjs/toolkit";

// OTP sending Logic
export const sendOtp = createAsyncThunk(
  "auth/sendOtp",
  async (mobile, { rejectWithValue }) => {
    try {
      await new Promise((r) => setTimeout(r, 700));
      return { mobile, ttlSeconds: 60 };
    } catch {
      return rejectWithValue("Failed to Send OTP");
    }
  }
);

// Verifying OTP

export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async ({ mobile, otp }, { rejectWithValue }) => {
    await new Promise((r) => setTimeout(r, 700));

    //Code for Real API
    //  const res = await applyMiddleware.post("./auth/verify-otp", {mobile,otp});
    //  return res.data;

    // On faliure
    // return rejectWithValue(error.response.data.message);

    if (otp === "123456") {
      return {
        user: { id: 1, name: "User Name", mobile },
        token: "fake-for-now-jwt-token",
      };
    }
    return rejectWithValue("invalid OTP");
  }
);
