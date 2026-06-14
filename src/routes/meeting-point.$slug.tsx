import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Play, Star, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { getTourBySlug, type Tour } from "@/data/tours";

export const Route = createFileRoute("/meeting-point/$slug")({
  loader: ({ params }): { tour: Tour } => {
    const tour = getTourBySlug(params.slug);
    if (!tour) throw notFound();
    return { tour };
  },
  head: ({ loaderData }) => {
    const t = loaderData?.tour;
    if (!t) return { meta: [{ title: "Meeting Point — Golden Tour Guide" }] };
    return {
      meta: [
        { title: `${t.shortTitle} Meeting Point — Golden Tour Guide` },
        {
          name: "description",
          content: `Find the meeting point for ${t.title}. Directions, map and entrance details.`,
        },
        {
          property: "og:title",
          content: `${t.shortTitle} Meeting Point — Golden Tour Guide`,
        },
        {
          property: "og:description",
          content: `Exact meeting point location for ${t.title}.`,
        },
      ],
    };
  },
  notFoundComponent: () => (
    <SiteLayout>
      <div className="min-h-[60vh] grid place-items-center text-center px-6">
        <div>
          <h1 className="text-4xl font-display">Meeting point not found</h1>
          <Link
            to="/meeting-point"
            className="mt-6 inline-block text-gold hover:underline"
          >
            ← Back to all meeting points
          </Link>
        </div>
      </div>
    </SiteLayout>
  ),
  component: MeetingPointDetail,
});

function MeetingPointDetail() {
  const { tour } = Route.useLoaderData();
  const mp = tour.meetingPoint;

  return (
    <SiteLayout>
      {/* HERO — Tour Summary */}
      <section className="relative pt-28 pb-12">
        <div className="absolute inset-0 -z-10">
          <img
            src={tour.image}
            alt={tour.title}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy-deep/90 to-background" />
        </div>

        <div className="max-w-5xl mx-auto px-6 pt-16">
          <Link
            to="/meeting-point"
            className="text-sm text-muted-foreground hover:text-gold"
          >
            ← All meeting points
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-6 grid md:grid-cols-[1fr_auto] gap-6 items-end"
          >
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-flex items-center gap-1 rounded-full bg-navy-soft/80 px-3 py-1 text-xs">
                  <MapPin className="size-3 text-gold" /> {tour.city}
                </span>
                {tour.award && (
                  <span className="rounded-full bg-gradient-gold text-gold-foreground px-3 py-1 text-xs font-semibold">
                    {tour.award}
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-5xl font-display leading-[1.1]">
                {tour.title}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1 text-gold">
                  <Star className="size-4 fill-gold" /> {tour.rating.toFixed(1)}
                </span>
                <span>{tour.reviews.toLocaleString()} reviews</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">From</p>
              <p className="text-4xl font-display text-gradient-gold">
                €{tour.price}
              </p>
              <a
                href={tour.rezdyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-gradient-gold text-gold-foreground px-6 py-2.5 text-sm font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition-transform"
              >
                Book Now <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-2">
              <MapPin className="size-5 text-gold" />
              <h2 className="text-2xl md:text-3xl font-display">
                {tour.shortTitle} Meeting Point Direction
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
              <div
                className="relative w-full"
                style={{ paddingBottom: "56.25%" }}
              >
                <iframe
                  src={mp.videoUrl}
                  title={`${tour.shortTitle} Meeting Point Location`}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GOOGLE MAP DIRECTION */}
      <section className="py-16 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-display mb-6">
              Google Map Direction
            </h2>
            <div className="rounded-lg bg-navy-soft/40 border border-white/10 p-5 mb-6">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {mp.mapNote}
              </p>
              <p className="mt-3 text-sm font-medium text-foreground flex items-center gap-2">
                <MapPin className="size-4 text-gold shrink-0" />
                <span>Address: {mp.address}</span>
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-elegant">
              <iframe
                src={mp.mapEmbedUrl}
                title={`Map to ${tour.shortTitle} meeting point`}
                className="w-full h-[400px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ENTRANCE PHOTO */}
      <section className="py-16 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-display mb-4">
              Picture of the Meeting Point Entrance
            </h2>
            <div className="rounded-lg bg-navy-soft/40 border border-white/10 p-5 mb-6">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {mp.entranceNote}
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-elegant">
              <img
                src={tour.image}
                alt={`Meeting point entrance for ${tour.shortTitle}`}
                className="w-full h-[350px] object-cover"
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
                href={`mailto:hello@goldentourguide.com?subject=Meeting point for ${tour.shortTitle}`}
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
