import { createReducer } from "@reduxjs/toolkit";
const initialState = {};

const likeReducer = createReducer(initialState, (builder) => [
  builder
    .addCase("likeRequest", (state) => {
      state.loading = true;
    })
    .addCase("likeSuccess", (state, action) => {
      state.loading = true;
      state.message = action.payload;
    })
    .addCase("likeFailed", (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase("clearError", (state) => {
      state.error = null;
    })
    .addCase("clearMessage"),
  (state) => {
    state.message = null;
  },
]);


export default likeReducer;
