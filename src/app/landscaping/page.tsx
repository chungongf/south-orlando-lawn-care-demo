import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { withBasePath } from "@/lib/base-path";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Landscaping in South Orlando | Mulch, Hedges & Curb Appeal",
  description:
    "Mulch and pine straw installation, bed edging, hedge shaping, ornamental trimming, and yard cleanups across South Orlando and nearby neighborhoods.",
  path: "/landscaping/",
});

const services = [
  {
    title: "Mulch & pine straw installation",
    body: "Refresh planting beds with mulch or pine straw to hold moisture, suppress weeds, and give the front of the home a finished look.",
    image: "/images/mulch-beds.webp",
    alt: "Illustrative mulched beds in front of a home",
  },
  {
    title: "Flower bed edging & weeding",
    body: "Redefine bed lines, pull weeds, and clean the edge where turf meets mulch so beds stay distinct from the lawn.",
    image: "/images/gallery-bed-edge.webp",
    alt: "Illustrative planting bed edge along a walkway",
  },
  {
    title: "Hedge & shrub shaping",
    body: "Shape foundation shrubs and hedges so they stay dense, even, and in scale with windows, walks, and the street.",
    image: "/images/hedge-trimming.webp",
    alt: "Illustrative hedge trimming with hand shears",
  },
  {
    title: "Ornamental tree trimming",
    body: "Light ornamental trimming for small trees and palms that frame the yard, focused on clearance, shape, and curb appeal.",
    image: "/images/hunters-creek-yard.webp",
    alt: "Illustrative Florida home with palms and trimmed plantings",
  },
  {
    title: "Property & storm debris cleanups",
    body: "Clear leaves, fallen limbs, and storm debris so the lawn and beds can return to a regular maintenance rhythm.",
    image: "/images/yard-cleanup.webp",
    alt: "Illustrative yard cleanup with a wheelbarrow of leaves",
  },
  {
    title: "Curb-appeal refreshes",
    body: "Combine bed work, trimming, and lawn detailing when a property needs a reset before guests, listing photos, or a new season.",
    image: "/images/florida-curb-appeal.webp",
    alt: "Illustrative Florida home with a wide front lawn",
  },
];

export default function LandscapingPage() {
  return (
    <>
      <PageHero
        eyebrow="Landscaping"
        title="Mulch, hedges, beds, and curb-appeal work for South Orlando properties"
        body="Landscaping services that complement recurring lawn care: bed refreshes, shrub shaping, ornamental trimming, and seasonal cleanups."
        image="/images/landscaping-hero.webp"
        imageAlt="Illustrative landscaped front yard with mulched beds"
      />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-turf/10"
            >
              <div className="relative h-52">
                <Image
                  src={withBasePath(service.image)}
                  alt={service.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-5">
                <h2 className="font-display text-xl font-bold text-turf">{service.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{service.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-turf p-6 text-white md:flex md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">Need a landscaping estimate?</h2>
            <p className="mt-2 text-white/85">
              Share the beds, hedges, or cleanup work you have in mind. Forms on
              this concept site stay in the browser.
            </p>
          </div>
          <Link
            href="/estimate/"
            className="tap-target mt-4 inline-flex items-center justify-center rounded-full bg-amber px-5 font-semibold text-white hover:bg-amber-hover md:mt-0"
          >
            Get a Free Estimate
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
