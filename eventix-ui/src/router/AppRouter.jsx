import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import EventDetail from "../pages/EventDetail/EventDetail";
import Profile from "../pages/Profile/Profile";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/event/:id" element={<EventDetail />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}