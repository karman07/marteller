import { ReactNode } from "react";

type Variant = "primary" | "outline" | "cream" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--btn-bg,var(--text-primary))] text-[var(--btn-fg,var(--background))] hover:bg-[var(--btn-bg-hover,var(--accent))] shadow-[0_1px_2px_rgba(27,22,18,0.15)]",
  outline:
    "border border-[var(--btn-outline,var(--border))] text-[var(--btn-outline-fg,var(--text-primary))] hover:border-accent hover:text-accent hover:bg-accent-soft/40 bg-transparent",
  cream:
    "bg-paper text-accent hover:bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08)]",
  ghost: "text-ink-soft hover:text-ink",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  href,
  onClick,
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-[var(--btn-radius,9999px)] px-6 py-3 text-sm font-semibold tracking-tight transition-all duration-200 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
