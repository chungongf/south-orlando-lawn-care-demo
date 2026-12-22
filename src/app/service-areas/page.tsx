import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { withBasePath } from "@/lib/base-path";
import { pageMetadata } from "@/lib/metadata";
import { serviceAreas, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Service Areas | South Orlando, Hunter's Creek, Meadow Woods & Kissimmee",
  description:
    "Lawn care and landscaping service-area overview for South Orlando, Hunter's Creek, Meadow Woods, Kissimmee, Williamsburg, and Lake Nona.",
  path: "/service-areas/",
});

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Service areas"
        title="South Orlando neighborhoods and nearby communities"
        body="This demonstration concept highlights South Orlando, Hunter's Creek, Meadow Woods, Kissimmee, Williamsburg, and Lake Nona. Confirm current coverage with the business."
        image="/images/service-areas.webp"
        imageAlt="Illustrative Florida residential lawn and home"
      />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            {serviceAreas.map((area) => (
              <article key={area.name} className="rounded-3xl bg-white p-5 shadow-sm">
                <h2 className="font-display text-2xl font-bold text-turf">{area.name}</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {area.zips.map((zip) => (
                    <span
                      key={zip}
                      className="rounded-full bg-stone px-3 py-1 text-sm font-semibold text-emerald"
                    >
                      ZIP {zip}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{area.blurb}</p>
              </article>
            ))}
          </div>
          <aside className="h-fit rounded-3xl bg-turf p-6 text-white lg:sticky lg:top-28">
            <div className="relative mb-5 h-44 overflow-hidden rounded-2xl">
              <Image
                src={withBasePath("/images/hunters-creek-yard.webp")}
                alt="Illustrative Florida yard with palms"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 30vw"
              />
            </div>
            <h2 className="font-display text-2xl font-bold">Local scheduling callout</h2>
            <p className="mt-3 text-sm leading-6 text-white/85">
              Share your neighborhood or ZIP when you request an estimate so
              routing can be confirmed. The verified mailing location for this
              business is {site.address}.
            </p>
            <a
              href={`tel:${site.phoneTel}`}
              className="tap-target mt-5 inline-flex items-center justify-center rounded-full bg-amber px-5 font-semibold text-white hover:bg-amber-hover"
            >
              Call {site.phoneDisplay}
            </a>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
