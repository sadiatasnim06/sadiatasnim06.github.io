"use client";

import { useCallback, useEffect, useState } from "react";
import { ThemeProvider } from "@/lib/theme";
import { ToastProvider } from "@/lib/toast";
import { Navbar } from "@/components/Navbar";
import { CommandPalette } from "@/components/CommandPalette";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsSection } from "@/components/SkillsSection";
import { EducationAndContactSection } from "@/components/EducationAndContactSection";

export function PortfolioShell() {
  const [cmdOpen, setCmdOpen] = useState(false);

  const closeCmd = useCallback(() => setCmdOpen(false), []);

  useEffect(() => {
    const onOpen = () => setCmdOpen(true);
    window.addEventListener("portfolio:open-cmd", onOpen);
    return () => window.removeEventListener("portfolio:open-cmd", onOpen);
  }, []);

  return (
    <ThemeProvider>
      <ToastProvider>
        <div className="aurora-bg" aria-hidden />
        <Navbar
          onOpenCommand={() => {
            setCmdOpen(true);
          }}
        />
        <CommandPalette open={cmdOpen} onClose={closeCmd} />
        <main>
          <HeroSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <EducationAndContactSection />
        </main>
      </ToastProvider>
    </ThemeProvider>
  );
}