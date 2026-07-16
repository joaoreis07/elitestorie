import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/app/components/ui/utils";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-white/70 px-6 py-16 text-center",
        className,
      )}
    >
      <div className="grid size-14 place-items-center rounded-2xl bg-secondary text-muted-foreground">
        <Icon size={22} strokeWidth={1.5} />
      </div>
      <h3 className="mt-5 font-[Roboto_Slab] text-2xl tracking-[-0.02em]">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
