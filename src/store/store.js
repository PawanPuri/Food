import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./AuthSlice";
import  restrourentReducer  from './Restrourent'
import menuReducer from './MenuSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
     restrourent: restrourentReducer,
     menu:menuReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
