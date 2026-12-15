"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Download,
  ExternalLink,
  Code2,
  Link2,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { navSections, profile, projects } from "@/data/portfolio";
import { useTheme } from "@/lib/theme";
import { useToast } from "@/lib/toast";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
};

type Command = {
  id: string;
  label: string;
  group: string;
  run: () => void;
};

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const [query, setQuery] = useState("");

  const dismiss = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) dismiss();
        else {
          window.dispatchEvent(new CustomEvent("portfolio:open-cmd"));
        }
      }
      if (e.key === "Escape" && open) dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  const commands = useMemo<Command[]>(() => {
    const scroll = (id: string) => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      dismiss();
    };

    const copyEmail = async () => {
      await navigator.clipboard.writeText(profile.email);
      showToast("Email copied to clipboard");
      dismiss();
    };

    const base: Command[] = [
      ...navSections.map((s) => ({
        id: `nav-${s.id}`,
        label: `Go to ${s.label}`,
        group: "Navigate",
        run: () => scroll(s.id),
      })),
      {
        id: "theme",
        label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        group: "Actions",
        run: () => {
          toggleTheme();
          dismiss();
        },
      },
      {
        id: "email",
        label: "Copy email address",
        group: "Actions",
        run: () => void copyEmail(),
      },
      {
        id: "cv",
        label: "Download CV (PDF)",
        group: "Actions",
        run: () => {
          window.open(profile.cvPath, "_blank");
          dismiss();
        },
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        group: "Links",
        run: () => {
          window.open(profile.linkedin, "_blank", "noopener,noreferrer");
          dismiss();
        },
      },
      {
        id: "github",
        label: "Open GitHub",
        group: "Links",
        run: () => {
          window.open(profile.github, "_blank", "noopener,noreferrer");
          dismiss();
        },
      },
    ];

    const spanish = projects.find((p) => p.id === "spanish-made-easy");
    if (spanish?.demoUrl) {
      base.push({
        id: "demo-spanish",
        label: "Open Spanish Made Easy demo",
        group: "Projects",
        run: () => {
          window.open(spanish.demoUrl, "_blank", "noopener,noreferrer");
          dismiss();
        },
      });
    }

    return base;
  }, [theme, toggleTheme, dismiss, showToast]);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase()),
  );

  const groups = useMemo(() => {
    const map = new Map<string, Command[]>();
    for (const cmd of filtered) {
      const list = map.get(cmd.group) ?? [];
      list.push(cmd);
      map.set(cmd.group, list);
    }
    return [...map.entries()];
  }, [filtered]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/50 backdrop-blur-sm p-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={dismiss}
    >
      <div
        className="glass-card w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          type="search"
          placeholder="Type a command or search…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full px-4 py-3.5 bg-transparent border-none border-b border-[var(--border)] text-[var(--fg)] text-base outline-none"
        />
        <ul className="max-h-72 overflow-y-auto m-0 p-2 list-none">
          {groups.length === 0 ? (
            <li className="px-3 py-6 text-center text-[var(--fg-muted)] text-sm">
              No matches
            </li>
          ) : (
            groups.map(([group, items]) => (
              <li key={group}>
                <p className="px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                  {group}
                </p>
                {items.map((cmd) => (
                  <button
                    key={cmd.id}
                    type="button"
                    className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-left border-none bg-transparent text-[var(--fg)] cursor-pointer hover:bg-[var(--spotlight)] text-sm"
                    onClick={() => cmd.run()}
                  >
                    <CommandIcon id={cmd.id} />
                    {cmd.label}
                  </button>
                ))}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

function CommandIcon({ id }: { id: string }) {
  const cls = "w-4 h-4 text-[var(--accent)] shrink-0";
  if (id === "theme") return <Sun className={cls} />;
  if (id === "email") return <Mail className={cls} />;
  if (id === "cv") return <Download className={cls} />;
  if (id === "linkedin") return <Link2 className={cls} />;
  if (id === "github") return <Code2 className={cls} />;
  if (id.startsWith("demo")) return <ExternalLink className={cls} />;
  return <Moon className={cls} />;
}