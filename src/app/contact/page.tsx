import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact South Orlando Lawn Care | Phone, Email & Service Area",
  description:
    "Contact South Orlando Lawn Care & Landscaping at (407) 865-4256 or fgreenlawns@gmail.com. Mailing address: PO Box 770156, Orlando, FL 32877.",
  path: "/contact/",
});

const mapSrc =
  "https://www.openstreetmap.org/export/embed.html?bbox=-81.4700%2C28.3200%2C-81.3700%2C28.4000&layer=mapnik&marker=28.3606%2C-81.4220";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Call, email, or send a demonstration inquiry"
        body="Verified phone, email, and mailing address are listed below. Sample hours are placeholders to be confirmed with the business."
        image="/images/hunters-creek-yard.webp"
        imageAlt="Illustrative South Orlando style home with palms"
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-2">
        <div className="space-y-4">
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="font-display text-2xl font-bold text-turf">Business contact</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="font-semibold text-charcoal">Phone</dt>
                <dd>
                  <a className="text-emerald underline" href={`tel:${site.phoneTel}`}>
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-charcoal">Email</dt>
                <dd>
                  <a className="text-emerald underline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-charcoal">Mailing / service location</dt>
                <dd className="text-muted">{site.address}</dd>
              </div>
              <div>
                <dt className="font-semibold text-charcoal">Service area</dt>
                <dd className="text-muted">
                  South Orlando, Hunter&apos;s Creek, Meadow Woods, Kissimmee,
                  Williamsburg, and surrounding Orlando neighborhoods.
                </dd>
              </div>
            </dl>
          </article>

          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber">
              Sample Hours — To Be Confirmed
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-turf">
              Illustrative office hours
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>Monday–Friday: 8:00 AM – 5:00 PM</li>
              <li>Saturday: 8:00 AM – 12:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
            <p className="mt-3 text-sm text-muted">
              These hours are sample placeholders for the demonstration concept
              and are not confirmed operating hours.
            </p>
          </article>
        </div>

        <ContactForm />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="p-5">
            <h2 className="font-display text-2xl font-bold text-turf">
              Map centered on South Orlando / Hunter&apos;s Creek
            </h2>
            <p className="mt-2 text-sm text-muted">
              OpenStreetMap view around ZIP 32837. This is a service-area
              reference, not a public storefront pin.
            </p>
          </div>
          <iframe
            title="Map of South Orlando and Hunter's Creek"
            src={mapSrc}
            className="h-80 w-full border-0"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
