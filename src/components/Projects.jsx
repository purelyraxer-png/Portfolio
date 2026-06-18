import { motion } from "framer-motion";
import { Youtube } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { projects } from "../data/projects";

function VideoCard({ p, big = false, i = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
      whileHover={{ rotateX: -1.5, rotateY: 1.5 }}
      style={{ transformPerspective: 900 }}
      className={`glass glow-card overflow-hidden !rounded-2xl ${big ? "md:col-span-2" : ""}`}
    >
      <div className="relative aspect-video w-full bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${p.id}`}
          title={p.title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
        {big && (
          <span className="chip absolute left-4 top-4 !border-crimson/50 !bg-ink/80 !text-blaze">★ Featured System</span>
        )}
        {!big && p.badge && (
          <span className="chip absolute left-4 top-4 !border-bolt/50 !bg-ink/80 !text-ice">{p.badge}</span>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-white">
            <Youtube size={15} className="shrink-0 text-crimson" aria-hidden="true" />
            {p.title}
          </h3>
          <span className="chip shrink-0 !border-bolt/40 !text-ice">{p.category}</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.description}</p>
        {p.credit && (
          <p className="mt-3 text-sm font-semibold text-zinc-300">
            {p.creditUrl ? (
              <a
                href={p.creditUrl}
                target="_blank"
                rel="noreferrer"
                className="text-bolt underline decoration-bolt/40 underline-offset-4 transition hover:text-white"
              >
                {p.credit}
              </a>
            ) : (
              p.credit
            )}
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

/** Featured system on top, the rest in a grid below. */
export default function Projects() {
  const featured = projects.find((p) => p.featured) || projects[0];
  const rest = projects.filter((p) => p !== featured);

  return (
    <section id="work" className="section-pad">
      <SectionHeader
        kicker="showcase --all"
        title="Systems & Builds"
        sub="Real, working systems — watch each one in action."
      />
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        <VideoCard p={featured} big />
        {rest.map((p, i) => (
          <VideoCard key={p.id} p={p} i={i + 1} />
        ))}
      </div>
    </section>
  );
}
