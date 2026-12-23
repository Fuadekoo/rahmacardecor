import { cn } from "@/lib/utils";

export function Stitch({ className, onLoad = false }: { className?: string; onLoad?: boolean }) {
  return (
    <div aria-hidden="true" className={cn("overflow-hidden", className)}>
      <div className={onLoad ? "sew-in" : "sew-on-scroll"}>
        <div className="stitch" />
      </div>
    </div>
  );
}

/** A double-stitched seam that joins a dark panel to a light one. */
export function Seam() {
  return (
    <div aria-hidden="true" className="relative z-10 h-0">
      <Stitch className="absolute inset-x-0 -top-3" />
      <Stitch className="absolute inset-x-0 top-2" />
    </div>
  );
}
