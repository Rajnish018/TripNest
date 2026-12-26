import React from "react";

export const PageHeader = ({ title, subtitle, badge, action, className = "" }) => (
  <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8 ${className}`}>
    <div>
      {badge && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 mb-2.5">
          {badge}
        </span>
      )}
      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-1 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
    {action && <div className="shrink-0 flex items-center gap-2.5">{action}</div>}
  </div>
);

export const StatCard = ({ icon: Icon, label, value, trend, color = "rose" }) => {
  const palette = {
    rose: "bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400",
    emerald: "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    sky: "bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400",
    amber: "bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400",
    violet: "bg-violet-50 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400",
  };

  return (
    <div className="tn-card p-5 flex items-start gap-4">
      {Icon && (
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${palette[color] || palette.rose}`}>
          <Icon className="w-5 h-5" />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {label}
        </p>
        <p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {value}
        </p>
        {trend && (
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{trend}</p>
        )}
      </div>
    </div>
  );
};

export const StatusBadge = ({ status = "" }) => {
  const s = String(status).toLowerCase();
  let style =
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700";

  if (["confirmed", "approved", "accepted", "completed", "verified", "available", "active", "on time"].includes(s)) {
    style =
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400 border-emerald-200/70 dark:border-emerald-500/30";
  } else if (["pending", "requested", "waiting", "upcoming"].includes(s)) {
    style =
      "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400 border-amber-200/70 dark:border-amber-500/30";
  } else if (["cancelled", "canceled", "rejected", "declined", "unavailable", "inactive"].includes(s)) {
    style =
      "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400 border-rose-200/70 dark:border-rose-500/30";
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${style}`}>
      {status || "Unknown"}
    </span>
  );
};

export const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="tn-card p-10 sm:p-14 text-center flex flex-col items-center">
    {Icon && (
      <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 flex items-center justify-center mb-4">
        <Icon className="w-7 h-7" />
      </div>
    )}
    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
    {description && (
      <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 max-w-md">{description}</p>
    )}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export const LoadingState = ({ label = "Loading..." }) => (
  <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
    <div className="w-9 h-9 rounded-full border-[3px] border-slate-200 dark:border-slate-700 border-t-rose-600 animate-spin" />
    <p className="text-sm font-medium">{label}</p>
  </div>
);
