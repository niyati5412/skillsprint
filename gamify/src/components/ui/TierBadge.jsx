import clsx from "clsx";

const tiers = {
  bronze: "from-amber-700 to-amber-500 text-amber-950",
  silver: "from-slate-300 to-slate-100 text-slate-800",
  gold: "from-yellow-400 to-amber-300 text-amber-950",
  platinum: "from-cyan-300 via-indigo-300 to-violet-300 text-indigo-950",
};

export default function TierBadge({ tier = "bronze", className, children }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-gradient-to-br",
        tiers[tier],
        className
      )}
    >
      {children ?? tier}
    </span>
  );
}
