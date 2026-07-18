import { motion } from "framer-motion";
import { Swords, Skull, Clock, Users } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import Button from "../components/ui/Button";
import { friends } from "../data/mock";

const bosses = [
  { title: "Dijkstra's Algorithm", xp: 300, difficulty: "Hard", time: "20 min" },
  { title: "Dynamic Programming Gauntlet", xp: 450, difficulty: "Extreme", time: "35 min" },
  { title: "System Design: Rate Limiter", xp: 380, difficulty: "Hard", time: "25 min" },
];

export default function Challenges() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Challenges</h1>
        <p className="text-sm text-slate-500 mt-1">Duel a friend or take on a Boss Challenge.</p>
      </div>

      <div>
        <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
          <Skull className="w-5 h-5 text-ember-400" aria-hidden="true" /> Boss Challenges
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {bosses.map((b, i) => (
            <motion.div key={b.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <GlassCard className="p-5 relative overflow-hidden" glow="ember">
                <div className="absolute -top-8 -right-8 w-28 h-28 bg-ember-500/20 rounded-full blur-3xl" aria-hidden="true" />
                <div className="relative">
                  <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-ember-500/10 text-ember-400">
                    {b.difficulty}
                  </span>
                  <h3 className="font-display font-semibold text-white mt-3 mb-3">{b.title}</h3>
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" aria-hidden="true" /> {b.time}</span>
                    <span className="font-mono text-indigo-400">+{b.xp} XP</span>
                  </div>
                  <Button size="sm" className="w-full">Start challenge</Button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
          <Swords className="w-5 h-5 text-indigo-400" aria-hidden="true" /> Challenge a Friend
        </h2>
        <GlassCard className="p-3 sm:p-5" glow="indigo">
          {friends.map((f, i) => (
            <div key={f.id} className={`flex items-center gap-4 px-3 py-3.5 ${i !== friends.length - 1 ? "border-b border-white/5" : ""}`}>
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-xs font-semibold text-white">
                  {f.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-void-900 ${f.status === "online" ? "bg-mint-400" : "bg-slate-600"}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{f.name}</p>
                <p className="text-xs text-slate-500 truncate">{f.activity}</p>
              </div>
              <Button size="sm" variant="secondary" icon={Users}>Duel</Button>
            </div>
          ))}
        </GlassCard>
      </div>
    </div>
  );
}
