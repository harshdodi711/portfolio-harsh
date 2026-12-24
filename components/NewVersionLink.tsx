import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Sends visitors of the classic site to the redesign at /new. */
export default function NewVersionLink() {
  return (
    <Link
      href="/new"
      prefetch={false}
      className="absolute right-4 top-2 z-40 inline-flex min-h-9 items-center gap-2 rounded-full bg-[#ffb800] px-4 text-sm font-semibold text-[#0b0b0c] shadow-lg transition-colors hover:bg-[#ffc93d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:fixed md:right-6 md:top-5 md:min-h-11 md:px-5"
    >
      See the new version
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
