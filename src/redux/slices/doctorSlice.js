import { createSlice } from '@reduxjs/toolkit';
import {
  fetchDoctors,
  refreshDoctors,
  toggleFavoriteThunk,
} from '../thunks/doctorThunk';

const initialState = {
  doctors: [],
  loading: false,
  refreshing: false,
  error: null,
};

const doctorSlice = createSlice({
  name: 'doctors',
  initialState,
  reducers: {},

  extraReducers: builder => {
    builder

      // Pending
      .addCase(fetchDoctors.pending, state => {
        state.loading = true;
        state.error = null;
      })

      // Fulfilled
      .addCase(fetchDoctors.fulfilled, (state, action) => {
        state.loading = false;
        state.doctors = action.payload;
      })

      // Rejected
      .addCase(fetchDoctors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(toggleFavoriteThunk.fulfilled, (state, action) => {
        const index = state.doctors.findIndex(
          doctor => doctor.id === action.payload.id,
        );

        if (index !== -1) {
          state.doctors[index] = action.payload;
        }
      })
      .addCase(refreshDoctors.pending, state => {
        state.refreshing = true;
      })

      .addCase(refreshDoctors.fulfilled, (state, action) => {
        state.refreshing = false;
        state.doctors = action.payload;
      })

      .addCase(refreshDoctors.rejected, (state, action) => {
        state.refreshing = false;
        state.error = action.payload;
      });
  },
});

export const { clearDoctors } = doctorSlice.actions;

export default doctorSlice.reducer;
