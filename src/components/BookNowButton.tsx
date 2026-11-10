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
            className="absolute inset-0 bg-navy-deep/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative w-full max-w-md rounded-2xl border border-gold/20 bg-card p-6 shadow-gold">
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 rounded-full p-1.5 text-muted-foreground hover:text-foreground hover:bg-white/10 transition"
            >
              <X className="size-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="rounded-full bg-gold/10 p-2.5">
                <Globe className="size-5 text-gold" />
              </div>
              <div>
                <h2
                  id="language-picker-title"
                  className="text-xl font-display"
                >
                  Choose your language
                </h2>
                <p className="text-sm text-muted-foreground mt-0.5">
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
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-navy-soft/50 px-4 py-3.5 text-sm font-medium hover:border-gold/40 hover:bg-gold/5 transition group"
                >
                  {language}
                  <ArrowUpRight className="size-4 text-gold opacity-60 group-hover:opacity-100 transition" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
