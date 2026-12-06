import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useId, useMemo, useState } from "react";
import { ArrowRight, Award, ChevronDown, Clock, MapPin, Star, Zap } from "lucide-react";
import { tours, type Tour } from "@/data/tours";
import hero1280 from "@/assets/hero-barcelona-1280.webp";
import hero1920 from "@/assets/hero-barcelona-1920.webp";

/*
 * Home hero, after the MotionSites "Travel Booking" pattern, made our own:
 * - a rounded photo panel with the headline;
 * - the four tours as round photos on the right: picking one crossfades the panel to that
 *   tour and shows its card (name, tagline, rating, duration, price);
 * - a white "tour finder" bar along the bottom edge: City → Tour → View tour.
 * It only links to our own tour pages; booking (BookNowButton → Rezdy) is untouched.
 * No autoplay: the photo changes only when the visitor chooses.
 */

const ease = [0.22, 1, 0.36, 1] as const;
const cities = ["Barcelona", "Madrid"] as const;
type City = (typeof cities)[number];

/** The sharpest photo we have for each tour's hero background. */
function heroImage(tour: Tour) {
  // Park Güell's hero is the wide 1280/1920 panorama; the others use their full tour photo.
  return tour.slug === "park-guell"
    ? { src: hero1920, srcSet: `${hero1280} 1280w, ${hero1920} 1920w` }
    : { src: tour.image, srcSet: undefined };
}

/** The tour shown when the page opens. */
const defaultTour = tours.find((t) => t.slug === "sagrada-familia") ?? tours[0];

