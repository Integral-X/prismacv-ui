import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
  onDark?: boolean;
}

/**
 * ExpatDE masthead wordmark — mirrors expatde.com's exact Schibsted Grotesk
 * wordmark with the German-flag "DE" treatment and a subtle Career label.
 */
export function BrandLogo({
  className,
  compact = false,
  onDark = false,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span
        className={cn(
          "masthead-wordmark text-[1.45rem] leading-none sm:text-[1.55rem]",
          onDark ? "text-content-inverse" : "text-content-primary"
        )}
      >
        Expat
        <span className={cn("flag-de", onDark && "flag-de--on-dark")}>DE</span>
      </span>
      {!compact && (
        <span
          className={cn(
            "meta-tech border-l pl-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em]",
            onDark
              ? "border-content-inverse/20 text-content-inverse/70"
              : "border-border-strong text-primary"
          )}
        >
          Career
        </span>
      )}
    </span>
  );
}
