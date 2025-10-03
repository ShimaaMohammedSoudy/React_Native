import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./components/favoritesSlice";

const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
  },
});

export default store;
