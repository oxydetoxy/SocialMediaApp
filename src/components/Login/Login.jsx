import React, { useState } from "react";
import { Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginUser } from "../../Actions/User";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();

  const loginHandler = (e) => {
    e.preventDefault();
    dispatch(loginUser(email, password));
  };

  return (
    <div
      className="flex w-full justify-center gap-2"
      style={{
        background:
          "linear-gradient(90deg, rgba(177,199,12,1) 0%, rgba(87,199,133,1) 46%, rgba(237,221,83,1) 100%)",
        minHeight: "100vh",
        alignItems: "center",
      }}
    >
      <form
        onSubmit={loginHandler}
        className="flex items-center flex-col w-[675px] h-[675px] border-2 border-black gap-5 rounded-xl"
      >
        <Typography variant="h3">Social Media App</Typography>

        <input
          className="border-2 rounded-3xl border-red-700 w-[70%] h-[6%] p-4"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="border-2 rounded-3xl border-red-700 w-[70%] h-[6%] p-4"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="w-[70%]">
          <div className="w-full flex flex-col items-end gap-5">
            <Link to="/forgot/password">
              <Typography>Forgot Password?</Typography>
            </Link>
          </div>

          <div className="flex flex-col items-center mt-4">
            <Button type="submit" variant="contained" color="primary">
              Login
            </Button>
            <Link to="/register">
              <Typography className="mt-2">New User?</Typography>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
