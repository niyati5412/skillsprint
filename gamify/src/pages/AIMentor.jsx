import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Send, Sparkles, User } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";

const suggestions = [
  "Explain CNN pooling with an analogy",
  "Give me 3 easy Array problems",
  "What should I study next?",
  "Review my System Design notes",
];

const seedMessages = [
  { from: "bot", text: "Hey Niyati! I'm your AI Mentor. Ask me anything about DSA, System Design, or your CNN project — I'll break it down step by step." },
];

export default function AIMentor() {
  const [messages, setMessages] = useState(seedMessages);
  const [input, setInput] = useState("");

  function send(text) {
    const value = text ?? input;
    if (!value.trim()) return;
    setMessages((m) => [
      ...m,
      { from: "user", text: value },
      { from: "bot", text: "Great question — let's break it down one concept at a time, starting with the plain-English version before we touch code." },
    ]);
    setInput("");
  }

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-8rem)]">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">AI Mentor</h1>
        <p className="text-sm text-slate-500 mt-1">Your always-on study partner.</p>
      </div>

      <GlassCard className="flex-1 flex flex-col p-4 sm:p-6 min-h-0" glow="indigo">
        <div className="flex-1 overflow-y-auto space-y-4 pr-1" role="log" aria-live="polite">
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${m.from === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  m.from === "bot" ? "bg-gradient-to-br from-indigo-500 to-cyan-400" : "bg-white/10"
                }`}
              >
                {m.from === "bot" ? <Bot className="w-4 h-4 text-white" aria-hidden="true" /> : <User className="w-4 h-4 text-slate-300" aria-hidden="true" />}
              </div>
              <div className={`glass rounded-2xl px-4 py-2.5 max-w-md text-sm text-slate-200 ${m.from === "user" ? "bg-indigo-500/10" : ""}`}>
                {m.text}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="pt-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="text-xs glass rounded-full px-3 py-1.5 text-slate-300 hover:text-white hover:bg-white/10 flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3 text-indigo-400" aria-hidden="true" /> {s}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); send(); }}
            className="flex items-center gap-2 glass rounded-xl px-3 py-2"
          >
            <label htmlFor="mentor-input" className="sr-only">Message AI Mentor</label>
            <input
              id="mentor-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your AI Mentor anything..."
              className="flex-1 bg-transparent outline-none text-sm text-slate-200 placeholder:text-slate-500"
            />
            <button type="submit" className="p-2 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 text-white" aria-label="Send message">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </GlassCard>
    </div>
  );
}
