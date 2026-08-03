import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchDoctors = createAsyncThunk(
  'doctors/fetchDoctors',
  async (_, thunkAPI) => {
    try {
      const response = await fetch(
        'https://6a6193a2da10c59c18099bc0.mockapi.io/api/medicare/doctors',
      );

      if (!response.ok) {
        throw new Error('Failed to fetch doctors');
      }

      const data = await response.json();

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
export const toggleFavoriteThunk = createAsyncThunk(
  'doctors/toggleFavorite',
  async (doctor, thunkAPI) => {
    try {
      const response = await fetch(
        `https://6a6193a2da10c59c18099bc0.mockapi.io/api/medicare/doctors/${doctor.id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            isFav: !doctor.isFav,
          }),
        },
      );

      if (!response.ok) {
        throw new Error('Failed to update favorite');
      }

      return await response.json();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
