import { profile } from "../data/profile";

/** Infinite scrolling strip between sections. */
export default function Marquee() {
  const items = [...profile.marquee, ...profile.marquee];
  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-panel/60 py-4" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-sm font-semibold tracking-widest text-zinc-500">
            {w}
            <span className={i % 2 ? "text-bolt" : "text-crimson"}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
