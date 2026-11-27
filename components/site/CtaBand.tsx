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
          <div className="rounded-2xl bg-panel px-6 py-16 text-center sm:px-16 sm:py-20">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight text-paper sm:text-4xl">
                {title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-paper/75">{text}</p>
              {closing && <p className="mt-3 text-base font-medium text-paper/90">{closing}</p>}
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
