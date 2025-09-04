import { createReducer } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
};

const userReducer = createReducer(initialState, (builder) => {
  builder
    .addCase("LoginRequest", (state) => {
      state.loading = true;
    })
    .addCase("LoginSuccess", (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    })
    .addCase("LoginFailure", (state) => {
      state.loading = false;
      state.isAuthenticated = false;
    })

    .addCase("registerRequest", (state) => {
      state.loading = true;
    })
    .addCase("registerSuccess", (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    })
    .addCase("registerFailure", (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    .addCase("loadUserRequest", (state) => {
      state.loading = true;
    })
    .addCase("loadUserSuccess", (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    })
    .addCase("loadUserFailure", (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    });
});
export const postFollowingReducer = createReducer(initialState, (builder) => {
  builder
    .addCase("postOfFollowingRequest", (state) => {
      state.loading = true;
    })
    .addCase("postFollowingSuccess", (state, action) => {
      state.loading = false;
      state.posts = action.payload;
    })
    .addCase("postFollowingFailure", (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase("clearErrors", (state) => {
      state.error = null;
    });
});
export const allUsers = createReducer(initialState, (builder) => {
  builder
    .addCase("allUserRequest", (state) => {
      state.loading = true;
    })
    .addCase("allUserSuccess", (state, action) => {
      state.loading = false;
      state.users = action.payload;
    })
    .addCase("allUserFailure", (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase("clearErrors", (state) => {
      state.error = null;
    });
});

export default userReducer;
