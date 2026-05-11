import { LogOut, Megaphone, Search, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navCls = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? "bg-white text-brand-800 shadow-sm border border-slate-100" : "text-slate-600 hover:text-ink-900"
  }`;

export function AppLayout() {
  const { profile, logout } = useAuth();
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/home" className="flex items-center gap-2 group">
            <motion.div
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white font-display font-bold text-sm shadow-soft"
              whileHover={{ rotate: -4 }}
            >
              TH
            </motion.div>
            <span className="font-display text-lg font-semibold text-ink-900 tracking-tight group-hover:text-brand-800 transition-colors">
              TrabaHub
            </span>
          </Link>
          <nav className="hidden sm:flex items-center gap-1 rounded-xl bg-slate-100/80 p-1">
            <NavLink to="/home" className={navCls}>
              Home
            </NavLink>
            <NavLink to="/jobs" className={navCls}>
              <span className="inline-flex items-center gap-1.5">
                <Search className="h-4 w-4 opacity-70" aria-hidden />
                Jobs
              </span>
            </NavLink>
            <NavLink to="/announcements" className={navCls}>
              <span className="inline-flex items-center gap-1.5">
                <Megaphone className="h-4 w-4 opacity-70" aria-hidden />
                News
              </span>
            </NavLink>
            <NavLink to="/profile" className={navCls}>
              <span className="inline-flex items-center gap-1.5">
                <UserRound className="h-4 w-4 opacity-70" aria-hidden />
                Profile
              </span>
            </NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden md:inline text-sm text-slate-500 max-w-[10rem] truncate">
              {profile?.full_name}
            </span>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:border-red-200 hover:text-red-700 hover:bg-red-50/50 transition-colors"
            >
              <LogOut className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
        <div className="sm:hidden flex gap-1 overflow-x-auto px-4 pb-3 border-t border-slate-100 bg-slate-50/80">
          <NavLink to="/home" className={navCls}>
            Home
          </NavLink>
          <NavLink to="/jobs" className={navCls}>
            Jobs
          </NavLink>
          <NavLink to="/announcements" className={navCls}>
            News
          </NavLink>
          <NavLink to="/profile" className={navCls}>
            Profile
          </NavLink>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        TrabaHub — information bridge for job seekers and PESO programs. Apply directly with employers.
      </footer>
    </div>
  );
}
