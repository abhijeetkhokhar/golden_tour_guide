import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { tours } from "@/data/tours";

/**
 * "Already booked?" on Home and Tours: one slim band. A small scene tells the
 * story in a glance (your booked ticket, a dotted path, the pin on the real
 * meeting spot, cycling through the four tours), then one line of copy and a
 * direct link per tour. The scene is decorative and holds still for reduced motion.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const points = tours.map((t) => ({
  slug: t.slug,
  title: t.shortTitle,
  thumb: t.imageCard,
  photo: t.meetingPoint.entranceImage,
  route: t.meetingPointRoute,
}));

function Scene() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-60px" });
  const still = !!useReducedMotion();
  const on = inView || still;
  const [i, setI] = useState(0);

  useEffect(() => {
    if (still || !inView) return;
    const t = setInterval(() => setI((n) => (n + 1) % points.length), 2800);
    return () => clearInterval(t);
  }, [inView, still]);

  const p = points[i];

  return (
    <div ref={ref} className="relative h-24 w-[15.5rem] shrink-0" aria-hidden="true">
      {/* Booked ticket */}
      <motion.div
        initial={still ? false : { opacity: 0, x: -12, rotate: -6 }}
        animate={on ? { opacity: 1, x: 0, rotate: -4 } : undefined}
        transition={{ duration: 0.5, ease: EASE }}
        className="absolute left-0 top-3 w-[7.5rem] rounded-xl border border-line bg-white p-2.5 shadow-card"
      >
        <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-1.5 py-0.5 text-[0.625rem] font-semibold text-success">
          <Check className="size-2.5" strokeWidth={3} />
          Booked
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={p.slug}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="mt-1.5 truncate font-display text-xs font-semibold text-ink"
          >
            {p.title}
          </motion.p>
        </AnimatePresence>
        <span className="mt-1.5 block h-1 w-12 rounded-full bg-line" />
      </motion.div>

      {/* Dotted path from ticket to spot */}
      <svg className="absolute left-[7.25rem] top-6 h-12 w-[4.5rem]" viewBox="0 0 72 48" fill="none">
        <motion.path
          d="M2 34 C 22 44, 44 4, 70 14"
          stroke="var(--color-gold)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="2 5"
          initial={still ? false : { pathLength: 0 }}
          animate={on ? { pathLength: 1 } : undefined}
          transition={{ delay: 0.35, duration: 0.8, ease: "easeInOut" }}
        />
      </svg>

      {/* The real meeting spot, with the pin */}
      <motion.div
        initial={still ? false : { opacity: 0, scale: 0.7 }}
        animate={on ? { opacity: 1, scale: 1 } : undefined}
        transition={{ delay: 0.9, type: "spring", stiffness: 360, damping: 20 }}
        className="absolute right-0 top-3 size-[4.75rem]"
      >
        <div className="relative size-full overflow-hidden rounded-full bg-sand ring-4 ring-white shadow-card">
          <AnimatePresence initial={false}>
            <motion.img
              key={p.slug}
              src={p.photo}
              alt=""
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 size-full object-cover"
            />
          </AnimatePresence>
        </div>
        <motion.span
          key={`pin-${p.slug}`}
          initial={still ? false : { y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 16 }}
          className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-gold text-ink ring-2 ring-white shadow-card"
        >
          <MapPin className="size-3.5" strokeWidth={2.5} />
        </motion.span>
      </motion.div>
    </div>
  );
}

export function MeetingPointPromo() {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-line bg-ivory p-5 sm:p-6 md:flex-row md:items-center md:gap-8 lg:px-8">
      <Scene />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
          <div className="min-w-0">
            <h2 className="font-display text-xl font-semibold tracking-tight text-ink md:text-2xl">
              Already booked? Know exactly where to meet.
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft md:text-[0.9375rem]">
              The address, a map and a photo of the spot where your guide waits.
            </p>
          </div>
          <Link
            to="/meeting-point"
            className="group hidden min-h-11 items-center gap-1.5 text-sm font-semibold text-ink lg:inline-flex"
          >
            All meeting points
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Meeting point for your tour">
          {points.map((p) => (
            <li key={p.slug}>
              <Link
                to={p.route}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-ink transition-[border-color,box-shadow] duration-200 hover:border-ink/30 hover:shadow-xs"
              >
                <img src={p.thumb} alt="" loading="lazy" decoding="async" className="size-7 rounded-full object-cover" />
                {p.title}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/meeting-point"
          className="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink lg:hidden"
        >
          All meeting points
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
