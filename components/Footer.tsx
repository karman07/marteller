import Link from "next/link";
import { Container } from "./ui/Container";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Channels",
    links: [
      { label: "WhatsApp Messaging", href: "/whatsapp" },
      { label: "Bulk SMS", href: "/sms" },
      { label: "Bulk Email", href: "/email" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Industry Solutions", href: "/industries" },
      { label: "Pricing & Plans", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

export function Footer() {
  return (
    <footer id="footer" className="border-t border-line bg-cream-secondary/50">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              Bulk WhatsApp, SMS and Email messaging with AI that helps you answer
              enquiries and identify interested customers.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-soft transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-line pt-8 text-sm text-ink-soft">
          © 2026 Martellar. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
