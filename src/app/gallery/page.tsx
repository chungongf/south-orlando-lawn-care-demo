import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Lawn & Landscaping Gallery | South Orlando Demonstration Concept",
  description:
    "Illustrative lawn maintenance, mulch, hedge, and bed-detail showcase images for the South Orlando Lawn Care & Landscaping demonstration concept.",
  path: "/gallery/",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Illustrative lawn and landscaping showcase"
        body="These photographs are royalty-free concept visuals, labeled Illustrative Concept Showcase. They are placeholders and do not represent completed jobs for this business."
        image="/images/florida-curb-appeal.webp"
        imageAlt="Illustrative Florida home with a maintained front lawn"
      />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <GalleryGrid />
      </section>
      <CtaBand />
    </>
  );
}
