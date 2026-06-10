import { createSlice } from "@reduxjs/toolkit";

const blogSlice = createSlice({
  name: "blog",
  initialState: null,
  reducers: {
    addBlogs: (state, action) => {
      return action.payload;
    },
  },
});

export default blogSlice.reducer;

export const { addBlogs } = blogSlice.actions;
