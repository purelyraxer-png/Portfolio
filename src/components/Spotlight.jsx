import { useEffect, useState } from "react";

/** Soft red/blue glow that follows the cursor (desktop only). */
export default function Spotlight() {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 hidden lg:block"
      aria-hidden="true"
      style={{
        background: `radial-gradient(550px circle at ${pos.x}px ${pos.y}px, rgba(59,130,246,0.06), transparent 70%)`,
      }}
    />
  );
}
