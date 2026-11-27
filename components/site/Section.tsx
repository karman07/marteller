import { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/Pill";
import { Reveal } from "@/components/Reveal";

export function Section({
  id,
  tone = "base",
  children,
  className = "",
}: {
  id?: string;
  tone?: "base" | "soft" | "dark";
  children: ReactNode;
  className?: string;
}) {
  const bg =
    tone === "soft"
      ? "bg-cream-secondary/50 border-y border-line"
      : tone === "dark"
        ? "bg-panel text-paper"
        : "bg-cream";
  return (
    <section id={id} className={`${bg} py-20 sm:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <SectionLabel>{eyebrow}</SectionLabel>}
      <h2
        className={`${eyebrow ? "mt-4" : ""} text-balance text-3xl font-black tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1] ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            dark ? "text-paper/75" : "text-ink-soft"
          }`}
        >
          {text}
        </p>
      )}
    </Reveal>
  );
}
