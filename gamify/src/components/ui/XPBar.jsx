import { motion } from "framer-motion";

export default function XPBar({ xp, xpToNext, level, compact = false }) {
  const pct = Math.min(100, (xp / xpToNext) * 100);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-[11px] font-mono font-semibold text-white">
            {level}
          </span>
          {!compact && <span className="text-xs text-slate-400">Level {level}</span>}
        </div>
        <span className="text-xs font-mono tabular text-slate-400">
          {xp.toLocaleString()} / {xpToNext.toLocaleString()} XP
        </span>
      </div>
      <div
        className="h-2.5 rounded-full bg-white/5 overflow-hidden relative"
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Level ${level} progress`}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent w-1/3 animate-shimmer" />
        </motion.div>
      </div>
    </div>
  );
}
