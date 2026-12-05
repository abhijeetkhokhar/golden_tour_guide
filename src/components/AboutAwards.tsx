import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { Award, Star, Trophy } from "lucide-react";
import sagrada from "@/assets/tour-sagrada-familia-800.webp";
import { tours } from "@/data/tours";

/**
 * About page, "Award-Winning Guided Experiences", after the MotionSites "Bento Grid Stats"
 * design: a three-column bento. Column 1: the two-tone heading over a tall card with a rising
 * pixel chart (one column per award year; hidden on phones, where the awards list says it). Column 2: an orbit card (Travellers' Choice wins)
 * over a photo card with the real review rating. Column 3: a navy text card (the lead and the
 * team quote) over a tall card listing every award. Tiles rise in turn, numbers count up, the
 * orbit turns slowly; reduced motion shows the finished grid. All figures come from the awards
 * list on this page and the ratings in src/data/tours.ts.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

export type AwardItem = { year: number; title: string; subtitle: string };

const totalReviews = tours.reduce((n, t) => n + t.reviews, 0);
const avgRating = tours.reduce((n, t) => n + t.rating * t.reviews, 0) / totalReviews;

function CountUp({ to, play, still, decimals = 0 }: { to: number; play: boolean; still: boolean; decimals?: number }) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!play || still) return;
    const c = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: setV });
    return () => c.stop();
  }, [play, still, to]);
  return <span className="tabular">{decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("en")}</span>;
}

function Tile({
  i,
  on,
  still,
  className,
  children,
}: {
  i: number;
  on: boolean;
  still: boolean;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={still ? false : { opacity: 0.001, y: 24 }}
      animate={on ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, ease: EASE, delay: 0.1 + i * 0.1 }}
      className={`relative overflow-hidden rounded-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function AboutAwards({ awards }: { awards: AwardItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  const still = !!useReducedMotion();
  const on = inView || still;
  const choiceWins = awards.filter((a) => a.title.includes("Travellers' Choice")).length;
  const first = awards[0]?.year;
  const last = awards[awards.length - 1]?.year;

  return (
    <section className="py-12 md:py-16">
      <div ref={ref} className="page-container grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Column 1 */}
        <div className="flex flex-col gap-4">
          <motion.h2
            initial={still ? false : { opacity: 0.001, y: 14 }}
            animate={on ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, ease: EASE }}
            className="section-title py-1 md:py-3"
          >
            Award-Winning
            <span className="block text-ink-muted">Guided Experiences</span>
          </motion.h2>

          <Tile i={0} on={on} still={still} className="hidden flex-1 flex-col bg-sand p-5 md:flex lg:min-h-[16rem]">
            <div className="flex items-start justify-between">
              <p className="font-display text-4xl font-semibold leading-none tracking-tight text-ink">
                <CountUp to={awards.length} play={inView} still={still} />
              </p>
              <span className="grid size-8 place-items-center rounded-lg border border-ink/15 text-amber">
                <Award className="size-4" aria-hidden />
              </span>
            </div>
            <p className="mt-2 text-sm text-ink-soft">
              Awards in {awards.length} years, one every year since {first}.
            </p>
            {/* Pixel chart: one rising column of squares per award year */}
            <div className="mt-auto pt-4" aria-hidden="true">
              <div className="flex items-end justify-between gap-3">
                {awards.map((a, col) => (
                  <div key={a.year} className="flex flex-1 flex-col-reverse items-center gap-1">
                    {Array.from({ length: (col + 1) * 2 }).map((_, row) => (
                      <motion.span
                        key={row}
                        initial={still ? false : { opacity: 0, scale: 0.4 }}
                        animate={on ? { opacity: 1, scale: 1 } : undefined}
                        transition={{ delay: 0.5 + col * 0.25 + row * 0.03, duration: 0.2 }}
                        className={`size-2.5 rounded-[3px] md:size-3 ${row === (col + 1) * 2 - 1 ? "bg-gold" : "bg-ink"}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className="mt-2 flex justify-between gap-3 text-[0.6875rem] text-ink-muted">
                {awards.map((a) => (
                  <span key={a.year} className="tabular flex-1 text-center">
                    {a.year}
                  </span>
                ))}
              </div>
            </div>
          </Tile>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-4">
          <Tile i={1} on={on} still={still} className="flex min-h-[14.5rem] flex-col items-center justify-end bg-ivory p-5 text-center">
            {/* Orbit: two rings, the four tours turning slowly around a trophy */}
            <div className="absolute left-1/2 top-4 size-28 -translate-x-1/2" aria-hidden="true">
              <span className="absolute inset-0 rounded-full border border-ink/10" />
              <span className="absolute inset-6 rounded-full border border-ink/10" />
              <span className="absolute left-1/2 top-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-ink shadow-card">
                <Trophy className="size-4" />
              </span>
              <motion.div
                className="absolute inset-0"
                animate={still ? undefined : { rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              >
                {tours.map((t, k) => {
                  const angle = (k / tours.length) * Math.PI * 2 - Math.PI / 2;
                  return (
                    <img
                      key={t.slug}
                      src={t.imageCard}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
                      className="absolute size-7 -translate-x-1/2 -translate-y-1/2 rounded-lg object-cover ring-2 ring-white shadow-xs"
                    />
                  );
                })}
              </motion.div>
            </div>
            <p className="relative font-display text-4xl font-semibold leading-none tracking-tight text-ink">
              <CountUp to={choiceWins} play={inView} still={still} />×
            </p>
            <p className="relative mt-2 text-sm text-ink-soft">Travellers' Choice Award winner.</p>
          </Tile>

          <Tile i={2} on={on} still={still} className="min-h-[12rem] flex-1 bg-navy-deep md:min-h-[13rem]">
            <img src={sagrada} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/20 to-navy-deep/30" />
            <div className="relative flex h-full min-h-[12rem] flex-col justify-between p-5 text-white md:min-h-[13rem]">
              <div className="flex items-center justify-end gap-2 text-sm">
                <span className="font-semibold">
                  <CountUp to={avgRating} play={inView} still={still} decimals={1} /> / 5
                </span>
                <span className="flex" role="img" aria-label={`Rated ${avgRating.toFixed(1)} out of 5`}>
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="size-3.5 fill-gold text-gold" aria-hidden />
                  ))}
                </span>
              </div>
              <div>
                <p className="font-display text-4xl font-semibold leading-none tracking-tight">
                  <CountUp to={totalReviews} play={inView} still={still} />
                </p>
                <p className="mt-2 text-sm text-white/80">Reviews of our tours, and counting.</p>
              </div>
            </div>
          </Tile>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-4 md:col-span-2 lg:col-span-1">
          <Tile i={3} on={on} still={still} className="bg-navy-deep p-5 text-white">
            <span className="absolute right-5 top-5 grid size-7 place-items-center rounded-md border border-white/20 text-gold">
              <Star className="size-3.5 fill-gold" aria-hidden />
            </span>
            <p className="max-w-[90%] text-sm leading-relaxed text-white/80">
              Every year from {first} to {last}, our Park Güell and Sagrada Família guided walks have been
              rated among the best experiences in Barcelona, earning traveller accolades year after year.
            </p>
            <blockquote className="mt-4 border-l-2 border-gold pl-3.5 text-sm leading-relaxed text-white">
              "We're a small, hands-on team — every booking is read by a human, and every guide is
              personally hand-picked."
            </blockquote>
          </Tile>

          <Tile i={4} on={on} still={still} className="flex-1 bg-sand p-5">
            <ol className="divide-y divide-ink/10">
              {awards.map((a, k) => (
                <motion.li
                  key={a.year}
                  initial={still ? false : { opacity: 0, x: 12 }}
                  animate={on ? { opacity: 1, x: 0 } : undefined}
                  transition={{ delay: 0.7 + k * 0.12, duration: 0.4, ease: EASE }}
                  className="flex items-start gap-3.5 py-2.5 first:pt-0 last:pb-0"
                >
                  <span className="tabular font-display text-lg font-semibold leading-tight text-ink">{a.year}</span>
                  <span>
                    <span className="block text-sm font-medium text-ink">{a.title}</span>
                    <span className="block text-xs text-ink-muted">{a.subtitle}</span>
                  </span>
                </motion.li>
              ))}
            </ol>
          </Tile>
        </div>
      </div>
    </section>
  );
}
