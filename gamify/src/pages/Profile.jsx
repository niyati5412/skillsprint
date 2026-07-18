import { motion } from "framer-motion";
import { Flame, Trophy, Zap, MapPin, Calendar } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import XPBar from "../components/ui/XPBar";
import TierBadge from "../components/ui/TierBadge";
import { user, achievements } from "../data/mock";

export default function Profile() {
  const unlocked = achievements.filter((a) => a.unlocked);

  return (
    <div className="space-y-6">
      <GlassCard className="p-6 sm:p-8" glow="indigo">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-2xl font-semibold text-white shrink-0 ring-4 ring-indigo-500/20"
          >
            {user.avatarSeed}
          </motion.div>
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-1.5">
              <h1 className="font-display text-2xl font-semibold text-white">{user.name}</h1>
              <TierBadge tier="gold">Rank #{user.rank}</TierBadge>
            </div>
            <p className="text-sm text-slate-500 mb-4">{user.handle} · {user.title}</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-500 mb-5">
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" aria-hidden="true" /> Chitkara University</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" aria-hidden="true" /> Joined Aug 2025</span>
            </div>
            <XPBar xp={user.xp} xpToNext={user.xpToNext} level={user.level} />
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Streak", value: `${user.streak}d`, icon: Flame, color: "text-ember-400" },
          { label: "Achievements", value: unlocked.length, icon: Trophy, color: "text-yellow-400" },
          { label: "Total XP", value: (user.xp + 12400).toLocaleString(), icon: Zap, color: "text-indigo-400" },
        ].map((s) => (
          <GlassCard key={s.label} className="p-5 text-center" glow="indigo">
            <s.icon className={`w-5 h-5 mx-auto mb-2 ${s.color}`} aria-hidden="true" />
            <p className="font-mono text-xl font-semibold text-white tabular">{s.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="p-5 sm:p-6" glow="mint">
        <h2 className="font-display font-semibold text-white mb-4">Badges earned</h2>
        <div className="flex flex-wrap gap-3">
          {unlocked.map((a) => (
            <div key={a.id} className="flex items-center gap-2 glass rounded-full pl-1.5 pr-3.5 py-1.5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
                <Trophy className="w-3.5 h-3.5 text-white" aria-hidden="true" />
              </div>
              <span className="text-xs font-medium text-slate-200">{a.title}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
