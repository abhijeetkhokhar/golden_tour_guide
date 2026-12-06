import { useEffect, useRef, useState, type CSSProperties } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { Pause, Play, Star } from "lucide-react";
import { testimonials, type Testimonial } from "@/data/testimonials";
import { getTourBySlug, tours } from "@/data/tours";

/**
 * "What travellers say": a compact wall of reviews. A rating badge beside the
 * heading (computed from the real ratings and review counts in src/data/tours.ts),
 * then one slim row of review cards drifting past. Each card
 * leads with the reviewer's own best line, then a two-line extract, their name and
 * the tour they took. Rows pause on hover, on focus, or with the pause button,
 * and stand still for reduced motion.
 */

const totalReviews = tours.reduce((n, t) => n + t.reviews, 0);
const avgRating = tours.reduce((n, t) => n + t.rating * t.reviews, 0) / totalReviews;

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function ReviewCard({ r, copy = false }: { r: Testimonial; copy?: boolean }) {
  const tour = r.tour ? getTourBySlug(r.tour) : undefined;
  return (
    <figure
      aria-hidden={copy || undefined}
      className="group/card flex w-[19rem] shrink-0 flex-col rounded-2xl border border-line bg-white p-5 shadow-xs transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-card motion-reduce:hover:translate-y-0 sm:w-[22rem]"
    >
      <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star
            key={i}
            className="size-3.5 fill-gold text-gold transition-transform duration-300 group-hover/card:scale-125"
            style={{ transitionDelay: `${i * 40}ms` }}
            aria-hidden
          />
        ))}
      </div>
      {r.highlight && (
        <p className="mt-3 line-clamp-2 min-h-[2.75rem] font-display text-[1.0625rem] font-semibold leading-snug text-ink">“{r.highlight}”</p>
      )}
      <blockquote className="mb-4 mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-soft" title={r.quote}>
        {r.quote.replace(/\s{2,}/g, " ")}
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-2.5 border-t border-line pt-3.5">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy-deep text-[0.6875rem] font-semibold text-white">
          {initials(r.name)}
        </span>
        <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">{r.name}</span>
        {tour && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-sand py-0.5 pl-0.5 pr-2.5 text-xs text-ink-soft">
            <img src={tour.imageCard} alt="" loading="lazy" decoding="async" className="size-5 rounded-full object-cover" />
            {tour.shortTitle}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

function Row({
  list,
  duration,
  paused,
}: {
  list: Testimonial[];
  duration: number;
  paused: boolean;
}) {
  return (
    <div
      className={`overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]`}
    >
      <div
        className={`flex w-max gap-4 py-2 [animation-duration:var(--d)] [animation-iteration-count:infinite] [animation-name:marquee-left] [animation-timing-function:linear] group-hover/rev:[animation-play-state:paused] group-focus-within/rev:[animation-play-state:paused] ${paused ? "[animation-play-state:paused]" : ""}`}
        style={{ "--d": `${duration}s` } as CSSProperties}
      >
        {list.map((r) => (
          <ReviewCard key={r.name} r={r} />
        ))}
        {list.map((r) => (
          <ReviewCard key={`${r.name}-copy`} r={r} copy />
        ))}
      </div>
    </div>
  );
}

function RatingBadge() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const still = !!useReducedMotion();
  const on = inView || still;
  const [score, setScore] = useState(avgRating);
  const [count, setCount] = useState(totalReviews);

  useEffect(() => {
    if (!inView || still) return;
    const a = animate(0, avgRating, { duration: 1.2, ease: "easeOut", onUpdate: setScore });
    const b = animate(0, totalReviews, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setCount(Math.round(v)) });
    return () => {
      a.stop();
      b.stop();
    };
  }, [inView, still]);

  return (
    <div
      ref={ref}
      className="inline-flex items-center gap-3 rounded-full border border-line bg-white py-2 pl-2 pr-4 shadow-xs"
    >
      <span className="relative grid size-10 place-items-center rounded-full bg-navy-deep font-display text-base font-semibold text-white">
        <span className="tabular">{score.toFixed(1)}</span>
        {!still && inView && (
          <motion.span
            aria-hidden
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ delay: 1.2, duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0 rounded-full ring-2 ring-gold"
          />
        )}
      </span>
      <span>
        <span className="flex gap-0.5" role="img" aria-label={`Rated ${avgRating.toFixed(1)} out of 5`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              initial={still ? false : { scale: 0, rotate: -40 }}
              animate={on ? { scale: 1, rotate: 0 } : undefined}
              transition={{ delay: 0.15 + i * 0.09, type: "spring", stiffness: 460, damping: 15 }}
            >
              <Star className="size-3.5 fill-gold text-gold" aria-hidden />
            </motion.span>
          ))}
        </span>
        <span className="mt-0.5 block text-xs text-ink-soft">
          <span className="tabular font-semibold text-ink">{count.toLocaleString("en")}</span> reviews of our tours
        </span>
      </span>
    </div>
  );
}

export function Testimonials() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="py-14 md:py-20">
      <div className="page-container">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 className="section-title max-w-xl">Loved by the travellers who've been there.</h2>
          <div className="flex items-center gap-3">
            <RatingBadge />
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play reviews" : "Pause reviews"}
              aria-pressed={paused}
              className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors duration-200 hover:border-ink motion-reduce:hidden"
            >
              {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0.001, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="group/rev mx-auto mt-8 max-w-[90rem]"
      >
        <Row list={testimonials} duration={55} paused={paused} />
      </motion.div>
    </section>
  );
}
