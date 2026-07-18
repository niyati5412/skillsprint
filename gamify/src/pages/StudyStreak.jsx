import { motion } from "framer-motion";
import { Flame, Snowflake, ShieldCheck } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import Button from "../components/ui/Button";
import { streakHeatmap, user } from "../data/mock";

const weeks = Math.ceil(streakHeatmap.length / 7);

export default function StudyStreak() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Study Streak</h1>
        <p className="text-sm text-slate-500 mt-1">Consistency compounds. Don't break the chain.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <GlassCard className="p-6 text-center" glow="ember">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-ember-500 to-orange-400 flex items-center justify-center mb-3"
          >
            <Flame className="w-8 h-8 text-white" aria-hidden="true" />
          </motion.div>
          <p className="font-mono text-3xl font-semibold text-white tabular">{user.streak}</p>
          <p className="text-xs text-slate-500 mt-1">Current streak</p>
        </GlassCard>
        <GlassCard className="p-6 text-center" glow="indigo">
          <p className="font-mono text-3xl font-semibold text-white tabular">61</p>
          <p className="text-xs text-slate-500 mt-1">Longest streak</p>
        </GlassCard>
        <GlassCard className="p-6 text-center" glow="mint">
          <p className="font-mono text-3xl font-semibold text-white tabular">2</p>
          <p className="text-xs text-slate-500 mt-1">Streak freezes available</p>
        </GlassCard>
      </div>

      <GlassCard className="p-5 sm:p-6 overflow-x-auto" glow="ember">
        <h2 className="font-display font-semibold text-white mb-4">Last 17 weeks</h2>
        <div className="flex gap-1 min-w-[600px]">
          {Array.from({ length: weeks }).map((_, w) => (
            <div key={w} className="flex flex-col gap-1">
              {Array.from({ length: 7 }).map((_, d) => {
                const idx = w * 7 + d;
                const cell = streakHeatmap[idx];
                if (!cell) return <div key={d} className="w-3.5 h-3.5" />;
                return (
                  <div
                    key={d}
                    className={`w-3.5 h-3.5 rounded-[3px] ${
                      cell.intensity === 0
                        ? "bg-white/5"
                        : cell.intensity === 1
                        ? "bg-ember-500/25"
                        : cell.intensity === 2
                        ? "bg-ember-500/50"
                        : cell.intensity === 3
                        ? "bg-ember-500/75"
                        : "bg-ember-400"
                    }`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4" glow="cyan">
        <div className="flex items-center gap-3">
          <Snowflake className="w-6 h-6 text-cyan-400" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-white">Use a Streak Freeze</p>
            <p className="text-xs text-slate-500">Protects today's streak if you can't study.</p>
          </div>
        </div>
        <Button variant="secondary" icon={ShieldCheck}>Apply freeze</Button>
      </GlassCard>
    </div>
  );
}
