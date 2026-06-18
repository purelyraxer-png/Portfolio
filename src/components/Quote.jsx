import { motion } from "framer-motion";
import { DollarSign, Handshake, ShieldCheck } from "lucide-react";
import SectionHeader from "./SectionHeader";
import DiscordCopy from "./DiscordCopy";

const points = [
  {
    Icon: DollarSign,
    title: "$10-$20/hr",
    desc: "Hourly pricing depends on the system, difficulty, deadline and amount of testing needed.",
  },
  {
    Icon: Handshake,
    title: "Base Project Pricing",
    desc: "If hourly is not preferred, we can agree on a base project price before work starts.",
  },
  {
    Icon: ShieldCheck,
    title: "Open to Negotiations",
    desc: "Budget, scope and milestones can be discussed first so the final price feels fair for both sides.",
  },
];

/** Pricing and quote section. */
export default function Quote() {
  return (
    <section id="quote" className="section-pad">
      <SectionHeader
        kicker="pricing --flexible"
        title="Hourly or Project-Based Pricing"
        sub="$10-$20 per hour, or we can agree on a base price for the full project. Always open to negotiations."
      />
      <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-3">
        {points.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="glass glow-card p-7"
          >
            <p.Icon size={22} className="mb-4 text-bolt" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold text-white">{p.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">{p.desc}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <DiscordCopy />
      </div>
    </section>
  );
}
