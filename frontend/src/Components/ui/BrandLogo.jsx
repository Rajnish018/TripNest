import React from "react";

const BrandLogo = ({ size = "md", showTagline = false, inverted = false, className = "" }) => {
  const iconSizes = {
    sm: "w-8 h-8",
    md: "w-9 h-9",
    lg: "w-11 h-11",
  };
  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div
        className={`${iconSizes[size] || iconSizes.md} rounded-xl bg-gradient-to-br from-rose-500 to-rose-700 flex items-center justify-center shadow-lg shadow-rose-500/25 shrink-0`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[70%] h-[70%]"
          aria-hidden="true"
        >
          <path
            d="M6.5 21.5L18 7.5L29.5 21.5L25.8 23L18 13.6L10.2 23L6.5 21.5Z"
            fill="white"
          />
          <path
            d="M13 24.5C13 22.0147 15.2386 20 18 20C20.7614 20 23 22.0147 23 24.5V27.5H13V24.5Z"
            fill="white"
            fillOpacity="0.92"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`${textSizes[size] || textSizes.md} font-extrabold tracking-tight font-display ${
            inverted ? "text-white" : "text-slate-900 dark:text-white"
          }`}
        >
          Trip<span className="text-rose-600 dark:text-rose-500">Nest</span>
        </span>
        {showTagline && (
          <span
            className={`text-[10px] font-medium tracking-wider uppercase mt-0.5 ${
              inverted ? "text-white/70" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Flights • Stays • Cabs
          </span>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;
