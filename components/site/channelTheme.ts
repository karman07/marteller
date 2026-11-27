import { Mail, MessageCircle, MessageSquareText, type LucideIcon } from "lucide-react";

export type ChannelKey = "whatsapp" | "sms" | "email";

export const channelTheme: Record<
  ChannelKey,
  { icon: LucideIcon; color: string; label: string }
> = {
  whatsapp: { icon: MessageCircle, color: "var(--ch-whatsapp)", label: "WhatsApp" },
  sms: { icon: MessageSquareText, color: "var(--ch-sms)", label: "SMS" },
  email: { icon: Mail, color: "var(--ch-email)", label: "Email" },
};

// Soft tinted background derived from a channel color.
export function tint(color: string, pct = 14) {
  return `color-mix(in srgb, ${color} ${pct}%, transparent)`;
}
