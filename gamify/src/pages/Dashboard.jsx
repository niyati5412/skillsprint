import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  Flame,
  Trophy,
  Target,
  CheckCircle2,
  Circle,
  ArrowRight,
  Swords,
  BookOpen,
  Bot,
  GitBranch,
} from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import Button from "../components/ui/Button";
import XPBar from "../components/ui/XPBar";
import AnimatedCounter from "../components/ui/AnimatedCounter";
import TierBadge from "../components/ui/TierBadge";
import { user, missions, weeklyXP, leaderboard, achievements, streakHeatmap, courses } from "../data/mock";

const quickActions = [
  { label: "Resume course", icon: BookOpen, to: "/app/courses", color: "from-indigo-500 to-violet-500" },
  { label: "Ask AI Mentor", icon: Bot, to: "/app/mentor", color: "from-cyan-500 to-indigo-500" },
  { label: "Skill Tree", icon: GitBranch, to: "/app/skill-tree", color: "from-violet-500 to-fuchsia-500" },
  { label: "Challenge a friend", icon: Swords, to: "/app/challenges", color: "from-ember-400 to-orange-500" },
];

function fmtDate(i) {
  const d = new Date();
  d.setDate(d.getDate() - (streakHeatmap.length - 1 - i));
  return d.toDateString();
}

