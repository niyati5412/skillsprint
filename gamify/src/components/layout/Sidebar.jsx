import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import {
  LayoutDashboard,
  Target,
  Trophy,
  Award,
  GitBranch,
  Map,
  BookOpen,
  Bot,
  BarChart3,
  Calendar,
  Flame,
  Swords,
  Store,
  Users,
  Settings,
  LogOut,
  X,
  Rocket,
} from "lucide-react";

const nav = [
  { section: "Overview", items: [
    { to: "/app", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/app/missions", label: "Daily Missions", icon: Target },
    { to: "/app/leaderboard", label: "Leaderboard", icon: Trophy },
    { to: "/app/achievements", label: "Achievements", icon: Award },
  ]},
  { section: "Learn", items: [
    { to: "/app/skill-tree", label: "Skill Tree", icon: GitBranch },
    { to: "/app/journey", label: "Learning Journey", icon: Map },
    { to: "/app/courses", label: "Course Explorer", icon: BookOpen },
    { to: "/app/mentor", label: "AI Mentor", icon: Bot },
  ]},
  { section: "Track", items: [
    { to: "/app/analytics", label: "Study Analytics", icon: BarChart3 },
    { to: "/app/calendar", label: "Study Calendar", icon: Calendar },
    { to: "/app/streak", label: "Study Streak", icon: Flame },
  ]},
  { section: "Compete", items: [
    { to: "/app/challenges", label: "Challenges", icon: Swords },
    { to: "/app/rewards", label: "Rewards Store", icon: Store },
    { to: "/app/friends", label: "Friends", icon: Users },
  ]},
];

export default function Sidebar({ open, onClose }) {
  // No backend auth yet — this just routes back to the login screen.
  // Wire real session teardown (clear token/cookies, etc.) here later.
  const handleLogout = () => {
    onClose?.();
    window.location.href = "/";
  };

  const content = (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-6 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-glow">
            <Rocket className="w-4.5 h-4.5 text-white" size={18} />
          </div>
          <span className="font-display font-semibold text-lg tracking-tight text-white">Ascend</span>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden p-1.5 rounded-lg hover:bg-white/5 text-slate-400"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-6" aria-label="Main navigation">
        {nav.map((group) => (
          <div key={group.section}>
            <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              {group.section}
            </p>
            <div className="space-y-0.5">
              {group.items.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    clsx(
                      "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors relative group",
                      isActive
                        ? "text-white bg-white/[0.07]"
                        : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="active-nav-pill"
                          className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-gradient-to-b from-indigo-400 to-cyan-400"
                          transition={{ type: "spring", stiffness: 500, damping: 35 }}
                        />
                      )}
                      <Icon className="w-4.5 h-4.5 shrink-0" size={18} aria-hidden="true" />
                      <span className="truncate">{label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 pt-2 space-y-0.5 border-t border-white/5">
        <NavLink
          to="/app/settings"
          onClick={onClose}
          className={({ isActive }) =>
            clsx(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
              isActive ? "text-white bg-white/[0.07]" : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]"
            )
          }
        >
          <Settings className="w-4.5 h-4.5" size={18} aria-hidden="true" />
          Settings
        </NavLink>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 transition-colors hover:bg-ember-500/10 hover:text-ember-400"
        >
          <LogOut className="w-4.5 h-4.5" size={18} aria-hidden="true" />
          Log out
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 h-screen sticky top-0 glass border-r border-white/5">
        {content}
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 left-0 w-72 max-w-[85vw] glass-strong z-50 lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}