import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext.jsx";

const ThemeToggle = ({ className = "", showLabel = false }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 cursor-pointer ${
        showLabel ? "px-3.5 py-2 text-sm font-medium" : "w-10 h-10"
      } ${className}`}
    >
      {isDark ? (
        <Sun className="w-[18px] h-[18px] text-amber-400 transition-transform duration-300 rotate-0" />
      ) : (
        <Moon className="w-[18px] h-[18px] text-slate-700 transition-transform duration-300 rotate-0" />
      )}
      {showLabel && <span>{isDark ? "Light Mode" : "Dark Mode"}</span>}
    </button>
  );
};

export default ThemeToggle;
