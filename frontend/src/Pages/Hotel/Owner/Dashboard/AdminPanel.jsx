import React from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { Hotel, Bed, BadgeCheck, CalendarDays } from "lucide-react";
import Cookies from "js-cookie";
import { DashboardShell } from "../../../../Components/ui/index.js";

const AdminPanel = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove("token");
    localStorage.removeItem("token");
    navigate("/login/hotel");
  };

  const menuItems = [
    { name: "Hotels", path: "/hotelowner/dashboard/hotel", icon: Hotel },
    { name: "Rooms", path: "/hotelowner/dashboard/room", icon: Bed },
    { name: "Bookings", path: "/hotelowner/dashboard/bookings", icon: CalendarDays },
    { name: "Reviews", path: "/hotelowner/dashboard/ratings", icon: BadgeCheck },
  ];

  return (
    <DashboardShell
      portalTitle="Hotel Owner"
      portalBadge="Hospitality Portal"
      menuItems={menuItems}
      onLogout={handleLogout}
    >
      <Outlet />
    </DashboardShell>
  );
};

export default AdminPanel;
