import { Sparkles, UserCheck } from "lucide-react";
import { channelTheme, tint } from "./channelTheme";

const rows = [
  { key: "whatsapp", reply: "“Interested, please share details”", outcome: "Marked as lead", icon: UserCheck },
  { key: "sms", reply: "“YES, call me with more info”", outcome: "Marked as lead", icon: UserCheck },
  { key: "email", reply: "“Is it available in red?”", outcome: "Personalised reply ready", icon: Sparkles },
] as const;

export function HomeHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] animate-float">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent-soft/70 blur-2xl" />
      <div className="rounded-[1.75rem] border border-line bg-surface-2 p-5 shadow-[0_30px_60px_-24px_rgba(27,22,18,0.28)] sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-ink">What happens after you send</p>
            <p className="text-xs text-ink-soft">Replies, understood by AI</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" />
            AI
          </span>
        </div>

        <div className="mt-5 space-y-3">
          {rows.map((r) => {
            const t = channelTheme[r.key];
            return (
              <div key={r.key} className="rounded-2xl border border-line bg-cream/70 p-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full text-white"
                    style={{ background: t.color }}
                  >
                    <t.icon size={15} />
                  </span>
                  <span className="text-sm font-bold text-ink">{t.label}</span>
                </div>
                <p className="mt-2.5 text-sm text-ink-soft">{r.reply}</p>
                <p
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-ink"
                  style={{ background: tint(t.color, 16) }}
                >
                  <r.icon size={13} style={{ color: t.color }} />
                  {r.outcome}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
