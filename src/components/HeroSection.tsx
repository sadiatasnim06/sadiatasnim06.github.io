"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Copy, Download, MapPin } from "lucide-react";
import { impactStats, profile } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useToast } from "@/lib/toast";

function useMalagaClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/Madrid",
          hour: "2-digit",
          minute: "2-digit",
          weekday: "short",
        }).format(new Date()),
      );
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const malagaTime = useMalagaClock();
  const { showToast } = useToast();

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    showToast("Email copied to clipboard");
  };

  return (
    <section id="hero" className="section-pad !pt-44 md:!pt-52">
      <div className="hero-layout">
        <motion.div
          className="min-w-0 w-full"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--spotlight)] text-sm text-[var(--fg-muted)] mb-6 mt-2 md:mt-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to opportunities · {profile.availability.split("·")[0].trim()}
          </div>

          <p className="font-mono text-sm text-[var(--accent)] mb-2">{profile.title}</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight m-0 mb-4 leading-[1.08]">
            {profile.name}
          </h1>
          <p className="text-lg text-[var(--fg-muted)] leading-relaxed max-w-2xl mb-6">
            {profile.headline}
          </p>

          <motion.div
            className="flex flex-wrap gap-2 mb-8"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {profile.focusPills.map((pill) => (
              <span
                key={pill}
                className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--border)] text-[var(--fg-muted)]"
              >
                {pill}
              </span>
            ))}
          </motion.div>

          <div className="flex flex-wrap gap-3 mb-8">
            <a href="#projects" className="btn-primary">
              View projects
              <ArrowDown className="w-4 h-4" />
            </a>
            <a href={profile.cvPath} download className="btn-ghost">
              <Download className="w-4 h-4" />
              Download CV
            </a>
            <button type="button" onClick={() => void copyEmail()} className="btn-ghost">
              <Copy className="w-4 h-4" />
              Copy email
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--fg-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[var(--accent)]" />
              {profile.location}
            </span>
            {malagaTime ? (
              <span className="font-mono text-xs px-2 py-1 rounded-md border border-[var(--border)]">
                Local · {malagaTime}
              </span>
            ) : null}
          </div>
        </motion.div>

        <motion.div
          className="relative w-full max-w-[18rem] mx-auto lg:mx-0 lg:max-w-none lg:justify-self-end"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          whileHover={reduceMotion ? undefined : { rotateY: 4, rotateX: -4 }}
          style={{ transformStyle: "preserve-3d", perspective: 1000 }}
        >
          <SpotlightCard className="!p-0">
            <div className="relative aspect-[5/6]">
              <Image
                src={profile.portraitSrc}
                alt={`Portrait of ${profile.name}`}
                fill
                className="object-cover"
                priority
                sizes="288px"
              />
            </div>
          </SpotlightCard>

          <div className="grid grid-cols-2 gap-2 mt-3">
            {impactStats.map((stat) => (
              <SpotlightCard key={stat.label} className="p-2.5">
                <p className="text-lg font-bold m-0 text-[var(--accent)]">{stat.value}</p>
                <p className="text-xs font-semibold m-0 mt-0.5">{stat.label}</p>
                <p className="text-[10px] leading-snug text-[var(--fg-muted)] m-0 mt-1">{stat.detail}</p>
              </SpotlightCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}