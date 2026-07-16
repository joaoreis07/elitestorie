import { Star } from "lucide-react";
import { cn } from "@/app/components/ui/utils";

export function StarRating({
  rating,
  reviewCount,
  className,
}: {
  rating: number;
  reviewCount?: number;
  className?: string;
}) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex items-center gap-0.5" aria-label={`${rating} de 5`}>
        {Array.from({ length: 5 }).map((_, index) => {
          const filled = index < full || (index === full && hasHalf);
          return (
            <Star
              key={index}
              size={14}
              className={cn(
                filled ? "fill-amber-400 text-amber-400" : "fill-transparent text-zinc-300",
              )}
            />
          );
        })}
      </div>
      <span className="text-xs text-muted-foreground">
        {rating.toFixed(1)}
        {typeof reviewCount === "number" ? ` · ${reviewCount} avaliações` : null}
      </span>
    </div>
  );
}
