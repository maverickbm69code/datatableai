import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * The DaTable mark. Two files are used so the black part of the logo turns
 * white on dark backgrounds while the brand blue stays untouched. WebP files
 * sized for 1x and 2x screens (the PNG originals stay for structured data).
 */
export function DatableGlyph({ className }: { className?: string }) {
  const alt = useLang() === "en" ? "DaTable logo" : "Logo DaTable";
  return (
    <span className={cn("block shrink-0", className)}>
      <img
        src="/logo-mark-72.webp"
        srcSet="/logo-mark-72.webp 1x, /logo-mark-144.webp 2x"
        alt={alt}
        width={72}
        height={72}
        decoding="async"
        className="h-full w-full object-contain dark:hidden"
      />
      <img
        src="/logo-mark-dark-72.webp"
        srcSet="/logo-mark-dark-72.webp 1x, /logo-mark-dark-144.webp 2x"
        alt={alt}
        width={72}
        height={72}
        decoding="async"
        className="hidden h-full w-full object-contain dark:block"
      />
    </span>
  );
}

type DatableWordmarkProps = {
  className?: string;
  tone?: "light" | "band";
};

export function DatableWordmark({ className, tone = "light" }: DatableWordmarkProps) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <DatableGlyph className="h-9 w-9" />
      <span
        className={cn(
          "font-display text-[19px] font-bold tracking-[-0.035em]",
          tone === "band" ? "text-band-foreground" : "text-foreground",
        )}
      >
        DaTable
      </span>
    </span>
  );
}
