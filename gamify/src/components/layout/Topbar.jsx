import { Menu, Search, Flame, Coins, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { user, notifications } from "../../data/mock";

export default function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 glass border-b border-white/5 px-4 lg:px-8 h-16 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-white/5 text-slate-300"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="hidden sm:flex items-center gap-2 glass rounded-xl px-3.5 py-2 max-w-xs w-full text-slate-400">
          <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search courses, missions..."
            aria-label="Search"
            className="bg-transparent outline-none text-sm placeholder:text-slate-500 w-full text-slate-200"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="hidden sm:flex items-center gap-1.5 glass rounded-full px-3 py-1.5 text-ember-400 font-mono text-sm font-semibold">
          <Flame className="w-4 h-4" aria-hidden="true" />
          {user.streak}
        </div>
        <div className="hidden sm:flex items-center gap-1.5 glass rounded-full px-3 py-1.5 text-yellow-400 font-mono text-sm font-semibold">
          <Coins className="w-4 h-4" aria-hidden="true" />
          {user.coins.toLocaleString()}
        </div>
        <Link
          to="/app/notifications"
          className="relative p-2 rounded-full hover:bg-white/5 text-slate-300"
          aria-label={`Notifications (${notifications.length} unread)`}
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-ember-400 ring-2 ring-void-900" />
        </Link>
        <Link to="/app/profile" className="flex items-center gap-2 pl-1" aria-label="View profile">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-xs font-semibold text-white ring-2 ring-white/10">
            {user.avatarSeed}
          </div>
        </Link>
      </div>
    </header>
  );
}
