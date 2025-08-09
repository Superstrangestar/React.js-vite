import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  signed: false,
  info: {},
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signIn: (state, action) => {
      state.signed = true;
      state.info = action.payload;
    },
    signOut: (state) => {
      state.signed = false;
      state.info = {};
    },
  },
});

export const authActions = authSlice.actions;
export const authReducer = authSlice.reducer;
