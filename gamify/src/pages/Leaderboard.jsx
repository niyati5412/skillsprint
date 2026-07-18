import { useState } from "react";
import { motion } from "framer-motion";
import { Flame, Crown, Medal } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import { leaderboard } from "../data/mock";

const tabs = ["This Week", "This Month", "All Time"];

const podiumStyle = {
  1: { height: "h-40", ring: "ring-yellow-400/50", grad: "from-yellow-400 to-amber-300", icon: Crown },
  2: { height: "h-32", ring: "ring-slate-300/50", grad: "from-slate-300 to-slate-100", icon: Medal },
  3: { height: "h-24", ring: "ring-amber-600/50", grad: "from-amber-600 to-amber-400", icon: Medal },
};

export default function Leaderboard() {
  const [tab, setTab] = useState(0);
  const podium = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Leaderboard</h1>
          <p className="text-sm text-slate-500 mt-1">Your batch, ranked by XP earned.</p>
        </div>
        <div className="flex glass rounded-xl p-1" role="tablist" aria-label="Leaderboard timeframe">
          {tabs.map((t, i) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === i}
              onClick={() => setTab(i)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                tab === i ? "bg-white/10 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Podium */}
      <GlassCard className="p-6 sm:p-10" glow="indigo">
        <div className="flex items-end justify-center gap-4 sm:gap-8">
          {[2, 1, 3].map((rank) => {
            const p = podium.find((x) => x.rank === rank);
            const style = podiumStyle[rank];
            const Icon = style.icon;
            return (
              <motion.div
                key={rank}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: rank * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="relative mb-3">
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-semibold ring-4 ${style.ring}`}>
                    {p.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <Icon className={`w-5 h-5 absolute -top-2 -right-1.5 text-yellow-400`} aria-hidden="true" />
                </div>
                <p className="text-sm font-medium text-white text-center max-w-[6.5rem] truncate">{p.name}</p>
                <p className="font-mono text-xs tabular text-slate-400 mb-2">{p.xp.toLocaleString()} XP</p>
                <div className={`w-16 sm:w-24 ${style.height} rounded-t-xl bg-gradient-to-b ${style.grad} opacity-80 flex items-start justify-center pt-2`}>
                  <span className="font-mono font-bold text-void-950 text-lg">{rank}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>

      {/* Full ranking */}
      <GlassCard className="p-3 sm:p-5" glow="cyan">
        <div className="space-y-1">
          {rest.map((p, i) => (
            <motion.div
              key={p.rank}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className={`flex items-center gap-3 sm:gap-4 px-3 sm:px-4 py-3 rounded-xl ${
                p.you ? "bg-indigo-500/10 ring-1 ring-indigo-500/30" : "hover:bg-white/[0.03]"
              }`}
            >
              <span className="font-mono text-sm text-slate-500 w-6 shrink-0">{p.rank}</span>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-xs font-semibold text-white shrink-0">
                {p.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="min-w-0 flex-1">
                <p className={`text-sm truncate ${p.you ? "text-white font-semibold" : "text-slate-200 font-medium"}`}>
                  {p.name} {p.you && <span className="text-indigo-400">(you)</span>}
                </p>
              </div>
              <span className="hidden sm:flex items-center gap-1 text-xs font-mono tabular text-ember-400">
                <Flame className="w-3.5 h-3.5" aria-hidden="true" /> {p.streak}
              </span>
              <span className="font-mono text-sm tabular text-slate-300 w-20 text-right shrink-0">
                {p.xp.toLocaleString()}
              </span>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
