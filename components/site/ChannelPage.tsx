import { Reveal } from "@/components/Reveal";
import type { ChannelPageContent } from "@/lib/siteContent";
import { PageHero } from "./PageHero";
import { Section, SectionHeading } from "./Section";
import { FeatureCards, Steps, ChipCloud } from "./Cards";
import { FaqList } from "./FaqList";
import { CtaBand } from "./CtaBand";
import { CtaButtons } from "./CtaButtons";
import { channelTheme, tint } from "./channelTheme";
import { ChannelVisual } from "./ChannelVisual";

export function ChannelPage({ c }: { c: ChannelPageContent }) {
  const theme = channelTheme[c.key];
  const Icon = theme.icon;

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.h1}
        actions={<CtaButtons />}
        visual={<ChannelVisual channel={c.key} />}
      >
        <span
          className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-2xl"
          style={{ background: tint(theme.color, 16), color: theme.color }}
        >
          <Icon size={24} />
        </span>
        {c.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </PageHero>

      {c.sections.map((s, i) => {
        const dark = s.layout === "steps";
        return (
          <Section key={s.id} id={s.id} tone={dark ? "dark" : i % 2 === 1 ? "soft" : "base"}>
            <SectionHeading title={s.title} text={s.text} dark={dark} />
            {s.layout === "cards" && <FeatureCards items={s.items} color={theme.color} />}
            {s.layout === "steps" && <Steps items={s.items} color={theme.color} />}
          </Section>
        );
      })}

      {c.email && (
        <>
          <Section tone="soft">
            <SectionHeading title={c.email.reply.title} text={c.email.reply.text} />
            <FeatureCards items={c.email.reply.points} color={theme.color} />
          </Section>

          <Section>
            <SectionHeading title={c.email.examples.title} text={c.email.examples.text} />
            <div className="mt-12 space-y-4">
              {c.email.examples.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 60}>
                  <div className="grid gap-4 rounded-3xl border border-line bg-surface p-6 sm:grid-cols-[1fr_1.2fr] sm:p-8">
                    <div className="flex items-start gap-3">
                      <span
                        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black text-white"
                        style={{ background: theme.color }}
                      >
                        {i + 1}
                      </span>
                      <p className="text-lg font-bold leading-snug tracking-tight text-ink">
                        “{item.title}”
                      </p>
                    </div>
                    <p className="text-[15px] leading-relaxed text-ink-soft">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10 max-w-3xl">
              <h3 className="text-2xl font-black tracking-tight text-ink">{c.email.examples.closingTitle}</h3>
              <p className="mt-2 text-lg leading-relaxed text-ink-soft">{c.email.examples.closingText}</p>
            </Reveal>
          </Section>

          <Section tone="soft">
            <SectionHeading title={c.email.benefits.title} text={c.email.benefits.text} />
            <ChipCloud items={c.email.benefits.items} />
          </Section>
        </>
      )}

      <Section>
        <SectionHeading title={c.faqTitle} center />
        <FaqList faqs={c.faqs} />
      </Section>

      <CtaBand title={c.finalCta.title} text={c.finalCta.text} />
    </>
  );
}
