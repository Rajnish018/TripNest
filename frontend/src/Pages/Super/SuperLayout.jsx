import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Plane, Hotel } from "lucide-react";
import Cookies from "js-cookie";
import { DashboardShell } from "../../Components/ui/index.js";

function SuperLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove("token");
    localStorage.removeItem("token");
    navigate("/login");
  };

  const menuItems = [
    { name: "Hotel Partners", path: "/super/dashboard/hotel", icon: Hotel },
    { name: "Airline Partners", path: "/super/dashboard/flight", icon: Plane },
  ];

  return (
    <DashboardShell
      portalTitle="Super Admin"
      portalBadge="Platform Control"
      menuItems={menuItems}
      onLogout={handleLogout}
    >
      <Outlet />
    </DashboardShell>
  );
}

export default SuperLayout;
