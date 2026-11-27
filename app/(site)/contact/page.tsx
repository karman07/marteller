import type { Metadata } from "next";
import { Compass, HelpCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { ContactForm } from "@/components/site/ContactForm";
import { CtaBand } from "@/components/site/CtaBand";
import { contactPage as c } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Contact Us | Martellar",
  description: c.intro,
};

const icons = [Compass, HelpCircle];

export default function Page() {
  return (
    <>
      <PageHero title={c.h1}>
        <p>{c.intro}</p>
      </PageHero>

      <Section tone="soft" className="!pt-14">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionHeading title={c.formTitle} />
            <div className="mt-10 space-y-5">
              {c.panels.map((p, i) => {
                const Icon = icons[i];
                return (
                  <Reveal key={p.title} delay={i * 100}>
                    <div className="flex gap-4 rounded-3xl border border-line bg-surface p-6">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                        <Icon size={20} />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold tracking-tight text-ink">{p.title}</h3>
                        <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{p.text}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>

      <CtaBand title={c.finalCta.title} text={c.finalCta.text} pair="talk-demo" />
    </>
  );
}
