import { StarIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/** Shows real reviews only. Without a rating it says so instead of inventing one. */
export function RatingStars({ rating, className }: { rating?: { value: number; count: number }; className?: string }) {
  const value = rating?.value ?? 0;
  return (
    <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1", className)}>
      <div className="flex" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => {
          const fill = Math.max(0, Math.min(1, value - i));
          return (
            <span key={i} className="relative size-4">
              <StarIcon className="absolute inset-0 size-4 text-line" fill="currentColor" strokeWidth={0} />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <StarIcon className="size-4 text-[#F4B400]" fill="currentColor" strokeWidth={0} />
              </span>
            </span>
          );
        })}
      </div>
      <span className="text-[13px] text-ink-muted">
        {rating ? (
          <>
            <span className="font-semibold text-ink">{rating.value.toFixed(1)}</span>
            <span className="sr-only"> de 5,</span> ({rating.count})
          </>
        ) : (
          "Sin reseñas aún"
        )}
      </span>
    </div>
  );
}