export function HomeHero() {
  const [selected, setSelected] = useState<Tour>(defaultTour);
  const [city, setCity] = useState<City>(defaultTour.city);
  const cityTours = useMemo(() => tours.filter((t) => t.city === city), [city]);
  const cityId = useId();
  const tourId = useId();
  const img = heroImage(selected);

  const pick = (t: Tour) => {
    setSelected(t);
    setCity(t.city);
  };

  const pickCity = (c: City) => {
    setCity(c);
    const first = tours.find((t) => t.city === c);
    if (first) setSelected(first);
  };

  return (
    <section className="pt-3 md:pt-4">
      <div className="page-container">
        <div className="relative flex flex-col overflow-hidden rounded-3xl bg-navy-deep lg:h-[calc(100svh-6.75rem)] lg:min-h-[28rem] lg:max-h-[46rem]">
          {/* Background photo: crossfades when another tour is chosen */}
          <AnimatePresence initial={false}>
            <motion.img
              key={selected.slug}
              src={img.src}
              srcSet={img.srcSet}
              sizes="(min-width: 1320px) 1320px, 100vw"
              alt={selected.title}
              width={1920}
              height={1088}
              fetchPriority={selected.slug === defaultTour.slug ? "high" : "auto"}
              decoding="async"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease }}
              className="absolute inset-0 size-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/85 via-navy-deep/45 to-navy-deep/10" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-deep/60 to-transparent" />

          <div className="relative grid flex-1 content-center gap-6 px-6 pt-10 pb-6 sm:px-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10 lg:px-12 lg:pt-6 lg:pb-4">
            {/* Headline */}
            <div className="max-w-2xl">
              <motion.p
                initial={{ opacity: 0.001, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease }}
                className="flex items-center gap-2 text-sm text-white/85"
              >
                <span className="flex gap-0.5" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-gold text-gold" />
                  ))}
                </span>
                <span>
                  <b className="tabular font-semibold text-white">4.9/5</b> from 45,000+ travellers
                </span>
              </motion.p>
              <motion.h1
                initial={{ opacity: 0.001, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease }}
                className="mt-4 text-[clamp(2.25rem,1.3rem+2.8vw,4rem)] leading-[1.02] tracking-[-0.03em] text-white"
              >
                Book your guided tour across Spain.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0.001, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease }}
                className="mt-4 max-w-xl text-base text-white/85 lg:text-[1.0625rem]"
              >
                Skip the queues. Walk with certified local guides. From Park Güell's mosaics to
                Madrid's Royal Palace — see Spain the way it deserves.
              </motion.p>
            </div>

            {/* Tour picker: card for the chosen tour + round photos */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selected.slug}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25, ease }}
                  className="relative order-2 hidden w-68 overflow-hidden rounded-2xl bg-white p-4 shadow-float lg:order-1 lg:block xl:w-72 xl:p-5"
                >
                  {/* Gold accent that draws in each time a tour is chosen */}
                  <motion.span
                    aria-hidden
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, ease, delay: 0.1 }}
                    className="absolute inset-x-0 top-0 h-1 origin-left bg-gold"
                  />

                  {selected.award && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 420, damping: 22, delay: 0.2 }}
                      className="mb-2.5 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-gold-soft px-2 py-0.5 text-[0.6875rem] font-semibold text-amber"
                    >
                      <Award className="size-3" aria-hidden />
                      {selected.award}
                    </motion.span>
                  )}
                  <p className="flex items-center gap-1.5 text-[0.8125rem] text-ink-muted">
                    <MapPin className="size-3.5" aria-hidden /> {selected.city}
                  </p>
                  <p className="mt-1.5 font-display text-lg font-semibold leading-snug text-ink xl:text-xl">
                    {selected.shortTitle}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{selected.tagline}</p>

                  <div className="tabular mt-3 flex items-center gap-1.5 text-[0.8125rem] text-ink-muted">
                    <span className="flex gap-0.5" role="img" aria-label={`Rated ${selected.rating.toFixed(1)} out of 5`}>
                      {[0, 1, 2, 3, 4].map((i) => (
                        <motion.span
                          key={i}
                          initial={{ scale: 0, rotate: -40 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: 0.2 + i * 0.06, type: "spring", stiffness: 480, damping: 16 }}
                        >
                          <Star
                            className={`size-3.5 ${i < Math.round(selected.rating) ? "fill-gold text-gold" : "fill-line text-line"}`}
                            aria-hidden
                          />
                        </motion.span>
                      ))}
                    </span>
                    <b className="font-semibold text-ink">{selected.rating.toFixed(1)}</b>
                    <span>({selected.reviews.toLocaleString("en-US")})</span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-full bg-sand px-2 py-1 text-ink-soft">
                      <Clock className="size-3" aria-hidden /> {selected.duration}
                    </span>
                    {selected.title.includes("Skip-the-Line") && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-navy-deep px-2 py-1 font-medium text-white">
                        <Zap className="size-3 fill-gold text-gold" aria-hidden /> Skip the line
                      </span>
                    )}
                  </div>

                  <Link
                    to="/$slug"
                    params={{ slug: selected.slug }}
                    className="group mt-4 flex items-center justify-between border-t border-line pt-3 text-sm"
                  >
                    <span className="tabular text-ink-muted">
                      From <b className="font-display text-lg font-semibold text-ink">€{selected.price}</b>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                      View tour
                      <span className="grid size-7 place-items-center rounded-full bg-navy-deep text-white transition-transform duration-200 group-hover:translate-x-0.5">
                        <ArrowRight className="size-3.5" aria-hidden />
                      </span>
                    </span>
                  </Link>
                </motion.div>
              </AnimatePresence>

              <div
                role="radiogroup"
                aria-label="Choose a tour to preview"
                className="order-1 flex gap-2.5 lg:order-2 lg:flex-col"
              >
                {tours.map((t) => {
                  const active = t.slug === selected.slug;
                  return (
                    <button
                      key={t.slug}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={`${t.shortTitle}, ${t.city}`}
                      title={t.shortTitle}
                      onClick={() => pick(t)}
                      className={`relative size-12 shrink-0 overflow-hidden rounded-full transition-[box-shadow,transform] duration-200 hover:scale-105 md:size-14 ${
                        active ? "ring-[3px] ring-gold" : "ring-2 ring-white/60 hover:ring-white"
                      }`}
                    >
                      <img src={t.imageCard} alt="" className="size-full object-cover" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          {/* Tour finder bar, along the panel's lower edge */}
          <form
            onSubmit={(e) => e.preventDefault()}
            aria-label="Find a tour"
            className="relative z-10 shrink-0 mx-3 mb-3 grid gap-px overflow-hidden rounded-2xl bg-line shadow-float sm:mx-6 sm:mb-6 sm:grid-cols-2 lg:mx-auto lg:mb-8 lg:w-full lg:max-w-[54rem] lg:grid-cols-[1fr_1.25fr_1fr_auto] lg:rounded-full"
          >
            <div className="relative bg-white px-5 py-3 transition-colors focus-within:bg-ivory lg:rounded-l-full lg:pl-7">
              <label htmlFor={cityId} className="block text-xs font-medium text-ink-muted">
                City
              </label>
              <select
                id={cityId}
                value={city}
                onChange={(e) => pickCity(e.target.value as City)}
                className="mt-0.5 w-full cursor-pointer appearance-none rounded-md bg-transparent pr-6 font-semibold text-ink outline-none focus-visible:underline focus-visible:decoration-gold focus-visible:decoration-2 focus-visible:underline-offset-4"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-5 bottom-3.5 size-4 text-ink-muted" aria-hidden />
            </div>

            <div className="relative bg-white px-5 py-3 transition-colors focus-within:bg-ivory">
              <label htmlFor={tourId} className="block text-xs font-medium text-ink-muted">
                Tour
              </label>
              <select
                id={tourId}
                value={selected.slug}
                onChange={(e) => {
                  const t = tours.find((x) => x.slug === e.target.value);
                  if (t) pick(t);
                }}
                className="mt-0.5 w-full cursor-pointer appearance-none truncate rounded-md bg-transparent pr-6 font-semibold text-ink outline-none focus-visible:underline focus-visible:decoration-gold focus-visible:decoration-2 focus-visible:underline-offset-4"
              >
                {cityTours.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.shortTitle}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-5 bottom-3.5 size-4 text-ink-muted" aria-hidden />
            </div>

            <div className="bg-white px-5 py-3">
              <p className="text-xs font-medium text-ink-muted">Duration and price</p>
              <p className="tabular mt-0.5 flex gap-3 whitespace-nowrap font-semibold text-ink">
                <span>{selected.duration}</span>
                <span>
                  <span className="font-normal text-ink-muted">from</span> €{selected.price}
                </span>
              </p>
            </div>

            <div className="flex items-center bg-white p-2 lg:rounded-r-full">
              <Link
                to="/$slug"
                params={{ slug: selected.slug }}
                className="btn btn-primary btn-lg w-full lg:w-auto"
              >
                View tour <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
