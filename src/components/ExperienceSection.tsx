"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { experience } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { cn } from "@/lib/cn";

export function ExperienceSection() {
  const [activeId, setActiveId] = useState(experience[0].id);
  const reduceMotion = useReducedMotion();
  const active = experience.find((e) => e.id === activeId) ?? experience[0];

  return (
    <section id="experience" className="section-pad">
      <h2 className="section-title">Experience</h2>
      <p className="section-lede">
        From regulated fintech at scale to real-time emergency systems and
        hospital software — shipping end-to-end with cross-functional teams.
      </p>

      <div className="grid lg:grid-cols-[240px_1fr] gap-6">
        <motion.div
          className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0"
          role="tablist"
          aria-label="Companies"
        >
          {experience.map((role) => (
            <button
              key={role.id}
              type="button"
              role="tab"
              aria-selected={activeId === role.id}
              onClick={() => setActiveId(role.id)}
              className={cn(
                "shrink-0 text-left px-4 py-3 rounded-xl border cursor-pointer transition-colors",
                activeId === role.id
                  ? "border-[var(--accent)] bg-[var(--spotlight)]"
                  : "border-[var(--border)] bg-transparent text-[var(--fg-muted)]",
              )}
            >
              <span className="block font-semibold text-sm">{role.company}</span>
              <span className="block text-xs mt-0.5 text-[var(--accent)]">{role.period}</span>
            </button>
          ))}
        </motion.div>

        <SpotlightCard className="p-6 md:p-8">
          <motion.div
            key={active.id}
            initial={reduceMotion ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            role="tabpanel"
          >
            <div className="flex flex-wrap gap-2 mb-3">
              {active.domains.map((d) => (
                <span
                  key={d}
                  className="text-xs px-2 py-0.5 rounded-full bg-[var(--accent)]/15 text-[var(--accent)]"
                >
                  {d}
                </span>
              ))}
              {active.featured ? (
                <span className="text-xs px-2 py-0.5 rounded-full border border-[var(--border)]">
                  Return contract 2026
                </span>
              ) : null}
            </div>
            <h3 className="text-xl font-bold m-0">{active.title}</h3>
            <p className="text-sm mt-1 mb-4">
              <span className="font-semibold text-[var(--accent)]">{active.period}</span>
              <span className="text-[var(--fg-muted)]"> · {active.location}</span>
            </p>
            <ul className="m-0 pl-5 space-y-3 text-[var(--fg-muted)] leading-relaxed">
              {active.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-[var(--border)]">
              {active.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono px-2 py-1 rounded-md border border-[var(--border)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </SpotlightCard>
      </div>
    </section>
  );
}