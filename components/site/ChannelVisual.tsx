import { CheckCheck, Sparkles, UserCheck } from "lucide-react";
import { channelTheme, tint, type ChannelKey } from "./channelTheme";

// Illustrative "reply -> AI outcome" card shown beside each channel hero.
const demo: Record<ChannelKey, { from: string; sent: string; reply: string; outcome: string; outcomeIcon: "lead" | "ai" }> = {
  whatsapp: {
    from: "Your campaign",
    sent: "Festive offer: 20% off this week only. Reply to know more!",
    reply: "Yes, interested. Can you share the details?",
    outcome: "Marked as a potential lead",
    outcomeIcon: "lead",
  },
  sms: {
    from: "Your campaign",
    sent: "New launch is live. Reply YES for details and offers.",
    reply: "YES, please call me with more info",
    outcome: "Marked as a potential lead",
    outcomeIcon: "lead",
  },
  email: {
    from: "Customer reply",
    sent: "Do you have this in another colour?",
    reply: "Yes, it's available in red, blue and black. Want me to reserve one for you?",
    outcome: "Reply prepared from your business database",
    outcomeIcon: "ai",
  },
};

export function ChannelVisual({ channel }: { channel: ChannelKey }) {
  const t = channelTheme[channel];
  const d = demo[channel];
  const Icon = t.icon;
  const Outcome = d.outcomeIcon === "lead" ? UserCheck : Sparkles;

  return (
    <div className="relative mx-auto w-full max-w-md animate-float">
      <div
        className="absolute -inset-6 -z-10 rounded-[2.5rem] blur-2xl"
        style={{ background: tint(t.color, 22) }}
      />
      <div className="rounded-[1.75rem] border border-line bg-surface-2 p-5 shadow-[0_30px_60px_-28px_rgba(27,22,18,0.3)] sm:p-6">
        <div className="flex items-center gap-3 border-b border-line pb-4">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full text-white"
            style={{ background: t.color }}
          >
            <Icon size={19} />
          </span>
          <div>
            <p className="text-sm font-bold text-ink">{t.label}</p>
            <p className="text-xs text-ink-soft">{d.from}</p>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-line bg-cream px-4 py-3 text-sm leading-relaxed text-ink">
            {d.sent}
          </div>
          <div
            className="ml-auto max-w-[88%] rounded-2xl rounded-tr-md px-4 py-3 text-sm leading-relaxed text-white"
            style={{ background: t.color }}
          >
            {d.reply}
            <CheckCheck size={14} className="ml-1.5 inline opacity-80" />
          </div>
        </div>

        <div
          className="mt-5 flex items-center gap-3 rounded-2xl px-4 py-3"
          style={{ background: tint(t.color, 14) }}
        >
          <Outcome size={18} style={{ color: t.color }} />
          <p className="text-sm font-semibold text-ink">{d.outcome}</p>
        </div>
      </div>
    </div>
  );
}
