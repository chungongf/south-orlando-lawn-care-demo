"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { withBasePath } from "@/lib/base-path";

const categories = [
  "All",
  "Lawn Maintenance",
  "Landscaping & Mulch",
  "Hedge & Bed Detail",
] as const;

type Category = (typeof categories)[number];

const items: {
  src: string;
  alt: string;
  title: string;
  category: Exclude<Category, "All">;
}[] = [
  {
    src: "/images/gallery-lawn-stripes.webp",
    alt: "Freshly striped residential lawn in front of a white house",
    title: "Striped residential turf",
    category: "Lawn Maintenance",
  },
  {
    src: "/images/gallery-lawn-fresh.webp",
    alt: "Close-up of dense green turf blades",
    title: "Healthy turf close-up",
    category: "Lawn Maintenance",
  },
  {
    src: "/images/gallery-lawn-suburban.webp",
    alt: "Suburban home with a wide green front lawn",
    title: "Suburban front lawn",
    category: "Lawn Maintenance",
  },
  {
    src: "/images/gallery-lawn-curb.webp",
    alt: "Neighborhood home with sidewalk, curb, and maintained lawn",
    title: "Curb and sidewalk lawn care",
    category: "Lawn Maintenance",
  },
  {
    src: "/images/gallery-lawn-estate.webp",
    alt: "Large maintained lawn in front of a substantial home",
    title: "Estate-scale grounds",
    category: "Lawn Maintenance",
  },
  {
    src: "/images/gallery-mulch-beds.webp",
    alt: "Front yard with mulched planting beds and green lawn",
    title: "Mulched foundation beds",
    category: "Landscaping & Mulch",
  },
  {
    src: "/images/gallery-mulch-texture.webp",
    alt: "Close-up of wood mulch texture",
    title: "Mulch installation texture",
    category: "Landscaping & Mulch",
  },
  {
    src: "/images/gallery-mulch-foundation.webp",
    alt: "Home with mulched island bed and foundation plantings",
    title: "Bed refresh around plantings",
    category: "Landscaping & Mulch",
  },
  {
    src: "/images/gallery-florida-home.webp",
    alt: "Florida home with palms and a broad green lawn",
    title: "Florida palm-lined lawn",
    category: "Landscaping & Mulch",
  },
  {
    src: "/images/gallery-cleanup.webp",
    alt: "Wheelbarrow filled with leaves during a yard cleanup",
    title: "Seasonal debris cleanup",
    category: "Landscaping & Mulch",
  },
  {
    src: "/images/gallery-hedge-trim.webp",
    alt: "Gardener shaping a dense green hedge with shears",
    title: "Hedge shaping",
    category: "Hedge & Bed Detail",
  },
  {
    src: "/images/gallery-hedge-path.webp",
    alt: "Garden path lined with trimmed hedges and flowering shrubs",
    title: "Trimmed hedge walk",
    category: "Hedge & Bed Detail",
  },
  {
    src: "/images/gallery-hedge-topiary.webp",
    alt: "Lawn bordered by shaped shrubs and a stone wall",
    title: "Shaped shrub border",
    category: "Hedge & Bed Detail",
  },
  {
    src: "/images/gallery-hedge-row.webp",
    alt: "Curved walkway lined with dense shrub plantings",
    title: "Shrub row and walk edge",
    category: "Hedge & Bed Detail",
  },
  {
    src: "/images/gallery-bed-edge.webp",
    alt: "Planting bed edge along a brick walkway",
    title: "Bed and walk edge detail",
    category: "Hedge & Bed Detail",
  },
  {
    src: "/images/gallery-florida-palms.webp",
    alt: "Waterfront Florida home with palms and trimmed hedges",
    title: "Palm and hedge streetscape",
    category: "Hedge & Bed Detail",
  },
];

export function GalleryGrid() {
  const [active, setActive] = useState<Category>("All");
  const visible = useMemo(
    () => (active === "All" ? items : items.filter((item) => item.category === active)),
    [active],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={active === category}
            onClick={() => setActive(category)}
            className={`tap-target rounded-full px-4 text-sm font-semibold ${
              active === category
                ? "bg-turf text-white"
                : "bg-white text-turf ring-1 ring-turf/15"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <article
            key={item.src}
            className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-turf/10"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={withBasePath(item.src)}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber">
                Illustrative Concept Showcase
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-turf">{item.title}</h2>
              <p className="mt-1 text-sm text-muted">{item.category}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
