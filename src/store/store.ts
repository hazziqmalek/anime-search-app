import { configureStore } from "@reduxjs/toolkit";
import animeReducer from "../features/animeSlice";

export const store = configureStore({
  reducer: {
    anime: animeReducer,
  },
});

// types for TS
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
