import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-display text-3xl font-bold text-turf">Page not found</h1>
      <p className="mt-3 text-muted">
        That route is not part of this demonstration concept.
      </p>
      <Link
        href="/"
        className="tap-target mt-6 inline-flex items-center justify-center rounded-full bg-amber px-5 font-semibold text-white"
      >
        Back to home
      </Link>
    </section>
  );
}
