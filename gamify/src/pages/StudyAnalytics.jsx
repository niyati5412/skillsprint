import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, LineChart, Line,
} from "recharts";
import GlassCard from "../components/ui/GlassCard";
import AnimatedCounter from "../components/ui/AnimatedCounter";
import { weeklyXP, skillRadar } from "../data/mock";

const studyHours = [
  { day: "Mon", hours: 1.5 }, { day: "Tue", hours: 2.2 }, { day: "Wed", hours: 1.1 },
  { day: "Thu", hours: 2.8 }, { day: "Fri", hours: 1.6 }, { day: "Sat", hours: 3.4 }, { day: "Sun", hours: 3.0 },
];

const monthlyTrend = [
  { week: "W1", xp: 1400 }, { week: "W2", xp: 1850 }, { week: "W3", xp: 1600 },
  { week: "W4", xp: 2380 }, { week: "W5", xp: 2100 }, { week: "W6", xp: 2650 },
];

const tooltipStyle = { background: "#12121F", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 };

export default function StudyAnalytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Study Analytics</h1>
        <p className="text-sm text-slate-500 mt-1">The numbers behind your progress.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total study hours", value: 156, suffix: "h" },
          { label: "Problems solved", value: 428 },
          { label: "Avg. session", value: 42, suffix: "m" },
          { label: "Consistency score", value: 87, suffix: "%" },
        ].map((s) => (
          <GlassCard key={s.label} className="p-4 sm:p-5" glow="indigo">
            <AnimatedCounter value={s.value} suffix={s.suffix} className="font-mono tabular text-xl sm:text-2xl font-semibold text-white block" />
            <p className="text-xs text-slate-500 mt-1">{s.label}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard className="p-5 sm:p-6" glow="cyan">
          <h2 className="font-display font-semibold text-white mb-4">Study hours this week</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={studyHours} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="day" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="hours" fill="#22D3EE" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-5 sm:p-6" glow="indigo">
          <h2 className="font-display font-semibold text-white mb-4">Skill radar</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={skillRadar}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="skill" stroke="#94A3B8" fontSize={11} />
                <Radar dataKey="value" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.35} />
                <Tooltip contentStyle={tooltipStyle} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-5 sm:p-6 lg:col-span-2" glow="mint">
          <h2 className="font-display font-semibold text-white mb-4">XP trend, last 6 weeks</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrend} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="week" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="xp" stroke="#34D399" strokeWidth={2.5} dot={{ fill: "#34D399", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
