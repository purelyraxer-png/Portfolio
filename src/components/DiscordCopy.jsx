import { useState } from "react";
import { MessageSquare, Check, Copy } from "lucide-react";
import { profile } from "../data/profile";

/**
 * Copies the Discord username to clipboard (no invite link required).
 * If profile.discordInvite is set, an extra "Join Server" link appears
 * wherever this is used alongside it.
 */
export default function DiscordCopy({ className = "" }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.discordUser);
    } catch {
      // fallback for older browsers
      const ta = document.createElement("textarea");
      ta.value = profile.discordUser;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-display text-xs sm:text-sm font-semibold transition-all duration-300 ${
        copied
          ? "bg-bolt/20 border border-bolt/60 text-ice"
          : "bg-gradient-to-r from-crimson to-bolt text-white shadow-[0_0_25px_-5px_rgba(239,68,68,0.6)] hover:brightness-110"
      } ${className}`}
      aria-live="polite"
    >
      {copied ? (
        <>
          <Check size={15} aria-hidden="true" /> Copied @{profile.discordUser}!
        </>
      ) : (
        <>
          <MessageSquare size={15} aria-hidden="true" /> Discord: @{profile.discordUser}
          <Copy size={13} className="opacity-70" aria-hidden="true" />
        </>
      )}
    </button>
  );
}
