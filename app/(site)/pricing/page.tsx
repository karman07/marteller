import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { PlanCards } from "@/components/site/PlanCards";
import { FeatureCards } from "@/components/site/Cards";
import { FaqList } from "@/components/site/FaqList";
import { CtaBand } from "@/components/site/CtaBand";
import { CtaButtons } from "@/components/site/CtaButtons";
import { pricingPage as c } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Pricing & Plans | Martellar",
  description: c.intro,
};

export default function Page() {
  return (
    <>
      <PageHero title={c.h1} actions={<CtaButtons pair="start-talk" />}>
        <p>{c.intro}</p>
      </PageHero>

      <Section>
        <SectionHeading eyebrow={c.choose.eyebrow} title={c.choose.title} text={c.choose.text} center />
        <PlanCards plans={c.plans} />
      </Section>

      <Section tone="soft">
        <SectionHeading eyebrow={c.compare.eyebrow} title={c.compare.title} />
        <Reveal className="mt-10 overflow-x-auto rounded-xl border border-line bg-surface-2">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-cream-secondary/60">
                {["Features", "Starter", "Growth", "Enterprise"].map((h, i) => (
                  <th key={h} className={`px-6 py-4 text-xs font-bold uppercase tracking-wider ${i === 2 ? "text-accent" : "text-ink-soft"}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {c.compare.rows.map((row) => (
                <tr key={row[0]}>
                  <th scope="row" className="px-6 py-4 font-semibold text-ink">{row[0]}</th>
                  {row.slice(1).map((cell, i) => (
                    <td key={i} className={`px-6 py-4 ${cell === "Ask our team" ? "text-ink-muted" : "text-ink"} ${i === 1 ? "bg-accent-soft/30 font-semibold" : ""}`}>
                      {cell === "Included" ? (
                        <span className="inline-flex items-center gap-1.5 text-accent"><Check size={15} /> Included</span>
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading eyebrow={c.which.eyebrow} title={c.which.title} text={c.which.text} />
        <FeatureCards items={c.which.items} />
      </Section>

      <Section tone="soft">
        <SectionHeading title={c.know.title} text={c.know.text} />
        <FeatureCards items={c.know.items} />
      </Section>

      <Section>
        <SectionHeading title={c.faqTitle} center />
        <FaqList faqs={c.faqs} />
      </Section>

      <CtaBand title={c.finalCta.title} text={c.finalCta.text} pair="talk-demo" />
    </>
  );
}
