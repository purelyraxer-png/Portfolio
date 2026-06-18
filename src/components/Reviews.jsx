import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { reviews } from "../data/reviews";

function Stars({ count, size = 15 }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          className={i < count ? "fill-bolt text-bolt" : "text-zinc-700"}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

/** Customer reviews with an overall rating banner. */
export default function Reviews() {
  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + r.stars, 0) / reviews.length).toFixed(1)
    : "0.0";

  return (
    <section id="reviews" className="section-pad">
      <SectionHeader
        kicker="reviews --verified"
        title="Customer Reviews"
        sub="What clients said after their commissions were delivered."
      />

      {/* overall rating banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="glass mx-auto mb-10 flex max-w-md items-center justify-center gap-4 px-8 py-5"
      >
        <span className="font-display text-4xl font-bold text-siren">{avg}</span>
        <div>
          <Stars count={Math.round(Number(avg))} size={18} />
          <p className="mt-1 text-xs text-zinc-500">{reviews.length} client review{reviews.length === 1 ? "" : "s"}</p>
        </div>
      </motion.div>

      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r, i) => (
          <motion.figure
            key={`${r.name}-${i}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="glass glow-card flex flex-col p-7"
          >
            <div className="mb-4 flex items-center justify-between">
              <Quote size={20} className="text-crimson" aria-hidden="true" />
              <Stars count={r.stars} />
            </div>
            <blockquote className="flex-1 text-sm leading-relaxed text-zinc-300">
              “{r.text}”
            </blockquote>
            <figcaption className="mt-5 border-t border-white/10 pt-4">
              <p className="font-display text-sm font-bold text-white">{r.name}</p>
              <p className="text-xs text-ice">{r.project}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
