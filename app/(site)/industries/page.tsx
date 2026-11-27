import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { ImageSlot } from "@/components/site/ImageSlot";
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
              <div className="h-full rounded-xl border border-line bg-surface-2 p-4 transition-colors hover:border-accent/40">
                <ImageSlot industry={i} label={item.name} className="mb-4" />
                <div className="px-2 pb-2">
                <h3 className="text-base font-semibold tracking-tight text-ink">{item.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.text}</p>
                </div>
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
