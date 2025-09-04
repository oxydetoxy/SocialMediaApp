import { configureStore } from "@reduxjs/toolkit";
import userReducer, { allUsers, postFollowingReducer } from "./Reducers/User";
import likeReducer from "./Reducers/Post";

const store = configureStore({
  reducer: {
    user: userReducer,
    postOfFollowing: postFollowingReducer,
    users: allUsers,
    like:likeReducer
  },
});

export default store;
