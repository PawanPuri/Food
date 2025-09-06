import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { restrourent_API } from "../apis/restrourent_api";

export const fetchRestaurants = createAsyncThunk(
  "restrourent/fetchRestaurants",
  async (_, { rejectWithValue }) => {
    try {
      const response = await restrourent_API.getRestrourentData();
      return response; 
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const restrourentSlice = createSlice({
  name: "restrourent",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchRestaurants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRestaurants.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action?.payload?.data; // store restaurants in state
      })
      .addCase(fetchRestaurants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default restrourentSlice.reducer;
