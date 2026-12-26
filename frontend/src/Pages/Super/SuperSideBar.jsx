import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Plane, Hotel, LogOut } from "lucide-react";
import Cookies from "js-cookie";
import { BrandLogo, ThemeToggle } from "../../Components/ui/index.js";

function SuperSideBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove("token");
    localStorage.removeItem("token");
    navigate("/login");
  };

  const links = [
    { to: "/super/dashboard/hotel", label: "Hotel Admin", icon: Hotel },
    { to: "/super/dashboard/flight", label: "Flight Admin", icon: Plane },
  ];

  return (
    <aside className="w-64 h-screen flex flex-col justify-between bg-white dark:bg-[#0f1623] border-r border-slate-200 dark:border-slate-800 p-4">
      <div>
        <div className="px-2 pb-5 border-b border-slate-200 dark:border-slate-800">
          <BrandLogo size="sm" />
          <p className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400 mt-3">
            Super Admin
          </p>
        </div>
        <nav className="mt-4 space-y-1">
          {links.map((item) => {
            const Icon = item.icon;
            const active = location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? "bg-rose-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="space-y-2 pt-4 border-t border-slate-200 dark:border-slate-800">
        <ThemeToggle showLabel className="w-full justify-start" />
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

export default SuperSideBar;
