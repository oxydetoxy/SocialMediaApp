import "./index.css";
import React, { useEffect } from "react";
import Header from "./components/header";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./components/Login/Login";
import { loadUser } from "./Actions/User.js";
import { useDispatch, useSelector } from "react-redux";
import Home from "./components/Home.jsx";
import { Toaster } from "react-hot-toast";

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  return (
    <Router>
      {/* Mount Toaster once for the whole app */}
      <Toaster position="top-right" reverseOrder={false} />

      {isAuthenticated && <Header />}

      <Routes>
        <Route path="/" element={isAuthenticated ? <Home /> : <Login />} />
      </Routes>
    </Router>
  );
}

export default App;
