import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import parkGuell from "@/assets/tour-park-guell-800.webp";
import sagrada from "@/assets/tour-sagrada-familia-800.webp";
import royal from "@/assets/tour-royal-palace-800.webp";
import walking from "@/assets/tour-walking-800.webp";

/**
 * About page, "The pillars of our experiences", after the MotionSites "Halo Benefits" design:
 * a header row (title and a dark pill button on the left, the lead on the right), then the four
 * pillars as one row of cards. One card is open at a time: it widens, turns light and shows its
 * photo; the others stay narrow and navy, title at the top and text at the bottom. Hover or focus
 * opens a card. Phones get a swipe row and tablets a grid, every photo shown.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const values = [
  {
    title: "Officially Certified",
    text: "Every guide is licensed by the local Tourism Authority, ensuring deep historical context and professional service.",
    image: sagrada,
  },
  {
    title: "Travellers First",
    text: "We focus on real attention and offer zero rushing to give you an authentic experience.",
    image: parkGuell,
  },
  {
    title: "Local Storytellers",
    text: "Our guides don't just memorize facts — they live in, love, and actively shape the cities they show you.",
    image: walking,
  },
  {
    title: "Spain-Wide",
    text: "From Barcelona's modernist architecture to Madrid's royal courts, our handpicked network has you covered.",
    image: royal,
  },
];

export function AboutPillars() {
  const [active, setActive] = useState(0);
  const still = !!useReducedMotion();

  const rise = (delay: number) =>
    still
      ? {}
      : {
          initial: { opacity: 0.001, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px 0px" },
          transition: { duration: 0.5, ease: EASE, delay },
        };

  return (
    <section className="py-16 md:py-20">
      <div className="page-container">
        {/* Header row */}
        <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
          <motion.div {...rise(0)}>
            <h2 className="section-title">The pillars of our experiences.</h2>
            <Link
              to="/tours"
              className="group mt-5 inline-flex min-h-11 items-center gap-3 rounded-full bg-navy-deep py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ink"
            >
              Browse our tours
              <span className="grid size-8 place-items-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </Link>
          </motion.div>
          <motion.p {...rise(0.08)} className="text-lg leading-relaxed text-ink-soft md:pt-1 md:text-xl">
            We design and operate every single itinerary around four core values to ensure your time in
            Spain is unforgettable.
          </motion.p>
        </div>

        {/* Desktop: one row, the open card widens and shows its photo */}
        <motion.ul {...rise(0.16)} className="mt-10 hidden h-[19rem] gap-3 lg:flex">
          {values.map((v, i) => {
            const open = i === active;
            return (
              <li
                key={v.title}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                style={{ flexGrow: open ? 2.3 : 1 }}
                className={`relative min-w-0 basis-0 cursor-default overflow-hidden rounded-2xl p-6 outline-offset-4 transition-[flex-grow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  open ? "bg-gold-soft" : "bg-navy-deep"
                }`}
              >
                {/* Photo, revealed on the right of the open card */}
                <img
                  src={v.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  aria-hidden="true"
                  className={`absolute inset-y-0 right-0 h-full w-[55%] object-cover transition-[opacity,transform] duration-500 [mask-image:linear-gradient(to_right,transparent,black_35%)] ${
                    open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                  }`}
                />
                <div className="relative flex h-full flex-col justify-between">
                  <h3
                    className={`max-w-[12rem] font-display text-xl font-semibold leading-snug tracking-tight transition-colors duration-300 ${
                      open ? "text-ink" : "text-white"
                    }`}
                  >
                    {v.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed transition-colors duration-300 ${
                      open ? "max-w-[45%] text-ink-soft" : "text-white/70"
                    }`}
                  >
                    {v.text}
                  </p>
                </div>
              </li>
            );
          })}
        </motion.ul>

        {/* Phones and tablets: every pillar with its photo */}
        <ul
          aria-label="Our four pillars"
          tabIndex={0}
          className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 outline-offset-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:hidden"
        >
          {values.map((v, i) => (
            <motion.li
              key={v.title}
              {...rise(i * 0.06)}
              className={`w-[80%] shrink-0 snap-start overflow-hidden rounded-2xl sm:w-auto ${i === 0 ? "bg-gold-soft" : "bg-navy-deep"}`}
            >
              <img
                src={v.image}
                alt=""
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                className="h-36 w-full object-cover"
              />
              <div className="p-5">
                <h3 className={`font-display text-lg font-semibold ${i === 0 ? "text-ink" : "text-white"}`}>
                  {v.title}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? "text-ink-soft" : "text-white/70"}`}>
                  {v.text}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
