import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MapPin, Zap } from "lucide-react";
import { tours } from "@/data/tours";

/**
 * Tours page header, after the MotionSites "yondering." hero: a wide scenic panel (one of our
 * four tours at a time), the page heading centred over it with a light pill button and a text
 * link, and a thin bar along the bottom: where this photo is, a scroll cue, and a 01 / 04 counter
 * with arrows. The photo changes only when the visitor uses the arrows or the dots (no autoplay);
 * reduced motion swaps it without the fade.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

export function ToursHero() {
  const [i, setI] = useState(0);
  const still = !!useReducedMotion();
  const t = tours[i];
  const go = (d: number) => setI((n) => (n + d + tours.length) % tours.length);
  const pad = (n: number) => String(n).padStart(2, "0");

  const rise = (delay: number) =>
    still
      ? {}
      : {
          initial: { opacity: 0.001, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease: EASE, delay },
        };

  return (
    <section className="pt-3 md:pt-4">
      <div className="page-container">
        <div className="relative isolate flex min-h-[30rem] flex-col overflow-hidden rounded-3xl bg-navy-deep md:min-h-[34rem]">
          <AnimatePresence initial={false}>
            <motion.img
              key={t.slug}
              src={t.image}
              alt=""
              aria-hidden="true"
              decoding="async"
              fetchPriority={i === 0 ? "high" : "auto"}
              initial={still ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="absolute inset-0 -z-10 size-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 -z-10 bg-navy-deep/45" aria-hidden="true" />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/30 via-transparent to-navy-deep/80"
            aria-hidden="true"
          />

          {/* Centre: heading, line, actions */}
          <div className="flex flex-1 flex-col items-center justify-center px-6 pt-14 pb-8 text-center">
            <motion.p {...rise(0)} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90 ring-1 ring-white/20 backdrop-blur-sm">
              <Zap className="size-3.5 fill-gold text-gold" aria-hidden />
              Guided tours in Barcelona and Madrid
            </motion.p>
            <motion.h1
              {...rise(0.08)}
              className="mt-5 max-w-3xl text-[clamp(2.5rem,1.5rem+3.4vw,4.5rem)] leading-[1] tracking-[-0.035em] text-white"
            >
              Every moment,{" "}
              <br />
              expertly guided.
            </motion.h1>
            <motion.p {...rise(0.16)} className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
              Skip-the-line tickets and certified local guides. Pick your city and start exploring.
            </motion.p>
            <motion.div {...rise(0.24)} className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <a
                href="#tour-list"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-ivory px-6 text-sm font-semibold text-ink shadow-float transition-colors duration-200 hover:bg-white"
              >
                Find your tour
                <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden />
              </a>
              <Link
                to="/$slug"
                params={{ slug: t.slug }}
                className="group inline-flex min-h-11 items-center gap-1.5 border-b border-white/50 text-sm font-semibold text-white transition-colors hover:border-white"
              >
                See {t.shortTitle} from €{t.price}
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </motion.div>
          </div>

          {/* Bottom bar: where this is, scroll cue, counter */}
          <div className="relative flex items-center justify-between gap-4 border-t border-white/15 px-5 py-4 text-white sm:px-8">
            <Link
              to="/$slug"
              params={{ slug: t.slug }}
              className="group flex min-w-0 items-center gap-3"
            >
              <MapPin className="size-4 shrink-0 text-gold" aria-hidden />
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={t.slug}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="min-w-0 text-left text-xs leading-tight"
                >
                  <span className="block font-semibold uppercase tracking-wide">{t.city}</span>
                  <span className="flex items-center gap-1 truncate text-white/70 group-hover:text-white">
                    {t.shortTitle}
                    <ArrowUpRight className="size-3" aria-hidden />
                  </span>
                </motion.span>
              </AnimatePresence>
            </Link>

            <a
              href="#tour-list"
              className="hidden items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-white/80 hover:text-white md:inline-flex"
            >
              Scroll to explore
              <motion.span
                animate={still ? undefined : { y: [0, 3, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="size-3.5" aria-hidden />
              </motion.span>
            </a>

            <div className="flex shrink-0 items-center gap-2">
              <span className="tabular text-xs text-white/80" aria-live="polite">
                {pad(i + 1)} / {pad(tours.length)}
              </span>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous photo"
                className="grid size-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10"
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next photo"
                className="grid size-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10"
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
