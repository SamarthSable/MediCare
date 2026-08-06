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
  async (appointment, { rejectWithValue }) => {
    try {
      return await createAppointment(appointment);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// Get Appointments
export const getAppointmentsThunk = createAsyncThunk(
  'appointment/getAppointments',
  async (_, { rejectWithValue }) => {
    try {
      return await getAppointments();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// Cancel Appointment
export const cancelAppointmentThunk = createAsyncThunk(
  'appointment/cancelAppointment',
  async ({ appointmentId, appointment }, { rejectWithValue }) => {
    try {
      return await cancelAppointment(appointmentId, appointment);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// Delete Appointment
export const deleteAppointmentThunk = createAsyncThunk(
  'appointment/deleteAppointment',
  async (appointmentId, { rejectWithValue }) => {
    try {
      return await deleteAppointment(appointmentId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
