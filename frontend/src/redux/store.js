import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { combineReducers } from "redux";
import productReducer from "./productSlice";
import authReducer from "./authslice";
import cartReducer from "./cartSlice"

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth","cart"],
};

const rootReducer = combineReducers({
  auth: authReducer,
  products: productReducer,
  cart:cartReducer
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export default store;
