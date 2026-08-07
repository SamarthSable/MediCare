import { configureStore } from '@reduxjs/toolkit';
import doctorReducer from './slices/doctorSlice';
import authReducer from './slices/authSlice';
import appointmentReducer from './slices/appointmentSlice';
import snackbarReducer from './slices/snackbarSlice';
export const store = configureStore({
  reducer: {
    doctors: doctorReducer,
    auth: authReducer,
    appointment: appointmentReducer,
    snackbar: snackbarReducer,
  },
});
