import { motion } from "framer-motion";
import clsx from "clsx";

export default function GlassCard({
  children,
  className,
  strong = false,
  hover = true,
  glow,
  as: Component = motion.div,
  ...props
}) {
  return (
    <Component
      className={clsx(
        strong ? "glass-strong" : "glass",
        "rounded-2xl relative overflow-hidden",
        hover && "transition-shadow duration-300",
        hover && glow === "indigo" && "hover:shadow-glow",
        hover && glow === "cyan" && "hover:shadow-glow-cyan",
        hover && glow === "mint" && "hover:shadow-glow-mint",
        hover && glow === "ember" && "hover:shadow-glow-ember",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
