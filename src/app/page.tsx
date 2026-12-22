import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { HeroEstimateForm } from "@/components/HeroEstimateForm";
import { ServiceIcon } from "@/components/ServiceIcons";
import { withBasePath } from "@/lib/base-path";
import { coreServices, serviceAreas, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="bg-stone">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:py-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald">
              South Orlando · Hunter&apos;s Creek · Meadow Woods · Kissimmee
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-turf md:text-5xl">
              Dependable Lawn Care &amp; Landscaping Across South Orlando
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted md:text-lg">
              Weekly mowing, edging, hedge trimming, mulch installation, and yard
              cleanups for homeowners in South Orlando, Hunter&apos;s Creek,
              Meadow Woods &amp; Kissimmee.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "South Orlando Local",
                "Residential & Commercial",
                "Free On-Site Estimates",
              ].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-white px-3 py-1.5 text-sm font-medium text-turf ring-1 ring-turf/10"
                >
                  {badge}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/estimate/"
                className="tap-target inline-flex items-center justify-center rounded-full bg-amber px-5 font-semibold text-white hover:bg-amber-hover"
              >
                Get a Free Estimate
              </Link>
              <a
                href={`tel:${site.phoneTel}`}
                className="tap-target inline-flex items-center justify-center rounded-full bg-turf px-5 font-semibold text-white"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
            <div className="relative mt-8 hidden overflow-hidden rounded-3xl lg:block">
              <Image
                src={withBasePath("/images/hero-lawn.webp")}
                alt="Illustrative Florida home with palms and a maintained green lawn"
                width={1800}
                height={1144}
                priority
                className="h-[320px] w-full object-cover"
              />
            </div>
          </div>
          <div>
            <div className="relative mb-4 overflow-hidden rounded-3xl lg:hidden">
              <Image
                src={withBasePath("/images/hero-lawn.webp")}
                alt="Illustrative Florida home with palms and a maintained green lawn"
                width={1800}
                height={1144}
                priority
                className="h-48 w-full object-cover"
              />
            </div>
            <HeroEstimateForm />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald">
              Core services
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-turf">
              Lawn care and landscaping built around Florida yards
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coreServices.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="rounded-3xl border border-turf/10 bg-stone p-5 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <ServiceIcon name={service.icon} />
                <h3 className="mt-4 font-display text-xl font-bold text-turf">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 lg:grid-cols-2">
          <article className="overflow-hidden rounded-3xl bg-white shadow-sm">
            <div className="relative h-56">
              <Image
                src={withBasePath("/images/lawn-care-hero.webp")}
                alt="Illustrative striped residential lawn"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald">
                Ongoing lawn maintenance
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-turf">
                Keep the turf even, edged, and ready every week
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Recurring visits cover mowing, string trimming, sidewalk and
                driveway edging, and a clean blow-off. Sample weekly and
                bi-weekly cadences are placeholders to confirm with the business.
              </p>
              <Link
                href="/lawn-care/"
                className="mt-4 inline-flex font-semibold text-emerald hover:underline"
              >
                Explore lawn care
              </Link>
            </div>
          </article>
          <article className="overflow-hidden rounded-3xl bg-white shadow-sm">
            <div className="relative h-56">
              <Image
                src={withBasePath("/images/landscaping-hero.webp")}
                alt="Illustrative home with mulched beds and a maintained lawn"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald">
                Landscaping &amp; curb appeal upgrades
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-turf">
                Refresh beds, hedges, and the front of the property
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Mulch or pine straw, bed edging, hedge shaping, ornamental
                trimming, and cleanup work help a South Orlando yard look
                intentional from the street.
              </p>
              <Link
                href="/landscaping/"
                className="mt-4 inline-flex font-semibold text-emerald hover:underline"
              >
                Explore landscaping
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald">
                Service areas
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-turf">
                South Orlando neighborhoods we highlight
              </h2>
            </div>
            <Link href="/service-areas/" className="font-semibold text-emerald hover:underline">
              View all service areas
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.slice(0, 5).map((area) => (
              <article key={area.name} className="rounded-3xl bg-stone p-5">
                <h3 className="font-display text-xl font-bold text-turf">{area.name}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {area.zips.map((zip) => (
                    <span
                      key={zip}
                      className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-emerald"
                    >
                      {zip}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{area.blurb}</p>
              </article>
            ))}
            <article className="rounded-3xl bg-turf p-5 text-white">
              <h3 className="font-display text-xl font-bold">South Orlando 32837 / 32824 / 32877</h3>
              <p className="mt-3 text-sm leading-6 text-white/85">
                Local scheduling for residential and commercial properties around
                the verified mailing location at {site.address}.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-stone">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald">
            How it works
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-turf">
            A simple three-step process
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Request Your Estimate",
                body: "Share the property type, neighborhood, and the lawn or landscaping work you need.",
              },
              {
                step: "2",
                title: "Walk Your Property & Confirm Schedule",
                body: "An on-site visit confirms turf condition, access, and a sample service rhythm.",
              },
              {
                step: "3",
                title: "Enjoy a Freshly Maintained Yard",
                body: "Recurring mowing, edging, and seasonal detailing keep the property looking cared for.",
              },
            ].map((item) => (
              <article key={item.step} className="rounded-3xl bg-white p-6 shadow-sm">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-amber font-display text-lg font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-turf">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
