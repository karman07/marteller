import { ChevronDown } from "lucide-react";

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto mt-10 max-w-3xl divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface-2">
      {faqs.map((f, i) => (
        <details key={f.q} className="group px-6 py-5 sm:px-8">
          <summary className="flex cursor-pointer items-start justify-between gap-4 text-left">
            <span className="text-base font-semibold text-ink sm:text-lg">
              <span className="mr-2 text-accent">{String(i + 1).padStart(2, "0")}</span>
              {f.q}
            </span>
            <ChevronDown
              size={20}
              className="faq-chevron mt-1 shrink-0 text-ink-soft transition-transform"
            />
          </summary>
          <p className="mt-3 pr-8 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
