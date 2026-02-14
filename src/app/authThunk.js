import { createAsyncThunk } from "@reduxjs/toolkit";

/* -------------------- SEND OTP -------------------- */

export const sendOtp = createAsyncThunk(
  "auth/sendOtp",
  async (mobile, { rejectWithValue }) => {
    try {
      await new Promise((r) => setTimeout(r, 700));
      return { mobile, ttlSeconds: 60 };
    } catch {
      return rejectWithValue("Failed to send OTP");
    }
  }
);

/* -------------------- VERIFY OTP -------------------- */

export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async ({ mobile, otp }, { rejectWithValue }) => {
    await new Promise((r) => setTimeout(r, 700));

    // Mock success
    if (otp === "123456") {
      return {
        user: {
          id: 1,
          name: "", // IMPORTANT: name comes from login UI, not backend yet
          mobile,
        },
        token: "fake-for-now-jwt-token",
      };
    }

    return rejectWithValue("Invalid OTP");
  }
);

/* -------------------- UPDATE PROFILE -------------------- */

export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (profileData, { rejectWithValue }) => {
    try {
      // Mock API delay
      await new Promise((r) => setTimeout(r, 500));

      // In real API:
      // const res = await api.put("/user/profile", profileData);
      // return res.data.user;

      // For now, just echo back serializable data
      const payload = {};

      if (profileData.name !== undefined) {
        payload.name = profileData.name;
      }

      if (profileData.mobile !== undefined) {
        payload.mobile = profileData.mobile;
      }

      if (profileData.address !== undefined) {
        payload.address = profileData.address;
      }

      if (profileData.avatar !== undefined) {
        payload.avatar = profileData.avatar;
      }

      return payload;
    } catch (err) {
      return rejectWithValue("Failed to update profile");
    }
  }
);
