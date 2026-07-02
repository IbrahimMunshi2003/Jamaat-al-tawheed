import { Navigate, Route, Routes } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import Gallery from "../pages/Gallery/Gallery";
import Activities from "../pages/Activities/Activities";
import Videos from "../pages/Videos/Videos";
import Announcements from "../pages/Announcements/Announcements";
import Messages from "../pages/Messages/Messages";
import Settings from "../pages/Settings/Settings";

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<Navigate to="/" replace />} />

      {/* Admin */}
      <Route path="/admin/dashboard" element={<Dashboard />} />
      <Route path="/admin/gallery" element={<Gallery />} />
      <Route path="/admin/videos" element={<Videos />} />
      <Route path="/admin/activities" element={<Activities />} />
      <Route path="/admin/announcements" element={<Announcements />} />
      <Route path="/admin/messages" element={<Messages />} />
      <Route path="/admin/settings" element={<Settings />} />
    </Routes>
  );
}

export default AppRoutes;