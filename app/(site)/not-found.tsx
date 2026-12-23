import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="wrap-page py-28 text-center">
      <h1 className="display text-4xl sm:text-5xl">This page isn&apos;t here</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-steel">It may have moved, or the item is no longer listed.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="xl"><Link href="/products">Browse products</Link></Button>
        <Button asChild size="xl" variant="outline"><Link href="/">Go to the homepage</Link></Button>
      </div>
    </div>
  );
}
