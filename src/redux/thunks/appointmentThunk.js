import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  createAppointment,
  getAppointments,
  cancelAppointment,
  deleteAppointment,
} from '../../services/appointmentService';

// Create Appointment
export const createAppointmentThunk = createAsyncThunk(
  'appointment/createAppointment',
  async ({ userId, appointment }, { rejectWithValue }) => {
    try {
      const response = await createAppointment(userId, appointment);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// Get Appointments
export const getAppointmentsThunk = createAsyncThunk(
  'appointment/getAppointments',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await getAppointments(userId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// Cancel Appointment
export const cancelAppointmentThunk = createAsyncThunk(
  'appointment/cancelAppointment',
  async ({ userId, appointmentId }, { rejectWithValue }) => {
    try {
      const response = await cancelAppointment(userId, appointmentId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// Delete Appointment (Optional)
export const deleteAppointmentThunk = createAsyncThunk(
  'appointment/deleteAppointment',
  async ({ userId, appointmentId }, { rejectWithValue }) => {
    try {
      const response = await deleteAppointment(userId, appointmentId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
