import { Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowLeft, Mail, MapPin, Navigation, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { BookNowButton } from "@/components/BookNowButton";
import { getMeetingPointPromoTour, type Tour } from "@/data/tours";
import { addressFromMapUrl, mapsLinkFromMapUrl } from "@/lib/meeting-point";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/*
 * Meeting point page: directions first. Address + "Open in Google Maps" at the top, then the
 * steps (video, map, photo of the entrance) in order, with help always one tap away.
 * All copy comes from src/data/tours.ts; the promoted tour card is kept, restyled.
 */

// Renders a paragraph from the meeting point data. Lines wrapped in *…* are warnings,
// and lines starting with "Address:" get a map pin — matching the live site's copy.
function InfoLine({ text }: { text: string }) {
  if (text.startsWith("*") && text.endsWith("*")) {
    return (
      <p className="flex items-start gap-3 rounded-xl border border-[#f3d48a] bg-gold-soft p-4 text-[0.9375rem] font-medium text-amber">
        <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden />
        <span>{text.slice(1, -1)}</span>
      </p>
    );
  }
  if (text.startsWith("Address:")) {
    return (
      <p className="flex items-start gap-2.5 font-medium text-ink">
        <MapPin className="mt-1 size-4 shrink-0 text-ink-muted" aria-hidden />
        <span>{text}</span>
      </p>
    );
  }
  return <p className="leading-relaxed text-ink-soft">{text}</p>;
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <Reveal className="border-t border-line pt-10 first:border-t-0 first:pt-0">
      <div className="flex items-center gap-3">
        <span className="tabular grid size-9 shrink-0 place-items-center rounded-full bg-gold font-display font-semibold text-ink">
          {n}
        </span>
        <h2 className="text-2xl md:text-[1.75rem]">{title}</h2>
      </div>
      <div className="mt-5 space-y-4">{children}</div>
    </Reveal>
  );
}

export function MeetingPointDetail({ tour }: { tour: Tour }) {
  const mp = tour.meetingPoint;
  const promo = getMeetingPointPromoTour(tour);
  const address = addressFromMapUrl(mp.mapEmbedUrl);
  const mapsLink = mapsLinkFromMapUrl(mp.mapEmbedUrl);
  let step = 0;

  return (
    <SiteLayout>
      {/* TITLE + ADDRESS */}
      <section className="pt-6 md:pt-8">
        <div className="page-container">
          <Link
            to="/meeting-point"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden /> All meeting points
          </Link>

          <motion.div
            initial={{ opacity: 0.001, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5"
          >
            <span className="chip">
              <MapPin className="size-3.5 text-ink-muted" aria-hidden /> {tour.city}
            </span>
            <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-[1.08] tracking-[-0.03em]">
              {mp.title} Meeting Point
            </h1>
          </motion.div>

          {address && (
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between md:p-6">
              <div className="flex items-start gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-soft">
                  <MapPin className="size-5 text-amber" aria-hidden />
                </span>
                <div>
                  <p className="text-sm text-ink-muted">Meeting point address</p>
                  <p className="mt-0.5 text-lg font-semibold text-ink">{address}</p>
                </div>
              </div>
              {mapsLink && (
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark shrink-0"
                >
                  <Navigation className="size-4" aria-hidden /> Open in Google Maps
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {/* PROMOTED TOUR (same cross-sell as the live site) */}
      {promo && (
        <section className="pt-4">
          <div className="page-container">
            <div className="grid gap-4 rounded-2xl border border-line bg-sand/50 p-4 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:items-center md:p-5">
              <img
                src={promo.imageCard}
                alt=""
                loading="lazy"
                className="hidden aspect-square w-28 rounded-xl object-cover sm:block"
              />
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-amber">
                  <Star className="size-4 fill-gold text-gold" aria-hidden />
                  Barcelona’s Award-Winning Tour – Book Before It’s Sold Out!
                </p>
                <h2 className="mt-1.5 text-xl leading-snug">{promo.title}</h2>
                <div className="tabular mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-ink-muted">
                  {promo.award && <span className="chip chip-gold">{promo.award}</span>}
                  <span className="inline-flex items-center gap-1">
                    <Star className="size-4 fill-gold text-gold" aria-hidden />
                    <span className="font-semibold text-ink">{promo.rating.toFixed(1)}/5</span>
                  </span>
                  <span>Reviews: {promo.reviews.toLocaleString("en-US")}</span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <p className="tabular text-sm text-ink-muted">
                  From <span className="font-display text-2xl font-semibold text-ink">€{promo.price}</span>
                </p>
                <BookNowButton tour={promo} className="btn btn-primary" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* DIRECTIONS | HELP */}
      <section className="py-12 md:py-16">
        <div className="page-container grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
          <div className="min-w-0 space-y-10">
            {mp.videoUrl && (
              <Step n={++step} title={`${mp.title} Meeting Point Direction`}>
                <InfoLine text="*To avoid losing your tour and money, please ensure that you watch the entire video.*" />
                <div className="overflow-hidden rounded-2xl border border-line bg-sand shadow-card">
                  <div className="relative aspect-video w-full">
                    <iframe
                      src={mp.videoUrl}
                      title={`${mp.title} Meeting Point Direction`}
                      className="absolute inset-0 size-full"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              </Step>
            )}

            <Step n={++step} title="Google Map Direction">
              {mp.mapLines.map((line) => (
                <InfoLine key={line} text={line} />
              ))}
              <div className="overflow-hidden rounded-2xl border border-line bg-sand shadow-card">
                <iframe
                  src={mp.mapEmbedUrl}
                  title={`Map to ${mp.title} meeting point`}
                  className="h-[22rem] w-full md:h-[26rem]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Step>

            <Step n={++step} title={mp.entranceHeading}>
              {mp.entranceLines.map((line) => (
                <InfoLine key={line} text={line} />
              ))}
              <div className="overflow-hidden rounded-2xl border border-line bg-sand shadow-card">
                <img
                  src={mp.entranceImage}
                  alt={`${mp.title} meeting point`}
                  loading="lazy"
                  className="h-auto max-h-[32rem] w-full object-cover"
                />
              </div>
            </Step>
          </div>

          {/* Help: sticky beside the steps on desktop, after them on mobile */}
          <aside aria-label="Help finding the meeting point">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-float lg:sticky lg:top-28">
              <h2 className="text-xl">Still have questions?</h2>
              <p className="mt-2 text-[0.9375rem] text-ink-soft">
                Reach out to us via WhatsApp or email — we'll help you find the exact spot.
              </p>
              <div className="mt-5 grid gap-2.5">
                <a
                  href="https://wa.me/34623414709"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark w-full"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp us
                </a>
                <a
                  href={`mailto:hello@goldentourguide.com?subject=Meeting point for ${mp.title}`}
                  className="btn btn-secondary w-full"
                >
                  <Mail className="size-4" aria-hidden /> Email us
                </a>
              </div>
              <Link
                to="/$slug"
                params={{ slug: tour.slug }}
                className="mt-5 flex items-center gap-3 border-t border-line pt-5 text-sm transition-colors hover:text-ink"
              >
                <img src={tour.imageCard} alt="" loading="lazy" className="size-12 rounded-lg object-cover" />
                <span className="min-w-0">
                  <span className="block text-ink-muted">Your tour</span>
                  <span className="block truncate font-semibold text-ink">{tour.shortTitle}</span>
                </span>
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
