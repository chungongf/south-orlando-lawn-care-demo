import Link from "next/link";
import { site } from "@/lib/site";

export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-turf/10 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(17,24,39,0.08)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2">
        <a
          href={`tel:${site.phoneTel}`}
          className="tap-target inline-flex items-center justify-center rounded-xl bg-turf px-3 text-sm font-semibold text-white"
        >
          Call {site.phoneDisplay}
        </a>
        <Link
          href="/estimate/"
          className="tap-target inline-flex items-center justify-center rounded-xl bg-amber px-3 text-sm font-semibold text-white"
        >
          Free Estimate
        </Link>
      </div>
    </div>
  );
}
