import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { withBasePath } from "@/lib/base-path";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Lawn Care in South Orlando | Mowing, Edging & Turf Maintenance",
  description:
    "Residential and commercial lawn mowing, string trimming, edging, and Florida turf care across South Orlando, Hunter's Creek, Meadow Woods, and Kissimmee.",
  path: "/lawn-care/",
});

const faqs = [
  {
    question: "How often should a South Orlando lawn be mowed?",
    answer:
      "Warm-season Florida turf often grows quickly in the wet season. This demonstration concept uses sample weekly and bi-weekly schedules as placeholders to be confirmed with the business.",
  },
  {
    question: "Do you service both residential and commercial properties?",
    answer:
      "Yes. The service mix on this concept site covers home lawns as well as commercial grounds, HOA common areas, and other maintained properties.",
  },
  {
    question: "What is included in a typical maintenance visit?",
    answer:
      "A typical visit includes mowing, string trimming, sidewalk and driveway edging, and blowing clippings off hard surfaces. Extra bed or hedge work can be added as needed.",
  },
  {
    question: "How do I request a free estimate?",
    answer:
      "Use the estimate page on this demonstration site, or call (407) 865-4256. Forms here do not send a live request.",
  },
];

export default function LawnCarePage() {
  return (
    <>
      <PageHero
        eyebrow="Lawn care"
        title="Residential and commercial lawn maintenance for South Orlando"
        body="Mowing, string trimming, sidewalk and driveway edging, blowing, and a Florida turf cadence that keeps St. Augustine and Bermuda lawns looking even."
        image="/images/lawn-care-hero.webp"
        imageAlt="Illustrative striped lawn in front of a residential home"
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold text-turf">
            What a maintenance visit covers
          </h2>
          <ul className="mt-5 space-y-3 text-muted">
            {[
              "Mowing at a height suited to Florida warm-season turf",
              "String trimming along fences, trees, AC pads, and obstacles",
              "Sidewalk, curb, and driveway edging for a clean line",
              "Blowing clippings and debris off walks, drives, and patios",
              "A quick visual check of turf color, thin spots, and missed edges",
            ].map((item) => (
              <li key={item} className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-72 overflow-hidden rounded-3xl">
          <Image
            src={withBasePath("/images/lawn-mowing.webp")}
            alt="Illustrative lawn trimming visit in a residential yard"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-2">
          <article className="rounded-3xl bg-stone p-6">
            <h2 className="font-display text-2xl font-bold text-turf">
              St. Augustine &amp; Bermuda cadence
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              South Orlando lawns are commonly St. Augustine, with some Bermuda
              or mixed turf. Sample guidance for this concept: keep St. Augustine
              a bit taller, avoid scalping, and mow often enough that no more
              than about one-third of the blade is removed. Exact height and
              timing should be confirmed on site.
            </p>
          </article>
          <article className="rounded-3xl bg-stone p-6">
            <h2 className="font-display text-2xl font-bold text-turf">
              Recurring weekly &amp; bi-weekly schedules
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Illustrative maintenance frequency: weekly visits during peak
              growth, with bi-weekly service as a sample alternative in slower
              months. These plan descriptions are placeholders to be confirmed
              with South Orlando Lawn Care &amp; Landscaping.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-72 overflow-hidden rounded-3xl">
            <Image
              src={withBasePath("/images/commercial-grounds.webp")}
              alt="Illustrative large maintained grounds in front of a substantial property"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald">
              Commercial grounds
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-turf">
              Recurring care for commercial and HOA properties
            </h2>
            <p className="mt-3 leading-7 text-muted">
              Offices, common areas, and other commercial lots can follow the
              same maintenance rhythm as residential yards: mowing, edging,
              trimming, and a clean blow-off. Sample visit frequency is a
              placeholder to confirm with the business.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-72 overflow-hidden rounded-3xl">
          <Image
            src={withBasePath("/images/edging-detail.webp")}
            alt="Illustrative sidewalk and curb edging along a maintained lawn"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>
        <div>
          <h2 className="font-display text-3xl font-bold text-turf">
            Precision edging that finishes the cut
          </h2>
          <p className="mt-3 leading-7 text-muted">
            Mowing alone leaves shaggy edges along concrete. Edging and trimming
            restore the line between turf and sidewalk, driveway, and planting
            beds so the whole front yard reads as maintained.
          </p>
          <Link
            href="/estimate/"
            className="tap-target mt-6 inline-flex items-center rounded-full bg-amber px-5 font-semibold text-white hover:bg-amber-hover"
          >
            Request a lawn care estimate
          </Link>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-display text-3xl font-bold text-turf">Lawn care FAQ</h2>
          <div className="mt-6">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Schedule a lawn care estimate"
        body="Tell us about the property, preferred cadence, and neighborhood. This demonstration form stays on screen only."
      />
    </>
  );
}
