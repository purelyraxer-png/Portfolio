import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Gamepad2, Send } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Button from "./Button";
import DiscordCopy from "./DiscordCopy";
import { profile } from "../data/profile";

export default function Contact() {
  const [form, setForm] = useState({ name: "", message: "" });

  // mailto-based — no backend needed.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Commission request from ${form.name || "portfolio visitor"}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-pad">
      <SectionHeader
        kicker="contact --open"
        title="Start Your Commission"
        sub="Describe the system or build you need and I'll get back to you with a quote."
      />
      <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="glass glow-card flex flex-col gap-4 p-8"
        >
          <h3 className="font-display text-base font-bold text-white">Direct contact</h3>
          <p className="text-sm text-zinc-400">
            Fastest response on Discord — click to copy my username, then add me.
          </p>
          <DiscordCopy className="w-full" />
          <Button href={profile.roblox} variant="glass" className="justify-start">
            <Gamepad2 size={16} className="text-bolt" aria-hidden="true" /> Roblox Profile
          </Button>
          <Button href={`mailto:${profile.email}`} variant="glass" className="justify-start">
            <Mail size={16} className="text-crimson" aria-hidden="true" /> {profile.email}
          </Button>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="glass glow-card flex flex-col gap-4 p-8"
        >
          <h3 className="font-display text-base font-bold text-white">Send a message</h3>
          <label className="sr-only" htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="input-glass"
          />
          <label className="sr-only" htmlFor="contact-message">Your message</label>
          <textarea
            id="contact-message"
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="What do you need? System type, features, deadline..."
            className="input-glass resize-none"
          />
          <Button type="submit" variant="blue" className="mt-1 w-full">
            <Send size={15} aria-hidden="true" /> Send via Email
          </Button>
          <p className="text-center text-xs text-zinc-500">Opens your email app — no backend required.</p>
        </motion.form>
      </div>
    </section>
  );
}
