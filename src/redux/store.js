import { configureStore } from '@reduxjs/toolkit';
import doctorReducer from './slices/doctorSlice';
import authReducer from './slices/authSlice';
import appointmentReducer from './slices/appointmentSlice';
export const store = configureStore({
  reducer: {
    doctors: doctorReducer,
    auth: authReducer,
    appointment: appointmentReducer,
  },
});
