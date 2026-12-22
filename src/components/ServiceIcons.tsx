type IconName =
  | "mower"
  | "edging"
  | "hedge"
  | "mulch"
  | "cleanup"
  | "commercial";

const paths: Record<IconName, string> = {
  mower:
    "M4 16.5h9.5l1.2-3.2A2 2 0 0 1 16.6 12H20v3h-2.2l.8 2.2A3.5 3.5 0 1 1 12.2 19H8.8A3.5 3.5 0 1 1 4 16.5Zm2.2 4.2a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Zm9.3 0a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2ZM7 12.5 9.2 7h4.3L16 12.5",
  edging:
    "M4 18h16M6 18V9.5L12 5l6 4.5V18M9 18v-4h6v4M4 14h3m10 0h3",
  hedge:
    "M5 18V11c0-3 2.2-5 5-5s5 2 5 5v7M11 18V10c0-3 2.2-5 5-5s5 2 5 5v8M4 18h16",
  mulch:
    "M4 16c2.5-1 4.2-1 6.5 0s4 1 6.5 0 4.2-1 6.5 0M4 12c2.5-1 4.2-1 6.5 0s4 1 6.5 0 4.2-1 6.5 0M7 8.5c1.2-2 2.4-3 5-3s3.8 1 5 3",
  cleanup:
    "M7 19h10l1.5-8H5.5L7 19Zm2-8 1.2-4h3.6L15 11M9 7V5h6v2",
  commercial:
    "M4 19V8l8-4 8 4v11M9 19v-5h6v5M8 10h2m4 0h2m-8 3h2m4 0h2",
};

export function ServiceIcon({ name }: { name: IconName }) {
  return (
    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald/10 text-turf">
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={paths[name]} />
      </svg>
    </span>
  );
}
