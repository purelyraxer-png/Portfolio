import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Gamepad2 } from "lucide-react";
import Button from "./Button";
import DiscordCopy from "./DiscordCopy";
import { profile } from "../data/profile";

/** Types out each phrase, deletes it, then types the next. */
function Typewriter({ phrases }) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[idx % phrases.length];
    const speed = deleting ? 35 : 70;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setIdx((i) => i + 1);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, idx, phrases]);

  return (
    <span className="text-siren">
      {text}
      <span className="animate-blink text-crimson">_</span>
    </span>
  );
}

/** Counts up when scrolled into view. */
function Counter({ target, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const dur = 1200;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min((now - start) / dur, 1);
      setVal(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-display text-3xl font-bold text-white">
      {val}
      <span className="text-crimson">{suffix}</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-24">
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="chip mb-6 !border-crimson/40"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          STATUS: OPEN FOR COMMISSIONS
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          {profile.heroHeadline}
          <br />
          <Typewriter phrases={profile.heroTyped} />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="mx-auto mt-6 max-w-2xl text-base text-zinc-400 sm:text-lg"
        >
          {profile.heroSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="#work">
            View Systems <ArrowRight size={16} aria-hidden="true" />
          </Button>
          <DiscordCopy />
          <Button href={profile.roblox} variant="glass">
            <Gamepad2 size={16} aria-hidden="true" /> Roblox Profile
          </Button>
        </motion.div>

        {/* animated experience counters */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="glass mx-auto mt-14 grid max-w-2xl grid-cols-1 gap-6 px-8 py-7 sm:grid-cols-3"
        >
          {profile.stats.map((s) => (
            <div key={s.label}>
              <Counter target={s.value} suffix={s.suffix} />
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
