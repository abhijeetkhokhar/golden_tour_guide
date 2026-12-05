import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { tours } from "@/data/tours";
import { addressFromMapUrl } from "@/lib/meeting-point";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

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
  address: addressFromMapUrl(tour.meetingPoint.mapEmbedUrl),
}));

function MeetingPointPage() {
  return (
    <SiteLayout>
      <section className="pt-8 pb-8 md:pt-12 md:pb-10">
        <div className="page-container">
          <Reveal>
            <h1 className="text-[clamp(2rem,1.4rem+2.2vw,3rem)] leading-[1.08] tracking-[-0.03em]">
              Meeting Points
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-ink-soft">
              Click on your tour below to find the complete meeting point details, including exact
              location, directions and what to look for on arrival.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-12 md:pb-16">
        <div className="page-container grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {meetingPoints.map((mp, i) => (
            <motion.article
              key={mp.slug}
              initial={{ opacity: 0.001, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group h-full"
            >
              <Link
                to={mp.route}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-[box-shadow,transform] duration-200 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <img
                    src={mp.image}
                    alt={`${mp.fullTitle} meeting point`}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="chip absolute top-3 left-3 border-white/0 bg-white/95 shadow-xs">
                    <MapPin className="size-3.5 text-ink-muted" aria-hidden />
                    {mp.city}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-lg leading-snug">
                    {mp.city}: {mp.title}
                  </h2>
                  {mp.address && (
                    <p className="mt-2 flex gap-2 text-[0.9375rem] text-ink-soft">
                      <MapPin className="mt-1 size-4 shrink-0 text-ink-muted" aria-hidden />
                      {mp.address}
                    </p>
                  )}
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-ink">
                    Meeting Point
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="page-container">
          <Reveal>
            <div className="flex flex-col gap-5 rounded-2xl border border-line bg-sand/60 p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div className="max-w-xl">
                <h2 className="text-2xl">Can't find your meeting point?</h2>
                <p className="mt-2 text-ink-soft">
                  Get in touch and we'll send you the exact location, directions and a photo so you
                  know exactly where to be.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/34623414709"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp us
                </a>
                <a href="mailto:hello@goldentourguide.com" className="btn btn-secondary">
                  <Mail className="size-4" aria-hidden /> Contact us
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
