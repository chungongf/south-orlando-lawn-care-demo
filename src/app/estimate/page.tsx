import type { Metadata } from "next";
import { EstimateForm } from "@/components/EstimateForm";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Free Lawn Estimate | South Orlando Lawn Care Demonstration Concept",
  description:
    "Request a free lawn and landscaping estimate for South Orlando properties. This demonstration form stays in the browser and does not send a live request.",
  path: "/estimate/",
});

export default function EstimatePage() {
  return (
    <>
      <PageHero
        eyebrow="Free estimate"
        title="Request a free lawn and landscaping estimate"
        body="Use this client-side form to outline services, property type, lot size, and neighborhood. After you submit, an on-screen summary appears. No network request is sent."
        image="/images/lawn-mowing.webp"
        imageAlt="Illustrative lawn maintenance visit"
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="h-fit rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="font-display text-2xl font-bold text-turf">Prefer to talk it through?</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Call{" "}
            <a className="font-semibold text-turf underline" href={`tel:${site.phoneTel}`}>
              {site.phoneDisplay}
            </a>{" "}
            or email{" "}
            <a className="font-semibold text-turf underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            . The verified mailing address is {site.address}.
          </p>
          <p className="mt-4 rounded-2xl bg-stone p-4 text-sm leading-6 text-muted">
            Lot-size and frequency choices are illustrative planning fields for
            this demonstration concept and should be confirmed with the business.
          </p>
        </aside>
        <EstimateForm />
      </section>
    </>
  );
}
