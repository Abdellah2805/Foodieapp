import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import restaurantsData from '../../data/restaurants.json';

export const fetchRestaurants = createAsyncThunk(
  'restaurants/fetchRestaurants',
  async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return restaurantsData;
  }
);

const restaurantsSlice = createSlice({
  name: 'restaurants',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchRestaurants.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchRestaurants.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchRestaurants.rejected, (state, action) => {
        state.status = 'failed';
        state.error = "Impossible de charger les données.";
      });
      
  },
});

export default restaurantsSlice.reducer;