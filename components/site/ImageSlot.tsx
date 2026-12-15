import { ImageIcon } from "lucide-react";
import { siteImages, industryImage, type ImageSlotDef } from "@/lib/siteImages";

// Renders the configured image, or a quiet placeholder that reserves the
// exact space until one is added in lib/siteImages.ts.
export function ImageSlot({
  id,
  industry,
  label,
  className = "",
}: {
  id?: string;
  industry?: number;
  label?: string;
  className?: string;
}) {
  const def: ImageSlotDef | undefined =
    industry !== undefined ? industryImage(industry) : id ? siteImages[id] : undefined;
  if (!def) return null;
  const alt = def.src ? def.alt : (label ?? def.alt);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-line bg-cream-secondary ${className}`}
      style={{ aspectRatio: def.ratio }}
    >
      {def.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={def.src}
          alt={alt}
          loading={def.priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-dashed border-line-dark/30 text-ink-muted"
          role="img"
          aria-label={`Image placeholder: ${alt}`}
        >
          <ImageIcon size={22} strokeWidth={1.5} />
          <span className="px-4 text-center text-xs font-medium">{alt}</span>
          <span className="text-[11px] opacity-70">{def.hint}</span>
        </div>
      )}
    </div>
  );
}
