"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export function ErrorMessage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="wrap-page py-28 text-center">
      <h1 className="display text-4xl">This page didn&apos;t load</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-steel">Something went wrong on our side. Try again, and if it keeps happening come back in a few minutes.</p>
      <Button size="xl" className="mt-8" onClick={() => retry()}>Try again</Button>
    </div>
  );
}
