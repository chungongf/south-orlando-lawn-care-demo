import Link from "next/link";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Ready for a freshly maintained South Orlando yard?",
  body = "Request a free on-site estimate or call to talk through mowing, landscaping, and cleanup needs.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-turf">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-12 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl text-white">
          <h2 className="font-display text-2xl font-bold md:text-3xl">{title}</h2>
          <p className="mt-2 text-white/85">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/estimate/"
            className="tap-target inline-flex items-center justify-center rounded-full bg-amber px-5 font-semibold text-white hover:bg-amber-hover"
          >
            Get a Free Estimate
          </Link>
          <a
            href={`tel:${site.phoneTel}`}
            className="tap-target inline-flex items-center justify-center rounded-full border border-white/30 px-5 font-semibold text-white hover:bg-white/10"
          >
            Call {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
