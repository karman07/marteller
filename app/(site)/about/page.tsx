import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ImageSlot } from "@/components/site/ImageSlot";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { CtaButtons } from "@/components/site/CtaButtons";
import { channelTheme, type ChannelKey } from "@/components/site/channelTheme";
import { aboutPage as c, ROUTES } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "About Us | Martellar",
  description: c.intro,
};

const hrefs: Record<string, string> = { whatsapp: ROUTES.whatsapp, sms: ROUTES.sms, email: ROUTES.email };

export default function Page() {
  return (
    <>
      <PageHero title={c.h1} actions={<CtaButtons pair="talk-demo" />}>
        <p>{c.intro}</p>
      </PageHero>

      {c.blocks.map((b, i) => (
        <Section key={b.eyebrow} tone={i % 2 === 0 ? "soft" : "base"}>
          <div className={i === 0 ? "grid items-center gap-10 lg:grid-cols-2" : ""}>
            <div>
              <SectionHeading eyebrow={b.eyebrow} title={b.title} />
              <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-ink-soft">
                {b.paragraphs.map((p) => (
                  <Reveal key={p}>
                    <p>{p}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            {i === 0 && <ImageSlot id="about-story" />}
          </div>
        </Section>
      ))}

      <Section>
        <SectionHeading eyebrow={c.offer.eyebrow} title={c.offer.title} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.offer.items.map((o, i) => {
            const t = channelTheme[o.key as ChannelKey];
            return (
              <Reveal key={o.key} delay={i * 100}>
                <Link
                  href={hrefs[o.key]}
                  className="block h-full rounded-xl border border-line bg-surface-2 p-7 transition-colors hover:border-accent/40"
                >
                  <ImageSlot id={`about-${o.key}`} className="mb-5" />
                  <t.icon size={20} className="text-accent" />
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">{o.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{o.text}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading eyebrow={c.vision.eyebrow} title={c.vision.title} text={c.vision.text} dark />
          <ImageSlot id="about-vision" className="!border-line-dark !bg-panel-soft" />
        </div>
      </Section>

      <CtaBand title={c.finalCta.title} text={c.finalCta.text} pair="talk-demo" />
    </>
  );
}
