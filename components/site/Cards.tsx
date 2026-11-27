import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { tint } from "./channelTheme";

type Item = { title: string; text: string };

export function FeatureCards({
  items,
  cols = 3,
}: {
  items: Item[];
  color?: string; // kept for call-site compatibility; palette rotates instead
  cols?: 2 | 3;
}) {
  return (
    <div className={`mt-12 grid gap-5 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % 3) * 80}>
          <div
            className={`pastel-${i % 4} pastel-card group h-full rounded-2xl border border-line/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(72,127,255,0.4)]`}
          >
            <span className="pastel-icon flex h-12 w-12 items-center justify-center rounded-full text-white shadow-sm">
              <Check size={20} strokeWidth={2.6} />
            </span>
            <h3 className="mt-5 text-lg font-bold tracking-tight text-ink">{item.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Steps({
  items,
  color = "var(--accent)",
}: {
  items: Item[];
  color?: string;
}) {
  return (
    <ol className="relative mt-12 grid gap-5 md:grid-cols-5">
      <div
        className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px md:block"
        style={{ background: `linear-gradient(90deg, transparent, ${tint(color, 50)}, transparent)` }}
      />
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 90}>
          <li className="relative h-full list-none rounded-3xl border border-line bg-surface p-6 text-ink">
            <span
              className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-lg font-black text-white"
              style={{ background: color }}
            >
              {i + 1}
            </span>
            <h3 className="mt-5 text-base font-bold tracking-tight text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

export function ChipCloud({ items }: { items: string[] }) {
  return (
    <div className="mt-10 flex flex-wrap gap-2.5">
      {items.map((label) => (
        <span
          key={label}
          className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {label}
        </span>
      ))}
    </div>
  );
}
