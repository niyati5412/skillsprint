import { useState } from "react";
import { Sun, Moon, Bell, Shield, User } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import Button from "../components/ui/Button";
import { user } from "../data/mock";

function Toggle({ checked, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`w-11 h-6 rounded-full relative transition-colors ${checked ? "bg-indigo-500" : "bg-white/10"}`}
    >
      <span
        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`}
      />
    </button>
  );
}

export default function Settings() {
  const [dark, setDark] = useState(true);
  const [notifs, setNotifs] = useState(true);
  const [publicProfile, setPublicProfile] = useState(true);

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your account and preferences.</p>
      </div>

      <GlassCard className="p-5 sm:p-6" glow="indigo">
        <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
          <User className="w-4.5 h-4.5 text-indigo-400" aria-hidden="true" /> Account
        </h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="settings-name" className="block text-xs font-medium text-slate-400 mb-1.5">Full name</label>
            <input id="settings-name" defaultValue={user.name} className="w-full glass rounded-xl py-2.5 px-4 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-indigo-400" />
          </div>
          <div>
            <label htmlFor="settings-title" className="block text-xs font-medium text-slate-400 mb-1.5">Profile title</label>
            <input id="settings-title" defaultValue={user.title} className="w-full glass rounded-xl py-2.5 px-4 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-indigo-400" />
          </div>
          <Button size="sm">Save changes</Button>
        </div>
      </GlassCard>

      <GlassCard className="p-5 sm:p-6" glow="cyan">
        <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
          {dark ? <Moon className="w-4.5 h-4.5 text-cyan-400" aria-hidden="true" /> : <Sun className="w-4.5 h-4.5 text-cyan-400" aria-hidden="true" />} Appearance
        </h2>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-300">Dark theme</span>
          <Toggle checked={dark} onChange={() => setDark((v) => !v)} label="Toggle dark theme" />
        </div>
      </GlassCard>

      <GlassCard className="p-5 sm:p-6" glow="mint">
        <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
          <Bell className="w-4.5 h-4.5 text-mint-400" aria-hidden="true" /> Notifications
        </h2>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-300">Mission reminders & streak alerts</span>
          <Toggle checked={notifs} onChange={() => setNotifs((v) => !v)} label="Toggle notifications" />
        </div>
      </GlassCard>

      <GlassCard className="p-5 sm:p-6" glow="indigo">
        <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
          <Shield className="w-4.5 h-4.5 text-indigo-400" aria-hidden="true" /> Privacy
        </h2>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-300">Show my profile on public leaderboards</span>
          <Toggle checked={publicProfile} onChange={() => setPublicProfile((v) => !v)} label="Toggle public profile" />
        </div>
      </GlassCard>
    </div>
  );
}
