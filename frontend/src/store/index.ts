import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import consumptionReducer from './slices/consumptionSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    consumption: consumptionReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
