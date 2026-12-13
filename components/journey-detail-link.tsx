import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function JourneyDetailLink({
  href,
  label,
}: Readonly<{ href: string; label: string }>) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-black/84 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
    >
      Lire le détail<span className="sr-only"> : {label}</span>
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition group-hover:translate-x-0.5"
      />
    </Link>
  );
}
