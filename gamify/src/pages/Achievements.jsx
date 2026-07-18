import { motion } from "framer-motion";
import { Trophy, Lock } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import TierBadge from "../components/ui/TierBadge";
import { achievements } from "../data/mock";

const tierGlow = {
  bronze: "shadow-[0_0_50px_-15px_rgba(180,120,50,0.6)]",
  silver: "shadow-[0_0_50px_-15px_rgba(200,200,220,0.6)]",
  gold: "shadow-[0_0_50px_-15px_rgba(250,200,60,0.65)]",
  platinum: "shadow-[0_0_50px_-15px_rgba(140,180,255,0.7)]",
};

export default function Achievements() {
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Achievements</h1>
          <p className="text-sm text-slate-500 mt-1">{unlockedCount} of {achievements.length} unlocked</p>
        </div>
        <div className="w-full sm:w-56">
          <div className="h-2 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
              style={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {achievements.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 16, rotateY: -8 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            whileHover={a.unlocked ? { y: -6, rotateX: 4 } : {}}
            style={{ perspective: 800 }}
          >
            <GlassCard
              strong={a.unlocked}
              className={`p-5 h-full text-center relative ${a.unlocked ? tierGlow[a.tier] : "opacity-60"}`}
              hover={false}
            >
              <div
                className={`w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-gradient-to-br ${
                  a.unlocked ? "from-indigo-500 to-violet-500" : "from-void-700 to-void-600"
                }`}
              >
                {a.unlocked ? (
                  <Trophy className="w-7 h-7 text-white" aria-hidden="true" />
                ) : (
                  <Lock className="w-6 h-6 text-slate-500" aria-hidden="true" />
                )}
              </div>
              <h3 className="font-display font-semibold text-white mb-1.5">{a.title}</h3>
              <p className="text-xs text-slate-500 mb-3 leading-relaxed">{a.desc}</p>
              <TierBadge tier={a.tier} className="mb-3" />
              {!a.unlocked && a.total && (
                <div className="mt-2">
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                      style={{ width: `${(a.progress / a.total) * 100}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1.5 font-mono tabular">{a.progress}/{a.total}</p>
                </div>
              )}
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
