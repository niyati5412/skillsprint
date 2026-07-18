import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, Zap, Coins, Skull, Sparkles } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import Button from "../components/ui/Button";
import { missions as initialMissions } from "../data/mock";

const difficultyColor = {
  Easy: "text-mint-400 bg-mint-500/10",
  Medium: "text-cyan-400 bg-cyan-500/10",
  Hard: "text-ember-400 bg-ember-500/10",
};

export default function Missions() {
  const [missions, setMissions] = useState(initialMissions);
  const [toast, setToast] = useState(null);

  function completeMission(id) {
    setMissions((prev) =>
      prev.map((m) => (m.id === id ? { ...m, progress: m.total, completed: true } : m))
    );
    const m = missions.find((x) => x.id === id);
    if (m) {
      setToast(`+${m.xp} XP · +${m.coins} coins`);
      setTimeout(() => setToast(null), 2600);
    }
  }

  const cleared = missions.filter((m) => m.completed).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Daily Missions</h1>
          <p className="text-sm text-slate-500 mt-1">Clear these before midnight to keep your streak alive.</p>
        </div>
        <GlassCard className="px-4 py-2.5 flex items-center gap-2.5" hover={false}>
          <Sparkles className="w-4 h-4 text-indigo-400" aria-hidden="true" />
          <span className="text-sm font-medium text-white">{cleared}/{missions.length} cleared today</span>
        </GlassCard>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {missions.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
          >
            <GlassCard
              className={`p-5 relative overflow-hidden ${m.boss ? "ring-1 ring-ember-500/30" : ""}`}
              glow={m.boss ? "ember" : "indigo"}
            >
              {m.boss && (
                <div className="absolute -top-8 -right-8 w-28 h-28 bg-ember-500/20 rounded-full blur-3xl" aria-hidden="true" />
              )}
              <div className="relative">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {m.boss ? (
                      <Skull className="w-4.5 h-4.5 text-ember-400" aria-hidden="true" />
                    ) : m.completed ? (
                      <CheckCircle2 className="w-4.5 h-4.5 text-mint-400" aria-hidden="true" />
                    ) : (
                      <Circle className="w-4.5 h-4.5 text-slate-600" aria-hidden="true" />
                    )}
                    <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${difficultyColor[m.difficulty]}`}>
                      {m.difficulty}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500">{m.category}</span>
                </div>

                <h3 className={`font-display font-semibold mb-3 ${m.completed ? "text-slate-500 line-through" : "text-white"}`}>
                  {m.title}
                </h3>

                <div className="mb-4">
                  <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                    <span>Progress</span>
                    <span className="font-mono tabular">{m.progress}/{m.total}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(m.progress / m.total) * 100}%` }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className={`h-full rounded-full ${m.boss ? "bg-gradient-to-r from-ember-500 to-orange-400" : "bg-gradient-to-r from-indigo-500 to-cyan-400"}`}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs font-mono tabular">
                    <span className="flex items-center gap-1 text-indigo-400">
                      <Zap className="w-3.5 h-3.5" aria-hidden="true" /> {m.xp}
                    </span>
                    <span className="flex items-center gap-1 text-yellow-400">
                      <Coins className="w-3.5 h-3.5" aria-hidden="true" /> {m.coins}
                    </span>
                  </div>
                  {!m.completed && (
                    <Button size="sm" variant={m.boss ? "primary" : "secondary"} onClick={() => completeMission(m.id)}>
                      {m.progress > 0 ? "Continue" : "Start"}
                    </Button>
                  )}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
            role="status"
          >
            <GlassCard strong className="px-6 py-3.5 flex items-center gap-2.5" glow="mint" hover={false}>
              <Sparkles className="w-4.5 h-4.5 text-mint-400" aria-hidden="true" />
              <span className="text-sm font-semibold text-white">Mission complete! {toast}</span>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
