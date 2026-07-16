import { STATUS_LABELS } from "@/app/lib/constants";
import type { ProductStatus } from "@/app/types";
import { cn } from "@/app/components/ui/utils";

const styles: Record<ProductStatus, string> = {
  available: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  on_order: "bg-amber-50 text-amber-900 ring-amber-200",
  unavailable: "bg-rose-50 text-rose-800 ring-rose-200",
};

export function StatusBadge({
  status,
  className,
}: {
  status: ProductStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-[DM_Mono] text-[10px] uppercase tracking-[0.08em] ring-1 ring-inset",
        styles[status],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {STATUS_LABELS[status]}
    </span>
  );
}
