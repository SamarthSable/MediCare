import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isScheduling: false,
};

const appointmentSlice = createSlice({
  name: 'appointment',
  initialState,
  reducers: {
    startScheduling: state => {
      state.isScheduling = true;
    },

    stopScheduling: state => {
      state.isScheduling = false;
    },
  },
});

export const { startScheduling, stopScheduling } = appointmentSlice.actions;

export default appointmentSlice.reducer;
