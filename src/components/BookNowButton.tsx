import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, CalendarDays, Globe, Users, X } from "lucide-react";
import type { Tour } from "@/data/tours";

type BookNowButtonProps = {
  tour: Tour;
  className?: string;
};

type BookingOption = Tour["bookingOptions"][number];

const REZDY_CALENDAR = "https://goldentourguide.rezdy.com/calendarWidget";

/** Rezdy product number for an option: explicit calendarId, else the number in its booking link. */
function calendarIdOf(option: BookingOption): string | undefined {
  return (
    option.calendarId ??
    option.rezdyUrl.match(/rezdy\.com\/(\d+)(?:[/?#]|$)/)?.[1]
  );
}

/** True for https pages on Rezdy (goldentourguide.rezdy.com and other *.rezdy.com hosts). */
function isRezdyUrl(value: string): boolean {
  try {
    const { protocol, hostname } = new URL(value);
    return (
      protocol === "https:" &&
      (hostname === "rezdy.com" || hostname.endsWith(".rezdy.com"))
    );
  } catch {
    return false;
  }
}

/**
 * Checkout link from a Rezdy calendar message, if it is one. When a visitor hits Book inside the
 * calendar, the calendar posts `{ type: "rezdy_open_in_modal", url }` to our page (the message
 * Rezdy's own pluginJs turns into an overlay). We open that link in a new tab instead.
 */
function checkoutUrlFrom(event: MessageEvent): string | undefined {
  if (!isRezdyUrl(event.origin)) return undefined;
  const data: unknown = event.data;
  if (typeof data !== "object" || data === null) return undefined;
  const { type, url } = data as { type?: unknown; url?: unknown };
  if (type !== "rezdy_open_in_modal" || typeof url !== "string")
    return undefined;
  return isRezdyUrl(url) ? url : undefined;
}

// Popups render at the end of <body> so a sticky/fixed parent (booking card, mobile bar)
// can never trap them underneath the site header.
function Portal({ children }: { children: ReactNode }) {
  return typeof document === "undefined"
    ? null
    : createPortal(children, document.body);
}

export function BookNowButton({ tour, className }: BookNowButtonProps) {
  const [open, setOpen] = useState(false);
  // The option (language or tour type) whose Rezdy booking calendar is shown in the popup (null = closed).
  const [calendar, setCalendar] = useState<BookingOption | null>(null);
  // Checkout link waiting for a tap, set only when the browser blocked opening it automatically.
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const { bookingOptions } = tour;
  const pickTour = tour.bookingChoice === "tour";

  // While a popup is open: close on Escape and stop the page behind it from scrolling.
  useEffect(() => {
    if (!open && !calendar) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (calendar) {
        setCalendar(null);
        setCheckoutUrl(null);
      } else setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, calendar]);

  // Talk to the Rezdy calendar the way Rezdy's pluginJs does, so its Book button hands the
  // checkout link to us, then open checkout (payment) in a new tab.
  useEffect(() => {
    if (!calendar) return;
    const onMessage = (event: MessageEvent) => {
      if (event.data === "rzd_health_check" && isRezdyUrl(event.origin)) {
        (event.source as Window | null)?.postMessage(
          "rzd_plugin_js_loaded",
          event.origin,
        );
        return;
      }
      const url = checkoutUrlFrom(event);
      if (!url) return;
      const tab = window.open(url, "_blank");
      if (tab) {
        tab.opener = null;
        setCalendar(null);
      } else {
        // Pop-up blocked: show a link the visitor can tap to open checkout in a new tab.
        setCheckoutUrl(url);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [calendar]);

  const openCalendar = (option: BookingOption) => {
    setOpen(false);
    setCheckoutUrl(null);
    setCalendar(option);
  };

  const closeCalendar = () => {
    setCalendar(null);
    setCheckoutUrl(null);
  };

  const calendarId = calendar ? calendarIdOf(calendar) : undefined;
  const calendarPopup = calendar && calendarId && (
    <Portal>
      <div
        className="fixed inset-0 z-[70] flex items-center justify-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-calendar-title"
      >
        <button
          type="button"
          aria-label="Close"
          className="absolute inset-0 bg-navy-deep/45"
          onClick={closeCalendar}
        />
        <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-white shadow-float sm:h-[min(90vh,56rem)] sm:max-w-3xl sm:rounded-2xl sm:border sm:border-line">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="shrink-0 rounded-full bg-gold-soft p-2.5">
                <CalendarDays className="size-5 text-amber" aria-hidden />
              </div>
              <div className="min-w-0">
                <h2
                  id="booking-calendar-title"
                  className="truncate text-lg sm:text-xl"
                >
                  Choose your date
                </h2>
                <p className="truncate text-sm text-ink-muted">
                  {tour.shortTitle} · {calendar.label}
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={closeCalendar}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink"
            >
              <X className="size-5" />
            </button>
          </div>
          {checkoutUrl && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-gold-soft px-5 py-3 sm:px-6">
              <p className="text-sm font-medium text-ink">
                Your booking is ready for payment.
              </p>
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeCalendar}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                Continue to checkout <ArrowUpRight className="size-4" />
              </a>
            </div>
          )}
          <iframe
            title={`${tour.shortTitle} (${calendar.label}) booking calendar`}
            src={`${REZDY_CALENDAR}/${calendarId}?iframe=true`}
            className="rezdy block w-full flex-1 border-0"
            // Same hello Rezdy's pluginJs sends on load: lets Book hand checkout to this page.
            onLoad={(e) =>
              e.currentTarget.contentWindow?.postMessage(
                "rzd_plugin_js_loaded",
                new URL(REZDY_CALENDAR).origin,
              )
            }
          />
        </div>
      </div>
    </Portal>
  );

  if (bookingOptions.length === 1) {
    const [only] = bookingOptions;
    if (calendarIdOf(only)) {
      return (
        <>
          <button
            type="button"
            onClick={() => openCalendar(only)}
            className={className}
          >
            Book Now <CalendarDays className="size-4" />
          </button>
          {calendarPopup}
        </>
      );
    }
    return (
      <a
        href={only.rezdyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        Book Now <ArrowUpRight className="size-4" />
      </a>
    );
  }

  const optionClass =
    "group flex min-h-12 items-center justify-between rounded-xl border border-line bg-white px-4 py-3.5 text-left text-[0.9375rem] font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ivory";

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        Book Now <ArrowUpRight className="size-4" />
      </button>

      {open && (
        <Portal>
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-option-title"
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
                  {pickTour ? (
                    <Users className="size-5 text-amber" aria-hidden />
                  ) : (
                    <Globe className="size-5 text-amber" aria-hidden />
                  )}
                </div>
                <div>
                  <h2 id="booking-option-title" className="text-xl">
                    {pickTour ? "Choose your tour" : "Choose your language"}
                  </h2>
                  <p className="text-sm text-ink-muted mt-0.5">
                    {tour.shortTitle}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-2">
                {bookingOptions.map((option) =>
                  calendarIdOf(option) ? (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => openCalendar(option)}
                      className={optionClass}
                    >
                      {option.label}
                      <CalendarDays
                        className="size-4 text-ink-muted transition-colors group-hover:text-ink"
                        aria-hidden
                      />
                    </button>
                  ) : (
                    <a
                      key={option.label}
                      href={option.rezdyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className={optionClass}
                    >
                      {option.label}
                      <ArrowUpRight
                        className="size-4 text-ink-muted transition-colors group-hover:text-ink"
                        aria-hidden
                      />
                    </a>
                  ),
                )}
              </div>
            </div>
          </div>
        </Portal>
      )}

      {calendarPopup}
    </>
  );
}
