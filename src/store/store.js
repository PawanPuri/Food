import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./AuthSlice";
import  restrourentReducer  from './Restrourent'

const store = configureStore({
  reducer: {
    auth: authReducer,
     restrourent: restrourentReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
