import { createSlice } from "@reduxjs/toolkit"; 

const menuSlice = createSlice({
  name: "menu",
  initialState: {
    data: [],
    loading: false,
    total: 0,
    error: null,
  },
  reducers: {
    addMenus: (state, action) => {
      state.data.push(action.payload);
      state.total = state.data.length;
      state.loading = false;
    },
    removeMenus: (state, action) => {
      state.data = state.data.filter(item => item._id !== action.payload);
      state.total = state.data.length;
      state.loading = false;
    }
  }
});

export const { addMenus, removeMenus } = menuSlice.actions;
export default menuSlice.reducer;
