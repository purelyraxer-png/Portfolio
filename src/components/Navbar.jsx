import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, TerminalSquare } from "lucide-react";
import DiscordCopy from "./DiscordCopy";
import { profile } from "../data/profile";

const links = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Reviews", href: "#reviews" },
  { label: "Quotes", href: "#quote" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "border-b border-white/5 bg-ink/75 py-3 backdrop-blur-xl" : "py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2 font-display text-base font-bold text-white">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-crimson to-bolt shadow-[0_0_18px_-4px_rgba(239,68,68,0.8)]">
            <TerminalSquare size={18} className="text-white" aria-hidden="true" />
          </span>
          {profile.portfolioName}
          <span className="text-crimson">_dev</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-4 py-2 font-display text-xs text-zinc-300 transition hover:bg-white/5 hover:text-ice"
            >
              {l.label}
            </a>
          ))}
          <div className="ml-2">
            <DiscordCopy className="!px-4 !py-2 !text-xs" />
          </div>
        </div>

        <button
          className="rounded-lg p-2 text-zinc-200 hover:bg-white/5 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-white/5 bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                   className="rounded-lg px-4 py-3 text-zinc-200 hover:bg-white/5">
                  {l.label}
                </a>
              ))}
              <div className="mt-2">
                <DiscordCopy className="w-full" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
