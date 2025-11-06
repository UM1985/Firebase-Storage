import { configureStore } from "@reduxjs/toolkit";
import firestoreReducer from "./firestoreSlice";

const store = configureStore({
  reducer: {
    tasks: firestoreReducer,
  },
});

export default store;
