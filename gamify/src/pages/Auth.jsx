import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Rocket, Mail, Lock, User, ArrowRight, Code2, Globe } from "lucide-react";
import Button from "../components/ui/Button";
import GlassCard from "../components/ui/GlassCard";

export default function Auth({ mode = "login" }) {
  const isSignup = mode === "signup";
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => navigate("/app"), 500);
  }

  return (
    <div className="min-h-screen bg-void-950 flex items-center justify-center px-5 py-12 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-aurora" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 noise" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative"
      >
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
            <Rocket className="w-4.5 h-4.5 text-white" size={18} />
          </div>
          <span className="font-display font-semibold text-xl tracking-tight text-white">Ascend</span>
        </Link>

        <GlassCard strong className="p-8" glow="indigo">
          <h1 className="font-display text-2xl font-semibold text-white text-center mb-1.5">
            {isSignup ? "Start your streak" : "Welcome back"}
          </h1>
          <p className="text-sm text-slate-400 text-center mb-7">
            {isSignup ? "Today's mission is one form away." : "Your leaderboard rank missed you."}
          </p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <button className="flex items-center justify-center gap-2 glass rounded-xl py-2.5 text-sm text-slate-200 hover:bg-white/10 transition-colors">
              <Globe className="w-4 h-4" aria-hidden="true" /> Google
            </button>
            <button className="flex items-center justify-center gap-2 glass rounded-xl py-2.5 text-sm text-slate-200 hover:bg-white/10 transition-colors">
              <Code2 className="w-4 h-4" aria-hidden="true" /> GitHub
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6" aria-hidden="true">
            <div className="h-px bg-white/10 flex-1" />
            <span className="text-xs text-slate-500">or continue with email</span>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignup && (
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-slate-400 mb-1.5">
                  Full name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Niyati Sood"
                    className="w-full glass rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  />
                </div>
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-slate-400 mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@university.edu"
                  className="w-full glass rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-xs font-medium text-slate-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                <input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full glass rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                />
              </div>
            </div>

            <Button type="submit" className="w-full mt-2" size="lg" icon={ArrowRight} iconRight disabled={submitting}>
              {submitting ? "Loading your streak..." : isSignup ? "Create account" : "Log in"}
            </Button>
          </form>

          <p className="text-center text-sm text-slate-400 mt-6">
            {isSignup ? "Already learning here?" : "New to Ascend?"}{" "}
            <Link
              to={isSignup ? "/login" : "/signup"}
              className="text-indigo-400 hover:text-indigo-300 font-medium"
            >
              {isSignup ? "Log in" : "Sign up free"}
            </Link>
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
