import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Snowflake, Gift, Sparkles, FastForward, BadgeCheck, Coins } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import Button from "../components/ui/Button";
import { rewards, user } from "../data/mock";

const icons = { zap: Zap, snowflake: Snowflake, gift: Gift, sparkles: Sparkles, "fast-forward": FastForward, "badge-check": BadgeCheck };

export default function RewardsStore() {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  function spin() {
    if (spinning) return;
    setSpinning(true);
    setRotation((r) => r + 1440 + Math.floor(Math.random() * 360));
    setTimeout(() => setSpinning(false), 2400);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Rewards Store</h1>
          <p className="text-sm text-slate-500 mt-1">Spend coins earned from missions and streaks.</p>
        </div>
        <GlassCard className="px-4 py-2.5 flex items-center gap-2" hover={false}>
          <Coins className="w-4.5 h-4.5 text-yellow-400" aria-hidden="true" />
          <span className="font-mono tabular text-white font-semibold">{user.coins.toLocaleString()}</span>
        </GlassCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard className="p-6 flex flex-col items-center text-center" glow="indigo">
          <h2 className="font-display font-semibold text-white mb-4">Spin Wheel</h2>
          <div className="relative w-44 h-44 mb-5">
            <motion.div
              animate={{ rotate: rotation }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full rounded-full"
              style={{
                background: "conic-gradient(#6366F1 0deg 60deg, #22D3EE 60deg 120deg, #34D399 120deg 180deg, #F97316 180deg 240deg, #8B5CF6 240deg 300deg, #EAB308 300deg 360deg)",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-void-900 ring-4 ring-void-950 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
            </div>
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-t-[14px] border-l-transparent border-r-transparent border-t-white" />
          </div>
          <Button onClick={spin} disabled={spinning}>{spinning ? "Spinning..." : "Spin for 100 coins"}</Button>
        </GlassCard>

        <GlassCard className="p-6 flex flex-col items-center text-center justify-center" glow="ember">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-ember-500 to-orange-400 flex items-center justify-center mb-4"
          >
            <Gift className="w-9 h-9 text-white" aria-hidden="true" />
          </motion.div>
          <h2 className="font-display font-semibold text-white mb-1.5">Mystery Box</h2>
          <p className="text-xs text-slate-500 mb-5 max-w-xs">Could be coins, an XP boost, or a rare profile aura.</p>
          <Button variant="secondary">Open for 250 coins</Button>
        </GlassCard>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {rewards.map((r, i) => {
          const Icon = icons[r.icon] ?? Gift;
          return (
            <motion.div key={r.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <GlassCard className="p-5" glow="indigo">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <h3 className="font-display font-semibold text-white mb-1.5">{r.title}</h3>
                <p className="text-xs text-slate-500 mb-4 leading-relaxed">{r.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1 font-mono text-sm tabular text-yellow-400">
                    <Coins className="w-4 h-4" aria-hidden="true" /> {r.cost}
                  </span>
                  <Button size="sm" variant="secondary">Redeem</Button>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
