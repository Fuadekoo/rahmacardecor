import { Skeleton } from "@/components/ui/skeleton";
import { productGrid } from "./cards";

export function ProductGridSkeleton() {
  return (
    <div role="status" aria-label="Loading">
      <Skeleton className="mb-20 h-16 w-full" />
      <div className={productGrid}>
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i}>
            <Skeleton className="aspect-4/5 w-full" />
            <Skeleton className="mt-4 h-5 w-3/4" />
            <Skeleton className="mt-2 h-4 w-1/3" />
          </div>
        ))}
      </div>
    </div>
  );
}
