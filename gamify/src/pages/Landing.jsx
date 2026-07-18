import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useInView,
  animate,
  useReducedMotion,
} from "framer-motion";
import {
  Swords,
  Trophy,
  GitBranch,
  Flame,
  ArrowRight,
  Sparkles,
  Gift,
  Gem,
  Crown,
  Coins,
  Star,
  Quote,
  Award,
  LogOut,
  X,
  Volume2,
  VolumeX,
} from "lucide-react";

/* ================================================================== */
/*  Sound hook point — UI only, no audio assets bundled here.          */
/*  Wire real files in later: playSound('coin') / playSound('levelup') */
/* ================================================================== */
function playSound(_id) {
  // intentionally no-op — hook actual <audio> triggers here when assets exist
}

/* ================================================================== */
/*  Magnetic button — pulls toward the cursor within its bounds        */
/* ================================================================== */
function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 200, damping: 14, mass: 0.4 });
  const y = useSpring(0, { stiffness: 200, damping: 14, mass: 0.4 });

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      className="inline-flex"
    >
      {children}
    </motion.div>
  );
}

/* ================================================================== */
/*  3D tilt wrapper for cards                                          */
/* ================================================================== */
function TiltCard({ children, className = "", glow = "indigo", rarity }) {
  const ref = useRef(null);
  const rx = useSpring(0, { stiffness: 220, damping: 20 });
  const ry = useSpring(0, { stiffness: 220, damping: 20 });
  const [hovering, setHovering] = useState(false);

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 10);
    rx.set(py * -10);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    setHovering(false);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }}
      whileHover={{ scale: 1.02 }}
      className="relative"
    >
      {/* ambient pulse — always faintly alive, brighter on hover */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: hovering ? [0.5, 0.85, 0.5] : [0.15, 0.32, 0.15] }}
        transition={{ duration: hovering ? 1.6 : 3.4, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute -inset-px rounded-2xl blur-md ${ringByColor[glow]}`}
      />
      <div
        className={`group relative overflow-hidden rounded-2xl border border-glass-border bg-glass-light bg-premium-card backdrop-blur-xl transition-shadow duration-300 ${
          hovering ? glowClass[glow] : "shadow-glass"
        } ${className}`}
      >
        <span className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${barByColor[glow]}`} />
        {rarity && (
          <span
            className={`absolute right-4 top-4 rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider ${rarityStyle[rarity]}`}
          >
            {rarity}
          </span>
        )}
        {children}
      </div>
    </motion.div>
  );
}
const glowClass = {
  indigo: "shadow-glow",
  cyan: "shadow-glow-cyan",
  gold: "shadow-glow-gold",
  mint: "shadow-glow-mint",
  ember: "shadow-glow-ember",
  violet: "shadow-glow",
};
const ringByColor = {
  indigo: "bg-indigo-500/40",
  cyan: "bg-cyan-400/40",
  gold: "bg-gold-500/40",
  mint: "bg-mint-500/40",
  ember: "bg-ember-500/40",
  violet: "bg-violet-500/40",
};
const barByColor = {
  indigo: "from-transparent via-indigo-400 to-transparent",
  cyan: "from-transparent via-cyan-400 to-transparent",
  gold: "from-transparent via-gold-400 to-transparent",
  mint: "from-transparent via-mint-400 to-transparent",
  ember: "from-transparent via-ember-400 to-transparent",
  violet: "from-transparent via-violet-400 to-transparent",
};
const rarityStyle = {
  Common: "bg-white/8 text-white/50",
  Rare: "bg-cyan-500/15 text-cyan-300",
  Epic: "bg-violet-500/15 text-violet-300",
  Legendary: "bg-gold-500/15 text-gold-300",
};

