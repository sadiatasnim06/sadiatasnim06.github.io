"use client";

import { useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { spanishFlashcards } from "@/data/portfolio";
import { cn } from "@/lib/cn";

export function SpanishFlashcardDemo() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewed, setReviewed] = useState(0);

  const card = spanishFlashcards[index];

  const next = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % spanishFlashcards.length);
  };

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/40 p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-mono text-[var(--fg-muted)] m-0">Mini flashcard</p>
        <span className="text-xs text-[var(--accent)]">{reviewed} reviewed</span>
      </div>
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className={cn(
          "w-full min-h-[120px] rounded-xl border border-[var(--border)] p-4 text-left cursor-pointer transition-all",
          "bg-gradient-to-br from-[var(--spotlight)] to-transparent hover:border-[var(--accent)]",
        )}
        aria-pressed={flipped}
      >
        {!flipped ? (
          <>
            <p className="text-xl font-semibold m-0">{card.spanish}</p>
            <p className="text-xs text-[var(--fg-muted)] mt-2 m-0">Tap to reveal English</p>
          </>
        ) : (
          <>
            <p className="text-lg font-medium m-0">{card.english}</p>
            <p className="text-sm text-[var(--fg-muted)] mt-2 m-0 flex gap-1.5 items-start">
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
              {card.tip}
            </p>
          </>
        )}
      </button>
      <div className="flex gap-2 mt-3">
        <button
          type="button"
          className="btn-ghost flex-1 !text-xs !py-2"
          onClick={() => {
            setReviewed((r) => r + 1);
            next();
          }}
        >
          Mark reviewed
        </button>
        <button type="button" className="btn-ghost !p-2" onClick={next} aria-label="Next card">
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}