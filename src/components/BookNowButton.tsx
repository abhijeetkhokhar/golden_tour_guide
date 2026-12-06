import { useEffect, useState } from "react";
import { ArrowUpRight, Globe, X } from "lucide-react";
import type { Tour } from "@/data/tours";

type BookNowButtonProps = {
  tour: Tour;
  className?: string;
};

export function BookNowButton({ tour, className }: BookNowButtonProps) {
  const [open, setOpen] = useState(false);
  const { bookingOptions } = tour;

  // While the language picker is open: close on Escape and stop the page behind it from scrolling.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (bookingOptions.length === 1) {
    return (
      <a
        href={bookingOptions[0].rezdyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        Book Now <ArrowUpRight className="size-4" />
      </a>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        Book Now <ArrowUpRight className="size-4" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="language-picker-title"
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute inset-0 bg-navy-deep/45"
            onClick={() => setOpen(false)}
          />
          <div className="relative w-full max-w-md rounded-2xl border border-line bg-white p-6 shadow-float sm:p-7">
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 inline-flex size-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink"
            >
              <X className="size-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="rounded-full bg-gold-soft p-2.5">
                <Globe className="size-5 text-amber" />
              </div>
              <div>
                <h2
                  id="language-picker-title"
                  className="text-xl"
                >
                  Choose your language
                </h2>
                <p className="text-sm text-ink-muted mt-0.5">
                  {tour.shortTitle}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-2">
              {bookingOptions.map(({ language, rezdyUrl }) => (
                <a
                  key={language}
                  href={rezdyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="group flex min-h-12 items-center justify-between rounded-xl border border-line bg-white px-4 py-3.5 text-[0.9375rem] font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ivory"
                >
                  {language}
                  <ArrowUpRight className="size-4 text-ink-muted transition-colors group-hover:text-ink" aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