/* ================================================================== */
/*  Coin rain + ambient floating coins — single canvas for performance */
/* ================================================================== */
function CoinField() {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    let raf, w, h;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const rand = (a, b) => a + Math.random() * (b - a);
    const COUNT = 30;
    const coins = Array.from({ length: COUNT }, () => ({
      x: rand(0, w),
      y: rand(-h, 0),
      vy: rand(90, 170), // px/sec — a real rain, not a drizzle
      size: rand(7, 14),
      sway: rand(0, Math.PI * 2),
      swaySpeed: rand(0.8, 1.6),
      spin: rand(1.2, 2.4),
    }));

    const drawCoin = (c, t) => {
      const squish = Math.abs(Math.cos(t * c.spin));
      ctx.save();
      ctx.translate(c.x + Math.sin(t * c.swaySpeed + c.sway) * 14, c.y);
      ctx.scale(Math.max(0.25, squish), 1);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, c.size);
      grad.addColorStop(0, "#FFE9A8");
      grad.addColorStop(0.55, "#EAB236");
      grad.addColorStop(1, "#C4881A");
      ctx.shadowColor = "rgba(247, 206, 104, 0.85)";
      ctx.shadowBlur = c.size * 1.4;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, c.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const c of coins) {
        c.y += c.vy * dt;
        if (c.y - c.size > h) {
          c.y = -rand(20, 120);
          c.x = rand(0, w);
        }
        drawCoin(c, t);
      }
      raf = requestAnimationFrame(loop);
    };

    if (reduceMotion) {
      // Static, gentle single frame — no continuous animation
      const t = 0;
      coins.forEach((c) => drawCoin(c, t));
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
    />
  );
}

/* ================================================================== */
/*  Cursor glow + trailing particles that react to mouse movement      */
/* ================================================================== */
function CursorReactiveField({ containerRef }) {
  const reduceMotion = useReducedMotion();
  const glowX = useSpring(0, { stiffness: 120, damping: 20 });
  const glowY = useSpring(0, { stiffness: 120, damping: 20 });
  const trailCount = 5;
  const trails = useRef(
    Array.from({ length: trailCount }, () => ({
      x: useMotionValue(0),
      y: useMotionValue(0),
    }))
  ).current;

  useEffect(() => {
    if (reduceMotion) return;
    const el = containerRef.current;
    if (!el) return;

    let raf;
    const target = { x: 0, y: 0 };

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      glowX.set(target.x);
      glowY.set(target.y);
    };
    el.addEventListener("mousemove", onMove);

    // staggered trailing dots, each lagging behind the previous
    const tick = () => {
      let prevX = target.x;
      let prevY = target.y;
      trails.forEach((p, i) => {
        const curX = p.x.get();
        const curY = p.y.get();
        const ease = 0.18 - i * 0.02;
        const nx = curX + (prevX - curX) * Math.max(ease, 0.06);
        const ny = curY + (prevY - curY) * Math.max(ease, 0.06);
        p.x.set(nx);
        p.y.set(ny);
        prevX = nx;
        prevY = ny;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      el.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduceMotion, containerRef, glowX, glowY, trails]);

  if (reduceMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        style={{ left: glowX, top: glowY }}
        className="absolute h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl"
      />
      {trails.map((p, i) => (
        <motion.span
          key={i}
          style={{ left: p.x, top: p.y }}
          className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 - i * 0.09 }}
        />
      ))}
    </div>
  );
}

/* ================================================================== */
/*  Level badge — counts up on mount                                   */
/* ================================================================== */
function LevelBadge({ from = 1, to = 15, onDone }) {
  const [level, setLevel] = useState(from);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setLevel(to);
      onDone?.();
      return;
    }
    const controls = animate(from, to, {
      duration: 1.6,
      delay: 0.3,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setLevel(Math.round(v)),
      onComplete: () => onDone?.(),
    });
    return () => controls.stop();
  }, [from, to, reduceMotion, onDone]);

  return (
    <motion.div
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 font-display text-2xl font-bold text-white shadow-glow"
    >
      {level}
    </motion.div>
  );
}

