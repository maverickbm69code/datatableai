import { cn } from "@/lib/utils";

/** Logo DaTable : pictogramme + nom. */
export function Wordmark({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <img src="/logo-mark-144.png" alt="" width={36} height={36} className="h-9 w-9 shrink-0" decoding="async" />
      <span
        className={cn(
          "font-display text-[21px] font-bold tracking-[-0.035em]",
          tone === "light" ? "text-white" : "text-navy",
        )}
      >
        DaTable
      </span>
    </span>
  );
}
