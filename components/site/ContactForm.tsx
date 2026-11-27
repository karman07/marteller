"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { submitEnquiry } from "@/lib/enquiry";
import { home } from "@/lib/siteContent";

const field =
  "w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-accent";

export function ContactForm() {
  const [kind, setKind] = useState<"enquiry" | "demo">("demo");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();

    setLoading(true);
    try {
      await submitEnquiry({
        name: get("name"),
        companyName: get("company") || undefined,
        email: get("email"),
        phone: get("phone") || undefined,
        industry: get("industry") || undefined,
        message: get("message") || undefined,
        website: get("website") || undefined,
        kind,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-xl border border-line bg-surface-2 p-10 text-center">
        <CheckCircle2 size={44} className="mx-auto text-accent" />
        <h3 className="mt-5 text-2xl font-bold tracking-tight text-ink">Thanks, we&apos;ve got your details.</h3>
        <p className="mt-2 text-ink-soft">Our team will get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-line bg-surface-2 p-6 sm:p-8">
      <div className="inline-flex rounded-[12px] border border-line bg-cream p-1 text-sm font-semibold">
        {(
          [
            ["demo", "Book a Demo"],
            ["enquiry", "Talk to Our Team"],
          ] as const
        ).map(([k, label]) => (
          <button
            type="button"
            key={k}
            onClick={() => setKind(k)}
            className={`rounded-[8px] px-4 py-2 transition-colors ${
              kind === k ? "bg-accent text-white" : "text-ink-soft hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your name *" className={field} autoComplete="name" />
        <input name="company" placeholder="Business name" className={field} autoComplete="organization" />
        <input name="email" type="email" required placeholder="Email address *" className={field} autoComplete="email" />
        <input name="phone" type="tel" placeholder="Phone number" className={field} autoComplete="tel" />
        <select name="industry" defaultValue="" className={`${field} sm:col-span-2`}>
          <option value="">Industry or business type</option>
          {home.who.items.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us a little about your business and how you communicate with customers"
          className={`${field} sm:col-span-2`}
        />
        {/* Honeypot — hidden from people. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </div>

      {error && <p className="mt-4 text-sm font-medium text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 inline-flex items-center gap-2 rounded-[10px] bg-accent px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-accent-light disabled:opacity-60"
      >
        {loading ? "Sending…" : kind === "demo" ? "Book Your Demo" : "Talk to Our Team"}
        <Send size={15} />
      </button>
    </form>
  );
}
