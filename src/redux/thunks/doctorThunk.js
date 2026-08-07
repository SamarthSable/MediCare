import { createAsyncThunk } from '@reduxjs/toolkit';
import { getDoctors, toggleFavorite } from '../../services/docService';

export const fetchDoctors = createAsyncThunk(
  'doctors/fetchDoctors',
  async (_, { rejectWithValue }) => {
    try {
      return await getDoctors();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const toggleFavoriteThunk = createAsyncThunk(
  'doctors/toggleFavorite',
  async (doctor, { rejectWithValue }) => {
    try {
      return await toggleFavorite(doctor);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
export const refreshDoctors = createAsyncThunk(
  'doctor/refreshDoctors',
  async (_, { rejectWithValue }) => {
    try {
      return await getDoctors();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
