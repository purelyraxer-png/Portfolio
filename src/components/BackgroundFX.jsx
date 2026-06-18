import { useMemo } from "react";

/** Red/blue alert-console backdrop: orbs, grid, scanline, status dots. */
export default function BackgroundFX() {
  const dots = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        red: Math.random() > 0.5,
        delay: `${Math.random() * 2}s`,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(239,68,68,0.07),transparent_55%)]" />
      <div className="absolute -left-40 top-1/3 h-[440px] w-[440px] animate-drift rounded-full bg-crimson/12 blur-[140px]" />
      <div className="absolute -right-40 top-2/3 h-[420px] w-[420px] animate-drift rounded-full bg-bolt/12 blur-[140px] [animation-delay:-10s]" />
      <div className="absolute -top-28 left-1/2 h-[360px] w-[360px] animate-drift rounded-full bg-blaze/8 blur-[130px] [animation-delay:-16s]" />
      {/* blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(147,197,253,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />
      {/* scanline sweep */}
      <div className="absolute inset-x-0 h-24 animate-scan bg-gradient-to-b from-transparent via-crimson/[0.05] to-transparent" />
      {/* status dots */}
      {dots.map((d) => (
        <span
          key={d.id}
          className={`absolute h-1 w-1 animate-blink rounded-full ${d.red ? "bg-crimson/70" : "bg-bolt/70"}`}
          style={{ left: d.left, top: d.top, animationDelay: d.delay }}
        />
      ))}
    </div>
  );
}
