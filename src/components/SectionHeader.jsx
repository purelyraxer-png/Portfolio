import { motion } from "framer-motion";

export default function SectionHeader({ kicker, title, sub }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-14 max-w-2xl text-center"
    >
      <span className="chip mb-4 !border-bolt/30 !text-ice">&gt; {kicker}</span>
      <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-zinc-400">{sub}</p>}
    </motion.div>
  );
}
