import { motion } from "framer-motion";

/** Reusable button — <a> when href is set. variants: primary | blue | glass */
export default function Button({ children, href, onClick, type, variant = "primary", className = "" }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-display text-xs sm:text-sm font-semibold transition-all duration-300 select-none";
  const variants = {
    primary:
      "bg-gradient-to-r from-crimson to-bolt text-white shadow-[0_0_25px_-5px_rgba(239,68,68,0.6)] hover:shadow-[0_0_40px_-5px_rgba(59,130,246,0.7)] hover:brightness-110",
    blue:
      "bg-gradient-to-r from-bolt to-ice text-ink shadow-[0_0_25px_-5px_rgba(59,130,246,0.6)] hover:brightness-110",
    glass: "glass text-zinc-100 hover:border-crimson/50 hover:shadow-[0_0_25px_-8px_rgba(239,68,68,0.5)]",
  };
  const external = href?.startsWith("http");
  const Tag = href ? motion.a : motion.button;
  return (
    <Tag
      href={href}
      onClick={onClick}
      type={href ? undefined : type}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </Tag>
  );
}
