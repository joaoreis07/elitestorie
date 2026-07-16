import { Skeleton } from "@/app/components/ui/skeleton";

export function ProductSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-white p-3">
      <Skeleton className="aspect-[1/0.82] w-full rounded-xl" />
      <div className="space-y-3 p-2 pt-4">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-5 w-24" />
        <div className="flex justify-between gap-2 pt-1">
          <Skeleton className="h-7 w-24 rounded-full" />
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <ProductSkeleton key={index} />
      ))}
    </div>
  );
}
