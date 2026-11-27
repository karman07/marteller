import { Reveal } from "@/components/Reveal";

type Item = { title: string; text: string };

export function FeatureCards({
  items,
  cols = 3,
}: {
  items: Item[];
  color?: string; // kept for call-site compatibility
  cols?: 2 | 3;
}) {
  return (
    <div className={`mt-12 grid gap-4 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % 3) * 60}>
          <div className="h-full rounded-xl border border-line bg-surface-2 p-6 transition-colors hover:border-accent/40">
            <h3 className="text-base font-semibold tracking-tight text-ink">{item.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Steps({
  items,
}: {
  items: Item[];
  color?: string;
}) {
  return (
    <ol className="mt-12 grid gap-4 md:grid-cols-5">
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 70}>
          <li className="h-full list-none rounded-xl border border-line bg-surface-2 p-6">
            <span className="text-sm font-semibold tabular-nums text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-base font-semibold tracking-tight text-ink">{item.title}</h3>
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
          className="rounded-md border border-line bg-surface-2 px-3.5 py-2 text-sm font-medium text-ink-soft"
        >
          {label}
        </span>
      ))}
    </div>
  );
}
