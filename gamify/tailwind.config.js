/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        void: {
          950: "#050509",
          900: "#0A0A12",
          850: "#0D0D18",
          800: "#12121F",
          700: "#1A1A2C",
          600: "#26263D",
        },
        indigo: {
          400: "#818CF8",
          500: "#6366F1",
          600: "#4F46E5",
        },
        violet: {
          400: "#A78BFA",
          500: "#8B5CF6",
          600: "#7C3AED",
        },
        cyan: {
          400: "#22D3EE",
          500: "#06B6D4",
        },
        mint: {
          400: "#34D399",
          500: "#10B981",
        },
        ember: {
          400: "#FB923C",
          500: "#F97316",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(99, 102, 241, 0.45)",
        "glow-cyan": "0 0 40px -8px rgba(34, 211, 238, 0.45)",
        "glow-mint": "0 0 40px -8px rgba(52, 211, 153, 0.45)",
        "glow-ember": "0 0 40px -8px rgba(251, 146, 60, 0.5)",
      },
      backgroundImage: {
        aurora:
          "radial-gradient(60% 50% at 20% 20%, rgba(99,102,241,0.35) 0%, rgba(99,102,241,0) 60%), radial-gradient(50% 40% at 85% 15%, rgba(34,211,238,0.28) 0%, rgba(34,211,238,0) 60%), radial-gradient(55% 45% at 75% 85%, rgba(139,92,246,0.28) 0%, rgba(139,92,246,0) 60%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: 0.8 },
          "100%": { transform: "scale(1.6)", opacity: 0 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite",
        shimmer: "shimmer 2.2s linear infinite",
      },
    },
  },
  plugins: [],
}

