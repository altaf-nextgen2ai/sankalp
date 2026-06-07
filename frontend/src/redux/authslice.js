import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  stepMessage: "",     
  kycStatus: null,     
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
      state.error = null;
      state.stepMessage = action.payload?.stepMessage || "";
      state.kycStatus = action.payload?.kycStatus || null;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.loading = false;
      state.stepMessage = "";
      state.kycStatus = null;
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      if (action.payload.stepMessage !== undefined) {
        state.stepMessage = action.payload.stepMessage;
      }
      if (action.payload.kycStatus !== undefined) {
        state.kycStatus = action.payload.kycStatus;
      }
    },
    initializeAuth: (state, action) => {
      state.user = action.payload.user;
      state.isAuthenticated = action.payload.isAuthenticated;
      state.loading = false;
      state.stepMessage = action.payload.user?.stepMessage || "";
      state.kycStatus = action.payload.user?.kycStatus || null;
    },
  },
});

export const { setUser, setLoading, setError, logout, updateUser, initializeAuth } =
  authSlice.actions;

export default authSlice.reducer;
