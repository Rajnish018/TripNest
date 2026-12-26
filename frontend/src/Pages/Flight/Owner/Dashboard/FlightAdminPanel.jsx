import React from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { Plane, Users } from "lucide-react";
import Cookies from "js-cookie";
import { DashboardShell } from "../../../../Components/ui/index.js";

const FlightAdminPanel = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove("token");
    localStorage.removeItem("token");
    navigate("/login/airline");
  };

  const menuItems = [
    { name: "Flights", path: "/airline-owner/dashboard/flights", icon: Plane },
    { name: "Bookings", path: "/airline-owner/dashboard/booked", icon: Users },
  ];

  return (
    <DashboardShell
      portalTitle="Airline Owner"
      portalBadge="Aviation Portal"
      menuItems={menuItems}
      onLogout={handleLogout}
    >
      <Outlet />
    </DashboardShell>
  );
};

export default FlightAdminPanel;
