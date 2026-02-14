import { createSlice } from "@reduxjs/toolkit";
import { sendOtp, verifyOtp, updateProfile } from "./authThunk";

const initialState = {
  isAuthenticated: false,
  user: {
    name:"",
    mobile:"",
    address:"",
    city:"",
    pincode:""
  },
  token: null,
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
      localStorage.setItem("auth_user", JSON.stringify(action.payload));
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;

      localStorage.removeItem("auth_user");
      localStorage.removeItem("token");
    },

    restoreSession: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      // -------- SEND OTP --------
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

      // -------- VERIFY OTP --------
      .addCase(verifyOtp.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.status = "success";

        localStorage.setItem("auth_user", JSON.stringify(action.payload.user));
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload || action.error.message;
      })

      // -------- UPDATE PROFILE --------
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = {
          ...state.user,
          ...action.payload,
        };

        //  keep localStorage in sync
        localStorage.setItem("auth_user", JSON.stringify(state.user));
      });
  },
});

export const { login, logout, restoreSession } = authSlice.actions;
export default authSlice.reducer;
