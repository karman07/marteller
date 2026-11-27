import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { CtaButtons } from "@/components/site/CtaButtons";
import { blogPage as c } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Blog | Martellar",
  description: c.intro,
};

export default function Page() {
  return (
    <>
      <PageHero title={c.h1}>
        <p>{c.intro}</p>
      </PageHero>
      <Section tone="soft">
        <div className="mx-auto max-w-xl rounded-xl border border-dashed border-line bg-surface-2 p-12 text-center">
          <BookOpen size={28} className="mx-auto text-accent" />
          <h2 className="mt-6 text-2xl font-bold tracking-tight text-ink">Articles are on the way</h2>
          <p className="mt-2 text-ink-soft">
            We&apos;re preparing our first posts on business messaging, customer engagement and AI.
          </p>
          <div className="mt-8 flex justify-center">
            <CtaButtons pair="talk-demo" />
          </div>
        </div>
      </Section>
    </>
  );
}
