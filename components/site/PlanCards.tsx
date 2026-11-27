"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/Reveal";
import { useAuth } from "@/context/AuthContext";
import { ROUTES, type Plan } from "@/lib/siteContent";

export function PlanCards({ plans }: { plans: Plan[] }) {
  const { user, openLoginModal } = useAuth();

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-3">
      {plans.map((plan, i) => {
        const hl = plan.highlighted;
        const toBilling = plan.action === "signup" && user;
        return (
          <Reveal key={plan.name} delay={i * 100}>
            <div
              className={`relative flex h-full flex-col rounded-3xl p-8 ${
                hl
                  ? "bg-panel text-paper shadow-[0_30px_60px_-24px_rgba(27,22,18,0.45)] ring-2 ring-accent"
                  : "border border-line bg-surface text-ink"
              }`}
            >
              {hl && (
                <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold tracking-tight">{plan.name}</h3>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="text-5xl font-black tracking-tight">{plan.price}</span>
                <span className={hl ? "text-paper/60" : "text-ink-soft"}>/month</span>
              </p>
              <p className={`mt-4 text-sm leading-relaxed ${hl ? "text-paper/70" : "text-ink-soft"}`}>
                {plan.blurb}
              </p>

              <ul className="mt-7 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check size={16} className={`mt-0.5 shrink-0 ${hl ? "text-accent-light" : "text-accent"}`} />
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                href={plan.action === "contact" ? ROUTES.contact : toBilling ? "/dashboard/billing" : undefined}
                onClick={plan.action === "signup" && !user ? openLoginModal : undefined}
                variant={hl ? "cream" : "outline"}
                className="mt-8 w-full"
              >
                {plan.cta}
              </Button>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
