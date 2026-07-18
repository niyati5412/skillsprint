import { motion } from "framer-motion";
import { Check, Lock, Sparkles } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import { skillTree } from "../data/mock";

const links = [
  ["arrays", "recursion"], ["arrays", "linkedlist"],
  ["recursion", "trees"], ["linkedlist", "trees"],
  ["trees", "heaps"], ["trees", "graphs"],
  ["heaps", "sysdesign"], ["graphs", "dp"],
];

const statusStyle = {
  mastered: { ring: "ring-mint-400/60", bg: "from-mint-500 to-emerald-400", icon: Check },
  active: { ring: "ring-indigo-400/60", bg: "from-indigo-500 to-violet-500", icon: Sparkles },
  locked: { ring: "ring-white/10", bg: "from-void-700 to-void-600", icon: Lock },
};

function node(id) {
  return skillTree.find((n) => n.id === id);
}

export default function SkillTree() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Skill Tree</h1>
        <p className="text-sm text-slate-500 mt-1">Master a node to unlock what comes next. No guesswork.</p>
      </div>

      <GlassCard className="p-4 sm:p-8 relative overflow-hidden" glow="indigo">
        <div className="relative w-full" style={{ height: 480 }}>
          <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
            {links.map(([a, b], i) => {
              const na = node(a);
              const nb = node(b);
              const bothReady = na.status !== "locked" && nb.status !== "locked";
              return (
                <line
                  key={i}
                  x1={`${na.x}%`}
                  y1={`${na.y}%`}
                  x2={`${nb.x}%`}
                  y2={`${nb.y}%`}
                  stroke={bothReady ? "#6366F1" : "rgba(255,255,255,0.08)"}
                  strokeWidth={bothReady ? 2 : 1.5}
                  strokeDasharray={bothReady ? "0" : "4 4"}
                />
              );
            })}
          </svg>

          {skillTree.map((n, i) => {
            const s = statusStyle[n.status];
            const Icon = s.icon;
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="absolute flex flex-col items-center gap-2 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${s.bg} flex items-center justify-center ring-4 ${s.ring} cursor-pointer relative`}
                  tabIndex={0}
                  role="button"
                  aria-label={`${n.title} — ${n.status}`}
                >
                  {n.status === "active" && (
                    <span className="absolute inset-0 rounded-2xl animate-pulse-ring bg-indigo-400/40" aria-hidden="true" />
                  )}
                  <Icon className="w-6 h-6 text-white relative" aria-hidden="true" />
                </motion.div>
                <span className="text-[11px] font-medium text-slate-300 text-center max-w-[5.5rem] leading-tight">
                  {n.title}
                </span>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>

      <div className="flex flex-wrap gap-4 text-xs text-slate-400">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-mint-400" /> Mastered</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-indigo-400" /> Active</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-white/20" /> Locked</span>
      </div>
    </div>
  );
}
