import Image from "next/image";
import { withBasePath } from "@/lib/base-path";

export function PageHero({
  eyebrow,
  title,
  body,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative overflow-hidden bg-turf text-white">
      <div className="absolute inset-0">
        <Image
          src={withBasePath(image)}
          alt={imageAlt}
          fill
          priority
          className="object-cover opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-turf via-turf/85 to-turf/55" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-white/90 md:text-lg">
          {body}
        </p>
      </div>
    </section>
  );
}
