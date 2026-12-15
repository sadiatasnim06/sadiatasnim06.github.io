"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, Moon, Sun, Search } from "lucide-react";
import { navSections } from "@/data/portfolio";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/cn";

type NavbarProps = {
  onOpenCommand: () => void;
};

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState(navSections[0].id);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);

      const offset = window.innerHeight * 0.35;
      let current = navSections[0].id;
      for (const section of navSections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = section.id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${progress * 100}%` }}
        aria-hidden
      />
      <header className="fixed top-4 inset-x-0 z-50">
        <div className="nav-shell">
        <nav className="glass-card flex items-center justify-between gap-3 px-4 py-2.5">
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="font-semibold text-sm tracking-tight cursor-pointer bg-transparent border-none text-[var(--fg)]"
          >
            ST<span className="text-[var(--accent)]">.</span>
          </button>

          <ul className="nav-links">
            {navSections.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(s.id)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm font-medium border-none cursor-pointer transition-colors",
                    active === s.id
                      ? "bg-[var(--spotlight)] text-[var(--fg)]"
                      : "bg-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]",
                  )}
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="btn-ghost !p-2 !rounded-xl text-sm hidden sm:inline-flex"
              onClick={onOpenCommand}
              aria-label="Open command palette"
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline text-[var(--fg-muted)] font-mono text-xs">
                ⌘K
              </span>
            </button>
            <button
              type="button"
              className="btn-ghost !p-2 !rounded-xl"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              className="nav-toggle"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>

        {open ? (
          <div id="site-menu" className="nav-drawer glass-card">
            {navSections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollTo(s.id)}
                className="block w-full text-left px-3 py-2.5 rounded-xl border-none bg-transparent text-[var(--fg)] cursor-pointer"
              >
                {s.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenCommand}
              className="block w-full text-left px-3 py-2.5 rounded-xl border-none bg-transparent text-[var(--fg-muted)] cursor-pointer"
            >
              Command palette (⌘K)
            </button>
          </div>
        ) : null}
        </div>
      </header>
    </>
  );
}