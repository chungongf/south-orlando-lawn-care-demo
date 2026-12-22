"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems, site } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/" || pathname === "";
  }
  return pathname === href || pathname === href.replace(/\/$/, "");
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-turf/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-turf text-white">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
              <path
                d="M4 16c3.2-5 6.2-7 8-7s4.8 2 8 7"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M7 18c2-3 3.4-4.2 5-4.2S15 15 17 18"
                stroke="#D97706"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-sm font-bold text-turf sm:text-base">
              {site.shortName}
            </span>
            <span className="block truncate text-xs text-muted">
              Orlando, FL · {site.aka}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                isActive(pathname, item.href)
                  ? "bg-stone text-turf"
                  : "text-charcoal hover:bg-stone hover:text-turf"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phoneTel}`}
            className="tap-target inline-flex items-center rounded-full bg-amber px-3 text-sm font-semibold text-white hover:bg-amber-hover sm:px-4"
            aria-label={`Call ${site.phoneDisplay}`}
          >
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">{site.phoneDisplay}</span>
          </a>
          <button
            type="button"
            className="tap-target inline-flex items-center justify-center rounded-xl border border-turf/15 px-3 text-turf lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-turf/10 bg-white px-4 py-3 lg:hidden"
          aria-label="Mobile"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`tap-target flex items-center rounded-xl px-3 text-base font-medium ${
                  isActive(pathname, item.href)
                    ? "bg-stone text-turf"
                    : "text-charcoal"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`tel:${site.phoneTel}`}
              className="tap-target mt-2 inline-flex items-center justify-center rounded-xl bg-amber px-4 font-semibold text-white"
            >
              Call {site.phoneDisplay}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
