import { createSlice } from "@reduxjs/toolkit";
import { sendOtp, verifyOtp } from "./authThunk";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  status: "idle",
  error: null,
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
    restoreSession: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    updateProfile(state, action) {
      state.user = { ...(state.user || {}), ...(action.payload || {}) };
    },
  },
  extraReducers: (builder) => {
    builder
      // Sending OTP
      .addCase(sendOtp.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(sendOtp.fulfilled, (state) => {
        state.status = "success";
      })
      .addCase(sendOtp.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload;
      })
      // Verifying OTP
      .addCase(verifyOtp.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.status = "success";

        localStorage.setItem("token", action.payload.token);
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload || action.error.message;
      });
  },
});

export const {login,logout,restoreSession, updateProfile} = authSlice.actions;
export default authSlice.reducer;
