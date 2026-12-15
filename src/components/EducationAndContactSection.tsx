"use client";

import { useState } from "react";
import { Code2, Link2, Mail, Phone } from "lucide-react";
import { education, profile } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useToast } from "@/lib/toast";

export function EducationAndContactSection() {
  const { showToast } = useToast();
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");

  const copy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied`);
  };

  const mailto = () => {
    const subject = encodeURIComponent("Portfolio inquiry");
    const body = encodeURIComponent(
      `Hi Sadia,\n\n${name ? `I'm ${name}.\n\n` : ""}${message}\n`,
    );
    showToast("Opening your email app…");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-pad pb-24">
      <h2 className="section-title">Education & contact</h2>
      <p className="section-lede">
        Based in Málaga and open to remote EU/US roles. Say hello — I typically
        reply within a day.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <SpotlightCard className="p-6">
          <h3 className="text-lg font-bold m-0 mb-2">Education</h3>
          <p className="font-semibold m-0">{education.degree}</p>
          <a
            href={education.schoolUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] text-sm hover:underline"
          >
            {education.school}
          </a>
          <p className="text-sm text-[var(--fg-muted)] mt-2 mb-0">{education.period}</p>
        </SpotlightCard>

        <SpotlightCard className="p-6">
          <h3 className="text-lg font-bold m-0 mb-4">Quick links</h3>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              className="btn-ghost justify-start !rounded-xl"
              onClick={() => void copy(profile.email, "Email")}
            >
              <Mail className="w-4 h-4" />
              {profile.email}
            </button>
            <button
              type="button"
              className="btn-ghost justify-start !rounded-xl"
              onClick={() => void copy(profile.phone, "Phone")}
            >
              <Phone className="w-4 h-4" />
              {profile.phone}
            </button>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost justify-start !rounded-xl"
            >
              <Link2 className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost justify-start !rounded-xl"
            >
              <Code2 className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </SpotlightCard>

        {/* <SpotlightCard className="p-6 md:col-span-2">
          <h3 className="text-lg font-bold m-0 mb-4">Send a message</h3>
          <form
            className="grid sm:grid-cols-2 gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              mailto();
            }}
          >
            <label className="flex flex-col gap-1.5 text-sm">
              Your name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/50 px-3 py-2.5 text-[var(--fg)]"
                placeholder="Optional"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
              Message
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/50 px-3 py-2.5 text-[var(--fg)] resize-y"
                placeholder="What would you like to discuss?"
              />
            </label>
            <button type="submit" className="btn-primary sm:col-span-2 sm:w-fit">
              Open in your email app
            </button>
            <p className="text-xs text-[var(--fg-muted)] m-0 sm:col-span-2">
              This site is static, so the button opens your mail app with the
              message addressed to {profile.email}. It does not send mail by itself.
            </p>
          </form>
        </SpotlightCard> */}
      </div>

      <footer className="text-center text-xs text-[var(--fg-muted)] mt-12">
        © {new Date().getFullYear()} {profile.name}. Built with Next.js & React.
      </footer>
    </section>
  );
}