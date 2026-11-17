import { Link } from "@tanstack/react-router";
import { Star, Clock, MapPin, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Tour } from "@/data/tours";

export function TourCard({ tour, index = 0 }: { tour: Tour; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0.001, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card shadow-elegant hover:border-gold/40 transition-colors"
    >
      <Link to="/$slug" params={{ slug: tour.slug }} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={tour.imageCard}
            srcSet={`${tour.imageCard} 800w, ${tour.image} 1600w`}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            alt={tour.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-transparent" />
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-navy-deep/80 backdrop-blur px-3 py-1 text-xs">
              <MapPin className="size-3 text-gold" />
              {tour.city}
            </span>
            {tour.award && (
              <span className="rounded-full bg-gradient-gold text-gold-foreground px-3 py-1 text-xs font-semibold">
                {tour.award}
              </span>
            )}
          </div>
          <div className="absolute bottom-4 right-4">
            <span className="rounded-full bg-navy-deep/85 backdrop-blur px-4 py-1.5 text-sm font-display">
              from <span className="text-gold font-semibold">€{tour.price}</span>
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1 text-gold">
              <Star className="size-3.5 fill-gold" />
              {tour.rating.toFixed(1)}
            </span>
            <span>·</span>
            <span>{tour.reviews.toLocaleString()} reviews</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" />
              {tour.duration}
            </span>
          </div>
          <h3 className="mt-3 text-xl font-display leading-tight group-hover:text-gold transition-colors">
            {tour.shortTitle}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{tour.tagline}</p>
          <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-gold">
            Discover more
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
