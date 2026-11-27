import { channelTheme, type ChannelKey } from "./channelTheme";

// Illustrative "reply -> outcome" card shown beside each channel hero.
const demo: Record<ChannelKey, { from: string; sent: string; reply: string; outcome: string }> = {
  whatsapp: {
    from: "Your campaign",
    sent: "Festive offer: 20% off this week only. Reply to know more.",
    reply: "Yes, interested. Can you share the details?",
    outcome: "Marked as a potential lead",
  },
  sms: {
    from: "Your campaign",
    sent: "New launch is live. Reply YES for details and offers.",
    reply: "YES, please call me with more info",
    outcome: "Marked as a potential lead",
  },
  email: {
    from: "Customer reply",
    sent: "Do you have this in another colour?",
    reply: "Yes, it's available in red, blue and black. Want me to reserve one for you?",
    outcome: "Reply prepared from your business database",
  },
};

export function ChannelVisual({ channel }: { channel: ChannelKey }) {
  const t = channelTheme[channel];
  const d = demo[channel];
  const Icon = t.icon;

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-line bg-surface-2 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.18)]">
      <div className="flex items-center gap-3 border-b border-line px-5 py-4">
        <Icon size={18} className="text-ink-soft" />
        <div>
          <p className="text-sm font-semibold text-ink">{t.label}</p>
          <p className="text-xs text-ink-muted">{d.from}</p>
        </div>
      </div>
      <div className="space-y-3 p-5">
        <div className="max-w-[88%] rounded-lg bg-cream-secondary px-4 py-3 text-sm leading-relaxed text-ink">
          {d.sent}
        </div>
        <div className="ml-auto max-w-[88%] rounded-lg bg-accent px-4 py-3 text-sm leading-relaxed text-white">
          {d.reply}
        </div>
      </div>
      <div className="border-t border-line px-5 py-3.5">
        <p className="text-xs font-medium text-ink-soft">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
          {d.outcome}
        </p>
      </div>
    </div>
  );
}
