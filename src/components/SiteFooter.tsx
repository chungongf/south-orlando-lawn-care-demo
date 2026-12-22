import Link from "next/link";
import { navItems, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-turf text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-bold">{site.name}</p>
          <p className="mt-2 text-sm text-white/80">
            Also operating as {site.aka}. Serving South Orlando, Hunter&apos;s
            Creek, Meadow Woods, Kissimmee, Williamsburg, and nearby Orlando
            neighborhoods.
          </p>
        </div>
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-wide text-white/70">
            Explore
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-display text-sm font-semibold uppercase tracking-wide text-white/70">
            Contact
          </p>
          <p className="mt-3">
            <a href={`tel:${site.phoneTel}`} className="hover:underline">
              {site.phoneDisplay}
            </a>
          </p>
          <p className="mt-1">
            <a href={`mailto:${site.email}`} className="hover:underline">
              {site.email}
            </a>
          </p>
          <p className="mt-1 text-white/80">{site.address}</p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-6xl px-4 py-5 text-sm leading-6 text-white/85">
          <p>
            This is an independent website demonstration concept prepared for
            demonstration purposes only. It is not affiliated with or endorsed
            by South Orlando Lawn Care &amp; Landscaping / Florida Green Lawns.
            Any sample hours, pricing ranges, maintenance-plan descriptions, or
            illustrative showcase visuals are placeholders to be confirmed with
            the business. Real visitors should call {site.phoneDisplay} or email{" "}
            {site.email}.
          </p>
        </div>
      </div>
    </footer>
  );
}
