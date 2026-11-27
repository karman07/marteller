import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/Pill";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { FeatureCards, Steps, ChipCloud } from "@/components/site/Cards";
import { FaqList } from "@/components/site/FaqList";
import { CtaBand } from "@/components/site/CtaBand";
import { CtaButtons } from "@/components/site/CtaButtons";
import { PlanCards } from "@/components/site/PlanCards";
import { HomeHeroVisual } from "@/components/site/HomeHeroVisual";
import { channelTheme, tint, type ChannelKey } from "@/components/site/channelTheme";
import { home, pricingPage, ROUTES } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Martellar | Bulk Messaging & Customer Engagement Platform",
  description: home.intro,
  keywords: home.keywords,
};

export default function Home() {
  return (
    <>
      <PageHero
        eyebrow={home.eyebrow}
        title={home.h1}
        actions={<CtaButtons />}
        visual={<HomeHeroVisual />}
      >
        <p>{home.intro}</p>
      </PageHero>

      {/* Sending is just the beginning */}
      <Section tone="soft">
        <SectionHeading title={home.beginning.title} />
        <div className="mt-6 grid max-w-5xl gap-6 text-lg leading-relaxed text-ink-soft md:grid-cols-2">
          {home.beginning.paragraphs.map((p) => (
            <Reveal key={p}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Three channels */}
      <Section id="platform">
        <SectionHeading title={home.channels.title} text={home.channels.text} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {home.channels.items.map((ch, i) => {
            const t = channelTheme[ch.key as ChannelKey];
            return (
              <Reveal key={ch.key} delay={i * 100}>
                <Link
                  href={ch.href}
                  className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(27,22,18,0.3)]"
                  style={{ borderTopWidth: 4, borderTopColor: t.color }}
                >
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ background: tint(t.color, 16), color: t.color }}
                  >
                    <t.icon size={22} />
                  </span>
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-ink">{ch.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">{ch.text}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: t.color }}>
                    Learn more
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-10">
          <p className="text-lg font-semibold text-ink">{home.channels.closing}</p>
        </Reveal>
      </Section>

      {/* AI */}
      <Section tone="dark" id="ai">
        <SectionHeading title={home.ai.title} text={home.ai.text} dark />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {home.ai.items.map((item, i) => (
            <Reveal key={item.n} delay={i * 120}>
              <div className="h-full rounded-3xl border border-line-dark bg-panel-soft p-8 sm:p-10">
                <span className="text-5xl font-black text-gradient">{item.n}</span>
                <h3 className="mt-4 text-2xl font-bold tracking-tight text-paper">{item.title}</h3>
                <p className="mt-2 font-semibold text-accent-light">{item.tagline}</p>
                <p className="mt-4 leading-relaxed text-paper/75">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <Link
            href={ROUTES.faq}
            className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-accent transition-colors hover:bg-white"
          >
            {home.ai.cta}
            <ArrowRight size={16} />
          </Link>
        </Reveal>
      </Section>

      {/* How it works */}
      <Section>
        <SectionHeading title={home.how.title} text={home.how.text} />
        <Steps items={home.how.steps} />
      </Section>

      {/* Features */}
      <Section tone="soft">
        <SectionHeading title={home.features.title} text={home.features.text} />
        <FeatureCards items={home.features.items} />
      </Section>

      {/* Use cases */}
      <Section>
        <SectionHeading
          eyebrow={home.useCases.eyebrow}
          title={home.useCases.title}
          text={home.useCases.text}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {home.useCases.items.map((u, i) => {
            const t = channelTheme[u.channel as ChannelKey];
            return (
              <Reveal key={u.title} delay={i * 100}>
                <div className="h-full rounded-3xl border border-line bg-surface p-8">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-ink"
                    style={{ background: tint(t.color, 16) }}
                  >
                    <t.icon size={13} style={{ color: t.color }} />
                    {t.label}
                  </span>
                  <h3 className="mt-5 text-xl font-bold leading-snug tracking-tight text-ink">
                    <span className="mr-2 text-accent">{i + 1}.</span>
                    {u.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{u.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Who can use */}
      <Section tone="soft">
        <SectionHeading title={home.who.title} text={home.who.text} />
        <ChipCloud items={home.who.items} />
        <Reveal className="mt-8">
          <Link href={ROUTES.industries} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
            Explore industry solutions <ArrowRight size={15} />
          </Link>
        </Reveal>
      </Section>

      {/* Plans */}
      <Section id="pricing">
        <SectionHeading title={home.plansIntro.title} text={home.plansIntro.text} center />
        <PlanCards plans={pricingPage.plans} />
        <Reveal className="mt-10 text-center">
          <Link
            href={ROUTES.pricing}
            className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {home.plansIntro.cta}
            <ArrowRight size={16} />
          </Link>
        </Reveal>
      </Section>

      {/* FAQ */}
      <Section tone="soft">
        <SectionHeading title={home.faqTitle} center />
        <FaqList faqs={home.faqs} />
      </Section>

      <CtaBand title={home.finalCta.title} text={home.finalCta.text} closing={home.finalCta.closing} />
    </>
  );
}
