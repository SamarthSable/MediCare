import { createSlice } from '@reduxjs/toolkit';
import {
  createAppointmentThunk,
  getAppointmentsThunk,
  cancelAppointmentThunk,
} from '../thunks/appointmentThunk';

const initialState = {
  // UI state
  isScheduling: false,

  // API state
  appointments: [],
  loading: false,
  error: null,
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

  extraReducers: builder => {
    builder
      // Create Appointment
      .addCase(createAppointmentThunk.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createAppointmentThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments.push(action.payload);
      })
      .addCase(createAppointmentThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Get Appointments
      .addCase(getAppointmentsThunk.pending, state => {
        state.loading = true;
      })
      .addCase(getAppointmentsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = action.payload;
      })
      .addCase(getAppointmentsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Cancel Appointment
      .addCase(cancelAppointmentThunk.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.appointments.findIndex(
          item => item.id === action.payload.id,
        );

        if (index !== -1) {
          state.appointments[index] = action.payload;
        }
      });
  },
});

export const { startScheduling, stopScheduling } = appointmentSlice.actions;

export default appointmentSlice.reducer;
