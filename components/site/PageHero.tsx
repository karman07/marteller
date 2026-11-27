import { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/Pill";

export function PageHero({
  eyebrow,
  title,
  children,
  actions,
  visual,
  accent,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
  accent?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-cream pb-16 pt-14 sm:pb-24 sm:pt-20">
      <div className="bg-hero-glow pointer-events-none absolute inset-0 -z-10" />
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_0%,black,transparent)]" />
      <Container className={visual ? "grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]" : ""}>
        <div className={visual ? "" : "mx-auto max-w-4xl text-center"}>
          {eyebrow && (
            <span style={accent ? { color: accent } : undefined}>
              <SectionLabel>{eyebrow}</SectionLabel>
            </span>
          )}
          <h1 className="mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <div className={`mt-6 space-y-4 text-lg leading-relaxed text-ink-soft ${visual ? "max-w-2xl" : "mx-auto max-w-3xl"}`}>
            {children}
          </div>
          {actions && <div className={`mt-9 ${visual ? "" : "flex justify-center"}`}>{actions}</div>}
        </div>
        {visual}
      </Container>
    </section>
  );
}
