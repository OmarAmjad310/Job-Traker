// src/store/store.js
import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // uses localStorage
import jobReducer from './jobSlice';

// Persist config
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['jobs'], // only persist jobs slice
};

const persistedReducer = persistReducer(persistConfig, jobReducer);

export const store = configureStore({
  reducer: {
    jobs: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // needed for redux-persist
    }),
});

export const persistor = persistStore(store);