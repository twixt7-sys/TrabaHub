import { LogOut, Megaphone, Search, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { SiteFooter } from "./SiteFooter";

/** Pill nav item: glass when inactive, solid frosted chip when active. */
const navCls = ({ isActive }: { isActive: boolean }) =>
  `rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 ${
    isActive
      ? "bg-white/95 text-brand-800 shadow-sm ring-1 ring-slate-900/[0.06]"
      : "text-slate-600 hover:bg-white/55 hover:text-ink-900"
  }`;

export function AppLayout() {
  const { profile, logout } = useAuth();
  return (
    <div className="relative flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/65 shadow-sm shadow-slate-900/[0.03] backdrop-blur-xl">
        {/*
          Three-column grid so the nav stays visually centered (flex + justify-between
          pulls the nav toward the right-hand block and reads off).
        */}
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 px-4 py-3">
          <Link to="/home" className="group flex min-w-0 items-center gap-2.5 justify-self-start">
            <motion.div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 font-display text-sm font-bold text-white shadow-soft ring-1 ring-white/25"
              whileHover={{ rotate: -4 }}
            >
              TH
            </motion.div>
            <span className="font-display text-lg font-semibold tracking-tight text-ink-900 transition-colors group-hover:text-brand-800">
              TrabaHub
            </span>
          </Link>
          <nav className="hidden items-center justify-self-center gap-1 rounded-2xl border border-white/60 bg-white/45 p-1 shadow-inner shadow-slate-900/[0.04] backdrop-blur-md sm:flex">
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
          <div className="flex items-center justify-end gap-2 justify-self-end">
            <span className="hidden max-w-[12rem] truncate text-right text-sm text-slate-500 md:inline">
              {profile?.full_name}
            </span>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/70 px-3 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-sm transition-colors hover:border-red-200/90 hover:bg-red-50/60 hover:text-red-700"
            >
              <LogOut className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto border-t border-slate-200/50 bg-white/40 px-4 pb-3 pt-2 backdrop-blur-md sm:hidden">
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
      <main className="relative flex-1">
        <Outlet />
      </main>
      <SiteFooter showAppLinks />
    </div>
  );
}