export default function Dashboard() {
  const todayMissions = missions.slice(0, 3);
  const topFive = leaderboard.slice(0, 5);
  const recentAchievements = achievements.filter((a) => a.unlocked).slice(-3).reverse();
  const inProgressCourse = courses.find((c) => c.progress > 0 && c.progress < 100);

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-5"
      >
        <div>
          <p className="text-sm text-slate-400">Welcome back,</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            {user.name.split(" ")[0]} 👋
          </h1>
          <p className="text-sm text-slate-500 mt-1">{user.title} · Rank #{user.rank} this week</p>
        </div>
        <div className="flex items-center gap-3">
          <GlassCard className="px-4 py-2.5 flex items-center gap-2" hover={false}>
            <Flame className="w-4.5 h-4.5 text-ember-400" aria-hidden="true" />
            <span className="font-mono tabular text-white font-semibold">{user.streak} day streak</span>
          </GlassCard>
          <Link to="/app/missions">
            <Button icon={Target}>Today's missions</Button>
          </Link>
        </div>
      </motion.div>

      {/* Top stat row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total XP", value: user.xp + 12400, icon: Trophy, color: "text-indigo-400" },
          { label: "Coins", value: user.coins, icon: Circle, color: "text-yellow-400" },
          { label: "Missions cleared", value: 342, icon: CheckCircle2, color: "text-mint-400" },
          { label: "Global rank", value: user.rank, icon: Flame, color: "text-cyan-400", prefix: "#" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
          >
            <GlassCard className="p-4 sm:p-5" glow="indigo">
              <div className="flex items-center justify-between mb-3">
                <s.icon className={`w-4.5 h-4.5 ${s.color}`} aria-hidden="true" />
              </div>
              <AnimatedCounter
                value={s.value}
                prefix={s.prefix}
                className="font-mono tabular text-xl sm:text-2xl font-semibold text-white block"
              />
              <p className="text-xs text-slate-500 mt-1">{s.label}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left / main column */}
        <div className="lg:col-span-2 space-y-6">
          {/* XP progress */}
          <GlassCard className="p-5 sm:p-6" glow="indigo">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-white">Level progress</h2>
              <span className="text-xs text-slate-500">620 XP to level {user.level + 1}</span>
            </div>
            <XPBar xp={user.xp} xpToNext={user.xpToNext} level={user.level} />
          </GlassCard>

          {/* Weekly XP chart */}
          <GlassCard className="p-5 sm:p-6" glow="cyan">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-white">This week's XP</h2>
              <Link to="/app/analytics" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                Full analytics <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="h-52" role="img" aria-label="Bar chart of XP earned each day this week">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyXP} margin={{ left: -20, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="xpFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#818CF8" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="#818CF8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="day" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "#12121F",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                    labelStyle={{ color: "#fff" }}
                  />
                  <Area type="monotone" dataKey="xp" stroke="#818CF8" strokeWidth={2.5} fill="url(#xpFill)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Today's missions */}
          <GlassCard className="p-5 sm:p-6" glow="mint">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-white">Today's missions</h2>
              <Link to="/app/missions" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {todayMissions.map((m) => (
                <div key={m.id} className="flex items-center gap-3.5 glass rounded-xl p-3.5">
                  {m.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-mint-400 shrink-0" aria-hidden="true" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-600 shrink-0" aria-hidden="true" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${m.completed ? "text-slate-500 line-through" : "text-slate-100"}`}>
                      {m.title}
                    </p>
                    <p className="text-xs text-slate-500">{m.progress}/{m.total} · {m.category}</p>
                  </div>
                  <span className="font-mono text-xs tabular text-indigo-400 shrink-0">+{m.xp} XP</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Continue learning */}
          {inProgressCourse && (
            <GlassCard className="p-5 sm:p-6" glow="indigo">
              <h2 className="font-display font-semibold text-white mb-4">Continue learning</h2>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{inProgressCourse.title}</p>
                  <div className="h-1.5 rounded-full bg-white/5 mt-2 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                      style={{ width: `${inProgressCourse.progress}%` }}
                    />
                  </div>
                </div>
                <Link to="/app/courses">
                  <Button size="sm" variant="secondary">Resume</Button>
                </Link>
              </div>
            </GlassCard>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Leaderboard preview */}
          <GlassCard className="p-5 sm:p-6" glow="cyan">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-white">Leaderboard</h2>
              <Link to="/app/leaderboard" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                Full board <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-1">
              {topFive.map((p) => (
                <div
                  key={p.rank}
                  className={`flex items-center gap-3 px-2.5 py-2 rounded-lg ${p.you ? "bg-indigo-500/10 ring-1 ring-indigo-500/30" : ""}`}
                >
                  <span className="font-mono text-xs text-slate-500 w-4">{p.rank}</span>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-[10px] font-semibold text-white shrink-0">
                    {p.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <span className={`flex-1 text-sm truncate ${p.you ? "text-white font-medium" : "text-slate-300"}`}>
                    {p.name} {p.you && "(you)"}
                  </span>
                  <span className="font-mono text-xs tabular text-slate-400">{p.xp.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Recent achievements */}
          <GlassCard className="p-5 sm:p-6" glow="ember">
            <h2 className="font-display font-semibold text-white mb-4">Recent achievements</h2>
            <div className="space-y-3">
              {recentAchievements.map((a) => (
                <div key={a.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center shrink-0">
                    <Trophy className="w-4.5 h-4.5 text-yellow-400" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white truncate">{a.title}</p>
                    <p className="text-xs text-slate-500 truncate">{a.desc}</p>
                  </div>
                  <TierBadge tier={a.tier} />
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Upcoming challenge */}
          <GlassCard className="p-5 sm:p-6 relative overflow-hidden" glow="ember">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-ember-500/20 rounded-full blur-3xl" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <Swords className="w-4.5 h-4.5 text-ember-400" aria-hidden="true" />
                <h2 className="font-display font-semibold text-white">Boss Challenge</h2>
              </div>
              <p className="text-sm text-slate-400 mb-4">Dijkstra's Algorithm — timed, +300 XP, unlocks the Graphs badge.</p>
              <Link to="/app/challenges">
                <Button size="sm" className="w-full">Accept challenge</Button>
              </Link>
            </div>
          </GlassCard>

          {/* Streak heatmap mini */}
          <GlassCard className="p-5 sm:p-6" glow="mint">
            <h2 className="font-display font-semibold text-white mb-4">Consistency</h2>
            <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }} role="img" aria-label="Study activity heatmap, last 17 weeks">
              {streakHeatmap.slice(-70).map((d, i) => (
                <div
                  key={i}
                  title={fmtDate(streakHeatmap.length - 70 + i)}
                  className={`w-full aspect-square rounded-[3px] ${
                    d.intensity === 0
                      ? "bg-white/5"
                      : d.intensity === 1
                      ? "bg-mint-500/25"
                      : d.intensity === 2
                      ? "bg-mint-500/50"
                      : d.intensity === 3
                      ? "bg-mint-500/75"
                      : "bg-mint-400"
                  }`}
                />
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Quick actions */}
      <GlassCard className="p-5 sm:p-6" glow="indigo">
        <h2 className="font-display font-semibold text-white mb-4">Quick actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map((a) => (
            <Link key={a.label} to={a.to}>
              <motion.div
                whileHover={{ y: -3 }}
                className="glass rounded-xl p-4 flex flex-col items-center text-center gap-2.5 h-full"
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${a.color} flex items-center justify-center`}>
                  <a.icon className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <span className="text-xs font-medium text-slate-200">{a.label}</span>
              </motion.div>
            </Link>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
