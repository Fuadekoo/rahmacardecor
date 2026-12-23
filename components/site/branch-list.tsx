"use client";

import { LocateFixed, MapPin, Navigation, Phone } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { directionsUrl, distanceKm, formatDistance, type Point } from "@/lib/branches";
import { phoneHref } from "@/lib/format";
import type { Branch } from "@/lib/types";
import { cn } from "@/lib/utils";

/** A branch with its order link already prepared on the server. */
export type BranchOption = Branch & { orderUrl: string | null };

function useNearest(branches: BranchOption[]) {
  const [here, setHere] = useState<Point>();
  const [status, setStatus] = useState<"idle" | "locating" | "failed">("idle");

  function locate() {
    if (!("geolocation" in navigator)) return setStatus("failed");
    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setHere({ lat: coords.latitude, lng: coords.longitude });
        setStatus("idle");
      },
      () => setStatus("failed"),
      { timeout: 10_000, maximumAge: 5 * 60_000 },
    );
  }

  const sorted = branches
    .map((branch) => ({ branch, km: here && branch.location ? distanceKm(here, branch.location) : null }))
    // Branches without a map pin keep their usual order after the measured ones.
    .sort((a, b) => (a.km ?? Infinity) - (b.km ?? Infinity) || 0);
  return { sorted: here ? sorted : branches.map((branch) => ({ branch, km: null })), status, located: !!here, locate };
}

export function BranchList({ branches, orderLabel, compact = false }: { branches: BranchOption[]; orderLabel: string; compact?: boolean }) {
  const { sorted, status, located, locate } = useNearest(branches);
  const canMeasure = branches.filter((b) => b.location).length > 1;

  return (
    <div>
      {canMeasure && (
        <div className="mb-6">
          <Button type="button" size="xl" onClick={locate} disabled={status === "locating"}>
            <LocateFixed aria-hidden="true" /> {status === "locating" ? "Finding you…" : "Find my nearest branch"}
          </Button>
          <p role="status" className={cn("mt-3 text-sm", status === "failed" ? "text-destructive" : "text-steel")}>
            {status === "failed"
              ? "We couldn't get your location. Allow it in your browser, or choose a branch below."
              : located
                ? "Sorted by distance from you, in a straight line."
                : "Your location is only used on this device to sort the list."}
          </p>
        </div>
      )}
      <ol className={cn("grid gap-4", !compact && "md:grid-cols-2 lg:grid-cols-3")}>
        {sorted.map(({ branch, km }, i) => {
          const nearest = km !== null && i === 0;
          const address = [branch.address, branch.city].filter(Boolean).join(", ");
          return (
            <li key={branch.id} className={cn("flex flex-col rounded-sm border bg-card p-5 sm:p-6", nearest && "pop-in border-brand ring-2 ring-brand")}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="display text-xl">{branch.name}</h3>
                {nearest && <span className="shrink-0 rounded-sm bg-brand px-2 py-1 text-xs font-semibold text-ink">Nearest to you</span>}
              </div>
              {address && (
                <p className="mt-3 flex gap-2 text-steel"><MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" /> {address}</p>
              )}
              {branch.landmark && <p className="mt-1 pl-6 text-sm text-steel">{branch.landmark}</p>}
              {km !== null && <p className="mt-2 pl-6 text-sm font-medium">{formatDistance(km)}</p>}
              {!compact && branch.hours.length > 0 && (
                <ul className="mt-3 pl-6 text-sm text-steel">
                  {branch.hours.map(({ label, value }) => <li key={label}>{label}, {value}</li>)}
                </ul>
              )}
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <Button asChild variant="accent">
                  {branch.orderUrl ? (
                    <a href={branch.orderUrl} target="_blank" rel="noopener noreferrer" aria-label={`${orderLabel}: ${branch.name}`}>{orderLabel}</a>
                  ) : (
                    <Link href={`/contact?topic=${encodeURIComponent(`${branch.name} branch`)}`}>Send an inquiry</Link>
                  )}
                </Button>
                <Button asChild variant="outline">
                  <a href={directionsUrl(branch)} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${branch.name}`}><Navigation aria-hidden="true" /> Directions</a>
                </Button>
                {branch.phone && (
                  <Button asChild variant="outline">
                    <a href={phoneHref(branch.phone)} aria-label={`Call ${branch.name}`}><Phone aria-hidden="true" /> Call</a>
                  </Button>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function BranchPicker({ branches, trigger, title }: { branches: BranchOption[]; trigger: ReactNode; title: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto p-5 sm:max-w-lg sm:p-7">
        <DialogTitle className="display pr-8 text-2xl">Choose a branch</DialogTitle>
        <DialogDescription className="mt-2 mb-6 text-base">{title}</DialogDescription>
        <BranchList branches={branches} orderLabel="Order on WhatsApp" compact />
      </DialogContent>
    </Dialog>
  );
}
