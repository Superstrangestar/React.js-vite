import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notification: {
    message: '',
    variant: ''
  }
};

const globalSlice = createSlice({
  name: 'global',
  initialState,
  reducers: {
    setNotification: (state, action) => {
        state.notification = action.payload
    },
  },
});

export const globalActions = globalSlice.actions;
export const globalReducer = globalSlice.reducer;
