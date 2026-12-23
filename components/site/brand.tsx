import Image from "next/image";
import Link from "next/link";

export function Logo({ className }: { className?: string }) {
  return <Image src="/logo.svg" alt="" width={74} height={34} className={className} />;
}

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex shrink-0 items-center gap-3">
      <Logo className="h-8 w-auto" />
      <span className="leading-none">
        <span className="display block text-xl">Rahma</span>{" "}
        <span className="mt-0.5 block text-[0.8125rem] text-silver">Car Decor</span>
      </span>
    </Link>
  );
}
