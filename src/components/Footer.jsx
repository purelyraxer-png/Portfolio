import { useState } from "react";
import { Mail, MessageSquare, Gamepad2, Check } from "lucide-react";
import { profile } from "../data/profile";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(profile.discordUser);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <footer className="border-t border-white/5 px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <div>
          <p className="font-display text-sm font-bold text-white">
            {profile.portfolioName}<span className="text-crimson">_dev</span>
          </p>
          <p className="mt-1 text-xs text-zinc-500">Working systems. Clean builds. Shipped features.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={copyDiscord}
            aria-label={copied ? "Discord username copied" : "Copy Discord username"}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition hover:border-bolt/50 hover:text-ice"
          >
            {copied ? <Check size={16} className="text-bolt" /> : <MessageSquare size={16} aria-hidden="true" />}
          </button>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition hover:border-crimson/50 hover:text-blaze"
          >
            <Mail size={16} aria-hidden="true" />
          </a>
          <a
            href={profile.roblox}
            target="_blank"
            rel="noreferrer"
            aria-label="Roblox profile"
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition hover:border-bolt/50 hover:text-ice"
          >
            <Gamepad2 size={16} aria-hidden="true" />
          </a>
        </div>
        <p className="text-xs text-zinc-500">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