/* ================================================================== */
/*  Hero HUD: XP bar fill -> badge unlock                              */
/* ================================================================== */
function LevelUpHUD() {
  const reduceMotion = useReducedMotion();
  const [barDone, setBarDone] = useState(reduceMotion);
  const [unlocked, setUnlocked] = useState(reduceMotion);

  useEffect(() => {
    if (!barDone) return;
    const id = setTimeout(() => {
      setUnlocked(true);
      playSound("unlock");
    }, 250);
    return () => clearTimeout(id);
  }, [barDone]);

  return (
    <div className="relative w-full max-w-md rounded-2xl border border-glass-border bg-glass-light bg-premium-card p-6 shadow-glass backdrop-blur-xl">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-14 -left-10 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 font-mono text-[11px] tracking-wide text-white/60">
          <Flame className="h-3.5 w-3.5 text-ember-400" />
          17-day streak
        </span>
        <span className="font-mono text-[11px] tracking-wide text-white/40">
          Data Structures · Unit 4
        </span>
      </div>

      <div className="relative mt-6 flex items-end gap-4">
        <LevelBadge from={1} to={15} />
        <div className="flex-1">
          <p className="font-display text-sm text-white/70">Level 15</p>
          <p className="font-mono text-xs text-white/40">Algorithms Apprentice</p>
        </div>
        <AnimatePresence>
          {unlocked && (
            <motion.span
              initial={{ y: 8, opacity: 0, scale: 0.7 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 16 }}
              className="inline-flex items-center gap-1 rounded-full bg-gold-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-gold-400 shadow-glow-gold"
            >
              <Sparkles className="h-3 w-3" /> +250 XP
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="relative mt-5">
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/5">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400"
            initial={{ width: "8%" }}
            animate={{ width: "78%" }}
            transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={() => setBarDone(true)}
          />
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[10px] text-white/35">
          <span>1,840 XP</span>
          <span>2,500 XP</span>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Daily reward toast                                                 */
/* ================================================================== */
function DailyRewardToast() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const openId = setTimeout(() => {
      setShow(true);
      playSound("reward");
    }, 1600);
    const closeId = setTimeout(() => setShow(false), 6200);
    return () => {
      clearTimeout(openId);
      clearTimeout(closeId);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ x: 60, opacity: 0, scale: 0.95 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          exit={{ x: 40, opacity: 0, scale: 0.95, transition: { duration: 0.25 } }}
          transition={{ type: "spring", stiffness: 240, damping: 22 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-glass-border bg-void-850/95 p-4 pr-5 shadow-glow-gold backdrop-blur-xl"
          role="status"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15">
            <Trophy className="h-5 w-5 text-gold-400" />
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-white">
              Daily Login Reward
            </p>
            <p className="font-mono text-xs text-white/50">+250 XP · +50 Coins</p>
          </div>
          <button
            onClick={() => setShow(false)}
            aria-label="Dismiss reward notification"
            className="ml-2 rounded-full p-1 text-white/30 transition-colors hover:bg-white/5 hover:text-white/70"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ================================================================== */
/*  Reward burst — confetti + XP orbs fired from a click point          */
/* ================================================================== */
function RewardBurst({ origin }) {
  if (!origin) return null;
  const colors = ["#8B93FF", "#B794FF", "#2DE2E6", "#F7CE68", "#3AE8A6"];
  const particles = Array.from({ length: 22 }, (_, i) => {
    const angle = (i / 22) * Math.PI * 2 + Math.random() * 0.4;
    const dist = 90 + Math.random() * 120;
    return {
      id: i,
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist - 40,
      color: colors[i % colors.length],
      isXP: i % 4 === 0,
      delay: Math.random() * 0.08,
    };
  });

  return (
    <div
      className="pointer-events-none fixed z-[60]"
      style={{ left: origin.x, top: origin.y }}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.5, rotate: 0 }}
          animate={{
            x: p.dx,
            y: p.dy,
            opacity: 0,
            scale: 1,
            rotate: p.dx > 0 ? 140 : -140,
          }}
          transition={{ duration: 0.95, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] font-bold"
          style={
            p.isXP
              ? { color: "#F7CE68" }
              : {
                  width: 7,
                  height: 7,
                  borderRadius: 9999,
                  background: p.color,
                  display: "inline-block",
                }
          }
        >
          {p.isXP ? "+XP" : null}
        </motion.span>
      ))}
    </div>
  );
}

/* ================================================================== */
/*  Level-up popup modal                                               */
/* ================================================================== */
function LevelUpPopup({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-void-950/80 backdrop-blur-sm p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Level up"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 10 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-glass-border bg-void-850 p-8 text-center shadow-glow"
          >
            <div className="absolute inset-0 bg-aurora opacity-70" aria-hidden="true" />
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-1.5 text-white/40 transition-colors hover:bg-white/5 hover:text-white/80"
            >
              <X className="h-4 w-4" />
            </button>

            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
              className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 shadow-glow-gold"
            >
              <Crown className="h-9 w-9 text-void-950" />
            </motion.div>

            <p className="relative mt-6 font-mono text-xs tracking-widest text-gold-400">
              LEVEL UP
            </p>
            <h3 className="relative mt-1 font-display text-2xl font-bold text-white">
              Welcome to the guild.
            </h3>
            <p className="relative mt-2 text-sm text-white/55">
              Your first mission is queued. Every quest from here earns XP,
              coins, and a shot at the weekly leaderboard.
            </p>

            <Link
              to="/signup"
              onClick={onClose}
              className="relative mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 font-display font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Continue <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ================================================================== */
/*  Buttons                                                             */
/* ================================================================== */
function PrimaryButton({ to, onClick, children, icon: Icon = ArrowRight }) {
  const content = (
    <span className="group relative inline-flex">
      <span className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 opacity-70 blur-lg transition-opacity duration-300 group-hover:opacity-100" />
      <span className="relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-7 py-3.5 font-display font-semibold text-white shadow-glow transition-transform duration-200 group-active:scale-95">
        {children}
        <Icon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </span>
  );
  return (
    <Magnetic>
      {onClick ? (
        <button onClick={onClick}>{content}</button>
      ) : (
        <Link to={to}>{content}</Link>
      )}
    </Magnetic>
  );
}

function GhostButton({ to, children }) {
  return (
    <Magnetic strength={0.25}>
      <Link
        to={to}
        className="inline-flex items-center gap-2 rounded-full border border-glass-border px-7 py-3.5 font-display font-semibold text-white/90 backdrop-blur-xl transition-colors duration-200 hover:border-white/25 hover:bg-white/5"
      >
        {children}
      </Link>
    </Magnetic>
  );
}

/* ================================================================== */
/*  Feature / achievement preview cards                                 */
/* ================================================================== */
const features = [
  {
    icon: Swords,
    color: "indigo",
    rarity: "Common",
    title: "Daily Missions",
    body: "Every subject broken into bite-sized quests with XP, coins, and a boss challenge waiting at week's end.",
  },
  {
    icon: GitBranch,
    color: "cyan",
    rarity: "Rare",
    title: "Skill Tree",
    body: "Unlock topics like a talent tree — see what's mastered, active, and still locked.",
  },
  {
    icon: Trophy,
    color: "gold",
    rarity: "Legendary",
    title: "Leaderboard",
    body: "Climb weekly rankings against classmates. Top three take the podium.",
  },
  {
    icon: Flame,
    color: "ember",
    rarity: "Common",
    title: "Streak Heatmap",
    body: "A full contribution grid of your study streak — freeze tokens keep it alive on off days.",
  },
  {
    icon: Gift,
    color: "mint",
    rarity: "Epic",
    title: "Mystery Loot Box",
    body: "Finish a mission chain to earn a box. Rare skins, XP boosts, and bonus coins inside.",
  },
  {
    icon: Gem,
    color: "violet",
    rarity: "Epic",
    title: "Boss Challenges",
    body: "End-of-unit exams reimagined as boss battles — clear the fight, prove the mastery.",
  },
];

/* ================================================================== */
/*  Animated counter — ticks up once it scrolls into view              */
/* ================================================================== */
function AnimatedCounter({ value, suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value, reduceMotion]);

  return (
    <span ref={ref} className="text-white/80">
      {decimals ? display.toFixed(decimals) : Math.round(display).toLocaleString()}
      {suffix}
    </span>
  );
}

/* ================================================================== */
/*  Scroll-triggered achievement toast — fires once when a section     */
/*  first enters view, reinforcing the "you're playing a game" feel.   */
/* ================================================================== */
function ScrollAchievementToast({ triggerRef, label = "Explorer" }) {
  const inView = useInView(triggerRef, { once: true, margin: "-120px" });
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const openId = setTimeout(() => {
      setShow(true);
      playSound("achievement");
    }, 250);
    const closeId = setTimeout(() => setShow(false), 3600);
    return () => {
      clearTimeout(openId);
      clearTimeout(closeId);
    };
  }, [inView]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: -30, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -20, opacity: 0, scale: 0.95, transition: { duration: 0.25 } }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="fixed left-1/2 top-20 z-50 flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-glass-border bg-void-850/95 px-5 py-3 shadow-glow backdrop-blur-xl"
          role="status"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-500/15">
            <Award className="h-4 w-4 text-violet-300" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-violet-300">Achievement unlocked</p>
            <p className="font-display text-sm font-semibold text-white">{label}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const rise = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

/* ================================================================== */
/*  Page                                                                */
/* ================================================================== */
export default function LandingPage() {
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const [levelUpOpen, setLevelUpOpen] = useState(false);
  const [burstOrigin, setBurstOrigin] = useState(null);
  const [muted, setMuted] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleStartJourney = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    setBurstOrigin(origin);
    setLevelUpOpen(true);
    playSound("levelup");
    setTimeout(() => setBurstOrigin(null), 1100);
  }, []);

  return (
    <div className="relative min-h-screen bg-void-950 font-body text-white antialiased">
      {/* Ambient drifting glow — sits behind every section, ties the page together */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute left-[-12%] top-[8%] h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-[130px]"
          animate={reduceMotion ? undefined : { x: [0, 50, 0], y: [0, 35, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-10%] top-[42%] h-[380px] w-[380px] rounded-full bg-cyan-400/[0.07] blur-[130px]"
          animate={reduceMotion ? undefined : { x: [0, -40, 0], y: [0, -30, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-8%] left-[18%] h-[360px] w-[360px] rounded-full bg-violet-500/10 blur-[130px]"
          animate={reduceMotion ? undefined : { x: [0, 30, 0], y: [0, -25, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <ScrollAchievementToast triggerRef={featuresRef} label="Explorer" />
      <header className="sticky top-0 z-30 border-b border-white/5 bg-void-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-display text-lg font-bold tracking-tight">Ascend</span>

          <nav className="hidden items-center gap-8 font-body text-sm text-white/60 md:flex">
            <a href="#how" className="transition-colors hover:text-white">How it works</a>
            <a href="#features" className="transition-colors hover:text-white">Features</a>
            <a href="#proof" className="transition-colors hover:text-white">Results</a>
          </nav>

          <div className="flex items-center gap-4">
            {/* Mini player profile chip */}
            <div className="hidden items-center gap-2 rounded-full border border-glass-border bg-glass-light py-1 pl-1 pr-3 sm:flex">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 font-mono text-[10px] font-bold">
                15
              </div>
              <div className="h-1.5 w-14 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400" />
              </div>
            </div>

            <Link
              to="/login"
              aria-label="Log out"
              className="hidden items-center gap-1.5 rounded-full p-2 text-white/40 transition-colors duration-200 hover:bg-white/5 hover:text-ember-400 sm:inline-flex"
            >
              <LogOut className="h-4 w-4" />
            </Link>

            <button
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute UI sound" : "Mute UI sound"}
              aria-pressed={muted}
              className="rounded-full p-2 text-white/40 transition-colors hover:bg-white/5 hover:text-white/80"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <PrimaryButton to="/signup">Start free</PrimaryButton>
          </div>
        </div>
      </header>

      {/* ---------------- Hero ---------------- */}
      <section ref={heroRef} className="relative overflow-hidden">
        <div className="absolute inset-0 bg-aurora animate-[shimmer_14s_linear_infinite] bg-[length:200%_200%]" aria-hidden="true" />
        <CoinField />
        <CursorReactiveField containerRef={heroRef} />

        <div className="relative mx-auto grid max-w-6xl gap-14 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.span
              variants={rise}
              className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass-light px-3.5 py-1.5 font-mono text-xs tracking-wide text-white/60"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold-400" />
              Built for students who'd rather play than grind
            </motion.span>

            <motion.h1
              variants={rise}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Study like it's the
              <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                final boss level.
              </span>
            </motion.h1>

            <motion.p variants={rise} className="mt-6 max-w-md text-base leading-relaxed text-white/60 sm:text-lg">
              Ascend turns your syllabus into missions, your progress into a
              skill tree, and your grind into XP you can actually see climb.
            </motion.p>

            <motion.div variants={rise} className="mt-9 flex flex-wrap items-center gap-4">
              <PrimaryButton onClick={handleStartJourney}>Start Journey</PrimaryButton>
              <GhostButton to="/app/dashboard">See a live dashboard</GhostButton>
            </motion.div>

            <motion.div variants={rise} className="mt-10 flex items-center gap-6 font-mono text-xs text-white/40">
              <span><AnimatedCounter value={50000} suffix="+" /> learners</span>
              <span className="h-3 w-px bg-white/10" />
              <span><AnimatedCounter value={2.3} decimals={1} suffix="M" /> missions cleared</span>
              <span className="h-3 w-px bg-white/10" />
              <span><AnimatedCounter value={94} suffix="%" /> weekly retention</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="flex justify-center md:justify-end"
          >
            <LevelUpHUD />
          </motion.div>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section id="how" className="relative mx-auto max-w-6xl px-6 pb-14 pt-20">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-64 -translate-y-1/2 bg-indigo-500/[0.07] blur-[100px]" aria-hidden="true" />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span variants={rise} className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400/70">
            The loop
          </motion.span>
          <motion.h2 variants={rise} className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Three moves. One habit.
          </motion.h2>
          <motion.p variants={rise} className="mt-4 text-white/55">
            Simple on purpose — clear a mission, watch XP land, come back tomorrow.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="mt-12 grid gap-6 sm:grid-cols-3"
        >
          {[
            { title: "Pick a mission", body: "Bite-sized, scoped to today — never the whole syllabus at once." },
            { title: "Clear it", body: "Answer, submit, earn XP and coins the moment you finish." },
            { title: "Watch yourself climb", body: "Level, streak, and leaderboard rank update in real time." },
          ].map((step, i) => (
            <motion.div key={step.title} variants={rise}>
              <TiltCard glow="indigo" className="h-full p-6">
                <span className="font-mono text-xs text-indigo-400/70">Step {i + 1}</span>
                <h3 className="mt-2 font-display text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{step.body}</p>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ---------------- Features / achievement previews ---------------- */}
      <section id="features" ref={featuresRef} className="relative mx-auto max-w-6xl px-6 pb-20 pt-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span variants={rise} className="font-mono text-xs uppercase tracking-[0.2em] text-gold-400/70">
            The collection
          </motion.span>
          <motion.h2 variants={rise} className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Everything you're chasing.
          </motion.h2>
          <motion.p variants={rise} className="mt-4 text-white/55">
            Six systems, one save file. Rarity's real — some rewards are rarer to earn than others.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map(({ icon: Icon, color, rarity, title, body }) => (
            <motion.div key={title} variants={rise}>
              <TiltCard glow={color} rarity={rarity} className="relative h-full p-7">
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${bgByColor[color]}`}
                >
                  <Icon className={`h-5 w-5 ${textByColor[color]}`} />
                </motion.div>
                <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{body}</p>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ---------------- Social proof ---------------- */}
      <section id="proof" className="mx-auto max-w-6xl px-6 py-20">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={rise}>
          <div className="relative overflow-hidden rounded-2xl border border-glass-border bg-glass-light bg-premium-card p-10 shadow-glass backdrop-blur-xl sm:p-14">
            <motion.div
              className="absolute inset-0 bg-aurora opacity-60"
              animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
              transition={{ duration: 16, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
              style={{ backgroundSize: "180% 180%" }}
              aria-hidden="true"
            />
            <Quote className="relative h-9 w-9 text-violet-400/40" />
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger}
              className="relative mt-3 flex gap-1"
              aria-label="5 out of 5 stars"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div key={i} variants={{ hidden: { opacity: 0, scale: 0 }, show: { opacity: 1, scale: 1 } }}>
                  <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
                </motion.div>
              ))}
            </motion.div>
            <blockquote className="relative mt-4 max-w-2xl font-display text-xl leading-snug sm:text-2xl">
              "My streak is the only reason I open my notes before an exam
              instead of the night before."
            </blockquote>
            <p className="relative mt-5 font-mono text-xs text-white/40">— Beta cohort, computer science track</p>
          </div>
        </motion.div>
      </section>

      {/* ---------------- Final CTA ---------------- */}
      <section className="relative mx-auto max-w-6xl px-6 pb-24 pt-4">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={rise}
          className="relative overflow-hidden rounded-3xl border border-glass-border bg-gradient-to-br from-indigo-600/25 via-violet-600/20 to-void-900 p-10 text-center sm:p-16"
        >
          {/* pulsing outer ring */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.25, 0.55, 0.25] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-r from-indigo-500/40 via-violet-500/40 to-cyan-400/40 blur-xl"
          />
          {/* floating coins/gems drifting inside the panel */}
          <motion.div
            className="pointer-events-none absolute left-[10%] top-[18%] text-gold-400/70"
            animate={reduceMotion ? undefined : { y: [0, -14, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          >
            <Coins className="h-6 w-6" />
          </motion.div>
          <motion.div
            className="pointer-events-none absolute right-[14%] top-[26%] text-cyan-300/60"
            animate={reduceMotion ? undefined : { y: [0, 12, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            aria-hidden="true"
          >
            <Gem className="h-5 w-5" />
          </motion.div>
          <motion.div
            className="pointer-events-none absolute bottom-[16%] left-[18%] text-violet-300/60"
            animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            aria-hidden="true"
          >
            <Sparkles className="h-5 w-5" />
          </motion.div>

          <h2 className="relative font-display text-3xl font-bold sm:text-4xl">
            Your first mission takes two minutes.
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-white/60">
            Free to start. No credit card — just XP waiting to be earned.
          </p>
          <div className="relative mt-8 flex justify-center">
            <PrimaryButton onClick={handleStartJourney}>Start Journey</PrimaryButton>
          </div>
        </motion.div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="relative border-t border-white/5">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <span className="font-display text-base font-bold">Ascend</span>
            <nav className="flex flex-wrap items-center justify-center gap-6 font-body text-sm text-white/45">
              <a href="#how" className="transition-colors hover:text-white/80">How it works</a>
              <a href="#features" className="transition-colors hover:text-white/80">Features</a>
              <Link to="/login" className="transition-colors hover:text-white/80">Log in</Link>
            </nav>
          </div>
          <div className="mt-8 flex flex-col items-center gap-1.5 border-t border-white/5 pt-6 text-center font-mono text-[11px] text-white/30 sm:flex-row sm:justify-between sm:text-left">
            <span>Team SkillSprint — Niyati Gupta &amp; Mikash Bansal</span>
            <span>EDU-04 · National Frontend Hackathon</span>
          </div>
        </div>
      </footer>

      {/* ---------------- Overlays ---------------- */}
      <DailyRewardToast />
      <RewardBurst origin={burstOrigin} />
      <LevelUpPopup open={levelUpOpen} onClose={() => setLevelUpOpen(false)} />
    </div>
  );
}

const bgByColor = {
  indigo: "bg-indigo-500/10",
  cyan: "bg-cyan-500/10",
  gold: "bg-gold-500/10",
  mint: "bg-mint-500/10",
  ember: "bg-ember-500/10",
  violet: "bg-violet-500/10",
};
const textByColor = {
  indigo: "text-indigo-400",
  cyan: "text-cyan-400",
  gold: "text-gold-400",
  mint: "text-mint-400",
  ember: "text-ember-400",
  violet: "text-violet-400",
};