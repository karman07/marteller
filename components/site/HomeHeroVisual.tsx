import { channelTheme } from "./channelTheme";

const rows = [
  { key: "whatsapp", reply: "“Interested, please share details”", outcome: "Marked as lead" },
  { key: "sms", reply: "“YES, call me with more info”", outcome: "Marked as lead" },
  { key: "email", reply: "“Is it available in red?”", outcome: "Personalised reply ready" },
] as const;

export function HomeHeroVisual() {
  return (
    <div className="mx-auto w-full max-w-[500px] rounded-xl border border-line bg-surface-2 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-20px_rgba(15,23,42,0.2)]">
      <div className="border-b border-line px-5 py-4">
        <p className="text-sm font-semibold text-ink">What happens after you send</p>
        <p className="text-xs text-ink-muted">Customer replies, handled by AI</p>
      </div>
      <ul className="divide-y divide-line">
        {rows.map((r) => {
          const t = channelTheme[r.key];
          return (
            <li key={r.key} className="flex items-center gap-4 px-5 py-4">
              <t.icon size={18} className="shrink-0 text-ink-soft" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-ink-muted">{t.label}</p>
                <p className="mt-0.5 truncate text-sm text-ink">{r.reply}</p>
              </div>
              <span className="shrink-0 rounded-md bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
                {r.outcome}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
