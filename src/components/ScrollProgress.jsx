import { motion, useScroll, useSpring } from "framer-motion";

/** Red->blue progress bar pinned to the top. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-crimson via-blaze to-bolt"
      aria-hidden="true"
    />
  );
}
