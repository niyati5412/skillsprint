import { motion } from "framer-motion";
import { CheckCircle2, Circle, Rocket } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";

const journey = [
  { title: "Foundations of Java", done: true, date: "Aug 2025" },
  { title: "Arrays, Strings & Recursion", done: true, date: "Sep 2025" },
  { title: "Linked Lists & Trees", done: true, date: "Oct 2025" },
  { title: "Graphs & Dynamic Programming", done: false, current: true, date: "In progress" },
  { title: "System Design Fundamentals", done: false, date: "Upcoming" },
  { title: "Mock Interviews & Placement Sprint", done: false, date: "Upcoming" },
];

export default function LearningJourney() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">Learning Journey</h1>
        <p className="text-sm text-slate-500 mt-1">Your path from first line of code to placement-ready.</p>
      </div>

      <GlassCard className="p-6 sm:p-10" glow="indigo">
        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[13px] sm:left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-indigo-500 via-violet-500 to-white/10" />
          <div className="space-y-8">
            {journey.map((j, i) => (
              <motion.div
                key={j.title}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative flex items-start gap-4"
              >
                <div
                  className={`absolute -left-8 sm:-left-10 w-7 h-7 rounded-full flex items-center justify-center ring-4 ring-void-950 ${
                    j.done
                      ? "bg-mint-500"
                      : j.current
                      ? "bg-gradient-to-br from-indigo-500 to-violet-500 animate-pulse-ring"
                      : "bg-void-700"
                  }`}
                >
                  {j.done ? (
                    <CheckCircle2 className="w-4 h-4 text-white" aria-hidden="true" />
                  ) : j.current ? (
                    <Rocket className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className={`font-medium ${j.done ? "text-slate-300" : j.current ? "text-white" : "text-slate-500"}`}>
                    {j.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{j.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
