import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { tours } from "@/data/tours";
import hero from "@/assets/hero-barcelona.jpg";

export const Route = createFileRoute("/meeting-point/")({
  component: MeetingPointPage,
});

const meetingPoints = tours.map((tour) => ({
  slug: tour.slug,
  city: tour.city,
  title: tour.shortTitle,
  fullTitle: tour.title,
  image: tour.meetingPoint.entranceImage,
  route: tour.meetingPointRoute,
}));

function MeetingPointPage() {
  return (
    <SiteLayout>
      <section className="relative pt-24 md:pt-40 pb-24 overflow-hidden">
        <img
          src={hero}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 to-background" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.4em] text-gold uppercase">
              Find your tour
            </p>
            <h1 className="mt-3 text-5xl md:text-7xl font-display leading-[1.05]">
              <span className="text-gradient-gold">Meeting Points</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Click on your tour below to find the complete meeting point
              details, including exact location, directions and what to look for
              on arrival.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {meetingPoints.map((mp, i) => (
              <Reveal key={mp.slug} delay={i * 0.08}>
                <div className="group h-full flex flex-col rounded-2xl border border-white/10 bg-card/60 overflow-hidden hover:border-gold/50 transition">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={mp.image}
                      alt={mp.fullTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-medium text-gold">
                      <MapPin className="size-3.5" />
                      <span>{mp.city}</span>
                    </div>
                  </div>

                  <div className="flex flex-col flex-1 p-6">
                    <h3 className="text-lg font-display text-foreground">
                      {mp.city}: {mp.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground flex-1">
                      Click on the link below to find the complete details of
                      the meeting point.
                    </p>
                    <Link
                      to="/meeting-point/$slug"
                      params={{ slug: mp.slug }}
                      className="mt-5 inline-flex items-center justify-center rounded-full bg-gradient-gold text-gold-foreground px-5 py-2.5 text-sm font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition-transform"
                    >
                      Meeting Point
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal>
            <div className="rounded-2xl border border-white/10 bg-card/60 p-8 text-center">
              <MapPin className="mx-auto size-8 text-gold" />
              <h2 className="mt-4 text-2xl font-display">
                Can't find your meeting point?
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Get in touch and we'll send you the exact location, directions
                and a photo so you know exactly where to be.
              </p>
              <a
                href="mailto:hello@goldentourguide.com"
                className="mt-5 inline-flex items-center rounded-full bg-gradient-gold text-gold-foreground px-6 py-2.5 text-sm font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition-transform"
              >
                Contact us
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
