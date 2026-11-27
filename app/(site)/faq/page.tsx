import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { FaqList } from "@/components/site/FaqList";
import { CtaBand } from "@/components/site/CtaBand";
import { faqPage as c } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "FAQ | Martellar",
  description: c.intro,
};

export default function Page() {
  return (
    <>
      <PageHero title={c.h1}>
        <p>{c.intro}</p>
      </PageHero>
      <Section tone="soft" className="!pt-8">
        <FaqList faqs={c.faqs} />
      </Section>
      <CtaBand title={c.finalCta.title} text={c.finalCta.text} pair="talk-demo" />
    </>
  );
}
