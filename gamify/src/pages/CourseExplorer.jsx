import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Zap, Search } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import Button from "../components/ui/Button";
import { courses } from "../data/mock";

const tags = ["All", "DSA", "System Design", "AI/ML", "Web Dev", "Aptitude"];

export default function CourseExplorer() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? courses : courses.filter((c) => c.tags.includes(active));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Course Explorer</h1>
        <p className="text-sm text-slate-500 mt-1">Structured courses that plug straight into your XP.</p>
      </div>

      <div className="flex items-center gap-2 glass rounded-xl px-3.5 py-2.5 max-w-md">
        <Search className="w-4 h-4 text-slate-500" aria-hidden="true" />
        <input
          type="text"
          placeholder="Search courses..."
          aria-label="Search courses"
          className="bg-transparent outline-none text-sm text-slate-200 placeholder:text-slate-500 w-full"
        />
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by topic">
        {tags.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={active === t}
            onClick={() => setActive(t)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              active === t ? "bg-indigo-500 text-white" : "glass text-slate-400 hover:text-slate-200"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.05 }}>
            <GlassCard className="p-5 h-full flex flex-col" glow="indigo">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400">
                  {c.level}
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {c.hours}h
                </span>
              </div>
              <h3 className="font-display font-semibold text-white mb-1.5 leading-snug">{c.title}</h3>
              <p className="text-xs text-slate-500 mb-4">by {c.author}</p>

              {c.progress > 0 && (
                <div className="mb-4">
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" style={{ width: `${c.progress}%` }} />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1.5 font-mono tabular">{c.progress}% complete</p>
                </div>
              )}

              <div className="mt-auto flex items-center justify-between pt-2">
                <span className="flex items-center gap-1 text-xs font-mono tabular text-indigo-400">
                  <Zap className="w-3.5 h-3.5" aria-hidden="true" /> {c.xp} XP
                </span>
                <Button size="sm" variant="secondary">{c.progress > 0 ? "Resume" : "Start"}</Button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
