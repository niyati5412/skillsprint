import { motion } from "framer-motion";
import { UserPlus, Search } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import Button from "../components/ui/Button";
import { friends } from "../data/mock";

export default function Friends() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Friends</h1>
          <p className="text-sm text-slate-500 mt-1">{friends.filter((f) => f.status === "online").length} online now</p>
        </div>
        <Button icon={UserPlus}>Add friend</Button>
      </div>

      <div className="flex items-center gap-2 glass rounded-xl px-3.5 py-2.5 max-w-md">
        <Search className="w-4 h-4 text-slate-500" aria-hidden="true" />
        <input type="text" placeholder="Search friends..." aria-label="Search friends" className="bg-transparent outline-none text-sm text-slate-200 placeholder:text-slate-500 w-full" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {friends.map((f, i) => (
          <motion.div key={f.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <GlassCard className="p-5 flex items-center gap-4" glow="indigo">
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-sm font-semibold text-white">
                  {f.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full ring-2 ring-void-900 ${f.status === "online" ? "bg-mint-400" : "bg-slate-600"}`} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-white truncate">{f.name}</p>
                <p className="text-xs text-slate-500 truncate">{f.activity}</p>
                <p className="text-xs font-mono tabular text-indigo-400 mt-0.5">{f.xp.toLocaleString()} XP</p>
              </div>
              <Button size="sm" variant="secondary">Message</Button>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
