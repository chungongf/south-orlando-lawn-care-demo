import { site } from "@/lib/site";

export function DemoBanner() {
  return (
    <div className="bg-turf px-4 py-2.5 text-center text-[13px] leading-5 text-white sm:text-sm">
      <p className="mx-auto max-w-6xl font-medium">{site.demoBanner}</p>
    </div>
  );
}
