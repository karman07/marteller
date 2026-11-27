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
import { ImageSlot } from "@/components/site/ImageSlot";
import { channelTheme, type ChannelKey } from "@/components/site/channelTheme";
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
        visual={<ImageSlot id="home-hero" />}
      >
        <p>{home.intro}</p>
      </PageHero>

      {/* Sending is just the beginning */}
      <Section tone="soft">
        <SectionHeading title={home.beginning.title} />
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
            {home.beginning.paragraphs.map((p) => (
              <Reveal key={p}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <ImageSlot id="home-beginning" />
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
                  className="group flex h-full flex-col rounded-xl border border-line bg-surface-2 p-7 transition-colors hover:border-accent/40"
                >
                  <t.icon size={22} className="text-accent" />
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">{ch.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">{ch.text}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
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
              <div className="h-full rounded-xl border border-line-dark bg-panel-soft p-6 sm:p-8">
                <ImageSlot id={i === 0 ? "home-ai-email" : "home-ai-leads"} className="mb-6 !border-line-dark !bg-panel" />
                <span className="text-sm font-semibold tabular-nums text-accent-light">{item.n}</span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-paper">{item.title}</h3>
                <p className="mt-2 font-medium text-paper/90">{item.tagline}</p>
                <p className="mt-4 leading-relaxed text-paper/75">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <Link
            href={ROUTES.faq}
            className="inline-flex items-center gap-2 rounded-lg bg-paper px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white"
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
                <div className="h-full rounded-xl border border-line bg-surface-2 p-5">
                  <ImageSlot id={`home-usecase-${u.channel}`} className="mb-5" />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    <t.icon size={14} />
                    {t.label}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-ink">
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
            className="inline-flex items-center gap-2 rounded-lg border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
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
