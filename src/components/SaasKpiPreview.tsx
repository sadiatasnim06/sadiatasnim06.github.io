"use client";

import { useMemo, useState } from "react";
import { saasPreviewData, type SaasPlan } from "@/data/portfolio";
import { cn } from "@/lib/cn";

type Role = "admin" | "analyst";

const plans: { id: SaasPlan; label: string }[] = [
  { id: "all", label: "All" },
  { id: "starter", label: "Starter" },
  { id: "growth", label: "Growth" },
  { id: "scale", label: "Scale" },
];

const tabs: { id: string; label: string; adminOnly?: boolean }[] = [
  { id: "overview", label: "Overview" },
  { id: "analytics", label: "Analytics" },
  { id: "customers", label: "Customers", adminOnly: true },
  { id: "billing", label: "Billing", adminOnly: true },
];

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function SaasKpiPreview() {
  const [role, setRole] = useState<Role>("admin");
  const [plan, setPlan] = useState<SaasPlan>("all");
  const [tab, setTab] = useState("overview");

  const data = saasPreviewData[plan];
  const maxTrend = Math.max(...data.trend);

  const visibleTabs = useMemo(
    () => tabs.filter((t) => role === "admin" || !t.adminOnly),
    [role],
  );

  const activeTab = visibleTabs.some((t) => t.id === tab)
    ? tab
    : visibleTabs[0]?.id ?? "overview";

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/40 p-4">
      <div className="flex flex-wrap gap-2 mb-3">
        <div className="inline-flex rounded-full border border-[var(--border)] p-0.5">
          {(["admin", "analyst"] as Role[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-medium border-none cursor-pointer capitalize",
                role === r
                  ? "bg-[var(--accent)] text-slate-900"
                  : "bg-transparent text-[var(--fg-muted)]",
              )}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          {plans.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPlan(p.id)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs border cursor-pointer",
                plan === p.id
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-[var(--border)] text-[var(--fg-muted)] bg-transparent",
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-1 mb-3 flex-wrap">
        {visibleTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "px-2 py-1 text-xs rounded-md border-none cursor-pointer capitalize",
              activeTab === t.id
                ? "bg-[var(--spotlight)] text-[var(--fg)]"
                : "bg-transparent text-[var(--fg-muted)]",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === "overview" || activeTab === "analytics" ? (
        <>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <Kpi label="MRR" value={formatCurrency(data.mrr)} />
            <Kpi label="ARR" value={formatCurrency(data.arr)} />
            <Kpi label="Churn" value={`${data.churn}%`} />
            <Kpi label="NRR" value={`${data.nrr}%`} />
          </div>
          <div className="flex items-end gap-1 h-14" aria-hidden>
            {data.trend.map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-[var(--accent-2)] to-[var(--accent)] opacity-80"
                style={{ height: `${(v / maxTrend) * 100}%`, minHeight: 4 }}
              />
            ))}
          </div>
          <p className="text-[10px] text-[var(--fg-muted)] mt-2 m-0 font-mono">
            Illustrative metrics · plan filter: {plan}
          </p>
        </>
      ) : (
        <div className="py-8 text-center text-sm text-[var(--fg-muted)] border border-dashed border-[var(--border)] rounded-lg">
          {role === "analyst" ? (
            "Analyst role: customer & billing routes return 403 in the full app."
          ) : (
            <>Admin view: searchable customers & billing tables in the full dashboard.</>
          )}
        </div>
      )}
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[var(--border)] px-2 py-2">
      <p className="text-[10px] uppercase tracking-wide text-[var(--fg-muted)] m-0">{label}</p>
      <p className="text-sm font-semibold m-0 mt-0.5 font-mono">{value}</p>
    </div>
  );
}