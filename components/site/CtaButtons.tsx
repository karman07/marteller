"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { ROUTES } from "@/lib/siteContent";

type Pair = "start-demo" | "start-talk" | "talk-demo";

// Primary CTAs on the marketing site. "Get Started" opens the signup modal
// (or the dashboard when already signed in); the others go to /contact.
export function CtaButtons({
  pair = "start-demo",
  dark = false,
  center = false,
}: {
  pair?: Pair;
  dark?: boolean;
  center?: boolean;
}) {
  const { user, openLoginModal } = useAuth();

  const primary = {
    label: pair === "talk-demo" ? "Talk to Our Team" : "Get Started",
    href: pair === "talk-demo" ? ROUTES.contact : user ? "/dashboard" : undefined,
    onClick: pair === "talk-demo" || user ? undefined : openLoginModal,
  };
  const secondary = {
    label: pair === "start-talk" ? "Talk to Our Team" : "Book a Demo",
    href: ROUTES.contact,
  };

  return (
    <div className={`flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""}`}>
      <Button
        href={primary.href}
        onClick={primary.onClick}
        variant={dark ? "cream" : "primary"}
        className="px-7 py-3.5 text-[15px]"
      >
        {primary.label}
        <ArrowRight size={16} />
      </Button>
      <Button
        href={secondary.href}
        variant="outline"
        className={`px-7 py-3.5 text-[15px] ${
          dark ? "border-paper/30 text-paper hover:border-paper hover:text-paper" : ""
        }`}
      >
        {secondary.label}
      </Button>
    </div>
  );
}
