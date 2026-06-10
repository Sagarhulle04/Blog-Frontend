import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./slice/user.js";
import blogSlice from "./slice/blog.js";

const store = configureStore({
  reducer: {
    user: userSlice,
    blog: blogSlice,
  },
});

export default store;
