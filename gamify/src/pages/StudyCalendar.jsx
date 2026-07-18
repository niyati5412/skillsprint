import { useState } from "react";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";

const weekdays = ["S", "M", "T", "W", "T", "F", "S"];

function buildMonth() {
  const days = [];
  const firstDay = 3; // arbitrary offset for layout
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= 30; d++) {
    days.push({ date: d, studied: Math.random() > 0.3, missions: Math.floor(Math.random() * 4) });
  }
  return days;
}

export default function StudyCalendar() {
  const [days] = useState(buildMonth);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Study Calendar</h1>
        <p className="text-sm text-slate-500 mt-1">Every filled square kept your streak alive.</p>
      </div>

      <GlassCard className="p-5 sm:p-6" glow="indigo">
        <div className="flex items-center justify-between mb-6">
          <button className="p-2 rounded-lg hover:bg-white/5 text-slate-400" aria-label="Previous month">
            <ChevronLeft className="w-4.5 h-4.5" />
          </button>
          <h2 className="font-display font-semibold text-white">July 2026</h2>
          <button className="p-2 rounded-lg hover:bg-white/5 text-slate-400" aria-label="Next month">
            <ChevronRight className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2">
          {weekdays.map((w, i) => (
            <div key={i} className="text-center text-xs text-slate-500 font-medium">{w}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {days.map((d, i) =>
            d ? (
              <div
                key={i}
                className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm relative ${
                  d.studied ? "bg-gradient-to-br from-indigo-500/25 to-cyan-400/15 text-white ring-1 ring-indigo-500/30" : "glass text-slate-500"
                }`}
              >
                {d.date}
                {d.studied && d.missions > 0 && (
                  <span className="absolute bottom-1 flex gap-0.5">
                    {Array.from({ length: Math.min(d.missions, 3) }).map((_, k) => (
                      <span key={k} className="w-1 h-1 rounded-full bg-cyan-400" />
                    ))}
                  </span>
                )}
              </div>
            ) : (
              <div key={i} />
            )
          )}
        </div>
      </GlassCard>

      <GlassCard className="p-5 sm:p-6 flex items-center gap-4" glow="ember">
        <Flame className="w-8 h-8 text-ember-400" aria-hidden="true" />
        <div>
          <p className="text-sm font-medium text-white">27-day streak this month</p>
          <p className="text-xs text-slate-500">Study today to make it 28. Missed days break the chain.</p>
        </div>
      </GlassCard>
    </div>
  );
}
