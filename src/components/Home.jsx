import React, { useEffect } from "react";
import User from "./user";
import Post from "./Post";
import { useDispatch, useSelector } from "react-redux";
import { getAllUser, getFollowingPosts } from "../Actions/User";
import Loader from "./Loader";
import { Typography } from "@mui/material";

const Home = () => {
  const dispatch = useDispatch();
  const { loading, posts, error } = useSelector(
    (state) => state.postOfFollowing
  );
  const { users, loading: userLoading } = useSelector((state) => state.users);

  console.log("Redux state:", { loading, posts, error });

  useEffect(() => {
    dispatch(getFollowingPosts());
    dispatch(getAllUser());
  }, [dispatch]);

  return (
    <div className="grid grid-cols-[80%_20%] h-screen">
      <div className="bg-blue-300">
        {loading === true || userLoading === true ? (
          <Loader />
        ) : posts && posts.length > 0 ? (
          posts.map((post, index) => (
            <Post
              key={index}
              postImage="https://assets.raribleuserdata.com/prod/v1/image/c_thumb,g_center,h_96,w_96,f_png,q_auto/aHR0cHM6Ly9tZXRhZGF0YS5yZWFsbXN0dWRpb3MuZ2cvdW5yZXZlYWxlZC5qcGc="
              ownerName="ishsnt"
              isDelete={true}
              isAccount={true}
              postId={post._id}
              caption={post.caption}
              likes={post.likes}
              comments={post.comments}
            />
          ))
        ) : (
          <p>No posts found.</p>
        )}
      </div>

      <div className="bg-green-300 ">
        {users && users.length > 0 ? (
          users.map((user, index) => (
            <User
              key={index}
              userId={user._id}
              name={user.name}
              avatar={user.avatar?.url || ""}
            />
          ))
        ) : (
          <Typography> no user found</Typography>
        )}
      </div>
    </div>
  );
};

export default Home;
