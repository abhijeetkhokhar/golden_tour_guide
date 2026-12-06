import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Tour } from "@/data/tours";

/**
 * Signature tour card (DESIGN.md › Tour Card). The whole card is one link.
 * Hover: lift + slow, small photo zoom. Entrance: one gentle fade-up.
 */
export function TourCard({ tour, index = 0 }: { tour: Tour; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0.001, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index, 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full"
    >
      <Link
        to="/$slug"
        params={{ slug: tour.slug }}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-1 hover:shadow-lift focus-visible:-translate-y-1"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
          <img
            src={tour.imageCard}
            srcSet={`${tour.imageCard} 800w, ${tour.image} 1600w`}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            alt={tour.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-3 top-3 flex flex-wrap gap-2">
            <span className="chip border-white/0 bg-white/95 shadow-xs">
              <MapPin className="size-3.5 text-ink-muted" aria-hidden />
              {tour.city}
            </span>
            {tour.award && <span className="chip chip-gold shadow-xs">{tour.award}</span>}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="tabular flex items-center gap-x-1.5 whitespace-nowrap text-[0.8125rem] text-ink-muted">
            <span className="inline-flex items-center gap-1 font-semibold text-ink">
              <Star className="size-3.5 fill-gold text-gold" aria-hidden />
              {tour.rating.toFixed(1)}
            </span>
            <span>
              ({tour.reviews.toLocaleString("en-US")}
              <span className="sr-only"> reviews</span>)
            </span>
            <span className="ml-auto inline-flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden />
              {tour.duration}
            </span>
          </div>

          <h3 className="mt-2.5 text-xl leading-snug">{tour.shortTitle}</h3>
          <p className="mt-1.5 mb-5 line-clamp-2 text-[0.9375rem] text-ink-soft">{tour.tagline}</p>

          <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
            <p className="text-[0.8125rem] text-ink-muted">
              From{" "}
              <span className="tabular font-display text-xl font-semibold text-ink">€{tour.price}</span>
              <span className="block">per person</span>
            </p>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
              Discover more
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
