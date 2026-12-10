import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

export function BrandLogo({ className, compact = false }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-bold tracking-tight text-content-inverse shadow-xs"
        aria-hidden
      >
        ED
      </span>
      {!compact && (
        <span className="flex items-center gap-1.5 leading-none">
          <span className="text-lg font-bold tracking-tight text-content-primary">
            ExpatDE
          </span>
          <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[11px] font-semibold text-primary">
            Career
          </span>
        </span>
      )}
    </span>
  );
}
