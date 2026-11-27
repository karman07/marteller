import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import { CtaButtons } from "./CtaButtons";

export function CtaBand({
  title,
  text,
  closing,
  pair = "start-demo",
}: {
  title: string;
  text: string;
  closing?: string;
  pair?: "start-demo" | "start-talk" | "talk-demo";
}) {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-panel px-6 py-16 text-center sm:px-16 sm:py-20">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full blur-3xl" style={{ background: "color-mix(in srgb, var(--ch-sms) 25%, transparent)" }} />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-balance text-3xl font-black leading-tight tracking-tight text-paper sm:text-5xl">
                {title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-paper/75">{text}</p>
              {closing && <p className="mt-3 text-base font-semibold text-accent-light">{closing}</p>}
              <div className="mt-9">
                <CtaButtons pair={pair} dark center />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
