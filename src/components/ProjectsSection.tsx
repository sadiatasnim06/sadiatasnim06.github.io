"use client";

import { useState } from "react";
import { Code2, ExternalLink, Layers } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { projects, type Project } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SpanishFlashcardDemo } from "@/components/SpanishFlashcardDemo";
import { SaasKpiPreview } from "@/components/SaasKpiPreview";
import { cn } from "@/lib/cn";

export function ProjectsSection() {
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section id="projects" className="section-pad">
        <h2 className="section-title">Featured projects</h2>
        <p className="section-lede">
          Side projects that mirror production patterns: real data boundaries, authentication, and measurable business logic.
        </p>

        <div className="flex flex-col gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
              <SpotlightCard as="article" className="p-6 md:p-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <h3 className="text-2xl font-bold m-0">{project.title}</h3>
                      {project.status ? (
                        <span
                          className={cn(
                            "text-xs font-semibold px-2 py-0.5 rounded-full",
                            project.status === "Live"
                              ? "bg-emerald-500/15 text-emerald-400"
                              : "bg-amber-500/15 text-amber-400",
                          )}
                        >
                          {project.status}
                        </span>
                      ) : null}
                      <span className="text-sm text-[var(--fg-muted)]">{project.period}</span>
                    </div>
                    <p className="text-[var(--fg-muted)] leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <motion.div
                      className="flex flex-wrap gap-2 mb-5"
                      layout={!reduceMotion}
                    >
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-2.5 py-1 rounded-lg border border-[var(--border)] font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </motion.div>
                    <motion.div
                      className="flex flex-wrap gap-2"
                      whileHover={reduceMotion ? undefined : { scale: 1.01 }}
                    >
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                        >
                          Live demo
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ) : null}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost"
                      >
                        <Code2 className="w-4 h-4" />
                        Source
                      </a>
                      <button
                        type="button"
                        className="btn-ghost"
                        onClick={() => setModalProject(project)}
                      >
                        <Layers className="w-4 h-4" />
                        Case study
                      </button>
                    </motion.div>
                  </div>
                  <div>
                    {project.id === "spanish-made-easy" ? (
                      <SpanishFlashcardDemo />
                    ) : (
                      <SaasKpiPreview />
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {modalProject ? (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
          role="dialog"
          aria-modal
          aria-labelledby="case-study-title"
          onClick={() => setModalProject(null)}
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="case-study-title" className="text-2xl font-bold m-0 mb-2">
              {modalProject.title}
            </h3>
            <p className="text-[var(--fg-muted)] leading-relaxed mb-6">
              {modalProject.longDescription}
            </p>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-[var(--accent)] m-0 mb-2">
              Highlights
            </h4>
            <ul className="m-0 pl-5 mb-6 text-[var(--fg-muted)] space-y-2">
              {modalProject.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-[var(--accent)] m-0 mb-2">
              Architecture
            </h4>
            <ul className="m-0 pl-5 mb-6 text-[var(--fg-muted)] space-y-2">
              {modalProject.architecture.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <button
              type="button"
              className="btn-primary w-full sm:w-auto"
              onClick={() => setModalProject(null)}
            >
              Close
            </button>
          </motion.div>
        </div>
      ) : null}
    </>
  );
}