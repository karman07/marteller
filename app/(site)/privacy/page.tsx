import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { privacyPage as c } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Martellar",
  description: c.intro[0],
};

export default function Page() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <Container>
        <article className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">{c.h1}</h1>
          <p className="mt-3 text-sm font-medium text-ink-muted">Last Updated: {c.lastUpdated}</p>
          <div className="mt-8 space-y-4 text-lg leading-relaxed text-ink-soft">
            {c.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {c.sections.map((s, i) => (
            <section key={s.title} className="mt-12">
              <h2 className="text-2xl font-bold tracking-tight text-ink">
                <span className="mr-2 text-accent">{i + 1}.</span>
                {s.title}
              </h2>
              <div className="mt-4 space-y-4 leading-relaxed text-ink-soft">
                {s.blocks.map((b, j) => (
                  <div key={j}>
                    {"h" in b && b.h && <h3 className="mb-2 mt-2 text-lg font-bold text-ink">{b.h}</h3>}
                    <p>{b.p}</p>
                    {"list" in b && b.list && (
                      <ul className="mt-3 list-disc space-y-1.5 pl-6 marker:text-accent">
                        {b.list.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}

          <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-surface-2">
            {c.contact.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:gap-6">
                <dt className="w-44 shrink-0 text-sm font-semibold text-ink">{k}</dt>
                <dd className="text-ink-soft">{v}</dd>
              </div>
            ))}
          </dl>
        </article>
      </Container>
    </section>
  );
}
