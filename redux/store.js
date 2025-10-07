import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slice/userData";

export const makeStore = () => {
  return configureStore({
    reducer: {
      userData: userReducer,
    },
  })
}
