import { motion } from "framer-motion";
import { Trophy, Users, Flame, Gift, Info } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import { notifications } from "../data/mock";

const iconMap = {
  achievement: { icon: Trophy, color: "text-yellow-400" },
  friend: { icon: Users, color: "text-indigo-400" },
  streak: { icon: Flame, color: "text-ember-400" },
  reward: { icon: Gift, color: "text-mint-400" },
  system: { icon: Info, color: "text-cyan-400" },
};

export default function Notifications() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Notifications</h1>
        <p className="text-sm text-slate-500 mt-1">Everything that happened while you were away.</p>
      </div>

      <GlassCard className="p-2 sm:p-3" glow="indigo">
        {notifications.map((n, i) => {
          const { icon: Icon, color } = iconMap[n.type];
          return (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center gap-4 px-3 sm:px-4 py-3.5 rounded-xl hover:bg-white/[0.03] ${i !== notifications.length - 1 ? "border-b border-white/5" : ""}`}
            >
              <div className="w-9 h-9 rounded-full glass flex items-center justify-center shrink-0">
                <Icon className={`w-4.5 h-4.5 ${color}`} aria-hidden="true" />
              </div>
              <p className="flex-1 text-sm text-slate-200">{n.text}</p>
              <span className="text-xs text-slate-500 shrink-0">{n.time}</span>
            </motion.div>
          );
        })}
      </GlassCard>
    </div>
  );
}
