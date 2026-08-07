import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  showSnackbarService,
  hideSnackbarService,
} from '../services/snackbarService';

export const showSnackbarThunk = createAsyncThunk(
  'snackbar/showSnackbar',
  async (snackbar, { rejectWithValue }) => {
    try {
      return showSnackbarService(snackbar);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const hideSnackbarThunk = createAsyncThunk(
  'snackbar/hideSnackbar',
  async (_, { rejectWithValue }) => {
    try {
      return hideSnackbarService();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
