"use client";

import { useCallback, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
};

export function SpotlightCard({
  children,
  className,
  as: Tag = "div",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reduceMotion || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      ref.current.style.setProperty("--spot-x", `${x}%`);
      ref.current.style.setProperty("--spot-y", `${y}%`);
    },
    [reduceMotion],
  );

  return (
    <Tag
      ref={ref}
      onPointerMove={onMove}
      className={cn("glass-card spotlight-card relative overflow-hidden", className)}
      style={
        {
          "--spot-x": "50%",
          "--spot-y": "50%",
        } as React.CSSProperties
      }
    >
      <div className="relative z-[1]">{children}</div>
    </Tag>
  );
}