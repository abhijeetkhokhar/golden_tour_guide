import { Link } from "@tanstack/react-router";
import { MapPin, Star, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { BookNowButton } from "@/components/BookNowButton";
import { getMeetingPointPromoTour, type Tour } from "@/data/tours";

// Renders a paragraph from the meeting point data. Lines wrapped in *…* are warnings,
// and lines starting with "Address:" get a map pin — matching the live site's copy.
function InfoLine({ text }: { text: string }) {
  if (text.startsWith("*") && text.endsWith("*")) {
    return (
      <p className="flex items-start gap-2 text-sm italic text-amber-200/90">
        <AlertTriangle className="size-4 text-amber-400 shrink-0 mt-0.5" />
        <span>{text}</span>
      </p>
    );
  }
  if (text.startsWith("Address:")) {
    return (
      <p className="text-sm font-medium text-foreground flex items-start gap-2">
        <MapPin className="size-4 text-gold shrink-0 mt-0.5" />
        <span>{text}</span>
      </p>
    );
  }
  return <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>;
}

export function MeetingPointDetail({ tour }: { tour: Tour }) {
  const mp = tour.meetingPoint;
  const promo = getMeetingPointPromoTour(tour);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative pt-20 md:pt-28 pb-12">
        <div className="absolute inset-0 -z-10">
          <img
            src={(promo ?? tour).image}
            alt=""
            aria-hidden
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy-deep/90 to-background" />
        </div>

        <div className="max-w-5xl mx-auto px-6 pt-8 md:pt-13">
          <Link
            to="/meeting-point"
            className="text-sm text-muted-foreground hover:text-gold"
          >
            ← All meeting points
          </Link>

          <motion.div
            initial={{ opacity: 0.001, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-6"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-navy-soft/80 px-3 py-1 text-xs">
              <MapPin className="size-3 text-gold" /> {tour.city}
            </span>
            <h1 className="mt-4 text-3xl md:text-5xl font-display leading-[1.1]">
              {mp.title} <span className="text-gradient-gold">Meeting Point</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* PROMOTED TOUR (same cross-sell as the live site) */}
      {promo && (
        <section className="py-1 px-6 -mt-2">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="rounded-2xl border border-gold/20 bg-card/80 backdrop-blur-md p-5 shadow-lg">
                <p className="text-sm font-semibold text-gold text-center sm:text-left">
                  🌟 Barcelona’s Award-Winning Tour – Book Before It’s Sold Out! 🌟
                </p>
                <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left">
                    <h2 className="text-xl md:text-2xl font-display">{promo.title}</h2>
                    <div className="mt-2 flex flex-wrap justify-center sm:justify-start items-center gap-3 text-sm text-muted-foreground">
                      {promo.award && (
                        <span className="rounded-full bg-gradient-gold text-gold-foreground px-3 py-0.5 text-xs font-semibold">
                          {promo.award}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-gold">
                        <Star className="size-4 fill-gold" /> {promo.rating.toFixed(1)}/5
                      </span>
                      <span>Reviews: {promo.reviews.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-3xl font-display text-gradient-gold">€{promo.price}</p>
                    <BookNowButton
                      tour={promo}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold text-gold-foreground px-8 py-3.5 font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition-transform text-base"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* VIDEO DIRECTIONS */}
      {mp.videoUrl && (
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-6">
            <Reveal>
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="size-5 text-gold" />
                <h2 className="text-2xl md:text-3xl font-display">
                  {mp.title} Meeting Point Direction
                </h2>
              </div>
              <div className="flex items-start gap-2 rounded-lg bg-amber-500/10 border border-amber-500/20 p-4 mb-6">
                <AlertTriangle className="size-5 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-sm text-amber-200/90">
                  To avoid losing your tour and money, please ensure that you
                  watch the entire video.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-elegant">
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    src={mp.videoUrl}
                    title={`${mp.title} Meeting Point Direction`}
                    className="absolute inset-0 w-full h-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* GOOGLE MAP DIRECTION */}
      <section className={`py-16 ${mp.videoUrl ? "border-t border-white/10" : ""}`}>
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-display mb-6">
              Google Map Direction
            </h2>
            <div className="rounded-lg bg-navy-soft/40 border border-white/10 p-5 mb-6 space-y-3">
              {mp.mapLines.map((line) => (
                <InfoLine key={line} text={line} />
              ))}
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-elegant">
              <iframe
                src={mp.mapEmbedUrl}
                title={`Map to ${mp.title} meeting point`}
                className="w-full h-[400px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* MEETING POINT PHOTO */}
      <section className="py-16 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-display mb-4">
              {mp.entranceHeading}
            </h2>
            {mp.entranceLines.length > 0 && (
              <div className="rounded-lg bg-navy-soft/40 border border-white/10 p-5 mb-6 space-y-3">
                {mp.entranceLines.map((line) => (
                  <InfoLine key={line} text={line} />
                ))}
              </div>
            )}
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-elegant">
              <img
                src={mp.entranceImage}
                alt={`${mp.title} meeting point`}
                className="w-full h-auto max-h-[500px] object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-white/10">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="text-2xl font-display">Still have questions?</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Reach out to us via WhatsApp or email — we'll help you find the
              exact spot.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 justify-center">
              <a
                href="https://wa.me/34623414709"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-gold-foreground px-6 py-3 font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition-transform"
              >
                WhatsApp us
              </a>
              <a
                href={`mailto:hello@goldentourguide.com?subject=Meeting point for ${mp.title}`}
                className="inline-flex items-center rounded-full border border-white/20 hover:border-gold hover:text-gold px-6 py-3 font-semibold transition"
              >
                Email us
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
