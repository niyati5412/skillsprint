import { motion } from "framer-motion";
import clsx from "clsx";

const variants = {
  primary:
    "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-[0_8px_30px_-8px_rgba(99,102,241,0.6)] hover:shadow-[0_8px_40px_-6px_rgba(99,102,241,0.8)]",
  secondary: "glass text-slate-100 hover:bg-white/10",
  ghost: "text-slate-300 hover:text-white hover:bg-white/5",
  outline: "border border-white/15 text-slate-100 hover:border-white/30 hover:bg-white/5",
};

const sizes = {
  sm: "px-3.5 py-1.5 text-sm rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-7 py-3.5 text-base rounded-xl",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  icon: Icon,
  iconRight,
  ...props
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={clsx(
        "font-medium inline-flex items-center justify-center gap-2 relative transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {Icon && !iconRight && <Icon className="w-4 h-4" aria-hidden="true" />}
      {children}
      {Icon && iconRight && <Icon className="w-4 h-4" aria-hidden="true" />}
    </motion.button>
  );
}
