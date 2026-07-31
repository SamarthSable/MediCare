import { createAsyncThunk } from '@reduxjs/toolkit';

import {
  loginUser,
  signupUser,
  logoutUser,
  restoreSession,
  deleteAccount,
  updateProfile,
} from '../../services/authService';

export const loginThunk = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      return await loginUser(email, password);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const signupThunk = createAsyncThunk(
  'auth/signup',
  async (userData, { rejectWithValue }) => {
    try {
      return await signupUser(userData);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const restoreSessionThunk = createAsyncThunk(
  'auth/restoreSession',
  async (_, { rejectWithValue }) => {
    try {
      return await restoreSession();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const logoutThunk = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await logoutUser();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const deleteAccountThunk = createAsyncThunk(
  'auth/deleteAccount',
  async (userId, { rejectWithValue }) => {
    try {
      await deleteAccount(userId);
      return true;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const updateProfileThunk = createAsyncThunk(
  'auth/updateProfile',
  async ({ userId, userData }, { rejectWithValue }) => {
    try {
      return await updateProfile(userId, userData);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
