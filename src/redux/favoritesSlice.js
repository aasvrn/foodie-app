import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favoriterecipes: [], // Updated to handle favorite articles
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const recipe = action.payload;
      const id = recipe.idFood || recipe.id || recipe.title; // fallback id for custom recipes
      const exists = state.favoriterecipes.some((r) => (r.idFood || r.id || r.title) === id);
      if (exists) {
        state.favoriterecipes = state.favoriterecipes.filter((r) => (r.idFood || r.id || r.title) !== id);
      } else {
        state.favoriterecipes.push(recipe);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
