import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { CtaButtons } from "@/components/site/CtaButtons";
import { industriesPage as c } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Industry Solutions | Martellar",
  description: c.intro,
};

export default function Page() {
  return (
    <>
      <PageHero title={c.h1} actions={<CtaButtons />}>
        <p>{c.intro}</p>
      </PageHero>
      <Section tone="soft">
        <SectionHeading title={c.gridTitle} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.items.map((item, i) => (
            <Reveal key={item.name} delay={(i % 3) * 70}>
              <div className="group h-full rounded-3xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_24px_48px_-28px_rgba(27,22,18,0.35)]">
                <span className="text-xs font-bold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold tracking-tight text-ink">{item.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand
        title="Ready to Make Every Customer Conversation Count?"
        text="Bring your WhatsApp, SMS and Email communication together with Martellar."
      />
    </>
  );
}
