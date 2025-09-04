import axios from "axios";

export const loginUser = (email, password) => async (dispatch) => {
  try {
    dispatch({
      type: "LoginRequest",
    });

    console.log(email, password);

    const { data } = await axios.post(
      "http://localhost:3000/api/v1/login",
      { email, password },
      {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      }
    );

    dispatch({
      type: "LoginSuccess",
      payload: data.user,
    });
  } catch (error) {
    dispatch({
      type: "LoginFailure",
      payload: error,
    });
  }
};

export const loadUser = () => async (dispatch) => {
  try {
    dispatch({
      type: "loadUserRequest",
    });
    const { data } = await axios.get("http://localhost:3000/api/v1/me", {
      withCredentials: true,
    });
    dispatch({
      type: "loadUserSuccess",
      payload: data.user,
    });
  } catch (error) {
    dispatch({
      type: "loadUserFailed",
      payload: error,
    });
  }
};
export const getFollowingPosts = () => async (dispatch) => {
  try {
    dispatch({
      type: "postOfFollowingRequest",
    });
    console.log("Fetching posts...");
    const { data } = await axios.get("http://localhost:3000/api/v1/posts", {
      withCredentials: true,
    });
    console.log("Posts data received:", data);
    dispatch({
      type: "postFollowingSuccess",
      payload: data.posts,
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    dispatch({
      type: "postFollowingFailure",
      payload: error,
    });
  }
};
export const getAllUser = () => async (dispatch) => {
  try {
    dispatch({
      type: "allUserRequest",
    });

    const { data } = await axios.get("http://localhost:3000/api/v1/users", {
      withCredentials: true,
    });
    console.log("Users data received:", data);
    dispatch({
      type: "allUserSuccess",
      payload: data.users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    dispatch({
      type: "allUserFailure",
      payload: error.response?.data?.message || "Failed to fetch users",
    });
  }
};
