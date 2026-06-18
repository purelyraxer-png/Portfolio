import { motion } from "framer-motion";
import {
  Code2, SlidersHorizontal, Plane, Lightbulb, Boxes,
  MousePointerClick, Network, Bug,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { skills } from "../data/skills";

const icons = {
  lua: Code2,
  panel: SlidersHorizontal,
  flight: Plane,
  light: Lightbulb,
  build: Boxes,
  interact: MousePointerClick,
  remotes: Network,
  debug: Bug,
};

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <SectionHeader
        kicker="skills --list"
        title="What I Do"
        sub="Scripting first, with the building skills to finish the feature."
      />
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => {
          const Icon = icons[s.icon] || Code2;
          return (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.07 }}
              className="glass glow-card group p-6"
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-crimson/30 to-bolt/30 text-blaze transition group-hover:from-crimson group-hover:to-bolt group-hover:text-white">
                <Icon size={20} aria-hidden="true" />
              </div>
              <h3 className="font-display text-sm font-bold text-white">{s.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">{s.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
