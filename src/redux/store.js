import { configureStore } from '@reduxjs/toolkit';
import progressReducer from './progressSlice.js';

export const store = configureStore({
  reducer: {
    progress: progressReducer,
  },
});
