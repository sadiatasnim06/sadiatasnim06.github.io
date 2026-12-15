"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  resolveUsedInLabel,
  skillCategories,
  skills,
  type SkillCategory,
} from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { cn } from "@/lib/cn";

export function SkillsSection() {
  const [category, setCategory] = useState<SkillCategory | "All">("All");
  const [selected, setSelected] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(
    () =>
      category === "All"
        ? skills
        : skills.filter((s) => s.category === category),
    [category],
  );

  const selectedSkill = skills.find((s) => s.name === selected);

  return (
    <section id="skills" className="section-pad">
      <h2 className="section-title">Skills</h2>
      <p className="section-lede">
        Click a skill to see where it shows up across roles and projects.
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {skillCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              "px-3 py-1.5 rounded-full text-sm font-medium border cursor-pointer transition-colors",
              category === cat
                ? "border-[var(--accent)] bg-[var(--spotlight)]"
                : "border-[var(--border)] bg-transparent text-[var(--fg-muted)]",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <SpotlightCard className="p-6">
        <motion.div
          className="flex flex-wrap gap-2"
          layout={!reduceMotion}
        >
          {filtered.map((skill) => (
            <button
              key={skill.name}
              type="button"
              onClick={() =>
                setSelected((s) => (s === skill.name ? null : skill.name))
              }
              className={cn(
                "px-3 py-2 rounded-xl text-sm border cursor-pointer transition-all",
                selected === skill.name
                  ? "border-[var(--accent)] bg-[var(--accent)]/10 scale-[1.02]"
                  : "border-[var(--border)] bg-transparent hover:border-[var(--accent)]/50",
              )}
            >
              {skill.name}
            </button>
          ))}
        </motion.div>

        {selectedSkill ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-6 pt-6 border-t border-[var(--border)]"
          >
            <p className="text-sm m-0">
              <span className="font-semibold">{selectedSkill.name}</span>
              <span className="text-[var(--fg-muted)]"> · {selectedSkill.category}</span>
            </p>
            {selectedSkill.usedIn.length > 0 ? (
              <p className="text-sm text-[var(--fg-muted)] mt-2 mb-0">
                Used in:{" "}
                {selectedSkill.usedIn.map(resolveUsedInLabel).join(", ")}
              </p>
            ) : (
              <p className="text-sm text-[var(--fg-muted)] mt-2 mb-0">
                Broad toolkit skill across multiple deliveries.
              </p>
            )}
          </motion.div>
        ) : (
          <p className="text-sm text-[var(--fg-muted)] mt-6 mb-0">
            Select a pill above to inspect cross-links.
          </p>
        )}
      </SpotlightCard>
    </section>
  );
}