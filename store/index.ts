import { configureStore } from '@reduxjs/toolkit';
import vehiclesReducer from './vehiclesSlice';

// Configuración del store con Redux Toolkit
export const store = configureStore({
  reducer: {
    vehicles: vehiclesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
