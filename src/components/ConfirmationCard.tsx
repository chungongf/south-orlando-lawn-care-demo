import { site } from "@/lib/site";

export function ConfirmationCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-3xl border border-emerald/20 bg-white p-6 shadow-sm"
      role="status"
      aria-live="polite"
    >
      <p className="text-sm font-semibold uppercase tracking-wide text-emerald">
        Demonstration confirmation
      </p>
      <h2 className="mt-2 font-display text-2xl font-bold text-turf">{title}</h2>
      <div className="mt-4 space-y-2 text-sm leading-6 text-muted">{children}</div>
      <p className="mt-4 rounded-2xl bg-stone p-4 text-sm leading-6 text-charcoal">
        This is a demonstration concept. The form did not send your request over
        the network. Real visitors should call{" "}
        <a className="font-semibold text-turf underline" href={`tel:${site.phoneTel}`}>
          {site.phoneDisplay}
        </a>{" "}
        or email{" "}
        <a className="font-semibold text-turf underline" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        .
      </p>
    </div>
  );
}
