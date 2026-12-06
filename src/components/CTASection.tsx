import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Clock, Star } from "lucide-react";
import skyline from "@/assets/hero-barcelona-1280.webp";
import { tours, type Tour } from "@/data/tours";

/**
 * Closing call to action: a navy panel over the Barcelona skyline. Left, one promise and the next step, with
 * the risk-reversal points right under the buttons. Right, the four tours drift
 * past slowly as a tilted postcard wall (three columns on desktop, one row on phones), so the
 * last thing a visitor sees is the experience itself. The drift pauses on hover
 * and stops for reduced motion; the postcards are decorative (the buttons act).
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const fromPrice = Math.min(...tours.map((t) => t.price));
const promises = ["Free cancellation up to 24h", "Licensed local guides", "Mobile voucher"];

function Postcard({ tour, wide = false }: { tour: Tour; wide?: boolean }) {
  return (
    <div className={`shrink-0 overflow-hidden rounded-2xl bg-white p-1.5 shadow-float ${wide ? "w-48" : "w-full"}`}>
      <div className="relative">
        <img
          src={tour.imageCard}
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
        <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-1.5 py-0.5 text-[0.625rem] font-semibold text-ink">
          <Star className="size-2.5 fill-gold text-gold" />
          {tour.rating.toFixed(1)}
        </span>
      </div>
      <div className="px-1.5 pb-1 pt-1.5">
        <p className="truncate font-display text-[0.8125rem] font-semibold text-ink">{tour.shortTitle}</p>
        <p className="mt-0.5 flex items-center justify-between gap-2 text-[0.6875rem] text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-2.5" />
            {tour.duration}
          </span>
          <span>
            from <span className="font-semibold text-ink">€{tour.price}</span>
          </span>
        </p>
      </div>
    </div>
  );
}

/* A column of postcards that scrolls upward forever (the list is doubled so the loop is seamless). */
function Column({ list, duration, reverse = false }: { list: Tour[]; duration: number; reverse?: boolean }) {
  return (
    <div className="w-[11.5rem] shrink-0">
      <div
        className={`flex flex-col gap-3.5 [animation-duration:var(--d)] [animation-iteration-count:infinite] [animation-name:marquee-up] [animation-timing-function:linear] group-hover/cta:[animation-play-state:paused] ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
        style={{ "--d": `${duration}s` } as CSSProperties}
      >
        {[...list, ...list].map((t, i) => (
          <Postcard key={`${t.slug}-${i}`} tour={t} />
        ))}
      </div>
    </div>
  );
}

export function CTASection() {
  const still = !!useReducedMotion();
  const colA = [tours[0], tours[2], tours[1], tours[3]];
  const colB = [tours[1], tours[3], tours[0], tours[2]];
  const colC = [tours[2], tours[0], tours[3], tours[1]];

  const rise = (delay: number) =>
    still
      ? {}
      : {
          initial: { opacity: 0.001, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.5, ease: EASE, delay },
        };

  return (
    <section className="py-16 md:py-20">
      <div className="page-container">
        <div className="group/cta relative isolate grid overflow-hidden rounded-3xl bg-navy-deep lg:h-[27rem] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          {/* Background: the Barcelona skyline in navy, a fine dot texture and a warm glow */}
          <img
            src={skyline}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-10 size-full object-cover opacity-30 mix-blend-luminosity"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/40"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_right,black,transparent_70%)]"
            aria-hidden="true"
          />
          <motion.div
            className="pointer-events-none absolute -bottom-40 -left-24 -z-10 size-[28rem] rounded-full bg-gold/25 blur-3xl"
            animate={still ? undefined : { opacity: [0.6, 1, 0.6], scale: [1, 1.08, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          />

          <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:py-10 lg:pl-12 lg:pr-4">
            <motion.p {...rise(0)} className="inline-flex items-center gap-2 text-sm text-white/70">
              <span className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-3.5 fill-gold text-gold" aria-hidden />
                ))}
              </span>
              Award-winning tours, every year since 2023
            </motion.p>

            <motion.h2
              {...rise(0.08)}
              className="mt-3 font-display text-[clamp(1.875rem,1.3rem+1.8vw,2.75rem)] font-semibold leading-[1.05] tracking-tight text-white"
            >
              Your best day in Spain is{" "}
              <span className="relative whitespace-nowrap">
                one booking away.
                <motion.svg
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-2.5 w-full"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M2 9 C 50 2, 120 2, 198 7"
                    fill="none"
                    stroke="var(--color-gold)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={still ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.8, ease: "easeInOut" }}
                  />
                </motion.svg>
              </span>
            </motion.h2>

            <motion.p {...rise(0.16)} className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-white/75">
              Skip the queues at Gaudí's masterpieces and Madrid's Royal Palace, with a licensed guide who
              knows every story. Tours from <span className="font-semibold text-white">€{fromPrice}</span>.
            </motion.p>

            <motion.div {...rise(0.24)} className="mt-6 flex flex-wrap gap-3">
              <Link to="/tours" className="btn btn-primary btn-lg group">
                Find your tour
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <Link
                to="/contact-us"
                className="btn btn-lg border border-white/25 bg-white/5 text-white backdrop-blur-sm hover:bg-white/10"
              >
                Talk to us
              </Link>
            </motion.div>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {promises.map((p, i) => (
                <motion.li
                  key={p}
                  {...rise(0.32 + i * 0.06)}
                  className="inline-flex items-center gap-1.5 text-sm text-white/80"
                >
                  <span className="grid size-4 place-items-center rounded-full bg-success text-white">
                    <Check className="size-2.5" strokeWidth={3} aria-hidden />
                  </span>
                  {p}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Desktop: a tilted wall of postcards, three columns drifting in turns */}
          <div className="relative hidden overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent),linear-gradient(to_right,transparent,black_14%)] [mask-composite:intersect] lg:block" aria-hidden="true">
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 rotate-[-10deg] gap-3.5">
              <Column list={colA} duration={34} />
              <Column list={colB} duration={40} reverse />
              <Column list={colC} duration={30} />
            </div>
          </div>

          {/* Phones and tablets: one row drifting left */}
          <div
            className="relative overflow-hidden pb-7 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] lg:hidden"
            aria-hidden="true"
          >
            <div className="flex w-max gap-3.5 pl-4 [animation:marquee-left_40s_linear_infinite] group-hover/cta:[animation-play-state:paused]">
              {[...tours, ...tours].map((t, i) => (
                <Postcard key={`${t.slug}-${i}`} tour={t} wide />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
