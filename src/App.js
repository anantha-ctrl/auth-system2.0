import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Signup from "./components/Signup";
import Signin from "./components/Signin";
import Home from "./components/Home";
import Settings from "./components/Settings";


const App = () => {
  const isLoggedIn = localStorage.getItem("loggedIn");

  return (
    <Routes>
      <Route path="/" element={isLoggedIn ? <Home /> : <Navigate to="/signin" />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/Home" element={isLoggedIn ? <Home /> : <Navigate to="/signin" />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
};

export default App;
